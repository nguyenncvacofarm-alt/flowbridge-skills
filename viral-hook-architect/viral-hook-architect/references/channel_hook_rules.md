# LUẬT HOOK THEO KÊNH & TRẦN TỪ SCENE 1 (CHANNEL HOOK RULES v2.1)

Mọi Hook xuất ra ở Bước 2 BẮT BUỘC tuân thủ bảng thông số dưới đây để khớp tuyệt đối với `video-production-engine` và không bị `flowbridge-policy-guard` đánh rớt lỗi tràn clip ở Scene 1.

---

## 1. Bảng Trần từ cứng cho Scene 1 (`Hard Word Cap` trên `spoken_hook_tts`)

| `channel_id` | Thời lượng `S01` mặc định | Trần từ cứng `spoken_hook_tts` | Trần từ `thumbnail_hook_text` | Ràng buộc Thị giác & Âm thanh `S01` |
| :--- | :---: | :---: | :---: | :--- |
| **`vua-nam`** | `6s` *(hoặc `4s`)* | Tối đa **18 từ** *(11 từ nếu `4s`)* | **3 – 6 từ** (`upper-center`) | **100% B-roll khoa học, ZERO nhân vật người**, khung `9:16` liền mạch; SFX tự nhiên (nước rót, kính thủy tinh, ambient khoa học). |
| **`co-nam-review`** | `4s` *(hoặc `6s`)* | Tối đa **12 từ** *(19 từ nếu `6s`)* | **3 – 6 từ** (`upper-center`) | Cận cảnh thành phẩm/nguyên liệu hoặc thao tác bếp; SFX bếp thực tế (tiếng cắt giòn, tiếng sôi nhẹ). |
| **`tiktok-shop-affiliate`** | `4s` | Tối đa **12 từ** | **3 – 5 từ** (`upper-center`) | Chuyển động rõ sản phẩm hoặc tình huống nỗi đau; SFX ngắt nhịp nhanh (*whoosh / crisp pop*). |
| **`healing-podcast`** | `4s` | Tối đa **10 từ** | **3 – 5 từ** (`upper-center`) | Góc máy tĩnh/dolly cực chậm, tông ấm; SFX dịu nhẹ (tiếng mưa nhỏ, tiếng rót trà, chuông gió). |

---

## 2. Quy tắc kỹ thuật bắt buộc
1. **Đếm từ sau khi phiên âm (`spoken_hook_tts`):**
   - Bung toàn bộ con số, ký hiệu nhiệt độ, phần trăm và tên khoa học sang cách đọc tiếng Việt trước khi đếm số từ tách khoảng trắng.
   - *Ví dụ:* `"Pha trà Cordyceps militaris bằng nước 100°C có làm hỏng hoạt chất?"` -> `"Pha trà coóc-đi-xép mi-li-ta-rít bằng nước một trăm độ xê có làm hỏng hoạt chất?"` = **15 từ** (đạt chuẩn <= 18 từ cho cảnh `6s` của `vua-nam`).
2. **Khung dọc `9:16` liền mạch (`No Split-Screen`):**
   - Khi viết `visual_hook_cue` có yếu tố so sánh đối lập, bắt buộc đặt hai mẫu vật/hai cốc **cạnh nhau trong cùng một khung hình dọc liền mạch** (`side-by-side in a single cohesive vertical 9:16 frame`), tuyệt đối không dùng `split-screen`.
3. **Rào chắn từ cấm tuyệt đối:**
   - Cấm dùng trong cả `spoken_hook` lẫn `thumbnail_hook_text`: *chữa khỏi, đặc trị, trị dứt điểm, thay thế thuốc, tiêu diệt tế bào ung thư, cam kết 100%, thần dược, chắc chắn khỏi*.
