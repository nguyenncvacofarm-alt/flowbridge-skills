# Changelog

Ghi lại mọi thay đổi của các skill. Mục mới nhất ở trên cùng.
Mỗi mục ghi: ngày, skill, phiên bản, nguồn (chat nào), và nội dung thay đổi.

Mẫu:

```
## 2026-12-10 · viral-hook-architect 2.2
Nguồn: Claude, chat ngày 10/12
### Thêm
- ...
### Sửa
- ...
```

---

## 2026-12-06 · podcast-idea-engine 1.1.0
Nguồn: Claude, chat ngày 06/12 — người dùng muốn skill tự nghiên cứu áp lực thật của người trẻ (hôn nhân gia đình, công việc không thuận lợi) thay vì xoay quanh danh sách nỗi đau cố định

### Thêm
- Bước 0 trong SKILL.md: tự tìm web theo nhóm áp lực, mỗi áp lực cần ít nhất 2 nguồn độc lập, bằng chứng diễn đạt lại, không thông tin nhận diện
- `references/research_playbook.md`: nhóm tìm kiếm, thứ tự nguồn, cách ghi bằng chứng, lằn ranh đỏ (không khuyên ly hôn hay bỏ việc, không đứng về một bên)
- Tab mới TIN_HIEU (người dùng tự thêm vào Sheet): `tinhieu-check` kiểm dòng TIN_HIEU rồi xuất `tin_hieu.tsv`; `brief` hiện TIN_HIEU còn tươi (≤21 ngày)
- `check`: ý có `tin_hieu_id` phải còn tươi, có `cau_noi_tham` (câu người xem nói thầm, ≤14 từ); nỗi đau mới từ TIN_HIEU chỉ cảnh báo để thêm vào AXES; thêm kiểm trùng tình huống
- Hai phép thử khi chấm: thay nỗi đau, và người lạ nói "giống mình"

### Lưu ý
- Người dùng cần thêm tab TIN_HIEU vào Google Sheet (tiêu đề ở hàng 4: ID, Ngày tìm, Áp lực, Nhóm, Khoảnh khắc, Câu nói thầm, Bằng chứng, Độ mạnh (1-5), Cờ rủi ro, Trạng thái, Ghi chú)
- Skill chạy trong phiên Claude có công cụ web; workflow n8n chưa tự gọi bước này
- `tinhieu-check` cảnh báo khi dòng không có nguồn nào trong 45 ngày; dòng đó chỉ dùng như ý bền theo mùa (tối đa 2 ý mỗi 7 ngày)
- `check` chỉ bắt trùng theo chữ; trùng theo nghĩa do agent đọc và so, theo SKILL.md
- Chưa gồm 6 chuyên mục: đang chờ người dùng chốt

## 2026-12-06 · tiktok-shop-win-products 1.1.4
Nguồn: Claude, chat ngày 06/12 — người dùng chạy thử workflow Apify, cả 3 từ khóa báo actor FAILED

### Sửa
- Node chuẩn hóa của workflow Apify: bỏ qua dòng không phải sản phẩm (`rowType` khác `product`), và khi không có sản phẩm thì báo rõ lỗi gốc từ Apify (hoặc mẫu dòng nhận được) thay vì câu chung chung
- Tài liệu Apify: ghi lại giá thật theo dòng, giới hạn gói Free, cách xem log run lỗi

### Lưu ý
- Nguyên nhân actor FAILED chưa biết, cần xem Log của run trên Apify Console

## 2026-12-06 · tiktok-shop-win-products 1.1.2
Nguồn: Claude, chat ngày 06/12 — người dùng yêu cầu

### Sửa
- Workflow snapshot AccessTrade: thêm hậu tố ` - reviewhub` vào tên mọi node (giống quy ước workflow Cô Nấm), cập nhật các chỗ gọi tên node trong biểu thức và code, kiểm tra không còn tham chiếu sai

### Lưu ý
- Import bản mới thành workflow mới, xóa bản cũ nếu đã import. Chọn lại file Sheet ở 3 node Google Sheets

## 2026-12-06 · tiktok-shop-win-products 1.1.1
Nguồn: Claude, chat ngày 06/12 — người dùng đề xuất

### Thêm
- Workflow snapshot AccessTrade ghi sản phẩm tăng vọt vào tab `san_pham_tiem_nang` (thêm 2 node), ngoài việc báo Telegram. Một dòng mỗi sản phẩm, báo lại thì cập nhật, không trùng; cột `trang_thai` để người dùng tự ghi

### Lưu ý
- Cần tạo tab mới và chọn file Sheet ở node **Lưu vào danh sách tiềm năng**. Chưa chạy thử trên n8n thật

## 2026-12-06 · tiktok-shop-win-products 1.1
Nguồn: Claude, chat ngày 06/12 — gộp bản nâng cấp (5 mô-đun) người dùng gửi vào bản 1.0 trong repo

### Thêm
- **Chặn chỉ dẫn lạ trong dữ liệu**: tên sản phẩm/shop/review/caption chứa câu kiểu "ignore previous instructions" hoặc "bỏ qua hướng dẫn" bị gắn cờ, trừ 40% điểm. Kèm đoạn mã dán vào node 2 workflow chính vì tên sản phẩm đi thẳng vào prompt kịch bản
- `scripts/analyze_reviews.py`: sao trung bình, chủ đề khen/chê, câu trích, cờ review trùng (nghi ảo) và mẫu dưới 20 review
- `scripts/analyze_videos.py`: xếp video theo mức bứt phá (views so với follower), tương tác, views/ngày, tỉ lệ chia sẻ/lưu; ra hook, độ dài trung vị, hashtag
- Biên lợi nhuận tùy chọn (`--cost-ratio`, `--costs`, `--fee-rate`, `--ship-cost`, `--min-margin`), chỉ dùng khi tự bán hàng

### Không đưa vào
- Nhóm 80/20: chỉ là quy tắc kinh nghiệm, không có số liệu kiểm chứng

### Lưu ý
- Bộ chặn chỉ dẫn chỉ lọc theo mẫu chữ. Review và video lấy từ Apify tốn credit, chỉ nên chạy cho top 5
- Hai script mới import `score_products.py`, nên chạy `python scripts/...` không kèm `-I`

## 2026-12-05 · tiktok-shop-win-products 1.0 (skill mới)
Nguồn: Claude, chat ngày 05/12 — gộp skill + workflow Apify người dùng gửi, góp ý rà soát workflow Cô Nấm và tài liệu hướng dẫn chọn sản phẩm affiliate

### Thêm
- Skill thứ 6, đứng đầu dây chuyền: chấm điểm sản phẩm "win" (tốc độ bán, độ tăng tốc, hoa hồng mỗi đơn, sao, shop, tỷ lệ duyệt đơn của ngành)
- Workflow n8n **chụp số liệu AccessTrade hằng ngày, miễn phí** (`assets/n8n-accesstrade-daily-snapshot.json`): tự lật trang, báo lỗi qua Telegram, báo sản phẩm có tốc độ bán tăng từ 50% so với tuần trước
- Đo **tăng tốc** khi có 3 snapshot; đọc file đơn hàng AccessTrade (`--orders`) để gắn cờ ngành hay bị hủy (duyệt dưới 75%)
- Workflow Apify hằng tuần giữ lại làm nguồn bổ sung (`assets/n8n-apify-weekly-snapshot.json`)

### Sửa (so với bản người dùng gửi)
- Đọc số: `100 bình luận` không còn bị hiểu là 100 tỷ, `2 miếng` không còn là 2 triệu
- Chấm theo **tiền hoa hồng mỗi đơn** thay vì % hoa hồng
- Bộ lọc thời trang so khớp nguyên từ: "táo", "cháo", kem chống nắng không còn bị loại nhầm (cùng lỗi đang có ở node 3 của workflow Cô Nấm)
- Khoảng giá gợi ý cho kênh review: 25.000–199.000đ

### Cần để ý
- Chưa kiểm chứng tốc độ cập nhật `units_sold` của feed AccessTrade. 3 ngày đầu nên so vài sản phẩm với trang TikTok Shop thật
- Node 3 và node 5 của workflow Cô Nấm **chưa** được thay. Muốn chọn sản phẩm tự động theo điểm mới thì cần làm bước tiếp theo
## 2026-12-05 · flowbridge-policy-guard 3.5 · viral-hook-architect 2.2.1 · video-production-engine 1.2.1 · podcast-idea-engine 1.0.1
Nguồn: Claude, chat ngày 05/12. Chủ repo xác nhận số từ của workflow podcast đang chạy là chuẩn
### Sửa (chỉ Healing podcast)
- Số từ: 4s 10–14, 6s 15–21, 8s 22–28, 10s 28–36
- Hook của ý tưởng: viết 11–13 từ, kiểm 10–14 từ
### Lưu ý
- Kênh khác giữ nguyên

## 2026-12-05 · podcast-idea-engine 1.0
Nguồn: Claude, chat ngày 05/12 (skill do chủ repo gửi)
### Thêm
- Skill mới: sinh và chấm đề tài Podcast chữa lành
### Sửa (so với file gửi vào)
- Hook: viết 6–8 từ, kiểm 5–9 từ theo policy-guard (trước là tối đa 13). Lệch chỉ cảnh báo, không chặn
- Thiếu `noi_dau` thì báo LỖI, không còn văng chương trình
- Dò đồ vật trùng theo nguyên từ
### Lưu ý
- Không sửa `flowbridge-policy-guard`

## 2026-12-05 · flowbridge-policy-guard 3.4
Nguồn: Claude, chat ngày 05/12 — đối chiếu với workflow đang chạy `WF Master Prompt Review TikTok v3.2` (kênh reviewhub / Cô Nấm Review)

### Sửa (gatekeeper.js)
- Ghi lại `open / stance / cta / anchor` vào bộ nhớ chống lặp. Bản 3.3 làm rơi mất 4 trường này, nên nếu dán vào workflow thì Node 3b sẽ **không xoay vòng được** cách mở đầu, thái độ, câu kêu gọi và mốc so giá (video dễ bị na ná nhau)
- Khôi phục mục **QUY TẮC SỬA** trong lời nhắn gửi AI sửa lỗi (bản workflow có, bản 3.3 bị mất), giờ tự điều chỉnh theo từng kênh

### Sửa (references/n8n-templates.md)
- Mẫu Master Prompt và Repair trước đây **bị cắt cụt** ở giữa (mất cả phần khung JSON đầu ra) do lỗi định dạng. Đã chép lại đầy đủ, nguyên văn từ workflow
- Node 3b nâng từ v2.4 lên **v2.7** đúng bản đang chạy: nhịp hook 3 giây (0–1,5s bắt mắt, 1,5–3s gợi tò mò), khóa Hỏi ở cảnh 1 ↔ Đáp ở cảnh 2, khóa một đại từ xưng hô cho cả video
- Nhiệt độ AI ghi đúng thực tế: Master 0.7 / 0.9, Repair 0.2 / 0.5

### Cần để ý
- Workflow đang chạy bản kiểm duyệt cũ (v3.1.1, chỉ một kênh). Muốn dùng bản đa kênh thì dán `scripts/gatekeeper.js` (v3.4) vào node **Code: Parse va kiem tra - reviewhub**. Đã chạy thử cùng một kịch bản mẫu: bản cũ và bản mới cho kết quả đạt/rớt giống nhau. Khác biệt duy nhất: chữ có gạch ngang giờ được đếm theo tiếng đọc.

## 2026-12-05 · flowbridge-policy-guard 3.3 · viral-hook-architect 2.2 · video-production-engine 1.2
Nguồn: Claude, chat ngày 04–05/12
Mục tiêu: cho 5 skill dùng chung một bộ luật về tên kênh, số cảnh và số chữ. Lấy `flowbridge-policy-guard` làm chuẩn.

### Sửa (flowbridge-policy-guard / gatekeeper.js)
- Nhận cả tên kênh viết gạch ngang (`vua-nam`, `co-nam-review`, `healing-podcast`, `tiktok-shop-affiliate`) và đọc thêm ô `channel_id`
- Tên kênh không nhận ra thì **báo lỗi rõ ràng**. Trước đây máy lặng lẽ coi đó là video TikTok Shop 5 cảnh, nên video của các kênh khác luôn bị đánh rớt
- Healing podcast đổi từ 6 cảnh × 10s sang **4 cảnh `[4, 10, 10, 6]`**, đúng với video đang làm thực tế
- Đếm chữ theo tiếng đọc: `coóc-đi-xép` giờ được tính là 3 từ, trước đây chỉ tính là 1
- Nhận thêm định dạng đầu ra của video-production-engine (`voiceover_tts` và 9 ô mô tả hình ảnh)

### Sửa (viral-hook-architect, video-production-engine)
- Bỏ các "trần từ tối đa" tự đặt. Thay bằng **khoảng tối thiểu–tối đa** chép từ policy-guard
- Thời lượng cảnh mở đầu cố định theo kênh. Riêng Cô Nấm đổi từ 4s sang 6s
- Phiên âm viết cách bằng khoảng trắng (`coóc đi xép`), không dùng gạch ngang
- Sửa các ví dụ mẫu bị vượt số chữ hoặc tính sai (câu hook mẫu thực ra có 20 tiếng; tổng thời lượng mẫu ghi 24s nhưng thực tế là 28s)
- Bỏ kiểu cảnh "chia đôi màn hình", thay bằng đặt hai đối tượng cạnh nhau trong cùng một khung hình

### Cần để ý
- Số chữ của Healing podcast giờ **ít hơn trước**: cảnh 10s nhận 19–23 từ, trước đây cho tới 28. Mức này tính theo tốc độ đọc chậm 2.3 từ/giây đang đặt trong gatekeeper. Bạn nghe thử vài video, nếu thấy giọng đọc xong sớm quá thì báo để tăng tốc độ đọc này lên.

## 2026-12-04 · Repo
Nguồn: Claude, chat ngày 04/12
### Thêm
- `README.md` tổng: sơ đồ dây chuyền, danh sách skill, quy tắc update
- `CHANGELOG.md` (file này)

## Mốc ban đầu (trước 2026-12-04)
Phiên bản các skill tại thời điểm bắt đầu ghi changelog:
- content-planner-engine 1.0
- evidence-content-engine 1.1
- viral-hook-architect 2.1
- video-production-engine 1.1
- flowbridge-policy-guard 3.2
