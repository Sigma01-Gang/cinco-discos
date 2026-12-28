// Red social: identidad, almacén, conexión con los servidores y sobres cifrados.
// Nada se conecta hasta que la persona crea su ficha en Gente. Los mensajes viajan por servidores públicos de Nostr
// dentro de dos sobres (NIP-44 y NIP-59): el servidor ve a quién va dirigido el de fuera, pero no quién escribe ni qué dice.
const S={yo:null,con:{},chats:{},gru:{},gus:{env:{},rec:{}},vis:{},blo:{},fic:null,cfg:{},tro:[]};
const RCFG={servidores:['wss://relay.primal.net','wss://offchain.pub','wss://nos.lol','wss://relay.damus.io','wss://nostr.mom','wss://nostr.bitcoiner.social','wss://relay.nostr.net','wss://nostr.data.haus'],bloqueados:[],moderador:''};
const seg0=()=>Math.floor(Date.now()/1000),HX=/^[0-9a-f]{64}$/;

// ---------- almacén: aparte de los entrenos, en la misma base del móvil ----------
const guardaR=(()=>{const t={},pend=new Set();let db=null;const base=async()=>db??=await motor().use('db'),ref=k=>base().then(d=>d.doc('red/kv/'+k));
 const ya=async k=>{pend.delete(k);const v=k.startsWith('c:')?S.chats[k.slice(2)]:S[k];const r=await ref(k.replace(/[^\w:-]/g,'_'));return v==null?r.delete():r.set(copia(v))};
 const f=(k,espera=250)=>{pend.add(k);clearTimeout(t[k]);t[k]=setTimeout(()=>ya(k).catch(e=>aviso(e?.code==='quota_exceeded'?'No queda espacio en el móvil':'No se ha podido guardar')),espera)};
 f.todo=()=>Promise.all([...pend].map(k=>{clearTimeout(t[k]);return ya(k).catch(()=>{})}));f.lee=async k=>{const r=await(await ref(k)).get();return r.exists?r.data():null};f.borra=async()=>{for(const k of await window.CD_MOTOR.llaves())if(String(k).startsWith('red/'))await(await base()).doc(k).delete()};return f})();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')guardaR.todo()});
const guardaChat=id=>guardaR('c:'+id);

// ---------- sobres ----------
const _cl=new Map(),clave=(sk,pk)=>{const k=sk.slice(0,16)+pk;let c=_cl.get(k);if(!c){c=CRIPTO.clave(sk,pk);if(_cl.size>400)_cl.clear();_cl.set(k,c)}return c};
// la hora de fuera es falsa a propósito: hasta seis horas antes. La buena va dentro. Al pedir lo nuevo se mira ese margen y dos horas más
const horaF=()=>seg0()-Math.floor(Math.random()*21600),MARGEN=8*3600;
function ensobra(o,para,{dias=60,pk=S.yo.pk,sk=S.yo.sk,a=para}={}){const ah=Date.now(),r={kind:7850,created_at:Math.floor(ah/1000),tags:[['p',a],['ms',String(ah%1000)]],content:JSON.stringify(o),pubkey:pk};r.id=CRIPTO.huella(r);
 const s=CRIPTO.firma({kind:13,created_at:horaF(),tags:[],content:CRIPTO.cifra(JSON.stringify(r),clave(sk,para))},sk),e=CRIPTO.nueva();
 return{r,k:e,w:CRIPTO.firma({kind:1059,created_at:horaF(),tags:[['p',para],['expiration',String(seg0()+dias*86400)]],content:CRIPTO.cifra(JSON.stringify(s),CRIPTO.clave(e,para))},e)}}
function desensobra(w,sk){const s=JSON.parse(CRIPTO.descifra(w.content,CRIPTO.clave(sk,w.pubkey)));if(s?.kind!==13||!CRIPTO.valida(s))throw Error('sello');const r=JSON.parse(CRIPTO.descifra(s.content,clave(sk,s.pubkey)));if(r.pubkey!==s.pubkey||CRIPTO.huella(r)!==r.id)throw Error('autor');return{id:r.id,de:r.pubkey,t:horaR(r),a:r.tags?.find(x=>x[0]==='p')?.[1],o:JSON.parse(r.content)}}
// la hora buena, con milésimas, para que dos mensajes seguidos salgan en el mismo orden en todos los móviles
const horaR=r=>{const ms=+r.tags?.find(x=>x[0]==='ms')?.[1];return Math.min(r.created_at*1000+(ms>=0&&ms<1000?Math.floor(ms):0),Date.now()+3e5)};

// ---------- servidores ----------
const RED=(()=>{
 const R=new Map(),pide=new Map(),espera=new Map();let viva=false,vistos=new Set(),cola=[];
 const lista=()=>[...new Set([...(S.cfg.solo?[]:RCFG.servidores),...(S.cfg.mios||[])])];
 const avisa=()=>{const e=$('#redE');if(e)e.textContent=estado()};
 const est=()=>{const v=[...R.values()];return{ok:v.filter(r=>r.est==='ok').length,tot:v.length}};
 const estado=()=>{const e=est();return!viva?'Sin conectar':e.ok?`Conectado a ${e.ok} de ${e.tot}`:navigator.onLine===false?'Sin conexión':'Conectando…'};
 function abre(u){let r=R.get(u);if(!r)R.set(u,r={u,n:0,est:'con',oks:0,mal:''});if(r.ws&&r.ws.readyState<2||!viva)return;r.est='con';clearTimeout(r.t);let ws;try{ws=r.ws=new WebSocket(u)}catch{r.est='no';return}
  const lim=setTimeout(()=>{if(ws.readyState===0)ws.close()},9000);
  ws.onopen=()=>{clearTimeout(lim);r.est='ok';r.n=0;r.desde=Date.now();avisa();for(const[id,p]of pide)pideR(r,id,p);for(const c of cola){fresca(c);manda(r,['EVENT',c.e])}};
  ws.onclose=()=>{clearTimeout(lim);if(r.ws!==ws)return;r.est='no';avisa();if(viva){r.n++;r.t=setTimeout(()=>abre(u),Math.min(12e4,1500*2**Math.min(r.n,7))*(.7+Math.random()*.6))}};
  ws.onerror=()=>{};ws.onmessage=m=>{let x;try{x=JSON.parse(m.data)}catch{return}recibe(r,x)}}
 const manda=(r,x)=>{if(r.ws?.readyState===1)try{r.ws.send(JSON.stringify(x))}catch{}};
 const pideR=(r,id,p)=>{(p.c??={})[r.u]={n:0,min:Infinity,ant:Infinity,pg:0};manda(r,['REQ',id,...p.f(r)])};
 // lo que ha esperado un buen rato sin conexión se cierra otra vez con la hora de ahora, para que quien lo recibe no lo dé por visto
 const fresca=c=>{if(c.k&&!c.ok&&Date.now()-(c.tk||c.t)>18e5){const e=c.e;c.e=CRIPTO.firma({kind:e.kind,created_at:horaF(),tags:e.tags,content:e.content},c.k);c.tk=Date.now()}};
 function finP(r,id){const b=id.replace(/~$/,''),p=pide.get(b),c=p?.c?.[r.u];if(id!==b)manda(r,['CLOSE',id]);if(!p||!c)return;
  if(p.pag&&c.n>=90&&c.min<c.ant&&c.pg<12){c.ant=c.min;c.n=0;c.pg++;manda(r,['REQ',b+'~',...p.f(r).map(f=>({...f,until:c.ant}))]);return}
  c.n=-1e9;(p.fin??=new Set()).add(r.u);p.eose?.(p.fin.size,r);if(p.temp)manda(r,['CLOSE',b])}
 function recibe(r,x){
  if(x[0]==='EVENT'){const p=pide.get(String(x[1]).replace(/~$/,'')),e=x[2],k=p?.c?.[r.u];if(!p||!e||typeof e!=='object')return;if(k){k.n++;if(e.created_at<k.min)k.min=e.created_at}if(p.una&&(p.v??=new Set()).has(e.id))return;p.v?.add(e.id);p.fn(e,r)}
  else if(x[0]==='EOSE')finP(r,String(x[1]))
  else if(x[0]==='OK'){const c=cola.find(c=>c.e.id===x[1]),d=/^duplicate/.test(x[3]||'');
   if(x[2]||d){if(c){r.oks++;r.mal='';if(!c.r.has(r.u)){c.ok=(c.ok||0)+1;c.r.add(r.u)}c.t1??=Date.now();if(c.ok===1&&c.m)enviadoM(c.m)}espera.get(x[1])?.(true)}
   else if(c||espera.has(x[1])){r.mal=String(x[3]||'rechazado').slice(0,80);if(c){if(/^auth-required/.test(r.mal)&&!c.au?.has(r.u)){(c.au??=new Set()).add(r.u);setTimeout(()=>manda(r,['EVENT',c.e]),900)}else c.no.add(r.u)}espera.get(x[1])?.(false)}limpiaCola()}
  else if(x[0]==='AUTH'&&typeof x[1]==='string'){r.reto=x[1];identifica(r);setTimeout(()=>{for(const[id,p]of pide)if(p.priv)pideR(r,id,p)},700)}
  else if(x[0]==='CLOSED'){const p=pide.get(x[1]);if(p&&/^(auth-required|restricted)/.test(x[2]||'')&&r.reto){const k='re'+x[1];if((r[k]=(r[k]||0)+1)<3)setTimeout(()=>pideR(r,x[1],p),1200)}}}
 // algunos servidores solo entregan los sobres a su destinatario: se demuestra firmando un reto
 const identifica=r=>{if(!r.reto||!S.yo)return;for(const sk of[S.yo.sk,...Object.values(S.gru).map(g=>g.k)])manda(r,['AUTH',CRIPTO.firma({kind:22242,created_at:seg0(),tags:[['relay',r.u],['challenge',r.reto]],content:''},sk)])};
 // sale de la cola cuando ya lo tienen bastantes servidores, no solo el primero que se conecta
 const limpiaCola=()=>{const n=cola.length,q=lista().length;cola=cola.filter(c=>!(c.ok&&(c.ok>=6||c.ok+c.no.size>=q||Date.now()-c.t1>45e3)||Date.now()-c.t>6048e5));if(cola.length!==n)guardaCola()};
 const guardaCola=()=>{S.cola=cola.filter(c=>!c.ok).slice(-300).map(c=>({e:c.e,t:c.t,...(c.m?{m:c.m}:{}),...(c.k?{k:c.k}:{})}));guardaR('cola',600)};
 // envía a todos; se da por enviado en cuanto un servidor lo guarda. Sin conexión espera en la cola
 function publica(e,{m,k}={}){const c={e,m,k,t:Date.now(),r:new Set(),no:new Set()};cola.push(c);guardaCola();R.forEach(r=>manda(r,['EVENT',e]));
  return new Promise(ok=>{let mal=0;const fin=v=>{clearTimeout(t);espera.delete(e.id);ok(v)},t=setTimeout(()=>fin(false),9000);espera.set(e.id,v=>{if(v)fin(true);else if(++mal>=est().ok)fin(false)})})}
 function pideA(id,f,fn,o={}){const p={f,fn,...o};pide.set(id,p);R.forEach(r=>pideR(r,id,p));return()=>deja(id)}
 const deja=id=>{if(pide.delete(id))R.forEach(r=>manda(r,['CLOSE',id]))};
 const repite=id=>{const p=pide.get(id);if(p){p.fin=null;R.forEach(r=>pideR(r,id,p))}};
 const enciende=()=>{if(!S.yo||S.cfg.off)return;viva=true;cola=(S.cola||[]).map(c=>({...c,r:new Set(),no:new Set()}));for(const[u,r]of R)if(!lista().includes(u)){r.ws?.close();clearTimeout(r.t);R.delete(u)}lista().forEach(abre);avisa()};
 const apaga=()=>{viva=false;R.forEach(r=>{clearTimeout(r.t);r.ws?.close()});R.clear();avisa()};
 const despierta=()=>{if(viva)R.forEach(r=>{if(!r.ws||r.ws.readyState>1){r.n=0;clearTimeout(r.t);abre(r.u)}})};
 addEventListener('online',despierta);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')despierta()});
 // en el iPhone la conexión puede morir sin avisar: si no contesta, se abre otra
 setInterval(()=>{if(!viva||document.visibilityState!=='visible')return;limpiaCola();R.forEach(r=>{if(r.est==='ok'&&r.ws?.readyState>1){r.est='no';abre(r.u)}})},15e3);
 return{publica,pide:pideA,deja,repite,enciende,apaga,estado,est,lista,identifica:()=>R.forEach(identifica),get viva(){return viva},get detalle(){return[...R.values()].map(r=>({u:r.u,est:r.est,oks:r.oks,mal:r.mal}))},get cola(){return cola.length}}})();

// ---------- buzón: lo que llega para mí y para mis grupos ----------
const HAN=Object.create(null),PERS=new Set(['hola','si','voy','inv','gk','gx','den','perfil','pru']);const _vis={s:new Set(),l:[]};
const visto=id=>{if(_vis.s.has(id))return true;_vis.s.add(id);_vis.l.push(id);if(_vis.l.length>5000)_vis.s.delete(_vis.l.shift());S.vistos=_vis.l.slice(-4000);guardaR('vistos',3000);return false};
const llavesB=()=>[S.yo.pk,...Object.values(S.gru).map(g=>g.p)];
// de cada servidor se recuerda hasta cuándo se ha leído todo: si uno falla unos días, al volver se le pide desde ahí
const hastaR=r=>{(S.cfg.ur??={})[r.u]=seg0();guardaR('cfg',4000)};
function escucha(){if(!S.yo)return;RED.pide('buzon',r=>[{kinds:[1059],'#p':llavesB(),since:Math.max(0,(S.cfg.ur?.[r.u]||0)-MARGEN),limit:500}],(w,r)=>{const u=S.cfg.ur?.[r.u];if(u&&seg0()-u>300)hastaR(r);llega(w)},{priv:true,una:true,pag:true,eose:(n,r)=>hastaR(r)});for(const g of Object.values(S.gru))if(g.tr)trae(g)}
// al entrar en un grupo, o si cambia de clave, se piden los mensajes del último mes
function trae(g){g.tr=1;RED.pide('g'+g.id.slice(0,16),()=>[{kinds:[1059],'#p':[g.p],since:seg0()-30*86400,limit:500}],llega,{priv:true,una:true,pag:true,temp:true,eose:n=>{if(n>=Math.min(3,RED.est().ok)){if(g.tr){delete g.tr;guardaR('gru')}setTimeout(()=>RED.deja('g'+g.id.slice(0,16)),15e3)}}})}
let _lote=[],_tL;function llega(w){if(w.kind!==1059||_vis.s.has(w.id))return;_lote.push(w);clearTimeout(_tL);_tL=setTimeout(abreLote,_lote.length>40?0:60)}
function abreLote(){const l=_lote.splice(0,40).sort((a,b)=>a.created_at-b.created_at),A=[];for(const w of l){if(visto(w.id))continue;const p=w.tags?.find(x=>x[0]==='p')?.[1],g=Object.values(S.gru).find(g=>g.p===p);if(!g&&p!==S.yo.pk)continue;try{if(!CRIPTO.valida(w))continue;A.push({...desensobra(w,g?g.k:S.yo.sk),g})}catch{}}
 A.sort((a,b)=>a.t-b.t).forEach(atiende);if(_lote.length)_tL=setTimeout(abreLote,20);pintaG()}
function atiende(x){const{de,o,g}=x;if(!o||typeof o!=='object'||S.blo[de]||RCFG.bloqueados.includes(de)||visto('r'+x.id))return;
 // en un grupo solo cuentan sus miembros; lo de alguien que aún no conozco espera a que se presente
 if(g&&!g.mi[de]&&de!==g.ad&&o.t!=='en'&&!presenta(g,x))return void((PEN[g.id]??=[]).length<300&&PEN[g.id].push(x));procesa(x)}
const PEN={},procesa=x=>{if(typeof x.o.t!=='string'||x.g&&PERS.has(x.o.t))return;try{HAN[x.o.t]?.(x,x.o,x.g)}catch(e){console.warn('mensaje',x.o.t,e)}},repesca=g=>{const l=PEN[g.id]||[];PEN[g.id]=[];l.forEach(x=>g.mi[x.de]?procesa(x):PEN[g.id].push(x))};
// a una persona: el sobre para ella y otro para mí, para poder recuperar la conversación con mi clave
async function mandaA(pk,o,{copiaM=true,dias,m}={}){const{r,w,k}=ensobra(o,pk,{dias});visto('r'+r.id);if(copiaM){const c=ensobraMismo(r,S.yo.pk,dias);visto(c.id);RED.publica(c)}return{id:r.id,t:horaR(r),ok:RED.publica(w,{k,m:m&&[pk,r.id]})}}
function ensobraMismo(r,para,dias=60){const s=CRIPTO.firma({kind:13,created_at:horaF(),tags:[],content:CRIPTO.cifra(JSON.stringify(r),clave(S.yo.sk,para))},S.yo.sk),e=CRIPTO.nueva();return CRIPTO.firma({kind:1059,created_at:horaF(),tags:[['p',para],['expiration',String(seg0()+dias*86400)]],content:CRIPTO.cifra(JSON.stringify(s),CRIPTO.clave(e,para))},e)}
async function mandaG(g,o,{dias,m}={}){const{r,w,k}=ensobra(o,g.p,{dias,a:g.id});visto('r'+r.id);visto(w.id);return{id:r.id,t:horaR(r),ok:RED.publica(w,{k,m:m&&[g.id,r.id]})}}
