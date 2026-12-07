# KÊNH: vua-nam (Tài liệu khoa học nấm dược liệu)

- **Profile gatekeeper:** `vua_nam`
- **Nhân vật (tầng 2):** `characters/co-nam-review.md` (Cô Nấm Review, chuyên gia khoa học kiêm đầu bếp)

## Cấu trúc cảnh & số từ (`voiceover_tts`)
`[6, 8, 8, 6]` = 28s (Mở đầu → Cơ chế → Bằng chứng → Điều rút ra)

| Cảnh | Từ (khoảng) | Mục tiêu |
| :---: | :---: | :---: |
| `6s` | **15–18** | 16 |
| `8s` | **21–24** | 22 |

## Bản sắc
- **Giọng điệu:** Học thuật, chuẩn xác, phong cách phim tài liệu khoa học (documentary-style), không giật gân, không khẳng định chữa bệnh.
- **Luật cứng Scene 1:** **100% B-roll khoa học** (mẫu vật nấm, cận cảnh cấu trúc sợi/bào tử, kính hiển vi, phòng lab/chiết xuất) với **ZERO nhân vật người xuất hiện**.
- **Các cảnh sau:** Cô Nấm Review xuất hiện khi cảnh cần, không ép.
- **Khóa hình thái (`Visual_Spec_Lock`):** Bắt buộc mô tả chuẩn hình thái sinh học loài nấm (ví dụ *Cordyceps militaris*: quả thể hình chùy màu cam sáng mọc thẳng, đầu hơi phình có nốt nhỏ; *Avoid_Lock*: không vẽ thành nấm mỡ/nấm hương hoặc sâu bướm bị biến dạng).
- **Thumbnail Hook:** Chữ gọn 4–6 từ, đặt tại `upper-center` (hậu kỳ).

## Thư viện kiểu hình (`format_id`) - chống nhàm
Mỗi video chọn **một** kiểu, **khác** các kiểu trong `recent_formats` (xem `SKILL.md` Bước 2.5). Luật cứng của kênh (Scene 1 không người, khóa hình thái loài, từ cấm Flow) vẫn thắng mọi kiểu.

| `format_id` | Kiểu hình | Gợi ý dùng cho |
| :--- | :--- | :--- |
| `vn-lab-macro` | Bàn lab, macro mẫu vật, ánh sáng studio sắc nét | Data / Case Breakdown, Edge Cases |
| `vn-grow-room` | Phòng nuôi trồng, time-lapse sinh trưởng quả thể | Mechanism, Myth-Busting |
| `vn-microscope` | Kính hiển vi: sợi nấm, bào tử, cấu trúc tế bào | Mechanism |
| `vn-kitchen-science` | Bếp khoa học, Cô Nấm Review chế biến hoặc so hai cách làm (từ Scene 2) | Practical Protocol, Comparison |
| `vn-sourcing-storage` | Nguyên liệu: phơi, sấy, bảo quản, đóng gói, so mẫu thật | Common Mistakes, Comparison |
| `vn-cutaway-model` | Mô hình cắt lớp hoặc hoạt cảnh minh họa cơ chế, không chữ | Mechanism, Data / Case Breakdown |
| `vn-expert-explain` | Cô Nấm Review nói trực diện ở bàn lab hoặc bếp (từ Scene 2) | Myth-Busting, Edge Cases |

Bối cảnh nước nóng, cốc thủy tinh, nhiệt kế **chỉ dùng khi `fact_box` đúng là về pha/hãm**, không dùng làm mặc định.
