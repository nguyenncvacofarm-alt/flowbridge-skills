// 3d-2. Code: Gom bai hoc video - reviewhub
// Dat giua "IF: Dong sua lai?" (nhanh KHONG) va "LLM Chain - Master Prompt - reviewhub".
// Doc sheet Video Analysis (ca 2 nhanh: nguon 'tay' va 'tuan'), gom theo cum (hook_type + nganh).
// Cum >= 3 video cua >= 3 tac gia khac nhau = CONG THUC. It hon = GIA THUYET (chi dung khi khong co cong thuc).
const MAX_AGE_DAYS = 60, MIN_CONF = 0.5, MIN_OUTLIER = 3, MIN_VIDEOS = 3, MIN_AUTHORS = 3;
const ctx = $('3b. Code: Ma tran Hook & CTA - reviewhub').first().json;
const rows = $('3d-1. Sheets: Doc Video Analysis - reviewhub').all().map((i) => i.json).filter((r) => r && (r.key || r.videoId));
const num = (v) => { const n = Number(String(v ?? '').replace(',', '.')); return Number.isFinite(n) ? n : null; };

// Phep khop nganh tho: nhom nganh cua san pham va cua bai hoc phai trung nhau, hoac bai hoc la "chung"/khong ro.
const GROUPS = {
  gia_dung: ['gia dụng', 'household', 'bếp', 'nhà cửa', 'dụng cụ'],
  my_pham: ['mỹ phẩm', 'beauty', 'skincare', 'serum', 'kem', 'son', 'dưỡng'],
  do_an: ['đồ ăn', 'food', 'thực phẩm', 'ăn vặt', 'snack', 'nấm'],
  suc_khoe: ['sức khỏe', 'health', 'chức năng'],
  vat_ly: ['physical', 'vật lý', 'đồ dùng', 'phụ kiện'],
  cong_nghe: ['công nghệ', 'điện tử', 'tech'],
};
const groupOf = (t) => { const s = String(t || '').toLowerCase(); return Object.keys(GROUPS).find((g) => GROUPS[g].some((k) => s.includes(k))) || null; };
const productGroup = groupOf([ctx.category_group, ctx.category, ctx.product_name].join(' '));

const now = Date.now();
const usable = rows.map((r) => {
  const t = Date.parse(r.scraped_at || r.createTime || '');
  return { r, ageDays: (now - t) / 86400000, outlier: num(r.outlier) ?? 0, conf: num(r.confidence) ?? 0, group: groupOf(r.product_category), advice: String(r.quy_tac || r.replicable || '').trim() };
}).filter((x) =>
  ['', 'moi', 'dung'].includes(String(x.r.trang_thai || '').trim().toLowerCase()) &&
  Number.isFinite(x.ageDays) && x.ageDays <= MAX_AGE_DAYS && x.conf >= MIN_CONF && x.outlier >= MIN_OUTLIER &&
  x.r.hook_type && x.advice && (x.group === null || productGroup === null || x.group === productGroup));

// gom cum
const clusters = {};
for (const x of usable) (clusters[x.r.hook_type + '|' + (x.group || 'chung')] = clusters[x.r.hook_type + '|' + (x.group || 'chung')] || []).push(x);
const list = Object.values(clusters).map((c) => {
  const authors = new Set(c.map((x) => String(x.r.author || '').toLowerCase()).filter(Boolean));
  const best = [...c].sort((p, q) => q.outlier - p.outlier)[0];
  return { videos: c.length, authors: authors.size, best, formula: c.length >= MIN_VIDEOS && authors.size >= MIN_AUTHORS };
}).sort((p, q) => (q.formula - p.formula) || (q.authors - p.authors) || (q.best.outlier - p.best.outlier));

const formulas = list.filter((c) => c.formula).slice(0, 3);
const picks = formulas.length ? formulas : list.slice(0, 2);
if (!picks.length) return [{ json: { ...ctx, viral_lessons_used: '' } }];

const lines = picks.map((c, i) =>
  `${i + 1}. [${c.formula ? 'CÔNG THỨC' : 'GIẢ THUYẾT'}: ${c.videos} video, ${c.authors} tác giả] Kiểu hook: ${c.best.r.hook_type}.` +
  (c.best.r.hook_pattern ? ` Khuôn: ${c.best.r.hook_pattern}.` : '') + ` Quy tắc: ${c.best.advice}` +
  (c.best.r.khong_nen_hoc ? ` Tránh: ${c.best.r.khong_nen_hoc}` : ''));
const head = formulas.length
  ? 'Các mục dưới đây lặp lại ở nhiều video của nhiều tác giả khác nhau.'
  : 'Chưa có công thức nào đủ 3 video của 3 tác giả. Các mục dưới đây mới là GIẢ THUYẾT từ ít video, chỉ thử nhẹ nếu thật sự hợp.';
const block = `\n\n## BÀI HỌC TỪ VIDEO VIRAL (THAM KHẢO, KHÔNG BẮT BUỘC)\n${head} Luật số từ, TTS, không nêu giá ở cảnh 1-3, an toàn chính sách và danh sách ĐÃ DÙNG GẦN ĐÂY ở trên luôn thắng. Chỉ học cơ chế, không chép lại câu của ai. Không hợp thì bỏ qua cả mục này.\n${lines.join('\n')}`;
return [{ json: { ...ctx, llm_user_prompt: String(ctx.llm_user_prompt || '') + block, viral_lessons_used: picks.map((c) => c.best.r.key || c.best.r.videoId).join(',') } }];
