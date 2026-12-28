// Firma de la app: pantalla de arranque, «Acerca de» y pie de autor
const AUTOR='J.J',VERSION='4.0',FVER='diciembre de 2026';
// disco del fabricante: el nombre del autor grabado arriba y el de la app abajo
const discoFirma=o=>disco(`Desarrollada por ${AUTOR}`,{lit:true,bajo:'Cinco Discos',estilo:'competicion',...o});
const pieFirma=()=>`<button class="fir" data-a="acerca">${discoFirma()}<span><b>Desarrollada por ${AUTOR}</b><small class="dim">Cinco Discos, versión ${VERSION}</small></span></button>`;

// ---------- arranque: la portada a pantalla completa se recoge hasta ser la de Hoy ----------
let arrFin=false;
function finArr(){
 if(arrFin)return;arrFin=true;const e=$('#arr');if(!e)return;const c=cfg(),quieto=REDU||c.anim==='no',visto=performance.now()-(window.__t0||0),falta=c.arranque==='no'?0:Math.max(0,1250-visto);
 const h=$('#v .hero')?.offsetHeight;if(h)e.style.setProperty('--hh',h+'px');
 let ido=false;const fuera=()=>{if(ido)return;ido=true;if(quieto||c.arranque==='no')return e.remove();e.classList.add('ya');setTimeout(()=>e.remove(),620)};
 e.onclick=fuera;setTimeout(fuera,falta)}

// ---------- acerca de ----------
A.acerca=()=>{cerrarHoja();const c=abrir(()=>`${barra('Acerca de')}<section class="hero ace"><div class="in"><div class="giro" id="giro" role="img" aria-label="Disco con la firma de ${AUTOR}. Se puede girar con el dedo">${discoFirma()}</div><p class="ace1">Desarrollada por</p><p class="ace2">${AUTOR}</p></div></section><div class="in b"><h2>Cinco Discos</h2><p class="dim" style="margin-top:6px">Versión ${VERSION}, ${FVER}. Cinco días, cinco discos, una barra que se carga cada semana.</p><div class="g3 kpi" style="margin:22px 0 8px"><div><b class="num">${nf(CAT.length)}</b>ejercicios</div><div><b class="num">${PLANT.length}</b>planes</div><div><b class="num">${Object.keys(AJI).length}</b>ajustes</div><div><b class="num">${Object.keys(HER).length}</b>útiles</div><div><b class="num">${LOG().length}</b>logros</div><div><b class="num">${ESTILOS.length}</b>estilos</div></div>${fila('novedades','Novedades','Lo que trae esta versión',{i:'chispa'})}${typeof A.demo==='function'?fila('demo','Verla con datos de ejemplo','Como si llevaras seis meses entrenando. No toca tus datos',{i:'ojo'}):''}<p class="dim s" style="margin-top:20px">Fotos y base original de ejercicios: free-exercise-db, de dominio público. Letras de Google Fonts.${EXT.cred?.()||''}</p></div>`,{id:'acerca',color:siguiente()?.color??0});
 c.pinta=()=>{};gira($('#giro',c.el))};
// gira con el dedo y sigue solo hasta pararse, con un tic en cada tornillo
function gira(el){if(!el)return;const s=$('svg',el);let a=0,v=0,u=null,raf=0,t6=0;const pon=()=>{s.style.transform=`rotate(${a}deg)`;const n=Math.floor(a/60);if(n!==t6){t6=n;vibra(4)}},
 ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI},
 sigue=()=>{v*=.985;a+=v;pon();if(Math.abs(v)>.05&&el.isConnected)raf=requestAnimationFrame(sigue)};
 el.onpointerdown=e=>{cancelAnimationFrame(raf);u=ang(e);v=0;try{el.setPointerCapture(e.pointerId)}catch{}};
 el.onpointermove=e=>{if(u==null)return;const n=ang(e);let d=n-u;if(d>180)d-=360;if(d<-180)d+=360;u=n;a+=d;v=v*.6+d*.4;pon()};
 el.onpointerup=el.onpointercancel=()=>{if(u==null)return;u=null;if(!REDU)sigue()};
 if(!REDU&&cfg().anim!=='no'){v=14;sigue()}}
