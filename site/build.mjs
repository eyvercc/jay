// Writes docs/ (English, and Spanish in es/) from the texts below: node site/build.mjs
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), at = p => new URL(p, root);
const REPO = 'https://github.com/eyvercc/jay', SITE = 'https://eyver.top/jay/', ZIP = REPO + '/releases/latest/download/jay.zip';
const ISSUES = 'https://github.com/htrinter/Open-Multiple-URLs/issues/';

const T = {
  en: {
    title: 'Jay: every link under one wing', desc: 'A free Chrome extension that copies the links of all your tabs, opens many at once and saves extensions as ZIP or CRX.',
    skip: 'Skip to content', film: 'Film', code: 'Code', other: 'Español', otherHref: 'es/', get: 'Download',
    say: 'Hungry for links.', gather: 'Gather', release: 'Release', crack: 'Crack', tricks: 'Try Jay’s three tricks',
    saidG: 'Gulp! Links copied.', saidR: 'Off they go.', saidC: 'Cracked! Here’s your ZIP.',
    h1: 'Every link under one wing.', lead: 'Jay is a Chrome extension with three tricks. It swallows the links of all your tabs, lets a whole list fly open, and cracks extensions so you can see what’s inside.',
    dl: 'Download Jay', free: 'Free and open source. No account.',
    gH: 'Forty tabs, one gulp.', gP: 'One click copies the link of every tab in the window, or in all your windows. Paste them as plain links, or as Markdown with the title of each page.', gN: 'Repeated links can count once.',
    rH: 'Paste a mess. The links fly out.', rP: 'An email, a chat, a page of notes: Jay finds the links and opens them. Each page waits until you look at its tab, so fifty links don’t load at the same time.', rN: 'It can also reverse them, shuffle them, put them in a tab group and search the lines that aren’t links.',
    tryL: 'Try it with your own text', sample: 'Lunch notes: the birds are at https://en.wikipedia.org/wiki/Jay_(bird), tickets on www.example.com/tickets. Oh, and example.org! Don’t write to me@example.com', many: 'Let $ links fly', one: 'Let 1 link fly', none: 'No links yet', tryN: 'It’s the extension’s own link finder. Here the bird only acts it out: no tabs open and your text stays on this page.',
    cH: 'Crack an extension open.', cP: 'Jay lists the extensions you have, with a ZIP and a CRX button on each. The ZIP is for opening and reading. Don’t have it yet? A store page, a link or an ID works too.', cN: 'Got a .crx file already? Jay turns it into a ZIP on your computer. From Edge Add-ons, it saves the CRX.',
    fH: 'See it fly', fA: 'Film: Jay copies, opens and cracks',
    aH: 'Two things people asked for', aP: 'Both come from the issue list of Open Multiple URLs, one of the three extensions that inspired Jay.',
    q1: '“It will extract ‘text-align:center’ among the other normal results […] it will stuck or taking too long time to wait to get the results for a text with 2000 lines.”', q1by: 'roger125, issue 3', a1: 'Jay knows that’s styling, not a link. It goes through 2,000 lines of a web page’s source in about 3 ms.', a1n: 'Median of 15 runs of the link finder in Node.js, on a laptop with a 1 GHz Core i5.',
    q2: '“It will give the user a visual advance warning if the browser is about to be overloaded with tabs.”', q2by: 'touwys, issue 44', a2: 'The button always says how many tabs it will open. Above 30, Jay asks you to click again.',
    lH: 'What Jay won’t do', limits: ['Chrome keeps every extension out of its own pages, new tabs and its store. There Jay opens in Chrome’s normal popup, with whatever corners Chrome gives it.', 'It can’t save extensions you loaded by hand, or that a company installed from its own server: no store has them.', 'It doesn’t wait between one tab and the next. If a site blocks you for opening too many pages, turn on “Load when seen”.', 'Waiting until you look works for web links. Searches load right away.', 'It copies the links of your tabs, not the links inside a page.', 'It can only save what the store hands over. Edge Add-ons come as CRX only.', 'It isn’t in the Chrome Web Store, so it doesn’t update by itself.', 'It runs in Chrome and browsers built on it, from version 127. There’s no Firefox version.'],
    pP: 'It has no server and no analytics. It only contacts the Google or Microsoft store when you save an extension. The pages you open load as usual.',
    iH: 'Let it out of the box', steps: [`Download <a href="${ZIP}">jay.zip</a> and unzip it in a folder you’ll keep.`, 'Open <code>chrome://extensions</code> and turn on Developer mode.', 'Choose “Load unpacked” and pick that folder.', 'Press <code>Alt+J</code> or click the bird.'],
    src: 'See the code', by: 'Made by', thanks: 'Font: Gabarito, OFL', music: 'Credits',
  },
  es: {
    title: 'Jay: todos tus enlaces bajo un ala', desc: 'Una extensión gratis para Chrome que copia los enlaces de todas tus pestañas, abre muchos a la vez y guarda extensiones en ZIP o CRX.',
    skip: 'Ir al contenido', film: 'Video', code: 'Código', other: 'English', otherHref: '../', get: 'Descargar',
    say: 'Tengo hambre de enlaces.', gather: 'Recoger', release: 'Soltar', crack: 'Abrir', tricks: 'Prueba los tres trucos de Jay',
    saidG: '¡Glup! Enlaces copiados.', saidR: '¡A volar!', saidC: '¡Abierta! Aquí está tu ZIP.',
    h1: 'Todos tus enlaces bajo un ala.', lead: 'Jay es una extensión de Chrome con tres trucos. Se traga los enlaces de todas tus pestañas, echa a volar una lista entera y abre extensiones como bellotas para que veas qué llevan dentro.',
    dl: 'Descargar Jay', free: 'Gratis y de código abierto. Sin cuenta.',
    gH: 'Cuarenta pestañas de un bocado.', gP: 'Un clic copia el enlace de cada pestaña de la ventana, o de todas tus ventanas. Pégalos como enlaces simples o en Markdown, con el título de cada página.', gN: 'Los repetidos pueden contar una sola vez.',
    rH: 'Pega un lío. Los enlaces salen volando.', rP: 'Un correo, un chat, una hoja de notas: Jay encuentra los enlaces y los abre. Cada página espera a que mires su pestaña, así cincuenta enlaces no cargan al mismo tiempo.', rN: 'También puede ponerlos al revés, mezclarlos, agruparlos y buscar las líneas que no son enlaces.',
    tryL: 'Pruébalo con tu propio texto', sample: 'Notas del almuerzo: las aves están en https://es.wikipedia.org/wiki/Garrulus_glandarius, las entradas en www.example.com/entradas. ¡Ah, y example.org! No escribas a yo@example.com', many: 'Echar a volar $ enlaces', one: 'Echar a volar 1 enlace', none: 'Aún no hay enlaces', tryN: 'Es el mismo buscador de enlaces de la extensión. Aquí el pájaro solo lo actúa: no se abren pestañas y tu texto no sale de esta página.',
    cH: 'Abre una extensión como una bellota.', cP: 'Jay te muestra las extensiones que tienes, con un botón ZIP y otro CRX en cada una. El ZIP es para abrirlo y leerlo. ¿Aún no la tienes? Sirve su página en la tienda, el enlace o el ID.', cN: '¿Ya tienes un archivo .crx? Jay lo convierte en ZIP en tu computador. De la tienda de Edge guarda el CRX.',
    fH: 'Míralo volar', fA: 'Video: Jay copia, abre y parte la bellota',
    aH: 'Dos cosas que la gente pidió', aP: 'Las dos salen de la lista de incidencias de Open Multiple URLs, una de las tres extensiones que inspiraron a Jay. Están traducidas del inglés.',
    q1: '«Extrae “text-align:center” entre los demás resultados normales […] se atasca o tarda demasiado en dar los resultados de un texto de unas 2000 líneas.»', q1by: 'roger125, incidencia 3', a1: 'Jay sabe que eso es estilo, no un enlace. Recorre 2.000 líneas del código de una página en unos 3 ms.', a1n: 'Mediana de 15 pasadas del buscador de enlaces en Node.js, en un portátil con un Core i5 de 1 GHz.',
    q2: '«Le dará al usuario un aviso visual previo si el navegador está a punto de sobrecargarse de pestañas.»', q2by: 'touwys, incidencia 44', a2: 'El botón siempre dice cuántas pestañas va a abrir. Con más de 30, Jay te pide otro clic.',
    lH: 'Lo que Jay no hace', limits: ['Chrome no deja entrar a las extensiones en sus páginas, en una pestaña nueva ni en su tienda. Ahí Jay se abre en la ventana normal de Chrome, con las esquinas que Chrome le ponga.', 'No guarda las extensiones que cargaste a mano ni las que una empresa instala desde su servidor: ninguna tienda las tiene.', 'No espera entre una pestaña y la siguiente. Si una web te bloquea por abrir demasiadas páginas, activa «Cargar al verla».', 'La espera hasta que mires vale para enlaces web. Las búsquedas cargan enseguida.', 'Copia los enlaces de tus pestañas, no los que hay dentro de una página.', 'Solo guarda lo que la tienda entrega. Las de Edge salen solo en CRX.', 'No está en la Chrome Web Store, así que no se actualiza sola.', 'Funciona en Chrome y en navegadores basados en él, desde la versión 127. No hay versión para Firefox.'],
    pP: 'No tiene servidor ni analítica. Solo contacta con la tienda de Google o de Microsoft cuando guardas una extensión. Las páginas que abres cargan como siempre.',
    iH: 'Sácalo de la caja', steps: [`Descarga <a href="${ZIP}">jay.zip</a> y descomprímelo en una carpeta que vayas a conservar.`, 'Abre <code>chrome://extensions</code> y activa el Modo de desarrollador.', 'Elige «Cargar descomprimida» y selecciona esa carpeta.', 'Pulsa <code>Alt+J</code> o haz clic en el pájaro.'],
    src: 'Ver el código', by: 'Hecho por', thanks: 'Letra: Gabarito, OFL', music: 'Créditos',
  },
};
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const page = (l, t, up) => `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'">
<title>${t.title}</title>
<meta name="description" content="${attr(t.desc)}">
<meta name="theme-color" content="#dfe9ff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0b1226" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="${attr(t.title)}"><meta property="og:description" content="${attr(t.desc)}"><meta property="og:image" content="${SITE}film-${l}.jpg"><meta property="og:url" content="${SITE}${l === 'es' ? 'es/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${l === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="icon" href="${up}icon.png"><link rel="preload" href="${up}gabarito.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}style.css">
</head>
<body data-at="home">
<a class="skip" href="#content">${t.skip}</a>
<nav class="top glass"><a class="name" href="#content"><img src="${up}icon.png" alt="" width="36" height="36">Jay</a><a class="wide" href="#film">${t.film}</a><a class="wide" href="${REPO}">${t.code}</a><a href="${t.otherHref}" lang="${l === 'en' ? 'es' : 'en'}">${t.other}</a><a class="go" href="${ZIP}">${t.get}</a></nav>
<main id="content">
<div class="flight">
  <div class="stage">
    <div id="sky"></div>
    <p id="say" role="status" data-gather="${t.saidG}" data-release="${t.saidR}" data-crack="${t.saidC}">${t.say}</p>
    <div class="tricks glass" role="group" aria-label="${t.tricks}"><button data-job="gather">${t.gather}</button><button data-job="release">${t.release}</button><button data-job="crack">${t.crack}</button></div>
  </div>
  <div>
    <section class="step" data-step="home"><h1>${t.h1}</h1><p>${t.lead}</p><div class="actions"><a class="go" href="${ZIP}">${t.dl}</a><span>${t.free}</span></div></section>
    <section class="step" data-step="gather"><h2>${t.gH}</h2><p>${t.gP}</p><p class="note">${t.gN}</p></section>
    <section class="step" data-step="release"><h2>${t.rH}</h2><p>${t.rP}</p><div class="try"><label for="text">${t.tryL}</label><textarea id="text" rows="4" spellcheck="false">${t.sample}</textarea><button class="go" id="fly" data-many="${t.many}" data-one="${t.one}" data-none="${t.none}"></button><p class="note">${t.tryN}</p></div><p class="note">${t.rN}</p></section>
    <section class="step" data-step="crack"><h2>${t.cH}</h2><p>${t.cP}</p><p class="note">${t.cN}</p></section>
  </div>
</div>
<div class="rest">
  <section id="film"><h2>${t.fH}</h2><video data-sonido controls muted playsinline preload="none" poster="${up}film-${l}.jpg" src="${up}film-${l}.mp4" aria-label="${t.fA}"></video></section>
  <section><h2>${t.aH}</h2><p class="lead">${t.aP}</p><div class="asked">
    <figure><blockquote cite="${ISSUES}3">${t.q1}</blockquote><figcaption><a href="${ISSUES}3">${t.q1by}</a></figcaption><p>${t.a1}</p><figcaption>${t.a1n}</figcaption></figure>
    <figure><blockquote cite="${ISSUES}44">${t.q2}</blockquote><figcaption><a href="${ISSUES}44">${t.q2by}</a></figcaption><p>${t.a2}</p></figure></div></section>
  <section><h2>${t.lH}</h2><ul class="limits">${t.limits.map(x => `<li>${x}</li>`).join('')}</ul><p class="lead">${t.pP}</p></section>
  <section id="install"><h2>${t.iH}</h2><ol class="steps">${t.steps.map(x => `<li>${x}</li>`).join('')}</ol><div class="actions"><a class="go" href="${ZIP}">${t.dl}</a><a href="${REPO}">${t.src}</a></div></section>
  <footer><span>${t.by} <a href="https://eyver.top/">eyvercc</a></span><a href="${REPO}/blob/main/LICENSE">MIT</a><a href="${up}gabarito-OFL.txt">${t.thanks}</a><a href="${up}liquid-glass-LICENSE.txt">Liquid Glass, MIT</a><a href="${REPO}/blob/main/README${l === 'es' ? '-ES' : ''}.md#${l === 'es' ? 'agradecimientos' : 'acknowledgements'}">${t.music}</a></footer>
</div>
</main>
<script src="${up}autoplay.js" data-acento="#8fb2ff" data-icono="#ffffff" data-fondo="#0b1226" defer></script>
<script type="module" src="${up}page.js"></script>
</body>
</html>
`;

mkdirSync(at('docs/es/'), { recursive: true });
writeFileSync(at('docs/index.html'), page('en', T.en, ''));
writeFileSync(at('docs/es/index.html'), page('es', T.es, '../'));
writeFileSync(at('docs/.nojekyll'), '');
for (const f of ['page.js', 'autoplay.js', 'glass.js', 'style.css', 'liquid-glass-LICENSE.txt']) copyFileSync(at('site/' + f), at('docs/' + f));
for (const f of ['ui/jay.js', 'ui/sound.js', 'ui/gabarito.woff2', 'ui/gabarito-OFL.txt', 'lib/links.js']) copyFileSync(at('extension/' + f), at('docs/' + f.split('/')[1]));
