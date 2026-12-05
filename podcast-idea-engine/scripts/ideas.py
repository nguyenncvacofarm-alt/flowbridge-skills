import sys, json, re, collections, datetime, openpyxl

AXES = [("noi_dau","Nỗi đau"),("lang_kinh","Lăng kính"),("dang","Dạng postcard"),("hanh_dong","Hành động"),("giong","Giọng")]
HOOK_MIN, HOOK_MAX = 10, 14  # chep tu flowbridge-policy-guard (healing_podcast, canh 4s); nguoi viet ep 11-13
USABLE = {"đã kiểm", "neo khớp đoạn sách + người duyệt"}

def rows(wb, name, key):
    head, out = None, []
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
    print("Seed dùng được:", [s for s in rows(wb, "SEEDS", "ID") if s["Đồng ý dùng ý tưởng"] == "Có" and "VÍ DỤ" not in str(s["Ghi chú"])])
    print("Concept dùng được:", [(c["ID"], c["Nguyên tắc (kim chỉ nam)"]) for c in rows(wb, "CONCEPTS", "ID") if c["Kiểm chứng"] in USABLE])
    print("Bài học đã duyệt:", [l["Bài học"] for l in rows(wb, "LESSONS", "ID") if l["Trạng thái"] == "duyệt"])
    n = collections.Counter(h["Idea ID"] for h in hist)
    print("Idea ID đăng nhiều lần:", {k: v for k, v in n.items() if v > 1})

def check(path, cand):
    wb, ideas, hist = load(path)
    ax = rows(wb, "AXES", "Trục"); block = rows(wb, "LOAI_TRU", "ID")
    concepts = {c["ID"]: c for c in rows(wb, "CONCEPTS", "ID")}
    old = [(i["ID"], i["Hook AI chọn"], i["Luận điểm"]) for i in ideas] + [(h["Video ID"], h["Hook (câu mở)"], "") for h in hist]
    recent_text = " ".join(f'{i["Hook AI chọn"]} {i["Luận điểm"]} {i["Ghi chú"]}' for i in ideas[-14:]).lower()
    next_id = max([int(i["ID"][1:]) for i in ideas if re.fullmatch(r"I\d+", i["ID"])] or [0]) + 1
    out, seen, opener, failed = [], [], 0, 0
    for n, c in enumerate(json.load(open(cand, encoding="utf-8"))):
        err, warn = [], []
        for key, name in AXES:
            if c.get(key) not in [a["Giá trị"] for a in ax if a["Trục"] == name]: err.append(f"{name} không có trong AXES")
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
        for oid, oh, ot in old + seen:
            if sim(hook, oh) > 0.35 or (ot and sim(thesis, ot) > 0.35): err.append(f"gần trùng {oid}"); break
        prop = c.get("vat_chinh", "").strip().lower()
        if prop and (re.search(rf"(?<!\w){re.escape(prop)}(?!\w)", recent_text) or any(prop == p for p in [s.get("prop") for s in out])): err.append(f"vật chính '{prop}' mới dùng")
        con = concepts.get(c.get("concept_id"))
        if not con or con["Kiểm chứng"] not in USABLE: err.append("concept thiếu hoặc chưa kiểm")
        else:
            for w in re.split(r"[,;]", str(con["Từ KHÔNG dùng trong lời đọc"])):
                if w.strip() and re.search(rf"(?<!\w){re.escape(w.strip().lower())}(?!\w)", f"{hook} {thesis}".lower()): err.append(f"dùng từ cấm '{w.strip()}'")
            fit = str(con["Hợp nỗi đau (cách nhau bằng ;, trống = mọi nỗi đau)"]).strip()
            if fit and str(c.get("noi_dau") or "") not in fit: err.append("concept không nằm trong 'Hợp nỗi đau'")
            if c.get("noi_dau") and c["noi_dau"] in str(con["Không dùng với nỗi đau (cách nhau bằng ;)"]): err.append("concept không hợp nỗi đau")
        if c.get("noi_dau") == "Mất mát & chia ly": warn.append("bắt buộc duyệt tay")
        print(f"#{n+1}", "LỖI" if err else "ĐẠT", "|", hook, "|", "; ".join(err), "| CẢNH BÁO: " + "; ".join(warn) if warn else "")
        if err: failed += 1; continue
        seen.append((f"ứng viên #{n+1}", hook, thesis))
        note = f'Vật chính: {prop}. Tình huống: {c.get("tinh_huong","")}. Điểm: {c.get("diem","")}. {"; ".join(warn)}'
        out.append({"prop": prop, "row": [f"I{next_id+len(out):03d}", str(datetime.date.today())] + [c[k] for k, _ in AXES] +
                    [thesis, "", c.get("seed_id", ""), c["concept_id"], "nháp", "", note, hook, ""]})
    with open("ideas.tsv", "w", encoding="utf-8") as f:
        for o in out: f.write("\t".join(str(v).replace("\t", " ").replace("\n", " ") for v in o["row"]) + "\n")
    print(f"{len(out)} đạt, {failed} lỗi -> ideas.tsv")

if __name__ == "__main__":
    brief(sys.argv[2]) if sys.argv[1] == "brief" else check(sys.argv[2], sys.argv[3])
