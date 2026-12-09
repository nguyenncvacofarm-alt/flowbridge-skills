// L10. Code: Kiem tra bai hoc
// Doc ket qua Gemini, kiem tra, dung dong ghi sheet Video Analysis. Loi -> status 'error' (khong ghi Sheet).
const m = $('L6. Code: Tinh chi so + lay transcript').first().json;
const resp = $input.first().json || {};
const fail = (why) => [{ json: { status: 'error', replyText: '🔴 Không rút được bài học: ' + why } }];

let text = (resp.candidates?.[0]?.content?.parts || []).map((p) => p?.text || '').join('').trim();
text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
const a = text.indexOf('{'), b = text.lastIndexOf('}');
if (a < 0 || b <= a) return fail('Gemini không trả về JSON.');
let L;
try { L = JSON.parse(text.slice(a, b + 1)); } catch (e) { return fail('JSON lỗi: ' + e.message); }

const HOOK = ['pain_point', 'curiosity_gap', 'shock_result', 'price_deal', 'comparison', 'before_after', 'social_proof', 'myth_busting', 'other'];
const rules = (Array.isArray(L.quy_tac) ? L.quy_tac : [L.quy_tac]).map((x) => String(x || '').trim()).filter(Boolean).slice(0, 3);
if (!rules.length) return fail('thiếu quy_tac.');

const BANNED = ['chữa khỏi', 'đặc trị', 'trị dứt điểm', 'cam kết 100%', 'thần dược', 'khỏi hẳn', 'chữa bệnh'];
const learned = [rules.join(' '), L.hook_pattern, L.why_viral, L.replicable_for_reviewhub].join(' ').toLowerCase();
const bannedHit = BANNED.filter((k) => learned.includes(k));

let conf = Number(L.confidence);
conf = Number.isFinite(conf) ? Math.max(0, Math.min(1, conf)) : 0.5;
if (!m.hasTranscript) conf = Math.min(conf, 0.5);

const hookType = HOOK.includes(L.hook_type) ? L.hook_type : 'other';
const hookText = String(L.hook_text || '').trim().split(/\s+/).slice(0, 15).join(' ');
const risk = (Array.isArray(L.claim_rui_ro) ? L.claim_rui_ro : []).map((x) => String(x)).filter(Boolean).join(' | ');

const row = {
  key: 'video_' + m.videoId, nguon: 'tay', scraped_at: new Date().toISOString(),
  videoUrl: m.url, videoId: m.videoId, author: m.author, followers: m.followers ?? '',
  views: m.views, likes: m.likes ?? '', comments: m.comments ?? '', shares: m.shares ?? '', saves: m.saves ?? '',
  duration: m.durationSec ?? '', ageDays: m.ageDays ?? '', viewsPerDay: m.viewsPerDay ?? '',
  engRate: m.engRate ?? '', shareRate: m.shareRate ?? '', saveRate: m.saveRate ?? '', outlier: m.outlier ?? '',
  hasTranscript: m.hasTranscript, hook_type: hookType, hook_text: hookText, hook_pattern: String(L.hook_pattern || '').trim(),
  structure: JSON.stringify(L.structure || {}), pacing: String(L.pacing || '').trim(), cta_type: String(L.cta_type || '').trim(),
  product_category: String(L.product_category || '').trim(), why_viral: String(L.why_viral || '').trim().slice(0, 500),
  replicable: String(L.replicable_for_reviewhub || '').trim().slice(0, 500),
  quy_tac: rules.join(' | '), khong_nen_hoc: String(L.khong_nen_hoc || '').trim().slice(0, 300), rui_ro_chinh_sach: risk,
  confidence: Math.round(conf * 100) / 100,
  trang_thai: bannedHit.length ? 'can_xem' : 'moi',
  ghi_chu: bannedHit.length ? 'Bài học chứa từ cấm: ' + bannedHit.join(', ') : (m.hasTranscript ? '' : 'Không có transcript, chỉ dựa trên caption và số liệu'),
  caption: m.caption, hashtags: (m.hashtags || []).join(','), rank: '', music: '', isSlideshow: '', viralScore: '', createTime: '',
};
const reply = `✅ Đã lưu bài học (${row.product_category || 'chung'}, hook ${row.hook_type}, ${row.outlier}x follower, tin cậy ${row.confidence})\n• ${rules.join('\n• ')}` +
  (bannedHit.length ? '\n⚠️ Có từ cấm, đã để trạng thái can_xem (workflow viết sẽ không dùng).' : '') +
  (m.hasTranscript ? '' : '\nℹ️ Video không có transcript nên độ tin cậy thấp.') +
  (m.outlier < 3 ? '\nℹ️ Dưới 3 lần follower: được lưu nhưng chưa tính vào công thức.' : '');
return [{ json: { status: 'saved', replyText: reply, ...row } }];
