# Snapshot hằng ngày bằng AccessTrade (miễn phí)

File: `assets/n8n-accesstrade-daily-snapshot.json`. Import vào n8n, làm theo ghi chú trong workflow.

## Luồng
Hằng ngày 6h → Config (mọi node có hậu tố ` - reviewhub` để khỏi lẫn với workflow khác) → **AccessTrade - Lấy sản phẩm - reviewhub** (`GET https://api.accesstrade.vn/v2/tiktokshop_product_feeds?sort_field=BEST_SELLERS&limit=50`, tự lật trang bằng `page_token`, tối đa 5 trang = 250 sản phẩm) → chuẩn hóa + gắn ngày → ghi tab `snapshots` (key = ngày + productId, chạy lại trong ngày không trùng) → đọc lại toàn bộ tab → tìm sản phẩm tăng vọt → báo Telegram.

Lỗi API đi nhánh **Telegram - Báo lỗi - reviewhub**, không lặng lẽ thiếu dữ liệu.

## Ngành hàng (cột `category`)
Feed trả `category_chains` tối đa 3 cấp (`id`, `parent_id`, `local_name`, `is_leaf`). Node **Chuẩn hóa + gắn ngày** ghép từ gốc đến lá thành một chuỗi, ví dụ `Làm đẹp > Chăm sóc da > Serum`. Feed không trả tên ngành thì node đoán nhóm từ tên sản phẩm và ghi `(suy từ tên) Thời trang`, nên cột này không bao giờ trống. Hai node chấm điểm cũng tự đoán lại nếu đọc phải dòng snapshot cũ có `category` trống, để cùng một ngành không bị tách thành hai nhóm. Muốn lọc theo ngành cho từng dự án: lọc cột `category` chứa từ cần (ví dụ `Làm đẹp`).
Feed không có bộ lọc ngành (chỉ có `sort_field`, `limit`, `title_keywords`), và mỗi ngày chỉ lấy 250 sản phẩm bán chạy nhất, nên ngành bán yếu có thể không lọt top.

## Chọn sản phẩm lưu cho nhiều ngành
**Tăng vọt:** tầng A/B tính riêng cho từng ngành (ngành có sản phẩm đạt chuẩn A thì dùng A, không có thì nới xuống B; không có cả hai thì hôm đó ngành đó không có sản phẩm tăng vọt). Lưu `saveTopN` sản phẩm điểm cao nhất chung (Config, mặc định 1) cộng `perCategoryTop` sản phẩm tốt nhất của **mỗi ngành** có tăng vọt (mặc định 1), nên mỗi ngày mỗi ngành tăng vọt có 1 dòng, không bị top chung nuốt. Telegram báo chi tiết top 1 và liệt kê một dòng cho mỗi ngành (tối đa 15).
**Chấm điểm top ngày:** lấy `topN` chung rồi bổ sung cho mỗi ngành đủ `perCategoryTop` sản phẩm điểm cao nhất. Đặt `perCategoryTop` = 0 để chỉ lấy top chung.

## Cột tab `snapshots`
`key, snapshot_date, productId, title, shopName, category, priceMin, originalPriceMin, unitsSold, commissionRate, commissionAmount, url`

`priceMin` lấy giá sale, không sale thì lấy giá gốc (AccessTrade chỉ trả `sales_price` khi đang sale).

## Cảnh báo tăng vọt
Cần 3 mốc (hôm nay, ~7 ngày trước, ~14 ngày trước, mỗi khoảng ≥ 5 ngày), nên bắt đầu báo sau khoảng 2 tuần. Điều kiện báo: tốc độ bán tăng từ `spikeThreshold` (mặc định 50%) so với tuần trước **và** từ `minVelocity` (mặc định 20) đơn/ngày. Chỉnh ở node Config.

## Danh sách tiềm năng
Mỗi sản phẩm bị báo tăng vọt cũng được ghi vào tab `san_pham_tiem_nang` (key = productId, báo lại thì cập nhật dòng cũ). Header:
`key, productId, detected_date, title, category, price, commission_per_order, velocity_per_day, accel_pct, url, trang_thai, diem, nguon`
`trang_thai` do người dùng tự ghi (đã quay / bỏ qua), workflow không đụng tới. Tab này sau này là nguồn cho node 5 của workflow chính.

## Chấm điểm top mỗi ngày (tự động)
Node **Chấm điểm top ngày - reviewhub** chạy sau khi đọc tab `snapshots`: loại hàng rác theo nguyên từ (không loại ngành nào, từ 1.4.0), lọc khoảng giá và hoa hồng tối thiểu (Config: `priceMin`, `priceMax`, `minCommission`, `topN`), chấm theo trọng số của `scoring.md` (sao, đánh giá, shop, tỷ lệ duyệt chưa có trong feed nên tính 0.5). Báo top N lên Telegram và ghi vào tab tiềm năng với `nguon = cham_diem` (cảnh báo tăng vọt ghi `tang_vot`). Cùng một sản phẩm thì dòng được cập nhật, cột `trang_thai` của người dùng không bị đụng. Độ tin cậy ghi ngay đầu tin: SƠ BỘ (1 mốc), chuẩn (2 mốc), đầy đủ (3 mốc).

## Kiểm chứng feed (3 ngày đầu)
Chọn 3–5 sản phẩm, so `unitsSold` trên Sheet với trang TikTok Shop thật. Đã thử 12/2026: đa số sản phẩm khớp trang thật, số đã bán tăng theo thời gian trong ngày; một sản phẩm (CeraVe) lệch khoảng 10 lần, chưa rõ nguyên nhân (nghi mã sản phẩm trong feed khác trang đã xem: so mã số cuối trong link). Sản phẩm lệch thì đối chiếu bằng Apify (`references/apify-actors.md`).

## Chấm điểm đầy đủ
Tải tab `snapshots` về CSV, đưa cho skill chạy `--sheet`. Thêm `--orders` (API `order-list`) để tính tỷ lệ duyệt theo ngành.

## Dung lượng
Khoảng 250 dòng/ngày, 7.500 dòng/tháng. Sau 3 tháng nên xóa các ngày cũ hơn 60 ngày.
