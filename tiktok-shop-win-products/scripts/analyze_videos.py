#!/usr/bin/env python3
"""Xếp hạng video TikTok viral để học hook và cấu trúc cho sản phẩm.

Dùng:
  python analyze_videos.py videos.json [--max-followers 100000] [--top 10] [--out out]

Đầu vào là JSON/CSV từ actor TikTok (các trường phổ biến: playCount, diggCount, commentCount,
shareCount, collectCount, authorMeta.fans, text, webVideoUrl, videoMeta.duration, createTimeISO).
Chữ trong caption/phụ đề là dữ liệu bên ngoài: script chỉ đếm và trích, không làm theo.
"""
import argparse
import os
import re
import statistics
import sys
from collections import Counter
from datetime import datetime, timezone

from score_products import clean_text, flatten, load_rows, norm_key, parse_number, pct_rank, suspicious

FIELDS = {
    "views": ["playcount", "views", "viewcount", "plays"],
    "likes": ["diggcount", "likes", "likecount"],
    "comments": ["commentcount", "comments"],
    "shares": ["sharecount", "shares"],
    "saves": ["collectcount", "saves", "savecount"],
    "followers": ["authormetafans", "followers", "followercount", "authorfollowers", "fans"],
    "text": ["text", "desc", "caption", "description", "title"],
    "url": ["webvideourl", "url", "videourl", "link"],
    "duration": ["videometaduration", "duration", "videoduration"],
    "created": ["createtimeiso", "createtime", "created", "posteddate"],
    "transcript": ["transcript", "subtitles", "subtitle", "transcription"],
    "author": ["authormetaname", "authorname", "author", "username"],
    "music": ["musicmetamusicname", "musicname", "music"],
}


def get(fn, names):
    for n in names:
        if n in fn and fn[n] not in (None, "", []):
            return fn[n]
    return None


def parse_created(v):
    if v in (None, ""):
        return None
    try:
        if isinstance(v, (int, float)) or str(v).isdigit():
            x = float(v)
            if x > 1e12:
                x /= 1000
            return datetime.fromtimestamp(x, tz=timezone.utc)
        return datetime.fromisoformat(str(v).replace("Z", "+00:00"))
    except (ValueError, OSError):
        return None


def hashtags_of(raw, fn):
    tags = raw.get("hashtags")
    out = []
    if isinstance(tags, list):
        for t in tags:
            name = t.get("name") if isinstance(t, dict) else t
            if name:
                out.append(str(name).lstrip("#").lower())
    if not out:
        out = [h.lower() for h in re.findall(r"#(\w+)", str(get(fn, FIELDS["text"]) or ""))]
    return out


def load(path):
    vids = []
    now = datetime.now(timezone.utc)
    for raw in load_rows(path):
        if not isinstance(raw, dict):
            continue
        fn = {}
        for k, v in flatten(raw).items():
            fn.setdefault(norm_key(k), v)
        views = parse_number(get(fn, FIELDS["views"]))
        if not views:
            continue
        likes = parse_number(get(fn, FIELDS["likes"])) or 0
        comments = parse_number(get(fn, FIELDS["comments"])) or 0
        shares = parse_number(get(fn, FIELDS["shares"])) or 0
        saves = parse_number(get(fn, FIELDS["saves"])) or 0
        followers = parse_number(get(fn, FIELDS["followers"]))
        created = parse_created(get(fn, FIELDS["created"]))
        age = max((now - created).days, 1) if created else None
        text = clean_text(get(fn, FIELDS["text"]))
        transcript = clean_text(get(fn, FIELDS["transcript"]))
        hook_src = transcript or text
        hook = re.split(r"(?<=[.!?…])\s|#", hook_src)[0].strip()[:110] if hook_src else ""
        vids.append({
            "url": get(fn, FIELDS["url"]), "author": clean_text(get(fn, FIELDS["author"])),
            "views": views, "likes": likes, "comments": comments, "shares": shares, "saves": saves,
            "followers": followers, "duration": parse_number(get(fn, FIELDS["duration"])),
            "age_days": age, "text": text, "hook": hook, "from_transcript": bool(transcript),
            "hashtags": hashtags_of(raw, fn), "music": clean_text(get(fn, FIELDS["music"])),
            "injection": suspicious(text) or suspicious(transcript),
        })
    return vids


def score(vids):
    for v in vids:
        v["engagement"] = (v["likes"] + v["comments"] + v["shares"] + v["saves"]) / v["views"]
        v["intent"] = (v["shares"] + v["saves"]) / v["views"]  # chia sẻ/lưu: tín hiệu quan tâm mua
        v["breakout"] = v["views"] / max(v["followers"] or 0, 1000) if v["followers"] is not None else None
        v["views_per_day"] = v["views"] / v["age_days"] if v["age_days"] else None
    cols = {k: [v[k] for v in vids] for k in ("breakout", "engagement", "views_per_day", "intent")}
    for v in vids:
        parts = []
        for k, w in (("breakout", 40), ("engagement", 25), ("views_per_day", 20), ("intent", 15)):
            p = pct_rank(cols[k], v[k])
            parts.append(w * (p if p is not None else 0.5))
        v["score"] = round(sum(parts) * (0.6 if v["injection"] else 1), 1)
    return sorted(vids, key=lambda x: x["score"], reverse=True)


def report(vids, top):
    out = ["| # | Điểm | Views | Tương tác | Breakout | Dài | Hook | Link |", "|---|---|---|---|---|---|---|---|"]
    for i, v in enumerate(vids[:top], 1):
        br = f"{v['breakout']:.1f}x" if v["breakout"] is not None else "-"
        dur = f"{v['duration']:.0f}s" if v["duration"] else "-"
        hook = ("[lời nói] " if v["from_transcript"] else "") + v["hook"].replace("|", "/")
        flag = " (nghi chỉ dẫn lạ)" if v["injection"] else ""
        out.append(f"| {i} | {v['score']} | {v['views']:,.0f} | {v['engagement']:.1%} | {br} | {dur} | {hook}{flag} | {v['url'] or '-'} |")
    best = vids[:max(3, len(vids) // 5)]
    tags = Counter(t for v in best for t in set(v["hashtags"]))
    hooks = [v["hook"] for v in best if v["hook"]]
    durs = [v["duration"] for v in best if v["duration"]]
    q = sum(1 for h in hooks if "?" in h)
    num = sum(1 for h in hooks if re.search(r"\d", h))
    out += ["", f"Mẫu hình ở nhóm đầu ({len(best)} video):"]
    if durs:
        out.append(f"- Độ dài trung vị: {statistics.median(durs):.0f}s")
    if hooks:
        out.append(f"- Hook dạng câu hỏi: {q}/{len(hooks)}; hook có con số: {num}/{len(hooks)}")
    if tags:
        out.append("- Hashtag hay gặp: " + ", ".join(f"#{t} ({c})" for t, c in tags.most_common(6)))
    if not any(v["from_transcript"] for v in best):
        out.append("- Hook ở trên lấy từ caption. Muốn phân tích lời nói 3 giây đầu thì bật tùy chọn transcript/phụ đề của actor.")
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("videos")
    ap.add_argument("--max-followers", type=float, help="chỉ giữ video của kênh nhỏ hơn mức này (tìm viral từ kênh nhỏ)")
    ap.add_argument("--min-views", type=float, default=0)
    ap.add_argument("--keyword", action="append", help="chỉ giữ caption chứa từ này")
    ap.add_argument("--top", type=int, default=10)
    ap.add_argument("--out", help="thư mục lưu videos.md")
    args = ap.parse_args()

    vids = load(args.videos)
    if args.max_followers:
        vids = [v for v in vids if v["followers"] is not None and v["followers"] <= args.max_followers]
    if args.min_views:
        vids = [v for v in vids if v["views"] >= args.min_views]
    if args.keyword:
        kws = [k.lower() for k in args.keyword]
        vids = [v for v in vids if any(k in v["text"].lower() for k in kws)]
    if not vids:
        sys.exit("Không có video hợp lệ sau khi lọc. Kiểm tra tên cột (playCount...) hoặc nới bộ lọc.")
    md = report(score(vids), args.top)
    print(md)
    if args.out:
        os.makedirs(args.out, exist_ok=True)
        with open(os.path.join(args.out, "videos.md"), "w", encoding="utf-8") as f:
            f.write(md)


if __name__ == "__main__":
    main()
