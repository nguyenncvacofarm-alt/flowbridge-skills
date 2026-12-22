/**
 * NODE: Radar Gatekeeper (v2.8.0 = dung cho workflow v3.9.17) - nguon chuan trong flowbridge-policy-guard (doi TTS_HOST / RENDER_HOST thanh dia chi that khi dan vao n8n) - kenh radar_tai_chinh (Radar Tai Chinh)
 * Thay cho node "Parse + chuan bi script TTS". Kiem tra ban tin 4-8 scene do LLM viet (bat buoc hook, data, mechanism, takeaway), roi:
 *   PASS  -> xuat scenes + shotList + ttsScript (nhu node Parse cu, de cac node phia sau chay y nhu cu)
 *   FAIL  -> needs_repair=true + repair_prompt (n8n: IF -> LLM Sua ban tin -> quay lai node nay). Ban sua chi chua PHAN DOI, code tu ghep vao ban truoc (base_json).
 *   FAIL sau 2 lan sua -> throw Error (khong render video loi, tranh ton credit)
 * Dem vong: retry = $runIndex tru so lan buoc duyet da sua loi doc (Chot duyet.fix_script_n). Viec ghep ban sua dung $runIndex that.
 * Buoc duyet cuoi (Chot duyet, scripts/radar_chot_duyet.js) goi lai node nay toi da 1 lan de sua loi doc; loi hinh thi va cuc bo tung shot.
 * v2.1.0: gop 2 ban pipeline v3.9 (sua theo phan doi + va cuc bo); nhan narrativeAngle/thayDoiNhanDinh chuan hoa ky (tu v1.9.1).
 */

// ============ CAU HINH KENH ============
const CONFIG = {
  // Chọn giọng đọc: đổi voiceKey thành 'nam' hoặc 'co'. Thêm giọng mới thì thêm 1 dòng vào voices.
  voiceKey: 'nam',
  // readsDigits: giong da duoc chu kenh xac nhan doc dung chu so kieu Viet (1,25%  1.280  18.500 ty). rate: tieng/giay khi dang doc (de uoc luong thoi luong).
  // Giong 'co' chua do toc do va chua kiem tra chu so: giu muc cu, coi nhu khong doc duoc chu so.
  voices: {
    nam: { id: 'custom_nam_taichinh', readsDigits: true, rate: 4.4 },
    co:  { id: 'custom_co_tai_chinh', readsDigits: false, rate: 3.4 },
  },
  ttsEndpoint: 'http://TTS_HOST:8090/tts',
  renderEndpoint: 'http://RENDER_HOST:8091/render',
  channelName: 'Radar Tài Chính',
  fps: 30,
  ctaText: 'Radar Tài Chính. Theo dõi để không bao giờ bị bất ngờ.',
  creditPerVideoClip: 10,   // Veo 3.1 Lite 720p; sua theo so credit Flow hien thi
  dailyCredits: 50,
  maxRepairs: 2,
};
const VOICE = CONFIG.voices[CONFIG.voiceKey] || CONFIG.voices.nam;
const VOICE_ID = VOICE.id;
const READS_DIGITS = !!VOICE.readsDigits;

// Style bible ghep vao MOI prompt hinh sau khi da kiem tra (nen khong bi quet tu cam).
const STYLE_BASE = 'Vertical 9:16. Cinematic financial news photography, crisp sharp focus, rich natural colors, high contrast, clean uncluttered composition, no readable text or numbers, no brand logos, no watermark.';
// Mau theo xu huong tin (thayDoiNhanDinh), cung mot tong cho ca video, moi ngay mot sac thai. Ta mau mong muon bang chu tich cuc.
const STYLE_MOOD = {
  bullish: 'Warm golden daylight with fresh green and amber accents, bright optimistic mood',
  bearish: 'Cool steel-grey daylight with amber and muted red accents, tense overcast mood',
  neutral: 'Bright natural daylight with balanced white balance and clean teal and warm amber color contrast',
};
const styleFor = (m) => `${STYLE_MOOD[m] || STYLE_MOOD.neutral}. ${STYLE_BASE}`;
let STYLE_BIBLE = styleFor('neutral');

// role -> loai hinh, khoang so tu CHAP NHAN (muc tieu trong prompt hep hon 2 tu moi phia), so prompt hinh
// Do tren video that 13/12: ~4,4 tieng/giay. Tong muc tieu ~235-265 tieng = ~55-62 giay.
const PLAN = {
  hook:      { kind: 'video', words: [20, 32], prompts: 1 },
  context:   { kind: 'image', words: [26, 38], prompts: 2 },
  data:      { kind: 'image', words: [26, 38], prompts: 2 },
  mechanism: { kind: 'video', words: [24, 36], prompts: 1 },
  explain:   { kind: 'image', words: [30, 42], prompts: 2 },
  impact:    { kind: 'image', words: [26, 38], prompts: 2 },
  angle:     { kind: 'video', words: [22, 34], prompts: 1 },
  takeaway:  { kind: 'image', words: [24, 36], prompts: 2 },
};
const ROLES = Object.keys(PLAN);
const REQUIRED = ['hook', 'data', 'mechanism', 'takeaway'];

// Ten rieng / viet tat duoc phep giu nguyen chu trong voiceover (bang PRON ben duoi doi sang cach doc cho TTS)
const ALLOWED_TOKENS = ['VN-Index', 'VNINDEX', 'VN30', 'HOSE', 'HNX', 'UPCoM', 'GDP', 'CPI', 'PMI', 'ETF', 'USD', 'VND', 'BTC', 'FED', 'OPEC', 'IMF', 'SJC', 'NHNN', 'S&P 500', 'S&P'];
const PRON = [
  [/%/g, ' phần trăm'], [/\bNHNN\b/g, 'Ngân hàng Nhà nước'], [/\bUSD\b/g, 'đô la Mỹ'], [/\bVND\b/g, 'đồng'], [/\bGDP\b/g, 'gi đi pi'],
  [/\bCPI\b/g, 'xi pi ai'], [/\bETF\b/g, 'i ti ép'], [/\bBTC\b/g, 'Bitcoin'],
];

// Tu cam trong voiceover: loi khuyen dau tu, hua hen loi nhuan, kich cau, giong "ban hang"
const BANNED_VI = [
  'mua ngay', 'bán ngay', 'nên mua', 'nên bán', 'khuyến nghị mua', 'khuyến nghị bán', 'hãy mua', 'hãy bán',
  'chắc chắn tăng', 'chắc chắn giảm', 'chắc chắn thắng', 'đảm bảo lợi nhuận', 'đảm bảo lãi', 'cam kết lợi nhuận', 'cam kết',
  'làm giàu nhanh', 'lãi khủng', 'x2 tài khoản', 'siêu lợi nhuận', 'không thể bỏ lỡ', 'đừng bỏ lỡ', 'bấm ngay', 'chốt đơn',
  'siêu phẩm', 'chân ái', 'xịn sò', 'nghe nói', 'nha', 'nhé', 'ạ', 'các bạn', 'xin chào',
  // khang dinh tuyet doi / loi khuyen dau tu (compliance_profiles.md muc 2 cua evidence-content-engine)
  'chắc chắn sinh lời', 'chắc chắn có lãi', 'không có rủi ro', 'cơ hội đổi đời', 'kèo chắc thắng', 'tuyệt đối an toàn',
  'không thể sai', 'một trăm phần trăm', 'nên đầu tư', 'nên nắm giữ', 'nên cắt lỗ', 'cứ mua', 'cứ bán',
];
// Tu cam trong prompt hinh (Google Flow / Veo safety) + tu khien Veo tu sinh loi thoai
const BANNED_FLOW_EN = [
  'medicine', 'drug', 'cure', 'healing', 'patient', 'hospital', 'blood', 'disease', 'tumor', 'cancer', 'supplement', 'pill',
  'capsule', 'child', 'kid', 'baby', 'pregnant', 'bare skin', 'cleavage', 'tight outfit', 'nude', 'naked', 'sexy', 'violence',
  'celebrity', 'trademark', 'logo',
];
const SPEECH_EN = ['speaking', 'talking', 'saying', 'says', 'narrator', 'news anchor', 'interview', 'lip sync', 'dialogue'];
const VI_CHARS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

// Đề cương báo tin không đủ chất liệu thì dừng, không viết
let outline = '';
try { outline = String($('LLM Chain - News Editor [RADAR]').first().json.text || ''); } catch (e) { /* chạy riêng lẻ */ }
if (/^\s*\**\s*BỎ TIN/i.test(outline)) throw new Error(outline.trim().slice(0, 300));

// ============ TIEN ICH ============
const input = $input.first()?.json ?? {};
// v3.9: $runIndex đếm cả lần chạy lại do bước duyệt sửa lời đọc; trừ đi để retry chỉ đếm số lần Gatekeeper tự sửa
let fixedByReview = 0;
try { fixedByReview = Number($('Chốt duyệt [RADAR]').last().json.fix_script_n) || 0; } catch (e) { /* chưa qua bước duyệt */ }
const retry = Math.max(0, (Number($runIndex) || 0) - fixedByReview);
const runIdx = Number($runIndex) || 0;   // dùng để quyết định có ghép bản sửa vào bản trước hay không (retry đã trừ lần sửa của bước duyệt)
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasWord = (text, kw) => new RegExp(`(^|[^\\p{L}\\p{N}])${esc(kw)}($|[^\\p{L}\\p{N}])`, 'u').test(text);
const countWords = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;

// --- So lieu dang chu so (chi giong READS_DIGITS). Dinh dang Viet: 1.280 (cham nghin), 1,25 (phay thap phan), 1,25% ---
const NUMRE = /(?<![\p{L}\p{N}.,])(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(%)?/gu;
function intSyl(n) {                       // so tieng khi doc so nguyen n
  if (n === 0) return 1;
  const g = [];
  while (n) { g.push(n % 1000); n = Math.floor(n / 1000); }
  let t = 0;
  for (let i = g.length - 1; i >= 0; i--) {
    const v = g[i]; if (!v) continue;
    const a = Math.floor(v / 100), b = Math.floor(v / 10) % 10, c = v % 10, first = i === g.length - 1;
    if (a || !first) t += 2;
    if (b === 0) t += (c ? 1 : 0) + (c && (a || !first) ? 1 : 0);
    else if (b === 1) t += 1 + (c ? 1 : 0);
    else t += 2 + (c ? 1 : 0);
    if (i >= 1) t += 1;                    // nghin, trieu, ty
  }
  return t;
}
// dem so tieng khi doc: moi con so duoc quy doi sang so tieng doc uoc tinh
const countRead = (s) => {
  const t = String(s || '').replace(/S&P/g, ' x x x ').replace(/\b([A-Z]{1,3})(\d{1,4})\b/g, (m, l, d) => ' ' + Array(l.length + intSyl(parseInt(d, 10))).fill('x').join(' ') + ' ').replace(NUMRE, (m, ip, dp, pct) => ' ' + Array(intSyl(parseInt(ip.replace(/\./g, ''), 10)) + (dp ? 1 + dp.length : 0) + (pct ? 2 : 0)).fill('x').join(' ') + ' ');
  return countWords(t);
};
// Bảng đếm tiếng của số: in ra TỪ CHÍNH hàm countRead, dán vào prompt Content Factory và Sửa bản tin để AI và code đếm giống hệt nhau
const COUNT_EXAMPLES = ['1.280', '1,25%', '320', '2.045', '1,011', '1.011', '14,245', '14.245', '40.000 tỷ', '10 tỷ', '-3,2%', '+2,5%', '5-7%', '2027', '18/12', '1/2027', 'S&P 500', 'VN30'];
const COUNT_TABLE = COUNT_EXAMPLES.map((x) => `${x} = ${countRead(x)} tiếng`).join('; ');
const canon = (ip, dp) => ip.replace(/\./g, '') + (dp ? '.' + dp : '');   // dinh dang Viet -> so chuan
// Tap so co trong bai goc, chap nhan ca cach viet My (1,280.5) lan Viet (1.280,5)
function articleNumbers(text) {
  const out = new Set();
  (String(text).match(/\d[\d.,]*\d|\d/g) || []).forEach((tok) => {
    const digits = tok.replace(/[.,]/g, ''); out.add(digits);
    out.add(tok.replace(/,/g, ''));                          // kieu My: dau phay la nghin
    out.add(tok.replace(/\./g, '').replace(',', '.'));      // kieu Viet
  });
  return out;
}
const head3 = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).slice(0, 3).join(' ');
const grams = (t) => {
  const w = String(t).toLowerCase().replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean);
  const s = new Set();
  for (let i = 0; i < w.length - 2; i++) s.add(w.slice(i, i + 3).join(' '));
  return s;
};
const jaccard = (a, b) => { let i = 0; a.forEach((x) => { if (b.has(x)) i++; }); return i / (a.size + b.size - i || 1); };
// Giong doc duoc chu so thi giu nguyen dau % (da kiem tra doc dung), cac viet tat van doi theo PRON
const PRON_ACTIVE = READS_DIGITS ? PRON.filter(([re]) => re.source !== '%') : PRON;
const tts = (t) => PRON_ACTIVE.reduce((s, [re, rep]) => s.replace(re, rep), String(t)).replace(/\s+/g, ' ').trim();

// --- Kiem stat: so TRON VEN (khong khop mot phan), dung % va dung chieu tang/giam, va co trong loi doc cua scene ---
const STAT_NUM = /\d+(?:[.,]\d+)*/g;
function numValues(tok) {            // cac gia tri co the hieu duoc cua 1 chuoi so (kieu Viet va kieu My)
  const out = [];
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(tok)) out.push(Number(tok.replace(/,/g, '')));
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(tok)) out.push(Number(tok.replace(/\./g, '').replace(',', '.')));
  if (/^\d+([.,]\d+)?$/.test(tok)) out.push(Number(tok.replace(',', '.')));
  return out;
}
const sameNum = (a, b) => numValues(a).some((x) => numValues(b).includes(x));
const DOWN = /(giảm|mất|sụt|rớt|lao dốc|bốc hơi|thấp hơn|down|fell|fall|drop|lose|lost|declin|slid|sank|sink|tumbl|plunge|slump|shed|slip|lower|decreas)/i;
const UP = /(tăng|thêm|vọt|cao hơn|up\b|rose|rise|gain|climb|jump|surg|rall|soar|add|higher|increas|advanc)/i;
function statProblem(val, text, voiceover) {
  const toks = val.match(STAT_NUM);
  if (!toks) return 'stat.value phải chứa chữ số đúng như trong bài gốc';
  if (voiceover !== null) {
    const spoken = voiceover.match(STAT_NUM) || [];
    if (!toks.every((t) => spoken.some((v) => sameNum(t, v)))) return `số trong stat "${val}" không có trong lời đọc của scene này: viết đúng số đó bằng chữ số trong voiceover, hoặc đặt stat = null`;
  }
  if (!text) return '';
  const pct = /%/.test(val);
  const sign = /^\s*[-–−]/.test(val) ? -1 : (/^\s*\+/.test(val) ? 1 : 0);
  const found = [...text.matchAll(STAT_NUM)].filter((m) => sameNum(toks[0], m[0]));
  if (!found.length || !toks.slice(1).every((t) => (text.match(STAT_NUM) || []).some((v) => sameNum(t, v)))) return `stat "${val}" không có trong bài gốc: dùng đúng số trong bài, hoặc đặt stat = null`;
  const unitOk = found.filter((m) => /^\s?(%|percent|per cent|phần trăm)/i.test(text.slice(m.index + m[0].length)) === pct);
  if (!unitOk.length) return `stat "${val}" sai đơn vị % so với bài gốc: sửa đúng đơn vị, hoặc đặt stat = null`;
  if (sign) {
    const ok = unitOk.some((m) => {
      const before = text.slice(Math.max(0, m.index - 60), m.index);
      if (sign < 0 ? /[-–−]\s?$/.test(before) : /\+\s?$/.test(before)) return true;
      return (sign < 0 ? DOWN : UP).test(before);
    });
    if (!ok) return `stat "${val}" có dấu ${sign < 0 ? 'trừ' : 'cộng'} nhưng bài gốc không nói ${sign < 0 ? 'giảm' : 'tăng'} ở con số này: bỏ dấu, hoặc đặt stat = null`;
  }
  return '';
}

// Bai goc (de kiem tra so lieu stat co that) va tin duoc chon
let article = '', chosen = {}, pickReason = '';
try {
  let ex;
  try { ex = $('Chuẩn bị dữ liệu thị trường thật [RADAR]').first().json; } catch (e) { ex = $('Trích nội dung bài [RADAR]').first().json; }
  article = String(ex.data || ''); chosen = ex.chosen || {}; pickReason = ex.pickReason || '';
} catch (e) { /* chay rieng le thi bo qua */ }
const articleFlat = article.replace(/\s+/g, '');
const articleNums = articleNumbers(article);
let articleOk = true;
try { articleOk = $('Trích nội dung bài [RADAR]').first().json.articleOk !== false; } catch (e) { /* chay rieng le */ }

// ============ 1. TACH JSON ============
const rawText = String(input.output ?? input.text ?? '').trim();
function extractJson(t) {
  const s = t.replace(/```json|```/gi, '').trim();
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}
const errors = [];
// Bản sửa chỉ chứa phần đã đổi: ghép vào bản trước (lấy từ node đứng trước vòng sửa), không viết lại cả bản tin
function pickBase() {
  let best = null;
  ['Cần sửa bản tin? [RADAR]', 'Cần sửa lời? [RADAR]'].forEach((nm) => {
    try { const j = $(nm).last()?.json; if (j && j.base_json && (!best || (j.base_ts || 0) > best.ts)) best = { ts: j.base_ts || 0, json: j.base_json, roles: Array.isArray(j.repair_roles) && j.repair_roles.length ? j.repair_roles : null }; } catch (e) { /* node chưa chạy */ }
  });
  try { baseRoles = best ? best.roles : null; return best ? JSON.parse(best.json) : null; } catch (e) { return null; }
}
let baseRoles = null;       // các scene được phép sửa ở lượt này (null = không giới hạn)
const ignoredOutside = [];
function mergePatch(base, patch) {
  const out = JSON.parse(JSON.stringify(base));
  Object.keys(patch).forEach((k) => { if (k !== 'scenes' && patch[k] !== undefined && patch[k] !== null) out[k] = patch[k]; });
  out.scenes = Array.isArray(out.scenes) ? out.scenes : [];
  (Array.isArray(patch.scenes) ? patch.scenes : []).forEach((p) => {
    if (!p || !p.role) return;
    // Lỗi cơ học: AI trả thêm cảnh không nằm trong danh sách lỗi (hay làm hỏng cảnh đã đạt) → code bỏ phần đó, giữ nguyên cảnh cũ
    if (baseRoles && !baseRoles.includes(p.role)) { ignoredOutside.push(p.role); return; }
    const i = out.scenes.findIndex((x) => x && x.role === p.role);
    if (i < 0) { const q = { ...p }; delete q.word_draft; out.scenes.push(q); return; }
    Object.keys(p).forEach((k) => { if (k !== 'role' && k !== 'word_draft' && p[k] !== undefined) out.scenes[i][k] = p[k]; });
  });
  out.scenes.sort((a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role));
  return out;
}
const baseObj = runIdx > 0 ? pickBase() : null;
let parsed = rawText ? extractJson(rawText) : null;
const patchRaw = parsed;
if (parsed && baseObj) parsed = mergePatch(baseObj, parsed);
// Ban sua do buoc duyet yeu cau (ban truoc da dat luat cung): neu loi doc moi khong dat (it hon 2 cau hoac lech khoang so tieng)
// thi GIU loi doc cu cua scene do, ghi canh bao. Khong de ban sua hong lam hong ca ban tin da dat.
const keptOld = [];
const droppedOptional = [];
const OPTIONAL_ROLES = ['context', 'explain', 'impact', 'angle'];
if (parsed && baseObj && fixedByReview > 0 && patchRaw && Array.isArray(patchRaw.scenes)) {
  patchRaw.scenes.forEach((p) => {
    if (!p || !p.role || typeof p.voiceover !== 'string' || !PLAN[p.role]) return;
    const vo = p.voiceover.replace(/["“”\n\r]/g, ' ').replace(/\s+/g, ' ').trim();
    const sents = vo.split(/(?<=[.?!…])\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x));
    const wc = READS_DIGITS ? countRead(vo) : countWords(vo);
    const [lo, hi] = PLAN[p.role].words;
    // Bản sửa đúng sự thật ưu tiên hơn kiểu dáng: chỉ đòi đủ khoảng số tiếng và không câu quá 30 tiếng; cảnh 1 câu là lưu ý nhẹ (cùng mức với lượt sửa cuối)
    if (wc >= lo - 3 && wc <= hi + 3 && !sents.some((x) => (READS_DIGITS ? countRead(x) : countWords(x)) > 30)) return;
    const old = (baseObj.scenes || []).find((x) => x && x.role === p.role);
    const cur = parsed.scenes.find((x) => x && x.role === p.role);
    const why = `bản sửa của bước duyệt không đạt (${sents.length} câu, ${wc} tiếng)`;
    if (OPTIONAL_ROLES.includes(p.role) && cur) {
      // Canh tuy chon bi che ma sua khong duoc: BO HAN canh do (ban tin con >= 4 canh bat buoc van hop le), cau bi che bien mat, khong can nguoi sua
      parsed.scenes = parsed.scenes.filter((x) => x !== cur);
      droppedOptional.push(`Scene ${ROLES.indexOf(p.role) + 1} (${p.role}): ${why}; đây là cảnh tùy chọn nên đã BỎ HẲN cảnh để loại câu bị chê`);
    } else if (old && cur) { cur.voiceover = old.voiceover; keptOld.push(`Scene ${ROLES.indexOf(p.role) + 1} (${p.role}): ${why}, giữ lời đọc cũ (cảnh bắt buộc, cần người xem lại)`); }
  });
}
if (!rawText) errors.push('LLM không trả về nội dung (có thể lỗi API).');
else if (!parsed) errors.push('Đầu ra không phải JSON hợp lệ (phải bắt đầu bằng { và kết thúc bằng }).');

// --- Do hoa giai thich: chi scene mechanism (chain) va explain (sides). Sai thi BO do hoa, khong goi AI sua ---
function buildOverlay(ov, role, voiceover) {
  const want = { mechanism: 'chain', explain: 'sides' }[role];
  if (!want) throw new Error('chỉ scene mechanism và explain có đồ họa');
  if (!ov || ov.type !== want) throw new Error(`type phải là ${want}`);
  const words = (t) => String(t).toLowerCase().split(/[^\p{L}\p{N}%.,]+/u).map((w) => w.replace(/^[.,]+|[.,]+$/g, '')).filter(Boolean);
  const said = new Set(words(voiceover));
  const spoken = voiceover.match(STAT_NUM) || [];
  const text = (v) => {
    const t = String(v || '').replace(/\s+/g, ' ').trim();
    if (!t || t.length > 34) throw new Error(`ô chữ phải có 1-34 ký tự ("${t}")`);
    if (!(t.match(STAT_NUM) || []).every((x) => spoken.some((y) => sameNum(x, y)))) throw new Error(`số trong "${t}" không có trong lời đọc`);
    const w = words(t);
    if (w.filter((x) => said.has(x)).length * 2 < w.length) throw new Error(`"${t}" không bám lời đọc`);
    if (BANNED_VI.some((b) => hasWord(t.toLowerCase(), b))) throw new Error(`"${t}" có từ cấm`);
    return t;
  };
  const tone = (v) => (v === 'up' || v === 'down' ? v : 'flat');
  if (want === 'chain') {
    const groups = Array.isArray(ov.groups) ? ov.groups : [];
    if (groups.length < 1 || groups.length > 2) throw new Error('chain cần 1-2 nhóm');
    return { type: 'chain', groups: groups.map((x) => {
      if (!Array.isArray(x.items) || x.items.length < 2 || x.items.length > 3) throw new Error('mỗi nhóm cần 2-3 ô');
      let title = '';   // tieu de sai thi chi bo tieu de, khong bo ca so do
      try { title = x.title ? text(x.title).toUpperCase() : ''; } catch (e) { /* bo tieu de */ }
      return { title, tone: tone(x.tone), items: x.items.map(text) };
    }) };
  }
  const items = Array.isArray(ov.items) ? ov.items : [];
  if (items.length < 1 || items.length > 2) throw new Error('sides cần 1-2 thẻ');
  return { type: 'sides', items: items.map((x) => {
    if (x.tone !== 'up' && x.tone !== 'down') throw new Error('tone của thẻ phải là up hoặc down');
    return { tag: x.tone === 'up' ? 'ĐƯỢC LỢI' : 'CHỊU THIỆT', tone: x.tone, who: text(x.who), why: text(x.why) };
  }) };
}
let scenes = [];
let content = {};
const statDropped = [];
const overlayDropped = [];
const visualPadded = [];
const dateFixed = [];

// --- Truong phan loai (enum): tu chuan hoa, khong de 1 truong phu lam huy ca ban tin ---
const metaNotes = [];
const deburr = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
// Chuẩn hóa nhãn (không phân biệt hoa thường, dấu): nhận khi trong chuỗi có ĐÚNG MỘT nhãn hợp lệ.
// Chép cả mẫu "a hoặc b hoặc c", để trống hoặc giá trị lạ thì dùng mặc định và ghi vào metaNotes.
const LABEL_ALIAS = {
  narrativeAngle: { 'cau hoi': 'question', 'con so gay soc': 'shocking_number', 'so gay soc': 'shocking_number', 'shocking': 'shocking_number', 'nghich ly': 'paradox', 'canh bao': 'warning' },
  thayDoiNhanDinh: { 'tang': 'bullish', 'tich cuc': 'bullish', 'lac quan': 'bullish', 'positive': 'bullish', 'giam': 'bearish', 'tieu cuc': 'bearish', 'bi quan': 'bearish', 'negative': 'bearish', 'trung lap': 'neutral', 'trung tinh': 'neutral', 'di ngang': 'neutral', 'flat': 'neutral' },
};
function fixEnum(obj, key, allowed, alias, fallback) {
  const raw = obj[key];
  const d = deburr(raw);
  const shown = String(raw ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const has = (ph) => new RegExp(`(^| )${ph}( |$)`).test(d);
  const found = new Set();
  allowed.forEach((v) => { if (has(v.replace(/_/g, ' '))) found.add(v); });
  Object.keys(LABEL_ALIAS[key] || {}).forEach((k) => { if (has(k)) found.add(LABEL_ALIAS[key][k]); });
  if (d && found.size === 1) {
    const v = [...found][0];
    obj[key] = v;
    if (v !== raw) metaNotes.push(`${key} "${shown}" đã chuẩn hóa thành "${v}"`);
    return;
  }
  obj[key] = fallback;
  metaNotes.push(`${key} không hợp lệ ("${shown}"), đã dùng mặc định "${fallback}"`);
}

if (parsed) {
  content = parsed;
  fixEnum(parsed, 'narrativeAngle', ['question', 'shocking_number', 'paradox', 'warning'],
    {}, 'question');
  fixEnum(parsed, 'thayDoiNhanDinh', ['bullish', 'bearish', 'neutral'],
    {}, 'neutral');
  STYLE_BIBLE = styleFor(parsed.thayDoiNhanDinh);

  // ============ 2. SCENES ============
  const arr = Array.isArray(parsed.scenes) ? parsed.scenes : [];
  const got = arr.map((x) => String((x && x.role) || ''));
  const present = ROLES.filter((r) => got.includes(r));
  const lack = REQUIRED.filter((r) => !got.includes(r));
  if (lack.length) errors.push(`Thiếu scene bắt buộc: ${lack.join(', ')}.`);
  if (got.join() !== present.join()) errors.push(`role chỉ được thuộc ${ROLES.join(', ')}, đúng thứ tự, không lặp (đang là ${got.join(', ')}).`);

  let statCount = 0;
  scenes = ROLES.filter((r) => got.includes(r) || REQUIRED.includes(r)).map((role) => {
    // id = vị trí cột S# cố định theo role, scene bỏ qua thì cột để trống
    const n = ROLES.indexOf(role) + 1, plan = PLAN[role], src = arr[got.indexOf(role)] || {};
    const perr = [];
    if (src.role && src.role !== role) perr.push(`role phải là "${role}" (đang là "${src.role}")`);

    // --- voiceover ---
    // Tu them dau phay sau cum thoi gian dau cau ("Thang 1/2027 Fed..." -> "Thang 1/2027, Fed...") de giong ngat nghi dung. Viec co hoc, khong goi AI.
    const timeComma = (t) => t.replace(/(^|[.?!…]\s+)((?:Tháng|Quý|Ngày|Cuối năm|Đầu năm|Giữa năm|Năm|Trong năm)(?:\s[^\s,.?!\d]+){0,3}\s\d[\d\/.]*)(?=\s+(?!(?:là|đã|sẽ|có|không|được|và|với|so|trở)(?=\s|$))\S)/g, '$1$2,');
    // Ngày đầy đủ 19/12/2026 → 19/12 (giọng đã kiểm tra chỉ với 18/12 và 1/2027; năm của ngày gần hiện tại thì người nghe tự hiểu). Việc cơ học, không gọi AI.
    let voiceover = String(src.voiceover || '').replace(/["“”\n\r]/g, ' ').replace(/\s+/g, ' ').trim();
    voiceover = voiceover.replace(/\b(\d{1,2}\/\d{1,2})\/(?:19|20)\d\d\b/g, (m, dm) => { dateFixed.push(`Scene ${n}: ngày đầy đủ "${m}" đã đổi thành "${dm}" (bỏ năm)`); return dm; });
    voiceover = timeComma(voiceover);
    let wc = 0;
    if (!voiceover) perr.push('Thiếu voiceover');
    else {
      wc = READS_DIGITS ? countRead(voiceover) : countWords(voiceover);
      const [lo, hi] = plan.words;
      const perSent = voiceover.split(/(?<=[.?!…])\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).map((x) => (READS_DIGITS ? countRead(x) : countWords(x)));
      const numNote = [...voiceover.matchAll(NUMRE)].map((m) => `"${m[0]}" = ${countRead(m[0])} tiếng`);
      const numSyl = [...voiceover.matchAll(NUMRE)].reduce((a, m) => a + countRead(m[0]), 0);
      const numHint = READS_DIGITS && wc > hi && (numNote.length >= 4 || numSyl >= wc * 0.45) ? ` Cảnh này có ${numNote.length} con số chiếm ${numSyl}/${wc} tiếng: chỉ rút chữ thì không đủ, hãy bỏ bớt 1-2 con số ít quan trọng nhất (giữ số chính của bản tin) hoặc chuyển bớt sang cảnh khác.` : '';
      const detail = ` Số tiếng từng câu: ${perSent.join(' + ')} = ${wc}.${numNote.length && READS_DIGITS ? ' Con số tính theo tiếng đọc: ' + numNote.join(', ') + '.' : ''}${numHint} Đánh số từng tiếng vào "word_draft" rồi mới viết lại voiceover.`;
      // Nguyen tac: AI nham vao GIUA khoang (de dem lech 1-2 tieng van dat), code moi la ben giu mep khoang.
      const mid = Math.round((lo + hi) / 2), aim = `nhắm ${mid - 1}-${mid + 1} tiếng (giữa khoảng, để đếm lệch vài tiếng vẫn đạt)`;
      if (wc < lo) perr.push(`Thiếu ${lo - wc} từ (hiện ${wc}, cần ${lo}-${hi}): thêm cho đủ, ${aim}.${detail}`);
      if (wc > hi) perr.push(`Thừa ${wc - hi} từ (hiện ${wc}, cần ${lo}-${hi}): bỏ bớt, ${aim}.${detail}`);
      // Ky thuat viet ban tin: cau day du chu vi, khong cau cut, khong cau qua dai, moi scene it nhat 2 cau
      const sents = voiceover.split(/(?<=[.?!…])\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x));
      const cnt = (x) => (READS_DIGITS ? countRead(x) : countWords(x));
      const shortS = sents.filter((x) => cnt(x) < 6).length;
      if (shortS > 1) perr.push(`Có ${shortS} câu cụt dưới 6 tiếng: viết lại thành câu đầy đủ chủ ngữ và vị ngữ (mỗi scene tối đa 1 câu ngắn để nhấn)`);
      if (sents.some((x) => cnt(x) > 30)) perr.push('Có câu dài quá 30 tiếng: tách thành hai câu, mỗi câu một ý');
      if (sents.length < 2) perr.push('Mỗi scene cần ít nhất 2 câu đầy đủ');
      let probe = voiceover;
      ALLOWED_TOKENS.forEach((t) => { probe = probe.split(t).join(' '); });
      if (!READS_DIGITS) {
        if (/[0-9%$€£&@#*+\/\\=<>]/.test(probe)) perr.push('Voiceover có chữ số hoặc ký hiệu, phải viết thành chữ (ví dụ "ba phẩy hai phần trăm")');
      } else {
        // Giong nam da kiem tra 20/12/2026: doc dung moi dang chu so (thap phan, nghin, am, khoang 5-7%, +, nam 2027, ngay 18/12, thang 1/2027, S&P 500).
        // Chi chan ky hieu la va so 4 chu so tro len viet thieu dau cham nghin (tru nam 1900-2100).
        const rest = probe.replace(/\d{1,2}\/\d{1,4}/g, ' ').replace(NUMRE, ' ');
        if (/[$€£&@#*\\=<>]/.test(rest) || /%/.test(rest) || /\//.test(rest)) perr.push('Có ký hiệu không được phép ($ € & @ # * / = <>; % chỉ được đứng liền sau số; ngày tháng viết 18/12 hoặc 1/2027)');
        if (/\d/.test(rest)) perr.push('Số viết sai dạng (dùng 1.280 cho nghìn, 1,25 cho thập phân)');
        if ([...probe.matchAll(NUMRE)].some((m) => !m[1].includes('.') && m[1].length >= 4 && !(/^(19|20)\d\d$/.test(m[1]) && !m[2]))) {
          perr.push('Số từ nghìn trở lên thiếu dấu chấm ngăn nghìn: viết 1.280, không viết 1280 (năm 2027 thì để nguyên)');
        }
        // Giong doc duoc chu so (da kiem tra 20/12/2026): so thap phan va phan tram phai viet bang chu so, khong viet "phay"/"phan tram" bang chu.
        // Tru so am, khoang so (tu...den, khoang...) vi luat quy dinh cac dang do viet bang chu.
        const spelled = [];
        voiceover.split(/\s+/).forEach((w, i, a) => {
          if (!/^(phẩy|phần)$/i.test(w) || (w.toLowerCase() === 'phần' && !/^trăm/i.test(a[i + 1] || ''))) return;
          spelled.push(a.slice(Math.max(0, i - 4), i + 3).join(' '));
        });
        // So lon (nghin, trieu) viet bang chu cung phai la chu so (1.039 tan), tru nam (co chu "nam" ngay truoc), so am, khoang so.
        voiceover.split(/\s+/).forEach((w, i, a) => {
          if (!/^(nghìn|triệu|tỷ)$/i.test(w) || i === 0) return;
          if (!/(^|\s)(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|mươi|lăm|tư|trăm|rưỡi)\s*$/i.test(a.slice(0, i).join(' '))) return;
          spelled.push(a.slice(Math.max(0, i - 3), i + 5).join(' '));
        });
        if (spelled.length) perr.push(`Số thập phân, phần trăm hoặc số hàng nghìn đang viết bằng chữ ("${spelled[0]}"): giọng này đọc đúng chữ số, hãy viết bằng chữ số kiểu Việt (ví dụ 14,245 tấn, 1,25%, 1.280 điểm), không viết "phẩy", "phần trăm", "nghìn", "tỷ" bằng chữ (năm, số âm, khoảng số, ngày tháng cũng viết bằng chữ số: 2027, -3,2%, 5-7%, 18/12)`);
        // Toàn vẹn số liệu: mọi số trong lời đọc phải có trong bài gốc hoặc dữ liệu thị trường (trừ số đếm nhỏ 0-10)
        if (article) {
          const bad = [];
          for (const m of probe.matchAll(NUMRE)) {
            const c = canon(m[1], m[2]);
            if (/^(10|\d)$/.test(c) && !m[3]) continue;
            if (!articleNums.has(c)) bad.push(m[0].trim());
          }
          if (bad.length) perr.push(`Số [${[...new Set(bad)].join(', ')}] không có trong bài gốc hoặc dữ liệu thị trường: dùng đúng số trong bài, không tự tính, không đổi đơn vị`);
        }
      }
      // Ten cong ty / ma co phieu viet tat duoc giu neu co nguyen chu do trong tin goc
      const acr = (probe.match(/\b[A-Z]{2,}\b/g) || []).filter((a) => !new RegExp(`(^|[^\\p{L}\\p{N}])${a}($|[^\\p{L}\\p{N}])`, 'u').test(article));
      if (acr.length) perr.push(`Voiceover có chữ viết tắt lạ [${[...new Set(acr)].join(', ')}], viết thành chữ hoặc dùng tên thông dụng`);
      if (/!/.test(voiceover)) perr.push('Giọng lạnh, không dùng dấu chấm than');
      if (/[()\[\]{}]/.test(voiceover) || /\p{Extended_Pictographic}/u.test(voiceover)) perr.push('Voiceover không được có ngoặc, chỉ dẫn sân khấu hoặc emoji');
      const low = voiceover.toLowerCase();
      const hit = BANNED_VI.filter((w) => hasWord(low, w));
      if (hit.length) perr.push(`Có từ cấm (lời khuyên đầu tư / kích cầu / giọng bán hàng): [${hit.join(', ')}]`);
    }

    // --- stat (con so hien tren man hinh) ---
    let stat = null;
    if (src.stat) {
      statCount++;
      const val = String(src.stat.value || '').trim();
      const label = String(src.stat.label || '').trim();
      const problem = statProblem(val, article, READS_DIGITS ? voiceover : null) || (countWords(label) > 4 ? 'stat.label tối đa 4 từ' : '');
      if (!problem) stat = { value: val, label };
      else if (retry < CONFIG.maxRepairs) perr.push(problem);
      else statDropped.push(`Scene ${n}: đã bỏ số "${val}" khỏi màn hình (${problem})`);   // khong chan ca ban tin vi 1 con so phu
    }

    let overlay = null;
    if (src.overlay) {
      try { overlay = buildOverlay(src.overlay, role, voiceover); }
      catch (e) { overlayDropped.push(`Scene ${n}: bỏ đồ họa (${e.message})`); }
    }

    // --- visual (prompt hinh tieng Anh) ---
    let vis = Array.isArray(src.visual) ? src.visual : (src.visual ? [src.visual] : []);
    vis = vis.map((p) => String(p).replace(/\s+/g, ' ').trim()).filter(Boolean);
    // Tu dong bu/cat so prompt hinh: day chi la ban nhap, node "Viet prompt hinh" se viet lai. Khong de loi co hoc nay lam hong ca ban tin.
    if (vis.length !== plan.prompts) {
      const before = vis.length;
      if (vis.length > plan.prompts) vis = vis.slice(0, plan.prompts);
      while (vis.length < plan.prompts) {
        vis.push(vis.length ? `${vis[0].replace(/[.\s]+$/, '')}, alternate close-up angle` : 'abstract cinematic financial market scene, glowing charts over a city skyline at dusk, no people, no text');
      }
      visualPadded.push(`Scene ${n}: prompt hình có ${before}, đã tự bù/cắt thành ${plan.prompts}`);
    }
    if (false) perr.push(`Scene ${plan.kind === 'video' ? 'video cần đúng 1' : 'ảnh cần đúng 2'} prompt hình trong "visual" (hiện ${vis.length})`);
    // Prompt hình quá 35 từ: lỗi cơ học, code tự rút (cắt ở dấu phẩy gần nhất, không gọi AI); node "Viết prompt hình" sẽ viết lại bản nháp này
    vis = vis.map((p, k) => {
      const w = countWords(p);
      if (w <= 35) return p;
      const head = p.split(/\s+/).slice(0, 35).join(' ');
      const cutAt = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf('. '));
      const out = cutAt > 0 && countWords(head.slice(0, cutAt)) >= 20 ? head.slice(0, cutAt) : head;
      visualPadded.push(`Scene ${n}: prompt hình ${k + 1} dài ${w} từ, đã tự rút còn ${countWords(out)}`);
      return out;
    });
    vis.forEach((p, k) => {
      const tag = `visual[${k}]`;
      const pl = p.toLowerCase();
      if (VI_CHARS.test(p)) perr.push(`${tag} phải bằng tiếng Anh, không chứa chữ tiếng Việt có dấu`);
      const hitF = BANNED_FLOW_EN.filter((w) => new RegExp(`\\b${esc(w)}\\b`, 'i').test(pl));
      if (hitF.length) perr.push(`${tag} dính từ cấm Google Flow [${hitF.join(', ')}] -> đổi sang hình ẩn dụ khác`);
      const hitS = SPEECH_EN.filter((w) => new RegExp(`\\b${esc(w)}\\b`, 'i').test(pl));
      if (hitS.length) perr.push(`${tag} có từ khiến Veo tự sinh lời thoại [${hitS.join(', ')}] -> giọng đọc do TTS, hình không có người nói`);
    });

    const shots = vis.slice(0, plan.prompts).map((p, k) => ({ sceneId: n, shot: k + 1, kind: plan.kind, prompt: `${p.replace(/[.\s]+$/, '')}. ${STYLE_BIBLE}` }));
    return { id: n, role, kind: plan.kind, voiceover, voiceoverTts: tts(voiceover), syllables: wc, stat, overlay, shots, parseErrors: perr };
  });
  if (statCount > 1) errors.push('Chỉ được tối đa 1 scene có stat (con số nổi bật nhất).');
  scenes.forEach((s) => s.parseErrors.forEach((e) => errors.push(`Scene ${s.id} (${s.role}): ${e}`)));

  // ============ 3. METADATA ============
  if (!String(parsed.tieuDeSEO || '').trim()) errors.push('Thiếu tieuDeSEO.');
  const th = countWords(parsed.tieuDeThumbnail);
  if (!th || th > 8) errors.push(`tieuDeThumbnail có ${th} từ, cần 1 đến 8 từ.`);
  if (!Array.isArray(parsed.hashtags) || !parsed.hashtags.length) errors.push('hashtags phải là mảng không rỗng.');

  // ============ 4. CHONG LAP VOI BAN TIN GAN DAY ============
  const allVo = scenes.map((s) => s.voiceover).join(' ');
  if (scenes.length && allVo.trim()) {
    const sd = $getWorkflowStaticData('global');
    const recent = Array.isArray(sd.radarRecent) ? sd.radarRecent : [];
    const maxSim = Math.max(0, ...recent.map((x) => jaccard(grams(allVo), grams(x.text || ''))));
    if (maxSim > 0.18) errors.push(`Trùng lặp ${Math.round(maxSim * 100)}% với bản tin gần đây, viết lại theo hướng khác.`);
    const h1 = head3(scenes[0].voiceover);
    if (h1 && recent.some((x) => x.s1_head === h1)) errors.push('Scene 1: cách mở đầu trùng một bản tin gần đây.');
  }
}

// ============ KIEM DE HIEU (bang code, khong ton token) ============
// Loi "mem": chi goi AI sua MOT lan; sua roi van con thi ghi canh bao, khong chan ban tin.
const JARGON = ['biên lãi', 'thanh khoản', 'chi phí vốn', 'tiền gửi không kỳ hạn', 'đường bình quân', 'đường giá bình quân', 'kháng cự', 'chỉ báo', 'nhịp hồi'];
function qualityIssues(list, titles = '') {
  const out = [];                      // luật mềm CHẶN duyệt (sai nghĩa, thiếu nguồn, nói quá bài gốc)
  const lite = [];                     // luật chỉ làm video kém đẹp: ghi lưu ý nhẹ, không chặn, không gọi AI sửa
  if (list.length < 2) return { block: out, lite };
  // Ngay thang (18/12) va nam (2027) la moc thoi gian, khong phai "con so moi": bo ra truoc khi so
  const nums = (t) => [...String(t).replace(/\d{1,2}\/\d{1,4}/g, ' ').replace(/(^|[^\d.,])(19|20)\d\d(?!\d|[.,]\d)/g, '$1 ').matchAll(NUMRE)].map((m) => canon(m[1], m[2])).filter((c) => !/^(10|\d)$/.test(c));
  // Hai so cung la mot con so neu lech duoi 5% (14 va 14,245; 1,5 va 1,49): noi lam tron o hook hay o scene cuoi deu khong phai so moi
  const near = (a, set) => { const x = parseFloat(a); return x > 0 && [...set].some((b) => { const y = parseFloat(b); return y > 0 && Math.abs(x - y) / Math.max(x, y) <= 0.05; }); };
  const body = list.slice(1).map((s) => s.voiceover).join(' ');
  const bodyNums = new Set(nums(body));
  // So o scene 1 duoc coi la da nhac lai neu scene 2-8 co so xap xi (lech duoi 5%): "gan 1,5 ty" va "1,49 ty" la mot con so
  const close = (c) => { const a = parseFloat(c); return [...bodyNums].some((b) => { const v = parseFloat(b); return a > 0 && v > 0 && Math.abs(a - v) / a <= 0.05; }); };
  const lost = nums(list[0].voiceover).filter((c) => !bodyNums.has(c) && !close(c));
  if (lost.length) lite.push(`Số [${lost.join(', ')}] nêu ở scene 1 nhưng không được giải thích lại ở scene 2-8`);
  const all = list.map((s) => s.voiceover).join(' ').toLowerCase();
  const head = (list[0].voiceover + ' ' + list[1].voiceover).toLowerCase();
  // Nguon co the nam o scene 1-3 (hook thuong chi neu con so; scene 3 moi goi ten nguon): "theo/tu/boi + Ten Rieng" cung tinh la da noi cua ai
  const head3 = list.slice(0, 3).map((s) => s.voiceover).join(' ');
  const named = /(theo|từ|bởi)\s+\p{Lu}/u.test(head3);
  if (/dự báo|báo cáo/.test(all) && !named && !/theo |công ty|chuyên gia|tổ chức|quỹ |cục |bộ |ngân hàng |fed/.test(head)) {
    out.push('Có dự báo hoặc báo cáo nhưng scene 1-2 chưa nói của ai (chỉ dùng nguồn có trong tin gốc)');
  }
  // So moi toanh o 2 scene cuoi thi nguoi nghe khong kip hieu
  const early = new Set(nums(list.slice(0, -2).map((s) => s.voiceover).join(' ')));
  const late = nums(list.slice(-2).map((s) => s.voiceover).join(' ')).filter((c) => !early.has(c) && !near(c, early));
  if (late.length) lite.push(`Số [${late.join(', ')}] lần đầu xuất hiện ở scene 7-8: bỏ, hoặc giới thiệu ở scene trước`);
  // Dieu kien di kem con so (khong tinh nhom nao) phai co ca o scene 1
  const COND = /loại (trừ |bỏ )?nhóm|không tính|nếu bỏ|bỏ nhóm|ngoại trừ|trừ nhóm/i;
  const cond = new Set(list.slice(1).filter((s) => COND.test(s.voiceover))
    .flatMap((s) => s.voiceover.split(/(?<=[.?])\s+/).reduce((a, x) => (COND.test(x) ? a.concat(nums(x)) : a), [])));
  const bare = nums(list[0].voiceover).filter((c) => cond.has(c));
  if (bare.length && !COND.test(list[0].voiceover)) out.push(`Số [${bare.join(', ')}] chỉ đúng kèm điều kiện (không tính một nhóm): nêu điều kiện đó ngay ở scene 1 và stat.label`);
  // "re nhat", "ky luc"... chi duoc noi khi bai goc noi vay
  if (article) {
    const src = article.toLowerCase();
    const claims = (all + ' ' + titles.toLowerCase()).match(/(rẻ|đắt|cao|thấp|mạnh|lớn|sâu) nhất|kỷ lục/g) || [];
    const fake = [...new Set(claims)].filter((x) => !src.includes(x));
    if (fake.length) out.push(`[${fake.join(', ')}] không có trong tin gốc (cả lời đọc, tiêu đề, thumbnail): bỏ hoặc nói đúng mức bài nêu`);
  }
  // So tren tieu de / thumbnail phai duoc doc trong video
  const voiced = new Set(nums(list.map((s) => s.voiceover).join(' ')));
  const unread = READS_DIGITS ? nums(titles).filter((c) => !voiced.has(c)) : [];
  if (unread.length) out.push(`Số [${[...new Set(unread)].join(', ')}] có trong tieuDeSEO hoặc tieuDeThumbnail nhưng không được đọc: sửa tiêu đề, chỉ dùng số có trong lời đọc`);
  const seen = new Set();
  list.forEach((s) => {
    // Ngay thang (18/12, 1/2027) va nam (2027) la moc thoi gian, khong tinh la con so can nho: bo ra truoc khi dem
    const n = [...s.voiceover.replace(/\d{1,2}\/\d{1,4}/g, ' ').replace(/(^|[^\d.,])(19|20)\d\d(?!\d|[.,]\d)/g, '$1 ').matchAll(NUMRE)].length;
    if (n > 3) lite.push(`Scene ${s.id}: ${n} con số, nên tối đa 3`);
    const sentences = s.voiceover.split(/[.?]+(?:\s|$)/).filter((x) => x.trim());
    sentences.forEach((x) => {
      const low = x.toLowerCase();
      JARGON.forEach((j) => {
        if (seen.has(j) || !low.includes(j)) return;
        seen.add(j);
        if (!/tức|nghĩa là/.test(s.voiceover.toLowerCase()) && !s.voiceover.toLowerCase().includes(j + ' là ')) lite.push(`Scene ${s.id}: thuật ngữ "${j}" chưa giải thích (thêm ", tức ...") hoặc thay bằng lời thường`);
      });
    });
  });
  return { block: out, lite };
}
const _q = qualityIssues(scenes, `${content.tieuDeSEO || ''} ${content.tieuDeThumbnail || ''}`);
const soft = _q.block, softLite = _q.lite;

// ============ 5. KET QUA ============
// Lech 1-3 tieng so voi khoang (it hon 1 giay doc) o luot cuoi: khong dang de chan ban tin, chuyen thanh canh bao (khong goi them AI).
// Lượt cuối còn lệch nhẹ (dưới 1,2 giây đọc mỗi cảnh) hoặc cảnh chỉ 1 câu / có câu cụt, câu dài: video vẫn đọc được, chuyển thành lưu ý nhẹ, không chặn duyệt.
const TOL = /^Scene \d+ \(\w+\): ((Thiếu|Thừa) [1-5] từ |Mỗi scene cần ít nhất 2 câu|Có \d+ câu cụt|Có câu dài quá 30)/;
const tolerated = (retry >= CONFIG.maxRepairs || fixedByReview > 0) ? errors.filter((e) => TOL.test(e)) : [];
if (tolerated.length) { for (let i = errors.length - 1; i >= 0; i--) if (TOL.test(errors[i])) errors.splice(i, 1); }
const ok = errors.length === 0;
const _errAll = errors.concat(soft);
const _roleOf = (e) => (e.match(/^Scene \d+ \((\w+)\)/) || [])[1] || ROLES[((e.match(/^Scene (\d+)/) || [])[1] | 0) - 1];   // 'Scene 3: ...' → vai trò theo số cảnh
const repairRoles = _errAll.some((e) => /^Scene \d+/.test(e) && !_roleOf(e)) ? null : [...new Set(_errAll.map(_roleOf).filter(Boolean))];
let prevTrace = '';
try { prevTrace = String($('Cần sửa bản tin? [RADAR]').last()?.json?.repair_trace || ''); } catch (e) { /* chưa có lượt sửa nào */ }
const roundFail = scenes.filter((x) => PLAN[x.role] && (x.syllables < PLAN[x.role].words[0] || x.syllables > PLAN[x.role].words[1])).map((x) => `${x.role} ${x.syllables} tiếng (cần ${PLAN[x.role].words[0]}-${PLAN[x.role].words[1]})`);
const repairTrace = (prevTrace ? prevTrace + ' | ' : '') + `lượt ${retry}: ` + (roundFail.length ? roundFail.join(', ') : 'đủ số tiếng');
const needsRepair = (!ok && retry < CONFIG.maxRepairs) || (soft.length > 0 && retry < 1);
// Nguyen tac: da goi AI ton tien thi phai co san pham. Het luot sua ma van con loi co hoc thi van giao ban nhap tot nhat,
// danh dau reviewNeeded (khong tu duyet, khong render). Chi bao loi khi khong co gi de giao.
const deliverable = !!parsed && scenes.length > 0 && scenes.every((x) => x.voiceover);
const forced = !ok && !needsRepair && deliverable;
if (!ok && !needsRepair && !deliverable) {
  throw new Error(`Bản tin không đạt sau ${CONFIG.maxRepairs} lần sửa, cần soát lại thủ công:\n- ${errors.slice(0, 12).join('\n- ')}`);
}

if (needsRepair) {
  const repairPrompt = [
    '## NHIỆM VỤ PHẪU THUẬT CỤC BỘ (SURGICAL REPAIR - KÊNH RADAR TÀI CHÍNH)',
    'Chỉ sửa đúng scene hoặc trường có tên trong danh sách lỗi. GIỮ NGUYÊN từng chữ của mọi scene và trường đã đạt chuẩn.',
    `Tin gốc: ${chosen.title || '(không rõ)'}`,
    `Số tiếng voiceover mục tiêu (tính theo số tiếng đọc; nhắm vào số này, không sát mép): ${ROLES.map((r) => `${r} ${Math.round((PLAN[r].words[0] + PLAN[r].words[1]) / 2)}`).join(', ')}. Hệ thống chỉ chấp nhận khoảng: ${ROLES.map((r) => `${r} ${PLAN[r].words[0]}-${PLAN[r].words[1]}`).join(', ')}.`,
    'Scene video (hook, mechanism, angle) có đúng 1 prompt hình; scene ảnh có đúng 2 prompt hình. Prompt hình bằng tiếng Anh, không có người nói, không chữ, không logo.',
    ...(READS_DIGITS ? [`Bảng đếm tiếng của số (đếm đúng như bảng): ${COUNT_TABLE}.`] : []),
    READS_DIGITS
      ? 'Số liệu trong voiceover: mọi số viết bằng chữ số kiểu Việt, không viết số bằng chữ (1.280, 1,25%, 14,245 tấn, 10 tỷ, -3,2%, 5-7%, 2027, 18/12). Chỉ dùng số liệu có trong bài gốc, giữ nguyên số.'
      : 'Số liệu trong voiceover viết bằng chữ; chỉ dùng số liệu có trong bài gốc.',
    ...(soft.length && article ? ['## TIN GỐC (chỉ lấy nguồn và số liệu ở đây, không bịa)', article.slice(0, 4000)] : []),
    '## BẢN TRƯỚC (JSON)',
    parsed ? JSON.stringify(parsed) : (baseObj ? JSON.stringify(baseObj) : (rawText.slice(0, 12000) || '(trống)')),
    '## DANH SÁCH LỖI BẮT BUỘC SỬA',
    ...errors.concat(soft).map((e) => `- ${e}`),
    (parsed || baseObj) ? 'CHỈ trả về PHẦN SỬA, không lặp lại scene hay trường đã đạt, theo dạng {"scenes": [{"role": "<role>", "<trường cần đổi>": "..."}], "<trường cấp trên cần đổi, nếu có>": "..."}. Mỗi scene chỉ ghi "role" và đúng các trường cần đổi (word_draft, voiceover, stat, visual, overlay); khi đổi voiceover phải kèm "word_draft" đánh số từng tiếng ("1:Từ 2:từ ...") để đếm trước. Hệ thống tự ghép vào bản trước. Sửa tối thiểu: chỉ đổi câu cần đổi, giữ nguyên các câu khác; số tiếng nhắm vào giữa khoảng đã nêu ở danh sách lỗi. Bắt đầu bằng { và kết thúc bằng }.' : 'Trả về TOÀN BỘ JSON hoàn chỉnh cùng schema, bắt đầu bằng { và kết thúc bằng }.',
  ].join('\n');
  return [{ json: { needs_repair: true, parse_status: 'FAIL', parse_errors: errors.concat(soft), retry_count: retry, repair_prompt: repairPrompt, repair_trace: repairTrace, repair_roles: repairRoles, base_json: (parsed || baseObj) ? JSON.stringify(parsed || baseObj) : '', base_ts: Date.now() } }];
}

// PASS: dong goi dau ra giong node Parse cu
scenes.push({ id: ROLES.length + 1, role: 'cta', kind: 'endcard', voiceover: CONFIG.ctaText, voiceoverTts: tts(CONFIG.ctaText), syllables: READS_DIGITS ? countRead(CONFIG.ctaText) : countWords(CONFIG.ctaText), stat: null, shots: [], parseErrors: [] });
scenes.forEach((s) => delete s.parseErrors);
const shotList = scenes.flatMap((s) => s.shots);
const videoClips = shotList.filter((x) => x.kind === 'video').length;
const images = shotList.filter((x) => x.kind === 'image').length;
const creditsNeeded = videoClips * CONFIG.creditPerVideoClip;
const blockW = soft.concat(keptOld, forced ? errors.map((e) => 'CHƯA SỬA ĐƯỢC: ' + e) : []);        // lý do CHẶN duyệt
const infoW = droppedOptional.concat(tolerated.map((e) => 'lệch nhẹ, chấp nhận: ' + e.replace(/\s*\((hiện|mỗi scene|viết).*$/, '').split(': nhắm')[0].slice(0, 110)), statDropped, overlayDropped, metaNotes, visualPadded, dateFixed, ignoredOutside.map((r) => `bản sửa lỡ đổi cảnh ${r} không nằm trong danh sách lỗi: code giữ nguyên cảnh cũ`), softLite, retry > 0 ? ['nhật ký sửa số tiếng: ' + repairTrace] : []);   // lưu ý nhẹ, không chặn
const warnings = blockW.concat(infoW);
if (!articleOk) { const m = 'chỉ có tóm tắt RSS, không tải được bài gốc: cần duyệt tay'; warnings.push(m); blockW.push(m); }
if (creditsNeeded > CONFIG.dailyCredits) { const m = `cần ${creditsNeeded} credit > ${CONFIG.dailyCredits} credit/ngày`; warnings.push(m); infoW.push(m); }
else if (creditsNeeded + CONFIG.creditPerVideoClip > CONFIG.dailyCredits) { const m = `chỉ còn ${CONFIG.dailyCredits - creditsNeeded} credit dự phòng`; warnings.push(m); infoW.push(m); }

// ghi nho de chong lap lan sau (chi luu khi chay that/production)
try {
  const sd = $getWorkflowStaticData('global');
  const recent = Array.isArray(sd.radarRecent) ? sd.radarRecent : [];
  sd.radarRecent = [{ s1_head: head3(scenes[0].voiceover), text: scenes.slice(0, -1).map((s) => s.voiceover).join(' ') }, ...recent].slice(0, 30);
} catch (e) { /* khong co static data khi test thu cong */ }

const totalSyl = scenes.reduce((a, s) => a + s.syllables, 0);
const { scenes: _drop, ...rest } = content;
const jobId = 'radar_' + new Date().toISOString().slice(0, 10).replace(/-/g, '');
return [{
  json: {
    ...rest,
    scenes, scenesJson: JSON.stringify(scenes), shotListJson: JSON.stringify(shotList),
    styleBible: STYLE_BIBLE,
    videoClips, images, creditsNeeded,
    banTin60s: scenes.map((s) => s.voiceover).join(' '),
    ttsScript: scenes.map((s) => s.voiceoverTts).join(' '),
    estDurationSec: Math.round(totalSyl / (VOICE.rate || 3.4)),
    articleOk, voiceReadsDigits: READS_DIGITS,
    scriptWarnings: warnings.join(' | '),
    blockWarnings: blockW.join(' | '), infoWarnings: infoW.join(' | '),   // tách: lý do chặn duyệt / lưu ý nhẹ
    reviewNeeded: soft.length > 0 || forced,   // con loi de hieu / noi qua bai goc: khong tu duyet
    needs_repair: false, parse_status: 'PASS', parse_errors: [], retry_count: retry,
    sourceTitle: chosen.title || '', sourceLink: chosen.link || '', pickReason,
    jobId, voiceId: VOICE_ID, voiceKey: CONFIG.voiceKey, ttsEndpoint: CONFIG.ttsEndpoint, renderEndpoint: CONFIG.renderEndpoint,
    channelName: CONFIG.channelName, fps: CONFIG.fps, generatedAt: new Date().toISOString(),
    base_json: JSON.stringify(parsed), base_ts: Date.now(),
  },
}];