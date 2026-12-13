// Lam phang xuong dong: o Sheets co xuong dong se keo gian chieu cao hang. Chi ap dung cho cot ghi vao tab (khong dung cho replyText).
const flat = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v.replace(/\s*[\r\n]+\s*/g, ' | ') : v]));
// 5. Code: Parse Analysis - reviewhub
// Thay doi: cot thong nhat voi nhanh /hoc (xem references/sheet_columns.md), chuan hoa hook_type, bo dong khi AI loi, tu cam -> can_xem.
const parseJson = (t) => { const m = String(t || '').match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : '{}'); };
const HOOK = ['pain_point', 'curiosity_gap', 'shock_result', 'price_deal', 'comparison', 'before_after', 'social_proof', 'myth_busting', 'other'];
const BANNED = ['chữa khỏi', 'đặc trị', 'trị dứt điểm', 'cam kết 100%', 'thần dược', 'khỏi hẳn', 'chữa bệnh'];
const src = $('3. Code: Transcript + Prompt - reviewhub').all();
const out = [];
$input.all().forEach((it, i) => {
  const { userPrompt, subtitleUrl, transcript, transcriptFirst3, ...m } = src[i].json;
  let a = {};
  try { a = parseJson(it.json.text); } catch (e) { a = {}; }
  if (!a.hook_type) return; // AI loi: khong ghi dong trong vao sheet
  const rules = (Array.isArray(a.quy_tac) ? a.quy_tac : [a.quy_tac]).map((x) => String(x || '').trim()).filter(Boolean).slice(0, 3);
  const learned = [rules.join(' '), a.hook_pattern, a.why_viral, a.replicable_for_reviewhub].join(' ').toLowerCase();
  const hit = BANNED.filter((k) => learned.includes(k));
  let conf = Number(a.confidence); conf = Number.isFinite(conf) ? Math.max(0, Math.min(1, conf)) : 0.5;
  if (!m.hasTranscript) conf = Math.min(conf, 0.5);
  out.push({ json: {
    ...m,
    hasTranscript: !!m.hasTranscript,
    hook_type: HOOK.includes(a.hook_type) ? a.hook_type : 'other',
    hook_text: String(a.hook_text || '').trim().split(/\s+/).slice(0, 15).join(' '),
    hook_pattern: String(a.hook_pattern || '').trim(),
    structure: JSON.stringify(a.structure || {}),
    pacing: a.pacing || '', cta_type: a.cta_type || '', product_category: a.product_category || '',
    why_viral: a.why_viral || '', replicable: a.replicable_for_reviewhub || '',
    quy_tac: rules.join(' | '), khong_nen_hoc: a.khong_nen_hoc || '',
    rui_ro_chinh_sach: (Array.isArray(a.claim_rui_ro) ? a.claim_rui_ro : []).map(String).filter(Boolean).join(' | '),
    confidence: Math.round(conf * 100) / 100,
    trang_thai: hit.length ? 'can_xem' : 'moi',
    ghi_chu: hit.length ? 'Bài học chứa từ cấm: ' + hit.join(', ') : '',
    scraped_at: new Date().toISOString(),
  } });
});
return out.map((o) => ({ json: flat(o.json) }));
