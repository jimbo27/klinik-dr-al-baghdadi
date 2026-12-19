// src/errors.js — server errors are recorded so the manager hears about them, instead of nobody knowing
async function recordError(env, request, err, where) {
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS app_error (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, place TEXT, msg TEXT)").run();
    const place = where || (() => { try { const u = new URL(request.url); return request.method + " " + u.pathname; } catch { return "?"; } })();
    const msg = String(err && (err.stack || err.message) || err).slice(0, 800);
    await env.DB.prepare("INSERT INTO app_error (ts, place, msg) VALUES (?, ?, ?)").bind(Date.now(), String(place).slice(0, 120), msg).run();
    await env.DB.prepare("DELETE FROM app_error WHERE ts < ?").bind(Date.now() - 90 * 864e5).run();
  } catch (e) { console.error("record error", e && e.stack || e); }
}
__name(recordError, "recordError");
async function recentErrors(env, sinceMs) {
  try {
    const { results } = await env.DB.prepare("SELECT ts, place, msg FROM app_error WHERE ts > ? ORDER BY ts DESC LIMIT 50").bind(Date.now() - sinceMs).all();
    return results;
  } catch { return []; }
}
__name(recentErrors, "recentErrors");
// Once a day: tell the manager if anything went wrong in the last 24 hours.
async function errorDigest(env) {
  const list = await recentErrors(env, 24 * 36e5);
  if (!list.length) return 0;
  const by = {};
  for (const e of list) by[e.place] = (by[e.place] || 0) + 1;
  const what = Object.entries(by).map(([p, n]) => `${p} (${n}×)`).join(", ");
  await pushNotify(env, { admin: true }, { title: "The staff app had errors today", body: `${list.length} error${list.length > 1 ? "s" : ""}: ${what}. Details are in the email.`, url: "/#csettings", tag: "errors" });
  try {
    await sendClinicMail(env, `Staff app: ${list.length} error${list.length > 1 ? "s" : ""} in the last 24 hours`, [
      "These requests failed on the server. Staff may have seen \"Server error, try again\".",
      "",
      ...list.slice(0, 20).map((e) => `${new Date(e.ts + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ")}  ${e.place}\n  ${String(e.msg).split("\n").slice(0, 3).join("\n  ")}`),
      "",
      "Forward this email to whoever maintains the app."
    ]);
  } catch (e) { }
  await audit(env, "admin", "ralat aplikasi", `${list.length}: ${what}`.slice(0, 400));
  return list.length;
}
__name(errorDigest, "errorDigest");

