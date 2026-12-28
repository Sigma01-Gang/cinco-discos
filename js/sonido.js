// Sonido, voz, vibración, pantalla encendida y descansos
let audio;
function desbloqueaSonido(){try{audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state!=='running')audio.resume();const s=navigator.audioSession,m=cfg().audioM;if(s&&s.type!==m)s.type=m}catch{}}
// nota: [frecuencia, inicio, duración, onda, volumen, frecuencia final]
const NOTAS={doble:[[880,0,.16,'sine',.8],[880,.22,.16,'sine',.8],[1175,.44,.5,'sine',.8]],campana:[[1046,0,1.1,'sine',.7],[2093,0,.5,'sine',.25],[1568,.2,1.1,'sine',.5]],silbato:[[2300,0,.55,'triangle',.5,2450],[2350,.02,.5,'square',.07,2500]],gong:[[98,0,2.4,'sine',1],[196,0,1.7,'sine',.5],[233,0,1.2,'triangle',.22],[311,.02,.9,'sine',.16]],marimba:[[523,0,.25,'sine',.7],[659,.13,.25,'sine',.7],[784,.26,.25,'sine',.7],[1046,.39,.6,'sine',.7]],disco:[[70,0,.5,'sine',1,40],[1800,0,.06,'square',.2],[2600,.015,.35,'triangle',.16],[3400,.02,.25,'triangle',.1]],retro:[[988,0,.09,'square',.25],[1319,.09,.5,'square',.25]],suave:[[440,0,.9,'sine',.45],[554,.28,1.1,'sine',.4]],sirena:[[600,0,.4,'sawtooth',.2,1200],[600,.42,.4,'sawtooth',.2,1200]],tambor:[[150,0,.22,'sine',1,50],[150,.24,.22,'sine',1,50],[150,.48,.4,'sine',1,45]],tic:[[1200,0,.05,'square',.18]],mitad:[[660,0,.12,'sine',.5],[660,.18,.12,'sine',.5]],clic:[[1500,0,.03,'square',.18]],pop:[[420,0,.09,'sine',.6,900]],alto:[[1320,0,.07,'sine',.6]],bajo:[[660,0,.07,'sine',.6]],fin:[[1046,0,.5,'sine',.7]]};
function toca(n){if(!audio||!cfg().sonido||!NOTAS[n])return;try{const v=cfg().vol/100,t0=audio.currentTime+.01;NOTAS[n].forEach(([f,t,d,o,g,f2])=>{const s=audio.createOscillator(),a=audio.createGain();s.type=o;s.frequency.setValueAtTime(f,t0+t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t0+t+d);a.gain.setValueAtTime(.0001,t0+t);a.gain.exponentialRampToValueAtTime(Math.max(.0002,g*v*.7),t0+t+.012);a.gain.exponentialRampToValueAtTime(.0001,t0+t+d);s.connect(a).connect(audio.destination);s.start(t0+t);s.stop(t0+t+d+.05)})}catch{}}
const tocaS=()=>{const s=cfg().sonS;if(s!=='no')toca(s)};
let vozEs;function habla(t){try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';vozEs??=S.getVoices().find(v=>/^es[-_]ES/i.test(v.lang))||S.getVoices().find(v=>/^es/i.test(v.lang));if(vozEs)u.voice=vozEs;u.rate=cfg().vozV;u.volume=cfg().vol/100;S.speak(u)}catch{}}
const kgVoz=k=>nf(aP(k),1)+(enLb()?' libras':' kilos');
let hap;function vibra(n=12){if(!cfg().vib)return;try{if(navigator.vibrate)navigator.vibrate(n);else{if(!hap){hap=document.createElement('label');hap.innerHTML='<input type="checkbox" switch tabindex="-1">';hap.style.cssText='position:fixed;opacity:0;pointer-events:none;left:-99px;top:0';hap.setAttribute('aria-hidden','true');document.body.append(hap)}hap.click()}}catch{}}
// pantalla encendida: el permiso del navegador y, si el visor no lo deja, un vídeo mudo de 2 píxeles que en Safari hace lo mismo sin cortar la música
let luz,luzV,luzT;
const apagaV=()=>{clearInterval(luzT);if(luzV){luzV.pause();luzV.srcObject?.getTracks().forEach(t=>t.stop());luzV.remove();luzV=null}};
const duerme=()=>{luz?.release?.().catch(()=>{});luz=null;apagaV()};
async function despierta(){
 if(!cfg().despierta||document.visibilityState!=='visible'||!(D.activo||RL.on))return duerme();
 try{luz=await navigator.wakeLock.request('screen');return apagaV()}catch{}
 try{if(!luzV){const k=document.createElement('canvas'),x=k.getContext('2d');k.width=k.height=2;let n=0;const pon=()=>{x.fillStyle=n++%2?'#000':'#111';x.fillRect(0,0,2,2)};pon();
   luzV=document.createElement('video');luzV.muted=luzV.playsInline=true;luzV.setAttribute('playsinline','');luzV.setAttribute('aria-hidden','true');luzV.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';luzV.srcObject=k.captureStream(2);document.body.append(luzV);luzT=setInterval(pon,1000)}
  await luzV.play()}catch{apagaV()}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&(D.activo||RL.on))despierta()});
// pista de audio con silencio y aviso al final: sigue sonando con el móvil bloqueado en los navegadores que lo permiten
let pistaA;function pista(s){calla();if(!cfg().bloq||!cfg().sonido||s<4||s>900)return;try{const f=8000,n=Math.round((s+1.300)*f),b=new Uint8Array(44+n),d=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,f,true);d.setUint32(28,f,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);b.fill(128,44);for(const[t,h]of[[0,880],[.35,880],[.7,1175]])for(let i=0;i<f*.22;i++)b[44+Math.round((s+t)*f)+i]=128+Math.round(100*cfg().vol/100*Math.sin(2*Math.PI*h*i/f));
 pistaA=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));pistaA.play().catch(()=>{});if(navigator.mediaSession)navigator.mediaSession.metadata=new MediaMetadata({title:'Descanso '+reloj(s),artist:'Cinco Discos'})}catch{}}
function calla(){if(pistaA){try{pistaA.pause();URL.revokeObjectURL(pistaA.src)}catch{}pistaA=null}}

// ---------- descanso ----------
let tD,desc=alm.ls.get('cd-desc');
const resta=()=>desc?(desc.fin-Date.now())/1e3:0;
function descansa(s){if(s<=0)return;desc={fin:Date.now()+s*1e3,tot:s};alm.ls.set('cd-desc',desc);pista(s);tic();if(cfg().descV==='grande'&&capaE()&&modoV()==='lista')A.descG()}
function para(){desc=null;alm.ls.set('cd-desc',null);clearInterval(tD);calla();$('#desc')?.remove();document.body.classList.remove('con-desc');const c=capas.at(-1);if(c?.id==='descG'){capas.pop();c.el.remove();refresca()}$$('[data-descbox]').forEach(e=>{const c=capaE();if(c)c.pinta()})}
const aroDesc=()=>`<div class="aro" data-descbox><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="none" stroke="var(--line)" stroke-width="13"/><circle data-da cx="100" cy="100" r="88" fill="none" stroke="var(--accx)" stroke-width="13" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="553 553"/></svg><b class="num" data-dt></b></div>`;
function tic(){clearInterval(tD);if(!desc)return;if(desc.fin<Date.now()-6e4)return para();
 let el=$('#desc');if(!el){el=document.createElement('div');el.id='desc';el.setAttribute('role','timer');const p=cfg().descP;el.innerHTML=`<i></i><button class="num gr" data-a="descG" aria-label="Ver descanso a pantalla completa"></button><button data-a="dm" data-v="${-p}">−${p}</button><button data-a="dm" data-v="${p}">+${p}</button><button data-a="dx">Saltar</button>`;document.body.append(el)}
 let son=desc.fin<Date.now(),ultS=null,med=resta()<desc.tot/2;
 const f=()=>{if(!desc)return;const q=resta(),s=Math.ceil(q),fr=lim(q/desc.tot,0,1),top=capas.at(-1),enF=top&&(top.id==='descG'||top===capaE()&&modoV()==='foco');
  el.className='c'+cc(D.activo?.color||0);el.hidden=enF||!capas.some(c=>!c.hoja);document.body.classList.toggle('con-desc',!el.hidden);if(!el.hidden)document.body.style.setProperty('--dsh',el.offsetHeight+'px');
  const n=$('.num',el);n.textContent=q>0?reloj(s):'A por la serie';n.classList.toggle('ya',q<=0);$('i',el).style.transform=`scaleX(${fr})`;
  $$('[data-dt]').forEach(e=>{e.textContent=q>0?reloj(s):'¡Vamos!';e.classList.toggle('ya',q<=0)});$$('[data-da]').forEach(e=>e.setAttribute('stroke-dasharray',`${553*fr} 553`));
  const c=cfg();if(q>0&&s!==ultS){ultS=s;if(c.cuenta&&s<=c.cuenta)toca('tic');if(c.mitad&&!med&&q<=desc.tot/2){med=true;toca('mitad')}}
  if(q<=0&&!son){son=true;if(!pistaA)toca(c.son);vibra(200);if(c.voz)diceSerie();if(c.flash){const d=document.createElement('div');d.className='flash c'+cc(D.activo?.color||0);document.body.append(d);setTimeout(()=>d.remove(),900)}}
  if(q>0)son=false;if(q<-8)para()};f();tD=setInterval(f,250)}
A.dm=d=>{if(!desc)return;desc.fin=Math.max(Date.now(),desc.fin)+d.v*1e3;desc.tot=Math.max(desc.tot,resta());alm.ls.set('cd-desc',desc);pista(resta());tic()};
A.dx=()=>para();
A.descG=()=>{if(!desc||capas.at(-1)?.id==='descG')return;abrir(()=>{const g=D.activo&&sigSerie(D.activo),e=g&&ex(g.e.e);return`<div class="bar"><button class="ic" data-a="atras" aria-label="Minimizar">${ic('down')}</button><h3>Descanso</h3></div><div class="in b dgr">${aroDesc()}<div class="row" style="justify-content:center"><button class="bt" data-a="dm" data-v="${-cfg().descP}">−${cfg().descP} s</button><button class="bt p" data-a="dx">Saltar</button><button class="bt" data-a="dm" data-v="${cfg().descP}">+${cfg().descP} s</button></div>${g?`<div class="obj" style="width:100%"><span class="dim s">Después</span><div class="row" style="margin-top:6px">${mini(e)}<span class="gr"><h3>${esc(e.n)}</h3><span class="dim s">Serie ${g.i+1} de ${g.e.s.length}${g.o.k||g.o.r?`: ${g.o.k?kgu(g.o.k)+' × ':''}${g.o.r??''}`:''}</span></span></div></div>`:''}</div>`},{up:true,color:D.activo?.color||0,id:'descG',post:()=>tic()})};
function diceSerie(){const g=D.activo&&sigSerie(D.activo),q=cfg().vozQ;if(!g||q==='corto')return habla('¡Vamos!');const s=`${g.o.k?kgVoz(g.o.k)+' por ':''}${g.o.r?g.o.r+(g.e.med==='seg'?' segundos':g.o.k?'':' repeticiones'):''}`;habla(q==='serie'?s:`${ex(g.e.e).n}. ${s}`)}
const crono=()=>$$('[data-crono]').forEach(e=>{if(D.activo)e.textContent=reloj(durA(D.activo)/1e3)});setInterval(crono,1000);
// tiempo de entreno sin contar las pausas
const durA=a=>(a.pau||Date.now())-a.ini-(a.quieto||0);

// ---------- reloj general de herramientas ----------
const RL={on:false,t:null,f:null};
function marcha(f,ms=100){clearInterval(RL.t);RL.on=true;RL.f=f;RL.t=setInterval(f,ms);despierta();f()}
function alto(){clearInterval(RL.t);RL.on=false;RL.f=null;if(!D.activo)duerme()}
