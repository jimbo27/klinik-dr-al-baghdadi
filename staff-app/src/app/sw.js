// Staff app service worker: lets the app be installed and shows a clear message when offline.
// It never caches staff data or API answers.
const OFFLINE = '<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tiada sambungan</title></head><body style="font:16px system-ui,sans-serif;text-align:center;padding:60px 20px;color:#10302d;background:#f3f7f6"><h1 style="font-size:22px">Tiada sambungan internet</h1><p>No internet connection.</p><p>Semak data / Wi-Fi dan cuba lagi.<br>Check your data or Wi-Fi and try again.</p></body></html>';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
