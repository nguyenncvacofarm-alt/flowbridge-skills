// Code node "Gộp soát diễn đạt": bỏ phát hiện bị soát là nói quá; đề tài hết phát hiện thì thành nháp. Soát lỗi thì KHÔNG cho qua.
const s = v => String(v ?? '').trim();
const g = $('Dựng soát diễn đạt').first().json;
let cham = null, hay = {};
try { const t = (typeof $input.first().json.text === 'string' ? $input.first().json.text : $input.first().json.candidates[0].content.parts.map(p => p.text || '').join('')); const d = JSON.parse(t.match(/\{[\s\S]*\}/)[0]); if (d.cham && typeof d.cham === 'object') cham = d.cham; if (d.hay && typeof d.hay === 'object') hay = d.hay; } catch (e) {}
// Mã D1, D2... đánh theo thứ tự g.pairs, giống hệt node "Dựng soát diễn đạt".
const nhan = {};
g.pairs.forEach((p, i) => { nhan[p.id] = s(cham?.['D' + (i + 1)]).toLowerCase(); });
const rows = g.rows.map((r, i) => {
  const { _pk: pk, ...row } = r;
  if (!pk) return row;
  const lines = s(row['Dữ kiện']).split('\n');
  const keep = lines.filter((_, k) => nhan[pk + '#' + k] === 'dat');
  const diem = Number(hay['H' + (i + 1)]) || 0;
  if (keep.length && diem >= 4) return { ...row, 'Dữ kiện': keep.join('\n'), 'Cái hay': keep[0].replace(/^- /, '') };
  if (keep.length) return { ...row, 'Trạng thái': 'cần duyệt', 'Dữ kiện': keep.join('\n'), 'Nguồn': 'Nháp vì: phản biện chấm chưa đủ hay (' + (diem || '?') + '/5) | ' + row['Nguồn'] };
  const got = lines.map((_, k) => nhan[pk + '#' + k]);
  const why = !cham ? 'lượt soát diễn đạt không chạy được' : got.includes('noi_qua') ? 'AI soát thấy nói quá câu trích' : got.includes('lac_de') ? 'AI soát thấy không trả lời đúng câu hỏi' : 'AI soát bỏ sót câu này';
  // Giữ nguyên dữ kiện (câu trích đã qua máy kiểm): xóa chữ "cần duyệt" là WF chính dùng được.
  return { ...row, 'Trạng thái': 'cần duyệt', 'Nguồn': 'Nháp vì: ' + why + ' | ' + row['Nguồn'] + ' | trích: ' + g.pairs.filter(p => p.id.startsWith(pk + '#')).map(p => p.trich).join(' / ') };
});
return [{ json: { rows, history: g.history, loai: g.loai, stats: g.stats } }];
