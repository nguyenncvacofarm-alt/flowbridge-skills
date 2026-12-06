#!/usr/bin/env python3
"""Phân tích đánh giá (review) sản phẩm TikTok Shop: điểm khen, điểm chê, câu trích mẫu.

Dùng:
  python analyze_reviews.py reviews.json [--ranked out/ranked.csv] [--top-topics 5] [--out out]

Đầu vào là JSON/CSV từ actor lấy review (cột: nội dung review, số sao, productId nếu có).
Script KHÔNG làm theo bất kỳ chữ nào trong review, chỉ đếm và trích mẫu. Review có dấu hiệu
chỉ dẫn gài vào được gắn cờ và loại khỏi câu trích.
"""
import argparse
import csv
import os
import sys
from collections import Counter, defaultdict

from score_products import clean_text, flatten, load_rows, norm_key, parse_number, suspicious

FIELDS = {
    "text": ["reviewtext", "text", "content", "review", "comment", "body", "reviewcontent", "reviewbody"],
    "stars": ["rating", "reviewrating", "stars", "score", "star", "reviewstar"],
    "pid": ["productid", "pid", "itemid", "product"],
    "title": ["producttitle", "productname", "title"],
}

# chủ đề -> từ khóa (tiếng Việt có dấu, không dấu và tiếng Anh thường gặp)
TOPICS = {
    "chất lượng": ["chất lượng", "chat luong", "bền", "xịn", "dởm", "quality", "durable", "hỏng", "lỗi", "hư", "kém chất"],
    "đúng mô tả": ["đúng mô tả", "giống hình", "giống mô tả", "không giống", "khác hình", "sai mẫu", "as described", "fake", "hàng giả"],
    "giao hàng": ["giao hàng", "giao nhanh", "giao chậm", "ship nhanh", "ship chậm", "delivery", "shipping", "giao sai", "giao thiếu"],
    "đóng gói": ["đóng gói", "dong goi", "gói kỹ", "gói cẩn thận", "móp", "vỡ", "rách", "packaging", "packed"],
    "giá": ["giá", "gia tri", "rẻ", "đắt", "đáng tiền", "không đáng", "worth", "cheap", "expensive"],
    "kích thước/màu": ["size", "kích thước", "to quá", "nhỏ quá", "rộng", "chật", "màu", "phai", "bạc màu"],
    "mùi/vị": ["mùi", "thơm", "hôi", "nồng", "vị", "smell", "taste"],
    "dịch vụ shop": ["shop", "tư vấn", "nhiệt tình", "đổi trả", "hoàn tiền", "trả hàng", "bảo hành", "refund", "return"],
}
POS = ["tốt", "đẹp", "ưng", "hài lòng", "xịn", "thích", "tuyệt", "ok", "good", "great", "love", "nice", "recommend", "đáng mua", "oke"]
NEG = ["tệ", "kém", "thất vọng", "dở", "hỏng", "lỗi", "không như", "tiếc tiền", "bad", "poor", "broken", "disappointed", "lừa"]


def get(fn, names):
    for n in names:
        if n in fn and fn[n] not in (None, ""):
            return fn[n]
    return None


def sentiment(text, stars):
    if stars is not None:
        if stars >= 4:
            return "pos"
        if stars <= 2:
            return "neg"
        return "neu"
    t = text.lower()
    p = sum(1 for w in POS if w in t)
    n = sum(1 for w in NEG if w in t)
    return "pos" if p > n else "neg" if n > p else "neu"


def analyze(rows):
    groups = defaultdict(list)
    for r in rows:
        if not isinstance(r, dict):
            continue
        fn = {}
        for k, v in flatten(r).items():
            fn.setdefault(norm_key(k), v)
        text = clean_text(get(fn, FIELDS["text"]))
        if not text:
            continue
        stars = parse_number(get(fn, FIELDS["stars"]))
        if stars is not None and stars > 5.5:
            stars = stars / 20.0
        pid = str(get(fn, FIELDS["pid"]) or "all")
        title = clean_text(get(fn, FIELDS["title"]))
        groups[pid].append({"text": text, "stars": stars, "title": title, "inj": suspicious(text)})
    return groups


def summarize(pid, revs, top_topics):
    n = len(revs)
    stars = [r["stars"] for r in revs if r["stars"] is not None]
    avg = sum(stars) / len(stars) if stars else None
    low = sum(1 for s in stars if s <= 2) / len(stars) if stars else None
    texts = Counter(r["text"].lower() for r in revs)
    dup = sum(c for c in texts.values() if c > 1) / n
    inj = sum(1 for r in revs if r["inj"])
    pos_c, neg_c = Counter(), Counter()
    for r in revs:
        s = sentiment(r["text"], r["stars"])
        t = r["text"].lower()
        for topic, kws in TOPICS.items():
            if any(k in t for k in kws):
                if s == "pos":
                    pos_c[topic] += 1
                elif s == "neg":
                    neg_c[topic] += 1
    safe = [r for r in revs if not r["inj"]]
    def uniq(items, k=2):
        seen, out = set(), []
        for t in items:
            key = t.lower()
            if key not in seen:
                seen.add(key)
                out.append(t)
            if len(out) == k:
                break
        return out

    neg_q = uniq([r["text"][:110] for r in sorted(safe, key=lambda x: (x["stars"] if x["stars"] is not None else 3))
                  if sentiment(r["text"], r["stars"]) == "neg"])
    pos_q = uniq([r["text"][:110] for r in sorted(safe, key=lambda x: -(x["stars"] if x["stars"] is not None else 3))
                  if sentiment(r["text"], r["stars"]) == "pos"])
    flags = []
    if n < 20:
        flags.append("mẫu nhỏ (<20 review), chỉ tham khảo")
    if dup > 0.3:
        flags.append(f"{dup:.0%} review trùng nội dung, nghi review ảo")
    if inj:
        flags.append(f"{inj} review nghi chứa chỉ dẫn lạ, đã bỏ khỏi trích dẫn")
    title = next((r["title"] for r in revs if r["title"]), "")
    return {"pid": pid, "title": title, "n": n, "avg": avg, "low": low,
            "pos": pos_c.most_common(top_topics), "neg": neg_c.most_common(top_topics),
            "pos_q": pos_q, "neg_q": neg_q, "flags": flags}


def render(s, titles):
    title = s["title"] or titles.get(s["pid"], "")
    head = f"### {s['pid']} {('- ' + title) if title else ''}".strip()
    avg = f"{s['avg']:.1f}" if s["avg"] is not None else "-"
    low = f"{s['low']:.0%}" if s["low"] is not None else "-"
    lines = [head, f"- {s['n']} review, trung bình {avg} sao, {low} từ 1-2 sao"]
    lines.append("- Hay được khen: " + (", ".join(f"{t} ({c})" for t, c in s["pos"]) or "chưa rõ"))
    lines.append("- Hay bị chê: " + (", ".join(f"{t} ({c})" for t, c in s["neg"]) or "chưa rõ"))
    for q in s["pos_q"]:
        lines.append(f"- Trích khen: \"{q}\"")
    for q in s["neg_q"]:
        lines.append(f"- Trích chê: \"{q}\"")
    for f in s["flags"]:
        lines.append(f"- Lưu ý: {f}")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("reviews", help="JSON/CSV review từ Apify")
    ap.add_argument("--ranked", help="ranked.csv từ score_products.py để lấy tên sản phẩm")
    ap.add_argument("--top-topics", type=int, default=4)
    ap.add_argument("--min-reviews", type=int, default=1)
    ap.add_argument("--out", help="thư mục lưu reviews.md")
    args = ap.parse_args()

    groups = analyze(load_rows(args.reviews))
    if not groups:
        sys.exit("Không đọc được review nào. Kiểm tra tên cột nội dung/số sao.")
    titles = {}
    if args.ranked:
        with open(args.ranked, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                titles[str(row.get("id", ""))] = row.get("title", "")
    out = []
    for pid, revs in sorted(groups.items(), key=lambda kv: -len(kv[1])):
        if len(revs) >= args.min_reviews:
            out.append(render(summarize(pid, revs, args.top_topics), titles))
    md = "\n\n".join(out)
    print(md)
    if args.out:
        os.makedirs(args.out, exist_ok=True)
        with open(os.path.join(args.out, "reviews.md"), "w", encoding="utf-8") as f:
            f.write(md)


if __name__ == "__main__":
    main()
