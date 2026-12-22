// Staff app service worker: lets the app be installed and shows a clear message when offline.
// It never caches staff data or API answers.
const OFFLINE = '<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tiada sambungan</title></head><body style="font:16px system-ui,sans-serif;text-align:center;padding:60px 20px;color:#10302d;background:#f3f7f6"><h1 style="font-size:22px">Tiada sambungan internet</h1><p>No internet connection.</p><p>Semak data / Wi-Fi dan cuba lagi.<br>Check your data or Wi-Fi and try again.</p></body></html>';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});

// Notifications from the clinic (leave decisions, payslips, manager alerts)
const ICON = '/icon-192.png';
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'Klinik Dr. Al Baghdadi', { body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag, icon: ICON, data: { url: d.url || '/#home' } }),
    // tell an open app to refresh, so the new record is there when you look
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => ws.forEach((w) => w.postMessage({ type: 'push', url: d.url || '' })))
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/#home', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) {
      // the app is already open: bring it forward and tell it which screen to show (it refreshes that screen)
      if (new URL(w.url).origin === self.location.origin) { w.postMessage({ type: 'open', url }); return w.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
