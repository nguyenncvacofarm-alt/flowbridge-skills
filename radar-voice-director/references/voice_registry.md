# Sổ giọng đọc Radar Tài Chính

Mỗi giọng clone ghi một dòng. Không ghi IP, đường dẫn máy chủ hay khóa.

| Voice ID | Loại | Mẫu tham chiếu | Đã kiểm tra | Chưa xác nhận |
|---|---|---|---|---|
| `custom_nam_taichinh` | Nam, clone | WAV mono 24 kHz 16-bit, khoảng 8 giây, tách từ video mẫu | Đọc đúng câu thử có số thập phân, dấu chấm nghìn, `VN-Index`, `tỷ` (chủ kênh nghe xác nhận). Đo kỹ thuật: âm lượng trung bình khoảng -20 dB, đỉnh khoảng -3 đến -4 dB, không vỡ tiếng. Tốc độ đo bằng `voice_qa.py` khoảng 5,3-5,4 tiếng/giây khi đang đọc (script đếm `VN-Index` là 2 tiếng, đọc thật nhiều hơn nên số thật cao hơn một chút) | Chưa ghi nhận đánh giá nghe so với brief: độ dày, ấm, độ vang, tuổi giọng, độ có trọng lượng |
| `custom_co_tai_chinh` | Nữ ("cô"), clone | Chưa ghi | Là giọng cấu hình trước đó của workflow Radar | Chưa ghi |

## Khả năng từng giọng
Mỗi giọng có thể khác nhau về khả năng đọc chữ số và tốc độ. **Không dùng số của giọng này cho giọng khác.**

| Voice ID | Đọc chữ số (`reads_digits`) | Tốc độ khi đang đọc | Ghi chú |
|---|---|---|---|
| `custom_nam_taichinh` | **Có** (chủ kênh xác nhận trên câu thử, xem dưới) | khoảng 5,2-5,4 tiếng/giây (`voice_qa.py`, mẫu 8 giây) | Quãng lặng giữa câu khoảng 0,3-0,4 giây ở dấu phẩy |
| `custom_co_tai_chinh` | Chưa kiểm tra, coi như **không** | Chưa đo | Viết số bằng chữ |

- Câu thử đã đọc đúng: `VN-Index tăng 1,25% lên 1.280 điểm, thanh khoản đạt 18.500 tỷ đồng, khối ngoại bán ròng 320 tỷ.` (số thập phân dấu phẩy, `%`, dấu chấm nghìn, `tỷ`, `VN-Index`).
- **Đã kiểm tra lại 20/12/2026 (chủ kênh nghe và xác nhận chuẩn, không sai chữ nào, 14 câu):** `custom_nam_taichinh` **đọc đúng chữ số, không cần viết khác đi**, và phân biệt được dấu phẩy (thập phân) với dấu chấm (ngăn nghìn), kể cả cặp `14,245` (mười bốn phẩy hai trăm bốn mươi lăm) và `14.245` (mười bốn nghìn hai trăm bốn mươi lăm). Kịch bản thử:
  `Lãi suất tăng lên 1,25% trong phiên. Chỉ số giảm 0,5 điểm. Quỹ mua thêm 14,245 tấn vàng. Tăng trưởng đạt 3,2%. Giá dầu đứng ở 78,50 đô la. VN-Index đóng cửa ở 1.280 điểm. Thanh khoản đạt 18.500 tỷ đồng. Quỹ nắm giữ 1.039 tấn vàng. Khối ngoại bán ròng 2.350 tỷ đồng. Có 14.245 tấn trong kho. Lượng vàng nắm giữ đạt 1.039,5 tấn. Vốn hóa đạt 12.450,75 tỷ đồng. Con số 14,245 và con số 14.245 là hai số khác nhau. Tăng 1,280 so với 1.280.`
  Quy chuẩn: **dấu phẩy là thập phân, dấu chấm là ngăn nghìn**. Với giọng này, viết số thành chữ ("mười bốn phẩy hai bốn năm") là **sai**: không cần thiết và không đối chiếu được với bài gốc.
- **Đã kiểm tra thêm 20/12/2026 (chủ kênh nghe, không sai chữ nào):** số âm `-3,2%`, khoảng `5-7%`, ngày `18/12`, năm `2027`, tháng `1/2027`, `S&P 500`, số lớn `1,2 triệu tỷ`, dấu `+2,5%`, `4.020 đô la`. Kịch bản thử:
  `Giá vàng giảm -3,2% trong tuần. Lãi suất dự kiến ở mức 5-7%. Cuộc họp diễn ra vào ngày 18/12. Giá phục hồi từ quý hai năm 2027. Cuối năm 2025 quỹ nắm giữ 1.070 tấn. Chỉ số S&P 500 tăng 1,2%. Tháng 1/2027 Fed có thể tăng lãi suất. Giá đạt 4.020 đô la một ounce. Khối ngoại mua ròng 1,2 triệu tỷ đồng. Vàng tăng +2,5% so với tuần trước.`
  **Kết luận: mọi con số viết bằng chữ số, không có ngoại lệ, không diễn giải thành chữ.** Lưu ý nhịp: cụm thời gian đầu câu cần dấu phẩy sau nó để giọng ngắt đúng (`Tháng 1/2027, Fed có thể tăng lãi suất.`); Gatekeeper tự thêm.
- **Chưa thử (cũ, nay đã thử xong, giữ để tra lịch sử):** số âm (`-3,2%`), dấu `+`, năm (`2026`), khoảng (`5-7%`), ngày (`07/12`), `$`, số có chữ (`S&P 500`, `Q3`), số rất lớn (`1,2 triệu tỷ`), nhiều số liền nhau trong một câu. Muốn dùng kiểu nào thì đọc thử trước rồi ghi vào đây.
- Mức 3,3-3,5 tiếng/giây từng ghi trong tài liệu kênh Radar cũ thuộc một giọng khác (không rõ id), **không áp dụng** cho `custom_nam_taichinh`. Với tốc độ 5,2-5,4, bản tin 280-320 tiếng đọc xong trong khoảng 55-60 giây (chưa tính nhịp nghỉ giữa scene); bản 190-230 tiếng chỉ ra 36-45 giây.

## Chọn giọng trong workflow Radar
Đổi `voiceKey` trong khối `CONFIG` của node "Parse + chuẩn bị script TTS" (`nam` hoặc `co`). Thêm giọng mới: thêm một dòng vào `voices`. Cột `Default_Voice` của PRODUCTION_WIDE ghi voice ID đã dùng.

## Chọn mẫu tham chiếu để clone
- Dài 3-8 giây theo workflow clone hiện tại, một người nói, không nhạc nền, không vang phòng, không tạp âm.
- Ưu tiên đoạn có **nhịp nghỉ tự nhiên và có nhấn giọng vào số hoặc luận điểm**. Giả định: giọng clone thường mang theo cách ngắt nghỉ và nhấn của mẫu (chưa kiểm chứng, so sánh hai mẫu khác nhau để biết).
- Mẫu đọc đều đều, kéo âm cuối hoặc thủ thỉ sẽ cho giọng clone thiếu sức nặng, trái brief.

## Quy trình thêm giọng mới
1. Cắt mẫu: `ffmpeg -ss <bắt đầu> -t 8 -i <video> -vn -ac 1 -ar 24000 -c:a pcm_s16le voice_ref.wav`
2. Clone qua workflow "VieNeu-TTS - Clone giọng", ghi voice ID.
3. Đọc thử câu mẫu có số liệu, chạy `scripts/voice_qa.py`, cho người nghe đánh giá theo `voice_qa_checklist.md`.
4. Ghi một dòng vào bảng trên.
