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

## Thế giới hình ảnh của tập (khớp workflow n8n `Viết hình cảnh [CANH]`)
Mỗi tập có **một** thế giới, giữ nguyên ở cả 4 cảnh và chỉ đổi trạng thái theo một hướng:
- `anchor_object`: một vật cụ thể lấy từ "Vật chính" hoặc "Điểm chạm" của tập, có mặt cả 4 cảnh. Khác vật của các tập gần đây.
- `space`: một không gian, không đổi chỗ giữa các cảnh, không mặc định là bàn gỗ. Thiên nhiên chỉ xuất hiện khi chính câu chuyện có nó.
- `light`: một nguồn sáng và hướng sáng.
- `state_axis`: một chuyển biến nhìn thấy được từ cảnh 1 đến cảnh 4 (ví dụ bừa và xám sang gọn và ấm).
- `outfit_lock`: một mô tả trang phục tối giản, tông dịu, giữ nguyên cả 4 cảnh (chỉ áp dụng khi có người).

Mỗi cảnh: một cảnh quay liên tục, **một hành động**, một chuyển động máy (chọn trong `static`, `slow push-in`, `slow pull-back`, `slow pan left`, `slow pan right`, `gentle tilt up`); `start_state` của cảnh n khớp `end_state` của cảnh n-1; cảnh 6 đến 10 giây có ít nhất một chuyển động tự nhiên nhẹ (hơi nước, bụi trong nắng, rèm khẽ động). Mô tả bằng vật và hành động nhìn thấy được, không dùng danh từ trừu tượng. Không chữ, số, logo, phụ đề trong hình; không đỏ hay màu gắt; không dao hoặc vật sắc nhọn. Chữ trên hình (`on_screen`) tiếng Việt, 2 đến 5 từ, cụm trọn nghĩa.
Chống nhàm: không dùng lại `anchor_object` hoặc `space` của 14 tập gần nhất. Nhân vật có mặt hay không, lộ mặt hay không, nhìn hướng nào đều do kịch bản và AI quyết theo từng cảnh, không ép.
Quan hệ với `format_id`: `format_id` bên dưới là họ kiểu hình để chọn khi chưa có workflow riêng; workflow n8n dùng thế giới hình ảnh ở trên và không cần `format_id`.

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
