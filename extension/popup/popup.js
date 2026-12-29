import * as jay from '../ui/jay.js';
import { play } from '../ui/sound.js';
import { find, arrange, write } from '../lib/links.js';
import { target, unwrap, fileName } from '../lib/crx.js';

const $ = id => document.getElementById(id), t = (k, ...a) => chrome.i18n.getMessage(k, a.map(String));
const MODES = ['gather', 'release', 'crack'], CHECKS = ['all', 'markdown', 'once', 'lazy', 'unique', 'group', 'reverse', 'shuffle', 'search'];
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
document.querySelectorAll('[data-p]').forEach(e => { e.placeholder = t(e.dataset.p); e.setAttribute('aria-label', t(e.dataset.p)); });

const svg = jay.mount($('sky'));
jay.idle(svg);
let audio;
const sound = name => play(audio ??= new AudioContext(), name);
const say = (...a) => { $('say').textContent = t(...a); };
const count = (key, n) => t(key + (n === 1 ? '_one' : ''), n);

const saved = await chrome.storage.local.get({ checks: { lazy: true, unique: true }, text: '' });
CHECKS.forEach(id => { $(id).checked = Boolean(saved.checks[id]); });
$('text').value = saved.text;
const [here] = await chrome.tabs.query({ active: true, currentWindow: true });
const store = target(here?.url ?? '');
if (store) $('where').value = here.url;

let mode, sure = false;
function show(next) {
  mode = next;
  MODES.forEach((m, i) => {
    $(m).hidden = m !== next;
    const b = document.querySelector(`[data-go=${m}]`);
    b.setAttribute('aria-selected', m === next);
    b.tabIndex = m === next ? 0 : -1;
    if (m === next) document.querySelector('nav').style.setProperty('--at', i);
  });
  say('say_' + next);
  refresh();
}

const gathered = async () => arrange((await chrome.tabs.query($('all').checked ? {} : { currentWindow: true })).filter(x => x.url), { unique: $('once').checked });
const options = () => Object.fromEntries(CHECKS.map(id => [id, $(id).checked]));
const toOpen = () => { const o = options(); return arrange(find($('text').value, o), o); };

async function refresh() {
  sure = false;
  const tabs = (await gathered()).length, links = toOpen().length, where = target($('where').value);
  $('copy').textContent = count('copy', tabs);
  $('copy').disabled = !tabs;
  $('open').textContent = links ? count('open', links) : t('open_none');
  $('open').disabled = !links;
  $('crx').disabled = !where;
  $('zip').disabled = !where || where.store === 'edge';
}

$('copy').onclick = async () => {
  const tabs = await gathered();
  try { await navigator.clipboard.writeText(write(tabs, $('markdown').checked)); } catch { sound('error'); return say('failed'); }
  sound('copy');
  $('say').textContent = count('gathered', tabs.length);
  jay.gather(svg, tabs.length);
};

$('open').onclick = async () => {
  const items = toOpen();
  if (items.length > 30 && !sure) { sure = true; $('open').textContent = t('sure', items.length); return sound('ask'); }
  $('open').disabled = true;
  sound('unlock');
  jay.release(svg, items.length);
  const { value, error } = await chrome.runtime.sendMessage({ do: 'release', items, options: options() });
  if (error) { sound('error'); say('failed'); }
  else $('say').textContent = count('released', value.opened) + (value.failed ? ' ' + t('refused', value.failed) : '');
  refresh();
};

for (const format of ['zip', 'crx']) $(format).onclick = async () => {
  const where = target($('where').value);
  $('zip').disabled = $('crx').disabled = true;
  say('cracking');
  const { error } = await chrome.runtime.sendMessage({ do: 'crack', target: where, format, title: where.id === store?.id ? here.title : '' });
  if (error) { sound('error'); say(error === 'unavailable' ? 'unavailable' : 'failed'); }
  else { sound('save'); say('cracked', format.toUpperCase()); jay.crack(svg, format.toUpperCase()); }
  refresh();
};

$('pick').onclick = () => $('file').click();
$('file').onchange = async () => {
  const file = $('file').files[0];
  if (!file) return;
  try {
    const url = URL.createObjectURL(new Blob([unwrap(new Uint8Array(await file.arrayBuffer()))], { type: 'application/zip' }));
    await chrome.downloads.download({ url, filename: fileName(file.name.replace(/\.crx$/i, ''), 'extension') + '.zip' });
    sound('save'); say('cracked', 'ZIP'); jay.crack(svg, 'ZIP');
  } catch (e) { sound('error'); say(e.message === 'not-crx' ? 'not_crx' : 'failed'); }
  $('file').value = '';
};

CHECKS.forEach(id => { $(id).onchange = () => { sound($(id).checked ? 'on' : 'off'); chrome.storage.local.set({ checks: options() }); refresh(); }; });
$('text').oninput = () => { chrome.storage.local.set({ text: $('text').value }); refresh(); };
$('where').oninput = refresh;
document.querySelector('nav').onclick = e => { const m = e.target.dataset.go; if (m && m !== mode) { sound('tap'); show(m); } };
document.querySelector('nav').onkeydown = e => {
  const step = { ArrowRight: 1, ArrowLeft: 2 }[e.key];
  if (!step) return;
  show(MODES[(MODES.indexOf(mode) + step) % 3]);
  document.querySelector('[aria-selected=true]').focus();
};
show(store ? 'crack' : 'gather');
