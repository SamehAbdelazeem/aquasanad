// Storage for the phone version. Records stay in this browser (IndexedDB), and it works offline.
{
const opened = new Promise((ok, no) => {
  const r = indexedDB.open('fish-unit-monitor', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('docs');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
const merge = (a, b) => { for (const k of Object.keys(b)) { if (k === '__proto__') continue; if (isObj(b[k]) && isObj(a[k])) merge(a[k], b[k]); else a[k] = b[k]; } return a; };
const subs = new Set();
const bc = 'BroadcastChannel' in self ? new BroadcastChannel('fish-unit-monitor') : null;
const fire = path => subs.forEach(s => (path === s.path || path.startsWith(s.path + '/')) && s.run());
if (bc) bc.onmessage = e => fire(e.data);

// Read, change and write inside one transaction, so two open tabs cannot overwrite each other
async function write(path, change) {
  const d = await opened;
  await new Promise((ok, no) => {
    const tx = d.transaction('docs', 'readwrite'), st = tx.objectStore('docs'), g = st.get(path);
    let bad;
    g.onsuccess = () => { try { st.put(change(g.result), path); } catch (e) { bad = e; tx.abort(); } };
    tx.oncomplete = ok;
    tx.onabort = tx.onerror = () => no(bad || { code: tx.error?.name === 'QuotaExceededError' ? 'quota_exceeded' : 'unavailable' });
  });
  fire(path); bc?.postMessage(path);
}
async function read(range, one) {
  const st = (await opened).transaction('docs').objectStore('docs');
  const ask = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no({ code: 'unavailable' }); });
  if (one) return ask(st.get(range));
  const [k, v] = await Promise.all([ask(st.getAllKeys(range)), ask(st.getAll(range))]);
  return k.map((id, i) => ({ id: id.slice(id.lastIndexOf('/') + 1), data: () => v[i] }));
}
const meta = { fromCache: false, hasPendingWrites: false };
const listen = (path, load, next, error) => {
  let on = true, n = 0;
  const s = { path, run: async () => { const me = ++n; try { const x = await load(); if (on && me === n) next(x); } catch (e) { if (on) error?.(e); } } };
  subs.add(s); s.run();
  return () => { on = false; subs.delete(s); };
};
const doc = path => {
  const get = async () => { const v = await read(path, true); return { id: path.split('/').pop(), exists: v !== undefined, data: () => v, metadata: meta }; };
  return { path, get,
    set: d => write(path, () => clone(d)),
    update: d => write(path, old => { if (old === undefined) throw { code: 'invalid_argument' }; return merge(old, clone(d)); }),
    delete: async () => { const d = await opened; await new Promise((ok, no) => { const tx = d.transaction('docs', 'readwrite'); tx.objectStore('docs').delete(path); tx.oncomplete = ok; tx.onabort = tx.onerror = () => no({ code: 'unavailable' }); }); fire(path); bc?.postMessage(path); },
    acquire: async o => { await write(path, old => merge(old || {}, clone(o.data || {}))); return { acquired: true }; },
    onSnapshot: (next, error) => listen(path, get, next, error) };
};
const collection = (path, test = []) => {
  const get = async () => { const docs = (await read(IDBKeyRange.bound(path + '/', path + '/\uffff'))).filter(d => test.every(([f, op, v]) => op === '<=' ? d.data()[f] <= v : d.data()[f] >= v)); return { docs, size: docs.length, empty: !docs.length, metadata: meta }; };
  return { get, where: (f, op, v) => collection(path, [...test, [f, op, v]]), orderBy: () => collection(path, test), limit: () => collection(path, test),
    onSnapshot: (next, error) => listen(path, get, next, error) };
};

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const downloads = { async save({ filename, data }) {
  const type = { xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', csv: 'text/csv', json: 'application/json', png: 'image/png', pdf: 'application/pdf' }[filename.split('.').pop()];
  const file = new File([data], filename, { type });
  if (ios && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return { status: 'saved' }; } catch (e) { if (e.name === 'AbortError') throw { code: 'declined' }; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return { status: 'saved' };
} };

window.claude = { use: async n => n === 'db' ? (await opened, { doc, collection }) : n === 'downloads' ? downloads : null };
let prompt;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; const b = document.getElementById('bIns'); if (b) b.hidden = false; });
addEventListener('appinstalled', () => { const b = document.getElementById('bIns'); if (b) b.hidden = true; });
window.PWA = { setup($) {
  $('pn').hidden = false;
  $('ios').hidden = !(ios && !installed);
  $('bIns').hidden = !prompt;
  $('bIns').onclick = async () => { const p = prompt; prompt = null; $('bIns').hidden = true; await p?.prompt(); };
  navigator.storage?.persist?.().catch(() => {});
} };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
