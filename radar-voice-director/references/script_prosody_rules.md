# Luật viết lời đọc để ra nhịp chuyên gia

Áp dụng cho `voiceoverTts` của Radar. Đây là cách duy nhất để "chỉ đạo" nhịp khi dùng giọng clone, vì mô hình đọc theo chữ và dấu câu bạn đưa vào.

> **Chưa kiểm chứng:** mình giả định VieNeu-TTS ngắt nghỉ theo dấu chấm và dấu phẩy. Trước khi khóa luật, chạy A/B: viết 1 câu theo 2-3 cách khác nhau, đọc thử, đo bằng `scripts/voice_qa.py` và nghe. Giữ cách nào cho nhịp nghỉ rõ nhất.

## Nhịp nghỉ trước và sau luận điểm
- Luận điểm quan trọng đứng thành **một câu ngắn riêng**, kết thúc bằng dấu chấm. Câu liền trước và liền sau cũng kết thúc bằng dấu chấm để tạo nhịp nghỉ.
- Dấu phẩy cho nghỉ ngắn trong câu. Không dùng dấu chấm lửng, không dùng dấu chấm than.
- Không chia câu quá vụn. Quá nhiều câu 2-3 tiếng liên tiếp nghe như tổng đài.

## Số liệu: viết bằng chữ hay chữ số
Tra cột "Đọc chữ số" trong `voice_registry.md` theo voice ID đang dùng.
- **Giọng chưa xác nhận đọc chữ số** (mặc định): viết bằng chữ (`ba phẩy hai phần trăm`).
- **Giọng đã xác nhận** (hiện là `custom_nam_taichinh`): được viết chữ số kiểu Việt, dấu phẩy thập phân, dấu chấm nghìn, `%` đứng liền (`1,25%`, `1.280`, `18.500 tỷ`). Lợi: so khớp số trong lời đọc với bài gốc bằng đối chiếu chuỗi, không cần đổi chữ về số. Giới hạn: chỉ các dạng đã thử ở sổ giọng; dạng chưa thử vẫn viết bằng chữ. Không dùng ký hiệu khác ngoài `%`.
- **Giọng `custom_nam_taichinh` đã kiểm tra ngày 20/12/2026: đọc đúng mọi dạng `1,25%`, `0,5`, `14,245`, `1.280`, `18.500`, `1.039,5`, `12.450,75`. KHÔNG viết số thành chữ** (không viết "mười bốn phẩy hai bốn năm"). Dấu phẩy là thập phân, dấu chấm là ngăn nghìn. Kịch bản thử đầy đủ ở `voice_registry.md`. Gatekeeper báo lỗi nếu lời đọc có "phẩy" hoặc "phần trăm" viết bằng chữ (trừ số âm và khoảng số).
- **Cập nhật 20/12/2026: giọng `custom_nam_taichinh` đọc đúng cả số âm, khoảng số, năm, ngày tháng, `S&P 500`, `+`. Mọi số viết bằng chữ số, không còn ngoại lệ.** Đặt dấu phẩy sau cụm thời gian đầu câu (`Tháng 1/2027, Fed có thể...`, `Cuối năm 2025, quỹ...`) để giọng ngắt nghỉ đúng; Gatekeeper tự thêm dấu này.
- Workflow Radar v2.7 áp dụng luật này qua cờ `readsDigits` trong `CONFIG.voices` của `flowbridge-policy-guard/scripts/gatekeeper_radar.js`: đối chiếu mọi số với bài gốc, chặn dạng chưa kiểm tra. Thêm giọng hoặc dạng số mới thì cập nhật `voice_registry.md` trước, rồi cờ trong script.

## Nhấn vào con số và dữ liệu
- Con số đặt ở **cuối cụm câu** để giọng rơi và nhấn vào đó (viết bằng chữ hay chữ số tùy giọng, xem mục trên).
- Mỗi câu chỉ chứa một con số chính. Câu có ba bốn con số liền nhau đọc dồn và mất nhấn.
- Tên riêng và viết tắt phiên âm theo bảng `PRON` của workflow. Phiên âm viết cách bằng khoảng trắng, không dùng gạch ngang.

## Câu cảnh báo và rủi ro
- Dùng câu ngắn hơn bình thường, từ cụ thể ("vượt ngưỡng", "mất thanh khoản"). Độ cấp thiết đến từ nội dung và nhịp, không đến từ dấu chấm than hay tính từ cường điệu.
- Không dùng từ cảm thán, không dùng từ cấm của Gatekeeper (`nên mua`, `chắc chắn tăng`...).

## Chống giọng MC, quảng cáo, robot
- Không mở đầu bằng `xin chào`, `các bạn`. Không khẩu hiệu. Không xưng `tôi`.
- Câu đầy đủ chủ ngữ và vị ngữ, thường 10-16 tiếng, xen tối đa một câu ngắn (4-6 tiếng) mỗi scene để nhấn. Không viết một chuỗi câu cụt: giọng đọc nghe như lang mang và người nghe mất mạch.
- Kết luận trước, lý do sau. Dùng từ chỉ mức độ chắc chắn đúng chỗ: `thường`, `nhiều khả năng`, `chưa rõ`, `phụ thuộc vào`.

## Số tiếng
Đếm theo tiếng đọc: tách theo khoảng trắng và gạch ngang. Khoảng số từ của từng scene xem `flowbridge-policy-guard` và workflow Radar, không đặt số mới ở đây.
