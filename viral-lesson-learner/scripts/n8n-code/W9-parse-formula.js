// 9. Code: Parse Formula - reviewhub
// Doc JSON do Qwen tra ve, chuan hoa thanh 1 dong cho tab Formula, va quet loi doi voi luat kenh (policy-guard).
// Khong sua noi dung: chi ghi cot canh_bao_luat de nguoi dung biet dong nao khong nen dung nguyen van.
const parseJson = (t) => { const m = String(t || '').match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : '{}'); };
const meta = $('7. Code: Build Formula Prompt - reviewhub').first().json;
let f = {};
try { f = parseJson($json.text); } catch (e) { f = {}; }

// Tu cam cua flowbridge-policy-guard (gatekeeper v3.7). Chi quet phan LOI NOI (mau cau, vi du, kich ban, CTA),
// khong quet phan huong dan/cam trong dos, donts, scene_formula vi o do nhac tu cam de cam la dung.
const BANNED = ['nha', 'nhé', 'ạ', 'siêu phẩm', 'chân ái', 'hoàn hảo', 'đừng bỏ lỡ', 'không thể bỏ lỡ', 'chốt đơn', 'bấm ngay', 'nghe nói', 'xịn sò',
  'tốt nhất', 'số một', 'đảm bảo', 'cam kết', 'hiệu quả tuyệt đối', 'điều trị', 'trị mụn', 'trị liệu', 'chữa bệnh', 'chữa khỏi', 'khỏi hẳn',
  'dứt điểm', 'đặc trị', 'ung thư', 'trẻ sơ sinh', 'tuyệt đối', 'an toàn tuyệt đối', 'diệt khuẩn', 'thay thế thuốc', 'khỏi bệnh', 'thuốc'];
const hasWord = (text, kw) => new RegExp('(^|[^\\p{L}\\p{N}])' + kw + '($|[^\\p{L}\\p{N}])', 'u').test(text);

const spoken = [];
for (const h of (f.top_hook_patterns || [])) { spoken.push(['hook_patterns.template', h.template]); spoken.push(['hook_patterns.example', h.example]); }
for (const c of (f.cta_patterns || [])) spoken.push(['cta_patterns', c]);
spoken.push(['script_template', f.script_template_vi]);

const warn = [];
for (const [where, raw] of spoken) {
  const text = String(raw || '').toLowerCase();
  if (!text) continue;
  const hit = BANNED.filter((w) => hasWord(text, w));
  if (hit.length) warn.push(`${where}: từ cấm "${hit.join('", "')}"`);
}
// Kich ban mau: loi thoai khong duoc co chu so hay ky hieu (bo qua cac bien {…} va phan nhan [Hook - ...])
const tpl = String(f.script_template_vi || '').replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ');
if (/[0-9]/.test(tpl)) warn.push('script_template: có chữ số trong lời thoại');
if (/[%&\/+*@#=<>|~^()]/.test(tpl)) warn.push('script_template: có ký hiệu không đọc được thành tiếng');
// Do dai mau: video 24 giay, khong theo do dai video nguon
const dur = f.ideal_duration_sec || {};
if (Number(dur.max) > 30) warn.push(`ideal_duration_sec.max = ${dur.max}: kênh chỉ có video 24 giây`);

return [{ json: {
  run_date: new Date().toISOString().slice(0, 10),
  videos_analyzed: meta.videosAnalyzed,
  avg_duration_sec: meta.avgDuration,
  ideal_duration: JSON.stringify(f.ideal_duration_sec || {}),
  hook_patterns: JSON.stringify(f.top_hook_patterns || []),
  scene_formula: JSON.stringify(f.scene_formula || {}),
  cta_patterns: JSON.stringify(f.cta_patterns || []),
  hashtag_patterns: JSON.stringify(f.caption_hashtag_patterns || []),
  dos: JSON.stringify(f.do || []),
  donts: JSON.stringify(f.dont || []),
  script_template: f.script_template_vi || '',
  canh_bao_luat: warn.join(' | '),
  raw_json: JSON.stringify(f)
} }];
