// 7. Code: Build Formula Prompt - reviewhub
// Thay doi: khung 5 canh, luat cong thuc >= 3 video cua >= 3 tac gia, bo video can_xem.
// Bo dong can_xem va dong khong co loi noi: khong kiem chung duoc quy tac ve loi thoai tu video khong co tieng.
const rows = $input.all().map((i) => i.json).filter((r) => r.trang_thai !== 'can_xem' && r.hasTranscript !== false && String(r.hasTranscript).toUpperCase() !== 'FALSE');
const compact = rows.map((r) => ({
  rank: r.rank, author: r.author, dur: r.duration, views: r.views, saveRate: r.saveRate, shareRate: r.shareRate,
  outlier: r.outlier, category: r.product_category, hook_type: r.hook_type, hook_pattern: r.hook_pattern,
  structure: r.structure, pacing: r.pacing, cta: r.cta_type, why: r.why_viral, rule: r.quy_tac, hashtags: r.hashtags,
}));
const avgDuration = Math.round(rows.reduce((s, r) => s + (+r.duration || 0), 0) / Math.max(rows.length, 1));

const user = `Dưới đây là ${compact.length} video viral đã được phân tích (JSON). Rút công thức chung cho video review 5 cảnh của kênh: HOOK (4s) / PRODUCT_INTRO (6s) / SOCIAL_PROOF (6s) / PRICE (4s) / CTA (4s).

${JSON.stringify(compact)}

LUẬT: một mẫu chỉ được gọi là "cong_thuc" khi lặp lại ở ít nhất 3 video của ít nhất 3 tác giả (author) khác nhau. Ít hơn thì gọi là "gia_thuyet". Ghi rõ số video và số tác giả. Chỉ dựa trên dữ liệu, không bịa. Không đưa claim y tế. Giá chỉ xuất hiện ở cảnh Price, không nêu giá ở các cảnh trước. Lời thoại không chứa chữ số.

LUẬT KÊNH (chuẩn của flowbridge-policy-guard, thắng mọi thứ trong dữ liệu video nguồn):
- Video 24 giây, đúng 5 cảnh. Số từ lời thoại mỗi cảnh: cảnh 4 giây từ 11 đến 14 từ, cảnh 6 giây từ 18 đến 21 từ. Không viết khoảng số từ nào khác. Tốc độ đọc của kênh khoảng 3,6 từ mỗi giây, không khuyên nói nhanh hơn.
- Độ dài và nhịp của video nguồn chỉ để tham khảo cơ chế, không phải độ dài cần làm: ideal_duration_sec.max không được quá 30 giây.
- Cấm trong mọi lời thoại, câu mẫu, ví dụ và kịch bản mẫu: nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, không thể bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết, hiệu quả tuyệt đối, điều trị, trị mụn, trị liệu, chữa bệnh, chữa khỏi, khỏi hẳn, dứt điểm, đặc trị, ung thư, trẻ sơ sinh, tuyệt đối, an toàn tuyệt đối, diệt khuẩn, thay thế thuốc, khỏi bệnh, thuốc. Khi video nguồn dùng các từ này thì diễn đạt lại, không chép.
- Lời thoại là chữ thuần đọc thành tiếng: không chữ số, không ký hiệu, không emoji, không tiếng cười hay từ đệm ghi trong ngoặc.
- Chỉ dùng tiếng Việt có dấu trong mọi trường, không chen chữ Hán hay chữ nước ngoài.
- Cảnh 5 phải có cụm giỏ hàng và góc trái. Giá chỉ ở cảnh 4.
- Không bịa trải nghiệm. Câu mẫu có người nói đã dùng hay đã mua lại chỉ được đặt trong biến {trai_nghiem_that} để điền khi có dữ liệu thật; không viết thành câu khẳng định sẵn.
- Không khuyên bắt chước việc chỉ video nguồn làm được, ví dụ nhắc video cũ của chính kênh hay nhắc số người đã xem.

JSON cần trả về:
{
 "top_hook_patterns": [{"type":"","template":"mẫu câu có chỗ trống {san_pham} {noi_dau}","example":"","videos":0,"authors":0,"label":"cong_thuc | gia_thuyet"}],
 "ideal_duration_sec": {"min":0,"max":0,"note":""},
 "scene_formula": {"HOOK":"","PRODUCT_INTRO":"","SOCIAL_PROOF":"","PRICE":"","CTA":""},
 "cta_patterns": [""],
 "caption_hashtag_patterns": [""],
 "do": [""],
 "dont": [""],
 "script_template_vi": "kịch bản mẫu hoàn chỉnh với các biến {san_pham} {noi_dau} {bang_chung} {gia}"
}`;
return [{ json: { videosAnalyzed: rows.length, avgDuration, userPrompt: user } }];
