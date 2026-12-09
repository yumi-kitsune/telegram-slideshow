/* Static assets only. Telegram sessions and media never enter the HTTP cache. */
const PREFIX = 'tg-slideshow-shell-';
const VERSION = PREFIX + '2.0.0-12313605b7f4';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const response = await fetch(new URL('shell.json', self.registration.scope), { cache: 'no-store' });
    if (!response.ok) throw new Error('Static asset index unavailable');
    await cache.addAll((await response.json()).map(path => new URL(path, self.registration.scope).href));
    // Activate only on next app launch so an unlocked session is not interrupted.
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;
  const path = url.pathname.slice(scopePath.length);
  const asset = path.startsWith('assets/') || path.startsWith('ffmpeg/') || ['manifest.webmanifest', 'icon.svg'].includes(path);
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(new URL('./index.html', self.registration.scope))));
  } else if (asset) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const saved = await cache.match(event.request);
      if (saved) return saved;
      const response = await fetch(event.request);
      if (response.ok && response.type === 'basic') await cache.put(event.request, response.clone());
      return response;
    })());
  }
});
