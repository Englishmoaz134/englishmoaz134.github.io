/* Parléo service worker — KILL SWITCH.
   Purpose: clear every cache and unregister itself so installed apps load straight
   from the network again. Safe to keep: once unregistered this worker is gone and
   the page loads without any service worker. */
const TAG = 'pleo-sw-kill-1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => {
        try {
          const u = new URL(c.url);
          if (u.searchParams.get('swfix') === TAG) return; // already reloaded once
          u.searchParams.set('swfix', TAG);
          c.navigate(u.toString());
        } catch (err) {}
      });
    } catch (err) {}
  })());
});

/* never serve anything from the worker while it is still in charge */
self.addEventListener('fetch', () => {});
