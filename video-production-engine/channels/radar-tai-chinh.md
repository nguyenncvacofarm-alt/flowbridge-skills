# KÊNH: radar-tai-chinh (Radar Tài Chính, bản tin tài chính hằng ngày)

- **Profile gatekeeper:** `radar` (`flowbridge-policy-guard/scripts/gatekeeper_radar.js`, chi tiết ở `flowbridge-policy-guard/references/radar.md`; nếu lệch nhau, làm theo policy-guard).
- **Nhân vật (tầng 2):** không dùng nhân vật cố định. Hình bám chủ thể thật của tin ở Việt Nam, thay vai người dẫn chuyện: bảng điện xanh hoặc đỏ theo diễn biến, đồng xu Bitcoin với ký hiệu ₿, quầy giao dịch ngân hàng, tờ đô la; có người trưởng thành vô danh (quay xa, từ phía sau), không ai nói chuyện.
- **Trạng thái:** chạy trong workflow n8n "Radar Tài Chính - Pipeline chính (v3.2 sheet map cố định)". Workflow có News Editor, Content Factory và Đạo diễn hình ảnh riêng, **chưa gọi skill này**. File này là hồ sơ kênh để tham chiếu và để nạp khi chuyển kênh sang chạy qua skill.

## Cấu trúc cảnh & số tiếng (voiceover do TTS đọc riêng, không theo độ dài clip)
8 scene + 1 thẻ CTA cuối (ffmpeg, không tốn credit, do script tự thêm, LLM không viết).

| # | role | Hình | Số tiếng chấp nhận (mục tiêu) | Prompt hình |
| :---: | :--- | :--- | :---: | :---: |
| 1 | `hook` | video | 20-32 (22-30) | 1 |
| 2 | `context` | ảnh | 26-38 (28-36) | 2 |
| 3 | `data` | ảnh | 26-38 (28-36) | 2 |
| 4 | `mechanism` | video | 24-36 (26-34) | 1 |
| 5 | `explain` | ảnh | 30-42 (32-40) | 2 |
| 6 | `impact` | ảnh | 26-38 (28-36) | 2 |
| 7 | `angle` | video | 22-34 (24-32) | 1 |
| 8 | `takeaway` | ảnh | 24-36 (26-34) | 2 |

Tổng 13 shot: 3 video và 10 ảnh (khoảng 30 credit Flow mỗi bản tin, hạn mức 50 credit mỗi ngày). Loại hình do script quyết định, không để LLM đổi.

Với giọng `custom_nam_taichinh` (khoảng 4,4 tiếng/giây đo trên video thật), bản tin 235-265 tiếng dài khoảng 55-62 giây (scene video tối đa 36 tiếng vì clip Veo 8 giây). Số tiếng đếm theo tiếng đọc; con số viết bằng chữ số được quy đổi sang số tiếng đọc (`1.280` là 6 tiếng). Cách đếm xem `references/word_counting.md`.

## Bản sắc
- **Giọng điệu:** nam chuyên gia phân tích, điềm đạm, từng trải, chắc nhịp, nói kết luận trước lý do sau, không mỉa mai, không cảm thán, không xưng "tôi", không "các bạn". Dùng từ chỉ mức độ chắc chắn đúng chỗ (`thường`, `nhiều khả năng`, `chưa rõ`, `phụ thuộc vào`). Brief giọng ở `radar-voice-director/references/voice_brief.md`.
- **Luật Scene 1 (hook):** vào thẳng vấn đề ngay câu đầu theo `narrativeAngle` (`shocking_number` ưu tiên khi bài có con số mạnh, rồi `paradox`, `warning`, `question`). Hook chỉ được dùng con số có trong bài gốc. Hình Scene 1 là một cảnh video có chuyển động rõ, bám tin theo nghĩa đen (bảng điện, quầy giao dịch, đồng xu Bitcoin...).
- **Kỹ thuật viết:** theo kim tự tháp ngược của tin phân tích tài chính. Hook là đoạn dẫn (ai làm gì, con số chính, vì sao cần quan tâm); takeaway khép lại bằng câu quay về ý ở hook. Câu đầy đủ chủ vị, thuật ngữ giải thích ngay lần đầu, không câu cụt. Chi tiết vai từng scene ở `flowbridge-policy-guard/references/radar.md` mục "Kỹ thuật viết bản tin".
- **Luật nội dung tài chính:** chỉ báo cáo và phân tích, **không khuyến nghị mua/bán, không hứa lợi nhuận, không khẳng định tuyệt đối**. Chỉ dùng số liệu và sự kiện có trong bài gốc hoặc khối số liệu thị trường thật; giữ nguyên số, không tự tính, không đổi đơn vị. Nêu mốc thời gian của số liệu thị trường. Chỉ có tóm tắt RSS thì viết ngắn hơn và để duyệt tay.
- **Khóa nhất quán (hình):** `STYLE_BIBLE` ghép vào mọi prompt sau khi đã kiểm tra: màu đổi theo xu hướng tin (`thayDoiNhanDinh`: bullish ấm vàng, bearish thép lạnh, neutral teal và hổ phách), sáng và rõ nét, cùng một tông cho cả video. `motif` tùy chọn, tối đa 3 shot. Ít nhất 6/13 shot có người vô danh, ít nhất 10/13 shot là hình trực tiếp bám tin (chi tiết ở `flowbridge-policy-guard/references/radar.md`). Số liệu hiện trên màn hình do hậu kỳ phủ lên (`stat`, tối đa 1 scene), prompt hình **không có chữ, số, logo**; scene ảnh có `stat` chừa khoảng trống phía trên khung.
- **Prompt hình (Google Flow / Veo):** tiếng Anh, 25-45 từ, không từ cấm Flow, không từ khiến Veo tự sinh lời thoại (`speaking`, `narrator`, `news anchor`...), không người thật có tên, không trẻ em, máu, thuốc.

## Thư viện kiểu hình (`format_id`) - chống nhàm (đề xuất, chưa nối vào workflow)
Mỗi video chọn **một** kiểu, khác các kiểu trong `recent_formats` (xem `SKILL.md` Bước 2.5). Luật nội dung tài chính, luật bám tin và luật có người ở trên vẫn thắng mọi kiểu. Workflow hiện dùng `motif` để giữ chuỗi hình trong một video; muốn chống lặp **giữa các video** thì lưu thêm `format_id` vào Sheet và truyền `recent_formats` vào bước đạo diễn hình ảnh.

| `format_id` | Kiểu hình |
| :--- | :--- |
| `rd-trading-floor` | Phòng giao dịch, nhà đầu tư nhìn bảng điện mờ từ phía sau |
| `rd-skyline-dawn` | Đường chân trời đô thị lúc rạng sáng hoặc chạng vạng, chuyển động chậm |
| `rd-commodity-macro` | Cận cảnh vật thể hàng hóa (thỏi vàng, thùng dầu, hạt cà phê) và cái cân |
| `rd-logistics-port` | Cảng, tàu container, băng chuyền, chuỗi cung ứng |
| `rd-vault-bank` | Quầy giao dịch ngân hàng, nhân viên đếm tiền, khách xếp hàng |
| `rd-abstract-flow` | Dải sáng, hạt dữ liệu, đường biểu đồ trừu tượng không chữ |

## Đầu ra bàn giao
JSON theo schema của `flowbridge-policy-guard/references/radar.md` mục 4 (không phải 16 trường Flow SDK của các kênh khác): `scenes` (kèm `voiceoverTts`, `stat`, `shots`), `shotListJson`, `ttsScript`, `creditsNeeded`, `estDurationSec`, `articleOk`.
