#!/usr/bin/env python3
"""Đo kỹ thuật file WAV giọng đọc Radar Tài Chính.

Chỉ đo được: định dạng, âm lượng, quãng lặng, tốc độ đọc. KHÔNG đánh giá được giọng có hay,
ấm, có trọng lượng hay không (việc đó do người nghe). Cần ffmpeg và ffprobe.

Dùng:  python3 voice_qa.py file.wav [--text "lời đọc"] [--text-file x.txt] [--json]
Lời đọc có thể viết bằng chữ hoặc có chữ số kiểu Việt (1,25%  1.280  18.500 tỷ). Chữ số được quy đổi
sang số tiếng đọc ước tính để tính tốc độ (xem expand_digits).
"""
import argparse, json, re, subprocess, sys

# Ngưỡng mặc định khởi điểm (chưa chuẩn hóa theo bản tin thật), chỉnh sau khi nghe vài file.
THRESHOLDS = {
    "min_sample_rate": 24000,
    "max_peak_db": -1.0,
    "mean_db_range": (-24.0, -15.0),
    "max_inner_pause_s": 1.0,
    "no_pause_if_longer_than_s": 6.0,
    "max_lead_s": 0.5,
    "max_trail_s": 0.8,
    "active_rate_range": (4.5, 5.8),   # tiếng/giây khi đang đọc ("trung bình đến hơi nhanh")
    "silence_noise_db": -40,
    "silence_min_s": 0.25,
}


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=sample_rate,channels",
             "-of", "json", path])
    if r.returncode:
        sys.exit("Không đọc được file: " + r.stderr.strip())
    j = json.loads(r.stdout)
    st = j["streams"][0]
    return float(j["format"]["duration"]), int(st["sample_rate"]), int(st["channels"])


def analyze(path, dur):
    t = THRESHOLDS
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af",
             f"volumedetect,silencedetect=n={t['silence_noise_db']}dB:d={t['silence_min_s']}",
             "-f", "null", "-"])
    txt = r.stderr
    mean = float(re.search(r"mean_volume: (-?[\d.]+) dB", txt).group(1))
    peak = float(re.search(r"max_volume: (-?[\d.]+) dB", txt).group(1))
    starts = [max(0.0, float(x)) for x in re.findall(r"silence_start: (-?[\d.]+)", txt)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+) \|", txt)]
    sil = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else dur
        sil.append((s, e))
    lead = sil[0][1] - sil[0][0] if sil and sil[0][0] < 0.05 else 0.0
    trail = sil[-1][1] - sil[-1][0] if sil and sil[-1][1] > dur - 0.05 and sil[-1][0] > 0.05 else 0.0
    inner = [(s, e) for (s, e) in sil
             if not (s < 0.05) and not (e > dur - 0.05)]
    return mean, peak, lead, trail, inner


def int_syllables(n, lead=True):
    """Số tiếng khi đọc số nguyên n kiểu Việt (không đọc chính xác từng chữ, chỉ đếm tiếng)."""
    if n == 0:
        return 1  # "không"
    units = ["", "nghìn", "triệu", "tỷ"]
    groups = []
    while n:
        groups.append(n % 1000)
        n //= 1000
    total = 0
    for idx in range(len(groups) - 1, -1, -1):
        g = groups[idx]
        if g == 0:
            continue
        a, b, c = g // 100, (g // 10) % 10, g % 10
        first = idx == len(groups) - 1          # nhóm đầu không đọc "không trăm", "lẻ"
        if a or not first:
            total += 2                           # "<a> trăm" (nhóm sau luôn đọc đủ hàng trăm)
        if b == 0:
            total += (1 if c else 0) + (1 if (c and (a or not first)) else 0)   # "lẻ" + chữ số
        elif b == 1:
            total += 1 + (1 if c else 0)         # "mười" + chữ số
        else:
            total += 2 + (1 if c else 0)         # "<b> mươi" + chữ số
        if idx < len(units):
            total += 1 if units[idx] else 0
        else:
            total += 1                           # nghìn tỷ... coi như thêm 1 tiếng
    return total


NUM = re.compile(r"(?<![\w.,])([-+−])?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(%)?")


def expand_digits(text):
    """Thay mỗi số bằng chuỗi "x" có đúng số tiếng đọc ước tính để count_syllables đếm được.
    Dấu chấm là phân tách nghìn, dấu phẩy là thập phân (kiểu Việt). Sai số vài tiếng với số lạ.
    Trả (text mới, số lần quy đổi)."""
    hits = 0

    def sub(m):
        nonlocal hits
        hits += 1
        sign, ip, dp, pct = m.groups()
        n = int_syllables(int(ip.replace(".", "")))
        if sign == "-" or sign == "−":
            n += 1                               # "âm"
        elif sign == "+":
            n += 1                               # "cộng"
        if dp:
            n += 1 + len(dp)                     # "phẩy" + từng chữ số
        if pct:
            n += 2                               # "phần trăm"
        return " " + " ".join(["x"] * n) + " "
    return NUM.sub(sub, text), hits


def count_syllables(text):
    # Đếm theo tiếng đọc: tách theo khoảng trắng và gạch ngang (luật của repo).
    t = re.sub(r"[-–—/]", " ", text)
    return len([w for w in t.split() if re.search(r"\w", w)])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("wav")
    ap.add_argument("--text")
    ap.add_argument("--text-file")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    t = THRESHOLDS
    text = a.text or (open(a.text_file, encoding="utf-8").read() if a.text_file else "")

    dur, sr, ch = probe(a.wav)
    mean, peak, lead, trail, inner = analyze(a.wav, dur)
    body = dur - lead - trail
    pause_total = sum(e - s for s, e in inner)
    out = {"duration_s": round(dur, 2), "sample_rate": sr, "channels": ch,
           "mean_db": mean, "peak_db": peak, "lead_s": round(lead, 2), "trail_s": round(trail, 2),
           "inner_pauses_s": [round(e - s, 2) for s, e in inner]}
    warns = []

    if sr < t["min_sample_rate"]:
        warns.append(f"tần số lấy mẫu {sr} Hz thấp hơn {t['min_sample_rate']} Hz")
    if ch != 1:
        warns.append(f"{ch} kênh, nên dùng mono")
    if peak > t["max_peak_db"]:
        warns.append(f"đỉnh {peak} dB, nguy cơ vỡ tiếng")
    lo, hi = t["mean_db_range"]
    if not lo <= mean <= hi:
        warns.append(f"âm lượng trung bình {mean} dB ngoài khoảng {lo} đến {hi} dB")
    if lead > t["max_lead_s"]:
        warns.append(f"lặng đầu {lead:.2f} giây, nên cắt")
    if trail > t["max_trail_s"]:
        warns.append(f"lặng cuối {trail:.2f} giây, nên cắt")
    long_p = [round(e - s, 2) for s, e in inner if e - s > t["max_inner_pause_s"]]
    if long_p:
        warns.append(f"có quãng lặng dài giữa câu: {long_p} giây")
    if not inner and body > t["no_pause_if_longer_than_s"]:
        warns.append("không có nhịp nghỉ nào, có thể đọc đều đều")

    if text:
        text_n, n_digit = expand_digits(text)
        syl = count_syllables(text_n)
        speech = max(body - pause_total, 0.01)
        out.update({"syllables": syl,
                    "rate_active_per_s": round(syl / speech, 2),
                    "rate_with_pauses_per_s": round(syl / max(body, 0.01), 2)})
        if n_digit:
            out["numbers_expanded"] = n_digit
            out["note"] = (f"{n_digit} số đã quy đổi sang số tiếng đọc ước tính; "
                           "giọng chưa xác nhận đọc đúng chữ số thì hãy viết số bằng chữ")
        rlo, rhi = t["active_rate_range"]
        if not rlo <= out["rate_active_per_s"] <= rhi:
            warns.append(f"tốc độ khi đọc {out['rate_active_per_s']} tiếng/giây ngoài khoảng {rlo}-{rhi}")
    out["warnings"] = warns

    if a.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return
    print(f"Độ dài {out['duration_s']} giây, {sr} Hz, {ch} kênh")
    print(f"Âm lượng trung bình {mean} dB, đỉnh {peak} dB")
    print(f"Lặng đầu {out['lead_s']} giây, lặng cuối {out['trail_s']} giây, nghỉ giữa câu {out['inner_pauses_s']}")
    if out.get("note"):
        print("Ghi chú: " + out["note"])
    if text:
        print(f"{out['syllables']} tiếng: {out['rate_active_per_s']} tiếng/giây khi đang đọc, "
              f"{out['rate_with_pauses_per_s']} tính cả nhịp nghỉ")
    print("Cảnh báo: " + ("không" if not warns else ""))
    for w in warns:
        print(" - " + w)
    print("Lưu ý: script không đo được chất giọng, cần người nghe duyệt theo voice_qa_checklist.md.")


if __name__ == "__main__":
    main()
