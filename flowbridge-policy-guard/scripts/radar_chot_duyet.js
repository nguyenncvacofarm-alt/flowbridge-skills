/**
 * NODE: Chot duyet [RADAR] (pipeline v3.9 gop). Ghep tu 2 ban: va cuc bo tung shot hinh (ban "va cuc bo") + ban sua loi doc chi tra phan doi (Gatekeeper v2.1.0).
 * Dau vao: ket qua node "LLM Chain - Duyet ban tin" + node "Kiem tra prompt hinh [RADAR]". Dau ra: fixScript (-> Sua ban tin), rewrite + brief (-> Viet prompt hinh), reviewNeeded/reviewNotes.
 */
// Chốt duyệt (v3.9): vá cục bộ từng chỗ lỗi, không viết lại cả bộ.
// Đếm vòng bằng fix_script_n / fix_visual_n (truyền theo dữ liệu), không dùng $runIndex.
const g = $('Kiểm tra prompt hình [RADAR]').last().json;
const raw = String($input.first().json.text ?? $input.first().json.output ?? '').replace(/```json|```/gi, '').trim();
let r = null;
try { r = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)); } catch (e) {}
// Model đôi khi trả "[]" khi không thấy lỗi: coi là không có lỗi nào (rỗng hoặc lỗi API thì vẫn không hợp lệ)
if (!r && /^\[\s*\]$/.test(raw)) r = { loi_kich_ban: [], loi_hinh: [] };
// Không đọc được kết quả duyệt thì KHÔNG tự duyệt
const valid = !!r && Array.isArray(r.loi_kich_ban) && Array.isArray(r.loi_hinh);
const style = String(g.styleBible || '');
const strip = (p) => String(p || '').replace(style, '').replace(/[.\s]+$/, '').trim();
const norm = (s) => String(s || '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const inText = (hay, q) => { const nq = norm(q); return !nq || norm(hay).includes(nq); };
const realScenes = g.scenes.filter((s) => s.kind !== 'endcard');
const sceneOf = (id) => realScenes.find((s) => Number(s.id) === Number(id));
const dropped = [];

// 1. Lỗi kịch bản do bước duyệt (AI) nêu: bỏ lỗi có đoạn trích không có thật trong lời đọc
const script = (valid ? r.loi_kich_ban : []).filter((e) => {
  const sc = sceneOf(e.sceneId);
  if (!sc) { dropped.push(`Scene ${e.sceneId}: không có scene này`); return false; }
  const f = String(e.truong || 'loi_doc');
  if (f === 'loi_doc' && !inText(sc.voiceover, e.doan_sai)) { dropped.push(`Scene ${sc.id}: đoạn "${e.doan_sai}" không có trong lời đọc`); return false; }
  return true;
});

// 2. Lỗi hình do bước duyệt nêu: phải trỏ tới shot có thật, đoạn trích phải có trong prompt (hoặc lời đọc)
const criticVisual = (valid ? r.loi_hinh : []).map((e) => ({
  sceneId: Number(e.sceneId), shot: Number(e.shot) || 1, loi: String(e.loi || ''), goi_y: String(e.goi_y || ''), doan_sai: String(e.doan_sai || ''),
})).filter((e) => {
  const sc = sceneOf(e.sceneId); const sh = sc && (sc.shots || [])[e.shot - 1];
  if (!sh) { dropped.push(`Scene ${e.sceneId} shot ${e.shot}: không có shot này`); return false; }
  if (!inText(strip(sh.prompt), e.doan_sai) && !inText(sc.voiceover, e.doan_sai)) { dropped.push(`Scene ${sc.id} shot ${e.shot}: đoạn "${e.doan_sai}" không có trong prompt`); return false; }
  return true;
});

// 3. Lỗi hình do CODE bắt (chắc chắn, không phụ thuộc AI)
const VAGUE_VO = /một vài|vài lần|chưa rõ|chưa biết/i;
const COUNT_EN = /\b(?:one|two|three|four|five|six)\s+(?:more\s+|additional\s+)?(?:notch(?:es)?|steps?|stairs?|rungs?|columns?|hikes?)\b|\bnotch then (?:one|two|three)\b/i;
const PROPS = [
  { re: /\b(?:podium|lectern|microphones?|press conference|press briefing|press plaza|reporters?|camera operators?|recorders?|journalists?)\b/i,
    say: /họp báo|phóng viên|nhà báo|báo giới|micro|bục|phát biểu|buổi họp|cuộc họp|trả lời báo|trả lời phỏng vấn/i,
    loi: 'hình dựng họp báo, bục phát biểu hoặc phóng viên mà lời đọc không nhắc',
    goi_y: 'bỏ chi tiết đó; vẽ đúng vật lời đọc nói (ví dụ màn hình hiển thị bài đăng, bảng số liệu)' },
  { re: /\b(?:crowd (?:halts?|stops?|freezes?|pauses)|(?:halts?|stops?|freezes?|pauses) at (?:a |the )?fork|fork(?:ing)? (?:walkway|path|road)|crossroads|two paths)\b/i,
    say: /hai (?:lối|con đường|hướng)|ngã rẽ|ngã ba|chia hai|lưỡng lự|phân vân/i,
    loi: 'hình thêm đám đông khựng lại hoặc lối rẽ đôi mà lời đọc không nhắc',
    goi_y: 'bỏ đám đông khựng lại và lối rẽ đôi; chỉ vẽ diễn biến lời đọc nói' },
];
function eventProblems(e) {
  const v = (k) => String((e && e[k]) || '').toLowerCase().replace(/[.\s]+/g, ' ').trim();
  const missing = ['y_chinh', 'ai_cai_gi', 'truoc', 'sau'].filter((k) => !v(k) || v(k) === '…');
  if (missing.length) return ['event thiếu ' + missing.join(',')];
  return v('truoc') === v('sau') ? ['event "truoc" trùng "sau"'] : [];
}
const codeVisual = [];
realScenes.forEach((s) => {
  (s.shots || []).forEach((sh, k) => {
    const p = strip(sh.prompt);
    const add = (loi, goi_y) => codeVisual.push({ sceneId: Number(s.id), shot: k + 1, loi, goi_y, doan_sai: '' });
    if (VAGUE_VO.test(s.voiceover || '') && COUNT_EN.test(p)) add('lời đọc nói số lượng chưa rõ nhưng hình vẽ số bậc/cột cụ thể', 'vẽ một bước rõ, các bước sau mờ hoặc nét đứt kèm dấu hỏi');
    PROPS.forEach((pr) => { if (pr.re.test(p) && !pr.say.test(s.voiceover || '')) add(pr.loi, pr.goi_y); });
    if (s.kind === 'video') { const ev = eventProblems(sh.event); if (ev.length) add('shot video: ' + ev.join('; '), 'nêu rõ y_chinh, ai_cai_gi và thay đổi trước khác sau'); }
    if (sh.source === 'content-factory') add('prompt này là bản nháp, chưa qua đạo diễn hình', 'viết lại bám đúng lời đọc của scene');
  });
});

// Gộp lỗi hình cùng một shot
const byShot = {};
criticVisual.concat(codeVisual).forEach((e) => {
  const k = `${e.sceneId}:${e.shot}`;
  const cur = byShot[k] || (byShot[k] = { sceneId: e.sceneId, shot: e.shot, loi: [], goi_y: [], doan_sai: '' });
  if (e.loi && !cur.loi.includes(e.loi)) cur.loi.push(e.loi);
  if (e.goi_y && !cur.goi_y.includes(e.goi_y)) cur.goi_y.push(e.goi_y);
  if (e.doan_sai && !cur.doan_sai) cur.doan_sai = e.doan_sai;
});
const visual = Object.values(byShot).map((e) => ({ ...e, loi: e.loi.join(' | '), goi_y: e.goi_y.join(' | ') }));

// 4. Quyết định: sửa lời đọc tối đa 1 lần, vá hình tối đa 2 vòng
const fixScriptN = Number(g.fix_script_n) || 0;
const fixVisualN = Number(g.fix_visual_n) || 0;
const prevRaw = String(g.base_json || $('LLM Chain - Content Factory [RADAR]').first().json.text || '');   // bản JSON đã ghép, vừa qua Gatekeeper
const canFixScript = script.length > 0 && fixScriptN < 1 && !!prevRaw;
const patch = !canFixScript && visual.length > 0 && fixVisualN < 2;

const fmt = (e) => `Scene ${e.sceneId}${e.shot ? ' shot ' + e.shot : ''}${e.truong ? ' (' + e.truong + ')' : ''}: ${e.loi}${e.doan_sai ? ' ["' + e.doan_sai + '"]' : ''}${e.goi_y ? ' (gợi ý: ' + e.goi_y + ')' : ''}`;
const notes = [...script.map(fmt), ...visual.map(fmt)];
if (!valid) notes.push('Bước duyệt không trả kết quả hợp lệ');
if (g.reviewNeeded && !visual.length) notes.push(g.blockWarnings || g.scriptWarnings || 'Cần xem lại (nguồn tin hoặc clip)');   // lý do CHẶN của lời đọc
const infoNotes = [g.infoWarnings, g.promptWarnings].filter(Boolean).join(' | ');   // lưu ý nhẹ (không chặn): đồ họa bị bỏ, cảnh bị bỏ, lệch nhẹ, hình ít người...
const ok = valid && !notes.length;

// 5. Đề bài vá hình: chỉ các shot lỗi, kèm prompt hiện tại + lỗi + gợi ý
let brief = '';
if (patch) {
  const ids = [...new Set(visual.map((e) => e.sceneId))];
  const body = ids.map((id) => {
    const s = sceneOf(id);
    const shots = visual.filter((e) => e.sceneId === id).map((e) => `  Shot ${e.shot}${s.kind === 'video' ? ' (VIDEO, trả cả event)' : ''}\n    Prompt hiện tại: ${strip(s.shots[e.shot - 1].prompt)}\n    LỖI: ${e.loi}${e.goi_y ? '\n    Gợi ý: ' + e.goi_y : ''}`);
    return `Scene ${s.id} (${s.role})\n  Lời đọc: ${s.voiceover}\n${shots.join('\n')}`;
  }).join('\n\n');
  brief = `CHẾ ĐỘ VÁ: chỉ trả đúng các shot được liệt kê dưới đây (đúng sceneId và shot), giữ nguyên cách viết của prompt hiện tại, chỉ sửa chỗ bị lỗi.\n\nTin: ${g.sourceTitle || '(không rõ)'}\nNhận định: ${g.nhanDinhNgan || ''}\nGóc mở đầu: ${g.narrativeAngle || ''}; xu hướng: ${g.thayDoiNhanDinh || ''}\n\n${body}`;
}

// 6. Sửa lời đọc: đúng chỗ lỗi, trên bản JSON vừa qua Gatekeeper
let repair_prompt = '';
if (canFixScript) {
  const art = String($('Chuẩn bị dữ liệu thị trường thật [RADAR]').first().json.data || '');
  repair_prompt = [
    '## NHIỆM VỤ PHẪU THUẬT CỤC BỘ (KÊNH RADAR TÀI CHÍNH)',
    'Chỉ sửa đúng scene hoặc trường có trong danh sách lỗi; giữ nguyên 100% từng chữ của mọi phần khác. Lỗi chỉ nằm ở một cụm thì chỉ thay cụm đó, không viết lại cả câu. Ý nào bài gốc không có căn cứ thì BỎ, không thay bằng suy đoán khác. Sau khi sửa, số từ của scene phải vẫn nằm trong ngân sách từ của scene đó.',
    '## TIN GỐC', art.slice(0, 6000),
    '## BẢN TRƯỚC (JSON)', prevRaw,
    '## DANH SÁCH LỖI BẮT BUỘC SỬA', ...script.map((e) => '- ' + fmt(e)),
    '## RÀNG BUỘC BẮT BUỘC CHO LỜI ĐỌC MỚI (vi phạm thì bản sửa bị bỏ)',
    ...[...new Set(script.map((e) => Number(e.sceneId)))].map((id) => { const sc = sceneOf(id); const n = Number(sc && sc.syllables) || 0; return `- Scene ${id}${sc ? ' (' + sc.role + ')' : ''}: lời đọc mới phải có ÍT NHẤT 2 câu đầy đủ chủ vị${n ? ', dài ' + Math.max(n - 3, 1) + '-' + (n + 3) + ' tiếng (hiện ' + n + ' tiếng)' : ''}; không lặp ý đã có ở scene khác, phải thêm thông tin mới từ tin gốc; số liệu viết bằng chữ số (không viết số bằng chữ); kèm trường "word_draft" đánh số từng tiếng ("1:Từ 2:từ ...") để đếm trước khi viết.`; }),
    'CHỈ trả về PHẦN SỬA, không lặp lại scene hay trường đã đạt, theo dạng {"scenes": [{"role": "<role>", "<trường cần đổi>": "..."}], "<trường cấp trên cần đổi, nếu có>": "..."}. Mỗi scene chỉ ghi "role" và đúng các trường cần đổi (voiceover, stat, visual, overlay); hệ thống tự ghép vào bản trước. Sửa tối thiểu: chỉ đổi câu cần đổi, giữ nguyên các câu khác; số tiếng nhắm vào giữa khoảng đã nêu ở phần ràng buộc. Bắt đầu bằng { và kết thúc bằng }.',
  ].join('\n');
  // bỏ bản cũ khỏi bộ nhớ chống lặp, nếu không bản sửa bị coi là trùng
  try { const sd = $getWorkflowStaticData('global'); sd.radarRecent = (sd.radarRecent || []).slice(1); } catch (e) {}
}

return [{ json: {
  ...g,
  fixScript: canFixScript, repair_prompt,
  base_json: canFixScript ? prevRaw : '', base_ts: Date.now(),   // để Parse ghép bản sửa vào đúng bản này
  rewrite: patch, brief,
  visual_patch: patch ? visual.map((e) => ({ sceneId: e.sceneId, shot: e.shot })) : [],
  fix_script_n: fixScriptN + (canFixScript ? 1 : 0),
  fix_visual_n: fixVisualN + (patch ? 1 : 0),
  reviewNeeded: !ok, reviewNotes: ok ? '' : 'LÝ DO CHƯA DUYỆT: ' + notes.join(' | ') + (infoNotes ? ' ## LƯU Ý NHẸ (không chặn): ' + infoNotes : ''),
  infoNotes,
  reviewDropped: dropped.join(' | '),
} }];
