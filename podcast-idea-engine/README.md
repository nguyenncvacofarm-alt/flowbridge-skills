# podcast-idea-engine

Sinh và chấm đề tài cho Podcast chữa lành (30s, 4/10/10/6).

- Đầu vào: file .xlsx PRODUCTION_WIDE mới nhất (**không đưa file này vào repo**).
- Cần Python và `openpyxl`.
- Chạy trong thư mục skill: `python scripts/ideas.py brief FILE.xlsx`, rồi `python scripts/ideas.py check FILE.xlsx ideas.json`.
- Đầu ra: `ideas.tsv`, đúng thứ tự cột tab IDEAS, trạng thái `nháp`.
- Hook: viết 6–8 từ, kiểm 5–9 từ (theo `flowbridge-policy-guard`). Lệch thì cảnh báo, không dừng.
