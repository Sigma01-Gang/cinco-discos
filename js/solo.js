// Versión que funciona sola: guarda todo en el propio dispositivo (IndexedDB) con la misma forma que la base de la cuenta.
// Este archivo solo se carga en la versión web instalable; el resto de la app no sabe dónde guarda.
(()=>{
 const BD='cinco-discos',AL='docs';let pide=null;
 const abre=()=>pide??=new Promise((ok,mal)=>{const r=indexedDB.open(BD,1);r.onupgradeneeded=()=>r.result.createObjectStore(AL);r.onsuccess=()=>{const b=r.result;b.onclose=()=>{pide=null};b.onversionchange=()=>{b.close();pide=null};ok(b)};r.onerror=()=>{pide=null;mal(r.error)}});
 const error=e=>({code:e?.name==='QuotaExceededError'?'quota_exceeded':'internal',message:String(e?.message||e)});
 // en iPhone la conexión se puede perder tras un rato en segundo plano: se abre otra y se repite una vez
 async function tr(modo,f,otra){try{const b=await abre();return await new Promise((ok,mal)=>{const t=b.transaction(AL,modo),q=f(t.objectStore(AL));let r;if(q)q.onsuccess=()=>{r=q.result};t.oncomplete=()=>ok(r);t.onabort=()=>mal(t.error||q?.error||{name:'AbortError'})})}catch(e){if(!otra&&e?.name!=='QuotaExceededError'){pide=null;return tr(modo,f,true)}throw error(e)}}
 const subs=new Set();let canal=null;try{canal=new BroadcastChannel('cinco-discos');canal.onmessage=e=>toca(String(e.data))}catch{}
 const toca=k=>subs.forEach(s=>s(k)),publica=k=>{toca(k);try{canal?.postMessage(k)}catch{}};
 const META={fromCache:false,hasPendingWrites:false},doc=k=>({
  get:async()=>{const v=await tr('readonly',s=>s.get(k));return{id:k.split('/').pop(),exists:v!==undefined,data:()=>v,metadata:META}},
  set:async v=>{await tr('readwrite',s=>s.put(v,k));publica(k);guardaBien()},
  delete:async()=>{await tr('readwrite',s=>s.delete(k));publica(k)},
  onSnapshot(f,mal){let t;const lee=()=>doc(k).get().then(f,mal||(()=>{})),g=x=>{if(x===k){clearTimeout(t);t=setTimeout(lee,40)}};subs.add(g);lee();return()=>subs.delete(g)}});
 const rango=k=>IDBKeyRange.bound(k+'/',k+'0',false,true);
 const coleccion=k=>({onSnapshot(f,mal){let t;const lee=async()=>{try{const[ks,vs]=await Promise.all([tr('readonly',s=>s.getAllKeys(rango(k))),tr('readonly',s=>s.getAll(rango(k)))]);const m=ks.length===vs.length?ks.map((x,i)=>[x,vs[i]]):[];if(ks.length!==vs.length)return setTimeout(lee,60);f({docs:m.map(([x,v])=>({id:x.slice(k.length+1),data:()=>v})),metadata:META})}catch(e){mal?.(e)}},g=x=>{if(x.startsWith(k+'/')){clearTimeout(t);t=setTimeout(lee,120)}};subs.add(g);lee();return()=>subs.delete(g)}});
 // que el sistema no borre los datos cuando falte espacio
 let bien=false;const guardaBien=()=>{if(!bien){bien=true;navigator.storage?.persist?.().catch(()=>{})}};
 const TIPOS={json:'application/json',csv:'text/csv',png:'image/png',jpg:'image/jpeg',ics:'text/calendar',txt:'text/plain'};
 const descargas={async save({filename:n,data:d}){const tipo=TIPOS[n.split('.').pop()]||'application/octet-stream',b=d instanceof Blob?d:new Blob([d],{type:tipo});let f=null;try{f=new File([b],n,{type:b.type||tipo})}catch{}
  if(f&&matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e?.name==='AbortError')throw{code:'declined'}}}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}};
 const S={db:{doc,collection:coleccion},user:{id:async()=>'local'},downloads:descargas};
 window.CD_MOTOR={use:async n=>S[n]??null,llaves:()=>tr('readonly',s=>s.getAllKeys())};
})();
