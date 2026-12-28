/* اعتماد: الأقسام، الرقم السري، البحث والأرشفة، التصدير، سجل التدقيق، العمل بدون إنترنت */
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const PUT=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PINS=LS('etemad_pins',{}),SCH=LS('etemad_school',{n:'',logo:''}),OFF=new Set();
const px={
 pinOf(r){const k=r.ph||r.n;if(!PINS[k]){PINS[k]=mkCode();PUT('etemad_pins',PINS)}return PINS[k]},
 pick:all=>all.filter(r=>!OFF.has(r.d||''))};
parseRoster=txt=>txt.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{let ph='';const w=[];l.split(/[|\t,،;]+/).map(x=>x.trim()).forEach(p=>{if(!p)return;if(!ph&&isPh(p))ph=normPh(p);else w.push(p)});return{n:w[0]||'—',ph,d:w.slice(1).join(' ')}});
rosterTxt=ro=>ro.map(r=>r.n+(r.ph?' | '+r.ph:'')+(r.d?' | '+r.d:'')).join('\n');
rowsToRoster=rows=>{rows=rows.map(r=>r.map(v=>typeof v=='number'?v.toFixed(0):String(v==null?'':v).trim()));let ni=-1,pi=-1,di=-1,si=-1;
 (rows[0]||[]).forEach((v,i)=>{if(si<0&&/سري|pin/i.test(v))si=i;else if(ni<0&&/اسم|name|معلم|موظف/i.test(v))ni=i;else if(di<0&&/قسم|مادة|تخصص|department/i.test(v))di=i;else if(pi<0&&/جوال|هاتف|موبايل|محمول|phone|mobile|tel|رقم/i.test(v))pi=i});
 const st=(ni>=0||pi>=0)?1:0,out=[];
 rows.slice(st).forEach(r=>{let n='',ph='',d='';if(st){n=ni>=0?r[ni]:'';ph=pi>=0?normPh(r[pi]):'';d=di>=0?r[di]:'';if(!n)n=r.find(v=>v&&!isPh(v)&&!/^\d+$/.test(v))||''}else r.forEach(v=>{if(!v||/^\d{1,4}$/.test(v))return;if(!ph&&isPh(v))ph=normPh(v);else if(!n)n=v;else if(!d)d=v});
  if(!n&&!ph)return;const o={n:n||'—',ph,d};if(si>=0&&/^\d{6}$/.test(r[si])){PINS[o.ph||o.n]=r[si];PUT('etemad_pins',PINS)}out.push(o)});return out};

/* ===== لوحة المدير ===== */
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()};
const mgr0=mgr;
mgr=()=>{mgr0();
 const cards=A.querySelectorAll('.card');
 const sc=el(`<div class="card"><h2>المدرسة</h2><label>اسم المدرسة</label><input id="sn" value="${esc(SCH.n)}"><label>شعار المدرسة (يظهر في ملفات Excel و PDF)</label><input type="file" id="lg" accept="image/png,image/jpeg,image/webp"><div id="lp" style="margin-top:6px">${SCH.logo?`<img src="${SCH.logo}" style="height:60px">`:''}</div></div>`);
 A.insertBefore(sc,cards[0]);
 $('#sn').oninput=()=>{SCH.n=$('#sn').value.trim();PUT('etemad_school',SCH)};
 $('#lg').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,240/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);SCH.logo=c.toDataURL('image/png');PUT('etemad_school',SCH);$('#lp').innerHTML=`<img src="${SCH.logo}" style="height:60px">`};im.onerror=()=>alert('تعذّرت قراءة الصورة');im.src=URL.createObjectURL(f)};
 const ta=$('#nm'),chips=el('<div class="row" id="dp" style="margin-top:6px"></div>');$('#pv').after(chips);
 ta.previousElementSibling.textContent='كل سطر: الاسم | رقم الجوال | القسم (اختياري)';
 const dp=()=>{const ds=[...new Set(parseRoster(ta.value).map(r=>r.d||''))];[...OFF].forEach(d=>{if(!ds.includes(d))OFF.delete(d)});chips.innerHTML=ds.length<2?'':'<b style="font-size:13px">أرسل إلى:</b>'+ds.map(d=>`<label class="chk" style="margin:0"><input type="checkbox" data-d="${esc(d)}" ${OFF.has(d)?'':'checked'}> ${esc(d||'بلا قسم')}</label>`).join('');
  chips.querySelectorAll('input').forEach(c=>c.onchange=()=>{c.checked?OFF.delete(c.dataset.d):OFF.add(c.dataset.d)})};
 ta.addEventListener('input',dp);$('#fi').addEventListener('change',()=>setTimeout(dp,1500));dp();
 const pn=el('<label class="chk" id="pl" hidden><input type="checkbox" id="pn" checked> رقم سري ثابت لكل معلم (يمنع التوقيع باسم غيره)</label>');$('#gr').parentElement.after(pn);
 const gr=$('#gr').onchange=()=>{const g=$('#gr').checked,p=$('#pn').checked;$('#pl').hidden=!g;$('#gw').hidden=!g;$('#gw').textContent=p?'ℹ️ أرسل لكل معلم رقمه السري مرة واحدة من صفحة التعميم (زر 🔑).':'⚠️ بدون رقم سري: من يصله الرابط يستطيع التوقيع باسم غيره.'};$('#pn').onchange=gr;
 const lb=$('#gr').parentElement;[...lb.childNodes].slice(1).forEach(n=>n.remove());lb.append(' رابط واحد للمجموعة: رسالة واحدة، وكل معلم يختار اسمه ويوقّع');
 const last=[...A.querySelectorAll('.card')].pop();
 last.querySelector('h2').after(el(`<div class="row noprint" style="margin-bottom:6px"><input id="sq" placeholder="🔍 ابحث بالعنوان أو النص أو التاريخ أو اسم المعلم" style="flex:1;min-width:180px"><select id="sf" style="width:auto;font:inherit;padding:8px;border-radius:10px;background:var(--field);color:var(--ink)"><option value="a">النشطة</option><option value="p">غير المكتملة</option><option value="z">المؤرشفة</option><option value="">الكل</option></select></div>`));
 last.appendChild(el('<div class="row noprint" style="margin-top:10px"><button class="btn l s" id="bu">⬇️ نسخة احتياطية</button><button class="btn l s" id="rs">⬆️ استعادة</button><input type="file" id="ri" accept=".json" hidden></div>'));
 const flt=()=>{const q=$('#sq').value.trim(),f=$('#sf').value;last.querySelectorAll('.item').forEach(e=>{const c=S.c[+e.dataset.i],hit=!q||[c.title,c.text,c.date,...c.t.map(t=>t.n)].join(' ').includes(q),s=stats(c);e.style.display=hit&&(f=='a'?!c.arc:f=='z'?c.arc:f=='p'?!c.arc&&s.d<s.n:true)?'':'none'})};
 $('#sq').oninput=flt;$('#sf').onchange=flt;flt();
 $('#bu').onclick=()=>{if(!confirm('الملف يحتوي روابط المعلمين ورموزهم وأرقامهم السرية. احفظه في مكان خاص. متابعة؟'))return;dl(new Blob([JSON.stringify({app:'etemad',S,roster:LS('etemad_roster',[]),pins:PINS,school:SCH})],{type:'application/json'}),'etemad-backup.json')};
 $('#rs').onclick=()=>$('#ri').click();
 $('#ri').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.app!='etemad'||!Array.isArray(j.S.c))throw 0;if(!confirm('ستحل النسخة محل البيانات الحالية في هذا المتصفح. متابعة؟'))return;PUT('etemad_demo_v1',j.S);PUT('etemad_roster',j.roster);PUT('etemad_pins',j.pins);PUT('etemad_school',j.school);location.reload()}catch(x){alert('ملف النسخة غير صالح')}};
};

/* ===== سجل التدقيق ===== */
function track(c){c.log=c.log||[];const add=(a,at)=>c.log.push({at:at||Date.now(),a});let ch=0;
 if(!c.snap){add('إنشاء التعميم'+(c.srv?' ونشره على الخادم':''));c.snap=c.t.map(t=>({s:0,k:t.code}));ch=1}
 c.t.forEach((t,i)=>{const o=c.snap[i];if(!o)return;const s=t.sig?t.ts||1:0;if(s!==o.s){add(s?'توقيع: '+t.n:'إلغاء توقيع: '+t.n,s||0);o.s=s;ch=1}if(o.k!==t.code){add('رمز جديد: '+t.n);o.k=t.code;ch=1}});if(ch)save()}
const logA=(c,a)=>{(c.log=c.log||[]).push({at:Date.now(),a});save()};
const how=(c,t)=>t.via=='g'?(c.pin?'رابط المجموعة + رقم سري':'رابط المجموعة'):c.srv||t.dev?'رابط خاص + رمز':'على هذا الجهاز';
function auditView(c){track(c);const m=modal(`<h3 style="margin:0 0 8px">سجل التدقيق</h3><div style="text-align:right;font-size:12px;max-height:60vh;overflow:auto">${c.t.filter(t=>t.sig).map(t=>`<div style="border-bottom:1px solid var(--line);padding:6px 0"><b>${esc(t.n)}</b><br>${fmt(t.ts||0)} • ${how(c,t)}${t.dev?' • '+esc(t.dev):''}${t.pv?'<br>بصمة التوقيع: <code>'+esc(t.pv)+'</code>':''}</div>`).join('')}<h4>الأحداث</h4>${c.log.slice().sort((a,b)=>b.at-a.at).map(x=>`<div style="padding:3px 0">${fmt(x.at)} — ${esc(x.a)}</div>`).join('')}</div>`);m.querySelector('.mb').style.maxWidth='560px'}

/* ===== تصدير Excel ===== */
async function xlsxOut(c,ret){await loadJS('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js',()=>window.ExcelJS);
 const wb=new ExcelJS.Workbook(),ws=wb.addWorksheet('التوقيعات',{views:[{rightToLeft:true}],pageSetup:{paperSize:9,fitToPage:true,fitToHeight:0}}),s=stats(c);
 ws.columns=[6,28,18,12,18,22,22].map(width=>({width}));
 const line=(r,v,z)=>{ws.mergeCells(r,1,r,7);const x=ws.getCell(r,1);x.value=v;x.font={bold:true,size:z};x.alignment={horizontal:'center',vertical:'middle',wrapText:true}};
 line(1,SCH.n||'المدرسة',16);ws.getRow(1).height=54;
 if(SCH.logo)ws.addImage(wb.addImage({base64:SCH.logo,extension:'png'}),{tl:{col:.1,row:.05},ext:{width:64,height:64}});
 line(2,c.title,14);line(3,`مدير المدرسة: ${c.mgr||'—'} • ${c.date} • وقّع ${s.d} من ${s.n} (${s.p}%)`,11);
 ws.getRow(5).values=['م','المعلم','القسم','الحالة','التوقيع','الوقت','طريقة التوقيع'];ws.getRow(5).eachCell(x=>{x.font={bold:true,color:{argb:'FFFFFFFF'}};x.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF005C29'}}});
 c.t.forEach((t,i)=>{const r=ws.getRow(6+i);r.values=[i+1,t.n,t.d||'',stTx[stOf(c,t)],'',t.sig?fmt(t.ts||0):'',t.sig?how(c,t):''];r.height=34;r.alignment={vertical:'middle'};if(t.sig)ws.addImage(wb.addImage({base64:t.sig,extension:'png'}),{tl:{col:4.05,row:5.05+i},ext:{width:110,height:40}})});
 const bl=new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});if(ret)return bl;dl(bl,'etemad-'+c.id+'.xlsx')}
document.head.appendChild(el('<style>.ph{display:none}@media print{.ph{display:flex;align-items:center;gap:12px;border-bottom:2px solid #005C29;padding-bottom:8px}.ph img{height:70px}}</style>'));

/* ===== صفحة التعميم ===== */
const detail0=detail;
detail=()=>{detail0();if(cur==null||view!='M'||!$('#bk'))return;const c=S.c[cur];track(c);
 $('#bk').closest('.card').insertBefore(el(`<div class="ph">${SCH.logo?`<img src="${SCH.logo}">`:''}<div><b>${esc(SCH.n||'المدرسة')}</b><div style="font-size:12px">سجل التوقيع على التعميم • ${c.date}</div></div></div>`),$('#bk').closest('.row'));
 const bar=$('#bk').closest('.row'),btn=(h,f)=>{const b=el(`<button class="btn l s">${h}</button>`);b.onclick=f;bar.appendChild(b);return b};
 btn('📊 تصدير Excel',async()=>{try{await xlsxOut(c)}catch(e){alert('تعذّر التصدير: '+e.message)}});
 btn('📜 سجل التدقيق',()=>auditView(c));
 btn(c.arc?'📂 إلغاء الأرشفة':'🗄️ أرشفة',()=>{c.arc=c.arc?0:1;logA(c,c.arc?'أرشفة':'إلغاء الأرشفة');detail()});
 const pinSend=t=>{const msg=`السلام عليكم ورحمة الله وبركاته\n${t.n}\nرقمك السري الثابت في «اعتماد» للتوقيع على التعاميم: ${t.pin}\nاحفظه ولا تشاركه مع أحد.`;window.open((useWeb()?'https://web.whatsapp.com/send?phone='+t.ph+'&text=':'https://wa.me/'+t.ph+'?text=')+encodeURIComponent(msg),'_blank','noopener');PINS['sent:'+(t.ph||t.n)]=t.pin;PUT('etemad_pins',PINS);logA(c,'فتح رسالة الرقم السري: '+t.n);setTimeout(detail,300)};
 if(c.pin){const left=c.t.filter(t=>t.ph&&PINS['sent:'+t.ph]!==t.pin);btn(`🔑 إرسال الرقم السري التالي (${left.length})`,()=>{if(left.length)pinSend(left[0])}).disabled=!left.length}
 const rows=A.querySelectorAll('table tr');c.t.forEach((t,j)=>{const r=rows[j+1];if(t.d)r.cells[0].appendChild(el(`<div style="font-size:11px;color:var(--mut)">${esc(t.d)}</div>`));
  if(c.pin){const b=el(`<button class="btn l s" title="رقمه السري ${esc(t.pin)}">🔑</button>`);b.onclick=()=>t.ph?pinSend(t):modal(`<h3>${esc(t.n)}</h3>الرقم السري: <code>${esc(t.pin)}</code>`);r.cells[r.cells.length-1].appendChild(b)}});
 ['#nx','#rm'].forEach(q=>$(q)&&$(q).addEventListener('click',()=>logA(c,q=='#nx'?'فتح رسالة واتساب (التالي)':'فتح رسالة تذكير')));
 A.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>logA(c,'فتح رسالة واتساب: '+c.t[+b.dataset.w].n)));
 if($('#gs'))$('#gs').addEventListener('click',()=>logA(c,'فتح رسالة المجموعة'));
};

/* ===== العمل بدون إنترنت ===== */
const api0=api;let queued=0;
api=async(path,o={})=>{try{return await api0(path,o)}catch(e){if(!(e instanceof TypeError)||(path!='sign'&&path!='gsign'))throw e;const q=LS('etemad_outbox',[]);q.push({path,body:o.body});PUT('etemad_outbox',q);if(!LS('etemad_outbox',[]).length)throw e;queued=1;return{ok:true}}};
const done0=done;done=m=>{if(queued){queued=0;m='📶 لا يوجد اتصال. حُفظ توقيعك في جهازك ولم يصل بعد. افتح هذه الصفحة عند عودة الإنترنت ليُرسل.'}done0(m)};
let busy=0;
async function flush(){if(busy)return;const q=LS('etemad_outbox',[]);if(!q.length)return;busy=1;const keep=[];let sent=0;
 for(const x of q){try{await api0(x.path,{body:x.body});sent++}catch(e){if(e instanceof TypeError||e.code>=500)keep.push(x);else if(e.message!='signed')alert('لم يُقبل توقيعك المحفوظ: '+errTx(e)+'. تواصل مع إدارة المدرسة.')}}
 PUT('etemad_outbox',keep);busy=0;if(sent)alert('✅ وصل توقيعك المحفوظ إلى المدرسة.')}
addEventListener('online',flush);setTimeout(flush,800);
if('serviceWorker' in navigator)navigator.serviceWorker.register('/etemad/sw.js',{scope:'/etemad/'}).catch(()=>{});
