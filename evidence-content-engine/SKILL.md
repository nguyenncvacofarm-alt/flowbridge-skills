---
name: evidence-content-engine
version: 1.2
description: Hệ thống nghiên cứu nguồn uy tín theo ngữ cảnh (Just-in-Time Research) và sản xuất nội dung đa lĩnh vực không trùng lặp. Hỗ trợ chạy độc lập hoặc nhận brief trực tiếp từ content-planner-engine, có cơ chế chống bịa nguồn (Search Fallback), chốt chặn sự thật (Fact-Box), kiểm duyệt tuân thủ và xuất JSON chuẩn cho n8n/Google Sheets.
---

# EVIDENCE CONTENT ENGINE v1.2 (CORE WORKFLOW)

Skill này tách biệt hoàn toàn **Dữ liệu sự thật (bất biến)** khỏi **Góc kể chuyện (biến thiên)** để vừa đảm bảo độ chính xác cao, vừa tạo được nội dung mới liên tục trong mọi lĩnh vực.

## Tài liệu tham chiếu bắt buộc
Trước khi thực thi, đọc và áp dụng 4 file trong thư mục `references/`:
1. `references/source_router.md`: Chọn đúng hệ nguồn uy tín và thang đo bằng chứng theo lĩnh vực.
2. `references/angle_matrix.md`: Chọn góc tiếp cận (Angle) và kiểu mở đầu (Hook) chưa từng sử dụng.
3. `references/compliance_profiles.md`: Áp dụng bộ lọc từ cấm và quy chuẩn phát ngôn của ngành tương ứng.
4. `references/output_schema.md`: Định dạng đầu ra JSON chuẩn khi chạy trong luồng tự động hóa (n8n / Google Sheets).

### Nhánh kênh podcast
Nếu kênh là `healing-podcast` (Podcast chữa lành), đọc `references/podcast_evidence.md` và dùng thay cho thang bằng chứng y khoa, hồ sơ tuân thủ và Search Fallback Tầng 1–2 ở các bước dưới.

---

## Quy trình thực thi 5 bước (Bắt buộc đúng thứ tự)

### Bước 1: Định tuyến ngành & Khóa trùng lặp (Route & Angle-First)
1. **Kiểm tra chế độ đầu vào (Planner Handoff vs. Standalone):**
   - **Chế độ Handoff (nhận từ `content-planner-engine`):** Nếu đầu vào đã có sẵn `core_question`, `angle`, và `search_hint` (kèm `post_id` / `dedup_key`), **BỎ QUA** bước lập bản đồ series, giữ nguyên các tham số này và đi thẳng sang Bước 2.
   - **Chế độ Độc lập (Standalone):** Nhận diện lĩnh vực theo `references/source_router.md`; kiểm tra `used_logs` để loại trừ tổ hợp `Chủ đề + Angle` đã dùng; nếu chủ đề lớn thì chia thành bản đồ series (mỗi tập 1 câu hỏi thực tế) và chốt 1 câu hỏi trung tâm + 1 Angle từ `references/angle_matrix.md`.

### Bước 2: Dịch truy vấn, Tìm kiếm & Chống bịa nguồn (Targeted Search & Fallback)
1. **Cấm lấy nguồn rác:** Không dùng blog bán hàng, trang tổng hợp không rõ tác giả hoặc tin đồn làm căn cứ chính.
2. **Tạo truy vấn chuyên ngành:** Nếu đã có `search_hint`, dùng trực tiếp kết hợp toán tử `site:` từ `references/source_router.md`. Nếu chưa có, dịch câu hỏi sang 2–3 cụm từ khóa chuyên môn (ưu tiên tiếng Anh với khoa học/công nghệ/tài chính quốc tế; tiếng Việt với luật/chính sách Việt Nam). Ưu tiên tài liệu cập nhật trong 5–7 năm gần nhất.
3. **Cơ chế Search Fallback (BẮT BUỘC):**
   - **Lần 1:** Tìm chính xác theo từ khóa ngách + toán tử nguồn ưu tiên.
   - **Lần 2 (nếu Lần 1 không ra kết quả Tầng 1–2):** Mở rộng từ khóa sang cấp độ hoạt chất/nguyên lý rộng hơn hoặc mở rộng sang nhóm tên miền uy tín dự phòng trong cùng ngành.
   - **Dừng khẩn cấp (`INSUFFICIENT_EVIDENCE`):** Nếu sau 2 lần tìm vẫn **không có nguồn Tầng 1–2 đáng tin cậy**, **TUYỆT ĐỐI KHÔNG tự hạ chuẩn hoặc lấy kiến thức nhớ mang máng để viết cho xong**. Hãy dừng quy trình, báo trạng thái `INSUFFICIENT_EVIDENCE`, nêu rõ khoảng trống dữ liệu và gợi ý 1–2 hướng câu hỏi thay thế có đủ cơ sở khoa học.

### Bước 3: Lập Chốt Chặn Sự Thật (Inline Fact-Box)
Trước khi viết bài, BẮT BUỘC xuất bảng tóm tắt dữ liệu vừa tìm được theo đúng cấu trúc chuẩn:
- **Nguồn chính:** Tên tài liệu / Tạp chí / Tổ chức / Năm / Link hoặc DOI *(cấm tự bịa link hoặc DOI nếu công cụ tìm kiếm không trả về)*.
- **Tầng bằng chứng:** Phân loại rõ theo Thang 3 tầng trong `references/source_router.md` (Tầng 1 / Tầng 2 / Tầng 3).
- **Dữ liệu cứng:** Liệt kê chính xác các con số, ngưỡng kỹ thuật, điều khoản hoặc cơ chế có trong nguồn.
- **Khoảng trống dữ liệu:** Ghi rõ chi tiết nào trong câu hỏi của người dùng *chưa* có nguồn chứng minh trực tiếp.

#### Ví dụ mẫu Fact-Box chuẩn (Few-Shot Reference)
> **Fact-Box (Mẫu)**
> - **Nguồn chính:** *Extraction and thermal stability of cordycepin from Cordyceps militaris* — Journal of Food Science / 2022 / `https://pmc.ncbi.nlm.nih.gov/articles/PMCxxxxxxx/`
> - **Tầng bằng chứng:** Tầng 2 (Thí nghiệm chiết xuất *in-vitro* trong phòng thí nghiệm).
> - **Dữ liệu cứng:** Cordycepin tan tốt trong nước nóng; hiệu suất chiết đạt cao nhất trong khoảng 70–85°C sau 10–15 phút; đun sôi 100°C kéo dài làm suy giảm dần hợp chất nhạy nhiệt.
> - **Khoảng trống dữ liệu:** Chưa có thử nghiệm lâm sàng trên người so sánh trực tiếp hiệu quả sức khỏe giữa nước pha 75°C và 95°C; công thức pha trà tại nhà là khuyến nghị thực hành (Tầng 3).

### Bước 4: Viết nội dung & Rào chắn tuân thủ
Chỉ sử dụng dữ liệu từ Bước 3 để viết theo định dạng người dùng yêu cầu (bài blog, kịch bản video, bài đăng mạng xã hội...):
1. **Không bịa thêm sự thật:** Mọi con số, tỷ lệ, mốc thời gian, cơ chế phải khớp 100% với `Fact-Box`.
2. **Tách bạch nguồn và thực hành:**
   - Dữ liệu Tầng 1–2: Diễn đạt đúng giới hạn bối cảnh (ví dụ: không biến kết quả phòng thí nghiệm thành khẳng định tuyệt đối ngoài thực tế).
   - Dữ liệu Tầng 3 (mẹo áp dụng, khuyến nghị thực tế): Ghi rõ là kinh nghiệm/suy luận thực hành, không gắn mác "khoa học chứng minh".
3. **Lọc tuân thủ:** Quét toàn bộ bản nháp qua bảng từ cấm trong `references/compliance_profiles.md`.

### Bước 5: Cổng tự kiểm duyệt & Xuất đầu ra (Self-Audit & Output)
Tự kiểm tra ngầm 5 điều kiện sau trước khi xuất kết quả:
- [ ] Đã kiểm tra Search Fallback (không tự viết khi thiếu nguồn Tầng 1–2)?
- [ ] Mọi con số trong bài đều có mặt trong `Fact-Box`?
- [ ] Không có link/DOI/tên nghiên cứu nào bị tự suy diễn?
- [ ] Đã tách bạch rõ dữ liệu từ nguồn và khuyến nghị thực tế?
- [ ] Không trùng góc nhìn với danh sách `[LOG]` người dùng đã gửi?

**Định dạng kết thúc:**
- **Chế độ đọc/chat thông thường:** In bài viết kèm 1 dòng nhật ký chuẩn ở cuối:
  `[LOG] Lĩnh vực | Chủ đề | Góc nhìn (Angle) | Từ khóa đã search | Nguồn & Năm`
  *Ví dụ:* `[LOG] Dinh dưỡng | Đông trùng hạ thảo - Nhiệt độ pha trà | Myth-Busting | "Cordyceps militaris" cordycepin extraction temperature | Journal of Food Science (2022)`
- **Chế độ tự động hóa (JSON / n8n / Google Sheets):** Nếu người dùng yêu cầu xuất JSON, trả về duy nhất 1 khối ` ```json ` hợp lệ theo đúng schema trong `references/output_schema.md`.
