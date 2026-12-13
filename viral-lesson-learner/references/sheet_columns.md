# Tab `Video Analysis` (dùng chung hai nhánh)

Cả nhánh `/hoc` (nguon = `tay`) và workflow nghiên cứu tuần (nguon = `tuan`) ghi vào **cùng một tab** `Video Analysis`, khớp theo cột `key` nên cùng một video không bị ghi hai lần. Hàng 1 phải có đủ các cột dưới đây (thêm cột còn thiếu vào tab hiện có, đừng đổi tên cột cũ). Thiếu cột nào thì dữ liệu cột đó bị bỏ, thiếu `key` thì ghi lỗi.

`key, nguon, scraped_at, videoUrl, videoId, author, followers, views, likes, comments, shares, saves, duration, ageDays, viewsPerDay, engRate, shareRate, saveRate, outlier, hasTranscript, hook_type, hook_text, hook_pattern, structure, pacing, cta_type, product_category, why_viral, replicable, quy_tac, khong_nen_hoc, rui_ro_chinh_sach, confidence, trang_thai, ghi_chu, caption, hashtags, rank, music, isSlideshow, viralScore, createTime`

| Cột | Ý nghĩa |
|---|---|
| `key` | `video_<id>` |
| `nguon` | `tay` (gửi /hoc) hoặc `tuan` (cào hàng tuần) |
| `outlier` | views / max(follower, 1000). Từ 3 trở lên mới tính vào công thức |
| `engRate`, `shareRate`, `saveRate` | phần trăm trên views |
| `hook_type` | pain_point, curiosity_gap, shock_result, price_deal, comparison, before_after, social_proof, myth_busting, other |
| `hook_text` | nguyên văn tối đa 15 từ, **chỉ để người xem**, workflow viết không đọc |
| `hook_pattern`, `quy_tac` | khuôn và quy tắc đưa vào prompt viết (`quy_tac` ngăn bằng ` | `) |
| `structure` | JSON 5 giai đoạn của policy-guard: HOOK, PRODUCT_INTRO, SOCIAL_PROOF, PRICE, CTA |
| `confidence` | 0 đến 1, dưới 0.5 không được dùng; không có transcript thì tối đa 0.5 |
| `trang_thai` | `moi` (mặc định), `dung`, `bo`, `can_xem`. Chỉ `moi`, `dung` hoặc để trống được dùng |
| `rui_ro_chinh_sach` | claim trong video có thể vi phạm, không đưa vào prompt |

Tab `Formula`: workflow tuần ghi mỗi tuần một dòng; từ 1.1.0 workflow viết đọc dòng mới nhất qua node `3d-3` (chỉ lấy khuôn hook `cong_thuc`, xem SKILL.md). Từ 1.0.1 có thêm cột cuối `canh_bao_luat` (thêm vào hàng 1 của tab, trước `raw_json` hoặc sau cùng đều được vì ghi theo tên cột). Cột này liệt kê chỗ lời thoại mẫu vi phạm luật kênh: từ cấm, chữ số, ký hiệu, độ dài video trên 30 giây; từ 1.1.0 thêm chữ Hán hoặc chữ nước ngoài lọt vào, và từ gần nghĩa từ cấm (`bảo đảm`, `cam đoan`, chưa có trong gatekeeper nên chỉ cảnh báo). Để trống là sạch (dòng cũ ghi `OK` cũng được coi là sạch). Dòng có cảnh báo thì không dùng nguyên văn; số từ mỗi cảnh luôn lấy từ `flowbridge-policy-guard`, không lấy từ `scene_formula`. Thiếu cột này thì n8n bỏ qua giá trị, không lỗi.

Mọi cột ghi vào `Video Analysis` và `Formula` đều đã bỏ ký tự xuống dòng (thay bằng ` | `) để hàng không bị kéo cao. Muốn chắc hơn, chọn cột rồi đặt Format → Wrapping → Clip.
