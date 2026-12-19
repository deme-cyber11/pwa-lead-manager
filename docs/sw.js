// Retired 2026-12-19: this old copy's cache kept serving the May app (PIN 7111, rejected by the API).
// On update it deletes every cache, unregisters itself and reloads open pages onto the redirect.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
