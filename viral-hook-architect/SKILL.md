---
name: viral-hook-architect
version: 2.3.5
description: Trạm chế tác Hook 3 giây đầu đa tầng (4-Layer 3-Second Retention Engine) nằm giữa evidence-content-engine và video-production-engine trong hệ sinh thái flowbridge-skills. Tích hợp vòng lặp học từ chỉ số retention thực tế (winning_hooks), khóa chống lặp (used_hooks & hook_signature), đồng bộ 4 tầng tín hiệu (Voice TTS + Thumbnail Text + Visual Cue khung dọc 9:16 liền mạch + Audio SFX Cue), lọc công thức theo bản sắc từng kênh và xuất JSON chuẩn bàn giao sang video-production-engine.
---

# VIRAL HOOK ARCHITECT v2.2 (4-LAYER 3-SECOND RETENTION ENGINE)

Skill này đóng vai trò **Kiến trúc sư giữ chân 3 giây đầu** (Trạm tối ưu nằm giữa `evidence-content-engine` và `video-production-engine`). Nhiệm vụ duy nhất của nó là biến dữ liệu đã kiểm chứng (`fact_box`) thành **3 phương án Hook đa tầng (`H1`, `H2`, `H3`)** và chọn ra **1 phương án thắng cuộc (`selected_hook`)** để khóa cứng mở đầu cho Scene 1 (`S01`).

## Tài liệu tham chiếu bắt buộc
Trước khi thực thi, đọc và áp dụng 3 file trong thư mục `references/`:
1. `references/hook_frameworks.md`: Thư viện 9 công thức Hook (lý trí, tò mò, cảm xúc, bản sắc, phá vỡ kỳ vọng), ma trận lọc theo từng kênh và thang chấm điểm 100.
2. `references/channel_hook_rules.md`: Thời lượng cố định & khoảng số từ tối thiểu–tối đa cho Scene 1 tính trên `spoken_hook_tts` (chép từ `flowbridge-policy-guard`), quy tắc phiên âm TTS, vùng an toàn `upper-center`, luật hình ảnh `9:16` liền mạch và rào chắn từ cấm.
3. `references/handoff_schema.md`: Cấu trúc JSON đầu vào (hỗ trợ `winning_hooks` & `used_hooks`) và đầu ra (`status: "HOOK_READY"`) bàn giao sang `video-production-engine`.

---

## Quy trình thực thi 5 bước (Bắt buộc đúng thứ tự)

### Bước 1: Kiểm tra đầu vào, Lịch sử Retention & Luật kênh (Intake & Lock)
1. **Kiểm tra nguồn sự thật:** Xác nhận đầu vào đã có `fact_box` (`hard_data`, `data_gaps`), `angle_used`, và `channel_id`.
   - Nếu `status == "INSUFFICIENT_EVIDENCE"` hoặc thiếu `fact_box`: **DỪNG NGAY**, không tự bịa số liệu hay giật tít sai sự thật.
2. **Nạp dữ liệu tối ưu & chống lặp:**
   - Đọc `winning_hooks` (nếu có): Ưu tiên tái sử dụng công thức (`framework_used`) và nhịp điệu từ các Hook từng đạt retention 3 giây đầu cao trên kênh.
   - Đọc `used_hooks` / `used_signatures` (nếu có): Loại bỏ hoàn toàn cấu trúc câu mở đầu đã dùng gần đây để chống lặp.
3. **Nạp luật kênh (`channel_id`):** Tra cứu `references/channel_hook_rules.md` và `references/hook_frameworks.md` để khóa cứng:
   - Thời lượng `S01` (cố định theo kênh) và **khoảng số từ tối thiểu–tối đa** tính trên `spoken_hook_tts`.
   - Danh sách công thức Hook được phép dùng cho kênh đó (ví dụ: `vua-nam` cấm dùng hài hước/meme; bắt buộc **100% B-roll khoa học, ZERO nhân vật người**).
   - Nếu `channel_id` thiếu, lạ, hoặc là `co-nam-review` (đã thành nhân vật, không còn là kênh): **dừng và hỏi**, không đoán kênh.
   - Nếu `channel_id == "healing-podcast"`: Tự động kích hoạt chế độ *Soft Contemplative Hook* (nhịp chậm chiêm nghiệm, **10–14 từ** TTS cho cảnh `4s`).

### Bước 2: Chế tác 3 Phương án Hook 4 tầng (4-Layer Multi-Sensory Hooks)
Từ `fact_box.hard_data` và `angle_used`, thiết kế **3 phương án Hook (`H1`, `H2`, `H3`)** thuộc **3 nhóm công thức khác nhau** được phép dùng cho kênh. Bỏ qua mọi lời chào mở đầu dài dòng — đánh thẳng trọng tâm ngay giây 0.

Mỗi phương án BẮT BUỘC đồng bộ đủ **4 tầng tín hiệu** trong 3 giây đầu:
1. **Tầng Lời thoại (`spoken_hook_display` & `spoken_hook_tts`):**
   - `spoken_hook_display`: Câu thoại mở đầu chuẩn chính tả/tên khoa học.
   - `spoken_hook_tts`: Bản đã bung toàn bộ con số, đơn vị, tên Latin sang chữ đọc tiếng Việt tự nhiên cho VieNeu-TTS. Phiên âm viết cách bằng khoảng trắng (`coóc đi xép`), không dùng gạch ngang.
   - **Đếm từ bắt buộc trên `spoken_hook_tts`:** Mỗi tiếng đọc là 1 từ, và số từ **PHẢI NẰM TRONG KHOẢNG tối thiểu–tối đa** của kênh (quá dài hay quá ngắn đều bị `flowbridge-policy-guard` đánh rớt).
2. **Tầng Chữ màn hình (`thumbnail_hook_text`):**
   - Cụm từ ngắn **4–6 từ** tạo độ tương phản hoặc tò mò cao, đặt cố định tại vùng an toàn **`upper-center`** (chỉ dùng cho hậu kỳ Remotion/FFmpeg/CapCut, không nhúng vào prompt Google Flow).
3. **Tầng Thị giác (`visual_hook_cue`):**
   - Mô tả bằng **tiếng Anh điện ảnh** 1 chuyển động hoặc khung hình tương phản ngay 2–3 giây đầu trong **một khung hình dọc `9:16` liền mạch** (`single cohesive vertical 9:16 frame`).
   - `visual_hook_cue` mô tả **ý hình** (đối tượng, hành động, tương phản). Bối cảnh, chuyển động máy và bảng màu do `video-production-engine` quyết theo `format_id`, nên đừng khóa cứng một bối cảnh cụ thể.
   - **Cấm dùng `split-screen`** để tránh Google Flow tạo đường cắt thô hoặc viền đen.
4. **Tầng Âm thanh (`audio_hook_cue`):**
   - Chốt 1 hiệu ứng âm thanh đặc trưng hoặc tiếng ngắt nhịp trong 2 giây đầu (ví dụ: tiếng máy phun sương nhẹ, tiếng cắt giòn, tiếng *whoosh/ding* nhẹ) để truyền sang `audio_sfx_bgm` của Scene 1.

### Bước 3: Kiểm duyệt trung thực & Tuân thủ (Anti-Clickbait & Compliance)
Quét cả 3 phương án qua 3 chốt chặn:
1. **Không giật tít sai sự thật (Zero False Promise):** Mọi con số hoặc cơ chế trong Hook phải khớp 100% với `fact_box.hard_data` — không biến kết quả thí nghiệm *in-vitro* thành khẳng định điều trị lâm sàng.
2. **Khóa dấu vân tay chống lặp (`hook_signature`):** Gán cho mỗi phương án một mã chữ ký dạng `framework|pattern|key-term` để đối chiếu và lưu sổ.
3. **Sạch từ cấm:** Loại bỏ toàn bộ từ khẳng định điều trị (*chữa khỏi, đặc trị, trị dứt điểm, cam kết 100%, thần dược*).

### Bước 4: Chấm điểm & Chốt Phương án thắng cuộc (Hook Scoring)
Chấm điểm `H1`, `H2`, `H3` theo thang 100 dựa trên 4 tiêu chí:
- **Độ dừng ngón tay 3 giây đầu (Scroll-Stop Power):** 35 điểm (cộng điểm ưu tiên nếu khớp công thức trong `winning_hooks`).
- **Độ khớp với `angle_used` & Bản sắc kênh:** 25 điểm.
- **Độ chuẩn xác khoa học & An toàn chính sách:** 25 điểm.
- **Độ khớp nhịp TTS (Nằm trong khoảng số từ, càng gần mục tiêu càng tốt):** 15 điểm.

Chọn phương án điểm cao nhất làm **`selected_hook`** để bàn giao sang `video-production-engine` (giữ 2 phương án còn lại trong `alternatives` phục vụ A/B testing).

### Bước 5: Xuất đầu ra & Bàn giao (Output & Handoff)
- **Chế độ Chat thủ công:** Xuất bảng so sánh 3 phương án (`H1`, `H2`, `H3`) kèm điểm số, số từ TTS, `audio_hook_cue` và đánh dấu phương án thắng cuộc (`selected_hook`).
- **Chế độ tự động hóa (n8n / nối sang `video-production-engine`):** Xuất duy nhất 1 khối ` ```json ` hợp lệ theo `references/handoff_schema.md` (`status: "HOOK_READY"`).
