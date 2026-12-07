# LUẬT HOOK THEO KÊNH & TRẦN TỪ SCENE 1 (CHANNEL HOOK RULES v2.2)

Mọi Hook xuất ra ở Bước 2 BẮT BUỘC tuân thủ bảng thông số dưới đây để khớp tuyệt đối với `video-production-engine` và không bị `flowbridge-policy-guard` đánh rớt lỗi tràn clip ở Scene 1.

---

## 1. Bảng thời lượng & khoảng số từ cho Scene 1 (đếm trên `spoken_hook_tts`)

> **Nguồn chuẩn duy nhất:** Các con số dưới đây chép từ `flowbridge-policy-guard` (`scripts/gatekeeper.js`). Nếu lệch nhau, làm theo `flowbridge-policy-guard`. Thời lượng `S01` là **cố định** theo cấu trúc cảnh của kênh, không tự đổi.

| `channel_id` | Thời lượng `S01` (cố định) | Khoảng số từ `spoken_hook_tts` | Trần từ `thumbnail_hook_text` | Ràng buộc Thị giác & Âm thanh `S01` |
| :--- | :---: | :---: | :---: | :--- |
| **`vua-nam`** | `6s` | **15–18 từ** (mục tiêu 16) | **4 – 6 từ** (`upper-center`) | **100% B-roll khoa học, ZERO nhân vật người**, khung `9:16` liền mạch; SFX tự nhiên (nước rót, kính thủy tinh, ambient khoa học). |
| **`co-nam-review`** | `6s` | **15–18 từ** (mục tiêu 16) | **4 – 6 từ** (`upper-center`) | Cận cảnh thành phẩm/nguyên liệu hoặc thao tác bếp; SFX bếp thực tế (tiếng cắt giòn, tiếng sôi nhẹ). |
| **`tiktok-shop-affiliate`** | `4s` | **11–14 từ** (mục tiêu 12) | **4 – 5 từ** (`upper-center`) | Chuyển động rõ sản phẩm hoặc tình huống nỗi đau; SFX ngắt nhịp nhanh (*whoosh / crisp pop*). |
| **`healing-podcast`** | `4s` | **10–14 từ** (mục tiêu 12) | **4 – 5 từ** (`upper-center`) | Góc máy tĩnh/dolly cực chậm, tông ấm; hình tuỳ chủ đề (vật, khoảnh khắc đời thường hoặc host), không ép host; SFX dịu nhẹ (tiếng mưa nhỏ, tiếng rót trà, chuông gió). |

---

## 2. Quy tắc kỹ thuật bắt buộc
1. **Đếm từ sau khi phiên âm (`spoken_hook_tts`):**
   - Bung toàn bộ con số, ký hiệu nhiệt độ, phần trăm và tên khoa học sang cách đọc tiếng Việt, **viết phiên âm cách nhau bằng khoảng trắng** (không dùng gạch ngang), rồi đếm **mỗi tiếng là 1 từ**.
   - *Sai:* `"Pha trà coóc-đi-xép mi-li-ta-rít bằng nước một trăm độ xê có làm hỏng hoạt chất?"` — trông như 15 từ nhưng giọng đọc đọc thành **20 tiếng**, vượt mức 18 của cảnh `6s` `vua-nam`.
   - *Đúng:* `"Nước sôi trăm độ có làm hỏng hoạt chất trong nấm đông trùng hạ thảo không?"` = **16 từ** (đúng mục tiêu cảnh `6s` của `vua-nam`).
   - Câu **ngắn hơn mức tối thiểu cũng bị đánh rớt**, vì clip sẽ bị trống tiếng.
2. **Khung dọc `9:16` liền mạch (`No Split-Screen`):**
   - Khi viết `visual_hook_cue` có yếu tố so sánh đối lập, bắt buộc đặt hai mẫu vật/hai cốc **cạnh nhau trong cùng một khung hình dọc liền mạch** (`side-by-side in a single cohesive vertical 9:16 frame`), tuyệt đối không dùng `split-screen`.
3. **Rào chắn từ cấm tuyệt đối:**
   - Cấm dùng trong cả `spoken_hook` lẫn `thumbnail_hook_text`: *chữa khỏi, đặc trị, trị dứt điểm, thay thế thuốc, tiêu diệt tế bào ung thư, cam kết 100%, thần dược, chắc chắn khỏi*.

---

## 3. Riêng kênh `reviewhub` (`tiktok-shop-affiliate`)
Khớp với workflow n8n đang chạy (Node 3b v2.8, Master Prompt 3.2). Chỉ áp dụng cho kênh này.
- Nghĩ 3 câu mở theo 3 kiểu, chấm theo: dừng tay lướt, khớp sản phẩm, đúng sự thật, đủ số từ; chỉ dùng câu thắng.
- Giây 0 đã thấy sản phẩm hoặc vấn đề ở cỡ cận, tay đang làm dở; có một tiếng động thật khớp thao tác.
- Câu mở nhắc đúng vật đang thấy trên hình.
- Góc "điểm người kỹ tính soi trước" dùng cho mọi nhóm hàng; góc "khoe thành quả trước" chỉ cho đồ ăn và đồ dùng.
- Nỗi đau có sẵn chỉ là khung, không khớp thì viết lại theo dữ liệu sản phẩm.
- Không kể chuyện hay trải nghiệm không có thật; không mở bằng câu kêu người xem đừng lướt.
