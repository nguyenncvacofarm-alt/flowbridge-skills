// 7. Code: Build Formula Prompt - reviewhub
// Thay doi: khung 5 canh, luat cong thuc >= 3 video cua >= 3 tac gia, bo video can_xem.
const rows = $input.all().map((i) => i.json).filter((r) => r.trang_thai !== 'can_xem');
const compact = rows.map((r) => ({
  rank: r.rank, author: r.author, dur: r.duration, views: r.views, saveRate: r.saveRate, shareRate: r.shareRate,
  outlier: r.outlier, category: r.product_category, hook_type: r.hook_type, hook_pattern: r.hook_pattern,
  structure: r.structure, pacing: r.pacing, cta: r.cta_type, why: r.why_viral, rule: r.quy_tac, hashtags: r.hashtags,
}));
const avgDuration = Math.round(rows.reduce((s, r) => s + (+r.duration || 0), 0) / Math.max(rows.length, 1));

const user = `Dưới đây là ${compact.length} video viral đã được phân tích (JSON). Rút công thức chung cho video review 5 cảnh của kênh: HOOK (4s) / PRODUCT_INTRO (6s) / SOCIAL_PROOF (6s) / PRICE (4s) / CTA (4s).

${JSON.stringify(compact)}

LUẬT: một mẫu chỉ được gọi là "cong_thuc" khi lặp lại ở ít nhất 3 video của ít nhất 3 tác giả (author) khác nhau. Ít hơn thì gọi là "gia_thuyet". Ghi rõ số video và số tác giả. Chỉ dựa trên dữ liệu, không bịa. Không đưa claim y tế. Giá chỉ xuất hiện ở cảnh Price, không nêu giá ở các cảnh trước. Lời thoại không chứa chữ số.

JSON cần trả về:
{
 "top_hook_patterns": [{"type":"","template":"mẫu câu có chỗ trống {san_pham} {noi_dau}","example":"","videos":0,"authors":0,"label":"cong_thuc | gia_thuyet"}],
 "ideal_duration_sec": {"min":0,"max":0,"note":""},
 "scene_formula": {"HOOK":"","PRODUCT_INTRO":"","SOCIAL_PROOF":"","PRICE":"","CTA":""},
 "cta_patterns": [""],
 "caption_hashtag_patterns": [""],
 "do": [""],
 "dont": [""],
 "script_template_vi": "kịch bản mẫu hoàn chỉnh với các biến {san_pham} {noi_dau} {bang_chung} {gia}"
}`;
return [{ json: { videosAnalyzed: rows.length, avgDuration, userPrompt: user } }];
