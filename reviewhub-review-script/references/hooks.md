# Hook cho review

Hook nằm ở cảnh 1 (4 giây, **11 đến 14 từ**): một ý, nói thẳng đối tượng, không mở bằng chào hỏi. Hook phải là **nghi vấn về một điểm nổi bật hoặc quy cách thật** của sản phẩm, để cảnh 2 trả lời trực tiếp. Không hứa điều sản phẩm không làm được.

Ràng buộc của kênh áp dụng cho mọi hook: không chữ số (số viết bằng chữ), không nêu giá, không ký hiệu, không từ cấm (xem SKILL.md).

| Loại (`hook_type`) | Khung (ví dụ đã điền, đếm từ) | Dùng khi |
|---|---|---|
| pain_point | "Bếp chật mà đồ nhiều, liệu kệ này có gọn thật không?" (12 từ) | nỗi đau rõ và sản phẩm có điểm nổi bật xử lý nó |
| curiosity_gap | "Hơn hai nghìn người mua món này, nhưng ít ai nhắc chi tiết này." (14 từ) | có số lượt bán thật; dùng đúng cụm `sold_spoken`, và **không nhắc lại số đó ở cảnh 3** |
| warning | "Món này tiện thật, nhưng có một nhóm người nên cân nhắc kỹ." (13 từ) | có điểm yếu thật từ review |
| contrarian | "Nhiều người khen cái kệ này, nhưng một chi tiết nhỏ mới đáng bàn." (14 từ) | review hỗn hợp |
| specificity | "Cái kẹp này chỉ làm đúng một việc, vậy nó làm có ổn không?" (14 từ) | sản phẩm đơn năng |
| question_binary | "Cái ấm này nên mua hay nên bỏ, nhìn kỹ chi tiết này đã." (14 từ) | nhiều review, cần kết luận |

Ví dụ chỉ là khung. Khi viết thật, điền biến rồi đếm lại bằng `word_draft`; ra ngoài 11 đến 14 từ thì sửa.

## Quy tắc
- 3 biến thể A/B/C thuộc 3 loại khác nhau, cùng một sản phẩm và cùng một format.
- Không dùng cùng `hook_type` với 3 video gần nhất.
- Con số trong hook phải có `evidence_ref` và viết bằng chữ theo đúng cụm đã chuyển sẵn từ input.
- Tránh clickbait không thanh toán được: nếu cảnh PRODUCT_INTRO không trả lời được hook thì đổi hook.
- Vocabulary `hook_type` ở đây có thể ánh xạ sang workflow nghiên cứu: pain_point, curiosity_gap giống nhau; warning, contrarian ≈ myth_busting; specificity, question_binary ≈ other; social_proof, comparison, before_after, shock_result, price_deal chỉ xuất hiện ở hook khi không vi phạm luật giá (price_deal chuyển sang cảnh 4).

## Góc nhìn giá (chỉ dùng ở cảnh 4, không phải hook)
Giá được nói **một lần, ở cảnh PRICE**, bằng cụm `price_spoken`. Đi kèm nhận xét thẳng của reviewer. Khung ví dụ: "Giá hai trăm nghìn đồng, dùng đều thì mỗi lần tính ra không đáng bao nhiêu." Chỉ nói "mỗi lần" khi số lần dùng tính được từ input, và viết con số bằng chữ.
