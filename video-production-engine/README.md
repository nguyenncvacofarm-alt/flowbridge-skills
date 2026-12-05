# Video Production Engine (v1.1)

Động cơ đạo diễn và chuyển thể video đa kênh (chuẩn hóa và thay thế từ `vua-nam-video-producer`) cho hệ sinh thái **`flowbridge-skills`**.

## Cấu trúc thư mục
```text
video-production-engine/
├── SKILL.md
├── README.md
└── references/
    ├── channel_profiles.md
    ├── visual_angle_mapper.md
    └── flow_sdk_schema.md
```

## Điểm nâng cấp ở bản v1.1 (Khớp chặt Gatekeeper & FlowBridge)
- **Khoảng số từ đồng bộ với policy-guard:** Đếm từ theo tiếng đọc trên `voiceover_tts`, mỗi cảnh phải nằm trong khoảng tối thiểu–tối đa và đúng cấu trúc cảnh cố định của kênh (chép từ `flowbridge-policy-guard`; `healing-podcast` = `[4s, 10s, 10s, 6s]`).
- **Khóa tỷ lệ `9:16` & Tách chữ hậu kỳ:** Tách rõ Nhóm A (gửi Google Flow, cấm chữ tuyệt đối) và Nhóm B (`on_screen_text` chỉ dùng cho Remotion / FFmpeg / CapCut).
- **Chế độ Sửa cục bộ (Surgical Repair Mode):** Khi `flowbridge-policy-guard` trả lỗi ở 1 cảnh, Skill chỉ sửa đúng cảnh đó và giữ nguyên 100% Video Bible + các cảnh đạt chuẩn.
- **Trường đo đếm cho Gatekeeper:** Xuất sẵn `word_count_tts` và `estimated_speech_sec` trong từng cảnh JSON.

## Vị trí trong dây chuyền `flowbridge-skills`
1. `content-planner-engine` -> Lập lịch, chia series, khóa `dedup_key`.
2. `evidence-content-engine` -> Nghiên cứu *Just-in-Time*, lập `Fact-Box` sạch.
3. `viral-hook-architect` -> Tối ưu Hook 3 giây đầu (tùy chọn).
4. **`video-production-engine`** -> Chuyển `Fact-Box` thành Video Bible + kịch bản chuẩn giây + 16 trường Flow SDK theo Profile kênh.
5. `flowbridge-policy-guard` -> Gatekeeper rà soát lần cuối trước khi render trên FlowBridge.
