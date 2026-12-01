# ĐỊNH DẠNG ĐẦU VÀO & BÀN GIAO JSON (HANDOFF SCHEMA v2.1)

Schema này kết nối trực tiếp **`evidence-content-engine` -> `viral-hook-architect` -> `video-production-engine`**.

---

## 1. Đầu vào nhận từ `evidence-content-engine` (kèm lịch sử từ Google Sheets nếu có)
```json
{
  "post_id": "P01",
  "dedup_key": "dong-trung-ha-thao|nhiet-do-pha-tra|myth-busting",
  "channel_id": "vua-nam",
  "angle_used": "Myth-Busting",
  "winning_hooks": [
    {
      "framework_used": "Counter-Intuitive Myth",
      "spoken_hook_display": "Đừng rửa nấm đông trùng hạ thảo bằng nước nóng trước khi hãm!",
      "retention_3s_rate": 0.68
    }
  ],
  "used_hooks": [
    "counter-intuitive-myth|rua-nam|nuoc-nong"
  ],
  "fact_box": {
    "hard_data": [
      "Cordycepin tan tốt trong nước nóng; hiệu suất chiết đạt cao nhất trong khoảng 70-85°C sau 10-15 phút.",
      "Đun sôi 100°C kéo dài làm suy giảm dần hợp chất nhạy nhiệt và biến đổi hương vị."
    ],
    "data_gaps": "Chưa có thử nghiệm lâm sàng trên người so sánh trực tiếp hiệu quả sức khỏe giữa nước 75°C và 95°C."
  }
}
```

---

## 2. Đầu ra JSON chuẩn bàn giao sang `video-production-engine` (`status: "HOOK_READY"`)
```json
{
  "meta": {
    "post_id": "P01",
    "dedup_key": "dong-trung-ha-thao|nhiet-do-pha-tra|myth-busting",
    "channel_id": "vua-nam",
    "angle_used": "Myth-Busting",
    "recommended_s01_duration_sec": 6,
    "status": "HOOK_READY"
  },
  "selected_hook": {
    "hook_id": "H1",
    "framework_used": "Counter-Intuitive Myth",
    "hook_signature": "counter-intuitive-myth|pha-tra-nam|nuoc-soi-100c",
    "score": 95,
    "spoken_hook_display": "Pha trà Cordyceps militaris bằng nước 100°C có làm hỏng hoạt chất?",
    "spoken_hook_tts": "Pha trà coóc-đi-xép mi-li-ta-rít bằng nước một trăm độ xê có làm hỏng hoạt chất?",
    "word_count_tts": 15,
    "thumbnail_hook_text": "Nước sôi làm hỏng nấm?",
    "thumbnail_safe_zone": "upper-center",
    "visual_hook_cue": "Two clear borosilicate glass laboratory beakers placed side-by-side in a single cohesive vertical 9:16 frame on a dark slate bench: boiling bubbly water turning cloudy on the left versus 75°C warm water releasing a luminous golden-amber infusion from bright orange Cordyceps militaris fruiting bodies on the right, zero human characters, slow smooth dolly-in.",
    "audio_hook_cue": "Crisp sound of hot water pouring into glass beaker followed by subtle boiling bubble SFX fading into a clean scientific documentary ambient pulse."
  },
  "alternatives": [
    {
      "hook_id": "H2",
      "framework_used": "Specific Data / Threshold Shock",
      "hook_signature": "specific-data-shock|nguong-vang|70-85c",
      "score": 90,
      "spoken_hook_display": "70 đến 85°C mới là ngưỡng vàng chiết xuất hoạt chất từ nấm.",
      "spoken_hook_tts": "Bảy mươi đến tám mươi lăm độ xê mới là ngưỡng vàng chiết xuất hoạt chất từ nấm.",
      "word_count_tts": 18,
      "thumbnail_hook_text": "Ngưỡng vàng pha trà nấm",
      "thumbnail_safe_zone": "upper-center",
      "visual_hook_cue": "Vertical 9:16 extreme macro close-up of a precision laboratory glass thermometer reading 75°C beside vibrant orange Cordyceps militaris strands infusing in warm water, zero human characters.",
      "audio_hook_cue": "Soft glass thermometer clink SFX with subtle warm ambient synth swell."
    },
    {
      "hook_id": "H3",
      "framework_used": "Micro-Mechanism Curiosity",
      "hook_signature": "micro-mechanism-curiosity|co-che-cordycepin|nuoc-soi",
      "score": 87,
      "spoken_hook_display": "Điều gì xảy ra với Cordycepin khi bạn đổ nước sôi vào nấm?",
      "spoken_hook_tts": "Điều gì xảy ra với coóc-đi-xép-pin khi bạn đổ nước sôi vào nấm?",
      "word_count_tts": 13,
      "thumbnail_hook_text": "Đừng đổ nước sôi vội",
      "thumbnail_safe_zone": "upper-center",
      "visual_hook_cue": "Slow-motion vertical 9:16 macro shot of hot water droplets hitting bright orange Cordyceps militaris fruiting bodies in a dark studio lab setting, zero human characters.",
      "audio_hook_cue": "Slow-motion water droplet impact SFX transitioning into deep documentary pulse."
    }
  ],
  "fact_box_passthrough": {
    "hard_data": [
      "Cordycepin tan tốt trong nước nóng; hiệu suất chiết đạt cao nhất trong khoảng 70-85°C sau 10-15 phút.",
      "Đun sôi 100°C kéo dài làm suy giảm dần hợp chất nhạy nhiệt và biến đổi hương vị."
    ],
    "data_gaps": "Chưa có thử nghiệm lâm sàng trên người so sánh trực tiếp hiệu quả sức khỏe giữa nước 75°C và 95°C."
  }
}
```
