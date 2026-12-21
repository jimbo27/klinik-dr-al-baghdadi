// src/worker.js
var ETAG = `"${VERSION}"`;
var PAGES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/admin": ["index.html", "text/html; charset=utf-8"],
  "/admin/old": ["admin.html", "text/html; charset=utf-8"],
  "/kiosk": ["index.html", "text/html; charset=utf-8"],
  "/admin/": ["admin.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/admin.js": ["admin.js", "text/javascript; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/manifest.webmanifest": ["manifest.webmanifest", "application/manifest+json"],
  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"],
  "/apple-touch-icon.png": ["apple-touch-icon.png", "image/png", "max-age=86400"],
  "/icon-192.png": ["icon-192.png", "image/png", "max-age=86400"],
  "/icon-512.png": ["icon-512.png", "image/png", "max-age=86400"],
  "/icon-maskable-512.png": ["icon-maskable-512.png", "image/png", "max-age=86400"],
  "/leave": ["index.html", "text/html; charset=utf-8"],
  "/leave/": ["index.html", "text/html; charset=utf-8"],
  "/app.css": ["app.css", "text/css; charset=utf-8"],
  "/sw.js": ["sw.js", "text/javascript; charset=utf-8"],
  "/admin/reset": ["reset.html", "text/html; charset=utf-8"],
  "/reset.js": ["reset.js", "text/javascript; charset=utf-8"],
  "/admin/verify": ["verify.html", "text/html; charset=utf-8"],
  "/verify.js": ["verify.js", "text/javascript; charset=utf-8"],
  "/fonts/archivo.woff2": ["archivo.woff2", "font/woff2", "public, max-age=31536000, immutable"],
  "/fonts/playfair.woff2": ["playfair.woff2", "font/woff2", "public, max-age=31536000, immutable"],
  "/fonts/playfair-italic.woff2": ["playfair-italic.woff2", "font/woff2", "public, max-age=31536000, immutable"]
};
var worker_default = {
  async scheduled(event, env, ctx) {
    if (event.cron === "30 14 * * *") ctx.waitUntil(clockoutReminder(env).catch((e) => (console.error("remind", e && e.stack || e), recordError(env, null, e, "scheduled remind"))));
    else if (event.cron === "7 1 1 * *") ctx.waitUntil(scheduledMonthlyReport(env).catch((e) => (console.error("report", e && e.stack || e), recordError(env, null, e, "scheduled report"))));
    else ctx.waitUntil(nightlyBackup(env).catch((e) => (console.error("backup", e && e.stack || e), recordError(env, null, e, "scheduled backup"))));
  },
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (err) {
      console.error(err && err.stack || err);
      await recordError(env, request, err);
      return fail("Ralat pelayan. Cuba lagi.", 500);
    }
  }
};
async function route(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  if (method === "GET" || method === "HEAD") {
    const page = PAGES[path];
    if (page)
      return asset(request, ASSETS[page[0]], page[1], ETAG, page[2]);
    if (path === "/api/version")
      return json({ v: VERSION });
    if (path === "/robots.txt")
      return text("User-agent: *\nDisallow: /\n");
  }
  if (!path.startsWith("/api/"))
    return text("Not found", 404);
  if (method !== "GET") {
    const origin = request.headers.get("Origin");
    if (origin && origin !== url.origin)
      return fail("Origin ditolak", 403);
    if (request.headers.get("X-Req") !== "1")
      return fail("Permintaan tidak sah", 403);
  }
  await ensureSchema(env);
  const settings = await loadSettings(env, randomHex);
  const ip = request.headers.get("CF-Connecting-IP") || "0.0.0.0";
  let body = {};
  if (method === "POST") {
    try {
      body = await request.json();
    } catch {
      body = {};
    }
    if (!body || typeof body !== "object")
      body = {};
  }
  const ctx = { request, env, settings, method, url, body, ip };
  if (path === "/api/admin/login" || path === "/api/admin/login-code")
    return handleAdminLogin2({ ...ctx, path: path.slice("/api/admin/".length) });
  if (path === "/api/admin/reset-request" || path === "/api/admin/reset")
    return handleAdminReset({ ...ctx, path: path.slice("/api/admin/".length) });
  await secEnsure(env);
  if (path === "/api/login-code" && method === "POST")
    return handleStaffCode(ctx);
  if (path.startsWith("/api/admin/privacy/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePrivacyAdmin({ ...ctx, path: path.slice("/api/admin/privacy/".length) });
  }
  if (path.startsWith("/api/privacy/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff && !await isAdmin(request, settings))
      return fail("Sila log masuk.", 401);
    return handlePrivacyStaff({ ...ctx, staff, path: path.slice("/api/privacy/".length) });
  }
  if (path.startsWith("/api/kiosk/"))
    return handleKiosk({ ...ctx, path: path.slice("/api/kiosk/".length) });
  if (path.startsWith("/api/admin/roster/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleRosterAdmin({ ...ctx, path: path.slice("/api/admin/roster/".length) });
  }
  if (path === "/api/admin/report/email" && method === "POST") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    if (!isMonth(body.month)) return fail("Choose a month.");
    const r = await sendMonthlyReport(env, settings, body.month);
    return r.error ? fail(r.error) : json(r);
  }
  if (path === "/api/prefs") {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Please log in.", 401);
    return handlePrefs({ ...ctx, staff });
  }
  if (path.startsWith("/api/push/"))
    return handlePush({ ...ctx, path: path.slice("/api/push/".length) });
  if (path.startsWith("/api/admin/ops/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleOpsAdmin({ ...ctx, path: path.slice("/api/admin/ops/".length) });
  }
  if (path === "/api/logout-all" && method === "POST") {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleOpsStaff({ ...ctx, staff });
  }
  if (path === "/api/admin/log" && method === "GET") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLogAdmin(ctx);
  }
  if (path === "/api/admin/cash" || path.startsWith("/api/admin/cash/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleCashAdmin({ ...ctx, path: path.slice("/api/admin/cash".length).replace(/^\//, "") });
  }
  if (path === "/api/passkey" || path.startsWith("/api/passkey/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Please log in.", 401);
    return handlePasskey({ ...ctx, staff, path: path.slice("/api/passkey".length).replace(/^\//, "") });
  }
  if (path === "/api/cash" || path.startsWith("/api/cash/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Please log in.", 401);
    return handleCash({ ...ctx, staff, path: path.slice("/api/cash".length).replace(/^\//, "") });
  }
  if (path.startsWith("/api/admin/pay/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePayAdmin({ ...ctx, path: path.slice("/api/admin/pay/".length) });
  }
  if (path.startsWith("/api/pay/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handlePayStaff({ ...ctx, staff, path: path.slice("/api/pay/".length) });
  }
  if (path.startsWith("/api/admin/sec/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleSecAdmin({ ...ctx, path: path.slice("/api/admin/sec/".length) });
  }
  if (path.startsWith("/api/admin/leave/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLeaveAdmin({ ...ctx, path: path.slice("/api/admin/leave/".length) });
  }
  if (path.startsWith("/api/leave/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleLeaveStaff({ ...ctx, staff, path: path.slice("/api/leave/".length) });
  }
  return path.startsWith("/api/admin/") ? handleAdmin({ ...ctx, path: path.slice("/api/admin/".length) }) : handleStaff({ ...ctx, path: path.slice("/api/".length) });
}
__name(route, "route");
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map

