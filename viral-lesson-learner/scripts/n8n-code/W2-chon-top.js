// 2. Code: Score & Select Top - reviewhub  (ban va tu workflow nghien cuu tuan)
// Thay doi: doc video tu node Apify, bo video da co trong sheet Video Analysis (cot key), them cot key/nguon.
const TOP_N = 10;          // so video dua vao phan tich AI
const MIN_VIEWS = 50000;   // loc video qua it view
const MAX_AGE_DAYS = 30;   // chi lay video trong N ngay
const now = Date.now();
const known = new Set($('1b. Sheets: Doc Video Analysis - reviewhub').all().map((i) => String(i.json.key || '')).filter(Boolean));
const seen = new Set();
const rows = [];
const REVIEW_KW = /review|đánh giá|danh gia|unbox|mở hộp|dùng thử|test thử|có tốt không|có nên mua|chốt đơn|tiktok ?shop|muasamtiktok|giỏ hàng/i;

for (const it of $('1. Apify: Search Viral Videos - reviewhub').all()) {
  const v = it.json || {};
  if (v.isAd || !v.id || seen.has(v.id)) continue;
  seen.add(v.id);
  if (known.has('video_' + v.id)) continue; // da phan tich o tuan truoc hoac qua /hoc

  const kwText = (v.text || '') + ' ' + (v.hashtags || []).map((h) => h.name).join(' ');
  if (!REVIEW_KW.test(kwText)) continue;

  const views = v.playCount || 0, likes = v.diggCount || 0, comments = v.commentCount || 0;
  const shares = v.shareCount || 0, saves = v.collectCount || 0;
  if (views < MIN_VIEWS) continue;

  const t = v.createTimeISO ? Date.parse(v.createTimeISO) : (v.createTime ? v.createTime * 1000 : NaN);
  const ageDays = isNaN(t) ? null : Math.max((now - t) / 86400000, 1);
  if (ageDays !== null && ageDays > MAX_AGE_DAYS) continue;

  const fans = v.authorMeta?.fans || 0;
  const viewsPerDay = ageDays ? views / ageDays : views;
  const engRate = (likes + comments + shares + saves) / views;
  const shareRate = shares / views, saveRate = saves / views;
  const outlier = views / Math.max(fans, 1000); // view / follower: cao = noi dung thang, khong phai nho kenh to
  const viralScore = Math.round(viewsPerDay * (1 + 20 * (shareRate + saveRate)));
  const hashtags = (v.hashtags || []).map((h) => h.name).filter(Boolean).join(',') || ((v.text || '').match(/#[\p{L}\d_]+/gu) || []).join(',');
  const subs = v.videoMeta?.subtitleLinks || [];
  const sub = subs.find((s) => /vi/i.test(s.language || '')) || subs[0];

  rows.push({
    key: 'video_' + v.id, nguon: 'tuan',
    videoUrl: v.webVideoUrl || '', videoId: v.id, author: v.authorMeta?.name || '', followers: fans,
    caption: (v.text || '').substring(0, 300), hashtags, music: v.musicMeta?.musicName || '',
    duration: v.videoMeta?.duration || 0, isSlideshow: !!v.isSlideshow,
    views, likes, comments, shares, saves,
    ageDays: ageDays ? +ageDays.toFixed(1) : '', viewsPerDay: Math.round(viewsPerDay),
    engRate: +(engRate * 100).toFixed(2), shareRate: +(shareRate * 100).toFixed(2), saveRate: +(saveRate * 100).toFixed(2),
    outlier: +outlier.toFixed(1), viralScore, createTime: v.createTimeISO || '', subtitleUrl: sub?.downloadLink || '',
  });
}
rows.sort((a, b) => b.viralScore - a.viralScore);
return rows.slice(0, TOP_N).map((r, i) => ({ json: { rank: i + 1, ...r } }));
