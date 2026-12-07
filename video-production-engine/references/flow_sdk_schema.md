# CHUẨN 16 TRƯỜNG FLOW SDK & ĐẦU RA JSON (FLOW SDK SCHEMA v1.2)

Tài liệu này khóa cứng định dạng đầu ra của `video-production-engine` để tương thích 100% với `flowbridge-policy-guard`, VieNeu-TTS và hàng đợi render FlowBridge (`9:16`).

---

## 1. Danh sách 16 trường chuẩn Flow SDK cho mỗi cảnh
Mỗi cảnh trong mảng `scenes` BẮT BUỘC có đủ 16 trường cốt lõi sau (kèm 2 trường phụ trợ đo đếm `word_count_tts` và `estimated_speech_sec` cho Gatekeeper):

### Nhóm A — Gửi lên Google Flow (Viết tiếng Anh điện ảnh, khung dọc 9:16, CẤM chèn chữ)
1. `scene_id`: Mã cảnh (`S01`, `S02`...).
2. `duration_sec`: Thời lượng đúng theo cấu trúc cảnh cố định của kênh (xem `channel_profiles.md`).
3. `visual_type`: Loại hình ảnh (`B-ROLL_SCIENTIFIC`, `HOST_TALKING`, `PRODUCT_DEMO`, `MACRO_LAB`, `COMPARISON_SIDE_BY_SIDE`). Cảnh so sánh luôn đặt hai đối tượng cạnh nhau trong **một khung hình dọc liền mạch**, không chia đôi màn hình (split-screen).
4. `subject`: Chủ thể chính của cảnh (nêu rõ `Zero human characters` nếu là Scene 1 của `vua-nam`).
5. `action`: 1 chuyển động rõ ràng phù hợp với `duration_sec` (tránh nhồi nhiều hành động gây vỡ hình AI).
6. `environment`: Bối cảnh không gian, đạo cụ nền.
7. `camera_shot`: Cỡ cảnh và chuyển động máy quay phù hợp khung dọc `9:16` (ví dụ: `Vertical 9:16 extreme macro close-up, slow smooth dolly-in`).
8. `lighting`: Thiết lập ánh sáng và nhiệt độ màu.
9. `color_palette`: Bảng màu chủ đạo đồng bộ toàn tập.
10. `style_aesthetic`: Phong cách hình ảnh (ví dụ: `4K scientific documentary cinematography, photorealistic, shallow depth of field`).
11. `visual_spec_lock`: Khóa hình thái loài/sản phẩm và ngoại hình/trang phục (`Identity_Lock` + `Outfit_Lock`) đồng bộ từ Video Bible.
12. `avoid_lock`: Danh sách yếu tố cấm xuất hiện (BẮT BUỘC luôn chứa `no text, no subtitles, no watermarks` để Google Flow không sinh chữ rác).

### Nhóm B — Dùng cho VieNeu-TTS & Hậu kỳ (Remotion / FFmpeg / CapCut — KHÔNG gửi lên Google Flow)
13. `voiceover_display`: Lời bình hiển thị phụ đề tiếng Việt chuẩn chính tả/tên khoa học.
14. `voiceover_tts`: Lời bình đã phiên âm tiếng Việt tự nhiên cho VieNeu-TTS (đếm từ kiểm duyệt trên trường này).
15. `on_screen_text`: Chữ hiển thị hậu kỳ (Scene 1 đặt tại `upper-center`, 4–6 từ; các cảnh sau ngắn gọn hoặc để trống `""`). **KHÔNG gộp vào prompt gửi Google Flow.**
16. `audio_sfx_bgm`: Gợi ý hiệu ứng âm thanh nền và nhạc nền khớp giọng điệu kênh.

---

## 2. Cấu trúc JSON đầu ra chuẩn (Bàn giao cho `flowbridge-policy-guard` & n8n)
Khi chạy trong quy trình tự động hóa, trả về duy nhất 1 khối ` ```json ` hợp lệ:

```json
{
  "meta": {
    "post_id": "P01",
    "dedup_key": "dong-trung-ha-thao|nhiet-do-pha-tra|myth-busting",
    "channel_id": "vua-nam",
    "aspect_ratio": "9:16",
    "angle_used": "Myth-Busting",
    "total_duration_sec": 28,
    "scene_count": 4,
    "status": "READY_FOR_POLICY_GUARD",
    "repair_notes": ""
  },
  "video_bible": {
    "aspect_ratio": "9:16",
    "thumbnail_hook_text": "Nước sôi làm hỏng nấm?",
    "thumbnail_safe_zone": "upper-center",
    "identity_outfit_lock": "None in Scene 1; if host appears in later scenes: Vietnamese male researcher, 32yo, clean navy lab coat over white shirt.",
    "visual_spec_lock": "Cordyceps militaris fruiting bodies: slender bright orange club-shaped stromata with slightly swollen granular tips, clean glass laboratory beaker.",
    "avoid_lock": "no human characters in Scene 1, no text, no subtitles, no watermarks, no white button mushrooms, no caterpillar larvae"
  },
  "scenes": [
    {
      "scene_id": "S01",
      "duration_sec": 6,
      "visual_type": "B-ROLL_SCIENTIFIC",
      "subject": "Vibrant orange Cordyceps militaris fruiting bodies inside a clear borosilicate glass beaker, zero human characters",
      "action": "Hot water pours gently over the orange mushroom strands as golden-amber liquid slowly diffuses outward in slow motion",
      "environment": "Minimalist modern food science laboratory bench with clean dark slate background",
      "camera_shot": "Vertical 9:16 extreme macro close-up, slow smooth dolly-in",
      "lighting": "Crisp backlight illuminating rising steam and golden infusion, soft studio fill light",
      "color_palette": "Deep slate, luminous amber gold, bright natural orange",
      "style_aesthetic": "4K scientific documentary cinematography, photorealistic, razor-sharp focus, shallow depth of field",
      "visual_spec_lock": "Slender bright orange club-shaped Cordyceps militaris fruiting bodies with fine granular tips",
      "avoid_lock": "no human hands, no faces, no text, no subtitles, no watermarks, no brown shiitake mushrooms",
      "voiceover_display": "Nước sôi 100°C có làm hỏng hoạt chất trong nấm đông trùng hạ thảo không?",
      "voiceover_tts": "Nước sôi trăm độ có làm hỏng hoạt chất trong nấm đông trùng hạ thảo không?",
      "word_count_tts": 16,
      "estimated_speech_sec": 5.3,
      "on_screen_text": "Nước sôi làm hỏng nấm?",
      "audio_sfx_bgm": "Gentle water pouring SFX, subtle scientific documentary ambient pulse"
    }
  ]
}
```
