// Code node "Dựng đối chiếu lời [SX]": đưa lời thoại và dữ kiện đã kiểm cho một lượt AI riêng soát. Chỉ chạy khi các cổng trước đã đạt.
const gate = $input.first().json;
const inp = $('Input [SX]').first().json;
const facts = String(inp.sci_plain || '').trim();
const scenes = (gate.data && Array.isArray(gate.data.scenes)) ? gate.data.scenes : [];
if (gate.ok !== true || !facts || !scenes.length) {
  return [{ json: { skip: true, gate, body: { contents: [{ parts: [{ text: 'Trả đúng JSON {"vi_pham":[]}' }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } } }];
}
const lines = scenes.map((sc, i) => 'S' + (i + 1) + ' | LỜI: ' + String(sc.voiceover || '') + ' | CHỮ TRÊN MÀN HÌNH: ' + String(sc.on_screen || '')).join('\n');
const prompt = `Bạn soát kịch bản video nấm. Chỉ có DỮ KIỆN ĐÃ KIỂM dưới đây là được phép làm căn cứ cho các tuyên bố khoa học.
Một câu VI PHẠM nếu nó khẳng định điều gì về sinh học, dinh dưỡng, cơ chế, số liệu, nhiệt độ, so sánh hoặc "nghiên cứu cho thấy" mà dữ kiện KHÔNG nói, hoặc nói mạnh hơn dữ kiện (bỏ chữ "có thể", "ở chuột", "trong ống nghiệm", thêm số, đổi loài, thêm nguyên nhân). Thêm "người ta kể rằng" không làm câu hết vi phạm.
KHÔNG vi phạm: câu hỏi, câu dẫn dắt, lời mời, mô tả hình ảnh, thao tác nấu nướng thông thường, đổi đơn vị hoặc so sánh đời thường TƯƠNG ĐƯƠNG với số trong dữ kiện (ví dụ độ ẩm 700-1200% nói thành nước nặng gấp 7-12 lần gỗ khô).
VỀ SỨC KHỎE: nói lợi ích đúng như dữ kiện và giữ chữ dè dặt thì được. Nói chữa bệnh, phòng bệnh, thay thuốc, liều dùng, hoặc hứa hiệu quả chắc chắn thì luôn là vi phạm.
Nghi ngờ thì tính là vi phạm.

DỮ KIỆN ĐÃ KIỂM:
${facts}

KỊCH BẢN:
${lines}

Chỉ trả JSON: {"vi_pham":[{"scene":1,"cau":"chép câu vi phạm","ly_do":"ngắn gọn"}]}, không có thì {"vi_pham":[]}.`;
return [{ json: { skip: false, gate, body: { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } } }];
