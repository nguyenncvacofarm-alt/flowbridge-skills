#!/usr/bin/env node
// Thu vong sua cua Radar (khong goi AI/mang): Gatekeeper sua theo phan doi, buoc duyet sua loi doc, het luot thi throw, ban 4 scene.
//   node scripts/test_radar_vong_sua.js
const fs=require('fs');
const parse=fs.readFileSync(__dirname+'/gatekeeper_radar.js','utf8'), chot=fs.readFileSync(__dirname+'/radar_chot_duyet.js','utf8');
const L={hook:26,context:32,data:32,mechanism:30,explain:36,impact:32,angle:28,takeaway:30};
const W='nhà đầu tư theo dõi sát diễn biến của thị trường trong phiên giao dịch này khi nhiều nhóm cổ phiếu lớn điều chỉnh cùng lúc và dòng tiền luân chuyển giữa các ngành còn dòng vốn ngoại vẫn giữ nhịp thận trọng'.split(' ');
const cap=s=>s[0].toUpperCase()+s.slice(1);
function vo(n,off=0){const a=Array.from({length:n},(_,i)=>W[(i+off)%W.length]);const h=Math.floor(n/2);return cap(a.slice(0,h).join(' '))+'. '+cap(a.slice(h).join(' '))+'.'}
function content(){const scenes=Object.keys(L).map((r,i)=>({role:r,voiceover:vo(L[r],i),stat:null,visual:['hook','mechanism','angle'].includes(r)?['Wide aerial view of a city skyline at sunrise with soft clouds moving slowly']:['Close view of a stock board in a calm trading room','Abstract coins and a small green plant on a wooden desk']}));
 return {scenes,scriptTiktok:'-',tieuDeSEO:'Thị trường chờ tin',tieuDeThumbnail:'Chờ tin mới',moTaYoutube:'m',hashtags:['#a'],nhanDinhNgan:'n',yTuongTiepTheo:['a','b','c'],deXuatHinhAnh:['a'],thayDoiNhanDinh:'neutral',narrativeAngle:'question'}}
function runParse(text,runIndex,nodes){const art={json:{data:'tin',articleOk:true,chosen:{title:'t',link:'l'},text:''}};
 const $=(n)=>{ if(nodes[n]) return {first:()=>nodes[n],last:()=>nodes[n]}; if(/Chuẩn bị dữ liệu|Trích nội dung|News Editor/.test(n)) return {first:()=>art,last:()=>art}; throw new Error('chưa chạy '+n)};
 return new Function('$input','$','$runIndex','$getWorkflowStaticData',parse)({first:()=>({json:{text}})},$,runIndex,()=>({}))[0].json}
let ok=0,bad=0;const T=(n,c,d='')=>{c?ok++:bad++;console.log(c?'ĐẠT':'LỖI',n,c?'':d)};
// S1: Gatekeeper tự sửa theo phần đổi
let c=content();c.scenes[1].voiceover='Câu ngắn. Câu hai ngắn.';
const o0=runParse(JSON.stringify(c),0,{});
T('S1a lần 0 FAIL, có base_json',o0.needs_repair&&o0.base_json&&o0.retry_count===0,JSON.stringify(o0).slice(0,200));
const fixed={scenes:[{role:'context',voiceover:vo(32,5)}]};
const o1=runParse(JSON.stringify(fixed),1,{'Cần sửa bản tin? [RADAR]':{json:o0}});
T('S1b bản sửa chỉ có 1 scene được ghép vào bản trước → PASS',o1.parse_status==='PASS'&&o1.scenes.length===9&&o1.scenes[1].voiceover===vo(32,5)&&o1.scenes[0].voiceover===vo(26,0),JSON.stringify(o1).slice(0,300));
// S2: bước duyệt chê lời đọc scene data → sửa theo phần đổi → Parse
const g={...o1,jobId:'j',fix_script_n:0,fix_visual_n:0};
const target=g.scenes[2].voiceover.split(' ').slice(0,4).join(' ');
const critic=JSON.stringify({loi_kich_ban:[{sceneId:3,truong:'loi_doc',doan_sai:target,loi:'sai',goi_y:'bỏ'}],loi_hinh:[]});
const nodes2={'Kiểm tra prompt hình [RADAR]':{json:g},'LLM Chain - Content Factory [RADAR]':{json:{text:'x'}},'Chuẩn bị dữ liệu thị trường thật [RADAR]':{json:{data:'tin'}}};
const $c=(n)=>{if(nodes2[n])return{first:()=>nodes2[n],last:()=>nodes2[n]};throw new Error(n)};
const ch=new Function('$input','$','$runIndex','$getWorkflowStaticData',chot)({first:()=>({json:{text:critic}})},$c,0,()=>({}))[0].json;
T('S2a Chốt duyệt: fixScript, đếm vòng, base_json',ch.fixScript===true&&ch.fix_script_n===1&&ch.base_json&&/CHỈ trả về PHẦN SỬA/.test(ch.repair_prompt),JSON.stringify({f:ch.fixScript,n:ch.fix_script_n,b:!!ch.base_json}));
const o2=runParse(JSON.stringify({scenes:[{role:'data',voiceover:vo(32,9)}]}),1,{'Chốt duyệt [RADAR]':{json:ch},'Cần sửa lời? [RADAR]':{json:ch},'Cần sửa bản tin? [RADAR]':{json:o0}});
T('S2b Parse sau bước duyệt: retry=0, ghép đúng vào bản đã duyệt → PASS',o2.parse_status==='PASS'&&o2.retry_count===0&&o2.scenes[2].voiceover===vo(32,9)&&o2.scenes[1].voiceover===vo(32,5),JSON.stringify(o2).slice(0,300));
// S2c: ban sua cua buoc duyet hong luat cung (1 cau) -> giu loi doc cu, van PASS
{const o=runParse(JSON.stringify({scenes:[{role:'data',voiceover:'Chỉ một câu thôi.'}]}),1,{'Chốt duyệt [RADAR]':{json:ch},'Cần sửa lời? [RADAR]':{json:ch},'Cần sửa bản tin? [RADAR]':{json:o0}});
 T('S2c bản sửa của bước duyệt chỉ 1 câu → giữ lời đọc cũ, vẫn PASS, có cảnh báo',o.parse_status==='PASS'&&o.scenes[2].voiceover===o1.scenes[2].voiceover&&/giữ lời đọc cũ/.test(o.scriptWarnings),JSON.stringify({s:o.parse_status,w:o.scriptWarnings}).slice(0,240))}
// S2e: canh TUY CHON (angle) bi che, ban sua cua buoc duyet khong dat -> BO HAN canh do, van PASS, khong chan duyet vi canh nay
{const o=runParse(JSON.stringify({scenes:[{role:'angle',voiceover:'Chỉ một câu thôi.'}]}),1,{'Chốt duyệt [RADAR]':{json:ch},'Cần sửa lời? [RADAR]':{json:ch},'Cần sửa bản tin? [RADAR]':{json:o0}});
 T('S2e cảnh tùy chọn (angle) sửa không đạt → bỏ hẳn cảnh, PASS',o.parse_status==='PASS'&&!o.scenes.some(x=>x.role==='angle')&&o.scenes.length===o1.scenes.length-1&&/BỎ HẲN/.test(o.infoWarnings)&&!/BỎ HẲN/.test(o.blockWarnings),JSON.stringify({s:o.parse_status,n:o.scenes&&o.scenes.length,i:o.infoWarnings,b:o.blockWarnings}).slice(0,260))}
// S2g: ban sua cua buoc duyet cho canh BAT BUOC (data) chi 1 cau nhung dung khoang tieng va khong cau qua 30 tieng -> NHAN (dung su that uu tien hon kieu dang)
{const fixed='Nhà đầu tư theo dõi sát diễn biến của thị trường trong phiên này khi nhiều nhóm cổ phiếu lớn điều chỉnh cùng lúc và dòng tiền luân chuyển.';
 const o=runParse(JSON.stringify({scenes:[{role:'data',voiceover:fixed}]}),1,{'Chốt duyệt [RADAR]':{json:ch},'Cần sửa lời? [RADAR]':{json:ch},'Cần sửa bản tin? [RADAR]':{json:o0}});
 const d=o.scenes&&o.scenes.find(x=>x.role==='data');
 T('S2g cảnh bắt buộc: bản sửa 1 câu đúng khoảng tiếng được nhận, không bị giữ lời cũ',d&&d.voiceover===fixed&&!/giữ lời đọc cũ/.test(o.blockWarnings||''),JSON.stringify({st:o.parse_status,b:o.blockWarnings,i:o.infoWarnings,e:o.parse_errors}))}
// S2h: AI tra them canh KHONG nam trong danh sach loi -> code bo phan do, giu nguyen canh cu
{const o=runParse(JSON.stringify({scenes:[{role:'context',voiceover:vo(32,5)},{role:'data',voiceover:'Cảnh data bị đổi ngoài ý muốn. Cảnh này không nằm trong danh sách lỗi.'}]}),1,{'Cần sửa bản tin? [RADAR]':{json:o0}});
 const d=o.scenes&&o.scenes.find(x=>x.role==='data');
 T('S2h cảnh không nằm trong danh sách lỗi bị AI sửa lỡ → code giữ nguyên cảnh cũ',JSON.stringify(o0.repair_roles)==='["context"]'&&d&&d.voiceover===vo(32,2)&&/không nằm trong danh sách lỗi/.test(o.infoWarnings||''),JSON.stringify({r:o0.repair_roles,d:d&&d.voiceover,i:o.infoWarnings,st:o.parse_status}))}
// S2f: Notes tach 2 phan: ly do chan / luu y nhe
{const g2={...o1,scenes:o1.scenes.map(x=>({...x,shots:[]})),shotListJson:'[]',reviewNeeded:true,blockWarnings:'Scene 3: kết luận vượt bài gốc',infoWarnings:'Scene 4: bỏ đồ họa',promptWarnings:'chỉ 3/8 shot có người',fix_script_n:0,fix_visual_n:0};
 const n2={'Kiểm tra prompt hình [RADAR]':{json:g2},'LLM Chain - Content Factory [RADAR]':{json:{text:'x'}},'Chuẩn bị dữ liệu thị trường thật [RADAR]':{json:{data:'tin'}}};
 const $2=(n)=>{if(n2[n])return{first:()=>n2[n],last:()=>n2[n]};throw new Error(n)};
 const c2=new Function('$input','$','$runIndex','$getWorkflowStaticData',chot)({first:()=>({json:{text:JSON.stringify({loi_kich_ban:[],loi_hinh:[]})}})},$2,0,()=>({}))[0].json;
 T('S2f Notes tách "LÝ DO CHƯA DUYỆT" và "LƯU Ý NHẸ (không chặn)"',/^LÝ DO CHƯA DUYỆT: Scene 3: kết luận vượt bài gốc ## LƯU Ý NHẸ \(không chặn\): Scene 4: bỏ đồ họa \| chỉ 3\/8 shot có người$/.test(c2.reviewNotes),c2.reviewNotes)}
// S2d: lenh sua cua buoc duyet co rang buoc >=2 cau va so tieng
T('S2d lệnh sửa của bước duyệt có ràng buộc ≥2 câu và số tiếng',/ÍT NHẤT 2 câu/.test(ch.repair_prompt)&&/RÀNG BUỘC/.test(ch.repair_prompt),ch.repair_prompt.slice(-400));
// S3: hết lượt vẫn sai -> throw
{const o=runParse(JSON.stringify(c),2,{'Cần sửa bản tin? [RADAR]':{json:o0}});T('S3 hết 2 lượt vẫn sai → vẫn giao bản nháp, cần duyệt tay',o.parse_status==='PASS'&&o.reviewNeeded===true&&/CHƯA SỬA ĐƯỢC/.test(o.scriptWarnings),JSON.stringify(o).slice(0,200))}
try{runParse('không phải json',2,{});T('S3b không có gì để giao → throw',false)}catch(e){T('S3b không có gì để giao → throw',/không đạt sau 2 lần sửa/.test(e.message),e.message)}
// S4: bản tin 4 scene
let c4=content();c4.scenes=c4.scenes.filter(s=>['hook','data','mechanism','takeaway'].includes(s.role));
const o4=runParse(JSON.stringify(c4),0,{});T('S4 bản 4 scene → PASS',o4.parse_status==='PASS',JSON.stringify(o4).slice(0,200));
// S5: bước duyệt trả "[]" (không có lỗi) -> hợp lệ, không có lỗi; trả rỗng thì vẫn không hợp lệ
{const run=(t)=>new Function('$input','$','$runIndex','$getWorkflowStaticData',chot)({first:()=>({json:{text:t}})},$c,0,()=>({}))[0].json;
 const e1=run('[]'),e2=run('');
 T('S5a "[]" = không có lỗi: không ghi "không hợp lệ"',!/không trả kết quả hợp lệ/.test(e1.reviewNotes||''),e1.reviewNotes);
 T('S5b trả rỗng (lỗi API) vẫn bị coi là không hợp lệ',/không trả kết quả hợp lệ/.test(e2.reviewNotes||''),e2.reviewNotes);}
console.log(`${ok}/${ok+bad} đạt`);process.exit(bad?1:0);
