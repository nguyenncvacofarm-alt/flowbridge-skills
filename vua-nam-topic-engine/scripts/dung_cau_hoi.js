// Code node "Dựng câu hỏi đời thường": HỎI TRƯỚC, TÌM BẰNG CHỨNG SAU. AI chỉ nghĩ câu hỏi; câu trả lời phải lấy từ bài báo ở bước sau.
const s = v => String(v ?? '').trim();
const rows = n => { try { return $(n).all().map(i => i.json); } catch (e) { return []; } };
const old = [...rows('KHO_DE_TAI').map(r => s(r['Câu hỏi'])), ...rows('PRODUCTION_WIDE').map(v => s(v['Video_Title']))].filter(Boolean).slice(-120);
const baiHoc = rows('LESSONS').filter(r => s(r['Trạng thái']).toLowerCase() === 'duyệt' && s(r['Phạm vi (nỗi đau / dạng / chung)']) === 'chọn đề tài').slice(-5).map(r => '- ' + s(r['Bài học'])).join('\n');
const prompt = `Bạn nghĩ câu hỏi cho kênh video 30 giây về NẤM ĂN và NẤM DƯỢC LIỆU. Người xem là người đi chợ, nấu ăn, tò mò thiên nhiên.
Hãy nghĩ những điều họ ĐÃ GẶP mà chưa hiểu, hoặc chuyện lạ khiến họ muốn kể lại. Ví dụ đúng kiểu: "Vì sao nấm mỡ cắt ra một lúc lại thâm?", "Vì sao nấm nấu lâu vẫn giòn?", "Phơi nắng thì vitamin D trong nấm hương thay đổi ra sao?", "Nấm bào ngư bắt giun bằng cách nào?".
Mỗi mảng đúng 6 câu, mỗi câu một chuyện khác hẳn nhau:
- "bếp": đi chợ, chọn, sơ chế, nấu, cất tủ lạnh, phơi sấy, dinh dưỡng khi ăn
- "sinh học lạ": nấm làm được gì kỳ lạ
- "nấm và muôn loài": nấm với côn trùng, cây, vi khuẩn, động vật
- "trong trại nấm": vì sao cây nấm lớn, đổi màu, đổi hình khi trồng
- "lịch sử, đời sống": con người đã dùng nấm làm gì
Quy tắc:
- Câu tiếng Việt tự nhiên, dưới 20 tiếng, không tên Latin, không thuật ngữ (gen, protein, enzyme...).
- Mỗi câu nói về MỘT loài nấm cụ thể.
- Chỉ hỏi điều có khả năng đã được nghiên cứu khoa học. KHÔNG hỏi chữa bệnh, phòng bệnh, khối u, liều dùng, hái nấm rừng, ngộ độc.
- Không lặp ý các câu ĐÃ LÀM.
Với mỗi câu, cho từ khóa tiếng Anh để tìm bài báo: "ten_en" là 1-3 cách gọi loài trong tiêu đề bài báo (ví dụ "Lentinula edodes", "shiitake"); "tu_khoa" là 2-4 từ hoặc cụm ngắn về đúng hiện tượng, đồng nghĩa nhau (ví dụ "browning", "polyphenol oxidase").
ĐÃ LÀM:
${old.join('\n') || '(chưa có)'}
${baiHoc ? '\nƯU TIÊN CỦA CHỦ KÊNH (không thay quy tắc nào ở trên):\n' + baiHoc : ''}
Chỉ trả JSON: {"cau":[{"cau_hoi":"","vung":"bếp","ten_en":[""],"tu_khoa":[""]}]}`;
return [{ json: { body: { contents: [{ parts: [{ text: prompt }] }] } } }];
