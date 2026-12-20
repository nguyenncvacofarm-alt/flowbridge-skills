# Workflow n8n của Podcast chữa lành: tín hiệu, kế hoạch tuần, sinh prompt

Có 2 workflow trong `assets/`. Skill không chạy trong n8n; luật dưới đây đã được chép thành code trong các node.

| File | Việc làm | Bản hiện tại |
|---|---|---|
| `n8n-ke-hoach-va-tin-hieu.json` | Thứ Bảy 7:00 tìm tín hiệu mới → `TIN_HIEU`; Chủ Nhật 8:00 xếp 7 ngày → `KE_HOACH_TUAN` | v3.7 |
| `n8n-wf-sinh-prompt-podcast.json` | Mỗi ngày: chọn ô, viết ý, kịch bản, hình cảnh; đọc `TIN_HIEU` và `KE_HOACH_TUAN` | v6.5 (`podcast-prompts 1.2`) |

Hai file cũ `n8n-radar-tin-hieu.json` và `n8n-ke-hoach-7-ngay.json` (skill 1.4.0) đã được `n8n-ke-hoach-va-tin-hieu.json` thay thế; giữ lại để đối chiếu, không import nữa.

## Lịch sử phiên bản (chat 16/12/2026)
| Workflow | Bản | Đổi gì |
|---|---|---|
| Sinh prompt | v6.1 | Bản gốc: Policy Guarded + `TIN_HIEU` |
| Sinh prompt | v6.2 | Thêm node `KE_HOACH [DE]` (tên cột đoán); ghi chú IDEAS nâng từ 1800 lên 5000 ký tự; `Input [SX]` ưu tiên ý sinh hôm nay |
| Sinh prompt | v6.3 | Khớp đúng tab `KE_HOACH_TUAN` và tên cột thật; ghim tín hiệu theo `Nguon_ID`; ngày `bền` không dùng tín hiệu; thêm dòng Chuyên mục vào câu lệnh |
| Sinh prompt | v6.4 | Dòng kế hoạch `chờ dùng` là chỗ duyệt: dùng được tín hiệu còn `chờ duyệt` bên `TIN_HIEU`; `prompt_version` lên 1.1 |
| Sinh prompt | v6.5 | Vật neo trùng tập gần đây là lỗi bắt buộc làm lại (tối đa 2 lần, trước chỉ là cảnh báo); lần làm lại bắt buộc đổi vật và viết lại mọi cảnh; sau 2 lần vẫn trùng thì để cảnh báo cho người duyệt; `podcast-prompts 1.2` |
| Kế hoạch + tín hiệu | v1 | Bản gửi ngày 16/12: radar và kế hoạch gộp một file |
| Kế hoạch + tín hiệu | v2 | `DUNG_SEEDS = false`; so ngày bằng `parseDate`; ghi ngày dạng chữ (RAW); tín hiệu `chờ duyệt` vẫn vào lịch |
| Kế hoạch + tín hiệu | v3 | Radar tự duyệt bằng code (đạt thì `mới`, sai thì bỏ); `Cờ rủi ro` không còn bắt duyệt tay |
| Kế hoạch + tín hiệu | v3.1 | Nhóm lấy theo nhóm từ khóa, không theo nhãn Gemini; không ý nào đạt thì node báo lỗi kèm lý do |
| Kế hoạch + tín hiệu | v3.2 | Không dùng lại bài báo của tín hiệu cũ; tìm việc/nộp hồ sơ tự chuyển `công việc` → `mất việc` |
| Kế hoạch + tín hiệu | v3.3 | Bỏ chữ "nên" khỏi giọng khuyên; tên ứng dụng (Zalo, Facebook...) không bị tính là tên riêng; kế hoạch chỉ lấp ngày còn thiếu thay vì bỏ cả tuần; `TIN_HIEU` ghi dạng chữ (RAW); `timezone` Asia/Ho_Chi_Minh |
| Kế hoạch + tín hiệu | v3.3.1 | Node `Kiểm tra` thêm dòng chẩn đoán `_debug` (lý do loại từng ý, nguồn tin) và node `Chỉ ghi dòng thật` lọc dòng này trước khi ghi sheet |
| Kế hoạch + tín hiệu | v3.4 | Sửa lỗi gốc từ log thật: node RSS làm mất nhóm từ khóa (319/327 tin nhóm trống) → đổi sang HTTP Request, `Gom tin` tự đọc RSS; không đưa lại cho Gemini bài đã dùng; nhóm gần nhau (gia đình/hôn nhân, công việc/mất việc) tính chung khi đếm 2 tờ báo |
| Kế hoạch + tín hiệu | v3.5 | Bài kể chuyện một người (số + tuổi, cô gái, chàng trai...) không tính là bằng chứng |
| Kế hoạch + tín hiệu | v3.6 | Bài về nước ngoài (Pháp, Mỹ, Trung Quốc...) không tính là bằng chứng |
| Kế hoạch + tín hiệu | v3.7 | Chặn ngày trong tương lai (tin, bằng chứng, tín hiệu); lịch Chủ Nhật ghi rõ; nhóm nhạy cảm đồng bộ hai node (hôn nhân, gia đình, mất việc, tiền); **bỏ ngày `bền`**: ngày không có tín hiệu ghi `thiếu tín hiệu` / `cần nghiên cứu thêm` |

## WF sinh prompt (v6.5)
| Node | Việc làm |
|---|---|
| `TIN_HIEU [DE]` | Đọc tab `TIN_HIEU`, tiêu đề hàng 4, dữ liệu từ hàng 5 |
| `KE_HOACH [DE]` (mới) | Đọc tab `KE_HOACH_TUAN`, tiêu đề hàng 1. Nằm giữa `TIN_HIEU [DE]` và `PERF [DE]`; bật *Always Output Data*, *On Error = Continue* |
| `Chọn ô [DE]` | Tìm dòng kế hoạch của hôm nay (cột `Ngay`, nhận `2026-12-17` và `17/12/2026`); chọn tín hiệu; ép "Nỗi đau" theo nhóm; ghi `tin_hieu`, `theme`, `chuyen_muc` vào ý |
| `Viết ý [DE]` | Khối "TÍN HIỆU THẬT HÔM NAY", dòng "Chuyên mục hôm nay", dòng "chủ đề lệch tín hiệu thì giữ áp lực của tín hiệu" |
| `Kiểm tra và duyệt tự động [DE]` | Ghi `Tín hiệu`, `Khoảnh khắc`, `Câu nói thầm` vào Ghi chú IDEAS (cắt ở 5000 ký tự) |
| `Input [SX]`, `Viết kịch bản [SX]` | `Input [SX]` xếp ý sinh hôm nay (giờ Việt Nam) trước, rồi trạng thái, rồi điểm phản biện |

### Luật chọn hằng ngày
- **Tín hiệu quyết nỗi đau, kế hoạch quyết chủ đề.** Cột `Ap_luc` của kế hoạch là một câu đời thường, không dùng để chọn nỗi đau.
- `theme` = `Dip_dac_biet`, nếu trống thì `Nhip_tuan`, nếu trống thì chủ đề CALENDAR. `chuyen_muc` = `Chuyen_muc`; riêng "Thư người xem" bị bỏ vì workflow này không đọc `SEEDS`, tránh viết thư giả.
- Chỉ dòng kế hoạch có `Trang_thai` = `chờ dùng` mới được ghim: tín hiệu đúng `Nguon_ID` (còn tươi ≤21 ngày, chưa dùng, nhóm có nỗi đau tương ứng, kể cả khi bên `TIN_HIEU` còn `chờ duyệt`). `Loai` = `bền` thì không dùng tín hiệu.
- Dòng `cần duyệt` thì chờ bạn đổi sang `chờ dùng`. Không có dòng của hôm nay, hoặc không ghim được, thì chọn như trước (tín hiệu `mới`/`dùng được` còn tươi, rồi ô ma trận), không báo lỗi.

## WF kế hoạch và tín hiệu (v3.7)
### Radar tìm tín hiệu (Thứ Bảy 7:00)
Đọc `TIN_HIEU` → Google News RSS theo từng nhóm (45 ngày, node HTTP Request; `Gom tin` tự đọc RSS và bỏ bài đã dùng cho tín hiệu cũ trước khi đưa cho Gemini) → Gemini rút áp lực → code kiểm → ghi thêm vào `TIN_HIEU` (tiêu đề hàng 4). Sửa câu tìm ở node `Tạo từ khóa`.

Code kiểm (node `Kiểm tra`): đạt thì ghi `mới` (kể cả nhóm nhạy cảm), sai thì bỏ, không chờ ai duyệt. Một ý bị bỏ nếu:
- thiếu trường; câu nói thầm ngoài 3–14 từ; áp lực hoặc khoảnh khắc quá ngắn/dài (6–30 và 5–30 từ);
- không có 2 tờ báo khác nhau cùng một nhóm từ khóa (gia đình/hôn nhân và công việc/mất việc tính chung một cụm), hoặc tin mới nhất quá 30 ngày; bài kể chuyện một người (số + tuổi, cô gái, chàng trai, nữ/nam nhân viên, nữ/nam sinh) và bài có tên nước ngoài trong tiêu đề không được tính là bằng chứng; ngày bằng chứng không hợp lệ hoặc nằm trong tương lai;
- có từ cấm, chữ số, giọng khuyên (nên, hãy, đừng, cần phải) hoặc tên riêng;
- dùng lại bài báo (cùng link hoặc cùng tiêu đề) của tín hiệu cũ hoặc của ý khác cùng lượt;
- trùng nghĩa với tín hiệu cũ (so bigram, ngưỡng 0.35).

Nhóm do từ khóa quyết định, không theo nhãn Gemini; nếu nội dung nói về tìm việc, hồ sơ, trúng tuyển, phỏng vấn thì `công việc` được đổi thành `mất việc`. Ghi chú nói rõ nhóm đã sửa. Không ý nào đạt thì node báo lỗi kèm lý do từng ý; nếu toàn "trùng tín hiệu đã có" thì không có gì hỏng, chỉ là chưa có tin mới.
Muốn nhóm hôn nhân, gia đình, tiền, mất việc quay lại chờ bạn duyệt: đặt `CHO_DUYET_NHOM_NHAY_CAM = true` ở node `Kiểm tra` và `CAN_DUYET_NHAY_CAM = true` ở node `2. Xếp lịch 7 ngày`.

### Kế hoạch 7 ngày (Chủ Nhật 8:00)
Xếp 7 ngày kể từ ngày mai vào tab `KE_HOACH_TUAN`. Cột: `Plan_ID, Ngay, Thu, Loai, Nguon_ID, Nhom, Ap_luc, Khoanh_khac, Cau_noi_tham, Chuyen_muc, Nhip_tuan, Dip_dac_biet, Co_rui_ro, Trang_thai`.
- Tối đa 2 ý mỗi nhóm, 2 ý nhạy cảm (hôn nhân, gia đình, mất việc, tiền), không hai ngày liền cùng nhóm. Chỉ lấy tín hiệu có ngày tìm không ở tương lai và không quá 21 ngày so với hôm nay.
- Không còn ngày `bền` (v3.7): ngày không có tín hiệu ghi `Loai` = `thiếu tín hiệu`, `Trang_thai` = `cần nghiên cứu thêm`; WF sinh prompt hôm đó vẫn lấy chuyên mục và chủ đề từ dòng kế hoạch, tự chọn nỗi đau như khi không có kế hoạch. Dòng `bền` cũ đã ghi trong sheet vẫn được WF sinh prompt hiểu.
- `Trang_thai` = `cần duyệt` chỉ khi ý đến từ `SEEDS` hoặc tín hiệu còn `chờ duyệt`. `Cờ rủi ro` chỉ là lời nhắc viết cẩn thận, không bắt duyệt.
- `DUNG_SEEDS = false`: ý `SEEDS` chưa được xếp lịch vì WF sinh prompt chưa đọc `SEEDS`; nối xong mới đặt `true`.
- Ngày đã có trong `KE_HOACH_TUAN` thì không ghi lại, chỉ lấp ngày còn thiếu; đủ 7 ngày thì không ghi gì. Ngày được ghi dạng chữ (RAW) để Google Sheets không tự đổi thành ngày.

### Dòng chẩn đoán của node `Kiểm tra`
Dòng cuối của node có `_debug = true`: số ý Gemini trả, số đạt, số loại, số tin, số tin lớn nhất, số tin theo nhóm, lý do loại từng ý và các tin mà ý bị loại đã dẫn. Dòng này không được ghi vào sheet. Dùng nó khi radar chỉ cho ra ít ý.

## Giới hạn
- Code không hiểu nghĩa: hai ý cùng nỗi lo (ví dụ hai ý "tiền nhà", hai ý "gửi hồ sơ không ai trả lời") và bài lạc đề (bài về việc nhà trong nhóm công việc, bài về mất ngủ) vẫn có thể lọt; đã đo độ giống từ trên 10 tín hiệu thật và không có ngưỡng nào tách được. Sau mỗi lần radar chạy nên liếc `TIN_HIEU` và đổi ý trùng hoặc lạc đề sang `bỏ`. Nếu phải gỡ tay quá nhiều thì thêm một lượt Gemini chỉ để so trùng nghĩa, hoặc đặt nhóm nhạy cảm về `chờ duyệt`.
- AI chỉ đọc tiêu đề báo, chưa đọc nội dung bài. Code kiểm được cấu trúc, không hiểu nghĩa: hai bài cùng nhóm nhưng khác ý vẫn có thể lọt.
- Các luật mới của radar (chữ số, giọng khuyên, tên riêng, dùng lại bài báo, sửa nhóm) chưa có trong `scripts/ideas.py tinhieu-check`; hai nơi đang lệch. Danh sách từ cấm trong node `Kiểm tra` chép từ `scripts/ideas.py`; sửa một nơi thì sửa cả hai.
- n8n không chạy `ideas.py`.
- Cả hai workflow mới thử bằng dữ liệu giả, chưa chạy thật với Google News, Gemini hay bảng thật.

## Cài đặt sau khi import
1. Thay `YOUR_GOOGLE_SHEET_ID`, `YOUR_TELEGRAM_CHAT_ID`, `YOUR_BOOKS_API_URL`; chọn lại tài khoản Google Sheets, Gemini, Telegram (file trong repo không kèm tài khoản).
2. Tab `TIN_HIEU` tiêu đề ở hàng 4; tab `KE_HOACH_TUAN` có đủ 14 cột ở hàng 1.
3. WF kế hoạch: chạy tay một lần (sẽ ghi thật 7 dòng), mở sheet xem cột `Ngay` còn là chữ. Radar: chạy tay, xem dòng `_debug` ở cuối bảng kết quả của node `Kiểm tra` và `thong_ke` của node `Gom tin`.
4. WF sinh prompt: đặt `test_date` là một ngày có trong kế hoạch, chạy cả workflow (không chạy riêng một node), xem `theme`, `chuyen_muc`, `tin_hieu.id` ở `Chọn ô [DE]`, rồi xóa `test_date`.
5. Ổn thì bật cả hai.
