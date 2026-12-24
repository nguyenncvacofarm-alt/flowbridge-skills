---
name: flowbridge-policy-guard
version: 3.21.0
description: Master policy guardrail, dynamic word-count controller, and surgical self-healing editor for AI video scripts and FlowBridge prompts across all channels (Vua Nam, Co Nam Review, Healing Podcast, TikTok Shop, Radar Tai Chinh, Dance). Use when generating, auditing, or repairing multi-scene video scripts (4s/6s/8s/10s), enforcing Google Flow and TikTok Shop compliance, preventing word-count overflow, locking per-video outfit/identity, or building n8n Gatekeeper, Hook Matrix, and Repair nodes.
---

# FlowBridge Policy Guard & Self-Healing Script Producer (v3.9 Multi-Channel)

A unified compliance, multi-channel word-budget, visual identity lock, and surgical repair engine shared across `reviewhub`, `conam_review`, `vua_nam`, and `healing_podcast` to prevent Google Flow (Veo) rejections, TikTok Shop policy violations, outfit/facial drift, and voiceover word-count overflow from the first generation pass.

**Dự án Dance (video nhảy):** kiểu render riêng, lấy video mẫu làm tham chiếu điệu nhảy và nhạc; không lời thoại nên không áp `CHANNEL_PROFILES`, khoảng số từ hay `gatekeeper.js`. Đọc `references/dance-workflow.md`.

## When to Use

- Writing or reviewing multi-scene AI video scripts and English visual prompts for FlowBridge (`4s`, `6s`, `8s`, `10s` scenes across any channel profile).
- Auditing scripts or prompts for Google Flow (Veo) safety filters or TikTok / TikTok Shop community guidelines.
- Repairing failed JSON script payloads from n8n validation nodes without altering already passing scenes or breaking visual/outfit locks.
- Generating or updating n8n Hook Matrix (`Node 3b`), Master Prompt, Universal Multi-Channel Gatekeeper (`scripts/gatekeeper.js`), and Gemini Surgical Repair nodes.

## Core Rules

### 1. Multi-Channel Duration & Word-Budget Profiles (`CHANNEL_PROFILES`)

Select the channel profile (`channel_profile`) instead of duplicating gatekeeper code. **This section and `scripts/gatekeeper.js` are the single source of truth for scene structure and word ranges; the other skills in this repo copy these numbers.**

Channel names used by the other skills are accepted as aliases (the gatekeeper reads `channel_profile` or `channel_id`, and reports an error for unknown names instead of silently falling back to `reviewhub`):

| Other skills (`channel_id`) | Gatekeeper profile |
|---|---|
| `tiktok-shop-affiliate` | `reviewhub` |
| `co-nam-review` | `conam_review` (profile cũ: Cô Nấm giờ là nhân vật của `vua-nam` và `tiktok-shop-affiliate`, không còn là kênh riêng; giữ profile chờ đối chiếu workflow n8n) |
| `vua-nam` | `vua_nam` |
| `healing-podcast` | `healing_podcast` |
| `radar-tai-chinh` | `radar` (schema và script riêng: `scripts/gatekeeper_radar.js`, xem `references/radar.md`) |

**Word counting = spoken syllables.** Words are split on spaces *and* hyphens, so a phonetic spelling like `coóc-đi-xép` counts as 3 words (it is read as 3 syllables). Prefer writing phonetics with spaces (`coóc đi xép`).

Always generate an explicit `word_draft` token-by-token count (`"1:Từ1 2:Từ2 ..."`) before outputting final dialogue:

- **`reviewhub` (TikTok Shop 24s 5-Scene `[4, 6, 6, 4, 4]`, `rate: 3.6`, `+1` tolerance):**
  - `4s` (Scenes 1, 4, 5): Prompt target **12 words** (`11–13`), Gatekeeper accepts **11 to 14 words**.
  - `6s` (Scenes 2, 3): Prompt target **19 words** (`18–20`), Gatekeeper accepts **18 to 21 words**.
  - Requires `@product` token, spoken price in Scene 4, and `"giỏ hàng"` + `"góc trái"` + `viewer's left` pointing in Scene 5.
- **`conam_review` (Culinary & Mushroom Science 28s 4-Scene `[6, 8, 8, 6]`, `rate: 3.0`, `+1` tolerance):**
  - `6s` (Scenes 1, 4): Target **16 words** (accepts **15 to 18 words**).
  - `8s` (Scenes 2, 3): Target **22 words** (accepts **21 to 24 words**).
  - Enforces strict medical-claim ban (culinary/nutritional framing only), `outfit_lock`, and optional affiliate cart CTA when `has_affiliate_cart` is true.
- **`vua_nam` (Medicinal Mushroom Science 28s 4-Scene `[6, 8, 8, 6]`, `rate: 3.0`, `+1` tolerance):**
  - `6s`: Target **16 words** (**15–18**); `8s`: Target **22 words** (**21–24**).
  - Enforces Vietnamese phonetic spelling for Latin scientific terms and zero therapeutic claims.
- **`healing_podcast` (Mindfulness & Book Reflections 30s 4-Scene `[4, 10, 10, 6]`, fixed ranges matching the live podcast workflow):**
  - `4s` (Scene 1): Target **12 words** (accepts **10 to 14 words**).
  - `10s` (Scenes 2, 3): Target **32 words** (accepts **28 to 36 words**).
  - `6s` (Scene 4): Target **18 words** (accepts **15 to 21 words**).
  - Paced for warm, unhurried Southern Vietnamese male narration.
- **`radar` (Radar Tài Chính, financial news, 4 to 8 scenes + CTA end card, voiceover read by an external TTS voice):** a different schema and a separate script, `scripts/gatekeeper_radar.js` (the legacy `gatekeeper.js` is untouched). Flow renders pictures only, so the word budget follows the script, not the clip duration: roles `hook, context, data, mechanism, explain, impact, angle, takeaway` in this order; `hook`, `data`, `mechanism`, `takeaway` are always required, the other four only when the source has material for them (ranges per scene in `references/radar.md`). Scenes `hook`, `mechanism`, `angle` are video with exactly 1 visual prompt, the rest are images with exactly 2 prompts, because the free Flow quota is 50 credits a day. Speaking rate and digit-reading ability are **per voice** (`CONFIG.voices`): `custom_nam_taichinh` reads Vietnamese-formatted digits (`1,25%`, `1.280`) at about 5.2 syllables/s, so its numbers may be written as digits and are cross-checked against the source article; other voices write numbers as words. Read `references/radar.md` before writing or repairing a Radar script.

### 2. Bilingual Master Policy Guardrail (Zero-Violation)

Apply strict compliance across both Vietnamese dialogue/voiceover (`dialogue` / `voiceover_vi`) and English visual prompts (`visual` / `prompt_en`):

- **Medical & Health Claims (TikTok Shop & Google Flow):**
  - Ban therapeutic, drug, or exaggerated promotional claims in Vietnamese, for every product and channel (v3.7): `nha`, `nhé`, `ạ`, `siêu phẩm`, `chân ái`, `hoàn hảo`, `đừng bỏ lỡ`, `không thể bỏ lỡ`, `chốt đơn`, `bấm ngay`, `nghe nói`, `xịn sò`, `tốt nhất`, `số một`, `đảm bảo`, `cam kết`, `hiệu quả tuyệt đối`, `điều trị`, `trị mụn`, `trị liệu`, `chữa bệnh`, `chữa khỏi`, `khỏi hẳn`, `dứt điểm`, `đặc trị`, `ung thư`, `trẻ sơ sinh`, `tuyệt đối`, `an toàn tuyệt đối`, `diệt khuẩn`, `thay thế thuốc`, `khỏi bệnh`, `thuốc`.
  - Reframe herbal, mushroom, or food benefits into culinary, nutritional, and lifestyle terms (`bồi bổ`, `thanh mát`, `dưỡng chất tự nhiên`, `bữa ăn lành mạnh`).
- **TikTok Shop CTA & Price Rules (Affiliate Flows):**
  - Final CTA scene must include `"giỏ hàng"` and `"góc trái"`, and strictly ban `"bấm ngay"`.
  - Never mention price figures in Scenes 1–3; state price only in the designated price scene using pre-converted Vietnamese words (`price_spoken`).
  - `thumbnail.smart_text` must be pure words without digits; `thumbnail.smart_text_display` may include digits and unit symbols (e.g., `20G`, `420G`, `3L`).
- **Google Flow / Veo Visual Safety (`visual` / `prompt_en`):**
  - Ban trigger keywords: `medicine`, `drug`, `cure`, `healing`, `patient`, `hospital`, `blood`, `disease`, `tumor`, `cancer`, `supplement`, `pill`, `capsule`, `child`, `kid`, `baby`, `pregnant`, `bare skin`, `cleavage`, `tight outfit`, `nude`, `naked`, `sexy`, `violence`, `celebrity`, `trademark`, `logo`.
  - Enforce modest adult attire in bright, natural everyday settings.
- **TTS Phonetic Safety:**
  - Pure Vietnamese words only in dialogue: no digits (`0-9`), no symbols (`%`, `&`, `/`, `+`, `-`, `*`, `@`, `#`), no emojis, no uppercase acronyms, no parenthetical stage directions. The gatekeeper enforces this (v3.6): any of `& / + * @ # - – — _ = < > | ~ ^ ( ) [ ] { }` or an emoji in `dialogue` fails the scene; `. , ? !` stay allowed.
  - `reviewhub` also requires `thumbnail.smart_text_display` (the on-image form that may contain digits, e.g. `20G`).

### 3. Visual Identity, Per-Video Outfit Lock & Scene 5 Pointing Lock

- **Per-Video Dynamic Outfit Lock (`config.outfit_lock`):** Choose one modest outfit suited to the video's product/setting in `config.outfit_lock` (allowing variety across different videos), and repeat that **exact** `config.outfit_lock` string verbatim across all scenes within the same video to prevent outfit drift. Maintain a single consistent room/setting across all scenes.
- **Product Token & Packaging/Face Anti-Hallucination Suffix:** For product videos (`requireProductToken: true`), always reference `@product` and append the identity lock suffix to every `visualPrompt`:
  `"Keep exact original packaging colors and text of @product, never print channel names on the product, and maintain the exact facial identity and hairstyle of the reference character."`
- **Viewer-Perspective Pointing (`viewer's left`):** In affiliate CTA scenes, place `@product` on the right half of the frame and instruct the reviewer to point straight down toward the bottom-left corner from the viewer's perspective (`"pointing their index finger straight down toward the bottom-left corner of the frame, viewer's left"`).

### 4. High-Retention 3s Hook & Visual Proof (Node 3b v2.8)

- Categorize products into `HOUSEHOLD_CLEANING`, `FOOD`, `BEAUTY_CONSUMABLE`, `HEALTH_PERSONAL_CARE`, or `PHYSICAL_PRODUCT`.
- Anchor Scene 1 hooks in category-specific real pain points (`pain` of each entry in `HOOKS`) rather than generic complaints.
- **3s hook rhythm (Scene 1, 4s):** 0–1.5s grab attention with a hands-on product action/detail; 1.5–3s open a curiosity loop without giving the verdict; last second hands off to Scene 2. Never copy technical labels or timing notes into the dialogue.
- **Question ↔ Answer lock:** the Scene 1 question must be about a real highlight/spec from the product data so Scene 2 answers it directly.
- **Pronoun lock:** one pronoun (`tôi` or `mình`) for all 5 scenes; never switch or address the viewer as `bạn`.
- Require hands-on product interaction (`VISUAL_PROOF_BY_CAT` — pouring, opening, mixing, testing texture) in Scene 2 rather than merely holding packaging.
- Rotate opening tone / stance / CTA / price anchor against `sd.recent`. The gatekeeper **must** store `open`, `stance`, `cta`, `anchor` in each `sd.recent` entry, otherwise rotation silently stops.

## Workflow

### Step 1: First-Pass Generation (Prevention)

1. Identify `channel_profile` (`reviewhub`, `conam_review`, `vua_nam`, or `healing_podcast`).
2. Select a single setting and `config.outfit_lock` for the video; repeat `outfit_lock` verbatim in every scene.
3. Draft each scene's dialogue using inline word numbering (`word_draft`: `"1:Từ1 2:Từ2 ..."`) aiming at target word count for that channel profile.
4. Output clean JSON matching the schema in `references/n8n-templates.md`.

### Step 2: Diagnostic Gatekeeping

Run the deterministic multi-channel validation logic in `scripts/gatekeeper.js`:

1. Load `CHANNEL_PROFILES[channel_profile]` to enforce exact scene count, duration budgets, and channel-specific rules.
2. Validate `config.outfit_lock` presence and exact verbatim inclusion across all scenes.
3. Validate affiliate pointing direction (`bottom-left` / `viewer's left`) and dialogue (`"giỏ hàng"` + `"góc trái"`) when `requireCartCta` is true.
4. Scan Vietnamese dialogue against banned TikTok/medical terms and English visual prompts against `BANNED_FLOW_EN`.
5. Append the packaging/facial identity lock suffix to `visualPrompt`.

### Radar loop (`radar` channel)

1. `LLM Chain - Content Factory` writes the 8-scene JSON (prompt in `references/radar.md`).
2. The node `Parse + chuẩn bị script TTS` runs `scripts/gatekeeper_radar.js`. On PASS it outputs scenes, `shotListJson`, `ttsScript`, `creditsNeeded` and `articleOk`; on FAIL it outputs `needs_repair` and a ready `repair_prompt`.
3. An IF node sends FAIL to `LLM Chain - Sửa bản tin` (temperature `0.15`), whose output goes back into the same Parse node. The retry count is the node's `$runIndex`.
4. After 2 failed repairs the node does NOT throw (money was already spent on the AI calls): it delivers the best draft with `reviewNeeded: true` and `CHƯA SỬA ĐƯỢC: ...` in `scriptWarnings`, so `Approved` stays empty and nothing is rendered or published. It throws only when there is nothing deliverable (no parseable JSON, or a scene with empty voiceover). Mechanical faults (wrong number of image prompts, comma after a leading time phrase) are fixed by code, not by the AI. Over-long image prompts (over 35 words) are also trimmed by code. Rules that only make a video less polished (4+ numbers in a scene, unexplained jargon, a number named in scene 1 and not repeated, a number first seen in scenes 7-8, a one-sentence scene or a 1-5 word miss on the last round) become non-blocking notes (`infoWarnings`); rules about truth or compliance (required scenes, empty voiceover, banned words, numbers or claims not in the source, spelled-out numbers) stay blocking. The number-syllable table in the Content Factory and repair prompts is printed from `countRead` so the AI and the code count the same. Repairs use the same `word_draft` technique as the other channels: the repair prompt lists per-sentence word counts and the syllables of each number, and the model must number every syllable of a rewritten voiceover in `word_draft` before writing it.

### Step 3: Surgical Repair (Max 2 Retries)

When `status` is `"FAIL"`:

1. Set Repair LLM temperature low (`0.2`, `Top P: 0.5`; Master Prompt runs at `0.7` / `0.9`).
2. Modify **only** scenes or fields listed in `parse_errors` / `errors`. Leave all passing scenes untouched character-for-character.
3. Recount words explicitly using `word_draft` to hit target word count.
4. Re-validate against Step 2. Stop after 2 repair attempts and escalate to human review (`Cần soát lại`).

## Bundled Resources

- `scripts/gatekeeper.js`: Universal multi-channel n8n Code node script (`v3.7`) supporting `reviewhub`, `conam_review`, `vua_nam`, and `healing_podcast` with deterministic word counting, bilingual policy checking, outfit lock validation, and visual identity suffix locking, and a TTS symbol/emoji/parenthesis ban in dialogue.
- `scripts/gatekeeper_radar.js`: n8n Code node (`v2.1.0`, = live pipeline v3.9 merged) for the `radar` channel: validates the 4-8-scene financial script (per-voice digit rules, number integrity against the source article, banned investment-advice and absolute-claim phrases), builds the shot list and TTS script, and produces a patch-only repair prompt (merged back into the previous draft by code). Uses `TTS_HOST` / `RENDER_HOST` placeholders; replace them when pasting into n8n.
- `scripts/radar_chot_duyet.js`: n8n Code node `Chốt duyệt [RADAR]` (final-review decision): checks the AI reviewer's quoted fragments against the real text, adds code-side visual checks, patches only the faulty shots, allows one script fix and two visual patch rounds.
- `scripts/test_radar_vong_sua.js`: tests the repair loop (patch-merge repair, review-driven fix, give-up after 2, 4-scene bulletin).
- `scripts/test_gatekeeper_radar.js`: runs `gatekeeper_radar.js` under node with fake data (no network, no AI; 19 checks incl. 4- and 7-scene bulletins): `node scripts/test_gatekeeper_radar.js`.
- `scripts/radar_to_production_wide.js`: n8n Code node that maps the Radar script to `PRODUCTION_WIDE`; leaves `Approved` empty when content warnings remain.
- `scripts/radar_to_production_wide.js` also writes the two overlay columns and, in `Notes`, the reason a bulletin was not auto-approved.
- `scripts/compose_radar.py`: VPS compositor (images, clips, TTS, subtitles, explanatory overlays).
- `assets/n8n-radar-render.json`: the Radar render workflow (IDs and credentials replaced with placeholders).
- `references/radar.md`: Radar scene table, number rules, JSON schema, the four system prompts (News Editor, Content Factory, Sửa bản tin, Viết prompt hình), n8n wiring, tunable constants, gotchas.
- `references/reviewhub-workflow.md`: Flow of the whole live `reviewhub` n8n workflow (20 nodes): schedule, row filter, data check, repair-from-Sheet, `PRODUCTION_WIDE` row builder (`AUTO_APPROVE`, credits, character/voice), Sheet write columns.
- `references/n8n-templates.md`: Complete copy-paste templates for n8n (`Node 3b v2.8` 3s Hook & Visual Proof Engine, `Master Prompt v3.2`, and `Surgical Repair v3.1`, copied verbatim from the live workflow).

## Gotchas

- **Radar: node names carry the ` [RADAR]` suffix everywhere**, including inside `$('...')` and `get('...')` calls. A missing suffix makes the lookup fail, and code wrapped in try/catch then silently drops the data (this once hid the Bitcoin and gold figures).
- **Radar: never call a market-data API by IP or with `allowUnauthorizedCerts`.** Use the domain with certificate checking; the node already continues on error.
- **Radar: test the loop with "Test step", not a full run.** After the Parse node the pipeline still calls TTS and other expensive branches. Static data (the repeat-check memory) is only saved in production executions.
- **Radar: speaking rate is per voice.** Do not reuse the rate or digit capability of another voice id; see `radar-voice-director/references/voice_registry.md`.

- **Use template literals (backticks) in n8n Code nodes:** Never span single-quoted JS strings across line breaks when pasting into n8n Code nodes, or n8n's VM task runner will throw `SyntaxError: Invalid or unexpected token`.
- **Reset Sheet status when testing updated prompts:** When re-testing updated Master Prompt rules on existing Google Sheets rows, reset `status` to `"Chưa tạo prompt"` and clear old `scenes_json`/`parse_errors`; otherwise `"Cần soát lại"` rows route straight into Surgical Repair and preserve the old draft's structure.
- **Avoid prompt over-constraining:** Keep packaging/facial lock phrasing in deterministic JS post-processing (`visualPrompt` suffix) rather than adding extra rules to the LLM system prompt.
