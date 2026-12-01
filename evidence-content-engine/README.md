# Evidence Content Engine (v1.1)

Skill đa lĩnh vực (Domain-Agnostic) giúp nghiên cứu nguồn uy tín theo ngữ cảnh (**Just-in-Time Research**) và sản xuất nội dung không trùng lặp. Hỗ trợ chạy độc lập trên Chat Agent hoặc cắm trực tiếp vào luồng tự động hóa (n8n / Google Sheets).

## Cấu trúc thư mục
```text
evidence-content-engine/
├── SKILL.md
├── README.md
└── references/
    ├── angle_matrix.md
    ├── source_router.md
    ├── compliance_profiles.md
    └── output_schema.md
```

## Điểm mới ở phiên bản v1.1
- **Search Fallback (`INSUFFICIENT_EVIDENCE`):** Chặn đứng tình trạng AI tự hạ chuẩn khi không tìm thấy nguồn Tầng 1–2 sau 2 lần truy vấn.
- **Đồng bộ 2 chiều với `content-planner-engine`:** Tự động nhận diện chế độ Handoff (`core_question`, `angle`, `search_hint`) để bỏ qua bước lập series dư thừa.
- **Hỗ trợ xuất JSON chuẩn (`references/output_schema.md`):** Dễ dàng parse và ghi ngược kết quả + `[LOG]` vào Google Sheets qua n8n.
- **Few-Shot mẫu:** Kèm ví dụ `Fact-Box` và `[LOG]` chuẩn ngay trong `SKILL.md` để khóa chặt định dạng đầu ra.

## Cách sử dụng nhanh
1. **Chế độ Độc lập (Chat):** Yêu cầu Agent lập bản đồ series (3–5 tập) cho chủ đề của bạn, sau đó chạy quy trình 5 bước cho Tập 1. Từ Tập 2 trở đi, dán các dòng `[LOG]` cũ vào đầu prompt để chống lặp.
2. **Chế độ Handoff (từ `content-planner-engine` / n8n):** Truyền trực tiếp object chứa `post_id`, `core_question`, `angle`, `search_hint`, `dedup_key` và yêu cầu xuất JSON.
