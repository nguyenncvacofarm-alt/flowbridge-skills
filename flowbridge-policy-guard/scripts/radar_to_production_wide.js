// NODE: CHUYỂN ĐỔI SCHEMA → PRODUCTION_WIDE
// - Cột của WF sinh prompt: Video_ID (= jobId), Video_Title, Approved, Status khởi tạo, Run_Date, Default_Voice, Narrative_Angle, S#_Role/Voiceover/Prompt/Stat
// - Cột của WF render: Render_Start, Retry_Count, Drive_Link, Error_Log, Clips_JSON, Notes, S#_Status, S#_Task_ID -> luôn để rỗng

const items = $input.all();

function firstValue(obj, keys, fallback = '') {
  for (const key of keys) {
    const value = obj?.[key];
    if (value !== undefined && value !== null && value !== '') return value;
  }
  return fallback;
}

function toText(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function parseJSON(value, fallback = null) {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'object') return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

function getScenes(g) {
  if (Array.isArray(g.scenes)) return g.scenes;
  for (const source of [g.scenesJson, g.clipsJson, g.videoClips]) {
    const parsed = parseJSON(source);
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed?.scenes)) return parsed.scenes;
    if (Array.isArray(parsed?.clips)) return parsed.clips;
  }
  return [];
}

function getShots(scene, allShots, sceneIndex) {
  let shots = Array.isArray(scene?.shots) ? [...scene.shots] : [];
  if (shots.length === 0 && Array.isArray(allShots)) {
    const sid = Number(firstValue(scene, ['id', 'sceneId'], sceneIndex + 1));
    shots = allShots.filter(shot =>
      Number(firstValue(shot, ['sceneId', 'scene_id', 'scene'])) === sid
    );
  }
  return shots.sort((a, b) =>
    Number(firstValue(a, ['shot', 'shotNumber'], 0)) -
    Number(firstValue(b, ['shot', 'shotNumber'], 0))
  );
}

// Chot chan cuoi: bo tu lam hinh toi (dao dien hinh anh hay them du da dan "sang")
function brighten(p) {
  return p.replace(/\bdimly[ -]lit\b/gi, 'well lit').replace(/\bdim\b/gi, 'warmly lit')
    .replace(/\bdusk\b/gi, 'late afternoon').replace(/\b(dark|moody|gloomy)\b,?\s*/gi, '');
}

return items.map((item) => {
  const g = item.json || {};
  const scenes = getScenes(g);

  const shotListParsed = parseJSON(firstValue(g, ['shotListJson', 'shot_list_json']), []);
  const allShots = Array.isArray(shotListParsed) ? shotListParsed : [];

  // Video_ID = jobId (đã duy nhất từ node "Kiểm tra prompt hình")
  const uniqueVideoId = toText(g.jobId);
  if (!uniqueVideoId) throw new Error('Thiếu jobId từ node Kiểm tra prompt hình.');

  // Duyệt tự động chỉ khi script PASS, không cần sửa và không còn cảnh báo nội dung
  const passed = g.parse_status === 'PASS' && !g.needs_repair && g.articleOk !== false && !g.reviewNeeded;   // chỉ có tóm tắt RSS thì để duyệt tay

  const output = {
    Video_ID: uniqueVideoId,
    Video_Title: toText(firstValue(g, ['tieuDeSEO', 'sourceTitle', 'videoTitle', 'Video_Title'])),
    Approved: passed ? 'TRUE' : '',
    Status: 'PENDING',
    Render_Start: '',                 // WF render ghi (mili giây)
    Run_Date: toText(firstValue(g, ['generatedAt', 'Run_Date', 'runDate'], '')),
    Retry_Count: '',                  // WF render quản lý
    Credits_Total: toText(firstValue(g, ['creditsNeeded', 'Credits_Total', 'creditsTotal'], '')),
    Default_Voice: toText(firstValue(g, ['Default_Voice', 'defaultVoice', 'voice', 'voiceId'])),
    Narrative_Angle: toText(firstValue(g, ['narrativeAngle', 'Narrative_Angle'])),
    Drive_Link: '',                   // WF render ghi
    Error_Log: '',                    // WF render ghi
    Clips_JSON: '',                   // WF render ghi (nhật ký clip)
    Notes: g.reviewNotes || (`Người nghe: ${g.nguoiCanNghe || ''} | Thông điệp: ${g.thongDiep || ''}` + (g.infoNotes ? ' ## LƯU Ý NHẸ (không chặn): ' + g.infoNotes : ''))        // lý do chưa tự duyệt
  };

  for (let i = 1; i <= 8; i++) {
    const scene = scenes.find((s, index) =>
      Number(firstValue(s, ['id', 'sceneId'], index + 1)) === i
    );
    const shots = scene ? getShots(scene, allShots, i - 1) : [];
    const stat = scene?.stat || {};

    output[`S${i}_Role`] = toText(firstValue(scene, ['role', 'Role']));
    output[`S${i}_Voiceover`] = toText(firstValue(scene, [
      'voiceoverTts', 'voiceover', 'Voiceover', 'voiceOver', 'voiceoverText', 'vo', 'narration'
    ]));
    output[`S${i}_Prompt_1`] = brighten(toText(firstValue(scene, ['prompt1', 'Prompt_1'],
      firstValue(shots[0], ['prompt', 'Prompt', 'prompt_1']))));
    output[`S${i}_Prompt_2`] = brighten(toText(firstValue(scene, ['prompt2', 'Prompt_2'],
      firstValue(shots[1], ['prompt', 'Prompt', 'prompt_2']))));
    if (i === 4 || i === 5) output[`S${i}_Overlay`] = toText(scene?.overlay);   // can co cot S4_Overlay, S5_Overlay trong sheet
    output[`S${i}_Stat_Value`] = toText(firstValue(scene, ['statValue', 'Stat_Value', 'stat_value'],
      firstValue(stat, ['value'])));
    output[`S${i}_Stat_Label`] = toText(firstValue(scene, ['statLabel', 'Stat_Label', 'stat_label'],
      firstValue(stat, ['label'])));
    output[`S${i}_Status`] = '';      // WF render ghi
    output[`S${i}_Task_ID`] = '';     // WF render ghi
  }

  return { json: output };
});