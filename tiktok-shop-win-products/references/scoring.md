# Cách chấm điểm (tổng 100)

Trước khi chấm, script loại hàng rác/hàng ảo. Mọi ngành đều được giữ (từ 1.4.0); thời trang và phụ kiện điện thoại chỉ bị loại khi chạy với `--exclude-fashion`. So khớp **nguyên từ** (có khoảng trắng hai đầu), không so chuỗi con: "Snack táo", "Cháo yến mạch" được giữ, "Áo thun" bị loại khi bật `--exclude-fashion`. Dùng cụm rõ nghĩa ("áo chống nắng", không phải "chống nắng") để kem chống nắng không bị loại nhầm.

Mỗi thành phần quy về 0 đến 1 rồi nhân trọng số. Phần percentile tính **trong cùng một lô dữ liệu**, nên điểm chỉ so được trong cùng một lần chạy.

| Thành phần | Điểm | Cách tính |
|---|---|---|
| Động lượng | 30 | Số đã bán tăng mỗi ngày giữa 2 snapshot, percentile. Không có snapshot cũ: percentile tổng đã bán × 0.7 (proxy, độ tin cậy thấp) |
| Tăng tốc | 10 | Cần 3 snapshot. `(tốc độ kỳ này − tốc độ kỳ trước) / tốc độ kỳ trước`, percentile. Bỏ qua khi kỳ trước bán dưới 1 đơn/ngày. Thiếu dữ liệu: 0.5 |
| Giai đoạn sớm | 10 | Tăng trong kỳ chia cho tổng đã bán (cao = đang lên từ nền thấp). Có số creator thì trộn thêm (ít creator = tốt) |
| Social proof | 15 | 60% sao (3.5 = 0, 5 = 1) + 40% lượng đánh giá (log, percentile). Feed AccessTrade không có sao: 0.5, cần Apify |
| Tiền | 20 | 40% khoảng giá mục tiêu (trong khoảng = 1, ngoài giảm dần) + 60% percentile **tiền hoa hồng mỗi đơn** (`commissionAmount`, hoặc giá × %) |
| Tỷ lệ duyệt ngành | 5 | Từ file đơn hàng AccessTrade (`--orders`): đơn duyệt / (duyệt + hủy) của ngành, cần ≥ 5 đơn. Thiếu: 0.5 |
| Chất lượng shop | 10 | Sao shop nếu có, không có thì 0.5 |

## Cờ cảnh báo
- `đang chững/giảm`: số bán không tăng giữa 2 snapshot
- `đang tăng tốc +X%`: tăng tốc từ 50% và động lượng nằm nửa trên (tín hiệu tốt, ưu tiên xem)
- `tốc độ bán đang chậm lại`: tăng tốc từ −30% trở xuống
- `rating thấp`: dưới 4.0
- `ít đánh giá so với số bán`: trên 500 đơn mà đánh giá dưới 0.5% số bán, kiểm tra tay
- `ngành hay bị hủy (duyệt X%)`: tỷ lệ duyệt dưới 75%
- `hoa hồng mỗi đơn thấp`: dưới `--min-commission`
- `nhiều creator đang bán, dễ bão hòa`: chỉ khi có số creator
- `giá ngoài khoảng mục tiêu`
- `mới xuất hiện trong dữ liệu`: chưa có trong snapshot cũ, chưa đo được tốc độ

## File đơn hàng (`--orders`)
JSON hoặc CSV từ API AccessTrade `GET /v1/order-list?since=...&until=...` (nên lấy 30–90 ngày). Script đọc `category_name` (hoặc `product_category`), `order_approved`, `order_reject`; dạng mỗi dòng một đơn thì đọc `status` (1 duyệt, 2 hủy). Tên ngành khớp với cột `category` của snapshot khi bằng nhau hoặc chứa nhau.

## Giới hạn cần nói với người dùng
- Số đã bán thường làm tròn và cập nhật trễ. Snapshot nên cách 5 đến 7 ngày.
- Điểm không biết sản phẩm có giấy phép hay bị hạn chế quảng cáo không.
- Trọng số là điểm khởi đầu. Người dùng ưu tiên khác thì sửa `WEIGHTS` trong `scripts/score_products.py`.
