// Code node "Báo kết quả nạp kho": bao nhiêu đề xuất, bao nhiêu qua kiểm, bao nhiêu vào kho, vì sao bị loại, và bước AI nào lỗi.
const s = v => String(v ?? '').trim();
const rows = $('Bỏ câu trùng nghĩa').all().map(i => i.json);
const st = (() => { try { return $('Gộp soát diễn đạt').first().json.stats || {}; } catch (e) { return {}; } })();
const ok = fn => { try { return !!fn(); } catch (e) { return false; } };
const txt = n => { const j = $(n).first().json; return typeof j.text === 'string' ? j.text : j.candidates[0].content.parts.map(p => p.text || '').join(''); };
const ready = rows.filter(r => !s(r['Trạng thái']));
const reasons = {};
rows.filter(r => s(r['Trạng thái'])).forEach(r => { const m = s(r['Nguồn']).match(/^Nháp vì: ([^|]+)/); const k = m ? m[1].trim() : 'khác'; reasons[k] = (reasons[k] || 0) + 1; });
return [{ json: {
  de_xuat_boi_AI: st.de_xuat, qua_kiem_bang_chung: st.qua_kiem_bang_chung, vao_kho_dung_duoc: ready.length, vao_kho_nhap: rows.length - ready.length,
  bi_loai_vi: st.bi_loai_vi || {}, nhap_vi: reasons,
  buoc_AI_chay_duoc: {
    'Nghĩ câu hỏi đời thường': ok(() => JSON.parse(txt('Nghĩ câu hỏi đời thường').match(/\{[\s\S]*\}/)[0])),
    'Rút đề tài từ bài': ok(() => JSON.parse(txt('Rút đề tài từ bài').match(/\{[\s\S]*\}/)[0])),
    'Soát diễn đạt': ok(() => JSON.parse(txt('Soát diễn đạt').match(/\{[\s\S]*\}/)[0])),
    'Soát trùng nghĩa': ok(() => JSON.parse(txt('Soát trùng nghĩa').match(/\{[\s\S]*\}/)[0]))
  }
} }];
