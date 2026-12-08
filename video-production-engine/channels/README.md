# TẦNG 3 - HỒ SƠ TỪNG KÊNH

Mỗi kênh một file. Mỗi kênh chạy trong **một container riêng** và **chỉ một kênh bật tại một thời điểm** để không tràn RAM. Skill hỗ trợ bằng cách **chỉ nạp đúng một file kênh** theo `channel_id`, không đọc file kênh khác.

| `channel_id` | File | Profile trong gatekeeper | Nhân vật (tầng 2) | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| `vua-nam` | `vua-nam.md` | `vua_nam` | `characters/co-nam-review.md` | Hoạt động |
| `tiktok-shop-affiliate` (reviewhub) | `tiktok-shop-affiliate.md` | `reviewhub` | `characters/co-nam-review.md` | Hoạt động |
| `healing-podcast` (podcast) | `healing-podcast.md` | `healing_podcast` | không | Hoạt động |
| `radar-tai-chinh` | `radar-tai-chinh.md` | `radar` (`gatekeeper_radar.js`) | không | Hoạt động trong workflow n8n riêng; chưa chạy qua skill này |

## Luật nạp
1. Đọc `channel_id` của đầu vào, mở **đúng một** file kênh trong bảng.
2. Nếu file kênh ghi nhân vật, mở thêm đúng file đó ở `characters/`. Không mở nhân vật khác.
3. Không có `channel_id`, `channel_id` lạ, hoặc kênh **Chưa kích hoạt** (hiện không còn kênh nào) thì **dừng và hỏi**, không đoán, không dùng số của kênh khác.
4. Mỗi file kênh có **thư viện kiểu hình** (`format_id`). Luật chọn kiểu nằm ở `SKILL.md` Bước 2.5.
5. `co-nam-review` **không còn là kênh riêng**: Cô Nấm là nhân vật của `vua-nam` và `tiktok-shop-affiliate`. Nhận `channel_id` này thì dừng và hỏi chọn `vua-nam` hay `tiktok-shop-affiliate`.

## Thêm kênh mới
Thêm profile vào `flowbridge-policy-guard` (`scripts/gatekeeper.js` + `SKILL.md`) **trước**, rồi chép số sang file kênh mới và thêm một dòng vào bảng trên.
