---
name: viral-hook-architect
description: Hệ thống thiết kế 3-Second Hook (Mắt trước – Tai sau) và cụm khóa ngữ cảnh (Context-Locked Clusters) cho các kênh video AI tự động (reviewhub, Cô Nấm Review, Vua Nấm, Healing Podcast) trên n8n & FlowBridge. Dùng khi xây dựng ma trận sinh Hook, viết Scene 1–2 giữ chân người xem, hoặc tối ưu tỷ lệ retention 3 giây đầu.
---

# Viral Hook Architect (3-Second Hook Engine)

Skill này giải quyết bài toán **giữ chân người xem trong 3 giây đầu tiên** và **triệt tiêu lỗi ghép ma trận phi logic** khi sản xuất kịch bản tự động hằng ngày. Mọi đầu ra từ skill này phải tuân thủ đồng thời luật đếm từ, từ cấm và khóa hình ảnh của `flowbridge-policy-guard`.

---

## 1. Kiến trúc 3-Second Hook (Mắt trước – Tai sau)

Trong 3 giây đầu của video ngắn, người xem quyết định dừng lại hay lướt qua dựa trên **tín hiệu thị giác** trước rồi mới đến **lời thoại**. Scene 1 bắt buộc chia làm 2 nhịp rõ rệt:

| Mốc thời gian | Vai trò giữ chân | Quy tắc hình ảnh (Visual Hook) | Quy tắc lời thoại (Audio Hook) |
| :--- | :--- | :--- | :--- |
| **0.0s – 1.5s** | **Cú đập thị giác (Mắt trước)** | Vào thẳng **hành động đang diễn ra** hoặc **chi tiết cận cảnh có độ tương phản/điểm cấn** (bóc gói, rót/ngâm, soi kết cấu, đặt vật đối chiếu, khoảnh khắc tĩnh lặng chạm tâm lý). **CẤM** mở màn bằng cảnh nhân vật đứng yên chào hỏi hoặc giơ sản phẩm tĩnh. | Mở câu bằng từ khóa chạm đúng tình huống, thói quen sai hoặc sự hoài nghi thực tế. Không rào đón (*"Hôm nay mình sẽ..."*, *"Bạn có biết..."*). |
| **1.5s – 3.0s** | **Khoảng hở tò mò (Tai sau)** | Giữ khung hình ổn định vào 1 điểm nhấn chủ đạo (`One Dominant Visual`), không đổi góc máy rối mắt. | Dừng lại ở **điểm nghi vấn hoặc phép thử (Open Loop)** — **CHƯA kết luận, CHƯA khen, CHƯA giải thích hết** để buộc người xem đi tiếp sang Scene 2. |
| **3.0s – Hết S1** | **Cầu nối sang Scene 2** | Chuyển động máy mượt sang cảnh chứng minh/giải thích ở Scene 2. | Kết câu gọn gàng trong ngân sách từ của kênh, giữ nhất quán 1 đại từ xưng hô (`tôi` hoặc `mình`). |

---

## 2. Nguyên tắc Cụm khóa ngữ cảnh (`Context-Locked Clusters`)

**CẤM** bốc ngẫu nhiên độc lập `Nỗi đau × Kiểu câu hỏi × Hành động`. Mỗi đơn vị trong ma trận phải là một **cụm đi liền thống nhất**:

```text
[Ngành hàng / Chủ đề] ──▶ [Tình huống / Nỗi đau thật] + [Góc mở đầu hợp lý] + [Hành động tay Scene 1 tương ứng]
