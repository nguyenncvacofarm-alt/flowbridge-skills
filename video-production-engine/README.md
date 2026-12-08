# Video Production Engine (v1.4)

Động cơ đạo diễn và chuyển thể video đa kênh (chuẩn hóa và thay thế từ `vua-nam-video-producer`) cho hệ sinh thái **`flowbridge-skills`**.

## Cấu trúc thư mục
```text
video-production-engine/
├── SKILL.md                      # Tầng 1: lõi dùng chung
├── README.md
├── references/                   # Tầng 1: dùng chung mọi kênh
│   ├── word_counting.md
│   ├── visual_angle_mapper.md
│   └── flow_sdk_schema.md
├── characters/                   # Tầng 2: nhân vật dùng chung có điều kiện
│   └── co-nam-review.md
└── channels/                     # Tầng 3: mỗi kênh một file, chỉ nạp một
    ├── README.md                 # Bảng tra + luật nạp
    ├── vua-nam.md
    ├── tiktok-shop-affiliate.md  # reviewhub
    ├── healing-podcast.md        # podcast
    └── radar-tai-chinh.md        # hồ sơ kênh Radar (chạy trong workflow n8n riêng)
```

Mỗi kênh chạy trong một container riêng và chỉ một kênh bật tại một thời điểm. Skill chỉ nạp file của kênh đang chạy (và nhân vật nó dùng), không đọc kênh khác.

## Bản v1.4: nối chuỗi với skill hook
- Nhận gói `HOOK_READY` của `viral-hook-architect`: lấy nguyên lời, thumbnail và ý hình Scene 1 từ `selected_hook`; đọc `fact_box_passthrough` như `fact_box`. Bỏ yêu cầu `hook_pattern` (không skill nào xuất ra).
- Thứ tự ưu tiên Scene 1: luật kênh, rồi `selected_hook`, rồi `format_id`, rồi bảng góc hình.

## Chống nhàm (gộp trong v1.4)
- Mỗi file kênh có thư viện kiểu hình (`format_id`). Skill chọn kiểu khác các video gần nhất (`recent_formats`), khác ít nhất 2 trong 4 yếu tố, và ghi `meta.format_id` để workflow lưu lại.
- Ví dụ mẫu (schema, mapper) đã đổi sang chủ đề đa dạng, hết neo vào hãm trà.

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
