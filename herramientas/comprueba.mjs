// Junta todos los scripts en el orden de index.html y comprueba que ninguno repite un nombre ni tiene errores
import {readFileSync,writeFileSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {tmpdir} from 'node:os';import {join} from 'node:path';
const d=process.argv[2]||'.',h=readFileSync(d+'/index.html','utf8'),l=[...h.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
const f=join(tmpdir(),'cinco-discos-junto.js');writeFileSync(f,l.map(x=>`\n//### ${x}\n`+readFileSync(d+'/'+x,'utf8')).join('\n;'));
execFileSync(process.execPath,['--check',f],{stdio:'inherit'});console.log(`${l.length} archivos sin errores ni nombres repetidos`);
