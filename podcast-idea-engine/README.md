# podcast-idea-engine

Workflow n8n đi kèm trong `assets/`: tìm tín hiệu + kế hoạch 7 ngày (`n8n-ke-hoach-va-tin-hieu.json`) và sinh prompt hằng ngày (`n8n-wf-sinh-prompt-podcast.json`). Cách dùng và lịch sử phiên bản ở `references/n8n_tin_hieu.md`.

Sinh và chấm đề tài cho Podcast chữa lành (30s, 4/10/10/6).

- Đầu vào: file .xlsx PRODUCTION_WIDE mới nhất (**không đưa file này vào repo**).
- Cần Python và `openpyxl`.
- Chạy trong thư mục skill: `python scripts/ideas.py brief FILE.xlsx`, rồi `python scripts/ideas.py check FILE.xlsx ideas.json`.
- Đầu ra: `ideas.tsv`, đúng thứ tự cột tab IDEAS, trạng thái `nháp`.
- Hook: viết 11–13 từ, kiểm 10–14 từ (theo `flowbridge-policy-guard`). Lệch thì cảnh báo, không dừng.
