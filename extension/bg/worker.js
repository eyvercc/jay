import { find, arrange } from '../lib/links.js';
import { target, address, unwrap, fileName } from '../lib/crx.js';

const t = chrome.i18n.getMessage;
const STORES = ['https://chromewebstore.google.com/detail/*', 'https://chrome.google.com/webstore/detail/*'];
const EDGE = ['https://microsoftedge.microsoft.com/addons/detail/*'];

chrome.runtime.onInstalled.addListener(() => chrome.contextMenus.removeAll(() => {
  const add = (id, contexts, documentUrlPatterns) => chrome.contextMenus.create({ id, title: t('menu_' + id), contexts, documentUrlPatterns });
  add('release', ['selection']);
  add('zip', ['page'], STORES);
  add('crx', ['page'], [...STORES, ...EDGE]);
}));

chrome.contextMenus.onClicked.addListener(async ({ menuItemId, selectionText }, tab) => {
  try {
    if (menuItemId === 'release') await release(arrange(find(selectionText ?? ''), { unique: true }), { lazy: true });
    else await crack(target(tab.url), menuItemId, tab.title);
  } catch {
    await chrome.action.setBadgeBackgroundColor({ color: '#d92d20' });
    await chrome.action.setBadgeText({ text: '!' });
    setTimeout(() => chrome.action.setBadgeText({ text: '' }), 4000);
  }
});

// The popup closes as soon as it loses focus, so the long jobs live here.
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (sender.id !== chrome.runtime.id) return;
  const job = { release: () => release(m.items, m.options), crack: () => crack(m.target, m.format, m.title) }[m.do];
  if (!job) return;
  job().then(value => reply({ value }), e => reply({ error: e.message }));
  return true;
});

async function release(items, { lazy, group } = {}) {
  const ids = [];
  let failed = 0;
  for (const { url, query } of items) {
    try {
      const wait = lazy && url && /^https?:/i.test(url);
      const tab = await chrome.tabs.create({ active: false, url: query ? 'about:blank' : wait ? chrome.runtime.getURL('wait/wait.html') + '#' + encodeURIComponent(url) : url });
      if (query) await chrome.search.query({ text: query, tabId: tab.id });
      ids.push(tab.id);
    } catch { failed++; } // an address Chrome refuses must not stop the rest
  }
  if (group && ids.length) await chrome.tabGroups.update(await chrome.tabs.group({ tabIds: ids }), { title: 'Jay', color: 'blue' });
  return { opened: ids.length, failed };
}

async function crack(where, format, title) {
  if (!where) throw new Error('no-target');
  const url = address(where, navigator.userAgent.match(/Chrom(?:e|ium)\/([\d.]+)/)[1]), name = fileName(title, where.id);
  // Edge redirects to a plain http address that an extension page can't read: Chrome downloads it by itself, as CRX
  if (where.store === 'edge') return chrome.downloads.download({ url, filename: name + '.crx' });
  const res = await fetch(url);
  if (!res.ok || res.status === 204) throw new Error('unavailable');
  let bytes = new Uint8Array(await res.arrayBuffer());
  const zip = unwrap(bytes); // also checks that it is a real package
  if (format === 'zip') bytes = zip;
  // shortcut: a data URL holds the whole package in memory, move to an offscreen Blob if packages over ~200 MB matter
  const data = await new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = () => no(r.error);
    r.readAsDataURL(new Blob([bytes], { type: format === 'zip' ? 'application/zip' : 'application/octet-stream' }));
  });
  return chrome.downloads.download({ url: data, filename: `${name}.${format}` });
}
