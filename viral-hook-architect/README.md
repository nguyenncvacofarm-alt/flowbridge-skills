# Viral Hook Architect (v2.2)

Trạm chế tác Hook 3 giây đầu đa tầng (**4-Layer 3-Second Retention Engine**) nằm giữa `evidence-content-engine` và `video-production-engine` trong repo **`flowbridge-skills`**.

## Cấu trúc thư mục
```text
viral-hook-architect/
├── SKILL.md
├── README.md
└── references/
    ├── hook_frameworks.md
    ├── channel_hook_rules.md
    └── handoff_schema.md
```

## Điểm mới ở bản v2.1
- **Đồng bộ 4 tầng tín hiệu (`Voice TTS + Thumbnail Text + Visual Cue + Audio SFX Cue`):** Bổ sung trường `audio_hook_cue` cho hiệu ứng ngắt nhịp 2 giây đầu và chuẩn hóa khung hình dọc `9:16` liền mạch (`No Split-Screen`).
- **Thư viện 9 công thức Hook kèm Ma trận lọc kênh:** Phủ đủ cả nhóm Hook lý trí/khoa học (`vua-nam`) lẫn nhóm Hook cảm xúc, kể chuyện ngắn, kết quả mơ ước, bản sắc nhóm (`co-nam-review`, `tiktok-shop-affiliate`, `healing-podcast`).
- **Vòng lặp tối ưu Retention & Chống lặp (`winning_hooks` + `used_hooks` + `hook_signature`):** Học ngược từ các Hook có tỷ lệ giữ chân 3 giây đầu cao và khóa dấu vân tay để không lặp câu mở đầu.
- **Khóa khoảng số từ Scene 1 (đồng bộ với `flowbridge-policy-guard`):** Đếm theo tiếng đọc trên bản phiên âm `spoken_hook_tts` để bàn giao gói `status: "HOOK_READY"` sang `video-production-engine`.
