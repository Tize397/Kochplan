// Kochplan Service Worker – bei jedem Update die Versionsnummer erhöhen
const V = 'kochplan-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== V && k !== 'kochplan-share' && k !== 'kochplan-fonts').map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Geteilte Rezeptdatei (Android "Teilen" → Kochplan) annehmen
  if (e.request.method === 'POST' && url.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const form = await e.request.formData();
        const file = form.get('file');
        const text = file && file.size ? await file.text() : (form.get('text') || '');
        const c = await caches.open('kochplan-share');
        await c.put('shared', new Response(text));
      } catch (err) {}
      return Response.redirect('./?share=1#import', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET') return;

  // Schriften von Google: einmal laden, dann offline aus dem Cache
  if (url.host.includes('fonts.googleapis.com') || url.host.includes('fonts.gstatic.com')) {
    e.respondWith(caches.open('kochplan-fonts').then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // App-Seite: erst Netz (für Updates), sonst Cache
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => {
      caches.open(V).then(c => c.put('./index.html', res.clone()));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Rest: Cache zuerst
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
