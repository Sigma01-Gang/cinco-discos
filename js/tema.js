// Aspecto: fondos, paletas, letras, formas y estilos completos. Genera las variables de color y comprueba el contraste.
const h2r=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const r2h=r=>'#'+r.map(x=>Math.round(lim(x,0,255)).toString(16).padStart(2,'0')).join('');
const mez=(a,b,t)=>{const x=h2r(a),y=h2r(b);return r2h(x.map((v,i)=>v+(y[i]-v)*t))};
const lumi=h=>{const c=h2r(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return.2126*c[0]+.7152*c[1]+.0722*c[2]};
const contra=(a,b)=>{const x=lumi(a),y=lumi(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const legible=(c,bg,ink,min)=>{for(let t=0;t<1;t+=.05){const x=mez(c,ink,t);if(contra(x,bg)>=min)return x}return ink};
const FC={blanco:['Blanco','#ffffff','#14161a'],tiza:['Tiza','#f6f6f3','#1b1b17'],acero:['Acero','#e6eaee','#10161d'],cielo:['Cielo','#e8f1fb','#0d1a2b'],arena:['Arena','#f1e9da','#2a2113'],salvia:['Salvia','#e8efe6','#14201a'],rosa:['Rosa palo','#fdeef1','#2b1118'],mio:['El tuyo']};
const FO={goma:['Goma','#1c1e22','#f3f4f6'],negro:['Negro puro','#000000','#f5f5f5'],grafito:['Grafito','#2b2e34','#f4f5f7'],noche:['Azul noche','#101a2c','#eef3fb'],bosque:['Bosque','#11211a','#ecf5ef'],vino:['Vino','#26121a','#fbeef2'],ciruela:['Ciruela','#1e1429','#f3ecfa'],cafe:['Café','#221a14','#f7efe6'],mio:['El tuyo']};
const PAL={comp:['Competición',['#c8202f','#1f4fc4','#f3bd12','#11773f','#d9dce1']],electrica:['Eléctrica',['#ff2d55','#0a5cff','#ffd60a','#00a884','#8e44ff']],oceano:['Océano',['#0b5d78','#1592a5','#7fd1c7','#f2b134','#e8563f']],tierra:['Tierra',['#9c3d24','#c9822b','#6b7a3a','#3f5a52','#d8c3a5']],neon:['Neón',['#ff3366','#00c8e6','#dfff00','#2bf58a','#b388ff']],pastel:['Pastel',['#f4a6b0','#a9c4f5','#f7dc92','#a8dcc0','#d8c6ee']],mono:['Grafito',['#2b2e35','#4a4f59','#6d7480','#9aa1ad','#cfd3da']],ocaso:['Atardecer',['#d7263d','#f46036','#ffb627','#7b2d8b','#2e294e']],vino:['Vino',['#6d1a36','#a4243b','#d8973c','#273e47','#d8c99b']],menta:['Menta',['#0f6b5c','#2fa084','#9adbc3','#f4c95d','#dd7373']],oro:['Oro',['#c9a227','#5c677d','#9b2226','#2a7f77','#e9e4d4']],lava:['Lava',['#c1121f','#e85d04','#ffba08','#6a040f','#f8961e']],hielo:['Hielo',['#0077b6','#0096c7','#90e0ef','#023e8a','#48cae4']],bosque:['Bosque',['#2d6a4f','#8a5a2b','#a3b18a','#344e41','#dda15e']],cafe:['Café',['#7f5539','#a4633a','#ddb892','#4a3428','#c98b5e']],arcade:['Arcade',['#f72585','#3a56e4','#ffbe0b','#06b98f','#8b2fd6']],apple:['Sistema',['#007aff','#ff3b30','#ff9500','#34c759','#af52de']],uva:['Uva',['#5a189a','#b5179e','#f4a261','#3c096c','#c8b6ff']],dalton:['Para daltonismo',['#d55e00','#0072b2','#f0e442','#009e73','#cc79a7']],mia:['La tuya']};
const FUE={archivo:['Archivo ancha','Archivo:wdth,wght@100..125,400..800','Archivo',800,125,1],archivoN:['Archivo','Archivo:wdth,wght@100..125,400..800','Archivo',800,100,1.06],barlow:['Barlow Condensed','Barlow+Condensed:wght@600;700;800','Barlow Condensed',800,100,1.26],oswald:['Oswald','Oswald:wght@500;600;700','Oswald',700,100,1.1],anton:['Anton','Anton','Anton',400,100,1.14],rubik:['Rubik','Rubik:wght@400;500;600;700;800','Rubik',800,100,1],nunito:['Nunito','Nunito:wght@400;500;600;700;800;900','Nunito',900,100,1.04],space:['Space Grotesk','Space+Grotesk:wght@400;500;600;700','Space Grotesk',700,100,1.04],sora:['Sora','Sora:wght@400;500;600;700;800','Sora',800,100,0.94],inter:['Inter','Inter:wght@400;500;600;700;800','Inter',800,100,1],atkinson:['Atkinson (muy legible)','Atkinson+Hyperlegible:wght@400;700','Atkinson Hyperlegible',700,100,1.04],sis:['La del iPhone',null,'-apple-system,BlinkMacSystemFont,system-ui',800,100,1]};
const FTXT=['archivo','inter','rubik','nunito','space','sora','atkinson','sis'];
const DISCOS={competicion:'Competición',goma:'Goma moteada',hierro:'Hierro clásico',cromo:'Acero cromado'};
const ESTILOS=[
 ['Competición',{}],
 ['Gimnasio de noche',{modo:'oscuro',fondoO:'negro',pal:'electrica',discoE:'goma',fTit:'barlow',heroE:'disco'}],
 ['Hierro viejo',{fondoC:'arena',fondoO:'cafe',pal:'tierra',discoE:'hierro',fTit:'oswald',esq:.5}],
 ['Cromo',{modo:'oscuro',fondoO:'grafito',pal:'mono',discoE:'cromo',fTit:'space',fTxt:'space',esq:0,grosor:1.5}],
 ['Océano',{fondoC:'cielo',fondoO:'noche',pal:'oceano',fTit:'sora',fTxt:'inter',esq:1.7,grafE:'area'}],
 ['Neón',{modo:'oscuro',fondoO:'ciruela',pal:'neon',discoE:'goma',fTit:'anton',esq:1.7,mapaC:'acento'}],
 ['Suave',{fondoC:'rosa',fondoO:'vino',pal:'pastel',fTit:'nunito',fTxt:'nunito',esq:1.7,dens:1.25}],
 ['Mínimo',{fondoO:'negro',pal:'mono',heroE:'limpio',heroT:'compacto',fTit:'inter',fTxt:'inter',esq:.5,grosor:1.5,dens:.7,miniE:'musculo'}],
 ['Negro y oro',{modo:'oscuro',fondoO:'negro',pal:'oro',discoE:'cromo',fTit:'oswald',esq:.5}],
 ['Lava',{modo:'oscuro',fondoO:'cafe',pal:'lava',discoE:'hierro',fTit:'anton',esq:.5}],
 ['Hielo',{fondoC:'cielo',fondoO:'noche',pal:'hielo',fTit:'space',fTxt:'inter',esq:.5,grafE:'area'}],
 ['Bosque',{fondoC:'salvia',fondoO:'bosque',pal:'bosque',fTit:'archivoN',fTxt:'rubik'}],
 ['Como tu iPhone',{pal:'apple',fondoO:'negro',fTit:'sis',fTxt:'sis',esq:1,grosor:1.5}],
 ['Sala de pesas',{fondoC:'acero',fondoO:'grafito',pal:'mono',discoE:'hierro',fTit:'barlow',esq:0,heroE:'barra'}],
 ['Arcade',{modo:'oscuro',fondoO:'noche',pal:'arcade',fTit:'space',fTxt:'space',esq:0,grafE:'escalon'}],
 ['Café',{fondoC:'arena',fondoO:'cafe',pal:'cafe',fTit:'sora',esq:1.7}],
 ['Atardecer',{fondoC:'rosa',fondoO:'ciruela',pal:'ocaso',fTit:'rubik',fTxt:'rubik',grafE:'area'}],
 ['Menta',{fondoC:'salvia',fondoO:'bosque',pal:'menta',fTit:'nunito',fTxt:'nunito',esq:1.7}],
 ['Viñedo',{fondoC:'tiza',fondoO:'vino',pal:'vino',discoE:'goma',fTit:'archivoN'}],
 ['Uva',{modo:'oscuro',fondoO:'ciruela',pal:'uva',fTit:'sora',fTxt:'inter',esq:1.7}],
 ['Titanio',{modo:'oscuro',fondoO:'grafito',pal:'hielo',discoE:'cromo',fTit:'inter',fTxt:'inter',esq:.5,grosor:1.5}],
 ['Cartel',{fondoC:'tiza',pal:'comp',fTit:'anton',heroT:'grande',esq:0,grosor:2.7}],
 ['Anatomía',{heroE:'cuerpo',miniE:'musculo',mapaC:'objetivo',fTit:'sora',fTxt:'inter'}],
 ['Ligero',{dens:.7,heroT:'compacto',tam:90,fTit:'archivoN',miniE:'no',anim:'poco'}],
 ['Alta visibilidad',{contraste:true,tam:120,fTit:'atkinson',fTxt:'atkinson',pal:'dalton',grande:true,grosor:2.7,anim:'poco'}]
];
const CLAVEA=[...AJ.aspecto.map(x=>x[0]),'grande'];
const visorOsc=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches};
const oscuro=()=>{const m=cfg().modo;return m==='oscuro'||m==='auto'&&visorOsc()};
const fondoDe=(o,c=cfg())=>{const k=o?c.fondoO:c.fondoC;if(k==='mio'){const b=o?c.bgO:c.bgC;return[b,lumi(b)>.35?'#14161a':'#f4f5f7']}const f=(o?FO:FC)[k]||(o?FO.goma:FC.blanco);return[f[1],f[2]]};
const paletaDe=(c=cfg())=>c.pal==='mia'?(perfil().palM||PAL.comp[1]):(PAL[c.pal]||PAL.comp)[1];
const _fu=new Set(['Archivo:wdth,wght@100..125,400..800']);
function cargaF(k){const f=FUE[k]?.[1];if(SOLO||!f||_fu.has(f))return;_fu.add(f);const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${f}&display=swap`;document.head.append(l)}
const famF=k=>k==='sis'?FUE.sis[2]+',sans-serif':`"${(FUE[k]||FUE.archivo)[2]}","Helvetica Neue",Arial,sans-serif`;
const coloresDe=(acc,bg,band,ink)=>{let a=acc;for(let t=0;contra(a,bg)<1.28&&t<.4;t+=.06)a=mez(acc,ink,t);const on=contra(a,'#ffffff')>=4?'#ffffff':contra(a,'#14161a')>=contra(a,'#ffffff')?'#14161a':'#ffffff';const [r,g,b]=h2r(acc),gris=Math.max(r,g,b)-Math.min(r,g,b)<34,x=legible(acc,band,ink,gris?8:4.5),flojo=gris&&contra(a,bg)<1.8;return[a,on,x,flojo?ink:a,flojo?bg:on]};
let _css='';
function aplicaTema(){
 const c=cfg(),[bg,i0]=fondoDe(oscuro()),osc=lumi(bg)<.2,ink=c.contraste?(osc?'#ffffff':'#000000'):i0,m=(t,u)=>mez(bg,ink,osc?u:t);
 const band=m(.055,.065),pal=paletaDe();CD=pal;const ft=FUE[c.fTit]||FUE.archivo;cargaF(c.fTit);cargaF(c.fTxt);
 const dim=c.contraste?m(.8,.85):legible(mez(ink,bg,.36),band,ink,4.6),ok=legible(osc?'#4cc98a':'#0f7a43',band,ink,4.5),bad=legible(osc?'#ff7a88':'#c01d33',band,ink,4.5),av=legible(osc?'#f0b429':'#a16207',band,ink,4.5);
 const css=`:root:root:root{color-scheme:${osc?'dark':'light'};--bg:${bg};--band:${band};--ink:${ink};--dim:${dim};--line:${c.contraste?m(.45,.5):m(.14,.17)};--mus:${m(.19,.27)};--sil:${m(.1,.13)};--ok:${ok};--bad:${bad};--av:${av};--rr:${c.esq};--dz:${c.dens};--ic:${c.grosor};--ft:${famF(c.fTit)};--ftw:${ft[3]};--fts:${ft[4]}%;--ftz:${ft[5]};--fx:${famF(c.fTxt)};--vf:${c.velF}s;font-size:${16*c.tam/100}px}`+pal.map((a,i)=>{const[x,o,t,b,bo]=coloresDe(a,bg,band,ink);return`:root:root:root .c${i}{--acc:${x};--on:${o};--accx:${t};--bp:${b};--bpo:${bo}}`}).join('');
 if(css!==_css){_css=css;let e=$('#tema');if(!e){e=document.createElement('style');e.id='tema';document.head.append(e)}e.textContent=css;try{localStorage.setItem('cd-tema',css)}catch{}}}
new MutationObserver(()=>{aplicaTema();if(D.perfil&&vivoApp)refresca()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',()=>{aplicaTema();if(D.perfil&&vivoApp)refresca()});

// ---------- página Personalizar ----------
const muestra=(k,v,on,fig,t)=>`<button class="mst ${on?'on':''}" data-a="cf" data-k="${k}" data-v="${v}" aria-pressed="${on}">${fig}<span>${t}</span></button>`;
const figF=(b,i)=>`<i class="fF" style="background:${b};color:${i}">Aa</i>`;
const figP=p=>`<i class="fP">${p.map(c=>`<b style="background:${c}"></b>`).join('')}</i>`;
const grupo=(t,h,s='')=>`<div class="gp"><h2>${t}</h2>${s?`<p class="dim s">${s}</p>`:''}${h}</div>`;
A.personaliza=()=>{const c=abrir(c=>{const f=cfg(),d=siguiente(),mios=perfil().estilos||[];
 return`${barra('Personalizar',`<button class="lk" style="padding:0 12px;margin:0" data-a="azar">Sorpréndeme</button>`)}
 <div class="prev c${colorHoy()}"><div class="in"><b class="h">${esc(d?.nombre||'Tu próximo día')}</b><span class="row" style="gap:8px;margin-top:10px"><i class="bt p">Empezar</i><i class="ch on">Pecho</i></span>${f.heroE==='limpio'?'':disco(txtDisco(d?.nombre||'Cinco Discos'))}</div></div>
 <div class="in b">
 ${grupo('Estilos listos',`<div class="chips al dos">${ESTILOS.map(([n,e],i)=>{const g={...DEF,...e},pl=paletaDe(g),[bg]=fondoDe(g.modo==='oscuro',g);return`<button class="est" data-a="estilo" data-n="${i}" style="background:${bg};color:${lumi(bg)>.35?'#14161a':'#fff'}"><span style="--acc:${pl[0]};--on:${contra(pl[0],'#ffffff')>=4?'#fff':'#14161a'}">${disco('',{estilo:g.discoE})}</span><b style="font-family:${esc(famF(g.fTit)).replace(/&quot;/g,'')}">${n}</b></button>`}).join('')}</div>${mios.length?`<h3 style="margin:16px 0 4px">Tus estilos</h3>${mios.map((e,i)=>`<div class="li"><button class="gr" data-a="miEstilo" data-n="${i}" style="min-height:44px"><h3>${esc(e.n)}</h3></button>${figP(paletaDe({...DEF,...e.c}))}<button class="ic" data-a="borraEstilo" data-n="${i}" aria-label="Eliminar ${esc(e.n)}">${ic('cerrar')}</button></div>`).join('')}`:''}<div class="row" style="margin-top:14px;flex-wrap:wrap;gap:4px 20px"><button class="lk" data-a="guardaEstilo">Guardar este aspecto</button><button class="lk" data-a="codEst">Compartir</button><button class="lk" data-a="pegaEst">Pegar uno</button></div>`)}
 ${grupo('Modo',ajFila('modo').replace(/<label.*?<\/label>/,''))}
 ${grupo('Fondo claro',`<div class="msts">${Object.entries(FC).map(([k,[t,b,i]])=>muestra('fondoC',k,f.fondoC===k,k==='mio'?figF(f.bgC,lumi(f.bgC)>.35?'#14161a':'#fff'):figF(b,i),t)).join('')}</div>${f.fondoC==='mio'?colorIn('bgC',f.bgC,'Color del fondo claro'):''}`)}
 ${grupo('Fondo oscuro',`<div class="msts">${Object.entries(FO).map(([k,[t,b,i]])=>muestra('fondoO',k,f.fondoO===k,k==='mio'?figF(f.bgO,lumi(f.bgO)>.35?'#14161a':'#fff'):figF(b,i),t)).join('')}</div>${f.fondoO==='mio'?colorIn('bgO',f.bgO,'Color del fondo oscuro'):''}`)}
 ${grupo('Colores de los discos',`<div class="msts an2">${Object.entries(PAL).map(([k,[t,p]])=>muestra('pal',k,f.pal===k,figP(k==='mia'?(perfil().palM||PAL.comp[1]):p),t)).join('')}</div>${f.pal==='mia'?`<div class="row" style="margin-top:14px;justify-content:space-between">${paletaDe().map((x,i)=>`<label class="pc"><input type="color" value="${x}" data-i="palM" data-on="change" data-n="${i}" aria-label="Color ${i+1}"></label>`).join('')}</div>`:''}`,'El contraste del texto se ajusta solo a cada color.')}
 ${grupo('Color de la app',`<div class="opc"><button class="ch ${f.acento==='dia'?'on':''}" data-a="cf" data-k="acento" data-v="dia">El del día que toca</button>${CD.map((x,i)=>`<button class="c${i}" data-a="cf" data-k="acento" data-v="${i}" aria-label="Color ${i+1}" aria-pressed="${f.acento===String(i)}" style="padding:4px;border-radius:50%;${f.acento===String(i)?'box-shadow:0 0 0 3px var(--ink)':''}"><span class="dot" style="display:block"></span></button>`).join('')}</div>`)}
 ${grupo('Disco',`<div class="msts">${Object.entries(DISCOS).map(([k,t])=>muestra('discoE',k,f.discoE===k,`<i class="fD">${disco('',{estilo:k})}</i>`,t)).join('')}</div><div style="margin-top:8px">${ajFila('discoT')}${f.discoT==='frase'?ajFila('frase'):''}</div>`)}
 ${grupo('Letra de los títulos',`<div class="msts an2">${Object.entries(FUE).map(([k,x])=>{cargaF(k);return muestra('fTit',k,f.fTit===k,`<i class="fL" style='font-family:${famF(k)};font-weight:${x[3]};font-stretch:${x[4]}%'>62,5 kg</i>`,x[0])}).join('')}</div>`)}
 ${grupo('Letra del texto',`<div class="msts an2">${FTXT.map(k=>muestra('fTxt',k,f.fTxt===k,`<i class="fL t" style='font-family:${famF(k)}'>Remo con barra</i>`,FUE[k][0])).join('')}</div>`)}
 ${grupo('Formas y detalles',['tam','esq','dens','grosor','heroE','heroT','grafE','miniE','mapaC','anim','contraste'].map(k=>ajFila(k)).join(''))}
 <button class="bt w o" style="margin-top:26px" data-a="ajSecCero" data-k="aspecto">Volver al aspecto original</button></div>`},{id:'look'})};
const colorIn=(k,v,t)=>`<label class="aj"><b class="gr">${t}</b><span class="pc"><input type="color" value="${v}" data-i="colF" data-on="change" data-k="${k}"></span></label>`;
IN.colF=(v,d)=>{ponCfg({[d.k]:v});suelta();refresca()};
IN.palM=(v,d)=>{const p=[...(perfil().palM||PAL.comp[1])];p[+d.n]=v;guardaPerfil({palM:p});aplicaTema();suelta();refresca()};
const ponEstilo=(e,n,p)=>{const a=perfil().cfg||{},pa=perfil().palM,c={...a};CLAVEA.forEach(k=>delete c[k]);Object.assign(c,e);guardaPerfil({cfg:c,...(p?{palM:p}:{})});aplicaTema();refresca();aviso(n,'Deshacer',()=>{guardaPerfil({cfg:a,...(p?{palM:pa||PAL.comp[1]}:{})});aplicaTema();refresca()})};
A.estilo=d=>{const[n,e]=ESTILOS[d.n];ponEstilo(e,`Estilo ${n}`)};
A.miEstilo=d=>{const e=perfil().estilos[d.n];ponEstilo(e.c,`Estilo ${e.n}`,e.p)};
A.borraEstilo=d=>{const e=perfil().estilos;guardaPerfil({estilos:e.filter((_,i)=>i!==+d.n)});refresca();aviso('Estilo eliminado','Deshacer',()=>{guardaPerfil({estilos:e});refresca()})};
A.guardaEstilo=()=>{hoja(`<h2>Guardar estilo</h2><label class="f">Nombre<input id="esn" maxlength="24" autocomplete="off" placeholder="Mi estilo"></label><button class="bt p w" style="margin-top:16px" data-a="guardaEst2">Guardar estilo</button>`)};
A.guardaEst2=()=>{const n=$('#esn').value.trim()||'Mi estilo',a=perfil().cfg||{},c={};CLAVEA.forEach(k=>{if(k in a)c[k]=a[k]});guardaPerfil({estilos:[...(perfil().estilos||[]),{n,c,p:c.pal==='mia'?perfil().palM:null}].slice(-20)});suelta();cerrar();aviso('Estilo guardado')};
A.azar=()=>{const r=o=>{const k=Object.keys(o).filter(x=>x!=='mio'&&x!=='mia');return k[Math.floor(Math.random()*k.length)]};ponEstilo({pal:r(PAL),fondoC:r(FC),fondoO:r(FO),fTit:r(FUE),discoE:r(DISCOS),esq:[0,.5,1,1.7][Math.floor(Math.random()*4)]},'Combinación nueva')};

// ---------- un estilo cabe en un código que se pega en cualquier otro móvil ----------
const estAct=()=>{const a=perfil().cfg||{},c={};CLAVEA.forEach(k=>{if(k in a)c[k]=a[k]});return{c,...(c.pal==='mia'?{p:perfil().palM}:{})}};
const HEX=/^#[0-9a-f]{6}$/i,valeEst=(k,v)=>{const x=AJI[k];if(!x)return false;const L={pal:PAL,fondoC:FC,fondoO:FO,fTit:FUE,discoE:DISCOS}[k];if(L)return Object.keys(L).includes(v);if(k==='fTxt')return FTXT.includes(v);if(k==='bgC'||k==='bgO')return HEX.test(v);if(k==='acento')return v==='dia'||/^[0-4]$/.test(v);if(x.tipo==='sw')return typeof v==='boolean';if(x.tipo==='txt')return typeof v==='string'&&v.length<=x.ex;return Array.isArray(x.ex)&&x.ex.some(o=>Array.isArray(o)&&o[0]===v)};
A.codEst=()=>{hoja(`<h2>Compartir tu estilo</h2><p class="dim s" style="margin-bottom:10px">Envía este código. Quien lo pegue en Personalizar tendrá el mismo aspecto.</p><textarea id="cod" readonly style="min-height:110px" aria-label="Código del estilo">ES1.${aB64(JSON.stringify(estAct()))}</textarea><button class="bt p w" style="margin-top:12px" data-a="copiaCod">Copiar código</button>`).pinta=()=>{}};
A.pegaEst=()=>{hoja(`<h2>Pegar un estilo</h2><textarea id="esi" placeholder="ES1…" style="min-height:110px" aria-label="Código del estilo"></textarea><button class="bt p w" style="margin-top:12px" data-a="pegaEst2">Usar este estilo</button>`).pinta=()=>{}};
A.pegaEst2=()=>{try{const o=JSON.parse(deB64($('#esi').value.match(/ES1\.([\w-]+)/)[1])),c={};for(const k of CLAVEA)if(o.c&&k in o.c&&valeEst(k,o.c[k]))c[k]=o.c[k];const p=Array.isArray(o.p)&&o.p.length===5&&o.p.every(x=>HEX.test(x))?o.p:null;if(c.pal==='mia'&&!p)delete c.pal;suelta();cerrarHoja();ponEstilo(c,'Estilo puesto',c.pal==='mia'?p:null)}catch{aviso('Ese código no es de un estilo')}};
