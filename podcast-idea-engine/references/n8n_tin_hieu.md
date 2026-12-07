# Nối tab TIN_HIEU vào workflow n8n (workflow v6)

Workflow "WF sinh prompt - Flowbridge Podcast" v6 đọc tab TIN_HIEU trong chuỗi [DE] (6:30). Skill không chạy trong n8n; luật dưới đây đã được chép thành code trong các node.

## Các node thay đổi
| Node | Việc làm |
|---|---|
| `TIN_HIEU [DE]` (mới) | Đọc tab TIN_HIEU, tiêu đề hàng 4, dữ liệu từ hàng 5. Nằm giữa `FACTS [DE]` và `PERF [DE]` |
| `Chọn ô [DE]` | Chọn một tín hiệu còn tươi và chưa dùng, ép "Nỗi đau" theo nhóm, ghi `tin_hieu` vào ý |
| `Viết ý [DE]` | Thêm khối "TÍN HIỆU THẬT HÔM NAY" vào câu lệnh khi có tín hiệu |
| `Kiểm tra và duyệt tự động [DE]` | Ghi 3 dòng vào cột Ghi chú của IDEAS: `Tín hiệu`, `Khoảnh khắc`, `Câu nói thầm` |
| `Input [SX]`, `Viết kịch bản [SX]` | Đọc 3 dòng trên từ Ghi chú và đưa vào câu lệnh viết kịch bản |

## Luật chọn tín hiệu
- Trạng thái `mới` hoặc `dùng được`, Ngày tìm không quá 21 ngày.
- Mã chưa xuất hiện trong Ghi chú của IDEAS (mỗi tín hiệu dùng một lần).
- Nhóm đổi sang Nỗi đau tương ứng trong AXES; không trùng Nỗi đau của 2 ý gần nhất; tiền còn bị giới hạn theo `caps`.
- Hết tín hiệu tươi thì quay về chọn ô theo ma trận như cũ, không báo lỗi.

## Giới hạn
- Việc tìm tín hiệu mới vẫn làm trong phiên Claude, n8n chưa tự gọi.
- n8n không chạy `ideas.py`, nên `tinhieu-check` không chạy tự động.
