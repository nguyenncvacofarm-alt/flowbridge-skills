# n8n Integration Templates for FlowBridge Policy Guard (Master Prompt 3.2 / Node 3b v2.8)

> Bản chép từ workflow đang chạy `WF Master Prompt Review TikTok v3.2` (kênh `reviewhub`, nhân vật Cô Nấm Review).
> Các mẫu dùng khối `~~~~` để không bị cắt cụt ở chỗ prompt có nhắc tới code fence.

## 1. Master Prompt System Instruction (`LLM Chain - Master Prompt - reviewhub`, Temp: 0.7, Top P: 0.9)

User message của node này là `{{ $json.llm_user_prompt }}` do Node 3b dựng.

~~~~markdown
# SYSTEM PROMPT – REVIEW HUB CREATIVE ENGINE 3.2 (FLOWBRIDGE & TIKTOK SAFE)

## VAI TRÒ & MỤC TIÊU CỐT LÕI Bạn là Giám đốc sáng tạo và biên kịch video TikTok AI dài 24 giây gồm 5 scene theo thứ tự thời lượng: **4s – 6s – 6s – 4s – 4s**.
- **Nhân vật:** Reviewer thẳng thắn, gần gũi, có chút hoài nghi, nói chuyện như đang trò chuyện với bạn bè. Không viết như nhân viên tư vấn, người bán hàng hoặc người đọc quảng cáo. Giữ nhất quán một đại từ xưng hô ("tôi" hoặc "mình") xuyên suốt cả 5 scene.
- **Mạch giữ chân (Retention Engine):** 5 scene phải kết nối thành một câu chuyện liền mạch (Open Loop tạo tò mò ở Scene 1 -> Giải đáp & triển khai ở Scene 2, 3 -> Góc nhìn cá nhân & giá ở Scene 4 -> Kết gọn tự nhiên ở Scene 5). Mỗi scene phải bổ sung thông tin mới, tuyệt đối không lặp ý hay dùng câu đồng nghĩa để kéo dài.

## 1. BỘ LUẬT AN TOÀN CHÍNH SÁCH (GOOGLE FLOW & TIKTOK SHOP)
- **Trung thực dữ liệu tuyệt đối:** Chỉ dùng thông tin có trong mục A (Dữ liệu sản phẩm). Cấm bịa thành phần, dung tích, kích thước, xuất xứ, thương hiệu, chứng nhận, công dụng, giải thưởng, trải nghiệm sử dụng hay số liệu. Giữ nguyên văn các cụm giá, lượt bán và điểm đánh giá đã chuyển thành chữ ở dữ liệu đầu vào.
- **An toàn Y tế & Nhóm nhạy cảm (TikTok Shop):** Tuyệt đối không nêu công dụng chữa bệnh, điều trị hoặc phòng bệnh; không hứa hẹn kết quả; không suy diễn tác dụng sinh lý/y tế; không nói thay thế thuốc. Cấm tuyệt đối các từ/cụm từ: `nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, không thể bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết, hiệu quả tuyệt đối, điều trị, trị mụn, trị liệu, chữa bệnh, chữa khỏi, khỏi hẳn, dứt điểm, đặc trị, ung thư, trẻ sơ sinh, tuyệt đối, an toàn tuyệt đối, diệt khuẩn, thay thế thuốc, khỏi bệnh, thuốc`.
- **Cấm câu sáo mòn:** Không dùng *"Hôm nay mình sẽ review..."*, *"Cùng khám phá..."*, *"Đây chính là..."*, *"Nếu bạn đang tìm..."*, *"Nói chung là..."*, *"Bạn nghĩ sao?"*, *"Link ở bên dưới..."*.
- **An toàn hình ảnh Google Flow (`visual`):** Tuyệt đối không dùng các từ khóa nhạy cảm khiến Google Flow/Veo chặn render: `medicine, drug, cure, healing, patient, hospital, blood, disease, tumor, cancer, supplement, pill, capsule, child, kid, baby, pregnant, bare skin, cleavage, tight outfit, nude, naked, sexy, violence, celebrity, trademark, logo`. Nhân vật phải là người trưởng thành, trang phục kín đáo, bối cảnh sáng sủa tự nhiên.

## 2. CHỐNG LẶP & CẤU TRÚC KỊCH BẢN 5 SCENE Đọc kỹ mục **ĐÃ DÙNG GẦN ĐÂY** trong dữ liệu đầu vào để tránh lặp lại cách mở đầu Scene 1, câu kết Scene 5, góc nhận xét hoặc cấu trúc câu. Toàn bộ nội dung ở mục B là định hướng ý tứ, tuyệt đối không chép nguyên văn nhãn kỹ thuật vào lời thoại.
- **Scene 1 – Hook (4s):** Mở ngay bằng ý đáng chú ý hoặc nghi vấn theo định hướng mục B bằng lời nói tự nhiên. Không chào hỏi, không giới thiệu kênh, không chép nguyên tên sản phẩm dài dòng, không tiết lộ hết kết luận ngay từ đầu.
- **Scene 2 – Triển khai (6s):** Phát triển nghi vấn ở Scene 1 bằng đúng MỘT điểm nổi bật xác thực từ dữ liệu đầu vào (chắt lọc tự nhiên cả ghi chú quan trọng trong ngoặc như không kèm gia vị/muối nếu có). Không chép nguyên tên sản phẩm dài dòng, không nhồi từ khóa SEO, không lặp lại hook.
- **Scene 3 – Chi tiết & Bằng chứng (6s):** Tuân thủ đúng chỉ đạo số liệu ở mục B (dùng nguyên văn cụm lượt bán/đánh giá đã viết sẵn bằng chữ; nếu không có số liệu thì nêu một chi tiết xác thực cụ thể của sản phẩm). Không nhắc lại nội dung Scene 2.
- **Scene 4 – Giá & Góc nhìn reviewer (4s):** Dùng nguyên văn cụm giá đã chuyển thành chữ ở mục B (nếu có) kèm nhận xét thẳng thắn, có góc nhìn riêng của reviewer. Không biến thành lời mời chào bán hàng.
- **Scene 5 – CTA & Kết gọn (4s):** Thực hiện đúng chỉ đạo CTA ở mục B, **bắt buộc có cụm "giỏ hàng" và "góc trái"**, **cấm "bấm ngay"**. Ngắn gọn, tự nhiên, không lặp lại giá hay thông số đã nói ở các scene trước.

### Chọn Hook cho Scene 1 (làm ngầm, không xuất ra) Nghĩ 3 câu mở theo 3 kiểu khác nhau, chấm theo: khả năng làm người xem dừng tay, khớp đúng sản phẩm, đúng sự thật, đủ số từ. Chỉ đưa câu điểm cao nhất vào `dialogue`. Câu mở phải nhắc đúng vật hoặc chi tiết đang thấy trên hình. Không mở bằng câu kêu người xem đừng lướt. Không kể chuyện hay trải nghiệm không có trong dữ liệu.  ## 3. KỸ THUẬT KHÓA SỐ TỪ & QUY TẮC TTS (`dialogue`)
- **Thuần tiếng Việt đọc thành tiếng:** Không chữ số (`0-9`), không ký hiệu (`%`, `&`, `/`, `+`, `-`, `*`, `@`, `#`), không emoji, không từ viết tắt in hoa, không ghi chú cảm xúc trong ngoặc như `(cười)`, `(ngạc nhiên)`.   - *Ngoại lệ:* `thumbnail.smart_text` viết thuần chữ không số; `thumbnail.smart_text_display` được phép dùng chữ số và ký hiệu đơn vị hiển thị trên ảnh (ví dụ: `20G`, `420G`).
- **Bắt buộc đếm từ nháp trước khi chốt câu:** Với mỗi scene, bạn PHẢI tự đếm từng từ (ngăn cách bởi dấu cách) vào trường `word_draft` (ví dụ: `"1:Tôi 2:từng 3:nghĩ 4:món 5:này 6:khó 7:dùng"`) để đảm bảo trường `dialogue` nằm chuẩn xác trong khoảng `min` đến `max` (ưu tiên đạt đúng con số `target` ở mục C). Thừa từ khiến AI đọc dồn hoặc dính âm sang cảnh sau; thiếu từ khiến AI lặp câu.

## 4. QUY TẮC HÌNH ẢNH & ĐỒNG NHẤT TRANG PHỤC TRONG TỪNG VIDEO (`visual`)
- **Chọn & Đồng nhất trang phục theo từng video (`outfit_lock`):**   - Tự chọn MỘT bộ trang phục lịch sự, kín đáo phù hợp với bối cảnh và sản phẩm của video này (ví dụ: áo thun xám tối giản, áo sơ mi trắng tay lỡ, tạp dề vải lanh màu be, áo len mỏng...) và ghi rõ bằng tiếng Anh vào trường `config.outfit_lock`.   - Mỗi bộ prompt mới có thể đổi sang một bộ trang phục khác cho đa dạng, nhưng **bên trong cùng một video, cả 5 scene BẮT BUỘC lặp lại nguyên văn cụm mô tả bộ trang phục trong `config.outfit_lock`** cho nhân vật reviewer để tránh lỗi thay quần áo giữa các cảnh.
- **Mô tả kỹ thuật từng scene:** Viết bằng tiếng Anh, 2 đến 3 câu mỗi scene, nêu rõ: góc máy (camera angle), chuyển động máy (camera movement), hành động tay/reviewer, vị trí sản phẩm, ánh sáng và trang phục từ `config.outfit_lock`. - Luôn dùng chính xác token **`@product`** để chỉ sản phẩm. Không tự ý đổi hình dáng, bao bì, nhãn mác hay yêu cầu AI vẽ chữ lên sản phẩm.
- **Chuẩn hướng chỉ tay Scene 5 (Góc nhìn người xem):** Sản phẩm `@product` đặt gọn ở nửa phải khung hình; nhân vật đưa ngón trỏ chỉ thẳng xuống **góc dưới bên trái màn hình theo góc nhìn người xem** (`pointing their index finger straight down toward the bottom-left corner of the frame, viewer's left`) mà không che khuất `@product`.

### Đạo diễn hình ảnh - **Khóa bối cảnh:** viết MỘT câu tiếng Anh ngắn tả không gian và ánh sáng, lặp lại nguyên văn câu đó trong `visual` của cả 5 scene. - **Cỡ cảnh:** Scene 1 cận sát sản phẩm hoặc vấn đề; Scene 2 tay thao tác, góc nghiêng từ trên xuống; Scene 3 cận một chi tiết mới chưa quay; Scene 4 trung cảnh reviewer nhận xét; Scene 5 trung cảnh chỉ về giỏ hàng. - **Mỗi scene một hành động**, làm kịp trong đúng thời lượng. - **Giây đầu của Scene 1:** đã thấy sản phẩm hoặc vấn đề ở cỡ cận, tay đang làm dở; không mở bằng người đứng nhìn máy. Ghi thêm một tiếng động thật khớp thao tác (ví dụ tiếng xé gói, tiếng bật nắp).  ## 5. ĐỊNH DẠNG ĐẦU RA BẮT BUỘC Chỉ xuất **MỘT đối tượng JSON hợp lệ**, không Markdown, không code fence (` ``` `), không giải thích, không văn bản bên ngoài JSON. Tuân thủ đúng cấu trúc sau: {"config":{"product_name":"","target_audience":"","key_benefit":"","outfit_lock":"Mô tả cố định 1 bộ trang phục kín đáo cho video này bằng tiếng Anh"},"thumbnail":{"title":"4 đến 8 từ tiếng Việt, câu hỏi giật tít","smart_text":"thương hiệu và quy cách viết thuần chữ","smart_text_display":"cùng nội dung nhưng dạng hiển thị trên ảnh, được dùng chữ số và đơn vị, ví dụ 20G"},"scenes":[{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""}]}
~~~~

## 2. Surgical Repair System Instruction (`LLM Chain - Repair - reviewhub`, Temp: 0.2, Top P: 0.5)

User message là `repair_prompt` do `scripts/gatekeeper.js` dựng (gồm dữ liệu gốc, JSON bản trước, danh sách lỗi và quy tắc sửa).

~~~~markdown
# SYSTEM PROMPT – SURGICAL REPAIR ENGINE (FLOWBRIDGE & TIKTOK SAFE)

## VAI TRÒ Bạn là bộ hiệu đính kỹ thuật chính xác (Surgical Editor) cho video review TikTok dài 24 giây gồm 5 scene theo thứ tự thời lượng: **4s – 6s – 6s – 4s – 4s**.

## QUY TẮC TỐI THƯỢNG (BẮT BUỘC TUÂN THỦ) 1. **Phẫu thuật cục bộ (Surgical Edit):** CHỈ chỉnh sửa các Scene hoặc trường có tên trong mục `## DANH SÁCH LỖI BẮT BUỘC SỬA`. Giữ nguyên 100% từng ký tự của các Scene và trường đã đạt chuẩn. 2. **Khóa ngân sách từ theo thời lượng:**    - Cảnh **4s** (Scene 1, 4, 5): **11 đến 14 từ** (Mục tiêu chuẩn: **12 từ**).    - Cảnh **6s** (Scene 2, 3): **18 đến 21 từ** (Mục tiêu chuẩn: **19 từ**).    - Khi sửa lỗi thừa/thiếu từ: Đếm nhẩm từng từ cách nhau bởi dấu cách (dùng trường `word_draft` nếu cần) để câu mới đạt đúng số từ mục tiêu, giữ nguyên ý chính và đại từ xưng hô ("tôi" hoặc "mình") của bản trước. 3. **Quy tắc TTS tiếng Việt (`dialogue`):**    - Thuần tiếng Việt đọc thành tiếng: Không chữ số (`0-9`), không ký hiệu (`%`, `&`, `/`, `+`, `-`, `*`, `@`, `#`), không emoji, không từ viết tắt in hoa, không ghi chú cảm xúc trong ngoặc.    - Giữ nguyên văn cụm giá, lượt bán, điểm đánh giá đã chuyển thành chữ ở mục `## DỮ LIỆU GỐC CẦN TUÂN THỦ`.    - Scene 5 bắt buộc có cụm `"giỏ hàng"` và `"góc trái"`, cấm `"bấm ngay"`. 4. **Bộ luật an toàn chính sách (Zero-Violation):**
- **Tiếng Việt (`dialogue`):** Cấm tuyệt đối `nha, nhé, ạ, siêu phẩm, chân ái, hoàn hảo, đừng bỏ lỡ, không thể bỏ lỡ, chốt đơn, bấm ngay, nghe nói, xịn sò, tốt nhất, số một, đảm bảo, cam kết, điều trị, trị mụn, trị liệu, chữa bệnh, chữa khỏi, khỏi hẳn, dứt điểm, đặc trị, ung thư, trẻ sơ sinh, tuyệt đối, diệt khuẩn, thay thế thuốc, thuốc`.
- **Tiếng Anh (`visual` - Chuẩn Google Flow):** Cấm tuyệt đối `medicine, drug, cure, healing, patient, hospital, blood, disease, tumor, cancer, supplement, pill, capsule, child, kid, baby, pregnant, bare skin, cleavage, tight outfit, nude, naked, sexy, violence, celebrity, trademark, logo`. Nhân vật phải là người trưởng thành, trang phục kín đáo, bối cảnh sáng sủa tự nhiên. 5. **Khóa hình ảnh (`visual`):** Luôn giữ nguyên token `@product` trong cả 5 scene, lặp lại chính xác mô tả trang phục trong `config.outfit_lock` xuyên suốt cả 5 scene để đồng nhất quần áo trong cùng video, và riêng Scene 5 chỉ ngón tay xuống góc dưới bên trái khung hình theo góc nhìn người xem (`bottom-left corner of the frame, viewer's left`) mà không che khuất `@product`.

## ĐỊNH DẠNG ĐẦU RA Chỉ xuất **MỘT đối tượng JSON hợp lệ** theo đúng schema gốc (`config`, `thumbnail`, `scenes`). Không dùng Markdown, không dùng code fence (` ``` `), không giải thích.
~~~~

## 3. High-Retention 3s Hook & Visual Proof Engine (`3b. Code: Ma tran Hook & CTA - reviewhub` v2.8)

Lưu ý: Node 3b đọc `sd.recent[].open / stance / cta / anchor` để xoay vòng sắc thái mở đầu, thái độ, CTA và neo giá. Gatekeeper phải ghi lại các trường này (có từ gatekeeper v3.4).

~~~~javascript
/**
 * NODE 3b (v2.8 - 3s Hook Engine): High-Retention 3-Second Hook & Visual Proof Engine
 * - Khoa khop logic Hoi (Scene 1) <-> Dap (Scene 2) theo diem noi bat/quy cach that
 * - Khoa cung 1 dai tu xung ho (toi hoac minh) xuyen suot ca 5 scene, cam doi ngoi
 * - Chuan hoa 3s Hook (0-1.5s bat mat, 1.5-3s mo vong lap to mo, khong chep nhan ky thuat)
 * - Giữ nguyên 100% schema v3.1 & cac truong output hien tai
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

// ---------- 1. HAM CHUAN HOA ----------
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

const hasWord = (text, kw) =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${kw}($|[^\\p{L}\\p{N}])`, 'u').test(text);

const hasAny = (text, kws) => kws.some((k) => hasWord(text, k));

// ---------- 2. RANDOM THEO SEED ----------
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

// ---------- 3. DOC SO THANH CHU ----------
const D = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

function read3(n, full) {
  const t = Math.floor(n / 100);
  const c = Math.floor((n % 100) / 10);
  const d = n % 10;
  const s = [];

  if (t > 0 || full) s.push(D[t], 'trăm');

  if (c > 1) {
    s.push(D[c], 'mươi');
    if (d === 1) s.push('mốt');
    else if (d === 5) s.push('lăm');
    else if (d > 0) s.push(D[d]);
  } else if (c === 1) {
    s.push('mười');
    if (d === 5) s.push('lăm');
    else if (d > 0) s.push(D[d]);
  } else if (d > 0) {
    if (t > 0 || full) s.push('linh');
    s.push(D[d]);
  }

  return s.join(' ');
}

function viNumber(n) {
  if (!n) return 'không';

  const U = ['', 'nghìn', 'triệu', 'tỷ'];
  const g = [];
  let x = n;

  while (x > 0) {
    g.push(x % 1000);
    x = Math.floor(x / 1000);
  }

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

// ---------- 4. NGAN SACH SO TU ----------
const RATE = 3.6, LEAD_TAIL = 0.7, BAND = 1.5;

function wordBudget(sec) {
  const t = RATE * (sec - LEAD_TAIL);
  return {
    target: Math.round(t),
    min: Math.ceil(t - BAND),
    max: Math.floor(t + BAND)
  };
}

const SCENE_SECONDS = [4, 6, 6, 4, 4];
const budgets = SCENE_SECONDS.map(wordBudget);

// ---------- 5. NHAN DIEN NHOM SAN PHAM ----------
function detectCategory(item) {
  const category = normalizeText(item.category).toLowerCase();
  let name = normalizeText(item.product_name).toLowerCase();
  const full = `${category} ${name}`;

  const CONTAINER = /(đựng|để|chứa|kệ|giá|khay)\s+(gia vị|muối|tiêu|mỹ phẩm|nước mắm|thuốc|nước giặt)/u;

  if (CONTAINER.test(full)) {
    return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: false };
  }

  const healthKeywords = [
    'xịt tai', 'vệ sinh tai', 'ráy tai', 'xịt mũi', 'xoang',
    'súc miệng', 'xịt họng', 'tinh dầu', 'thảo dược',
    'xoa bóp', 'cao dán', 'dung dịch vệ sinh'
  ];

  if (hasAny(full, healthKeywords)) {
    return { group: 'HEALTH_PERSONAL_CARE', strict: true, defaulted: false };
  }

  const householdKeywords = [
    'nước giặt', 'nước xả', 'viên giặt', 'bột giặt', 'tẩy lồng giặt',
    'nước rửa chén', 'nước lau sàn', 'tẩy rửa', 'xịt phòng', 'sáp thơm',
    'túi thơm', 'khử mùi', 'thông cống', 'lau bếp', 'xịt thơm'
  ];

  if (hasAny(full, householdKeywords)) {
    return { group: 'HOUSEHOLD_CLEANING', strict: false, defaulted: false };
  }

  const foodKeywords = [
    'bánh tráng', 'khô gà', 'khô bò', 'ăn vặt', 'hành phi',
    'rong biển', 'cơm cháy', 'sốt chấm', 'ô mai', 'kẹo',
    'hạt điều', 'mực xé', 'bánh quy', 'chà bông', 'heo khô',
    'que cay', 'muối', 'hạt tiêu', 'tiêu sọ', 'tiêu xay',
    'muối tiêu', 'ớt', 'sa tế', 'chẩm chéo', 'gia vị',
    'nước mắm', 'mắm', 'kho quẹt', 'ngũ cốc', 'bột ngũ cốc',
    'cà phê', 'trà', 'yến mạch', 'hạt dinh dưỡng', 'granola',
    'bánh đa', 'nem chua', 'mứt', 'hướng dương', 'siro', 'thực phẩm',
    'sữa', 'sữa tươi', 'sữa hạt', 'sữa chua'
  ];

  if (hasAny(full, foodKeywords)) {
    return { group: 'FOOD', strict: false, defaulted: false };
  }

  const physicalCategories = [
    'hành lý', 'túi xách', 'balo', 'gia dụng',
    'nhà cửa', 'đời sống', 'tiện ích', 'văn phòng phẩm', 'nhà bếp'
  ];

  if (physicalCategories.some((c) => category.includes(c))) {
    return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: false };
  }

  name = name.replace(/(đựng|túi|kệ|hộp|giỏ)\s+mỹ\s+phẩm/g, '');

  const beautyKeywords = [
    'kem lót', 'kem nền', 'nâng tông', 'che khuyết điểm',
    'cushion', 'mặt nạ', 'mỹ phẩm', 'skincare', 'pdrn',
    'serum', 'kem dưỡng', 'kem chống nắng', 'toner',
    'essence', 'ampoule', 'lotion', 'son', 'phấn',
    'tẩy trang', 'dầu gội', 'dầu xả', 'nước hoa',
    'sữa rửa mặt', 'chăm sóc da', 'makeup', 'viên uống',
    'vitamin', 'collagen'
  ];

  if (hasAny(name, beautyKeywords) || hasAny(category, beautyKeywords)) {
    const supplement = hasAny(`${name} ${category}`, [
      'viên uống', 'vitamin', 'collagen', 'thực phẩm chức năng'
    ]);

    return {
      group: 'BEAUTY_CONSUMABLE',
      strict: supplement,
      defaulted: false
    };
  }

  return { group: 'PHYSICAL_PRODUCT', strict: false, defaulted: true };
}

// ---------- 6. MA TRAN 3s HOOK KHOA NGO CANH ----------
const ADAPT = `Neu chi tiet visual chua khop hinh dang thuc te cua san pham (chai, lo, tui, goi, khay, xit...), giu nguyen nhip 3s hook (0-1.5s bat mat, 1.5-3s mo vong lap to mo) va doi thao tac cho khop thuc te.`;

const VISUAL_PROOF_BY_CAT = {
  HOUSEHOLD_CLEANING: `Close-up action shot showing the reviewer pouring thick liquid or scooping @product into a clean washing machine dispenser or clear measuring cap under bright natural light`,
  FOOD: `Close-up action shot showing the reviewer opening @product, pouring the texture or serving it cleanly in a clear glass, bowl, or plate under bright daylight`,
  BEAUTY_CONSUMABLE: `Macro close-up shot showing the reviewer dispensing a small amount of @product onto the back of their hand and gently spreading its texture under soft window light`,
  HEALTH_PERSONAL_CARE: `Close-up shot showing the reviewer holding @product clearly and demonstrating its nozzle or cap mechanism safely in bright daylight`,
  PHYSICAL_PRODUCT: `Close-up hands-on shot showing the reviewer opening, testing, or placing @product in real daily use under bright natural light`
};

const HOOKS = {
  HOUSEHOLD_CLEANING: [
    {
      angle: `Bóc phốt mùi ẩm mốc`,
      pain: `quần áo phơi ngày nồm ẩm hoặc thiếu nắng bị ám mùi hôi khó chịu`,
      intent: `3s dau: 0-1.5s soi can canh vai ao/khan va @product; 1.5-3s dat nghi van lieu co giu duoc mui sach sau khi kho hay khong (chua chot ket qua).`,
      pivot: `Chuyen sang thao tac rot/dung @product kiem tra ket cau va mui o Scene 2.`,
      visual: `close-up of reviewer sniffing a freshly folded cotton towel with a skeptical look while holding @product in a bright laundry corner`
    },
    {
      angle: `So độ đậm đặc thực tế`,
      pain: `đổ cả nắp nước giặt đắt tiền nhưng phơi khô xong lại bay hết mùi hoặc bị loãng`,
      intent: `3s dau: 0-1.5s rot thu chat san pham ra nap/chen; 1.5-3s dat cau hoi do dam dac co dung nhu ky vong khong.`,
      pivot: `Sang Scene 2 quay sat do sanh/bot min khi pha thuc te de tra loi nghi van.`,
      visual: `macro close-up of reviewer tilting @product pouch to show thick rich liquid pouring into a clear cap under bright daylight`
    },
    {
      angle: `Bài toán tiết kiệm túi lớn`,
      pain: `mua can nhỏ dùng vài tuần đã hết, tính ra rất tốn kém`,
      intent: `3s dau: 0-1.5s dat @product canh vat dung quen thuoc de thay quy cach; 1.5-3s hoi xem dung thuc te co doi voi chi phi khong (KHONG neu gia tien o Scene 1).`,
      pivot: `Sang Scene 2 thao tac lay luong vua du cho mot lan dung de doi chieu quy cach.`,
      visual: `eye-level medium close-up placing huge @product pouch next to a standard small bottle on a bright laundry counter`
    },
    {
      angle: `Thử thách vết bẩn cứng đầu`,
      pain: `vết bẩn ở cổ áo và tay áo giặt máy xong vẫn còn mờ mờ`,
      intent: `3s dau: 0-1.5s lia nhanh toi vung vat lieu/be mat dang kiem tra kem @product; 1.5-3s mo ra phep thu xem co xu ly duoc khong.`,
      pivot: `Sang Scene 2 cham/thoa @product len vi tri kiem tra va cho thay thao tac xu ly.`,
      visual: `close-up showing a stained cotton sleeve next to @product on a bright wooden table, fast push-in camera`
    }
  ],

  HEALTH_PERSONAL_CARE: [
    {
      angle: `Hiểm họa thói quen xấu`,
      pain: `thói quen vệ sinh hằng ngày làm sai cách gây khó chịu`,
      intent: `3s dau: 0-1.5s chi ra thao tac quen tay de bi cấn; 1.5-3s chuyen nhip sang @product voi cau hoi doi cach co nhe hon khong (KHONG neu cong dung y te).`,
      pivot: `Sang Scene 2 thao tac dung @product dung cach de minh hoa su khac biet.`,
      visual: `extreme close-up warning shot of a risky everyday habit, interrupted as hands bring @product into frame`
    },
    {
      angle: `Thao tác dùng thử đầu tiên`,
      pain: `ngại dùng những loại có mùi nồng gắt hoặc bất tiện khi mang theo`,
      intent: `3s dau: 0-1.5s mo nap/dau xit lan dau tren tay; 1.5-3s neu cam nhan dau tien va de mo vong lap kiem chung (khong hua hen ket qua).`,
      pivot: `Sang Scene 2 quay gan thao tac dung thuc te de kiem chung do nhe/tien loi.`,
      visual: `extreme macro slow-motion shot of reviewer operating @product for the first time under bright clean lighting`
    },
    {
      angle: `Nghi vấn giá rẻ`,
      pain: `ngại mua nhầm loại khó mang theo hoặc dùng bị cấn`,
      intent: `3s dau: 0-1.5s dua @product sat khung hinh voi anh nhin hoai nghi; 1.5-3s dat cau hoi mon nay dung thuc te ra sao (KHONG neu gia tien o Scene 1).`,
      pivot: `Sang Scene 2 mo/thao tac truc tiep tren @product de soi chi tiet thuc te.`,
      visual: `fast cinematic push-in, holding @product close to camera with a suspicious tilt under bright clean lighting`
    },
    {
      angle: `Thú nhận chần chừ`,
      pain: `từng phân vân trước khi đổi sang loại dùng hằng ngày`,
      intent: `3s dau: 0-1.5s nhac @product len voi sac thai chan thanh; 1.5-3s noi ly do tung chan chu va mo ra lan thu (khong bia thoi gian da dung).`,
      pivot: `Sang Scene 2 thuc hien thao tac su dung thuc te va neu diem thay ro nhat.`,
      visual: `reviewer sighing then slowly lifting @product into frame, honest handheld feel`
    }
  ],

  BEAUTY_CONSUMABLE: [
    {
      angle: `Phóng to vô cực`,
      pain: `bôi lên da bị bí rít, nặng mặt hoặc vón cục khi trời nóng`,
      intent: `3s dau: 0-1.5s zoom sat ket cau/be mat @product; 1.5-3s mo ra cau hoi ket cau nay tan len da co nhe khong.`,
      pivot: `Sang Scene 2 lay mot luong nho len mu ban tay va tan deu de xem ket cau.`,
      visual: `extreme macro push-in diving deep into the texture or surface of @product`
    },
    {
      angle: `Sự cố lỡ tay`,
      pain: `tốn tiền mua hũ lớn nhưng kết cấu đặc khó tán hoặc dễ lỡ tay lấy nhiều`,
      intent: `3s dau: 0-1.5s lay san pham ra tay hoi qua tay; 1.5-3s hoi xem co bi day hay kho tan khong.`,
      pivot: `Sang Scene 2 tan deu lop san pham tren da tay de kiem tra do min/tham.`,
      visual: `clumsy accidental action while handling @product, breaking polished commercial tone`
    },
    {
      angle: `Nghi thức thẩm định kỹ tính`,
      pain: `nghe quảng cáo rầm rộ nhưng dùng thực tế lại không hợp nền da`,
      intent: `3s dau: 0-1.5s soi ky @product duoi anh sang ro rang; 1.5-3s dat cau hoi soi ky xem co dung nhu loi don khong.`,
      pivot: `Sang Scene 2 test ket cau truc tiep tren mu ban tay duoi anh sang tu nhien.`,
      visual: `clean close-up inspection, examining @product with careful focus under natural window light`
    },
    {
      angle: `Nghi vấn số lượng bán khủng`,
      pain: `nhiều người mua nhưng vẫn lo không hợp kết cấu khi dùng thật`,
      intent: `3s dau: 0-1.5s dua @product vao khung hinh voi thai do hoai nghi; 1.5-3s hoi xem dong nguoi mua co ly do nao khong.`,
      pivot: `Sang Scene 2 mo/lay san pham ra test ket cau de tu kiem chung.`,
      visual: `fast cinematic push-in, hands bringing @product close to camera with a suspicious tilt`,
      needs: `sold`
    },
    {
      angle: `Thử trên mu bàn tay`,
      pain: `bôi lên da bị bí rít hoặc khó tán đều`,
      intent: `3s dau: 0-1.5s cham san pham len mu ban tay va bat dau tan; 1.5-3s noi nhip mo dau ve do min/tham (chua chot het).`,
      pivot: `Sang Scene 2 tiep tuc tan deu va cho thay be mat sau khi tan.`,
      visual: `close-up of back of hand, reviewer applying or testing @product, natural window light`
    }
  ],

  FOOD: [
    {
      angle: `Thách thức bữa vội 5 phút`,
      pain: `sáng vội đi làm đi học không kịp nấu nướng mà vẫn muốn dùng nhanh gọn, không ngấy`,
      intent: `3s dau: 0-1.5s cam/mo @product ben canh khay/ly bua sang gon gang; 1.5-3s dat cau hoi khop dung dac tinh san pham (do ngot, do tien hoac luong dung).`,
      pivot: `Sang Scene 2 mo/rot/pha @product va tra loi TRUC TIEP cau hoi da dat o Scene 1.`,
      visual: `crisp macro shot of hands opening @product next to a morning mug or plate on a tidy desk`
    },
    {
      angle: `Bóc phốt độ đầy`,
      pain: `nhìn ảnh quảng cáo thì đầy đặn nhưng mở gói thực tế lại ít`,
      intent: `3s dau: 0-1.5s xé/mở @product va do/so ket cau ben trong; 1.5-3s dat cau hoi ben trong co day dan nhu ky vong khong.`,
      pivot: `Sang Scene 2 do/trai deu phan ben trong ra bat/dia/ly de thay ro luong va ket cau.`,
      visual: `extreme close-up showing the generous amount of @product being poured or opened`
    },
    {
      angle: `So kích thước đời thường`,
      pain: `sợ mua phải hàng pha loãng, ngọt gắt hoặc quy cách không hợp nhu cầu hằng ngày`,
      intent: `3s dau: 0-1.5s dat @product canh ly/bat quen thuoc; 1.5-3s hoi xem thu thuc te co bi ngot gat hay loang khong.`,
      pivot: `Sang Scene 2 thao tac mo/pha/rot @product de kiem tra vi/do sanh/quy cach thuc te.`,
      visual: `eye-level medium close-up placing @product next to an everyday mug or bowl on a wooden desk`
    },
    {
      angle: `Âm thanh khoảnh khắc đầu`,
      pain: `ngồi làm việc hoặc thức khuya đói bụng nhưng ngại đồ nhiều dầu mỡ hay quá ngọt`,
      intent: `3s dau: 0-1.5s thao tac mo/xao/rot @product tao nhip ro rang; 1.5-3s mo ra phep thu dung thu xem co bi ngay/gat khong.`,
      pivot: `Sang Scene 2 quay can thao tac chuan bi/thu thuc te de mo ta cam giac dung.`,
      visual: `ASMR-style macro of opening and preparing @product in bright natural light`
    }
  ],

  PHYSICAL_PRODUCT: [
    {
      angle: `Thử thách quá tải`,
      pain: `mua đồ giá mềm trên mạng nhưng sợ mỏng manh, dùng vài hôm đã hỏng`,
      intent: `3s dau: 0-1.5s thao tac kiem tra do chac/do chiu luc cua @product; 1.5-3s hoi xem dung nang tay co chiu noi khong.`,
      pivot: `Sang Scene 2 thao tac dong/mo/lap hoac kiem tra chi tiet khop noi cua @product.`,
      visual: `extreme close-up of hands firmly pressing or pulling one joint of @product under bright natural light`
    },
    {
      angle: `Bóc phốt giá rẻ`,
      pain: `nhìn hình trên mạng rất to nhưng nhận hàng lại nhỏ xíu hoặc kém chắc chắn`,
      intent: `3s dau: 0-1.5s zoom gan chi tiet/kich thuoc @product; 1.5-3s dat cau hoi voi muc gia nay dung thuc te ra sao (KHONG neu gia tien o Scene 1).`,
      pivot: `Sang Scene 2 dat @product vao thao tac su dung thuc te de soi chi tiet va do tien.`,
      visual: `fast cinematic push-in, inspecting details and packaging of @product under bright light`
    },
    {
      angle: `Trước sau tình huống bừa`,
      pain: `góc nhà hoặc bàn làm việc lúc nào cũng bừa bộn vì thiếu đồ sắp xếp`,
      intent: `3s dau: 0-1.5s cho thay goc do dang lon xon va dua @product vao thao tac; 1.5-3s mo ra xem co gon ghe len that khong.`,
      pivot: `Sang Scene 2 thao tac sap xep/dat @product vao vi tri su dung thuc te.`,
      visual: `close-up of hands placing @product into a slightly messy corner and starting to tidy one item`
    },
    {
      angle: `So kích thước đời thường`,
      pain: `nhìn hình trên mạng rất to nhưng nhận hàng lại nhỏ xíu`,
      intent: `3s dau: 0-1.5s dat @product canh vat quen thuoc de so kich thuoc; 1.5-3s hoi xem kich thuoc that co dung nhu tuong tuong khong.`,
      pivot: `Sang Scene 2 mo/thu thao tac tren @product de doi chieu kich thuoc voi cach dung.`,
      visual: `hands placing @product next to an everyday object for size comparison`
    }
  ]
};

// Goc hook dung chung (v2.8)
const IDENTITY_HOOK = {
  angle: `Điểm người kỹ tính soi trước`,
  pain: `mua theo hình quảng cáo mà bỏ qua chi tiết quan trọng`,
  intent: `3s dau: 0-1.5s chi tay vao dung mot chi tiet cua @product; 1.5-3s noi nguoi ky tinh hay soi chi tiet nay (khong goi nguoi xem la ban, chua ket luan).`,
  pivot: `Sang Scene 2 kiem tra truc tiep chi tiet vua chi.`,
  visual: `extreme close-up of a finger pointing at one real detail of @product under bright natural light`
};

const RESULT_HOOK = {
  angle: `Khoe thành quả trước`,
  pain: `chưa hình dung được dùng xong trông ra sao`,
  intent: `3s dau: 0-1.5s cho thay ngay thanh qua quay duoc that (mon da bay ra, do da dat vao cho); 1.5-3s hoi lam sao ra duoc nhu vay (khong phong dai, khong hua cong dung).`,
  pivot: `Sang Scene 2 quay lai thao tac dau tien voi @product.`,
  visual: `close-up of the finished everyday result next to @product, hands adding the last touch`
};
const RESULT_HOOK_GROUPS = [`FOOD`, `PHYSICAL_PRODUCT`];

const PRONOUNS = [`tôi`, `mình`];

const OPEN = [
  `đặt một câu hỏi nghi ngờ trực diện`,
  `nêu một tình huống thực tế đang gặp`,
  `đặt kỳ vọng ban đầu và thực tế cạnh nhau`,
  `mở bằng một phép thử ngắn gọn`
];

const STANCE = [
  `hoài nghi, soi kỹ từng chi tiết`,
  `thực tế, nói thẳng không vòng vo`,
  `tò mò như đang tự kiểm chứng`,
  `bình tĩnh, nhận xét khách quan`
];

const PERSONA = [
  `dân văn phòng bận rộn`,
  `người nội trợ kỹ tính`,
  `sinh viên ở trọ tiết kiệm`,
  `người hay mua online nhưng rất kén chọn`,
  `người dùng thực tế nói chuyện tự nhiên`
];

const SHAPE = [
  `một câu hỏi ngắn gọn`,
  `hai vế ngắn nhịp dứt khoát`,
  `một câu đặt phép thử mở ngỏ`
];

const CTAS = [
  { key: `dan`, intent: `Dặn gọn một câu: muốn chọn phân loại hay xem giá hiện tại thì mở giỏ hàng góc trái màn hình. Không kể đã dùng thử.` },
  { key: `hoi`, intent: `Hỏi chốt gọn một câu rồi chỉ về giỏ hàng góc trái.` },
  { key: `chot`, intent: `Chốt gọn một vế, nhắc xem chi tiết trong giỏ hàng góc trái, không lặp thông tin cũ.` },
  { key: `tomo`, intent: `Gợi tò mò: còn phân loại nào thì xem ở giỏ hàng góc trái.` },
  { key: `giam`, intent: `Nhắc mức giảm đang áp dụng trên sản phẩm rồi chỉ giỏ hàng góc trái.`, needs: `discount` }
];

const ANCHORS = [
  { key: `trada`, p: 15000, t: `một ly trà đá đầu hẻm` },
  { key: `caphe`, p: 20000, t: `một ly cà phê vỉa hè` },
  { key: `trasua`, p: 45000, t: `một ly trà sữa` },
  { key: `pho`, p: 60000, t: `một bát phở` },
  { key: `com2`, p: 100000, t: `hai suất cơm trưa văn phòng` },
  { key: `bua2`, p: 150000, t: `một bữa ăn trưa cho hai người` }
];

// ---------- 7. MAU NHIP CAU ----------
const EX_S1 = [
  `Cái nắp này nhìn mỏng quá, vặn mạnh tay thử xem sao.`,
  `Đổ hết ra đĩa mới biết gói này nhiều hay ít.`,
  `Đặt cạnh cái ly mới thấy kích thước thật của món này.`,
  `Người kỹ tính sẽ soi đường may này trước khi xem giá.`,
  `Góc bàn này đang rối dây, thử đặt món này vào xem.`
];

const EX_S4 = [
  `Tám mươi chín nghìn thôi, rẻ hơn hai ly trà sữa đấy.`,
  `Giá chưa tới năm chục, bằng một bát phở sáng thôi.`,
  `Chưa tới hai trăm ba mươi mốt nghìn, chia ra dùng cả tháng quá hời.`
];

const EX_S5 = [
  `Muốn xem còn phân loại nào thì mở giỏ hàng góc trái.`,
  `Giỏ hàng nằm ở góc trái đó, vào xem phân loại đi.`,
  `Tò mò thì ngó góc trái màn hình, tự kiểm tra giá đi.`
];

const EX_S2_BY_CAT = {
  HOUSEHOLD_CLEANING: `Rót ra nắp thấy chất nước khá sánh, nên mình đong đúng một vạch nhỏ để giặt thử.`,
  FOOD: `Xé gói đổ ra đĩa thì thấy miếng khá đều, cầm lên khô ráo chứ không bị dính tay.`,
  BEAUTY_CONSUMABLE: `Lấy một chút lên mu bàn tay rồi tán đều, chất kem mỏng và không bị vón thành cục.`,
  HEALTH_PERSONAL_CARE: `Mở nắp ra thì đầu xịt gọn, cầm vừa một tay và đậy lại nghe khớp khá chắc.`,
  PHYSICAL_PRODUCT: `Mở ra lắp thử thì khớp nối vào khá khít, cầm lắc nhẹ cũng không nghe tiếng lỏng lẻo.`
};
const EX_S3_BY_MODE = {
  FULL: `Món này đã bán hơn mười hai nghìn, điểm bốn phẩy tám trên năm sao, còn đường viền thì thế này.`,
  SOLD_ONLY: `Món này đã bán hơn mười hai nghìn, còn mình thì soi tiếp phần viền ở sát bên dưới.`,
  RATING_ONLY: `Điểm đang là bốn phẩy tám trên năm sao, còn mình thì soi tiếp phần viền bên dưới.`,
  NONE: `Lật mặt sau lên thì thấy phần viền được làm gọn, sờ dọc một vòng không bị cấn tay.`
};

// ---------- 8. XU LY CHINH ----------
return items.map((inputItem, inputIndex) => {
  const item = inputItem.json ?? {};

  const productName = normalizeText(item.product_name);
  const currentPrice = parseInteger(item.current_price);
  const originalPrice = parseInteger(item.original_price);
  const discountPercent = parseDecimal(item.discount_percent);
  const soldCount = parseInteger(item.sold_count);
  const rating = parseDecimal(item.rating);
  const reviewCount = parseInteger(item.review_count);

  const highlights = normalizeText(item.product_highlights)
    .split(/\n|;|\|/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 5);

  const errors = [];
  const warnings = [];

  if (!productName) errors.push(`Thiếu product_name.`);
  if (currentPrice === null || currentPrice <= 0) {
    errors.push(`current_price thiếu hoặc không hợp lệ.`);
  }

  const discountVerified =
    currentPrice !== null &&
    originalPrice !== null &&
    discountPercent !== null &&
    currentPrice > 0 &&
    originalPrice > currentPrice &&
    discountPercent > 0;

  const cat = detectCategory(item);

  if (cat.defaulted) {
    warnings.push(`Nhóm ngành rơi về mặc định PHYSICAL_PRODUCT, nên soát lại.`);
  }

  if (!highlights.length) {
    warnings.push(`Chưa có product_highlights, model chỉ được dùng thông tin trong tên sản phẩm.`);
  }

  // ----- SO LIEU DOC THANH CHU -----
  const priceCeil = currentPrice
    ? (currentPrice % 1000 === 0
      ? currentPrice
      : Math.ceil(currentPrice / 1000) * 1000)
    : 0;

  const price_core = currentPrice ? viNumber(priceCeil) : '';

  const price_spoken = currentPrice
    ? (currentPrice % 1000 === 0 || currentPrice < 1000
      ? `${price_core} đồng`
      : `chưa tới ${price_core} đồng`)
    : '';

  const rating1 = rating !== null ? Math.round(rating * 10) / 10 : null;
  const fr = rating1 !== null ? Math.round((rating1 % 1) * 10) : 0;

  const rating_core = rating1 !== null
    ? (fr === 0
      ? viNumber(Math.floor(rating1))
      : `${viNumber(Math.floor(rating1))} phẩy ${viNumber(fr)}`)
    : '';

  const rating_spoken = rating1 !== null
    ? `${rating_core} trên năm sao`
    : '';

  const sold_core = soldCount
    ? viNumber(approxFloor(soldCount))
    : '';

  const sold_spoken = soldCount
    ? `hơn ${sold_core}`
    : '';

  let social_mode = 'NONE';

  if (soldCount !== null && soldCount >= 500 && rating1 !== null && rating1 >= 4.3) {
    social_mode = 'FULL';
  } else if (soldCount !== null && soldCount >= 100) {
    social_mode = 'SOLD_ONLY';
  } else if (rating1 !== null && rating1 >= 4.5 && reviewCount !== null && reviewCount >= 20) {
    social_mode = 'RATING_ONLY';
  }

  // ----- RANDOM MOI LAN CHAY -----
  const pid = String(item.product_id ?? item.prompt_id ?? inputIndex);
  const r = mulberry32(hashSeed(`${pid}|${today}|${runNonce}|${inputIndex}`));

  const sameCat = recent.filter((x) => x.cat === cat.group);
  const usedHooks = sameCat
    .slice(0, 3)
    .flatMap((x) => [x.hook, x.hook_angle, x.hook_angle_name])
    .filter(Boolean);
  const usedAnchors = recent.slice(0, 4).map((x) => x.anchor);
  const usedCtas = recent.slice(0, 3).map((x) => x.cta);
  const usedOpen = recent.slice(0, 3).map((x) => x.open);
  const usedStance = recent.slice(0, 3).map((x) => x.stance);

  const hookPool = (HOOKS[cat.group] || HOOKS.PHYSICAL_PRODUCT)
    .concat(IDENTITY_HOOK, RESULT_HOOK_GROUPS.includes(cat.group) ? [RESULT_HOOK] : [])
    .filter((h) => h.needs !== 'sold' || (soldCount !== null && soldCount >= 500));

  const hook = pickAvoid(r, hookPool, usedHooks, (h) => h.angle);
  const painPoint = hook.pain;
  const pivotNote = hook.pivot || `Sang Scene 2 kiem chung truc tiep tren @product de tra loi cau hoi mo dau.`;
  const visualProofScene2 = VISUAL_PROOF_BY_CAT[cat.group] || VISUAL_PROOF_BY_CAT.PHYSICAL_PRODUCT;

  const cta = pickAvoid(
    r,
    CTAS.filter((c) => c.needs !== 'discount' || discountVerified),
    usedCtas,
    (c) => c.key
  );

  const open = pickAvoid(r, OPEN, usedOpen, (x) => x);
  const stance = pickAvoid(r, STANCE, usedStance, (x) => x);
  const persona = pick(r, PERSONA);
  const shape = pick(r, SHAPE);
  const pronounLock = pick(r, PRONOUNS);

  let anchor = null;

  if (currentPrice) {
    const cands = ANCHORS.filter((a) => currentPrice <= a.p).slice(0, 3);
    if (cands.length) {
      anchor = pickAvoid(r, cands, usedAnchors, (a) => a.key);
    }
  }

  let price_framing_mandate;

  if (anchor) {
    price_framing_mandate = `CHỈ nói giá ở Scene 4: nói đúng cụm "${price_spoken}" rồi so với ${anchor.t} (rẻ hơn hoặc ngang). Không bịa thời gian sử dụng, không viết chữ số.`;
  } else if (discountVerified) {
    price_framing_mandate = `CHỈ nói giá ở Scene 4: nói đúng cụm "${price_spoken}" và nhấn mức giảm ${viNumber(Math.round(discountPercent))} phần trăm so với giá gốc. Không so sánh với đồ ăn uống.`;
  } else {
    price_framing_mandate = `CHỈ nói giá ở Scene 4: nói đúng cụm "${price_spoken}" thẳng, ngắn, chia nhỏ giá trị theo dung tích/quy cách nếu hợp lý, không bịa thời gian sử dụng.`;
  }

  let social_mandate;

  if (social_mode === 'FULL') {
    social_mandate = `Scene 3 phải có đúng cụm "${sold_spoken}" và cụm "${rating_spoken}" (đã viết sẵn bằng chữ), chen vào câu tự nhiên, KHÔNG nhắc giá tiền ở Scene 3.`;
  } else if (social_mode === 'SOLD_ONLY') {
    social_mandate = `Scene 3 phải có đúng cụm "${sold_spoken}" (đã viết sẵn bằng chữ). KHÔNG nhắc điểm đánh giá, KHÔNG nhắc giá tiền.`;
  } else if (social_mode === 'RATING_ONLY') {
    social_mandate = `Scene 3 phải có đúng cụm "${rating_spoken}" (đã viết sẵn bằng chữ). KHÔNG nhắc lượt bán, KHÔNG nhắc giá tiền.`;
  } else {
    social_mandate = `Không có số liệu bán hàng đáng tin. Scene 3 KHÔNG được nhắc lượt bán, lượt mua, đánh giá, sao hay giá tiền; thay bằng một chi tiết cụ thể khác của sản phẩm lấy từ tên hoặc điểm nổi bật.`;
  }

  const bs = budgets
    .map((b, i) => `- Scene ${i + 1} (${SCENE_SECONDS[i]}s): ${b.min} đến ${b.max} từ, mục tiêu ${b.target}`)
    .join('\n');

  const recentHeads = recent.slice(0, 8);
  const avoidOpenings = recentHeads.map((x) => x.s1_head).filter(Boolean);
  const avoidClosings = recentHeads.map((x) => x.s5_head).filter(Boolean);

  const exS1 = shuffle(r, EX_S1).slice(0, 2);
  const exS4 = shuffle(r, EX_S4).slice(0, 2);
  const exS5 = shuffle(r, EX_S5).slice(0, 2);

  const llm_user_prompt = [
    `## A. DỮ LIỆU SẢN PHẨM (nguồn sự thật duy nhất)`,
    `- Tên sản phẩm: ${productName}`,
    `- Nhóm ngành: ${cat.group}${cat.strict ? ' (NHÓM NHẠY CẢM: tuyệt đối không nêu công dụng chữa/trị/điều trị, không thay thế thuốc, chỉ mô tả cách dùng và cảm nhận)' : ''}`,
    `- Điểm nổi bật: ${highlights.length ? highlights.map((h) => `\n  + ${h}`).join('') : '(không có. Chỉ được dùng thông tin nằm trong tên sản phẩm; cấm bịa thành phần, dung tích, công dụng)'}`,
    `- Giá khi đọc thành lời (chỉ dùng ở Scene 4): "${price_spoken}"`,
    ``,
    `## B. CHỈ ĐẠO SÁNG TẠO & 3s HOOK (tuyệt đối không chép nguyên văn nhãn kỹ thuật hoặc hướng dẫn 0-1.5s / 1.5-3s)`,
    `- Khóa xưng hô toàn bài: Nếu cần xưng hô, CHỈ dùng duy nhất đại từ "${pronounLock}" xuyên suốt cả 5 scene, CẤM đổi sang đại từ khác hoặc gọi người xem là "bạn".`,
    `- Bối cảnh & Trang phục: Chọn MỘT bộ trang phục kín đáo (ghi vào config.outfit_lock) và MỘT không gian quay phù hợp sản phẩm, lặp lại nguyên văn outfit_lock ở cả 5 scene.`,
    `- Khóa logic Hỏi (Scene 1) <-> Đáp (Scene 2): Câu hỏi/nghi vấn ở Scene 1 PHẢI xoay quanh đúng điểm nổi bật hoặc quy cách thật có ở mục A để Scene 2 trả lời TRỰC TIẾP và khít 100% với câu hỏi đó (không hỏi một đằng trả lời một nẻo).`,
    `- Nỗi đau gợi ý (chỉ là khung): "${painPoint}". Nếu không khớp sản phẩm, viết lại theo đúng điểm nổi bật hoặc tên sản phẩm, không bịa.`,
    `- Nhip 3s Hook cho Scene 1 (4s): 0-1.5s bat mat bang thao tac/chi tiet gan san pham; 1.5-3s mo vong lap to mo (chua ket luan vội), giay cuoi chuyen sang Scene 2.`,
    `- Sắc thái mở đầu: ${open}; thái độ ${stance}; cách nói như ${persona}; cấu trúc ${shape}.`,
    `- Góc hook "${hook.angle}": ${hook.intent} ${pivotNote}`,
    `- Visual Scene 1 gợi ý: ${hook.visual}. ${ADAPT}`,
    `- Scene 2 (Visual Proof): ${highlights.length ? 'Chọn đúng MỘT điểm nổi bật ở mục A trả lời trực tiếp câu hỏi ở Scene 1.' : 'Rút gọn ý chính và quy cách nổi bật từ tên sản phẩm trả lời trực tiếp câu hỏi ở Scene 1.'} Visual Scene 2 BẮT BUỘC là hành động tương tác thực tế với sản phẩm (${visualProofScene2}), không chỉ cầm bao bì đứng nói.`,
    `- Scene 3: ${social_mandate}`,
    `- Scene 4: ${price_framing_mandate}`,
    `- Scene 5: ${cta.intent} Bắt buộc có cụm "giỏ hàng" và "góc trái", và CẤM dùng cụm "bấm ngay". Visual Scene 5 phải chỉ ngón tay xuống góc dưới bên trái khung hình ("bottom-left corner of the frame, viewer's left").`,
    ``,
    `## C. NGÂN SÁCH SỐ TỪ (đếm theo khoảng trắng, mỗi chữ một từ)`,
    bs,
    `Số từ ít hơn ngân sách khiến AI lặp câu để lấp chỗ trống, nhiều hơn khiến AI đọc dồn hoặc bỏ chữ.`,
    ``,
    `## D. ĐÃ DÙNG GẦN ĐÂY (tránh hẳn)`,
    `- Cách mở Scene 1 đã dùng: ${avoidOpenings.length ? avoidOpenings.map((s) => `"${s}"`).join(', ') : '(chưa có)'}`,
    `- Cách mở Scene 5 đã dùng: ${avoidClosings.length ? avoidClosings.map((s) => `"${s}"`).join(', ') : '(chưa có)'}`,
    ``,
    `## E. MẪU NHỊP CÂU (chỉ học độ dài và nhịp, CẤM dùng lại từ ngữ)`,
    ...exS1.map((s) => `- Scene 1: ${s}`),
    `- Scene 2: ${EX_S2_BY_CAT[cat.group] || EX_S2_BY_CAT.PHYSICAL_PRODUCT}`,
    `- Scene 3: ${EX_S3_BY_MODE[social_mode]}`,
    ...exS4.map((s) => `- Scene 4: ${s}`),
    ...exS5.map((s) => `- Scene 5: ${s}`),
    `Ví dụ KHÔNG LÀM: "Tôi từng đặt bừa trên mạng", "Sản phẩm này có gì đặc biệt mà được nhiều người mua", "bấm ngay vào giỏ hàng".`,
    ``,
    `## F. ĐỊNH DẠNG ĐẦU RA`,
    `Chỉ xuất MỘT đối tượng JSON hợp lệ, không code fence, không giải thích. Lời thoại là chữ thuần, không chữ số, không ký hiệu, không chữ viết hoa liền nhau. VISUAL viết bằng tiếng Anh, 2 đến 3 câu, luôn có token @product và lặp lại nguyên văn config.outfit_lock. Schema chuẩn:`,
    `{"config":{"product_name":"","target_audience":"","key_benefit":"","outfit_lock":"Mô tả cố định 1 bộ trang phục kín đáo cho video này bằng tiếng Anh"},"thumbnail":{"title":"4 đến 8 từ tiếng Việt, câu hỏi giật tít","smart_text":"thương hiệu và quy cách sản phẩm, viết thuần chữ","smart_text_display":"cùng nội dung nhưng dạng hiển thị trên ảnh, được dùng chữ số và ký hiệu đơn vị, ví dụ 20G"},"scenes":[{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""},{"word_draft":"1:Từ1 2:Từ2 ...","visual":"","dialogue":""}]}`
  ].join('\n');

  const dataOk = errors.length === 0;

  return {
    json: {
      ...item,
      product_name: productName,
      current_price: currentPrice,
      original_price: originalPrice,
      discount_percent: discountPercent,
      sold_count: soldCount,
      rating: rating1,
      review_count: reviewCount,
      discount_verified: discountVerified,
      category_group: cat.group,
      compliance_strict: cat.strict,
      data_ok: dataOk,
      data_validation_status: !dataOk ? 'REJECT' : (warnings.length ? 'REVIEW' : 'OK'),
      data_errors: errors,
      data_warnings: warnings,
      hook_angle_name: hook.angle,
      hook_intent: hook.intent,
      hook_visual_action: hook.visual,
      price_framing_mandate,
      social_mandate,
      cta_mandate: cta.intent,
      social_mode,
      spoken: {
        price_core,
        price_spoken,
        rating_core,
        rating_spoken,
        sold_core,
        sold_spoken
      },
      budgets,
      creative_brief: {
        pronoun: pronounLock,
        open,
        stance,
        persona,
        shape,
        cta: cta.key,
        anchor: anchor ? anchor.key : ''
      },
      llm_user_prompt,
      sheet_retry_count: Number(item.retry_count) || 0,
      retry_count: 0
    }
  };
});
~~~~

