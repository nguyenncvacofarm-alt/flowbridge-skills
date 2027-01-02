---
name: vua-nam-topic-engine
version: "3.0.0"
description: Sinh đề tài hằng tuần cho kênh nấm (Cô Nấm / Vua Nấm) theo thứ tự BÀI BÁO TRƯỚC, ĐỀ TÀI SAU - lấy bài báo mở theo vùng, AI chỉ chọn đề tài từ các bài đó kèm câu trích nguyên văn, máy kiểm từng câu trích và cả câu hỏi, rồi nạp KHO_DE_TAI. Dùng khi cần đề tài mới, kho sắp cạn, video bị lặp chủ đề, hoặc tỷ lệ đề tài nháp quá cao.
---

# Sinh đề tài kênh nấm (v3.0)

Nguyên tắc: đề tài KHÔNG được AI nghĩ từ trí nhớ. Mọi đề tài sinh ra từ một bài báo đã lấy về, nên đã có bằng chứng ngay từ đầu.

## Quy trình (n8n, Chủ Nhật 8:00)
1. **Lấy bài theo vùng** (code, Europe PMC, không cần khóa): năm vùng (sinh học lạ, nấm và muôn loài, lịch sử/đời sống, trong trại nấm, bếp), mỗi vùng 2 truy vấn xoay theo tuần, chỉ bài mở có tóm tắt đủ dài, bỏ bài bị rút, bỏ bài đã dùng (DOI nằm trong cột Nguồn của KHO_DE_TAI). Vùng bếp thêm các dòng FACTS đã duyệt, không dính sức khỏe.
2. **Rút đề tài từ bài** (AI, 1 lượt gọi mỗi vùng): chọn tối đa 5 đề tài mỗi vùng, mỗi đề tài kèm câu hỏi, chủ thể, tên Latin, và 1-3 phát hiện có câu trích nguyên văn.
3. **Chấm và chốt** (code): câu trích có thật trong bài, bài nói đúng chi/loài, số trong diễn đạt có trong câu trích, không chủ đề cấm (chữa/phòng bệnh, liều dùng, nấm độc, hái nấm). Rồi chấm CÂU HỎI: không hỏi về "nghiên cứu/phát hiện", không quá chuyên môn (hệ gen), mọi tên loài/địa danh trong câu hỏi phải có trong câu trích. Diễn đạt không được bỏ mất từ giảm nhẹ của câu trích (nearly, about, may...). Câu hỏi "vì sao" chỉ được dùng khi câu trích nêu nguyên nhân hoặc cơ chế. Mảng bếp và trại nấm bắt buộc có tên Latin (biết loài nào). AI tự chấm độ hấp dẫn 1-5, dưới 4 thì loại. Bước soát diễn đạt kiểm cả việc diễn đạt có TRẢ LỜI TRỰC TIẾP câu hỏi không. Khóa chủ thể 60 ngày, loại câu trùng.
4. **Soát diễn đạt** (AI riêng): câu tiếng Việt có nói quá câu trích không. Ý nói quá bị bỏ.
5. **Soát trùng nghĩa** (AI), ghi KHO_DE_TAI, **báo kết quả**: số đề xuất, qua kiểm, vào kho, lý do bị loại, bước AI nào lỗi.

Đề tài không qua kiểm bị loại và ghi lý do trong báo cáo; không tạo hàng nháp rỗng trong kho.

## v2.3
Soát diễn đạt chấm từng ý (dat / noi_qua / lac_de), chỉ "dat" mới qua. Dòng nháp giữ nguyên dữ kiện và câu trích để duyệt tay. Soát trùng lỗi thì ghi cần duyệt. Câu hỏi có thuật ngữ, tên Latin bị loại; bài nhắc độc tính không làm video bếp.

## Bài học tuần (v2.4)
Nhánh [TUAN] (Thứ Bảy 20:00) học từ KHO_DE_TAI, PRODUCTION_WIDE, PERF và ghi vào LESSONS với trạng thái `đề xuất` (`scripts/gom_tuan.js`, `scripts/format_bai_hoc.js`). Chỉ dòng được đổi thành `duyệt` mới được nạp kho (chọn đề tài) và SX (viết kịch bản) đọc. 

**Trước khi sửa gì, đọc `references/ban_giao.md`** (đã làm gì, đang dở gì, điều chủ kênh đã bác).

## Từ v2.5
- Được nói lợi ích sức khỏe (dè dặt, ghi rõ thử trên chuột/tế bào). Cấm chữa bệnh, phòng bệnh, liều dùng, hái nấm.
- Phản biện (model mạnh) chấm độ hay, dưới 4/5 thành `cần duyệt`.
- Video kể chuyện dùng phong cách hình khoa học, không phải quảng cáo món ăn.

## Giới hạn
Chỉ đọc TÓM TẮT bài báo mở. Mảng bếp và trại nấm phụ thuộc vào việc có bài báo về đúng chuyện đó; truy vấn từng vùng nằm trong `scripts/lay_bai_theo_vung.js` (biến VUNG), sửa ở đó để mở rộng.

## Tab KHO_DE_TAI (tiêu đề hàng 4)
ID | Câu hỏi | Nguyên liệu | Science ID | Trạng thái | Nguồn | Ngày thêm | Khóa | Vùng | Dữ kiện | Cái hay

`Trạng thái` trống = chờ làm. `Dữ kiện` chỉ có dòng đã kiểm; dòng "(chưa kiểm được)" không bao giờ được đưa cho người viết.

## Chạy
`assets/n8n-wf-sinh-prompt-v7.8.json` là MỘT workflow gộp: nạp kho (Chủ Nhật 8:00), [SX], [CANH], [TUAN]. Nhánh DE và CN03 đã bỏ. Không chạy thêm workflow nạp kho riêng.

## Bài học tuần (v2.4)
Nhánh [TUAN] (Thứ Bảy 20:00) học từ KHO_DE_TAI, PRODUCTION_WIDE, PERF và ghi vào LESSONS với trạng thái `đề xuất` (`scripts/gom_tuan.js`, `scripts/format_bai_hoc.js`). Chỉ dòng được đổi thành `duyệt` mới được nạp kho (chọn đề tài) và SX (viết kịch bản) đọc. 

**Trước khi sửa gì, đọc `references/ban_giao.md`** (đã làm gì, đang dở gì, điều chủ kênh đã bác).

## Từ v2.5
- Được nói lợi ích sức khỏe (dè dặt, ghi rõ thử trên chuột/tế bào). Cấm chữa bệnh, phòng bệnh, liều dùng, hái nấm.
- Phản biện (model mạnh) chấm độ hay, dưới 4/5 thành `cần duyệt`.
- Video kể chuyện dùng phong cách hình khoa học, không phải quảng cáo món ăn.

## Giới hạn
Chỉ đọc TÓM TẮT bài báo mở. Mảng bếp và trại nấm phụ thuộc vào việc có bài báo về đúng chuyện đó; truy vấn từng vùng nằm trong `scripts/lay_bai_theo_vung.js` (biến VUNG), sửa ở đó để mở rộng.

## Tab KHO_DE_TAI (tiêu đề hàng 4)
ID | Câu hỏi | Nguyên liệu | Science ID | Trạng thái | Nguồn | Ngày thêm | Khóa | Vùng | Dữ kiện | Cái hay

`Trạng thái` trống = chờ làm. `Dữ kiện` chỉ có dòng đã kiểm; dòng "(chưa kiểm được)" không bao giờ được đưa cho người viết.

## Chạy
- `assets/n8n-nap-kho-de-tai.json`: dùng node AI của n8n (chainLlm + Gemini), Code node gọi `this.helpers.httpRequest`.
- WF chính (`assets/n8n-wf-sinh-prompt-v7.2.json`): `Input [SX]` chỉ lấy đề tài có dữ kiện đã kiểm, không dùng "Cái hay" làm hook; cổng đối chiếu lời thoại với dữ kiện (`dung_doi_chieu_loi.js`, `gop_doi_chieu_loi.js`).

## Từ v2.6 (WF v7.4)
- Kịch bản không đạt sau 2 lần sửa: vẫn lưu bản ít lỗi nhất vào PRODUCTION_WIDE (`CAN_DUYET_TAY`, Approved trống, lý do ở Error_Log); kho ghi `kịch bản cần duyệt`. Muốn dùng: sửa lời rồi đổi Status thành `SCRIPT_DONE`.
- Lượt soát lời thoại không chạy được thì không viết lại, đi thẳng ra bản cần duyệt.
- Từ nhấn mạnh AI tự thêm (vượt trội, rõ rệt, vô cùng…) được code gọt nếu dữ kiện không dùng.
- Mọi node AI bật model dự phòng, dùng credential Gemini chính.

## Từ v2.7 (WF v7.5–7.6)
- Chỉ nấm ăn và nấm dược liệu. Nạp kho: tiêu đề bài báo và tên Latin phải khớp `NAM_AN_DUOC` (có ở hai node nạp kho và `Input [SX]`, sửa thì sửa cả ba).
- `Input [SX]` bỏ qua đề tài cũ không nhắc tên nấm ăn, dược liệu. Ép làm: ghi tên nấm vào cột Nguyên liệu.

## Từ v2.8 (WF v7.7)
- Lượt soát diễn đạt không trả được điểm thì chờ 10 phút, soát lại một lần bằng `gemini-3.5-flash-lite`. Vẫn lỗi thì giữ `cần duyệt`.

## Từ v3.0 (WF v7.8): HỎI TRƯỚC, TÌM BẰNG CHỨNG SAU
Thay cách làm "lấy bài rồi đặt câu hỏi" mô tả ở các mục trên.
1. AI nghĩ 30 câu hỏi đời thường (6 câu mỗi mảng), kèm tên loài và từ khóa tiếng Anh.
2. Code tìm tối đa 3 bài trên Europe PMC cho từng câu; không có bài thì bỏ câu.
3. AI chỉ trả lời bằng câu trích chép nguyên văn; code kiểm, AI soát nói quá và chấm độ hay, rồi soát trùng.
- Không đưa AI trả lời từ trí nhớ. Chặn thêm đề tài khối u, nhỏ mũi (nạp kho và `Input [SX]`).
