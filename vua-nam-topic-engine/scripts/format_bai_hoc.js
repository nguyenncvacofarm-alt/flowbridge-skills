// Code node "Format bài học [TUAN]": chỉ giữ bài học có bằng chứng thật và không đụng tới kiểm chứng.
const s = v => String(v ?? '').trim();
const prev = $('Gom dữ liệu tuần [TUAN]').first().json;
let o;
try { o = JSON.parse(s($input.first().json.text).match(/\{[\s\S]*\}/)[0]); } catch (e) { throw new Error('AI không trả JSON bài học.'); }
const CAM = /bỏ qua|nới|không cần (kiểm|nguồn|dữ kiện|bài báo)|thêm số|phóng đại|giật gân|chữa|sức khỏe|công dụng/i;
const PHAM_VI = ['chọn đề tài', 'viết kịch bản'];
let n = prev.n_lessons;
return (Array.isArray(o.bai_hoc) ? o.bai_hoc : []).map(b => ({ b, ev: [...new Set((b.bang_chung || []).map(s))].filter(x => prev.ids.includes(x)) }))
  .filter(({ b, ev }) => s(b.noi_dung) && !CAM.test(s(b.noi_dung)) && PHAM_VI.includes(s(b.pham_vi)) && ev.length >= 2)
  .slice(0, 3)
  .map(({ b, ev }) => ({ json: {
    'ID': 'L' + String(++n).padStart(3, '0'), 'Ngày': prev.today, 'Bài học': s(b.noi_dung).slice(0, 300),
    'Bằng chứng (ID ý / video)': ev.join(', '), 'Phạm vi (nỗi đau / dạng / chung)': s(b.pham_vi),
    'Trạng thái': 'đề xuất', 'Ghi chú': s(b.ghi_chu)
  } }));
