// L6. Code: Tinh chi so + lay transcript
// Cong thuc dung chung voi tiktok-shop-win-products/scripts/analyze_videos.py (breakout, engagement, intent, views/ngay)
const MIN_BREAKOUT = 3;      // views >= 3 lan follower (follower < 1000 tinh la 1000)
const MIN_VIEWS = 20000;     // va it nhat 20.000 views. /hoc! bo qua nguong nay
const INJ = /ignore (all |any )?(the )?(previous|prior|above)|system prompt|you are (now )?(an? )?(ai|assistant|chatgpt|claude)|(bỏ qua|phớt lờ|quên)\s+(mọi|các|tất cả|toàn bộ)?\s*(hướng dẫn|chỉ dẫn|lệnh|yêu cầu)|<\/?\s*(system|instruction|prompt)|\bassistant\s*:/i;

const ctx = $('L3. Code: Giai ma link video').first().json;
const items = $input.all().map((i) => i.json).filter(Boolean);
const it = items.find((x) => !x.errorCode && (x.playCount !== undefined || x.id));
if (!it) {
  const err = items.find((x) => x.errorCode);
  return [{ json: { status: 'error', replyText: '🔴 Apify không lấy được video' + (err ? ' (' + err.errorCode + ')' : '') + '. Kiểm tra video có công khai không.' } }];
}

const num = (v) => { const n = Number(v); return v !== null && v !== undefined && v !== '' && Number.isFinite(n) ? n : null; };
const views = num(it.playCount), likes = num(it.diggCount), comments = num(it.commentCount);
const shares = num(it.shareCount), saves = num(it.collectCount);
const followers = num(it.authorMeta?.fans ?? it.authorMeta?.followers);
if (views === null) return [{ json: { status: 'error', replyText: '🔴 Dữ liệu Apify không có số views, không phân tích được.' } }];

const breakout = followers !== null ? views / Math.max(followers, 1000) : null;
const engagement = views > 0 ? ((likes ?? 0) + (comments ?? 0) + (shares ?? 0) + (saves ?? 0)) / views : null;
const intent = views > 0 ? ((shares ?? 0) + (saves ?? 0)) / views : null;
let created = it.createTimeISO ? Date.parse(it.createTimeISO) : (it.createTime ? Number(it.createTime) * 1000 : NaN);
const ageDays = Number.isFinite(created) ? Math.max((Date.now() - created) / 86400000, 1) : null;
const viewsPerDay = ageDays ? views / ageDays : null;
const r2 = (x, d = 2) => x === null ? null : Math.round(x * 10 ** d) / 10 ** d;

// ----- Transcript tu file phu de (neu actor tra ve subtitleLinks) -----
function parseVtt(text) {
  const lines = String(text).replace(/\r/g, '').split('\n');
  const ts = (s) => s.trim().split(':').reduce((acc, p) => acc * 60 + parseFloat(p.replace(',', '.')), 0);
  const cues = [];
  let i = 0;
  while (i < lines.length) {
    if (/-->/.test(lines[i]) && /\d:\d\d/.test(lines[i])) {
      const start = ts(lines[i].split('-->')[0]);
      i++;
      const buf = [];
      while (i < lines.length && lines[i].trim() !== '') { buf.push(lines[i].replace(/<[^>]+>/g, '').trim()); i++; }
      const t = buf.join(' ').trim();
      if (t && !(cues.length && cues[cues.length - 1].text === t)) cues.push({ start, text: t });
    } else i++;
  }
  return cues;
}
let transcriptFull = '', transcriptFirst3 = '';
const links = it.videoMeta?.subtitleLinks || it.subtitleLinks || [];
if (Array.isArray(links) && links.length) {
  const pick = links.find((l) => /^vi/i.test(String(l.language || l.lang || ''))) || links[0];
  const link = pick && (pick.downloadLink || pick.url || pick.link);
  if (link) {
    try {
      const r = await this.helpers.httpRequest({ method: 'GET', url: link, timeout: 15000 });
      const cues = parseVtt(typeof r === 'string' ? r : JSON.stringify(r));
      transcriptFull = cues.map((c) => c.text).join(' ').slice(0, 2000);
      transcriptFirst3 = cues.filter((c) => c.start < 3.5).map((c) => c.text).join(' ').slice(0, 300);
    } catch (e) { /* khong co transcript, di tiep */ }
  }
}

const caption = String(it.text || '').slice(0, 600);
const hashtags = (it.hashtags || []).map((h) => (typeof h === 'string' ? h : h?.name)).filter(Boolean).slice(0, 12);

if (INJ.test(caption) || INJ.test(transcriptFull)) {
  return [{ json: { status: 'error', replyText: '⚠️ Caption hoặc lời nói trong video có mẫu giống câu lệnh gài, bỏ qua video này.' } }];
}

const base = {
  chatId: ctx.chatId, videoId: ctx.videoId, url: ctx.videoUrl,
  author: it.authorMeta?.name || '', followers, views, likes, comments, shares, saves,
  breakout: r2(breakout), outlier: r2(breakout, 1), engagement: r2(engagement, 4), intent: r2(intent, 4), viewsPerDay: r2(viewsPerDay, 0),
  // dang % giong workflow nghien cuu tuan (sheet Video Analysis)
  engRate: engagement === null ? null : r2(engagement * 100), shareRate: views > 0 ? r2(((shares ?? 0) / views) * 100) : null, saveRate: views > 0 ? r2(((saves ?? 0) / views) * 100) : null,
  durationSec: num(it.videoMeta?.duration), ageDays: r2(ageDays, 1),
  caption, hashtags, transcriptFull, transcriptFirst3, hasTranscript: transcriptFull.length > 0,
};

const f = (n) => (n === null ? '-' : Math.round(n).toLocaleString('vi-VN'));
if (!ctx.force) {
  if (breakout === null) return [{ json: { ...base, status: 'low', replyText: '⚪ Không có số follower của kênh nên chưa đo được độ bứt phá. Muốn lưu bài học, gửi: /hoc! <link>' } }];
  if (views < MIN_VIEWS || breakout < MIN_BREAKOUT) {
    return [{ json: { ...base, status: 'low', replyText: `⚪ Chưa đủ bứt phá để học: ${f(views)} views, ${r2(breakout)} lần số follower (cần từ ${MIN_BREAKOUT} lần và từ ${f(MIN_VIEWS)} views). Muốn ép lưu, gửi: /hoc! <link>` } }];
  }
}
return [{ json: { ...base, status: 'ready' } }];
