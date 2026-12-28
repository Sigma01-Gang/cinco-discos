// Utilidades, iconos, navegación, consultas sobre los datos y gráficas
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const num=v=>{if(v===''||v==null)return null;const n=parseFloat(String(v).replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)?n:null};
const nf=(n,d=1)=>n==null||!Number.isFinite(+n)?'':(+n).toLocaleString('es-ES',{maximumFractionDigits:d});
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),sum=(a,f=x=>x)=>a.reduce((t,x)=>t+(f(x)||0),0),media=a=>a.length?sum(a)/a.length:0;
const tiene=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
const uid8=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const DIA=864e5,p2=n=>String(n).padStart(2,'0');
const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const deYmd=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c).getTime()};
const fecha=(t,o={day:'numeric',month:'short'})=>new Date(t).toLocaleDateString('es-ES',o);
const horaT=t=>new Date(t).toLocaleTimeString('es-ES',{hour:'numeric',minute:'2-digit',hour12:cfg().hora==='12'});
const lunes=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()-cfg().sem0+7)%7);return d.getTime()};
const sumaDias=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
const hoy0=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const dif=(a,b)=>{const x=new Date(a),y=new Date(b);x.setHours(12,0,0,0);y.setHours(12,0,0,0);return Math.round((x-y)/DIA)};
const haceD=t=>{const n=dif(Date.now(),t);return n<=0?'hoy':n===1?'ayer':n<31?`hace ${n} días`:fecha(t,{day:'numeric',month:'short',year:n>300?'numeric':undefined})};
const DS=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],DL=['L','M','X','J','V','S','D'];
const wd=t=>(new Date(t).getDay()+6)%7,ordenDias=()=>Array.from({length:7},(_,i)=>(cfg().sem0+6+i)%7);
const reloj=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return(h?h+':'+p2(m):m)+':'+p2(s%60)};
const mins=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+' min':Math.floor(m/60)+' h '+(m%60?p2(m%60)+' min':'')};
const minsC=ms=>mins(ms).replace(/(h \d+) min/,'$1');
const plural=(n,a,b)=>`${nf(n)} ${n===1?a:b}`;
const quita=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const may=s=>s.replace(/^./,c=>c.toUpperCase());
const lista_y=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1);

// ---------- unidades: todo se guarda en kg, km y cm ----------
const LB=.45359237,MI=1.609344,IN2=2.54,r3=n=>Math.round(n*1000)/1000;
const enLb=()=>cfg().uPeso==='lb',uP=()=>enLb()?'lb':'kg',aP=k=>k==null?null:enLb()?Math.round(k/LB*100)/100:k,deP=v=>v==null?null:enLb()?r3(v*LB):v;
const kg=(k,d=2)=>nf(aP(k),enLb()?Math.min(d,1):d),kgu=(k,d=2)=>kg(k,d)+'\u00a0'+uP();
const uD=()=>cfg().uDist==='mi'?'mi':'km',aD=k=>k==null?null:cfg().uDist==='mi'?Math.round(k/MI*100)/100:k,deD=v=>v==null?null:cfg().uDist==='mi'?r3(v*MI):v;
const uC=()=>cfg().uMed==='in'?'in':'cm',aC=k=>k==null?null:cfg().uMed==='in'?Math.round(k/IN2*10)/10:k,deC=v=>v==null?null:cfg().uMed==='in'?r3(v*IN2):v;

const IC={hoy:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2"/>',plan:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',peso:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',graf:'<path d="M4 20V4M4 20h16M8 15l4-5 3 3 5-7"/>',yo:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',atras:'<path d="M15 5l-7 7 7 7"/>',cerrar:'<path d="M6 6l12 12M18 6L6 18"/>',mas:'<path d="M12 5v14M5 12h14"/>',menos:'<path d="M5 12h14"/>',ok:'<path d="M5 13l5 5L20 7"/>',pun:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>',est:'<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.100 1.100 6L12 17l-5.300 2.900 1.100-6L3.400 9.800l6-.8z"/>',busca:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',filtro:'<path d="M4 7h16M7 12h10M10 17h4"/>',der:'<path d="M9 5l7 7-7 7"/>',pausa:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 4l13 8-13 8z"/>',edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',envia:'<path d="M4 12l16-8-6 16-3-6z"/>',
pincel:'<path d="M14 4l6 6-9 9H5v-6z"/><path d="M11 7l6 6"/>',reloj:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',sonido:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',disco:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12h.01" stroke-width="3"/>',regla:'<path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/>',corazon:'<path d="M12 20s-8-4.800-8-10.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15.200 12 20 12 20z"/>',ojo:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',caja:'<path d="M4 8h16v12H4zM3 4h18v4H3zM10 12h4"/>',camara:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',agua:'<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',comida:'<path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 1-3 4-3 7h3v11"/>',meta:'<path d="M5 21V4h13l-2.500 4L18 12H5"/>',trofeo:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 14v4M8 21h8"/>',rayo:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',dado:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01" stroke-width="2.800"/>',cal:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',comp:'<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>',copia:'<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',basura:'<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>',ajuste:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',chispa:'<path d="M12 3l2 6.500L20.500 12 14 14.500 12 21l-2-6.500L3.500 12 10 9.500z"/>',asa:'<path d="M5 9h14M5 15h14"/>',foco:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',luna:'<path d="M19 14.500A8 8 0 1 1 9.500 5a6.500 6.500 0 0 0 9.500 9.500z"/>',fuego:'<path d="M12 3c1 4 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1.500-2-.5-5 1-9z"/>',enlace:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',baja:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',cam:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',nota:'<path d="M5 4h14v12l-4 4H5zM9 9h6M9 13h4"/>',perc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" stroke-width="2.600"/>',bal:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 10.500a5 5 0 0 1 7 0L13 13"/>',voz:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',borra:'<path d="M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

// ---------- navegación ----------
const NAV={hoy:['Hoy','hoy'],rutinas:['Rutinas','plan'],ejercicios:['Ejercicios','peso'],progreso:['Progreso','graf'],yo:['Yo','yo'],salud:['Salud','corazon'],herramientas:['Útiles','perc'],coach:['Entrenador','chispa'],logros:['Logros','trofeo']};
const NAV0=['hoy','rutinas','ejercicios','progreso','yo'];
// huecos para que otras partes añadan cosas sin tocar esta: avisos en el menú y filas en pantallas ajenas
const NAVP={},EXT={};
const navK=()=>{const n=(perfil().nav||NAV0).filter(k=>NAV[k]);if(!n.includes('yo'))n.push('yo');return n};
const V={},A={},IN={};            // vistas, acciones de toque, acciones de campo
const ui={tab:'hoy',elegido:null,sc:{}};
const capas=[];
const HOR='.chips,.fxs,.srs',guardaX=el=>$$(HOR,el).map(x=>x.scrollLeft);
const alFin=(el,xs=[])=>{$$('.scroll.fin',el).forEach(x=>x.scrollLeft=x.scrollWidth);const hs=$$(HOR,el);hs.forEach((h,i)=>{if(xs.length===hs.length)h.scrollLeft=xs[i];const o=$('.on',h);if(!o)return;const a=o.getBoundingClientRect(),b=h.getBoundingClientRect();if(a.left<b.left+8||a.right>b.right-8)h.scrollLeft+=a.left-b.left-(b.width-a.width)/2})};
function claseCuerpo(){
 const c=cfg(),b=document.body,k='c'+colorHoy();if(!b.classList.contains(k))try{localStorage.setItem('cd-col',k)}catch{}
 for(const x of[...b.classList])if(/^c\d$/.test(x)&&x!==k)b.classList.remove(x);b.classList.add(k);
 b.classList.toggle('con-curso',!!D.activo);b.classList.toggle('zurdo',!!c.zurdo);b.classList.toggle('grande',!!c.grande);b.classList.toggle('sin-txt',!c.navT);
 b.dataset.anim=c.anim}
function pinta(){
 const el=$('#v'),y=el.scrollTop,xs=guardaX(el);claseCuerpo();
 el.innerHTML=V[ui.tab]();el.scrollTop=y;alFin(el,xs);V[ui.tab].post?.(el);
 $('#nav').innerHTML=navK().map(k=>`<button data-a="tab" data-k="${k}" class="${ui.tab===k?'on':''}" ${ui.tab===k?'aria-current="page"':''} aria-label="${NAV[k][0]}">${ic(NAV[k][1])}<span>${NAV[k][0]}</span>${NAVP[k]?.()||''}</button>`).join('');
 $('.curso')?.remove();
 if(D.activo){const b=document.createElement('button');b.className='curso c'+cc(D.activo.color||0);b.dataset.a='seguir';const h=sum(D.activo.ej,e=>e.s.filter(s=>s.ok).length),t=sum(D.activo.ej,e=>e.s.length);b.innerHTML=`${ic('play')}<span class="gr">${esc(D.activo.nombre)}<small>${h} de ${t} series</small></span><span class="num" data-crono></span>`;document.body.append(b);crono()}
}
function ir(k){if(!V[k]||!navK().includes(k))k=navK()[0];const nuevo=ui.tab!==k;if(nuevo)ui.sc[ui.tab]=$('#v').scrollTop;ui.tab=k;pinta();if(nuevo)$('#v').scrollTop=ui.sc[k]||0;if(k!==navK()[0])ponGuardia();if(location.hash.slice(1)!==k)try{history.replaceState(guardia?{cd:1}:null,'','#'+k)}catch{}}
function arriba(){ui.sc={};$('#v').scrollTop=0}
function abrir(fn,{up=false,color=null,al=null,id='',post=null}={}){
 cierraTeclado();
 const el=document.createElement('section');el.className='page'+(up?' up':'')+(color!=null?' c'+cc(color):'');el.setAttribute('role','dialog');if(capas.some(c=>c.hoja))el.style.zIndex=40+capas.length;
 const c={el,fn,al,id,post,color,pinta(){const y=el.scrollTop,xs=guardaX(el);el.innerHTML=fn(c);el.scrollTop=y;alFin(el,xs);c.post?.(el)}};
 capas.push(c);c.pinta();$('#capas').append(el);ponGuardia();alFin(el);el.tabIndex=-1;el.focus({preventScroll:true});return c}
function hoja(f,{al=null,color=null,post=null}={}){
 cierraTeclado();
 const el=document.createElement('div'),html=typeof f==='function'?f:()=>f;el.className='velo'+(color!=null?' c'+cc(color):'');el.style.zIndex=40+capas.length;el.innerHTML=`<div class="hoja" role="dialog" aria-modal="true"></div>`;const h=el.firstChild;
 el.addEventListener('click',e=>{if(e.target===el)cerrar()});
 const c={el,al,hoja:true,post,pinta(){const y=h.scrollTop,xs=guardaX(h);h.innerHTML='<i class="tira"></i>'+html(c);h.scrollTop=y;alFin(h,xs);c.post?.(h)}};
 // deslizar hacia abajo para cerrar
 let y0=null,dy=0;h.addEventListener('touchstart',e=>{y0=h.scrollTop<=0&&!e.target.closest('input[type=range],.asa,.gf,textarea')?e.touches[0].clientY:null;dy=0},{passive:true});
 h.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>8&&h.scrollTop<=0)h.style.transform=`translateY(${dy-8}px)`;else h.style.transform=''},{passive:true});
 h.addEventListener('touchend',()=>{if(y0!=null&&dy>110&&capas.at(-1)===c)cerrar();else{h.style.transition='transform .2s';h.style.transform='';setTimeout(()=>h.style.transition='',220)}y0=null});
 capas.push(c);c.pinta();$('#capas').append(el);ponGuardia();return c}
function cerrar(){const c=capas.pop();if(!c)return;cierraTeclado();c.el.remove();c.al?.();refresca()}
function cerrarHoja(){if(capas.at(-1)?.hoja){const c=capas.pop();c.el.remove();c.al?.()}}
const cierraTodo=()=>{cierraTeclado();while(capas.length){const c=capas.pop();c.el.remove();c.al?.()}};
let sucio=false;
function refresca(){
 if($('.ordenando')){sucio=true;return}
 const f=document.activeElement;
 if(f&&/INPUT|TEXTAREA|SELECT/.test(f.tagName)&&!/range|checkbox/.test(f.type)&&f.isConnected){sucio=true;return}
 sucio=false;pinta();capas.forEach(c=>c.pinta())}
const suelta=()=>{const f=document.activeElement;if(f&&f!==document.body)f.blur()};
document.addEventListener('focusout',()=>{if(sucio)setTimeout(()=>{if(sucio)refresca()},260)});
let tAviso;
function aviso(t,accion,fn){clearTimeout(tAviso);const a=$('#aviso');a.innerHTML=`<div><span>${esc(t)}</span>${accion?`<button>${esc(accion)}</button>`:''}</div>`;
 if(accion)$('button',a).onclick=()=>{a.innerHTML='';fn()};tAviso=setTimeout(()=>a.innerHTML='',accion?6500:3000)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A[b.dataset.a]||b.disabled)return;const f=document.activeElement;if(f&&f!==b&&/INPUT|TEXTAREA/.test(f.tagName)&&!/checkbox|range|radio/.test(f.type)&&!b.contains(f))f.blur();A[b.dataset.a](b.dataset,b,e)});
for(const t of['input','change'])document.addEventListener(t,e=>{const b=e.target.closest('[data-i]');if(!b)return;const f=IN[b.dataset.i];if(f&&(b.dataset.on||'input')===t)f(b.type==='checkbox'?b.checked:b.value,b.dataset,b)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(tk)cierraTeclado();else if(capas.length)cerrar()}else if(e.key==='Enter'&&e.target.matches?.('.gt input'))e.target.blur();else if(tk&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))teclaFisica(e)});
// mantener pulsado repite la acción
let tRep;const paraRep=()=>clearTimeout(tRep);document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-rep]');if(!b||b.disabled)return;const d={...b.dataset};paraRep();let n=0;for(const t of['touchend','touchcancel','pointerup','pointercancel'])b.addEventListener(t,paraRep,{once:true});tRep=setTimeout(function f(){if(++n>160)return;A[d.a](d);tRep=setTimeout(f,90)},430)});
// al repintar, el botón pulsado sale de la página y en iPhone el dedo se levanta sobre él: por eso escucha también el propio botón
for(const t of['pointerup','pointercancel','touchend','touchcancel','scroll','visibilitychange'])document.addEventListener(t,paraRep,true);
const NAVEGA=k=>{if(navK().includes(k)){cierraTodo();ir(k)}else abrir(()=>barra(NAV[k][0])+V[k](true),{id:'sec-'+k,post:V[k].post})};
Object.assign(A,{tab:d=>{if(capas.length)return;if(ui.tab===d.k)$('#v').scrollTo({top:0,behavior:cfg().anim==='no'?'auto':'smooth'});else ir(d.k)},atras:()=>cerrar(),cierra:()=>cerrar(),sec:d=>{cerrarHoja();NAVEGA(d.k)}});
const barra=(t,der='')=>`<div class="bar"><button class="ic" data-a="atras" aria-label="Volver">${ic('atras')}</button><h3>${esc(t)}</h3>${der}</div>`;
const cab=(t,der='',pag=false)=>pag?`<div class="top in" style="padding-top:14px;padding-bottom:0">${der?`<div class="row" style="justify-content:flex-end">${der}</div>`:''}</div>`:`<div class="top in"><div class="row sp"><h1>${t}</h1>${der}</div></div>`;
const confirma=(t,p,bot,fn,mal=true)=>{hoja(`<h2>${esc(t)}</h2><p class="dim">${esc(p)}</p><div class="stk" style="margin-top:20px"><button class="bt w ${mal?'x':'p'}" id="sip">${esc(bot)}</button><button class="bt w o" data-a="cierra">Cancelar</button></div>`);$('#sip').onclick=()=>{cerrarHoja();fn()}};
const fila=(a,t,s,{i='',d='',der=ic('der','dim'),x=''}={})=>`<button class="li" data-a="${a}" ${d} ${x}>${i?`<span class="icf">${ic(i)}</span>`:''}<span class="gr"><h3>${t}</h3>${s?`<span class="s dim">${s}</span>`:''}</span>${der}</button>`;
const chips=(a,k,o,v)=>`<div class="opc">${o.map(([x,t])=>`<button class="ch ${String(v)===String(x)?'on':''}" data-a="${a}" data-k="${k}" data-v="${x}" aria-pressed="${String(v)===String(x)}">${t}</button>`).join('')}</div>`;
const seg=(a,o,v,k='')=>`<div class="seg">${o.map(([x,t])=>`<button class="${String(v)===String(x)?'on':''}" data-a="${a}" data-k="${k||x}" data-v="${x}" aria-pressed="${String(v)===String(x)}">${t}</button>`).join('')}</div>`;
const vacio=(t,b='')=>`<div class="vac"><p>${t}</p>${b}</div>`;

// arrastrar para ordenar: filas [data-ord] con un tirador .asa (o flechas del teclado)
function ordenable(cont,cb){
 if(!cont)return;const filas=()=>[...cont.querySelectorAll(':scope>[data-ord]')];
 filas().forEach(li=>{const a=$('.asa',li);if(!a)return;
  a.onkeydown=e=>{const v=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0,i=filas().indexOf(li);if(v&&i+v>=0&&i+v<filas().length){e.preventDefault();cb(i,i+v)}};
  a.onpointerdown=e=>{e.preventDefault();const ls=filas(),i=ls.indexOf(li),sc=li.closest('.hoja,.page')||$('#v'),y0=e.clientY,s0=sc.scrollTop,hs=ls.map(x=>x.offsetHeight),ts=ls.map(x=>x.offsetTop);let j=i,ult=y0;
   try{a.setPointerCapture(e.pointerId)}catch{}li.classList.add('arr');cont.classList.add('ordenando');
   const pon=()=>{const dy=ult-y0+sc.scrollTop-s0,c=ts[i]+hs[i]/2+dy;j=i;for(let n=i-1;n>=0;n--)if(c<ts[n]+hs[n]/2)j=n;for(let n=i+1;n<ls.length;n++)if(c>ts[n]+hs[n]/2)j=n;
    li.style.transform=`translateY(${dy}px)`;ls.forEach((x,n)=>{if(x!==li)x.style.transform=n>i&&n<=j?`translateY(${-hs[i]}px)`:n<i&&n>=j?`translateY(${hs[i]}px)`:''})};
   const tm=setInterval(()=>{const r=sc.getBoundingClientRect(),v=ult>r.bottom-80?8:ult<r.top+100?-8:0;if(v){sc.scrollTop+=v;pon()}},16);
   a.onpointermove=ev=>{ult=ev.clientY;pon()};
   const fin=ok=>{clearInterval(tm);a.onpointermove=a.onpointerup=a.onpointercancel=null;li.classList.remove('arr');cont.classList.remove('ordenando');ls.forEach(x=>x.style.transform='');if(ok&&j!==i)cb(i,j);else if(sucio)refresca()};
   a.onpointerup=()=>fin(true);a.onpointercancel=()=>fin(false)}})}
const asa=`<span class="asa" tabindex="0" role="button" aria-label="Arrastra para ordenar, o usa las flechas">${ic('asa')}</span>`;
const mueveA=(a,i,j)=>{const[x]=a.splice(i,1);a.splice(j,0,x);return a};

// ---------- ejercicios ----------
let vivoApp=false;
let CAT=[];const EJ=new Map();
const ecfg=id=>D.ejcfg[id]||{};
const exB=id=>D.ejercicios[id]||EJ.get(id)||{id,n:'Ejercicio no disponible',p:'cb',m:'biceps',s:[],q:'other',l:'b'};
const ex=id=>{const e=exB(id),a=ecfg(id).alias;return a?{...e,n:a,no:e.n}:e};
const todos=()=>[...Object.values(D.ejercicios),...CAT];
const porNombre=n=>CAT.find(e=>e.n===n);
const medida=e=>TEC[e.p]?.[3]||'reps',tipo=e=>TEC[e.p]?.[4]||'fuerza';
const COMP=new Set(['ph','pi','pd','fo','pv','jv','rh','sq','za','pl','bc','bn','hg','ol','kb','st','tg','fx']),compuesto=e=>COMP.has(e.p);
const PIERNA=new Set(['quadriceps','hamstrings','glutes','adductors','abductors','calves']);
const ATRAS=new Set(['lats','middle back','lower back','traps','triceps','hamstrings','glutes','calves']);
const U={reps:'reps',seg:'seg',min:'min'};
const REG={calves:285,quadriceps:192,hamstrings:205,adductors:192,abductors:165,glutes:165,abdominals:112,'lower back':112,forearms:128,biceps:75,triceps:75,neck:12};
// fotos: g = grandes (8 por hoja, inicio y fin); m = miniaturas (30 por hoja)
const REDU=matchMedia('(prefers-reduced-motion:reduce)').matches,autoFoto=()=>cfg().autoF&&!REDU&&!ui.fp;
const posF=(e,c)=>`background-image:url(img/g${Math.floor(e.f/8)}.webp);background-position:${c*100}% ${(e.f%8/7*100).toFixed(3)}%`;
const posM=e=>`background-image:url(img/m${Math.floor(e.f/30)}.webp);background-position:${e.f%5*25}% ${Math.floor(e.f%30/5)*20}%`;
const dibM=e=>cuerpo({[e.m]:1},{lado:ATRAS.has(e.m)?'espalda':'frente'}).replace(/viewBox="[^"]+"/,`viewBox="21 ${REG[e.m]??48} 158 105"`);
const mini=e=>{const v=cfg().miniE;return v==='no'?'':e.f!=null&&v==='foto'?`<span class="ph" style="${posM(e)}"></span>`:`<span class="ph">${dibM(e)}</span>`};
const sub=e=>`${MUS[e.m]}, ${EQ[e.q].toLowerCase()}`;

// ---------- consultas ----------
const perfil=()=>D.perfil||{};
const guardaPerfil=x=>alm.put('perfil',{...perfil(),...x});
const planAct=()=>D.planes[perfil().plan]||null;
const sesiones=()=>memo('ses',()=>Object.values(D.sesiones).sort((a,b)=>b.ini-a.ini));
const vale=s=>s.ok&&s.t!=='C';
const medidasO=()=>memo('med',()=>Object.values(D.medidas).sort((a,b)=>a.f<b.f?-1:1));
const pesoAct=()=>medidasO().filter(m=>m.peso).at(-1)?.peso||perfil().peso0||null;
const PCB={fx:.64,jv:1,fo:.95,sq:.7,za:.75,pv:.9,rh:.6,hg:.5,cf:.5};
function kgSerie(e,s){const c=cfg();let k=s.k||0;if(c.mancD&&(e.q==='dumbbell'||e.q==='kettlebells')&&!/a una mano|con una|goblet|pullover/i.test(e.no||e.n))k*=2;if(c.bwVol&&(e.q==='body only'||e.q==='other')&&PCB[e.p])k+=(pesoAct()||0)*PCB[e.p];return k*(s.r||0)}
const volumen=s=>sum(s.ej,e=>{if(e.med!=='reps')return 0;const x=exB(e.e);return sum(e.s,t=>t.ok&&(t.t!=='C'||cfg().calVol)?kgSerie(x,t):0)});
const nSeries=s=>sum(s.ej,e=>e.s.filter(vale).length);
const nReps=s=>sum(s.ej,e=>e.med==='reps'?sum(e.s.filter(vale),x=>x.r):0);
const F1={epley:['Epley',(k,r)=>k*(1+r/30)],brzycki:['Brzycki',(k,r)=>k*36/(37-Math.min(r,30))],lombardi:['Lombardi',(k,r)=>k*r**.1],mayhew:['Mayhew',(k,r)=>100*k/(52.2+41.9*Math.exp(-.055*r))],oconner:['O’Conner',(k,r)=>k*(1+.025*r)],wathan:['Wathan',(k,r)=>100*k/(48.8+53.8*Math.exp(-.075*r))]};
const rm1f=(f,k,r)=>r<=1?k:f==='media'?media(Object.values(F1).map(x=>x[1](k,r))):F1[f][1](k,r);
const rm1=(k,r,rir)=>{if(!k||!r)return 0;const c=cfg();return rm1f(c.formula,k,Math.min(r+(c.rirRm&&rir>0?rir:0),c.repMax))};
const cuando=()=>{const p=planAct();if(ui.elegido)return'Has elegido';if(p?.modo==='fijo'){const x=proximoFijo();if(!x)return'';if(x.n===0)return'Hoy te toca';return x.n===1?'Hoy descansas. Mañana':`Hoy descansas. El ${DS[wd(x.t)]}`}const u=sesiones()[0];return u&&ymd(u.ini)===ymd(Date.now())?'Lo próximo':'Hoy te toca'};
// plan con días fijos: el de hoy si no está hecho, o el siguiente asignado
function proximoFijo(){const p=planAct();if(!p)return null;for(let n=0;n<8;n++){const t=sumaDias(hoy0(),n),id=p.sem?.[wd(t)],d=p.dias.find(x=>x.id===id);if(d&&!(n===0&&sesiones().some(s=>s.rid===id&&ymd(s.ini)===ymd(t))))return{d,n,t}}return null}
function siguiente(){const p=planAct();if(!p||!p.dias.length)return null;
 if(ui.elegido){const d=p.dias.find(x=>x.id===ui.elegido);if(d)return d}
 if(p.modo==='fijo'){const x=proximoFijo();if(x)return x.d}
 const u=sesiones().find(s=>p.dias.some(d=>d.id===s.rid));if(!u)return p.dias[0];
 return p.dias[(p.dias.findIndex(d=>d.id===u.rid)+1)%p.dias.length]}
const cc=n=>{const a=cfg().acento;return a==='dia'?n:+a};
const colorHoy=()=>cc(D.activo?D.activo.color||0:siguiente()?.color||0);
// índice ejercicio -> sesiones, de la más nueva a la más vieja
const indice=()=>memo('idx',()=>{const m=new Map();for(const s of sesiones()){const v=new Map();for(const e of s.ej){const sets=e.s.filter(vale);if(!sets.length)continue;const o=v.get(e.e);if(o)o.sets.push(...sets);else{const n={ses:s,sets:[...sets],med:e.med,nota:e.nota};v.set(e.e,n);if(!m.has(e.e))m.set(e.e,[]);m.get(e.e).push(n)}}}return m});
const historial=(id,sin)=>{const h=indice().get(id)||[];return sin?h.filter(x=>x.ses.id!==sin):h};
const rmDe=x=>Math.max(0,...x.sets.map(s=>rm1(s.k,s.r,s.rir)));
const mejor=h=>{let b={rm:0,k:0,r:0,kr:0,seg:0,vol:0};h.forEach(x=>{let v=0;x.sets.forEach(s=>{if(x.med==='reps'){const q=rm1(s.k,s.r,s.rir);v+=(s.k||0)*(s.r||0);if(q>b.rm)b={...b,rm:q,kr:s.r,krk:s.k,f:x.ses.ini};if((s.k||0)>b.k){b.k=s.k;b.fk=x.ses.ini}if((s.r||0)>b.r)b.r=s.r}else if((s.r||0)>b.seg)b.seg=s.r});if(v>b.vol)b.vol=v});return b};
const mejorDe=id=>memo('mej'+id,()=>mejor(historial(id)));
const seriesMus=(ss,sec=cfg().secF)=>{const m={};ss.forEach(s=>s.ej.forEach(e=>{const x=exB(e.e);if(tipo(x)==='movilidad'||tipo(x)==='cardio')return;const n=e.s.filter(vale).length;m[x.m]=(m[x.m]||0)+n;(x.s||[]).forEach(k=>m[k]=(m[k]||0)+n*sec)}));return m};
const entre=(a,b)=>sesiones().filter(s=>s.ini>=a&&s.ini<b);
const enSemana=t=>{const a=lunes(t);return entre(a,sumaDias(a,7))};
function fatiga(){const m={},ah=Date.now(),H=cfg().recH*36e5;sesiones().filter(s=>ah-s.ini<H).forEach(s=>{const w=1-(ah-s.ini)/H,x=seriesMus([s]);for(const k in x)m[k]=(m[k]||0)+x[k]*w/9});return m}
function racha(){return memo('racha'+lunes(Date.now()),()=>{let n=0;const l=lunes(Date.now());if(enSemana(l).length)n++;for(let i=1;i<400;i++){if(enSemana(sumaDias(l,-7*i)).length)n++;else break}return n})}
const estimItems=its=>sum(its,i=>{const t=i.med==='min'?i.rmax*60:i.med==='seg'?i.rmax:40;return i.s*(t+(i.ss?10:i.desc))+100});
const estim=d=>Math.round(estimItems(d.items)/300)*5+5;
const metaMus=m=>{const o=perfil().objM?.[m],c=cfg();return o||[c.min,c.max]};
const serieTxt=(s,med)=>med==='reps'?(s.k?`${kg(s.k)} × ${s.r??0}`:`${s.r??0} reps`):med==='seg'?`${s.k?kgu(s.k)+', ':''}${s.r??0} s`:`${s.k?nf(aD(s.k),2)+' '+uD()+', ':''}${s.r??0} min`;
const esfT=r=>r==null?'':cfg().esf==='rpe'?`RPE ${nf(10-r)}`:`RIR ${nf(r)}`;
const regre=ps=>{const n=ps.length;if(n<2)return null;const mx=media(ps.map(p=>p.x)),my=media(ps.map(p=>p.y));const d=sum(ps,p=>(p.x-mx)**2);if(!d)return null;const b=sum(ps,p=>(p.x-mx)*(p.y-my))/d;return{b,a:my-b*mx,en:x=>my+b*(x-mx)}};

// ---------- dibujos ----------
let CD=['#c8202f','#1f4fc4','#f3bd12','#11773f','#d9dce1'],_n=0;
const alea=n=>()=>(n=(n*16807)%2147483647)/2147483647;
function grabado(t){let x='';for(const w of t.toUpperCase().split(/\s+/)){if(x&&(x+' '+w).length>18)break;x+=(x?' ':'')+w}return x.replace(/( Y|,| DE|:)$/,'').slice(0,20)}
function txtDisco(dia){const c=cfg();return c.discoT==='nada'?'':c.discoT==='nombre'&&perfil().nombre?perfil().nombre:c.discoT==='frase'&&c.frase?c.frase:dia}
function disco(t,{gira=false,estilo=cfg().discoE,lit=false,bajo=''}={}){
 const txt=lit?t.toUpperCase():grabado(t||''),fs=Math.min(16,152/(Math.max(txt.length,1)*.86)).toFixed(1),n=++_n;
 const letra=c=>(txt?`<text style="font-size:${fs}px" fill="${c}"><textPath href="#ar${n}" startOffset="${lit?'50%':'4%'}"${lit?' text-anchor="middle"':''}>${esc(txt)}</textPath></text>`:'')+(bajo?`<text style="font-size:11.5px" fill="${c}"><textPath href="#ab${n}" startOffset="50%" text-anchor="middle">${esc(bajo.toUpperCase())}</textPath></text>`:'');
 const buje=(r=29)=>`<circle cx="100" cy="100" r="${r+2}" fill="rgba(0,0,0,.28)"/><circle cx="100" cy="100" r="${r}" fill="url(#ac${n})"/><circle cx="100" cy="100" r="${r*.69}" fill="none" stroke="rgba(0,0,0,.2)"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(100+r*.845*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(100+r*.845*Math.sin(a*Math.PI/180)).toFixed(1)}" r="1.700" fill="#6c727d"/>`).join('')}<circle cx="100" cy="100" r="11" fill="#22252b"/><circle cx="100" cy="100" r="11" fill="none" stroke="#fff" stroke-opacity=".6"/>`;
 let q='';
 if(estilo==='goma'){const r=alea(77);q=`<circle cx="100" cy="100" r="98" fill="#191b1f"/>${Array.from({length:210},()=>{const a=r()*6.283,d=33+Math.sqrt(r())*63,s=.5+r()*1.500;return`<circle cx="${(100+d*Math.cos(a)).toFixed(1)}" cy="${(100+d*Math.sin(a)).toFixed(1)}" r="${s.toFixed(1)}" fill="${r()<.72?'var(--acc)':'#fff'}" opacity="${(.45+r()*.5).toFixed(2)}"/>`}).join('')}<circle cx="100" cy="100" r="97" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="1.200"/><circle cx="100" cy="100" r="74" fill="none" stroke="#191b1f" stroke-width="19"/><circle cx="100" cy="100" r="84" fill="none" stroke="var(--acc)" stroke-width="1.400"/><circle cx="100" cy="100" r="64" fill="none" stroke="var(--acc)" stroke-width="1.400"/>${letra('#fff')}${buje()}`}
 else if(estilo==='hierro')q=`<circle cx="100" cy="100" r="98" fill="#2a2c31"/><circle cx="99" cy="98" r="96" fill="#43464d"/><circle cx="100" cy="100" r="88" fill="#35383e"/><circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.400"/><circle cx="100" cy="100" r="60" fill="#43464d"/><circle cx="99" cy="99" r="60" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="1.200"/>${[90,210,330].map(a=>`<path d="M-15 0a15 9 0 0 1 30 0a15 9 0 0 1-30 0" transform="translate(${(100+45*Math.cos(a*Math.PI/180)).toFixed(1)} ${(100+45*Math.sin(a*Math.PI/180)).toFixed(1)}) rotate(${a+90})" fill="var(--acc)" stroke="rgba(0,0,0,.45)" stroke-width="2"/>`).join('')}${letra('#f3f0e8')}<circle cx="100" cy="100" r="25" fill="#2a2c31"/><circle cx="99" cy="99" r="23" fill="#4d5058"/><circle cx="100" cy="100" r="11" fill="#17181b"/>`;
 else if(estilo==='cromo')q=`<circle cx="100" cy="100" r="98" fill="#83898f"/><circle cx="100" cy="100" r="96.500" fill="url(#ac${n})"/>${[92,88,60,56,52,48,44,40,36].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="rgba(0,0,0,${r===88||r===60?.28:.09})" stroke-width="${r===88||r===60?1.600:.8}"/>`).join('')}<path d="M100 100L38 26A97 97 0 0 1 74 7z" fill="#fff" opacity=".34"/><path d="M100 100L162 174A97 97 0 0 1 126 193z" fill="#fff" opacity=".22"/>${letra('#1d2025')}<circle cx="100" cy="100" r="30" fill="var(--acc)"/><circle cx="100" cy="100" r="30" fill="none" stroke="rgba(0,0,0,.35)"/>${buje(21)}`;
 else q=`<circle cx="100" cy="100" r="99" fill="rgba(0,0,0,.2)"/><circle cx="99" cy="98.500" r="97.500" fill="var(--acc)"/><circle cx="100" cy="100" r="97" fill="none" stroke="rgba(255,255,255,.34)" stroke-width="1.200"/><circle cx="100" cy="100" r="91" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="1.600"/><circle cx="100" cy="100" r="59" fill="rgba(0,0,0,.17)"/><circle cx="100" cy="101" r="57.500" fill="var(--acc)"/><circle cx="100" cy="100" r="57" fill="rgba(0,0,0,.1)"/><path d="M55 72a53 53 0 0 1 62-22" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2.500" stroke-linecap="round"/>${letra('var(--on)')}${buje()}`;
 return`<svg class="disco" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="ar${n}" d="M100 100m-74 0a74 74 0 1 1 148 0"/>${bajo?`<path id="ab${n}" d="M100 100m-83.500 0a83.500 83.500 0 0 0 167 0"/>`:''}<linearGradient id="ac${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".5" stop-color="#a9afb9"/><stop offset="1" stop-color="#e4e7ec"/></linearGradient></defs><g${gira?' class="gira"':''}>${q}</g></svg>`}
// discos en la barra vistos de lado: [{c:color,h:alto 0..1,w:ancho,t:texto debajo,v:vacío}]
function barraDiscos(ds,{alt=''}={}){
 const W=354,H=150,cy=62;let x=74;
 const g=ds.map(d=>{const w=d.w||34,h=(d.h||1)*112,y=cy-h/2;const r=d.v?`<rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="6" fill="none" stroke="var(--mus)" stroke-width="2" stroke-dasharray="5 5"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${d.c}"/><rect x="${x+w*.62}" y="${y}" width="${w*.38}" height="${h}" rx="6" fill="#000" opacity=".16"/><rect x="${x+4}" y="${y+5}" width="3" height="${h-10}" rx="1.500" fill="#fff" opacity=".4"/><rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="5.500" fill="none" stroke="#000" stroke-opacity=".22"/>${d.m?`<circle cx="${x+w/2}" cy="${cy}" r="7" fill="#fff"/><path d="M${x+w/2-3} ${cy}l2.500 2.500 4-5" stroke="#14161a" stroke-width="2" fill="none"/>`:''}`;
  const s=`<g ${d.a||''}>${r}${d.t?`<text x="${x+w/2}" y="142" ${d.on?'class="on"':''}>${esc(d.t)}</text>`:''}</g>`;x+=w+(d.t||d.v?6:2);return s}).join('');
 return`<svg class="barra" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt||'Barra cargada')}"><rect x="-10" y="${cy-5}" width="76" height="10" fill="#8e949e"/><rect x="-10" y="${cy-3}" width="76" height="2.500" fill="#fff" opacity=".45"/><rect x="66" y="${cy-9}" width="${W-74}" height="18" rx="3" fill="#a7adb7"/><rect x="66" y="${cy-6}" width="${W-74}" height="4" fill="#fff" opacity=".45"/><rect x="58" y="${cy-17}" width="13" height="34" rx="3" fill="#6f7580"/><rect x="58.5" y="${cy-16.5}" width="12" height="33" rx="2.5" fill="none" stroke="#000" stroke-opacity=".34"/><rect x="60" y="${cy-14}" width="2.500" height="28" rx="1.200" fill="#fff" opacity=".4"/>${g}</svg>`}
const anillo=(p,dentro='',{t=120,g=11,c='var(--accx)'}={})=>{const r=60-g/2-1,l=2*Math.PI*r;return`<span class="ani" style="width:${t}px;height:${t}px"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--line)" stroke-width="${g}"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="${p>0?'round':'butt'}" stroke-dasharray="${l*lim(p,0,1)} ${l}" transform="rotate(-90 60 60)"/></svg><span>${dentro}</span></span>`};

// ---------- gráficas (arrastra el dedo para ver cada valor) ----------
const GD=new Map();const guardaG=o=>{const id='g'+(++_n);GD.set(id,o);if(GD.size>80)GD.delete(GD.keys().next().value);return id};
const anchoG=()=>Math.min(innerWidth,720)-36;
const datosG=(cab,fs)=>`<details class="tb"><summary>Ver datos</summary><table><thead><tr>${cab.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${fs.map(f=>`<tr>${f.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
function linea(ps,un='',{dec=1,meta=null,tend=null,proy=null,alto=196,datos=true}={}){
 if(ps.length<2)return`<p class="dim s" style="padding:14px 0">${ps.length?`Un solo dato: ${nf(ps[0].y,dec)} ${un}. `:''}Con dos registros verás aquí la línea.</p>`;
 const W=anchoG(),H=alto,est=cfg().grafE,ys=[...ps.map(p=>p.y),...(tend||[]).map(p=>p.y),...(meta!=null?[meta]:[]),...(proy?[proy.y]:[])];let a=Math.min(...ys),b=Math.max(...ys);const m=(b-a)*.14||Math.max(1,Math.abs(b)*.04);a-=m;b+=m;
 const t0=ps[0].x,t1=Math.max(ps.at(-1).x,proy?.x||0),X=t=>46+(W-60)*(t1===t0?.5:(t-t0)/(t1-t0)),Y=v=>12+(H-42)*(1-(v-a)/(b-a));
 const ej=[a+m,(a+b)/2,b-m],P=q=>est==='escalon'?q.map((p,i)=>(i?`H${X(p.x).toFixed(1)}V`:`M${X(p.x).toFixed(1)} `)+Y(p.y).toFixed(1)).join(''):'M'+q.map(p=>X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join('L'),fino=!!tend;
 const id=guardaG({pt:ps.map(p=>({x:X(p.x),y:Y(p.y),t:`${nf(p.y,dec)} ${un}`,s:p.t||fecha(p.x,{day:'numeric',month:'short',year:'2-digit'})})),W,H});
 return`<svg class="gf" data-gf="${id}" style="height:${H}px" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de ${nf(ps[0].y,dec)} a ${nf(ps.at(-1).y,dec)} ${un}">${ej.map(v=>`<line class="ej" x1="46" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="40" y="${Y(v)+4}" text-anchor="end">${nf(v,b-a<8?1:0)}</text>`).join('')}${meta!=null?`<line class="mt" x1="46" x2="${W}" y1="${Y(meta)}" y2="${Y(meta)}"/><text class="fu" x="${W}" y="${Y(meta)-6}" text-anchor="end">Objetivo ${nf(meta,dec)}</text>`:''}${est==='area'?`<path class="ar" d="${P(ps)}V${H-30}H${X(ps[0].x).toFixed(1)}Z"/>`:''}${est==='puntos'&&!fino?'':`<path class="ln ${fino?'fi':''}" d="${P(ps)}"/>`}${tend?`<path class="ln" d="M${tend.map(p=>X(p.x).toFixed(1)+' '+Y(p.y).toFixed(1)).join('L')}"/>`:''}${proy?`<path class="ln pr" d="M${X(ps.at(-1).x).toFixed(1)} ${Y((tend||ps).at(-1).y).toFixed(1)}L${X(proy.x).toFixed(1)} ${Y(proy.y).toFixed(1)}"/>`:''}${ps.length>40&&est!=='puntos'?'':ps.map((p,i)=>`<circle class="pt ${fino?'fi':''}" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="${i===ps.length-1?5.500:ps.length>22||fino?2.800:4}"/>`).join('')}<text x="46" y="${H-4}">${fecha(t0)}</text><text x="${W}" y="${H-4}" text-anchor="end">${fecha(t1)}</text><g class="tip"></g></svg>${datos?datosG(['Fecha',may(un)||'Valor'],ps.slice().reverse().slice(0,40).map(p=>[fecha(p.x,{day:'numeric',month:'short',year:'numeric'}),nf(p.y,dec)])):''}`}
function columnas(cs,un='',{meta=null,alto=176,dec=0,datos=true}={}){
 const W=anchoG(),H=alto,mx=Math.max(...cs.map(c=>c.y),meta||0,1),w=W/cs.length,Y=v=>H-24-(H-50)*v/mx,cada=Math.ceil(cs.length/7),co=v=>v>=10000?nf(v/1000,1)+'k':nf(v,dec);
 const id=guardaG({pt:cs.map((c,i)=>({x:i*w+w/2,y:Y(c.y),t:`${nf(c.y,dec)} ${un}`,s:c.d})),W,H});const im=cs.findIndex(c=>c.y===Math.max(...cs.map(x=>x.y)));
 return`<svg class="gf" data-gf="${id}" style="height:${H}px" viewBox="0 0 ${W} ${H}" role="img" aria-label="Por periodos">${meta!=null?`<line class="mt" x1="0" x2="${W}" y1="${Y(meta)}" y2="${Y(meta)}"/>`:''}${cs.map((c,i)=>{const h=Math.max((H-50)*c.y/mx,c.y?3:1.500),u=i===cs.length-1;return`<rect x="${(i*w+Math.max(1,w*.14)).toFixed(1)}" y="${(H-24-h).toFixed(1)}" width="${Math.max(1.500,w*.72).toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4,w*.2).toFixed(1)}" fill="${u?'var(--accx)':'var(--mus)'}"/>${(u||i===im&&cs.length-1-i>1)&&c.y?`<text x="${lim(i*w+w/2,16,W-16)}" y="${H-30-h}" text-anchor="middle" class="fu">${co(c.y)}</text>`:''}${(cs.length-1-i)%cada===0?`<text x="${lim(i*w+w/2,12,W-14)}" y="${H-6}" text-anchor="middle">${c.l}</text>`:''}`}).join('')}<g class="tip"></g></svg>${datos?datosG(['Periodo',may(un)||'Valor'],cs.slice().reverse().map(c=>[c.d,nf(c.y,dec)])):''}`}
const tocaG=e=>{const g=e.target.closest?.('[data-gf]');if(!g)return;const o=GD.get(g.dataset.gf);if(!o)return;const r=g.getBoundingClientRect(),x=(e.clientX-r.left)*o.W/r.width;let p=o.pt[0];for(const q of o.pt)if(Math.abs(q.x-x)<Math.abs(p.x-x))p=q;
 const w=Math.max(p.t.length*8.200,p.s.length*7)+20,tx=lim(p.x-w/2,0,o.W-w),ty=p.y>62?p.y-54:p.y+14;
 $('.tip',g).innerHTML=`<line x1="${p.x}" x2="${p.x}" y1="6" y2="${o.H-24}"/><circle cx="${p.x}" cy="${p.y}" r="6.500"/><rect x="${tx}" y="${ty}" width="${w}" height="42" rx="8"/><text x="${tx+w/2}" y="${ty+18}" text-anchor="middle" class="fu">${esc(p.t)}</text><text x="${tx+w/2}" y="${ty+34}" text-anchor="middle">${esc(p.s)}</text>`};
document.addEventListener('pointerdown',tocaG);document.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tocaG(e)});
document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest?.('[data-gf]');if(g&&!g.contains(e.relatedTarget))$('.tip',g).innerHTML=''});
// calendario anual: un cuadro por día, más oscuro cuantas más series
function anual(sem=26){const f=lunes(Date.now()),t=14,W=sem*t+22,por={};sesiones().forEach(s=>{const k=ymd(s.ini);(por[k]||=[]).push(s)});let g='',mesA=-1;
 for(let i=0;i<sem;i++){const l=sumaDias(f,-7*(sem-1-i));const m=new Date(l).getMonth();if(m!==mesA&&i<sem-1){g+=`<text x="${20+i*t}" y="10">${fecha(l,{month:'short'}).replace('.','')}</text>`;mesA=m}
  for(let j=0;j<7;j++){const d=sumaDias(l,j);if(d>Date.now())break;const s=por[ymd(d)],n=s?sum(s,nSeries):0;g+=`<rect x="${20+i*t}" y="${16+j*t}" width="${t-3}" height="${t-3}" rx="3" fill="${n?`color-mix(in srgb,var(--accx) ${Math.round(35+Math.min(n/25,1)*65)}%,var(--band))`:'var(--sil)'}" ${s?`data-a="verSes" data-s="${s[0].id}"`:''}><title>${fecha(d)}${n?': '+n+' series':''}</title></rect>`}}
 return`<div class="scroll fin"><svg class="anu" style="width:${W}px;height:${7*t+18}px" viewBox="0 0 ${W} ${7*t+18}" role="img" aria-label="Días entrenados">${ordenDias().map((d,j)=>j%2===0?`<text x="0" y="${26+j*t}">${DL[d]}</text>`:'').join('')}${g}</svg></div>`}
function radar(ejes){ // [{n,v,m}] con v y m en 0..1
 const N=ejes.length,R=92,cx=150,cy=118,P=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return[(cx+R*r*Math.cos(a)).toFixed(1),(cy+R*r*Math.sin(a)).toFixed(1)]},pol=f=>ejes.map((e,i)=>P(i,f(e)).join(',')).join(' ');
 return`<svg class="gf rad" viewBox="0 0 300 236" role="img" aria-label="Equilibrio por zonas">${[.25,.5,.75,1].map(r=>`<polygon class="ej" points="${pol(()=>r)}"/>`).join('')}${ejes.map((e,i)=>`<line class="ej" x1="${cx}" y1="${cy}" x2="${P(i,1)[0]}" y2="${P(i,1)[1]}"/>`).join('')}<polygon class="mt" points="${pol(e=>e.m)}"/><polygon class="ra" points="${pol(e=>Math.max(.02,Math.min(1,e.v)))}"/>${ejes.map((e,i)=>{const[x,y]=P(i,1.200);return`<text x="${x}" y="${+y+4}" text-anchor="${Math.abs(x-cx)<12?'middle':x<cx?'end':'start'}">${e.n}</text>`}).join('')}</svg>`}
const barH=(n,v,mx,t,{a='',c='var(--accx)',lg=false}={})=>`<div class="vb${lg?' lg':''}"><span ${a}>${n}</span><span class="v"><i style="width:${lim(v/mx*100,0,100)}%;background:${c}"></i></span><b class="num">${t}</b></div>`;
function confeti(){const c=cfg();if(!c.celebra||c.anim==='no'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const k=document.createElement('canvas'),W=k.width=innerWidth,H=k.height=innerHeight,x=k.getContext('2d');k.className='conf';document.body.append(k);const r=Math.random,ds=Array.from({length:46},()=>({x:r()*W,y:-30-r()*H*.5,v:3+r()*5,s:7+r()*12,c:CD[Math.floor(r()*5)],a:r()*6,g:(r()-.5)*.25,o:.35+r()*.65}));const t0=performance.now();
 (function f(t){x.clearRect(0,0,W,H);for(const d of ds){d.y+=d.v;d.v+=.06;d.a+=d.g;const e=Math.abs(Math.cos(d.a));x.save();x.translate(d.x,d.y);x.scale(Math.max(.15,e),1);x.fillStyle=d.c;x.beginPath();x.arc(0,0,d.s,0,7);x.fill();x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(0,0,d.s*.32,0,7);x.fill();x.restore()}if(t-t0<2200)requestAnimationFrame(f);else k.remove()})(t0)}
