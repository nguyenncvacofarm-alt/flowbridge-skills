# NHÁNH KÊNH PODCAST CHỮA LÀNH (`healing-podcast`)

Dùng khi kênh là Podcast chữa lành. Nhánh này **thay** phễu bán hàng và 4 trụ cột chung bằng "tín hiệu áp lực" của người trẻ. Việc sinh ý hằng ngày do `podcast-idea-engine` làm; planner chỉ lập nhìn tuần.

## 1. Khác gì kênh bán hàng
- Không có BOFU, không CTA bán, không giỏ hàng. Bỏ bước chia phễu TOFU/MOFU/BOFU.
- Mục tiêu duy nhất: người xem nhận ra mình (xem hết video, lưu, gửi cho người thân).
- Trụ cột thay bằng **nhóm áp lực**: hôn nhân, gia đình, công việc, mất việc, tiền, quan hệ, bản thân (đúng 7 giá trị cột Nhóm của tab TIN_HIEU).

## 2. Lịch 7 ngày
- 1 video mỗi ngày, 7 ý mỗi tuần.
- Khoảng 5 ý lấy từ tín hiệu còn tươi trong tab TIN_HIEU (không quá 21 ngày), tối đa 2 ý "bền" không gắn tín hiệu.
- Không để cùng một nhóm áp lực hai ngày liền. Cùng nhóm không quá 2 lần mỗi tuần.
- Nhóm nhạy cảm (mất việc, tiền, mất mát): tối đa 2 lần mỗi tuần, đều qua duyệt tay.
- Mỗi tín hiệu dùng một lần. Chưa đủ tín hiệu tươi thì báo người dùng nghiên cứu thêm, không bịa cho đủ.

## 3. Cột lịch cho kênh này
| Cột | Nội dung |
|---|---|
| Mã bài | P01… |
| Ngày | ngày đăng |
| Tín hiệu | mã T… trong TIN_HIEU, hoặc `bền` |
| Nhóm áp lực | 1 trong 7 nhóm |
| Khoảnh khắc | 1 câu, cảnh đời thường |
| Câu nói thầm | tối đa 14 từ |
| Góc kể | tuỳ chọn, xem `podcast-idea-engine` |

## 4. Bàn giao
- Sang `evidence-content-engine` (nhánh podcast): chỉ gửi mã tín hiệu và câu hỏi cần kiểm bằng chứng.
- Số từ, cấu trúc 4 cảnh và từ cấm lấy từ `flowbridge-policy-guard`, không đặt số riêng ở đây.

## 5. Tự kiểm
- [ ] 7 ý, không nhóm nào liền nhau?
- [ ] Mỗi ý có mã tín hiệu còn tươi hoặc ghi rõ `bền`?
- [ ] Không có CTA bán, không lời khuyên cưới, ly hôn, nghỉ việc, vay mượn, đầu tư?
