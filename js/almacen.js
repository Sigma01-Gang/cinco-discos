// Datos: copia local inmediata + base de datos privada de la cuenta (data/users/<id>/...).
// En la versión que funciona sola, solo.js pone en CD_MOTOR una base igual pero dentro del propio dispositivo
const SOLO=!!window.CD_MOTOR,motor=()=>window.CD_MOTOR||window.claude;
const COLS=['planes','sesiones','medidas','ejercicios','ejcfg','objetivos','habitos','dias','comidas','fotos'];
const DOCS=['perfil','activo','coach'];
const D={perfil:null,activo:null,coach:null};COLS.forEach(k=>D[k]={});
const copia=x=>JSON.parse(JSON.stringify(x));
const alm=(()=>{
 const DEV=Math.random().toString(36).slice(2),ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
 let db=null,uid=null,q=ls.get('cd-cola')||{},ocupado=false,subs=[],tCache,tFlush,estado='cargando',leidos=new Set(),v=0;
 const avisar=t=>subs.forEach(f=>f(t));
 let real=null;const R=()=>real||D,cambio=()=>{if(!real){v++;avisar('datos')}};
 // la copia local guarda las 500 sesiones más nuevas y las fotos sin su miniatura: el resto llega de la cuenta
 const paraCache=()=>{const O=R(),s=Object.values(O.sesiones);const r={...O,fotos:Object.fromEntries(Object.entries(O.fotos).map(([k,x])=>[k,{...x,mini:undefined}]))};if(s.length>500)r.sesiones=Object.fromEntries(s.sort((a,b)=>b.ini-a.ini).slice(0,500).map(x=>[x.id,x]));return r};
 const guardaYa=()=>ls.set('cd-datos',{uid,d:paraCache()});
 const guardarCache=()=>{clearTimeout(tCache);tCache=setTimeout(guardaYa,300)};
 const c=ls.get('cd-datos');
 if(c&&c.d)for(const k in D)if(c.d[k]!==undefined)D[k]=c.d[k];
 const poner=(k,x)=>{v++;const[a,b]=k.split('/');if(b){if(x===null)delete D[a][b];else D[a][b]=x}else D[a]=x};
 const ref=k=>{const[a,b]=k.split('/');return b?db.doc(`data/users/${uid}/lists/${a}/${b}`):db.doc(`data/users/${uid}/${a}`)};
 async function vaciar(){
  if(!db||!uid||ocupado)return;ocupado=true;
  try{for(let k;(k=Object.keys(q)[0]);){
   const x=q[k];
   try{if(x.d===null)await ref(k).delete();else await ref(k).set(x.d);
    if(q[k]===x){delete q[k];ls.set('cd-cola',q)}
    estado='ok'}
   catch(e){
    if(e&&e.code==='invalid_argument'){estado='lectura';break}
    if(e&&e.code==='quota_exceeded'){estado='lleno';break}
    estado='pendiente';clearTimeout(tFlush);tFlush=setTimeout(vaciar,8000);break}
  }}finally{ocupado=false;avisar('estado')}
 }
 let tActivo;
 function put(k,x){
  x=x===null?null:copia(x);poner(k,x);if(real)return;q[k]={d:x};ls.set('cd-cola',q);guardarCache();
  if(k==='activo'){clearTimeout(tActivo);tActivo=setTimeout(vaciar,x===null?0:2500)}else vaciar();
 }
 // documentos pesados (fotos grandes): van directos a la cuenta, sin copia local
 async function grande(k,x){if(!db||!uid||real)throw{code:'local'};const r=ref(k);if(x===undefined){const s=await r.get();return s.exists?copia(s.data()):null}return x===null?r.delete():r.set(x)}
 async function conectar(){
  const C=motor();let u=null;
  if(C&&C.use){try{[db,u]=await Promise.all([C.use('db'),C.use('user')]);uid=u?await u.id():null}catch{db=null}}
  if(!db||!uid){db=null;estado='local';leidos.add('perfil');avisar('listo');return}
  if(c&&c.uid&&c.uid!==uid){v++;DOCS.forEach(k=>D[k]=null);COLS.forEach(k=>D[k]={});q={};ls.set('cd-cola',q);avisar('datos')}
  const t=setTimeout(()=>{if(!leidos.has('perfil')){estado='sinred';avisar('listo')}},10000);
  const err=()=>{clearTimeout(t);estado='sinred';leidos.has('perfil')||avisar('listo')};
  for(const k of DOCS)db.doc(`data/users/${uid}/${k}`).onSnapshot(s=>{
   const O=R();if(s.metadata.fromCache&&(O[k]||!s.exists))return;
   const primero=!leidos.has(k);if(!s.metadata.fromCache)leidos.add(k);
   if(!q[k]){const x=s.exists?copia(s.data()):null;
    if(k==='activo'){ // el entreno en curso de este móvil manda, salvo que otro dispositivo tenga uno más nuevo
     if(x&&x.dev!==DEV&&(!O.activo||x.mod>O.activo.mod)){O.activo=x;cambio()}
     else if(!x&&O.activo&&!primero&&!s.metadata.hasPendingWrites){O.activo=null;cambio()}
    }else if(JSON.stringify(x)!==JSON.stringify(O[k])){O[k]=x;cambio()}}
   guardarCache();
   if(k==='perfil'&&!s.metadata.fromCache){clearTimeout(t);estado=Object.keys(q).length?'pendiente':'ok';avisar('listo')}
  },err);
  for(const k of COLS)db.collection(`data/users/${uid}/lists/${k}`).onSnapshot(s=>{
   const O=R();if(s.metadata.fromCache&&Object.keys(O[k]).length)return;
   const m={};s.docs.forEach(x=>m[x.id]=copia(x.data()));
   for(const kk in q){const[a,b]=kk.split('/');if(a===k){if(q[kk].d===null)delete m[b];else m[b]=q[kk].d}}
   const igual=JSON.stringify(Object.keys(m).sort().map(i=>m[i]))===JSON.stringify(Object.keys(O[k]).sort().map(i=>O[k][i]));
   if(!igual){O[k]=m;guardarCache();cambio()}
  },err);
  vaciar();
 }
 // entra con datos inventados o, sin nada, vuelve a los de verdad
 function ejemplo(x){if(x){if(real)return;real={...D};for(const k in D)D[k]=x[k]??(COLS.includes(k)?{}:null)}else if(real){Object.assign(D,real);real=null}else return;v++;avisar('datos')}
 addEventListener('online',vaciar);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){guardaYa();vaciar()}});
 return{DEV,ejemplo,get deEjemplo(){return!!real},put,del:k=>put(k,null),grande,on:f=>subs.push(f),conectar,copia,ls,get v(){return v},get conCuenta(){return!!db},get estado(){return real?'ejemplo':Object.keys(q).length&&estado==='ok'?'pendiente':estado},get leido(){return leidos.has('perfil')}}
})();
// recuerda un cálculo hasta que cambien los datos
const _memo=new Map();const memo=(k,f)=>{const c=_memo.get(k);if(c&&c.v===alm.v)return c.r;const r=f();if(_memo.size>300)_memo.clear();_memo.set(k,{v:alm.v,r});return r};
