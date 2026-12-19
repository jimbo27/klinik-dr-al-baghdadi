// src/kiosk.js — reception screen with a code that changes every 30 seconds.
// A staff member who isn't on the clinic Wi-Fi types the code when clocking in, which proves they're at the clinic.
var KIOSK_STEP = 3e4;
async function kioskKey(env, settings) {
  if (settings.kiosk_key) return settings.kiosk_key;
  const k = randomHex(32);
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('kiosk_key', ?)").bind(k).run();
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'kiosk_key'").first();
  settings.kiosk_key = row.v;
  return row.v;
}
__name(kioskKey, "kioskKey");
async function kioskCodeAt(key, step) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("kiosk:" + step)));
  const o = mac[mac.length - 1] & 15;
  const n = ((mac[o] & 127) << 24 | mac[o + 1] << 16 | mac[o + 2] << 8 | mac[o + 3]) % 1e6;
  return String(n).padStart(6, "0");
}
__name(kioskCodeAt, "kioskCodeAt");
// The current code or the one just before it (about a minute in all).
async function kioskCheck(env, settings, code) {
  code = String(code || "").replace(/\D/g, "");
  if (code.length !== 6) return false;
  const key = await kioskKey(env, settings), step = Math.floor(Date.now() / KIOSK_STEP);
  for (const s of [step, step - 1]) if (safeEqual(await kioskCodeAt(key, s), code)) return true;
  return false;
}
__name(kioskCheck, "kioskCheck");
async function kioskScreen(request, settings) {
  const t = await readToken(settings, getCookie(request, "sa_k"));
  return !!(t && t.k === 1 && String(t.v) === String(settings.kiosk_ver || "1"));
}
__name(kioskScreen, "kioskScreen");
async function handleKiosk({ request, env, settings, path, method }) {
  if (path === "code" && method === "GET") {
    if (!await kioskScreen(request, settings)) return fail("This screen isn't set up. Ask the manager to set it up from Clinic Wi-Fi.", 401);
    const key = await kioskKey(env, settings), now = Date.now(), step = Math.floor(now / KIOSK_STEP);
    return json({ code: await kioskCodeAt(key, step), left: KIOSK_STEP - now % KIOSK_STEP, step: KIOSK_STEP, now });
  }
  return fail("Not found", 404);
}
__name(handleKiosk, "handleKiosk");
async function kioskPair(settings) {
  const tok = await makeToken(settings, { k: 1, v: settings.kiosk_ver || "1", exp: Date.now() + 730 * DAY });
  return cookie("sa_k", tok, 730 * 86400);
}
__name(kioskPair, "kioskPair");

