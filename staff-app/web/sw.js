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
const ICON = 'https://klinikalbaghdadi.com/img/apple-touch-icon.png';
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Klinik Dr. Al Baghdadi', { body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag, icon: ICON, data: { url: d.url || '/#home' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/#home', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) {
      if (new URL(w.url).origin === self.location.origin) { return w.focus().then((f) => (f && f.navigate ? f.navigate(url).catch(() => f) : f)); }
    }
    return self.clients.openWindow(url);
  }));
});
