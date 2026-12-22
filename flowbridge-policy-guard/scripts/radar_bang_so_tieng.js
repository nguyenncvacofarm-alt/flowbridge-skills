// ==== BẢNG SỐ TIẾNG ĐỌC (Radar) — dán ở ĐẦU node "Chuẩn bị dữ liệu thị trường thật [RADAR]" ====
// Sinh từ gatekeeper_radar.js (khối đếm số y hệt, test_gatekeeper_radar.js kiểm tra không lệch). Đừng sửa tay.
// Tính sẵn số tiếng đọc của mọi con số trong bài gốc + số liệu thị trường, để AI không phải tự đổi số ra tiếng.
const _bangSo = (text) => {
  const countWords = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  const NUMRE = /(?<![\p{L}\p{N}.,])(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(%)?/gu;
  function intSyl(n) {                       // so tieng khi doc so nguyen n
    if (n === 0) return 1;
    const g = [];
    while (n) { g.push(n % 1000); n = Math.floor(n / 1000); }
    let t = 0;
    for (let i = g.length - 1; i >= 0; i--) {
      const v = g[i]; if (!v) continue;
      const a = Math.floor(v / 100), b = Math.floor(v / 10) % 10, c = v % 10, first = i === g.length - 1;
      if (a || !first) t += 2;
      if (b === 0) t += (c ? 1 : 0) + (c && (a || !first) ? 1 : 0);
      else if (b === 1) t += 1 + (c ? 1 : 0);
      else t += 2 + (c ? 1 : 0);
      if (i >= 1) t += 1;                    // nghin, trieu, ty
    }
    return t;
  }
  // dem so tieng khi doc: moi con so duoc quy doi sang so tieng doc uoc tinh
  const countRead = (s) => {
    const t = String(s || '').replace(/S&P/g, ' x x x ').replace(/\b([A-Z]{1,3})(\d{1,4})\b/g, (m, l, d) => ' ' + Array(l.length + intSyl(parseInt(d, 10))).fill('x').join(' ') + ' ').replace(NUMRE, (m, ip, dp, pct) => ' ' + Array(intSyl(parseInt(ip.replace(/\./g, ''), 10)) + (dp ? 1 + dp.length : 0) + (pct ? 2 : 0)).fill('x').join(' ') + ' ');
    return countWords(t);
  };
  const seen = new Set(), out = [];
  for (const m of String(text || '').matchAll(/(?<![\p{L}\p{N}.,])\d+(?:[.,\/]\d+)*%?/gu)) {
    const t = m[0];
    if (seen.has(t)) continue;
    seen.add(t);
    out.push(`${t} = ${countRead(t)} tiếng`);
    if (out.length >= 40) break;
  }
  return out.join('; ');
};
// ==== HẾT BẢNG SỐ TIẾNG ====
