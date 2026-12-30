// Code node "Bỏ câu trùng nghĩa": bỏ câu AI soát thấy trùng ý. Soát lỗi thì ghi "cần duyệt" vì chống trùng là yêu cầu số một.
const { rows } = $('Gộp soát diễn đạt').first().json;
let trung = null;
try {
  const j = $input.first().json;
  const text = typeof j.text === 'string' ? j.text : j.candidates[0].content.parts.map(p => p.text || '').join('');
  const d = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
  if (Array.isArray(d.trung)) trung = new Set(d.trung.map(String));
} catch (e) {}
if (!trung) return rows.map(r => ({ json: r['Trạng thái'] ? r : { ...r, 'Trạng thái': 'cần duyệt', 'Nguồn': 'Nháp vì: chưa soát được trùng | ' + r['Nguồn'] } }));
return rows.filter(r => !trung.has(r['ID'])).map(r => ({ json: r }));
