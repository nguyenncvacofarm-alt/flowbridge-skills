# Sổ tay nghiên cứu áp lực (Bước 0)

Mục tiêu: tìm điều người trẻ Việt đang thật sự áp lực trong vài tuần gần đây, rồi biến thành dòng TIN_HIEU có bằng chứng. Skill không được tự đoán "giới trẻ đang áp lực gì" từ trí nhớ.

## Công cụ
Dùng WebSearch (mode `standard`; chỉ dùng `extended` khi kết quả mỏng) và WebFetch. Không có công cụ web thì dừng bước 0 và nói rõ, không viết TIN_HIEU từ trí nhớ.

## Nhóm tìm kiếm (mỗi nhóm một lượt riêng, gửi cùng lúc)
Ghép với năm hiện tại và từ "giới trẻ" hoặc "người trẻ". Mẫu:
- Hôn nhân, gia đình: áp lực cưới xin, bị hỏi chuyện chồng con, ở chung với bố mẹ, gửi tiền về quê, ngại về nhà dịp lễ Tết.
- Công việc không thuận lợi: bị cắt giảm, thất nghiệp, đổi việc không được, lương không theo kịp giá cả, sếp, bị so sánh với đồng nghiệp.
- Tiền: giá thuê nhà, trả góp, tiết kiệm chưa được.
- Quan hệ: cô đơn, bạn bè xa dần, hẹn hò.
- Bản thân: lạc hướng, sợ tụt lại sau bạn bè, mạng xã hội.
Thêm một lượt "xu hướng đang nói nhiều" (tin tức, khảo sát, Google Trends Việt Nam) để bắt áp lực mới theo mùa.

## Nguồn, theo thứ tự tin cậy
1. SEEDS thật của người dùng và bình luận kênh (loai = `seed`, có đồng ý, đã ẩn danh).
2. Báo chí và khảo sát có ngày, có người chịu trách nhiệm (loai = `bao`).
3. Bài đăng và bình luận công khai ở diễn đàn, mạng xã hội (loai = `cong-dong`): chỉ đọc để thấy mẫu chung.
Một áp lực cần **ít nhất 2 nguồn độc lập** (khác tên miền), và nên có ít nhất một nguồn trong 45 ngày gần nhất. Không có thì vẫn ghi được, nhưng script cảnh báo và dòng đó chỉ dùng như ý bền theo mùa (tối đa 2 ý mỗi 7 ngày), không tính vào 5 ý từ TIN_HIEU mỗi tuần.

## Cách ghi bằng chứng
- `y`: diễn đạt lại bằng lời mình, tối đa 30 từ. Không chép nguyên văn câu của ai.
- Không ghi tên, tài khoản, số điện thoại, email, link trang cá nhân. Chỉ ghi nguồn chung ("bình luận dưới bài báo X").
- Một người kể một chuyện riêng không phải áp lực chung. Chỉ lấy khi thấy lặp lại ở nguồn khác.

## Từ một áp lực thành một dòng TIN_HIEU
Mỗi dòng phải có:
- `ap_luc`: một câu đời thường, nói đúng áp lực (ví dụ "Cuối năm bị hỏi bao giờ cưới trong bữa cơm").
- `khoanh_khac`: một cảnh cụ thể, có ai, ở đâu, tay đang làm gì.
- `cau_noi_tham`: câu người xem nói thầm trong đầu, tối đa 14 từ, không từ cấm của policy-guard.
- `do_manh` 1–5: nguồn lặp nhiều hay ít, mới hay cũ.
- `co_rui_ro`: bắt buộc nếu nhóm là hôn nhân, gia đình, mất việc, nợ, mất mát, sức khỏe.

## Lằn ranh đỏ
- Không khuyên ly hôn, bỏ việc, vay mượn, đầu tư. Chỉ đồng hành.
- Không đứng về một bên trong chuyện vợ chồng, cha mẹ con cái.
- Không chẩn đoán, không gán nhãn tâm lý.
- Không dựng chuyện thật. Tình huống ghép thì không gắn nhãn "có thật".
- Không tìm hay đưa lên thông tin của một người cụ thể.
