# Kiểm tra giọng đọc

## A. Đo tự động (`scripts/voice_qa.py`)
```bash
python3 scripts/voice_qa.py file.wav --text "lời đọc (bằng chữ, hoặc có chữ số kiểu Việt nếu giọng đọc được chữ số)"
```
Cần `ffmpeg` và `ffprobe`. Chỉ dùng thư viện chuẩn của Python. Chữ số trong lời đọc được quy đổi ước tính sang số tiếng đọc để tính tốc độ (sai số vài tiếng với số lạ).

| Mục | Ngưỡng mặc định | Ý nghĩa nếu lệch |
|---|---|---|
| Tần số lấy mẫu / kênh | từ 24 kHz, mono | Mẫu quá thấp hoặc stereo |
| Đỉnh âm lượng | không quá -1 dB | Nguy cơ vỡ tiếng |
| Âm lượng trung bình | -24 đến -15 dB | Quá nhỏ hoặc quá to |
| Khoảng lặng giữa câu | không quá 1,0 giây | Ngắt nghỉ tùy tiện, kéo dài |
| Không có nhịp nghỉ nào | khi đoạn đọc dài hơn 6 giây | Có thể đọc đều đều |
| Lặng đầu / cuối | đầu không quá 0,5 giây, cuối không quá 0,8 giây | Cần cắt |
| Tốc độ khi đang đọc | 4,5-5,8 tiếng/giây | Brief yêu cầu "trung bình đến hơi nhanh" |

Đây là ngưỡng khởi điểm, chưa chuẩn hóa theo bản tin thật. Chỉnh trong `THRESHOLDS` đầu file script sau khi nghe vài file.

## B. Người nghe duyệt (script không đo được)
Chấm từng mục theo `voice_brief.md`:
- [ ] Nghe ra nam trưởng thành khoảng 38-48 tuổi, trung trầm, dày, ấm, có độ vang tự nhiên, không khàn, không quá tối.
- [ ] Rõ phụ âm cuối, tròn vành rõ chữ.
- [ ] Số liệu và luận điểm quan trọng được nhấn có chủ đích.
- [ ] Có nghỉ ngắn trước và sau luận điểm, không đều đều, không kéo âm cuối.
- [ ] Câu cảnh báo có cảm giác cấp thiết nhưng không cường điệu.
- [ ] Không giống MC truyền hình, quảng cáo, robot, tổng đài.
- [ ] Không diễn quá đà, không thủ thỉ, không gằn hét.
- [ ] Đọc đúng số thập phân, dấu chấm nghìn, tên riêng, viết tắt, đơn vị.

Báo kết quả cho từng mục. Mục nào chưa nghe thì ghi "chưa nghe", không ghi đạt.
