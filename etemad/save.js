/* اعتماد: الحفظ المنظم (مجلد على الجهاز أو درايف أو ملف ZIP) */
const CFG=Object.assign({mode:'folder',cal:'g',auto:1,bk:'d',cid:'',last:0,lastBk:0},LS('etemad_save',{}));
const keep=()=>PUT('etemad_save',CFG);
const XL='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
let DIR=null,TOK=null,TEXP=0,saving=0,lastSync=0;const DIDS={};

/* ===== أسماء المجلدات ===== */
const clean=s=>String(s).replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().slice(0,60).replace(/[. ]+$/,'')||'بدون اسم';
function parts(ms){const d=new Date(ms),p=n=>String(n).padStart(2,'0');let y=d.getFullYear(),m=d.getMonth()+1,dd=d.getDate();
 if(CFG.cal=='h'){const f={};new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).forEach(x=>f[x.type]=parseInt(x.value));y=f.year;m=f.month;dd=f.day}
 return{y:y+(CFG.cal=='h'?'هـ':''),d:y+'-'+p(m)+'-'+p(dd),t:p(d.getHours())+'-'+p(d.getMinutes())}}
function folderOf(c){track(c);const k='f'+CFG.cal;if(!c[k]){const q=parts(c.log[0].at);let n=q.d+'_'+q.t+' - '+clean(c.title);if(S.c.some(x=>x!==c&&x[k]&&x[k][1]===n))n+=' ('+c.id.slice(0,4)+')';c[k]=[q.y,n];save()}return['اعتماد',...c[k]]}

/* ===== PDF مرسوم بالمتصفح (يدعم العربية) ===== */
const img=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
async function pdfDoc(title,lines){try{await document.fonts.ready}catch(e){}
 const W=1240,H=1754,M=90,pages=[],logo=SCH.logo?await img(SCH.logo):null;let cv,x,y;
 const font=(z,b)=>x.font=(b?'700 ':'400 ')+z+'px Cairo, sans-serif';
 const page=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=H;x=cv.getContext('2d');pages.push(cv);x.fillStyle='#fff';x.fillRect(0,0,W,H);x.direction='rtl';x.textAlign='right';x.textBaseline='top';x.fillStyle='#12302f';
  if(logo){const k=110/Math.max(logo.width,logo.height);x.drawImage(logo,M,50,logo.width*k,logo.height*k)}font(34,1);x.fillText(SCH.n||'المدرسة',W-M,70);x.fillStyle='#005C29';x.fillRect(M,180,W-2*M,4);x.fillStyle='#12302f';y=215};
 const text=(s,z,b)=>{for(const par of String(s).split('\n')){font(z,b);let l='';const out=[];for(const w of par.split(' ')){const n=l?l+' '+w:w;if(l&&x.measureText(n).width>W-2*M){out.push(l);l=w}else l=n}out.push(l);for(const o of out){if(y+z*1.8>H-M){page()}font(z,b);x.fillText(o,W-M,y);y+=z*1.8}}};
 page();text(title,36,1);y+=16;for(const l of lines)text(l[0],l[1]||26,l[2]);
 return pdfOf(pages)}
async function pdfOf(pages){const enc=new TextEncoder(),out=[],off=[];let len=0;const add=v=>{const b=typeof v=='string'?enc.encode(v):v;out.push(b);len+=b.length};
 const obj=(n,head,stream)=>{off[n]=len;add(n+' 0 obj\n'+head+'\n');if(stream){add('stream\n');add(stream);add('\nendstream\n')}add('endobj\n')};
 add('%PDF-1.4\n');const N=pages.length;obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Count '+N+'/Kids['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']>>');
 for(let i=0;i<N;i++){const c=pages[i],p=3+i*3,j=new Uint8Array(await(await new Promise(r=>c.toBlob(r,'image/jpeg',.88))).arrayBuffer()),cs=enc.encode('q 595 0 0 842 0 0 cm /I Do Q');
  obj(p,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I '+(p+2)+' 0 R>>>>/Contents '+(p+1)+' 0 R>>');
  obj(p+1,'<</Length '+cs.length+'>>',cs);
  obj(p+2,'<</Type/XObject/Subtype/Image/Width '+c.width+'/Height '+c.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+j.length+'>>',j)}
 const xr=len,T=3+N*3;add('xref\n0 '+T+'\n0000000000 65535 f \n');for(let n=1;n<T;n++)add(String(off[n]).padStart(10,'0')+' 00000 n \n');add('trailer\n<</Size '+T+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
 return new Blob(out,{type:'application/pdf'})}

/* ===== ملفات التعميم ===== */
async function filesOf(c){ens(c);track(c);const dir=folderOf(c),s=stats(c),list=[];const add=(name,blob,sub)=>list.push({dir:sub?[...dir,sub]:dir,name,blob});
 add('التعميم.pdf',await pdfDoc(c.title,[[c.text],[' '],[c.mgr?'مدير المدرسة: '+c.mgr:'',26,1],['التاريخ: '+c.date,22]]));
 const at=attOf(c,'t='+c.t[0].tok);if(at&&at.url){try{const r=await fetch(at.url);if(r.ok)add('المرفق - '+clean(at.name.replace(/\.[^.]*$/,''))+((at.name.match(/\.[A-Za-z0-9]{2,5}$/)||[''])[0]),await r.blob())}catch(e){}}
 add('سجل التوقيعات.xlsx',await xlsxOut(c,1));
 add('سجل التدقيق.pdf',await pdfDoc('سجل التدقيق: '+c.title,[['وقّع '+s.d+' من '+s.n],...c.t.filter(t=>t.sig).map(t=>[t.n+' — '+fmt(t.ts||0)+' — '+how(c,t)+(t.dev?' — '+t.dev:'')+(t.pv?' — بصمة '+t.pv:''),22]),['الأحداث',28,1],...c.log.slice().sort((a,b)=>a.at-b.at).map(e=>[fmt(e.at)+' — '+e.a,22])]));
 for(const[i,t]of c.t.entries())if(t.sig)add((i+1)+' - '+clean(t.n)+'.png',await(await fetch(t.sig)).blob(),'التواقيع');
 return list}
async function indexFile(){await loadJS('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js',()=>window.ExcelJS);
 const wb=new ExcelJS.Workbook(),ws=wb.addWorksheet('الفهرس',{views:[{rightToLeft:true}]});ws.columns=[6,45,18,12,12,12,60].map(width=>({width}));
 ws.addRow(['م','التعميم','التاريخ','المعلمون','وقّعوا','النسبة','المجلد']).font={bold:true};
 S.c.forEach((c,i)=>{const s=stats(c);ws.addRow([i+1,c.title,c.date,s.n,s.d,s.p+'%',c['f'+CFG.cal]?c['f'+CFG.cal].join('/'):''])});
 return{dir:['اعتماد'],name:'فهرس التعاميم.xlsx',blob:new Blob([await wb.xlsx.writeBuffer()],{type:XL})}}
function backupFile(){const q=parts(Date.now());return{dir:['اعتماد','نسخ احتياطية'],name:'etemad-'+q.d+'_'+q.t+'.json',blob:new Blob([JSON.stringify({app:'etemad',S,roster:LS('etemad_roster',[]),pins:PINS,school:SCH})],{type:'application/json'})}}

/* ===== المجلد على الجهاز ===== */
const idb=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('etemad',1);o.onupgradeneeded=()=>o.result.createObjectStore('k');o.onerror=()=>no(o.error);o.onsuccess=()=>{const t=o.result.transaction('k',mode),r=fn(t.objectStore('k'));t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)}});
const granted=async()=>!!DIR&&(!DIR.queryPermission||await DIR.queryPermission({mode:'readwrite'})=='granted');
async function folderPut(f){let d=DIR;for(const p of f.dir)d=await d.getDirectoryHandle(p,{create:true});const w=await(await d.getFileHandle(f.name,{create:true})).createWritable();await w.write(f.blob);await w.close()}

/* ===== درايف مباشرة ===== */
async function connectDrive(){if(!/\.apps\.googleusercontent\.com$/.test(CFG.cid))throw Error('أدخل معرّف العميل (Client ID) أولاً');
 await loadJS('https://accounts.google.com/gsi/client',()=>window.google&&google.accounts);
 await new Promise((ok,no)=>google.accounts.oauth2.initTokenClient({client_id:CFG.cid,scope:'https://www.googleapis.com/auth/drive.file',callback:r=>{if(r.error)return no(Error(r.error));TOK=r.access_token;TEXP=Date.now()+(r.expires_in-60)*1000;ok()},error_callback:e=>no(Error(e.type||'تعذّر الاتصال'))}).requestAccessToken())}
const G=async(url,o={})=>{const r=await fetch(url,{...o,headers:{...o.headers,authorization:'Bearer '+TOK}});if(!r.ok)throw Error('درايف: HTTP '+r.status);return r.json()};
async function find(name,parent,folder){const q="name='"+name.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"' and '"+parent+"' in parents and trashed=false"+(folder?" and mimeType='application/vnd.google-apps.folder'":'');return((await G('https://www.googleapis.com/drive/v3/files?fields=files(id)&q='+encodeURIComponent(q))).files[0]||{}).id}
async function drivePut(f){let p='root',key='';for(const n of f.dir){key+='/'+n;if(!DIDS[key])DIDS[key]=await find(n,p,1)||(await G('https://www.googleapis.com/drive/v3/files',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:n,parents:[p],mimeType:'application/vnd.google-apps.folder'})})).id;p=DIDS[key]}
 let id=await find(f.name,p);if(!id)id=(await G('https://www.googleapis.com/drive/v3/files',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:f.name,parents:[p]})})).id;
 await G('https://www.googleapis.com/upload/drive/v3/files/'+id+'?uploadType=media',{method:'PATCH',headers:{'content-type':f.blob.type||'application/octet-stream'},body:f.blob})}

/* ===== ملف ZIP ===== */
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
async function zipOf(files){const enc=new TextEncoder(),out=[],cen=[];let off=0;const le=(a)=>{const b=[];for(const[v,n]of a)for(let i=0;i<n;i++)b.push(v>>>8*i&255);return new Uint8Array(b)};
 for(const f of files){const name=enc.encode([...f.dir,f.name].join('/')),data=new Uint8Array(await f.blob.arrayBuffer());let c=~0;for(const b of data)c=CRC[(c^b)&255]^(c>>>8);c=~c>>>0;
  const h=le([[0x04034b50,4],[20,2],[0x800,2],[0,2],[0,4],[c,4],[data.length,4],[data.length,4],[name.length,2],[0,2]]);
  cen.push(le([[0x02014b50,4],[20,2],[20,2],[0x800,2],[0,2],[0,4],[c,4],[data.length,4],[data.length,4],[name.length,2],[0,2],[0,2],[0,2],[0,2],[0,4],[off,4]]),name);out.push(h,name,data);off+=h.length+name.length+data.length}
 const size=cen.reduce((a,b)=>a+b.length,0);return new Blob([...out,...cen,le([[0x06054b50,4],[0,4],[files.length,2],[files.length,2],[size,4],[off,4],[0,2]])],{type:'application/zip'})}

/* ===== الحفظ ===== */
const sigOf=c=>c.t.map(t=>t.sig?t.ts||1:0).join(',')+'|'+(c.exp&&Date.now()>c.exp?1:0)+'|'+c.t.length+'|'+CFG.mode+CFG.cal;
const say=m=>{const e=$('#svs');if(e)e.textContent=m};
const lastTx=()=>CFG.last?'آخر حفظ: '+fmt(CFG.last):'لم يُحفظ شيء بعد';
async function ready(){if(CFG.mode=='folder')return granted();if(CFG.mode=='drive')return!!TOK&&Date.now()<TEXP;return true}
async function saveRun(list,withBk){if(saving)return;saving=1;try{say('⏳ جارٍ الحفظ…');const files=[],marks=[];
  for(const c of list){const m=sigOf(c);files.push(...await filesOf(c));marks.push([c,m])}
  if(list.length)files.push(await indexFile());if(withBk)files.push(backupFile());
  if(CFG.mode=='zip')dl(await zipOf(files),'etemad-'+parts(Date.now()).d+'.zip');else for(const f of files)await(CFG.mode=='drive'?drivePut:folderPut)(f);
  marks.forEach(([c,m])=>c.saved=m);save();CFG.last=Date.now();if(withBk)CFG.lastBk=CFG.last;keep();say('✅ '+lastTx())}
 catch(e){for(const k in DIDS)delete DIDS[k];say('⚠️ تعذّر الحفظ: '+e.message)}finally{saving=0}}
async function saveNow(list,withBk){try{if(CFG.mode=='folder'){if(!DIR)return alert('اختر مجلد الحفظ أولاً من «مكان الحفظ» في لوحة المدير');if(!await granted()&&await DIR.requestPermission({mode:'readwrite'})!='granted')return}
  if(CFG.mode=='drive'&&!await ready())await connectDrive()}catch(e){return alert(e.message)}
 await saveRun(list,withBk);if($('#svs')==null)alert(CFG.last&&Date.now()-CFG.last<60000?'✅ تم الحفظ':'⚠️ لم يكتمل الحفظ')}

/* ===== الجدولة (تعمل والصفحة مفتوحة) ===== */
async function tick(){if(saving||CFG.mode=='zip'||!CFG.auto||!await ready())return;
 let k='';try{k=sessionStorage.getItem('etemad_key')||''}catch(e){}
 if(k&&Date.now()-lastSync>18e5){lastSync=Date.now();for(const c of S.c.filter(c=>c.srv&&!c.arc&&Date.now()<c.exp+864e5&&stats(c).d<stats(c).n)){try{await syncSrv(c)}catch(e){break}}}
 const due=S.c.filter(c=>c.saved!==sigOf(c)),per={d:864e5,w:6048e5}[CFG.bk],bk=!!per&&Date.now()-CFG.lastBk>=per;
 if(due.length||bk)await saveRun(due,bk)}

/* ===== الواجهة ===== */
document.head.appendChild(el('<style>[hidden]{display:none!important}</style>'));
const mgr1=mgr;
mgr=()=>{mgr1();
 const opt=(id,v,o)=>`<select id="${id}" style="width:100%;font:inherit;padding:8px;border-radius:10px;background:var(--field);color:var(--ink)">${o.map(([a,b])=>`<option value="${a}" ${a==v?'selected':''}>${b}</option>`).join('')}</select>`;
 const card=el(`<div class="card"><h2>💾 مكان الحفظ</h2>${opt('svm',CFG.mode,[['folder','مجلد على الجهاز أو درايف الكمبيوتر'],['drive','Google Drive مباشرة'],['zip','تنزيل ملف ZIP']])}
 <div id="sfo" class="row" style="margin-top:8px"><button class="btn g s" id="svp">📁 اختيار المجلد</button><span id="svn" style="font-size:12px;color:var(--mut)"></span></div>
 <div id="sdr"><label>معرّف العميل من Google Cloud (Client ID)</label><input id="svc" dir="ltr" value="${esc(CFG.cid)}" placeholder="…apps.googleusercontent.com"><button class="btn g s" id="svg" style="margin-top:6px">🔗 الاتصال بدرايف</button></div>
 <label>التقويم في أسماء المجلدات</label>${opt('svy',CFG.cal,[['g','ميلادي'],['h','هجري']])}
 <div id="sau"><label class="chk"><input type="checkbox" id="sva" ${CFG.auto?'checked':''}> حفظ تلقائي عند الإنشاء ووصول التواقيع وانتهاء المدة</label><label>النسخة الاحتياطية المجدولة</label>${opt('svb',CFG.bk,[['d','يومياً'],['w','أسبوعياً'],['','بدون']])}</div>
 <div class="row" style="margin-top:10px"><button class="btn s" id="svw">💾 حفظ الآن</button><span id="svs" style="font-size:12px;color:var(--mut)">${lastTx()}</span></div>
 <div style="font-size:12px;color:var(--mut);margin-top:6px">الملفات تحتوي تواقيع المعلمين وأرقامهم السرية، فلا تشارك المجلد مع أحد. الجدولة تعمل والصفحة مفتوحة.</div></div>`);
 A.insertBefore(card,[...A.querySelectorAll('.card')].pop());
 const show=async()=>{$('#sfo').hidden=CFG.mode!='folder';$('#sdr').hidden=CFG.mode!='drive';if(CFG.mode=='drive')loadJS('https://accounts.google.com/gsi/client',()=>window.google&&google.accounts).catch(()=>{});$('#sau').hidden=CFG.mode=='zip';
  if(CFG.mode=='folder')$('#svn').textContent=!window.showDirectoryPicker?'متصفحك لا يدعم اختيار المجلد؛ استخدم كروم أو إيدج على الكمبيوتر، أو ZIP':DIR?(await granted()?'✅ ':'⏸️ اضغط «حفظ الآن» لتجديد الإذن: ')+DIR.name:'لم تختر مجلداً بعد'};
 $('#svp').disabled=!window.showDirectoryPicker;
 $('#svm').onchange=e=>{CFG.mode=e.target.value;keep();show()};$('#svy').onchange=e=>{CFG.cal=e.target.value;keep()};$('#svb').onchange=e=>{CFG.bk=e.target.value;keep()};$('#sva').onchange=e=>{CFG.auto=e.target.checked?1:0;keep()};$('#svc').oninput=e=>{CFG.cid=e.target.value.trim();keep()};
 $('#svp').onclick=async()=>{try{DIR=await showDirectoryPicker({mode:'readwrite',id:'etemad'});await idb('readwrite',s=>s.put(DIR,'dir'));show();tick()}catch(e){if(e.name!='AbortError')alert(e.message)}};
 $('#svg').onclick=async()=>{try{await connectDrive();say('✅ متصل بدرايف');tick()}catch(e){alert(e.message)}};
 $('#svw').onclick=async()=>{await saveNow(S.c,1);show()};
 show()};
const detail1=detail;
detail=()=>{detail1();if(cur==null||view!='M'||!$('#bk'))return;const c=S.c[cur],b=el('<button class="btn l s">💾 حفظ التعميم</button>');b.onclick=()=>saveNow([c],0);$('#bk').closest('.row').appendChild(b);setTimeout(tick,1500)};

addEventListener('load',async()=>{const q=new URLSearchParams(location.search);if(q.get('t')||q.get('g'))return;
 try{DIR=await idb('readonly',s=>s.get('dir'))||null}catch(e){}
 if(view=='M'&&cur==null&&DIR)draw();
 setTimeout(tick,3000);setInterval(tick,60000)});
