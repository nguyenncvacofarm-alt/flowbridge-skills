# KÊNH: tiktok-shop-affiliate (reviewhub - Review chuyển đổi nhanh TikTok Shop)

- **Profile gatekeeper:** `reviewhub`
- **Nhân vật (tầng 2):** `characters/co-nam-review.md` (Cô Nấm Review, reviewer)

## Cấu trúc cảnh & số từ (`voiceover_tts`)
`[4, 6, 6, 4, 4]` = 24s (Hook → Giới thiệu → Bằng chứng → Giá → Kêu gọi)

| Cảnh | Từ (khoảng) | Mục tiêu |
| :---: | :---: | :---: |
| `4s` | **11–14** | 12 |
| `6s` | **18–21** | 19 |

## Bản sắc
- **Giọng điệu:** Nhanh, trực diện, tập trung vào nỗi đau → trải nghiệm thực tế → bằng chứng → kêu gọi hành động gọn.
- **Luật Scene 1 (4s):** Bắt buộc đánh thẳng Hook 3 giây đầu bằng chuyển động rõ nét của sản phẩm hoặc tình huống nỗi đau thực tế; **11–14 từ TTS**.
- **Lưu ý TTS & Chính sách:** Định dạng toàn bộ con số giá/khối lượng sang dạng đọc tự nhiên tiếng Việt; giá chỉ nói ở cảnh 4; cảnh 5 phải có "giỏ hàng" và "góc trái"; loại bỏ hoàn toàn từ cấm sàn thương mại điện tử trước khi chuyển sang `flowbridge-policy-guard`.

### Đạo diễn hình ảnh cho kênh `reviewhub` (khớp workflow n8n, Master Prompt 3.2)
- Một câu tả không gian và ánh sáng, lặp nguyên văn ở cả 5 cảnh.
- Cỡ cảnh: cận sát → tay thao tác góc nghiêng từ trên → cận chi tiết mới → trung cảnh nhận xét → trung cảnh chỉ giỏ hàng.
- Mỗi cảnh một hành động, làm kịp trong đúng thời lượng.

## Thư viện kiểu hình (`format_id`) - chống nhàm
Mỗi video chọn **một** kiểu cho cảnh chứng minh và bối cảnh, **khác** các kiểu trong `recent_formats` (xem `SKILL.md` Bước 2.5). Mọi kiểu vẫn phải có `@product`, thao tác tay thật với sản phẩm, và giữ khung `[4, 6, 6, 4, 4]`.

| `format_id` | Kiểu hình |
| :--- | :--- |
| `rv-hands-test` | Thử trực tiếp tại chỗ: mở, rót, thoa, pha (kiểu mặc định cũ) |
| `rv-size-compare` | Đặt cạnh vật quen thuộc để so quy cách, kích thước |
| `rv-stress-test` | Thử độ bền, giới hạn dùng thực tế |
| `rv-daily-life` | Đưa vào tình huống đời thường: bàn làm việc, bếp, túi xách |
| `rv-unbox-macro` | Mở hộp, xé bao, macro kết cấu kiểu ASMR |
| `rv-before-after` | Một thao tác trước/sau trong cùng một khung hình |
| `rv-skeptic-check` | Cô Nấm hoài nghi, soi nhãn và kết cấu rồi mới kết luận |

> Lưu ý: workflow reviewhub đang chạy sinh prompt bằng Master Prompt và Node 3b trong n8n (xem `flowbridge-policy-guard/references/n8n-templates.md`), nơi mỗi nhóm hàng chỉ có một mẫu cảnh chứng minh. Bảng này chỉ có tác dụng khi workflow gọi skill này, hoặc khi chép sang Master Prompt.
