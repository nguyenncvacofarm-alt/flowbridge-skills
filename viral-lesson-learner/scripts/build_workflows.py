"""Ghep code trong n8n-code/ thanh 3 file workflow n8n (assets/). Chay: python build_workflows.py"""
import json, pathlib, uuid

HERE = pathlib.Path(__file__).parent
OUT = HERE.parent / "assets"
code = lambda n: (HERE / "n8n-code" / n).read_text(encoding="utf-8")
uid = lambda: str(uuid.uuid4())

SHEET_DOC = {"__rl": True, "value": "1dwzPzluXBMqBTWDIRFicP5WDPfESFmeVZPOgv_zmo-4", "mode": "list",
             "cachedResultName": "Thông tin sản phẩm Review",
             "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1dwzPzluXBMqBTWDIRFicP5WDPfESFmeVZPOgv_zmo-4/edit?usp=drivesdk"}
SHEET_TAB = {"__rl": True, "value": "Video Analysis", "mode": "name"}
GS_CRED = {"googleSheetsOAuth2Api": {"id": "jCtmBBmEC0JVTKkF", "name": "Google Sheets account 3"}}
TG_CRED = {"telegramApi": {"id": "mURkF3ZXU1Hd82aZ", "name": "Telegram vidobot"}}

def node(name, typ, ver, params, pos, **extra):
    n = {"parameters": params, "id": uid(), "name": name, "type": typ, "typeVersion": ver, "position": pos}
    n.update(extra)
    return n

def code_node(name, js, pos, notes=None):
    return node(name, "n8n-nodes-base.code", 2, {"jsCode": js}, pos, **({"notes": notes} if notes else {}))

def if_bool(name, expr, pos, notes=None):
    p = {"conditions": {"options": {"caseSensitive": True, "leftValue": "", "typeValidation": "strict", "version": 2},
         "conditions": [{"id": uid(), "leftValue": expr, "rightValue": "", "operator": {"type": "boolean", "operation": "true", "singleValue": True}}],
         "combinator": "and"}, "options": {}}
    return node(name, "n8n-nodes-base.if", 2.2, p, pos, **({"notes": notes} if notes else {}))

def conn(*pairs):
    c = {}
    for src, outs in pairs:
        c[src] = {"main": [[{"node": t, "type": "main", "index": 0} for t in o] for o in outs]}
    return c

L = {k: f"L{k}" for k in range(1, 15)}
N = {
 1: "L1. IF: La lenh /hoc?", 2: "L2. Code: Lay link /hoc", 3: "L3. Code: Giai ma link video", 4: "L4. IF: Co link video?",
 5: "L5. Apify: Lay du lieu video", 6: "L6. Code: Tinh chi so + lay transcript", 7: "L7. IF: Du viral de hoc?",
 8: "L8. Code: Dung prompt Gemini", 9: "L9. Gemini: Rut bai hoc", 10: "L10. Code: Kiem tra bai hoc",
 11: "L11. IF: Bai hoc hop le?", 12: "L12. Sheets: Luu bai hoc", 13: "L13. Telegram: Bao da luu", 14: "L14. Telegram: Bao ket qua/loi",
}
CHAT = "={{ $('" + N[2] + "').first().json.chatId }}"

l1 = node(N[1], "n8n-nodes-base.if", 2.2, {"conditions": {"options": {"caseSensitive": False, "leftValue": "", "typeValidation": "loose", "version": 2},
     "conditions": [{"id": uid(), "leftValue": "={{ $json.message?.text || $json.message?.caption || '' }}", "rightValue": "/hoc",
                     "operator": {"type": "string", "operation": "startsWith"}}], "combinator": "and"}, "options": {}}, [0, 0],
     notes="Nối SAU 'M1. Telegram Trigger - nhan link'. TRUE (tin bắt đầu bằng /hoc) -> L2. FALSE -> nối vào 'M2. Code: Lay link + kiem tra chat ID' như cũ.")
l5 = node(N[5], "@apify/n8n-nodes-apify.apify", 1,
     {"operation": "Run actor and get dataset",
      "actorId": {"__rl": True, "value": "clockworks~tiktok-video-scraper", "mode": "id"},
      "customBody": "={{ JSON.stringify({ postURLs: [$json.videoUrl], resultsPerPage: 1, scrapeRelatedVideos: false, shouldDownloadVideos: false, shouldDownloadCovers: false, shouldDownloadSubtitles: true }) }}"},
     [1760, 0], retryOnFail=True, maxTries=2, waitBetweenTries=5000, onError="continueErrorOutput",
     credentials={"apifyApi": {"id": "Ag6d6wm5uzmPdSGg", "name": "Apify API 2"}},
     notes="Actor clockworks/tiktok-video-scraper (giá free ghi trên trang actor khoảng $3/1.000 video, chưa tính phụ phí phụ đề). Nếu node báo không tìm thấy actor: mở node, chọn lại actor từ danh sách. Chạy thử 1 video rồi xem chi phí trong Apify Console.")
l9 = node(N[9], "n8n-nodes-base.httpRequest", 4.2,
     {"method": "POST", "url": "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      "authentication": "predefinedCredentialType", "nodeCredentialType": "googlePalmApi",
      "sendBody": True, "specifyBody": "json", "jsonBody": "={{ JSON.stringify($json.geminiBody) }}", "options": {"timeout": 60000}},
     [2640, -100], retryOnFail=True, maxTries=2, waitBetweenTries=5000, onError="continueRegularOutput",
     credentials={"googlePalmApi": {"id": "lQP7eXb44hNfdOU8", "name": "Google Gemini(PaLM) Api account"}})
l12 = node(N[12], "n8n-nodes-base.googleSheets", 4.5,
     {"operation": "appendOrUpdate", "documentId": SHEET_DOC, "sheetName": SHEET_TAB,
      "columns": {"mappingMode": "autoMapInputData", "value": {}, "matchingColumns": ["key"], "schema": [], "attemptToConvertTypes": False, "convertFieldsToString": False},
      "options": {}}, [3300, -100], credentials=GS_CRED,
     notes="Ghi vào tab 'Video Analysis' (cùng tab với workflow nghiên cứu tuần). Hàng 1 phải có đủ cột như references/sheet_columns.md, thiếu cột thì dữ liệu cột đó bị bỏ. Mở node và chọn lại tab từ danh sách một lần.")
tg_ok = node(N[13], "n8n-nodes-base.telegram", 1.2, {"chatId": CHAT, "text": "={{ $('" + N[10] + "').first().json.replyText }}", "additionalFields": {"appendAttribution": False, "disable_web_page_preview": True}}, [3520, -100], credentials=TG_CRED)
tg_msg = node(N[14], "n8n-nodes-base.telegram", 1.2, {"chatId": CHAT, "text": "={{ $json.replyText || ('🔴 Lỗi khi học video: ' + ($json.error?.message || 'không rõ')) }}", "additionalFields": {"appendAttribution": False, "disable_web_page_preview": True}}, [2640, 220], credentials=TG_CRED)

WRITE_FORMULA_PARSE = r"""const parseJson = t => { const m = String(t || '').match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : '{}'); };
const meta = $('7. Code: Build Formula Prompt - reviewhub').first().json;
let f = {};
try { f = parseJson($json.text); } catch (e) { f = {}; }
return [{ json: {
  run_date: new Date().toISOString().slice(0, 10),
  videos_analyzed: meta.videosAnalyzed,
  avg_duration_sec: meta.avgDuration,
  ideal_duration: JSON.stringify(f.ideal_duration_sec || {}),
  hook_patterns: JSON.stringify(f.top_hook_patterns || []),
  scene_formula: JSON.stringify(f.scene_formula || {}),
  cta_patterns: JSON.stringify(f.cta_patterns || []),
  hashtag_patterns: JSON.stringify(f.caption_hashtag_patterns || []),
  dos: JSON.stringify(f.do || []),
  donts: JSON.stringify(f.dont || []),
  script_template: f.script_template_vi || '',
  raw_json: JSON.stringify(f)
} }];"""

learn = {"nodes": [
  l1,
  code_node(N[2], code("L2-lay-link.js"), [220, 0]),
  code_node(N[3], code("L3-giai-ma-link.js"), [440, 0], "Chưa kiểm chứng đọc redirect link rút gọn trên n8n thật. Nếu báo không lấy được ID, gửi link đầy đủ dạng tiktok.com/@tên/video/số."),
  if_bool(N[4], "={{ $json.ok }}", [660, 0]),
  l5,
  code_node(N[6], code("L6-chi-so-transcript.js"), [1980, 0], "Ngưỡng MIN_BREAKOUT, MIN_VIEWS ở đầu node. Tên trường dữ liệu video (playCount, authorMeta.fans, videoMeta.subtitleLinks...) theo schema clockworks; kiểm lại ở lần chạy đầu."),
  if_bool(N[7], "={{ $json.status === 'ready' }}", [2200, 0]),
  code_node(N[8], code("L8-dung-prompt.js"), [2420, -100]),
  l9,
  code_node(N[10], code("L10-kiem-tra-bai-hoc.js"), [2860, -100]),
  if_bool(N[11], "={{ $json.status === 'saved' }}", [3080, -100]),
  l12, tg_ok, tg_msg,
], "connections": conn(
  (N[1], [[N[2]], []]), (N[2], [[N[3]]]), (N[3], [[N[4]]]), (N[4], [[N[5]], [N[14]]]),
  (N[5], [[N[6]], [N[14]]]), (N[6], [[N[7]]]), (N[7], [[N[8]], [N[14]]]), (N[8], [[N[9]]]),
  (N[9], [[N[10]]]), (N[10], [[N[11]]]), (N[11], [[N[12]], [N[14]]]), (N[12], [[N[13]]])),
 "pinData": {}, "meta": {"templateCredsSetupCompleted": True}}

writer = {"nodes": [
  node("3d-1. Sheets: Doc Video Analysis - reviewhub", "n8n-nodes-base.googleSheets", 4,
       {"documentId": SHEET_DOC, "sheetName": SHEET_TAB, "options": {}}, [0, 0], alwaysOutputData=True, continueOnFail=True, credentials=GS_CRED,
       notes="Đọc tab Video Analysis. Lỗi hoặc tab trống thì vẫn đi tiếp, workflow viết không bị chặn."),
  code_node("3d-2. Code: Gom bai hoc video - reviewhub", code("3d2-gom-bai-hoc.js"), [240, 0],
            "Nối: 'IF: Dong sua lai?' nhánh KHÔNG -> 3d-1 -> 3d-2 -> 'LLM Chain - Master Prompt - reviewhub'. Bảng NGANH_KW ở đầu node là phép khớp ngành thô, chỉnh theo giá trị category_group thật của 3b."),
], "connections": conn(("3d-1. Sheets: Doc Video Analysis - reviewhub", [["3d-2. Code: Gom bai hoc video - reviewhub"]])),
 "pinData": {}, "meta": {"templateCredsSetupCompleted": True}}

# ---------------- Workflow nghien cuu tuan (ban va) ----------------
WK = "- reviewhub"
W = {k: v + " " + WK for k, v in {
  0: "Schedule Trigger", 1: "1. Apify: Search Viral Videos", "1b": "1b. Sheets: Doc Video Analysis", 2: "2. Code: Score & Select Top",
  3: "3. Code: Transcript + Prompt", 4: "4. Qwen: Analyze Video", "4b": "4b. Chat Model: Analyze", 5: "5. Code: Parse Analysis",
  6: "6. Sheets: Save Video Analysis", 7: "7. Code: Build Formula Prompt", 8: "8. Qwen: Synthesize Formula", "8b": "8b. Chat Model: Formula",
  9: "9. Code: Parse Formula", 10: "10. Sheets: Save Formula"}.items()}
APIFY_BODY = {"hashtags": ["reviewsanpham", "reviewtiktokshop", "reviewdogiadung", "reviewmypham", "muasamtiktok"],
  "searchQueries": ["review sản phẩm dùng thử", "có nên mua review"], "resultsPerPage": 20, "searchSection": "/video", "excludePinnedPosts": True,
  "shouldDownloadSubtitles": True, "shouldDownloadVideos": False, "shouldDownloadCovers": False, "shouldDownloadSlideshowImages": False}
QWEN_CRED = {"alibabaCloudApi": {"id": "M6zaccFmRu1P1JPQ", "name": "Alibaba Cloud account 2"}}
def chain(name, system, pos):
    return node(name, "@n8n/n8n-nodes-langchain.chainLlm", 1.4, {"promptType": "define", "text": "={{ $json.userPrompt }}",
        "messages": {"messageValues": [{"message": system}]}}, pos, retryOnFail=True, maxTries=3, waitBetweenTries=3000, onError="continueRegularOutput")
weekly = {"nodes": [
  node(W[0], "n8n-nodes-base.scheduleTrigger", 1.2, {"rule": {"interval": [{"field": "weeks", "triggerAtDay": [1], "triggerAtHour": 9}]}}, [336, 752]),
  node(W[1], "@apify/n8n-nodes-apify.apify", 1, {"operation": "Run actor and get dataset", "actorId": {"__rl": True, "value": "clockworks~tiktok-scraper", "mode": "id"},
       "customBody": "={{ JSON.stringify(" + json.dumps(APIFY_BODY, ensure_ascii=False) + ") }}"}, [592, 752], retryOnFail=True, maxTries=2, waitBetweenTries=5000,
       credentials={"apifyApi": {"id": "Ag6d6wm5uzmPdSGg", "name": "Apify API 2"}},
       notes="Đổi từ HTTP run-sync (giới hạn 300 giây) sang node Apify để chờ run xong. Nếu báo không tìm thấy actor, mở node chọn lại actor clockworks/tiktok-scraper từ danh sách."),
  node(W["1b"], "n8n-nodes-base.googleSheets", 4, {"documentId": SHEET_DOC, "sheetName": SHEET_TAB, "options": {}}, [720, 752], alwaysOutputData=True, continueOnFail=True, credentials=GS_CRED,
       notes="Đọc khóa video đã có để không phân tích lại."),
  code_node(W[2], code("W2-chon-top.js"), [848, 752]),
  code_node(W[3], code("W3-transcript-prompt.js"), [1120, 752]),
  chain(W[4], "Bạn là chuyên gia phân tích video review sản phẩm TikTok Shop Việt Nam. Nhiệm vụ: mổ xẻ vì sao video viral để rút cơ chế tái sử dụng. Chỉ trả về đúng 1 JSON object, không markdown, không giải thích thêm. Mọi nội dung viết bằng tiếng Việt có dấu đầy đủ.", [1376, 752]),
  node(W["4b"], "@n8n/n8n-nodes-langchain.lmChatAlibabaCloud", 1, {"options": {"temperature": 0.3}}, [1376, 960], credentials=QWEN_CRED,
       notes="Chưa chọn model. Chọn model Qwen có thật trong danh sách của n8n."),
  code_node(W[5], code("W5-parse-phan-tich.js"), [1760, 752]),
  node(W[6], "n8n-nodes-base.googleSheets", 4.5, {"operation": "appendOrUpdate", "documentId": SHEET_DOC, "sheetName": SHEET_TAB,
       "columns": {"mappingMode": "autoMapInputData", "value": {}, "matchingColumns": ["key"], "schema": [], "attemptToConvertTypes": False, "convertFieldsToString": False}, "options": {}},
       [2016, 640], credentials=GS_CRED, notes="Sửa: bản cũ để defineBelow không map cột nào. Giờ tự map theo tên cột và khớp theo key."),
  code_node(W[7], code("W7-prompt-cong-thuc.js"), [2016, 864]),
  chain(W[8], "Bạn là head of content cho kênh review sản phẩm TikTok Shop VN. Tổng hợp nhiều video viral thành CÔNG THỨC thực thi được. Chỉ trả về đúng 1 JSON object, không markdown, không giải thích thêm. Mọi nội dung viết bằng tiếng Việt có dấu đầy đủ.", [2288, 864]),
  node(W["8b"], "@n8n/n8n-nodes-langchain.lmChatAlibabaCloud", 1, {"model": "qwen4-max", "options": {"temperature": 0.4}}, [2288, 1088], credentials=QWEN_CRED,
       notes="Tên model 'qwen4-max' chưa chắc có thật. Kiểm lại."),
  code_node(W[9], WRITE_FORMULA_PARSE, [2656, 864]),
  node(W[10], "n8n-nodes-base.googleSheets", 4, {"operation": "append", "documentId": SHEET_DOC, "sheetName": {"__rl": True, "value": "Formula", "mode": "name"},
       "columns": {"mappingMode": "autoMapInputData", "value": {}, "matchingColumns": [], "schema": [], "attemptToConvertTypes": False, "convertFieldsToString": False}, "options": {}},
       [2912, 864], credentials=GS_CRED),
], "connections": {**conn((W[0], [[W[1]]]), (W[1], [[W["1b"]]]), (W["1b"], [[W[2]]]), (W[2], [[W[3]]]), (W[3], [[W[4]]]), (W[4], [[W[5]]]),
      (W[5], [[W[6], W[7]]]), (W[7], [[W[8]]]), (W[8], [[W[9]]]), (W[9], [[W[10]]])),
  W["4b"]: {"ai_languageModel": [[{"node": W[4], "type": "ai_languageModel", "index": 0}]]},
  W["8b"]: {"ai_languageModel": [[{"node": W[8], "type": "ai_languageModel", "index": 0}]]}},
 "pinData": {}, "meta": {"templateCredsSetupCompleted": True}}
(OUT / "n8n-nghien-cuu-viral-tuan.json").write_text(json.dumps(weekly, ensure_ascii=False, indent=2), encoding="utf-8")

OUT.mkdir(exist_ok=True)
(OUT / "n8n-hoc-video-viral.json").write_text(json.dumps(learn, ensure_ascii=False, indent=2), encoding="utf-8")
(OUT / "n8n-bai-hoc-cho-viet-noi-dung.json").write_text(json.dumps(writer, ensure_ascii=False, indent=2), encoding="utf-8")
print("ok")
