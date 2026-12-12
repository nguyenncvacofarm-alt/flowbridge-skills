---
name: reviewhub-review-script
version: 1.0.1
description: Viết kịch bản video review sản phẩm TikTok Shop cho kênh reviewhub (Cô Nấm Review). Dùng khi có dữ liệu sản phẩm (tên, giá, sold_count, rating, mô tả, đánh giá người mua, ảnh) hoặc JSON từ workflow chọn sản phẩm, và khi fen nói "viết kịch bản review", "script reviewhub", "chọn format review", "hook cho sản phẩm này", "review bị lặp/nhàm", "A/B hook", "tăng retention video review". Dùng cả khi chỉ cần hook hoặc format chứ không cần cả kịch bản, và khi fen đưa kết quả từ tab Video Analysis hoặc Formula của workflow viral research để áp dụng vào review.
---

# ReviewHub Review Script

Vấn đề cần giải: video review lặp cùng một kiểu nên retention thấp. Skill này không phải một template cố định, mà là **bộ chọn format + bộ viết kịch bản có kiểm chứng**.

## Nguồn chuẩn
Tên kênh, số cảnh, số từ: lấy từ `flowbridge-policy-guard` (gatekeeper, profile `reviewhub`). Nếu không đọc được thì dùng bảng dự phòng dưới đây, ghi `fallback_structure: true` và nói rõ với fen. **Không dùng cấu trúc 6 cảnh** (không có trong policy-guard). Không tự đặt số từ khác.

| Cảnh | Giây | Giai đoạn | Số từ lời thoại (min đến max, mục tiêu) |
|---|---|---|---|
| 1 | 4 | HOOK | 11 đến 14, mục tiêu 12 |
| 2 | 6 | PRODUCT_INTRO | 18 đến 21, mục tiêu 19 |
| 3 | 6 | SOCIAL_PROOF | 18 đến 21, mục tiêu 19 |
| 4 | 4 | PRICE | 11 đến 14, mục tiêu 12 |
| 5 | 4 | CTA | 11 đến 14, mục tiêu 12 |

Luật cứng của kênh (khớp `gatekeeper.js` v3.7 của policy-guard; kiểm lại nếu bản mới đổi):
- **Lời thoại (`dialogue`) là chữ thuần đọc thành tiếng:** không chữ số, không ký hiệu (`% & / + - * @ #`), không emoji, không viết tắt in hoa, không ghi chú trong ngoặc. Mọi con số viết bằng chữ ("hai trăm nghìn đồng").
- **Giá chỉ nói ở cảnh 4** (`price_spoken`). Cảnh 1 đến 3 không nêu giá.
- **Khóa hỏi đáp:** câu hỏi hoặc nghi vấn ở cảnh 1 phải xoay quanh đúng điểm nổi bật hoặc quy cách thật có trong dữ liệu, để cảnh 2 trả lời thẳng. Cảnh 1 không tiết lộ hết kết luận.
- **Nhịp ba giây của hook:** 0 đến 1,5 giây bắt mắt bằng thao tác hoặc chi tiết gần sản phẩm; 1,5 đến 3 giây mở vòng lặp tò mò; giây cuối chuyển sang cảnh 2.
- **Cảnh 3** dùng nguyên văn cụm lượt bán và đánh giá đã viết bằng chữ (`sold_spoken`, `rating_spoken`); không có thì nêu một chi tiết xác thực cụ thể. Không lặp lại cảnh 2.
- **Cảnh 5** bắt buộc có cụm "giỏ hàng" và "góc trái", cấm "bấm ngay", không lặp lại giá hay thông số đã nói.
- **Từ cấm** (nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết... và các câu sáo mòn): danh sách đầy đủ ở gatekeeper, luôn chạy kịch bản qua gatekeeper trước khi dùng. Từ v3.7 có thêm nhóm cấm **với mọi sản phẩm**: tuyệt đối, an toàn tuyệt đối, diệt khuẩn, thay thế thuốc, khỏi bệnh, thuốc. Visual (tiếng Anh) cũng bị chặn các từ như medicine, drug, cure, supplement, child, baby, logo, trademark.
- Visual viết tiếng Anh, 1 đến 2 câu mỗi cảnh. **Mỗi cảnh phải có token `@product` và lặp lại nguyên văn `config.outfit_lock`** (gatekeeper báo lỗi nếu thiếu, đã kiểm bằng chạy thử). Visual cảnh 5 phải ghi rõ hướng "bottom-left corner of the frame, viewer's left" khi tay chỉ xuống giỏ hàng.

## Đầu vào
`product`: name, category, price, original_price, sold_count (và cửa sổ thời gian nếu có), rating, review_count, shop_name, description, đánh giá người mua (tốt và xấu), ảnh, affiliate_opened. Nếu workflow đã đổi số thành chữ thì dùng nguyên: `price_spoken`, `sold_spoken`, `rating_spoken`. Chỉ có số dạng chữ số thì tự đọc thành chữ và ghi vào `flags.missing` để fen kiểm.
Tùy chọn: `recent_formats` (format của khoảng 10 video gần nhất), `formula` (các dòng trong tab Formula hoặc Video Analysis của workflow viral research), `real_test` (trải nghiệm dùng thật do fen cung cấp).
Trường nào thiếu: không bịa, ghi vào `flags.missing`.

**Dùng `formula`:** chỉ mẫu có nhãn `cong_thuc` (từ 3 video của 3 tác giả trở lên) mới được dùng làm định hướng chính. Nhãn `gia_thuyet` chỉ thử nhẹ ở một trong ba biến thể hook, ghi rõ là giả thuyết. **Bỏ qua** số từ, độ dài video và tốc độ nói trong `scene_formula`, `dos`: chỉ dùng số của policy-guard. Dòng Formula có `canh_bao_luat` khác trống, hoặc có khung 6 cảnh cũ, thì không dùng. Câu mẫu trong formula có thể chứa từ cấm (ví dụ "nha") hoặc trải nghiệm chưa có thật: viết lại, đừng chép.

## Quy trình
1. **Đọc sản phẩm** và rút ba thứ: nỗi đau hoặc mong muốn chính của người mua, điểm nổi bật **có bằng chứng**, điểm yếu hoặc đối tượng không nên mua.
2. **Chọn format** theo `references/formats.md`: lọc theo điều kiện dữ liệu, loại format đã dùng trong 5 video gần nhất, chọn 1 chính + 1 dự phòng, giải thích 1 dòng.
3. **Hook**: viết 3 biến thể thuộc 3 loại khác nhau theo `references/hooks.md`, gắn `ab_tag` A/B/C. Mỗi hook phải nằm trong 11 đến 14 từ. Chọn 1 làm bản chính.
4. **Viết 5 cảnh** theo bảng trên và bản đồ cảnh của format. Mỗi cảnh có `word_draft`, `dialogue`, `visual`, và `evidence_ref` trỏ về trường input làm căn cứ (nằm trong `meta`).
5. **Chạy checklist** bên dưới, sửa đến khi qua. Đếm từ bằng `word_draft`.
6. **Xuất** theo `references/output-schema.md`, rồi cho chạy qua gatekeeper của policy-guard.

## Quy tắc trung thực (bắt buộc)
- **Trải nghiệm:** kênh không có cảnh "Experience". Chỉ viết "mình đã dùng" khi fen đưa `real_test`; khi đó dùng làm bằng chứng hành động ở PRODUCT_INTRO. Không có `real_test` thì SOCIAL_PROOF dùng tổng hợp đánh giá người mua với nguồn rõ ("người mua phản hồi..."), và đặt `needs_real_test: true`.
- **Số liệu** (giá, đã bán, rating) chỉ lấy từ input. `sold_count` tích lũy không có nghĩa là đang bán chạy: không viết "đang cháy hàng tuần này" nếu input không có số theo cửa sổ ngắn.
- **Điểm yếu thật:** mỗi kịch bản có ít nhất 1 hạn chế hoặc nhóm người không nên mua, thường đặt ở góc nhìn reviewer của cảnh PRICE.
- **Cấm:** claim y tế hoặc chữa bệnh, "số một", "cam kết hiệu quả", so sánh nêu tên đối thủ khi không có dữ liệu, tạo khan hiếm giả, bịa số.
- CTA không ép; giữ minh bạch theo cài đặt hoặc yêu cầu của nền tảng.
- Cô Nấm có xuất hiện ở cảnh nào hay không do workflow hoặc director quyết định. Skill chỉ gợi ý `character_suggest`, không ép mặt nhân vật vào mọi cảnh.

## Checklist trước khi xuất
- [ ] Đúng 5 cảnh, mỗi `dialogue` nằm trong khoảng số từ của bảng (đã đếm bằng `word_draft`).
- [ ] Không có chữ số, ký hiệu, emoji, viết tắt in hoa trong lời thoại.
- [ ] Giá chỉ xuất hiện ở cảnh 4; cảnh 5 có "giỏ hàng" và "góc trái", không có "bấm ngay".
- [ ] Hook là nghi vấn về điểm nổi bật thật, và cảnh 2 trả lời thẳng.
- [ ] Format khác 5 video gần nhất; `hook_type` khác 3 video gần nhất; 3 hook thuộc 3 loại khác nhau.
- [ ] Mọi con số có `evidence_ref`; có điểm yếu hoặc "ai không nên mua".
- [ ] Mỗi visual có `@product` và nguyên văn `outfit_lock`; visual cảnh 5 có "bottom-left corner of the frame, viewer's left".
- [ ] Không có từ cấm (kể cả nhóm cấm mọi sản phẩm của v3.7), claim bị cấm hay trải nghiệm bịa.
- [ ] Đã chạy gatekeeper.
