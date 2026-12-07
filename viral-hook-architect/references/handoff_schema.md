# ĐỊNH DẠNG ĐẦU VÀO & BÀN GIAO JSON (HANDOFF SCHEMA v2.2)

Schema này kết nối trực tiếp **`evidence-content-engine` -> `viral-hook-architect` -> `video-production-engine`**.

---

## 1. Đầu vào nhận từ `evidence-content-engine` (kèm lịch sử từ Google Sheets nếu có)
```json
{
  "post_id": "P01",
  "dedup_key": "dong-trung-ha-thao|mau-sac-qua-the|mechanism",
  "channel_id": "vua-nam",
  "angle_used": "Mechanism",
  "winning_hooks": [
    {
      "framework_used": "Micro-Mechanism Curiosity",
      "spoken_hook_display": "Điều gì làm quả thể đông trùng hạ thảo có màu cam rực?",
      "retention_3s_rate": 0.68
    }
  ],
  "used_hooks": [
    "micro-mechanism-curiosity|sac-to-cam|carotenoid"
  ],
  "fact_box": {
    "hard_data": [
      "Quả thể Cordyceps militaris có màu cam do chứa carotenoid.",
      "Ánh sáng là một yếu tố kích thích hình thành quả thể và sắc tố khi nuôi trồng."
    ],
    "data_gaps": "Chưa có dữ liệu trực tiếp về cường độ ánh sáng tối ưu cho từng giống nuôi trồng."
  }
}
```

> Chủ đề trong các ví dụ chỉ để minh họa cấu trúc. Không lấy chủ đề, bối cảnh hay hình ảnh của ví dụ làm mặc định.

---

## 2. Đầu ra JSON chuẩn bàn giao sang `video-production-engine` (`status: "HOOK_READY"`)
`visual_hook_cue` mô tả ý hình; bối cảnh, chuyển động máy và bảng màu do `video-production-engine` quyết theo `format_id`. `fact_box_passthrough` được engine đọc như `fact_box`.
```json
{
  "meta": {
    "post_id": "P01",
    "dedup_key": "dong-trung-ha-thao|mau-sac-qua-the|mechanism",
    "channel_id": "vua-nam",
    "angle_used": "Mechanism",
    "recommended_s01_duration_sec": 6,
    "status": "HOOK_READY"
  },
  "selected_hook": {
    "hook_id": "H1",
    "framework_used": "Micro-Mechanism Curiosity",
    "hook_signature": "micro-mechanism-curiosity|sac-to-cam|carotenoid",
    "score": 95,
    "spoken_hook_display": "Điều gì làm quả thể đông trùng hạ thảo có màu cam rực rỡ đến vậy?",
    "spoken_hook_tts": "Điều gì làm quả thể đông trùng hạ thảo có màu cam rực rỡ đến vậy?",
    "word_count_tts": 16,
    "thumbnail_hook_text": "Vì sao quả thể cam rực?",
    "thumbnail_safe_zone": "upper-center",
    "visual_hook_cue": "Extreme macro of slender bright orange Cordyceps militaris fruiting bodies slowly deepening in color, fine granular tips in razor-sharp focus, zero human characters, vertical 9:16 frame.",
    "audio_hook_cue": "Soft ambient hum with a gentle rising documentary pulse and a faint crisp tick."
  },
  "alternatives": [
    {
      "hook_id": "H2",
      "framework_used": "Counter-Intuitive Myth",
      "hook_signature": "counter-intuitive-myth|sac-to-cam|khong-phai-nhuom",
      "score": 90,
      "spoken_hook_display": "Màu cam rực không phải do nhuộm, mà do chính sắc tố tự nhiên của quả thể.",
      "spoken_hook_tts": "Màu cam rực không phải do nhuộm, mà do chính sắc tố tự nhiên của quả thể.",
      "word_count_tts": 17,
      "thumbnail_hook_text": "Sắc tố tự nhiên, không nhuộm",
      "thumbnail_safe_zone": "upper-center",
      "visual_hook_cue": "Vertical 9:16 close-up of a single bright orange Cordyceps militaris fruiting body with natural color gradation from base to tip, zero human characters.",
      "audio_hook_cue": "Subtle texture ambience with a soft glass-like chime on the cut."
    },
    {
      "hook_id": "H3",
      "framework_used": "Pattern Interrupt",
      "hook_signature": "pattern-interrupt|sac-to-cam|khoan-da",
      "score": 87,
      "spoken_hook_display": "Khoan đã, màu cam rực của quả thể đông trùng hạ thảo đến từ đâu?",
      "spoken_hook_tts": "Khoan đã, màu cam rực của quả thể đông trùng hạ thảo đến từ đâu?",
      "word_count_tts": 15,
      "thumbnail_hook_text": "Màu cam từ đâu ra?",
      "thumbnail_safe_zone": "upper-center",
      "visual_hook_cue": "Abrupt freeze-frame of orange fruiting bodies mid-growth, then a smooth vertical 9:16 push-in on their luminous tips, zero human characters.",
      "audio_hook_cue": "Sharp short tick-stop followed by a deep documentary pulse."
    }
  ],
  "fact_box_passthrough": {
    "hard_data": [
      "Quả thể Cordyceps militaris có màu cam do chứa carotenoid.",
      "Ánh sáng là một yếu tố kích thích hình thành quả thể và sắc tố khi nuôi trồng."
    ],
    "data_gaps": "Chưa có dữ liệu trực tiếp về cường độ ánh sáng tối ưu cho từng giống nuôi trồng."
  }
}
```
