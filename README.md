# Cinco Discos

App de gimnasio en español. Desarrollada por **J.J**.

**Ábrela aquí:** https://sigma01-gang.github.io/cinco-discos/

Rutinas y planes, 1.185 ejercicios (873 con foto), entreno en vivo, series que se ajustan solas, sesiones guiadas para calentar y estirar, comida con 364 alimentos, hábitos, medidas, progreso, un entrenador que responde con tus datos y gente con la que entrenar.

- Es gratis y no pide correo, teléfono ni cuenta de nada.
- Tus entrenos, tu comida y tus fotos se guardan solo en tu móvil.
- Funciona sin conexión.

## Instalarla en el iPhone

1. Abre la dirección en Safari.
2. Toca **Compartir** (está en el menú de la página o abajo, según tu versión).
3. Toca **Añadir a pantalla de inicio**, deja activado **Abrir como app web** y toca **Añadir**.

En Android, abre el menú de Chrome y toca **Instalar aplicación**.

Hazlo antes de empezar a usarla: en el iPhone, el icono instalado guarda sus datos aparte de los de la página. Si cambias de móvil, haz una copia en Yo > Copias y datos y restáurala en el nuevo. La cuenta de Gente tiene su propia copia, con contraseña, en Gente > Mi cuenta.

## Gente

- **Quedar para entrenar.** Haces una ficha con tu pueblo o ciudad, tus ratos libres, tu nivel y tu objetivo, y vas pasando las de otra gente. Solo si los dos decís que sí se abre el chat. Es para mayores de 18.
- **Chats y grupos.** Mensajes, quedadas con día y hora, y rutinas que se guardan con un toque.
- **Clasificaciones y retos.** Por kilos en cada ejercicio, por peso corporal, por semana, por mes o por constancia. Cada uno decide qué enseña. Los datos son los que apunta cada uno: nadie los comprueba.

### Qué se cifra y qué no

| Qué | Quién lo ve |
| --- | --- |
| Mensajes, rutinas, quedadas, retos y clasificaciones | Solo quien está en ese chat o grupo |
| La ficha para quedar, si la publicas | Cualquiera |
| A qué clave va cada sobre, cuándo pasa, cuánto ocupa y la dirección IP | Los servidores |
| Entrenos, comida, peso, fotos y la clave de tu cuenta | Nadie: se quedan en el móvil |

Los mensajes van cifrados de extremo a extremo con el protocolo abierto [Nostr](https://github.com/nostr-protocol/nips) (NIP-44 y NIP-59). Pasan por varios servidores públicos a la vez, para que no dependa de ninguno, y caducan a los 60 días. Un grupo es una clave que comparten sus miembros; al echar a alguien se cambia.

Lo que no hace: avisar con la app cerrada, comprobar quién es cada persona ni su edad, y recuperar una cuenta si se pierde el móvil sin copia.

## Llevar la app

`red.json` manda en la parte de Gente sin tocar el código. Los cambios llegan a cada persona la próxima vez que abra la app:

- `servidores`: por dónde pasan los mensajes. Deja al menos tres.
- `moderador`: la clave pública de quien recibe las denuncias. La copias en Gente > Mi cuenta > Servidores > Copiar mi clave pública. Las denuncias llegan cifradas a Gente > Mi cuenta > Denuncias.
- `bloqueados`: claves públicas de personas que dejan de aparecer en Quedar y de poder escribir a los demás.

Mientras `moderador` esté vacío, denunciar a alguien solo lo bloquea para quien denuncia.

### Un servidor propio (opcional)

No hace falta. Si un día quieres uno, está en `servidor/` y necesita Node 20 o posterior:

```
cd servidor
npm install
npm start
```

Escucha en el puerto 7447 (`PORT=8080 npm start` para otro) y guarda los sobres en `datos/`. Con `SOLO_DESTINATARIO=1` solo entrega cada sobre a quien demuestra que es suyo. Tiene que estar detrás de HTTPS; después añade su dirección `wss://` a `red.json`.

## Cambiar algo

No hay que compilar nada: lo que ves en la rama `main` es lo que se ejecuta. Edita un archivo, también desde la web de GitHub, y guarda el cambio en `main`. En uno o dos minutos se comprueba, se le pone versión y se publica solo; quien tenga la app verá «Hay una versión nueva». Si algo está mal escrito no se publica, y sigue en marcha la versión anterior: lo verás en la pestaña **Actions**.

| Carpeta | Qué hay |
| --- | --- |
| `index.html` | La página y el orden en el que se cargan los archivos |
| `js/` | El código, un archivo por parte de la app |
| `css/` | El aspecto: `app.css` y `gente.css` |
| `datos/` | Los ejercicios, los alimentos y los pueblos |
| `img/` | Las fotos de los ejercicios, varias por imagen |
| `letras/` | Los tipos de letra |
| `red.json` | Servidores, moderación y bloqueos de Gente |
| `servidor/` | El servidor propio, por si lo quieres |
| `sw.js` | Lo que hace que se abra sin conexión |
| `.github/workflows/publicar.yml` | Lo que publica cada cambio. La rama `gh-pages` la escribe él: no la toques |

Para probarla antes en tu ordenador:

```
node herramientas/comprueba.mjs
python3 herramientas/version.py
python3 -m http.server 8000
```

y abre `http://localhost:8000`.

### Dónde está cada cosa

- `js/base.js`: navegación, consultas sobre los datos y gráficas.
- `js/almacen.js` y `js/solo.js`: cómo se guarda todo en el móvil.
- `js/entreno.js` y `js/progresion.js`: el entreno en vivo y qué peso toca.
- `js/planes.js`, `js/rutinas.js` y `js/generador.js`: plantillas, planes y el generador.
- `js/entrenador.js`: las respuestas del entrenador.
- `js/alimentos.js` y `js/leecomida.js`: la comida.
- `js/tema.js`: colores, letras y estilos.
- `js/red.js`: la conexión, los sobres cifrados y el buzón.
- `js/gente.js`, `js/quedar.js`, `js/grupos.js` y `js/cuenta.js`: amigos y chats, fichas, grupos y retos, y tu cuenta.

### Añadir una función

1. Crea `js/lo-que-sea.js` y añádelo a `index.html` antes de `js/inicio.js`.
2. Define la pantalla y la acción que la abre:

```js
A.miPantalla = () => abrir(() => `${barra('Mi pantalla')}<div class="in b"><p>Hola</p></div>`);
```

3. Enlázala desde donde quieras:

| Para que salga en | Haz esto |
| --- | --- |
| Cualquier lista | `fila('miPantalla', 'Título', 'Detalle', {i: 'disco'})` |
| El buscador de la app | `PAG.push(['Título', 'miPantalla', 'disco', 'palabras para encontrarla'])` |
| El menú de abajo | `NAV.mia = ['Mía', 'disco']; NAV0.push('mia'); V.mia = () => '...'` |
| La pantalla Hoy | `BL.mio = ['Mi bloque', 'Qué enseña', () => '...', 1]` |
| El resumen de un entreno o el menú de un plan | `EXT.resumen` y `EXT.plan` |
| Las respuestas del entrenador | `SAB.unshift([/expresión/, 'Respuesta', [['miPantalla', 'Abrir']]])` |

4. Para que un mensaje nuevo viaje cifrado entre móviles, mándalo con `manda(chat, {t: 'miTipo', ...})` y recíbelo con `HAN.miTipo = (x, datos, grupo) => {...}`. Lo que llega viene de otro móvil: compruébalo antes de guardarlo, con `txtL` y `numL`, y escríbelo siempre con `esc()`.

## Créditos

- Fotos y base original de ejercicios: [free-exercise-db](https://github.com/yuhonas/free-exercise-db), de dominio público.
- Pueblos y ciudades: [GeoNames](https://www.geonames.org), licencia CC BY 4.0.
- Cifrado: [nostr-tools](https://github.com/nbd-wtf/nostr-tools) y [noble](https://paulmillr.com/noble/). Códigos: qrcode-generator y [jsQR](https://github.com/cozmo/jsQR). Sus licencias están en `js/LICENCIAS.txt`.
- Tipos de letra: licencia SIL Open Font License, en `letras/LICENCIAS.txt`.

La app orienta, no sustituye a un médico, un fisioterapeuta ni un dietista.
