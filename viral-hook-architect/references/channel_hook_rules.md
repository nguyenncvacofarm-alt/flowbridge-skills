# LUẬT HOOK THEO KÊNH & TRẦN TỪ SCENE 1 (CHANNEL HOOK RULES v2.2)

Mọi Hook xuất ra ở Bước 2 BẮT BUỘC tuân thủ bảng thông số dưới đây để khớp tuyệt đối với `video-production-engine` và không bị `flowbridge-policy-guard` đánh rớt lỗi tràn clip ở Scene 1.

---

## 1. Bảng thời lượng & khoảng số từ cho Scene 1 (đếm trên `spoken_hook_tts`)

> **Nguồn chuẩn duy nhất:** Các con số dưới đây chép từ `flowbridge-policy-guard` (`scripts/gatekeeper.js`). Nếu lệch nhau, làm theo `flowbridge-policy-guard`. Thời lượng `S01` là **cố định** theo cấu trúc cảnh của kênh, không tự đổi.

| `channel_id` | Thời lượng `S01` (cố định) | Khoảng số từ `spoken_hook_tts` | Trần từ `thumbnail_hook_text` | Ràng buộc Thị giác & Âm thanh `S01` |
| :--- | :---: | :---: | :---: | :--- |
| **`vua-nam`** | `6s` | **15–18 từ** (mục tiêu 16) | **4 – 6 từ** (`upper-center`) | **100% B-roll khoa học, ZERO nhân vật người**, khung `9:16` liền mạch; SFX tự nhiên theo bối cảnh (ambient phòng nuôi, tiếng quạt khẽ, kính thủy tinh, ambient khoa học). |
| **`tiktok-shop-affiliate`** | `4s` | **11–14 từ** (mục tiêu 12) | **4 – 5 từ** (`upper-center`) | Chuyển động rõ sản phẩm hoặc tình huống nỗi đau; SFX ngắt nhịp nhanh (*whoosh / crisp pop*). |
| **`healing-podcast`** | `4s` | **10–14 từ** (mục tiêu 12) | **4 – 5 từ** (`upper-center`) | Góc máy tĩnh/dolly cực chậm, tông ấm; hình tuỳ chủ đề (vật, khoảnh khắc đời thường hoặc host), không ép host; SFX dịu nhẹ (tiếng mưa nhỏ, tiếng rót trà, chuông gió). |
| **`radar-tai-chinh`** | không cố định (giọng đọc tách khỏi clip video) | **18–28 tiếng đọc** (mục tiêu 20–26), chép từ `flowbridge-policy-guard/references/radar.md` | **tối đa 8 từ** (`tieuDeThumbnail`) | Một cảnh video có chuyển động rõ, hình ẩn dụ cụ thể, không người nói chuyện, không chữ hay số trong prompt hình. |

> `co-nam-review` không còn là kênh riêng: Cô Nấm Review là nhân vật của `vua-nam` và `tiktok-shop-affiliate`. Nhận `channel_id` này thì dừng và hỏi chọn một trong hai (khớp `video-production-engine/channels/README.md`).

---

## 2. Quy tắc kỹ thuật bắt buộc
1. **Đếm từ sau khi phiên âm (`spoken_hook_tts`):**
   - Bung toàn bộ con số, ký hiệu nhiệt độ, phần trăm và tên khoa học sang cách đọc tiếng Việt, **viết phiên âm cách nhau bằng khoảng trắng** (không dùng gạch ngang), rồi đếm **mỗi tiếng là 1 từ**.
   - *Sai:* `"Màu cam của quả thể coóc-đi-xép mi-li-ta-rít đến từ sắc tố ca-rô-tê-noít không?"` — trông như 13 từ nhưng giọng đọc đọc thành **21 tiếng**, vượt mức 18 của cảnh `6s` `vua-nam`.
   - *Đúng:* `"Điều gì làm quả thể đông trùng hạ thảo có màu cam rực rỡ đến vậy?"` = **16 từ** (đúng mục tiêu cảnh `6s` của `vua-nam`).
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

---

## 4. Riêng kênh `radar-tai-chinh`
Khớp với workflow Radar v3.0 (Content Factory và `gatekeeper_radar.js`). Chỉ áp dụng cho kênh này.
- Hook chỉ dùng **con số có thật trong bài gốc** (gatekeeper đối chiếu số trong lời đọc với bài). Không bịa con số gây sốc; thiếu con số thì chọn góc `paradox`, `warning` hoặc `question`.
- Bốn góc của kênh (`shocking_number` ưu tiên, rồi `paradox`, `warning`, `question`) là bản rút gọn cho tin tài chính của `evidence-content-engine/references/angle_matrix.md`; góc quyết định **một lần** ở Content Factory và dùng chung cho hook, thumbnail và tiêu đề SEO.
- Hook là lời mở bản tin: nêu đích danh tổ chức hoặc tài sản và việc vừa xảy ra, không mở bằng câu mơ hồ.
- Giọng hook: câu ngắn, kết luận trước, một con số chính ở cuối cụm câu. Không giật gân, không từ cấm tài chính (xem `flowbridge-policy-guard/references/radar.md` mục 3). Hook không hứa hẹn kết quả đầu tư và không khẳng định tuyệt đối.
- Chưa dùng bước "3 phương án hook rồi chấm điểm" cho Radar: workflow chỉ gọi một lần LLM cho cả bản tin.

