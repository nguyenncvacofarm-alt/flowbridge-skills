// Code node "Input [SX]" (WF chính): lấy đề tài kế tiếp trong KHO_DE_TAI (cột Trạng thái còn trống).
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const s = v => String(v == null ? '' : v).trim();
const norm = v => s(v).toLowerCase().normalize('NFC');
const bible = {};
rows('BIBLE [SX]').forEach(r => { if (s(r.key)) bible[s(r.key)] = s(r.value); });
const failedIds = new Set();
try { $('Kịch bản lỗi sau 2 lần sửa [SX]').all().forEach(it => { if (s(it.json?.Idea_ID)) failedIds.add(s(it.json.Idea_ID)); }); } catch (e) {}
try { if ($('Duyệt thay tôi [SX]').all().some(it => it.json?.auto_approved === true)) return []; } catch (e) {}
try { if ($('Kịch bản lỗi sau 2 lần sửa [SX]').all().some(it => it.json?.has_draft === true)) return []; } catch (e) {} // đã có bản nháp thì không tốn thêm cho đề tài khác
if (failedIds.size >= 2) return [];
const verified = t => s(t).split('\n').map(x => x.trim()).filter(x => x && !/\(chưa kiểm được\)/.test(x));
// Chỉ làm video nấm ăn, nấm dược liệu, kể cả với đề tài cũ trong kho.
// Muốn ép làm một dòng: ghi tên nấm vào cột Nguyên liệu.
const NAM_AN_DUOC = /\b(pleurotus|agaricus bisporus|agaricus subrufescens|agaricus blazei|lentinula|flammulina|volvariella|auricularia|tremella|hericium|ganoderma|cordyceps|ophiocordyceps sinensis|termitomyces|trametes versicolor|inonotus obliquus|grifola|morchella|boletus edulis|cantharellus|tricholoma matsutake|hypsizygus|cyclocybe|agrocybe|pholiota nameko|stropharia rugosoannulata|phallus indusiatus|dictyophora|coprinus comatus|wolfiporia|sanghuangporus|taiwanofungus|schizophyllum commune|tuber melanosporum|tuber magnatum|shiitake|oyster mushrooms?|lion's mane|enoki|reishi|matsutake|truffles?|button mushrooms?|straw mushrooms?|wood[- ]ear|lentinus edodes)\b/i;
const NAM_VIET = /(?<!\p{L})(nấm (hương|mỡ|rơm|bào ngư|sò|đùi gà|kim châm|đầu khỉ|tuyết|mối|thông|tùng nhung|bụng dê|cục|hoàng đế|ngọc tẩm|hải sản|trà tân|chân dài|ăn|dược liệu)|đông cô|mộc nhĩ|ngân nhĩ|hầu thủ|linh chi|đông trùng|vân chi|phục linh|thượng hoàng|chaga|maitake)(?!\p{L})/iu;
const anDuoc = x => { const t = ['Nguyên liệu', 'Câu hỏi', 'Khóa', 'Dữ kiện'].map(c => s(x[c])).join(' | ').normalize('NFC'); return NAM_AN_DUOC.test(t) || NAM_VIET.test(t); };
// Đề tài dính chữa bệnh đã lỡ nằm trong kho cũng không làm video.
const CHUA_BENH = /ung thư|khối u|u não|u thần kinh|ung bướu|nhỏ mũi|chữa|điều trị/i;
const r = rows('KHO_DE_TAI [SX]').find(x => s(x['ID']) && s(x['Câu hỏi']) && !s(x['Trạng thái']) && !failedIds.has(s(x['ID'])) && verified(x['Dữ kiện']).length && anDuoc(x) && !CHUA_BENH.test((s(x['Câu hỏi']) + ' ' + s(x['Dữ kiện'])).normalize('NFC')));
if (!r) {
  if (failedIds.size) return [];
  throw new Error('KHO_DE_TAI đã hết đề tài nấm ăn, nấm dược liệu có dữ kiện đã kiểm. Chạy WF nạp kho, hoặc xem các dòng "cần duyệt" rồi xóa chữ đó.');
}
const sciRow = rows('SCIENCE_BIBLE [SX]').find(c => s(r['Science ID']) && s(c['ID']) === s(r['Science ID']));
const sci = sciRow && !/^(chờ duyệt|bỏ)/i.test(s(sciRow['Trạng thái'])) ? sciRow : {};
const facts = verified(r['Dữ kiện']).join('\n'); // chỉ ý đã được bài báo đỡ
const story = s(r['Vùng']) !== 'bếp';
const banned = [bible.tu_cam || '', s(sci['Từ KHÔNG dùng (Tránh vi phạm chính sách)'])].filter(Boolean).join('; ');
const SPECIES_MAP = [
  { vi: 'đông trùng hạ thảo', latin: 'Cordyceps militaris', forbidden: ['nấm kim châm', 'nấm đùi gà', 'nấm mỡ', 'nấm hương', 'nấm rơm', 'nấm bào ngư', 'linh chi'] },
  { vi: 'nấm mỡ', latin: 'Agaricus bisporus', forbidden: ['nấm đùi gà', 'nấm kim châm', 'đông trùng hạ thảo', 'nấm hương', 'nấm rơm'] },
  { vi: 'nấm đùi gà', latin: 'Pleurotus eryngii', forbidden: ['nấm mỡ', 'nấm kim châm', 'đông trùng hạ thảo', 'nấm hương', 'nấm rơm'] },
  { vi: 'nấm kim châm', latin: 'Flammulina velutipes', forbidden: ['nấm đùi gà', 'nấm mỡ', 'đông trùng hạ thảo', 'nấm hương', 'nấm bào ngư'] },
  { vi: 'nấm hương', latin: 'Lentinula edodes', forbidden: ['nấm mỡ', 'nấm đùi gà', 'nấm kim châm', 'đông trùng hạ thảo', 'nấm rơm'] },
  { vi: 'nấm bào ngư', latin: 'Pleurotus ostreatus', forbidden: ['nấm mỡ', 'nấm kim châm', 'đông trùng hạ thảo', 'nấm hương'] },
  { vi: 'nấm rơm', latin: 'Volvariella volvacea', forbidden: ['nấm mỡ', 'nấm đùi gà', 'nấm kim châm', 'đông trùng hạ thảo'] }
];
const ing = s(r['Nguyên liệu']);
const sp = SPECIES_MAP.find(x => norm(ing).includes(x.vi));
const lessons = rows('LESSONS [SX]').filter(r => s(r['Trạng thái']).toLowerCase() === 'duyệt' && s(r['Phạm vi (nỗi đau / dạng / chung)']) === 'viết kịch bản').slice(-5).map(r => '- ' + s(r['Bài học'])).join('\n');
return [{ json: {
  lessons,
  idea_id: s(r['ID']), ing,
  species_latin: sp?.latin || '',
  species_forbidden: sp?.forbidden || [], // đề tài nói về một loài thì không được đánh tráo loài, kể cả kể chuyện
  pain: '', hook_type: 'Câu hỏi tò mò', tech: s(r['Vùng']), tone: '',
  thesis: s(r['Câu hỏi']), hook_chosen: '', touchpoint: '', chef_action: '',
  note: 'Đề tài: ' + s(r['ID']) + (story ? ' | Dạng: kể chuyện' : ''),
  story,
  sci_id: s(sci['ID']),
  sci_name: s(sci['Nguyên tắc khoa học']) || (facts ? s(r['Câu hỏi']) : ''),
  sci_plain: [s(sci['Cách giải thích đời thường (Bếp trưởng Cô Nấm)']), facts].filter(Boolean).join('\n'),
  sci_banned: banned,
  persona_tone: bible.giong_noi || 'Điềm tĩnh, ấm áp, chuẩn chuyên gia công nghệ sinh học và đầu bếp thực chiến',
  voice: $('Cấu hình [SX]').first().json.voice || 'custom_co_nam'
} }];
