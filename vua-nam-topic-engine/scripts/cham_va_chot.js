// Code node "Chấm và chốt": mọi đề tài đều xuất phát từ bài báo; máy kiểm từng phát hiện và cả câu hỏi. Không đạt thì loại và ghi lý do (không tạo hàng nháp rỗng).
const s = v => String(v ?? '').trim();
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const norm = t => s(t).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
const nums = t => (s(t).match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.')));
const STOP = new Set('nấm có không được là thì mà của cho với khi làm sao thế nào bị ra gì nên cách tại vì và các một những để ăn'.split(' '));
const toks = t => new Set((s(t).toLowerCase().normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []).filter(w => !STOP.has(w)));
const sim = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return n / (a.size + b.size - n); };
const BAN = /chữa|trị bệnh|điều trị|phòng (bệnh|chống|ngừa)|ngừa|ung thư|tiểu đường|huyết áp|làm thuốc|thay thuốc|bệnh nhân|thần dược|liều dùng|liều lượng|bà bầu|nấm độc|nấm rừng|ngộ độc|săn nấm|khối u|u não|u thần kinh|ung bướu|nhỏ mũi/i;
// Lợi ích sức khỏe được nói, nhưng phải dè dặt và không biến thí nghiệm trên chuột, tế bào thành chuyện của người.
const SUC_KHOE = /sức khỏe|miễn dịch|đường ruột|tiêu hóa|cholesterol|mỡ máu|chống oxy hóa|cơ thể|tim mạch|trí nhớ|giấc ngủ|có lợi|bổ dưỡng/i;
const DE_DAT = /có thể|ghi nhận|gợi ý|nghiên cứu|bước đầu|tiềm năng|hỗ trợ/i;
const TIEN_LAM_SANG = /\b(mice|mouse|rats?|murine|in vitro|cell lines?|animal model)\b/i;
const CO_NGUOI = /\b(participants|patients|humans|volunteers|clinical trial|adults)\b/i;
const VI_TIEN = /chuột|tế bào|ống nghiệm|động vật|phòng thí nghiệm/i;
const HAI_NAM = /(?<!thu )hái nấm/i;
const META = /^(những )?(phát hiện|nghiên cứu|bài báo)|phát hiện nào|nghiên cứu (nói|cho thấy)|được thực hiện ra sao/i;
const DULL = /hệ gen|bộ gen|giải trình tự|lắp ráp|phát sinh chủng loại|genome/i;
const HEDGE_EN = /\b(nearly|approximately|about|roughly|around|almost|up to|may|might|could|suggest\w*|potential\w*|possibl\w*|likely)\b/i;
const HEDGE_VI = /khoảng|gần|xấp xỉ|ước|có thể|dường như|gợi ý|tối đa|lên đến|nhiều khả năng|tiềm năng|đến mức/i;
const CAUSE = /\b(because|due to|caus\w*|lead\w* to|result\w* (in|from)|through|via|trigger\w*|enabl\w*|allow\w*|mechanism|so that|in order to|by (the|a|an|using|forming|producing|releasing))\b/i;
const CHUYEN_MON = /\bgen\b|protein|enzyme|kda|bất hoạt|phiên mã|ghép nối phân tử|ái lực|polyphosphate|lipid|maillard|sinh khối|hiệu suất sinh học|đa dạng di truyền/i;
const LATIN = /\b[A-Z][a-z]{3,} [a-z]{4,}\b/;
// Chỉ nấm ăn và nấm dược liệu (giữ giống danh sách ở node "Lấy bài theo vùng").
const NAM_AN_DUOC = /\b(pleurotus|agaricus bisporus|agaricus subrufescens|agaricus blazei|lentinula|flammulina|volvariella|auricularia|tremella|hericium|ganoderma|cordyceps|ophiocordyceps sinensis|termitomyces|trametes versicolor|inonotus obliquus|grifola|morchella|boletus edulis|cantharellus|tricholoma matsutake|hypsizygus|cyclocybe|agrocybe|pholiota nameko|stropharia rugosoannulata|phallus indusiatus|dictyophora|coprinus comatus|wolfiporia|sanghuangporus|taiwanofungus|schizophyllum commune|tuber melanosporum|tuber magnatum|shiitake|oyster mushrooms?|lion's mane|enoki|reishi|matsutake|truffles?|button mushrooms?|straw mushrooms?|wood[- ]ear|lentinus edodes)\b/i;
const DOC = /hallucinat|poison|toxic|intoxicat/i;
const DAYS = 60;
const day = v => { let m = s(v).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return Date.UTC(+m[1], m[2] - 1, +m[3]); m = s(v).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? Date.UTC(+m[3], m[2] - 1, +m[1]) : null; };
const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10), now = day(today);
const kho = rows('KHO_DE_TAI').filter(r => s(r['ID']));
const videos = rows('PRODUCTION_WIDE');
const locked = new Set();
for (const r of kho) {   // khóa 60 ngày: chưa làm, hoặc làm trong 60 ngày qua
  const key = s(r['Khóa']); if (!key || /^bỏ/i.test(s(r['Trạng thái']))) continue;
  const dates = videos.filter(v => s(v['Idea_ID']) === s(r['ID'])).map(v => day(v['Planned_Date']));
  if (!dates.length || dates.some(d => d === null || now - d <= DAYS * 864e5)) locked.add(key);
}
const seen = [...kho.map(r => r['Câu hỏi']), ...rows('IDEAS').map(r => r['Luận điểm']), ...videos.map(v => v['Video_Title'])].filter(s).map(toks);
const items = $('Lấy bài theo vùng').all().map(i => i.json);
const res = $input.all();
const aiText = j => typeof j.text === 'string' ? j.text : (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
const loai = [], pairs = [], good = [], why = {};
let deXuat = 0;
const reject = (vung, q, r) => { loai.push(vung + ': ' + q + ' (' + r + ')'); why[r.replace(/:.*/, '')] = (why[r.replace(/:.*/, '')] || 0) + 1; };
items.forEach((it, i) => {
  const j = (res[i] && res[i].json) || {};
  let d = null;
  try { d = JSON.parse(aiText(j).match(/\{[\s\S]*\}/)[0]); } catch (e) {}
  if (!d || !Array.isArray(d.de_tai)) {
    const r = j.error ? 'AI lỗi: ' + String(j.error.message || j.error).slice(0, 100) : !it.papers.length ? 'không lấy được bài báo' + (it.netErr ? ' (' + it.netErr + ' lỗi mạng)' : '') : 'AI không trả được kết quả';
    return reject(it.vung, '(cả vùng)', r);
  }
  (it.khong_bai || []).forEach(q => { deXuat++; reject(it.vung, q, 'không tìm được bài chứng minh'); });
  const coTraLoi = new Set(d.de_tai.map(c => s(c.ma)));
  (it.hoi || []).filter(h => !coTraLoi.has(h.ma)).forEach(h => { deXuat++; reject(it.vung, h.q, 'bài không trả lời được câu hỏi'); });
  for (const c of d.de_tai) {
    deXuat++;
    const q0 = s(c.cau_hoi), vung = it.vung, chuThe = s(c.chu_the).toLowerCase().normalize('NFC');
    const ing = s(c.loai).toLowerCase() || chuThe;
    const key = vung === 'bếp' ? ing + '|' + s(c.viec).toLowerCase() : chuThe + '|' + vung;
    const genus = norm(c.ten_latin).split(/\s+/)[0] || '';
    if (!NAM_AN_DUOC.test(s(c.ten_latin))) { reject(vung, q0, 'ngoài phạm vi nấm ăn, nấm dược liệu'); continue; }
    const ok = [], links = [], rej = { 'không có bài': 0, 'câu trích không khớp': 0, 'sai chi/loài': 0, 'chủ đề cấm': 0, 'sức khỏe nói chắc quá': 0, 'số không khớp': 0, 'bỏ mất từ giữ mức chắc chắn': 0 };
    for (const k of (Array.isArray(c.phat_hien) ? c.phat_hien : [])) {
      const paper = it.papers.find(p => p.n === s(k.bai));
      const q = norm(k.trich), said = s(k.dien_dat);
      if (!paper) { rej['không có bài']++; continue; }
      if (q.split(' ').length < 8 || !norm(paper.text).includes(q)) { rej['câu trích không khớp']++; continue; }
      if (genus && !paper.fact && !norm(paper.title + ' ' + paper.text).includes(genus)) { rej['sai chi/loài']++; continue; }
      if (!said || BAN.test(said) || DULL.test(said)) { rej['chủ đề cấm']++; continue; }
      if (!nums(said).every(n => nums(k.trich).includes(n))) { rej['số không khớp']++; continue; }
      if (HEDGE_EN.test(k.trich) && !HEDGE_VI.test(said)) { rej['bỏ mất từ giữ mức chắc chắn']++; continue; }
      if (SUC_KHOE.test(said)) {
        const chuot = TIEN_LAM_SANG.test(k.trich) || (TIEN_LAM_SANG.test(paper.text) && !CO_NGUOI.test(paper.text));
        if (!DE_DAT.test(said) || (chuot && !VI_TIEN.test(said))) { rej['sức khỏe nói chắc quá']++; continue; }
      }
      ok.push({ said, trich: s(k.trich), link: paper.link, title: paper.title }); links.push(paper.link);
    }
    if (!ok.length) { const rj = Object.entries(rej).filter(([, v]) => v).map(([a, v]) => a + ' ' + v).join(', '); reject(vung, q0, 'không phát hiện nào đạt' + (rj ? ': ' + rj : '')); continue; }
    const evid = norm(ok.map(f => f.trich + ' ' + f.said + ' ' + (f.title || '')).join(' ') + ' ' + (genus ? c.ten_latin : '')); // tên loài đã qua kiểm 'bài nói đúng chi' hoặc có trong tiêu đề bài được trích
    const evWords = new Set(evid.match(/\p{L}+/gu) || []);
    const n = q0.split(/\s+/).filter(Boolean).length;
    let bad = '';
    if (n < 5 || n > 30) bad = 'độ dài câu hỏi (' + n + ' tiếng)';
    else if (BAN.test(q0)) bad = 'câu hỏi dính chủ đề cấm';
    else if (HAI_NAM.test(q0)) bad = 'câu hỏi về hái nấm';
    else if (META.test(q0)) bad = 'câu hỏi về "nghiên cứu" thay vì hiện tượng';
    else if (DULL.test(q0) || CHUYEN_MON.test(q0) || LATIN.test(q0)) bad = 'câu hỏi quá chuyên môn (thuật ngữ hoặc tên Latin)';
    else if (vung === 'bếp' && ok.some(f => it.papers.some(p => p.link === f.link && DOC.test(p.title + ' ' + p.text)))) bad = 'bài báo nhắc tới độc tính, không làm video bếp';
    else { const miss = q0.split(/\s+/).slice(1).map(w => w.replace(/[?.,;:!"()]/g, '')).filter(w => /^[A-Z][a-z]{4,}$/.test(w) && !evWords.has(w.toLowerCase())); if (miss.length) bad = 'câu hỏi nhắc "' + miss[0] + '" mà bằng chứng không nói'; }
    if (!bad && /^(vì sao|tại sao)/i.test(q0) && !ok.some(f => CAUSE.test(f.trich))) bad = 'câu hỏi "vì sao" nhưng bằng chứng chỉ nêu kết quả, không nêu nguyên nhân';
    if (!bad && ['bếp', 'trong trại nấm'].includes(vung) && !genus) bad = 'chưa rõ loài nấm (bắt buộc với mảng bếp và trại nấm)';
    if (!bad && Number(c.hap_dan) < 4) bad = 'ít hấp dẫn với người xem phổ thông (' + c.hap_dan + '/5)';
    if (!chuThe) bad = bad || 'thiếu chủ thể';
    if (bad) { reject(vung, q0, bad); continue; }
    if (locked.has(key)) { reject(vung, q0, 'trùng chủ thể trong ' + DAYS + ' ngày'); continue; }
    const t = toks(q0);
    if (seen.some(o => sim(t, o) >= 0.5)) { reject(vung, q0, 'trùng câu đã có'); continue; }
    seen.push(t); locked.add(key);
    ok.forEach((f, k) => pairs.push({ id: key + '#' + k, trich: f.trich, said: f.said, q: q0 }));
    good.push({ vung, q: q0, ing, key, lines: ok.map(f => '- ' + f.said), nguon: [...new Set(links)].filter(Boolean).join(' '), pk: key });
  }
});
if (!good.length) throw new Error('Không đề tài nào đạt (' + deXuat + ' đề xuất): ' + loai.slice(0, 8).join(' | '));
const groups = {};
good.forEach(g => (groups[g.vung] ||= []).push(g));
const mixed = [];
for (let k = 0; mixed.length < good.length; k++) Object.values(groups).forEach(a => { if (a[k]) mixed.push(a[k]); });
let next = Math.max(0, ...kho.map(r => parseInt(s(r['ID']).replace(/\D/g, ''), 10) || 0));
const out = mixed.map(g => ({
  'ID': 'Q' + String(++next).padStart(3, '0'), 'Câu hỏi': g.q, 'Nguyên liệu': g.ing, 'Science ID': '', 'Trạng thái': '',
  'Nguồn': g.nguon, 'Ngày thêm': today, 'Khóa': g.key, 'Vùng': g.vung, 'Dữ kiện': g.lines.join('\n'), 'Cái hay': g.lines[0].replace(/^- /, ''), _pk: g.pk
}));
const history = [...kho.map(r => s(r['Câu hỏi'])), ...videos.slice(-150).map(v => s(v['Video_Title']))].filter(Boolean);
return [{ json: { rows: out, history, loai, pairs, stats: { de_xuat: deXuat, qua_kiem_bang_chung: good.length, bi_loai_vi: why } } }];
