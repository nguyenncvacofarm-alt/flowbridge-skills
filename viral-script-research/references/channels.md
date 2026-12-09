# Chuyển thể theo kênh

Số cảnh, số từ, render style: lấy từ `flowbridge-policy-guard`. Dưới đây chỉ là bộ lọc nội dung.
Kênh nào chưa có spec chi tiết thì nói rõ là chưa có, không điền giả định.

## Radar tài chính
- Học: hook bằng con số + hệ quả cho người xem, cách giải thích khái niệm ngắn, nhịp tin tức.
- Biến đổi: mọi con số phải có nguồn và mốc thời gian; nêu rõ đâu là dữ liệu, đâu là nhận định.
- Bỏ: hứa lợi nhuận, "chắc chắn tăng/giảm", ép mua bán, kích động sợ hãi/FOMO.
- Bắt buộc: không đưa lời khuyên đầu tư cá nhân; thêm câu miễn trừ theo mẫu của policy-guard.
- Spec: policy-guard có profile `radar` (alias `radar-tai-chinh`): 8 scene, số tiếng theo từng scene, schema và script riêng (`scripts/gatekeeper_radar.js`, `references/radar.md`). Số liệu trong lời đọc phải khớp bài gốc và dữ liệu thị trường. Hồ sơ kênh ở `video-production-engine/channels/radar-tai-chinh.md`.

## Podcast
- Học: hook 30 giây đầu, open loop kéo qua nhiều đoạn, điểm tranh luận, câu chuyện có nhân vật.
- Biến đổi: video ngắn chỉ cho hook và cơ chế; podcast cần chia chương, mỗi chương có một câu hỏi riêng và một cliffhanger nhỏ ở chỗ chuyển chương.
- Bỏ: nhịp cắt dồn dập kiểu short-form, câu chốt kêu gọi quá gấp.
- Spec: policy-guard có profile `healing_podcast` (4 cảnh, 30 giây). Số cảnh và số từ lấy ở đó; ý tưởng đề tài lấy từ `podcast-idea-engine`, skill này chỉ học cơ chế hook và nhịp.

## Vua Nấm
- Spec: policy-guard có profile `vua_nam` (4 cảnh, 28 giây); lấy số cảnh và số từ ở đó.
- Phong cách: tài liệu khoa học ngắn; Cô Nấm là chuyên gia khoa học kiêm đầu bếp. Cô xuất hiện ở cảnh nào do workflow quyết định, không ép mặt nhân vật vào mọi cảnh.
- Học: cách đặt câu hỏi khoa học thành hook, cách biến cơ chế phức tạp thành hình ảnh dễ hiểu, nhịp "giả thuyết → bằng chứng → kết luận thận trọng".
- Chống lặp (vấn đề đã gặp: chủ đề xoay quanh pha trà và xào nấm): mỗi kịch bản phải chọn một **trục** khác trục của 5 video gần nhất. Các trục: cơ chế khoa học, dân gian vs bằng chứng, nuôi trồng/quy trình, so sánh dược liệu/nấm, gỡ lầm tưởng, ẩm thực ngoài pha trà/xào, câu hỏi từ người xem.
- Ngôn ngữ cơ chế sinh học: dùng giọng thận trọng ("nghiên cứu trong phòng thí nghiệm cho thấy", "chưa đủ bằng chứng trên người"). Không tuyên bố chữa bệnh, không hứa hiệu quả, khung phi thương mại.
- Bỏ: tuyên bố y tế, so sánh với thuốc, số liệu nghiên cứu không dẫn nguồn.

## Reviewhub
Không chuyển thể ở đây. Khung 5 cảnh, luật giá, luật lời thoại và format review nằm ở `reviewhub-review-script` và `flowbridge-policy-guard`.
