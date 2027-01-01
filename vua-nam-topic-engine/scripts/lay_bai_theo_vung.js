// Code node "Lấy bài theo vùng": ĐI TÌM KIẾN THỨC TRƯỚC. Mỗi vùng lấy bài báo mở trên Europe PMC theo bộ truy vấn xoay theo tuần,
// bỏ bài đã dùng, rồi đưa cho AI chọn đề tài TỪ CÁC BÀI ĐÓ (không để AI nghĩ đề tài từ trí nhớ).
const s = v => String(v ?? '').trim();
const clean = t => s(t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wait = ms => new Promise(r => setTimeout(r, ms));
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const norm = t => s(t).toLowerCase().normalize('NFC');
// Kênh chỉ làm nấm ăn và nấm dược liệu: tiêu đề bài báo phải nhắc loài trong danh sách.
const NAM_AN_DUOC = /\b(pleurotus|agaricus bisporus|agaricus subrufescens|agaricus blazei|lentinula|flammulina|volvariella|auricularia|tremella|hericium|ganoderma|cordyceps|ophiocordyceps sinensis|termitomyces|trametes versicolor|inonotus obliquus|grifola|morchella|boletus edulis|cantharellus|tricholoma matsutake|hypsizygus|cyclocybe|agrocybe|pholiota nameko|stropharia rugosoannulata|phallus indusiatus|dictyophora|coprinus comatus|wolfiporia|sanghuangporus|taiwanofungus|schizophyllum commune|tuber melanosporum|tuber magnatum|shiitake|oyster mushrooms?|lion's mane|enoki|reishi|matsutake|truffles?|button mushrooms?|straw mushrooms?|wood[- ]ear|lentinus edodes)\b/i;
const week = Math.floor((Date.now() + 7 * 3600e3) / (7 * 864e5));
const VUNG = {
  'sinh học lạ': ['chuyện lạ về sinh học của nấm ăn, nấm dược liệu', ['Pleurotus nematode trapping toxin', 'Cordyceps militaris light color pigment', 'Ganoderma spore release', 'Flammulina gravitropism fruiting body', 'Hericium erinaceus morphology development', 'Lentinula edodes mycelium browning']],
  'nấm và muôn loài': ['nấm ăn, nấm dược liệu sống chung với côn trùng, cây, vi khuẩn', ['Termitomyces termite symbiosis', 'Cordyceps militaris insect host infection', 'Ophiocordyceps sinensis ghost moth larva', 'Morchella soil bacteria interaction', 'Tricholoma matsutake pine symbiosis', 'Agaricus bisporus casing soil bacteria']],
  'lịch sử, đời sống': ['nấm ăn, nấm dược liệu trong lịch sử và đời sống', ['Ganoderma lucidum history traditional culture', 'Cordyceps history traditional use', 'shiitake cultivation history', 'edible mushroom ethnomycology', 'Ganoderma mycelium material', 'Pleurotus spent substrate reuse']],
  'trong trại nấm': ['kỹ thuật trồng nấm và điều kiện nuôi', ['mushroom cultivation substrate yield', 'mushroom mycelium growth temperature humidity', 'Pleurotus cultivation substrate', 'Agaricus bisporus cultivation light', 'Lentinula edodes cultivation sawdust', 'Flammulina velutipes fruiting body elongation', 'Volvariella volvacea cultivation']],
  'bếp': ['nấu, sơ chế, bảo quản nấm và lợi ích dinh dưỡng khi ăn', ['edible mushroom dietary fiber gut health human', 'mushroom protein nutritional value cooking', 'edible mushroom cooking texture heating', 'mushroom postharvest browning shelf life', 'mushroom drying rehydration quality', 'mushroom boiling frying nutrient loss', 'mushroom washing water absorption quality', 'mushroom blanching texture']]
};
const kho = rows('KHO_DE_TAI').filter(r => s(r['ID']));
const usedText = kho.map(r => s(r['Nguồn'])).join(' ').toLowerCase();
const old = [...kho.map(r => s(r['Câu hỏi'])), ...rows('PRODUCTION_WIDE').map(v => s(v['Video_Title']))].filter(Boolean).slice(-40);
const FACT_BAN = /lâm sàng|bệnh nhân|điều trị|ung thư|COPD|huyết áp|tiểu đường|đường huyết|liều|chữa|phòng ngừa/i;
const facts = rows('FACTS').filter(r => s(r['status']) === 'duyệt' && s(r['quote_en']) && s(r['claim_vi']) && s(r['check_pass']).toUpperCase() !== 'FALSE' && !FACT_BAN.test(s(r['claim_vi'])));
// Bài học chủ kênh đã duyệt: chỉ để ưu tiên chọn đề tài.
const baiHoc = rows('LESSONS').filter(r => s(r['Trạng thái']).toLowerCase() === 'duyệt' && s(r['Phạm vi (nỗi đau / dạng / chung)']) === 'chọn đề tài').slice(-5).map(r => '- ' + s(r['Bài học'])).join('\n');
let netErr = 0;
const get = async (url, qs) => { try { await wait(300); return await this.helpers.httpRequest({ method: 'GET', url, qs, json: true, timeout: 30000 }); } catch (e) { netErr++; return null; } };
const out = [];
for (const [vung, [moTa, qs]] of Object.entries(VUNG)) {
  const e0 = netErr, papers = [], seen = new Set();
  const picks = [...new Set([0, 1].map(k => qs[(week * 2 + k) % qs.length]))];
  for (const q of picks) {
      const r = await get('https://www.ebi.ac.uk/europepmc/webservices/rest/search', { query: q + ' AND HAS_ABSTRACT:y AND OPEN_ACCESS:y AND FIRST_PDATE:[2016-01-01 TO ' + new Date().getFullYear() + '-12-31]', format: 'json', resultType: 'core', pageSize: 40 });
      const got = (r?.resultList?.result || []).filter(p => !/retract/i.test(s(p.pubType)));
      let added = 0;
      for (const p of got) {
        const doi = s(p.doi).toLowerCase(), title = clean(p.title), text = clean(p.abstractText).slice(0, 2200), k = norm(title).slice(0, 80);
        if (!doi || usedText.includes(doi) || text.length < 400 || seen.has(k) || !NAM_AN_DUOC.test(title)) continue;
        seen.add(k); papers.push({ link: 'https://doi.org/' + doi, title, text });
        if (++added >= 5) break; // bài đã dùng bị bỏ ở trên nên tuần sau tự lấy bài kế tiếp
      }
  }
  if (vung === 'bếp') facts.slice(-5).forEach(f => papers.push({ link: f['doi_norm'] ? 'https://doi.org/' + s(f['doi_norm']) : s(f['fact_id']), title: 'FACTS ' + s(f['fact_id']), text: clean(f['quote_en']), fact: true }));
  const use = papers.slice(0, 10); use.forEach((p, k) => p.n = 'P' + (k + 1));
  const prompt = `Bạn chọn đề tài video 30 giây về nấm cho kênh khoa học phổ thông, mảng: ${moTa}. Chỉ dựa vào các ĐOẠN BÀI BÁO bên dưới, không dùng hiểu biết riêng. Đoạn có tiêu đề "FACTS ..." là câu trích đã duyệt từ kho.
Người xem là người đi chợ, nấu ăn, tò mò thiên nhiên. Câu HỎI HAY: "Vì sao nấm biết giăng bẫy bắt giun?". Câu BỊ LOẠI: hỏi về gen, protein, enzyme, tỷ lệ phối trộn, chủng nào năng suất hơn, có tên Latin trong câu hỏi. Vùng nào không có chuyện hay thì trả ít hơn hoặc trả rỗng.
Chọn tối đa 5 đề tài khiến người xem tò mò, mỗi đề tài dựa vào 1-2 đoạn và khác hẳn nhau. Mỗi đề tài gồm:
- cau_hoi: tiếng Việt tự nhiên, ngắn gọn dưới 25 tiếng (âm tiết), hỏi về MỘT hiện tượng cụ thể (vì sao, như thế nào). KHÔNG hỏi về "nghiên cứu" hay "phát hiện". Chỉ nhắc tên loài, địa danh, thời kỳ có trong các câu trích; không thêm bối cảnh mà câu trích không nói.
  Dùng "Vì sao / Tại sao" CHỈ khi câu trích nêu nguyên nhân hoặc cơ chế. Nếu câu trích chỉ nêu kết quả hoặc con số thì hỏi "ra sao / thế nào / điều gì xảy ra khi...". Tên kỹ thuật phải đúng như câu trích (chiên khác áp chảo, nhiễm tạp khác nhiễm khuẩn).
  Câu hỏi phải được dien_dat TRẢ LỜI TRỰC TIẾP (hỏi khác biệt thì phải có khác biệt; không dùng "tác nhân", "gây ra", "nguyên nhân" khi câu trích chỉ nói phân lập được hoặc chiếm ưu thế). Người xem phổ thông phải hiểu ngay: không dùng thuật ngữ chuyên ngành chưa giải thích.
- hap_dan: số 1-5. 5 = người xem phổ thông muốn xem ngay; 1 = chỉ chuyên gia quan tâm. Trừ điểm nếu cần thuật ngữ chuyên ngành, hoặc kết quả chỉ là danh sách, thứ tự, số đo khô khan.
- chu_the: cụm 1-4 từ tiếng Việt nêu đối tượng chính.
- loai: tên loài nấm ăn nếu chỉ nói một loài, không thì để trống.
- viec: chỉ khi mảng là bếp: một từ như sơ chế, áp chảo, hãm, bảo quản. Mảng khác để trống.
- ten_latin: tên Latin loài hoặc chi chính nếu có. BẮT BUỘC với mọi mảng. Kênh CHỈ làm nấm ăn và nấm dược liệu: không chọn vi nấm, nấm mốc, nấm men, địa y, nấm gây bệnh. Tên tiếng Việt của nấm chỉ dùng khi chắc chắn; không chắc thì dùng tên Latin.
- phat_hien: 1-3 mục {"bai":"mã đoạn, ví dụ P2","trich":"chép NGUYÊN VĂN một câu tiếng Anh trong đoạn đó, ít nhất 8 từ","dien_dat":"tiếng Việt đời thường, không nói quá câu trích, giữ nguyên mức chắc chắn và từ giảm nhẹ như có thể, khoảng, gần, ở chuột, trong ống nghiệm; nếu câu trích so sánh (tăng, giảm, gấp đôi) phải nói rõ so với cái gì; nếu câu trích nêu cơ sở tính (theo khối lượng khô hay tươi, so với đối chứng nào) thì phải ghi lại; không thêm số hay tên loài ngoài câu trích"}.
Được chọn đề tài về dinh dưỡng và lợi ích sức khỏe khi ăn nấm nếu câu trích nêu rõ; dien_dat phải dè dặt (có thể, nghiên cứu ghi nhận, hỗ trợ) và nếu là thí nghiệm trên chuột, tế bào, ống nghiệm thì phải nói ra. TUYỆT ĐỐI không chọn chuyện chữa bệnh, phòng bệnh, thay thuốc, liều dùng. Không chọn hái nấm, ngộ độc, hệ gen, giải trình tự, hay khảo sát chỉ đếm và liệt kê số loài. Không lặp ý các đề tài ĐÃ LÀM:
${old.join('\n') || '(chưa có)'}

${baiHoc ? 'ƯU TIÊN CỦA CHỦ KÊNH (chỉ để chọn đề tài, không thay quy tắc nào ở trên):\n' + baiHoc + '\n\n' : ''}ĐOẠN BÀI BÁO:\n${use.map(p => p.n + ' | ' + p.title + ' | ' + p.text).join('\n\n') || '(không tìm được bài nào)'}

Chỉ trả JSON: {"de_tai":[{"cau_hoi":"","chu_the":"","loai":"","viec":"","ten_latin":"","hap_dan":4,"phat_hien":[{"bai":"P1","trich":"","dien_dat":""}]}]}`;
  out.push({ json: { vung, papers: use, netErr: netErr - e0, body: { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } } });
}
return out;
