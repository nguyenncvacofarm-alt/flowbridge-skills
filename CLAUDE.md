# Hướng dẫn cho Claude khi làm việc với repo này

Repo chứa 12 skill cho dây chuyền làm video AI FlowBridge (n8n).
Dây chuyền chính (5 khâu): `content-planner-engine` → `evidence-content-engine` → `viral-hook-architect` → `video-production-engine` → `flowbridge-policy-guard`.
Bảy skill đứng riêng: `vua-nam-topic-engine` (đề tài kênh Cô Nấm; đọc `references/ban_giao.md` trước khi làm tiếp), `tiktok-shop-win-products` (chọn sản phẩm TikTok Shop cho reviewhub), `podcast-idea-engine` (đề tài cho kênh podcast), `radar-voice-director` (giọng đọc kênh Radar Tài Chính), `viral-lesson-learner` (học từ video viral, ghi tab Video Analysis), `viral-script-research` (rút cơ chế từ video viral để viết kịch bản) và `reviewhub-review-script` (viết kịch bản review 5 cảnh cho reviewhub). Ba skill viral/review đều lấy số cảnh, số từ, từ cấm từ `flowbridge-policy-guard`, không tự đặt số.
Các dự án: reviewhub, Radar Tài Chính, Cô Nấm / Vua Nấm, podcast và **Dance** (video nhảy theo video mẫu, không lời thoại, không qua gatekeeper; xem `flowbridge-policy-guard/references/dance-workflow.md`).
Xem `README.md` (danh sách, phiên bản) và `CHANGELOG.md` (lịch sử) khi cần, không đọc toàn bộ repo nếu việc chỉ liên quan một skill.

## Người dùng
- Không phải lập trình viên. Trả lời **tiếng Việt, ngắn, dễ hiểu**, tránh thuật ngữ git. Nói "nhánh riêng", "trang duyệt", "bấm Merge" thay vì giải thích kỹ thuật.
- Họ dùng nhiều tài khoản Claude chung một tài khoản GitHub, nên tên trên GitHub luôn giống nhau. **Nguồn phải ghi trong nội dung commit/PR.** Nếu chưa biết đang ở tài khoản nào, hỏi một lần ở đầu phiên.
- Quota có hạn: làm gọn, đọc đúng file cần, không in lại cả file dài vào chat.

## Luật nội dung
- **`flowbridge-policy-guard` (SKILL.md + `scripts/gatekeeper.js`) là nguồn chuẩn duy nhất** cho tên kênh, cấu trúc cảnh và khoảng số từ. Sửa số ở đó thì phải sửa theo ở `viral-hook-architect/references/channel_hook_rules.md` và `video-production-engine/channels/*.md`, và ngược lại không được tự đặt số khác.
- Đếm từ theo tiếng đọc trên bản TTS; phiên âm viết cách bằng khoảng trắng (`coóc đi xép`), không dùng gạch ngang.
- Sửa `gatekeeper.js` thì chạy thử bằng node với dữ liệu giả (giả lập `$input`, `$`, `$getWorkflowStaticData`) trước khi đẩy, và nhắc người dùng dán lại code vào node n8n sau khi Merge.

- **Nguyên tắc tiền API:** đã gọi AI tốn tiền thì thiết kế phải bảo đảm có sản phẩm. Lỗi cơ học (số prompt hình, định dạng) thì code tự sửa; lỗi còn lại sau lượt sửa thì giao bản nháp tốt nhất kèm cờ "cần duyệt tay", không throw vứt cả bản tin. Chỉ throw khi không có gì để giao. Lệnh sửa gửi cho AI phải chính xác (nêu số liệu cụ thể) để sửa một lần là đạt.
- **Giọng `custom_nam_taichinh` đọc đúng chữ số kiểu Việt** (đã kiểm tra 20/12/2026, xem `radar-voice-director/references/voice_registry.md`): dấu phẩy là thập phân, dấu chấm ngăn nghìn. Mọi dạng số (thập phân, nghìn, âm, khoảng, năm, ngày, S&P 500) đều viết bằng chữ số, không ngoại lệ. Không bắt viết số thành chữ, không đề xuất viết khác đi.
- **Đánh phiên bản workflow:** mỗi file workflow n8n gửi cho người dùng phải có số riêng `v3.9.N` (N tăng dần) trong tên file, trong trường `name` của workflow và trong ghi chú vàng trên canvas; ghi vào bảng "Lịch sử bản workflow Radar" ở `flowbridge-policy-guard/references/radar.md`. Không gửi hai file khác nhau mà cùng tên.
- **Thứ tự làm khi gặp lỗi (không được bỏ):** (1) đọc phần liên quan trong `SKILL.md` và `references/` của `flowbridge-policy-guard`, nói người dùng skill quy định gì; (2) phân tích nguyên nhân gốc bằng bằng chứng (kết quả node thật, hàng sheet thật), phân loại: luật sai / AI không tuân / vòng sửa hỏng / tốn tiền sớm; (3) nói người dùng và hỏi luật đó có đáng chặn không; (4) được đồng ý rồi mới sửa; (5) chạy lại trên mọi hàng thật đã có trước khi giao. Không đoán rồi vá. Prompt mới thêm phải dọn câu cũ mâu thuẫn, không dán chồng.

## Quy trình mỗi lần update (luôn làm, không cần người dùng nhắc)
1. Lấy `main` mới nhất. Tạo nhánh riêng: `claude-NGÀYTHÁNG-nội-dung` (ví dụ `claude-0612-hook-cau-hoi`).
2. Sửa. Tăng `version` trong frontmatter `SKILL.md` của skill bị sửa (sửa nhỏ +0.0.1, thêm tính năng +0.1, đổi định dạng đầu ra +1.0) và cập nhật bảng phiên bản trong `README.md`.
3. Thêm một mục lên đầu `CHANGELOG.md`: ngày, skill + phiên bản, Nguồn, Thêm/Sửa, Lưu ý.
4. Commit dạng `loại(skill): nội dung`, phần thân ghi **Nguồn / Thay đổi / Lý do**.
5. Đẩy nhánh: `git -c push.negotiate=true push -u origin <nhánh>`.
6. Mở Pull Request bằng REST (GraphQL bị chặn): `gh api repos/nguyenncvacofarm-alt/flowbridge-skills/pulls -f title=... -f head=<nhánh> -f base=main -f body=...`
7. Gửi người dùng link PR và nói ngắn gọn đã đổi gì, kèm câu "bấm **Merge pull request** → **Confirm merge**".
8. Nếu đang có PR khác chưa Merge cùng sửa một file, báo người dùng Merge PR kia trước để tránh xung đột.

## Kết thúc phiên
Sau khi gửi link PR, nhắc người dùng: việc tiếp theo nên mở **phiên mới** (đỡ tốn quota) — file này sẽ tự được đọc lại, không cần dán hướng dẫn.
