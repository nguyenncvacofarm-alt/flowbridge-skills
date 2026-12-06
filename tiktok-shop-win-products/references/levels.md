# Ba cấp độ chạy skill

Người dùng chọn cấp theo mục đích và ngân sách. Mặc định gợi ý Cấp 2 nếu đã có workflow Apify, Cấp 1 nếu chưa có dữ liệu. Cấp cao hơn chỉ đáng khi cần ra quyết định tốn tiền (nhập hàng, quay hàng loạt video).

| | Cấp 1 - Nhanh | Cấp 2 - Chuẩn (mặc định) | Cấp 3 - Sâu |
|---|---|---|---|
| Mục đích | Khảo sát niche, lấy ý tưởng | Chọn sản phẩm để làm video/bán thử | Quyết định đầu tư lớn, theo dõi niche lâu dài |
| Dữ liệu | Bảng dán/ảnh chụp, hoặc 1 snapshot AccessTrade/Apify | Snapshot AccessTrade hằng ngày (miễn phí), hoặc Apify hằng tuần | Snapshot AccessTrade hằng ngày + file đơn hàng `--orders` + Apify bổ sung sao/creator cho top sản phẩm |
| Snapshot cần | 1 | 2 (cách 5 đến 7 ngày) | 3 trở lên (đo tăng tốc) |
| Chi phí dữ liệu | 0đ | 0đ với AccessTrade (Apify hằng tuần khoảng $1 đến $2/tháng) | 0đ AccessTrade + Apify cho vài chục sản phẩm top, thường nằm trong $5 free |
| Script | `--level 1` (top 5) | `--level 2` (top 10) | `--level 3` (top 20, loại hàng chững / rating thấp / ngành hay hủy, bắt buộc có lịch sử) |
| Thời gian | vài phút | sau khoảng 7 ngày chụp | sau khoảng 14 ngày chụp |

## Cấp 1 - Nhanh
- Chạy `--level 1` nếu có file; nếu người dùng chỉ gửi ảnh chụp/bảng dán thì Claude tự đọc và chấm theo các tiêu chí trong `scoring.md`, không cần script.
- Chỉ là điểm sơ bộ: không có tốc độ tăng nên sản phẩm bán nhiều tổng nhưng đã bão hòa vẫn có thể lên top.
- Đầu ra: 5 sản phẩm đáng theo dõi, mỗi cái một dòng lý do và một dòng cần kiểm tra. Không kết luận "win". Cuối cùng gợi ý nâng lên Cấp 2 nếu muốn chắc hơn.

## Cấp 2 - Chuẩn
- Quy trình đầy đủ trong `SKILL.md`: `--sheet`, kiểm chứng top 5 trên trang thật, báo cáo top 10, góc content cho 3 sản phẩm đầu.
- Cảnh báo nếu hai snapshot cách nhau dưới 5 ngày.

## Cấp 3 - Sâu
Làm tất cả của Cấp 2 và thêm:
- Chạy `--level 3 --orders orders.json`; script từ chối chạy nếu chưa có lịch sử, khi đó hạ xuống Cấp 1 hoặc 2 và nói rõ lý do.
- Đối chiếu số đã bán của top 10 với nguồn thứ hai (EchoTik hoặc trang TikTok Shop thật), ghi lại độ lệch.
- Nếu actor có số creator, review, hoặc catalog shop: dùng để đánh giá bão hòa và mức cạnh tranh.
- Danh sách theo dõi (sản phẩm `mới xuất hiện`, chưa đo được tốc độ) để xét ở kỳ sau.
- Kế hoạch thử nghiệm nội dung cho top 3 trong 2 tuần: số video thử cho mỗi sản phẩm, chỉ số cần theo dõi (view, tỷ lệ click, đơn), và điều kiện dừng (vd: sau N video không có đơn thì bỏ).
- Nếu dùng thêm Apify: tính lại chi phí bằng bảng ở `apify-actors.md` trước khi bật. Gói free bị chặn khi hết credit, không tự tính thêm tiền.

## Khi nào nên lên cấp
- Cấp 1 → 2: muốn quyết định thật (nhập hàng, quay video) hoặc kết quả Cấp 1 có 2 đến 3 sản phẩm đáng thử.
- Cấp 2 → 3: top Cấp 2 đã khá chắc nhưng số tiền bỏ ra lớn, hoặc niche đổi nhanh nên cần theo dõi dày hơn.
- Hạ cấp: dữ liệu chưa đủ lịch sử, hoặc hết credit Apify.
