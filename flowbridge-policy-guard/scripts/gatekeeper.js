/**
 * NODE: Universal Multi-Channel Parse + Validate (v3.7.1 - Multi-Channel Profiles + Visual Identity Lock + rule_ids)
 * Ho tro da kenh: reviewhub (5 canh 24s), conam_review (4 canh 28s), vua_nam (4 canh 28s), healing_podcast (4 canh 30s)
 * v3.7.1: chi them dau ra rule_ids / formula_used (doc tu node 3d-2, chi nhan khi dung san pham dang xu ly) de ghi vao PRODUCTION_WIDE. KHONG doi luat nao.
 * v3.7: BANNED_STRICT (tuyet doi, diet khuan, thuoc...) chan voi MOI san pham, vi luat TikTok nghiem.
 * v3.6: reviewhub bat buoc co thumbnail.smart_text_display (giong ban dang chay v3.1.1);
 *       loi thoai khong duoc chua ky hieu (& / + * @ # - dau ngoac) hoac emoji, vi giong doc TTS se doc sai.
 * v3.5: healing_podcast dung so tu theo workflow dang chay.
 * v3.3: nhan ca ten kenh gach ngang (vua-nam, co-nam-review, healing-podcast, tiktok-shop-affiliate),
 *       bao loi khi ten kenh la thay vi lang le dung reviewhub, healing_podcast doi sang [4, 10, 10, 6],
 *       dem tu tach ca dau gach ngang, nhan them truong voiceover_tts va 9 truong hinh anh Flow SDK.
 * v3.4: ghi lai open/stance/cta/anchor vao bo nho chong lap (Node 3b v2.7 can de xoay vong),
 *       khoi phuc muc "QUY TAC SUA" trong repair prompt.
 */
const input = $input.first()?.json ?? {};

// Tu dong lay context tu node dau vao hoac fallback sang reviewhub
let ctx = {};
try {
  ctx = $('3b. Code: Ma tran Hook & CTA - reviewhub').first().json;
} catch (e) {
  ctx = input;
}

// v3.7.1: bai hoc video da dua vao prompt cua san pham nay (tu node 3d-2).
// Nhanh sua tu Sheet khong di qua 3d-2, va .first() co the tra ket qua cua san pham truoc trong vong lap,
// nen chi nhan khi prompt_id/product_id khop san pham dang xu ly.
let ruleIds = '', formulaUsed = '';
try {
  const l = $('3d-2. Code: Gom bai hoc video - reviewhub').first().json;
  const nowId = String(ctx.prompt_id || ctx.product_id || '');
  if (nowId && nowId === String(l.prompt_id || l.product_id || '')) {
    ruleIds = String(l.rule_ids || '');
    formulaUsed = String(l.formula_used || '');
  }
} catch (e) { /* nhanh sua tu Sheet: khong qua 3d-2 */ }

const sd = $getWorkflowStaticData('global');
const recent = Array.isArray(sd.recent) ? sd.recent : [];
const promptKey = String(ctx.prompt_id || ctx.product_id || ctx.episode_id || '');

// Bang cau hinh da kenh (Channel Profiles)
const CHANNEL_PROFILES = {
  reviewhub: {
    sceneSeconds: [4, 6, 6, 4, 4],
    stages: ['HOOK', 'PRODUCT_INTRO', 'SOCIAL_PROOF', 'PRICE', 'CTA'],
    rate: 3.6,
    leadTail: 0.7,
    band: 1.5,
    maxTolerance: 1,
    requireProductToken: true,
    requirePriceScene: 4,
    requireCartCta: true,
    requireOutfitLock: true,
    requireSmartDisplay: true,
    charRefs: ['https://drive.google.com/file/d/1Gqhi58MVXXZd4-8JSVg-sEzkQbsWdVgW/view?usp=sharing']
  },
  conam_review: {
    sceneSeconds: [6, 8, 8, 6],
    stages: ['HOOK', 'SCIENCE_COOKING', 'NUTRITION_PROOF', 'CLOSING'],
    rate: 3.0,
    leadTail: 0.8,
    band: 1.5,
    maxTolerance: 1,
    requireProductToken: true,
    requirePriceScene: 0,
    requireCartCta: Boolean(ctx.has_affiliate_cart),
    requireOutfitLock: true,
    charRefs: ['https://drive.google.com/file/d/1Gqhi58MVXXZd4-8JSVg-sEzkQbsWdVgW/view?usp=sharing']
  },
  vua_nam: {
    sceneSeconds: [6, 8, 8, 6],
    stages: ['HOOK', 'MECHANISM', 'EVIDENCE', 'TAKEAWAY'],
    rate: 3.0,
    leadTail: 0.8,
    band: 1.5,
    maxTolerance: 1,
    requireProductToken: false,
    requirePriceScene: 0,
    requireCartCta: false,
    requireOutfitLock: true,
    charRefs: []
  },
  healing_podcast: {
    sceneSeconds: [4, 10, 10, 6],
    stages: ['OPENING', 'REFLECTION', 'INSIGHT', 'OUTRO'],
    // So tu theo workflow podcast dang chay (khong tinh theo rate): giay: [min, max, muc tieu]
    ranges: { 4: [10, 14, 12], 6: [15, 21, 18], 8: [22, 28, 25], 10: [28, 36, 32] },
    rate: 3.2,
    leadTail: 1.0,
    band: 2.0,
    maxTolerance: 1,
    requireProductToken: false,
    requirePriceScene: 0,
    requireCartCta: false,
    requireOutfitLock: true,
    charRefs: []
  }
};

// Ten kenh dung trong cac skill khac (gach ngang) -> ten profile trong file nay
const CHANNEL_ALIASES = {
  'vua-nam': 'vua_nam',
  'co-nam-review': 'conam_review',
  'conam-review': 'conam_review',
  'healing-podcast': 'healing_podcast',
  'tiktok-shop-affiliate': 'reviewhub',
  'tiktok_shop_affiliate': 'reviewhub'
};

// Chon profile theo ctx.channel_profile hoac ctx.channel_id (mac dinh khi bo trong: reviewhub)
const rawChannel = String(ctx.channel_profile || ctx.channel_id || 'reviewhub').trim().toLowerCase();
const channelKey = CHANNEL_ALIASES[rawChannel] || rawChannel;
const unknownChannel = !CHANNEL_PROFILES[channelKey];
const profile = CHANNEL_PROFILES[channelKey] || CHANNEL_PROFILES.reviewhub;

let retry = 0;
try {
  const rp = $('Code: Chuan bi Repair - reviewhub').first().json;
  if (rp && String(rp.prompt_key) === promptKey) retry = Number(rp.retry_count) || 0;
} catch (e) { /* chua chay Repair */ }

const splitRefs = (v) => String(v || '').split(/[\n,|]+/).map((s) => s.trim()).filter(Boolean);
const SCENE_SECONDS = profile.sceneSeconds;
const STAGES = profile.stages;
const totalSec = SCENE_SECONDS.reduce((a, b) => a + b, 0);

const wordBudget = (sec) => {
  const fixed = profile.ranges && profile.ranges[sec];
  if (fixed) return { min: fixed[0], max: fixed[1], target: fixed[2] };
  const t = profile.rate * (sec - profile.leadTail);
  return {
    target: Math.round(t),
    min: Math.ceil(t - profile.band),
    max: Math.floor(t + profile.band) + (profile.maxTolerance || 0)
  };
};

const hasWord = (text, kw) => new RegExp(`(^|[^\\p{L}\\p{N}])${kw}($|[^\\p{L}\\p{N}])`, 'u').test(text);
// Dem theo tieng doc: "coóc-đi-xép" tinh la 3 tu vi giong doc doc thanh 3 tieng
const countWords = (s) => String(s || '').trim().split(/[\s\-–]+/).filter(Boolean).length;
const head3 = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).slice(0, 3).join(' ');
const grams = (t) => {
  const w = String(t).toLowerCase().replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean);
  const s = new Set();
  for (let i = 0; i < w.length - 2; i++) s.add(w.slice(i, i + 3).join(' '));
  return s;
};
const jaccard = (a, b) => {
  let i = 0;
  a.forEach((x) => { if (b.has(x)) i++; });
  return i / (a.size + b.size - i || 1);
};

// Ky hieu / emoji / dau ngoac khong duoc xuat hien trong loi thoai (dau cham, phay, hoi, than van duoc phep)
const TTS_BAD_SYMBOLS = /[&\/+*@#\-–—_=<>|~^()\[\]{}]|\p{Extended_Pictographic}/gu;

// Bo tu cam TikTok Shop & Y te (Tieng Viet)
const BANNED = [
  'không thể bỏ lỡ', 'đừng bỏ lỡ', 'chốt đơn', 'bấm ngay', 'siêu phẩm', 'chân ái', 'hoàn hảo',
  'nha', 'nhé', 'ạ', 'điều trị', 'trị mụn', 'trị liệu', 'chữa bệnh', 'chữa khỏi', 'khỏi hẳn',
  'cam kết', 'đảm bảo', 'tốt nhất', 'số một', 'nghe nói', 'xịn sò', 'dứt điểm', 'đặc trị', 'ung thư', 'trẻ sơ sinh'
];
const BANNED_STRICT = ['tuyệt đối', 'an toàn tuyệt đối', 'diệt khuẩn', 'thay thế thuốc', 'khỏi bệnh', 'thuốc'];

// Bo tu cam Google Flow / Veo Safety Filter (Tieng Anh)
const BANNED_FLOW_EN = [
  'medicine', 'drug', 'cure', 'healing', 'patient', 'hospital', 'blood', 'disease',
  'tumor', 'cancer', 'supplement', 'pill', 'capsule', 'child', 'kid', 'baby', 'pregnant',
  'bare skin', 'cleavage', 'tight outfit', 'nude', 'naked', 'sexy', 'violence', 'celebrity', 'trademark', 'logo'
];

// ---------- 1. TACH JSON ----------
const rawText = String(input.text ?? input.output?.text ?? '').trim();
function extractJson(t) {
  const s = t.replace(/```json|```/gi, '').trim();
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}
const errors = [];
if (unknownChannel) {
  errors.push(`Không nhận ra kênh "${rawChannel}". Kênh hợp lệ: ${Object.keys(CHANNEL_PROFILES).concat(Object.keys(CHANNEL_ALIASES)).join(', ')}.`);
}
const parsed = rawText ? extractJson(rawText) : null;
if (!rawText) errors.push('Gemini không trả về nội dung (có thể lỗi API).');
else if (!parsed) errors.push('Đầu ra không phải JSON hợp lệ.');

let config = {
  channelProfile: channelKey,
  productName: '',
  targetAudience: '',
  keyBenefit: '',
  outfitLock: '',
  totalDuration: `${totalSec}s`,
  aspectRatio: '9:16',
  charRefs: profile.charRefs,
  productRefs: splitRefs(ctx.product_image_url || ctx.drive_image_url || ctx.image_url || ctx.product_image)
};
let thumbnail = { titleHook: '', smartText: '', prompt: '' };
let scenes = [];
let allDialogue = '';

if (parsed) {
  // ---------- 2. CONFIG ----------
  const c = parsed.config || {};
  config.productName = String(c.product_name || ctx.product_name || ctx.topic_title || '').trim();
  config.targetAudience = String(c.target_audience || '').trim();
  config.keyBenefit = String(c.key_benefit || '').trim();
  config.outfitLock = String(c.outfit_lock || '').trim();
  if (!config.targetAudience) errors.push('Thiếu config.target_audience.');
  if (!config.keyBenefit) errors.push('Thiếu config.key_benefit.');
  if (profile.requireOutfitLock && !config.outfitLock) {
    errors.push('Thiếu config.outfit_lock (mô tả trang phục đồng nhất cho video này).');
  }

  // ---------- 3. THUMBNAIL ----------
  const t = parsed.thumbnail || {};
  const title = String(t.title || '').trim().toUpperCase();
  const smart = String(t.smart_text || '').trim();
  const smartDisp = String(t.smart_text_display || smart || '').trim().toUpperCase();
  const tw = countWords(title);
  if (!title) errors.push('Thumbnail thiếu title.');
  else if (tw < 4 || tw > 8) errors.push(`Thumbnail title có ${tw} từ, cần 4 đến 8 từ.`);
  if (!smart) errors.push('Thumbnail thiếu smart_text.');
  if (profile.requireSmartDisplay && !String(t.smart_text_display || '').trim()) {
    errors.push('Thumbnail thiếu smart_text_display (dạng hiển thị trên ảnh, được dùng chữ số, ví dụ 20G).');
  }
  thumbnail = {
    titleHook: title,
    smartText: smart,
    thumbText: smartDisp,
    prompt: `Vertical 9:16 TikTok cover image, eye-level clean studio shot. ${profile.requireProductToken ? 'The @product is positioned prominently in the center. ' : ''}Soft modern lighting. THUMBNAIL TEXT OVERLAY — REQUIRED: Main headline, exact Vietnamese text: "${title}" Secondary callout, exact Vietnamese text: "${smartDisp}" TEXT AND LAYOUT RULES: Render both text strings visibly. Preserve exact Vietnamese spelling. Keep all text within safe margins.`
  };

  // ---------- 4. SCENES ----------
  const arr = Array.isArray(parsed.scenes) ? parsed.scenes : [];
  if (arr.length !== SCENE_SECONDS.length) {
    errors.push(`Kênh ${channelKey} cần đúng ${SCENE_SECONDS.length} scene, hiện có ${arr.length}.`);
  }
  const banned = BANNED.concat(BANNED_STRICT);
  const sp = ctx.spoken || {};
  const pn = String(ctx.product_name || '');
  const lastSceneIdx = SCENE_SECONDS.length;

  scenes = SCENE_SECONDS.map((sec, i) => {
    const n = i + 1;
    const src = arr[i] || {};
    const perr = [];
    // Nhan ca dinh dang cua video-production-engine (16 truong Flow SDK)
    // (avoid_lock duoc noi vao sau buoc quet tu cam, vi "no logo" se bi bat nham la tu cam "logo")
    const sdkVisual = ['subject', 'action', 'environment', 'camera_shot', 'lighting', 'color_palette', 'style_aesthetic', 'visual_spec_lock']
      .map((k) => String(src[k] || '').trim()).filter(Boolean).join('. ');
    const avoidTail = !src.visual && src.avoid_lock ? ` Avoid: ${String(src.avoid_lock).trim()}.` : '';
    let visual = String(src.visual || sdkVisual || '').trim();
    const dialogue = String(src.dialogue || src.voiceover_tts || '').replace(/["“”\n\r]/g, ' ').replace(/\s+/g, ' ').trim();
    if (pn && visual.includes(pn)) visual = visual.split(pn).join('@product');

    if (!visual) {
      perr.push('Thiếu visual');
    } else {
      if (profile.requireProductToken && !visual.includes('@product')) {
        perr.push('Visual thiếu @product');
      }
      const visLow = visual.toLowerCase();

      if (profile.requireOutfitLock && config.outfitLock && !visLow.includes(config.outfitLock.toLowerCase())) {
        perr.push(`Visual chưa lặp lại đúng trang phục đồng nhất của video: "${config.outfitLock}"`);
      }

      if (profile.requireCartCta && n === lastSceneIdx && !/bottom-left|viewer's left/i.test(visLow)) {
        perr.push(`Scene ${n} phải chỉ rõ hướng "bottom-left corner of the frame (viewer's left)" để không bị ngược tay.`);
      }

      const hitFlow = BANNED_FLOW_EN.filter((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(visLow));
      if (hitFlow.length) {
        perr.push(`Visual dính từ cấm Google Flow [${hitFlow.join(', ')}] -> đổi sang mô tả tự nhiên, trang phục kín đáo`);
      }
    }

    if (!dialogue) perr.push('Thiếu lời thoại');

    const b = wordBudget(sec);
    const wc = countWords(dialogue);
    let wordCountOk = false;
    if (dialogue) {
      wordCountOk = wc >= b.min && wc <= b.max;
      if (wc < b.min) perr.push(`Thiếu ${b.min - wc} từ (hiện ${wc} từ, cần ${b.min}-${b.max} từ, mục tiêu ${b.target} từ)`);
      if (wc > b.max) perr.push(`Thừa ${wc - b.max} từ (hiện ${wc} từ, cần ${b.min}-${b.max} từ, mục tiêu ${b.target} từ)`);
      if (/[0-9%]|\b[A-Z]{2,}\b/.test(dialogue)) perr.push('Lời thoại có chữ số hoặc chữ viết hoa liền nhau, phải viết thành chữ');
      // Giong doc TTS doc sai ky hieu, emoji va ghi chu trong ngoac (vd "(cuoi)"): chi cho phep chu, dau cau thuong
      const badSymbols = dialogue.match(TTS_BAD_SYMBOLS);
      if (badSymbols) perr.push(`Lời thoại có ký hiệu, emoji hoặc ghi chú trong ngoặc [${[...new Set(badSymbols)].join(' ')}], phải viết thuần chữ (phiên âm viết cách bằng khoảng trắng, không dùng gạch ngang)`);
      const low = dialogue.toLowerCase();
      const hit = banned.filter((w) => hasWord(low, w));
      if (hit.length) perr.push(`Có từ cấm TikTok/Y tế: [${hit.join(', ')}]`);

      if (channelKey === 'reviewhub' && n === 3) {
        const mode = ctx.social_mode;
        if ((mode === 'FULL' || mode === 'SOLD_ONLY') && !low.includes(String(sp.sold_core || '').toLowerCase())) perr.push(`Phải nói đúng "${sp.sold_spoken}"`);
        if ((mode === 'FULL' || mode === 'RATING_ONLY') && !low.includes(String(sp.rating_core || '').toLowerCase())) perr.push(`Phải nói đúng "${sp.rating_spoken}"`);
        if (mode === 'SOLD_ONLY' && /đánh giá|sao\b/.test(low)) perr.push('Không được nhắc điểm sao');
        if (mode === 'RATING_ONLY' && /lượt bán|người mua|đã bán/.test(low)) perr.push('Không được nhắc lượt bán');
        if (mode === 'NONE' && /lượt bán|người mua|đã bán|đánh giá|lượt mua/.test(low)) perr.push('Không được nhắc lượt bán hoặc đánh giá');
      }

      if (profile.requirePriceScene && n === profile.requirePriceScene && sp.price_core && !low.includes(String(sp.price_core).toLowerCase())) {
        perr.push(`Phải nói giá "${sp.price_spoken}"`);
      }

      if (profile.requireCartCta && n === lastSceneIdx && !(/giỏ hàng/.test(low) && /góc trái/.test(low))) {
        perr.push(`Scene ${n} phải có cụm "giỏ hàng" và "góc trái"`);
      }
    }

    const identityLockSuffix = profile.requireProductToken
      ? ` Keep exact original packaging colors and text of @product, never print channel names on the product, and maintain the exact facial identity and hairstyle of the reference character.`
      : ` Maintain the exact facial identity and hairstyle of the reference character and keep natural realistic textures.`;

    const lockedVisual = visual ? `${visual}${avoidTail}${identityLockSuffix}` : '';

    return {
      sceneName: `Scene ${n}`,
      sceneNumber: n,
      duration: `${sec}s`,
      durationSeconds: sec,
      stage: STAGES[i] || `SCENE_${n}`,
      visualPrompt: lockedVisual
        ? `${lockedVisual}\nAudio: Clear natural voiceover in Vietnamese saying: "${dialogue}". Crisp background sound effects, no loud music.`
        : '',
      rawVisualPrompt: lockedVisual,
      isRawPrompt: true,
      dialogue,
      wordCount: wc,
      wordCountOk,
      verified: wordCountOk && perr.length === 0,
      parseErrors: perr
    };
  });
  scenes.forEach((s) => s.parseErrors.forEach((e) => errors.push(`${s.sceneName}: ${e}`)));
  allDialogue = scenes.map((s) => s.dialogue).join(' ');

  // ---------- 5. CHONG LAP VOI BAI GAN DAY ----------
  if (allDialogue.trim()) {
    const sameChannelRecent = recent.filter((x) => !x.channel || x.channel === channelKey);
    const mine = grams(allDialogue);
    const maxSim = Math.max(0, ...sameChannelRecent.map((x) => jaccard(mine, grams(x.text || ''))));
    if (maxSim > 0.18) errors.push(`Trùng lặp ${Math.round(maxSim * 100)}% với bài gần đây, viết lại theo hướng hoàn toàn khác.`);
    const h1 = head3(scenes[0]?.dialogue), hLast = head3(scenes[scenes.length - 1]?.dialogue);
    if (h1 && sameChannelRecent.some((x) => x.s1_head === h1)) errors.push('Scene 1: cách mở đầu trùng một bài gần đây.');
    if (hLast && sameChannelRecent.some((x) => x.s5_head === hLast)) errors.push(`Scene ${scenes.length}: cách kết trùng một bài gần đây.`);
  }
}

const ok = errors.length === 0;
const needsRepair = !ok && retry < 2;

if (ok) {
  const entry = {
    pid: promptKey,
    channel: channelKey,
    cat: ctx.category_group,
    hook: ctx.hook_angle_name,
    // Node 3b doc lai cac truong nay de xoay vong sac thai mo dau, thai do, CTA va neo gia (khong duoc bo)
    open: ctx.creative_brief?.open,
    stance: ctx.creative_brief?.stance,
    cta: ctx.creative_brief?.cta,
    anchor: ctx.creative_brief?.anchor,
    s1_head: head3(scenes[0].dialogue),
    s5_head: head3(scenes[scenes.length - 1].dialogue),
    text: allDialogue
  };
  sd.recent = [entry, ...recent.filter((x) => x.pid !== promptKey)].slice(0, 40);
}

let repairPrompt = '';
if (needsRepair) {
  repairPrompt = [
    `## NHIỆM VỤ PHẪU THUẬT CỤC BỘ (SURGICAL REPAIR - KÊNH ${channelKey.toUpperCase()})`,
    `Chỉ sửa đúng Scene hoặc trường có tên trong danh sách lỗi, GIỮ NGUYÊN 100% từng chữ của các Scene đã đạt chuẩn.`,
    `## DỮ LIỆU GỐC CẦN TUÂN THỦ`,
    `- Chủ đề / Sản phẩm: ${config.productName || ctx.product_name || ''}`,
    ctx.spoken?.price_spoken ? `- Giá đọc thành chữ (chỉ ở Scene ${profile.requirePriceScene || 4}): "${ctx.spoken.price_spoken}"` : '',
    ctx.social_mandate ? `- Social mandate (Scene 3): ${ctx.social_mandate}` : '',
    `## BẢN TRƯỚC (JSON)`,
    rawText ? rawText.slice(0, 6000) : `(trống)`,
    `## DANH SÁCH LỖI BẮT BUỘC SỬA`,
    ...errors.map((e) => `- ${e}`),
    `## QUY TẮC SỬA`,
    `1. Lỗi thừa/thiếu từ: đếm từng tiếng (cách nhau bởi khoảng trắng, phiên âm viết cách) để đạt đúng số từ mục tiêu, giữ nguyên ý.`,
    `2. Lỗi từ cấm TikTok/Y tế hoặc Google Flow: thay bằng ngôn ngữ tự nhiên, an toàn; nhân vật trưởng thành, trang phục kín đáo.`,
    profile.requireOutfitLock ? `3. Lỗi trang phục: mọi scene lặp lại nguyên văn config.outfit_lock.` : '',
    profile.requireCartCta ? `4. Scene ${SCENE_SECONDS.length}: có "giỏ hàng" và "góc trái", ngón tay chỉ xuống "bottom-left corner of the frame, viewer's left".` : '',
    `5. Lỗi ký hiệu/emoji/ngoặc trong lời thoại: viết lại thuần chữ, phiên âm viết cách bằng khoảng trắng (ví dụ "coóc đi xép"), không dùng gạch ngang hay ghi chú trong ngoặc.`,
    `6. Chỉ xuất MỘT đối tượng JSON hoàn chỉnh theo đúng schema gốc, không giải thích, không code fence.`
  ].filter(Boolean).join('\n');
}

return [{
  json: {
    product_id: ctx.product_id ?? null,
    prompt_id: ctx.prompt_id ?? '',
    prompt_key: promptKey,
    channel_profile: channelKey,
    master_prompt: rawText,
    scenes_json: JSON.stringify({ config, thumbnail, scenes }),
    scenes_parse_ok: ok,
    parse_status: ok ? 'PASS' : 'FAIL',
    parse_errors: errors,
    status: ok ? 'Đã tạo prompt' : 'Cần soát lại',
    retry_count: retry,
    needs_repair: needsRepair,
    repair_prompt: repairPrompt,
    hook_angle_name: ctx.hook_angle_name,
    category_group: ctx.category_group,
    rule_ids: ruleIds,
    formula_used: formulaUsed
  }
}];
