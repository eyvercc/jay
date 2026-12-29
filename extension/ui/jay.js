// The bird. One SVG scene (340x150) and one animation per job, shared by the popup, the website and the film.
const NS = 'http://www.w3.org/2000/svg';
const BIRD = `
<g class="j-bird"><g class="j-body">
  <path class="j-tail" d="M36 72 4 94l9 9 34-13Z" fill="#1746c9"/>
  <path d="M50 100v12m-5 0h12M66 100v12m-5 0h12" stroke="#ffb02e" stroke-width="4" stroke-linecap="round"/>
  <path d="M62 22c24 0 36 18 34 40-2 26-18 41-40 41S24 86 28 68c4-20 10-46 34-46Z" fill="#2b6bff"/>
  <path class="j-crest" d="M66 23C54 19 41 9 28 12c7 8 9 18 12 30 6-11 14-17 26-19Z" fill="#1746c9"/>
  <path d="M75 38c15 0 22 12 21 26-2 24-17 39-38 39-4-18-2-61 17-65Z" fill="#f4f7ff"/>
  <path d="M69 37c-10 19 2 40 25 41" fill="none" stroke="#0d1530" stroke-width="5" stroke-linecap="round"/>
  <path class="j-low" d="M91 59h19L91 67Z" fill="#e08a00"/>
  <path class="j-up" d="M91 46l25 12-25 2Z" fill="#ffb02e"/>
  <g class="j-eye"><circle cx="79" cy="50" r="5.5" fill="#0d1530"/><circle cx="81" cy="48" r="1.8" fill="#fff"/></g>
  <g class="j-wing"><path d="M38 54c20-4 32 8 28 24-6 12-26 15-44 10 8-8 8-28 16-34Z" fill="#1746c9"/>
    <path d="M36 66l9 21M45 63l8 22M54 63l6 17" stroke="#8fd0ff" stroke-width="4" stroke-linecap="round"/></g>
</g></g>`;
const ACORN = `<g class="j-acorn" opacity="0">
  <g class="j-l"><path d="M0-10C-13-10-16 4 0 20Z" fill="#d98236"/><path d="M0-19C-15-19-19-8-17-6H0Z" fill="#7a4420"/></g>
  <g class="j-r"><path d="M0-10C13-10 16 4 0 20Z" fill="#c26d25"/><path d="M0-19C15-19 19-8 17-6H0Z" fill="#693818"/><path d="M0-18v-6" stroke="#693818" stroke-width="4" stroke-linecap="round"/></g></g>`;

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Puts the scene inside `host` and returns its svg. */
export function mount(host) {
  host.innerHTML = `<svg class="jay" viewBox="0 0 340 150" aria-hidden="true"><g class="j-back"></g><g transform="translate(108 24)">${BIRD}</g><g transform="translate(246 112)">${ACORN}</g><g class="j-front"></g></svg>`;
  const svg = host.firstChild;
  for (const [sel, at] of [['.j-body', '58px 104px'], ['.j-wing', '42px 58px'], ['.j-up', '91px 59px'], ['.j-low', '91px 59px'], ['.j-eye', '79px 50px'], ['.j-tail', '40px 80px'], ['.j-crest', '58px 26px']]) {
    svg.querySelector(sel).style.cssText = `transform-box:view-box;transform-origin:${at}`;
  }
  return svg;
}

const run = (el, frames, duration, delay = 0, more) => el.animate(frames, { duration, delay, easing: 'cubic-bezier(.3,.7,.2,1)', ...more });
const HUES = ['#2b6bff', '#ffb02e', '#ff6f61', '#22b59a', '#8a6bff'];

function leaf(layer, i) {
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = `<rect x="-17" y="-11" width="34" height="22" rx="6" fill="#fff" stroke="#c9d6f7"/><circle cx="-9" r="3.5" fill="${HUES[i % HUES.length]}"/><path d="M-2 0H11" stroke="#9fb0d8" stroke-width="3" stroke-linecap="round"/>`;
  g.style.opacity = 0;
  layer.append(g);
  return g;
}
const done = list => Promise.all(list.map(a => a.finished.catch(() => {})));

/** Idle: blinks and flicks its tail. */
export function idle(svg) {
  if (calm()) return;
  run(svg.querySelector('.j-eye'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(1)', offset: .95 }, { transform: 'scaleY(.08)', offset: .97 }, { transform: 'scaleY(1)' }], 4200, 900, { iterations: Infinity });
  run(svg.querySelector('.j-tail'), [{ transform: 'none' }, { transform: 'none', offset: .8 }, { transform: 'rotate(7deg)', offset: .86 }, { transform: 'none', offset: .92 }, { transform: 'none' }], 5300, 0, { iterations: Infinity });
}

/** Gather: the links fly into the beak, one gulp each. */
export async function gather(svg, count = 6) {
  if (calm()) return;
  const n = Math.max(1, Math.min(count, 9)), layer = svg.querySelector('.j-front'), all = [], step = 95;
  for (let i = 0; i < n; i++) {
    const g = leaf(layer, i), y = [26, 118, 70, 14, 134][i % 5];
    all.push(run(g, [
      { transform: `translate(356px,${y}px) rotate(${i % 2 ? 14 : -14}deg)`, opacity: 1 },
      { transform: `translate(272px,${(y + 82) / 2 - 14}px) rotate(${i % 2 ? -8 : 8}deg)`, opacity: 1, offset: .55 },
      { transform: 'translate(214px,83px) scale(.12)', opacity: 1, offset: .98 },
      { transform: 'translate(214px,83px) scale(.12)', opacity: 0 }], 520, i * step, { easing: 'cubic-bezier(.5,0,.6,1)' }));
  }
  const from = 330, chew = { iterations: n };
  all.push(run(svg.querySelector('.j-up'), [{ transform: 'none' }, { transform: 'rotate(-24deg)' }, { transform: 'none' }], step, from, chew));
  all.push(run(svg.querySelector('.j-low'), [{ transform: 'none' }, { transform: 'rotate(20deg)' }, { transform: 'none' }], step, from, chew));
  all.push(run(svg.querySelector('.j-body'), [{ transform: 'none' }, { transform: 'rotate(5deg)', offset: .2 }, { transform: 'rotate(5deg)', offset: .7 }, { transform: 'scale(1.1,.92)', offset: .8 }, { transform: 'scale(.97,1.04)', offset: .9 }, { transform: 'none' }], from + n * step + 420, 0));
  await done(all);
  layer.replaceChildren();
}

/** Release: the wing opens and every link flies out. */
export async function release(svg, count = 6) {
  if (calm()) return;
  const n = Math.max(1, Math.min(count, 9)), layer = svg.querySelector('.j-back'), all = [];
  all.push(run(svg.querySelector('.j-wing'), [{ transform: 'none' }, { transform: 'rotate(18deg)', offset: .1 }, { transform: 'rotate(118deg) scale(1.25)', offset: .3 }, { transform: 'rotate(80deg) scale(1.2)', offset: .48 }, { transform: 'rotate(118deg) scale(1.25)', offset: .64 }, { transform: 'none' }], 1050));
  all.push(run(svg.querySelector('.j-body'), [{ transform: 'none' }, { transform: 'scale(1.06,.92)', offset: .1 }, { transform: 'translateY(-9px) scale(.97,1.05)', offset: .32 }, { transform: 'translateY(-5px)', offset: .62 }, { transform: 'none' }], 1050));
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1.5 + (n === 1 ? 0 : i / (n - 1) - .5) * Math.min(.92, .16 * n)), x = 156 + Math.cos(a) * 205, y = 96 + Math.sin(a) * 130;
    all.push(run(leaf(layer, i), [
      { transform: 'translate(156px,96px) scale(.2)', opacity: 0 }, { opacity: 1, offset: .12 },
      { transform: `translate(${156 + (x - 156) * .72}px,${96 + (y - 96) * .72}px) rotate(${(i - n / 2) * 7}deg)`, opacity: 1, offset: .6 },
      { transform: `translate(${x}px,${y}px) rotate(${(i - n / 2) * 12}deg)`, opacity: 0 }], 900, 190 + i * 38));
  }
  await done(all);
  layer.replaceChildren();
}

/** Crack: three pecks, the acorn splits and the file jumps out. */
export async function crack(svg, label = 'ZIP') {
  if (calm()) return;
  const layer = svg.querySelector('.j-front'), g = document.createElementNS(NS, 'g'), all = [];
  g.innerHTML = `<path d="M-15-19H7l9 9v29h-31Z" fill="#fff" stroke="#c9d6f7"/><path d="M7-19v9h9" fill="#dbe6ff"/><text y="9" text-anchor="middle" font-size="10" font-weight="800" fill="#2b6bff"></text>`;
  g.querySelector('text').textContent = label;
  g.style.opacity = 0;
  layer.append(g);
  const peck = { transform: 'rotate(24deg) translateX(9px)' }, back = { transform: 'rotate(-7deg)' };
  all.push(run(svg.querySelector('.j-body'), [{ transform: 'none' }, { ...back, offset: .12 }, { ...peck, offset: .2 }, { ...back, offset: .32 }, { ...peck, offset: .4 }, { transform: 'rotate(-13deg)', offset: .55 }, { ...peck, offset: .62 }, { transform: 'none', offset: .8 }, { transform: 'none' }], 1300));
  all.push(run(svg.querySelector('.j-acorn'), [{ transform: 'translateY(-130px)', opacity: 1 }, { transform: 'none', opacity: 1, offset: .1 }, { transform: 'none', offset: .2 }, { transform: 'rotate(9deg)', offset: .23 }, { transform: 'none', offset: .3 }, { transform: 'none', offset: .4 }, { transform: 'rotate(-9deg)', offset: .43 }, { transform: 'none', opacity: 1, offset: .5 }, { transform: 'none', opacity: 1, offset: .85 }, { transform: 'none', opacity: 0 }], 1700));
  for (const [sel, s] of [['.j-l', -1], ['.j-r', 1]]) all.push(run(svg.querySelector(sel), [{ transform: 'none' }, { transform: `translate(${s * 26}px,8px) rotate(${s * 62}deg)`, offset: .3 }, { transform: `translate(${s * 28}px,10px) rotate(${s * 68}deg)` }], 900, 806));
  all.push(run(g, [{ transform: 'translate(246px,112px) scale(.2)', opacity: 0 }, { transform: 'translate(246px,46px) scale(1.25)', opacity: 1, offset: .35 }, { transform: 'translate(246px,58px) scale(1.15)', opacity: 1, offset: .8 }, { transform: 'translate(246px,150px) scale(.8)', opacity: 0 }], 1250, 806));
  await done(all);
  layer.replaceChildren();
}
