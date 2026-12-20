// src/push.js — Web Push (VAPID + aes128gcm, RFC 8291/8292) for staff and the manager
var pushReady = false;
async function ensurePush(env) {
  if (pushReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_sub (endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL, staff_id INTEGER, is_admin INTEGER DEFAULT 0, ua TEXT DEFAULT '', created_at INTEGER, last_ok INTEGER)").run();
  pushReady = true;
}
__name(ensurePush, "ensurePush");
var b64u = /* @__PURE__ */ __name((buf) => { const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }, "b64u");
var unb64u = /* @__PURE__ */ __name((s) => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }, "unb64u");
var cat = /* @__PURE__ */ __name((...a) => { const n = a.reduce((t, x) => t + x.length, 0); const o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; }, "cat");
var VAPID = null;
async function vapidKeys(env, settings) {
  if (VAPID) return VAPID;
  let jwk = null;
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'vapid_jwk'").first();
  if (row && row.v) { try { jwk = JSON.parse(row.v); } catch { jwk = null; } }
  if (!jwk) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    await env.DB.prepare("INSERT INTO settings (k, v) VALUES ('vapid_jwk', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(jwk)).run();
  }
  const priv = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const pub = cat(new Uint8Array([4]), unb64u(jwk.x), unb64u(jwk.y));
  VAPID = { priv, pub, pubB64: b64u(pub) };
  return VAPID;
}
__name(vapidKeys, "vapidKeys");
async function hkdf(salt, ikm, info, bytes) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, bytes * 8));
}
__name(hkdf, "hkdf");
var enc = new TextEncoder();
async function pushEncrypt(sub, payload) {
  const uaPub = unb64u(sub.p256dh), auth = unb64u(sub.auth);
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, shared, cat(enc.encode("WebPush: info\0"), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(enc.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);
  return cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
__name(pushEncrypt, "pushEncrypt");
async function vapidAuth(v, endpoint) {
  const aud = new URL(endpoint).origin;
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: "mailto:dr.albaghdadigroup@gmail.com" })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, v.priv, enc.encode(head + "." + body)));
  return `vapid t=${head}.${body}.${b64u(sig)}, k=${v.pubB64}`;
}
__name(vapidAuth, "vapidAuth");
async function pushSendOne(env, v, sub, msg) {
  try {
    const body = await pushEncrypt(sub, JSON.stringify(msg));
    const r = await fetch(sub.endpoint, { method: "POST", headers: { "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "high", Authorization: await vapidAuth(v, sub.endpoint) }, body });
    if (r.status === 404 || r.status === 410) await env.DB.prepare("DELETE FROM push_sub WHERE endpoint = ?").bind(sub.endpoint).run();
    else if (r.ok) await env.DB.prepare("UPDATE push_sub SET last_ok = ? WHERE endpoint = ?").bind(Date.now(), sub.endpoint).run();
    else console.error("push", r.status, (await r.text()).slice(0, 200));
    return r.ok;
  } catch (e) {
    console.error("push send", e && e.stack || e);
    return false;
  }
}
__name(pushSendOne, "pushSendOne");
// to: { admin: true } or { staff: id }. msg: { title, body, url, tag }
async function pushNotify(env, to, msg) {
  try {
    await ensurePush(env);
    const q = to.admin ? "SELECT * FROM push_sub WHERE is_admin = 1" : "SELECT * FROM push_sub WHERE staff_id = ?";
    const st = env.DB.prepare(q);
    const { results } = await (to.admin ? st : st.bind(to.staff)).all();
    if (!results.length) return 0;
    msg = to.admin ? { title: msg.title, body: msg.body, url: msg.url, tag: msg.tag } : pushFor(await staffPref(env, to.staff), msg);
    if (!msg) return 0;
    const settings = null;
    const v = await vapidKeys(env, settings);
    const out = await Promise.all(results.map((s) => pushSendOne(env, v, s, msg)));
    return out.filter(Boolean).length;
  } catch (e) {
    console.error("pushNotify", e && e.stack || e);
    return 0;
  }
}
__name(pushNotify, "pushNotify");
async function handlePush({ request, env, settings, path, method, body }) {
  await ensurePush(env);
  if (path === "key" && method === "GET") return json({ key: (await vapidKeys(env, settings)).pubB64 });
  const role = body && body.role === "admin" ? "admin" : "staff";
  let staff = null;
  if (role === "admin") {
    if (!await isAdmin(request, settings)) return fail("Sila log masuk sebagai admin.", 401);
  } else {
    staff = await currentStaff(request, env, settings);
    if (!staff) return fail("Please log in.", 401);
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "sub") {
    const s = body.sub || {};
    const ep = String(s.endpoint || ""), keys = s.keys || {};
    if (!/^https:\/\/[^\s]{10,800}$/.test(ep) || !keys.p256dh || !keys.auth) return fail("That browser didn't give a valid subscription.");
    await env.DB.prepare(
      "INSERT INTO push_sub (endpoint, p256dh, auth, staff_id, is_admin, ua, created_at) VALUES (?,?,?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, staff_id = COALESCE(excluded.staff_id, push_sub.staff_id), is_admin = MAX(push_sub.is_admin, excluded.is_admin), ua = excluded.ua"
    ).bind(ep, clean(keys.p256dh, 200), clean(keys.auth, 60), staff ? staff.id : null, role === "admin" ? 1 : 0, clean(request.headers.get("User-Agent"), 160), Date.now()).run();
    return json({ ok: true });
  }
  if (path === "unsub") {
    const ep = String(body.endpoint || "");
    if (role === "admin") await env.DB.prepare("UPDATE push_sub SET is_admin = 0 WHERE endpoint = ?").bind(ep).run();
    else await env.DB.prepare("UPDATE push_sub SET staff_id = NULL WHERE endpoint = ? AND staff_id = ?").bind(ep, staff.id).run();
    await env.DB.prepare("DELETE FROM push_sub WHERE endpoint = ? AND staff_id IS NULL AND is_admin = 0").bind(ep).run();
    return json({ ok: true });
  }
  if (path === "test") {
    const n = await pushNotify(env, role === "admin" ? { admin: true } : { staff: staff.id }, { title: "Notifications are on", body: role === "admin" ? "You'll be told about new leave, urgent leave and flagged clock-ins." : "You'll be told when your leave is decided and when a payslip is ready.", url: "/#home", tag: "test", ms: { title: "Notifikasi dihidupkan", body: "Anda akan dimaklumkan bila cuti anda diputuskan dan bila slip gaji sudah sedia." } });
    return n ? json({ ok: true, sent: n }) : fail("No device is set up for notifications yet.");
  }
  return fail("Not found", 404);
}
__name(handlePush, "handlePush");

function pushDates(ds) {
  ds = (ds || []).filter(isDay).sort();
  const f = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }), "f");
  if (!ds.length) return "";
  return ds.length === 1 ? f(ds[0]) : f(ds[0]) + " \u2013 " + f(ds[ds.length - 1]);
}
__name(pushDates, "pushDates");

