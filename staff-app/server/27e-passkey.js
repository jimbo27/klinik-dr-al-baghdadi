// src/passkey.js: a real fingerprint / Face ID check for clocking in, using the phone's own passkey (WebAuthn).
// The phone checks the finger or face itself; the app never sees it. When a staff member sets it up, the phone
// makes a key pair and gives us only the public key. Each clock-in, the phone signs a one-time challenge after
// the fingerprint passes, and we check that signature here. Only staff in settings.fp_staff use it.
var pkReady = false;
async function pkEnsure(env) {
  if (pkReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS passkey (id TEXT PRIMARY KEY, staff_id INTEGER NOT NULL, jwk TEXT NOT NULL, alg INTEGER NOT NULL, counter INTEGER DEFAULT 0, label TEXT DEFAULT '', created INTEGER NOT NULL, used INTEGER)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS passkey_staff ON passkey (staff_id)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS pk_chal (staff_id INTEGER NOT NULL, kind TEXT NOT NULL, chal TEXT NOT NULL, exp INTEGER NOT NULL, PRIMARY KEY (staff_id, kind, chal))").run();
  pkReady = true;
}
__name(pkEnsure, "pkEnsure");
var fpStaff = /* @__PURE__ */ __name((settings) => { try { const v = JSON.parse(settings.fp_staff || "[]"); return Array.isArray(v) ? v.map(Number) : []; } catch { return []; } }, "fpStaff");
var PK_CHAL_MS = 10 * 60 * 1e3;
var pkB64 = /* @__PURE__ */ __name((u) => { let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }, "pkB64");
var pkBytes = /* @__PURE__ */ __name((s) => { s = String(s || "").replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); }, "pkBytes");
var pkEq = /* @__PURE__ */ __name((a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; }, "pkEq");
var pkSha = /* @__PURE__ */ __name(async (u) => new Uint8Array(await crypto.subtle.digest("SHA-256", u)), "pkSha");
// Small CBOR reader: enough for WebAuthn's attestation object and COSE keys (maps, arrays, ints, bytes, text).
function pkCbor(u, o = 0) {
  const ib = u[o++], mt = ib >> 5, ai = ib & 31;
  let n = ai;
  if (ai === 24) n = u[o++];
  else if (ai === 25) { n = u[o] << 8 | u[o + 1]; o += 2; }
  else if (ai === 26) { n = (u[o] << 24 >>> 0) + (u[o + 1] << 16 | u[o + 2] << 8 | u[o + 3]); o += 4; }
  else if (ai > 26) throw new Error("cbor");
  if (mt === 0) return [n, o];
  if (mt === 1) return [-1 - n, o];
  if (mt === 2) return [u.slice(o, o + n), o + n];
  if (mt === 3) return [new TextDecoder().decode(u.slice(o, o + n)), o + n];
  if (mt === 4) { const a = []; for (let i = 0; i < n; i++) { const r = pkCbor(u, o); a.push(r[0]); o = r[1]; } return [a, o]; }
  if (mt === 5) { const m = new Map(); for (let i = 0; i < n; i++) { const k = pkCbor(u, o); const v = pkCbor(u, k[1]); m.set(k[0], v[0]); o = v[1]; } return [m, o]; }
  if (mt === 7) return [ai === 21 ? true : ai === 20 ? false : null, o];
  throw new Error("cbor");
}
__name(pkCbor, "pkCbor");
// authenticator data: rpIdHash(32) flags(1) counter(4) [aaguid(16) idLen(2) id coseKey]
function pkAuthData(ad) {
  if (ad.length < 37) throw new Error("authData");
  const out = { rp: ad.slice(0, 32), flags: ad[32], counter: (ad[33] << 24 >>> 0) + (ad[34] << 16 | ad[35] << 8 | ad[36]) };
  if (out.flags & 64) {
    const len = ad[53] << 8 | ad[54];
    out.credId = ad.slice(55, 55 + len);
    out.cose = pkCbor(ad, 55 + len)[0];
  }
  return out;
}
__name(pkAuthData, "pkAuthData");
function pkCoseJwk(m) {
  const kty = m.get(1), alg = m.get(3);
  if (kty === 2 && alg === -7 && m.get(-1) === 1) return { alg, jwk: { kty: "EC", crv: "P-256", x: pkB64(m.get(-2)), y: pkB64(m.get(-3)) } };
  if (kty === 3 && alg === -257) return { alg, jwk: { kty: "RSA", n: pkB64(m.get(-1)), e: pkB64(m.get(-2)) } };
  throw new Error("This phone's key type isn't supported.");
}
__name(pkCoseJwk, "pkCoseJwk");
var pkImport = /* @__PURE__ */ __name((jwk, alg) => crypto.subtle.importKey("jwk", jwk, alg === -7 ? { name: "ECDSA", namedCurve: "P-256" } : { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]), "pkImport");
// ECDSA signatures from WebAuthn are DER; WebCrypto wants r||s, 32 bytes each.
function pkDerToRaw(der) {
  if (der[0] !== 48) throw new Error("sig");
  let o = der[1] & 128 ? 2 + (der[1] & 127) : 2;
  const part = () => { if (der[o++] !== 2) throw new Error("sig"); const len = der[o++]; let v = der.slice(o, o + len); o += len; while (v.length > 32 && v[0] === 0) v = v.slice(1); if (v.length > 32) throw new Error("sig"); const r = new Uint8Array(32); r.set(v, 32 - v.length); return r; };
  const r = part(), s = part(), raw = new Uint8Array(64);
  raw.set(r, 0); raw.set(s, 32);
  return raw;
}
__name(pkDerToRaw, "pkDerToRaw");
async function pkNewChal(env, staffId, kind) {
  await pkEnsure(env);
  const chal = pkB64(crypto.getRandomValues(new Uint8Array(32)));
  // a few may be open at once (two tabs, a re-render); old and expired ones are cleared
  await env.DB.prepare("DELETE FROM pk_chal WHERE exp < ? OR (staff_id = ? AND kind = ? AND chal NOT IN (SELECT chal FROM pk_chal WHERE staff_id = ? AND kind = ? ORDER BY exp DESC LIMIT 4))").bind(Date.now(), staffId, kind, staffId, kind).run();
  await env.DB.prepare("INSERT INTO pk_chal (staff_id, kind, chal, exp) VALUES (?, ?, ?, ?)").bind(staffId, kind, chal, Date.now() + PK_CHAL_MS).run();
  return chal;
}
__name(pkNewChal, "pkNewChal");
// one use only: the challenge is removed whether or not the check passes
async function pkTakeChal(env, staffId, kind, cdBytes) {
  let chal = "";
  try { chal = String(JSON.parse(new TextDecoder().decode(cdBytes)).challenge || ""); } catch { return null; }
  if (!chal) return null;
  const r = await env.DB.prepare("DELETE FROM pk_chal WHERE staff_id = ? AND kind = ? AND chal = ? RETURNING chal, exp").bind(staffId, kind, chal).first();
  return r && r.exp > Date.now() ? r.chal : null;
}
__name(pkTakeChal, "pkTakeChal");
function pkClientData(cdBytes, type, chal, origin) {
  let c;
  try { c = JSON.parse(new TextDecoder().decode(cdBytes)); } catch { return false; }
  return c.type === type && !!chal && c.challenge === chal && c.origin === origin;
}
__name(pkClientData, "pkClientData");
var pkHost = /* @__PURE__ */ __name((request) => new URL(request.url).hostname, "pkHost");
var pkOrigin = /* @__PURE__ */ __name((request) => new URL(request.url).origin, "pkOrigin");
// Checks a fingerprint signature for one clock-in. Returns { ok } or { error }.
async function pkVerify(env, staff, pk, request) {
  await pkEnsure(env);
  if (!pk || typeof pk !== "object") return { error: "The fingerprint check is missing. Try again." };
  const row = await env.DB.prepare("SELECT * FROM passkey WHERE id = ? AND staff_id = ?").bind(String(pk.id || "").slice(0, 400), staff.id).first();
  if (!row) return { error: "This fingerprint isn't set up for your account on this phone. Set it up again in App settings." };
  try {
    const cd = pkBytes(pk.cd), ad = pkBytes(pk.ad), sig = pkBytes(pk.sig);
    const chal = await pkTakeChal(env, staff.id, "get", cd);
    if (!chal) return { error: "The fingerprint check took too long. Try again." };
    if (!pkClientData(cd, "webauthn.get", chal, pkOrigin(request))) return { error: "The fingerprint check didn't match. Try again." };
    const a = pkAuthData(ad);
    if (!pkEq(a.rp, await pkSha(new TextEncoder().encode(pkHost(request))))) return { error: "The fingerprint check didn't match. Try again." };
    if (!(a.flags & 1) || !(a.flags & 4)) return { error: "The phone didn't confirm your fingerprint. Try again." };
    const data = new Uint8Array(ad.length + 32);
    data.set(ad, 0); data.set(await pkSha(cd), ad.length);
    const key = await pkImport(JSON.parse(row.jwk), row.alg);
    const good = row.alg === -7 ? await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, pkDerToRaw(sig), data) : await crypto.subtle.verify({ name: "RSASSA-PKCS1-v1_5" }, key, sig, data);
    if (!good) return { error: "The fingerprint check didn't match. Try again." };
    // a counter that goes backwards means the key was copied; phones that don't count send 0
    if (a.counter && row.counter && a.counter <= row.counter) return { error: "This fingerprint key looks copied. Ask the clinic manager." };
    await env.DB.prepare("UPDATE passkey SET counter = ?, used = ? WHERE id = ?").bind(a.counter, Date.now(), row.id).run();
    return { ok: true };
  } catch (e) {
    return { error: "The fingerprint check couldn't be read. Try again." };
  }
}
__name(pkVerify, "pkVerify");
// For the clock-in: verified, skipped (flagged for the manager), or an error that stops it.
async function pkPunch(env, settings, staff, body, request) {
  if (!fpStaff(settings).includes(staff.id)) return {};
  await pkEnsure(env);
  const has = await env.DB.prepare("SELECT COUNT(*) AS n FROM passkey WHERE staff_id = ?").bind(staff.id).first();
  if (!has || !has.n || !body.pk) return { flag: "nofp" };
  const v = await pkVerify(env, staff, body.pk, request);
  return v.ok ? { fp: true } : v;
}
__name(pkPunch, "pkPunch");
async function pkCount(env, settings, staff) {
  if (!fpStaff(settings).includes(staff.id)) return 0;
  await pkEnsure(env);
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM passkey WHERE staff_id = ?").bind(staff.id).first();
  return r ? r.n : 0;
}
__name(pkCount, "pkCount");
async function handlePasskey({ env, method, body, path, staff, settings, request }) {
  if (!fpStaff(settings).includes(staff.id)) return fail("Fingerprint clock-in isn't switched on for you. Ask the clinic manager.", 403);
  await pkEnsure(env);
  const mine = async () => (await env.DB.prepare("SELECT id, label, created, used FROM passkey WHERE staff_id = ? ORDER BY created").bind(staff.id).all()).results;
  if (path === "" && method === "GET") return json({ keys: await mine() });
  if (path === "get-options" && method === "POST") {
    const keys = await mine();
    if (!keys.length) return fail("Set up your fingerprint first.", 409);
    return json({ challenge: await pkNewChal(env, staff.id, "get"), allow: keys.map((k) => k.id), ttl: PK_CHAL_MS });
  }
  if (path === "reg-options" && method === "POST") {
    const keys = await mine();
    return json({
      challenge: await pkNewChal(env, staff.id, "create"),
      rp: { id: pkHost(request), name: "Klinik Dr. Al Baghdadi" },
      user: { id: pkB64(new TextEncoder().encode("staff-" + staff.id)), name: staff.code, displayName: staff.name },
      exclude: keys.map((k) => k.id)
    });
  }
  if (path === "register" && method === "POST") {
    const keys = await mine();
    if (keys.length >= 3) return fail("You already have 3 phones set up. Remove one first.");
    try {
      const cd = pkBytes(body.cd);
      const chal = await pkTakeChal(env, staff.id, "create", cd);
      if (!chal) return fail("Setting up took too long. Try again.");
      if (!pkClientData(cd, "webauthn.create", chal, pkOrigin(request))) return fail("The setup didn't match. Try again.");
      const ao = pkCbor(pkBytes(body.ao))[0];
      const a = pkAuthData(ao.get("authData"));
      if (!pkEq(a.rp, await pkSha(new TextEncoder().encode(pkHost(request))))) return fail("The setup didn't match. Try again.");
      if (!(a.flags & 1) || !(a.flags & 4)) return fail("The phone didn't confirm your fingerprint. Try again.");
      if (!a.credId || !a.cose) return fail("The phone didn't send a key. Try again.");
      const id = pkB64(a.credId);
      if (id !== String(body.id || "")) return fail("The setup didn't match. Try again.");
      const { alg, jwk } = pkCoseJwk(a.cose);
      await pkImport(jwk, alg);
      const label = clean(body.label, 40) || "Phone";
      await env.DB.prepare("INSERT INTO passkey (id, staff_id, jwk, alg, counter, label, created) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(id, staff.id, JSON.stringify(jwk), alg, a.counter, label, Date.now()).run();
      await audit(env, staff.code, "daftar cap jari", label);
      return json({ ok: true, keys: await mine() });
    } catch (e) {
      if (String(e && e.message).includes("UNIQUE")) return fail("This phone is already set up.");
      return fail(e && e.message && !/cbor|authData/.test(e.message) ? e.message : "The setup couldn't be read. Try again.");
    }
  }
  if (path === "remove" && method === "POST") {
    const r = await env.DB.prepare("DELETE FROM passkey WHERE id = ? AND staff_id = ? RETURNING label").bind(String(body.id || ""), staff.id).first();
    if (!r) return fail("Not found", 404);
    await audit(env, staff.code, "buang cap jari", r.label || "");
    return json({ ok: true, keys: await mine() });
  }
  return fail("Not found", 404);
}
__name(handlePasskey, "handlePasskey");
