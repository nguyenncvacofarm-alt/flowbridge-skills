# Pattern card

Một card cho mỗi video nguồn. Ngắn, dựa trên dữ liệu có thật.

```
id: PC-<tác giả>-<videoId>   (khớp cột key = video_<videoId> trong tab Video Analysis)
nguồn: <url> | <tác giả> | followers | nguon: tay | tuan
metric: views, outlier, saveRate (%), shareRate (%), duration, ageDays
confidence: số 0 đến 1 (có transcript mới được trên 0.5)

hook:
  loại: pain_point | curiosity_gap | shock_result | price_deal | comparison | before_after | social_proof | myth_busting | other   (cùng bảng với cột hook_type của workflow)
  nội dung: <tối đa 15 từ ở 3 giây đầu, chỉ để xem lại; khi viết kịch bản dùng khuôn, không dùng câu này>
  vì sao giữ chân: <1 dòng>
vòng lặp mở (open loop): <câu hỏi/bí ẩn khiến người xem ở lại>
nhịp: <các đoạn kèm khoảng giây và giọng điệu từ lời nói; tốc độ cắt chỉ ghi khi có mô tả hình thật>
payoff: <điều đáp lại hook, nằm ở đâu>
động lực cảm xúc: tò mò | sợ mất | tham | thuộc về | tự hào | bất ngờ
mồi tương tác: <điều khiến comment/share/save>
cta: <cách kêu gọi>
giữ / biến đổi / bỏ: <điều học được, điều phải đổi, điều không dùng>
```

## Đọc metric
- `outlier` ≥ 3: nội dung thắng nhờ chính nó, đáng học nhất.
- `saveRate` cao: giá trị dùng được, hợp video hướng dẫn, review, tài chính.
- `shareRate` cao: cảm xúc hoặc "phải cho người khác biết", hợp hook gây bất ngờ, cảnh báo.
- views cao nhưng save/share thấp và outlier thấp: kênh lớn hoặc trend, học ít.

## Ánh xạ với tab Video Analysis
| Trường card | Cột sheet |
|---|---|
| hook.loại | `hook_type` |
| hook.nội dung | `hook_text` (khuôn trừu tượng ở `hook_pattern`) |
| nhịp | `structure` (JSON 5 giai đoạn) và `pacing` |
| giữ / biến đổi / bỏ | `quy_tac`, `khong_nen_hoc` |
| payoff, cta | `replicable`, `cta_type` |
| confidence | `confidence` |
