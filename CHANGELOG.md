# Changelog

Ghi lại mọi thay đổi của các skill. Mục mới nhất ở trên cùng.
Mỗi mục ghi: ngày, skill, phiên bản, nguồn (chat nào), và nội dung thay đổi.

Mẫu:

```
## 2027-01-01 · flowbridge-policy-guard 3.22.0
Nguồn: Claude, chat WF Dance ngày 01/01 (chưa rõ tài khoản); nền là file Render v8 và Intake v10 chủ kênh gửi.
### Sửa
- Thay file mẫu Dance bằng Render v8 (`ver_b` B2) và Intake v10, đã che ID.
- B2: chia mô tả theo mốc giây; câu chuyển động đi theo `Framing` do Gemini chọn từ video mẫu.
- Thêm `scripts/dance_metrics.py`; viết lại `references/dance-workflow.md`.
### Lưu ý
- B2 mới thử bằng dữ liệu giả, chưa đánh giá trên video thật.

## 2027-01-02 · vua-nam-topic-engine 3.0.0
Nguồn: Claude, chat ngày 01–02/01 (claude.ai, chưa rõ tài khoản). Chủ kênh: đề tài khô, cần câu người xem tò mò mà vẫn đúng kiến thức.
### Sửa
- WF v7.8: đảo nhánh nạp kho, AI nghĩ câu hỏi đời thường trước, code tìm bài chứng minh, không có bài thì bỏ.
- Chặn đề tài khối u, nhỏ mũi (Q142 từng lọt) ở nạp kho và [SX].
### Lưu ý
- Nhập `assets/n8n-wf-sinh-prompt-v7.8.json`, tắt bản cũ. Mới thử bằng dữ liệu giả.

## 2027-01-01 · vua-nam-topic-engine 2.8.0
Nguồn: Claude, chat ngày 01/01 (claude.ai, chưa rõ tài khoản). Chạy nạp kho v7.6: hai model soát đều 503, cả lô thành `cần duyệt`.
### Thêm
- WF v7.7: soát diễn đạt không ra kết quả thì chờ 10 phút, soát lại bằng flash-lite.
### Lưu ý
- Nhập `assets/n8n-wf-sinh-prompt-v7.7.json`, tắt bản cũ. Mới thử bằng dữ liệu giả.

## 2027-01-01 · vua-nam-topic-engine 2.7.0
Nguồn: Claude, chat ngày 01/01 (claude.ai, chưa rõ tài khoản); nền là file v7.5 chủ kênh gửi (chưa rõ phiên nào làm).
### Thêm
- v7.5: chỉ nạp đề tài nấm ăn, nấm dược liệu.
- v7.6: thêm button/straw mushroom, wood ear, Lentinus edodes; [SX] bỏ qua đề tài cũ ngoài phạm vi.
### Lưu ý
- Nhập `assets/n8n-wf-sinh-prompt-v7.6.json`, tắt bản cũ. Mới thử bằng dữ liệu giả.

## 2027-01-01 · vua-nam-topic-engine 2.6.0
Nguồn: Claude, chat ngày 30/12–01/01 (claude.ai, chưa rõ tài khoản). Chủ kênh chạy [SX]: Gemini 503; Q102 rớt vì "cao vượt trội", "cao hơn rõ rệt", mất cả bài đã trả tiền.
### Thêm
- WF v7.4: lưu bản nháp `CAN_DUYET_TAY` khi không đạt; model dự phòng cho mọi node AI; code gọt từ nhấn mạnh.
### Sửa
- Lượt soát lời không chạy được thì không bắt viết lại. Đã có bản nháp thì không làm thêm đề tài khác trong đêm đó.
### Lưu ý
- Nhập `assets/n8n-wf-sinh-prompt-v7.4.json`, chọn lại Sheet và credential; tắt bản cũ. Mới thử bằng dữ liệu giả.

## 2026-12-31 · vua-nam-topic-engine 2.5.0
Nguồn: Claude, chat ngày 30–31/12 (claude.ai, chưa rõ tài khoản). Chủ kênh chạy thử v2.4: đề tài khô, hình video kể chuyện mang phong cách món ăn.
### Sửa
- Được nói lợi ích sức khỏe (dè dặt); vẫn cấm chữa/phòng bệnh, liều dùng; cấm thêm chủ đề hái nấm.
- Thêm điểm phản biện độ hay (model gemini-3.6-flash); đổi từ khóa tìm bài mảng lịch sử và bếp.
- Lời thoại: đổi số khó thành so sánh, không lặp ý. Hình: phong cách khoa học cho video kể chuyện.
- `assets/`: một WF gộp v7.3 (đã che ID), thay hai file cũ.
### Lưu ý
- Chỉ thử bằng dữ liệu giả.

## 2026-12-30 · vua-nam-topic-engine 2.4.0 (skill mới)
Nguồn: Claude, chat ngày 27–30/12 (claude.ai, chưa rõ tài khoản). Chủ kênh Cô Nấm phản ánh video lặp chủ đề.
### Thêm
- Skill `vua-nam-topic-engine`: lấy bài báo trước rồi mới chọn đề tài, máy kiểm câu trích, chống trùng 60 ngày, bài học tuần phải duyệt mới dùng.
- `assets/`: workflow nạp kho v2.4 và WF sinh prompt v7.2, đã che ID sheet và credential.
- `references/ban_giao.md`: trạng thái và việc còn dở cho phiên sau.
### Lưu ý
- Chỉ thử bằng dữ liệu giả; bản v2.4 và v7.2 chưa chạy thật trên n8n.
- File trong repo phải chọn lại sheet và credential sau khi nhập vào n8n.

## 2026-12-24 · flowbridge-policy-guard 3.21.0
Nguồn: Claude, chat ngày 24/12 (claude.ai, chưa rõ tài khoản). Chủ kênh xác nhận Dance là dự án thứ 5 và gửi workflow Intake.
### Thêm
- Ghi Dance là dự án riêng (SKILL.md, CLAUDE.md): render theo video mẫu, không lời thoại, không qua gatekeeper.
- `references/dance-workflow.md`: phần Intake và luật prompt.
- `assets/n8n-dance-intake.json`: bản chụp Intake, đã che ID.
### Lưu ý
- Không đổi code, không cần dán lại gì vào n8n.

## 2026-12-23 · flowbridge-policy-guard 3.20.2
Nguồn: Claude, chat ngày 23/12 (claude.ai, chưa rõ tài khoản). Chủ kênh gửi file xuất workflow có lane Dance.
### Thêm
- `references/dance-workflow.md`: sơ đồ lane Dance, cách tự gọi 2 lượt mỗi khung giờ, trạng thái job.
- `assets/n8n-dance-lane.json`: bản chụp lane Dance, đã che ID chat, sheet, Drive, credential, workflow.
### Lưu ý
- Không cần dán lại gì vào n8n.
- Còn mở: lỗi "refused the connection" đang làm job `FAILED` thay vì tự thử lại.

## 2026-12-23 · tiktok-shop-win-products 1.4.1
Nguồn: Claude, chat ngày 23/12 (claude.ai, chưa rõ tài khoản). Phát hiện từ kết quả chạy thật 23/12 do chủ kênh dán.
### Phát hiện
- Feed AccessTrade không trả tên ngành cho các sản phẩm này, nên `category` ra `(suy từ tên) ...` (đúng thiết kế dự phòng của 1.4.0).
- Một sản phẩm làm đẹp có `category` trống (dòng snapshot cũ hoặc dòng trùng) bị tách thành nhóm "Chưa phân loại", nên ngành làm đẹp được lưu hai dòng thay vì một.
### Sửa
- Hai node `Tìm sản phẩm tăng vọt` và `Chấm điểm top ngày` tự đoán ngành từ tên khi dòng snapshot đọc về có `category` trống, trước khi nhóm theo ngành.
- Thêm từ khóa làm đẹp cho phần đoán (makeup, trang điểm, kem nền, khóa nền, cushion, kẻ mắt, kẻ mày, mi giả, tóc, tinh chất, sữa dưỡng).
- Tên workflow trong `assets/n8n-accesstrade-daily-snapshot.json` thêm hậu tố phiên bản (`v1.4.1`) để không lẫn bản cũ khi import.
### Lưu ý
- Dán lại code hai node `Tìm sản phẩm tăng vọt` và `Chấm điểm top ngày` (hoặc import lại cả file workflow, nhớ tắt bản cũ trước).
- Tên ngành thật của AccessTrade vẫn chưa lấy được: cần xem một sản phẩm thô trong output node `AccessTrade - Lấy sản phẩm`.

## 2026-12-23 · tiktok-shop-win-products 1.4.0
Nguồn: Claude, chat ngày 23/12 (claude.ai, chưa rõ tài khoản). Chủ kênh cần workflow snapshot phục vụ nhiều dự án, không riêng reviewhub.
### Sửa
- Mở mọi ngành: bỏ việc loại thời trang và phụ kiện điện thoại ở node `Chấm điểm top ngày` và bỏ phạt/xếp cuối thời trang ở node `Tìm sản phẩm tăng vọt`. Hàng rác, khoảng giá, hoa hồng tối thiểu vẫn giữ (chỉnh ở Config).
- Cột `category` trước đây trống: node `Chuẩn hóa + gắn ngày` giờ ghép `category_chains` thành chuỗi gốc > lá; feed không trả tên ngành thì đoán nhóm từ tên sản phẩm và ghi `(suy từ tên) ...`, không còn ô trống.
- `score_products.py`: mặc định giữ mọi ngành; thêm `--exclude-fashion`; `--keep-fashion` còn chạy nhưng không còn tác dụng.
### Thêm
- Config `perCategoryTop` (mặc định 1): ngoài top chung, mỗi ngành giữ tối thiểu ngần này sản phẩm điểm cao nhất, để ngành bán mạnh nhất không chiếm hết danh sách.
- Node `Tìm sản phẩm tăng vọt`: tầng A/B tính riêng từng ngành (trước đây một ngành đạt tầng A làm các ngành chỉ đạt tầng B bị bỏ); `saveTopN` mặc định 5 → 1 (hết lý do dự phòng vì không còn loại thời trang); tin Telegram thêm một dòng cho mỗi ngành có tăng vọt.
- Đồng bộ `assets/n8n-accesstrade-daily-snapshot.json` với workflow đang chạy của chủ kênh (bản trong repo cũ hơn nhiều: thiếu tab `Sản Phẩm Win`, tầng A/B, node đọc Sản Phẩm Win cũ).
### Lưu ý
- Dán lại code ba node: `Chuẩn hóa + gắn ngày`, `Tìm sản phẩm tăng vọt`, `Chấm điểm top ngày`; thêm vào node `Config` một dòng `perCategoryTop` = 1 (kiểu số). Nếu Config đã có `saveTopN` thì xóa hoặc đặt 1.
- Tab `Sản Phẩm Win` giờ chứa mọi ngành. Workflow viết reviewhub nếu không muốn thời trang/phụ kiện điện thoại thì phải tự lọc theo cột `category`.
- Chưa chạy trên n8n thật: tên trường ngành của feed thật chưa xác nhận (tài liệu AccessTrade ghi `category_chains[].local_name`); nếu category ra `(suy từ tên)` thì cần xem một sản phẩm thô của feed.

## 2026-12-22 · viral-lesson-learner 1.2.1
Nguồn: Claude, chat ngày 22/12 (claude.ai, chưa rõ tài khoản). Tiếp theo PR #48.
### Thêm
- `assets/n8n-video-doctor-bao-cao-tuan.json`: workflow Video Doctor đang chạy của chủ kênh (cào kênh hằng ngày, điền `video_id` vào `video_log`, báo cáo tuần có mục "Theo luật" đọc `rule_ids`). Bản chụp, không do `build_workflows.py` sinh ra.
- SKILL.md: mục "Đo bài học bằng Video Doctor" ghi đường đi `rule_ids` → `video_log` → báo cáo và hai giới hạn thấy khi đọc code.
### Sửa
- Bỏ ghi chú "chưa nối sang `video_log`": workflow đăng bài đã nối (node `Code - Tao dong video_log`); `rule_ids` đã chạy thật sáng 22/12.
### Lưu ý
- Không đổi code nào, không cần dán lại gì vào n8n.
- Mục "Theo luật" cần mỗi nhóm ≥ 8 video và tính cả video cũ vào nhóm "không có luật"; chưa sửa, chờ báo cáo thật đầu tiên.

## 2026-12-22 · flowbridge-policy-guard 3.20.1 (gatekeeper_radar 2.8.0, workflow v3.9.17)
Nguồn: Claude, chat ngày 22/12. Phát hiện từ hàng thật `radar_20261222_124745_VUSUAT`.
### Phát hiện
- Cảnh `data` viết "Tại ngày 19/12/2026, ..." (ngày đầy đủ có năm): giọng chỉ được kiểm tra với 18/12 và 1/2027 nên luật ký hiệu chặn, và năm 2026 chiếm 7 tiếng (45 tiếng, cần 26-38). Bỏ năm là vừa hết lỗi ký hiệu vừa còn 38 tiếng.
- Lượt sửa 2 làm hỏng cảnh `explain` (18 tiếng, cần 30-42) dù không nằm trong danh sách lỗi: bộ lọc cảnh được phép sửa (2.7.0) không áp dụng khi có lỗi dạng "Scene N: ..." không ghi tên vai trò.
- Bản nháp đầu của AI lệch rất xa (cảnh data 75 tiếng, impact 53 tiếng) chứng tỏ có lúc AI không theo khoảng số tiếng chứ không chỉ đếm sai; bảng số tiếng (v3.9.16) chưa được dùng ở lần chạy này.
### Sửa
- Ngày đầy đủ `d/m/yyyy` trong lời đọc: code tự đổi thành `d/m`, ghi lưu ý nhẹ.
- Lỗi "Scene N: ..." không có tên vai trò được quy về vai trò theo số cảnh để bộ lọc cảnh được phép sửa vẫn hoạt động.
- Test 13a; test chạy thử nhận được bài gốc tùy chọn.
### Lưu ý
- Dán lại code node Parse (file workflow v3.9.17 đã làm sẵn, gồm cả bản v3.9.16).

## 2026-12-22 · flowbridge-policy-guard 3.20.0 (gatekeeper_radar 2.7.0, workflow v3.9.16)
Nguồn: Claude, chat ngày 22/12. Phát hiện từ hàng thật `radar_20261222_105419_K6NTAJ` nhờ nhật ký sửa số tiếng (v3.9.12).
### Phát hiện (nguyên nhân gốc, có bằng chứng trong nhật ký)
- Lượt sửa 1 chỉ được yêu cầu sửa `hook` và `data` nhưng AI trả thêm `impact` và `takeaway`, làm hai cảnh đang đạt bị thiếu tiếng (23 và 22). Code ghép tất cả cảnh AI trả về. Lượt sửa 2 phải sửa lại hai cảnh này.
- Cảnh `data` có 4 con số chiếm 25 trong 44 tiếng; AI chỉ rút chữ nên 41 → 45 → 44 tiếng (cần 26-38), chặn duyệt vì thừa 6 tiếng. Lệnh sửa không dặn bỏ bớt con số.
### Sửa
- Lỗi cơ học do code tự xử: mỗi lượt sửa chỉ ghép đúng các cảnh có tên trong danh sách lỗi (`repair_roles`); cảnh khác AI lỡ đổi bị bỏ, ghi lưu ý nhẹ.
- Lệnh sửa cho cảnh thừa tiếng mà có từ 4 con số trở lên hoặc số chiếm từ 45% số tiếng: dặn rõ bỏ bớt 1-2 con số ít quan trọng hoặc chuyển sang cảnh khác.
- Test S2h.
### Thêm (workflow v3.9.16, chủ kênh yêu cầu)
- Gốc khó đếm của Radar so với reviewhub: reviewhub viết số bằng chữ nên 1 từ = 1 tiếng, còn Radar viết số bằng chữ số nên AI phải đổi từng số ra số tiếng đọc. Cách xử lý: code tính sẵn bảng số tiếng của mọi con số trong bài gốc và số liệu thị trường (`radar_bang_so_tieng.js`, dán đầu node "Chuẩn bị dữ liệu thị trường thật", xuất ra trường `numTable`) và đưa vào prompt Content Factory. Khối đếm số trong file này sinh từ `gatekeeper_radar.js`, test 12a kiểm tra hai bên y hệt nhau.
### Lưu ý
- Hàng K6NTAJ đã lưu vẫn bị chặn khi chạy lại bằng code mới (vì bản AI viết đã cố định); hai sửa đổi này nhằm các lần chạy sau. Cần chạy thêm vài bản tin để xem hiệu quả.
- Dán lại code node Parse (file workflow v3.9.15 đã làm sẵn).

## 2026-12-21 · flowbridge-policy-guard 3.19.1 (gatekeeper_radar 2.6.1, workflow v3.9.13)
Nguồn: Claude, chat ngày 21/12. Phát hiện từ hàng thật `radar_20261221_201253_GICRWI`.
### Phát hiện (nguyên nhân gốc)
- Bước duyệt bắt đúng lỗi sự thật ở cảnh 3 (gắn mốc "năm 2027" vào số P/E hiện tại) và gợi ý bỏ cụm đó. Bản sửa chỉ còn 1 câu nên bị loại bởi điều kiện "≥ 2 câu" (luật kiểu dáng), cảnh `data` là cảnh bắt buộc nên code giữ lại câu cũ sai. Lỗi do bản 2.6.0 hạ luật "1 câu" xuống lưu ý nhẹ nhưng bỏ sót chỗ ghép bản sửa của bước duyệt.
### Sửa
- Ghép bản sửa của bước duyệt: chỉ đòi đúng khoảng số tiếng (±3) và không câu nào quá 30 tiếng; 1 câu vẫn được nhận.
- Sau bước duyệt, lỗi kiểu dáng (1 câu, câu cụt, câu dài, lệch 1-5 tiếng) được coi như lượt cuối: chuyển thành lưu ý nhẹ, không quay lại vòng sửa gọi thêm AI.
- Test S2g.
### Thêm (workflow v3.9.14, chủ kênh đã đồng ý)
- Prompt Content Factory: mốc thời gian (năm 2027...) chỉ nêu một lần ở hook, các cảnh sau không thêm "trong năm 2027" cho có (hàng GICRWI lặp ở 7/8 cảnh và gắn nhầm mốc vào số P/E).
### Lưu ý
- Dán lại code node Parse và câu mới trong prompt Content Factory (file workflow v3.9.14 đã làm sẵn).

## 2026-12-21 · flowbridge-policy-guard 3.19.0 (gatekeeper_radar 2.6.0, workflow v3.9.12)
Nguồn: Claude, chat ngày 21/12. Chủ kênh đồng ý đồng bộ cách đếm số và để Claude chọn mức hạ luật sao cho vẫn giữ chất lượng đầu ra.
### Phát hiện
- Prompt Content Factory chỉ dạy AI đếm 3 con số (1.280, 1,25%, 320); các dạng khác (năm, ngày, số âm, 2.045...) AI tự đoán nên hay lệch 2-3 tiếng. Code đếm đúng theo quy ước cố định.
- `S&P 500` và chữ dính số (`VN30`) bị đếm thiếu. Cách đọc từng dạng đã được chủ kênh nghe xác nhận đúng, nhưng repo chưa ghi số tiếng của từng dạng; đây là quy ước của code, chưa đo bằng giọng thật.
- 5 trong 7 hàng thật bị chặn vì lỗi chỉ làm video kém đẹp (mô tả hình 36-42 từ, cảnh 1 câu, số ở cảnh 1 không nhắc lại).
### Sửa
- Bảng đếm tiếng của số in từ `countRead` (`COUNT_TABLE`), dán vào prompt Content Factory, prompt Sửa bản tin và lệnh sửa của code; test 11a giữ bảng và code khớp nhau.
- `countRead`: `S&P` = 3 tiếng, chữ viết tắt dính số (`VN30`) đếm chữ cái cộng số.
- Luật mềm tách hai nhóm: chặn duyệt (nguồn dự báo, điều kiện đi kèm số, "nhất/kỷ lục" không có trong bài gốc, số trên tiêu đề không được đọc) và chỉ lưu ý nhẹ (quá 3 số mỗi cảnh, thuật ngữ chưa giải thích, số cảnh 1 không nhắc lại, số mới ở cảnh 7-8). Nhóm lưu ý nhẹ không gọi AI sửa.
- Lượt sửa cuối: lệch 1-5 tiếng (trước là 1-3), cảnh 1 câu, câu cụt, câu quá dài chuyển thành lưu ý nhẹ. Lệch từ 6 tiếng trở lên vẫn chặn duyệt.
- Prompt hình quá 35 từ: code tự rút (cắt ở dấu phẩy gần nhất), không còn là lỗi chặn.
- Nhật ký sửa số tiếng ghi vào lưu ý nhẹ: mỗi lượt cảnh nào lệch bao nhiêu, để lần sau biết AI đếm sai hay code ghép sai.
### Lưu ý
- Đã chạy 43/43 và 13/13 bài test, và chạy lại 7 hàng thật: 3 hàng không còn bị chặn, 4 hàng vẫn bị chặn vì lỗi thật (số viết bằng chữ, "lớn nhất" không có trong bài gốc, số tiêu đề không được đọc). Chưa chạy trên n8n thật.
- Dán lại code node Parse và 2 prompt (Content Factory, Sửa bản tin); file workflow v3.9.12 đã làm sẵn.
## 2026-12-21 · viral-lesson-learner 1.2.0 · flowbridge-policy-guard 3.18.1 (gatekeeper.js v3.7.1) · tiktok-shop-win-products 1.3.0
Nguồn: Claude, chat ngày 21/12 (claude.ai, chưa rõ tài khoản). Chủ kênh yêu cầu: video ra phải ghi lại đã dùng bài học nào, để Video Doctor đo quy tắc nào hiệu quả. Đã đọc repo thật, chỉ sửa phần còn thiếu.
### Thêm
- `viral-lesson-learner/scripts/n8n-code/3d2-gom-bai-hoc.js`: xuất `rule_ids` (key video nguồn của các mục bài học đã dùng + `F<ngày>` của khuôn Formula; rỗng nếu không dùng bài học nào).
- `flowbridge-policy-guard/scripts/gatekeeper.js` (node Parse, nhãn v3.7.1): chuyển `rule_ids` và `formula_used` đi tiếp, chỉ nhận khi `prompt_id` của kết quả `3d-2` khớp sản phẩm đang xử lý. Không đổi luật nào.
- Node `5b`: cột `Notes` của PRODUCTION_WIDE có đuôi `| rule_ids=...`. Node 4 (10 cột cố định) không đổi.
- `viral-lesson-learner/scripts/test_nodes.js`: thêm 9 phép thử (56/56 đạt), gồm kiểm tra `gatekeeper.js` giống hệt code node Parse trong file workflow đầy đủ.
- `analyze_videos.py` chuyển từ `tiktok-shop-win-products/scripts/` sang `viral-lesson-learner/scripts/` (`git mv`, giữ lịch sử). Chủ kênh: săn sản phẩm dùng AccessTrade/Apify, không liên quan video; video là để rút công thức hook viết prompt. Hàm đọc file/số chép sang `scripts/_common.py` để script chạy một mình. Đã chạy trước và sau trên cùng dữ liệu mẫu: bảng kết quả giống hệt.
### Sửa
- `tiktok-shop-win-products` 1.3.0: bỏ dòng lệnh `analyze_videos.py` ở `SKILL.md` và mục "Video viral" ở `references/research-modules.md` (thay bằng con trỏ sang `viral-lesson-learner`). Lệnh cũ `python scripts/analyze_videos.py` trong skill sản phẩm không còn.
- Chú thích đầu node `L6` đổi đường dẫn script (chỉ là chú thích, không cần dán lại code vào n8n).
- Hai file `assets/n8n-wf-viet-reviewhub-day-du.json` và `assets/n8n-bai-hoc-cho-viet-noi-dung.json` được vá trực tiếp đúng ba node trên (không chạy lại `build_workflows.py`, vì lệnh đó sinh lại toàn bộ id node và làm diff nhiễu).
### Lưu ý
- Đã chạy thử trên dữ liệu giả, chưa chạy trên n8n thật. Cần dán lại code ba node: `3d-2`, `Code: Parse va kiem tra`, `5b`.
- Dòng "Cần soát lại" sửa từ Sheet không đi qua `3d-2` nên `rule_ids` để trống.
- Chưa nối `rule_ids` sang tab `video_log` của Video Doctor (chưa biết workflow nào tạo dòng `video_log`).

## 2026-12-21 · flowbridge-policy-guard 3.18.0 (gatekeeper_radar 2.5.0, workflow v3.9.11)
Nguồn: Claude, chat ngày 21/12. Chủ kênh đã đồng ý cả hai thay đổi sau khi xem phân tích trên hàng thật `radar_20261221_102920_HW562V`.
### Sửa
- `gatekeeper_radar.js` 2.5.0: khi bước duyệt chê một cảnh tùy chọn (context, explain, impact, angle) mà bản sửa vẫn hỏng luật cứng (dưới 2 câu hoặc lệch số từ), code bỏ hẳn cảnh đó thay vì giữ câu bị chê. Cảnh bắt buộc vẫn giữ lời đọc cũ và đánh cờ cần xem tay.
- Cảnh báo tách hai nhóm: `blockWarnings` (chặn duyệt) và `infoWarnings` (nhẹ, không chặn: lệch nhẹ, bỏ chữ trên hình, cảnh bị bỏ...).
- `radar_chot_duyet.js` và `radar_to_production_wide.js`: cột Notes ghi `LÝ DO CHƯA DUYỆT: ... ## LƯU Ý NHẸ (không chặn): ...`.
- Thêm test S2e (bỏ cảnh tùy chọn) và S2f (tách Notes).
### Lưu ý
- Đã chạy thử trên dữ liệu giả và 7 hàng sheet thật, chưa chạy trên n8n thật.
- Dán lại code node Parse, Chốt duyệt và node ghi sheet (file workflow v3.9.11 đã làm sẵn).

## 2026-12-20 · flowbridge-policy-guard 3.17.0 (gatekeeper_radar 2.4.0, workflow v3.9.10)
Nguồn: Claude, chat ngày 20/12. Làm theo thứ tự chủ kênh yêu cầu: đọc repo, phân tích, rồi mới sửa. Đối chiếu với `SKILL.md` mục Surgical Repair và `references/n8n-templates.md` (Surgical Repair v3.1).
### Phát hiện (nguyên nhân gốc)
- Prompt `Content Factory` trong workflow tự mâu thuẫn: vừa bảo mọi số viết bằng chữ số, vừa còn câu cũ "số âm, năm, khoảng, ngày viết bằng CHỮ", "số đếm nhỏ từ một đến mười viết bằng chữ", "không dùng ký hiệu + / =". Câu mới trước đây chỉ dán chồng lên câu cũ, không dọn. Đây là lý do AI viết "mười tỷ".
- Prompt node `Sửa bản tin` còn câu "thừa/thiếu bao nhiêu thì chỉ thêm/bớt đúng chừng đó tiếng" (đẩy kết quả về sát mép, trái nguyên tắc nhắm giữa khoảng) và câu "số âm, năm, khoảng, ngày viết bằng chữ". Lệnh sửa trong `gatekeeper_radar.js` cũng còn câu cũ đó.
- Radar chưa dùng kỹ thuật `word_draft` mà skill quy định cho việc viết và sửa số từ (các kênh reviewhub, conam_review... đã dùng).
- Mô tả "sau 2 lần sửa node ném lỗi có chủ ý" trong SKILL.md đã lỗi thời.
### Sửa
- Prompt `Content Factory`: một quy tắc số duy nhất (mọi số bằng chữ số, ví dụ 10 tỷ, -3,2%, 5-7%, 2027, 18/12), thêm trường `word_draft` trước `voiceover` trong mỗi scene.
- Prompt `Sửa bản tin` (workflow và `radar.md` mục 6, nay khớp bản chạy thật là trả phần sửa): bỏ câu cũ, bắt kèm `word_draft`, nhắm giữa khoảng.
- `gatekeeper_radar.js`: lệnh sửa ghi số tiếng của từng con số ("14,245" = 5 tiếng), yêu cầu `word_draft`, bỏ câu số cũ; `word_draft` không ghi vào bản tin.
- Năm (2027) và ngày (18/12) không tính là "số lần đầu xuất hiện ở scene 7-8"; số làm tròn (14 và 14,245) khớp nhau. Sửa lỗi đếm năm đứng cuối câu ("2027.") chưa được bỏ ra.
- `radar_chot_duyet.js`: ràng buộc lệnh sửa lời đọc thêm `word_draft`.
- `SKILL.md`: mô tả đúng hành vi giao bản nháp thay vì ném lỗi.
### Lưu ý
- Kiểm tra trên 6 hàng thật chủ kênh đã gửi (bản nháp trong sheet): không còn cảnh báo oan về năm 2027 và số 14; các lỗi còn lại đều là lỗi thật. Phần prompt chỉ kiểm chứng được khi chạy thật.
- Dán lại code node Parse và Chốt duyệt, và prompt node Content Factory và Sửa bản tin (file workflow v3.9.10 đã làm sẵn). Merge PR #44 rồi #45 trước.

## 2026-12-20 · flowbridge-policy-guard 3.16.6 (gatekeeper_radar 2.3.3, workflow v3.9.9)
Nguồn: Claude, chat ngày 20/12. Dòng bản tin thật `radar_20261220_142908_0A14XJ` (xuất khẩu thủy tinh): scene 7 bị chê lặp scene 5, bản sửa của bước duyệt chỉ có 1 câu nên Gatekeeper không nhận, bản tin giao ở dạng nháp.
### Sửa
- Gatekeeper: khi bản sửa do bước duyệt yêu cầu không đạt luật cứng (dưới 2 câu hoặc lệch quá 3 tiếng so với khoảng), giữ lời đọc cũ của scene đó (đã đạt luật cứng) và ghi cảnh báo; không để bản sửa hỏng làm hỏng cả bản tin.
- `radar_chot_duyet.js`: lệnh sửa lời đọc có thêm "RÀNG BUỘC BẮT BUỘC": tối thiểu 2 câu đầy đủ, số tiếng bằng số tiếng hiện tại ±3, không lặp ý scene khác, số viết bằng chữ số.
- Số làm tròn ở scene 1 ("gần 1,5 tỷ") khớp với số ở scene sau ("1,49 tỷ") khi lệch dưới 5%: không báo "nêu ở scene 1 nhưng không được giải thích lại".
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" và node "Chốt duyệt" (file workflow v3.9.9 đi kèm đã làm sẵn). Merge PR #44 và #45 trước.

## 2026-12-20 · flowbridge-policy-guard 3.16.5 (gatekeeper_radar 2.3.2, workflow v3.9.8)
Nguồn: Claude, chat ngày 20/12. Dòng bản tin thật `radar_20261220_142525_II9HSP` (tin tiền số bị hack): Approved trống.
### Sửa
- "mười tỷ đô la" viết bằng chữ lọt qua kiểm tra số (chỉ bắt phẩy, phần trăm, nghìn, triệu): nay bắt cả "tỷ" (phải viết 10 tỷ). "hàng tỷ" không bị bắt nhầm.
- Kiểm tra nguồn dự báo/báo cáo: nêu nguồn ở cảnh 1-3 dạng "từ/theo/bởi + Tên riêng" (ví dụ "từ Chainalysis" ở cảnh 3) là đủ, không bắt buộc ở cảnh 1-2 nữa (hook thường chỉ nêu con số).
- Lượt sửa cuối: lệch 1-3 tiếng so với khoảng (dưới một giây đọc) chuyển thành cảnh báo "lệch nhẹ", không chặn duyệt, không gọi thêm AI. Lệch lớn hơn vẫn giao bản nháp cần duyệt tay như cũ.
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" (file workflow v3.9.8 đi kèm đã làm sẵn). Merge PR #44 trước PR này.

## 2026-12-20 · flowbridge-policy-guard 3.16.4 (gatekeeper_radar 2.3.1, workflow v3.9.7)
Nguồn: Claude, chat ngày 20/12. Dòng bản tin thật `radar_20261220_142034_86ER3M`: Approved trống, Notes ghi "chỉ 3/8 shot có người".
### Sửa
- Gatekeeper: ngày (`18/12`, `1/2027`) và năm (`2027`) không còn bị đếm vào giới hạn "tối đa 3 con số mỗi cảnh". Trước đây `18/12` tính thành 2 số nên cảnh có ngày + 2 số liệu bị báo "4 con số", gây một vòng sửa thừa và chặn tự duyệt.
- `radar_chot_duyet.js`: Notes ghi đủ lý do chưa duyệt (cả `scriptWarnings` của lời đọc lẫn `promptWarnings` của hình). Trước đây chỉ ghi cảnh báo hình nên lý do thật bị che.
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" và node "Chốt duyệt" (file workflow v3.9.7 đi kèm đã làm sẵn).

## 2026-12-20 · flowbridge-policy-guard 3.16.3 (radar_chot_duyet)
Nguồn: Claude, chat ngày 19/12 (claude.ai, chưa rõ tài khoản). Dòng bản tin thật ghi "Bước duyệt không trả kết quả hợp lệ": ảnh chụp node `LLM Chain - Duyệt bản tin` cho thấy model trả đúng chuỗi `[]`.
### Sửa
- `scripts/radar_chot_duyet.js`: kết quả `[]` được hiểu là "không có lỗi" (trước đây bị coi là không hợp lệ nên bản tin không bao giờ được tự duyệt khi bước duyệt không thấy lỗi). Kết quả rỗng hoặc lỗi API vẫn bị coi là không hợp lệ.
- `test_radar_vong_sua.js`: thêm 2 phép thử (8 phép).
### Lưu ý
- Prompt node `LLM Chain - Duyệt bản tin` cũng phải đổi trong n8n: câu "Không có lỗi thì để mảng rỗng." thành câu dặn trả đúng `{"loi_kich_ban": [], "loi_hinh": []}`. Prompt nằm trong file workflow, chưa có trong repo.

---

## 2026-12-20 · flowbridge-policy-guard 3.16.2 (gatekeeper_radar 2.3.0) · radar-voice-director
Nguồn: Claude, chat ngày 20/12 (chủ kênh nghe thử và xác nhận chuẩn)
### Sửa
- Giọng `custom_nam_taichinh` đọc đúng mọi dạng số: số âm, khoảng 5-7%, năm 2027, ngày 18/12, tháng 1/2027, `S&P 500`, `+`. Gatekeeper bỏ hết ngoại lệ: mọi số viết bằng chữ số; viết "phẩy", "phần trăm", "nghìn", "triệu" bằng chữ (kể cả năm, số âm) bị báo lỗi.
- Gatekeeper tự thêm dấu phẩy sau cụm thời gian đầu câu ("Tháng 1/2027, Fed...") để giọng ngắt nghỉ đúng, không gọi AI.
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" và thêm câu ngắn vào prompt "LLM Chain - Content Factory" (file workflow đi kèm đã làm sẵn). PR #41 (số hàng nghìn) được gộp trong PR này, nên Merge PR này là đủ.

## 2026-12-20 · podcast-idea-engine 1.5.2
Nguồn: Claude, chat ngày 20/12 (claude.ai, chưa rõ tài khoản; phiên https://claude.ai/code/session_014FxmutPBHb76HmKLuNcgc1). Chủ kênh gửi dòng kết quả tập VID_I054 (bữa tối lặng lẽ): vật neo "chiếc muỗng inox" trùng một tập gần đây.
### Sửa
- `assets/n8n-wf-sinh-prompt-podcast.json` v6.4 → v6.5 (`podcast-prompts 1.2`):
  - Node `Kiểm tra hình [CANH]`: vật neo trùng tập gần đây là lỗi bắt buộc làm lại (tối đa 2 lần). Trước đây chỉ là cảnh báo nên tập vẫn đi tiếp, biên tập AI vẫn chấm 90/100. Sau 2 lần vẫn trùng thì để cảnh báo cho người duyệt.
  - Node `Gắn lỗi để viết lại [CANH]`: khi lỗi là trùng vật neo, lời nhắn làm lại bắt đổi sang vật khác hẳn và viết lại mọi cảnh cho khớp (lời nhắn cũ bảo giữ nguyên thế giới nên không đổi được vật).
  - Ô `prompt_version` ở ba node `Cấu hình` lên `podcast-prompts 1.2 (2026-12-20)`.
- `references/n8n_tin_hieu.md`, `references/workflow_prompt_map.md`: thêm dòng v6.5 và dòng sổ nâng cấp.
### Lưu ý
- Đã thử bằng dữ liệu giả (4 trường hợp: trùng lần 0, trùng lần 1, trùng lần 2 chỉ còn cảnh báo, vật mới đạt; và hai kiểu lời nhắn làm lại). Chưa chạy thật trên n8n.
- Sau khi Merge: dán lại code hai node trên vào workflow (hoặc import lại file) và cập nhật ba ô `prompt_version`.
- Chưa sửa (đã thấy ở VID_I054, cần xem thêm): nỗi đau "Cô đơn nơi phố thị" lệch ý lõi "so sánh"; câu cảnh 2 hơi đổ lỗi người xem; hook ở Ghi chú khác hook trong cảnh 1; biên tập AI chưa nhìn thấy cờ trùng vật neo khi chấm.

---

## 2026-12-20 · flowbridge-policy-guard 3.16.1 (gatekeeper_radar 2.2.1) · radar-voice-director
Nguồn: Claude, chat ngày 20/12 (chủ kênh nghe và xác nhận giọng `custom_nam_taichinh`)
### Thêm
- `voice_registry.md`: kịch bản thử 14 câu và kết quả: giọng đọc đúng mọi dạng chữ số, phân biệt dấu phẩy (thập phân) và dấu chấm (ngăn nghìn), kể cả `14,245` và `14.245`.
### Sửa
- Gatekeeper: lời đọc có "phẩy" hoặc "phần trăm" viết bằng chữ (trừ số âm và khoảng số) bị báo lỗi, yêu cầu viết chữ số. Trước đây AI viết "mười bốn phẩy hai bốn năm" vẫn lọt, không đối chiếu được với bài gốc.
- Gatekeeper cũng bắt số hàng nghìn/triệu viết bằng chữ ("một nghìn không trăm ba mươi chín tấn" → viết 1.039 tấn); năm, số âm, khoảng số vẫn được viết bằng chữ.
- Prompt Content Factory (`radar.md`) và `CLAUDE.md` ghi rõ: không viết số thành chữ với giọng này.
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" và thêm câu cấm viết số thành chữ vào prompt node "LLM Chain - Content Factory" (file workflow đi kèm đã làm sẵn).

## 2026-12-20 · flowbridge-policy-guard 3.16.0 (gatekeeper_radar 2.2.0)
Nguồn: Claude, chat ngày 20/12 (yêu cầu của chủ kênh: đã tốn tiền gọi AI thì phải có bản tin, sửa phải sửa được)
### Sửa
- Scene ảnh thiếu/thừa prompt hình: code tự bù (nhân bản từ prompt đầu) hoặc cắt, không bắt AI sửa nữa (node "Viết prompt hình" sẽ viết lại).
- Báo lỗi số từ kèm số tiếng từng câu; lệnh sửa bảo AI nhắm vào GIỮA khoảng (đúng nguyên tắc "AI nhắm số hẹp, code giữ khoảng rộng"), không đẩy về sát mép.
- Hết 2 lượt sửa mà còn lỗi: KHÔNG throw nữa. Giao bản nháp tốt nhất, `reviewNeeded=true`, `scriptWarnings` ghi "CHƯA SỬA ĐƯỢC: ..." nên không tự duyệt/không render. Chỉ throw khi không có gì để giao (không đọc được JSON hoặc scene trống lời đọc).
### Lưu ý
- Dán lại code node "Parse + chuẩn bị script TTS" vào n8n sau khi Merge (giữ nguyên địa chỉ TTS/render thật).

## 2026-12-10 · viral-hook-architect 2.2
Nguồn: Claude, chat ngày 10/12
### Thêm
- ...
### Sửa
- ...
```

---

## 2026-12-19 · podcast-idea-engine 1.5.1
Nguồn: Claude, chat ngày 19/12 (claude.ai, chưa rõ tài khoản; phiên https://claude.ai/code/session_014FxmustQfHhbRmrtDA83kV). Chủ kênh chạy thật radar nhiều lần, gửi kết quả và log; các sửa dưới đây đến từ chính kết quả đó. Bản v3.7 là bản chủ kênh đã chỉnh thêm từ v3.6 của Claude.
### Sửa
- `assets/n8n-ke-hoach-va-tin-hieu.json` v3.2 → v3.7 (lịch sử từng bản trong `references/n8n_tin_hieu.md`):
  - Lỗi gốc: node RSS làm mất nhóm từ khóa nên mọi ràng buộc theo nhóm hỏng; đổi sang HTTP Request và để `Gom tin` đọc RSS.
  - Bài đã dùng cho tín hiệu cũ không còn được đưa lại cho Gemini (trước đây 4/5 ý bị loại vì dùng lại bài).
  - Kiểm tra: bỏ "nên" khỏi giọng khuyên; tên ứng dụng không phải tên riêng; nhóm gần nhau tính chung khi đếm 2 tờ báo; bỏ bài chuyện một người và bài nước ngoài khỏi bằng chứng; chặn ngày tương lai.
  - Thêm dòng chẩn đoán `_debug` ở node `Kiểm tra` (không ghi vào sheet) để thấy lý do loại.
  - Kế hoạch: chỉ lấp ngày còn thiếu; nhóm nhạy cảm đồng bộ hai node; `TIN_HIEU` ghi dạng chữ; `timezone` Asia/Ho_Chi_Minh.
  - **Bỏ ngày `bền`**: ngày không có tín hiệu ghi `thiếu tín hiệu` / `cần nghiên cứu thêm`, WF sinh prompt tự chọn như khi không có kế hoạch. Dòng `bền` đã ghi từ trước vẫn được hiểu.
- `references/n8n_tin_hieu.md`: bảng phiên bản v3.3 → v3.7, mô tả luật mới, dòng chẩn đoán, giới hạn mới.
### Lưu ý
- Radar đã chạy thật nhiều lần (Google News, Gemini, bảng thật). Kế hoạch tuần mới chạy tay một lần. WF sinh prompt (v6.4, không đổi trong lần này) chưa thử với kế hoạch v3.7; cần đặt `test_date` và chạy cả workflow trước khi bật.
- Code không bắt được trùng nghĩa giữa các tín hiệu và bài lạc đề; cần liếc `TIN_HIEU` sau mỗi lần radar chạy và đổi ý trùng sang `bỏ`.
- `scripts/ideas.py tinhieu-check` vẫn chưa có các luật mới của radar (chữ số, giọng khuyên, tên riêng, dùng lại bài báo, sửa nhóm, bài chuyện một người, bài nước ngoài); hai nơi đang lệch.
- File đã bỏ ID bảng, tài khoản Google Sheets và Gemini, mã phiên bản n8n vì repo công khai; import xong phải điền lại `YOUR_GOOGLE_SHEET_ID` và chọn lại tài khoản. Đã quét, không có khóa bí mật.

---

## 2026-12-19 · flowbridge-policy-guard 3.15.0 (gatekeeper_radar 2.1.0)
Nguồn: Claude, chat ngày 19/12 (claude.ai, chưa rõ tài khoản). Chủ kênh gửi hai bản workflow v3.9 khác nhau ở 7 node và nhờ gộp phần tốt của cả hai.
### Thêm
- `scripts/radar_chot_duyet.js`: node `Chốt duyệt [RADAR]` của bản "vá cục bộ": bước duyệt chỉ ra đúng đoạn sai (trích nguyên văn, đoạn không có thật bị bỏ), thêm kiểm bằng code các lỗi hình hay gặp, chỉ vá đúng shot lỗi.
- `scripts/test_radar_vong_sua.js`: 6 phép thử vòng sửa.
### Sửa
- `scripts/gatekeeper_radar.js` v2.0.0 → v2.1.0: giữ cách sửa "chỉ trả phần đổi rồi ghép" của bản 1; thêm cách đếm vòng của bản 2 (trừ số lần bước duyệt đã sửa lời đọc khỏi `$runIndex`); bỏ cơ chế viết lại cả scene sau duyệt (bản 2 thay bằng vá từng shot).
- Nối hai phần: `Chốt duyệt` đưa `base_json` + `base_ts` để Parse ghép bản sửa lời đọc vào đúng bản vừa qua Gatekeeper; prompt sửa của `Chốt duyệt` yêu cầu chỉ trả phần đổi, khớp prompt node `LLM Chain - Sửa bản tin`.
- `references/radar.md`: mục "Bản v3.9" ghi hai vòng sửa và bước duyệt mới.
### Lưu ý
- Node `Đề bài prompt hình`, `LLM Chain - Viết prompt hình`, `Kiểm tra prompt hình`, `LLM Chain - Duyệt bản tin` lấy nguyên từ bản 2; chưa đưa vào repo (prompt dài, nằm trong file workflow).
- Đã thử bằng dữ liệu giả (19 + 6 phép thử), chưa chạy thật trên n8n. Nên Test step một lần chạy thật trước khi bật lịch.

---

## 2026-12-19 · flowbridge-policy-guard 3.14.0 (gatekeeper_radar 2.0.0)
Nguồn: Claude, chat ngày 19/12 (claude.ai, chưa rõ tài khoản). Đối chiếu repo với workflow "Radar Tài Chính - Pipeline chính v3.9 Gemini" đang chạy; repo còn ở bản 8 scene cố định.
### Sửa
- `scripts/gatekeeper_radar.js` v1.9 → v2.0.0, lấy từ workflow v3.9: bản tin 4-8 scene (bắt buộc hook, data, mechanism, takeaway), sửa lỗi chỉ trả phần đổi rồi tự ghép, dừng khi đề cương là "BỎ TIN", giữ hình đã đạt khi viết lại sau bước duyệt. Nhãn `narrativeAngle` / `thayDoiNhanDinh` dùng hàm chuẩn hóa kỹ của bản vá v1.9.1 (không phân biệt dấu, nhận nhãn nằm trong câu, nhiều từ đồng nghĩa tiếng Việt).
- `scripts/radar_to_production_wide.js`: cột `Notes` ghi lý do chưa tự duyệt (trước để trống).
- `assets/n8n-radar-render.json`: node `Chọn tập & cảnh [RADAR]` bỏ qua scene trống. Trước đây bản tin dưới 8 scene báo lỗi `S#_Voiceover trống` và nằm mãi ở PENDING.
- `references/radar.md`: thêm mục "Bản v3.9" nêu các điểm khác bản 8 scene.
### Thêm
- `scripts/test_gatekeeper_radar.js`: 19 phép thử bằng dữ liệu giả, gồm bản 4 và 7 scene.
### Lưu ý
- Làm tiếp trên PR #34 (v1.9.1, đã Merge): bản này thay file gatekeeper và test của #34 bằng bản v3.9.
- Chưa đưa lên repo: bản pipeline chính (có ID Google Sheet và credential), prompt News Editor / Content Factory / Sửa bản tin / Viết prompt hình / Duyệt của v3.9 (mục 5-7 của `radar.md` vẫn là bản cũ), hạn mức credit (pipeline 50 mỗi ngày, render 150) và `cta_voiceover` của render còn trống.
- Đã thử bằng dữ liệu giả, chưa chạy thật trên n8n. Dán lại code vào node n8n phải giữ nguyên `TTS_HOST`, `RENDER_HOST`, `voiceKey`.

## 2026-12-19 · flowbridge-policy-guard 3.13.2 (gatekeeper_radar 1.9.1)
Nguồn: Claude, chat ngày 19/12 (claude.ai, chưa rõ tài khoản). Đưa gói vá Gatekeeper Radar dựng ngày 16/12 lên repo.
### Sửa
- `scripts/gatekeeper_radar.js` v1.9 → v1.9.1: nhãn `narrativeAngle` / `thayDoiNhanDinh` được chuẩn hóa thay vì bắt lỗi; chép nguyên mẫu "a hoặc b hoặc c", để trống hoặc giá trị lạ thì dùng mặc định `question` / `neutral` kèm cảnh báo trong `scriptWarnings`, không gọi AI sửa, không chặn bản tin.
- Prompt sửa đưa trọn bản trước (giới hạn `CONFIG.repairKeepChars` = 30000 ký tự) thay vì cắt ở 7000 làm JSON cụt.
- `references/radar.md`: mẫu JSON prompt Content Factory không còn chuỗi "bullish hoặc bearish hoặc neutral"; thêm lời dặn "đúng một từ" và mục Gotchas về nhãn.
### Thêm
- `scripts/test_gatekeeper_radar.js`: chạy gatekeeper bằng node với dữ liệu giả (15 kiểm tra, đã chạy đạt).
### Lưu ý
- Bản này làm trên nền v1.9 (cố định 8 scene). Workflow v3.9 đang chạy đã có thêm: 4-8 scene, sửa theo phần đổi, bước duyệt cuối; những phần đó CHƯA có trong repo. Không dán đè file này lên node đang chạy v3.9.
- Sau khi dán vào n8n phải giữ nguyên địa chỉ `TTS_HOST`, `RENDER_HOST` và `voiceKey` đang dùng.

---

## 2026-12-16 · podcast-idea-engine 1.5.0
Nguồn: Claude, chat ngày 16/12 (chưa rõ tài khoản; phiên https://claude.ai/code/session_014FxmurojMDcxabnkMfBA9e). Chủ kênh muốn gom các lần sửa workflow trong ngày về một chỗ để khỏi sửa lặp.
### Thêm
- `assets/n8n-wf-sinh-prompt-podcast.json` (v6.4): workflow sinh prompt hằng ngày, đọc thêm tab `KE_HOACH_TUAN` để lấy chủ đề, chuyên mục và ghim tín hiệu của ngày; ngày `bền` không dùng tín hiệu. `prompt_version` lên `podcast-prompts 1.1`.
- `assets/n8n-ke-hoach-va-tin-hieu.json` (v3.2): radar tìm tín hiệu và kế hoạch 7 ngày gộp một file, thay hai file 1.4.0.
- Bảng lịch sử phiên bản trong `references/n8n_tin_hieu.md` (sinh prompt v6.1 → v6.4; kế hoạch + tín hiệu v1 → v3.2).
### Sửa
- Radar tự duyệt bằng code: đạt thì ghi `mới`, sai thì bỏ; nhóm lấy theo nhóm từ khóa; không dùng lại bài báo cũ; tìm việc chuyển sang nhóm `mất việc`; không ý nào đạt thì báo lỗi kèm lý do.
- Kế hoạch: `Cờ rủi ro` không còn bắt duyệt tay (trước đây gần như mọi dòng thành `cần duyệt`); so ngày nhận cả `2026-12-17` và `17/12/2026`; ý `SEEDS` tạm chưa xếp lịch (`DUNG_SEEDS = false`).
- WF sinh prompt: ghi chú IDEAS 5000 ký tự (trước 1800 làm mất dòng `Phản biện`); `Input [SX]` ưu tiên ý sinh hôm nay.
### Lưu ý
- Chưa chạy thật trên n8n: chỉ thử code bằng dữ liệu giả. Cần chạy tay từng workflow trước khi bật (xem mục "Cài đặt sau khi import").
- `scripts/ideas.py tinhieu-check` chưa có các luật mới của radar (chữ số, giọng khuyên, tên riêng, dùng lại bài báo, sửa nhóm); hai nơi đang lệch.
- Ý `SEEDS` chưa dùng được vì WF sinh prompt chưa đọc `SEEDS`.
- Chỉ có tên chuyên mục "Thư người xem" bị chặn ở WF sinh prompt để khỏi viết thư giả.
- File đã bỏ ID bảng, tài khoản, chat Telegram và địa chỉ API sách vì repo công khai; import xong phải điền lại (`YOUR_GOOGLE_SHEET_ID`, `YOUR_TELEGRAM_CHAT_ID`, `YOUR_BOOKS_API_URL`) và chọn lại tài khoản.
- Đã quét không có khóa bí mật. Ô `api_key` trong `Cấu hình [TC]` để trống.

---

## 2026-12-14 · podcast-idea-engine 1.4.0
Nguồn: Claude, chat ngày 14/12 (chưa rõ tài khoản; phiên https://claude.ai/code/session_014Fxmuv9mSQFJ9P1u7qKz2Q). Chủ kênh muốn việc tìm tín hiệu tự chạy.
### Thêm
- `assets/n8n-radar-tin-hieu.json`: hằng tuần đọc Google News, Gemini rút áp lực, code kiểm, ghi vào tab `TIN_HIEU`.
- `assets/n8n-ke-hoach-7-ngay.json`: xếp đề tài 7 ngày vào tab `KE_HOACH_TUAN` (không bắt buộc), thay ý tưởng series 7 tập cùng một nỗi đau.
### Lưu ý
- Radar mới thử phần lọc và kiểm bằng tin giả, chưa chạy thật với Google News, Gemini hay bảng thật.
- File trong repo đã bỏ ID bảng và tài khoản vì repo để công khai; import xong phải chọn lại.

---

## 2026-12-13 · viral-lesson-learner 1.1.1
Nguồn: Claude, chat ngày 13/12 (chưa rõ tài khoản; phiên https://claude.ai/code/session_014FxmuscCqHMzjqYsaHmUEd). Chủ kênh yêu cầu lưu cả workflow viết đã đọc được tab Formula.
### Thêm
- `assets/n8n-wf-viet-reviewhub-day-du.json`: workflow viết reviewhub đầy đủ 23 node, đã thêm `3d-3` (đọc Formula) và dùng code `3d-2` bản 1.1.0. Import thẳng được.
### Lưu ý
- File là bản chụp từ workflow đang chạy, không do `build_workflows.py` sinh; sửa `scripts/n8n-code/3d2-gom-bai-hoc.js` thì phải dán lại vào file này. Đã quét, không có khóa bí mật; vẫn có ID credential và ID Google Sheet của chủ kênh (repo đã có sẵn các ID này ở file khác).
- Chưa chạy thật trên n8n.

---

## 2026-12-13 · flowbridge-policy-guard 3.13.1 (gatekeeper_radar 1.9)
Nguồn: Claude, chat ngày 13/12. Bản tin "Chứng khoán UP" không đọc tên công ty và mất sơ đồ cảnh 4.
### Sửa
- Chữ viết tắt có trong tin gốc được giữ trong lời đọc.
- Tiêu đề nhóm của sơ đồ không bám lời đọc thì chỉ bỏ tiêu đề.
- Đưa workflow render đang chạy lên repo (`assets/n8n-radar-render.json`), gồm node `Refresh tab Flow [RADAR]` và ô `model_image`. Chỉ giữ nhánh Radar; ID đã thay bằng chữ giữ chỗ.
### Lưu ý
- Chưa nghe giọng đọc các tên viết tắt; chưa chạy thật trên n8n.

---

## 2026-12-13 · flowbridge-policy-guard 3.13.0 (gatekeeper_radar 1.8) · video-production-engine 1.5.2
Nguồn: Claude (claude.ai), chat ngày 13/12.
### Thêm
- Đồ họa giải thích cho scene 4 (chuỗi nhân quả) và 5 (được lợi / chịu thiệt); đưa `compose_radar.py` lên repo.
- Số trong tiêu đề, thumbnail phải có trong lời đọc. Prompt: một video một câu chuyện.
- Prompt hình: ảnh theo đúng thứ tự lời đọc, chủ thể giảm không vẽ đường tăng.
- Rút số tiếng mỗi scene (tổng 235-265) theo tốc độ đo được 4,4 tiếng/giây.
### Sửa
- Bỏ từ làm tối hình ở node chuyển sang sheet. Sửa khoảng số tiếng và tên workflow cũ trong tài liệu.
### Lưu ý
- Đã thử bằng dữ liệu giả, chưa chạy thật trên n8n. Cần thêm cột `S4_Overlay`, `S5_Overlay`.

---

## 2026-12-13 · viral-lesson-learner 1.1.0
Nguồn: Claude, chat ngày 13/12 (chưa rõ tài khoản; phiên https://claude.ai/code/session_014FxmuscCqHMzjqYsaHmUEd). Chủ kênh chạy thử workflow tuần và báo dòng Formula có lỗi.
### Thêm
- Workflow viết đọc tab Formula: node mới `3d-3. Sheets: Doc Formula`, nối `3d-1` → `3d-3` → `3d-2`. `3d-2` lấy tối đa 3 khuôn hook nhãn `cong_thuc` của dòng mới nhất (không quá 21 ngày, `canh_bao_luat` trống hoặc `OK`, tự đạt 3 video 3 tác giả), thêm vào mục "tham khảo, không bắt buộc". Không lấy câu ví dụ, kịch bản mẫu, `scene_formula`. Thiếu node `3d-3` thì chạy như cũ.
- `canh_bao_luat` bắt thêm chữ Hán/ngoại ngữ lọt vào (Qwen từng chèn "铺垫" vào `donts`) và từ gần nghĩa từ cấm (`bảo đảm`, `cam đoan`; chỉ cảnh báo, danh sách chuẩn vẫn là gatekeeper).
- 13 phép thử mới (tổng 47).
### Sửa
- Node 7 (công thức tuần) bỏ video không có lời nói: video không tiếng không kiểm chứng được quy tắc về lời thoại nhưng vẫn bị tính vào "công thức" và sinh mẫu hook rỗng. Prompt thêm dòng cấm chữ Hán.
- Node 5, 9 và L10 bỏ ký tự xuống dòng trước khi ghi Sheets (thay bằng ` | `) để hàng không bị kéo cao.
### Lưu ý
- Đã thử bằng dữ liệu giả; chưa chạy thật trên n8n. Dán lại code node 5, 7, 9, L10, `3d-2` và thêm `3d-3`.
- Bản gộp "Phân tích video Tiktok" đang chạy trên n8n của chủ kênh khác bản trong repo (tên cảnh Hook/Answer thay vì HOOK/PRODUCT_INTRO, prompt thiếu luật 11-14 và 18-21 từ của policy-guard, L1 không còn `startsWith /hoc`). Nên thay bằng file trong `assets/` thay vì bản gộp đó.
- Cần thêm tiêu đề `canh_bao_luat` vào hàng 1 tab Formula. Ghi chú trên file JSON sinh lại có UUID node mới (do `build_workflows.py` tạo ngẫu nhiên mỗi lần).

---

## 2026-12-13 · flowbridge-policy-guard 3.12.0 (gatekeeper_radar 1.6)
Nguồn: Claude, chat ngày 13/12. Rà bản thiết kế Video Bible cùng workflow v3.2 đang chạy.
### Sửa
- `stat` kiểm trọn con số, đúng đơn vị %, đúng chiều tăng giảm, và phải có trong lời đọc của scene. Trước đây "-3,2" khớp được với "13,2" trong bài.
- Còn cảnh báo nội dung thì để trống `Approved` (thêm `scripts/radar_to_production_wide.js`).
- Gộp bản 1.5 của PR #24 (chưa Merge).
### Lưu ý
- Đã thử bằng dữ liệu giả; chưa chạy thật trên n8n. Dán lại 2 node Code.
- Kiểm chiều tăng giảm dựa trên từ đứng trước con số trong bài, không hiểu nghĩa.
- Sẽ có nhiều bản tin phải duyệt tay hơn.

---

## 2026-12-09 · flowbridge-policy-guard 3.11.1 (workflow v3.2, gatekeeper_radar 1.5)
Nguồn: Claude Code, chat 09/12. Bản chạy v3.1 (tin định giá VN-Index) gắn sai 8,9 lần, số lạ ở cảnh 7.
### Sửa
- Kiểm bằng code: số mới ở scene 7-8; điều kiện đi kèm số phải có ở hook; "nhất", "kỷ lục" phải có trong tin gốc.
### Lưu ý
- Kiểm theo mẫu chữ, không hiểu nghĩa; vẫn cần đọc lại trước khi đăng.

---

## 2026-12-12 · viral-lesson-learner 1.0.1 · reviewhub-review-script 1.0.1
Nguồn: Claude Code, chat ngày 12/12. Người dùng gửi tab `Formula` thật: 2 dòng cùng ngày 07/12, dòng mới ghi số từ 16–20 và 24–30 cho cảnh 4s và 6s (luật chuẩn là 11–14 và 18–21), có từ cấm "nha" trong kịch bản mẫu.
### Sửa
- `viral-lesson-learner` node W7 (tạo công thức): prompt thêm luật kênh của policy-guard: số từ 11–14 và 18–21, từ cấm, lời thoại chữ thuần, không bịa trải nghiệm, không khuyên bắt chước việc chỉ video nguồn làm được, độ dài mẫu không quá 30 giây.
- Node W9 (ghi Formula) tách thành `scripts/n8n-code/W9-parse-formula.js`: quét từ cấm, chữ số, ký hiệu, độ dài trong phần lời thoại mẫu và ghi kết quả vào cột mới `canh_bao_luat`. Không sửa nội dung.
- Thêm 4 phép thử (34/34 đạt). Dựng lại `assets/n8n-nghien-cuu-viral-tuan.json`.
- `reviewhub-review-script`: bỏ qua số từ và độ dài trong Formula; không dùng dòng có cảnh báo hoặc khung 6 cảnh cũ.
- Đối chiếu với workflow chạy thật `Phân tích video Tiktok` (29 node): đưa 2 chỗ người dùng sửa trực tiếp trên n8n vào repo. `L9` đổi từ HTTP gọi Gemini sang node Chain + `Gemini Chat Model` (model `gemini-3.6-flash`); `L10` đọc được cả đầu ra kiểu `text` (Chain) lẫn `candidates` (HTTP) và báo lỗi rõ hơn. `assets/n8n-hoc-video-viral.json` dựng lại theo đó.
### Lưu ý
- Workflow chạy thật còn khác repo: tên 5 cảnh viết kiểu Hook/Answer/Proof/Price/CTA (repo dùng HOOK, PRODUCT_INTRO, SOCIAL_PROOF, PRICE, CTA theo policy-guard; chỉ là nhãn, không node nào đọc theo tên), không có node Schedule cho nhánh tuần (repo có, thứ Hai 9 giờ), và node `4b` chưa chọn model Qwen. Chưa chạy lại trên n8n thật.
- Thêm cột `canh_bao_luat` vào tab `Formula`. Thay workflow tuần trong n8n bằng file mới, mở lại node `8b` chọn model Qwen và chọn lại tab ở các node Sheets.
- Dòng Formula cũ (khung 6 cảnh dài 105 giây, 8 video) nên xóa tay hoặc bỏ qua. Dòng 10 video vẫn còn số từ sai và từ "nha"; chạy lại workflow tuần để có dòng mới.
- Chưa chạy trên n8n thật: Qwen có thể vẫn viết từ cấm, khi đó cột `canh_bao_luat` sẽ báo.

---

## 2026-12-09 · viral-lesson-learner 1.0.0 · viral-script-research 1.0.0 · reviewhub-review-script 1.0.0 (3 skill mới)
Nguồn: Claude Code, chat ngày 09/12. Người dùng gửi 2 file `.skill`, gói `flowbridge-skills-additions-fixed` và `viral-lesson-learner`; rà và ghép vào bản `main` mới nhất.
### Thêm
- `viral-lesson-learner`: nhánh Telegram `/hoc`, workflow nghiên cứu tuần, 2 node đưa bài học vào bước viết reviewhub; 30 phép thử cho các node Code đều đạt (chạy lại 09/12).
- `viral-script-research`: pattern card, phân biệt công thức (từ 3 video của 3 tác giả) với giả thuyết, bộ lọc theo kênh.
- `reviewhub-review-script`: 12 format, hook A/B, quy tắc trung thực, schema đầu ra khớp mẫu của policy-guard.
### Sửa khi rà (so với file gửi vào)
- `reviewhub-review-script`: chạy thử một kịch bản mẫu qua `gatekeeper.js` v3.7 thì lộ thiếu luật: mỗi visual phải có `@product` và nguyên văn `outfit_lock`, visual cảnh 5 phải có "bottom-left corner of the frame, viewer's left". Đã thêm vào SKILL.md, checklist và schema. Thêm nhóm từ cấm mọi sản phẩm của v3.7 và các từ cấm trong visual.
- Xác nhận trường `meta` thừa không làm gatekeeper báo lỗi (kết quả kiểm giống hệt khi có và không có `meta`).
- `viral-script-research/channels.md`: kênh Radar đã có profile `radar` nên bỏ câu "chưa có spec"; podcast trỏ về `podcast-idea-engine`.
- Thêm `version` vào frontmatter hai skill còn thiếu.
- Không ghi đè `README.md` và `CHANGELOG.md` bằng bản trong gói (bản đó cũ hơn `main`): chỉ thêm 3 dòng và mục này. Cập nhật `CLAUDE.md` thành 11 skill.
### Lưu ý
- Chưa chạy trên n8n thật: đọc link rút gọn TikTok, tên trường và tùy chọn phụ đề của 2 actor Apify, chi phí trong hạn mức $5 của Apify, tên model Qwen ở node `4b` và `8b`, khớp ngành ở `3d-2`.
- Cần thêm cột còn thiếu vào tab `Video Analysis` (xem `viral-lesson-learner/references/sheet_columns.md`) trước khi chạy.
- Ba file workflow JSON có ID Google Sheet thật của chủ kênh (repo đang công khai); nếu file Sheet bật chia sẻ bằng link thì nên tắt hoặc đổi ID.
- `reviewhub-review-script` và `viral-script-research` chưa được nối vào workflow n8n nào; dùng trong phiên Claude.

---

## 2026-12-09 · flowbridge-policy-guard 3.11.0 · video-production-engine 1.5.1 · viral-hook-architect 2.3.5 · radar-voice-director 1.1.2
Nguồn: bản vá 5 và workflow v2.9 làm ở claude.ai (09/12), ghép bằng Claude Code (09/12).
### Sửa
- Phần Radar lấy theo bản vá 5, thay bản v2.9 của Claude Code (08/12): bản tin 280-320 tiếng, kỹ thuật viết kim tự tháp ngược, hình theo nghĩa đen.
- `gatekeeper_radar.js` 1.4: thêm kiểm dễ hiểu bằng code (số ở câu mở, nguồn dự báo, tối đa 3 số, thuật ngữ).
### Lưu ý
- Không thêm lượt gọi AI cố định. Chưa chạy thật v3.1.

---

## 2026-12-08 · flowbridge-policy-guard 3.10.0 · video-production-engine 1.5.0 · viral-hook-architect 2.3.4 · radar-voice-director 1.1.1
Nguồn: Claude Code, chat ngày 08/12. Người dùng phản ánh hình Radar không dính tin và lời đọc lan man, không mở không kết.
### Sửa
- News Editor và Content Factory: viết theo một câu hỏi, một luận điểm, có mở và kết, các scene nối ý.
- Đạo diễn hình ảnh: hình đúng thứ lời đọc nói, bảng tra theo chủ đề, cho phép bảng điện, biểu đồ, biểu tượng Bitcoin; bỏ ẩn dụ và motif; người tối thiểu 5/13.
- `gatekeeper_radar.js` v1.3: câu phong cách không còn cấm mọi logo. Workflow v2.9 cảnh báo shot không bám lời đọc.
### Lưu ý
- Chưa chạy thật với LLM và Flow. Chữ số trên bảng điện do AI vẽ có thể méo.

---

## 2026-12-08 · đưa hồ sơ kênh Radar Tài Chính lên repo
Nguồn: Claude Code, chat ngày 08/12. Người dùng gửi 4 bản vá làm ở claude.ai và workflow Radar v2.8.
### Sửa
- Ghép 4 bản vá (4 mục Radar bên dưới) với bản `main` đã có podcast 1.3.0; giữ cả hai phần. `video-production-engine` chốt 1.4.2.
- Tài liệu Radar ghi workflow tham chiếu là v2.8. Code node "Parse + chuẩn bị script TTS" của v2.8 khớp `gatekeeper_radar.js` v1.2, chỉ khác địa chỉ máy chủ (trên repo để `TTS_HOST`, `RENDER_HOST`).
- Bỏ file tạm `__pycache__` lọt vào bản vá 2.

---

## 2026-12-08 · podcast-idea-engine 1.3.0 · video-production-engine 1.4.1
Nguồn: Claude, chat ngày 08/12. Người dùng cho biết workflow n8n podcast được sửa trực tiếp sau nhiều lần chạy thật còn skill xây sau, hai nơi chưa đồng bộ; yêu cầu lấy cái hay của skill nâng prompt workflow, rồi dựng tầng riêng cho podcast trong skill.
### Thêm
- `podcast-idea-engine/references/podcast_craft.md`: tiêu chuẩn nội dung podcast rút từ prompt đã chạy thật (chuỗi logic ý, kim chỉ nam ngầm, phản biện và verdict, kịch bản 4 phần, chống nhàm, chống trùng chữ và nghĩa, lời đọc không có).
- `podcast-idea-engine/references/workflow_prompt_map.md`: bảng node n8n ↔ mục skill, quy trình nâng cấp mỗi ngày, sổ nâng cấp, `prompt_version` (podcast-prompts 1.0).
- `video-production-engine/channels/healing-podcast.md`: mục "Thế giới hình ảnh của tập" (anchor_object, space, light, state_axis, outfit_lock, một hành động mỗi cảnh, chuỗi start_state và end_state).
### Lưu ý
- Cùng ngày, workflow n8n được nâng prompt (khuôn cấm, thử người lạ, so trùng nghĩa với 14 ý gần nhất, hook hợp kênh, lời đọc không có) và bỏ ép nhân vật mọi cảnh; người dùng dán bản workflow mới vào n8n.
- Số từ và từ cấm vẫn chỉ có nguồn chuẩn ở `flowbridge-policy-guard`.

---

## 2026-12-08 · flowbridge-policy-guard 3.9.1 · video-production-engine 1.4.2
Nguồn: Claude (claude.ai), chat ngày 08/12 (kênh Radar Tài Chính, bản tin 10:14 sáng, hình không bám tin, thiếu người, ngả tím và tối)
### Sửa
- `flowbridge-policy-guard/scripts/gatekeeper_radar.js` v1.2: `STYLE_BIBLE` đổi từ "deep navy blue and cyan" cố định sang sắc thái theo `thayDoiNhanDinh` (bullish, bearish, neutral), sáng và rõ nét hơn; nối câu prompt bằng dấu chấm trước phần phong cách.
- `references/radar.md`: prompt "Viết prompt hình" viết lại để bám chủ thể thật của tin ở Việt Nam, bắt buộc có người vô danh (6/13 shot), 3 shot cảnh đông, hình ẩn dụ tối đa 4 shot kèm chủ thể thật, motif tối đa 3 shot và bỏ đồng hồ cát. Luật hình trong Content Factory (prompt nháp) đổi theo. Thêm mục "Hình ảnh (v1.2)".
- `video-production-engine/channels/radar-tai-chinh.md`: bản sắc hình, khóa nhất quán và thư viện `rd-*` theo luật mới.
### Lưu ý
- Chưa kiểm chứng bằng hình thật: bảng màu mới và luật có người cần chạy thử cùng một bản tin rồi so sánh trước khi coi là xong.
- Bản tin 10:14 có 3/13 shot (scene 4 và 8) dùng prompt nháp của Content Factory thay vì prompt đạo diễn; nguyên nhân chưa rõ, xem `promptWarnings` trong node "Kiểm tra prompt hình".
- Workflow Radar v2.8 (file riêng) nạp `promptWarnings` cảnh báo khi dưới 4/13 shot có người.

---

## 2026-12-08 · flowbridge-policy-guard 3.9.0 · video-production-engine 1.4.1 · viral-hook-architect 2.3.3
Nguồn: Claude (claude.ai), chat ngày 08/12 (kênh Radar Tài Chính, workflow v2.6c nâng lên v2.7)
### Thêm
- `flowbridge-policy-guard`: profile kênh `radar` (alias `radar-tai-chinh`). Thêm `scripts/gatekeeper_radar.js` (v1.1, lấy từ node "Parse + chuẩn bị script TTS" của workflow, địa chỉ máy chủ thay bằng `TTS_HOST`, `RENDER_HOST`) và `references/radar.md` (bảng 8 scene, luật số liệu, schema, 4 system prompt, nối node, gotchas).
- Gatekeeper Radar: cấu hình theo từng giọng (`CONFIG.voices.<giọng>`: `id`, `readsDigits`, `rate`). Giọng `custom_nam_taichinh` được viết số kiểu Việt (`1,25%`, `1.280`), mọi số trong lời đọc được đối chiếu với bài gốc và dữ liệu thị trường; số âm, năm, khoảng, ngày, thập phân dấu chấm, `$ + / =` bị chặn. Số tiếng đếm theo số tiếng đọc. `estDurationSec` tính theo tốc độ của giọng (trước đây cố định 3,4 tiếng/giây).
- Thêm từ cấm khẳng định tuyệt đối và lời khuyên đầu tư theo `evidence-content-engine/references/compliance_profiles.md` (mục tài chính).
- `video-production-engine`: hồ sơ kênh `channels/radar-tai-chinh.md` (cấu trúc 8 scene, bản sắc, luật nội dung tài chính, thư viện `format_id` đề xuất `rd-*`). Bảng ở `channels/README.md` đổi trạng thái; không còn kênh "Chưa kích hoạt".
- `viral-hook-architect`: dòng `radar-tai-chinh` và mục 4 trong `references/channel_hook_rules.md`.
### Sửa
- Workflow Radar v2.7 (file riêng, không nằm trong repo): sửa tên node thiếu đuôi ` [RADAR]` khiến số liệu Bitcoin và vàng bị bỏ im lặng; gọi gold-api bằng tên miền thay cho IP và bỏ `allowUnauthorizedCerts`; ô `Approved` chỉ tự điền khi tải được bài gốc; prompt Content Factory và Sửa bản tin theo luật chữ số; bỏ `pinData`.
- `CLAUDE.md`: ghi đúng 8 skill, thêm `radar-voice-director`.
### Lưu ý
- Skill khác trong repo đã rà cho kênh Radar: dùng được `evidence-content-engine` (hồ sơ tài chính, luật `INSUFFICIENT_EVIDENCE`, mốc thời gian số liệu, ma trận góc), `viral-hook-architect` (luật hook, kiểm tra trung thực), `video-production-engine` (hồ sơ kênh, `format_id`, đếm từ theo tiếng đọc), `content-planner-engine` (cân đối nhóm chủ đề theo tuần, chưa nối vào workflow). Không áp dụng: `podcast-idea-engine`, `tiktok-shop-win-products`.
- `format_id` của Radar chưa nối vào workflow: cần thêm cột `format_id` vào tab Script của Sheet và truyền `recent_formats` vào bước đạo diễn hình ảnh.
- Giọng `custom_co_tai_chinh` chưa đo tốc độ và chưa kiểm tra chữ số (đang giữ mức cũ 3,4 tiếng/giây, `readsDigits: false`).
- Dạng số chưa thử với giọng `custom_nam_taichinh` (âm, năm, khoảng, ngày, `$`, `S&P 500`, số rất lớn) vẫn phải viết bằng chữ cho tới khi có kết quả nghe thử.

---

## 2026-12-08 · radar-voice-director 1.1
Nguồn: Claude (claude.ai), chat ngày 08/12 (kênh Radar Tài Chính, giọng `custom_nam_taichinh`)
### Thêm
- `references/voice_registry.md`: mục "Khả năng từng giọng" (đọc chữ số, tốc độ riêng của từng voice ID). `custom_nam_taichinh` được chủ kênh xác nhận đọc đúng chữ số kiểu Việt (`1,25%`, `1.280`, `18.500 tỷ`); liệt kê các dạng chưa thử.
- `references/script_prosody_rules.md`: mục "Số liệu: viết bằng chữ hay chữ số" tra theo voice ID.
- `scripts/voice_qa.py`: quy đổi chữ số sang số tiếng đọc ước tính để tính tốc độ, thay cho cảnh báo "còn chữ số". Chạy thử trên mẫu 8 giây của `custom_nam_taichinh`: 36 tiếng, khoảng 5,2 tiếng/giây khi đang đọc.
### Sửa
- Ghi rõ mức 3,3-3,5 tiếng/giây trong tài liệu Radar cũ thuộc giọng khác, không áp dụng cho `custom_nam_taichinh` (khoảng 5,2-5,4). Bản tin 190-230 tiếng đọc xong trong khoảng 36-45 giây, không phải 60 giây.
### Lưu ý
- Chưa đổi workflow: node "Parse + chuẩn bị script TTS" vẫn chặn chữ số trong lời đọc. Muốn dùng chữ số cho `custom_nam_taichinh` thì sửa node theo cờ `reads_digits`, đồng thời đối chiếu số trong lời đọc với bài gốc.
- Quy đổi số tiếng của `voice_qa.py` là ước tính (đúng với các số thử: 1.280, 18.500, 320, 2026), chưa kiểm với số lạ.

---

## 2026-12-06 · radar-voice-director 1.0
Nguồn: Claude (claude.ai), chat ngày 06/12 (kênh Radar Tài Chính, clone giọng `custom_nam_taichinh`)
### Thêm
- Skill mới `radar-voice-director`: brief giọng nam chuyên gia tài chính 38-48 tuổi, luật viết lời đọc để ra nhịp nghỉ và chỗ nhấn, sổ giọng clone, danh sách kiểm tra giọng.
- `scripts/voice_qa.py`: đo file WAV (âm lượng, đỉnh, quãng lặng, tốc độ đọc theo số tiếng). Đã chạy thử trên 2 file giọng thật, không báo lỗi.
### Lưu ý
- Skill không đặt số cảnh hay khoảng số từ. Kênh Radar chưa có trong `flowbridge-policy-guard`; khoảng số từ 8 scene của Radar hiện nằm trong node "Parse + chuẩn bị script TTS" của workflow n8n. Cần quyết định riêng nếu muốn đưa Radar vào policy-guard.
- Ngưỡng trong `voice_qa.py` là mặc định khởi điểm, chưa chuẩn hóa theo bản tin thật. Giả định "VieNeu-TTS ngắt nghỉ theo dấu chấm, dấu phẩy" chưa được kiểm chứng bằng nghe thử.
- Chưa có người nghe xác nhận giọng `custom_nam_taichinh` đạt brief về chất giọng.

---

## 2026-12-07 · video-production-engine 1.4.0 · viral-hook-architect 2.3.2 · evidence-content-engine 1.2.1 · content-planner-engine 1.1.1 · flowbridge-policy-guard 3.8.1 · tiktok-shop-win-products 1.2.1
Nguồn: Claude, chat ngày 07/12. Ghép công việc rà logic ngày 06/12 (bản zip `flowbridge-skills-1206`, làm trên bản `main` cũ) vào `main` hiện tại, giữ nguyên phần podcast và reviewhub đã Merge sau đó. Số phiên bản đánh lại theo `main` (bản zip ghi 1.5.0 cho video-production-engine).
### Thêm
- `video-production-engine`: chia 3 tầng. Lõi dùng chung (`references/`, thêm `word_counting.md`), nhân vật (`characters/co-nam-review.md`), hồ sơ từng kênh (`channels/*.md`, bảng tra và luật nạp ở `channels/README.md`). Chỉ nạp đúng một file kênh theo `channel_id`; thiếu hoặc lạ thì dừng và hỏi. `channels/radar-tai-chinh.md` giữ chỗ, chưa kích hoạt.
- Thư viện kiểu hình `format_id` mỗi kênh (vua-nam 7, tiktok-shop-affiliate 7, healing-podcast 6) và bước 2.5 chống nhàm: không trùng `recent_formats`, khác video gần nhất ít nhất 2 trong 4 yếu tố. Đầu vào tùy chọn `recent_formats`, đầu ra `meta.format_id` (không bắt buộc, policy-guard bỏ qua).
- `video-production-engine` nhận gói `HOOK_READY` của `viral-hook-architect`; thứ tự ưu tiên Scene 1: luật kênh, `selected_hook`, `format_id`, bảng góc hình. `channel_id` đi xuyên chuỗi (`calendar_schema.md`, `output_schema.md`).
### Sửa
- Xóa `references/channel_profiles.md`; số cảnh, số từ và đạo diễn hình ảnh reviewhub (Master Prompt 3.2) chuyển nguyên sang `channels/*.md`. Luật podcast cảnh 1 không ép host (PR #17) giữ nguyên trong `channels/healing-podcast.md`.
- `co-nam-review` không còn là kênh: bỏ khỏi bảng luật hook, ma trận công thức, README của `viral-hook-architect`; gặp `channel_id` này thì dừng và hỏi.
- Đổi ví dụ hãm trà, nước sôi, nhiệt kế sang chủ đề màu sắc quả thể ở mọi schema và ví dụ hook; nguồn trích mẫu để chỗ trống `[Tên tạp chí] ([năm])`. `visual_hook_cue` chỉ mô tả ý hình.
- `flowbridge-policy-guard/SKILL.md`: ghi chú `conam_review` là profile cũ. `tiktok-shop-win-products`: gọi đúng "reviewhub với nhân vật Cô Nấm Review". `CLAUDE.md`: ghi đúng 7 skill, trỏ sang `channels/*.md`.
### Lưu ý
- Giữ nguyên số trần thumbnail của `main` (4–6 từ; reviewhub và podcast 4–5), không lấy 3–6 và 3–5 của bản zip. Khoảng số từ các kênh đã đối chiếu khớp với `main` trước khi ghép.
- Chưa sửa `gatekeeper.js` (profile `conam_review`, `outfit_lock` mọi cảnh, `@product`): chờ đối chiếu workflow n8n. JSON đầu ra không đổi.
- Workflow n8n cần lưu `format_id` mỗi video và truyền `recent_formats` vào skill thì bước chống lặp mới có dữ liệu. Workflow reviewhub đang chạy dùng Master Prompt và Node 3b, không qua skill này.
- `radar-tai-chinh` cần thêm profile vào `flowbridge-policy-guard` trước khi dùng.

---

## 2026-12-07 · Nhánh podcast: content-planner-engine 1.1, evidence-content-engine 1.2, podcast-idea-engine 1.2.0, video-production-engine 1.3.1, viral-hook-architect 2.3.1
Nguồn: Claude, chat ngày 07/12. Người dùng muốn hai skill planner và evidence có nhánh riêng cho Podcast chữa lành, và cảnh 1 không ép phải có host.

### Thêm
- `content-planner-engine/references/podcast_profile.md`: bỏ phễu bán hàng, lịch 7 ngày theo nhóm áp lực (khoảng 5 ý từ tín hiệu, tối đa 2 ý bền), không nhóm nào liền nhau.
- `evidence-content-engine/references/podcast_evidence.md`: nguồn cho tín hiệu áp lực (2 tên miền, nên có nguồn trong 45 ngày), Fact-Box rút gọn, điều lời đọc không được có, thẻ sách là Tầng 3.
- `podcast-idea-engine/references/n8n_tin_hieu.md`: cách tab TIN_HIEU nối vào workflow n8n v6.
- SKILL.md của hai skill trên trỏ tới nhánh podcast.

### Sửa
- `video-production-engine/references/channel_profiles.md`: Luật Scene 1 của podcast không ép host, tuỳ chủ đề; bỏ luật cấm lộ mặt ở cảnh 1 đến 3 (người dùng yêu cầu 07/12), mặt và tay hiện hay không tuỳ câu chuyện.
- `viral-hook-architect/references/channel_hook_rules.md`: dòng healing-podcast ghi "hình tuỳ chủ đề, không ép host".

### Lưu ý
- Không đổi con số nào trong `flowbridge-policy-guard`, nên không cần dán lại `gatekeeper.js`.
- Workflow n8n v6 (đã nối tab TIN_HIEU) gửi riêng qua chat, không nằm trong repo. Người dùng nhập file vào n8n, kiểm credential rồi chạy thử tay trước khi bật Active.
- Việc tìm tín hiệu mới mỗi ngày vẫn làm trong phiên Claude, n8n chưa tự gọi.
- Workflow v6: câu lệnh `Viết hình cảnh [CANH]` bỏ hai câu cấm lộ mặt ở scene 1 đến 3, node `Kiểm tra hình [CANH]` bỏ lỗi nặng tương ứng. Người dùng cần nhập lại workflow.
- Việc nhắc tên sách trong lời đọc vẫn đang bị cấm; chưa đổi.

---

## 2026-12-07 · flowbridge-policy-guard 3.8 · viral-hook-architect 2.3 · video-production-engine 1.3
Nguồn: Claude, chat ngày 07/12 — nâng hook, hình ảnh và lời thoại kênh reviewhub
### Thêm
- Chọn 1 trong 3 hook; khóa bối cảnh; phân cỡ cảnh; mỗi cảnh một hành động; tiếng động mở đầu.
- Hai góc hook: người kỹ tính soi trước, khoe thành quả trước. Câu mẫu theo nhóm hàng.
### Sửa
- Tránh 3 góc hook gần nhất (trước là 4, dễ lặp ngay). Bỏ lời kêu gọi ngụ ý đã dùng thử hoặc có ưu đãi.
### Lưu ý
- Cập nhật n8n: node 3b và node LLM Chain - Master Prompt. JSON đầu ra và gatekeeper không đổi.

## 2026-12-07 · flowbridge-policy-guard 3.7
Nguồn: Claude, chat ngày 07/12 — chủ kênh chốt chặn hết vì luật TikTok nghiêm
### Sửa
- `gatekeeper.js`: `tuyệt đối`, `an toàn tuyệt đối`, `diệt khuẩn`, `thay thế thuốc`, `khỏi bệnh`, `thuốc` bị chặn với mọi sản phẩm, không chỉ nhóm nhạy cảm.
### Lưu ý
- Dán lại `gatekeeper.js` vào node Parse trên n8n.
- Sản phẩm có chữ `thuốc` trong tên (ví dụ hộp đựng thuốc) phải viết lời thoại tránh chữ này.

## 2026-12-07 · flowbridge-policy-guard 3.6.1 · viral-hook-architect 2.2.2 · video-production-engine 1.2.2
Nguồn: Claude, chat ngày 07/12 (rà soát skill với file xuất workflow reviewhub)
### Sửa
- Node 3b trong `n8n-templates.md`: xuất thêm `social_mandate` để prompt sửa lỗi giữ được chỉ đạo Scene 3.
- Tiêu đề thumbnail: tối thiểu 4 từ (trước ghi 3), khớp mức gatekeeper đang chặn (4 đến 8 từ).
- `flowbridge-policy-guard/SKILL.md`: bỏ tên `PAIN_POINTS_BY_CAT` không còn trong code.
### Lưu ý
- Trên n8n: thêm `social_mandate,` vào node 3b; node Parse dán `gatekeeper.js` v3.6.
- Còn mở: JSON đầu ra của `video-production-engine` chưa có `config` và `thumbnail` mà gatekeeper đòi, nên chưa nối thẳng được.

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

---

## 2026-12-07 · flowbridge-policy-guard 3.6
Nguồn: Claude, chat ngày 06/12 đến 07/12 (đối chiếu workflow đang chạy kênh reviewhub / Cô Nấm Review với git)
### Thêm
- `references/reviewhub-workflow.md`: sơ đồ và mô tả 11 node của workflow reviewhub chưa có trong git (lịch 5h30, lọc dòng, kiểm tra dữ liệu, repair từ Sheet, dựng hàng PRODUCTION_WIDE, ghi Sheet), kèm model đang dùng.
- `gatekeeper.js` (v3.6): chặn ký hiệu `& / + * @ # - – — _ = < > | ~ ^`, dấu ngoặc và emoji trong lời thoại (trước đây prompt cấm nhưng code không kiểm). Dấu chấm, phẩy, hỏi, than vẫn được. Repair prompt có thêm quy tắc sửa lỗi này.
### Sửa
- `gatekeeper.js`: kênh reviewhub bắt buộc có `thumbnail.smart_text_display` (giống bản đang chạy v3.1.1; v3.5 lỡ cho qua và lấy `smart_text` thay).
- `SKILL.md`: sửa chỗ ghi gatekeeper là v3.3 thành v3.6.
### Đối chiếu (không cần sửa)
- Master Prompt, Repair Prompt và Node 3b (v2.7) trên n8n giống hệt bản trong `n8n-templates.md`.
### Lưu ý
- n8n đang chạy node Parse v3.1.1. Sau khi Merge, dán `scripts/gatekeeper.js` (v3.6) vào node **Code: Parse va kiem tra - reviewhub**. Node ghi Sheet chỉ lấy 10 cột cố định nên trường mới không gây lỗi.
- Từ bản này lời thoại có gạch ngang (ví dụ `coóc-đi-xép`) bị báo lỗi và đưa vào repair, phiên âm phải viết cách bằng khoảng trắng. Quy tắc ký hiệu áp dụng cho cả 4 kênh; kênh healing_podcast nên chạy thử một lượt trước khi dán vào workflow podcast.
- Workflow reviewhub để `AUTO_APPROVE = true` là **chủ ý thiết kế**: policy guard ép đúng cấu trúc đầu ra và node kiểm duyệt chặn theo ngưỡng số từ (tối đa N+1), nên prompt qua được là tự render, không cần duyệt tay. Đã ghi lý do này vào `references/reviewhub-workflow.md`.
- Model đang dùng (`gemini-4-hydrogen` cho Master Prompt, `gemini-3.5-flash-lite` cho Repair) là chủ ý: ban đầu dùng model mới nhất cho chất lượng nhưng khi test hay quá tải và hết quota nên đã đổi. Đã ghi vào `references/reviewhub-workflow.md`.

## 2026-12-06 · tiktok-shop-win-products 1.2.0
Nguồn: Claude, chat ngày 06/12 (cô nấm review, kênh reviewhub)
### Thêm
- Node "Chấm điểm top ngày" trong workflow snapshot: tự chấm điểm mỗi sáng, báo top lên Telegram, ghi tab `san_pham_tiem_nang` (cột mới `diem`, `nguon`).
- `references/main-workflow-integration.md`: sửa bộ lọc node 3 (so khớp nguyên từ) và cách để node 5 đọc tab tiềm năng.
- `apify-actors.md`: actor `cunning_soil` đã kiểm chứng khớp trang TikTok Shop thật ở VN; ghi nhận `lentic_clockss` bị FAILED.
### Sửa
- Workflow snapshot làm tròn `commissionAmount` (số nguyên) và `commissionRate` (4 số lẻ) để Sheet tiếng Việt không đọc sai số thập phân (gộp lại từ PR #11 chưa merge).
- Ghi nhận kết quả kiểm chứng feed AccessTrade: đa số khớp thật, một sản phẩm lệch.
### Lưu ý
- Tab `san_pham_tiem_nang` cần thêm 2 cột cuối: `diem`, `nguon`. Đặt Google Sheet sang khu vực Hoa Kỳ.
- Chấm điểm 1 mốc chỉ là sơ bộ. Chưa thử `main-workflow-integration.md` trên workflow thật.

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
