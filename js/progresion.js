// Progresión: qué peso toca hoy, mesociclos, calentamiento, discos, alternativas y recorte por tiempo
const PRG={doble:['Doble progresión','Completa el máximo de repeticiones en todas las series y sube peso.'],lineal:['Lineal','Sube peso cada vez que cumples. Si fallas tres veces seguidas, baja un 10 %.'],rir:['Por esfuerzo (RIR)','Ajusta el peso según las repeticiones que te guardaste la última vez.'],piramide:['Pirámide inversa','La primera serie, pesada; las siguientes, un 10 % menos y dos repeticiones más.'],ondulante:['Ondulante','Alterna un día pesado, uno medio y uno ligero.'],'531':['5/3/1','Ciclos de cuatro semanas con porcentajes sobre tu máximo de entreno.'],pct:['Porcentaje del 1RM','Siempre a un tanto por ciento de tu 1RM estimado.'],reps:['Solo repeticiones','Mismo peso y una repetición más cada vez.'],libre:['Sin sugerencias','Solo ves lo que hiciste la última vez.']};
const INCLB={.5:1,1:2.5,1.25:2.5,2:5,2.5:5,4:10,5:10,7:15,7.5:15,10:20},incU=k=>enLb()?deP(INCLB[k]||Math.round(k*2.2)):k,incT=k=>enLb()?nf(INCLB[k],1)+' lb':nf(k,2)+' kg';
for(const k of['incB','incM','incQ','incP']){const o=AJI[k].ex;Object.defineProperty(AJI[k],'ex',{get:()=>o.map(([v])=>[v,incT(v)])})}
const incBase=e=>{const c=cfg();return incU(ecfg(e.id).inc??({barbell:c.incB,'e-z curl bar':c.incB,dumbbell:c.incM,kettlebells:4,machine:c.incQ,cable:c.incP})[e.q]??2.5)};
const incDe=e=>{const b=incBase(e);return ecfg(e.id).inc==null&&cfg().incL&&PIERNA.has(e.m)&&!['adductors','abductors','calves'].includes(e.m)&&(e.q==='barbell'||e.q==='machine')?b*2:b};
const redo=(k,e)=>{const s=enLb()?deP(e.q==='dumbbell'?5:2.5):Math.min(incBase(e),2.5);return Math.max(0,Math.round(k/s)*s)};
const progDe=it=>it.prog||ecfg(it.e).prog||cfg().prog;
// ---------- mesociclo ----------
const RIR0={4:[3,2,1,1],5:[3,2,2,1,0],6:[3,3,2,2,1,0],7:[3,3,2,2,1,1,0],8:[4,3,3,2,2,1,1,0],3:[2,1,0]};
function meso(){const m=perfil().meso;if(!m||!m.on)return null;const n=Math.floor((lunes(Date.now())-lunes(m.ini))/(7*DIA)+.02)+1,tot=m.sem+(m.desc?1:0);return{...m,n,tot,antes:n<1,fin:n>tot,esDesc:!!m.desc&&n===tot,rirHoy:n>=1&&n<=m.sem?(m.rirs?.[n-1]??RIR0[m.sem]?.[n-1]):null}}
const enDesc=()=>{const m=meso();return!!(m&&m.esDesc)||perfil().descarga===lunes(Date.now())};
function adaptaDia(d){
 const m=meso(),ds=enDesc();if(!ds&&(!m||m.fin||m.antes))return ajustaVol(d.items);
 const v=new Set(),its=d.items.map(i=>{const x={...i},e=exB(i.e);if(tipo(e)!=='fuerza')return x;if(ds){x.s=Math.max(1,Math.ceil(i.s*.6));x.rir=4}else{if(m.rirHoy!=null)x.rir=m.rirHoy;if(m.mas&&!v.has(e.m))x.s=i.s+Math.floor((m.n-1)/m.mas)}v.add(e.m);return x});
 return ds?its:ajustaVol(its)}
// ---------- series que se ajustan solas: lo que dices al terminar suma o quita series la próxima vez, y las agujetas de hoy quitan ----------
function ajustaVol(its,hoy=true){
 const q={...(perfil().vol||{})},c=hoy?ckHoy():null;for(const k of c?.d||[])q[k]=(q[k]||0)-(c.a>=4?2:1);
 const ks=Object.keys(q).filter(k=>q[k]);if(!ks.length)return its;const r=its.map(i=>({...i}));
 for(const k of ks){const l=r.filter(i=>{const e=exB(i.e);return e.m===k&&tipo(e)==='fuerza'}),s=q[k]>0?1:-1;
  for(let n=Math.abs(q[k]);n>0;n--){const x=l.filter(i=>s>0?i.s<8:i.s>1).sort((a,b)=>s*(a.s-b.s))[0];if(!x)break;x.s+=s;x.aj=(x.aj||0)+s}}
 return r}
const seriesAj=k=>{const p=planAct();return p?sum(p.dias,d=>sum(ajustaVol(d.items,false),i=>exB(i.e).m===k?i.s:0)):0};
const ajTxt=ms=>lista_y(Object.entries(perfil().vol||{}).filter(([k,v])=>v&&(!ms||ms.has(k))).map(([k,v])=>`${MUS[k].toLowerCase()} ${v>0?'+':'−'}${Math.abs(v)}`));
// ---------- cómo llegas hoy ----------
const ckHoy=()=>D.dias[ymd(Date.now())]?.ck||null;
const puntua=c=>c?Math.round((c.s+c.e+(6-c.a)+c.m-4)/16*100):null;
const facHoy=()=>{const p=puntua(D.activo?.ck||ckHoy());return cfg().checkin&&cfg().ajusteCk&&p!=null?(p<30?.92:p<50?.96:1):1};
// ---------- sugerencia ----------
function sugiere(it,sin){
 if(it.med!=='reps')return null;const e=exB(it.e),pr=progDe(it),h=historial(it.e,sin),h0=h[0];if(pr==='libre')return null;
 const ds=enDesc(),fd=ds?1-cfg().cargaD/100:1,fc=facHoy(),fin=o=>{if(!o)return null;const f=fd*fc;if(f<1){if(o.k)o.k=redo(o.k*f,e);if(o.sets)o.sets=o.sets.map(s=>({...s,k:s.k&&redo(s.k*f,e)}));o.sube=false;if(ds)o.r=it.rmin}o.ds=ds;o.fc=fc<1&&!ds;o.txt=mensaje(o,it);return o};
 const rm=()=>Math.max(0,...h.slice(0,6).map(rmDe));
 if(pr==='531'){const c=ecfg(it.e),tm0=c.tm||(rm()?redo(rm()*.9,e):0);if(!tm0)return null;const n=h.filter(x=>x.ses.ini>=(c.tmD||0)).length,ci=Math.floor(n/4),w=n%4,tm=tm0+(c.tmD?ci*incDe(e):0),P=[[65,75,85],[70,80,90],[75,85,95],[40,50,60]][w],R=[[5,5,5],[3,3,3],[5,3,1],[5,5,5]][w];return fin({k:redo(tm*P[0]/100,e),r:R[0],sets:P.map((p,i)=>({k:redo(tm*p/100,e),r:R[i]})),por:`Ciclo ${ci+1}, semana ${w+1} de 4`,tm,amrap:w<3})}
 if(!h0)return null;
 if(pr==='pct'){const x=rm();if(!x)return null;const p=it.pct||75;return fin({k:redo(x*p/100,e),r:it.rmax,por:`${p} % de tu 1RM estimado`})}
 if(pr==='ondulante'){const x=rm();if(!x)return null;const w=h.length%3,r=[Math.max(3,it.rmin-2),it.rmin+1,it.rmax+3][w];return fin({k:redo(rm1f(cfg().formula,100,r+2)?x*100/rm1f(cfg().formula,100,r+2):0,e),r,por:['Día pesado','Día medio','Día ligero'][w]})}
 const con=h0.sets.filter(s=>s.k),k=con.length?Math.max(...con.map(s=>s.k)):0,top=h0.sets.filter(s=>(s.k||0)===k),mn=Math.min(...top.map(s=>s.r||0)),inc=incDe(e);
 if(pr==='reps')return fin({k:k||null,r:mn+1,sube:false});
 if(pr==='rir'){const rs=top.filter(s=>s.rir!=null).map(s=>s.rir);if(rs.length&&k){const d=media(rs)-(it.rir??2),nk=redo(k*(1+.028*d),e);return fin({k:nk,r:lim(Math.round(media(top.map(s=>s.r||0))),it.rmin,it.rmax),sube:nk>k,baja:nk<k,por:nk>k?'la última vez te sobró':nk<k?'la última vez ibas al límite':''})}}
 if(pr==='lineal'&&k){const ok=h0.sets.every(s=>s.r>=it.rmin);if(ok)return fin({k:k+inc,r:it.rmin,sube:true});let f=0;for(const x of h){const kk=Math.max(0,...x.sets.map(s=>s.k||0));if(kk===k&&x.sets.some(s=>s.r<it.rmin))f++;else break}return f>=3?fin({k:redo(k*.9,e),r:it.rmin,baja:true,por:'llevas tres intentos: coge carrerilla'}):fin({k,r:it.rmin})}
 if(pr==='piramide'&&k){const s1=h0.sets.find(s=>s.k===k),su=s1.r>=it.rmin+2,k1=su?k+inc:k,r1=su?it.rmin:Math.min(it.rmin+2,(s1.r||0)+1);return fin({k:k1,r:r1,sube:su,sets:[0,1,2,3,4,5].map(i=>({k:redo(k1*Math.max(.7,1-.1*i),e),r:r1+i*2}))})}
 const lleno=h0.sets.length>=Math.min(2,it.s||2)&&h0.sets.every(s=>s.r>=it.rmax);
 if(lleno&&k)return fin({k:k+inc,r:it.rmin,sube:true});
 return fin({k:k||null,r:Math.max(it.rmin,Math.min(it.rmax,mn+1)),sube:false,mas:mn+1<=it.rmax&&mn+1>=it.rmin})}
function mensaje(o,it){const q=`${o.k?kgu(o.k)+' × ':''}${o.r}${o.k?'':' reps'}`;
 if(o.ds)return`Semana de descarga: <b>${q}</b>, fácil y con técnica.`;
 if(o.fc)return`Hoy llegas justo: <b>${q}</b>, algo menos de lo normal.`;
 if(o.tm)return`${o.por}: <b>${o.sets.map(s=>kg(s.k)+' × '+s.r).join(', ')}</b>${o.amrap?'. En la última, todas las que puedas con buena técnica':''}.`;
 if(o.sube)return`<b>Sube a ${kgu(o.k)}</b> y busca ${o.r} reps${o.por?`: ${o.por}`:': la última vez cumpliste'}.`;
 if(o.baja)return`<b>Baja a ${kgu(o.k)}</b> × ${o.r}${o.por?`: ${o.por}`:''}.`;
 if(o.por)return`${o.por}: <b>${q}</b>.`;
 return`Objetivo: <b>${q}</b>${o.mas?', una más que la última vez':''}.`}
// valor propuesto en gris para la serie i de un ejercicio del entreno
function objetivo(e,i,sg,h){const s=e.s[i];if(s.t==='C')return{k:null,r:null};const m=cfg().rellena;if(m==='nada')return{k:null,r:null};
 const tr=e.s.slice(0,i).filter(x=>x.t!=='C').length,ant=e.s.slice(0,i).filter(x=>x.ok&&x.t!=='C').at(-1),u=h?.sets[tr]||h?.sets.at(-1);
 if(m==='ultima')return u?{k:u.k,r:u.r}:ant?{k:ant.k,r:ant.r}:{k:null,r:e.rmin};
 if(sg?.sets){const x=sg.sets[Math.min(tr,sg.sets.length-1)];return{k:x.k,r:x.r}}
 if(s.t==='D'&&ant?.k)return{k:redo(ant.k*.75,exB(e.e)),r:ant.r};
 if(sg)return{k:ant?.k??sg.k,r:sg.r};if(ant)return{k:ant.k,r:ant.r};return{k:u?.k??null,r:u?.r??e.rmin}}
const sgDe=e=>sugiere({...e,s:e.ns||e.s.length});
// la siguiente serie: en superserie alterna ejercicios; si no, sigue donde estabas
function sigSerie(a){const G=[];a.ej.forEach((e,i)=>{if(i&&a.ej[i-1].ss)G.at(-1).push(e);else G.push([e])});
 const pen=g=>g.some(e=>e.s.some(s=>!s.ok)),ult=g=>Math.max(0,...g.flatMap(e=>e.s.map(s=>s.ok?s.at||1:0))),v=G.filter(pen),em=v.filter(ult).sort((x,y)=>ult(y)-ult(x))[0],lt=Math.max(0,...G.map(ult));let g=em&&ult(em)===lt?em:null;
 if(!g&&lt){const n=G.findIndex(x=>ult(x)===lt);g=G.slice(n+1).find(pen)}g=g||em||v[0];if(!g)return null;
 const e=g.filter(e=>e.s.some(s=>!s.ok)).map(e=>({e,h:e.s.filter(s=>s.ok).length})).sort((x,y)=>x.h-y.h)[0].e,i=e.s.findIndex(s=>!s.ok);return{e,i,o:objSerie(e,i)}}
const objSerie=(e,i)=>{const s=e.s[i],o=objetivo(e,i,sgDe(e),historial(e.e)[0]);return{k:s.k??o.k,r:s.r??o.r}};
// ---------- calentamiento ----------
const CAL={corto:[[.5,8],[.75,4]],normal:[[.4,10],[.6,6],[.8,3]],largo:[[.3,12],[.5,8],[.7,5],[.85,2]],fuerza:[[.4,5],[.55,5],[.7,3],[.8,2],[.9,1]]};
const calienta=(k,e,q=cfg().calEsq)=>{const b=e.q==='barbell'?cfg().barra:0;return CAL[q].map(([p,r])=>({k:Math.max(b,redo(k*p,e)),r})).filter((s,i,a)=>s.k<k&&(!i||s.k>a[i-1].k||s.k!==b))};
// ---------- discos: trabaja en la unidad elegida ----------
function reparte(t,br){let r=(t-br)/2;const o=[];for(const p of placas())while(r>=p[0]-1e-6&&o.length<14){o.push(p);r-=p[0]}return{o,r:Math.max(0,r)*2}}
const porLado=o=>{const g={};o.forEach(p=>g[p[0]]=(g[p[0]]||0)+1);return Object.keys(g).sort((a,b)=>b-a).map(k=>(g[k]>1?g[k]+' de ':'')+nf(+k,2)).join(' + ')};
// ---------- alternativas ----------
function alternativas(id,n=10,fuera=[]){const e=exB(id),u=indice(),p=cfg().prefEq,q=new Set(fuera),me=molestiasDe();
 return todos().filter(x=>x.id!==id&&!q.has(x.id)&&x.m===e.m&&tipo(x)===tipo(e)&&disponible(x)&&!ecfg(x.id).oculto&&!(cfg().nivelM&&x.l==='e'))
 .map(x=>[(x.p===e.p?5:0)+(x.top?3:0)+(u.has(x.id)?3:0)+(x.q!==e.q?.8:0)+((perfil().favs||[]).includes(x.id)?2:0)+(p==='maq'&&(x.q==='machine'||x.q==='cable')?1.500:p==='libre'&&(x.q==='barbell'||x.q==='dumbbell')?1.500:0)+(x.f!=null?.3:0)-(me.has(x.m)?1:0)-(x.l==='e'?2:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
const molestiasDe=()=>new Set((perfil().moles||[]).map(m=>m.m));
// ---------- recortar a los minutos que tienes ----------
function recorta(ej,min){ // devuelve una copia recortada; no toca lo ya hecho
 const a=copia(ej),pen=e=>e.s.filter(s=>!s.ok).length,coste=()=>sum(a,e=>{const n=pen(e);return n?n*((e.med==='min'?e.rmax*60:e.med==='seg'?e.rmax:40)+(e.ss?10:e.desc))+60:0}),quitaS=e=>{const i=e.s.findLastIndex(s=>!s.ok);if(i>=0)e.s.splice(i,1)},lim_=min*60;let g=0;
 const ais=()=>a.filter(e=>pen(e)&&!compuesto(exB(e.e))),bas=()=>a.filter(e=>pen(e)&&compuesto(exB(e.e)));
 while(coste()>lim_&&g++<200){
  let e=ais().reverse().find(e=>e.s.length>2&&pen(e)>1);if(e){quitaS(e);continue}
  e=bas().reverse().find(e=>e.s.length>3&&pen(e)>1);if(e){quitaS(e);continue}
  e=a.find(e=>pen(e)&&e.desc>75&&!e._r);if(e){e.desc=Math.max(60,Math.round(e.desc*.7/15)*15);e._r=1;continue}
  const x=ais();if(x.length>1||bas().length&&x.length){const y=x.at(-1);y.s=y.s.filter(s=>s.ok);continue}
  e=bas().reverse().find(e=>e.s.length>2&&pen(e)>1);if(e){quitaS(e);continue}
  const b=bas();if(b.length>1){b.at(-1).s=b.at(-1).s.filter(s=>s.ok);continue}break}
 a.forEach(e=>delete e._r);return{ej:a.filter(e=>e.s.length),min:Math.max(1,Math.round(coste()/60))}}
