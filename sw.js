// Service worker: lets the installed app open without a network connection.
// The page itself is fetched network-first (updates arrive as soon as you are online);
// icons, manifest and fonts are served from cache first.
// bump on every manifest change: the manifest is served cache-first, so Chrome would never see a new one
const CACHE = 'suivi-de-vie-v4';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  './fonts/outfit-latin.woff2', './fonts/outfit-latin-ext.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate';
  if (isPage) {
    // a weak signal must not leave the app on a blank screen: after 3 s the offline copy answers, and the network
    // copy still replaces it in the background once it arrives; only a good response (2xx) may become that copy
    const net = fetch(req);
    e.waitUntil(net.then(res => { if (res.ok) { const copy = res.clone(); return caches.open(CACHE).then(c => c.put('./index.html', copy)); } }).catch(() => {}));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const send = r => { if (!done && r) { done = true; clearTimeout(t); resolve(r); } };
      const offline = () => caches.match('./index.html');
      const t = setTimeout(() => offline().then(send), 3000);
      net.then(res => res.ok ? send(res) : offline().then(hit => send(hit || res)),
               () => offline().then(hit => send(hit || Response.error())));
    }));
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
