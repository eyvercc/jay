import * as jay from './jay.js';
import { play } from './sound.js';
import { find, arrange } from './links.js';
import { glass } from './glass.js';

const $ = s => document.querySelector(s), say = $('#say'), text = $('#text'), fly = $('#fly');
const svg = jay.mount($('#sky'));
jay.idle(svg);
document.querySelectorAll('.glass').forEach(el => glass(el));

const SOUND = { gather: 'copy', release: 'unlock', crack: 'save' };
let audio, busy = false, next = null;
async function act(job, n = 7) {
  if (busy) { next = [job, n]; return; }
  busy = true;
  say.textContent = say.dataset[job];
  await jay[job](svg, job === 'crack' ? 'ZIP' : n);
  busy = false;
  if (next) { const queued = next; next = null; act(...queued); }
}
const click = (job, n) => { play(audio ??= new AudioContext(), SOUND[job]); act(job, n); };

document.querySelectorAll('[data-job]').forEach(b => { b.onclick = () => click(b.dataset.job); });

// The bird does each trick by itself when its section arrives
let at = 'home';
const steps = new IntersectionObserver(list => {
  for (const { isIntersecting, target } of list) {
    if (!isIntersecting || target.dataset.step === at) continue;
    at = document.body.dataset.at = target.dataset.step;
    if (at !== 'home') act(at);
  }
}, { rootMargin: '-62% 0px -37% 0px' });
document.querySelectorAll('[data-step]').forEach(el => steps.observe(el));

// The same link finder the extension uses
const links = () => arrange(find(text.value), { unique: true }).length;
const label = () => { const n = links(); fly.disabled = !n; fly.textContent = n === 1 ? fly.dataset.one : n ? fly.dataset.many.replace('$', n) : fly.dataset.none; };
text.oninput = label;
fly.onclick = () => click('release', links());
label();
