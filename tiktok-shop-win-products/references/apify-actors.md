# Actor Apify cho TikTok Shop (nguồn bổ sung)

> Nguồn mặc định là AccessTrade, miễn phí (`accesstrade-snapshot.md`). Dùng Apify khi cần sao, số đánh giá, số creator, khi feed AccessTrade cập nhật chậm, hoặc khi cần tìm theo từ khóa. Lưu ý: sản phẩm Apify tìm thấy có thể **không có trong chương trình AccessTrade**, tức là không gắn được link affiliate.

Thông tin tổng hợp từ trang Apify Store tháng 12/2026. Giá, giới hạn gói free và schema do tác giả actor quyết định và có thể đổi: luôn mở trang actor kiểm tra lại trước khi chạy. Đây là actor cộng đồng, không phải API chính thức của TikTok, có thể hỏng khi TikTok đổi giao diện, và việc thu thập dữ liệu có thể trái điều khoản dịch vụ của TikTok.

## Actor đã chạy được ở Việt Nam: `cunning_soil` (mobile API)
Lấy **từng sản phẩm theo ID**, không tìm theo từ khóa. Input dùng trong workflow Cô Nấm:
```json
{ "productInput": "https://shop.tiktok.com/view/product/<productId>", "region": "VN", "outputMode": "full_readable" }
```
Kết quả có `sales_count` (số nguyên chính xác), `review_score`, `review_count`, `store_rating`, giá bán/giá gốc, `stock`. Đã kiểm 12/2026: 228.281 đơn, 4,7 sao, 9.468 đánh giá, khớp trang TikTok Shop thật (228,9K, 4,7, 9,5K). Dùng để kiểm chứng top 10–20 sản phẩm mỗi ngày, rồi đánh dấu sản phẩm lệch hơn 20% so với feed AccessTrade. Chưa kiểm tra giá mỗi lần chạy: xem trang actor trước khi lên lịch.
Link rút gọn: bước giải mã bằng HTTP bị TikTok chặn (trang Security Check), `productId` lấy từ feed AccessTrade nên không cần bước này; nếu cần, tắt Follow Redirect và đọc header `location` (chưa thử).

`lentic_clockss/tiktok-shop-scraper` chạy FAILED cả 3 từ khóa (12/2026), chưa rõ lý do. `locaihost/tiktok-shop` không tìm từ khóa được ở VN (chỉ theo danh mục, bản beta, free tối đa 100 sản phẩm/lần, có `soldCount`, `soldPerDay`).

## Ứng viên tìm theo từ khóa (thử theo thứ tự)

| Actor | Ghi chú |
|---|---|
| `lentic_clockss/tiktok-shop-scraper` | Mô tả hỗ trợ nhiều vùng gồm VN, giá từ khoảng $2.2/1.000 kết quả. **Thử đầu tiên cho thị trường VN** |
| `UnseenUser/TikTok-Shop-Scraper` | Các mode: tìm theo từ khóa, catalog cả shop, chi tiết sản phẩm, review, sản phẩm của creator. Gói free chỉ 5 kết quả mỗi lần chạy |
| `lergassy/tiktok-shop-scraper` | Từ khóa, danh mục, bảng best-seller, shop, link sản phẩm. Phần mô tả chỉ ghi rõ US/UK |
| `arcadium/tiktok-shop-products` | Giá, tồn kho, số đã bán, rating. US/UK |

Cách chọn: chạy thử 20 sản phẩm theo một từ khóa trong niche với `region` VN, rồi **so số đã bán với trang TikTok Shop thật**. Actor nào lệch ít và có đủ giá, số bán, rating thì dùng.

## Input mẫu (kiểm tra lại schema trên trang actor)

```json
{ "mode": "keywordSearch", "region": "vn", "query": "nấm", "maxResults": 50 }
```
Mỗi actor đặt tên trường khác nhau (`query`/`keywords`, `region`, `maxResults`...). Script chấm điểm đã chịu được nhiều kiểu tên cột đầu ra.

## Chi phí (tham khảo, kiểm tra lại giá trên trang actor)
Free plan: $5 usage mỗi tháng, hết là bị chặn đến chu kỳ sau, không rollover. Giả định giá khoảng $2.2/1.000 kết quả (theo mô tả actor `lentic_clockss`):

| Lịch chạy | Kết quả/tháng | Chi phí ước tính |
|---|---|---|
| Hằng ngày, 3 từ khóa × 50 | 4.500 | ~$9.9 (vượt free) |
| Cách 2 ngày, 3 × 30 | 1.350 | ~$3.0 |
| Cách 3 ngày, 3 × 30 | 900 | ~$2.0 |
| **Hằng tuần, 3 × 50 (mặc định)** | 600 | **~$1.3** |

Cộng thêm khoảng 30% dự phòng. Chạy thử 5 đến 10 kết quả trước khi chạy thật. Tránh chế độ lấy review hoặc toàn bộ catalog shop vì tốn kết quả. Không tạo nhiều tài khoản free để lấy thêm credit (vi phạm điều khoản Apify).

Cấp độ chạy (Nhanh/Chuẩn/Sâu) nằm ở `levels.md`; bảng trên dùng để chọn lịch phù hợp từng cấp.

## Ghép vào n8n
File `assets/n8n-apify-weekly-snapshot.json` gồm: Schedule (thứ Hai 7h) → Config (từ khóa, region, maxResults, actorId) → tách từ khóa → HTTP Request gọi API Apify `run-sync-get-dataset-items` → chuẩn hóa cột + gắn `snapshot_date` → ghi Google Sheet (key = ngày + productId nên chạy lại cùng ngày không trùng). Cột Sheet: `key, snapshot_date, keyword, productId, title, price, unitsSold, rating, reviewCount, shopName, shopRating, url, commission, creators`.

Sau khi có ít nhất 2 lần chạy cách ≥5 ngày: tải cả Sheet về CSV, đưa cho skill chạy `--sheet`.

## Việc hỏi người dùng nếu chưa rõ
- Đã có tài khoản Apify và token chưa
- Niche, từ khóa, khoảng giá
- Ngân sách mỗi tháng cho dữ liệu (gói free quá nhỏ để chạy thật)

## Lưu ý đã kiểm tra trên trang actor `lentic_clockss/tiktok-shop-scraper`
- Giá theo dòng kết quả: $0,003 mỗi dòng (gói Free/Starter) cộng $0,005 mỗi lần chạy. 3 từ khóa × 50 dòng × 4 tuần ≈ $1,9/tháng, hơi cao hơn ước tính cũ $1,3. Gói Free ghi giới hạn 200 dòng mỗi lần chạy và 10 lần chạy, cần xem lại trên trang actor.
- `keywordSearch` chạy được cho vn. Dòng kết quả có `rowType`; chỉ dòng `product` là sản phẩm (số bán nằm ở `soldCount`).
- Run báo `FAILED` (HTTP 400 từ n8n) là actor tự lỗi, không phải lỗi token. Mở Apify Console → Runs → run đó → tab Log để xem lý do.
