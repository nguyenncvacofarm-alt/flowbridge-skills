// L2. Code: Lay link /hoc
// Chi nhan tin tu chat ID cua chu kenh. Nguoi la gui -> tra [] => dung im lang.
const ALLOWED_CHAT_IDS = ['8582023316'];
const msg = $input.first().json.message || {};
const chatId = String(msg.chat?.id || '');
if (!ALLOWED_CHAT_IDS.includes(chatId)) return [];

const text = String(msg.text || msg.caption || '').trim();
const force = /^\/hoc!/i.test(text); // /hoc! link => ep luu du chua du viral
const m = text.match(/https?:\/\/[^\s]+/i);
if (!m) {
  return [{ json: { ok: false, chatId, force, replyText: '⚠️ Không thấy link video. Gửi theo mẫu: /hoc https://vt.tiktok.com/...' } }];
}
const rawUrl = m[0].replace(/[)\]>.,;]+$/, '');
return [{ json: { ok: true, chatId, force, rawUrl } }];
