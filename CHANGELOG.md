# Changelog

Ghi lại mọi thay đổi của các skill. Mục mới nhất ở trên cùng.
Mỗi mục ghi: ngày, skill, phiên bản, nguồn (chat nào), và nội dung thay đổi.

Mẫu:

```
## 2026-12-10 · viral-hook-architect 2.2
Nguồn: Claude, chat ngày 10/12
### Thêm
- ...
### Sửa
- ...
```

---

## 2026-12-05 · flowbridge-policy-guard 3.3 · viral-hook-architect 2.2 · video-production-engine 1.2
Nguồn: Claude, chat ngày 04–05/12
Mục tiêu: cho 5 skill dùng chung một bộ luật về tên kênh, số cảnh và số chữ. Lấy `flowbridge-policy-guard` làm chuẩn.

### Sửa (flowbridge-policy-guard / gatekeeper.js)
- Nhận cả tên kênh viết gạch ngang (`vua-nam`, `co-nam-review`, `healing-podcast`, `tiktok-shop-affiliate`) và đọc thêm ô `channel_id`
- Tên kênh không nhận ra thì **báo lỗi rõ ràng**. Trước đây máy lặng lẽ coi đó là video TikTok Shop 5 cảnh, nên video của các kênh khác luôn bị đánh rớt
- Healing podcast đổi từ 6 cảnh × 10s sang **4 cảnh `[4, 10, 10, 6]`**, đúng với video đang làm thực tế
- Đếm chữ theo tiếng đọc: `coóc-đi-xép` giờ được tính là 3 từ, trước đây chỉ tính là 1
- Nhận thêm định dạng đầu ra của video-production-engine (`voiceover_tts` và 9 ô mô tả hình ảnh)

### Sửa (viral-hook-architect, video-production-engine)
- Bỏ các "trần từ tối đa" tự đặt. Thay bằng **khoảng tối thiểu–tối đa** chép từ policy-guard
- Thời lượng cảnh mở đầu cố định theo kênh. Riêng Cô Nấm đổi từ 4s sang 6s
- Phiên âm viết cách bằng khoảng trắng (`coóc đi xép`), không dùng gạch ngang
- Sửa các ví dụ mẫu bị vượt số chữ hoặc tính sai (câu hook mẫu thực ra có 20 tiếng; tổng thời lượng mẫu ghi 24s nhưng thực tế là 28s)
- Bỏ kiểu cảnh "chia đôi màn hình", thay bằng đặt hai đối tượng cạnh nhau trong cùng một khung hình

### Cần để ý
- Số chữ của Healing podcast giờ **ít hơn trước**: cảnh 10s nhận 19–23 từ, trước đây cho tới 28. Mức này tính theo tốc độ đọc chậm 2.3 từ/giây đang đặt trong gatekeeper. Bạn nghe thử vài video, nếu thấy giọng đọc xong sớm quá thì báo để tăng tốc độ đọc này lên.

## 2026-12-04 · Repo
Nguồn: Claude, chat ngày 04/12
### Thêm
- `README.md` tổng: sơ đồ dây chuyền, danh sách skill, quy tắc update
- `CHANGELOG.md` (file này)

## Mốc ban đầu (trước 2026-12-04)
Phiên bản các skill tại thời điểm bắt đầu ghi changelog:
- content-planner-engine 1.0
- evidence-content-engine 1.1
- viral-hook-architect 2.1
- video-production-engine 1.1
- flowbridge-policy-guard 3.2
