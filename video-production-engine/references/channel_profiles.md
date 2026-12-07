# HỒ SƠ BẢN SẮC KÊNH & KHOẢNG SỐ TỪ (CHANNEL PROFILES v1.2)

Chọn đúng 1 hồ sơ kênh ở Bước 1.

> **Nguồn chuẩn duy nhất:** Cấu trúc cảnh và khoảng số từ dưới đây được chép từ `flowbridge-policy-guard` (`scripts/gatekeeper.js`). Nếu hai nơi lệch nhau, **luôn làm theo `flowbridge-policy-guard`** và báo lại để sửa file này.

---

## Quy tắc đếm từ

1. **Đếm trên `voiceover_tts`** (sau khi đã bung số và phiên âm), không đếm trên `voiceover_display`.
2. **Đếm theo tiếng đọc:** tách theo khoảng trắng **và** dấu gạch ngang. `coóc-đi-xép` = **3 từ**, vì giọng đọc đọc thành 3 tiếng.
3. **Viết phiên âm bằng khoảng trắng**, không dùng gạch ngang: `coóc đi xép mi li ta rít`, không viết `coóc-đi-xép mi-li-ta-rít`.
4. **Có cả mức tối thiểu và tối đa.** Câu quá ngắn cũng bị `flowbridge-policy-guard` đánh rớt (để trống tiếng trong clip). Nhắm vào **mục tiêu**, không chỉ nằm dưới mức tối đa.

---

## Bảng cấu trúc cảnh & khoảng số từ (`voiceover_tts`)

| `channel_id` | Tên trong policy-guard | Cấu trúc cảnh (giây) | Cảnh `4s` | Cảnh `6s` | Cảnh `8s` | Cảnh `10s` |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **`vua-nam`** | `vua_nam` | `[6, 8, 8, 6]` = 28s | — | **15–18** (mục tiêu 16) | **21–24** (mục tiêu 22) | — |
| **`co-nam-review`** | `conam_review` | `[6, 8, 8, 6]` = 28s | — | **15–18** (mục tiêu 16) | **21–24** (mục tiêu 22) | — |
| **`healing-podcast`** | `healing_podcast` | `[4, 10, 10, 6]` = 30s | **10–14** (mục tiêu 12) | **15–21** (mục tiêu 18) | — | **28–36** (mục tiêu 32) |
| **`tiktok-shop-affiliate`** | `reviewhub` | `[4, 6, 6, 4, 4]` = 24s | **11–14** (mục tiêu 12) | **18–21** (mục tiêu 19) | — | — |

> **Số cảnh là cố định.** `flowbridge-policy-guard` đòi đúng số cảnh và đúng thời lượng từng cảnh như bảng trên. Không tự thêm, bớt cảnh hay đổi thời lượng.

---

## 1. `vua-nam` (Tài liệu khoa học nấm dược liệu)
- **Giọng điệu (Tone):** Học thuật, chuẩn xác, phong cách phim tài liệu khoa học (documentary-style), không giật gân, không khẳng định chữa bệnh.
- **Cấu trúc cảnh:** 4 cảnh `[6s, 8s, 8s, 6s]` (Mở đầu → Cơ chế → Bằng chứng → Điều rút ra).
- **Luật cứng Scene 1:** **100% B-roll khoa học** (mẫu vật nấm, cận cảnh cấu trúc sợi/bào tử, kính hiển vi, phòng lab/chiết xuất) với **ZERO nhân vật người xuất hiện**.
- **Khóa hình thái (`Visual_Spec_Lock`):** Bắt buộc mô tả chuẩn hình thái sinh học loài nấm (ví dụ *Cordyceps militaris*: quả thể hình chùy màu cam sáng mọc thẳng, đầu hơi phình có nốt nhỏ; *Avoid_Lock*: không vẽ thành nấm mỡ/nấm hương hoặc sâu bướm bị biến dạng).
- **Thumbnail Hook:** Chữ gọn 4–6 từ, đặt tại `upper-center` (hậu kỳ).

---

## 2. `co-nam-review` (Bếp trưởng Cô Nấm / Ẩm thực & Review nấm)
- **Giọng điệu (Tone):** Gần gũi, thực tế, ấm áp, chia sẻ mẹo bếp núc và đánh giá công tâm.
- **Cấu trúc cảnh:** 4 cảnh `[6s, 8s, 8s, 6s]` (Mở đầu → Khoa học & nấu → Dinh dưỡng → Kết).
- **Luật Scene 1:** Mở bằng cảnh cận cảnh món ăn đang bốc khói, nguyên liệu tươi hoặc khoảnh khắc tương tác trực tiếp tại bếp để tạo độ thèm/tò mò trong 3 giây đầu.
- **Khóa nhất quán (`Identity_Lock` & `Outfit_Lock`):** Khóa cố định trang phục bếp/tạp dề, kiểu tóc và ánh sáng gian bếp xuyên suốt tất cả các cảnh trong cùng một tập.

---

## 3. `healing-podcast` (Podcast chữa lành / Nam-podcast)
- **Giọng điệu (Tone):** Trầm ấm, chậm rãi, chiêm nghiệm, giàu cảm xúc, có khoảng lặng tự nhiên.
- **Cấu trúc cảnh:** 4 cảnh `[4s, 10s, 10s, 6s]` = 30s (Mở đầu → Chiêm nghiệm → Điều nhận ra → Kết). Tổng khoảng **61 từ TTS** (tối đa 69).
- **Luật Scene 1:** Góc máy tĩnh hoặc dolly cực chậm. **Không ép cảnh nào phải có host.** Tuỳ chủ đề mà chọn: một vật hoặc khoảnh khắc đời thường, không gian yên bình, đạo cụ, hoặc host Nam-podcast. Mặt, tay và người có thể xuất hiện ở bất kỳ cảnh nào nếu câu chuyện cần, không ép có hoặc không. Khi nhân vật lộ mặt, giữ đúng ngoại hình theo ảnh tham chiếu. Host và micro studio chỉ là một lựa chọn, không phải mặc định.
- **Khóa nhất quán:** Giữ nguyên tông màu ấm (warm cinematic) xuyên suốt toàn tập; nếu host xuất hiện thì giữ nguyên trang phục tối giản, nếu có đạo cụ thì giữ đúng đạo cụ đó.
- **Lưu ý prompt hình ảnh:** Không dùng từ `healing` trong prompt tiếng Anh (Google Flow chặn từ này). Dùng `calm`, `peaceful`, `reflective`.

---

## 4. `tiktok-shop-affiliate` (Review chuyển đổi nhanh TikTok Shop)
- **Giọng điệu (Tone):** Nhanh, trực diện, tập trung vào nỗi đau -> trải nghiệm thực tế -> bằng chứng -> kêu gọi hành động gọn.
- **Cấu trúc cảnh:** 5 cảnh `[4s, 6s, 6s, 4s, 4s]` = 24s (Hook → Giới thiệu → Bằng chứng → Giá → Kêu gọi).
- **Luật Scene 1 (4s):** Bắt buộc đánh thẳng Hook 3 giây đầu bằng chuyển động rõ nét của sản phẩm hoặc tình huống nỗi đau thực tế; **11–14 từ TTS**.
- **Lưu ý TTS & Chính sách:** Định dạng toàn bộ con số giá/khối lượng sang dạng đọc tự nhiên tiếng Việt; giá chỉ nói ở cảnh 4; cảnh 5 phải có "giỏ hàng" và "góc trái"; loại bỏ hoàn toàn từ cấm sàn thương mại điện tử trước khi chuyển sang `flowbridge-policy-guard`.

### Đạo diễn hình ảnh cho kênh `reviewhub` (khớp workflow n8n, Master Prompt 3.2)
- Một câu tả không gian và ánh sáng, lặp nguyên văn ở cả 5 cảnh.
- Cỡ cảnh: cận sát → tay thao tác góc nghiêng từ trên → cận chi tiết mới → trung cảnh nhận xét → trung cảnh chỉ giỏ hàng.
- Mỗi cảnh một hành động, làm kịp trong đúng thời lượng.
