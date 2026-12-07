# CẤU TRÚC ĐẦU RA & BÀN GIAO (CALENDAR SCHEMA)

Skill hỗ trợ 2 chế độ xuất dữ liệu: **Markdown Table** (mặc định để đọc nhanh) và **JSON chuẩn** (khi người dùng yêu cầu xuất JSON hoặc đẩy sang Google Sheets / n8n).

---

## 1. Bảng Lịch Nội Dung Chuẩn (Markdown Table)
Luôn xuất bảng lịch với đủ 8 cột sau:

| Mã bài | Thời gian | Series | Chủ đề & Câu hỏi trung tâm | Phễu | Trụ cột | Góc nhìn (Angle) | Định dạng & CTA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `P01` | Tuần 1 - T2 | [Tên Series] | [1 câu hỏi cụ thể] | TOFU | Educate | Myth-Busting | Video ngắn 30s / Lưu bài |

### Quy tắc viết cột "Chủ đề & Câu hỏi trung tâm"
- **Sai (quá rộng):** "Lợi ích của sản phẩm A"
- **Đúng (chốt rõ 1 lát cắt):** "Dùng sản phẩm A lúc đói hay lúc no để hấp thu tốt hơn?"

---

## 2. Định dạng xuất JSON chuẩn (Cho n8n / Google Sheets)
Khi người dùng yêu cầu xuất JSON (hoặc dùng trong quy trình tự động hóa), trả về duy nhất 1 khối ` ```json ` hợp lệ theo schema dưới đây. Mọi phần tử trong `items` đều là object phẳng (flat object) để ánh xạ 1-1 với các cột của Google Sheets.

```json
{
  "plan_meta": {
    "domain": "Y tế & Dinh dưỡng",
    "channel": "Tên kênh hoặc nền tảng",
    "period": "Tuần 1 - Tuần 2",
    "funnel_ratio": "40-40-20",
    "total_items": 10
  },
  "items": [
    {
      "post_id": "P01",
      "channel_id": "vua-nam",
      "schedule_slot": "W1-T2",
      "series_name": "Khoa học Đông trùng hạ thảo",
      "topic_title": "Vì sao quả thể đông trùng hạ thảo có màu cam rực",
      "core_question": "Điều gì tạo nên màu cam của quả thể Cordyceps militaris và ánh sáng đóng vai trò gì khi nuôi trồng?",
      "funnel_stage": "TOFU",
      "pillar": "Educate",
      "angle": "Mechanism",
      "hook_pattern": "Câu hỏi khơi tò mò",
      "format": "Short Video 30s",
      "cta": "Lưu lại để áp dụng",
      "search_hint": "Cordyceps militaris carotenoid fruiting body pigmentation light",
      "dedup_key": "dong-trung-ha-thao|mau-sac-qua-the|mechanism",
      "status": "PLANNED"
    }
  ]
}
```

### Quy ước các trường kỹ thuật trong `items`
- `post_id`: Mã định danh duy nhất trong kỳ (`P01`, `P02`...).
- `channel_id`: Mã kênh chạy chuỗi (`vua-nam`, `tiktok-shop-affiliate`, `healing-podcast`...). Truyền nguyên xuống `evidence-content-engine` và các skill sau, không tự đoán.
- `schedule_slot`: Ký hiệu lịch gọn (`W1-T2`, `W1-T4` hoặc `YYYY-MM-DD` nếu người dùng chốt ngày bắt đầu).
- `core_question`: Câu hỏi trung tâm duy nhất — truyền thẳng vào Bước 1 của Skill `evidence-content-engine`.
- `search_hint`: Gợi ý từ khóa chuyên ngành (tiếng Anh hoặc tiếng Việt chuẩn) để bước research tìm nguồn chính xác ngay lần đầu.
- `dedup_key`: Khóa chống trùng lặp dạng `chu-de|lat-cat|angle` (viết thường, không dấu, ngăn cách bằng `|`) để Google Sheets/n8n kiểm tra trùng lặp tự động.
- `status`: Mặc định luôn là `"PLANNED"` (khi n8n chạy xong bước viết bài sẽ tự cập nhật thành `"DRAFTED"` hoặc `"PUBLISHED"`).

---

## 3. Quy tắc bàn giao (Handoff)
- **Chế độ thủ công:** Cuối bản kế hoạch, nhắc người dùng chọn mã bài (ví dụ: *"Triển khai mã P01"*) để đẩy sang Skill `evidence-content-engine`.
- **Chế độ tự động (n8n):** Node `Split Out` tách mảng `items` -> Node `Google Sheets (Append or Update)` dùng `dedup_key` làm cột đối chiếu để tránh ghi đè hoặc tạo dòng trùng.

> Chủ đề trong ví dụ chỉ để minh họa cấu trúc. Chọn chủ đề thật theo mục tiêu của kênh, đừng lặp lại chủ đề, lát cắt hay góc của ví dụ.
