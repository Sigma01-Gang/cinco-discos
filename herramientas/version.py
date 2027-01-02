#!/usr/bin/env python3
"""Prepara la app para publicarla: huellas de los archivos para que funcione sin conexión y permisos de la página.
Se ejecuta desde la carpeta de la app después de cambiar algo:  python3 herramientas/version.py"""
import hashlib,json,pathlib,re,base64,sys
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else pathlib.Path(__file__).resolve().parent.parent)
idx=R/'index.html'; h=idx.read_text(encoding='utf-8')
# solo se ejecutan los scripts de la app y los que van escritos en la página, por su huella
ins=[m for m in re.findall(r'<script>(.*?)</script>',h,re.S)]
hs=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()+"'" for x in ins)
NU=next(m[0] for p in sorted((R/'js').glob('*.js')) for m in[re.search(r'https://[a-z]{20}\.supabase\.co|http://localhost:54321',p.read_text(encoding='utf-8'))] if m)
csp=f"default-src 'self'; script-src 'self' {hs}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self'; connect-src 'self' {NU} {NU.replace('http','ws',1)} https://api.pwnedpasswords.com; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"
h=re.sub(r'(<meta http-equiv="Content-Security-Policy" content=")[^"]*(")',lambda m:m[1]+csp+m[2],h)
hu=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()[:16]
# la huella en la dirección evita que un navegador mezcle archivos viejos y nuevos
h=re.sub(r'((?:src|href)="((?:js|css)/[\w.-]+\.(?:js|css)))(?:\?v=\w+)?"',lambda m:f'{m[1]}?v={hu(R/m[2])[:8]}"',h); idx.write_text(h,encoding='utf-8')
L=['index.html','manifest.webmanifest']+sorted(str(p.relative_to(R)).replace('\\','/') for d in('js','css','datos','letras') for p in (R/d).rglob('*') if p.is_file() and p.suffix!='.txt')+['iconos/icono-180.png','iconos/icono-192.png']
L=[[x,hu(R/x)] for x in L]; v=hashlib.sha256(json.dumps(L).encode()).hexdigest()[:10]
sw=R/'sw.js'; t=sw.read_text(encoding='utf-8')
t=re.sub(r"const V='cd-[^']*',LISTA=.*?;\n",lambda m:f"const V='cd-{v}',LISTA={json.dumps(L,separators=(',',':'))};\n",t,count=1,flags=re.S); sw.write_text(t,encoding='utf-8')
print(f'Versión {v}: {len(L)} archivos, {sum((R/x[0]).stat().st_size for x in L)//1024} KB')
