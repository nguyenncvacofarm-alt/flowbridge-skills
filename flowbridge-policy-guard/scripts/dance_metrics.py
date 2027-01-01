#!/usr/bin/env python3
"""Do chuyen dong trong video nhay. In ra 1 dong JSON.

Cai:  pip install "mediapipe==0.10.21" opencv-python-headless   (Python 3.9-3.12)
Dung: python3 dance_metrics.py render.mp4
      python3 dance_metrics.py render.mp4 --ref mau.mp4
"""
import argparse, json, sys
import cv2, numpy as np

# landmark MediaPipe: (dau A, dinh goc, dau B)
ANGLES = {
    "khuyu_trai": (11, 13, 15), "khuyu_phai": (12, 14, 16),
    "vai_trai": (13, 11, 23), "vai_phai": (14, 12, 24),
    "hong_trai": (11, 23, 25), "hong_phai": (12, 24, 26),
    "goi_trai": (23, 25, 27), "goi_phai": (24, 26, 28),
}
BODY = [11, 12, 23, 24, 25, 26, 27, 28]
MIN_VIS = 0.5


def read_poses(path, fps_out=12):
    import mediapipe as mp
    cap = cv2.VideoCapture(path)
    if not cap.isOpened():
        raise SystemExit(json.dumps({"ok": False, "loi": "khong mo duoc video"}))
    fps = cap.get(cv2.CAP_PROP_FPS) or 24
    times, pts, total, i, next_t = [], [], 0, 0, 0.0
    with mp.solutions.pose.Pose(model_complexity=1) as pose:
        while True:
            ok, frame = cap.read()
            if not ok:
                break
            t = i / fps
            i += 1
            if t + 1e-6 < next_t:
                continue
            next_t += 1 / fps_out
            total += 1
            res = pose.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
            if not res.pose_landmarks:
                continue
            h, w = frame.shape[:2]
            # doi ra pixel de goc khong bi meo theo ti le khung hinh
            p = np.array([[l.x * w, l.y * h, l.visibility] for l in res.pose_landmarks.landmark])
            if (p[BODY, 2] >= MIN_VIS).mean() < 0.75:
                continue
            times.append(t)
            pts.append(p)
    return np.array(times), np.array(pts), total


def angle(p, a, v, b):
    u, w = p[:, a, :2] - p[:, v, :2], p[:, b, :2] - p[:, v, :2]
    cos = (u * w).sum(1) / (np.linalg.norm(u, axis=1) * np.linalg.norm(w, axis=1) + 1e-9)
    deg = np.degrees(np.arccos(np.clip(cos, -1, 1)))
    deg[p[:, [a, v, b], 2].min(1) < MIN_VIS] = np.nan
    return deg


def spread(x):
    """Bien do: phan vi 95 tru phan vi 5, de 1-2 khung nhan sai khong lam lech."""
    x = x[~np.isnan(x)]
    return None if len(x) < 10 else float(np.percentile(x, 95) - np.percentile(x, 5))


def measure(path):
    times, p, total = read_poses(path)
    rate = len(p) / total if total else 0
    if len(p) < 24 or rate < 0.7:
        return {"ok": False, "loi": "nhan dien co the qua it, khong dang tin", "ty_le_nhan": round(rate, 2)}
    mid = lambda a, b: (p[:, a, :2] + p[:, b, :2]) / 2
    shoulder, hip, ankle = mid(11, 12), mid(23, 24), mid(27, 28)
    torso = float(np.median(np.linalg.norm(shoulder - hip, axis=1)))
    feet = (p[:, [27, 28], 2].min(1) >= MIN_VIS)
    ft = lambda x: np.where(feet, x, np.nan)
    rnd = lambda v: None if v is None else round(v, 2)
    out = {
        "ok": True,
        "ty_le_nhan": round(rate, 2),
        # don vi: so lan chieu dai than
        "hong_ngang": rnd(spread(hip[:, 0] / torso)),
        "hong_doc": rnd(spread(hip[:, 1] / torso)),
        "chuyen_trong_tam": rnd(spread(ft((hip[:, 0] - ankle[:, 0]) / torso))),
        "than_lech_hong": rnd(spread((shoulder[:, 0] - hip[:, 0]) / torso)),
        "khoang_cach_chan": rnd(spread(ft((p[:, 27, 0] - p[:, 28, 0]) / torso))),
        # don vi: do
        "bien_do_goc": {k: None if (s := spread(angle(p, *v))) is None else round(s) for k, v in ANGLES.items()},
    }
    # tung giay: toc do hong va chan (chieu dai than / giay)
    dt = np.diff(times)
    good = (dt > 0) & (dt < 0.2)
    speed = np.zeros(len(dt))
    for j in (23, 24, 27, 28):
        speed += np.linalg.norm(np.diff(p[:, j, :2], axis=0), axis=1) / 4
    speed = speed / torso / np.where(dt > 0, dt, 1)
    sec = times[:-1].astype(int)
    out["toc_do_than_duoi_tung_giay"] = [
        round(float(np.median(speed[good & (sec == s)])), 2) if (good & (sec == s)).sum() >= 4 else None
        for s in range(int(times[-1]) + 1)
    ]
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--ref", help="video mau de tinh ti le")
    a = ap.parse_args()
    res = measure(a.video)
    if a.ref and res["ok"]:
        ref = measure(a.ref)
        if ref["ok"]:
            keys = ["hong_ngang", "hong_doc", "chuyen_trong_tam", "than_lech_hong", "khoang_cach_chan"]
            ratio = lambda x, y: round(x / y, 2) if x is not None and y else None
            res["ti_le_so_mau"] = {k: ratio(res[k], ref[k]) for k in keys}
            res["ti_le_so_mau"].update({k: ratio(v, ref["bien_do_goc"][k]) for k, v in res["bien_do_goc"].items()})
        else:
            res["loi_mau"] = ref["loi"]
    print(json.dumps(res, ensure_ascii=False))


if __name__ == "__main__":
    sys.exit(main())
