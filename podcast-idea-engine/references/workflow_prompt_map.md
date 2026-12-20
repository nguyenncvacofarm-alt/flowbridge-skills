# Đối chiếu node n8n ↔ skill (Podcast chữa lành)

Mục đích: hai nơi (skill và workflow n8n) luôn đồng bộ để mỗi ngày nâng cấp được một chút mà không lệch.
Phiên bản prompt hiện tại: **podcast-prompts 1.2 (2026-12-20)**. Giá trị này ghi ở ô `prompt_version` trong các node `Cấu hình [DE]`, `Cấu hình [SX]`, `Cấu hình [CANH]`.

## Bảng đối chiếu
| Node trong n8n | Loại | Nguồn chuẩn trong skill |
|---|---|---|
| `Chuẩn bị bộ nhớ [DE]` | code | `podcast_craft.md` mục 6 (14 hook, 14 ý, xoay 9 kiểu mở đầu), mục 8 (bài học, ý mẫu) |
| `Chọn ô [DE]` | code | `SKILL.md` bước 3 (thứ tự nguyên liệu), tab AXES; ghim tín hiệu và chủ đề theo `KE_HOACH_TUAN`: `n8n_tin_hieu.md` |
| `KE_HOACH [DE]` | đọc sheet | `n8n_tin_hieu.md` (tab `KE_HOACH_TUAN`, tiêu đề hàng 1) |
| `Viết ý [DE]` | prompt | `podcast_craft.md` mục 2, 3, 6, 7; dòng Chuyên mục và dòng "chủ đề lệch tín hiệu": `n8n_tin_hieu.md` |
| `Phản biện và hoàn thiện [DE]` | prompt | `podcast_craft.md` mục 4, 6 |
| `Chống trùng và chốt [DE]` | code | `podcast_craft.md` mục 6 (ngưỡng so trùng) |
| `Kiểm tra và duyệt tự động [DE]` | code | `podcast_craft.md` mục 2 (độ dài trường), `flowbridge-policy-guard` |
| `Viết kịch bản [SX]` | prompt | `podcast_craft.md` mục 5, 6, 7 |
| `Kiểm tra độ dài tập [SX]` | code | `flowbridge-policy-guard` (số từ, từ cấm), không đặt số riêng |
| `AI duyệt biên tập [SX]` | prompt | `podcast_craft.md` mục 4 (duyệt biên tập) |
| `Viết hình cảnh [CANH]` | prompt | `video-production-engine/channels/healing-podcast.md`, mục "Thế giới hình ảnh của tập" |
| `Kiểm tra hình [CANH]`, `Dựng prompt Flow [CANH]` | code | cùng file trên và `flowbridge-policy-guard` |
| `Suy ngẫm [TUAN]` | prompt | `SKILL.md` mục "Học từ số liệu" |

Nằm riêng ở n8n, không cần có trong skill: cấu trúc các tab Google Sheet, ID sheet, Telegram, lịch chạy.

## Quy trình nâng cấp mỗi ngày
1. Xem video và số liệu thật, thấy một điểm cần tốt hơn (ví dụ hook nhạt, hình lặp, câu kết sáo).
2. Ghi một dòng vào "Sổ nâng cấp" bên dưới: ngày, quan sát, đổi gì, node nào.
3. Sửa **ở skill trước** (`podcast_craft.md` hoặc `healing-podcast.md`). Số từ và từ cấm chỉ sửa ở `flowbridge-policy-guard`.
4. Dán phần tương ứng sang node trong bảng trên, tăng `prompt_version` ở các node `Cấu hình`.
5. Chạy thử một tập, ổn thì Merge và ghi CHANGELOG.

## Sổ nâng cấp
| Ngày | Quan sát | Thay đổi | Node |
|---|---|---|---|
| 2026-12-08 | Workflow và skill lệch nhau (workflow sửa trực tiếp, skill xây sau) | Mang 5 mục từ skill sang prompt: khuôn cấm, thử người lạ, trùng nghĩa, hook hợp kênh, lời đọc không có | Viết ý, Phản biện, Viết kịch bản, Chuẩn bị bộ nhớ |
| 2026-12-08 | Skill ghi "không ép host" nhưng workflow ép nhân vật mọi cảnh | Bỏ ép: kịch bản quyết cảnh nào có người; bỏ luật cách hiện diện theo số cảnh và luật không nhìn camera | Cấu hình [SX], Cấu hình [CANH], Viết kịch bản, Viết hình cảnh, Dựng prompt Flow |
| 2026-12-16 | Kế hoạch tuần chưa nối vào WF sinh prompt; tín hiệu có thể bị chọn lệch ngày; ghi chú IDEAS bị cắt mất dòng Phản biện | Nối `KE_HOACH_TUAN` (chủ đề, chuyên mục, ghim tín hiệu, ngày bền); ghi chú nâng lên 5000 ký tự; `Input [SX]` ưu tiên ý sinh hôm nay; prompt thêm dòng Chuyên mục và dòng chủ đề lệch tín hiệu (podcast-prompts 1.1) | `KE_HOACH [DE]`, `Chọn ô [DE]`, `Viết ý [DE]`, `Kiểm tra và duyệt tự động [DE]`, `Input [SX]`, ba node `Cấu hình` |
| 2026-12-20 | Tập VID_I054 dùng lại vật neo "chiếc muỗng inox" của một tập gần đây: hệ thống phát hiện nhưng chỉ ghi cảnh báo, biên tập AI vẫn chấm 90/100 | Trùng vật neo thành lỗi bắt buộc làm lại (tối đa 2 lần), lời nhắn làm lại bắt đổi vật và viết lại mọi cảnh; sau 2 lần vẫn trùng thì còn cảnh báo (podcast-prompts 1.2) | `Kiểm tra hình [CANH]`, `Gắn lỗi để viết lại [CANH]`, ba node `Cấu hình` |
