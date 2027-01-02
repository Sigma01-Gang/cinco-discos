// Hace que la app se abra sin conexión. La lista de archivos la escribe herramientas/version.py: [archivo, huella]
const V='cd-2410b2ae19',LISTA=[["index.html","7e3e123614cf3d91"],["manifest.webmanifest","bc21c019e4064983"],["css/todo.css","7429c252607a32b9"],["datos/alimentos.json","c3b04fc9641d1fe2"],["datos/ejercicios.json","194ab786d0f4eaea"],["datos/lugares.json","c7a4d1ba2ea6b85d"],["js/app.js","b5a43027602ccd77"],["js/jsqr.js","ae0e475fbe300b25"],["letras/anton.woff2","5868ee5347e6afb5"],["letras/archivo.woff2","39e5ac09cbca157a"],["letras/atkinson-400.woff2","47874c3b91047e45"],["letras/atkinson-700.woff2","beefa9e2827a001e"],["letras/barlow-600.woff2","1db1bfc7c7e6edde"],["letras/barlow-700.woff2","7b0a1a64379e0903"],["letras/barlow-800.woff2","e8ee3a61435ee260"],["letras/inter.woff2","547e20084dd8c790"],["letras/nunito.woff2","392ceb65b76c2fb3"],["letras/oswald.woff2","43c5e3dac081718b"],["letras/rubik.woff2","174597b3164a860d"],["letras/sora.woff2","6a50c8635dbe67a9"],["letras/space-grotesk.woff2","c30bc6cc905be174"],["iconos/icono-180.png","2754cf2d864d9026"],["iconos/icono-192.png","04025cc3a7e27c8e"]];
const FOTOS='cd-fotos-1',BASE=new URL('./',self.location).href,PROPIOS=new Set(LISTA.map(x=>x[0]));
const huella=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(V),viejas=(await caches.keys()).filter(k=>k.startsWith('cd-')&&k!==V&&k!==FOTOS);
 // cada archivo se comprueba con su huella: o entra la versión entera o no entra
 await Promise.all(LISTA.map(async([u,h])=>{
  for(const k of viejas){const r=await caches.match(BASE+u,{cacheName:k});if(r&&r.headers.get('x-h')===h)return c.put(BASE+u,r)}
  const r=await fetch(BASE+u+'?v='+h,{cache:'reload'});if(!r.ok)throw Error(u);const b=await r.arrayBuffer();if(await huella(b)!==h)throw Error('cambiado '+u);
  await c.put(BASE+u,new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','x-h':h}}))}));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('cd-')&&k!==V&&k!==FOTOS)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='ya')self.skipWaiting()});
const propio=async p=>(await caches.open(V)).match(BASE+p);
async function foto(p){const c=await caches.open(FOTOS),a=await c.match(BASE+p);if(a)return a;const r=await fetch(BASE+p);if(r.ok)c.put(BASE+p,r.clone()).catch(()=>{});return r}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(BASE))return;const p=r.url.slice(BASE.length).split(/[?#]/)[0];
 if(p===''||p==='index.html')return e.respondWith(propio('index.html').then(x=>x||fetch(r)));
 if(/^img\/[gm]\d+\.webp$/.test(p))return e.respondWith(foto(p));
 if(PROPIOS.has(p))return e.respondWith(propio(p).then(x=>x||fetch(r)))});
