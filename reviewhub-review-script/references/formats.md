# Thư viện format review

Mỗi format là một **khung kể chuyện**, không phải template từ ngữ. Video chỉ có 24 giây, 5 cảnh, nên mỗi format chỉ giữ **một nhịp cho mỗi cảnh** theo bản đồ ở cuối file. Giá chỉ ở cảnh PRICE.

## Cách chọn
1. Loại format không đủ điều kiện dữ liệu (cột "Cần có").
2. Loại format nằm trong 5 video gần nhất (`recent_formats`). Cùng format + cùng ngành hàng trong 10 video gần nhất cũng loại.
3. Trong phần còn lại, ưu tiên format hợp ngành hàng nhất. Nếu có `formula` từ viral research, ưu tiên format khớp pattern đang chạy tốt.
4. Chọn 1 chính + 1 dự phòng. Không có format nào đủ điều kiện thì chọn F05 và ghi vào `flags.missing` dữ liệu còn thiếu.

## Danh sách

| ID | Tên | Khi hợp | Cần có | Xương sống |
|---|---|---|---|---|
| F01 | Có nên mua? (tổng hợp đánh giá) | mọi ngành, nhiều review | review_count đủ, có review xấu | Câu hỏi mua → người khen nói gì → người chê nói gì → kết luận theo nhóm người dùng |
| F02 | Quảng cáo nói vs người mua nói | đồ có lời quảng cáo mạnh | description + review | Lời hứa → thực tế qua review → chỗ khớp/lệch → ai vẫn nên mua |
| F03 | Rẻ vs đắt cùng loại | đồ có nhiều mức giá | dữ liệu 2 sản phẩm | Hai món → khác nhau ở đâu → đáng tiền ở điểm nào → chọn theo nhu cầu |
| F04 | Test có thể quan sát | đồ dùng được thử nhanh | `real_test` của fen | Đặt phép thử → kết quả → điểm bất ngờ → kết luận |
| F05 | Nỗi đau trước, giải pháp sau | mặc định an toàn | pain rõ trong review/mô tả | Tình huống quen thuộc → hậu quả → sản phẩm xử lý ra sao → giới hạn |
| F06 | Giải mã thành phần/thông số | mỹ phẩm, đồ ăn, điện tử | description có thành phần/thông số | Dịch thông số ra ý nghĩa đời thường → cái đáng quan tâm → cái là chiêu |
| F07 | Ai KHÔNG nên mua | đồ dễ mua nhầm | điểm yếu rõ từ review | 3 nhóm không nên mua → nhóm nên mua → cách chọn đúng |
| F08 | Giá thật | đồ dùng lâu/nhiều lần | price, có thể tính giá/lần dùng | Hook hỏi về độ bền hoặc dùng nhiều lần (không nêu giá) → bằng chứng bền → đánh giá người mua → giá và giá/lần dùng ở cảnh PRICE → đáng hay không |
| F09 | Dùng sai vs dùng đúng | đồ có thao tác dễ sai | hướng dẫn trong description/review | Lỗi hay gặp → hậu quả → cách đúng → mẹo |
| F10 | Đọc bình luận 1 sao | đồ nhiều review hỗn hợp | review tiêu cực thật | Mở bằng chê mạnh nhất → phân tích có đáng tin không → đảo chiều hoặc xác nhận |
| F11 | Checklist trước khi mua | ngành dễ mua hớ | kiến thức ngành từ description | 3-4 tiêu chí → sản phẩm đạt mấy tiêu chí → kết luận |
| F12 | Top 3 trong tầm giá | khi có 3 sản phẩm cùng loại | dữ liệu 3 sản phẩm | Tiêu chí chọn → xếp hạng ngắn → ai hợp món nào |

## Lưu ý
- F04 không dùng được nếu fen chưa đưa `real_test`. Không giả lập kết quả thử.
- F03, F12 cần dữ liệu nhiều sản phẩm; workflow chọn 1 sản phẩm/ngày thì thường không đủ điều kiện, hãy báo thiếu thay vì bịa so sánh.
- Ghi `format_id` vào output để workflow lưu lịch sử và dùng cho `recent_formats` lần sau.

## Bản đồ vào 5 cảnh (24 giây)

| ID | HOOK (4s) | PRODUCT_INTRO (6s) | SOCIAL_PROOF (6s) | PRICE (4s) | CTA (4s) |
|---|---|---|---|---|---|
| F01 | nghi vấn: nên mua không | một điểm nổi bật khiến người ta mua | người khen và người chê nói gì | giá bằng chữ + kết luận theo nhóm người dùng | giỏ hàng, góc trái |
| F02 | lời hứa của quảng cáo | thực tế khớp hay lệch ở một điểm | phản hồi người mua về điểm đó | giá + ai vẫn nên mua | giỏ hàng, góc trái |
| F03 | hai món, khác nhau chỗ nào | điểm khác nhau chính | phản hồi hai bên | hai mức giá, chọn theo nhu cầu | giỏ hàng, góc trái |
| F04 | phép thử cần quan sát | kết quả thử (cần `real_test`) | điểm bất ngờ hoặc phản hồi trùng khớp | giá + kết luận | giỏ hàng, góc trái |
| F05 | tình huống quen thuộc là nỗi đau | sản phẩm xử lý ra sao ở một điểm | phản hồi người mua + giới hạn | giá + ai không hợp | giỏ hàng, góc trái |
| F06 | thông số này nghĩa là gì | dịch thông số ra đời thường | cái đáng quan tâm so với cái là chiêu | giá + nhận xét | giỏ hàng, góc trái |
| F07 | ai không nên mua | nhóm không nên mua và vì sao | phản hồi chê có thật | giá + nhóm nên mua | giỏ hàng, góc trái |
| F08 | hỏi về độ bền, dùng nhiều lần | bằng chứng bền | đánh giá người mua về độ bền | giá và giá/lần dùng (tính từ input) | giỏ hàng, góc trái |
| F09 | lỗi dùng sai hay gặp | hậu quả và cách đúng | mẹo từ đánh giá người mua | giá + nhận xét | giỏ hàng, góc trái |
| F10 | trích bình luận chê mạnh nhất | phân tích có đáng tin không | các phản hồi khác xác nhận hay đảo chiều | giá + kết luận | giỏ hàng, góc trái |
| F11 | tiêu chí chọn sản phẩm ngành này | sản phẩm đạt mấy tiêu chí | bằng chứng cho tiêu chí chính | giá + kết luận | giỏ hàng, góc trái |
| F12 | ba món cùng tầm giá | tiêu chí chọn | xếp hạng ngắn | giá món nên chọn + ai hợp món nào | giỏ hàng, góc trái |

Cảnh 5 luôn phải có cụm "giỏ hàng" và "góc trái". Bảng chỉ là khung ý, lời thoại vẫn phải qua checklist số từ và gatekeeper.
