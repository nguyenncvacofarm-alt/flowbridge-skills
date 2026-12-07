import sys, json, re, collections, datetime, openpyxl

AXES = [("noi_dau","Nỗi đau"),("lang_kinh","Lăng kính"),("dang","Dạng postcard"),("hanh_dong","Hành động"),("giong","Giọng")]
HOOK_MIN, HOOK_MAX = 10, 14  # chep tu flowbridge-policy-guard (healing_podcast, canh 4s); nguoi viet ep 11-13
USABLE = {"đã kiểm", "neo khớp đoạn sách + người duyệt"}
TIN_HIEU_FRESH_DAYS = 21   # ý dựa TIN_HIEU chỉ hợp lệ khi dòng TIN_HIEU được tìm trong 21 ngày
EVIDENCE_MAX_DAYS = 45  # bằng chứng cũ hơn 45 ngày thì không tính là "hiện tại"
SENSITIVE = ("hôn nhân", "gia đình", "mất việc", "nợ", "mất mát", "sức khỏe")  # nhóm bắt buộc có cờ rủi ro
POLICY_BAN = ["phật", "kinh", "nghiệp", "luân hồi", "giáo lý", "tu tập", "niết bàn", "chánh niệm", "quy y", "tẩy uế",
              "trầm cảm", "burnout", "rối loạn", "điều trị", "chữa khỏi", "bệnh tâm lý", "đầu tư", "lãi suất", "làm giàu", "vay thêm"]  # chép từ flowbridge-policy-guard
TIN_HIEU_COLS = ["ID", "Ngày tìm", "Áp lực", "Nhóm", "Khoảnh khắc", "Câu nói thầm", "Bằng chứng", "Độ mạnh (1-5)", "Cờ rủi ro", "Trạng thái", "Ghi chú"]

def rows(wb, name, key):
    head, out = None, []
    if name not in wb.sheetnames: return out
    for r in wb[name].iter_rows(values_only=True):
        if head is None:
            if r and r[0] == key: head = r
            continue
        if r[0]: out.append({h: ("" if v is None else v) for h, v in zip(head, r) if h})
    return out

def words(s): return re.findall(r"\w+", str(s).lower())
def grams(s):
    w = words(s); return {tuple(w[i:i+2]) for i in range(len(w)-1)}
def sim(a, b):
    x, y = grams(a), grams(b); return len(x & y) / len(x | y) if x | y else 0

def to_date(v):
    if isinstance(v, datetime.datetime): return v.date()
    if isinstance(v, datetime.date): return v
    try: return datetime.date.fromisoformat(str(v)[:10])
    except ValueError: return None

def domain(url):
    m = re.match(r"https?://(?:www\.)?([^/]+)", str(url)); return m.group(1).lower() if m else ""

def has_word(text, w): return re.search(rf"(?<!\w){re.escape(w)}(?!\w)", text.lower()) is not None

def tin_hieu_rows(wb):
    return [r for r in rows(wb, "TIN_HIEU", "ID") if r.get("Trạng thái") not in ("ví dụ", "")]

def load(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    ideas = [i for i in rows(wb, "IDEAS", "ID") if i["Trạng thái"] != "ví dụ"]
    hist = [h for h in rows(wb, "HISTORY", "Video ID") if h["Video ID"] != "V001"]
    return wb, ideas, hist

def brief(path):
    wb, ideas, hist = load(path)
    ax = rows(wb, "AXES", "Trục"); recent = ideas[-14:]
    for _, name in AXES:
        c = collections.Counter(i[name] for i in recent)
        print(f"{name} (14 ý gần nhất):", {a["Giá trị"]: c[a["Giá trị"]] for a in ax if a["Trục"] == name})
    done = collections.Counter((i["Nỗi đau"], i["Lăng kính"]) for i in ideas if not str(i["Trạng thái"]).startswith("bỏ"))
    pains = [a["Giá trị"] for a in ax if a["Trục"] == "Nỗi đau"]; lens = [a["Giá trị"] for a in ax if a["Trục"] == "Lăng kính"]
    print("Ô chưa có ý:", [(p, l) for p in pains for l in lens if not done[(p, l)]])
    print("Trạng thái:", dict(collections.Counter(i["Trạng thái"] for i in ideas)))
    print("Hook gần đây:", [i["Hook AI chọn"] for i in recent])
    rd = tin_hieu_rows(wb); today = datetime.date.today()
    if "TIN_HIEU" not in wb.sheetnames: print("TIN_HIEU: chưa có tab TIN_HIEU -> chạy bước 0 (nghiên cứu), rồi tinhieu-check")
    else:
        fresh = [r for r in rd if r.get("Trạng thái") in ("mới", "dùng được") and to_date(r["Ngày tìm"]) and (today - to_date(r["Ngày tìm"])).days <= TIN_HIEU_FRESH_DAYS]
        print(f"TIN_HIEU còn tươi (≤{TIN_HIEU_FRESH_DAYS} ngày): {len(fresh)}/{len(rd)}")
        for r in fresh: print("  ", r["ID"], "|", r["Nhóm"], "|", r["Áp lực"], "| mạnh", r["Độ mạnh (1-5)"], "|", r["Câu nói thầm"])
        if len(fresh) < 4: print("  -> TIN_HIEU gần cạn, cần nghiên cứu thêm trước khi viết ý")
    print("Seed dùng được:", [s for s in rows(wb, "SEEDS", "ID") if s["Đồng ý dùng ý tưởng"] == "Có" and "VÍ DỤ" not in str(s["Ghi chú"])])
    print("Concept dùng được:", [(c["ID"], c["Nguyên tắc (kim chỉ nam)"]) for c in rows(wb, "CONCEPTS", "ID") if c["Kiểm chứng"] in USABLE])
    print("Bài học đã duyệt:", [l["Bài học"] for l in rows(wb, "LESSONS", "ID") if l["Trạng thái"] == "duyệt"])
    n = collections.Counter(h["Idea ID"] for h in hist)
    print("Idea ID đăng nhiều lần:", {k: v for k, v in n.items() if v > 1})

def check(path, cand):
    wb, ideas, hist = load(path)
    ax = rows(wb, "AXES", "Trục"); block = rows(wb, "LOAI_TRU", "ID")
    tin_hieu = {r["ID"]: r for r in tin_hieu_rows(wb)}; today = datetime.date.today()
    concepts = {c["ID"]: c for c in rows(wb, "CONCEPTS", "ID")}
    old = [(i["ID"], i["Hook AI chọn"], i["Luận điểm"]) for i in ideas] + [(h["Video ID"], h["Hook (câu mở)"], "") for h in hist]
    recent_text = " ".join(f'{i["Hook AI chọn"]} {i["Luận điểm"]} {i["Ghi chú"]}' for i in ideas[-14:]).lower()
    next_id = max([int(i["ID"][1:]) for i in ideas if re.fullmatch(r"I\d+", i["ID"])] or [0]) + 1
    out, seen, opener, failed = [], [], 0, 0
    for n, c in enumerate(json.load(open(cand, encoding="utf-8"))):
        err, warn = [], []
        rid = c.get("tin_hieu_id", ""); rr = tin_hieu.get(rid)
        if rid and "TIN_HIEU" in wb.sheetnames and not rr: err.append(f"tin_hieu_id {rid} không có trong TIN_HIEU")
        if rr:
            d = to_date(rr["Ngày tìm"])
            if not d or (today - d).days > TIN_HIEU_FRESH_DAYS: err.append(f"{rid} đã cũ quá {TIN_HIEU_FRESH_DAYS} ngày, nghiên cứu lại")
        if not rid: warn.append("không dựa TIN_HIEU (chỉ chấp nhận ý bền, tối đa 2/7)")
        for key, name in AXES:
            if c.get(key) not in [a["Giá trị"] for a in ax if a["Trục"] == name]:
                if key == "noi_dau" and rid: warn.append(f"nỗi đau '{c.get(key)}' chưa có trong AXES, thêm vào nếu giữ")
                else: err.append(f"{name} không có trong AXES")
        whisper = c.get("cau_noi_tham", "")
        if rid and not whisper: err.append("thiếu cau_noi_tham (câu người xem nói thầm)")
        if whisper and len(words(whisper)) > 14: err.append("cau_noi_tham quá 14 từ")
        named = {name: c.get(key) for key, name in AXES}
        for b in block:
            if named.get(b["Trục A"]) == b["Giá trị A"] and named.get(b["Trục B"]) == b["Giá trị B"]:
                (err if b["Mức"] == "CHẶN" else warn).append(f'{b["ID"]} {b["Mức"]}')
        hook, thesis = c.get("hook", ""), c.get("luan_diem", "")
        n_hook = len(words(hook))
        if not hook: err.append("thiếu hook")
        elif not HOOK_MIN <= n_hook <= HOOK_MAX: warn.append(f"hook {n_hook} từ, cần viết lại 11–13")
        if not thesis or len(thesis.split()) > 25: err.append(f"luận điểm {len(thesis.split())} từ (1–25)")
        if re.search(r"không (nằm ở|phải|đến từ).*\bmà\b", thesis.lower()): err.append("luận điểm dùng khuôn 'không... mà...'")
        if hook.startswith("Đúng cảm giác khi"):
            opener += 1
            if opener > 1: err.append("lặp kiểu mở 'Đúng cảm giác khi'")
        for oid, oh, ot, *_ in old + seen:
            if sim(hook, oh) > 0.35 or (ot and sim(thesis, ot) > 0.35): err.append(f"gần trùng {oid}"); break
        scene = c.get("tinh_huong", "")
        if scene:
            for oid, ot in [(i["ID"], i["Ghi chú"]) for i in ideas[-30:]] + [(f"ứng viên cùng mẻ #{k+1}", t) for k, t in enumerate(x[3] for x in seen if len(x) > 3)]:
                if ot and sim(scene, ot) > 0.30: err.append(f"tình huống gần trùng {oid}"); break
        prop = c.get("vat_chinh", "").strip().lower()
        if prop and (re.search(rf"(?<!\w){re.escape(prop)}(?!\w)", recent_text) or any(prop == p for p in [s.get("prop") for s in out])): err.append(f"vật chính '{prop}' mới dùng")
        con = concepts.get(c.get("concept_id"))
        if not con or con["Kiểm chứng"] not in USABLE: err.append("concept thiếu hoặc chưa kiểm")
        else:
            for w in re.split(r"[,;]", str(con["Từ KHÔNG dùng trong lời đọc"])):
                if w.strip() and re.search(rf"(?<!\w){re.escape(w.strip().lower())}(?!\w)", f"{hook} {thesis}".lower()): err.append(f"dùng từ cấm '{w.strip()}'")
            fit = str(con["Hợp nỗi đau (cách nhau bằng ;, trống = mọi nỗi đau)"]).strip()
            if fit and str(c.get("noi_dau") or "") not in fit:
                (warn if rid and c.get("noi_dau") not in [a["Giá trị"] for a in ax if a["Trục"] == "Nỗi đau"] else err).append("concept không nằm trong 'Hợp nỗi đau'" + (" (áp lực mới từ TIN_HIEU, người duyệt tự xét concept)" if rid else ""))
            if c.get("noi_dau") and c["noi_dau"] in str(con["Không dùng với nỗi đau (cách nhau bằng ;)"]): err.append("concept không hợp nỗi đau")
        if c.get("noi_dau") == "Mất mát & chia ly": warn.append("bắt buộc duyệt tay")
        print(f"#{n+1}", "LỖI" if err else "ĐẠT", "|", hook, "|", "; ".join(err), "| CẢNH BÁO: " + "; ".join(warn) if warn else "")
        if err: failed += 1; continue
        seen.append((f"ứng viên #{n+1}", hook, thesis, scene))
        note = f'Vật chính: {prop}. Tình huống: {scene}. Tín hiệu: {rid or "không"}. Nói thầm: {whisper}. Điểm: {c.get("diem","")}. {"; ".join(warn)}'
        out.append({"prop": prop, "row": [f"I{next_id+len(out):03d}", str(datetime.date.today())] + [c[k] for k, _ in AXES] +
                    [thesis, "", c.get("seed_id", ""), c["concept_id"], "nháp", "", note, hook, ""]})
    with open("ideas.tsv", "w", encoding="utf-8") as f:
        for o in out: f.write("\t".join(str(v).replace("\t", " ").replace("\n", " ") for v in o["row"]) + "\n")
    print(f"{len(out)} đạt, {failed} lỗi -> ideas.tsv")

def tin_hieu_check(path, cand):
    wb, ideas, hist = load(path)
    old = tin_hieu_rows(wb); today = datetime.date.today()
    next_id = max([int(r["ID"][1:]) for r in old if re.fullmatch(r"T\d+", str(r["ID"]))] or [0]) + 1
    out, seen, failed = [], [], 0
    for n, c in enumerate(json.load(open(cand, encoding="utf-8"))):
        err, warn = [], []
        for k in ("ap_luc", "nhom", "khoanh_khac", "cau_noi_tham"):
            if not str(c.get(k, "")).strip(): err.append(f"thiếu {k}")
        if len(words(c.get("cau_noi_tham", ""))) > 14: err.append("cau_noi_tham quá 14 từ")
        ev = c.get("bang_chung") or []
        doms = {domain(e.get("url")) or f'{e.get("loai")}:{e.get("nguon")}' for e in ev}
        if len(doms) < 2: err.append(f"chỉ {len(doms)} nguồn độc lập, cần ít nhất 2")
        for e in ev:
            d = to_date(e.get("ngay"))
            if not d: err.append("bằng chứng thiếu ngày"); continue
            if (today - d).days > EVIDENCE_MAX_DAYS: warn.append(f"bằng chứng {e.get('nguon')} cũ {(today-d).days} ngày")
            if len(str(e.get("y", "")).split()) > 30: err.append("phần 'y' của bằng chứng dài quá 30 từ (diễn đạt lại, không chép nguyên văn)")
            if e.get("loai") != "seed" and not e.get("url"): err.append(f"bằng chứng {e.get('nguon')} thiếu url")
        if ev and not any(to_date(e.get("ngay")) and (today - to_date(e.get("ngay"))).days <= EVIDENCE_MAX_DAYS for e in ev):
            warn.append(f"không có nguồn trong {EVIDENCE_MAX_DAYS} ngày: chỉ dùng như ý bền theo mùa, không tính vào 5 ý/tuần")
        blob = json.dumps(c, ensure_ascii=False)
        if re.search(r"[\w.+-]+@[\w-]+\.[\w.]+|(?<!\d)0\d{9,10}(?!\d)|(?<!\w)@\w{3,}", blob): err.append("có email, số điện thoại hoặc @tên: bỏ thông tin nhận diện")
        if re.search(r"(facebook|tiktok|instagram|threads)\.com/(?!watch|reel|video|hashtag|tag)[^\s\"]*", blob): err.append("link trang cá nhân: chỉ ghi nguồn chung, không ghi người")
        text = f'{c.get("ap_luc","")} {c.get("khoanh_khac","")} {c.get("cau_noi_tham","")}'
        for w in POLICY_BAN:
            if has_word(text, w): err.append(f"từ cấm policy '{w}'")
        if any(x in str(c.get("nhom", "")).lower() for x in SENSITIVE) and not str(c.get("co_rui_ro", "")).strip(): err.append("nhóm nhạy cảm nhưng thiếu co_rui_ro")
        key = f'{c.get("ap_luc","")} {c.get("khoanh_khac","")}'
        for oid, ot in [(r["ID"], f'{r["Áp lực"]} {r["Khoảnh khắc"]}') for r in old] + seen:
            if sim(key, ot) > 0.35: err.append(f"gần trùng {oid}"); break
        print(f"#{n+1}", "LỖI" if err else "ĐẠT", "|", c.get("ap_luc"), "|", "; ".join(err), "| CẢNH BÁO: " + "; ".join(warn) if warn else "")
        if err: failed += 1; continue
        rid = f"T{next_id+len(out):03d}"; seen.append((f"ứng viên #{n+1}", key))
        evtxt = " | ".join(f'{e.get("loai")}: {e.get("nguon")} {e.get("url","")} ({e.get("ngay")}) {e.get("y","")}' for e in ev)
        out.append([rid, str(today), c["ap_luc"], c["nhom"], c["khoanh_khac"], c["cau_noi_tham"], evtxt, c.get("do_manh", 3), c.get("co_rui_ro", ""), "mới", "; ".join(warn)])
    with open("tin_hieu.tsv", "w", encoding="utf-8") as f:
        for r in out: f.write("\t".join(str(v).replace("\t", " ").replace("\n", " ") for v in r) + "\n")
    print(f"{len(out)} đạt, {failed} lỗi -> tin_hieu.tsv (cột: {', '.join(TIN_HIEU_COLS)})")

if __name__ == "__main__":
    {"brief": lambda: brief(sys.argv[2]), "check": lambda: check(sys.argv[2], sys.argv[3]), "tinhieu-check": lambda: tin_hieu_check(sys.argv[2], sys.argv[3])}[sys.argv[1]]()
