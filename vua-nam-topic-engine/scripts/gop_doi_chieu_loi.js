// Code node "Gộp đối chiếu lời [SX]": lời nói quá dữ kiện thì bắt viết lại. Soát lỗi thì KHÔNG cho qua (dừng, không bỏ qua).
const d = $('Dựng đối chiếu lời [SX]').first().json;
const gate = d.gate || {};
if (d.skip) return [{ json: gate }];
let vp = null;
try { const t = (typeof $input.first().json.text === 'string' ? $input.first().json.text : $input.first().json.candidates[0].content.parts.map(p => p.text || '').join('')); const j = JSON.parse(t.match(/\{[\s\S]*\}/)[0]); if (Array.isArray(j.vi_pham)) vp = j.vi_pham; } catch (e) {}
const attempt = Number(gate.attempt) || 0, max = Number(gate.max_attempts) || 2;
const errors0 = Array.isArray(gate.errors) ? gate.errors : [];
const warnings = Array.isArray(gate.warnings) ? [...gate.warnings] : [];
let extra = [];
if (vp === null) extra = ['[đối chiếu lời] lượt soát không chạy được, không cho qua.'];
else extra = vp.map(v => `[đối chiếu lời] Scene ${v.scene || '?'}: "${String(v.cau || '').slice(0, 120)}" nói quá hoặc ngoài dữ kiện đã kiểm (${v.ly_do || 'không có trong dữ kiện'}). Chỉ dùng điều có trong DỮ LIỆU KHOA HỌC, giữ nguyên mức chắc chắn.`);
if (!extra.length) return [{ json: { ...gate, warnings, loi_check: { pass: true } } }];
const errors = [...errors0, ...extra];
return [{ json: { ...gate, ok: false, retry: attempt < max, errors, warnings, feedback: errors.join(' | '), scenes_to_repair: [], repair_scope: 'FULL_DRAFT', loi_check: { pass: false } } }];
