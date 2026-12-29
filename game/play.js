/* خلف العب وامرح: ست ألعاب متحركة */
(()=>{const M=window.MG;if(!M)return;const{B,tts,later,win,each,bounce,play,say,pick,mix,IMG,CATS}=M;
const q=s=>B.querySelector(s),D='٠١٢٣٤٥٦٧٨٩',praise=()=>say([pick(['p1','p2','p4'])]);
document.head.insertAdjacentHTML('beforeend',`<style>
.tabs{display:flex;gap:2vmin;justify-content:center;flex-wrap:wrap}.tabs button{min-height:52px;padding:4px 22px;border-radius:99px;background:#fff;font-size:clamp(18px,4vmin,34px)}.tabs button.on{background:var(--ink);color:#fff}
#mgrid2{flex:1;min-height:0;display:none;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:2.400vmin;width:min(100%,130vh);padding-bottom:2vmin}
.stage{position:relative;width:min(96vw,130vh);flex:1;min-height:0;border-radius:5vmin;overflow:hidden;background:#ffffffa0;direction:ltr;touch-action:none}
.say{font-size:clamp(22px,5vmin,44px);text-align:center;line-height:1.4}
.bln{position:absolute;top:100%;width:min(20vw,17vh);aspect-ratio:4/5;border-radius:50%;animation:up 7s linear infinite;box-shadow:inset -1.500vmin -2vmin 0 #0000001f}
.bln:after{content:'';position:absolute;top:99%;left:50%;width:3px;height:45%;background:#2b2a4c55}
.bln.pop{animation-play-state:paused;scale:1.600;opacity:0;transition:scale .25s,opacity .25s;pointer-events:none}
@keyframes up{to{top:-45%}}
.monkey{width:min(48vw,30vh);aspect-ratio:1;border-radius:50%;overflow:hidden;flex:none}.monkey img{width:100%;height:100%;object-fit:cover}
.bunch{display:flex;flex-wrap:wrap;gap:2vmin;justify-content:center}.bunch button{width:min(20vw,14vh);aspect-ratio:1;border-radius:4vmin;background:#fff center/contain no-repeat;position:relative;z-index:2}
.fish{position:absolute;left:0;width:min(24vw,20vh);animation:swim 6s ease-in-out infinite alternate}
.fish i{display:block;font-style:normal;font-size:min(20vw,15vh);line-height:1.1}.fish b{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:1.500em;height:1.500em;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:clamp(20px,5vmin,44px)}
@keyframes swim{to{left:calc(100% - min(24vw,20vh))}}
.fish.got{animation-play-state:paused;opacity:0;translate:0 -30vh;transition:translate .6s,opacity .6s;pointer-events:none}
.hands{position:absolute;inset:0;display:grid;place-items:center;font-size:min(70vw,48vh);line-height:1}
.germ{position:absolute;font-size:min(11vw,8vh);animation:wig 1s ease-in-out infinite alternate}
@keyframes wig{to{rotate:25deg;scale:1.150}}
.germ.off{opacity:0;scale:2;transition:.4s}.foam{position:absolute;font-size:min(8vw,6vh);pointer-events:none;animation:foam 1s forwards}
@keyframes foam{to{translate:0 -8vh;opacity:0}}
.road{position:absolute;left:0;right:0;top:34%;height:42%;background:#55566b}
.zebra{position:absolute;left:36%;width:28%;top:0;bottom:0;background:repeating-linear-gradient(#fff 0 9%,transparent 9% 18%)}
.car{position:absolute;font-size:min(17vw,12vh);line-height:1;top:30%;left:105%;animation:drive 3s linear infinite}
@keyframes drive{to{left:-30%}}
.stage.go .car{animation:none;left:70%}
.lamp{position:absolute;top:3%;left:6%;background:#2b2a4c;border-radius:3vmin;padding:1vmin;display:grid;gap:1vmin}.lamp span{width:min(9vw,6vh);aspect-ratio:1;border-radius:50%;background:#ffffff26}
.stage:not(.go) .lamp span:first-child{background:#ff453a;box-shadow:0 0 3vmin #ff453a}.stage.go .lamp span:last-child{background:#32d74b;box-shadow:0 0 3vmin #32d74b}
.walker{white-space:nowrap;position:absolute;left:50%;translate:-50% 0;top:77%;font-size:min(20vw,13vh);line-height:1;transition:top 2.500s ease-in-out}
.stones{display:flex;flex-wrap:wrap;gap:3vmin;justify-content:center;align-content:center;width:min(96vw,130vh);position:relative;padding:14vh 0 2vh;direction:rtl}
.stone{width:min(20vw,15vh);aspect-ratio:1.400;border-radius:50%;background:#b9a48a;display:grid;place-items:center;font-size:clamp(24px,6vmin,52px);color:#fff;box-shadow:0 1vmin 0 #00000030;margin-bottom:7vmin}
.stone.on{background:var(--leaf)}
.bunny{position:absolute;width:min(20vw,15vh);aspect-ratio:1;object-fit:contain;border-radius:50%;transition:left .5s,top .5s;pointer-events:none}
.go-btn{min-width:min(60vw,50vh);min-height:72px;background:var(--go);color:#fff}
@media (max-height:460px){#mx{gap:1vmin}#mx h2{margin-top:0;font-size:24px}.tabs button{min-height:40px}#mx .tile{flex-direction:row;gap:8px;font-size:17px}#mx .tile b{font-size:30px}}
/* الحركة هنا هي اللعبة نفسها، فتبقى حتى لو كانت تأثيرات الجهاز متوقفة */
.stage .bln{animation:up 7s linear var(--d) infinite!important}.stage .fish{animation:swim var(--t) ease-in-out var(--d) infinite alternate!important}
.stage .car{animation:drive 3s linear infinite!important}.stage.go .car{animation:none!important}
.stage .bln.pop,.stage .fish.got{animation-play-state:paused!important}.stage .walker{transition:top 2.500s ease-in-out!important}
</style>`);

/* ١ فرقع البالون */
function balloons(){const C={red:'#e5392f',blue:'#2f74e0',yellow:'#ffd21f',green:'#34a853'},keys=Object.keys(C);let t,n=0;
 B.innerHTML=`<div class="say" id="st"></div><div class="stage">${Array.from({length:8},(_,i)=>`<button class="bln" data-c="${keys[i%4]}" aria-label="بالون" style="background:${C[keys[i%4]]};left:${(i%4)*24+4}%;--d:-${(i*2.300%7).toFixed(1)}s"></button>`).join('')}</div>`;
 const next=()=>{t=pick(keys.filter(k=>k!==t));const c=CATS[3].items.find(a=>a.id===t);q('#st').textContent='فرقع البالون '+c.the;say(['w_'+t])};
 each('.bln',b=>b.onclick=()=>{if(b.dataset.c===t){b.classList.add('pop');n++;later(()=>b.classList.remove('pop'),1500);if(n>=5){praise();win(1400)}else{next()}}else{say(['n_'+b.dataset.c])}});next()}

/* ٢ أطعم القرد */
let round=0;
function monkey(){const n=1+Math.floor(Math.random()*5);let c=0;const m=CATS[0].items.find(a=>a.id==='monkey');
 B.innerHTML=`<div class="monkey" style="background:${m.c}"><img src="${IMG.monkey}" alt="القرد"></div><div class="say" data-n="${n}">أعطِ القرد <b>${['موزة واحدة','موزتين','٣ موزات','٤ موزات','٥ موزات'][n-1]}</b></div><div class="bunch">${Array.from({length:6},()=>`<button aria-label="موز" style="background-image:url('${IMG.banana}')"></button>`).join('')}</div>`;
 tts('num.'+(n-1));
 each('.bunch button',b=>b.onclick=()=>{if(c>=n||b.dataset.used)return;b.dataset.used=1;const a=b.getBoundingClientRect(),z=q('.monkey').getBoundingClientRect();tts('num.'+c);c++;
  b.animate([{transform:'none'},{transform:`translate(${z.x+z.width/2-a.x-a.width/2}px,${z.y+z.height/2-a.y-a.height/2}px) scale(.4)`}],{duration:600,fill:'forwards'});
  later(()=>{b.style.visibility='hidden';q('.monkey').animate([{scale:1},{scale:1.150},{scale:.95},{scale:1}],500)},600);
  if(c===n){later(praise,1500);if(++round>=3){round=0;win(2800)}else later(()=>play(cur2),3200)}})}
let cur2;

/* ٣ صيد السمك بالترتيب */
function fishing(){let c=0;
 B.innerHTML=`<div class="say">اصطد السمك بالترتيب من ١ إلى ٥</div><div class="stage" style="background:linear-gradient(#bfe7f7,#5aa9d6)">${mix([1,2,3,4,5]).map((n,i)=>`<button class="fish" data-n="${n}" aria-label="سمكة ${n}" style="top:${i*19+2}%;--t:${5+i%3*1.400}s;--d:-${i*1.700}s"><i>${['🐠','🐟','🐡'][i%3]}</i><b>${D[n]}</b></button>`).join('')}</div>`;
 tts('num.0');
 each('.fish',f=>f.onclick=()=>{if(+f.dataset.n===c+1){tts('num.'+c);c++;f.classList.add('got');if(c===5){later(praise,900);win(2200)}}else{bounce(f.querySelector('b'),'hop');tts('misc.6')}})}

/* ٤ اغسل يديك */
function wash(){const P=[[30,28],[48,22],[66,30],[24,45],[40,40],[58,44],[73,48],[34,58],[52,60],[68,63],[42,72],[58,74]];let left=P.length;
 B.innerHTML=`<div class="say">افرك يديك بالصابون حتى تختفي الجراثيم 🧼</div><div class="stage"><div class="hands">🤲</div>${P.map(([x,y])=>`<span class="germ" style="left:${x-4}%;top:${y-4}%">🦠</span>`).join('')}</div>`;
 const S=q('.stage');let last=0;const rub=e=>{e.preventDefault();const r=S.getBoundingClientRect();
  if(Date.now()-last>90){last=Date.now();S.insertAdjacentHTML('beforeend',`<span class="foam" style="left:${e.clientX-r.x-14}px;top:${e.clientY-r.y-14}px">🫧</span>`);const f=S.lastElementChild;later(()=>f.remove(),1000)}
  each('.germ:not(.off)',g=>{const b=g.getBoundingClientRect();if(Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)<Math.max(34,b.width)){g.classList.add('off');if(!--left){q('.hands').textContent='✨🤲✨';q('.say').textContent='يداك نظيفتان!';tts('misc.5');win(2000)}}})};
 S.onpointerdown=rub;S.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')rub(e)}}

/* ٥ اعبر بأمان: مع الكبير وعلى الأخضر */
function street(){let done=0;
 B.innerHTML=`<div class="say">أمسك يد الكبير، ولا تعبر إلا على الأخضر</div><div class="stage"><div class="road"><div class="zebra"></div><div class="car">🚗</div></div><div class="lamp"><span></span><span></span></div><div class="walker">👨👦</div></div><button class="pill go-btn" id="cross">🚶 نعبر</button>`;
 const S=q('.stage');const flip=()=>{if(done)return;const g=S.classList.toggle('go');say(['n_'+(g?'green':'red')]);later(flip,g?5000:3500)};
 say(['n_red']);later(flip,3500);
 q('#cross').onclick=()=>{if(done)return;if(!S.classList.contains('go')){bounce(S,'hop');say(['n_red']);return}done=1;q('.walker').style.top='8%';later(praise,2600);win(3800)}}

/* ٦ نطّ يا أرنب */
function hop(){const n=5+Math.floor(Math.random()*6);let c=0;const r=CATS[0].items.find(a=>a.id==='rabbit');
 B.innerHTML=`<div class="stones">${Array.from({length:n},(_,i)=>`<div class="stone">${D[i+1]||'١٠'}</div>`).join('')}<img class="bunny" src="${IMG.rabbit}" alt="الأرنب" style="background:${r.c}"></div><button class="pill go-btn" id="hop">🥕 نط!</button>`;
 const bunny=q('.bunny'),stones=[...B.querySelectorAll('.stone')];
 const sit=s=>{bunny.style.left=s.offsetLeft+(s.offsetWidth-bunny.offsetWidth)/2+'px';bunny.style.top=s.offsetTop-bunny.offsetHeight*.75+'px'};
 bunny.style.left=stones[0].offsetLeft+'px';bunny.style.top='0px';stones[n-1].textContent+=' 🥕';
 q('#hop').onclick=()=>{if(c>=n)return;const s=stones[c];sit(s);s.classList.add('on');bunny.animate([{translate:'0 0'},{translate:'0 -9vh'},{translate:'0 0'}],500);tts('num.'+c);if(++c===n){later(praise,900);win(2200)}};
 tts('misc.4')}

const G=[['🎈','فرقع البالون',balloons,'#d3ecf9'],['🐒','أطعم القرد',monkey,'#fff0c9'],['🐠','صيد السمك',fishing,'#dff3ee'],['🧼','اغسل يديك',wash,'#e6def8'],['🚦','اعبر بأمان',street,'#e0f1cf'],['🐇','نطّ يا أرنب',hop,'#ffe3d3']].map(([i,n,f,bg])=>({i,n,f,bg}));
cur2=G[1];
const g1=document.querySelector('#mgrid');
g1.insertAdjacentHTML('beforebegin','<div class="tabs"><button class="on">🧠 فكّر وتعلّم</button><button>🎈 حرّك والعب</button></div>');
g1.insertAdjacentHTML('afterend',`<div id="mgrid2">${G.map((g,i)=>`<button class="tile" data-i="${i}"><b>${g.i}</b>${g.n}</button>`).join('')}</div>`);
const g2=document.querySelector('#mgrid2'),tabs=[...document.querySelectorAll('.tabs button')];
tabs.forEach((b,k)=>b.onclick=()=>{tabs.forEach(x=>x.classList.toggle('on',x===b));g1.style.display=k?'none':'';g2.style.display=k?'grid':'none'});
g2.querySelectorAll('.tile').forEach(b=>b.onclick=()=>play(G[+b.dataset.i]));
})();
