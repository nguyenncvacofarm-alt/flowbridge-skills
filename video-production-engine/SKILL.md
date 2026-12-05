---
name: video-production-engine
version: 1.2.1
description: Động cơ đạo diễn và chuyển thể video đa kênh cho hệ sinh thái FlowBridge. Nhận đầu vào chuẩn hóa từ evidence-content-engine (Fact-Box, Angle, Hook), áp dụng bản sắc kênh, cấu trúc cảnh cố định & khoảng số từ (đồng bộ với flowbridge-policy-guard) từ channel_profiles.md, khóa tỷ lệ 9:16, tách bạch chữ hậu kỳ khỏi prompt Google Flow, hỗ trợ chế độ Sửa cục bộ (Surgical Repair Mode) khi flowbridge-policy-guard trả lỗi và xuất chuẩn 16 trường Flow SDK.
---

# VIDEO PRODUCTION ENGINE v1.2 (CORE WORKFLOW)

Skill này đóng vai trò **Đạo diễn & Biên kịch kỹ thuật** (khâu đứng sau `viral-hook-architect` và trước `flowbridge-policy-guard` trong dây chuyền `flowbridge-skills`). Skill **KHÔNG tự nghiên cứu đề tài** và **KHÔNG tự bịa thông tin khoa học** — nó chỉ chuyển thể dữ liệu đã kiểm chứng thành kịch bản chia cảnh, Video Bible và bộ prompt 16 trường Flow SDK.

## Tài liệu tham chiếu bắt buộc
Trước khi thực thi, đọc và áp dụng 3 file trong thư mục `references/`:
1. `references/channel_profiles.md`: Hồ sơ bản sắc kênh (`vua-nam`, `co-nam-review`, `healing-podcast`, `tiktok-shop-affiliate`), cấu trúc cảnh cố định, khoảng số từ tối thiểu–tối đa cho từng cảnh (chép từ `flowbridge-policy-guard`), luật Scene 1 và khóa tạo hình.
2. `references/visual_angle_mapper.md`: Ánh xạ `angle_used` sang ý tưởng hình ảnh Scene 1 và nhịp cắt cảnh để các tập không bị một màu.
3. `references/flow_sdk_schema.md`: Chuẩn 16 trường Flow SDK, ranh giới chữ hậu kỳ (`on_screen_text`), khóa tỷ lệ `9:16`, và cấu trúc JSON đầu ra bàn giao cho `flowbridge-policy-guard` / n8n.

---

## Hai chế độ vận hành (Operating Modes)
- **Chế độ 1 — Sản xuất mới (Full Generation):** Chạy tuần tự từ Bước 1 đến Bước 5 khi nhận `fact_box` từ `evidence-content-engine`.
- **Chế độ 2 — Sửa cục bộ (Surgical Repair Mode):** Kích hoạt khi nhận phản hồi lỗi từ `flowbridge-policy-guard` (ví dụ: `TECHNICAL_REJECTED`, tràn số từ ở `S01`, hoặc vi phạm từ cấm ở `S03`).
  - **Quy tắc bất biến:** CHỈ chỉnh sửa đúng cảnh/trường bị gắn cờ lỗi. **GIỮ NGUYÊN 100%** `video_bible`, `Identity_Lock`, `Outfit_Lock`, `Visual_Spec_Lock` và toàn bộ các cảnh không bị lỗi.
  - Tính lại `word_count_tts` và `estimated_speech_sec` cho cảnh vừa sửa, điền ngắn gọn vào `meta.repair_notes`, rồi xuất lại JSON hoàn chỉnh.

---

## Quy trình thực thi 5 bước (Chế độ Sản xuất mới)

### Bước 1: Kiểm tra đầu vào & Nạp Hồ sơ kênh (Intake & Profile Lock)
1. **Kiểm tra gói dữ liệu đầu nguồn:** Xác nhận đầu vào đã có `fact_box` (từ `evidence-content-engine`), `angle_used`, `hook_pattern`, và `channel_id`.
   - Nếu đầu vào có `status == "INSUFFICIENT_EVIDENCE"` hoặc thiếu `fact_box`: **DỪNG NGAY** và yêu cầu chạy lại `evidence-content-engine`, tuyệt đối không tự bịa số liệu để lấp kịch bản.
2. **Nạp Profile kênh:** Tra cứu `channel_id` trong `references/channel_profiles.md` để khóa cứng:
   - Giọng điệu (Tone), **cấu trúc cảnh cố định** (đúng số cảnh, đúng thời lượng từng cảnh), **khoảng số từ tối thiểu–tối đa**, và quy tắc Scene 1.
   - Quy tắc khóa ngoại hình (`Identity_Lock`, `Outfit_Lock`) và khóa hình thái loài/sản phẩm (`Visual_Spec_Lock`, `Avoid_Lock`).

### Bước 2: Thiết kế Video Bible & Khóa tính nhất quán (Continuity Bible)
Trước khi viết từng cảnh, lập khối **Video Bible** cố định cho cả tập:
1. **Khóa khung hình dọc:** Cố định `aspect_ratio: "9:16"` cho toàn bộ video ngắn.
2. **Khóa hình ảnh xuyên suốt:**
   - `Identity_Lock` & `Outfit_Lock`: Khóa chặt trang phục, kiểu tóc, độ tuổi nhân vật (nếu kênh có nhân vật) trên mọi cảnh xuất hiện.
   - `Visual_Spec_Lock` & `Avoid_Lock`: Mô tả chính xác đặc điểm hình thái (ví dụ: hình dáng quả thể nấm, màu sắc, kết cấu) và liệt kê rõ các lỗi hình ảnh AI cần tránh.
3. **Khóa Thumbnail Hook:** Thiết kế 1 câu tiêu đề ngắn (3–6 từ) đặt tại **vùng an toàn giữa-trên (`upper-center`)** để hậu kỳ ghép chữ không bị che bởi giao diện TikTok/Reels.
4. **Đa dạng hóa Scene 1:** Tra cứu `angle_used` trong `references/visual_angle_mapper.md` để chọn bối cảnh mở đầu phù hợp (vẫn tuân thủ tuyệt đối luật riêng của kênh, ví dụ `vua-nam` cấm người ở Scene 1).

### Bước 3: Chia cảnh, Khóa Trần Từ & Phiên âm TTS (Pacing & Hard Cap)
1. **Cấu trúc cảnh cố định:** Dùng đúng số cảnh và đúng thời lượng từng cảnh theo bảng trong `references/channel_profiles.md` (ví dụ `vua-nam` = `[6, 8, 8, 6]`). Không tự thêm/bớt cảnh hay đổi thời lượng — `flowbridge-policy-guard` sẽ đánh rớt.
2. **Chuẩn hóa 2 bản lời bình:**
   - `voiceover_display`: Chữ hiển thị phụ đề tiếng Việt chuẩn chính tả và tên khoa học.
   - `voiceover_tts`: Bản đã phiên âm tiếng Việt tự nhiên cho VieNeu-TTS (chuyển toàn bộ thuật ngữ Latin/tiếng Anh và số liệu/đơn vị sang chữ đọc tiếng Việt).
   - *Ví dụ:* `Cordyceps militaris` -> `coóc đi xép mi li ta rít` (viết cách bằng khoảng trắng, không dùng gạch ngang); `100°C` -> `một trăm độ xê`.
3. **Luật đếm từ bắt buộc (Chống tràn clip):**
   - **LUÔN đếm từ trên `voiceover_tts`** (sau khi đã bung số và phiên âm), KHÔNG đếm trên `voiceover_display`.
   - **Đếm theo tiếng đọc:** mỗi tiếng là 1 từ (`coóc đi xép` = 3 từ).
   - Số từ của mỗi cảnh **PHẢI NẰM TRONG KHOẢNG tối thiểu–tối đa** của kênh trong `references/channel_profiles.md` và nên nhắm đúng **mục tiêu**. Quá dài thì đọc tràn clip; quá ngắn thì clip bị trống tiếng — cả hai đều bị `flowbridge-policy-guard` đánh rớt.
4. **Bám sát `fact_box`:** Không thêm bất kỳ công dụng, con số hay khẳng định y khoa nào ngoài `fact_box`.

### Bước 4: Biên soạn Prompt 16 trường Flow SDK & Tách chữ hậu kỳ
Với mỗi cảnh đã chia ở Bước 3, viết đầy đủ **16 trường chuẩn Flow SDK** theo `references/flow_sdk_schema.md`:
- Các trường hình ảnh (`subject`, `action`, `environment`, `camera_shot`, `lighting`, `color_palette`, `style_aesthetic`, `visual_spec_lock`, `avoid_lock`) viết bằng **tiếng Anh điện ảnh chính xác**, ưu tiên bố cục dọc `9:16`.
- **Ranh giới tuyệt đối cho `on_screen_text`:** Trường `on_screen_text` chỉ dùng cho tầng ghép hậu kỳ (**Remotion / FFmpeg / CapCut**). **TUYỆT ĐỐI KHÔNG** đưa nội dung `on_screen_text` vào các trường mô tả hình ảnh gửi lên Google Flow; luôn giữ `no text, no subtitles, no watermarks` trong `avoid_lock`.
- Đồng bộ `Outfit_Lock` / `Visual_Spec_Lock` từ Video Bible vào mọi cảnh liên quan để chống trôi tạo hình.

### Bước 5: Cổng tự kiểm duyệt & Bàn giao Policy Guard (Self-Audit & Handoff)
Tự kiểm tra ngầm 6 điều kiện sau trước khi xuất kết quả:
- [ ] Đúng số cảnh và đúng thời lượng từng cảnh theo cấu trúc của kênh, và khóa `aspect_ratio: "9:16"`?
- [ ] Đã đếm số từ (theo tiếng đọc) trên **`voiceover_tts`** và mỗi cảnh nằm trong **khoảng tối thiểu–tối đa** của kênh?
- [ ] Đã tách bạch hoàn toàn `on_screen_text` khỏi prompt hình ảnh Google Flow?
- [ ] Tuân thủ đúng luật Scene 1 của kênh (ví dụ: `vua-nam` 0% hình người ở Scene 1)?
- [ ] Đủ 16 trường Flow SDK cho từng cảnh và có `Thumbnail_Safe_Zone: "upper-center"`?
- [ ] Nếu đang ở Chế độ Sửa cục bộ: chỉ sửa đúng cảnh lỗi, không làm thay đổi các cảnh đạt chuẩn?

**Định dạng đầu ra:**
- **Chế độ Chat thủ công:** Xuất theo thứ tự **Video Bible -> Bảng phân cảnh & Đếm từ TTS -> Bộ Prompt 16 trường Flow SDK**.
- **Chế độ tự động hóa (n8n / nối sang `flowbridge-policy-guard`):** Xuất duy nhất 1 khối ` ```json ` hợp lệ theo `references/flow_sdk_schema.md`.
