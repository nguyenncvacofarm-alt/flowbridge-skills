# Lane Dance trên n8n (video nhảy)

> Mô tả theo file xuất ngày 23/12/2026. Bản đã che ID: `assets/n8n-dance-lane.json` (chỉ có trigger, bộ chọn lane và lane Dance).

## Sơ đồ chạy

```
Scheduler gọi 1 lần trong khung giờ
 → Gọi từ Scheduler [PODCAST] → Chọn lane theo project (ngõ dance) → Lượt con? [DANCE]
      ├─ false → Dữ liệu lần 1 → Render lần 1 (đợi xong) → Dữ liệu lần 2 → Render lần 2 → dừng
      └─ true  → Cấu hình → Đọc DANCE_QUEUE → Chọn job → Đánh dấu PROCESSING → Có clip sẵn?
                   ├─ có    → Chuẩn bị mux → ghép nhạc → gửi Telegram → Drive → Ghi SUCCESS → dọn VPS
                   └─ chưa  → Dựng payload → Báo prompt → Refresh tab Flow → Chờ 60s
                               → Gọi WF A - Tạo clip → Kiểm tra clip → Ghi clip → Chuẩn bị mux
```

## Chạy 2 lượt mỗi khung giờ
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
