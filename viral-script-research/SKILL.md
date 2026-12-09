---
name: viral-script-research
version: 1.0.0
description: Nghiên cứu nội dung viral để học cách viết kịch bản video cho các kênh FlowBridge (radar tài chính, podcast, Vua Nấm). Dùng khi fen đưa link/transcript/caption video, dữ liệu từ tab Video Analysis hoặc Formula (do workflow nghiên cứu tuần và nhánh Telegram /hoc ghi vào), hoặc nói "phân tích video này", "vì sao viral", "rút công thức hook", "học cách viết kịch bản", "tìm góc mới cho kênh". Cũng dùng khi kịch bản bị lặp, hook nhàm, retention thấp và cần format/góc mới học từ video đang chạy tốt, kể cả khi fen không nói chữ "viral". Với reviewhub, skill này chỉ dùng để phân tích và rút cơ chế; phần viết kịch bản review dùng reviewhub-review-script.
---

# Viral Script Research

Biến video của người khác thành **cơ chế tái sử dụng**, rồi viết kịch bản gốc cho kênh của fen. Không sao chép.

## Nguồn chuẩn
`flowbridge-policy-guard` là nguồn chuẩn cho tên kênh, số cảnh, khoảng số từ. Skill này không tự đặt các con số đó. Nếu mâu thuẫn, policy-guard thắng. Không đọc được policy-guard thì nói rõ và hỏi, đừng đoán.

## Nguyên tắc
1. **Học cơ chế, không copy.** Cấm lấy nguyên câu, nguyên kịch bản, nguyên số liệu của video nguồn. Output là pattern + nội dung gốc.
2. **Không bịa dữ liệu.** Thiếu transcript hoặc metric thì ghi `confidence` thấp (số từ 0 đến 1, tối đa 0.5 khi không có transcript), không suy diễn số view. Không xem được hình thì không ghi nhịp cắt, nhạc hay biểu cảm, trừ khi fen dán mô tả hình.
3. **Phân biệt viral do nội dung và viral do kênh/trend.** Ưu tiên video có `outlier` cao (`outlier` = views chia max(follower, 1000)), `saveRate` và `shareRate` cao (đơn vị phần trăm trên views). Video của kênh lớn có view cao nhưng ít giá trị học.
4. **"Công thức" cần ≥3 video của ≥3 tác giả khác nhau lặp lại cùng cơ chế.** Ít hơn thì gọi là *giả thuyết* và đề xuất test A/B.

## Quy trình
1. **Nhận đầu vào**: (a) dòng trong tab `Video Analysis` (cột: key, nguon, author, views, outlier, engRate, shareRate, saveRate, hook_type, hook_text, hook_pattern, structure, quy_tac, confidence, trang_thai...). Bỏ dòng `trang_thai` là `bo` hoặc `can_xem`; dòng `nguon` là `tay` do fen gửi `/hoc`, `tuan` do workflow cào, (b) link + transcript fen dán, hoặc (c) chỉ có chủ đề. Trường hợp (c) chưa có dữ liệu để học: đề xuất chạy workflow research trước, không tự bịa "video viral".
2. **Pattern card** cho từng video theo `references/pattern-card.md`.
3. **Gom nhóm** các card theo cơ chế (hook, tension, payoff). Gắn nhãn *công thức* hoặc *giả thuyết* theo nguyên tắc 4.
4. **Chuyển thể sang kênh**: đọc đúng phần kênh trong `references/channels.md`, áp dụng bộ lọc giữ / biến đổi / bỏ.
5. **Viết**: 3 biến thể hook thuộc 3 loại khác nhau (để A/B) + 1 kịch bản đầy đủ theo cấu trúc của policy-guard. Mỗi kịch bản ghi `learned_from` (id pattern card).
6. **Chống lặp**: so với danh sách chủ đề/format gần đây fen đưa (nếu có). Trùng trục chủ đề hoặc trùng cấu trúc thì đổi góc trước khi xuất.

## Output
Mặc định markdown gồm: (1) bảng pattern đã rút kèm nhãn công thức/giả thuyết, (2) 3 hook, (3) kịch bản, (4) `learned_from` và danh sách điều chưa chắc. Nếu fen nói output cho n8n thì xuất JSON và giữ đúng tên trường theo schema workflow/Excel của kênh đó; không tự đổi tên trường.

## Trước khi xuất
- Không câu nào trùng nguyên văn video nguồn.
- Mọi con số trong kịch bản có nguồn trong input hoặc được đánh dấu cần kiểm chứng.
- Đã qua bộ lọc riêng của kênh trong `channels.md`.
- Hook được trả lời ở phần sau của video (không mở vòng lặp rồi bỏ).

## Với reviewhub
Workflow viết reviewhub đã tự đọc tab `Video Analysis`, gom theo cụm (kiểu hook + ngành) và dùng cùng luật nguyên tắc 4 (cần từ 3 video của 3 tác giả mới là công thức). Dùng skill này khi muốn đào sâu một cụm bằng tay, kiểm tra nhãn công thức/giả thuyết, hoặc học cho kênh khác. Khung cảnh của reviewhub là 5 cảnh (HOOK, PRODUCT_INTRO, SOCIAL_PROOF, PRICE, CTA) theo policy-guard.
