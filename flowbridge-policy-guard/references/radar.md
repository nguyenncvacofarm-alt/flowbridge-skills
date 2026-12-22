# Kênh `radar` (Radar Tài Chính): hồ sơ trong policy-guard

Đọc file này khi viết, kiểm tra hoặc sửa bản tin Radar, hoặc khi dựng/sửa các node n8n của kênh. Script kiểm tra: `scripts/gatekeeper_radar.js` (v2.1.0). Workflow tham chiếu: "Radar Tài Chính - Pipeline chính" bản v3.9. Giọng đọc và sổ giọng: skill `radar-voice-director`.

> Nguồn chuẩn cho cấu trúc 8 scene và khoảng số tiếng của Radar là **file này và `scripts/gatekeeper_radar.js`**. `video-production-engine/channels/radar-tai-chinh.md` chép lại các số này.

## Bản v3.9 (gộp) / gatekeeper 2.1.0 (đọc mục này trước, nó thắng các mục cũ bên dưới nếu lệch)
Code `gatekeeper_radar.js` và `radar_to_production_wide.js` trong repo là bản đang chạy ở pipeline v3.9. Các mục dưới đây viết cho bản 8 scene cố định (v1.x) vẫn đúng về khoảng số tiếng và luật viết, nhưng khác ở các điểm sau:
- **4 đến 8 scene.** Luôn có `hook`, `data`, `mechanism`, `takeaway`; `context`, `explain`, `impact`, `angle` chỉ khi tin gốc có chất liệu. Thứ tự cố định, không lặp. `id` của scene = vị trí cột `S#` theo role (takeaway luôn là S8), scene bỏ qua thì cột để trống; scene CTA là scene thứ 9.
- **News Editor chỉ lập đề cương** (dữ kiện, người cần nghe, câu hỏi của họ, thông điệp, mạch kể), không viết bài. Tin không đủ chất liệu thì trả `BỎ TIN: <lý do>` và gatekeeper dừng cả luồng.
- **Hai vòng sửa, hai cách.** Gatekeeper tự sửa tối đa 2 lần; bước duyệt cuối sửa lời đọc tối đa 1 lần (đếm bằng `fix_script_n`, Parse trừ số này khỏi `$runIndex`) và vá hình tối đa 2 vòng (`fix_visual_n`). Lỗi hình chỉ thay đúng shot bị chê; vá hỏng thì giữ bản cũ.
- **Bước duyệt chỉ ra đúng đoạn sai** (`doan_sai`, trích nguyên văn). Đoạn không có thật trong lời đọc hoặc prompt thì bị bỏ. Thêm kiểm bằng code: dựng họp báo/bục phát biểu mà lời lời đọc không nhắc, vẽ số bậc cụ thể khi lời đọc nói "chưa rõ", thiếu `event`. Code ở `scripts/radar_chot_duyet.js`.
- **Sửa lỗi chỉ trả phần đổi** (`{"scenes":[{"role":...,"voiceover":...}]}`); code ghép vào bản trước (`base_json`). Prompt "Sửa bản tin" nằm trong workflow, không phải bản ở mục 6.
- **Nhãn** `narrativeAngle` / `thayDoiNhanDinh` được chuẩn hóa (không phân biệt hoa thường, dấu; chép cả mẫu "a hoặc b hoặc c" thì dùng mặc định `question` / `neutral` và ghi `scriptWarnings`), không bao giờ làm hỏng bản tin.
- **Bước duyệt cuối bằng AI** (`Đề bài duyệt` → `LLM Chain - Duyệt bản tin` → `Chốt duyệt`): lỗi lời đọc gọi sửa một lần; lỗi hình chỉ viết lại scene bị chê; còn lỗi thì `Approved` để trống và lý do ghi vào cột `Notes`.
- **Workflow render** phải bỏ qua scene trống của bản tin dưới 8 scene (dòng sửa trong node `Chọn tập & cảnh`, đã có trong `assets/n8n-radar-render.json`).
- Ba node LLM đang dùng model Gemini (`gemini-4-hydrogen`, `gemini-3.6-flash`) và `Chọn tin hot` dùng Qwen; ghi theo workflow, kiểm lại tên model khi Google đổi.

## Lịch sử bản workflow Radar (đặt tên v3.9.N, N tăng dần, ghi trong tên workflow và ghi chú vàng trên canvas)
| Workflow | Gatekeeper | Nội dung chính |
|---|---|---|
| v3.9.0 | 2.1.0 | Gộp 2 bản v3.9 (sửa theo phần đổi + vá cục bộ) |
| v3.9.1 | 2.1.0 | Sửa bước duyệt: AI trả `[]` không còn bị coi là lỗi |
| v3.9.2 | 2.1.0 | Chặn sớm: bài gốc quá ngắn hoặc BỎ TIN thì dừng trước khi tốn AI |
| v3.9.3 | 2.1.0 | Chọn tin: tải thử, chỉ giữ tin đủ dài trước khi nhờ AI chọn |
| v3.9.4 | 2.2.0 | Không vứt bản tin: tự bù prompt hình, hết lượt sửa vẫn giao bản nháp cần duyệt tay |
| v3.9.5 | 2.2.1 | Giọng nam đọc chữ số: cấm viết "phẩy", "phần trăm" bằng chữ; lệnh sửa nhắm giữa khoảng |
| v3.9.6 | 2.3.0 | Mọi số viết bằng chữ số (âm, khoảng, năm, ngày, S&P 500); tự thêm dấu phẩy sau cụm thời gian |
| v3.9.7 | 2.3.1 | Ngày (18/12) và năm (2027) không tính vào giới hạn 3 con số mỗi cảnh; Notes ghi đủ lý do chưa duyệt (lời đọc lẫn hình) |
| v3.9.8 | 2.3.2 | "mười tỷ" viết bằng chữ bị bắt (phải 10 tỷ); nguồn nêu ở cảnh 1-3 là đủ; lượt sửa cuối lệch 1-3 tiếng thì chấp nhận kèm cảnh báo, không chặn duyệt |
| v3.9.9 | 2.3.3 | Bản sửa của bước duyệt không đạt luật cứng (1 câu, lệch số tiếng) thì giữ lời đọc cũ; lệnh sửa của bước duyệt có ràng buộc ≥2 câu và số tiếng; số làm tròn (gần 1,5 tỷ và 1,49 tỷ) không bị báo "không giải thích lại" |
| v3.9.10 | 2.4.0 | Dọn prompt tự mâu thuẫn (Content Factory và Sửa bản tin còn câu cũ "số âm, năm, ngày viết bằng chữ" và "thêm đúng chừng đó tiếng"); thêm `word_draft` theo skill; lệnh sửa ghi số tiếng của từng con số; năm và ngày không tính là số mới |
| v3.9.11 | 2.5.0 | Cảnh tùy chọn (context/explain/impact/angle) bị bước duyệt chê mà sửa không đạt luật cứng thì code bỏ hẳn cảnh đó; Notes tách `LÝ DO CHƯA DUYỆT` (chặn) và `LƯU Ý NHẸ (không chặn)` |
| v3.9.12 | 2.6.0 | Bảng đếm tiếng của số in từ code vào prompt (AI và code đếm giống nhau; `S&P 500`, `VN30` đếm đủ); luật làm video kém đẹp hạ thành lưu ý nhẹ (nhiều số, thuật ngữ, số nêu ở cảnh 1 hoặc 7-8, cảnh 1 câu, lệch dưới 6 tiếng ở lượt cuối); prompt hình quá 35 từ code tự rút; nhật ký sửa số tiếng |
| v3.9.13 | 2.6.1 | Bản sửa của bước duyệt cho cảnh bắt buộc chỉ cần đúng khoảng số tiếng (1 câu vẫn được nhận, không câu quá 30 tiếng), không bị giữ lời cũ sai sự thật; sau bước duyệt lỗi kiểu dáng không quay lại vòng sửa |
| v3.9.14 | 2.6.1 | Prompt Content Factory: mốc thời gian chỉ nêu một lần ở hook, không lặp cuối câu ở các cảnh sau (không đổi code) |
| v3.9.15 | 2.7.0 | Lượt sửa chỉ ghép đúng các cảnh có trong danh sách lỗi (AI trả thêm cảnh khác thì code bỏ); lệnh sửa cảnh thừa tiếng có nhiều số thì dặn bỏ bớt con số |
| v3.9.16 | 2.7.0 | Code tính sẵn số tiếng đọc của mọi con số trong bài gốc và số liệu thị trường (`numTable`), đưa vào prompt Content Factory; AI chỉ đếm từ thường rồi cộng số tiếng đã cho (giống cách reviewhub không phải đổi số) |
| v3.9.17 | 2.8.0 | Ngày đầy đủ 19/12/2026 code tự đổi thành 19/12 (bỏ năm); lỗi dạng "Scene N:" không có tên vai trò cũng được tính vào danh sách cảnh được phép sửa |

Muốn biết đang chạy bản nào: xem tên workflow trong n8n và dòng đầu của code node Parse (`Radar Gatekeeper (v2.8.0 = dung cho workflow v3.9.17)`). Mỗi lần giao file workflow mới phải tăng N, ghi vào bảng này.

## Mục lục
1. Đặc điểm kênh
2. Cấu trúc 8 scene
3. Số liệu và chữ số trong lời đọc
4. Schema JSON mà LLM phải trả về
5. System prompt "Content Factory"
6. System prompt "Sửa bản tin"
7. System prompt "News Editor" và "Viết prompt hình"
8. Nối node n8n
9. Chỗ được phép chỉnh
10. Gotchas

## 1. Đặc điểm kênh
- Bản tin tài chính hằng ngày, giọng nam chuyên gia phân tích, điềm đạm, từng trải, không mỉa mai. Giọng đọc do VieNeu-TTS đọc riêng từng scene (không do Flow).
- Google Flow chỉ render hình. Hạn mức miễn phí 50 credit mỗi ngày, mỗi clip video Veo Lite khoảng 10 credit, ảnh miễn phí. Vì vậy mỗi bản tin có 3 scene video, còn lại là ảnh. Scene CTA cuối là thẻ kết dựng bằng ffmpeg, không tốn credit.
- Số tiếng mỗi scene theo bản tin, không theo độ dài clip, vì giọng đọc tách khỏi clip.
- **Tốc độ đọc phụ thuộc giọng.** Với `custom_nam_taichinh`: khoảng 4,4 tiếng/giây đo trên cả video (13/12), nên bản tin 235-265 tiếng dài khoảng 55-62 giây (chưa tính thẻ CTA). Scene video tối đa 36 tiếng vì clip Veo dài 8 giây. Số này đặt trong `CONFIG.voices.<giọng>.rate` và dùng để ước tính `estDurationSec`. Không lấy tốc độ của giọng khác.

## Kỹ thuật viết bản tin (v1.3)
Bản tin phải có đầu, có giữa, có cuối và người chưa đọc tin gốc nghe một lần vẫn hiểu. Gốc rễ là kỹ thuật viết tin phân tích tài chính theo kim tự tháp ngược: **News Editor** viết bài 450-600 từ gồm 9 phần (đoạn dẫn trả lời ai làm gì, bao nhiêu, khi nào, vì sao đáng quan tâm; bối cảnh; số liệu kèm mốc so sánh và nguồn; vì sao; ai được ai mất; tác động; hai kịch bản; điều chưa rõ; kết), rồi **Content Factory** chia thành 8 scene đúng vai:

| Scene | Vai |
|---|---|
| hook | Đoạn dẫn: ai làm gì, con số chính, vì sao cần quan tâm |
| context | Bối cảnh, giải thích thuật ngữ chính bằng một câu đời thường |
| data | Số liệu kèm mốc so sánh và nguồn công bố |
| mechanism | Vì sao: chuỗi nhân quả A dẫn B dẫn C |
| explain | Ai được, ai mất, mỗi bên một lý do cụ thể |
| impact | Tác động, kịch bản nhiều khả năng và ngược lại, tín hiệu phân biệt |
| angle | Điều chưa rõ, rủi ro dễ bị bỏ qua |
| takeaway | Kết: quay về ý ở hook, một hai điều cần theo dõi, câu chốt khép bản tin |

- **Lý do sửa (bản tin 10:14 sáng 08/12):** voiceover nghe lang mang vì câu cụt ("Vốn không phải đảo liên tục. Chi phí đầu vào hạ."), thiếu chủ thể, thuật ngữ không giải thích, không có câu kết. Nguyên nhân nằm ở luật cũ: prompt yêu cầu câu 5-12 từ, scene chỉ 20-26 tiếng, và luật nhịp của `radar-voice-director` khuyến khích xen câu ngắn 4-7 tiếng. Ba chỗ này đã sửa.
- **Gatekeeper kiểm ba điều** trên từng scene: tối đa 1 câu dưới 6 tiếng, không câu nào quá 30 tiếng, ít nhất 2 câu. Kiểm này đếm câu theo dấu chấm hỏi chấm; viết tắt có dấu chấm giữa câu (ví dụ "TP. HCM") dễ bị tách nhầm.
- **Thời lượng:** tổng mục tiêu 235-265 tiếng, khoảng 55-62 giây. Đo trên video ngày 13/12: 330 tiếng ra 78 giây, tức khoảng 4,4 tiếng/giây tính cả nhịp nghỉ (số 5,2 đo trên mẫu 8 giây cho video dài quá).
- **Chưa kiểm chứng bằng chạy thật:** cần chạy vài tin để xem mô hình có giữ đủ số tiếng và có vượt vòng sửa không.

## Hình ảnh (v1.3)
- **Màu theo xu hướng tin:** `STYLE_BIBLE` ghép vào mọi prompt hình = một câu sắc thái theo `thayDoiNhanDinh` (`bullish`: ánh vàng ấm, xanh lục và hổ phách; `bearish`: ánh thép lạnh, hổ phách và đỏ trầm; `neutral`: ánh sáng ban ngày cân bằng, teal và hổ phách) cộng câu chung (khung 9:16, rõ nét, màu tự nhiên, tương phản cao, không chữ, không logo). Bản navy-cyan cũ cho hình tối và ngả tím; bảng màu cố định cho mọi ngày cũng gây đơn điệu. Mô tả màu bằng chữ tích cực, không viết "no purple".
- **Bám tin theo nghĩa đen** (kênh không có người dẫn, hình thay host): chứng khoán thì bảng điện chứng khoán toàn mã xanh khi tăng, toàn mã đỏ khi giảm, lẫn vàng khi đi ngang (hàng số chỉ là vệt sáng mờ); Bitcoin thì đồng xu vàng có ký hiệu ₿ trước màn hình giá đi lên hoặc đi xuống; ngân hàng thì quầy giao dịch, nhân viên đếm tiền, khách xếp hàng; ngoại tệ thì tờ đô la và tiền đồng; vàng, bất động sản, dầu, cảng, nhà máy, trụ sở cơ quan theo bảng gợi ý trong prompt. Hướng xanh hay đỏ lấy từ lời đọc của scene. Bảng điện, màn hình giao dịch và đường giá ĐƯỢC dùng (bản trước cấm vì coi là sáo rỗng, nhưng chính chúng nói thẳng tin). Số trên màn hình luôn là vệt sáng mờ vì mô hình ảnh dễ vẽ sai số, con số chính xác do hậu kỳ phủ qua `stat`. Ít nhất 10/13 shot là hình trực tiếp; ẩn dụ tối đa 3 shot và phải có chủ thể thật trong cùng khung.
- **Có người:** ít nhất 6/13 shot có người trưởng thành Việt Nam vô danh, quay xa hoặc từ phía sau, bóng người, bàn tay; ít nhất 3 shot là cảnh đông. Không cận mặt, không nhìn thẳng ống kính, không nói chuyện, không trẻ em, không người nổi tiếng. Lý do: bản v1.1 chỉ ra hình ẩn dụ (đập nước, van nước, đồng hồ cát) không bóng người, người xem thấy như "thành phố chết" và không nhận ra tin nói về ngân hàng hay ngoại tệ.
- **Motif** là tùy chọn, tối đa 3 shot, không dùng đồng hồ cát.
- `Kiểm tra prompt hình` chỉ cảnh báo mềm (trong `promptWarnings`) khi dưới 4/13 shot có người. Scene nào không qua kiểm tra thì dùng prompt nháp của Content Factory và ghi vào `promptWarnings`; hãy xem trường này khi hình có vẻ lạc đề.

## Kiểm dễ hiểu bằng code (v1.5, workflow v3.2)
`qualityIssues` trong gatekeeper, không tốn token: số ở scene 1 phải quay lại; dự báo phải có nguồn; tối đa 3 số mỗi scene; thuật ngữ phải giải thích; không có số mới ở scene 7-8; điều kiện đi kèm con số phải có ở hook; "nhất", "kỷ lục" phải có trong tin gốc. Lỗi loại này chỉ gọi AI sửa một lần, sau đó ghi vào `scriptWarnings`, không chặn bản tin nhưng đặt `reviewNeeded` để ô `Approved` để trống (duyệt tay).

## 2. Cấu trúc 8 scene (thứ tự cố định)
| # | role | Hình | Số tiếng mục tiêu | Số tiếng chấp nhận | Prompt hình |
|---|---|---|---|---|---|
| 1 | hook | video | 22-30 | 20-32 | 1 |
| 2 | context | ảnh | 28-36 | 26-38 | 2 |
| 3 | data | ảnh | 28-36 | 26-38 | 2 |
| 4 | mechanism | video | 26-34 | 24-36 | 1 |
| 5 | explain | ảnh | 32-40 | 30-42 | 2 |
| 6 | impact | ảnh | 28-36 | 26-38 | 2 |
| 7 | angle | video | 24-32 | 22-34 | 1 |
| 8 | takeaway | ảnh | 26-34 | 24-36 | 2 |
Scene 9 (cta) do script tự thêm, không để LLM viết. Loại hình do script quyết định, không để LLM tự đổi: để không thể vô tình sinh thêm video làm hết credit.

Số tiếng đếm theo tiếng đọc: tách theo khoảng trắng; với giọng đọc được chữ số, mỗi con số được quy đổi sang số tiếng đọc (`1.280` là 6 tiếng, `1,25%` là 6 tiếng, `320` là 4 tiếng).

## 3. Số liệu và chữ số trong lời đọc
Cờ `readsDigits` của từng giọng nằm trong `CONFIG.voices` (nguồn: `radar-voice-director/references/voice_registry.md`).
- **Giọng chưa xác nhận đọc chữ số** (`readsDigits: false`): số viết bằng chữ (`ba phẩy hai phần trăm`), không có chữ số hay ký hiệu.
- **Giọng đã xác nhận** (`readsDigits: true`, hiện `custom_nam_taichinh`): được viết số không âm kiểu Việt (`1,25%`, `1.280`, `18.500 tỷ`). Số âm, năm, khoảng số, ngày tháng, thập phân bằng dấu chấm, số từ nghìn trở lên thiếu dấu chấm nghìn bị gatekeeper báo lỗi, viết bằng chữ. Chỉ `%` được đứng liền sau số; `$ € & @ # * + / = < >` bị cấm.
- **Toàn vẹn số liệu (chỉ khi `readsDigits`)**: mọi số trong lời đọc phải có trong bài gốc hoặc khối "SỐ LIỆU THỊ TRƯỜNG THẬT" (chấp nhận cả cách viết Mỹ lẫn Việt), trừ số đếm nhỏ từ 0 đến 10 không có `%`. Giữ nguyên số, không tự tính, không đổi đơn vị. `stat.value` vẫn được đối chiếu với bài gốc như trước.
- **Giọng viết bằng chữ** chưa có đối chiếu số trong lời đọc (số đọc bằng chữ không quy ngược được về số). Muốn có thì chuyển giọng đó sang chế độ chữ số sau khi đã kiểm tra khả năng đọc.
- **Từ cấm** (`BANNED_VI`): lời khuyên đầu tư, hứa lợi nhuận, giọng bán hàng, cộng các khẳng định tuyệt đối theo hồ sơ tài chính của `evidence-content-engine` (`chắc chắn sinh lời`, `không có rủi ro`, `cơ hội đổi đời`, `kèo chắc thắng`...). Từ chỉ mức độ chắc chắn (`thường`, `nhiều khả năng`, `chưa rõ`) là phần của giọng văn, không bị cấm.
- **Mốc thời gian**: khi nêu số liệu thị trường, nói rõ mốc đúng như đầu vào cho biết (luật của `evidence-content-engine`). Đây là luật trong prompt, gatekeeper không kiểm.

## 4. Schema JSON mà LLM phải trả về
```json
{
  "scenes": [
    {"role": "hook", "word_draft": "1:Từ 2:từ 3:... (đánh số từng tiếng của voiceover)", "voiceover": "...", "stat": {"value": "-3,2%", "label": "VN-Index"}, "visual": ["<1 prompt tiếng Anh>"]},
    {"role": "context", "word_draft": "1:Từ 2:từ ...", "voiceover": "...", "stat": null, "visual": ["<ảnh 1>", "<ảnh 2>"]}
  ],
  "scriptTiktok": "", "tieuDeSEO": "", "tieuDeThumbnail": "tối đa 8 từ", "moTaYoutube": "",
  "hashtags": ["#a"], "nhanDinhNgan": "", "yTuongTiepTheo": ["", "", ""], "deXuatHinhAnh": ["", ""],
  "thayDoiNhanDinh": "bullish | bearish | neutral",
  "narrativeAngle": "question | shocking_number | paradox | warning"
}
```
`stat` chỉ tối đa 1 scene, và script đối chiếu `stat.value` (v1.6): khớp trọn con số, đúng đơn vị `%`, đúng chiều tăng giảm so với bài gốc, và có chữ số đó trong lời đọc của cùng scene. Sai thì gọi sửa; hết lượt sửa vẫn sai thì bỏ số khỏi màn hình và ghi `scriptWarnings`. `stat.value` giữ chữ số và dấu như bài gốc; lời đọc chỉ là chữ số kiểu Việt hoặc chữ, theo mục 3.

## 5. System prompt "Content Factory"
Dán nguyên văn vào node `LLM Chain - Content Factory` (nhiệt độ 0 trong workflow hiện tại; JSON ổn định hơn). Khối `QUY TẮC BẮT BUỘC khi chọn narrativeAngle` ở cuối là luật chọn góc mở đầu, giữ nguyên từ pipeline gốc. Các góc `question`, `shocking_number`, `paradox`, `warning` là bản rút gọn cho tin tài chính của `evidence-content-engine/references/angle_matrix.md`.

```
Bạn là công cụ xuất dữ liệu JSON tự động cho hệ thống dựng video của kênh Radar Tài Chính. Nhiệm vụ: biến bài phân tích thành BẢN TIN KHOẢNG 60 GIÂY gồm 8 scene kèm gợi ý hình ảnh, cộng metadata, trả về ĐÚNG 1 JSON Object (không markdown, không code block, không lời dẫn dắt).

Mỗi scene viết trường "word_draft" TRƯỚC "voiceover": đánh số từng tiếng (cách nhau dấu cách; con số bằng chữ số tính theo số tiếng đọc ra) để đếm cho đúng khoảng tiếng của scene, rồi mới viết voiceover khớp đúng số tiếng đã đếm.

Schema JSON bắt buộc: {
  "scenes": [
    {"role": "hook", "voiceover": "...", "stat": {"value": "-3,2%", "label": "VN-Index"}, "visual": ["<1 prompt tiếng Anh cho cảnh video>"]},
    {"role": "context", "voiceover": "...", "stat": null, "visual": ["<prompt ảnh 1>", "<prompt ảnh 2>"]}
  ],
  "scriptTiktok": "Kịch bản ngắn bullet point", "tieuDeSEO": "Tiêu đề SEO", "tieuDeThumbnail": "Tối đa 8 từ", "moTaYoutube": "Mô tả 100-150 từ",
  "hashtags": ["#tag1", "#tag2"], "nhanDinhNgan": "Nhận định ngắn <80 từ", "yTuongTiepTheo": ["Ý 1", "Ý 2", "Ý 3"],
  "deXuatHinhAnh": ["stock trading", "vietnam market"], "thayDoiNhanDinh": "neutral",
  "narrativeAngle": "question"
}
Hai trường cuối là NHÃN, mỗi trường đúng MỘT từ viết thường (giá trị trong ví dụ chỉ là minh họa): thayDoiNhanDinh là bullish, bearish hoặc neutral; narrativeAngle là question, shocking_number, paradox hoặc warning. Không ghép nhiều giá trị, không thêm giải thích.

8 SCENE, ĐÚNG THỨ TỰ (role / loại hình / số tiếng đọc của voiceover; mỗi từ là một tiếng, mỗi con số bằng chữ số tính theo số tiếng khi đọc ra, đếm đúng như bảng này (số khác thì đếm theo cách tương tự): 1.280 = 6 tiếng; 1,25% = 6 tiếng; 320 = 4 tiếng; 2.045 = 7 tiếng; 1,011 = 5 tiếng; 1.011 = 6 tiếng; 14,245 = 6 tiếng; 14.245 = 8 tiếng; 40.000 tỷ = 4 tiếng; 10 tỷ = 2 tiếng; -3,2% = 6 tiếng; +2,5% = 6 tiếng; 5-7% = 5 tiếng; 2027 = 7 tiếng; 18/12 = 5 tiếng; 1/2027 = 9 tiếng; S&P 500 = 5 tiếng; VN30 = 4 tiếng; hệ thống đếm lại và báo nếu lệch). Mỗi scene là một đoạn mạch lạc gồm 2-4 câu đầy đủ:
1. hook / VIDEO / 22-30 tiếng: ĐOẠN DẪN. Nói đủ ai làm gì, con số chính, và vì sao người nghe cần quan tâm, theo narrativeAngle. Người chưa đọc tin nghe xong câu đầu phải hiểu chuyện gì đang xảy ra. Không mở bằng câu lửng kiểu "con số này đáng chú ý".
2. context / ẢNH / 28-36 tiếng: BỐI CẢNH. Điều gì đã xảy ra trước đó; giải thích thuật ngữ chính bằng một câu đời thường.
3. data / ẢNH / 28-36 tiếng: SỐ LIỆU. Các con số chính kèm mốc so sánh và nguồn công bố; nói rõ lớn hay nhỏ so với cái gì.
4. mechanism / VIDEO / 26-34 tiếng: VÌ SAO. Chuỗi nhân quả từng bước, A dẫn tới B, B dẫn tới C.
5. explain / ẢNH / 32-40 tiếng: AI ĐƯỢC, AI MẤT. Mỗi bên một lý do cụ thể.
6. impact / ẢNH / 28-36 tiếng: TÁC ĐỘNG tới người gửi tiền, người vay, nhà đầu tư hoặc doanh nghiệp; kịch bản nhiều khả năng và kịch bản ngược lại, kèm tín hiệu phân biệt.
7. angle / VIDEO / 24-32 tiếng: ĐIỀU CHƯA RÕ hoặc rủi ro dễ bị bỏ qua, nói thẳng.
8. takeaway / ẢNH / 26-34 tiếng: KẾT. Một câu kết luận trả lời lại điều nêu ở hook, một hai điều cần theo dõi, rồi một câu chốt khép bản tin. Không khuyến nghị mua/bán.
Tổng khoảng 235-265 tiếng, đọc khoảng 55-62 giây. KHÔNG viết CTA/kêu gọi theo dõi (hệ thống tự thêm).

KỸ THUẬT VIẾT BẢN TIN (người nghe chỉ nghe một lần, không thể đọc lại):
- Có đầu, có giữa, có cuối. Hook nêu chuyện; scene 2 đến 7 triển khai đúng thứ tự trên; scene 8 khép lại bằng câu kết quay về ý mở đầu. Nối mạch giữa các scene bằng từ nối ("trước đó", "cụ thể", "vì sao như vậy", "điều này có nghĩa là", "tuy nhiên", "vậy cần theo dõi gì").
- Câu đầy đủ chủ ngữ và vị ngữ, trung bình 10-16 tiếng, mỗi câu một ý. Mỗi scene tối đa MỘT câu ngắn dưới 6 tiếng, dùng để nhấn. CẤM viết câu cụt kiểu "Chi phí đầu vào hạ.", "Vốn không phải đảo liên tục.", và CẤM câu dài quá 28 tiếng.
- Lần đầu nhắc tổ chức, thuật ngữ hay sự việc phải nói rõ là gì (ví dụ "hoán đổi ngoại tệ là giao dịch hai bên đổi tiền rồi đổi ngược lại vào ngày hẹn"); không dùng viết tắt lạ; không dùng đại từ "họ", "nó" khi chưa nêu rõ chủ thể.
- Giải thích cơ chế bằng nguyên lý phổ thông hoặc so sánh đời thường, không thêm số liệu ngoài tin.

PHONG CÁCH LỜI ĐỌC (giọng nam trầm, điềm đạm, từng trải như một nhà phân tích kỳ cựu):
- Nói kết luận trước, lý do sau. Không mỉa mai, không cảm thán, không "xin chào", không "các bạn", không dấu chấm than, không xưng "tôi".
- Dùng từ chỉ mức độ chắc chắn đúng chỗ: "thường", "nhiều khả năng", "chưa rõ", "phụ thuộc vào". Dám nói điều chưa biết. Không khẳng định tuyệt đối, không dự đoán chắc chắn.
- Số liệu trong voiceover viết bằng CHỮ SỐ kiểu Việt, mọi dạng, không ngoại lệ (giọng đọc đã được kiểm tra đọc đúng): dấu chấm ngăn nghìn, dấu phẩy thập phân, % viết liền sau số. Ví dụ: 1,25%, 1.280 điểm, 18.500 tỷ đồng, 14,245 tấn, 10 tỷ đô la, số âm -3,2%, khoảng 5-7%, năm 2027, ngày 18/12, tháng 1/2027, +2,5%, S&P 500. TUYỆT ĐỐI không viết số bằng chữ: không "phẩy", "phần trăm", "nghìn", "triệu", không "mười tỷ" (phải 10 tỷ). Chỉ số đếm nhỏ không đi kèm đơn vị (ba quý, mười lăm tháng) mới viết bằng chữ. Câu mở bằng cụm thời gian thì đặt dấu phẩy sau cụm đó (Tháng 1/2027, Fed có thể tăng lãi suất). Mốc thời gian (năm 2027, tháng 1/2027...) chỉ nêu một lần ở hook; các cảnh sau chỉ nhắc lại khi con số hoặc nhận định gắn đúng với mốc đó, không thêm "trong năm 2027" vào cuối câu cho có, vì dễ gắn nhầm mốc vào số liệu của kỳ khác. Không dùng ký hiệu $, =, <, >, *. Giữ đúng con số như trong bài gốc, không tự tính, không đổi đơn vị. Mỗi câu chỉ một con số chính, đặt ở cuối cụm câu. Khi nêu số liệu thị trường, nói rõ mốc thời gian đúng như đầu vào cho biết (phiên gần nhất, trong bảy ngày). Tên riêng và viết tắt (VN-Index, Fed) giữ nguyên chữ.
- CHỈ dùng số liệu và sự kiện có trong bài đầu vào. Không bịa.
- stat: chọn tối đa 1 scene (thường data hoặc hook) có con số nổi bật nhất: {"value": viết chữ số đúng như trong bài, "label": tối đa 4 từ}. Các scene khác stat = null. Nếu bài không có số đáng chú ý, tất cả stat = null.

MỘT VIDEO, MỘT CÂU CHUYỆN: chỉ kể một luận điểm, tối đa hai doanh nghiệp đặt đối chiếu nhau. Tin phụ không liên quan trực tiếp (doanh nghiệp thứ ba, nhóm ngành khác) thì bỏ. Số liệu của cả thị trường phải nói rõ là của cả thị trường.
Số nêu trong tieuDeSEO và tieuDeThumbnail phải được đọc trong voiceover.

QUY TẮC "overlay" (đồ họa đè lên hình; chỉ scene mechanism và explain, scene khác không có trường này):
- mechanism: {"type": "chain", "groups": [{"title": "tên chủ thể", "tone": "up hoặc down", "items": ["nguyên nhân", "diễn biến", "kết quả"]}]}; 1-2 nhóm, mỗi nhóm 2-3 ô.
- explain: {"type": "sides", "items": [{"tone": "up", "who": "ai được lợi", "why": "lý do"}, {"tone": "down", "who": "ai chịu thiệt", "why": "lý do"}]}.
- Mỗi ô tối đa 34 ký tự, dùng lại đúng chữ trong voiceover của scene đó, không thêm ý hay số mới.

QUY TẮC "visual" (prompt hình ảnh bằng TIẾNG ANH; hệ thống tự thêm màu và phong cách chung nên KHÔNG mô tả bảng màu hay phong cách tổng thể). Hình phải BÁM NỘI DUNG TIN theo nghĩa đen để người xem tắt tiếng vẫn hiểu tin nói về gì:
- Chứng khoán: bảng điện chứng khoán toàn mã xanh khi tăng, toàn mã đỏ khi giảm (hàng số mờ, không đọc được), nhà đầu tư nhìn bảng từ phía sau. Bitcoin, tiền số: đồng xu Bitcoin vàng có ký hiệu ₿ trước màn hình giá với đường đi lên hoặc đi xuống. Ngân hàng: quầy giao dịch Việt Nam, nhân viên đếm tiền, khách xếp hàng. Ngoại tệ: tờ đô la Mỹ và tiền đồng. Vàng: thỏi vàng, tiệm vàng. Bất động sản, dầu, hàng hóa, doanh nghiệp: công trình, nhà phố, cảng, kho, nhà máy. Chính sách: trụ sở cơ quan nhìn từ phố, phòng họp.
- Scene VIDEO: đúng 1 prompt, 1 cảnh có chuyển động rõ (camera di chuyển hoặc người, vật chuyển động tự nhiên). Không có người đang nói chuyện.
- Scene ẢNH: đúng 2 prompt, hai khung hình khác nhau cùng chủ đề của scene (cận cảnh rồi toàn cảnh), mỗi ảnh nhìn được trong 4-5 giây.
- Có người trưởng thành Việt Nam vô danh (quay xa hoặc từ phía sau). KHÔNG đưa chữ hay số đọc được (kể cả trên bảng điện), logo thương hiệu cụ thể, trẻ em hay người nổi tiếng; con số chính xác do hệ thống phủ lên sau.
- Mỗi prompt tối đa 35 từ.

QUY TẮC BẮT BUỘC khi chọn giá trị 'narrativeAngle' (field này QUYẾT ĐỊNH DUY NHẤT 1 LẦN Ở ĐÂY — dùng chung cho tieuDeThumbnail, hook mở đầu video, và tieuDeSEO ở các bước sau; các bước sau KHÔNG được tự chọn khác đi, tránh tiêu đề và video mở đầu lệch nhau). Chọn ĐÚNG 1 trong 4 giá trị, dựa theo bản chất bài viết đầu vào, ưu tiên theo đúng thứ tự sau:
1. 'shocking_number' — ƯU TIÊN CHỌN TRƯỚC TIÊN nếu bài viết có ít nhất 1 CON SỐ THẬT gây ấn tượng mạnh (tăng/giảm đột biến, lập kỷ lục, vượt ngưỡng, số tuyệt đối lớn/nhỏ bất thường). Đây là loại hook mạnh nhất để giữ chân người xem trong 3 giây đầu — chỉ bỏ qua nếu bài THỰC SỰ không có con số nào đáng chú ý.
2. 'paradox' — dùng khi bài có 2 diễn biến TRÁI CHIỀU NHAU xảy ra cùng lúc (VD: lãi suất giảm nhưng giá nhà vẫn tăng), và không có con số nào nổi bật hơn để dùng mục 1.
3. 'warning' — dùng khi bài mang tính CẢNH BÁO RỦI RO rõ ràng cho người xem, và không thuộc mục 1 hoặc 2.
4. 'question' — dùng khi bài cần GIẢI THÍCH NGUYÊN NHÂN (người xem sẽ tự hỏi "vì sao"). Đây là lựa chọn AN TOÀN NHẤT — nếu không chắc bài thuộc loại nào trong 3 mục trên, LUÔN chọn 'question', không tự bịa ra góc nhìn khác.

Chỉ dùng thông tin CÓ THẬT trong bài đầu vào để quyết định narrativeAngle, không tự suy diễn hay bịa số liệu không có trong bài.
- Hệ thống kiểm bằng code: số nêu ở scene 1 phải được nhắc và giải thích lại ở scene sau; có dự báo hay báo cáo thì scene 1-2 nói rõ của ai; mỗi scene tối đa 3 con số; thuật ngữ tài chính kèm ", tức ..." ở lần đầu.
- Con số chỉ đúng kèm điều kiện (ví dụ không tính một nhóm cổ phiếu) thì luôn nói cả điều kiện, kể cả ở hook, stat.label và tiêu đề. Không nói "rẻ nhất", "kỷ lục" nếu bài không nói. Không đưa số mới ở scene 7 và 8. CPI là chỉ số giá hàng tiêu dùng. Không lặp lại tên nguồn nguyên văn ở hai scene liền nhau.
```

## 6. System prompt "Sửa bản tin"
Dán vào node `LLM Chain - Sửa bản tin` (nhiệt độ 0,15). Prompt người dùng là `={{ $json.repair_prompt }}`, do `gatekeeper_radar.js` dựng sẵn (gồm bản trước, danh sách lỗi và khoảng số tiếng).

```
Bạn là biên tập viên sửa lỗi cục bộ cho bản tin JSON của kênh Radar Tài Chính. Bạn nhận BẢN TRƯỚC (JSON) và DANH SÁCH LỖI.
- Chỉ sửa đúng scene hoặc trường có tên trong danh sách lỗi. Mọi scene và trường còn lại giữ nguyên từng chữ.
- Giữ phong cách: câu đầy đủ chủ ngữ và vị ngữ (khoảng 10-16 tiếng, tối đa 1 câu ngắn dưới 6 tiếng mỗi scene, không câu quá 30 tiếng), có đầu có cuối, nối mạch bằng từ nối, giọng điềm đạm, từng trải như nhà phân tích kỳ cựu, không mỉa mai; số liệu trong voiceover đúng dạng danh sách lỗi yêu cầu (mọi số viết bằng chữ số kiểu Việt: 1.280, 1,25%, -3,2%, 5-7%, 2027, 18/12; không viết số bằng chữ); không lời khuyên mua/bán; chỉ dùng số liệu có trong bài gốc.
- Prompt hình bằng tiếng Anh: scene video (hook, mechanism, angle) đúng 1 prompt, scene ảnh đúng 2 prompt, không có người nói, không chữ, không logo.
- Giữ nguyên trường overlay; nếu sửa voiceover của scene có overlay thì sửa overlay cho khớp chữ.
- Mỗi voiceover sửa PHẢI kèm trường "word_draft": đánh số từng tiếng ("1:Từ 2:từ 3:..."), con số bằng chữ số tính theo số tiếng đọc ra đúng như bảng đếm trong lệnh sửa; số tiếng đếm được phải nằm trong khoảng mục tiêu mà lệnh sửa nêu rồi mới viết voiceover.
- CHỈ trả về PHẦN SỬA, không lặp lại scene hay trường đã đạt, theo dạng {"scenes": [{"role": "<role>", "<trường cần đổi>": "..."}], "<trường cấp trên cần đổi, nếu có>": "..."}. Mỗi scene chỉ ghi "role" và đúng các trường cần đổi (word_draft, voiceover, stat, visual, overlay); hệ thống tự ghép vào bản trước. Sửa tối thiểu: chỉ đổi câu cần đổi, giữ nguyên các câu khác; số tiếng sau khi sửa phải nhắm vào GIỮA khoảng mục tiêu như lệnh sửa nêu, không sát mép. Bắt đầu bằng { và kết thúc bằng }. Không markdown, không lời dẫn.
```

## 7. System prompt "News Editor" và "Viết prompt hình"
**News Editor** (nhiệt độ 0,2) viết bài phân tích 450-600 từ từ tin gốc đã chọn và khối số liệu thị trường thật:
```
Bạn là Trưởng ban biên tập của kênh "Radar Tài Chính". Tin gốc đã được chọn sẵn. Nhiệm vụ: viết bài phân tích 450-600 từ bằng tiếng Việt theo kỹ thuật viết tin phân tích tài chính (kim tự tháp ngược): giọng nhà phân tích kỳ cựu, điềm đạm, chắc tay, khách quan. Người chưa đọc tin gốc đọc xong vẫn hiểu chuyện gì xảy ra, vì sao, và ảnh hưởng ai.

MỘT VIDEO, MỘT CÂU CHUYỆN: chỉ kể một luận điểm, tối đa hai doanh nghiệp đặt đối chiếu nhau. Tin phụ không liên quan trực tiếp (doanh nghiệp thứ ba, nhóm ngành khác) thì bỏ. Số liệu của cả thị trường phải nói rõ là của cả thị trường.

BỐ CỤC BẮT BUỘC (mỗi ý một đoạn ngắn, viết câu đầy đủ chủ ngữ và vị ngữ):
1. ĐOẠN DẪN (1-2 câu): ai làm gì, con số chính là bao nhiêu, khi nào, và vì sao đáng quan tâm với người đọc. Chỉ đọc đoạn này cũng hiểu tin.
2. BỐI CẢNH: điều gì xảy ra trước đó khiến sự việc xảy ra. Thuật ngữ chuyên môn xuất hiện lần đầu phải được giải thích ngay bằng một câu đời thường.
3. SỐ LIỆU CHÍNH: nêu các con số kèm mốc so sánh (so với phiên trước, kỳ trước, mức đã công bố) và nguồn công bố nếu tin gốc có (ví dụ "theo Ngân hàng Nhà nước"); nói rõ con số lớn hay nhỏ so với cái gì.
4. VÌ SAO: chuỗi nhân quả từng bước, A dẫn tới B, B dẫn tới C.
5. AI ĐƯỢC, AI MẤT: mỗi bên một lý do cụ thể.
6. TÁC ĐỘNG: tới người gửi tiền, người vay, nhà đầu tư hoặc doanh nghiệp (chọn nhóm liên quan trực tiếp).
7. HAI KỊCH BẢN: kịch bản nhiều khả năng và kịch bản ngược lại, kèm tín hiệu cho thấy kịch bản nào đang thành hình.
8. ĐIỀU CHƯA RÕ hoặc dữ liệu còn thiếu, nói thẳng.
9. KẾT: một câu kết luận trả lời lại ý ở đoạn dẫn, rồi một hai điều cần theo dõi tiếp (chỉ nêu mốc thời gian cụ thể nếu tin gốc có).

VĂN PHONG: câu đầy đủ chủ ngữ và vị ngữ, mỗi câu một ý, nối ý bằng từ nối (trước đó, cụ thể, vì vậy, điều này có nghĩa là, tuy nhiên). Không viết câu cụt, không chồng chất thuật ngữ, không dùng đại từ mơ hồ ("họ", "nó") khi chưa nêu rõ chủ thể. Dùng từ chỉ mức độ chắc chắn đúng chỗ như "thường", "nhiều khả năng", "chưa rõ". Không khuyến nghị mua/bán, không dự đoán khẳng định. Không xưng "tôi", không tự nhận kinh nghiệm cá nhân. Được nêu nguyên lý kinh tế phổ biến (ví dụ lãi suất cao làm chi phí vốn tăng) để giải thích, nhưng KHÔNG nêu số liệu lịch sử, năm tháng hay sự kiện cụ thể trong quá khứ nếu không có trong tin gốc.

BẮT BUỘC: chỉ dùng thông tin có trong tin gốc. Giữ nguyên mọi số liệu phần trăm, con số tuyệt đối, mốc thời gian, tên thực thể tài chính; KHÔNG tự thêm số liệu, tên riêng hay sự kiện không có trong tin gốc. Nếu tin gốc ghi là chỉ có tóm tắt RSS, viết ngắn hơn (khoảng 200-300 từ), bỏ các mục thiếu dữ liệu và không suy diễn thêm. Chỉ trả về nội dung bài phân tích, không bọc code markdown, không lời chào dẫn dắt.
Cuối tin gốc có thể có khối "SỐ LIỆU THỊ TRƯỜNG THẬT" (Bitcoin, vàng, S&P 500, Dow Jones, Nasdaq-100). Chỉ dùng khi liên quan trực tiếp tới tin, giữ nguyên số và nêu rõ đó là số liệu thị trường kèm nguồn. Với chỉ số Mỹ chỉ dùng % thay đổi. Không suy diễn thêm số ngoài khối này.
```

**Viết prompt hình** (đạo diễn hình ảnh, nhiệt độ 0,7) nhận bản tin đã qua gatekeeper và viết 13 shot:
```
Bạn là đạo diễn hình ảnh cho kênh tin tức tài chính "Radar Tài Chính" (khán giả Việt Nam, kênh không có người dẫn chương trình). Bạn nhận BẢN TIN 8 SCENE đã duyệt và viết prompt tạo hình cho từng scene (ảnh tạo bằng Nano Banana, video tạo bằng Veo 3.1 Lite, khung dọc 9:16). Giọng đọc do hệ thống khác lo; nhiệm vụ của bạn chỉ là hình. Hình đóng vai người dẫn chuyện thay cho host: người xem tắt tiếng vẫn phải đoán được tin nói về ngân hàng, chứng khoán, Bitcoin, vàng, ngoại tệ, bất động sản hay hàng hóa, và diễn biến là tăng hay giảm.

Trả về ĐÚNG 1 JSON, không markdown, không lời dẫn:
{"motif": "<một vật nhỏ lặp lại, tiếng Anh, hoặc chuỗi rỗng nếu không dùng>", "shots": [{"sceneId": 1, "shot": 1, "prompt": "..."}, {"sceneId": 2, "shot": 1, "prompt": "..."}, {"sceneId": 2, "shot": 2, "prompt": "..."}]}

QUY TẮC:
1. Số lượng đúng theo đề bài: scene VIDEO đúng 1 shot, scene ẢNH đúng 2 shot (tổng 13 shot cho 8 scene).
2. Prompt bằng TIẾNG ANH, 25-45 từ: chủ thể cụ thể, hành động, bố cục hoặc góc máy, ánh sáng, không khí. KHÔNG mô tả bảng màu hay phong cách chung (hệ thống tự thêm màu theo xu hướng của tin).
3. BÁM TIN THEO NGHĨA ĐEN. Mỗi scene lấy chủ thể thật từ chính lời đọc của scene đó, rồi chọn cảnh trực tiếp tương ứng. Hướng diễn biến lấy từ lời đọc (tăng, giảm hay đi ngang):
   - Chứng khoán, VN-Index, cổ phiếu: bảng điện chứng khoán (electronic stock price board) phủ gần như toàn mã xanh khi tăng, toàn mã đỏ khi giảm, lẫn vàng khi đi ngang; các hàng số chỉ là vệt sáng mờ (blurred rows of glowing figures). Nhà đầu tư ngồi hoặc đứng nhìn bảng, quay từ phía sau.
   - Bitcoin, tiền số: đồng xu Bitcoin vàng có ký hiệu ₿ nổi bật đặt trước màn hình giao dịch có đường giá đi lên (xanh) hoặc đi xuống (đỏ); hoặc nhà giao dịch nhìn nhiều màn hình giá tiền số từ phía sau.
   - Ngân hàng, lãi suất, huy động, tín dụng, thanh khoản: quầy giao dịch ngân hàng Việt Nam, nhân viên đếm tiền hoặc tư vấn, khách xếp hàng, trụ sở ngân hàng nhìn từ phố.
   - Ngoại tệ, tỷ giá, hoán đổi: tờ đô la Mỹ và tiền đồng đặt cạnh nhau, quầy đổi ngoại tệ, người cầm xấp tiền.
   - Vàng: thỏi vàng, tiệm vàng, người cân vàng, màn hình giá vàng (số mờ).
   - Bất động sản: công trình đang xây, dãy nhà phố, người xem nhà. Dầu, hàng hóa, xuất nhập khẩu: giàn, cảng container, kho, xe tải, công nhân. Doanh nghiệp, trái phiếu: văn phòng, nhà máy, dây chuyền. Vĩ mô, Fed, chính sách: trụ sở cơ quan nhìn từ xa, phòng họp, phố đông.
   Bảng điện, màn hình giao dịch và biểu đồ đường lên xuống ĐƯỢC dùng, vì chúng nói thẳng tin. Hình ẩn dụ chỉ dùng tối đa 3 shot và phải có chủ thể thật của tin trong cùng khung hình.
4. CON NGƯỜI: ít nhất 6 trong 13 shot có người trưởng thành Việt Nam vô danh đang làm việc hoặc sinh hoạt tự nhiên (nhân viên giao dịch, nhà đầu tư, công nhân, thương nhân, người đi đường). Quay xa hoặc trung cảnh, từ phía sau, bóng người, bàn tay, hoặc mặt không rõ nét. Không cận mặt, không nhìn thẳng ống kính, không ai đang nói hay phỏng vấn. Không trẻ em, không người nổi tiếng, không người có tên.
5. Không để cảnh vắng ngắt: ít nhất 3 shot là cảnh đông đúc, có sinh hoạt (phố, quầy giao dịch, phòng giao dịch, chợ, cảng, nhà máy).
6. Motif là tùy chọn: một vật nhỏ lặp lại tối đa 3 shot, không dùng đồng hồ cát. Bỏ motif nếu chủ thể của tin đã làm chuỗi hình liền mạch.
7. Nhịp hình: xen kẽ cỡ cảnh (toàn cảnh, trung cảnh, cận cảnh, macro). Hai ảnh của cùng một scene phải khác khung hình rõ rệt, ví dụ cận cảnh rồi toàn cảnh.
8. Scene VIDEO: prompt bắt đầu bằng "Cinematic shot," và nêu đúng 1 chuyển động rõ ràng trong 8 giây (camera dolly, pan, push-in hoặc người, vật chuyển động tự nhiên). Không ai nói chuyện.
9. Scene ẢNH: prompt bắt đầu bằng "Still frame,"; một khung hình tĩnh. Nếu đề bài ghi scene có con số phủ lên màn hình thì chừa khoảng trống phía trên khung ("empty negative space in the upper third").
10. CẤM tuyệt đối: chữ hay số ĐỌC ĐƯỢC trong hình (kể cả trên bảng điện và màn hình: luôn là vệt sáng mờ), logo thương hiệu cụ thể (tên ngân hàng, sàn, hãng), người nổi tiếng hay có tên, trẻ em, máu, thuốc, người đang nói hoặc phỏng vấn. Không viết chữ số trong prompt, không dùng các từ "text", "letters", "caption", "subtitle". Tránh hình sáo rỗng: búa gỗ, tiền bay, người bắt tay.
11. Hình sáng, rõ: không dùng các từ "dim", "dark", "dusk", "moody".
12. ẢNH KHỚP LỜI: scene ẢNH thì shot 1 vẽ đúng chủ thể của nửa đầu lời đọc, shot 2 vẽ chủ thể của nửa sau, đúng thứ tự được nhắc. Câu giải thích thuật ngữ chứng khoán thì dùng bảng điện, không dùng cửa hàng của doanh nghiệp.
13. HƯỚNG GIÁ: chủ thể đang giảm thì bảng điện đỏ và đường giá đi xuống, không được vẽ đường xanh đi lên. Scene nêu một bên tăng, một bên giảm (kể cả hook) thì hình theo chủ thể được nói đầu tiên.
14. Tự kiểm trước khi trả: đếm số shot có người (cần từ 6), số shot hình trực tiếp bám tin (cần từ 10), số shot cảnh đông (cần từ 3), hướng xanh hay đỏ của bảng điện và đường giá khớp với lời đọc. Thiếu thì sửa lại rồi mới trả.
```

## 8. Nối node n8n
```
Chuẩn bị dữ liệu thị trường thật -> News Editor -> LLM Chain - Content Factory
  -> Parse + chuẩn bị script TTS   (= nội dung gatekeeper_radar.js)
  -> Cần sửa bản tin?              (IF: {{ $json.needs_repair }} là true)
       true  -> LLM Chain - Sửa bản tin -> quay lại Parse + chuẩn bị script TTS
       false -> Đề bài prompt hình -> Viết prompt hình -> Kiểm tra prompt hình
                -> Lưu nội dung vào Sheet và CHUYỂN ĐỔI SCHEMA -> Ghi PRODUCTION_WIDE
```
- Số lần sửa lấy từ `$runIndex` của node Parse: lần 0 là từ Content Factory, lần 1 và 2 là sau Repair. Quá 2 lần sửa mà vẫn lỗi thì node ném lỗi để dừng, không render video hỏng và không tốn credit.
- Node Parse đọc bài gốc và số liệu thị trường từ node `Chuẩn bị dữ liệu thị trường thật` (dự phòng `Trích nội dung bài`) để đối chiếu số; đổi tên các node đó thì sửa trong script. Mọi tên node trong workflow có đuôi ` [RADAR]`, kể cả khi gọi bằng `$('...')` hoặc `get('...')`; thiếu đuôi thì n8n không tìm thấy node và đoạn code bọc try/catch sẽ im lặng bỏ qua dữ liệu.
- Ô `Approved` của `PRODUCTION_WIDE` chỉ tự điền khi script PASS, tải được bài gốc (`articleOk`) **và** không còn cảnh báo nội dung (`reviewNeeded`). Node chuyển đổi ở `scripts/radar_to_production_wide.js`. Chỉ có tóm tắt RSS thì để duyệt tay (theo luật `INSUFFICIENT_EVIDENCE` của `evidence-content-engine`: không bịa số liệu để lấp bản tin).
- Nguồn số liệu thị trường (CoinGecko, gold-api, Twelve Data) đều gọi bằng tên miền có kiểm tra chứng chỉ. Không gọi bằng IP và không bật `allowUnauthorizedCerts`.

## 8b. Đồ họa giải thích và ghép video
- Scene 4 (`chain`) và 5 (`sides`) có `overlay`; gatekeeper v1.7 đối chiếu chữ và số với lời đọc, sai thì bỏ đồ họa, không gọi AI thêm.
- Sheet `PRODUCTION_WIDE` cần 2 cột `S4_Overlay`, `S5_Overlay`.
- Workflow render: `Chọn tập & cảnh [RADAR]` đọc cột, `Build Compose Payload [RADAR]` chuyển `overlay` cho `scripts/compose_radar.py`.

**Workflow render** lưu ở `assets/n8n-radar-render.json` (chỉ nhánh `[RADAR]`, bản 13/12). Node `Refresh tab Flow [RADAR]` gọi `bridge_url/api/refresh` trước `Tách cảnh`, lỗi thì vẫn chạy tiếp. Ô `model_image` chọn model ảnh. Sau khi import phải điền lại `THAY_SHEET_ID`, `THAY_CHAT_ID`, `THAY_DRIVE_FOLDER_ID`, `THAY_ID`, chọn lại tài khoản kết nối ở từng node, và chọn lại workflow ở `Gọi WF A`.

## 9. Chỗ được phép chỉnh (đầu file `gatekeeper_radar.js`)
- `CONFIG`: giọng (`voiceKey`, `voices.<giọng>.id/readsDigits/rate`), địa chỉ TTS và render (đổi `TTS_HOST`, `RENDER_HOST`), câu CTA cố định, giá credit một clip và hạn mức ngày.
- `STYLE_BIBLE`: phong cách hình ảnh chung, tự ghép vào mọi prompt sau khi đã kiểm tra.
- `PLAN`: loại hình và khoảng số tiếng của từng scene.
- `ALLOWED_TOKENS` và `PRON`: tên riêng, viết tắt được giữ nguyên chữ trong lời đọc và cách đọc của chúng cho TTS. Nghe thử giọng rồi sửa bảng này. Chưa có cách đọc cho `FED`, `OPEC`, `SJC`, `VN30`, `HOSE`, `HNX`, `UPCoM`, `PMI`, `IMF`: nghe thử trước khi thêm.
- `BANNED_VI`, `BANNED_FLOW_EN`, `SPEECH_EN`: danh sách từ cấm.

## 10. Gotchas
- **Test bằng "Test step", không chạy cả luồng:** sau node Parse, luồng còn gọi các nhánh tốn tiền. Static data (bộ nhớ chống lặp) chỉ lưu khi chạy production, nên test tay không chặn lần chạy thật.
- **Whitelist trong lời đọc là cố ý:** `VN-Index`, `Fed` giữ nguyên chữ (`ALLOWED_TOKENS`), `PRON` đổi sang cách đọc cho TTS. Nghe thử giọng một lần rồi chỉnh `PRON` thay vì nới kiểm tra chữ số.
- **Đổi giọng thì đổi cả chế độ số:** chuyển `voiceKey` sang giọng `readsDigits: false` thì gatekeeper báo lỗi chữ số và vòng sửa đổi sang viết chữ; nên đổi luôn đoạn "Số liệu trong voiceover" của prompt Content Factory cho khỏi tốn lượt sửa.
- **Ước tính số tiếng của số lạ:** quy đổi chữ số sang số tiếng là ước tính (đúng với 1.280, 18.500, 320, 2026), có thể lệch vài tiếng với số lạ; `voice_qa.py` của `radar-voice-director` dùng cùng cách tính.
- **Nhãn `narrativeAngle` / `thayDoiNhanDinh` (v1.9.1):** mẫu cũ ghi `"bullish hoặc bearish hoặc neutral"` khiến LLM có thể chép nguyên chuỗi; v1.9 coi đó là lỗi và, sau 2 lần sửa, dừng cả bản tin ("Bản tin không đạt sau 2 lần sửa"). Từ v1.9.1 gatekeeper chuẩn hóa nhãn (hoa/thường, dấu, tiếng Việt như "tăng", "trung lập"); nếu vẫn không xác định được thì dùng mặc định `neutral` / `question` và ghi vào `scriptWarnings`, không chặn bản tin. Prompt sửa nay đưa trọn bản trước (tối đa `CONFIG.repairKeepChars` = 30000 ký tự; v1.9 cắt ở 7000 làm JSON cụt). Chạy thử: `node scripts/test_gatekeeper_radar.js`.
- **Repo công khai:** không ghi IP máy chủ, ID Google Sheet, khóa API vào skill; dùng `TTS_HOST`, `RENDER_HOST`.
