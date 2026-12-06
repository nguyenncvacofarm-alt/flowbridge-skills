# Snapshot hằng ngày bằng AccessTrade (miễn phí)

File: `assets/n8n-accesstrade-daily-snapshot.json`. Import vào n8n, làm theo ghi chú trong workflow.

## Luồng
Hằng ngày 6h → Config (mọi node có hậu tố ` - reviewhub` để khỏi lẫn với workflow khác) → **AccessTrade - Lấy sản phẩm - reviewhub** (`GET https://api.accesstrade.vn/v2/tiktokshop_product_feeds?sort_field=BEST_SELLERS&limit=50`, tự lật trang bằng `page_token`, tối đa 5 trang = 250 sản phẩm) → chuẩn hóa + gắn ngày → ghi tab `snapshots` (key = ngày + productId, chạy lại trong ngày không trùng) → đọc lại toàn bộ tab → tìm sản phẩm tăng vọt → báo Telegram.

Lỗi API đi nhánh **Telegram - Báo lỗi - reviewhub**, không lặng lẽ thiếu dữ liệu.

## Cột tab `snapshots`
`key, snapshot_date, productId, title, shopName, category, priceMin, originalPriceMin, unitsSold, commissionRate, commissionAmount, url`

`priceMin` lấy giá sale, không sale thì lấy giá gốc (AccessTrade chỉ trả `sales_price` khi đang sale).

## Cảnh báo tăng vọt
Cần 3 mốc (hôm nay, ~7 ngày trước, ~14 ngày trước, mỗi khoảng ≥ 5 ngày), nên bắt đầu báo sau khoảng 2 tuần. Điều kiện báo: tốc độ bán tăng từ `spikeThreshold` (mặc định 50%) so với tuần trước **và** từ `minVelocity` (mặc định 20) đơn/ngày. Chỉnh ở node Config.

## Danh sách tiềm năng
Mỗi sản phẩm bị báo tăng vọt cũng được ghi vào tab `san_pham_tiem_nang` (key = productId, báo lại thì cập nhật dòng cũ). Header:
`key, productId, detected_date, title, category, price, commission_per_order, velocity_per_day, accel_pct, url, trang_thai`
`trang_thai` do người dùng tự ghi (đã quay / bỏ qua), workflow không đụng tới. Tab này sau này là nguồn cho node 5 của workflow chính.

## Kiểm chứng feed (3 ngày đầu)
Chọn 3–5 sản phẩm, so `unitsSold` trên Sheet với trang TikTok Shop thật. Nếu số đứng yên nhiều ngày dù sản phẩm đang bán, feed cập nhật chậm: dùng workflow Apify (`references/apify-actors.md`) cho các sản phẩm top.

## Chấm điểm đầy đủ
Tải tab `snapshots` về CSV, đưa cho skill chạy `--sheet`. Thêm `--orders` (API `order-list`) để tính tỷ lệ duyệt theo ngành.

## Dung lượng
Khoảng 250 dòng/ngày, 7.500 dòng/tháng. Sau 3 tháng nên xóa các ngày cũ hơn 60 ngày.
