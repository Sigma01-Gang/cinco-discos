// Gestos: volver deslizando desde el borde, el «atrás» del navegador, y borrar una serie deslizándola
{
 // ---------- volver desde el borde izquierdo ----------
 let c=null,x0=0,y0=0,dx=0,t0=0,ok=false;const NO=new Set(['entreno','rep','cuenta','hola']);
 document.addEventListener('touchstart',e=>{c=null;ok=false;const t=e.touches[0],p=capas.at(-1);if(e.touches.length>1||t.clientX>26||!p||p.hoja||NO.has(p.id)||e.target.closest('input[type=range],.asa,.giro'))return;c=p;x0=t.clientX;y0=t.clientY;dx=0;t0=Date.now()},{passive:true});
 document.addEventListener('touchmove',e=>{if(!c)return;const t=e.touches[0],y=Math.abs(t.clientY-y0);dx=t.clientX-x0;if(!ok){if(y>14&&y>dx){c=null;return}if(dx<10)return;ok=true;c.el.style.animation='none';c.el.style.boxShadow='-14px 0 30px rgba(0,0,0,.22)'}c.el.style.transform=`translateX(${Math.max(0,dx)}px)`},{passive:true});
 const fin=()=>{if(!c||!ok){c=null;return}const p=c,v=dx/Math.max(1,Date.now()-t0),se=dx>innerWidth*.36||v>.55&&dx>50;c=null;p.el.style.transition='transform .2s cubic-bezier(.2,.8,.2,1)';p.el.style.transform=se?'translateX(100%)':'';setTimeout(()=>{p.el.style.transition=p.el.style.boxShadow='';if(se&&capas.at(-1)===p)cerrar();else p.el.style.transform=''},se?170:210)};
 document.addEventListener('touchend',fin,{passive:true});document.addEventListener('touchcancel',()=>{dx=0;t0=0;fin()},{passive:true});
}
// ---------- el gesto o botón «atrás» cierra lo último que abriste en vez de sacarte de la app ----------
let guardia=false;
function ponGuardia(){if(guardia)return;try{history.pushState({cd:1},'');guardia=true}catch{}}
addEventListener('popstate',()=>{if(!guardia)return;guardia=false;const n=navK()[0];
 if(tk)cierraTeclado();else if(capas.length)cerrar();else if(ui.tab!==n)ir(n);
 if(capas.length||ui.tab!==n)ponGuardia()});
{
 // ---------- deslizar una serie a la izquierda la borra ----------
 let f=null,x0=0,y0=0,dx=0,ok=false;
 document.addEventListener('touchstart',e=>{f=null;ok=false;const r=e.target.closest('.gt.s1');if(!r||e.touches.length>1||e.touches[0].clientX<30)return;f=r;x0=e.touches[0].clientX;y0=e.touches[0].clientY;dx=0},{passive:true});
 document.addEventListener('touchmove',e=>{if(!f)return;const t=e.touches[0];dx=t.clientX-x0;if(!ok){if(Math.abs(t.clientY-y0)>12){f=null;return}if(dx>-14)return;ok=true;f.classList.add('des')}f.style.transform=`translateX(${lim(dx,-150,0)}px)`;f.classList.toggle('ya',dx<-92)},{passive:true});
 const fin=()=>{if(!f||!ok){f=null;return}const r=f,b=dx<-92&&r.isConnected?r.querySelector('.ty'):null;f=null;if(b){vibra(20);A.quitaS({u:b.dataset.u,n:b.dataset.n})}else{r.style.transition='transform .18s';r.style.transform='';setTimeout(()=>{r.style.transition='';r.classList.remove('des','ya')},190)}};
 document.addEventListener('touchend',fin,{passive:true});document.addEventListener('touchcancel',()=>{dx=0;fin()},{passive:true});
}
