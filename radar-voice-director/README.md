# Radar Voice Director (v1.1.1)

Chỉ đạo giọng đọc cho kênh **Radar Tài Chính** trong repo `flowbridge-skills`: brief giọng, luật viết lời đọc để ra nhịp chuyên gia, sổ giọng clone và công cụ đo file WAV.

## Cấu trúc thư mục
```text
radar-voice-director/
├── SKILL.md
├── README.md
├── references/
│   ├── voice_brief.md
│   ├── script_prosody_rules.md
│   ├── voice_registry.md
│   └── voice_qa_checklist.md
└── scripts/
    └── voice_qa.py
```

## Lưu ý
- Skill chỉ lo phần giọng. Không đặt số cảnh hay khoảng số từ, vì `flowbridge-policy-guard` là nguồn chuẩn duy nhất (kênh Radar: profile `radar`, `references/radar.md`).
- Claude không nghe được âm thanh: script chỉ đo kỹ thuật, phần "hay" do người nghe duyệt.
