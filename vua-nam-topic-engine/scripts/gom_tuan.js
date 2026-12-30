// Code node "Gom dữ liệu tuần [TUAN]": học từ kho đề tài, video đã làm và PERF. Ít tín hiệu quá thì không gọi AI.
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const s = v => String(v == null ? '' : v).trim();
const kho = rows('KHO_DE_TAI [TUAN]').filter(r => s(r['ID']));
const videos = rows('PRODUCTION_WIDE [TUAN]').filter(r => s(r['Video_ID']));
const lessons = rows('LESSONS [TUAN]').filter(r => s(r['ID']));
const byId = Object.fromEntries(kho.map(r => [s(r['ID']), r]));
const byVideo = Object.fromEntries(videos.map(v => [s(v['Video_ID']), v]));
const line = r => `${s(r['ID'])} | ${s(r['Vùng'])} | ${s(r['Câu hỏi'])}`;
const bo = kho.filter(r => /^bỏ/i.test(s(r['Trạng thái']))).slice(-30).map(r => line(r) + (s(r['Trạng thái']).length > 2 ? ` | bạn ghi: ${s(r['Trạng thái'])}` : ''));
const loi = kho.filter(r => /^kịch bản lỗi/i.test(s(r['Trạng thái']))).slice(-20).map(line);
const nhap = kho.filter(r => /^cần duyệt/i.test(s(r['Trạng thái']))).slice(-20).map(r => line(r) + ' | ' + s(r['Nguồn']).split('|')[0].trim());
const daLam = kho.filter(r => /^đã làm/i.test(s(r['Trạng thái']))).slice(-30).map(line);
// PERF: dòng nào có ô trùng Video_ID thì gắn với câu hỏi của video đó.
const perf = rows('PERF [TUAN]').slice(-40).map(p => {
  const vid = Object.values(p).map(s).find(x => byVideo[x]);
  if (!vid) return null;
  const q = byId[s(byVideo[vid]['Idea_ID'])];
  if (!q) return null;
  const so = Object.entries(p).filter(([k, v]) => k !== 'row_number' && s(v) && s(v) !== vid).map(([k, v]) => k + '=' + s(v)).join('; ');
  return so ? line(q) + ' | ' + so : null;
}).filter(Boolean);
if (bo.length + loi.length + perf.length < 3) return []; // chưa đủ để rút bài học
const data = { bi_chu_kenh_bo: bo, kich_ban_loi: loi, de_tai_nhap: nhap, da_lam: daLam, so_lieu_nguoi_xem: perf,
  bai_hoc_cu: lessons.slice(-20).map(r => `${s(r['Bài học'])} (${s(r['Trạng thái'])})`) };
const ids = [...new Set([...bo, ...loi, ...nhap, ...daLam, ...perf].map(x => x.split(' | ')[0]))];
const last = Math.max(0, ...lessons.map(r => parseInt(s(r['ID']).replace(/\D/g, ''), 10) || 0));
return [{ json: { data_text: JSON.stringify(data, null, 1), ids, n_lessons: last, today: new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10) } }];
