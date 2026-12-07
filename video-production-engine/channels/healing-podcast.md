# KÊNH: healing-podcast (Podcast chữa lành / Nam-podcast)

- **Profile gatekeeper:** `healing_podcast`
- **Nhân vật (tầng 2):** không dùng. Host Nam-podcast chỉ là một lựa chọn hình, không bắt buộc.

## Cấu trúc cảnh & số từ (`voiceover_tts`)
`[4, 10, 10, 6]` = 30s (Mở đầu → Chiêm nghiệm → Điều nhận ra → Kết). Tổng khoảng **61 từ TTS** (tối đa 69).

| Cảnh | Từ (khoảng) | Mục tiêu |
| :---: | :---: | :---: |
| `4s` | **10–14** | 12 |
| `6s` | **15–21** | 18 |
| `10s` | **28–36** | 32 |

## Bản sắc
- **Giọng điệu:** Trầm ấm, chậm rãi, chiêm nghiệm, giàu cảm xúc, có khoảng lặng tự nhiên.
- **Luật Scene 1:** Góc máy tĩnh hoặc dolly cực chậm. **Không ép cảnh nào phải có host.** Tuỳ chủ đề mà chọn: một vật hoặc khoảnh khắc đời thường, không gian yên bình, đạo cụ, hoặc host Nam-podcast. Mặt, tay và người có thể xuất hiện ở bất kỳ cảnh nào nếu câu chuyện cần, không ép có hoặc không. Khi nhân vật lộ mặt, giữ đúng ngoại hình theo ảnh tham chiếu. Host và micro studio chỉ là một lựa chọn, không phải mặc định.
- **Khóa nhất quán:** Giữ nguyên tông màu ấm (warm cinematic) xuyên suốt toàn tập; nếu host xuất hiện thì giữ nguyên trang phục tối giản, nếu có đạo cụ thì giữ đúng đạo cụ đó.
- **Lưu ý prompt hình ảnh:** Không dùng từ `healing` trong prompt tiếng Anh (Google Flow chặn từ này). Dùng `calm`, `peaceful`, `reflective`.

## Thư viện kiểu hình (`format_id`) - chống nhàm
Mỗi video chọn **một** kiểu, **khác** các kiểu trong `recent_formats` (xem `SKILL.md` Bước 2.5). Luật Scene 1 (tĩnh hoặc dolly cực chậm), tông ấm và từ cấm `healing` vẫn thắng mọi kiểu.

| `format_id` | Kiểu hình |
| :--- | :--- |
| `hp-studio-mic` | Host Nam-podcast, micro studio ánh sáng ấm |
| `hp-tea-desk` | Bàn trà, tách trà bốc khói, đạo cụ biểu tượng |
| `hp-window-light` | Cửa sổ, ánh sáng buổi sớm hoặc chiều, không gian yên bình |
| `hp-bookshelf` | Kệ sách, gáy sách, tay lật trang |
| `hp-notebook-hands` | Tay viết sổ, bàn gỗ, đạo cụ tối giản |
| `hp-quiet-path` | Lối đi yên tĩnh, thiên nhiên dịu |
