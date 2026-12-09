---
name: radar-voice-director
version: "1.1.2"
description: Chỉ đạo giọng đọc cho kênh Radar Tài Chính (giọng nam chuyên gia phân tích tài chính, 38-48 tuổi, trung trầm, điềm tĩnh, có trọng lượng). Dùng khi viết hoặc sửa lời đọc (voiceoverTts) của Radar, chọn mẫu giọng clone cho VieNeu-TTS, hoặc chấm một file WAV giọng đọc có đạt brief không.
---

# Chỉ đạo giọng đọc Radar Tài Chính

Brief giọng nằm ở `references/voice_brief.md`. Brief mô tả **giọng mong muốn**, nhưng VieNeu-TTS clone giọng từ mẫu âm thanh nên không nhận brief làm lệnh. Brief được áp dụng qua 3 đòn bẩy:

1. **Mẫu tham chiếu**: chọn đoạn mẫu có chất giọng và nhịp đúng brief (`references/voice_registry.md`).
2. **Cách viết lời đọc**: dấu câu, độ dài câu, vị trí con số quyết định nhịp nghỉ và chỗ nhấn (`references/script_prosody_rules.md`).
3. **Kiểm tra sau khi đọc**: đo file WAV bằng `scripts/voice_qa.py`, rồi người nghe duyệt (`references/voice_qa_checklist.md`).

## Quy trình

1. Đọc `references/voice_brief.md` và `references/script_prosody_rules.md` trước khi viết hoặc sửa lời đọc.
2. Tra voice ID trong `references/voice_registry.md` (mục "Khả năng từng giọng"). Viết `voiceoverTts` theo luật nhịp: giọng chưa xác nhận đọc chữ số thì viết số bằng chữ; giọng đã xác nhận thì được viết chữ số kiểu Việt theo đúng các dạng đã thử. Phiên âm viết cách bằng khoảng trắng, không dùng gạch ngang.
3. Có file WAV mới thì chạy `python3 scripts/voice_qa.py <file.wav> --text "<lời đọc>"`, báo kết quả đo.
4. Nói rõ phần nào đã đo được và phần nào chỉ người nghe mới đánh giá được (xem "Giới hạn").
5. Giọng mới đã clone thì ghi vào `references/voice_registry.md`, gồm cả khả năng đọc chữ số và tốc độ đo được của chính giọng đó. Không lấy số của giọng khác.

## Giới hạn (bắt buộc nói thật)

- **Claude không nghe được âm thanh.** Chỉ đo được kỹ thuật: độ dài, tần số lấy mẫu, âm lượng, quãng lặng, tốc độ đọc. Giọng có "dày, ấm, có độ vang", "bản lĩnh" hay không là việc của người nghe. Không được khẳng định giọng đạt brief khi chưa có người nghe xác nhận.
- Các ngưỡng trong `scripts/voice_qa.py` là **mặc định khởi điểm**, không phải chuẩn ngành. Chỉnh lại sau khi nghe vài file thật.
- Skill này **không** đặt số cảnh hay khoảng số từ. `flowbridge-policy-guard` là nguồn chuẩn duy nhất cho các số đó; kênh Radar có profile `radar` ở `flowbridge-policy-guard/references/radar.md` và `scripts/gatekeeper_radar.js`. Đừng tự đặt số khác ở đây.
- Repo công khai: không ghi IP máy chủ, ID Google Sheet, khóa API vào skill.
