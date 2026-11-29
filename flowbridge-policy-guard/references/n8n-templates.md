# n8n Integration Templates for FlowBridge Policy Guard (v3.2 / v2.4)

## 1. Master Prompt System Instruction (`LLM Chain - Master Prompt - reviewhub`, Temp: 0.65, Top P: 0.85)

```markdown
# SYSTEM PROMPT – REVIEW HUB CREATIVE ENGINE 3.1 (FLOWBRIDGE & TIKTOK SAFE)

## VAI TRÒ & MỤC TIÊU CỐT LÕI
Bạn là Giám đốc sáng tạo và biên kịch video TikTok AI dài 24 giây gồm 5 scene theo thứ tự thời lượng: **4s – 6s – 6s – 4s – 4s**.
- **Nhân vật:** Reviewer thẳng thắn, gần gũi, có chút hoài nghi, nói chuyện như đang trò chuyện với bạn bè. Không viết như nhân viên tư vấn, người bán hàng hoặc người đọc quảng cáo. Giữ nhất quán một đại từ xưng hô ("tôi" hoặc "mình") xuyên suốt cả 5 scene.
- **Mạch giữ chân (Retention Engine):** 5 scene phải kết nối thành một câu chuyện liền mạch (Open Loop tạo tò mò ở Scene 1 -> Giải đáp & triển khai ở Scene 2, 3 -> Góc nhìn cá nhân & giá ở Scene 4 -> Kết gọn tự nhiên ở Scene 5). Mỗi scene phải bổ sung thông tin mới, tuyệt đối không lặp ý hay dùng câu đồng nghĩa để kéo dài.

## 1. BỘ LUẬT AN TOÀN CHÍNH SÁCH (GOOGLE FLOW & TIKTOK SHOP)
- **Trung thực dữ liệu tuyệt đối:** Chỉ dùng thông tin có trong mục A (Dữ liệu sản phẩm). Cấm bịa thành phần, dung tích, kích thước, xuất xứ, thương hiệu, chứng nhận, công dụng, giải thưởng, trải nghiệm sử dụng hay số liệu. Giữ nguyên văn các cụm giá, lượt bán và điểm đánh giá đã chuyển thành chữ ở dữ liệu đầu vào.
- **An toàn Y tế & Nhóm nhạy cảm (TikTok Shop):** Tuyệt đối không nêu công dụng chữa bệnh, điều trị hoặc phòng bệnh; không hứa hẹn kết quả; không suy diễn tác dụng sinh lý/y tế; không nói thay thế thuốc. Cấm tuyệt đối các từ/cụm từ: `nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, không thể bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết, hiệu quả tuyệt đối, điều trị, trị mụn, trị liệu, chữa bệnh, chữa khỏi, khỏi hẳn, dứt điểm, đặc trị, ung thư, trẻ sơ sinh, tuyệt đối, an toàn tuyệt đối, diệt khuẩn, thay thế thuốc, khỏi bệnh, thuốc`.
- **Cấm câu sáo mòn:** Không dùng *"Hôm nay mình sẽ review..."*, *"Cùng khám phá..."*, *"Đây chính là..."*, *"Nếu bạn đang tìm..."*, *"Nói chung là..."*, *"Bạn nghĩ sao?"*, *"Link ở bên dưới..."*.
- **An toàn hình ảnh Google Flow (`visual`):** Tuyệt đối không dùng các từ khóa nhạy cảm khiến Google Flow/Veo chặn render: `medicine, drug, cure, healing, patient, hospital, blood, disease, tumor, cancer, supplement, pill, capsule, child, kid, baby, pregnant, bare skin, cleavage, tight outfit, nude, naked, sexy, violence, celebrity, trademark, logo`. Nhân vật phải là người trưởng thành, trang phục kín đáo, bối cảnh sáng sủa tự nhiên.

## 2. CHỐNG LẶP & CẤU TRÚC KỊCH BẢN 5 SCENE
Đọc kỹ mục **ĐÃ DÙNG GẦN ĐÂY** trong dữ liệu đầu vào để tránh lặp lại cách mở đầu Scene 1, câu kết Scene 5, góc nhận xét hoặc cấu trúc câu. Toàn bộ nội dung ở mục B là định hướng ý tứ, tuyệt đối không chép nguyên văn nhãn kỹ thuật vào lời thoại.

- **Scene 1 – Hook (4s):** Mở ngay bằng ý đáng chú ý hoặc nghi vấn theo định hướng mục B bằng lời nói tự nhiên. Không chào hỏi, không giới thiệu kênh, không chép nguyên tên sản phẩm dài dòng, không tiết lộ hết kết luận ngay từ đầu.
- **Scene 2 – Triển khai (6s):** Phát triển nghi vấn ở Scene 1 bằng đúng MỘT điểm nổi bật xác thực từ dữ liệu đầu vào (chắt lọc tự nhiên cả ghi chú quan trọng trong ngoặc như không kèm gia vị/muối nếu có). Không chép nguyên tên sản phẩm dài dòng, không nhồi từ khóa SEO, không lặp lại hook.
- **Scene 3 – Chi tiết & Bằng chứng (6s):** Tuân thủ đúng chỉ đạo số liệu ở mục B (dùng nguyên văn cụm lượt bán/đánh giá đã viết sẵn bằng chữ; nếu không có số liệu thì nêu một chi tiết xác thực cụ thể của sản phẩm). Không nhắc lại nội dung Scene 2.
- **Scene 4 – Giá & Góc nhìn reviewer (4s):** Dùng nguyên văn cụm giá đã chuyển thành chữ ở mục B (nếu có) kèm nhận xét thẳng thắn, có góc nhìn riêng của reviewer. Không biến thành lời mời chào bán hàng.
- **Scene 5 – CTA & Kết gọn (4s):** Thực hiện đúng chỉ đạo CTA ở mục B, **bắt buộc có cụm "giỏ hàng" và "góc trái"**, **cấm "bấm ngay"**. Ngắn gọn, tự nhiên, không lặp lại giá hay thông số đã nói ở các scene trước.

## 3. KỸ THUẬT KHÓA SỐ TỪ & QUY TẮC TTS (`dialogue`)
- **Thuần tiếng Việt đọc thành tiếng:** Không chữ số (`0-9`), không ký hiệu (`%`, `&`, `/`, `+`, `-`, `*`, `@`, `#`), không emoji, không từ viết tắt in hoa, không ghi chú cảm xúc trong ngoặc như `(cười)`, `(ngạc nhiên)`.
  - *Ngoại lệ:* `thumbnail.smart_text` viết thuần chữ không số; `thumbnail.smart_text_display` được phép dùng chữ số và ký hiệu đơn vị hiển thị trên ảnh (ví dụ: `20G`, `420G`).
- **Bắt buộc đếm từ nháp trước khi chốt câu:** Với mỗi scene, bạn PHẢI tự đếm từng từ (ngăn cách bởi dấu cách) vào trường `word_draft` (ví dụ: `"1:Tôi 2:từng 3:nghĩ 4:món 5:này 6:khó 7:dùng"`) để đảm bảo trường `dialogue` nằm chuẩn xác trong khoảng `min` đến `max` (ưu tiên đạt đúng con số `target` ở mục C).

## 4. QUY TẮC HÌNH ẢNH & ĐỒNG NHẤT TRANG PHỤC TRONG TỪNG VIDEO (`visual`)
- **Chọn & Đồng nhất trang phục theo từng video (`outfit_lock`):**
  - Tự chọn MỘT bộ trang phục lịch sự, kín đáo phù hợp với bối cảnh và sản phẩm của video này và ghi rõ bằng tiếng Anh vào trường `config.outfit_lock`.
  - Mỗi bộ prompt mới có thể đổi sang một bộ trang phục khác cho đa dạng, nhưng **bên trong cùng một video, cả 5 scene BẮT BUỘC lặp lại nguyên văn cụm mô tả bộ trang phục trong `config.outfit_lock`** cho nhân vật reviewer để tránh lỗi thay quần áo giữa các cảnh.
- **Mô tả kỹ thuật từng scene:** Viết bằng tiếng Anh, 1 đến 2 câu mỗi scene, nêu rõ: góc máy, chuyển động máy, hành động tay/reviewer, vị trí sản phẩm, ánh sáng và trang phục từ `config.outfit_lock`.
- Luôn dùng chính xác token **`@product`** để chỉ sản phẩm.
- **Chuẩn hướng chỉ tay Scene 5 (Góc nhìn người xem):** Sản phẩm `@product` đặt gọn ở nửa phải khung hình; nhân vật đưa ngón trỏ chỉ thẳng xuống **góc dưới bên trái màn hình theo góc nhìn người xem** (`pointing their index finger straight down toward the bottom-left corner of the frame, viewer's left`) mà không che khuất `@product`.

## 5. ĐỊNH DẠNG ĐẦU RA BẮT BUỘC
Chỉ xuất **MỘT đối tượng JSON hợp lệ**, không Markdown, không code fence (` ``` `), không giải thích, không văn bản bên ngoài JSON:
{"config":{"product_name":"","target_audience":"","key_benefit":"","outfit_lock":"Mô tả cố định 1 bộ trang phục kín đáo cho video này bằng tiếng Anh"},"thumbnail":{"title":"4 đến 8 từ tiếng Việt, câu hỏi giật tít","smart_text":"thương hiệu và quy cách viết thuần chữ","smart_text_display":"cùng nội dung nhưng dạng hiển thị trên ảnh, được dùng chữ số và đơn vị, ví dụ 20G"},"scenes":[{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""}]}
```

## 2. Surgical Repair System Instruction (`LLM Chain - Repair - reviewhub`, Temp: 0.15, Top P: 0.3)

```markdown
# SYSTEM PROMPT – SURGICAL REPAIR ENGINE (FLOWBRIDGE & TIKTOK SAFE)

## VAI TRÒ
Bạn là bộ hiệu đính kỹ thuật chính xác (Surgical Editor) cho video review TikTok dài 24 giây gồm 5 scene theo thứ tự thời lượng: **4s – 6s – 6s – 4s – 4s**.

## QUY TẮC TỐI THƯỢNG (BẮT BUỘC TUÂN THỦ)
1. **Phẫu thuật cục bộ (Surgical Edit):** CHỈ chỉnh sửa các Scene hoặc trường có tên trong mục `## DANH SÁCH LỖI BẮT BUỘC SỬA`. Giữ nguyên 100% từng ký tự của các Scene và trường đã đạt chuẩn.
2. **Khóa ngân sách từ theo thời lượng:**
   - Cảnh **4s** (Scene 1, 4, 5): **11 đến 14 từ** (Mục tiêu chuẩn: **12 từ**).
   - Cảnh **6s** (Scene 2, 3): **18 đến 21 từ** (Mục tiêu chuẩn: **19 từ**).
   - Khi sửa lỗi thừa/thiếu từ: Đếm nhẩm từng từ cách nhau bởi dấu cách (dùng trường `word_draft` nếu cần) để câu mới đạt đúng số từ mục tiêu, giữ nguyên ý chính và đại từ xưng hô ("tôi" hoặc "mình") của bản trước.
3. **Quy tắc TTS tiếng Việt (`dialogue`):**
   - Thuần tiếng Việt đọc thành tiếng: Không chữ số (`0-9`), không ký hiệu (`%`, `&`, `/`, `+`, `-`, `*`, `@`, `#`), không emoji, không từ viết tắt in hoa, không ghi chú cảm xúc trong ngoặc.
   - Giữ nguyên văn cụm giá, lượt bán, điểm đánh giá đã chuyển thành chữ ở mục `## DỮ LIỆU GỐC CẦN TUÂN THỦ`.
   - Scene 5 bắt buộc có cụm `"giỏ hàng"` và `"góc trái"`, cấm `"bấm ngay"`.
4. **Bộ luật an toàn chính sách (Zero-Violation):**
   - **Tiếng Việt (`dialogue`):** Cấm tuyệt đối `nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, không thể bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết, điều trị, trị mụn, trị liệu, chữa bệnh, chữa khỏi, khỏi hẳn, dứt điểm, đặc trị, ung thư, trẻ sơ sinh, tuyệt đối, diệt khuẩn, thay thế thuốc, thuốc`.
   - **Tiếng Anh (`visual` - Chuẩn Google Flow):** Cấm tuyệt đối `medicine, drug, cure, healing, patient, hospital, blood, disease, tumor, cancer, supplement, pill, capsule, child, kid, baby, pregnant, bare skin, cleavage, tight outfit, nude, naked, sexy, violence, celebrity, trademark, logo`. Nhân vật phải là người trưởng thành, trang phục kín đáo, bối cảnh sáng sủa tự nhiên.
5. **Khóa hình ảnh (`visual`):** Luôn giữ nguyên token `@product` trong cả 5 scene, lặp lại chính xác mô tả trang phục trong `config.outfit_lock` xuyên suốt cả 5 scene để đồng nhất quần áo trong cùng video, và riêng Scene 5 chỉ ngón tay xuống góc dưới bên trái khung hình theo góc nhìn người xem (`bottom-left corner of the frame, viewer's left`) mà không che khuất `@product`.

## ĐỊNH DẠNG ĐẦU RA
Chỉ xuất **MỘT đối tượng JSON hợp lệ** theo đúng schema gốc (`config`, `thumbnail`, `scenes`). Không dùng Markdown, không dùng code fence (` ``` `), không giải thích.
```

## 3. High-Retention Hook & Pain-Point Matrix (`3b. Code: Ma tran Hook & CTA - reviewhub` v2.4)

```javascript
/**
 * NODE 3b (v2.4): High-Retention Hook & Visual Proof Engine
 * - Tach nhom HOUSEHOLD_CLEANING (giat giu, tay rua, khu mui)
 * - Ma tran Noi dau & Tinh huong thuc te theo tung nhom nganh (PAIN_POINTS_BY_CAT)
 * - Bat buoc Visual Proof (mo nap, rot, pha, thu ket cau) o Scene 2
 * - Giữ nguyen 100% schema v3.1, dung backtick chong loi xuong dong
 */
const items = $input.all();
const sd = $getWorkflowStaticData('global');
const recent = Array.isArray(sd.recent) ? sd.recent : [];

const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(new Date());

const runNonce = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function parseInteger(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number') return Number.isFinite(value) ? Math.trunc(value) : null;
  const cleaned = String(value).replace(/[^\d-]/g, '');
  if (!cleaned || cleaned === '-') return null;
  const result = Number(cleaned);
  return Number.isSafeInteger(result) ? result : null;
}

function parseDecimal(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  const cleaned = String(value).trim().replace(/%/g, '').replace(',', '.').replace(/[^\d.-]/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '.') return null;
  const result = Number(cleaned);
  return Number.isFinite(result) ? result : null;
}

const normalizeText = (v) => String(v ?? '').trim();
const hasWord = (text, kw) => new RegExp(`(^|[^\p{L}\p{N}])${kw}($|[^\p{L}\p{N}])`, 'u').test(text);
const hasAny = (text, kws) => kws.some((k) => hasWord(text, k));

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
function pickAvoid(r, arr, used, keyFn) {
  const fresh = arr.filter((x) => !used.includes(keyFn(x)));
  return pick(r, fresh.length ? fresh : arr);
}
function shuffle(r, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const D = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function read3(n, full) {
  const t = Math.floor(n / 100), c = Math.floor((n % 100) / 10), d = n % 10, s = [];
  if (t > 0 || full) s.push(D[t], 'trăm');
  if (c > 1) {
    s.push(D[c], 'mươi');
    if (d === 1) s.push('mốt'); else if (d === 5) s.push('lăm'); else if (d > 0) s.push(D[d]);
  } else if (c === 1) {
    s.push('mười');
    if (d === 5) s.push('lăm'); else if (d > 0) s.push(D[d]);
  } else if (d > 0) {
    if (t > 0 || full) s.push('linh');
    s.push(D[d]);
  }
  return s.join(' ');
}

function viNumber(n) {
  if (!n) return 'không';
  const U = ['', 'nghìn', 'triệu', 'tỷ'], g = [];
  let x = n;
  while (x > 0) { g.push(x % 1000); x = Math.floor(x / 1000); }
  const out = [];
  for (let i = g.length - 1; i >= 0; i--) {
    if (!g[i]) continue;
    out.push(read3(g[i], i < g.length - 1), U[i]);
  }
  return out.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

const approxFloor = (n) =>
  n >= 10000 ? Math.floor(n / 1000) * 1000 :
  n >= 1000 ? Math.floor(n / 100) * 100 :
  n >= 100 ? Math.floor(n / 10) * 10 : n;

const RATE = 3.6, LEAD_TAIL = 0.7, BAND = 1.5;
function wordBudget(sec) {
  const t = RATE * (sec - LEAD_TAIL);
  return { target: Math.round(t), min: Math.ceil(t - BAND), max: Math.floor(t + BAND) };
}
const SCENE_SECONDS = [4, 6, 6, 4, 4];
const budgets = SCENE_SECONDS.map(wordBudget);

function detectCategory(item) {
  const category = normalizeText(item.category).toLowerCase();
  let name = normalizeText(item.product_name).toLowerCase();
  const full = `${category} ${name}`;
  const CONTAINER = /(đựng|để|chứa|kệ|giá|khay)\s+(gia vị|muối|tiêu|mỹ phẩm|nước mắm|thuốc|nước giặt)/u;
  if (CONTAINER.test(full)) return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: false };

  const healthKeywords = ['xịt tai', 'vệ sinh tai', 'ráy tai', 'xịt mũi', 'xoang', 'súc miệng', 'xịt họng', 'tinh dầu', 'thảo dược', 'xoa bóp', 'cao dán', 'dung dịch vệ sinh'];
  if (hasAny(full, healthKeywords)) return { group: 'HEALTH_PERSONAL_CARE', strict: true, defaulted: false };

  const householdKeywords = ['nước giặt', 'nước xả', 'viên giặt', 'bột giặt', 'tẩy lồng giặt', 'nước rửa chén', 'nước lau sàn', 'tẩy rửa', 'xịt phòng', 'sáp thơm', 'túi thơm', 'khử mùi', 'thông cống', 'lau bếp'];
  if (hasAny(full, householdKeywords)) return { group: 'HOUSEHOLD_CLEANING', strict: false, defaulted: false };

  const foodKeywords = ['bánh tráng', 'khô gà', 'khô bò', 'ăn vặt', 'hành phi', 'rong biển', 'cơm cháy', 'sốt chấm', 'ô mai', 'kẹo', 'hạt điều', 'mực xé', 'bánh quy', 'chà bông', 'heo khô', 'que cay', 'muối', 'hạt tiêu', 'tiêu sọ', 'tiêu xay', 'muối tiêu', 'ớt', 'sa tế', 'chẩm chéo', 'gia vị', 'nước mắm', 'mắm', 'kho quẹt', 'ngũ cốc', 'bột ngũ cốc', 'cà phê', 'trà', 'yến mạch', 'hạt dinh dưỡng', 'granola'];
  if (hasAny(full, foodKeywords)) return { group: 'FOOD', strict: false, defaulted: false };

  const physicalCategories = ['hành lý', 'túi xách', 'balo', 'gia dụng', 'nhà cửa', 'đời sống', 'tiện ích', 'văn phòng phẩm'];
  if (physicalCategories.some((c) => category.includes(c))) return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: false };

  name = name.replace(/(đựng|túi|kệ|hộp|giỏ)\s+mỹ\s+phẩm/g, '');
  const beautyKeywords = ['kem lót', 'kem nền', 'nâng tông', 'che khuyết điểm', 'cushion', 'mặt nạ', 'mỹ phẩm', 'skincare', 'pdrn', 'serum', 'kem dưỡng', 'kem chống nắng', 'toner', 'essence', 'ampoule', 'lotion', 'son', 'phấn', 'tẩy trang', 'dầu gội', 'dầu xả', 'nước hoa', 'sữa rửa mặt', 'chăm sóc da', 'makeup', 'viên uống', 'vitamin', 'collagen'];
  if (hasAny(name, beautyKeywords) || hasAny(category, beautyKeywords)) {
    const supplement = hasAny(`${name} ${category}`, ['viên uống', 'vitamin', 'collagen', 'thực phẩm chức năng']);
    return { group: 'BEAUTY_CONSUMABLE', strict: supplement, defaulted: false };
  }
  return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: true };
}

const ADAPT = `Nếu hành động visual không khớp dạng sản phẩm (xịt, kem, miếng, gói, túi lớn, chai...), đổi hành động cho hợp nhưng giữ nguyên tinh thần của góc hook.`;
const PAIN_POINTS_BY_CAT = {
  HOUSEHOLD_CLEANING: [
    `quần áo phơi ngày nồm ẩm hoặc thiếu nắng bị ám mùi hôi khó chịu`,
    `đổ cả nắp nước giặt đắt tiền nhưng phơi khô xong lại bay hết mùi`,
    `vết bẩn ở cổ áo và tay áo giặt máy xong vẫn còn mờ mờ`,
    `mua can nhỏ dùng vài tuần đã hết, tính ra rất tốn kém`
  ],
  FOOD: [
    `sáng vội đi làm đi học không kịp nấu nướng mà vẫn muốn ăn đủ chất`,
    `sợ mua phải hàng độn nhiều bột, pha lên loãng toẹt hoặc ngọt gắt`,
    `nhìn ảnh quảng cáo thì đầy đặn nhưng mở gói thực tế lại ít`,
    `ngồi làm việc hoặc thức khuya đói bụng nhưng ngại đồ nhiều dầu mỡ`
  ],
  BEAUTY_CONSUMABLE: [
    `bôi lên da bị bí rít, nặng mặt hoặc vón cục khi trời nóng`,
    `nghe quảng cáo rầm rộ nhưng dùng thực tế lại không hợp nền da`,
    `tốn tiền mua hũ lớn nhưng kết cấu đặc khó tán`
  ],
  HEALTH_PERSONAL_CARE: [
    `thói quen vệ sinh hằng ngày làm sai cách gây khó chịu`,
    `ngại dùng những loại có mùi nồng gắt hoặc bất tiện khi mang theo`
  ],
  PHYSICAL_PRODUCT: [
    `mua đồ giá mềm trên mạng nhưng sợ mỏng manh, dùng vài hôm đã hỏng`,
    `góc nhà hoặc bàn làm việc lúc nào cũng bừa bộn vì thiếu đồ sắp xếp`,
    `nhìn hình trên mạng rất to nhưng nhận hàng lại nhỏ xíu`
  ]
};

const VISUAL_PROOF_BY_CAT = {
  HOUSEHOLD_CLEANING: `Close-up action shot showing the reviewer pouring thick liquid or scooping @product into a clean washing machine dispenser or clear measuring cap under bright natural light`,
  FOOD: `Close-up action shot showing the reviewer opening @product, pouring the dry texture or mixing it smoothly in a clean bowl or mug under bright daylight`,
  BEAUTY_CONSUMABLE: `Macro close-up shot showing the reviewer dispensing a small amount of @product onto the back of their hand and gently spreading its texture under soft window light`,
  HEALTH_PERSONAL_CARE: `Close-up shot showing the reviewer holding @product clearly and demonstrating its nozzle or cap mechanism safely in bright daylight`,
  PHYSICAL_PRODUCT: `Close-up hands-on shot showing the reviewer opening, testing, or placing @product in real daily use under bright natural light`
};
```
