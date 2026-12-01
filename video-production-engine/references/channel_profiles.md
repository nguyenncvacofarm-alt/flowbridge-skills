# HỒ SƠ BẢN SẮC KÊNH & BẢNG TRẦN TỪ CỨNG (CHANNEL PROFILES)

Chọn đúng 1 hồ sơ kênh ở Bước 1. Mọi mức **Hard Word Cap** bên dưới đều tính trên **`voiceover_tts`** (sau khi đã bung số và phiên âm) và **đã trừ sẵn `0.6s–0.8s` khoảng đệm an toàn** để VieNeu-TTS không bao giờ đọc tràn clip.

---

## Bảng tổng hợp Trần từ cứng (Hard Word Cap theo `voiceover_tts`)

| `channel_id` | Tốc độ đọc thực tế | Cảnh `4s` *(~3.2s đọc)* | Cảnh `6s` *(~5.2s đọc)* | Cảnh `8s` *(~7.2s đọc)* | Cảnh `10s` *(~9.2s đọc)* |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`vua-nam`** | 3.2 – 3.5 từ/giây | Tối đa **11 từ** | Tối đa **18 từ** | Tối đa **25 từ** | Tối đa **32 từ** |
| **`co-nam-review`** | 3.4 – 3.7 từ/giây | Tối đa **12 từ** | Tối đa **19 từ** | Tối đa **27 từ** | Tối đa **34 từ** |
| **`healing-podcast`** | 2.7 – 3.1 từ/giây | Tối đa **10 từ** | Tối đa **16 từ** | Tối đa **22 từ** | Tối đa **28 từ** |
| **`tiktok-shop-affiliate`** | 3.4 – 3.7 từ/giây | Tối đa **12 từ** | Tối đa **19 từ** | Tối đa **26 từ** | Tối đa **33 từ** |

> **Cảnh báo:** Với cảnh `4s` (đặc biệt là cảnh mở đầu `S01`), tuyệt đối không vượt trần từ. Nếu câu Hook dài hơn trần, bắt buộc rút gọn câu chữ hoặc nâng cảnh lên `6s` (nếu cấu trúc kênh cho phép).

---

## 1. `vua-nam` (Tài liệu khoa học nấm dược liệu)
- **Giọng điệu (Tone):** Học thuật, chuẩn xác, phong cách phim tài liệu khoa học (documentary-style), không giật gân, không khẳng định chữa bệnh.
- **Khung cảnh mặc định:** 4–6 cảnh (`6s` hoặc `8s`/cảnh, tổng 28s–44s).
- **Luật cứng Scene 1:** **100% B-roll khoa học** (mẫu vật nấm, cận cảnh cấu trúc sợi/bào tử, kính hiển vi, phòng lab/chiết xuất) với **ZERO nhân vật người xuất hiện**.
- **Khóa hình thái (`Visual_Spec_Lock`):** Bắt buộc mô tả chuẩn hình thái sinh học loài nấm (ví dụ *Cordyceps militaris*: quả thể hình chùy màu cam sáng mọc thẳng, đầu hơi phình có nốt nhỏ; *Avoid_Lock*: không vẽ thành nấm mỡ/nấm hương hoặc sâu bướm bị biến dạng).
- **Thumbnail Hook:** Chữ gọn 3–6 từ, đặt tại `upper-center` (hậu kỳ).

---

## 2. `co-nam-review` (Bếp trưởng Cô Nấm / Ẩm thực & Review nấm)
- **Giọng điệu (Tone):** Gần gũi, thực tế, ấm áp, chia sẻ mẹo bếp núc và đánh giá công tâm.
- **Khung cảnh mặc định:** 4–5 cảnh (`4s`, `6s`, hoặc `8s`/cảnh, tổng 24s–36s).
- **Luật Scene 1:** Mở bằng cảnh cận cảnh món ăn đang bốc khói, nguyên liệu tươi hoặc khoảnh khắc tương tác trực tiếp tại bếp để tạo độ thèm/tò mò trong 3 giây đầu.
- **Khóa nhất quán (`Identity_Lock` & `Outfit_Lock`):** Khóa cố định trang phục bếp/tạp dề, kiểu tóc và ánh sáng gian bếp xuyên suốt tất cả các cảnh trong cùng một tập.

---

## 3. `healing-podcast` (Podcast chữa lành / Nam-podcast)
- **Giọng điệu (Tone):** Trầm ấm, chậm rãi, chiêm nghiệm, giàu cảm xúc, có khoảng lặng tự nhiên.
- **Khung cảnh mặc định:**
  - Khung 30s chuẩn: 4 cảnh `[4s, 10s, 10s, 6s]` (tổng ~80–85 từ TTS).
  - Khung dài (36s–46s): 4–5 cảnh (`8s` hoặc `10s`/cảnh).
- **Luật Scene 1:** Góc máy tĩnh hoặc dolly cực chậm (host Nam-podcast, đạo cụ biểu tượng, micro studio ánh sáng ấm, tách trà bốc khói hoặc không gian yên bình).
- **Khóa nhất quán:** Giữ nguyên tông màu ấm (warm cinematic), trang phục tối giản của host và đạo cụ xuyên suốt toàn tập.

---

## 4. `tiktok-shop-affiliate` (Review chuyển đổi nhanh TikTok Shop)
- **Giọng điệu (Tone):** Nhanh, trực diện, tập trung vào nỗi đau -> trải nghiệm thực tế -> bằng chứng -> kêu gọi hành động gọn.
- **Khung cảnh mặc định:** 5 cảnh chuẩn 24 giây (`[4s, 6s, 6s, 4s, 4s]`).
- **Luật Scene 1 (4s):** Bắt buộc đánh thẳng Hook 3 giây đầu bằng chuyển động rõ nét của sản phẩm hoặc tình huống nỗi đau thực tế; giới hạn cứng tối đa **12 từ TTS**.
- **Lưu ý TTS & Chính sách:** Định dạng toàn bộ con số giá/khối lượng sang dạng đọc tự nhiên tiếng Việt; loại bỏ hoàn toàn từ cấm sàn thương mại điện tử trước khi chuyển sang `flowbridge-policy-guard`.
