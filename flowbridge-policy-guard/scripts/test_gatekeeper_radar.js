#!/usr/bin/env node
/**
 * Chay thu Radar Gatekeeper bang node voi du lieu gia (gia lap $input, $runIndex, $, $getWorkflowStaticData).
 *   node scripts/test_gatekeeper_radar.js [duong-dan-gatekeeper_radar.js]
 * Mac dinh thu file gatekeeper_radar.js cung thu muc. Thoat 1 neu co ca that bai.
 * Day la bo thu KHONG goi AI/mang: du lieu ban tin duoc dung san, sinh dung so tieng cho tung scene.
 */
const fs = require('fs');
const path = require('path');

const file = process.argv[2] || path.join(__dirname, 'gatekeeper_radar.js');
const code = fs.readFileSync(file, 'utf8');
const version = (code.match(/Radar Gatekeeper \((v[\d.]+)/) || [])[1] || '?';

// ---------- du lieu gia ----------
const ARTICLE = 'VN-Index đóng cửa ở 1.280 điểm trong phiên hôm nay, khi nhiều nhóm cổ phiếu lớn điều chỉnh nhẹ và dòng tiền luân chuyển giữa các ngành.';
const WORDS = ('nhà đầu tư theo dõi sát diễn biến của thị trường trong phiên giao dịch này khi nhiều nhóm cổ phiếu lớn điều chỉnh cùng lúc '
  + 'và dòng tiền luân chuyển giữa các ngành còn dòng vốn ngoại vẫn giữ nhịp thận trọng').split(' ');
const PLAN = { hook: 26, context: 32, data: 32, mechanism: 30, explain: 36, impact: 32, angle: 28, takeaway: 30 };   // so tieng muc tieu, nam trong khoang chap nhan
const VIDEO = ['hook', 'mechanism', 'angle'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
let cursor = 0;
const fill = (k) => Array.from({ length: k }, () => WORDS[cursor++ % WORDS.length]);

function voiceover(role, n) {
  // 1.280 doc la 6 tieng; "VN-Index đóng cửa ở 1.280 điểm" = 1+1+1+1+6+1 = 11 tieng
  const withNum = role === 'hook' || role === 'data';
  const s1n = Math.floor(n / 2), s2n = n - s1n;
  const s1 = withNum ? ['VN-Index', 'đóng', 'cửa', 'ở', '1.280', 'điểm', ...fill(s1n - 11)] : fill(s1n);
  return `${cap(s1.join(' '))}. ${cap(fill(s2n).join(' '))}.`;
}
function baseContent(over = {}) {
  cursor = 0;
  const scenes = Object.keys(PLAN).map((role, i) => ({
    role, voiceover: voiceover(role, PLAN[role]), stat: null,
    visual: VIDEO.includes(role)
      ? ['Wide aerial view of a quiet city skyline at sunrise with soft clouds moving slowly']
      : ['Close view of a stock market display board in a calm trading room', 'Abstract arrangement of coins and a small green plant on a wooden desk'],
  }));
  return {
    scenes, scriptTiktok: '- ý chính', tieuDeSEO: 'Thị trường chứng khoán hôm nay có gì đáng chú ý', tieuDeThumbnail: 'Thị trường hôm nay biến động',
    moTaYoutube: 'Mô tả', hashtags: ['#chungkhoan'], nhanDinhNgan: 'Nhận định', yTuongTiepTheo: ['a', 'b', 'c'], deXuatHinhAnh: ['stock trading'],
    thayDoiNhanDinh: 'neutral', narrativeAngle: 'question', ...over,
  };
}

// ---------- chay node Code gia lap ----------
function run(content, { retry = 0, raw } = {}) {
  const text = raw !== undefined ? raw : JSON.stringify(content);
  const stat = {};
  const nodeData = { json: { data: ARTICLE, chosen: { title: 'Tin thử', link: 'http://x' }, pickReason: '', articleOk: true } };
  const $ = () => ({ first: () => nodeData, last: () => nodeData });
  const fn = new Function('$input', '$runIndex', '$', '$getWorkflowStaticData', code);
  try {
    const out = fn({ first: () => ({ json: { output: text } }) }, retry, $, () => stat);
    return { out: out[0].json };
  } catch (e) { return { error: String(e.message) }; }
}

// ---------- ca thu ----------
const results = [];
const check = (name, cond, detail = '') => results.push({ name, ok: !!cond, detail: cond ? '' : detail });

{ // 1. ban tin hop le
  const r = run(baseContent({ thayDoiNhanDinh: 'bearish', narrativeAngle: 'paradox' }));
  check('1. Bản tin hợp lệ → PASS, giữ nguyên nhãn', r.out && r.out.parse_status === 'PASS' && r.out.narrativeAngle === 'paradox' && r.out.thayDoiNhanDinh === 'bearish', JSON.stringify(r).slice(0, 300));
  check('1b. Không có cảnh báo nhãn khi nhãn đúng', r.out && !/nhãn|mặc định|chuẩn hóa/.test(r.out.scriptWarnings || ''), r.out && r.out.scriptWarnings);
  check('1c. Màu theo xu hướng bearish', r.out && /steel-grey/.test(r.out.styleBible || ''), '');
}
{ // 2. chep nguyen mau "a hoac b hoac c" (loi that tren production)
  const mk = () => baseContent({ thayDoiNhanDinh: 'bullish hoặc bearish hoặc neutral', narrativeAngle: 'question hoặc shocking_number hoặc paradox hoặc warning' });
  const r = run(mk());
  check('2. Chép nguyên mẫu "a hoặc b hoặc c" → PASS với mặc định + cảnh báo',
    r.out && r.out.parse_status === 'PASS' && r.out.narrativeAngle === 'question' && r.out.thayDoiNhanDinh === 'neutral' && /mặc định/.test(r.out.scriptWarnings), JSON.stringify(r).slice(0, 400));
  check('2b. Mặc định neutral → màu cân bằng', r.out && /balanced white balance/.test(r.out.styleBible || ''), '');
  const r2 = run(mk(), { retry: 2 });
  check('3. Cùng lỗi nhãn ở lần sửa thứ 2 → KHÔNG còn throw', r2.out && r2.out.parse_status === 'PASS', JSON.stringify(r2).slice(0, 300));
}
{ // 4. chuan hoa bien the
  const th = [['Bullish', 'bullish'], ['BEARISH (giảm)', 'bearish'], ['Tăng', 'bullish'], ['trung lập', 'neutral'], ['Tiêu cực', 'bearish'], [' neutral ', 'neutral']];
  const ang = [['Shocking Number', 'shocking_number'], ['shocking-number', 'shocking_number'], ['Cảnh báo', 'warning'], ['nghịch lý', 'paradox'], ['Câu hỏi', 'question'], ['"warning"', 'warning']];
  let bad = [];
  th.forEach(([a, b]) => { const r = run(baseContent({ thayDoiNhanDinh: a })); if (!(r.out && r.out.thayDoiNhanDinh === b && r.out.parse_status === 'PASS')) bad.push(`thayDoiNhanDinh ${a}→${r.out && r.out.thayDoiNhanDinh}`); });
  ang.forEach(([a, b]) => { const r = run(baseContent({ narrativeAngle: a })); if (!(r.out && r.out.narrativeAngle === b && r.out.parse_status === 'PASS')) bad.push(`narrativeAngle ${a}→${r.out && r.out.narrativeAngle}`); });
  check('4. Chuẩn hóa hoa/thường, dấu, tiếng Việt, ghi chú kèm theo', bad.length === 0, bad.join('; '));
}
{ // 5. thieu / null / mang / so
  const vals = [undefined, null, '', ['bullish', 'bearish'], 42, 'không biết'];
  const bad = vals.filter((v) => { const r = run(baseContent({ thayDoiNhanDinh: v, narrativeAngle: v })); return !(r.out && r.out.thayDoiNhanDinh === 'neutral' && r.out.narrativeAngle === 'question' && r.out.parse_status === 'PASS'); });
  check('5. Nhãn thiếu / null / mảng / số / lạ → mặc định, không chặn', bad.length === 0, `${bad.length} giá trị lỗi`);
}
{ // 6. loi that van bi bat, nhan khong bi tinh la loi
  const c = baseContent({ thayDoiNhanDinh: 'bullish hoặc bearish', narrativeAngle: 'question hoặc warning' });
  c.scenes[1].voiceover = 'Câu quá ngắn. Thêm câu hai ngắn.';
  const r = run(c);
  const errs = (r.out && r.out.parse_errors) || [];
  check('6. Lỗi thật (thiếu chữ) vẫn gọi sửa', r.out && r.out.needs_repair === true && errs.some((e) => /Thiếu \d+ từ/.test(e)), JSON.stringify(r).slice(0, 300));
  check('6b. Nhãn sai KHÔNG nằm trong danh sách lỗi', !errs.some((e) => /narrativeAngle|thayDoiNhanDinh/.test(e)), errs.join(' | '));
}
{ // 7. prompt sua khong cat ban truoc
  const c = baseContent({ ghiChuDai: 'x'.repeat(9000) + 'DAU_CUOI_BAN_TRUOC' });
  c.scenes[1].voiceover = 'Câu ngắn. Câu hai ngắn.';
  const r = run(c);
  const p = (r.out && r.out.repair_prompt) || '';
  check('7. Prompt sửa chứa trọn bản trước (không cắt ở 7000 ký tự)', r.out && r.out.needs_repair && p.includes('DAU_CUOI_BAN_TRUOC'), `độ dài prompt ${p.length}`);
  check('7b. Prompt sửa yêu cầu chỉ trả PHẦN SỬA', /CHỈ trả về PHẦN SỬA/.test(p), '');
}
{ // 9. giong doc duoc chu so: viet "phay"/"phan tram" bang chu bi bat; so am va khoang van duoc viet bang chu
  const c = baseContent(); c.scenes[1].voiceover = c.scenes[1].voiceover.replace(/\.$/, '') + ' mười bốn phẩy hai bốn năm tấn.';
  const r = run(c);
  check('9. "phẩy" viết bằng chữ ở giọng đọc được chữ số → báo lỗi, yêu cầu chữ số', r.out && r.out.needs_repair && /viết bằng chữ số/.test(r.out.repair_prompt || ''), JSON.stringify(r).slice(0, 200));
  const c2 = baseContent(); c2.scenes[1].voiceover = c2.scenes[1].voiceover.replace(/\.$/, '') + ' âm hai phẩy năm phần trăm.';
  const r2 = run(c2);
  check('9b. số âm viết bằng chữ cũng bị bắt (phải viết -2,5%)', r2.out && r2.out.needs_repair && /viết bằng chữ số/.test(r2.out.repair_prompt || ''), JSON.stringify(r2).slice(0, 200));
}
{ // 9c. so hang nghin viet bang chu bi bat; nam 2027 bang chu thi duoc
  const c = baseContent(); c.scenes[1].voiceover = c.scenes[1].voiceover.replace(/\.$/, '') + ' lên hơn một nghìn không trăm ba mươi chín tấn.';
  const r = run(c);
  check('9c. "một nghìn không trăm ba mươi chín tấn" bằng chữ → báo lỗi', r.out && r.out.needs_repair && /nghìn/.test(r.out.repair_prompt || ''), JSON.stringify(r).slice(0, 200));
  const c2 = baseContent(); c2.scenes[1].voiceover = c2.scenes[1].voiceover.replace(/\.$/, '') + ' phục hồi từ quý hai năm hai nghìn không trăm hai mươi bảy.';
  const r2 = run(c2);
  check('9d. năm viết bằng chữ cũng bị bắt (phải viết 2027)', r2.out && r2.out.needs_repair && /số hàng nghìn/.test(r2.out.repair_prompt || ''), JSON.stringify(r2).slice(0, 200));
}
{ // 9e. moi dang chu so da kiem tra duoc chap nhan; dau phay tu them sau cum thoi gian
  const forms = ['Giá giảm -3,2% so với tuần trước', 'Lãi suất ở mức 5-7%', 'Họp vào ngày 18/12', 'Phục hồi từ quý hai năm 2027', 'Chỉ số S&P 500 tăng 1,2%', 'Vàng tăng +2,5% so với tuần trước'];
  forms.forEach((f, k) => {
    const c = baseContent(); const v = c.scenes[1].voiceover; c.scenes[1].voiceover = v.replace(/\.$/, '') + '. ' + f + '.';
    const r = run(c, { article: '3,2% 5-7% 18/12 2027 500 1,2% 2,5% 1.280 18.500' });
    const errs = ((r.out && r.out.parse_errors) || []).filter((e) => /Số viết sai dạng|Có ký hiệu|chữ số|bằng chữ/.test(e));
    check('9e' + k + '. dạng số hợp lệ không bị chặn: ' + f, r.out && errs.length === 0, JSON.stringify(errs).slice(0, 200));
  });
  const c = baseContent(); c.scenes[1].voiceover = 'Tháng 1 Fed có thể tăng lãi suất mạnh hơn dự kiến của thị trường. Nhà đầu tư theo dõi sát diễn biến này để đánh giá danh mục.';
  const r = run(c);
  const sc = r.out && (r.out.scenes ? r.out.scenes : (r.out.base_json ? JSON.parse(r.out.base_json).scenes : []));
  const txt = JSON.stringify(r.out || {});
  check('9f. tự thêm dấu phẩy sau cụm thời gian (Tháng 1, Fed)', /Tháng 1, Fed/.test(txt), txt.slice(0, 200));
}
{ // 9g. ngay va nam khong tinh la con so: "18/12", "14,245", "1.039" chi la 2 con so
  const c = baseContent(); c.scenes[1].voiceover = 'Trong phiên ngày 18/12, quỹ mua thêm 14,245 tấn vàng. Tổng lượng nắm giữ tăng lên 1.039 tấn.';
  const r = run(c);
  const all = JSON.stringify(r.out || {});
  check('9g. ngày 18/12 không bị đếm thành 2 con số (không báo "4 con số")', !/4 con số/.test(all), all.slice(0, 200));
}
{ // 9h. 'muoi ty' viet bang chu bi bat, 'hang ty' thi khong
  const c = baseContent(); c.scenes[1].voiceover = c.scenes[1].voiceover.replace(/\.$/, '') + ' mất hơn mười tỷ đô la.';
  const r = run(c);
  check('9h. "mười tỷ" bằng chữ → báo lỗi, phải viết 10 tỷ', r.out && r.out.needs_repair && /tỷ/.test(r.out.repair_prompt || ''), JSON.stringify(r).slice(0, 200));
  const c2 = baseContent(); c2.scenes[1].voiceover = c2.scenes[1].voiceover.replace(/\.$/, '') + ' mất hàng tỷ đô la.';
  const r2 = run(c2);
  check('9i. "hàng tỷ" không bị bắt nhầm', !(r2.out && /số hàng nghìn/.test(r2.out.repair_prompt || '')), JSON.stringify(r2).slice(0, 200));
}
{ // 9j. nguon neu o scene 3 (tu Chainalysis) la du, khong bat scene 1-2
  const c = baseContent();
  c.scenes[0].voiceover = c.scenes[0].voiceover.replace(/\.$/, '') + '. Con số này là kỷ lục.';
  c.scenes[2].voiceover = c.scenes[2].voiceover.replace(/^/, 'Các báo cáo từ Chainalysis ghi nhận thiệt hại. ');
  const r = run(c);
  const all = JSON.stringify(r.out || {});
  check('9j. nguồn nêu ở scene 3 (từ Chainalysis) không bị báo "chưa nói của ai"', !/chưa nói của ai/.test(all), all.slice(0, 200));
}
{ // 9k. luot cuoi: lech 1-3 tieng khong chan, chuyen thanh canh bao
  const c = baseContent(); c.scenes[3].voiceover = voiceover('mechanism', 22);   // mechanism cần 24-36: thiếu 2 tiếng
  const r = run(c, { retry: 2 });
  check('9k. lượt cuối, lệch 1-3 tiếng → PASS, có cảnh báo "lệch nhẹ"', r.out && r.out.parse_status === 'PASS' && /lệch nhẹ/.test(r.out.scriptWarnings), JSON.stringify({ s: r.out && r.out.parse_status, e: r.out && r.out.parse_errors, w: r.out && r.out.scriptWarnings, err: r.error }));
}
{ // 8. het luot sua van sai that -> van throw (hanh vi cu giu nguyen)
  const c = baseContent(); c.scenes[1].voiceover = 'Câu ngắn. Câu hai ngắn.';
  const r = run(c, { retry: 2 });
  check('8. Hết 2 lượt sửa mà lỗi còn → vẫn giao bản nháp, reviewNeeded, ghi CHƯA SỬA ĐƯỢC', r.out && r.out.parse_status === 'PASS' && r.out.reviewNeeded === true && /CHƯA SỬA ĐƯỢC/.test(r.out.scriptWarnings), JSON.stringify(r).slice(0, 200));
  const c2 = baseContent(); c2.scenes[1].visual = ['only one English prompt about a bank'];
  const r2 = run(c2);
  check('8b. Scene ảnh chỉ có 1 prompt → tự bù thành 2, không báo lỗi', r2.out && r2.out.parse_status === 'PASS' && JSON.parse(r2.out.scenesJson)[1].shots.length === 2, JSON.stringify(r2).slice(0, 200));
  const r1 = run(baseContent(), { retry: 1 });
  check('8b. Bản đã sửa đúng ở lần 1 → PASS', r1.out && r1.out.parse_status === 'PASS', JSON.stringify(r1).slice(0, 200));
}
{ // 9. dau ra khong hong
  const r = run(baseContent());
  check('9. PASS có đủ 9 scene (8 + CTA), 3 video và 10 ảnh', r.out && r.out.scenes.length === 9 && r.out.videoClips === 3 && r.out.images === 10, r.out && `${r.out.scenes && r.out.scenes.length} scene, ${r.out.videoClips} video, ${r.out.images} ảnh`);
}

{ // 10. ban tin 4-8 scene (v3.9): bat buoc hook, data, mechanism, takeaway
  const keep = (roles) => { const c = baseContent(); c.scenes = c.scenes.filter((x) => roles.includes(x.role)); return c; };
  const r4 = run(keep(['hook', 'data', 'mechanism', 'takeaway']));
  check('10. Bản 4 scene (hook, data, mechanism, takeaway) → PASS', r4.out && r4.out.parse_status === 'PASS', JSON.stringify(r4).slice(0, 300));
  check('10b. id scene giữ đúng vị trí cột (1,3,4,8,9=CTA)', r4.out && r4.out.scenes.map((x) => x.id).join() === '1,3,4,8,9', r4.out && r4.out.scenes.map((x) => x.id).join());
  const r7 = run(keep(['hook', 'context', 'data', 'mechanism', 'explain', 'impact', 'takeaway']));
  check('10c. Bản 7 scene (bỏ angle) → PASS', r7.out && r7.out.parse_status === 'PASS', JSON.stringify(r7).slice(0, 300));
  const bad = run(keep(['hook', 'context', 'data', 'takeaway']));
  check('10d. Thiếu mechanism → báo lỗi scene bắt buộc', bad.out && bad.out.needs_repair && /Thiếu scene bắt buộc: mechanism/.test(bad.out.parse_errors.join(' ')), JSON.stringify(bad).slice(0, 300));
}

const fails = results.filter((x) => !x.ok);
console.log(`Gatekeeper ${version} (${path.basename(file)})`);
results.forEach((x) => console.log(`${x.ok ? 'ĐẠT ' : 'LỖI '} ${x.name}${x.ok ? '' : '  → ' + x.detail}`));
console.log(`\n${results.length - fails.length}/${results.length} đạt`);
process.exit(fails.length ? 1 : 0);
