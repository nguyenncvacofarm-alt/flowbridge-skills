#!/usr/bin/env python3
"""
compose_radar.py - ghep video Radar Tai Chinh (anh + clip video + giong TTS + so lieu + the ket).
Chay: echo '<base64 JSON>' | base64 -d | python3 compose_radar.py   (giong compose_cli.py cua Podcast)
In ra DONG CUOI la JSON: {"status": "SUCCESS", "file": ..., "duration_s": ..., "warnings": [...]}  hoac FAILED.

Spec JSON:
{
  "name": "radar_20261130_1139", "width": 720, "height": 1280, "fps": 30,
  "out_dir": "/opt/flowbridge-radar/composed",           (tuy chon)
  "tts_url": "http://127.0.0.1:8090/tts", "voice": "custom_co_nam",
  "ambient_volume": 0.2, "gap_s": 0.35, "font": "/duong/dan/font.ttf" (tuy chon),
  "scenes": [
    {"id": 1, "kind": "video", "voiceover": "...", "media": ["/path/clip.mp4"]},
    {"id": 2, "kind": "image", "voiceover": "...", "media": ["/a.png", "/b.png"], "stat": {"value": "8.113 tỷ đồng", "label": "Khớp lệnh HoSE"}},
    {"id": 9, "kind": "endcard", "voiceover": "...", "title": "Radar Tài Chính", "line": "...", "disclaimer": "..."}
  ]
}
Do hoa giai thich (tuy chon, moi scene 1 cai; co overlay thi khong ve "stat" cua scene do):
  "overlay": {"type": "chain", "groups": [{"title": "PHÚ NHUẬN", "tone": "up", "items": ["A", "B", "C"]}]}   (1-2 nhom, moi nhom 2-3 o)
  "overlay": {"type": "sides", "items": [{"tag": "ĐƯỢC LỢI", "tone": "up", "who": "...", "why": "..."}, ...]}   (1-2 the)
  tone: up (xanh), down (do), con lai la vang. Overlay sai dinh dang thi bo qua va ghi warnings, khong lam hong video.
Moi scene co the them "audio_path" de dung san file giong (bo qua TTS).
Phu de: bat san. Lay scene "caption" neu co, khong thi lay "voiceover". Tat bang "subtitles": false.
Giong doc dai tung scene quyet dinh thoi luong; khoang lang dai hon ~0.3s trong giong duoc nen con ~0.45s.
"""
import sys, os, json, base64, subprocess, tempfile, shutil, re, uuid, urllib.request

TTS_URL = os.environ.get("FLOWBRIDGE_TTS_URL", "http://127.0.0.1:8090/tts")
FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]
# Khoang lang dai hon ~0.3s bi cat con ~0.45s (0.3 + 0.15); lang ngan hon giu nguyen. Luu y: ffmpeg giu stop_duration + stop_silence.
SILENCE_FILTER = "silenceremove=stop_periods=-1:stop_threshold=-38dB:stop_duration=0.3:stop_silence=0.15"


class Fail(Exception):
    def __init__(self, code, msg):
        super().__init__(msg)
        self.code, self.msg = code, msg


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise Fail("FFMPEG", (p.stderr or p.stdout)[-500:])
    return p.stdout


def probe_dur(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).strip()
    try:
        return float(out)
    except ValueError:
        raise Fail("PROBE", "khong doc duoc do dai: " + path)


def has_audio(path):
    out = run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", path])
    return bool(out.strip())


def find_font(spec):
    cands = ([spec["font"]] if spec.get("font") else []) + FONT_CANDIDATES
    try:
        cands.append(subprocess.run(["fc-match", "-f", "%{file}", "sans:bold:lang=vi"], capture_output=True, text=True).stdout.strip())
    except Exception:
        pass
    for c in cands:
        if c and os.path.exists(c):
            return c
    raise Fail("NO_FONT", "khong tim thay phong chu co dau tieng Viet (cai fonts-noto-core hoac chi dinh spec.font)")


def gen_tts(text, voice, dest, url):
    boundary = uuid.uuid4().hex
    body = b"".join(
        ('--%s\r\nContent-Disposition: form-data; name="%s"\r\n\r\n%s\r\n' % (boundary, k, v)).encode("utf-8")
        for k, v in (("text", text), ("voice", voice))
    ) + ("--%s--\r\n" % boundary).encode()
    req = urllib.request.Request(url, data=body, headers={"Content-Type": "multipart/form-data; boundary=" + boundary})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            data = r.read()
    except Exception as e:
        raise Fail("TTS_ERROR", "goi TTS loi: %s" % e)
    if len(data) < 2000:
        raise Fail("TTS_EMPTY", "TTS tra ve file qua nho (%d byte)" % len(data))
    with open(dest, "wb") as f:
        f.write(data)


# Doi cach doc cho TTS ve chu viet (nguoc voi bang PRON trong gatekeeper_radar.js)
DISPLAY = [("gi đi pi", "GDP"), ("xi pi ai", "CPI"), ("i ti ép", "ETF")]


def caption_chunks(text, max_line=24):
    # Chia loi doc thanh tung cum toi da 2 dong; ngat cum o dau cau / dau phay
    for said, shown in DISPLAY:
        text = text.replace(said, shown)
    chunks = []
    for clause in re.split(r"(?<=[.,;:?!…])\s+", text.strip()):
        lines = []
        for w in clause.split():
            if lines and len(lines[-1]) + 1 + len(w) <= max_line:
                lines[-1] += " " + w
            else:
                lines.append(w)
        if len(lines) % 2 and len(lines) > 2:
            # tranh cum cuoi chi co mot dong le loi: chuyen bot mot tu xuong
            head, _, tail = lines[-2].rpartition(" ")
            if head and len(tail) + 1 + len(lines[-1]) <= max_line:
                lines[-2], lines[-1] = head, tail + " " + lines[-1]
        chunks += [lines[k:k + 2] for k in range(0, len(lines), 2)]
    return chunks


def speech_weight(chunk):
    # uoc luong thoi gian doc: moi tu 1, moi chu so 1 (so doc dai hon chu), ngat cau them 1
    t = " ".join(chunk)
    return len(t.split()) + len(re.findall(r"\d", t)) + (1 if t[-1:] in ".,;:?!…" else 0)


def subtitle_filters(font, tmp, i, text, dur, W, H):
    chunks = caption_chunks(text)
    total = sum(speech_weight(c) for c in chunks)
    size, step, out, t = int(W / 17), int(W / 17 * 1.45), [], 0.0
    for k, c in enumerate(chunks):
        end = t + dur * speech_weight(c) / total
        for j, line in enumerate(c):
            f = write_text(tmp, "cap%d_%d_%d.txt" % (i, k, j), line)
            out.append("drawtext=fontfile='%s':textfile='%s':expansion=none:fontcolor=white:fontsize=%d"
                       ":borderw=4:bordercolor=black@0.85:x=(w-text_w)/2:y=%d:enable='gte(t,%.3f)*lt(t,%.3f)'"
                       % (font, f, fit(line, size, W), int(H * 0.68) + j * step, t, end if k < len(chunks) - 1 else 1e6))
        t = end
    return out


TONES = {"up": "0x34d399", "down": "0xf87171"}


def overlay_filters(font, tmp, i, ov, dur, W, H):
    # Ve the chu bang drawbox + drawtext; tung phan hien dan theo giong doc. Vung ve 13%-64% chieu cao, phu de o duoi.
    out, n = [], [0]

    def box(x, y, w, h, color, t):
        out.append("drawbox=x=%d:y=%d:w=%d:h=%d:color=%s:t=fill:enable='gte(t,%.3f)'" % (x, y, w, h, color, t))

    def text(s, size, color, x, y, maxw, t):
        n[0] += 1
        f = write_text(tmp, "ov%d_%d.txt" % (i, n[0]), s)
        size = min(int(size), int(maxw / ((0.78 if s.isupper() else 0.68) * max(len(s), 1))))
        out.append("drawtext=fontfile='%s':textfile='%s':expansion=none:fontcolor=%s:fontsize=%d:x=%s:y=%d-text_h/2:enable='gte(t,%.3f)'"
                   % (font, f, color, size, x, y, t))

    def clean(v):
        v = " ".join(str(v or "").split())
        if not v or len(v) > 34:
            raise ValueError("chu trong o phai co 1-34 ky tu: '%s'" % v)
        return v

    x, w = int(W * 0.07), int(W * 0.86)
    bar = max(6, int(W * 0.013))
    if ov.get("type") == "chain":
        groups = ov.get("groups") or []
        if not 1 <= len(groups) <= 2 or any(not 2 <= len(g.get("items") or []) <= 3 for g in groups):
            raise ValueError("chain can 1-2 nhom, moi nhom 2-3 o")
        total = sum(len(g["items"]) for g in groups)
        th, bh, ah, gg = int(H * 0.034), int(H * 0.050), int(H * 0.022), int(H * 0.02)
        y, k = int(H * 0.13), 0
        for g in groups:
            color, t = TONES.get(g.get("tone"), "0xfbbf24"), 0.2 + dur * 0.7 * k / total
            if g.get("title"):
                box(x, y, w, th, "0x0a121e@0.86", t)
                text(clean(g["title"]), H * 0.022, color, str(x + bar * 2), y + th // 2, w * 0.86, t)
            y += th
            for j, item in enumerate(g["items"]):
                t = 0.2 + dur * 0.7 * k / total
                if j:
                    cx = W // 2
                    for r in range(4):   # mui ten xuong ghep tu cac vach, khong phu thuoc phong chu
                        aw, rh = int(W * 0.05 * (4 - r) / 4), max(2, ah // 5)
                        box(cx - aw // 2, y + rh // 2 + r * rh, aw, rh, color, t)
                    y += ah
                box(x, y, w, bh, "0x0a121e@0.86", t)
                box(x, y, bar, bh, color, t)
                text(clean(item), H * 0.026, "white", "(w-text_w)/2", y + bh // 2, w * 0.86, t)
                y += bh
                k += 1
            y += gg
    elif ov.get("type") == "sides":
        items = ov.get("items") or []
        if not 1 <= len(items) <= 2:
            raise ValueError("sides can 1-2 the")
        ch, y = int(H * 0.17), int(H * 0.22)
        for k, it in enumerate(items):
            color, t = TONES.get(it.get("tone"), "0xfbbf24"), 0.2 + dur * 0.5 * k
            tx = str(x + bar * 3)
            box(x, y, w, ch, "0x0a121e@0.86", t)
            box(x, y, bar, ch, color, t)
            text(clean(it.get("tag")), H * 0.026, color, tx, y + int(ch * 0.20), w * 0.86, t)
            text(clean(it.get("who")), H * 0.030, "white", tx, y + int(ch * 0.50), w * 0.86, t)
            text(clean(it.get("why")), H * 0.024, "0xcbd5e1", tx, y + int(ch * 0.79), w * 0.86, t)
            y += ch + int(H * 0.025)
    else:
        raise ValueError("type phai la chain hoac sides")
    return out


def drawtext(font, textfile, size, color, y, box=True, fade=0.4):
    # textfile: tranh loi escape ky tu dac biet va dau tieng Viet
    alpha = "alpha='if(lt(t,%.2f),0,if(lt(t,%.2f),(t-%.2f)/0.5,1))'" % (fade, fade + 0.5, fade)
    b = ":box=1:boxcolor=0x000000@0.38:boxborderw=26" if box else ""
    return ("drawtext=fontfile='%s':textfile='%s':expansion=none:fontcolor=%s:fontsize=%d:x=(w-text_w)/2:y=%s:%s%s"
            % (font, textfile, color, size, y, alpha, b))


def fit(text, max_size, W, margin=0.84):
    # uoc luong be rong chu ~0.6 * co chu; co lai neu dong qua dai de khong cham mep man hinh
    return max(int(W / 40), min(int(max_size), int(W * margin / (0.6 * max(len(text), 1)))))


def write_text(tmp, name, text):
    p = os.path.join(tmp, name)
    with open(p, "w", encoding="utf-8") as f:
        f.write(text)
    return p


def main(spec):
    W, H = int(spec.get("width", 720)), int(spec.get("height", 1280))
    FPS = int(spec.get("fps", 30))
    gap = float(spec.get("gap_s", 0.35))
    amb = float(spec.get("ambient_volume", 0.2))
    tts_url = spec.get("tts_url") or TTS_URL
    scenes = spec.get("scenes") or []
    if not scenes:
        raise Fail("SPEC", "thieu scenes")
    font = find_font(spec)
    name = re.sub(r"[^A-Za-z0-9_-]", "_", str(spec.get("name") or "radar"))
    out_dir = spec.get("out_dir") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "composed")
    os.makedirs(out_dir, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="radar_")
    warnings = []
    try:
        seg_files = []
        for i, sc in enumerate(scenes):
            sid, kind = sc.get("id", i + 1), sc.get("kind")
            if kind not in ("video", "image", "endcard"):
                raise Fail("SPEC", "scene %s: kind phai la video, image hoac endcard" % sid)
            media = [str(m) for m in (sc.get("media") or [])]
            for m in media:
                if not os.path.exists(m):
                    raise Fail("MEDIA_MISSING", "scene %s: khong thay file %s" % (sid, m))
            if kind != "endcard" and not media:
                raise Fail("MEDIA_MISSING", "scene %s (%s) chua co media" % (sid, kind))

            # --- 1. giong doc ---
            raw = os.path.join(tmp, "narr_raw_%d" % i)
            if sc.get("audio_path"):
                if not os.path.exists(sc["audio_path"]):
                    raise Fail("AUDIO_MISSING", "scene %s: audio_path khong ton tai" % sid)
                shutil.copy(sc["audio_path"], raw)
            elif str(sc.get("voiceover") or "").strip():
                gen_tts(str(sc["voiceover"]).strip(), sc.get("voice") or spec.get("voice") or "custom_co_nam", raw, tts_url)
            else:
                raise Fail("NO_VOICE", "scene %s khong co voiceover hoac audio_path" % sid)
            narr = os.path.join(tmp, "narr_%d.wav" % i)
            run(["ffmpeg", "-y", "-i", raw, "-af", SILENCE_FILTER + ",aresample=48000", "-ac", "1", narr])
            T = probe_dur(narr) + (0.8 if kind == "endcard" else gap)

            # --- 2. hinh (khong tieng) ---
            vid = os.path.join(tmp, "v_%d.mp4" % i)
            if kind == "image":
                parts = []
                n = len(media)
                frames = max(2, int(round(T / n * FPS)))
                for j, img in enumerate(media):
                    part = os.path.join(tmp, "img_%d_%d.mp4" % (i, j))
                    z = ("1+0.16*on/%d" % frames) if j % 2 == 0 else ("1.16-0.16*on/%d" % frames)
                    vf = ("scale=%d:%d:force_original_aspect_ratio=increase,crop=%d:%d,"
                          "zoompan=z='%s':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=%d:s=%dx%d:fps=%d,format=yuv420p"
                          % (W * 2, H * 2, W * 2, H * 2, z, frames, W, H, FPS))
                    run(["ffmpeg", "-y", "-i", img, "-vf", vf, "-frames:v", str(frames), "-an", "-r", str(FPS), part])
                    parts.append(part)
                lst = os.path.join(tmp, "list_%d.txt" % i)
                with open(lst, "w") as f:
                    f.write("".join("file '%s'\n" % p for p in parts))
                run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", vid])
            elif kind == "video":
                clip = media[0]
                cd = probe_dur(clip)
                if T - cd > 1.5:
                    warnings.append("scene %s: clip %.1fs ngan hon giong %.1fs, dong khung cuoi %.1fs" % (sid, cd, T, T - cd))
                pad = max(0.0, T - cd) + 0.2
                vf = ("scale=%d:%d:force_original_aspect_ratio=increase,crop=%d:%d,fps=%d,"
                      "tpad=stop_mode=clone:stop_duration=%.2f,format=yuv420p" % (W, H, W, H, FPS, pad))
                run(["ffmpeg", "-y", "-i", clip, "-vf", vf, "-t", "%.3f" % T, "-an", vid])
            else:  # endcard
                title = sc.get("title") or "Radar Tài Chính"
                line = sc.get("line") or ""
                disc = sc.get("disclaimer") or "Nội dung thông tin, không phải khuyến nghị đầu tư"
                tf = [write_text(tmp, "t%d_%d.txt" % (i, k), s) for k, s in enumerate((title, line, disc))]
                vf = ",".join([
                    "drawbox=x=(iw-iw*0.34)/2:y=ih*0.46:w=iw*0.34:h=4:color=0x22d3ee@0.9:t=fill",
                    drawtext(font, tf[0], fit(title, W / 9, W), "white", "h*0.36", box=False, fade=0.2),
                    drawtext(font, tf[1], fit(line, W / 22, W), "0x22d3ee", "h*0.50", box=False, fade=0.5),
                    drawtext(font, tf[2], fit(disc, W / 34, W), "white@0.7", "h*0.90", box=False, fade=0.8),
                    "format=yuv420p",
                ])
                run(["ffmpeg", "-y", "-f", "lavfi", "-i", "color=c=0x0a1f3d:s=%dx%d:r=%d:d=%.3f" % (W, H, FPS, T), "-vf", vf, "-an", vid])

            # --- 3. so lieu (stat) phu len hinh ---
            ovf = []
            if sc.get("overlay") and kind != "endcard":
                try:
                    ov = sc["overlay"]
                    ov = json.loads(ov) if isinstance(ov, str) else ov
                    ovf = overlay_filters(font, tmp, i, ov, probe_dur(narr), W, H)
                except (ValueError, TypeError, AttributeError, KeyError) as e:
                    warnings.append("scene %s: bo do hoa (%s)" % (sid, e))
            if ovf:
                out4 = os.path.join(tmp, "ovl_%d.mp4" % i)
                run(["ffmpeg", "-y", "-i", vid, "-vf", ",".join(ovf), "-an", out4])
                vid = out4
            stat = None if ovf else sc.get("stat")
            if stat and stat.get("value") and kind != "endcard":
                tv = write_text(tmp, "sv_%d.txt" % i, str(stat["value"]))
                tl = write_text(tmp, "sl_%d.txt" % i, str(stat.get("label") or ""))
                vsz = fit(str(stat["value"]), W / 8, W)
                parts_vf = [drawtext(font, tv, vsz, "white", "h*0.14")]
                if stat.get("label"):
                    parts_vf.append(drawtext(font, tl, fit(str(stat["label"]), W / 20, W), "0x22d3ee", "h*0.14+%d" % int(vsz * 1.9)))
                out2 = os.path.join(tmp, "vs_%d.mp4" % i)
                run(["ffmpeg", "-y", "-i", vid, "-vf", ",".join(parts_vf), "-an", out2])
                vid = out2

            # --- 3b. phu de ---
            text = str(sc.get("caption") or sc.get("voiceover") or "").strip()
            if spec.get("subtitles", True) and text and kind != "endcard":
                out3 = os.path.join(tmp, "sub_%d.mp4" % i)
                run(["ffmpeg", "-y", "-i", vid, "-vf", ",".join(subtitle_filters(font, tmp, i, text, probe_dur(narr), W, H)), "-an", out3])
                vid = out3

            # --- 4. am thanh scene: giong + (tieng nen cua clip video nho) ---
            aud = os.path.join(tmp, "a_%d.wav" % i)
            if kind == "video" and has_audio(media[0]) and amb > 0:
                fc = ("[0:a]apad=whole_dur=%.3f[n];[1:a]volume=%.3f,apad=whole_dur=%.3f[b];"
                      "[n][b]amix=inputs=2:normalize=0:duration=first[o]" % (T, amb, T))
                run(["ffmpeg", "-y", "-i", narr, "-i", media[0], "-filter_complex", fc, "-map", "[o]", "-t", "%.3f" % T, "-ar", "48000", "-ac", "1", aud])
            else:
                run(["ffmpeg", "-y", "-i", narr, "-af", "apad=whole_dur=%.3f" % T, "-t", "%.3f" % T, "-ar", "48000", "-ac", "1", aud])

            seg = os.path.join(tmp, "seg_%d.mp4" % i)
            run(["ffmpeg", "-y", "-i", vid, "-i", aud, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "160k", "-shortest", seg])
            seg_files.append(seg)

        # --- 5. noi + chuan hoa am luong ---
        lst = os.path.join(tmp, "all.txt")
        with open(lst, "w") as f:
            f.write("".join("file '%s'\n" % s for s in seg_files))
        cat = os.path.join(tmp, "cat.mp4")
        run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", cat])
        final = os.path.join(out_dir, name + ".mp4")
        run(["ffmpeg", "-y", "-i", cat, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", final])
        return {"status": "SUCCESS", "file": final, "duration_s": round(probe_dur(final), 2), "scenes": len(scenes), "warnings": warnings}
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    try:
        spec = json.loads(sys.stdin.read())
        res = main(spec)
    except Fail as e:
        res = {"status": "FAILED", "error_code": e.code, "error": e.msg, "file": None, "warnings": []}
    except Exception as e:  # noqa
        res = {"status": "FAILED", "error_code": "UNEXPECTED", "error": str(e)[:400], "file": None, "warnings": []}
    print(json.dumps(res, ensure_ascii=False))
