// src/security.js
var enc = new TextEncoder();
var toHex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "toHex");
var randomHex = /* @__PURE__ */ __name((bytes) => toHex(crypto.getRandomValues(new Uint8Array(bytes))), "randomHex");
var b64urlEncode = /* @__PURE__ */ __name((s) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64urlEncode");
var b64urlDecode = /* @__PURE__ */ __name((s) => atob(s.replace(/-/g, "+").replace(/_/g, "/")), "b64urlDecode");
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++)
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
__name(safeEqual, "safeEqual");
async function hashSecret(secret, saltHex, iterations = 1e4) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveBits"]);
  const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
  return iterations + "$" + toHex(bits);
}
__name(hashSecret, "hashSecret");
async function verifySecret(secret, saltHex, stored) {
  if (!stored || !saltHex)
    return false;
  const iterations = parseInt(stored.split("$")[0], 10) || 1e4;
  return safeEqual(await hashSecret(secret, saltHex, iterations), stored);
}
__name(verifySecret, "verifySecret");
var dummyVerify = /* @__PURE__ */ __name((secret) => hashSecret(secret, "00".repeat(16)), "dummyVerify");
var hmacKey = /* @__PURE__ */ __name((settings) => crypto.subtle.importKey("raw", enc.encode(settings.session_key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), "hmacKey");
var sign = /* @__PURE__ */ __name(async (settings, data) => toHex(await crypto.subtle.sign("HMAC", await hmacKey(settings), enc.encode(data))), "sign");
async function makeToken(settings, payload) {
  const body = b64urlEncode(JSON.stringify(payload));
  return body + "." + await sign(settings, body);
}
__name(makeToken, "makeToken");
async function readToken(settings, token) {
  if (!token || !token.includes("."))
    return null;
  const [body, mac] = token.split(".");
  if (!safeEqual(await sign(settings, body), mac))
    return null;
  try {
    const payload = JSON.parse(b64urlDecode(body));
    return payload.exp > Date.now() ? payload : null;
  } catch {
    return null;
  }
}
__name(readToken, "readToken");
function getCookie(request, name) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : null;
}
__name(getCookie, "getCookie");
var cookie = /* @__PURE__ */ __name((name, value, maxAgeS) => `${name}=${value}; Path=/; Max-Age=${maxAgeS}; HttpOnly; Secure; SameSite=Strict`, "cookie");
var MIN = 6e4;
var HOUR = 60 * MIN;
var DAY = 24 * HOUR;
async function isLimited(env, key, max, windowMs) {
  const row = await env.DB.prepare("SELECT n, first FROM attempts WHERE k = ?").bind(key).first();
  return !!(row && Date.now() - row.first < windowMs && row.n >= max);
}
__name(isLimited, "isLimited");
async function anyLimited(env, rules) {
  for (const [key, max, windowMs] of rules)
    if (await isLimited(env, key, max, windowMs))
      return true;
  return false;
}
__name(anyLimited, "anyLimited");
async function recordFailure(env, key, windowMs) {
  await env.DB.prepare(
    `INSERT INTO attempts (k, n, first) VALUES (?1, 1, ?2)
     ON CONFLICT(k) DO UPDATE SET
       n = CASE WHEN ?2 - first > ?3 THEN 1 ELSE n + 1 END,
       first = CASE WHEN ?2 - first > ?3 THEN ?2 ELSE first END`
  ).bind(key, Date.now(), windowMs).run();
}
__name(recordFailure, "recordFailure");
var recordFailures = /* @__PURE__ */ __name(async (env, rules) => {
  for (const [key, , windowMs] of rules)
    await recordFailure(env, key, windowMs);
}, "recordFailures");
var clearAttempts = /* @__PURE__ */ __name((env, ...keys) => env.DB.batch(keys.map((k) => env.DB.prepare("DELETE FROM attempts WHERE k = ?").bind(k))), "clearAttempts");
var pruneAttempts = /* @__PURE__ */ __name((env) => env.DB.prepare("DELETE FROM attempts WHERE first < ?").bind(Date.now() - 2 * DAY).run(), "pruneAttempts");

