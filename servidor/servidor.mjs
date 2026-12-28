// Servidor propio para la parte de Gente (opcional). Guarda y reparte sobres cerrados: no puede leer los mensajes.
// Habla el protocolo abierto Nostr (NIP-01, 09, 11, 40 y 42).  Uso: npm install && npm start
import {createServer} from 'node:http';
import {createHash,randomBytes} from 'node:crypto';
import {appendFileSync,existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {WebSocketServer} from 'ws';
import {schnorr} from '@noble/curves/secp256k1.js';

const PUERTO=+process.env.PORT||7447,DATOS=process.env.DATOS||'./datos',ARCHIVO=DATOS+'/eventos.jsonl';
const MAX=+process.env.MAX_BYTES||98304,TIPOS=new Set([5,1059,30078]),DIAS=+process.env.DIAS||60;   // solo lo que usa la app
const E=new Map(),clientes=new Set(),seg=()=>Math.floor(Date.now()/1000),hex=/^[0-9a-f]{64}$/;
const tag=(e,k)=>e.tags.find(t=>t[0]===k)?.[1],clave=e=>e.kind>=30000&&e.kind<40000?`${e.kind}:${e.pubkey}:${tag(e,'d')||''}`:null,REEMP=new Map();
const caduca=e=>Math.min(+tag(e,'expiration')||Infinity,e.created_at+(DIAS+3)*86400);
const mete=e=>{const c=clave(e);if(c){const a=E.get(REEMP.get(c));if(a){if(a.created_at>e.created_at||a.created_at===e.created_at&&a.id<=e.id)return false;E.delete(a.id)}REEMP.set(c,e.id)}
 if(e.kind===5)for(const t of e.tags)if(t[0]==='a'){const[k,p]=t[1].split(':');const a=E.get(REEMP.get(t[1]));if(a&&p===e.pubkey&&+k===a.kind&&a.created_at<=e.created_at)E.delete(a.id)}else if(t[0]==='e'){const a=E.get(t[1]);if(a?.pubkey===e.pubkey)E.delete(t[1])}
 E.set(e.id,e);return true};
mkdirSync(DATOS,{recursive:true});if(existsSync(ARCHIVO))for(const l of readFileSync(ARCHIVO,'utf8').split('\n'))if(l)try{const e=JSON.parse(l);if(caduca(e)>seg())mete(e)}catch{}
const limpia=()=>{for(const e of E.values())if(caduca(e)<=seg())E.delete(e.id);writeFileSync(ARCHIVO,[...E.values()].map(e=>JSON.stringify(e)).join('\n')+(E.size?'\n':''))};limpia();setInterval(limpia,36e5);
const huella=e=>createHash('sha256').update(JSON.stringify([0,e.pubkey,e.created_at,e.kind,e.tags,e.content])).digest('hex');
const bien=e=>e&&hex.test(e.id)&&hex.test(e.pubkey)&&/^[0-9a-f]{128}$/.test(e.sig)&&Number.isInteger(e.kind)&&Number.isInteger(e.created_at)&&typeof e.content==='string'&&Array.isArray(e.tags)&&e.tags.every(t=>Array.isArray(t)&&t.every(x=>typeof x==='string'))&&huella(e)===e.id&&(()=>{try{return schnorr.verify(Buffer.from(e.sig,'hex'),Buffer.from(e.id,'hex'),Buffer.from(e.pubkey,'hex'))}catch{return false}})();
const casa=(e,f)=>(!f.ids||f.ids.includes(e.id))&&(!f.kinds||f.kinds.includes(e.kind))&&(!f.authors||f.authors.includes(e.pubkey))&&(!f.since||e.created_at>=f.since)&&(!f.until||e.created_at<=f.until)&&Object.keys(f).every(k=>k[0]!=='#'||e.tags.some(t=>t[0]===k[1]&&f[k].includes(t[1])));
const info=JSON.stringify({name:'Cinco Discos',description:'Servidor de Gente, la parte social de Cinco Discos',supported_nips:[1,9,11,40,42],software:'cinco-discos',version:'1',limitation:{max_message_length:MAX,auth_required:false}});
const http=createServer((q,r)=>{r.setHeader('access-control-allow-origin','*');if(/nostr\+json/.test(q.headers.accept||'')){r.setHeader('content-type','application/nostr+json');return r.end(info)}r.setHeader('content-type','text/plain; charset=utf-8');r.end(`Servidor de Cinco Discos en marcha. ${E.size} sobres guardados.\n`)});
new WebSocketServer({server:http,maxPayload:MAX}).on('connection',ws=>{
 const c={ws,subs:new Map(),quien:new Set(),reto:randomBytes(16).toString('hex'),n:0};clientes.add(c);const di=(...x)=>ws.readyState===1&&ws.send(JSON.stringify(x));
 const ve=e=>e.kind!==1059||!process.env.SOLO_DESTINATARIO||c.quien.has(tag(e,'p'));   // con SOLO_DESTINATARIO=1 cada sobre solo se entrega a quien demuestra que es suyo
 di('AUTH',c.reto);const t=setInterval(()=>{c.n=0},1e4),pi=setInterval(()=>ws.ping(),3e4);c.di=di;c.ve=ve;
 ws.on('message',m=>{if(++c.n>400)return di('NOTICE','rate-limited: ve más despacio');let x;try{x=JSON.parse(m)}catch{return di('NOTICE','invalid: no es JSON')}
  if(x[0]==='EVENT'){const e=x[1];if(!bien(e))return di('OK',e?.id||'',false,'invalid: firma o formato');if(E.has(e.id))return di('OK',e.id,true,'duplicate:');if(!TIPOS.has(e.kind))return di('OK',e.id,false,'blocked: aquí solo Cinco Discos');if(caduca(e)<=seg()||e.created_at>seg()+900)return di('OK',e.id,false,'invalid: fecha');
   if(mete(e)){appendFileSync(ARCHIVO,JSON.stringify(e)+'\n');for(const o of clientes)for(const[id,fs]of o.subs)if(fs.some(f=>casa(e,f))&&o.ve(e))o.di('EVENT',id,e)}di('OK',e.id,true,'')}
  else if(x[0]==='REQ'){const[,id,...fs]=x;if(typeof id!=='string'||id.length>64||c.subs.size>20&&!c.subs.has(id))return;c.subs.set(id,fs);const l=new Set();for(const f of fs){const r=[];for(const e of E.values())if(casa(e,f)&&ve(e))r.push(e);r.sort((a,b)=>b.created_at-a.created_at).slice(0,Math.min(f.limit??2000,2000)).forEach(e=>l.add(e))}l.forEach(e=>di('EVENT',id,e));di('EOSE',id)}
  else if(x[0]==='CLOSE')c.subs.delete(x[1]);
  else if(x[0]==='AUTH'){const e=x[1],ok=bien(e)&&e.kind===22242&&tag(e,'challenge')===c.reto&&Math.abs(e.created_at-seg())<600;if(ok)c.quien.add(e.pubkey);di('OK',e?.id||'',ok,ok?'':'invalid: reto')}});
 ws.on('close',()=>{clearInterval(t);clearInterval(pi);clientes.delete(c)});ws.on('error',()=>{})});
http.listen(PUERTO,()=>console.log(`Servidor de Cinco Discos en el puerto ${PUERTO}`));
