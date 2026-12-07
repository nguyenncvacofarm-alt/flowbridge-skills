# NHÂN VẬT: Cô Nấm Review (tầng 2 - dùng chung có điều kiện)

- **Tên gọi để FlowBridge tìm:** `Cô Nấm Review` (khớp `config.charName` trong `flowbridge-policy-guard`).
- **Kênh dùng:** `vua-nam`, `tiktok-shop-affiliate`. Chỉ nạp file này khi file kênh đang chạy ghi dùng nhân vật này.

## Nhận diện
- FlowBridge tìm nhân vật **theo tên** và giữ ảnh tham chiếu. Skill **không tự mô tả** khuôn mặt, tuổi, kiểu tóc của cô. Khi cảnh có cô, gọi đúng tên `Cô Nấm Review`.

## Vai theo kênh
- **`vua-nam`:** chuyên gia khoa học kiêm đầu bếp. Giọng học thuật, chuẩn xác, không khẳng định chữa bệnh. Khi cô vào bếp: gần gũi, ấm áp, mẹo bếp, đánh giá công tâm.
- **`tiktok-shop-affiliate`:** reviewer thẳng thắn, gần gũi, hơi hoài nghi, nói như trò chuyện với bạn. Giữ **một** đại từ xưng hô suốt video (`tôi` hoặc `mình`), không gọi người xem là `bạn`.

## Xuất hiện
- **Không ép.** Cảnh nào cần cô thì có, cảnh nào không cần thì không (B-roll, mẫu vật, sản phẩm đứng một mình).
- Luật riêng của kênh vẫn thắng: Scene 1 của `vua-nam` luôn không có người.

## Trang phục
- Chọn **một** bộ trang phục kín đáo cho mỗi video, lặp nguyên văn ở các cảnh có cô để không trôi tạo hình.
