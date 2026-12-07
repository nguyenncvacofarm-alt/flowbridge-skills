# ĐỊNH DẠNG ĐẦU RA JSON CHUẨN (CHO N8N / GOOGLE SHEETS)

Chỉ sử dụng schema này khi người dùng yêu cầu xuất JSON hoặc khi Skill chạy trong quy trình tự động hóa nhận brief từ `content-planner-engine`.

## 1. Trường hợp ĐỦ nguồn khoa học (`status: "DRAFTED"`)

```json
{
  "post_id": "P01",
  "channel_id": "vua-nam",
  "dedup_key": "dong-trung-ha-thao|mau-sac-qua-the|mechanism",
  "status": "DRAFTED",
  "domain": "Y tế & Dinh dưỡng",
  "angle_used": "Mechanism",
  "evidence_tier": "Tier 2",
  "search_queries": [
    "Cordyceps militaris carotenoid fruiting body light site:pmc.ncbi.nlm.nih.gov"
  ],
  "sources": [
    {
      "title": "Tên bài báo hoặc tài liệu",
      "publisher": "Tên tạp chí / Tổ chức",
      "year": 2022,
      "url_or_doi": "https://..."
    }
  ],
  "fact_box": {
    "hard_data": [
      "Dữ liệu cứng 1 trích từ nguồn",
      "Dữ liệu cứng 2 trích từ nguồn"
    ],
    "data_gaps": "Ghi rõ chi tiết nào chưa có nghiên cứu trực tiếp"
  },
  "content": {
    "title": "Tiêu đề bài viết",
    "body": "Nội dung bài viết hoàn chỉnh đã qua lọc tuân thủ",
    "disclaimer": "Lưu ý miễn trừ trách nhiệm (nếu ngành yêu cầu)"
  },
  "log_line": "[LOG] Dinh dưỡng | Đông trùng hạ thảo - Màu sắc quả thể | Mechanism | Cordyceps militaris carotenoid fruiting body light | [Tên tạp chí] ([năm])"
}
```

## 2. Trường hợp THIẾU nguồn khoa học (`status: "INSUFFICIENT_EVIDENCE"`)
Khi kích hoạt cơ chế Search Fallback ở Bước 2 (sau 2 lần search vẫn không có nguồn Tầng 1–2):

```json
{
  "post_id": "P01",
  "channel_id": "vua-nam",
  "dedup_key": "dong-trung-ha-thao|mau-sac-qua-the|mechanism",
  "status": "INSUFFICIENT_EVIDENCE",
  "search_queries": [
    "truy vấn lần 1",
    "truy vấn mở rộng lần 2"
  ],
  "reason": "Không tìm thấy nguồn Tầng 1–2 đủ tin cậy để trả lời trực tiếp câu hỏi trung tâm.",
  "suggested_pivots": [
    "Gợi ý câu hỏi thay thế 1 có đủ cơ sở dữ liệu",
    "Gợi ý câu hỏi thay thế 2 có đủ cơ sở dữ liệu"
  ]
}
```

## 3. Quy tắc ánh xạ vào n8n / Google Sheets
- `channel_id`: copy nguyên từ brief của `content-planner-engine` sang đầu ra, không tự suy đoán.
- Dùng trường `post_id` hoặc `dedup_key` để cập nhật ngược dòng tương ứng trên Google Sheets.
- Nếu `status == "DRAFTED"`: Cập nhật cột `status` thành `DRAFTED`, ghi `content.body`, `sources` và `log_line`.
- Nếu `status == "INSUFFICIENT_EVIDENCE"`: Cập nhật cột `status` thành `NEEDS_REVIEW` và gửi cảnh báo kèm `suggested_pivots` để người vận hành duyệt lại đề bài.
