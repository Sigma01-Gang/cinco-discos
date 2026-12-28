// Arranque y bienvenida
const LUG={gym:['En el gimnasio',null],casa:['En casa',['En casa','Calistenia','Movilidad']],mix:['Un poco de todo',null]};
const nv={nombre:'',meta:'volumen',dias:4,niv:'m',lug:'gym',pl:null};
const recom=()=>{const o={fuerza:'Fuerza',salud:'General'}[nv.meta]||'Hipertrofia',L=LUG[nv.lug][1];return PLANT.map((t,i)=>[Math.abs(t.dias-nv.dias)*2.200+(t.k===o?0:1.500)+(t.niv===nv.niv?0:1.200)+(L?(L.includes(t.k)?0:9):(['En casa','Calistenia','Movilidad','Exprés','Cardio','Especialización'].includes(t.k)?4:0)),i]).sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x[1])};
function bienvenida(){if(capas.some(c=>c.id==='hola'))return;cierraTodo();ui.tab='hoy';pinta();
 abrir(()=>{const r=recom();if(!r.includes(nv.pl)&&nv.pl!=='g')nv.pl=r[0];const g=(k,o)=>chips('nv',k,o,nv[k]);
 return`<section class="hero c0"><div class="in" style="min-height:290px"><h1>Cinco Discos</h1>${disco('Entrena apunta sube',{estilo:'competicion'})}<div class="met"><span style="max-width:13em">Tus rutinas, cada serie y tu progreso.</span><span style="font-weight:500">Desarrollada por ${AUTOR}</span></div></div></section><div class="in b stk" style="gap:26px"><label class="f">¿Cómo te llamas?<input id="nvn" value="${esc(nv.nombre)}" data-i="nvn" maxlength="40" autocomplete="given-name"></label><div><h2 style="margin-bottom:12px">Tu objetivo</h2>${g('meta',Object.entries(META))}</div><div><h2 style="margin-bottom:12px">Días por semana</h2>${g('dias',[2,3,4,5,6].map(n=>[n,n]))}</div><div><h2 style="margin-bottom:12px">Experiencia</h2>${g('niv',Object.entries(NIV))}</div><div><h2 style="margin-bottom:12px">Dónde entrenas</h2>${g('lug',Object.entries(LUG).map(([k,x])=>[k,x[0]]))}</div><div><h2 style="margin-bottom:4px">Plan recomendado</h2>${r.map(i=>`<button class="li" data-a="nv" data-k="pl" data-v="${i}"><span class="gr"><h3>${PLANT[i].n}</h3><span class="s dim">${PLANT[i].d}</span></span>${nv.pl===i?`<span style="color:var(--accx)">${ic('ok')}</span>`:''}</button>`).join('')}<button class="li" data-a="nv" data-k="pl" data-v="g"><span class="gr"><h3>Uno a medida</h3><span class="s dim">La app lo monta con tus respuestas</span></span>${nv.pl==='g'?`<span style="color:var(--accx)">${ic('ok')}</span>`:''}</button></div></div><div class="pie"><div class="in"><button class="bt p w" data-a="nvok">Empezar con este plan</button></div></div>`},{up:true,color:0,id:'hola'})}
IN.nvn=v=>nv.nombre=v;A.nv=d=>{const n=['dias','pl'].includes(d.k)&&d.v!=='g';nv[d.k]=n?+d.v:d.v;if(d.k!=='pl')nv.pl=null;suelta();capas.at(-1).pinta()};
A.nvok=()=>{const p=nv.pl==='g'?hazPlan({dias:nv.dias,min:60,meta:nv.meta==='fuerza'?'fuerza':'hiper',niv:nv.niv,eq:nv.lug==='casa'?'manc':'todo',spl:0,prio:[],rep:false,ss:false,n:Math.floor(Math.random()*1e6)}):dePlantilla(PLANT[nv.pl]);alm.put('planes/'+p.id,p);alm.put('perfil',{nombre:nv.nombre.trim(),meta:nv.meta,dias:nv.dias,niv:nv.niv,plan:p.id,favs:[],cfg:{},ver:VER,creado:Date.now()});suelta();cierraTodo();refresca();arriba()};
const listo=()=>{if(!vivoApp)return;if(D.perfil){finArr();return alm.leido&&quizaNov()}if(alm.leido){if(typeof instalaP!=='function'||!instalaP())bienvenida();finArr()}else if(alm.estado==='sinred'&&!capas.length){finArr();$('#v').innerHTML='<div class="top in"><h1>Cinco Discos</h1><p style="margin-top:12px">Todavía no podemos cargar tus entrenos. Comprueba la conexión: en cuanto vuelva, aparecerán solos.</p></div>'}};
alm.on(t=>{if(!vivoApp)return;const s=$('#estado');if(s)s.textContent=EST[alm.estado];if(t==='datos'&&D.perfil){aplicaTema();const h=capas.findIndex(c=>c.id==='hola');if(h>=0)capas.splice(h,1)[0].el.remove();const e=capaE();if(!D.activo&&e){cierraTeclado();capas.splice(capas.indexOf(e),1);e.el.remove()}if(!pensando)refresca()}if(t==='listo')listo()});
aplicaTema();
(async()=>{
 const hot=window.claude?.hot;let prev=hot?.data||{};
 try{const r=await fetch('datos/ejercicios.json');if(!r.ok)throw 0;CAT=await r.json()}catch{$('#carga').textContent='No se ha podido cargar la biblioteca de ejercicios. Cierra y vuelve a abrir.';return}
 CAT.forEach(e=>EJ.set(e.id,e));vivoApp=true;
 const h=location.hash.slice(1),n=navK();ui.tab=n.includes(h)?h:n.includes(prev.tab)?prev.tab:n[0];
 hot?.snapshot?.(()=>({tab:ui.tab}));
 if(D.perfil){pinta();olvidado();finArr()}
 if(desc)tic();
 addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(navK().includes(h)&&h!==ui.tab&&!capas.length)ir(h)});
 let aw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==aw){aw=innerWidth;if(D.perfil)refresca()}});
 await alm.conectar();
 if(D.perfil&&!$('#nav').children.length)pinta();
 listo();
 const C=motor();if(C?.use){C.use('sample').then(async s=>{if(!s)return;ia=s;const l=await s.limits().catch(()=>null);iaFoto=!!l?.images;iaTools=!!l?.tools;if(D.perfil&&!capas.some(c=>c.id==='entreno'))refresca()}).catch(()=>{});C.use('downloads').then(s=>bajar=s).catch(()=>{})}
})();
