# Bàn giao kênh Cô Nấm (cập nhật 30/12/2026)

## Chủ kênh đã yêu cầu
- Đề tài không trùng trong ít nhất 45–60 ngày (quan trọng nhất; đang khóa 60 ngày).
- Nội dung đúng kiến thức và hay.
- KHÔNG ghép cặp ma trận trục để sinh đề tài (đã bác).
- Gợi ý ban đầu: tìm bài tiếng Việt cho hay, rồi kiểm với bài báo khoa học.

## Đã làm
| Bản | Nội dung |
|---|---|
| nạp kho 1.x | Lấy gợi ý Google theo 7 loài: chủ đề vẫn hẹp, bỏ |
| nạp kho 2.0, WF v7 | Năm vùng, tìm bài tiếng Việt, kiểm Europe PMC; SX lấy thẳng từ kho, tắt nhánh DE, có chế độ kể chuyện |
| nạp kho 2.1–2.2, WF v7.1 | (phiên khác) Bài báo trước, đề tài sau; thêm bước soát lời thoại với dữ kiện. Bỏ phần tìm bài tiếng Việt |
| nạp kho 2.3 | Sửa: AI soát bị hiểu ngược (11 dòng Q114–Q124 thành nháp), mã ý chứa dấu `\|`, dòng nháp không cứu được; câu hỏi quá chuyên môn |
| nạp kho 2.4, WF v7.2 | Nhánh TUAN học từ kho/video/PERF, bài học phải `duyệt` mới được nạp kho và SX đọc |

## Trạng thái trên n8n
- Lần cuối nhìn thấy (30/12): WF chính v7.1 đang bật; nạp kho còn bản 2.2.
- Đã giao v7.2 và 2.4, CHƯA được xác nhận đã nhập.
- Đã nhắc xóa Q114–Q124 trong KHO_DE_TAI, chưa được xác nhận.

## Còn dở / cần kiểm
- v2.3, v2.4, v7.2 chưa chạy thật. Chờ kết quả node `Báo kết quả nạp kho` sau lần chạy 2.4.
- Bước soát lời thoại: AI lỗi vài lần thì đề tài bị ghi `kịch bản lỗi` dù không sai (đã đề xuất sửa, chưa được đồng ý).
- PERF cần một ô ghi đúng `Video_ID` thì nhánh TUAN mới dùng được số liệu.
- Nhánh TUAN dùng model `gemini-4-hydrogen`, chưa xác nhận chạy được.
- Nếu 2.4 ra ít đề tài hoặc khô: cân nhắc đưa lại bước tìm bài tiếng Việt để gợi ý chuyện hay.
- CN03 chạy 3 giờ/lần, đã gợi ý giãn còn 1 lần/ngày.

## Lịch
TUAN Thứ Bảy 20:00 · nạp kho Chủ Nhật 8:00 · SX 0:30 · CANH 1:00 (giờ n8n).

## Lưu ý
File trong `assets/` đã che ID: nhập vào n8n phải chọn lại Google Sheet (`SHEET_ID`) và credential.
Code node là bản chép của `scripts/`; sửa script thì dán lại vào node.
