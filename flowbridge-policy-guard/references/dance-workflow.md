# Dự án Dance trên n8n (video nhảy)

Dance là dự án thứ 5, cạnh reviewhub, Radar, Cô Nấm / Vua Nấm và Podcast. Khác các dự án kia: **dùng một video TikTok làm mẫu** (điệu nhảy, nhịp, nhạc), không viết lời thoại nên không áp khoảng số từ và không qua `gatekeeper.js`.

Gồm hai workflow: **Intake** (nhận link, xếp vào `DANCE_QUEUE`) và **lane render** (lấy từ hàng chờ, tạo clip, ghép nhạc).

> **Bản hiện hành (01/01/2027): lane render v8 (biến thể `ver_b` = `B2`) và Intake v10**, đã che ID: `assets/n8n-dance-lane.json`, `assets/n8n-dance-intake.json`. Không sửa từ bản cũ hơn.

## Ai quyết định khung hình và mô tả điệu nhảy
**Gemini ở Intake xem video mẫu** rồi chọn `Framing` (`full` / `knees` / `waist`) và chỉ mô tả động tác của phần cơ thể nằm trong khung đó. Ghi vào `DANCE_QUEUE`. Node `Dựng payload` **không hard-code** full hay waist, chỉ đọc cột `Framing` (trống thì mới coi là `full`). Câu thêm vào prompt phải đi theo `Framing`.

## Test A/B (`ver_a` = A1, `ver_b` = B2)
- Bản được chọn ghi ở cột `Test`; cột `Prompt` lưu prompt đã gửi. `Danh_Gia` = `BO` thì tắt bản đó.
- B khác A khi `use_ref` = `0`: chia mô tả `First / Then / Finally` theo mốc giây, và thêm câu chuyển động theo khung: `full` = hông, gối, bàn chân; `knees` = hông, gối; `waist` = không thêm.
- B2 **chưa được đánh giá trên video thật**.

## Đo biên độ động tác
`scripts/dance_metrics.py video.mp4 [--ref mau.mp4]` (MediaPipe, cài riêng ở `/opt/dance/venv_mp`, **không** cài chung `/opt/dance/venv` của `beats.py`). Chỉ đo biên độ, chưa chấm nhịp, chưa có ngưỡng đạt.

## Video mẫu làm ref (điểm mới của Dance)
File video được **truyền thẳng vào Flow** cùng prompt, để render theo điệu nhảy trong đó. Node `Dựng payload` gửi `refs` gồm:
- `nv:<tên nhân vật>` (nhân vật lưu sẵn trong Flow)
- `<ref_base>/files/<job_id>_ref.mp4` (video mẫu đã cắt ở Intake)
- `<job_id>_fit1.jpg`, `_fit2.jpg` (ảnh đồ, nếu có)

`use_ref` = `1` thì gửi video ref; `0` (đang dùng, vì Flow chặn video mẫu) thì chỉ render theo mô tả bằng chữ.

## Sơ đồ chạy

```
Execute workflow (bấm tay)
 → Cấu hình → Đọc DANCE_QUEUE → Chọn job → Đánh dấu PROCESSING → Có clip sẵn?
     ├─ có   → Chuẩn bị mux → ghép nhạc → gửi Telegram → Drive → Ghi SUCCESS → dọn VPS
     └─ chưa → Chọn test → Ghi Test → Dựng payload A/B → Gom test → Ghi Prompt
               → Refresh tab Flow → Chờ 60s → Lấy payload → Gọi WF A → Kiểm tra clip → Ghi clip → Chuẩn bị mux
```

## Chạy 2 lượt mỗi khung giờ
> Các node 2 lượt vẫn còn trong file v8 nhưng hiện không nối với trigger nào; v8 chỉ chạy khi bấm tay.

- Hai node `Render lần 1/2` gọi **chính workflow này** (`{{ $workflow.id }}`), kèm `dance_run: true`. Mỗi lần gọi là một lượt chạy riêng.
- `Lượt con? [DANCE]` là điểm dừng: bỏ node này hoặc nối ngõ lane thẳng vào `Render lần 1` thì workflow gọi mãi.
- `Render lần 2` không nối đi đâu. Nối sang `Cấu hình` sẽ render thêm lần thứ ba.
- Mỗi lượt khoảng 24 credit, hạn mức 50 credit/ngày. Hai lượt phải xong trong khung giờ của Scheduler.
- Hai node `Render` để lỗi vẫn chạy tiếp, nên báo xanh chưa chắc đã render được: xem lượt con trong Executions.

## Trạng thái job (tab `DANCE_QUEUE`)
- Thứ tự chọn: `CLIP_READY` (chỉ ghép, không tốn credit) → `RETRY` → `PENDING`.
- Đang có job `PROCESSING` chưa quá `stale_minutes` thì lượt mới không làm gì.
- `RETRY` vì `OUT_OF_CREDITS` chờ sang ngày credit mới (`credit_reset_time`).
- `UNKNOWN`: kiểm tra `/api/status/<task>` trước khi chạy lại, có thể đã trừ credit.

## Việc còn mở
- Lỗi `The service refused the connection - perhaps it is offline` (gặp 23/12) không khớp regex `deferred` trong `Soạn trạng thái lỗi` nên job bị `FAILED`. Đề xuất thêm `refused the connection|perhaps it is offline` vào regex, **chưa sửa trong bản này**.
- Luồng 2 lượt chưa được xác nhận chạy trọn trên n8n thật.

## Cài lại từ file mẫu
Thay các chỗ `THAY_...` (chat, sheet, thư mục Drive, workflow WF A), chọn lại credential cho từng node và node `Refresh tab Flow`.

## Intake (Telegram → Gemini → hàng chờ)

> Bản đã che ID: `assets/n8n-dance-intake.json`.

- **Hai cửa vào:** tin nhắn Telegram, hoặc lịch 07:00 quét trend (Apify).
- **Lệnh:** `<link tiktok> [6|8|10] [solo|duo] [s=giây] [pid=<id sản phẩm>] [fit1=<link ảnh>] [fit2=<link ảnh>]`; chỉnh nhịp nhạc: `/mux <job_id> <ms>`.
- **Luồng:** tra trùng → `dance.sh prep` tải và cắt video mẫu → lấy tên nhạc → chọn đồ (ảnh gửi kèm, hoặc kho `DANCE_OUTFITS`, ít dùng nhất trước) → Gemini xem video và viết mô tả điệu nhảy, thiết kế outfit → ghi `DANCE_QUEUE`.
- **Quét trend:** chỉ chạy khi hàng chờ dưới `trend_max_pending` (2); video 6-30 giây, từ `trend_min_play` view, không quá `trend_max_age_days` ngày; **mỗi lần chọn 1 video**. Video Gemini thấy không phải nhảy bị ghi `SKIP`.
- **Số job:** lane render chạy 2 lượt mỗi ngày, quét trend chỉ thêm tối đa 1 job mỗi ngày, nên cần gửi thêm link qua Telegram.

## Luật prompt (node `Dựng payload`)
- Prompt chỉ tiếng Anh/ASCII; lọc các từ gợi ý thay người, lip-sync, hát, thoại, chữ, logo.
- Video mẫu chỉ để học động tác và nhịp; không chép mặt, đồ, nền. Nhân vật miệng khép, không chữ trên hình.
- Nhạc được ghép sau bằng `dance.sh mux`. Script `/opt/dance/dance.sh` chưa có trong repo.
