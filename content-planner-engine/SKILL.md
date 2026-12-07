---
name: content-planner-engine
version: 1.1.1
description: Hệ thống lập kế hoạch nội dung đa lĩnh vực và đa nền tảng. Tự động phân bổ trụ cột nội dung (Content Pillars), cân bằng phễu chuyển đổi (TOFU/MOFU/BOFU), chia nhỏ thành các series không trùng lặp và xuất lịch đăng bài (Markdown Table hoặc JSON chuẩn cho n8n/Google Sheets) kèm brief sẵn sàng bàn giao sang evidence-content-engine.
---

# CONTENT PLANNER ENGINE (CORE WORKFLOW)

Skill này biến một mục tiêu kinh doanh hoặc chủ đề lớn thành **Lịch nội dung có hệ thống**, đảm bảo 3 tiêu chí: không bị lệch phễu (chỉ bán hàng hoặc chỉ nói lý thuyết), không lặp ý tưởng, và mỗi bài đều có mục tiêu đo lường rõ ràng.

## Tài liệu tham chiếu bắt buộc
Trước khi lập kế hoạch, đọc và áp dụng 3 file trong thư mục `references/`:
1. `references/funnel_matrix.md`: Tỷ lệ phân bổ phễu (TOFU / MOFU / BOFU) theo mục tiêu kênh.
2. `references/content_pillars.md`: Khung 4 trụ cột nội dung chuẩn và quy tắc xoay vòng góc nhìn.
3. `references/calendar_schema.md`: Cấu trúc bảng lịch đầu ra (Markdown Table & JSON chuẩn cho n8n/Google Sheets) và quy tắc bàn giao sang khâu viết bài.

### Nhánh kênh podcast
Nếu kênh là `healing-podcast` (Podcast chữa lành), đọc thêm `references/podcast_profile.md` và làm theo đó thay cho phễu và 4 trụ cột chung ở Bước 2. Việc sinh ý hằng ngày dùng skill `podcast-idea-engine`.

---

## Quy trình thực thi 5 bước (Bắt buộc đúng thứ tự)

### Bước 1: Thu thập thông số đầu vào (Brief Intake)
Xác định 5 thông số cốt lõi từ yêu cầu người dùng (nếu thiếu thông số không quá quan trọng, tự đề xuất mặc định hợp lý và ghi chú rõ):
1. **Lĩnh vực & Sản phẩm/Dịch vụ:** Ngành hàng, giá trị cốt lõi.
2. **Tệp đối tượng mục tiêu (Target Audience):** Nỗi đau, thói quen, mức độ hiểu biết.
3. **Mục tiêu ưu tiên:** Xây thương hiệu/kéo traffic (Awareness), Xây uy tín chuyên gia (Trust), hay Ra đơn/Chuyển đổi (Conversion).
4. **Nền tảng & Tần suất:** Ví dụ: TikTok 5 bài/tuần, Facebook 3 bài/tuần, trong 2 tuần hoặc 30 ngày.
5. **Lịch sử chống lặp (`used_logs`):** Danh sách chủ đề/series hoặc `dedup_key` đã làm (nếu có) để loại trừ.

### Bước 2: Phân bổ Phễu & Trụ cột (Pillar & Funnel Allocation)
1. Chọn tỷ lệ `TOFU : MOFU : BOFU` phù hợp với mục tiêu từ `references/funnel_matrix.md`.
2. Chia tổng số bài trong kỳ kế hoạch vào 4 trụ cột trong `references/content_pillars.md` sao cho không có 2 bài bán hàng (BOFU) đứng sát nhau liên tiếp (trừ chiến dịch Sale ngắn ngày).

### Bước 3: Thiết kế Bản đồ Series (Series Architecture)
Thay vì liệt kê các bài rời rạc, nhóm các bài có liên kết thành **Series** (3–5 tập/series):
- Mỗi bài chỉ giải quyết **DUY NHẤT 1 câu hỏi hoặc 1 vấn đề cụ thể**.
- Gắn kèm 1 **Góc tiếp cận (Angle)** cố định cho từng bài (Myth-Busting, Mechanism, Practical Protocol, Comparison, Common Mistakes, Edge Cases & Limits, Data / Case Breakdown).
- Không lặp lại cùng một tổ hợp `Chủ đề + Angle` trong suốt kỳ kế hoạch.

### Bước 4: Xuất Lịch nội dung & Brief bàn giao (Calendar & Handoff)
Trình bày kế hoạch theo đúng cấu trúc trong `references/calendar_schema.md`, bao gồm:
1. **Tóm tắt chiến lược kỳ này** (Tỷ lệ phễu, các Series chính).
2. **Bảng Lịch Nội Dung Chi Tiết** (Mã bài, Thời gian, Series, Chủ đề & Câu hỏi trung tâm, Phễu, Trụ cột, Góc nhìn, Định dạng & CTA).
3. **Khối Handoff Brief:** Mô tả ngắn gọn câu hỏi trung tâm cần kiểm chứng của từng bài để đưa thẳng sang Skill `evidence-content-engine` (hoặc team sản xuất) triển khai ngay.
4. **Chế độ JSON (n8n / Google Sheets):** Nếu người dùng yêu cầu định dạng JSON hoặc dùng cho n8n/Google Sheets, xuất thêm khối JSON phẳng theo đúng mục 2 của `references/calendar_schema.md`.

### Bước 5: Cổng tự kiểm duyệt (Self-Audit Gate)
Tự kiểm tra ngầm 4 điều kiện trước khi xuất kết quả:
- [ ] Tổng số bài khớp đúng với tần suất và thời lượng người dùng yêu cầu?
- [ ] Tỷ lệ TOFU / MOFU / BOFU có cân bằng, không bị dày đặc bài bán hàng liên tiếp?
- [ ] Mỗi bài đã thu hẹp vào 1 câu hỏi cụ thể (không chung chung kiểu "Tổng quan về X")?
- [ ] Đã loại bỏ hoàn toàn các chủ đề trùng với `used_logs` (nếu có)?
