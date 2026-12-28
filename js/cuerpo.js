// Mapa muscular: media figura por vista, reflejada con <use>-like transform.
const SIL='M100 50L90 53 88 66C78 72 62 72 53 83 45 94 44 108 43 122 40 138 35 152 32 168 29 184 24 200 21 214L15 233C14 243 22 248 27 240L35 220C43 204 51 186 55 168 58 156 61 146 63 138L66 164C67 182 60 198 58 216 55 240 57 264 63 290 60 312 63 334 69 362L69 380C64 388 58 395 63 399L84 399C89 393 87 381 87 366 92 340 94 318 91 298 95 270 99 250 100 226Z';
const FRENTE={neck:['M99 54L92 56 91 67 99 73Z'],traps:['M89 66C83 70 75 73 69 76L88 78 96 75Z'],
shoulders:['M66 77C54 79 46 91 46 107 48 115 54 114 58 108 61 98 66 90 75 82 74 78 70 76 66 77Z'],
chest:['M98 80L80 80C70 87 63 98 62 110 67 123 83 127 98 120Z'],
biceps:['M58 113C50 115 45 125 44 139 44 149 50 152 54 146 59 136 62 124 58 113Z'],
forearms:['M51 155C45 150 40 155 37 167 33 183 28 198 25 212L32 215C40 200 49 182 52 167Z'],
abdominals:['M98 124C92 127 86 128 83 131L83 145 98 145Z','M98 148L83 148 83 163 98 163Z','M98 166L83 166 84 182C87 196 92 206 98 212Z','M79 129C73 127 68 124 65 122L68 150 69 177C72 185 77 190 81 192L80 160Z'],
abductors:['M68 184C63 194 60 205 60 214L67 199 77 194Z'],
adductors:['M98 217C93 215 89 211 86 212 86 236 90 258 96 274 98 254 99 236 98 217Z'],
quadriceps:['M82 203C75 197 69 197 66 204 58 226 58 256 65 282 69 290 74 288 76 280 80 256 83 230 82 203Z','M84 226C84 250 80 268 79 284 82 291 88 289 90 282 92 264 88 246 84 226Z'],
calves:['M69 304C64 320 67 342 73 362L82 362C88 342 90 322 87 304 81 299 74 299 69 304Z']};
const ESPALDA={neck:['M99 52L92 54 90 64 99 66Z'],
traps:['M99 69L89 67C81 72 74 74 69 76L85 88 92 112 99 134Z'],
shoulders:['M66 77C54 79 46 91 46 107 49 114 55 112 60 104L81 90Z'],
'middle back':['M82 91L64 105 66 115 84 122 96 131 90 113Z'],
lats:['M65 118L68 146C73 160 82 169 95 173L98 137 84 125Z'],
'lower back':['M98 177L93 176C84 173 76 168 70 160L69 183C78 183 90 187 98 196Z'],
triceps:['M58 111C50 114 45 126 44 140 45 150 52 151 55 143 60 131 62 120 58 111Z'],
forearms:['M51 155C45 150 40 155 37 167 33 183 28 198 25 212L32 215C40 200 49 182 52 167Z'],
abductors:['M67 187C61 196 58 208 59 220L64 212C64 202 67 194 73 189Z'],
glutes:['M98 201C90 192 82 190 75 191 67 198 65 212 67 226 78 235 92 232 98 224Z'],
hamstrings:['M66 232C60 252 61 272 67 290L78 288C80 268 82 252 81 237 76 237 70 235 66 232Z','M84 237C85 254 83 272 81 288L89 290C95 270 98 250 97 230 93 234 88 236 84 237Z'],
calves:['M68 298C62 314 64 334 71 350L77 346C79 330 79 312 78 296Z','M81 296C82 312 82 330 81 346L85 349C92 332 93 312 89 298Z']};
// niv: {musculo: 0..1}; tap: acción al tocar
function cuerpo(niv,{tap='',sel='',lado='ambos',color=null}={}){
 const fig=(P,x,nombre)=>{
  const mitad=Object.entries(P).map(([m,ps])=>{
   const v=Math.max(0,Math.min(1,niv[m]||0));
   return `<g class="mu${sel===m?' sel':''}${color&&color[m]?' fijo':''}" ${tap?`data-a="${tap}" data-m="${m}"`:''} style="--v:${Math.round(v*100)}%${color&&color[m]?`;--c:${color[m]}`:''}"><title>${MUS[m]}</title>${ps.map(d=>`<path d="${d}"/>`).join('')}</g>`}).join('');
  const h=`<path class="sil" d="${SIL}"/>${mitad}`;
  return `<g transform="translate(${x})"><ellipse class="sil" cx="100" cy="29" rx="16.5" ry="21"/><g>${h}</g><g transform="matrix(-1 0 0 1 200 0)">${h}</g><text x="100" y="418">${nombre}</text></g>`};
 const w=lado==='ambos'?370:190;
 return `<svg class="cuerpo" viewBox="5 4 ${w} 420" role="img" aria-label="Mapa muscular">${lado!=='espalda'?fig(FRENTE,0,'Frente'):''}${lado!=='frente'?fig(ESPALDA,lado==='espalda'?0:180,'Espalda'):''}</svg>`}
