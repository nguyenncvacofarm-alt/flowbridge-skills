# Content Planner Engine

Skill lập kế hoạch nội dung đa lĩnh vực và đa nền tảng, thiết kế để đứng ngay trước **`evidence-content-engine`** trong tầng `01-core-upstream/`.

## Cấu trúc thư mục
```text
content-planner-engine/
├── SKILL.md
├── README.md
└── references/
    ├── funnel_matrix.md
    ├── content_pillars.md
    └── calendar_schema.md
```

## Tính năng chính
- **Cân bằng phễu tự động:** Phân bổ tỷ lệ `TOFU / MOFU / BOFU` theo mục tiêu kênh (kéo traffic, tăng trưởng, mở bán, B2B).
- **Thiết kế theo Series:** Nhóm bài viết thành các series 3–5 tập, khóa mỗi bài vào 1 câu hỏi thực tế duy nhất và 1 góc tiếp cận (`Angle`).
- **Sẵn sàng cho tự động hóa:** Hỗ trợ xuất JSON phẳng (`items`) kèm `core_question`, `search_hint`, `dedup_key` để đẩy thẳng vào Google Sheets / n8n và chuyển tiếp sang `evidence-content-engine`.

## Cách sử dụng nhanh
1. Cung cấp: Lĩnh vực, Đối tượng mục tiêu, Mục tiêu kênh, Tần suất/Thời lượng (kèm danh sách `[LOG]` hoặc `dedup_key` cũ nếu có).
2. Thêm yêu cầu **"Xuất định dạng JSON"** nếu bạn muốn dùng cho n8n / Google Sheets.
