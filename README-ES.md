<div align="center">
  <img src=".github/logo.svg" alt="Jay" width="96">
  <h1>Jay</h1>
  <p><strong>Todos tus enlaces bajo un ala.</strong></p>
  <p>Una extensión de Chrome que copia los enlaces de todas tus pestañas, abre muchos a la vez y guarda extensiones en ZIP o CRX. Sin cuenta ni analítica.</p>

  <p>
    <a href="https://github.com/eyvercc/jay/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/jay?style=flat-square&color=1f55e6" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plataformas">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/jay?style=flat-square&color=333" alt="Licencia: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/jay/es/">Web</a> ·
    <a href="https://github.com/eyvercc/jay/releases/latest/download/jay.zip">Descargar</a> ·
    <a href="https://eyver.top/p/jay/">Ver el video</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="#compilar-desde-el-código">Compilar desde el código</a> ·
    <a href="https://github.com/eyvercc/jay/issues">Incidencias</a>
  </p>

  <p><sub><a href="README.md">English</a> · Español · <a href="README-ZH.md">中文</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-es.webp" alt="Jay, una extensión de Chrome: todos tus enlaces bajo un ala" width="100%">
</p>

## Por qué Jay

Copiar los enlaces de tus pestañas, abrir una lista de ellos y mirar dentro de una extensión pedía tres extensiones distintas. Jay hace los tres trabajos en una, con un pájaro que los actúa.

| | Jay | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copiar los enlaces de tus pestañas | **De esta ventana o de todas** | No | De esta ventana | No |
| Copiar en Markdown, con títulos | **Sí** | No | No | No |
| Abrir muchos enlaces a la vez | **Sí** | Sí | No | No |
| Cargar la pestaña solo al mirarla | **Sí** | Sí | No | No |
| Guardar una extensión en ZIP o CRX | **Sí** | No | No | Sí |
| Convertir un archivo `.crx` en ZIP | **Sí** | No | No | Sí |
| Elegir un grupo de pestañas que ya existe | No | **Sí** | No | No |
| Versión para Firefox | No | **Sí** | No | **Sí** |
| Se instala y actualiza desde una tienda | No | **Sí** | **Sí** | **Sí** |

<sub>Comprobado el 28 de diciembre de 2026 en el código de las versiones 1.7.5, 2.0 y 1.5.9 para Chrome. Si usas Firefox o solo necesitas uno de los trabajos, las originales lo hacen bien.</sub>

## Contenido

- [Por qué Jay](#por-qué-jay)
- [Funciones](#funciones)
- [Capturas](#capturas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Compilar desde el código](#compilar-desde-el-código)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Historial de estrellas](#historial-de-estrellas)

## Funciones

**Recoger: copiar enlaces**
- **Todas las pestañas en un clic:** los enlaces de esta ventana o de todas.
- **Simples o en Markdown:** un enlace por línea, o una lista con el título de cada página.
- **Sin repetidos:** la misma dirección cuenta una vez, si quieres.

**Soltar: abrir enlaces**
- **Sirve cualquier texto:** pega un correo, un chat o una hoja de notas y Jay encuentra los enlaces.
- **Cargar al verla:** cada página espera a que mires su pestaña. Viene activado.
- **Orden y grupo:** sin repetidos, al revés, mezclados o todos en un grupo de pestañas.
- **Buscar el resto:** las líneas sin enlace se abren como búsqueda en tu buscador predeterminado.
- **Un segundo clic con más de 30:** Jay dice cuántas pestañas va a abrir y vuelve a preguntar si son muchas.
- **Desde la página:** selecciona texto, haz clic derecho y elige **Abrir los enlaces seleccionados**.

**Abrir: guardar extensiones**
- **Las que ya tienes:** una lista de tus extensiones instaladas, con un botón ZIP y otro CRX en cada una. Escribe para buscar. Baja la versión que la tienda tiene hoy.
- **Desde la tienda:** abre una extensión en la Chrome Web Store y guárdala en un ZIP que puedes leer, o en el CRX original. También sirve pegar el enlace o el ID.
- **Varias a la vez:** pega un lote de enlaces o ID, o elige filas con Ctrl y Shift, y guárdalas todas en el mismo formato. Las de Edge salen siempre en CRX.
- **Tienda de Edge:** se guarda en CRX.
- **Convertir un archivo:** pasa a ZIP un `.crx` que ya tengas, en tu computador.
- **Con el clic derecho** en una página de la tienda.

**El pájaro**
- Se traga los enlaces, los echa a volar de debajo del ala y parte una bellota. Con «reducir movimiento» se queda quieto.
- Claro y oscuro, en español e inglés.

## Capturas

<p align="center">
  <img src=".github/gather-es.webp" alt="Jay se traga los enlaces de las pestañas abiertas" width="100%">
</p>

<p align="center">
  <img src=".github/release-es.webp" alt="Jay abre el ala y los enlaces salen volando" width="100%">
</p>

<p align="center">
  <img src=".github/crack-es.webp" alt="Jay parte una bellota y sale un archivo ZIP" width="100%">
</p>

<p align="center">
  <a href="https://eyver.top/p/jay/"><img src="docs/film-es.jpg" alt="Ver el video" width="100%"></a>
  <br><a href="https://eyver.top/p/jay/">▶ Ver el video</a>
</p>

## Instalación

<details open>
<summary><b>Chrome, Edge, Brave y otros navegadores Chromium</b></summary>

1. Descarga [**jay.zip**](https://github.com/eyvercc/jay/releases/latest/download/jay.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions` (`edge://extensions` en Edge) y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta.
4. Pulsa `Alt+J` o haz clic en el pájaro.

Necesita la versión 127 o posterior.

</details>

<details>
<summary><b>Actualizar</b></summary>

Cambia los archivos de la carpeta por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Para comprobar una descarga, compárala con el `SHA256SUMS.txt` de la misma [versión](https://github.com/eyvercc/jay/releases/latest).

</details>

## Uso

| Para… | Haz esto |
| --- | --- |
| **Copiar los enlaces de tus pestañas** | `Alt+J` → **Recoger** → **Copiar enlaces** |
| **Copiarlos de todas las ventanas** | Activa antes **Todas las ventanas** |
| **Abrir una lista de enlaces** | **Soltar**, pega el texto y pulsa **Soltar enlaces** |
| **Abrir los enlaces del texto de una página** | Selecciónalo, clic derecho → **Abrir los enlaces seleccionados** |
| **Guardar una extensión que tienes** | **Abrir**, y pulsa **ZIP** o **CRX** junto a su nombre |
| **Guardar una que no tienes** | Abre su página en la tienda, `Alt+J`, y pulsa **ZIP** o **CRX** |
| **Convertir un CRX en ZIP** | **Abrir** → **Convertir un archivo .crx en ZIP** |
| **Cambiar el atajo** | `chrome://extensions/shortcuts` |

## Compilar desde el código

No hay nada que compilar: carga la carpeta `extension` con **Cargar descomprimida**. Las pruebas solo necesitan Node.js.

```sh
git clone https://github.com/eyvercc/jay.git
cd jay
node --test test/*.test.mjs
```

<details>
<summary><b>Qué hay en cada carpeta</b></summary>

| Carpeta | Qué tiene |
| --- | --- |
| `extension/lib` | Buscar enlaces y leer paquetes CRX: funciones puras, con pruebas |
| `extension/bg` | El proceso de fondo: abre pestañas, descarga y pone el menú del clic derecho |
| `extension/popup` | El panel que ves: flota sobre la página o se abre como ventana normal |
| `extension/ui` | El pájaro, los sonidos y la letra |
| `site` | La web; `node site/build.mjs` la escribe en `docs` |

</details>

<details>
<summary><b>Permisos</b></summary>

| Permiso | Para qué |
| --- | --- |
| `tabs` | Leer la dirección y el título de tus pestañas, y abrir otras |
| `tabGroups` | Poner nombre al grupo de las pestañas que abre |
| `search` | Buscar las líneas que no son enlaces |
| `storage` | Recordar tus opciones y el texto que pegaste, en tu computador |
| `management` | Mostrar tus extensiones instaladas para guardarlas. Jay nunca las apaga, cambia ni quita |
| `activeTab`, `scripting` | Mostrar a Jay sobre la página en la que estás, solo cuando haces clic en él |
| `downloads` | Guardar el ZIP o el CRX |
| `contextMenus` | El menú del clic derecho |
| `clients2.google.com`, `clients2.googleusercontent.com` | Traer la extensión de la tienda de Google |

</details>

## Notas

- **Red:** Jay no tiene servidor ni analítica. Solo contacta con la tienda de Google o de Microsoft cuando guardas una extensión. Las páginas que abres cargan como siempre.
- **Sin espera entre pestañas:** si una web te bloquea por abrir muchas páginas, deja activado **Cargar al verla**.
- **Las búsquedas cargan enseguida**, también con **Cargar al verla**.
- **Cuadrada en algunas páginas:** Chrome no deja entrar a ninguna extensión en sus propias páginas, en una pestaña nueva ni en la Chrome Web Store. Ahí Jay se abre en la ventana normal de Chrome, que dibuja las esquinas a su manera.
- **Pestañas, no páginas:** Recoger copia la dirección de tus pestañas, no los enlaces que hay dentro de una página.
- **Lo que la tienda entrega:** Jay no puede guardar una extensión que la tienda no da.
- **Las extensiones ajenas** conservan su licencia. Guardar una copia no te permite publicarla.
- **Sin actualización automática:** Jay no está en la Chrome Web Store.

## Contribuir

Los avisos de fallos, las ideas y los arreglos son bienvenidos: lee [CONTRIBUTING.md](CONTRIBUTING.md). Las vulnerabilidades van en privado, como explica [SECURITY.md](SECURITY.md).

## Licencia

[MIT](LICENSE) © eyvercc

## Agradecimientos

- Inspirada en [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) y [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). El código de Jay se escribió desde cero y no incluye nada del suyo.
- Letra: [Gabarito](https://github.com/naipefoundry/gabarito), [OFL](extension/ui/gabarito-OFL.txt).
- La barra de vidrio de la web está adaptada de liquid-glass, de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Música del video: «The Forest and the Trees», de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), editada y mezclada con efectos de sonido. Narración hecha con [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS).

## Historial de estrellas

<a href="https://www.star-history.com/?repos=eyvercc%2Fjay&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
 </picture>
</a>
