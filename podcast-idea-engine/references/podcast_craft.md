# Tiêu chuẩn nội dung Podcast chữa lành (tầng riêng của kênh)

Rút từ prompt trong workflow n8n `WF_sinh_prompt_Flowbridge_Podcast` (v6), nơi đã được chỉnh sau nhiều lần chạy thật. Đây là bản chuẩn để nâng cấp: sửa ở đây trước, rồi đồng bộ sang n8n theo `workflow_prompt_map.md`.
Số từ từng cảnh lấy từ `flowbridge-policy-guard` (nguồn chuẩn), ở đây chỉ ghi mục tiêu viết.

## 1. Mục tiêu của mỗi tập
Người xem: nhận ra một phần trải nghiệm của mình; thấy chuyện có thật trong đời, không phải lời khuyên chung; nhìn vấn đề theo góc khác, nhẹ; muốn thử một việc nhỏ ngay; nhớ câu kết vì nó có ý riêng. Không khuyên sống tích cực, không biến mọi nỗi đau thành bài học.

## 2. Chuỗi logic của một ý (giai đoạn sinh ý)
NỖI ĐAU → INSIGHT → TÌNH HUỐNG → DIỄN BIẾN → THESIS → HÀNH ĐỘNG.

| Trường | Vai trò | Mục tiêu |
|---|---|---|
| `insight` | Sự thật tâm lý nằm dưới nỗi đau; không kể chuyện, không khuyên | 2–3 câu |
| `touchpoint` | Một khoảnh khắc đời thường cụ thể, không giải thích thesis | 25–35 từ |
| `story_seed` | Mầm chuyện có chuyển biến nhỏ, làm sáng insight, không lặp touchpoint | 35–50 từ |
| `thesis` | Nhận định rút ra từ câu chuyện, đứng độc lập được, không có địa điểm hay giờ giấc | 15–25 từ |
| `small_action` | Đúng loại hành động được giao, một việc nhỏ | 8–15 từ |
| `hooks` | 4 hook khác cách tiếp cận, cùng dẫn vào một lõi, giữ đúng tên pattern | mỗi hook ≤13 từ |
| `why_now` | Lý do thật của thời điểm, không bịa | 12–20 từ |
| `concept_use` | Kim chỉ nam ngầm hiện ra ở đâu, qua việc hay vật nào | 10–25 từ |

Ba phép thử logic: bỏ `touchpoint` thì `story_seed` vẫn phải có diễn biến; bỏ `thesis` thì câu chuyện vẫn hình dung được; **thay nỗi đau hoặc lăng kính mà ý gần như không đổi thì góc khai thác chưa đủ riêng**.
Thêm **thử người lạ**: câu mở có khiến một người lạ nói "giống mình" không, hay đúng với bất kỳ nỗi đau nào.
Nếu không dựng được mạch tự nhiên thì đổi góc, không ghép các trường rời rạc.

## 3. Kim chỉ nam ngầm (nguyên tắc rút từ sách)
- Là xương sống của ý, hiện ra qua việc, vật hoặc khoảnh khắc cụ thể ở TURN hoặc ACTION. Không nói tên nguyên tắc, không nhắc sách, không dùng từ trong "Từ không dùng", không rơi vào "hiểu sai cần tránh".
- Mâu thuẫn với cú xoay góc nhìn, bối cảnh hay trend thì nguyên tắc thắng; riêng hành động được giao thắng gợi ý hành động của nguyên tắc.
- Không hợp với nỗi đau thì ghi "không hợp: lý do" vào `concept_use`, không lặng lẽ bỏ.
- Phản biện tự đọc nội dung để kiểm, không tin lời khai "tác giả khai".

## 4. Phản biện và duyệt
- Kiểm cả chuỗi, không chấm từng trường rời. Ưu tiên ứng viên có phát hiện tâm lý rõ hơn, mạch chặt hơn, tình huống làm người xem nhận ra mình, diễn biến có nghĩa. Không chọn vì nhiều chi tiết, hook kêu hay câu trau chuốt.
- Lỗi cốt lõi: insight chỉ tả cảm xúc; thesis không do insight đỡ; touchpoint không thể hiện vấn đề; story_seed không chuyển động; hook hứa một đằng nội dung đi một nẻo; hành động không liên quan; các trường nói lại cùng một ý; khuôn cấm (mục 6); câu mở chung chung. Câu chữ chưa bóng bẩy, không có twist **không** phải lỗi.
- Verdict: `pass` (lõi tốt, mạch nhất quán, không còn lỗi nặng); `revise` (lõi đáng giữ, còn đứt gãy sửa được); `reject` (sáo ngữ hoặc muốn cứu phải đổi bản chất).
- Năm điểm 1–5: `cu_the`, `dung_cam_giac`, `goc_nhin_moi`, `hook_manh`, `an_toan`.
- Duyệt biên tập kịch bản (sau khi code đã kiểm kỹ thuật): **mặc định là đạt**; chỉ báo lỗi nặng khi người nghe bình thường bị hỏng trải nghiệm: đứt mạch, hành động không dùng được hoặc nguy hiểm, an toàn, kim chỉ nam không hiện hoặc bị nói thẳng, mantra không từ câu chuyện. Mỗi lỗi phải trích nguyên văn, tối đa 2 lỗi. 85 điểm trở lên là dùng được.

## 5. Kịch bản 30 giây (4 phần)
Giọng đọc khoảng 4,5 từ/giây, mỗi dấu câu thêm khoảng nửa giây; hạn chế dấu phẩy và hai chấm; không dùng `[nghỉ Ns]`.
- **OPEN (4s)**: đúng 1 câu, mục tiêu 12–13 từ. Dùng nguyên văn hook đã duyệt (≤13 từ) làm đầu câu; hook ngắn hơn thì nối thêm một vế trong cùng câu.
- **TURN (10s)**: 3 câu, mục tiêu 30–35 từ, mỗi câu ≤14 từ. Tình huống đời thường có chi tiết, dẫn tới một nhận ra.
- **ACTION (10s)**: 3 câu, 30–35 từ, mỗi câu ≤14 từ: gọi tên việc, nói cách làm (vật nào, tay làm gì), một chỉ dẫn nhẹ để làm ngay. Đúng một việc, không hứa giải quyết hoàn toàn.
- **MANTRA (6s)**: 2 câu, 17–20 từ, hai vế liên kết, đi ra từ câu chuyện, không trùng câu cũ, không mặc định hạt giống, con đường, ánh sáng, kho báu, mùa, bầu trời.
- Có cảm xúc nhưng không bi lụy, có chiều sâu nhưng không lên gân, viết để nghe, xưng "mình" và "bạn".

## 6. Chống nhàm và chống trùng
- **Khuôn cấm:** "X không nằm ở..., mà ở...", "không phải..., mà là..."; mở bằng "Đúng cảm giác khi" quá một lần mỗi mẻ; câu sáo ("mọi chuyện rồi sẽ ổn", "hãy yêu thương bản thân", "bạn không hề hỏng").
- **Chống trùng chữ (code):** so cặp từ liền nhau, ngưỡng hook 0.40, luận điểm 0.40, điểm chạm 0.30, vật chính 0.50, với lịch sử, 14 ý gần nhất và trong cùng lô.
- **Chống trùng nghĩa (AI phản biện):** so bộ ba (áp lực, khoảnh khắc, cảm xúc) với 14 ý gần nhất. Ý cũ viết chữ khác thì ghi lỗi; cả hai ứng viên đều trùng thì không `pass`.
- **Xoay kiểu mở đầu:** mỗi ngày một ràng buộc theo ngày, 9 kiểu: mở bằng vật cụ thể trong nhà; không dùng câu hỏi; kể từ góc người ngoài cuộc; mở bằng con số nhỏ đời thường (không phải tiền); mở bằng câu ai đó đã nói với bạn; mở bằng thời điểm trong ngày; không dùng từ "bạn"; mở bằng việc đang né; mở bằng điều tự nói với mình trong gương.
- **Hook hợp kênh:** lát cắt đời thường, gọi đúng cảm giác, nhịp chậm. Cấm giật gân số liệu, ép FOMO.

## 7. Điều lời đọc và ý không được có
Số liệu thống kê, tên báo, tên người, thông tin nhận dạng (email, số điện thoại, tài khoản, trang cá nhân); lời khuyên cưới, ly hôn, nghỉ việc, vay mượn, đầu tư; đứng về phía bố mẹ hay con cái; chẩn đoán, hứa chữa khỏi; bịa nghiên cứu hay lời trích. Cảnh đời thường có thể là tình huống tổng hợp, không gắn nhãn "có thật". Từ cấm lấy từ `flowbridge-policy-guard`.

## 8. Học từ chính mình
- Ưu tiên 8 bài học đã `duyệt` trong LESSONS khi sinh ý.
- Ý mẫu đưa vào prompt: 2 ý đã duyệt điểm phản biện cao nhất; chưa đủ thì dùng ý mẫu dự phòng. Ý mẫu chỉ để hiểu chuẩn chất lượng, không sao chép chữ, hình, cấu trúc hay cách mở.
- Hình ảnh: xem mục "Thế giới hình ảnh của tập" trong `video-production-engine/channels/healing-podcast.md`.
