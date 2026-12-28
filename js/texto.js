// Apuntar escribiendo o dictando con el micrófono del teclado: «80 por 8, me quedaban 2», «3 series de 10 con 60»
const NPAL={cero:0,un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiun:21,veintiuno:21,veintiuna:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29};
const NDEC={treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90},NCEN={cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400};
// números escritos con letras -> cifras
function aCifras(t){const w=t.match(/\s+|[a-z]+|\d+(?:[.,]\d+)?|[^\sa-z0-9]/g)||[],o=[];const es=x=>/^\s+$/.test(x||''),sig=i=>{let j=i+1;while(es(w[j]))j++;return j};
 for(let i=0;i<w.length;i++){let x=w[i];if(!(x in NPAL||x in NDEC||x in NCEN)){o.push(x);continue}
  let n=0,j=i,hay=false;if(w[j]in NCEN){n+=NCEN[w[j]];hay=true;const k=sig(j);if(w[k]in NDEC||w[k]in NPAL)j=k;else{o.push(String(n));i=j;continue}}
  if(w[j]in NDEC){n+=NDEC[w[j]];const k=sig(j),l=sig(k);if(w[k]==='y'&&NPAL[w[l]]>0&&NPAL[w[l]]<10){n+=NPAL[w[l]];j=l}}else if(w[j]in NPAL)n+=NPAL[w[j]];
  let k=sig(j);if((w[k]==='coma'||w[k]==='punto')&&(w[sig(k)]in NPAL||w[sig(k)]in NDEC)){let l=sig(k),d=0;if(w[l]in NDEC){d=NDEC[w[l]];const a=sig(l),b=sig(a);if(w[a]==='y'&&NPAL[w[b]]>0&&NPAL[w[b]]<10){d+=NPAL[w[b]];l=b}}else d=NPAL[w[l]];n+=d/(d<10?10:100);j=l}
  o.push(String(Math.round(n*100)/100));i=j}
 return o.join('')}
function trozos(txt){
 let t=' '+quita(String(txt)).replace(/[×✕*]/g,'x').replace(/@/g,' rpe ')+' ';
 t=aCifras(t).replace(/(\d+(?:[.,]\d+)?)\s+(coma|punto)\s+(\d{1,2})\b/g,'$1.$3').replace(/(\d+)\s*(kilos?|kg)?\s+y\s+medi[oa]\b/g,'$1.5 $2');
 t=t.replace(/(x\s*)?(\d+),(\d{1,2})(?!\d)/g,(m,x,a,b)=>x?m:`${a}.${b}`);
 t=t.replace(/\b(hasta el|al|hasta)?\s*fallo\b/g,' rir 0 ').replace(/\b(en la|en|de)?\s*(recamara|reserva)\b/g,' R ').replace(/\b(me )?(quedaban|sobraban|quedaba|sobraba|guardaba|guardando)\b|\brir\b/g,' R ').replace(/\brpe\b/g,' P ');
 t=t.replace(/(\d)\s*(series|serie|sets|set)\b/g,'$1 S ').replace(/(\d)\s*(repeticiones|repeticion|repes|reps|rep|r)\b/g,'$1 r ').replace(/(\d)\s*(kilometros|kilometro|km)\b/g,'$1 D ').replace(/(\d)\s*(kilogramos|kilos|kilo|kgs|kg|k)\b/g,'$1 k ').replace(/(\d)\s*(libras|libra|lbs|lb)\b/g,'$1 l ').replace(/(\d)\s*(segundos|segundo|segs|seg|s)\b/g,'$1 s ').replace(/(\d)\s*(minutos|minuto|mins|min|m)\b/g,'$1 m ');
 t=t.replace(/\bpor\b/g,' x ').replace(/(\d)\s*x\s*(?=\d)/g,'$1 x ').replace(/([krslmD])\s+x\s*(?=\d)/g,'$1 x ');
 return t.replace(/[;\n/|]|\by luego\b|\bluego\b|\bdespues\b|\by\b/g,' | ').replace(/,/g,' | ').split(/\s+/).filter(Boolean).map(x=>/^\d+(\.\d+)?$/.test(x)?+x:x).filter(x=>typeof x==='number'||['|','x','con','a','de','S','r','k','l','s','m','D','R','P'].includes(x))}
// devuelve [{k,r,rir}] en kg (o km) y repeticiones (o segundos, o minutos)
function leeSeries(txt,med='reps'){
 const tk=trozos(txt),out=[];let c=null,esp=null;const N=x=>typeof x==='number',UN='rklsmDS';
 const cierra=()=>{if(!c)return;const p=c.pl||[];if(p.length){if(c.r==null&&c.k==null){if(p.length===1)c.r=p[0];else{c.k=deP(p[0]);c.r=p[1];if(p[2]!=null&&c.rir==null&&p[2]<=6)c.rir=p[2]}}else if(c.r==null){c.r=p[0];if(p[1]!=null&&c.rir==null&&p[1]<=6)c.rir=p[1]}else if(c.k==null)c.k=deP(p[0]);else if(c.rir==null&&p[0]<=6)c.rir=p[0]}
  if(c.r==null&&c.k!=null&&out.length&&out.at(-1).k==null)out.at(-1).k=c.k;else if(c.r!=null||c.k!=null)out.push(c);else if(c.rir!=null&&out.length)out.at(-1).rir=c.rir;c=null;esp=null},ini=()=>c??={};
 const pon=(q,v,u)=>{if(ini()[q]!=null){const n=c.n;cierra();ini();if(q!=='n'&&n&&out.at(-1)?.n===n)c.n=undefined}c[q]=q==='k'?(u==='l'?r3(v*LB):u==='k'||u==='D'?v:med==='min'?deD(v):deP(v)):v};
 for(let i=0;i<tk.length;i++){const a=tk[i];
  if(a==='|'){if(!(c&&c.r==null&&c.k!=null&&!c.pl))cierra();continue}
  if(!N(a)){esp={con:'k',a:'k',de:'r',R:'rir',P:'rpe'}[a]||esp;continue}
  // cadena a x b x c, con o sin unidades
  const ch=[{v:a,u:UN.includes(tk[i+1])&&!N(tk[i+1])?tk[i+1]:''}];let j=i+(ch[0].u?1:0);while(tk[j+1]==='x'&&N(tk[j+2])){const u=!N(tk[j+3])&&UN.includes(tk[j+3])?tk[j+3]:'';ch.push({v:tk[j+2],u});j+=2+(u?1:0)}
  if(ch.length>1){const L=ch.filter(x=>x.u),S=ch.filter(x=>!x.u);if(c&&(c.r!=null||(c.pl&&c.k==null&&c.n==null)||(c.k!=null&&!ch[0].u&&a>12)))cierra();ini();
   for(const x of L)x.u==='k'||x.u==='l'||x.u==='D'?pon('k',x.v,x.u):x.u==='S'?c.n=x.v:c.r=x.u==='m'&&med==='seg'?x.v*60:x.v;
   const v=S.map(x=>x.v),pesoFuera=c.k!=null||(['con','a'].includes(tk[j+1])&&N(tk[j+2]))||(N(tk[j+1])&&['k','l'].includes(tk[j+2])),q=[];
   if(v.length>=3){if(v[0]<=10&&v[2]>=15&&v[1]<=30&&v[0]<v[2]){c.n=v[0];c.r=v[1];pon('k',v[2])}else{pon('k',v[0]);c.r=v[1];c.n=v[2]}}
   else if(v.length===2){if(med!=='reps'||pesoFuera){c.n=v[0];c.r=v[1]}else if(c.r!=null){pon('k',Math.max(...v));c.n=Math.min(...v)}else{pon('k',v[0]);c.r=v[1]}}
   else if(v.length===1){if(c.r==null)c.r=v[0];else if(c.k==null)pon('k',v[0]);else c.n=v[0]}
   i=j;esp=null;continue}
  const u=ch[0].u;if(u)i++;
  if(u==='S'){if(c?.r!=null||c?.n!=null)cierra();ini().n=a;esp='r';continue}
  if(u==='k'||u==='l'||u==='D'){pon('k',a,u);esp=null;continue}
  if(u==='r'){pon('r',a);esp=null;continue}
  if(u==='s'){pon('r',a);esp=null;continue}if(u==='m'){pon('r',med==='seg'?a*60:a);esp=null;continue}
  if(tk[i+1]==='R'&&!N(tk[i+2])){ini().rir=a;i++;esp=null;continue}
  if(esp==='rir'){ini().rir=a;esp=null;continue}if(esp==='rpe'){ini().rir=Math.max(0,10-a);esp=null;continue}
  if(esp==='k'&&c?.pl?.length===1&&c.k==null&&c.r==null){c.r=c.pl[0];c.pl=null;pon('k',a);esp=null;continue}
  if(esp==='k'&&(c?.n!=null||c?.r!=null)&&c.k==null){pon('k',a);esp=null;continue}
  if(esp==='r'&&c?.n!=null&&c.r==null){c.r=a;esp=null;continue}
  (ini().pl??=[]).push(a);esp=null}
 cierra();let uk=null;const res=[];for(const x of out){let r=x.r==null?null:Math.round(x.r),k=x.k??null;if(k==null)k=uk;else uk=k;if(k!=null&&(k<0||k>1500)||r!=null&&(r<1||r>3600))continue;const n=lim(Math.round(x.n||1),1,12);for(let q=0;q<n;q++)res.push({k,r,rir:x.rir==null?null:lim(x.rir,0,10)})}
 return res.slice(0,30)}
const txtSer=(x,med)=>`${med==='reps'?`${x.k!=null?kgu(x.k)+' × ':''}${x.r??'?'}${x.k==null?' reps':''}`:serieTxt(x,med)}${x.rir!=null&&med==='reps'?`, ${esfT(x.rir)||'RIR '+nf(x.rir)}`:''}`;

// ---------- en el entreno ----------
const EJTX={reps:'80 kilos, 8 repeticiones, me quedaban 2',seg:'45 segundos',min:'30 minutos, 5 km'};
A.txS=d=>{const u=d.u,e0=ejU(D.activo,u),med=e0.med;const c=hoja(`<h2>${esc(ex(e0.e).n)}</h2><label class="f">Escríbelo, o toca el micrófono del teclado y dilo<input id="txi" autocomplete="off" autocapitalize="off" enterkeyhint="done" placeholder="${EJTX[med]}" data-i="txI" data-u="${u}"></label><div id="txp" style="min-height:92px;margin-top:12px">${ayTx(med)}</div><button class="bt p w" data-a="txOk" data-u="${u}" id="txb" disabled>Apuntar</button>`,{color:D.activo.color});c.pinta=()=>{};const i=$('#txi');i.focus();i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();A.txOk({u})}}};
const ayTx=med=>`<p class="dim s">${med==='reps'?'También vale «80x8, 80x7, 75x8» o «3 series de 10 con 60». Si no dices el peso, uso tu objetivo.':'Una o varias, separadas por comas.'}</p>`;
IN.txI=(v,d)=>{const e=ejU(D.activo,d.u),l=leeSeries(v,e.med),p=$('#txp'),b=$('#txb');let n=e.s.filter(s=>s.ok&&s.t!=='C').length;p.innerHTML=l.length?l.slice(0,8).map(x=>`<p class="row sp" style="padding:4px 0"><span class="dim">Serie ${++n}</span><b class="num">${txtSer(x,e.med)}</b></p>`).join(''):v.trim()?'<p class="dim s">Todavía no lo entiendo. Prueba con peso y repeticiones.</p>':ayTx(e.med);b.disabled=!l.length;b.textContent=l.length>1?`Apuntar ${l.length} series`:'Apuntar'};
A.txOk=d=>{const e=ejU(D.activo,d.u),l=leeSeries($('#txi').value,e.med);if(!l.length)return;suelta();cerrarHoja();
 for(const x of l){let n=-1;cambia(a=>{const y=ejU(a,d.u);n=y.s.findIndex(s=>!s.ok&&s.t!=='C');if(n<0){y.s.push(serieV());n=y.s.length-1}Object.assign(y.s[n],{...(x.k!=null?{k:x.k}:{}),...(x.r!=null?{r:x.r}:{}),rir:x.rir??y.s[n].rir})},false);A.hecha({u:d.u,n})}};

// ---------- un entreno entero escrito en notas ----------
const PVAC=new Set(['de','del','con','en','la','el','los','las','al','a','y','para','por','una','un','kg','kilos','series','serie','reps']);
const raices=t=>quita(t).replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/).filter(w=>w&&!PVAC.has(w)&&!/^\d+$/.test(w)).map(w=>w.length>4?w.replace(/(es|s)$/,''):w);
// nombres sueltos de gimnasio: lo que casi todo el mundo quiere decir
const APO=[[/^press( plano)?$/,'press pecho'],[/^press (de )?(maquina|pecho)$/,'press pecho maquina'],[/^press (de )?hombros?$/,'press militar'],[/^jalon(es)?$/,'jalon pecho'],[/pull ?over/,'pullover'],[/^(cinta|correr)$/,'correr cinta'],[/^(andar|caminar)$/,'caminar cinta'],[/^(bici|bicicleta)$/,'bicicleta estatica'],[/^fondos$/,'fondos paralelas pecho'],[/^(biceps|curl)$/,'curl biceps'],[/^triceps$/,'jalon triceps'],[/^(deadlift|dead lift)$/,'peso muerto barra'],[/^squats?$/,'sentadilla'],[/^bench( press)?$/,'press banca barra']];
const _rai=new Map(),raicesM=t=>{let r=_rai.get(t);if(!r)_rai.set(t,r=raices(t));return r};
function adivina(n){const t0=quita(n).replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ').trim(),q=raices(APO.find(([r])=>r.test(t0))?.[1]||n);if(!q.length)return null;const pl=new Set((planAct()?.dias||[]).flatMap(d=>d.items.map(i=>i.e))),us=indice(),SI={banca:'press',pecho:'pecho',jalon:'jalon'};let b=null,bs=0;
 for(const e of todos()){const x=new Set(raicesM(e.n+' '+(ecfg(e.id).alias||''))),en=new Set(raicesM(e.en||''));let h=0;for(const w of q){if(x.has(w))h+=1;else if([...x].some(z=>z.length>3&&w.length>3&&(z.startsWith(w)||w.startsWith(z))))h+=.75;else if(en.has(w))h+=.7}if(!h)continue;const s=h/q.length*2+h/Math.max(x.size,1)*.8+(pl.has(e.id)?.35:0)+(us.has(e.id)?.25:0)+(e.top?.3:0)-(tipo(e)!=='fuerza'?.3:0)-(q[0]==='press'&&x.has('inclinado')&&!q.includes('inclinado')?.5:0);if(h/q.length>=.5&&s>bs){bs=s;b=e.id}}
 return b}
function leeEntreno(txt){const r=[];let cur=null;for(let l of String(txt).split(/\n+/)){l=l.replace(/^[\s\-–—•·*]+/,'').replace(/^\d{1,2}[.)]\s+(?=\D)/,'').trim();if(!l)continue;const c=aCifras(' '+quita(l)+' '),m=c.search(/\d/);if(m<0){const e=adivina(l);cur=e?{n:l,e,s:[]}:null;if(cur)r.push(cur);continue}
  // el nombre llega hasta la primera cifra; si no hay letras antes, son series del ejercicio anterior
  const pal=c.slice(0,m).trim(),nom=raices(pal).length?l.slice(0,Math.max(1,l.search(/\d/)<0?l.length:l.search(/\d/))).replace(/[:,\s]+$/,''):'';let x=null;if(nom){const e=adivina(nom);x=cur={n:nom,e,s:[]};r.push(x)}else x=cur;if(!x)continue;const med=x.e?medida(exB(x.e)):'reps';x.s.push(...leeSeries(c.slice(nom?m:0),med))}
 return r.filter(x=>x.s.length)}
A.pegaE=()=>{const f=$('#pasF')?.value;ui.pgF=f||`${ymd(Date.now())}T${cfg().horaG}`;ui.pg=[];suelta();cerrarHoja();const c=abrir(()=>`${barra('Pegar un entreno')}<div class="in b stk"><label class="f">Cuándo<input type="datetime-local" id="pgF" value="${ui.pgF}" max="${ymd(Date.now())}T23:59"></label><label class="f">Un ejercicio por línea<textarea id="pgT" style="min-height:170px" data-i="pgT" autocapitalize="off" placeholder="Press en máquina 60x10, 60x9, 55x10&#10;Jalón al pecho 3x12 con 50&#10;Curl en polea 25x12, 12, 10"></textarea></label><div id="pgR"><p class="dim s">Pégalo desde Notas o díctalo con el micrófono del teclado. Reconozco los ejercicios y las series, y lo revisas antes de guardar.</p></div></div><div class="pie"><div class="in"><button class="bt p w" id="pgB" data-a="pgOk" disabled>Guardar entreno</button></div></div>`,{up:true});c.pinta=()=>{};$('#pgT').focus()};
const pintaPg=()=>{const l=ui.pg;$('#pgR').innerHTML=l.length?l.map((x,i)=>`<div class="li"><button class="gr" data-a="pgE" data-n="${i}" style="min-height:44px"><h3>${x.e?esc(ex(x.e).n):`¿${esc(x.n)}?`}</h3><span class="s dim">${x.s.map(s=>txtSer(s,x.e?medida(exB(x.e)):'reps')).join(' | ')}</span></button><span class="s" style="color:var(--accx);font-weight:650">${x.e?'Cambiar':'Elegir'}</span></div>`).join(''):'<p class="dim s">Escribe el ejercicio y sus series: «Remo en polea 50x10, 50x9».</p>';$('#pgB').disabled=!l.some(x=>x.e)};
IN.pgT=v=>{const fij=new Map(ui.pg.filter(x=>x.man).map(x=>[x.n,x.e]));ui.pg=leeEntreno(v).map(x=>fij.has(x.n)?{...x,e:fij.get(x.n),man:1}:x);pintaPg()};
A.pgE=d=>{const n=+d.n;elige('¿Qué ejercicio es?',([id])=>{Object.assign(ui.pg[n],{e:id,man:1});pintaPg()},true,{q:''})};
A.pgOk=()=>{const t=new Date($('#pgF').value).getTime();if(!t||t>Date.now()+6e4)return aviso('Esa fecha no vale');const ej=ui.pg.filter(x=>x.e).map(x=>{const i=nuevoItem(x.e);return{e:x.e,med:i.med,rmin:i.rmin,rmax:i.rmax,desc:i.desc,ss:false,nota:'',s:x.s.map(s=>({k:s.k??null,r:s.r??i.rmin,rir:s.rir??null,t:'N',ok:true}))}});if(!ej.length)return;const id=uid8(),m=seriesMus([{ej}],0),top=Object.entries(m).sort((a,b)=>b[1]-a[1])[0];
 alm.put('sesiones/'+id,{id,rid:null,plan:null,nombre:top?MUS[top[0]]:'Entreno',color:siguiente()?.color||0,ini:t,fin:t+estim({items:ej.map(e=>({...e,s:e.s.length}))})*6e4,nota:'',sens:0,prs:[],ej});suelta();cierraTodo();refresca();aviso(`Guardado: ${plural(ej.length,'ejercicio','ejercicios')}`);A.verSes({s:id,ed:1})};
