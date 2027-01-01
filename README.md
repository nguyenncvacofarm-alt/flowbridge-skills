# flowbridge-skills

Bộ skill dùng chung cho dây chuyền sản xuất kịch bản video AI & FlowBridge (n8n).

## Dây chuyền

```
tiktok-shop-win-products  →  content-planner-engine  →  evidence-content-engine  →  viral-hook-architect  →  video-production-engine
   (chọn sản phẩm win)          (lập lịch nội dung)       (nghiên cứu + Fact-Box)      (Hook 3 giây đầu)        (kịch bản + prompt Flow)
                                                                                          │
                                                       flowbridge-policy-guard  ◀─────────┘
                                                       (kiểm duyệt + sửa cục bộ)
```

## Danh sách skill

| Skill | Phiên bản | Vai trò |
|---|---|---|
| [tiktok-shop-win-products](tiktok-shop-win-products/) | 1.4.1 | Chấm điểm sản phẩm TikTok Shop đang bán tăng nhanh từ snapshot AccessTrade (miễn phí) hoặc Apify, kèm workflow n8n chụp số liệu hằng ngày và báo Telegram khi sản phẩm tăng vọt; lấy mọi ngành (không loại thời trang/phụ kiện), cột `category` luôn có ngành, mỗi ngành giữ vài sản phẩm tốt nhất để nhiều dự án dùng chung |
| [content-planner-engine](content-planner-engine/) | 1.1.1 | Lập kế hoạch nội dung, chia trụ cột, cân bằng phễu TOFU/MOFU/BOFU, xuất lịch đăng bài. Có nhánh podcast (lịch 7 ngày theo nhóm áp lực) |
| [evidence-content-engine](evidence-content-engine/) | 1.2.1 | Nghiên cứu nguồn uy tín, chống bịa nguồn, tạo Fact-Box và nội dung. Có nhánh podcast (bằng chứng cho tín hiệu áp lực) |
| [podcast-idea-engine](podcast-idea-engine/) | 1.5.2 | Tự nghiên cứu áp lực hiện tại của người trẻ (tab TIN_HIEU), rồi sinh và chấm đề tài cho Podcast chữa lành |
| [viral-hook-architect](viral-hook-architect/) | 2.3.5 | Tạo 3 phương án Hook 4 tầng, chọn hook thắng cho Scene 1 |
| [video-production-engine](video-production-engine/) | 1.5.2 | Chuyển thể thành kịch bản chia cảnh, Video Bible, prompt 16 trường Flow SDK |
| [flowbridge-policy-guard](flowbridge-policy-guard/) | 3.22.0 | Kiểm duyệt tuân thủ Google Flow / TikTok Shop, giới hạn số từ, sửa lỗi cục bộ. **Nguồn chuẩn** cho tên kênh, số cảnh và số chữ |
| [radar-voice-director](radar-voice-director/) | 1.1.2 | Chỉ đạo giọng đọc kênh Radar Tài Chính: brief giọng chuyên gia tài chính, luật viết lời đọc ra nhịp, sổ giọng clone, script đo file WAV |
| [viral-lesson-learner](viral-lesson-learner/) | 1.2.1 | Hai nhánh (Telegram `/hoc` và cào hàng tuần) ghi chung tab Video Analysis; workflow viết reviewhub gom theo cụm và đọc thêm khuôn hook từ tab Formula, chỉ dùng công thức khi có từ 3 video của 3 tác giả; ghi `rule_ids` (bài học đã dùng) vào cột Notes của PRODUCTION_WIDE, kèm bản workflow Video Doctor đo bài học nào giúp video tốt hơn; có script `analyze_videos.py` xếp hạng cả lô video |
| [viral-script-research](viral-script-research/) | 1.0.0 | Phân tích video viral thành pattern card, rút công thức/giả thuyết, chuyển thể thành hook và kịch bản gốc cho radar, podcast, Vua Nấm |
| [reviewhub-review-script](reviewhub-review-script/) | 1.0.1 | Viết kịch bản review reviewhub đúng 5 cảnh của policy-guard: chọn 1 trong 12 format, hook A/B, quy tắc trung thực, chống lặp |
| [vua-nam-topic-engine](vua-nam-topic-engine/) | 2.8.0 | Mỗi tuần nạp đề tài cho kênh nấm (Cô Nấm) từ bài báo khoa học, kiểm câu trích, chống trùng 60 ngày, học từ phản hồi đã duyệt; kèm workflow n8n |

## Quy tắc khi update

1. **Không sửa thẳng `main`.** Mỗi lần update tạo một nhánh riêng, đặt tên theo nguồn và ngày, ví dụ `claude-0412-hook`, `chatB-0512-planner`.
2. **Commit ghi rõ skill và nội dung**, dạng `loại(skill): nội dung`
   - `feat(viral-hook-architect): thêm 5 mẫu hook dạng câu hỏi`
   - `fix(video-production-engine): sửa lỗi vượt trần từ ở cảnh 4s`
   - Trong phần mô tả ghi: **Nguồn** (chat nào, ngày nào), **Thay đổi**, **Lý do**.
3. **Tăng `version` trong frontmatter của `SKILL.md`** và ghi một mục vào [CHANGELOG.md](CHANGELOG.md).
   - Sửa nhỏ: 1.1 → 1.1.1 · Thêm tính năng: 1.1 → 1.2 · Thay đổi lớn, đổi định dạng đầu ra: 1.1 → 2.0
4. **Mở Pull Request** vào `main`. Xem phần khác biệt (xanh/đỏ), thử với cùng một yêu cầu mẫu cho bản cũ và bản mới, rồi mới Merge. Bản kém hơn thì Close.
