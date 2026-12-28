// Ajustes: cada fila es [clave, título, ayuda, tipo, valor de fábrica, opciones, visible si]
// tipos: sw interruptor · op opciones · rng deslizador · txt texto · ver enlace a Personalizar
const seg_=(...a)=>a.map(n=>[n,reloj(n)]);
const AJ={
aspecto:[
 ['modo','Modo','Claro, oscuro o el mismo que tu iPhone','op','auto',[['auto','Automático'],['claro','Claro'],['oscuro','Oscuro']]],
 ['fondoC','Fondo claro','','ver','blanco'],['fondoO','Fondo oscuro','','ver','goma'],['bgC','Color propio del fondo claro','','ver','#e9f2f0'],['bgO','Color propio del fondo oscuro','','ver','#15202b'],
 ['pal','Colores de los discos','Cinco colores, uno por día','ver','comp'],
 ['acento','Color de la app','El del día que toca, o siempre el mismo','ver','dia'],
 ['fTit','Letra de los títulos','','ver','archivo'],['fTxt','Letra del texto','','ver','archivo'],
 ['tam','Tamaño del texto','','op',100,[[90,'Pequeño'],[100,'Normal'],[110,'Grande'],[120,'Muy grande'],[135,'Enorme']]],
 ['esq','Esquinas','Forma de botones y fichas','op',1,[[0,'Rectas'],[.5,'Suaves'],[1,'Redondas'],[1.7,'Muy redondas']]],
 ['dens','Espacio entre elementos','','op',1,[[.7,'Compacto'],[1,'Normal'],[1.25,'Amplio']]],
 ['grosor','Trazo de los iconos','','op',2,[[1.5,'Fino'],[2,'Normal'],[2.7,'Grueso']]],
 ['discoE','Estilo del disco','','ver','competicion'],
 ['discoT','Texto grabado en el disco','','op','dia',[['dia','Nombre del día'],['nombre','Tu nombre'],['frase','Tu frase'],['nada','Nada']]],
 ['frase','Tu frase','Hasta 18 letras','txt','',18],
 ['heroE','Dibujo de la portada','','op','disco',[['disco','Disco'],['barra','Barra cargada'],['cuerpo','Músculos del día'],['limpio','Sin dibujo']]],
 ['heroT','Altura de la portada','','op','normal',[['compacto','Baja'],['normal','Normal'],['grande','Alta']]],
 ['mapaC','Colores del mapa muscular','Intensidad, o si llegas a tu objetivo de series','op','acento',[['acento','Intensidad'],['objetivo','Según objetivo']]],
 ['grafE','Estilo de las gráficas','','op','linea',[['linea','Línea'],['area','Área'],['puntos','Puntos'],['escalon','Escalón']]],
 ['miniE','Miniaturas de las listas','','op','foto',[['foto','Foto'],['musculo','Músculo'],['no','Ninguna']]],
 ['anim','Animaciones','','op','si',[['si','Todas'],['poco','Suaves'],['no','Ninguna']]],
 ['contraste','Contraste alto','Texto negro o blanco puro y líneas más marcadas','sw',false]],
inicio:[
 ['arranque','Pantalla de arranque','','op','si',[['si','Con la firma'],['no','Directa']]],
 ['saludo','Saludo en la portada','','sw',true],
 ['saludoT','Saludo propio','Si lo dejas vacío: «Hola» y tu nombre','txt','',30,c=>c.saludo],
 ['lupa','Lupa en la portada','Para buscar en toda la app','sw',true],
 ['navT','Nombres en el menú de abajo','','sw',true],
 ['tocaN','Ejercicios que enseña «Lo que toca»','','op',20,[[3,'3'],[5,'5'],[20,'Todos']]]],
entreno:[
 ['vista','Pantalla del entreno','Lista completa, o un ejercicio cada vez con botones grandes','op','lista',[['lista','Lista'],['foco','Foco']]],
 ['tecl','Teclado para apuntar','El propio tiene +/− y pasa solo a la casilla siguiente','op','app',[['app','De la app'],['sis','Del iPhone']]],
 ['pasoK','Salto de los botones + y −','En tu unidad de peso','op',2.5,[[.5,'0,5'],[1,'1'],[1.25,'1,25'],[2,'2'],[2.5,'2,5'],[5,'5']]],
 ['esf','Medir el esfuerzo','RIR: repeticiones que te guardas. RPE: esfuerzo sobre 10','op','rir',[['rir','RIR'],['rpe','RPE'],['no','No']]],
 ['colAnt','Columna de referencia','','op','ultima',[['ultima','Última vez'],['mejor','Mejor marca'],['no','Ocultar']]],
 ['col1rm','1RM de cada serie','Aparece al marcarla','sw',true],
 ['rellena','Al marcar una serie vacía, usar','','op','objetivo',[['objetivo','El objetivo'],['ultima','La última vez'],['nada','Nada']]],
 ['objT','Mensaje de objetivo','Qué peso y repeticiones buscar hoy','sw',true],
 ['ajMaq','Ajustes de la máquina a la vista','Asiento, respaldo, agarre…','sw',true],
 ['notaV','Notas a la vista','','sw',true],
 ['tempoV','Ritmo a la vista','Por ejemplo 3-1-1-0','sw',true],
 ['pliega','Plegar ejercicios terminados','','sw',true],
 ['siguiente','Ir solo a la siguiente serie','','sw',true],
 ['calG','Proponer calentar','Una sesión guiada de 5 minutos al empezar, según los músculos del día','sw',true],
 ['calAuto','Calentamiento automático','Añade series de aproximación al empezar','op','no',[['no','No'],['primero','Primer ejercicio'],['musculo','Primero de cada músculo'],['todos','Todos los básicos']]],
 ['calEsq','Calentamiento','','op','normal',[['corto','Corto: 2 series'],['normal','Normal: 3 series'],['largo','Largo: 4 series'],['fuerza','Fuerza: 5 series']]],
 ['checkin','Preguntar cómo llegas','Sueño, energía, agujetas y ánimo antes de empezar','sw',false],
 ['ajusteCk','Bajar pesos si llegas mal','Entre un 4 y un 8 %, según tus respuestas','sw',true,0,c=>c.checkin],
 ['prK','Récords que se avisan','','op','todo',[['1rm','1RM estimado'],['peso','Peso máximo'],['todo','Cualquiera']]],
 ['celebra','Lluvia de discos con cada récord','','sw',true],
 ['confFin','Confirmar si quedan series','','sw',true],
 ['despierta','No apagar la pantalla','Durante el entreno y los cronómetros','sw',true],
 ['cierre','Avisar de un entreno olvidado','Si llevas este tiempo sin apuntar nada','op',3,[[1,'1 h'],[2,'2 h'],[3,'3 h'],[6,'6 h'],[12,'12 h']]]],
descanso:[
 ['auto','Descanso automático','Arranca al marcar cada serie','sw',true],
 ['descG','Descanso en básicos','Para ejercicios nuevos con varias articulaciones','op',120,seg_(60,75,90,120,150,180,210,240,300)],
 ['desc','Descanso en aislamiento','Para ejercicios nuevos de un solo músculo','op',90,seg_(30,45,60,75,90,120,150,180,240)],
 ['descC','Tras una serie de calentamiento','','op',45,[[0,'Sin descanso'],...seg_(20,30,45,60,90)]],
 ['descD','Antes de una descendente','','op',0,[[0,'Sin descanso'],...seg_(5,10,15,20)]],
 ['descR','Antes de rest-pause, myo-reps o clúster','','op',15,seg_(5,10,15,20,25,30)],
 ['descX','Extra al cambiar de ejercicio','','op',0,[[0,'Nada'],...seg_(30,60,90,120)]],
 ['descI','Descanso inteligente','30 s más si llegaste al fallo; 30 s menos si te sobraron 4','sw',false],
 ['descV','Cómo se ve','','op','barra',[['barra','Barra abajo'],['grande','Pantalla completa']]],
 ['descP','Botones para sumar y restar','','op',15,[[10,'10 s'],[15,'15 s'],[30,'30 s']]],
 ['flash','Destello al terminar','La pantalla parpadea con el color del día','sw',true]],
sonido:[
 ['sonido','Sonido','','sw',true],
 ['son','Aviso de fin de descanso','','op','doble',[['doble','Pitido'],['campana','Campana'],['silbato','Silbato'],['gong','Gong'],['marimba','Marimba'],['disco','Disco al suelo'],['retro','Arcade'],['suave','Suave'],['sirena','Sirena'],['tambor','Tambor']],c=>c.sonido],
 ['vol','Volumen','','rng',80,[10,100,10,' %'],c=>c.sonido],
 ['cuenta','Cuenta atrás con tics','','op',3,[[0,'No'],[3,'3 s'],[5,'5 s'],[10,'10 s']],c=>c.sonido],
 ['mitad','Aviso a mitad de descanso','','sw',false,0,c=>c.sonido],
 ['sonS','Al marcar una serie','','op','no',[['no','Nada'],['clic','Clic'],['pop','Pop'],['disco','Disco']],c=>c.sonido],
 ['voz','Voz','Dice la siguiente serie al acabar el descanso','sw',false],
 ['vozQ','Qué dice','','op','todo',[['corto','Solo «vamos»'],['serie','Peso y repeticiones'],['todo','Ejercicio, peso y repeticiones']],c=>c.voz],
 ['vozV','Velocidad de la voz','','rng',1,[.7,1.5,.1,'×'],c=>c.voz],
 ['audioM','Con tu música puesta','Prueba cuál te va mejor en tu móvil','op','auto',[['auto','Mezclar'],['transient','Bajar la música un momento'],['playback','Sonar aunque esté en silencio']]],
 ['bloq','Sonar con el móvil bloqueado','En pruebas: puede pausar tu música','sw',false],
 ['vib','Vibración al tocar','Si tu móvil lo permite','sw',true]],
progresion:[
 ['prog','Cómo progresar','Se puede cambiar en cada ejercicio','op','doble',[['doble','Doble progresión'],['lineal','Lineal'],['rir','Por esfuerzo (RIR)'],['piramide','Pirámide inversa'],['ondulante','Ondulante'],['reps','Solo repeticiones'],['libre','Sin sugerencias']]],
 ['incB','Subida con barra','','op',2.5,[[1,'1 kg'],[1.25,'1,25 kg'],[2.5,'2,5 kg'],[5,'5 kg']]],
 ['incM','Subida con mancuernas','','op',2,[[1,'1 kg'],[2,'2 kg'],[2.5,'2,5 kg'],[4,'4 kg']]],
 ['incQ','Subida en máquina','','op',2.5,[[1.25,'1,25 kg'],[2.5,'2,5 kg'],[5,'5 kg'],[7,'7 kg'],[10,'10 kg']]],
 ['incP','Subida en polea','','op',2.5,[[1.25,'1,25 kg'],[2.5,'2,5 kg'],[5,'5 kg'],[7,'7 kg']]],
 ['incL','En pierna, subir el doble','Con barra y máquina','sw',true],
 ['cargaD','Bajada en semana de descarga','','op',15,[[5,'5 %'],[10,'10 %'],[15,'15 %'],[20,'20 %'],[30,'30 %']]],
 ['formula','Fórmula del 1RM','','op','epley',[['epley','Epley'],['brzycki','Brzycki'],['lombardi','Lombardi'],['mayhew','Mayhew'],['oconner','O’Conner'],['wathan','Wathan'],['media','Media de todas']]],
 ['repMax','Repeticiones que cuentan como máximo','Las series muy largas inflan el 1RM','op',15,[[10,'10'],[12,'12'],[15,'15'],[20,'20'],[30,'30']]],
 ['rirRm','Sumar el RIR al 1RM','80 × 8 con 2 en reserva cuenta como 10','sw',false],
 ['secF','Músculo secundario cuenta como','','op',.5,[[0,'Nada'],[.25,'Un cuarto'],[.5,'Media serie'],[1,'Serie entera']]],
 ['min','Mínimo de series por músculo y semana','','op',10,[4,6,8,10,12,14].map(n=>[n,n])],
 ['max','Máximo de series por músculo y semana','','op',20,[10,12,14,16,18,20,22,24,28].map(n=>[n,n])],
 ['recH','Horas para recuperar un músculo','','op',72,[[36,'36 h'],[48,'48 h'],[60,'60 h'],[72,'72 h'],[96,'96 h']]],
 ['calVol','El calentamiento suma volumen','','sw',false],
 ['autoV','Ajustar las series con lo que digas','Al terminar te pregunto por cada músculo: si fueron pocas o demasiadas, la próxima vez cambio una','sw',true],
 ['mancD','Contar las dos mancuernas','El volumen usa el doble de lo apuntado','sw',false],
 ['bwVol','Contar tu peso corporal','En dominadas, fondos, flexiones…','sw',false]],
gimnasio:[
 ['gymN','Nombre del gimnasio','','txt','',40],
 ['barra','Barra que usas','','op',20,[20,15,12.5,10,7.5,0].map(b=>[b,b?nf(b,1)+' kg':'Sin barra'])],
 ['prefEq','Preferencia al sugerir ejercicios','','op','maq',[['maq','Máquinas y poleas'],['mix','De todo'],['libre','Peso libre']]],
 ['usaEq','Ocultar material que no tienes','','sw',true],
 ['horaG','Hora habitual de entreno','Para el calendario','hora','13:00']],
biblioteca:[
 ['orden','Orden de la lista','','op','uso',[['uso','Los que más usas'],['nombre','Alfabético'],['musculo','Por músculo']]],
 ['nivelM','Ocultar ejercicios avanzados','','sw',false],
 ['enOrig','Nombre en inglés','Debajo del nombre, si existe','sw',false],
 ['autoF','Fotos en movimiento','','sw',true],
 ['velF','Velocidad de las fotos','','op',2.4,[[1.4,'Rápida'],[2.4,'Normal'],[4,'Lenta']],c=>c.autoF],
 ['video','Botón para buscar vídeos','Abre YouTube','sw',true]],
unidades:[
 ['uPeso','Peso','','op','kg',[['kg','Kilos'],['lb','Libras']]],
 ['uDist','Distancia','','op','km',[['km','Kilómetros'],['mi','Millas']]],
 ['uMed','Medidas','','op','cm',[['cm','Centímetros'],['in','Pulgadas']]],
 ['sem0','La semana empieza en','','op',1,[[1,'Lunes'],[0,'Domingo'],[6,'Sábado']]],
 ['hora','Hora','','op','24',[['24','24 h'],['12','12 h']]]],
salud:[
 ['tend','Suavizado del peso','Días que pesan en la tendencia','op',10,[[7,'7 días'],[10,'10 días'],[14,'14 días'],[21,'21 días']]],
 ['discreto','Modo discreto','Oculta tu peso y tus medidas hasta que lo toques','sw',false],
 ['comF','Resumen de comida','','op','anillos',[['anillos','Anillos'],['barras','Barras']]]],
acceso:[
 ['grande','Botones más grandes','','sw',false],
 ['zurdo','Modo zurdo','El botón de marcar pasa a la izquierda','sw',false]],
datos:[
 ['recCopia','Recordarme hacer una copia','','op',SOLO?14:30,[[0,'Nunca'],[14,'Cada 2 semanas'],[30,'Cada mes'],[90,'Cada 3 meses']]]]
};
const SECA=[['aspecto','Personalizar','Colores, letra, formas, disco y portada','pincel'],['inicio','Inicio y menú','Bloques, orden, menú y accesos rápidos','hoy'],['entreno','Durante el entreno','Pantalla, teclado, columnas y ayudas','peso'],['descanso','Descansos','Tiempos según la serie y cómo se ven','reloj'],['sonido','Sonido, voz y vibración','Qué suena, cuándo y cómo','sonido'],['progresion','Progresión y cálculos','Cuándo subir peso y cómo se mide todo','graf'],['gimnasio','Mi gimnasio','Barra, discos y material que tienes','disco'],['biblioteca','Ejercicios','Orden, fotos y nivel','plan'],['unidades','Unidades','Kilos o libras, semana y hora','regla'],['salud','Salud y comida','Peso, medidas y macros','corazon'],['acceso','Accesibilidad','Tamaño, contraste, zurdos','ojo'],['datos','Copias y datos','Guardar, restaurar, importar y borrar','caja']];
const AJI={};for(const s in AJ)AJ[s].forEach(x=>AJI[x[0]]={k:x[0],t:x[1],s:x[2],tipo:x[3],def:x[4],ex:x[5],si:x[6],sec:s});
const DEF=Object.fromEntries(Object.values(AJI).map(x=>[x.k,x.def]));
let _cf=null,_cr;
const cfg=()=>{const p=D.perfil?.cfg;if(_cf&&_cr===p)return _cf;const c={...DEF,...p};if(p&&p.rir===false&&p.esf===undefined)c.esf='no';_cr=p;return _cf=c};
const igualJ=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const cambiados=()=>Object.keys(perfil().cfg||{}).filter(k=>AJI[k]&&!igualJ(perfil().cfg[k],DEF[k])).length;
function ponCfg(o){const c={...perfil().cfg,...o};for(const k in c)if(AJI[k]&&k!=='rir'&&igualJ(c[k],DEF[k]))delete c[k];if('esf'in o)delete c.rir;guardaPerfil({cfg:c});aplicaTema()}
const leeV=(k,v)=>{const d=DEF[k];return typeof d==='number'?+v:typeof d==='boolean'?(v===true||v==='true'):String(v)};
const EFECTO={son:()=>toca(cfg().son),vol:()=>toca(cfg().son),sonS:()=>tocaS(),voz:()=>cfg().voz&&habla('Así sonará'),vozV:()=>habla('Así sonará'),vib:()=>vibra(20)};
A.cf=d=>{desbloqueaSonido();ponCfg({[d.k]:leeV(d.k,d.v)});EFECTO[d.k]?.();refresca()};
IN.cf=(v,d,el)=>{desbloqueaSonido();ponCfg({[d.k]:leeV(d.k,v)});EFECTO[d.k]?.();if(el.tagName==='SELECT')el.blur();if(el.type!=='text')refresca()};
let tRng;IN.cfR=(v,d,el)=>{el.closest('.aj').querySelector('output').textContent=nf(+v,1)+d.u;clearTimeout(tRng);tRng=setTimeout(()=>{desbloqueaSonido();ponCfg({[d.k]:+v});EFECTO[d.k]?.()},220)};
const inter=(on,at)=>`<input type="checkbox" switch class="sw" ${on?'checked':''} ${at}>`;
function ajFila(k,{sec=false}={}){
 const x=AJI[k],c=cfg(),v=c[k];if(x.si&&!x.si(c))return'';const id='cf-'+k,cs=sec?`<span class="s dim">${SECA.find(s=>s[0]===x.sec)[1]}</span>`:'',ay=x.s?`<small>${x.s}</small>`:'';
 if(x.tipo==='sw')return`<label class="aj"><span class="gr">${cs}<b>${x.t}</b>${ay}</span>${inter(v,`data-i="cf" data-on="change" data-k="${k}" id="${id}"`)}</label>`;
 if(x.tipo==='rng')return`<div class="aj col"><div class="row sp"><label for="${id}"><b>${x.t}</b>${ay}</label><output class="num">${nf(v,1)}${x.ex[3]}</output></div><input type="range" id="${id}" min="${x.ex[0]}" max="${x.ex[1]}" step="${x.ex[2]}" value="${v}" data-i="cfR" data-k="${k}" data-u="${x.ex[3]}"></div>`;
 if(x.tipo==='txt')return`<label class="aj col">${cs}<span><b>${x.t}</b>${ay}</span><input type="text" id="${id}" value="${esc(v)}" maxlength="${x.ex}" data-i="cf" data-on="change" data-k="${k}" autocomplete="off"></label>`;
 if(x.tipo==='hora')return`<label class="aj"><span class="gr"><b>${x.t}</b>${ay}</span><input type="time" id="${id}" value="${esc(v)}" data-i="cf" data-on="change" data-k="${k}" style="width:118px"></label>`;
 if(x.tipo==='ver')return fila('ajSec',x.t,x.s||'En Personalizar',{d:`data-k="aspecto"`});
 const corto=x.ex.length<=3&&sum(x.ex,o=>String(o[1]).length)<=30;
 return`<div class="aj col">${cs}<label ${corto?'':`for="${id}"`}><b>${x.t}</b>${ay}</label>${corto?`<div class="seg">${x.ex.map(([a,t])=>`<button class="${a===v?'on':''}" data-a="cf" data-k="${k}" data-v="${a}" aria-pressed="${a===v}">${t}</button>`).join('')}</div>`:`<select id="${id}" data-i="cf" data-on="change" data-k="${k}">${x.ex.map(([a,t])=>`<option value="${a}" ${a===v?'selected':''}>${t}</option>`).join('')}</select>`}</div>`}
const ajFilas=s=>AJ[s].map(x=>ajFila(x[0])).join('');

// ---------- páginas ----------
A.ajustes=()=>{ui.ajq='';abrir(()=>`${barra('Ajustes')}<div class="in b"><input type="search" id="ajq" value="${esc(ui.ajq)}" data-i="ajq" placeholder="Busca: descanso, libras, sonido…" aria-label="Buscar en ajustes" autocomplete="off"><div id="ajr" style="margin-top:8px">${ajRes()}</div></div>`)};
IN.ajq=v=>{ui.ajq=v;const e=$('#ajr');if(e)e.innerHTML=ajRes()};
const SIN={tecl:'numeros teclado',esf:'rir rpe reserva intensidad',uPeso:'libras kilos lb kg',pal:'color tema paleta',modo:'noche negro tema',tam:'fuente letra grande',descV:'temporizador',sonido:'silencio mudo pitido alarma descanso',son:'sonido pitido alarma timbre',bloq:'bloqueado pantalla apagada',zurdo:'izquierda mano',formula:'epley maximo',navT:'pestañas barra',despierta:'pantalla encendida bloqueo'};
function ajRes(){const q=quita(ui.ajq||'').split(/\s+/).filter(Boolean);
 if(!q.length)return SECA.map(([k,n,s,i])=>fila('ajSec',n,s,{i,d:`data-k="${k}"`})).join('')+`<p class="dim s" style="margin-top:18px">${plural(Object.keys(AJI).length,'ajuste','ajustes')}. ${cambiados()?`Has cambiado ${cambiados()}.`:'Todos como vienen de fábrica.'}</p>${cambiados()?'<button class="bt w o" style="margin-top:12px" data-a="ajCero">Volver a los valores de fábrica</button>':''}`;
 const r=Object.values(AJI).filter(x=>{const t=quita([x.t,x.s,SIN[x.k]||'',SECA.find(s=>s[0]===x.sec)[1],Array.isArray(x.ex)&&Array.isArray(x.ex[0])?x.ex.map(o=>o[1]).join(' '):''].join(' '));return q.every(w=>t.includes(w))});
 return r.map(x=>ajFila(x.k,{sec:true})).join('')||vacio('Ningún ajuste con esas palabras.')}
A.ajCero=()=>confirma('¿Volver a los valores de fábrica?','Cambia el aspecto y los ajustes. Tus entrenos, planes y bloques de inicio no se tocan.','Restablecer ajustes',()=>{const a=perfil().cfg;guardaPerfil({cfg:{}});aplicaTema();refresca();aviso('Ajustes restablecidos','Deshacer',()=>{guardaPerfil({cfg:a});aplicaTema();refresca()})});
A.ajSec=d=>{if(d.k==='aspecto')return A.personaliza();if(d.k==='datos')return A.datos();const[k,n]=SECA.find(s=>s[0]===d.k);
 abrir(()=>`${barra(n)}<div class="in b">${AJX[k]?.()||''}${ajFilas(k)}${AJ[k].some(x=>perfil().cfg&&x[0]in perfil().cfg)?`<button class="bt w o" style="margin-top:22px" data-a="ajSecCero" data-k="${k}">Restablecer esta sección</button>`:''}</div>`,{id:'aj-'+k})};
A.ajSecCero=d=>{const a=perfil().cfg,c={...a};AJ[d.k].forEach(x=>delete c[x[0]]);guardaPerfil({cfg:c});aplicaTema();refresca();aviso('Sección restablecida','Deshacer',()=>{guardaPerfil({cfg:a});aplicaTema();refresca()})};
// extras propios de algunas secciones
const AJX={
 inicio:()=>fila('edHome','Bloques de inicio','Elige qué ves en Hoy y en qué orden',{i:'hoy'})+fila('edNav','Menú de abajo',navK().map(k=>NAV[k][0]).join(', '),{i:'plan'})+fila('edAtajos','Accesos rápidos','Hasta 8 botones en Hoy',{i:'rayo'}),
 sonido:()=>`<button class="bt w" data-a="pruebaS" style="margin-bottom:8px">${ic('play')}Probar el aviso</button>`,
 progresion:()=>fila('edMus','Series por músculo','Un mínimo y un máximo para cada uno',{i:'meta'}),
 gimnasio:()=>fila('edPlacas','Discos que hay',placas().map(p=>nf(p[0],2)).join(', ')+' '+uP(),{i:'disco'})+fila('edEq','Material disponible',(perfil().eqNo||[]).length?`Sin ${(perfil().eqNo||[]).map(k=>EQ[k].toLowerCase()).join(', ')}`:'Todo disponible',{i:'peso'})
};
A.pruebaS=()=>{desbloqueaSonido();toca(cfg().son);vibra(30);if(cfg().voz)habla(cfg().vozQ==='corto'?'¡Vamos!':'Siguiente: press de banca, sesenta kilos por diez')};

// menú de abajo
A.edNav=()=>abrir(()=>{const n=navK(),o=Object.keys(NAV).filter(k=>!n.includes(k));return`${barra('Menú de abajo')}<div class="in b"><p class="dim">Entre 2 y 6 secciones. La primera es la que se abre al entrar. «Yo» siempre está, porque ahí viven los ajustes.</p><div id="lnav" style="margin-top:12px">${n.map(k=>`<div class="li" data-ord>${asa}<span class="icf">${ic(NAV[k][1])}</span><h3 class="gr">${NAV[k][0]}</h3>${k==='yo'?'<span class="s dim">Fija</span>':`<button class="ic" data-a="navQ" data-k="${k}" aria-label="Quitar ${NAV[k][0]}">${ic('cerrar')}</button>`}</div>`).join('')}</div>${o.length?`<h2 style="margin:26px 0 6px">Puedes añadir</h2>${o.map(k=>`<div class="li"><span class="icf">${ic(NAV[k][1])}</span><h3 class="gr">${NAV[k][0]}</h3><button class="ic" data-a="navM" data-k="${k}" ${n.length>=6?'disabled':''} aria-label="Añadir ${NAV[k][0]}">${ic('mas')}</button></div>`).join('')}`:''}<button class="bt w o" style="margin-top:20px" data-a="navCero">Volver al menú original</button></div>`},{post:el=>ordenable($('#lnav',el),(i,j)=>{guardaPerfil({nav:mueveA([...navK()],i,j)});refresca()})});
A.navQ=d=>{const n=navK().filter(k=>k!==d.k);if(n.length<2)return aviso('Deja al menos dos secciones');guardaPerfil({nav:n});if(ui.tab===d.k)ui.tab=n[0];refresca()};
A.navM=d=>{const n=[...navK()];n.splice(Math.max(1,n.length-1),0,d.k);guardaPerfil({nav:n});refresca()};
A.navCero=()=>{guardaPerfil({nav:null});if(!NAV0.includes(ui.tab))ui.tab='hoy';refresca()};

// series objetivo por músculo
A.edMus=()=>abrir(()=>{const o=perfil().objM||{};return`${barra('Series por músculo')}<div class="in b"><p class="dim">Por defecto, de ${cfg().min} a ${cfg().max} series a la semana. Cambia los músculos que quieras priorizar o mantener.</p><div style="margin-top:8px">${Object.keys(MUS).filter(m=>m!=='neck').map(m=>{const[a,b]=metaMus(m);return`<div class="aj"><span class="gr"><b>${MUS[m]}</b>${o[m]?`<button class="lk s" data-a="musCero" data-m="${m}">Restablecer</button>`:''}</span>${pasoN('mus',m+'-0',a,'mínimo de '+MUS[m],'sm')}<span class="dim">a</span>${pasoN('mus',m+'-1',b,'máximo de '+MUS[m],'sm')}</div>`}).join('')}</div></div>`});
const pasoN=(a,k,v,al,c='')=>`<span class="pn ${c}"><button data-a="${a}" data-k="${k}" data-v="-1" aria-label="Menos ${al}">−</button><b class="num">${v}</b><button data-a="${a}" data-k="${k}" data-v="1" aria-label="Más ${al}">+</button></span>`;
A.mus=d=>{const[m,i]=d.k.split('-'),r=[...metaMus(m)];r[i]=lim(r[i]+ +d.v,0,40);if(r[0]>r[1])r[1-i]=r[i];guardaPerfil({objM:{...perfil().objM,[m]:r}});refresca()};
A.musCero=d=>{const o={...perfil().objM};delete o[d.m];guardaPerfil({objM:o});refresca()};

// material y discos
const PZK=[[25,'#c8202f',1,30],[20,'#1f4fc4',1,26],[15,'#f3bd12',.89,23],[10,'#11773f',.72,20],[5,'#e6e8ec',.52,17],[2.5,'#c8202f',.42,13],[2,'#1f4fc4',.4,12],[1.25,'#a7adb7',.34,10],[1,'#11773f',.32,9],[.5,'#e6e8ec',.28,8],[.25,'#a7adb7',.24,7]];
const PZL=[[45,'#1f4fc4',1,28],[35,'#f3bd12',.92,24],[25,'#11773f',.8,21],[10,'#e6e8ec',.6,17],[5,'#c8202f',.46,14],[2.5,'#a7adb7',.36,11],[1.25,'#a7adb7',.3,9]];
const PZ0=[25,20,15,10,5,2.5,1.25];
const placas=()=>enLb()?PZL.filter(p=>!(perfil().placasLNo||[]).includes(p[0])):PZK.filter(p=>(perfil().placas||PZ0).includes(p[0]));
A.edPlacas=()=>abrir(()=>{const s=placas().map(p=>p[0]);return`${barra('Discos que hay')}<div class="in b"><p class="dim">La calculadora solo usará estos.</p>${(enLb()?PZL:PZK).map(p=>`<label class="aj"><span class="row gr"><span class="pz" style="background:${p[1]};height:${14+p[2]*34}px"></span><b>${nf(p[0],2)} ${uP()}</b></span>${inter(s.includes(p[0]),`data-i="placa" data-on="change" data-v="${p[0]}"`)}</label>`).join('')}</div>`});
IN.placa=(v,d)=>{const n=+d.v;if(enLb()){const s=new Set(perfil().placasLNo||[]);v?s.delete(n):s.add(n);guardaPerfil({placasLNo:[...s]})}else{const s=new Set(perfil().placas||PZ0);v?s.add(n):s.delete(n);guardaPerfil({placas:[...s]})}refresca()};
A.edEq=()=>abrir(()=>{const n=perfil().eqNo||[];return`${barra('Material disponible')}<div class="in b"><p class="dim">Lo que apagues no saldrá en la lista de ejercicios, en las alternativas ni en el generador.</p>${Object.entries(EQ).map(([k,t])=>`<label class="aj"><b class="gr">${t}</b>${inter(!n.includes(k),`data-i="eqD" data-on="change" data-k="${k}"`)}</label>`).join('')}</div>`});
IN.eqD=(v,d)=>{const s=new Set(perfil().eqNo||[]);v?s.delete(d.k):s.add(d.k);guardaPerfil({eqNo:[...s]});refresca()};
const disponible=e=>!cfg().usaEq||!(perfil().eqNo||[]).includes(e.q);
