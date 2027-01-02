# Bàn giao kênh Cô Nấm (cập nhật 01/01/2027)

## Chủ kênh đã yêu cầu
- Đề tài không trùng trong ít nhất 45–60 ngày (quan trọng nhất; đang khóa 60 ngày).
- Nội dung đúng kiến thức và hay.
- Được nói lợi ích sức khỏe, KHÔNG nói chữa bệnh.
- Kênh Vua Nấm là khoa học ngành nấm; mảng bếp 1/5 là hợp lý.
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
| nạp kho 2.5, WF v7.3 | Được nói lợi ích sức khỏe; chấm độ hay; hình khoa học cho video kể chuyện |
| WF v7.4 (skill 2.6) | Bài không đạt vẫn lưu nháp; soát lỗi không viết lại; gọt từ nhấn mạnh; model dự phòng |
| WF v7.5–7.6 (skill 2.7) | v7.5 do chủ kênh gửi: chỉ nạp nấm ăn, dược liệu. v7.6: thêm tên thường gọi, [SX] lọc cả đề tài cũ |
| WF v7.7 (skill 2.8) | Soát diễn đạt lỗi thì chờ 10 phút rồi soát lại |
| WF v7.8 (skill 3.0) | Chủ kênh thấy đề tài khô: đảo quy trình, hỏi trước rồi tìm bằng chứng. Chặn khối u (Q142 từng lọt) |

## Trạng thái trên n8n
- 30/12: chủ kênh tự gộp nạp kho 2.4 vào WF v7.2, bỏ DE và CN03. Luồng đã ra được kịch bản và prompt (Q100).
- 01/01: v7.3/v7.2 chạy [SX] gặp Gemini 503 và Q102 rớt chỉ vì hai cụm từ nhấn mạnh. Đã giao v7.4, rồi v7.6 (thay v7.4/7.5), CHƯA được xác nhận đã nhập.
- Đã nhắc: ghi `bỏ` cho Q125, Q127, Q128; xóa Q114–Q124; tắt WF nạp kho riêng. Chưa được xác nhận.

## Còn dở / cần kiểm
- 01/01 15:08: v7.6 nạp kho ra Q136–Q141 đều `cần duyệt` vì cả 3.6-flash và 3.5-flash báo 503. Khuyên mở Q140, `bỏ` Q136, Q137, Q141.
- v7.7 chưa chạy thật (nhánh chờ mới thử bằng dữ liệu giả).
- v7.8 đã giao, chưa chạy thật. Thử qua tìm web: 4/5 câu mẫu có bài nghiên cứu; tỷ lệ thật trên Europe PMC chưa đo. Xem `Báo kết quả nạp kho`: nếu nhiều câu `không tìm được bài` thì nới từ khóa hoặc tăng số câu.
- Đã khuyên `bỏ` Q142, Q143; Q144 tùy chủ kênh.
- Bài chỉ ghi chung `edible mushrooms` ở tiêu đề bị loại: xem mảng bếp và lịch sử có ra đủ đề tài không. Xem điểm phản biện có quá gắt không (nhiều dòng `cần duyệt` vì chưa đủ hay).
- Số lượt sửa đếm theo `$runIndex`: đề tài thứ hai trong cùng lượt chạy (chỉ xảy ra khi đề tài đầu không có gì để lưu) sẽ không được sửa lại.
- Q101 (bản cũ) nội dung nhạt, hình kiểu món ăn: đã khuyên không render.
- PERF cần một ô ghi đúng `Video_ID` thì nhánh TUAN mới dùng được số liệu.
- Nhánh TUAN dùng model `gemini-4-hydrogen`, chưa xác nhận chạy được.
- Nếu đề tài vẫn khô: cân nhắc đưa lại bước tìm bài tiếng Việt để gợi ý chuyện hay.

## Lịch
TUAN Thứ Bảy 20:00 · nạp kho Chủ Nhật 8:00 · SX 0:30 · CANH 1:00 (CN03 đã bỏ) (giờ n8n).

## Lưu ý
File trong `assets/` đã che ID: nhập vào n8n phải chọn lại Google Sheet (`SHEET_ID`) và credential.
Code node là bản chép của `scripts/`; sửa script thì dán lại vào node.
