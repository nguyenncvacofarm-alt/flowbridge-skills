// Code node "Dựng soát diễn đạt": một lượt AI RIÊNG xem câu tiếng Việt có nói quá câu trích tiếng Anh không.
const g = $input.first().json;
const list = g.pairs.map((p, i) => 'D' + (i + 1) + ' | CÂU HỎI: ' + p.q + ' | TRÍCH: ' + p.trich + ' | VIỆT: ' + p.said).join('\n');
const prompt = `Bạn soát độ trung thành. Mỗi dòng có CÂU TRÍCH tiếng Anh và câu VIỆT diễn đạt lại. Chấm TỪNG dòng bằng đúng một trong ba nhãn:
- "noi_qua": câu VIỆT thêm số hoặc tên loài không có trong trích; đổi "có thể/gợi ý" thành chắc chắn; đổi tế bào hoặc động vật thành người; thêm nguyên nhân, so sánh, phạm vi rộng hơn trích; bỏ từ giảm nhẹ như "gần", "khoảng"; so sánh mà không nói so với cái gì; đổi thuật ngữ sang cái khác (chiên thành áp chảo, nhiễm tạp thành nhiễm khuẩn); hoặc nghĩa khác trích.
- "lac_de": trung thành với trích nhưng KHÔNG trả lời trực tiếp câu hỏi.
- "dat": đúng nghĩa câu trích, không nói hơn, và trả lời được câu hỏi. Dịch thoát ý, rút gọn mà giữ nguyên nghĩa vẫn là "dat".
Chỉ trả JSON, đủ mọi mã, ví dụ: {"cham":{"D1":"dat","D2":"noi_qua"}}

${list || '(trống)'}`;
return [{ json: { ...g, body: { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } } }];
