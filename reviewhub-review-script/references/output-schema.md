# Output schema

Bản nháp từ skill gồm **schema của workflow** (do gatekeeper kiểm) và một khối `meta` riêng để fen duyệt. Khi fen đưa schema thật khác đi, dùng đúng tên trường của họ, không đổi tên trong n8n (đã từng gây lỗi lệch tên giữa n8n và Python).

```json
{
  "config": {
    "product_name": "",
    "target_audience": "",
    "key_benefit": "",
    "outfit_lock": "mô tả cố định một bộ trang phục kín đáo, tiếng Anh"
  },
  "thumbnail": {
    "title": "4 đến 8 từ tiếng Việt, câu hỏi giật tít",
    "smart_text": "thương hiệu và quy cách viết thuần chữ, không số",
    "smart_text_display": "cùng nội dung, được dùng chữ số và đơn vị, ví dụ 20G"
  },
  "scenes": [
    {"word_draft": "1:Từ 2:Từ ...", "visual": "tiếng Anh, 1 đến 2 câu, dùng @product", "dialogue": "chữ thuần, đúng số từ"},
    {"word_draft": "", "visual": "", "dialogue": ""},
    {"word_draft": "", "visual": "", "dialogue": ""},
    {"word_draft": "", "visual": "", "dialogue": ""},
    {"word_draft": "", "visual": "", "dialogue": ""}
  ],
  "meta": {
    "product_id": "",
    "format_id": "F05",
    "format_reason": "",
    "hook_variants": [
      {"ab_tag": "A", "hook_type": "pain_point", "text": ""},
      {"ab_tag": "B", "hook_type": "warning", "text": ""},
      {"ab_tag": "C", "hook_type": "curiosity_gap", "text": ""}
    ],
    "selected_hook": "A",
    "evidence_ref": {"HOOK": [], "PRODUCT_INTRO": ["description"], "SOCIAL_PROOF": ["sold_spoken", "reviews[2]"], "PRICE": ["price_spoken"], "CTA": []},
    "character_suggest": {"HOOK": false, "PRODUCT_INTRO": false, "SOCIAL_PROOF": false, "PRICE": false, "CTA": false},
    "caption": "",
    "hashtags": [],
    "flags": {"needs_real_test": false, "fallback_structure": false, "missing": []},
    "anti_repeat": {"recent_formats_checked": [], "passed": true}
  }
}
```

- `scenes` luôn đúng 5 phần tử theo thứ tự HOOK, PRODUCT_INTRO, SOCIAL_PROOF, PRICE, CTA (4s, 6s, 6s, 4s, 4s). Trường và tên lấy từ mẫu đầu ra trong `flowbridge-policy-guard/references/n8n-templates.md`.
- Mỗi `visual` phải chứa `@product` và nguyên văn `config.outfit_lock`; visual cảnh 5 chứa "bottom-left corner of the frame, viewer's left". Thiếu một trong các điều này gatekeeper v3.7 báo lỗi.
- Không có trường `on_screen` cho từng cảnh: chữ trên ảnh chỉ nằm ở `thumbnail`.
- `meta` là phần riêng của skill. Gatekeeper v3.7 bỏ qua trường `meta` thừa (đã chạy thử cùng một kịch bản có và không có `meta`, kết quả kiểm giống hệt), nên không cần bóc ra; vẫn nên bóc trước khi ghi Sheet nếu cột Sheet cố định. Giữ `meta.format_id` và `meta.hook_variants[].hook_type` để workflow lưu lịch sử cho `recent_formats`.
- `meta.evidence_ref`: đường dẫn tới trường trong `product`. Cảnh không dùng số liệu để mảng rỗng.
- `character_suggest` chỉ là gợi ý; quyết định cuối thuộc workflow hoặc director.
