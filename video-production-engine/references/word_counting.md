# QUY TẮC ĐẾM TỪ (DÙNG CHUNG MỌI KÊNH)

Số cảnh, thời lượng và khoảng số từ của **từng kênh** nằm trong `channels/<channel_id>.md`. File này chỉ giữ cách đếm.

> **Nguồn chuẩn duy nhất:** `flowbridge-policy-guard` (`scripts/gatekeeper.js`). Nếu lệch, làm theo policy-guard và báo lại để sửa.

1. **Đếm trên `voiceover_tts`** (sau khi đã bung số và phiên âm), không đếm trên `voiceover_display`.
2. **Đếm theo tiếng đọc:** tách theo khoảng trắng **và** dấu gạch ngang. `coóc-đi-xép` = **3 từ**, vì giọng đọc đọc thành 3 tiếng.
3. **Viết phiên âm bằng khoảng trắng**, không dùng gạch ngang: `coóc đi xép mi li ta rít`, không viết `coóc-đi-xép mi-li-ta-rít`.
4. **Có cả mức tối thiểu và tối đa.** Câu quá ngắn cũng bị `flowbridge-policy-guard` đánh rớt (để trống tiếng trong clip). Nhắm vào **mục tiêu**, không chỉ nằm dưới mức tối đa.
5. **Số cảnh là cố định.** Không tự thêm, bớt cảnh hay đổi thời lượng so với file kênh.
