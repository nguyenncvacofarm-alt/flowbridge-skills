// Code node "Lấy bài theo vùng": đi tìm bằng chứng cho từng câu hỏi đời thường (bản cũ: lấy bài rồi mới đặt câu hỏi).
// Không tìm được bài thì câu hỏi bị bỏ; AI không được trả lời từ trí nhớ.
const s = v => String(v ?? '').trim();
const clean = t => s(t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wait = ms => new Promise(r => setTimeout(r, ms));
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const norm = t => s(t).toLowerCase().normalize('NFC');
// Kênh chỉ làm nấm ăn và nấm dược liệu: tiêu đề bài báo phải nhắc loài trong danh sách.
const NAM_AN_DUOC = /\b(pleurotus|agaricus bisporus|agaricus subrufescens|agaricus blazei|lentinula|flammulina|volvariella|auricularia|tremella|hericium|ganoderma|cordyceps|ophiocordyceps sinensis|termitomyces|trametes versicolor|inonotus obliquus|grifola|morchella|boletus edulis|cantharellus|tricholoma matsutake|hypsizygus|cyclocybe|agrocybe|pholiota nameko|stropharia rugosoannulata|phallus indusiatus|dictyophora|coprinus comatus|wolfiporia|sanghuangporus|taiwanofungus|schizophyllum commune|tuber melanosporum|tuber magnatum|shiitake|oyster mushrooms?|lion's mane|enoki|reishi|matsutake|truffles?|button mushrooms?|straw mushrooms?|wood[- ]ear|lentinus edodes)\b/i;
const kho = rows('KHO_DE_TAI').filter(r => s(r['ID']));
const usedText = kho.map(r => s(r['Nguồn'])).join(' ').toLowerCase();
const old = [...kho.map(r => s(r['Câu hỏi'])), ...rows('PRODUCTION_WIDE').map(v => s(v['Video_Title']))].filter(Boolean).slice(-40);
const FACT_BAN = /lâm sàng|bệnh nhân|điều trị|ung thư|COPD|huyết áp|tiểu đường|đường huyết|liều|chữa|phòng ngừa|khối u|nhỏ mũi/i;
const facts = rows('FACTS').filter(r => s(r['status']) === 'duyệt' && s(r['quote_en']) && s(r['claim_vi']) && s(r['check_pass']).toUpperCase() !== 'FALSE' && !FACT_BAN.test(s(r['claim_vi'])));
// Bài học chủ kênh đã duyệt: chỉ để ưu tiên chọn đề tài.
const baiHoc = rows('LESSONS').filter(r => s(r['Trạng thái']).toLowerCase() === 'duyệt' && s(r['Phạm vi (nỗi đau / dạng / chung)']) === 'chọn đề tài').slice(-5).map(r => '- ' + s(r['Bài học'])).join('\n');
let netErr = 0;
const get = async (url, qs) => { try { await wait(300); return await this.helpers.httpRequest({ method: 'GET', url, qs, json: true, timeout: 30000 }); } catch (e) { netErr++; return null; } };
const VUNG = {
  'sinh học lạ': 'chuyện lạ về sinh học của nấm ăn, nấm dược liệu',
  'nấm và muôn loài': 'nấm ăn, nấm dược liệu sống chung với côn trùng, cây, vi khuẩn',
  'lịch sử, đời sống': 'nấm ăn, nấm dược liệu trong lịch sử và đời sống',
  'trong trại nấm': 'chuyện của cây nấm khi trồng trong trại',
  'bếp': 'nấu, sơ chế, bảo quản nấm và lợi ích dinh dưỡng khi ăn'
};
let cau = [];
try {
  const j = $input.first().json;
  const t = typeof j.text === 'string' ? j.text : j.candidates[0].content.parts.map(p => p.text || '').join('');
  cau = JSON.parse(t.match(/\{[\s\S]*\}/)[0]).cau.filter(c => c && s(c.cau_hoi) && VUNG[s(c.vung)]);
} catch (e) {}
if (!cau.length) throw new Error('AI không trả được danh sách câu hỏi (thường do Gemini quá tải). Chạy lại nhánh nạp kho sau ít phút.');
const terms = a => (Array.isArray(a) ? a : []).map(x => s(x).replace(/["()\\:]/g, ' ').trim()).filter(Boolean).slice(0, 4);
const out = [];
for (const [vung, moTa] of Object.entries(VUNG)) {
  const e0 = netErr, papers = [], hoi = [], khongBai = [];
  for (const c of cau.filter(c => s(c.vung) === vung).slice(0, 6)) {
    const q = s(c.cau_hoi), ten = terms(c.ten_en), tu = terms(c.tu_khoa);
    const mine = [];
    if (ten.length && tu.length) {
      const r = await get('https://www.ebi.ac.uk/europepmc/webservices/rest/search', { query: '(' + ten.map(x => 'TITLE:"' + x + '"').join(' OR ') + ') AND (' + tu.map(x => '"' + x + '"').join(' OR ') + ') AND HAS_ABSTRACT:y AND OPEN_ACCESS:y', format: 'json', resultType: 'core', pageSize: 15 });
      for (const p of (r?.resultList?.result || [])) {
        const doi = s(p.doi).toLowerCase(), title = clean(p.title), text = clean(p.abstractText).slice(0, 2200), link = 'https://doi.org/' + doi;
        if (!doi || /retract/i.test(s(p.pubType)) || text.length < 400 || !NAM_AN_DUOC.test(title)) continue;
        let x = papers.find(z => z.link === link);
        if (!x) { x = { link, title, text, n: 'P' + (papers.length + 1) }; papers.push(x); }
        mine.push(x.n);
        if (mine.length >= 3) break;
      }
    }
    if (vung === 'bếp') facts.slice(-5).forEach(f => {
      const link = f['doi_norm'] ? 'https://doi.org/' + s(f['doi_norm']) : s(f['fact_id']);
      let x = papers.find(z => z.link === link);
      if (!x) { x = { link, title: 'FACTS ' + s(f['fact_id']), text: clean(f['quote_en']), fact: true, n: 'P' + (papers.length + 1) }; papers.push(x); }
      mine.push(x.n);
    });
    if (mine.length) hoi.push({ ma: 'H' + (hoi.length + 1), q, bai: mine }); else khongBai.push(q);
  }
  const prompt = `Bạn trả lời các CÂU HỎI cho video 30 giây về nấm, mảng: ${moTa}. Chỉ dựa vào các ĐOẠN BÀI BÁO bên dưới, KHÔNG dùng hiểu biết riêng.
Với mỗi câu hỏi, đọc các đoạn được ghi cạnh nó. Đoạn nào trả lời TRỰC TIẾP thì tạo một đề tài; không đoạn nào trả lời được thì BỎ câu đó, không đoán.
Mỗi đề tài gồm:
- ma: mã câu hỏi (H1, H2...).
- cau_hoi: giữ câu hỏi gốc; chỉ sửa khi bằng chứng hẹp hơn câu hỏi. Dưới 25 tiếng. Dùng "Vì sao / Tại sao" CHỈ khi câu trích nêu nguyên nhân hoặc cơ chế.
- hap_dan: số 1-5. 5 = người xem phổ thông muốn xem ngay.
- chu_the: cụm 1-4 từ tiếng Việt nêu đối tượng chính.
- loai: tên loài nấm tiếng Việt.
- viec: chỉ khi mảng là bếp: một từ như sơ chế, áp chảo, hãm, bảo quản. Mảng khác để trống.
- ten_latin: tên Latin loài hoặc chi. BẮT BUỘC.
- phat_hien: 1-3 mục {"bai":"mã đoạn, ví dụ P2","trich":"chép NGUYÊN VĂN một câu tiếng Anh trong đoạn đó, ít nhất 8 từ","dien_dat":"tiếng Việt đời thường, không nói quá câu trích, giữ mức chắc chắn và từ giảm nhẹ như có thể, khoảng, gần, ở chuột, trong ống nghiệm; so sánh thì nói rõ so với gì; không thêm số hay tên loài ngoài câu trích"}.
Lợi ích sức khỏe khi ăn nấm được nói nếu câu trích nêu rõ, nhưng phải dè dặt. TUYỆT ĐỐI không chuyện chữa bệnh, phòng bệnh, khối u, liều dùng, ngộ độc.

CÂU HỎI:
${hoi.map(h => h.ma + ' | ' + h.q + ' | đoạn: ' + h.bai.join(', ')).join('\n') || '(không có)'}

ĐOẠN BÀI BÁO:
${papers.map(p => p.n + ' | ' + p.title + ' | ' + p.text).join('\n\n') || '(không tìm được bài nào)'}

Chỉ trả JSON: {"de_tai":[{"ma":"H1","cau_hoi":"","chu_the":"","loai":"","viec":"","ten_latin":"","hap_dan":4,"phat_hien":[{"bai":"P1","trich":"","dien_dat":""}]}]}`;
  out.push({ json: { vung, papers, hoi: hoi.map(h => ({ ma: h.ma, q: h.q })), khong_bai: khongBai, netErr: netErr - e0, body: { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } } });
}
return out;
