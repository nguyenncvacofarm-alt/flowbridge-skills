"""Hàm dùng chung cho analyze_videos.py, chép nguyên văn từ tiktok-shop-win-products/scripts/score_products.py
(để skill này chạy một mình, không phụ thuộc skill khác). Nếu sửa cách đọc số hoặc đọc file ở score_products.py,
nhớ sửa cả ở đây.
"""
import argparse
import csv
import json
import math
import os
import re
import sys
from datetime import date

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

def pct_rank(values, v):
    vals = [x for x in values if x is not None]
    if v is None or not vals:
        return None
    return sum(1 for x in vals if x <= v) / len(vals)
