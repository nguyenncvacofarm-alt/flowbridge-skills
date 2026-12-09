// L3. Code: Giai ma link video
// Dua link (ke ca link rut gon vt/vm.tiktok.com) ve dang https://www.tiktok.com/@user/video/<id>
// CHUA KIEM CHUNG tren n8n that: TikTok co the chan buoc doc redirect. Neu loi thi gui link day du.
const ctx = $input.first().json;
if (!ctx.ok) return [{ json: ctx }];

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const vidRe = /https?:\/\/(?:www\.|m\.)?tiktok\.com\/@([^\/?#\s]+)\/video\/(\d{8,25})/i;
const pathRe = /\/@([^\/?#"\s\\]+)\/video\/(\d{8,25})/;

// Khong dung URL(): sandbox Code node cua n8n khong co san
function resolveLocation(loc, base) {
  if (/^https?:\/\//i.test(loc)) return loc;
  const m = base.match(/^(https?:)\/\/([^\/?#]+)(\/[^?#]*)?/);
  if (!m) return loc;
  const origin = m[1] + '//' + m[2];
  if (loc.startsWith('//')) return m[1] + loc;
  if (loc.startsWith('/')) return origin + loc;
  return origin + (m[3] || '/').replace(/[^\/]*$/, '') + loc;
}

let url = ctx.rawUrl;
const hops = [url];
let found = null;
let lastStatus = null;
for (let i = 0; i < 8; i++) {
  const m = url.match(vidRe);
  if (m) { found = { user: m[1], id: m[2] }; break; }
  let res;
  try {
    res = await this.helpers.httpRequest({
      method: 'GET', url,
      headers: { 'User-Agent': UA, 'Accept-Language': 'vi-VN,vi;q=0.9' },
      returnFullResponse: true, ignoreHttpStatusErrors: true, disableFollowRedirect: true, timeout: 15000,
    });
  } catch (e) { hops.push('ERR: ' + e.message); break; }
  lastStatus = res.statusCode;
  const loc = res.headers?.location;
  if (res.statusCode >= 300 && res.statusCode < 400 && loc) { url = resolveLocation(loc, url); hops.push(url); continue; }
  const body = typeof res.body === 'string' ? res.body : JSON.stringify(res.body || '');
  const bm = body.match(pathRe);
  if (bm) found = { user: bm[1], id: bm[2] };
  break;
}

if (!found) {
  return [{ json: { ...ctx, ok: false, replyText: '⚠️ Không lấy được ID video từ link:\n' + ctx.rawUrl + '\nHTTP status: ' + (lastStatus ?? 'n/a') + '\n\nHãy gửi link đầy đủ dạng tiktok.com/@tên/video/số (mở video trên trình duyệt rồi copy).' } }];
}
return [{ json: { ...ctx, ok: true, videoUrl: `https://www.tiktok.com/@${found.user}/video/${found.id}`, videoId: found.id } }];
