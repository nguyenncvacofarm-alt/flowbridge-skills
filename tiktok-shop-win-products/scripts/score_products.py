#!/usr/bin/env python3
"""Chấm điểm sản phẩm TikTok Shop "win" từ dữ liệu Apify (JSON/CSV).

Dùng:
  python score_products.py --current snap_2026-12-04.json
  python score_products.py --current snap_2026-12-04.json --previous snap_2026-11-27.json \
      --price-min 50000 --price-max 400000 --top 20 --out ./out

Hoặc đưa thẳng file CSV tải từ Google Sheet (có cột snapshot_date), script tự chọn
snapshot mới nhất, snapshot cách khoảng 7 ngày, và nếu có thì một mốc cũ hơn nữa để đo tăng tốc:
  python score_products.py --sheet snapshots.csv --price-min 25000 --price-max 199000

Thêm file đơn hàng AccessTrade (API order-list) để tính tỷ lệ duyệt đơn theo ngành:
  python score_products.py --sheet snapshots.csv --orders orders.json

Chọn cấp độ bằng --level:
  1 = Nhanh (1 snapshot cũng chạy, top 5, điểm sơ bộ)
  2 = Chuẩn (mặc định, top 10, nên có snapshot cũ)
  3 = Sâu (bắt buộc có lịch sử, top 20, loại sản phẩm đang chững/rating thấp)

Có snapshot cũ thì tính được tốc độ tăng số đã bán (tín hiệu quan trọng nhất).
Không có thì chỉ là điểm sơ bộ, độ tin cậy thấp.
"""
import argparse
import csv
import json
import math
import os
import re
import sys
from datetime import date

# Tên cột mỗi actor một kiểu -> map về tên chuẩn (đã bỏ ký tự đặc biệt, viết thường)
ALIASES = {
    "id": ["productid", "id", "itemid", "pid"],
    "title": ["title", "name", "productname", "producttitle"],
    "price": ["price", "salesprice", "productsalesprice", "currentprice", "saleprice",
              "priceamount", "pricevalue", "minprice", "pricemin", "salespriceminimumamount",
              "originalpriceminimumamount"],
    "sold": ["sold", "soldcount", "unitssold", "unitssoldcount", "unitsold", "sales", "salescount", "totalsold",
             "itemssold", "totalsales", "soldnumber"],
    "rating": ["rating", "productrating", "ratingscore", "avgrating", "averagerating"],
    "reviews": ["reviewcount", "reviews", "numreviews", "ratingcount", "totalreviews"],
    "shop": ["shopname", "sellername", "storename", "shop", "seller", "shoptitle"],
    "shop_rating": ["shoprating", "sellerrating", "storerating", "shopscore"],
    "url": ["url", "producturl", "link", "detaillink", "pdpurl", "producturlpdp"],
    "commission": ["commissionrate", "commission", "affiliatecommission"],
    "commission_vnd": ["commissionamount", "commissionvalue", "estcommission", "commissionvnd"],
    "creators": ["creatorcount", "creators", "affiliatecount", "numcreators"],
    "category": ["category", "categoryname", "categories"],
}

# Tổng 100. accel cần 3 snapshot, approval cần file đơn hàng AccessTrade (--orders); thiếu thì để trung tính 0.5
WEIGHTS = {"momentum": 30, "accel": 10, "early": 10, "social": 15, "money": 20, "approval": 5, "shop": 10}

# Bộ lọc rác / hàng ảo (luôn bật) và danh sách thời trang/phụ kiện điện thoại (chỉ dùng khi --exclude-fashion). So khớp NGUYÊN TỪ (có khoảng trắng hai đầu), không so chuỗi con,
# để "táo", "cháo" không bị nhầm là "áo"; dùng cụm rõ nghĩa ("áo chống nắng" thay vì "chống nắng").
JUNK = ["thư cảm ơn", "cảm ơn quý khách", "hướng dẫn đổi trả", "quà tặng kèm", "không bán",
        "voucher", "phiếu giảm giá", "card bo góc", "hộp mù"]
FASHION = ["áo", "quần", "váy", "đầm", "set bộ", "croptop", "polo", "áo khoác", "áo chống nắng",
           "chân váy", "jeans", "jean", "kaki", "giày", "dép", "túi xách", "balo", "sơ mi", "hoodie",
           "sweater", "cardigan", "blazer", "yếm", "babydoll", "bra", "đồ lót", "boxer", "gile",
           "áo len", "áo nỉ", "thun gân", "ống rộng", "đồ bộ", "bodysuit",
           "dây sạc", "củ sạc", "tai nghe", "ốp lưng", "kính cường lực"]


# Chữ trong listing/review là dữ liệu từ bên ngoài. Dấu hiệu "chỉ dẫn" gài vào đó bị gắn cờ.
INJECTION_PATTERNS = [
    r"ignore (all |any )?(the )?(previous|prior|above)",
    r"disregard (all |any )?(the )?(previous|prior|above)",
    r"system prompt",
    r"you are (now )?(an? )?(ai|assistant|chatgpt|claude)",
    r"(bỏ qua|phớt lờ|quên)\s+(mọi|các|tất cả|toàn bộ)?\s*(hướng dẫn|chỉ dẫn|lệnh|yêu cầu)",
    r"</?\s*(system|instruction|prompt)",
    r"\bassistant\s*:",
]
_INJ = re.compile("|".join(INJECTION_PATTERNS), re.I)


def suspicious(text):
    return bool(text) and bool(_INJ.search(str(text)))


def clean_text(v):
    if v is None:
        return ""
    s = re.sub(r"[\x00-\x1f\x7f]", " ", str(v))
    return re.sub(r"\s+", " ", s).strip()


def norm_key(k):
    return re.sub(r"[^a-z0-9]", "", str(k).lower())


def flatten(d, prefix=""):
    out = {}
    for k, v in d.items():
        key = f"{prefix}{k}"
        if isinstance(v, dict):
            out.update(flatten(v, key))
        else:
            out[key] = v
    return out


def parse_number(v):
    """'1.2K' -> 1200, '3,5k' -> 3500, '1,234' -> 1234, '2tr' -> 2_000_000."""
    if v is None or v == "":
        return None
    if isinstance(v, (int, float)):
        return float(v)
    s = str(v).strip().lower().replace("\u00a0", " ")
    # Hậu tố chỉ tính khi đứng riêng: "2 miếng" không phải 2 triệu, "100 bình luận" không phải 100 tỷ
    m = re.search(r"(\d[\d.,]*)(?:\s*(k|m|b|tr|triệu|nghìn)(?![^\W\d_]))?", s)
    if not m:
        return None
    num, suf = m.group(1), m.group(2)
    if suf:
        num = num.replace(",", ".")
        try:
            x = float(num)
        except ValueError:
            return None
        mult = {"k": 1e3, "nghìn": 1e3, "m": 1e6, "tr": 1e6, "triệu": 1e6, "b": 1e9}[suf]
        return x * mult
    if re.fullmatch(r"\d{1,3}(,\d{3})+", num):
        num = num.replace(",", "")
    elif re.fullmatch(r"\d{1,3}(\.\d{3})+", num):
        num = num.replace(".", "")
    else:
        num = num.replace(",", ".")
    try:
        return float(num)
    except ValueError:
        return None


def rate_pct(x):
    """Hoa hồng dạng 0.08 -> 8 (%), giữ nguyên nếu đã là phần trăm."""
    if x is None:
        return None
    return x * 100 if 0 < x <= 1 else x


def _has_phrase(text, phrases):
    t = " " + re.sub(r"[^\w]+", " ", text.lower()) + " "
    return any(f" {p} " in t for p in phrases)


def is_excluded(title, exclude_fashion=False):
    """Trả về lý do loại ('rác' / 'thời trang') hoặc None. Mặc định giữ mọi ngành, chỉ loại hàng rác; thời trang/phụ kiện điện thoại chỉ bị loại khi bật --exclude-fashion."""
    if _has_phrase(title, JUNK):
        return "rác"
    if exclude_fashion and _has_phrase(title, FASHION):
        return "thời trang"
    return None


def load_rows(path):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".csv":
        with open(path, newline="", encoding="utf-8-sig") as f:
            return list(csv.DictReader(f))
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if isinstance(data, dict):
        for k in ("items", "data", "products", "results"):
            if isinstance(data.get(k), list):
                return data[k]
        return [data]
    return data


def pick(flat_norm, field):
    for alias in ALIASES[field]:
        if alias in flat_norm and flat_norm[alias] not in (None, ""):
            return flat_norm[alias]
    return None


def to_fraction(x):
    """Cho phép nhập 12 hoặc 0.12 đều hiểu là 12%."""
    if x is None:
        return None
    return x / 100.0 if x > 1 else x


def load_rows(path):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".csv":
        with open(path, newline="", encoding="utf-8-sig") as f:
            return list(csv.DictReader(f))
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if isinstance(data, dict):
        for k in ("items", "data", "products", "results"):
            if isinstance(data.get(k), list):
                return data[k]
        return [data]
    return data


def pick(flat_norm, field):
    for alias in ALIASES[field]:
        if alias in flat_norm and flat_norm[alias] not in (None, ""):
            return flat_norm[alias]
    return None


def normalize(rows):
    items = []
    for r in rows:
        if not isinstance(r, dict):
            continue
        flat = flatten(r)
        fn = {}
        for k, v in flat.items():
            fn.setdefault(norm_key(k), v)
        url = pick(fn, "url")
        pid = pick(fn, "id")
        if pid is None and url:
            m = re.search(r"(\d{10,})", str(url))
            pid = m.group(1) if m else None
        title = pick(fn, "title")
        if pid is None and title:
            pid = "t:" + re.sub(r"\W+", "", str(title).lower())[:60]
        if pid is None:
            continue
        cat = pick(fn, "category")
        if isinstance(cat, list):
            cat = ", ".join(map(str, cat))
        rating = parse_number(pick(fn, "rating"))
        if rating is not None and rating > 5.5:  # thang 100 -> 5
            rating = rating / 20.0
        shop = pick(fn, "shop")
        items.append({
            "id": str(pid),
            "title": clean_text(title)[:120],
            "price": parse_number(pick(fn, "price")),
            "sold": parse_number(pick(fn, "sold")),
            "rating": rating,
            "reviews": parse_number(pick(fn, "reviews")),
            "shop": clean_text(shop) if shop is not None else None,
            "shop_rating": parse_number(pick(fn, "shop_rating")),
            "url": url,
            "commission": rate_pct(parse_number(pick(fn, "commission"))),
            "commission_vnd": parse_number(pick(fn, "commission_vnd")),
            "creators": parse_number(pick(fn, "creators")),
            "category": cat,
            "injection": suspicious(title) or suspicious(shop),
        })
    best = {}
    for it in items:  # trùng id -> giữ bản có số bán cao nhất
        old = best.get(it["id"])
        if old is None or (it["sold"] or 0) > (old["sold"] or 0):
            best[it["id"]] = it
    return best


def pct_rank(values, v):
    vals = [x for x in values if x is not None]
    if v is None or not vals:
        return None
    return sum(1 for x in vals if x <= v) / len(vals)


def date_from_name(path):
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", os.path.basename(path))
    return date(int(m.group(1)), int(m.group(2)), int(m.group(3))) if m else None


def load_costs(path):
    """CSV có cột productId/id và cost/giá vốn -> {id: cost}."""
    out = {}
    with open(path, newline="", encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            fn = {norm_key(k): v for k, v in row.items()}
            pid = next((fn[k] for k in ("productid", "id", "pid") if fn.get(k)), None)
            cost = next((parse_number(fn[k]) for k in ("cost", "cogs", "giavon", "costprice") if fn.get(k)), None)
            if pid and cost is not None:
                out[str(pid).strip()] = cost
    return out


def margin_of(r, args, costmap):
    """Biên lợi nhuận = (giá sau phí - giá vốn - ship) / giá. None nếu thiếu giá vốn."""
    p = r["price"]
    if not p:
        return None
    cost = costmap.get(r["id"])
    if cost is None and args.cost_ratio is not None:
        cost = p * args.cost_ratio
    if cost is None:
        return None
    net = p * (1 - (args.fee_rate or 0)) - cost - (args.ship_cost or 0)
    return net / p


def norm_cat(c):
    return re.sub(r"\s+", " ", str(c or "").lower()).strip()


def load_orders(path):
    """File đơn hàng AccessTrade (API order-list, JSON hoặc CSV) -> {ngành: (duyệt, hủy)}."""
    stats = {}
    for r in load_rows(path):
        if not isinstance(r, dict):
            continue
        fn = {norm_key(k): v for k, v in flatten(r).items()}
        cat = norm_cat(fn.get("categoryname") or fn.get("productcategory") or fn.get("category"))
        if not cat:
            continue
        ok = parse_number(fn.get("orderapproved"))
        bad = parse_number(fn.get("orderreject"))
        if ok is None and bad is None:  # dạng 1 dòng 1 đơn với cột status: 1 duyệt, 2 hủy
            st = str(fn.get("status", "")).strip()
            ok, bad = (1, 0) if st == "1" else (0, 1) if st == "2" else (0, 0)
        a, b = stats.get(cat, (0, 0))
        stats[cat] = (a + (ok or 0), b + (bad or 0))
    return stats


def approval_for(cat, stats, min_orders=5):
    """Tỷ lệ duyệt của ngành (khớp tên ngành bằng nhau hoặc chứa nhau). None nếu chưa đủ đơn."""
    c = norm_cat(cat)
    if not c or not stats:
        return None
    ok = bad = 0
    for k, (a, b) in stats.items():
        if k == c or k in c or c in k:
            ok, bad = ok + a, bad + b
    if ok + bad < min_orders:
        return None
    return ok / (ok + bad)


def score(cur, prev, days, args, prev2=None, days2=None, orders=None, costmap=None):
    costmap = costmap or {}
    rows = list(cur.values())
    excluded = {"rác": 0, "thời trang": 0}
    kept = []
    for r in rows:
        why = is_excluded(r["title"], args.exclude_fashion)
        if why:
            excluded[why] += 1
        else:
            kept.append(r)
    rows = kept
    if args.min_sold:
        rows = [r for r in rows if (r["sold"] or 0) >= args.min_sold]
    if args.keyword:
        kws = [k.lower() for k in args.keyword]
        rows = [r for r in rows if any(k in r["title"].lower() for k in kws)]

    for r in rows:
        r["velocity"] = None
        r["growth_ratio"] = None
        r["accel"] = None
        r["is_new"] = False
        # Tiền hoa hồng mỗi đơn (VND): ưu tiên số tiền feed trả về, không có thì giá x %
        if r.get("commission_vnd") is None and r["price"] is not None and r["commission"] is not None:
            r["commission_vnd"] = r["price"] * r["commission"] / 100
        if prev is not None:
            p = prev.get(r["id"])
            if p is None:
                r["is_new"] = True
            elif r["sold"] is not None and p["sold"] is not None:
                r["velocity"] = (r["sold"] - p["sold"]) / days
                r["growth_ratio"] = r["velocity"] * days / max(r["sold"], 1)
                q = prev2.get(r["id"]) if prev2 else None
                if q is not None and q["sold"] is not None and days2:
                    v_old = (p["sold"] - q["sold"]) / days2
                    # Tăng trưởng % của tốc độ bán: kỳ này so với kỳ trước.
                    # Bỏ qua khi kỳ trước bán dưới 1 đơn/ngày (nền quá thấp, % tăng vô nghĩa)
                    if v_old >= 1:
                        r["accel"] = (r["velocity"] - v_old) / v_old

    vel_vals = [r["velocity"] for r in rows]
    gr_vals = [r["growth_ratio"] for r in rows]
    acc_vals = [r["accel"] for r in rows]
    sold_vals = [r["sold"] for r in rows]
    rev_vals = [math.log1p(r["reviews"]) if r["reviews"] is not None else None for r in rows]
    money_vals = [r["commission_vnd"] for r in rows]
    cre_vals = [r["creators"] for r in rows]
    have_history = prev is not None and any(v is not None for v in vel_vals)
    have_accel = any(v is not None for v in acc_vals)

    for r in rows:
        flags = []
        # Động lượng
        if have_history and r["velocity"] is not None:
            mom = pct_rank(vel_vals, r["velocity"])
            early = pct_rank(gr_vals, r["growth_ratio"])
            if r["velocity"] <= 0:
                flags.append("đang chững/giảm")
        elif have_history and r["is_new"]:
            mom = 0.5
            early = 0.5
            flags.append("mới xuất hiện trong dữ liệu, chưa đo được tốc độ")
        else:
            mom = (pct_rank(sold_vals, r["sold"]) or 0.0) * 0.7  # chỉ là proxy
            early = 0.5
        # Tăng tốc (cần 3 snapshot)
        accel = 0.5
        if r["accel"] is not None:
            accel = pct_rank(acc_vals, r["accel"])
            if r["accel"] >= 0.5 and mom >= 0.5:
                flags.append(f"đang tăng tốc +{round(r['accel'] * 100)}%")
            elif r["accel"] <= -0.3:
                flags.append("tốc độ bán đang chậm lại")
        # Social proof
        if r["rating"] is not None:
            rt = min(max((r["rating"] - 3.5) / 1.5, 0), 1)
            if r["rating"] < 4.0:
                flags.append("rating thấp")
        else:
            rt = 0.5
        rv = pct_rank(rev_vals, math.log1p(r["reviews"])) if r["reviews"] is not None else 0.5
        social = 0.6 * rt + 0.4 * rv
        if r["sold"] and r["reviews"] is not None and r["sold"] > 500 and r["reviews"] < r["sold"] * 0.005:
            flags.append("ít đánh giá so với số bán, kiểm tra thủ công")
        # Tiền: khoảng giá + tiền hoa hồng mỗi đơn
        if args.price_min is not None or args.price_max is not None:
            lo = args.price_min if args.price_min is not None else 0
            hi = args.price_max if args.price_max is not None else float("inf")
            p = r["price"]
            if p is None:
                band = 0.4
            elif lo <= p <= hi:
                band = 1.0
            else:
                gap = (lo - p) / lo if p < lo else (p - hi) / hi
                band = max(0.0, 1 - gap)
                flags.append("giá ngoài khoảng mục tiêu")
        else:
            band = 0.5
        mv = pct_rank(money_vals, r["commission_vnd"]) if r["commission_vnd"] is not None else None
        money = band if mv is None else 0.4 * band + 0.6 * mv
        if args.min_commission and r["commission_vnd"] is not None and r["commission_vnd"] < args.min_commission:
            flags.append("hoa hồng mỗi đơn thấp")
        # Tỷ lệ duyệt đơn của ngành (từ đơn hàng thật của bạn)
        appr = approval_for(r.get("category"), orders) if orders else None
        r["approval"] = appr
        if appr is not None and appr < 0.75:
            flags.append(f"ngành hay bị hủy (duyệt {round(appr * 100)}%)")
        approval = 0.5 if appr is None else appr
        # Shop
        shop = 0.5
        if r["shop_rating"] is not None:
            shop = min(max((r["shop_rating"] - 3.5) / 1.5, 0), 1)
        # Mức bão hòa (nếu actor có số creator)
        if r["creators"] is not None:
            c = pct_rank(cre_vals, r["creators"])
            if c is not None and c > 0.8:
                flags.append("nhiều creator đang bán, dễ bão hòa")
            early = 0.5 * early + 0.5 * (1 - (c or 0.5))

        total = (WEIGHTS["momentum"] * mom + WEIGHTS["accel"] * accel + WEIGHTS["early"] * early
                 + WEIGHTS["social"] * social + WEIGHTS["money"] * money
                 + WEIGHTS["approval"] * approval + WEIGHTS["shop"] * shop)
        # Biên lợi nhuận (chỉ khi người dùng nhập giá vốn; affiliate thì bỏ qua)
        mg = margin_of(r, args, costmap)
        r["margin"] = mg
        if mg is not None and mg < args.min_margin:
            flags.append(f"biên lợi nhuận thấp ({mg * 100:.0f}%)")
        # Dữ liệu ngoài chỉ là dữ liệu: nghi gài chỉ dẫn thì trừ điểm
        if r["injection"]:
            total *= 0.6
            flags.append("nghi chứa chỉ dẫn lạ, kiểm tra tay")
        r["score"] = round(total, 1)
        r["flags"] = "; ".join(flags)

    rows.sort(key=lambda x: x["score"], reverse=True)
    return rows, have_history, have_accel, excluded


def fmt(n, d=0):
    if n is None:
        return "-"
    return f"{n:,.{d}f}"


LEVEL_NAMES = {1: "Cấp 1 - Nhanh", 2: "Cấp 2 - Chuẩn", 3: "Cấp 3 - Sâu"}


def markdown(rows, top, have_history, days, level=2, dropped=0, have_accel=False, excluded=None, notes=()):
    conf = ("Trung bình-cao (có lịch sử %s ngày)" % fmt(days)) if have_history else \
        "THẤP: chỉ có 1 snapshot, chưa đo được tốc độ tăng"
    out = [f"{LEVEL_NAMES[level]} | Độ tin cậy dữ liệu: {conf}"
           + (" | có 3 snapshot, đo được tăng tốc" if have_accel else "")]
    out += [f"Lưu ý: {n}" for n in notes]
    if excluded and any(excluded.values()):
        out.append("Đã loại trước khi chấm: " + ", ".join(f"{v} hàng {k}" for k, v in excluded.items() if v) + ".")
    if dropped:
        out.append(f"Đã loại {dropped} sản phẩm đang chững/giảm hoặc rating thấp (Cấp 3 lọc nghiêm).")
    show_margin = any(r.get("margin") is not None for r in rows[:top])
    out += ["",
            "| # | Điểm | Sản phẩm | Giá | Hoa hồng/đơn | Đã bán | +/ngày | Rating |" + (" Biên |" if show_margin else "") + " Cờ |",
            "|---|---|---|---|---|---|---|---|" + ("---|" if show_margin else "") + "---|"]
    for i, r in enumerate(rows[:top], 1):
        out.append(f"| {i} | {r['score']} | {r['title'][:60].replace('|', '/')} | {fmt(r['price'])} | "
                   f"{fmt(r['commission_vnd'])} | {fmt(r['sold'])} | {fmt(r['velocity'], 1)} | "
                   f"{fmt(r['rating'], 1)} |"
                   + ((f" {r['margin'] * 100:.0f}% |" if r.get("margin") is not None else " - |") if show_margin else "")
                   + f" {r['flags']} |")
    return "\n".join(out)


def load_from_sheet(path, min_gap, target_gap):
    """CSV gộp nhiều ngày (cột snapshot_date).
    Chọn: snapshot mới nhất (cur), snapshot cách ~target_gap ngày (prev),
    và nếu có, snapshot cách prev thêm ~target_gap ngày (prev2) để đo tăng tốc."""
    rows = load_rows(path)
    groups = {}
    for r in rows:
        try:
            d = date.fromisoformat(str(r.get("snapshot_date", "")).strip()[:10])
        except ValueError:
            continue
        groups.setdefault(d, []).append(r)
    if not groups:
        sys.exit("File --sheet không có cột snapshot_date hợp lệ (định dạng YYYY-MM-DD).")
    dates = sorted(groups)

    def nearest_before(ref):
        older = [d for d in dates if d < ref]
        ok = [d for d in older if (ref - d).days >= min_gap]
        if ok:
            return min(ok, key=lambda d: abs((ref - d).days - target_gap)), None
        if older:
            d = older[0]
            return d, (f"Snapshot cũ nhất chỉ cách {(ref - d).days} ngày (dưới {min_gap:g} ngày), "
                       "tốc độ tăng sẽ nhiễu, nên chờ thêm.")
        return None, None

    cur_d = dates[-1]
    prev_d, note = nearest_before(cur_d)
    prev2_d = None
    if prev_d and not note:
        cand, n2 = nearest_before(prev_d)
        prev2_d = cand if cand and not n2 else None
    pack = lambda d: normalize(groups[d]) if d else None
    return {
        "cur": pack(cur_d), "prev": pack(prev_d), "prev2": pack(prev2_d),
        "days": (cur_d - prev_d).days if prev_d else None,
        "days2": (prev_d - prev2_d).days if prev2_d else None,
        "dates": (cur_d, prev_d, prev2_d), "note": note,
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--current", help="snapshot mới nhất (JSON/CSV)")
    ap.add_argument("--previous", help="snapshot cũ hơn để tính tốc độ tăng")
    ap.add_argument("--sheet", help="CSV gộp nhiều ngày có cột snapshot_date (xuất từ Google Sheet)")
    ap.add_argument("--orders", help="đơn hàng AccessTrade (API order-list, JSON/CSV) để tính tỷ lệ duyệt theo ngành")
    ap.add_argument("--min-gap", type=float, default=5, help="(--sheet) số ngày tối thiểu giữa 2 snapshot, mặc định 5")
    ap.add_argument("--target-gap", type=float, default=7, help="(--sheet) khoảng cách mong muốn, mặc định 7 ngày")
    ap.add_argument("--days", type=float, help="số ngày giữa 2 snapshot (mặc định đọc từ tên file YYYY-MM-DD)")
    ap.add_argument("--price-min", type=float)
    ap.add_argument("--price-max", type=float)
    ap.add_argument("--min-commission", type=float, default=0, help="gắn cờ nếu hoa hồng mỗi đơn (VND) thấp hơn mức này")
    ap.add_argument("--min-sold", type=float, default=0)
    ap.add_argument("--keyword", action="append", help="chỉ giữ sản phẩm có từ này trong tên (lặp lại được)")
    ap.add_argument("--cost-ratio", type=float, help="giá vốn = tỉ lệ x giá bán (nhập 40 hoặc 0.4); chỉ khi tự bán hàng")
    ap.add_argument("--costs", help="CSV giá vốn từng sản phẩm: productId,cost")
    ap.add_argument("--fee-rate", type=float, help="phí sàn + thanh toán (nhập 12 hoặc 0.12)")
    ap.add_argument("--ship-cost", type=float, default=0, help="phí ship shop chịu mỗi đơn (VND)")
    ap.add_argument("--min-margin", type=float, default=0.15, help="biên tối thiểu để không bị gắn cờ (mặc định 15%%)")
    ap.add_argument("--exclude-fashion", action="store_true", help="loại hàng thời trang/phụ kiện điện thoại (mặc định giữ mọi ngành)")
    ap.add_argument("--keep-fashion", action="store_true", help=argparse.SUPPRESS)  # cũ: nay là mặc định, giữ lại để lệnh cũ không lỗi
    ap.add_argument("--level", type=int, choices=[1, 2, 3], default=2, help="cấp độ chạy 1/2/3 (mặc định 2)")
    ap.add_argument("--top", type=int, help="số dòng hiển thị (mặc định theo cấp: 5/10/20)")
    ap.add_argument("--out", help="thư mục lưu ranked.csv và ranked.md")
    args = ap.parse_args()

    args.cost_ratio = to_fraction(args.cost_ratio)
    args.fee_rate = to_fraction(args.fee_rate)
    args.min_margin = to_fraction(args.min_margin)
    costmap = load_costs(args.costs) if args.costs else {}
    prev2 = days2 = None
    notes = []
    if (args.cost_ratio is not None or costmap) and args.fee_rate is None:
        notes.append("Có giá vốn nhưng chưa nhập --fee-rate: biên bị tính cao hơn thực tế.")
    if args.sheet:
        sh = load_from_sheet(args.sheet, args.min_gap, args.target_gap)
        cur, prev, prev2, days, days2 = sh["cur"], sh["prev"], sh["prev2"], sh["days"], sh["days2"]
        c, p, p2 = sh["dates"]
        print(f"Snapshot hiện tại: {c}; so với: {p or 'không có'}; mốc tăng tốc: {p2 or 'chưa có'}", file=sys.stderr)
        if sh["note"]:
            notes.append(sh["note"])
        if not cur:
            sys.exit("Không đọc được sản phẩm nào từ snapshot mới nhất.")
    else:
        if not args.current:
            sys.exit("Cần --sheet hoặc --current.")
        cur = normalize(load_rows(args.current))
        if not cur:
            sys.exit("Không đọc được sản phẩm nào từ file --current. Kiểm tra định dạng/tên cột.")
        prev = normalize(load_rows(args.previous)) if args.previous else None
        days = args.days
        if prev is not None and days is None:
            d1, d0 = date_from_name(args.current), date_from_name(args.previous)
            if d1 and d0 and d1 > d0:
                days = (d1 - d0).days
            else:
                days = 1
                notes.append("Không xác định được số ngày giữa 2 snapshot, tạm tính 1 ngày. "
                             "Dùng --days hoặc đặt tên file có YYYY-MM-DD.")
    if args.days and args.sheet:
        days = args.days
    days = days or 1
    for n in notes:
        print("CẢNH BÁO: " + n, file=sys.stderr)

    orders = load_orders(args.orders) if args.orders else None
    if args.orders and not orders:
        notes.append("File --orders không đọc được ngành hàng nào, bỏ qua tỷ lệ duyệt.")

    rows, have_history, have_accel, excluded = score(cur, prev, days, args, prev2, days2, orders, costmap)
    if args.level == 3 and not have_history:
        sys.exit("Cấp 3 cần lịch sử: ít nhất 2 snapshot cách nhau 5 ngày trở lên. "
                 "Hãy dùng Cấp 1 hoặc 2, hoặc chờ thêm một lần chạy.")
    dropped = 0
    if args.level == 3:
        bad = ("đang chững/giảm", "rating thấp", "ngành hay bị hủy", "biên lợi nhuận thấp", "chỉ dẫn lạ")
        kept = [r for r in rows if not any(b in r["flags"] for b in bad)]
        dropped = len(rows) - len(kept)
        rows = kept
    top = args.top or {1: 5, 2: 10, 3: 20}[args.level]
    md = markdown(rows, top, have_history, days, args.level, dropped, have_accel, excluded, notes)
    print(md)

    if args.out:
        os.makedirs(args.out, exist_ok=True)
        cols = ["score", "title", "price", "commission", "commission_vnd", "margin", "sold", "velocity", "accel",
                "growth_ratio", "rating", "reviews", "shop", "shop_rating", "creators", "category",
                "approval", "flags", "url", "id"]
        with open(os.path.join(args.out, "ranked.csv"), "w", newline="", encoding="utf-8-sig") as f:
            w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
            w.writeheader()
            w.writerows(rows)
        with open(os.path.join(args.out, "ranked.md"), "w", encoding="utf-8") as f:
            f.write(md)


if __name__ == "__main__":
    main()
