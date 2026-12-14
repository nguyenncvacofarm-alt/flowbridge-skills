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
- Tìm tín hiệu mới: workflow radar bên dưới, hoặc làm kỹ trong phiên Claude theo bước 0 của skill.
- n8n không chạy `ideas.py`, nên `tinhieu-check` không chạy tự động.

## Workflow radar tự tìm tín hiệu (`assets/n8n-radar-tin-hieu.json`)
Chạy 7:00 thứ Bảy (giờ Việt Nam): đọc `TIN_HIEU` → Google News RSS theo từng nhóm (45 ngày) → Gemini rút áp lực → code kiểm → ghi thêm vào `TIN_HIEU` (tiêu đề hàng 4).

- Sửa câu tìm ở node `Tạo từ khóa`.
- Code kiểm: đủ trường, câu nói thầm tối đa 14 từ, 2 báo khác nhau, không từ cấm, không trùng tín hiệu cũ. Link, ngày, tên báo lấy từ tin thật.
- Nhóm hôn nhân, gia đình, tiền, mất việc ghi `chờ duyệt` (đổi thành `mới` mới được dùng). Tắt bằng `CHO_DUYET_NHOM_NHAY_CAM` ở node `Kiểm tra`.
- Giới hạn: AI chỉ đọc tiêu đề báo, chưa đọc nội dung bài hay bình luận; hai bài chép lại nhau nhưng đổi tiêu đề có thể lọt.
- Danh sách từ cấm trong node `Kiểm tra` chép từ `scripts/ideas.py`; sửa một nơi thì sửa cả hai.

## Workflow kế hoạch 7 ngày (`assets/n8n-ke-hoach-7-ngay.json`, không bắt buộc)
Chủ Nhật 8:00, xếp đề tài 7 ngày vào tab `KE_HOACH_TUAN` để xem trước. WF sinh prompt chưa đọc tab này.
Cột: `Plan_ID, Ngay, Thu, Loai, Nguon_ID, Nhom, Ap_luc, Khoanh_khac, Cau_noi_tham, Chuyen_muc, Nhip_tuan, Dip_dac_biet, Co_rui_ro, Trang_thai`.

## Cài đặt sau khi import
Thay `YOUR_GOOGLE_SHEET_ID`, chọn lại tài khoản Google Sheets và Gemini (file trong repo không kèm tài khoản).
