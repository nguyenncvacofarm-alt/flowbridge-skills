# Workflow sinh prompt kênh reviewhub (Cô Nấm Review) trên n8n

> Mô tả bản đang chạy, đối chiếu ngày 06/12/2026 từ file xuất workflow (20 node, tất cả có hậu tố ` - reviewhub`).
> Ba node đã có bản chép đầy đủ trong `n8n-templates.md` (Master Prompt, Repair, Node 3b) và `scripts/gatekeeper.js` (node Parse). File này mô tả phần còn lại để biết cả dây chuyền chạy thế nào.

## Sơ đồ chạy

```
0. Lịch 5h30 hằng ngày
 → 1. Đọc Google Sheet (tab "TT Sản phẩm Review")
 → 2. Lọc dòng cần làm (tối đa 20 dòng mỗi lần)
 → 3. Loop Over Items (từng dòng một)
 → 3b. Ma trận Hook & CTA
 → 3c. IF dữ liệu hợp lệ?
      ├─ KHÔNG → Ghi lỗi dữ liệu ──────────────────────────────┐
      └─ CÓ → IF dòng sửa lại? (status "Cần soát lại" + có bản nháp)
               ├─ CÓ → Tạo repair từ Sheet → Chuẩn bị Repair ─┐
               └─ KHÔNG → LLM Master Prompt                    │
                           → Parse và kiểm tra ←───────────────┤ (Repair quay lại Parse)
                           → 5. IF cần Repair?
                              ├─ CÓ → Chuẩn bị Repair → LLM Repair → (về Parse)
                              └─ KHÔNG → 5b. Dựng hàng PRODUCTION_WIDE ←┘
 → 4. Ghi kết quả vào Sheet
 → 6. IF có hàng PRODUCTION_WIDE?
      ├─ CÓ → 7. Ghi PRODUCTION_WIDE → quay lại Loop
      └─ KHÔNG → quay lại Loop
```

## Từng node chưa có mã trong git

### 2. Lọc dòng chưa tạo prompt (Code)
- Lấy dòng có `status` = `Chưa tạo prompt`, và dòng `Cần soát lại` nếu `retry_count` còn dưới **4** (`MAX_SHEET_RETRY`: 2 lần repair trong lượt chạy đầu cộng tối đa 2 lần sửa lại từ Sheet).
- Dòng `Cần soát lại` được xếp trước dòng mới. Mỗi lần chạy lấy tối đa **20** dòng (`MAX_PER_RUN`).

### 3c. IF: Dữ liệu hợp lệ? và Ghi lỗi dữ liệu
- Điều kiện: `data_ok` do Node 3b tính. Node 3b báo lỗi khi thiếu `product_name` hoặc `current_price` thiếu/không hợp lệ.
- Nhánh lỗi chạy node Code "Ghi lỗi dữ liệu": không gọi AI, ghi `status` = `Lỗi dữ liệu`, `parse_status` = `DATA_ERROR`, lý do vào `parse_errors`, rồi đi thẳng tới 5b.

### IF: Dòng sửa lại? và Tạo repair từ Sheet
- Điều kiện: `status` = `Cần soát lại` **và** `master_prompt` hoặc `scenes_json` dài hơn 20 ký tự.
- Node Code lấy `master_prompt` làm bản nháp (nếu không có thì dịch ngược từ `scenes_json`), cắt 6000 ký tự, ghép với danh sách lỗi trong `parse_errors` (tách bằng ` | `) thành `repair_prompt`. `retry_count` lấy từ cột `sheet_retry_count`.
- Sau đó đi vào "Chuẩn bị Repair" như một lần repair bình thường.

### Chuẩn bị Repair (Code)
- Tăng `retry_count` thêm 1, đưa `repair_prompt` vào `llm_user_prompt` để node LLM Repair đọc.
- Node 5 chỉ cho Repair khi `needs_repair` = true; gatekeeper đặt `needs_repair` = có lỗi **và** `retry_count` < 2.

### LLM Chain và Chat Model
- Cả hai node LLM Chain dùng user message `{{ $json.llm_user_prompt }}`, bật thử lại tối đa 3 lần, khi lỗi vẫn đi tiếp (`continueRegularOutput`).
- Model đọc từ file xuất ngày 06/12. Lựa chọn này là **chủ ý**: ban đầu dùng model mới nhất cho chất lượng, nhưng khi test model hay quá tải và hết quota nên chủ kênh đổi sang model hiện tại. Không tự đổi lại về model mới nhất nếu chưa hỏi:

| Node | Model | Temp | Top P |
|---|---|---|---|
| Master Prompt | `models/gemini-4-hydrogen` | 0.7 | 0.9 |
| Repair | `models/gemini-3.5-flash-lite` | 0.2 | 0.5 |

### 5b. Dựng hàng PRODUCTION_WIDE (Code)
Chỉ dựng khi `scenes_parse_ok` = TRUE, đủ 5 scene đúng thời lượng `[4, 6, 6, 4, 4]`, và `visualPrompt` có chứa lời thoại. Thiếu ảnh sản phẩm (`productRefs`) thì đổi thành `Lỗi dữ liệu`, không chuyển sang PRODUCTION_WIDE.

Các hằng số đầu node:

| Hằng số | Giá trị hiện tại | Ý nghĩa |
|---|---|---|
| `CHAR_NAME` | `Cô Nấm Review` | Nhân vật cài sẵn trong thư viện Flow (`nv:`) |
| `VOICE_NAME` | `Cô Nấm Review` | Giọng cài sẵn (`gn:`) |
| `AUTO_APPROVE` | `true` (chủ ý) | `true`: `Approved=TRUE`, `Status=PENDING`, render tự chạy. `false`: `Approved=FALSE`, `Status=PROMPT_READY`, chờ duyệt tay. Giữ `true` vì chốt duyệt nằm ở `flowbridge-policy-guard`: bắt buộc đúng cấu trúc đầu ra, và node Parse chặn khi số từ vượt ngưỡng trên (N+1) hoặc dưới ngưỡng dưới. Chỉ prompt đã PASS mới tới được 5b |
| `CREDIT` | 4s=12, 6s=18, 8s=24, 10s=30 | 3 tín dụng mỗi giây (mốc 10s là suy ra, chưa kiểm chứng) |
| `ADD_FORMAT_TAIL` | `true` | Thêm đuôi `Vertical 9:16, N seconds.` vào mỗi prompt cảnh |

Hàng ghi ra: `Video_ID` = `prompt_id`, `Idea_ID` = `product_id`, `Video_Title`, `Core_Angle` = `key_benefit`, `S1..S5` (thời lượng, prompt, lời thoại, tên nhân vật), `Credits_Est`, `Thumbnail_Prompt`, `Thumbnail_Refs` (nhân vật + ảnh sản phẩm), `Thumb_Status` = `PENDING`, `Notes`. Cột `Notes` có đuôi `| rule_ids=<danh sách>` (bài học video đã dùng, lấy từ `rule_ids` của node Parse; xem `viral-lesson-learner`).

### 4. Ghi kết quả và 7. Ghi PRODUCTION_WIDE (Google Sheets)
- Node 4: cập nhật tab `TT Sản phẩm Review`, khớp theo `prompt_id`, **chỉ ghi 10 cột cố định**: `prompt_id`, `product_id`, `status`, `scenes_json`, `scenes_parse_ok`, `master_prompt`, `parse_errors`, `hook_angle_name`, `category_group`, `retry_count`. Vì vậy thêm trường mới vào đầu ra của node Parse không làm hỏng Sheet.
- Node 7: thêm một hàng vào tab `PRODUCTION_WIDE` (57 cột, từ `Video_ID` đến `Script_MD`).

## Khi sửa gatekeeper.js
Từ v3.7.1 node Parse còn xuất thêm `rule_ids` và `formula_used` (chỉ chuyển tiếp từ node `3d-2`, không ảnh hưởng luật nào). Giữ nguyên hai tên này vì node `5b` đọc `rule_ids`.

Mọi trường mà node 5b và node 4 đọc (`scenes_json`, `scenes_parse_ok`, `status`, `retry_count`, `parse_errors`, `scenes[].durationSeconds`, `scenes[].visualPrompt`, `scenes[].dialogue`, `config.productRefs`, `thumbnail.prompt`) phải giữ nguyên tên và kiểu dữ liệu.
