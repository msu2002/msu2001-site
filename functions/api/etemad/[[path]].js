// اعتماد — واجهة الخادم (Cloudflare Pages Functions)
// يحتاج: ربط KV باسم ETEMAD_KV + سرّ باسم ETEMAD_MANAGER_KEY. لا تُخزَّن هنا أرقام الجوالات ولا الرموز (تُخزَّن بصمتها SHA-256 فقط).
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const enc=new TextEncoder();
async function sha(s){const d=await crypto.subtle.digest('SHA-256',enc.encode(s));return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
function eq(a,b){a=String(a);b=String(b);if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0}
const TOK=/^[0-9a-f]{10}\.\d{1,3}\.[0-9a-f]{24}$/,H64=/^[0-9a-f]{64}$/,CID=/^[0-9a-f]{10}$/;
const ttl=exp=>Math.min(31536000,Math.max(60,Math.ceil((exp-Date.now())/1000)+30*86400));
const GTOK=/^[0-9a-f]{10}\.g\.[0-9a-f]{24}$/,MAXF=5*1024*1024;
const okSig=s=>typeof s==='string'&&/^data:image\/png;base64,/.test(s)&&s.length<=300000;
function kind(b){const h=[...b.slice(0,12)].map(x=>x.toString(16).padStart(2,'0')).join('');return h.startsWith('25504446')?'application/pdf':h.startsWith('89504e470d0a1a0a')?'image/png':h.startsWith('ffd8ff')?'image/jpeg':h.startsWith('52494646')&&h.slice(16)==='57454250'?'image/webp':null}
async function body(r){try{return await r.json()}catch(e){return null}}
export async function onRequest({request,env,params}){
 const kv=env.ETEMAD_KV,mk=env.ETEMAD_MANAGER_KEY;
 if(!kv||!mk)return J({error:'not_configured'},503);
 const path=[].concat(params.path||[]).join('/'),u=new URL(request.url),m=request.method;
 const mgr=()=>{let g=request.headers.get('x-etemad-key')||'';try{g=decodeURIComponent(g)}catch(e){}return eq(g.trim().normalize('NFC'),String(mk).trim().normalize('NFC'))};
 const need=async()=>{const fk='mf:'+(request.headers.get('cf-connecting-ip')||'x'),n=+(await kv.get(fk)||0);if(n>=10)return J({error:'locked'},423);if(mgr())return null;if(request.headers.get('x-etemad-key'))await kv.put(fk,String(n+1),{expirationTtl:900});return J({error:'unauthorized'},401)};
 // ---- المدير ----
 if(path==='ping'&&m==='GET')return(await need())||J({ok:true});
 if(path==='create'&&m==='POST'){const bad=await need();if(bad)return bad;const d=await body(request);
  if(!d||!CID.test(d.id||'')||!Array.isArray(d.t)||!d.t.length||d.t.length>300||!d.title||String(d.title).length>200||String(d.text||'').length>5000||!(d.exp>Date.now()))return J({error:'bad_request'},400);
  if(!d.t.every(x=>x&&typeof x.n==='string'&&x.n.length<=80&&H64.test(x.tk)&&H64.test(x.h)))return J({error:'bad_request'},400);
  if(await kv.get('c:'+d.id))return J({error:'bad_request'},409);
  const file=d.file&&await kv.get('a:'+d.id,'arrayBuffer')?{name:String(d.file.name||'مرفق').slice(0,100),type:String(d.file.type)}:null,g=H64.test(d.g||'')?d.g:null;
  await kv.put('c:'+d.id,JSON.stringify({file,g,pin:d.pin===1&&d.t.every(x=>H64.test(x.p||''))?1:0,title:String(d.title),text:String(d.text||''),mgr:String(d.mgr||'').slice(0,80),exp:d.exp,t:d.t.map(x=>({n:x.n,tk:x.tk,h:x.h,p:H64.test(x.p||'')?x.p:undefined}))}),{expirationTtl:ttl(d.exp)});
  return J({ok:true})}
 if(path==='status'&&m==='GET'){const bad=await need();if(bad)return bad;const cid=u.searchParams.get('cid')||'';if(!CID.test(cid))return J({error:'bad_request'},400);
  const l=await kv.list({prefix:'s:'+cid+':'});return J({s:l.keys.map(k=>({i:+k.name.split(':')[2],at:(k.metadata||{}).at||0}))})}
 if(path==='sig'&&m==='GET'){const bad=await need();if(bad)return bad;const cid=u.searchParams.get('cid')||'',i=+u.searchParams.get('i');if(!CID.test(cid)||!(i>=0))return J({error:'bad_request'},400);
  const v=await kv.get('s:'+cid+':'+i);return v?J(JSON.parse(v)):J({error:'not_found'},404)}
 if(path==='renew'&&m==='POST'){const bad=await need();if(bad)return bad;const d=await body(request);if(!d||!CID.test(d.cid||'')||!(d.i>=0)||!H64.test(d.h||''))return J({error:'bad_request'},400);
  const raw=await kv.get('c:'+d.cid);if(!raw)return J({error:'not_found'},404);const c=JSON.parse(raw);if(!c.t[d.i])return J({error:'not_found'},404);if(await kv.get('s:'+d.cid+':'+d.i))return J({error:'signed'},409);
  c.t[d.i].h=d.h;await kv.put('c:'+d.cid,JSON.stringify(c),{expirationTtl:ttl(c.exp)});await kv.delete('f:'+d.cid+':'+d.i);return J({ok:true})}
 if(path==='reset'&&m==='POST'){const bad=await need();if(bad)return bad;const d=await body(request);if(!d||!CID.test(d.cid||'')||!Number.isInteger(d.i)||d.i<0)return J({error:'bad_request'},400);await kv.delete('s:'+d.cid+':'+d.i);await kv.delete('f:'+d.cid+':'+d.i);return J({ok:true})}
 if(path==='file'&&m==='POST'){const bad=await need();if(bad)return bad;const cid=u.searchParams.get('cid')||'',exp=+u.searchParams.get('exp');if(!CID.test(cid)||!(exp>Date.now()))return J({error:'bad_request'},400);
  if(await kv.get('c:'+cid))return J({error:'bad_request'},409);if(+(request.headers.get('content-length')||0)>MAXF)return J({error:'too_big'},413);
  const buf=await request.arrayBuffer();if(!buf.byteLength||buf.byteLength>MAXF)return J({error:'too_big'},413);const type=kind(new Uint8Array(buf));if(!type)return J({error:'bad_file'},415);
  await kv.put('a:'+cid,buf,{expirationTtl:ttl(exp),metadata:{type}});return J({ok:true})}
 // ---- المعلم ----
 async function proof(c,cid,i,at,sig){const a=request.headers.get('user-agent')||'';return{dev:/iPhone|iPad/.test(a)?'آيفون/آيباد':/Android/.test(a)?'أندرويد':/Windows/.test(a)?'ويندوز':/Mac/.test(a)?'ماك':'جهاز آخر',p:(await sha([cid,i,c.t[i].n,c.title,c.text,at,sig].join('|'))).slice(0,16)}}
 async function grp(g){if(!GTOK.test(g||''))return null;const cid=g.split('.')[0],raw=await kv.get('c:'+cid);if(!raw)return null;const c=JSON.parse(raw);return c.g&&eq(await sha(g),c.g)?{cid,c}:null}
 if(path==='g'&&m==='GET'){const o=await grp(u.searchParams.get('g'));if(!o)return J({error:'not_found'},404);const{cid,c}=o;if(Date.now()>c.exp)return J({state:'expired'});
  const done=new Set((await kv.list({prefix:'s:'+cid+':'})).keys.map(k=>+k.name.split(':')[2]));
  return J({state:'open',pin:c.pin,title:c.title,text:c.text,mgr:c.mgr,exp:c.exp,file:c.file,names:c.t.map((t,i)=>({i,n:t.n,signed:done.has(i)}))})}
 if(path==='gsign'&&m==='POST'){const d=await body(request);if(!d||!okSig(d.sig)||d.ack!==1||!Number.isInteger(d.i))return J({error:'bad_request'},400);
  const o=await grp(d.g);if(!o||!o.c.t[d.i])return J({error:'not_found'},404);const{cid,c}=o;if(Date.now()>c.exp)return J({error:'expired'},410);
  if(await kv.get('s:'+cid+':'+d.i))return J({error:'signed'},409);
  if(c.pin){const fk='f:'+cid+':'+d.i,n=+(await kv.get(fk)||0);if(n>=5)return J({error:'locked'},423);if(!/^\d{6}$/.test(d.k||'')||!eq(await sha(cid+':'+d.i+':'+d.k),c.t[d.i].p)){await kv.put(fk,String(n+1),{expirationTtl:3600});return J({error:'bad_code'},403)}}
  const at=Date.now();await kv.put('s:'+cid+':'+d.i,JSON.stringify({sig:d.sig,at,g:1,...await proof(c,cid,d.i,at,d.sig)}),{expirationTtl:ttl(c.exp),metadata:{at}});return J({ok:true})}
 if(path==='file'&&m==='GET'){let o=null;if(u.searchParams.get('g'))o=await grp(u.searchParams.get('g'));else{const x=await open(u.searchParams.get('t'));if(!x.e)o=x}
  if(!o||!o.c.file||Date.now()>o.c.exp)return J({error:'not_found'},404);const a=await kv.getWithMetadata('a:'+o.cid,'arrayBuffer');if(!a.value)return J({error:'not_found'},404);
  return new Response(a.value,{headers:{'content-type':a.metadata.type,'content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(o.c.file.name),'x-content-type-options':'nosniff','cache-control':'private, no-store'}})}
 async function open(tok){if(!TOK.test(tok||''))return{e:J({error:'not_found'},404)};const[cid,i]=tok.split('.');const raw=await kv.get('c:'+cid);if(!raw)return{e:J({error:'not_found'},404)};
  const c=JSON.parse(raw),t=c.t[+i];if(!t||!eq(await sha(tok),t.tk))return{e:J({error:'not_found'},404)};return{cid,i:+i,c,t,signed:!!(await kv.get('s:'+cid+':'+i))}}
 if(path==='c'&&m==='GET'){const o=await open(u.searchParams.get('t'));if(o.e)return o.e;const{c,t}=o;
  const state=o.signed?'signed':Date.now()>c.exp?'expired':'open';
  return J(state==='open'?{state,file:c.file,title:c.title,text:c.text,mgr:c.mgr,name:t.n,exp:c.exp}:{state})}
 if(path==='sign'&&m==='POST'){const d=await body(request);if(!d||typeof d.sig!=='string'||!/^data:image\/png;base64,/.test(d.sig)||d.sig.length>300000||d.ack!==1||!/^\d{6}$/.test(d.k||''))return J({error:'bad_request'},400);
  const o=await open(d.t);if(o.e)return o.e;const{cid,i,c,t}=o;if(o.signed)return J({error:'signed'},409);if(Date.now()>c.exp)return J({error:'expired'},410);
  const fk='f:'+cid+':'+i,fails=+(await kv.get(fk)||0);if(fails>=5)return J({error:'locked'},423);
  if(!eq(await sha(d.t+':'+d.k),t.h)){await kv.put(fk,String(fails+1),{expirationTtl:3600});return J({error:'bad_code'},403)}
  const at=Date.now();await kv.put('s:'+cid+':'+i,JSON.stringify({sig:d.sig,at,...await proof(c,cid,i,at,d.sig)}),{expirationTtl:ttl(c.exp),metadata:{at}});return J({ok:true})}
 return J({error:'not_found'},404)}
