/* خلف العب وامرح: تسع ألعاب تفاعلية هادئة، بلا خسارة ولا وقت */
(()=>{const K=window.KH;if(!K)return;const{IMG,S,CATS,say,stop,show,party,pick,mix,quiet}=K;
const $=s=>document.querySelector(s),A=CATS[0].items,FR=CATS[1].items,VG=CATS[2].items,CO=CATS[3].items;
let G=0,cur=null;const later=(f,ms)=>{const me=G;setTimeout(()=>{if(me===G)f()},ms)};
let vc,vr=0,vs=null,vl=null;const vb={};
const vload=()=>vl=vl||new Promise((ok,no)=>{const s=document.createElement('script');s.src='/game/voice.js';s.onload=ok;s.onerror=()=>{vl=null;no()};document.head.appendChild(s)});
const hush=()=>{stop();vr++;try{vs&&vs.stop()}catch(e){}vs=null};
const tts=async(...keys)=>{hush();const me=vr;try{vc=vc||new(window.AudioContext||window.webkitAudioContext)();vc.resume();await vload();for(const key of keys){const[k,i]=key.split('.'),P=window.KHV[k];vb[k]=vb[k]||await vc.decodeAudioData(Uint8Array.from(atob(P.b),c=>c.charCodeAt(0)).buffer);if(me!==vr)return;const[o,d]=P.T[i];await new Promise(r=>{const s=vc.createBufferSource();s.buffer=vb[k];s.connect(vc.destination);s.onended=r;setTimeout(r,d*1000+300);vs=s;s.start(0,o,d)});if(me!==vr)return}}catch(e){}};
const bounce=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
document.head.insertAdjacentHTML('beforeend',`<style>
#mgo{position:relative;min-height:56px;padding:1vmin 7vmin;border-radius:99px;background:var(--go);color:#fff;font-size:clamp(24px,5vmin,46px);box-shadow:0 1vmin 0 #00000030;flex:none}
#mx,#mg{flex-direction:column;align-items:center;padding:2vmin 3vmin;gap:2vmin}
#mx h2,#mg h2{margin-top:max(76px,14vmin);font-size:clamp(28px,7vmin,70px);line-height:1.2;text-align:center}
#mgrid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:2.400vmin;width:min(100%,130vh);padding-bottom:2vmin}
.tile{background:#fff;border-radius:4vmin;box-shadow:0 1vmin 0 #00000024;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:clamp(16px,3.800vmin,34px);line-height:1.3;min-height:0;text-align:center;padding:4px}
.tile b{font-size:clamp(34px,9vmin,90px);line-height:1.2;font-weight:800}
#mbody{flex:1;min-height:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3vmin;padding-bottom:2vmin}
.pics{display:flex;gap:3vmin;justify-content:center;flex-wrap:wrap;width:100%}
.pc{width:min(28vw,36vh);aspect-ratio:1;border-radius:4vmin;border:1.200vmin solid #fff;overflow:hidden;box-shadow:0 1vmin 0 #00000022;display:grid;place-items:center;background:#fff}
.pc img{width:100%;height:100%;object-fit:contain}.pc.ok{box-shadow:0 0 0 1.600vmin #5fc27e}.pc.no{animation:no .5s}
.pill{min-height:60px;padding:6px 26px;border-radius:99px;background:#fff;box-shadow:0 .8vmin 0 #00000024;font-size:clamp(22px,5vmin,44px)}
.mem{display:grid;grid-template-columns:repeat(4,1fr);gap:2vmin;width:min(94vw,100vh)}
.mem .pc{width:100%;border-width:.8vmin}.mem .pc:not(.up):not(.ok){background:var(--leaf)}.mem .pc:not(.up):not(.ok) img{visibility:hidden}
.board{display:grid;grid-template-columns:1fr 1fr;width:min(70vw,42vh);aspect-ratio:1;background:#ffffffb0;border-radius:2vmin;overflow:hidden;direction:ltr;background-size:100% 100%}
.slot{border:2px dashed #2b2a4c55}
.tray{display:flex;gap:2.400vmin;justify-content:center;flex-wrap:wrap;direction:ltr;min-height:12vh;align-items:center}
.drag{touch-action:none;cursor:grab;position:relative;border-radius:2vmin;flex:none}
.drag.piece{width:min(21vw,18vh);aspect-ratio:1;background-size:200% 200%;box-shadow:0 .8vmin 1.600vmin #0005}
.drag.food{width:min(21vw,17vh);aspect-ratio:1;background:#fff center/contain no-repeat;box-shadow:0 .8vmin 0 #00000022}
.bins{display:flex;gap:4vmin;width:100%;justify-content:center}
.bin{width:min(44vw,44vh);min-height:26vh;border:1.200vmin dashed #8a5a2b;border-radius:5vmin;background:#f4d7a8;display:flex;flex-wrap:wrap;align-content:flex-start;justify-content:center;gap:1vmin;padding:1vmin}
.bin h3{width:100%;text-align:center;font-size:clamp(22px,5vmin,44px)}.bin .food{width:min(12vw,9vh)}
.shp{width:min(20vw,17vh);aspect-ratio:1}.shp svg{width:100%;height:100%;overflow:visible}
#cnt{display:flex;flex-wrap:wrap;gap:2vmin;justify-content:center;width:min(94vw,110vh)}
#cnt button{width:min(17vw,17vh);aspect-ratio:1;border-radius:50%;background:#fff center/125% no-repeat;position:relative}
#cnt button.ok{box-shadow:0 0 0 1vmin #2f8f5b}#cnt button span{position:absolute;bottom:-6%;left:50%;transform:translateX(-50%);width:52%;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:var(--leaf);color:#fff;font-size:min(6vw,6vh);line-height:1}
#big-n{font-size:clamp(50px,13vmin,130px);line-height:1;min-height:1.1em;color:var(--go)}
#tr{width:min(92vw,58vh);height:min(92vw,58vh);background:#fff;border-radius:5vmin;touch-action:none;box-shadow:0 1vmin 0 #00000022}
.art{width:min(94vw,60vh);height:min(94vw,60vh);background:#fff;border-radius:5vmin}.art *{stroke:#2b2a4c;stroke-width:5;stroke-linejoin:round;cursor:pointer}
.sw{width:min(10vw,8vh);aspect-ratio:1;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #2b2a4c55}.sw.on{box-shadow:0 0 0 5px var(--ink);transform:scale(1.15)}
.opt{width:min(44vw,44vh);min-height:30vh;background:#fff;border-radius:6vmin;box-shadow:0 1.200vmin 0 #00000022;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1vmin;padding:2vmin;font-size:clamp(20px,4.600vmin,42px);line-height:1.4}
.opt b{font-size:clamp(60px,15vmin,150px);line-height:1.2}.opt.ok{box-shadow:0 0 0 1.800vmin #5fc27e}.opt.no{animation:no .5s;opacity:.5}
@media (orientation:portrait){#mgrid{width:100%;max-height:75vh;margin-bottom:auto}}
@media (orientation:landscape){#mgo{position:fixed;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));z-index:2}#mbody{gap:1.500vmin}#mg h2{margin-top:2vmin}}
</style>`);
const HOME='<svg viewBox="0 0 24 24"><path d="M4 11.500 12 4l8 7.500M6.500 10v9.500h11V10"/></svg>';
const BACK='<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
$('.doors').insertAdjacentHTML('afterend','<button id="mgo">🎲 ألعاب أكثر</button>');
document.body.insertAdjacentHTML('beforeend',`<section id="mx" class="scr" style="background:#fdf0d5"><div class="bar"><button class="rnd" id="mhome" aria-label="الرئيسية">${HOME}</button></div><h2>اختر لعبتك</h2><div id="mgrid"></div></section>
<section id="mg" class="scr"><div class="bar"><button class="rnd" id="mback" aria-label="رجوع">${BACK}</button><button class="rnd" id="mnew" aria-label="من جديد"><svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.500-5.400M17 3v4h-4"/></svg></button></div><h2 id="mt"></h2><div id="mbody"></div></section>`);
const B=$('#mbody'),title=t=>$('#mt').textContent=t;
const menu=()=>{G++;hush();quiet();vload().catch(()=>{});show('mx')};
$('#mgo').onclick=menu;$('#mhome').onclick=()=>{G++;hush();show('home')};$('#mback').onclick=menu;
function play(g){cur=g;G++;hush();quiet();B.innerHTML='';$('#mg').style.background=g.bg;title(g.n);show('mg');g.f()}
$('#mnew').onclick=()=>play(cur);
const win=(ms=900)=>later(async()=>{const me=G;hush();await party();if(me===G){show('mg');play(cur)}},ms);
const pic=(a,extra='')=>`<button class="pc" data-id="${a.id}" aria-label="${a.n}" style="background:${a.c}" ${extra}><img src="${IMG[a.id]}" alt=""></button>`;
const each=(s,f)=>B.querySelectorAll(s).forEach(f);

/* السحب: يرجع مكانه بهدوء إن لم يكن صحيحاً */
function drag(el,drop){el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);const x=e.clientX,y=e.clientY;el.style.zIndex=20;el.style.transition='none';
 el.onpointermove=v=>el.style.transform=`translate(${v.clientX-x}px,${v.clientY-y}px)`;
 el.onpointerup=el.onpointercancel=v=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;el.style.transition='transform .3s';el.style.transform='';el.style.zIndex='';drop(v.clientX,v.clientY)}}}
const inside=(t,x,y)=>{const r=t.getBoundingClientRect();return x>r.left-20&&x<r.right+20&&y>r.top-20&&y<r.bottom+20};

/* ١ من صاحب الصوت */
function sound(){const pool=A.filter(a=>a.id!=='giraffe');let n=0;const round=()=>{const t=pick(pool),set=mix([t,...mix(pool.filter(a=>a!==t)).slice(0,2)]);
 B.innerHTML=`<button class="pill" id="hear">🔊 اسمع الصوت</button><div class="pics">${set.map(a=>pic(a)).join('')}</div><div id="big-n">${'⭐'.repeat(n)}</div>`;
 const hear=async()=>{hush();const k=S.sfx;S.sfx=true;const p=say(['s_'+t.id]);await p;S.sfx=k};$('#hear').onclick=hear;later(hear,400);let done=0;
 each('.pc',b=>b.onclick=()=>{if(done)return;if(b.dataset.id===t.id){done=1;n++;b.classList.add('ok');say(['n_'+t.id,200,pick(['p1','p2','p4'])]);if(n>=5){n=0;win(2200)}else later(round,2600)}else{bounce(b,'no');say(['n_'+b.dataset.id])}})};round()}

/* ٢ الذاكرة */
function memory(){const set=mix(A).slice(0,4),deck=mix([...set,...set]);let open=[],left=4;
 B.innerHTML=`<div class="mem">${deck.map(a=>pic(a)).join('')}</div>`;
 each('.pc',b=>b.onclick=()=>{if(open.length>1||b.classList.contains('up')||b.classList.contains('ok'))return;b.classList.add('up');open.push(b);say(['n_'+b.dataset.id]);
  if(open.length<2)return;const[x,y]=open;if(x.dataset.id===y.dataset.id){later(()=>{x.classList.add('ok');y.classList.add('ok');open=[];if(!--left)win()},700)}else later(()=>{x.classList.remove('up');y.classList.remove('up');open=[]},1400)})}

/* ٣ ركّب الصورة */
function puzzle(){const a=pick([...A,...FR]),pos=['0 0','100% 0','0 100%','100% 100%'];let left=4;
 B.innerHTML=`<div class="board" style="background-color:${a.c}">${pos.map((p,i)=>`<div class="slot" data-i="${i}"></div>`).join('')}</div><div class="tray">${mix([0,1,2,3]).map(i=>`<div class="drag piece" data-i="${i}" style="background-image:url('${IMG[a.id]}');background-position:${pos[i]};background-color:${a.c}"></div>`).join('')}</div>`;
 each('.piece',el=>drag(el,(x,y)=>{const s=B.querySelector(`.slot[data-i="${el.dataset.i}"]`);if(!inside(s,x,y))return;s.style.cssText=`border:0;background:url('${IMG[a.id]}') ${pos[el.dataset.i]}/200% 200%`;el.style.visibility='hidden';if(!--left){say(['n_'+a.id,300,'p1']);win(2200)}}))}

/* ٤ رتّب السلة */
function basket(){const set=mix([...mix(FR).slice(0,3).map(a=>[a,'f']),...mix(VG).slice(0,3).map(a=>[a,'v'])]);let left=6;
 B.innerHTML=`<div class="bins"><div class="bin" data-k="f"><h3>🍎 فواكه</h3></div><div class="bin" data-k="v"><h3>🥕 خضار</h3></div></div><div class="tray">${set.map(([a,k])=>`<div class="drag food" data-k="${k}" data-id="${a.id}" style="background-image:url('${IMG[a.id]}');background-color:${a.c}"></div>`).join('')}</div>`;
 each('.tray .food',el=>drag(el,(x,y)=>{const bin=B.querySelector(`.bin[data-k="${el.dataset.k}"]`);if(!inside(bin,x,y))return;el.onpointerdown=null;bin.appendChild(el);say(['n_'+el.dataset.id]);if(!--left){later(()=>say(['p1']),900);win(2400)}}))}

/* ٥ عدّ معي */
const NUM=['واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'],AR='١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠'.split(' ');
let lastN=0;function count(){const a=pick(FR);let n;do n=1+Math.floor(Math.random()*10);while(n===lastN);lastN=n;let c=0;
 B.innerHTML=`<div id="big-n"></div><div id="cnt">${Array.from({length:n},()=>`<button aria-label="${a.n}" style="background-image:url('${IMG[a.id]}');background-color:${a.c}"></button>`).join('')}</div>`;
 tts('misc.4');each('#cnt button',b=>b.onclick=()=>{if(b.firstChild)return;b.classList.add('ok');b.innerHTML=`<span>${AR[c]}</span>`;tts('num.'+c);$('#big-n').textContent=AR[c];if(++c===n)win(1600)})}

/* ٦ تتبّع الحرف */
const LT='أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' '),LN='ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'.split(' ');
let li=0;function trace(){const Z=600;B.innerHTML=`<canvas id="tr" width="${Z}" height="${Z}" aria-label="تتبع الحرف"></canvas><div class="pics"><button class="pill" id="lp">السابق</button><button class="pill" id="ls">🔊 ${LN[li]}</button><button class="pill" id="ln">التالي</button></div>`;
 const c=$('#tr'),x=c.getContext('2d'),mk=()=>{const v=document.createElement('canvas');v.width=v.height=Z;return v},mask=mk(),ink=mk(),m=mask.getContext('2d',{willReadFrequently:true}),k=ink.getContext('2d',{willReadFrequently:true});let done=0,last=null;
 /* نرسم الحرف على ورقة جانبية ثم نقصّه من حوافه الفعلية ليتوسّط تماماً */
 const shape=()=>{const o=document.createElement('canvas');o.width=o.height=900;const g=o.getContext('2d',{willReadFrequently:true});g.font='800 380px Baloo,Tahoma,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(LT[li],450,450);
  const d=g.getImageData(0,0,900,900).data;let x0=900,y0=900,x1=0,y1=0;for(let y=0;y<900;y+=2)for(let i=0;i<900;i+=2)if(d[(y*900+i)*4+3]>100){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const w=x1-x0+2,h=y1-y0+2,f=Math.min(1.300,440/w,440/h);m.clearRect(0,0,Z,Z);m.drawImage(o,x0,y0,w,h,(Z-w*f)/2,(Z-h*f)/2,w*f,h*f)};
 const tint=mk(),tg=tint.getContext('2d');
 const draw=()=>{tg.globalCompositeOperation='source-over';tg.clearRect(0,0,Z,Z);tg.drawImage(mask,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=done?'#5fc27e':'#d9dbe8';tg.fillRect(0,0,Z,Z);x.clearRect(0,0,Z,Z);x.drawImage(tint,0,0);x.drawImage(ink,0,0)};
 shape();draw();document.fonts.load('800 380px Baloo',LT[li]).then(()=>{if(!last){shape();draw()}}).catch(()=>{});tts('let.'+li);
 const P=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*Z/r.width,(e.clientY-r.top)*Z/r.height]};
 const line=(a,b)=>{k.strokeStyle='#e5533d';k.lineWidth=56;k.lineCap='round';k.beginPath();k.moveTo(...a);k.lineTo(b[0]+.1,b[1]);k.stroke();draw()};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=P(e);line(last,last)};c.onpointermove=e=>{if(!e.buttons||!last)return;const p=P(e);line(last,p);last=p};
 c.onpointerup=()=>{if(done)return;const a=m.getImageData(0,0,Z,Z).data,b=k.getImageData(0,0,Z,Z).data;let all=0,hit=0;for(let i=3;i<a.length;i+=16)if(a[i]>128){all++;if(b[i]>0)hit++}
  if(hit/all>.8){done=1;draw();tts('misc.5','let.'+li);later(()=>{li=(li+1)%28;play(cur)},2200)}};
 $('#ls').onclick=()=>tts('let.'+li);$('#ln').onclick=()=>{li=(li+1)%28;play(cur)};$('#lp').onclick=()=>{li=(li+27)%28;play(cur)}}

/* ٧ الأشكال */
const SH={circle:['دائرة','#e5533d','<circle cx="50" cy="50" r="46"/>'],square:['مربع','#3a7bd5','<rect x="7" y="7" width="86" height="86" rx="6"/>'],tri:['مثلث','#2f8f5b','<path d="M50 5 96 92H4Z"/>'],star:['نجمة','#ffc83d','<path d="m50 3 13 31 34 3-26 22 8 34-29-18-29 18 8-34L3 37l34-3Z"/>']};
const svg=(k,f,st)=>`<svg viewBox="0 0 100 100" fill="${f}" ${st||''}>${SH[k][2]}</svg>`;
function shapes(){let left=4;B.innerHTML=`<div class="pics">${mix(Object.keys(SH)).map(k=>`<div class="shp slot-s" data-k="${k}" style="border:0">${svg(k,'#2b2a4c2e')}</div>`).join('')}</div><div class="tray" style="margin-top:6vmin">${mix(Object.keys(SH)).map(k=>`<div class="drag shp" data-k="${k}">${svg(k,SH[k][1])}</div>`).join('')}</div>`;
 each('.drag',el=>drag(el,(x,y)=>{const s=B.querySelector(`.slot-s[data-k="${el.dataset.k}"]`);if(!inside(s,x,y))return;s.innerHTML=svg(el.dataset.k,SH[el.dataset.k][1]);el.style.visibility='hidden';tts('misc.'+Object.keys(SH).indexOf(el.dataset.k));if(!--left)win(1600)}))}

/* ٨ لوّن بلمسة */
const HEX={red:'#e5392f',blue:'#2f74e0',yellow:'#ffd21f',green:'#34a853',orangec:'#f7841b',purple:'#8a4bd0',black:'#2b2b33',white:'#ffffff'};
const ARTS=[
'<rect x="10" y="300" width="380" height="80"/><rect x="90" y="170" width="220" height="150"/><path d="M70 175 200 60 330 175Z"/><rect x="170" y="230" width="62" height="90"/><rect x="108" y="200" width="48" height="48"/><rect x="246" y="200" width="48" height="48"/><circle cx="335" cy="60" r="40"/>',
'<rect x="10" y="10" width="380" height="380"/><path d="M290 200 370 120V280Z"/><ellipse cx="185" cy="200" rx="130" ry="90"/><path d="M160 115Q200 50 240 122Z"/><path d="M165 285Q200 340 235 280Z"/><circle cx="105" cy="175" r="18"/><circle cx="60" cy="60" r="18"/><circle cx="110" cy="40" r="12"/>',
'<rect x="10" y="320" width="380" height="70"/><rect x="190" y="200" width="20" height="125"/><path d="M195 290Q110 290 100 235Q180 225 195 290Z"/><path d="M205 270Q285 270 305 215Q215 205 205 270Z"/><circle cx="200" cy="80" r="45"/><circle cx="140" cy="125" r="45"/><circle cx="260" cy="125" r="45"/><circle cx="165" cy="190" r="45"/><circle cx="235" cy="190" r="45"/><circle cx="200" cy="138" r="38"/>',
'<rect x="10" y="290" width="380" height="80"/><path d="M40 270V200H100L140 130H270L320 200H360V270Z"/><path d="M150 145H200V200H115Z"/><path d="M215 145H260L298 200H215Z"/><circle cx="110" cy="275" r="40"/><circle cx="295" cy="275" r="40"/><circle cx="110" cy="275" r="15"/><circle cx="295" cy="275" r="15"/>'];
let ai=0,color='red';function paint(){B.innerHTML=`<svg class="art" viewBox="0 0 400 400">${ARTS[ai].replace(/\/>/g,' fill="#fff"/>')}</svg><div class="pics" style="gap:2vmin">${CO.map(c=>`<button class="sw ${c.id===color?'on':''}" data-id="${c.id}" aria-label="${c.n}" style="background:${HEX[c.id]}"></button>`).join('')}</div><button class="pill" id="an">رسمة ثانية</button>`;
 const parts=[...B.querySelectorAll('.art *')];let done=0;parts.forEach(p=>p.onclick=()=>{p.setAttribute('fill',HEX[color]);p.dataset.f=1;if(!done&&parts.every(q=>q.dataset.f)){done=1;tts('misc.7')}});
 each('.sw',b=>b.onclick=()=>{color=b.dataset.id;each('.sw',s=>s.classList.toggle('on',s===b));say(['n_'+color])});$('#an').onclick=()=>{ai=(ai+1)%ARTS.length;play(cur)}}

/* ٩ آدابي اليومية */
const AD=[['دخلت البيت','👋','أقول السلام عليكم','🤐','أدخل وأنا ساكت'],['قبل الأكل','🧼','أغسل يديّ','🎮','ألعب وآكل'],['بدأت آكل','🤲','أقول بسم الله','🙊','آكل بدون تسمية'],['انتهيت من الأكل','😊','أقول الحمد لله','🏃','أقوم وأترك صحني'],['أحد أعطاني هدية','💐','أقول جزاك الله خيراً','😶','آخذها وأمشي'],['ألعابي على الأرض','🧸','أرتّبها في مكانها','🙈','أتركها على الأرض'],['معي ورقة لا أحتاجها','🗑️','أرميها في السلة','🍂','أرميها في الشارع'],['قبل النوم','🪥','أنظّف أسناني','🍭','آكل الحلوى'],['عطست','😷','أغطي فمي وأحمد الله','💨','أعطس على من حولي']];
let ad=0,order=[],stars=0;function manners(){if(ad>=order.length){order=mix(AD);ad=0}const q=order[ad],opts=mix([[q[1],q[2],1],[q[3],q[4],0]]);
 title(q[0]+'… ماذا تفعل؟');B.innerHTML=`<div class="pics">${opts.map(o=>`<button class="opt" data-ok="${o[2]}"><b>${o[0]}</b>${o[1]}</button>`).join('')}</div><button class="pill" id="rq">🔊 اسمع</button><div id="big-n">${'⭐'.repeat(stars)}</div>`;
 const qi=AD.indexOf(q),op=o=>'opt.'+(2*qi+(o[2]?0:1)),read=()=>tts('q.'+qi,op(opts[0]),'misc.8',op(opts[1]));$('#rq').onclick=read;later(read,300);let done=0;
 each('.opt',b=>b.onclick=()=>{if(done)return;if(b.dataset.ok==='1'){done=1;stars++;ad++;b.classList.add('ok');tts('misc.5','opt.'+2*qi);if(stars>=5){stars=0;win(2600)}else later(()=>play(cur),3600)}else{bounce(b,'no');tts('misc.6')}})}

const GAMES=[['🔊','من صاحب الصوت؟',sound,'#d3ecf9'],['🃏','الذاكرة',memory,'#e6def8'],['🧩','ركّب الصورة',puzzle,'#fff0c9'],['🧺','رتّب السلة',basket,'#e0f1cf'],['🔷','ضع الشكل مكانه',shapes,'#ffe3d3'],['🔢','عدّ معي',count,'#ffdcd8'],['✏️','تتبّع الحرف',trace,'#dff3ee'],['🎨','لوّن بلمسة',paint,'#fbe4f1'],['🕌','آدابي اليومية',manners,'#e9efd8']].map(([i,n,f,bg])=>({i,n,f,bg}));
$('#mgrid').innerHTML=GAMES.map((g,i)=>`<button class="tile" data-i="${i}"><b>${g.i}</b>${g.n}</button>`).join('');
document.querySelectorAll('.tile').forEach(b=>b.onclick=()=>play(GAMES[+b.dataset.i]));
window.MG={B,tts,later,win,each,bounce,play,say,pick,mix,IMG,CATS};document.head.appendChild(Object.assign(document.createElement('script'),{src:'/game/play.js?v=2'}));
})();
