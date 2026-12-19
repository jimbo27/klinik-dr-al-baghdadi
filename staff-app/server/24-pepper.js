// src/pepper.js — the manager password is mixed with a secret kept as a Cloudflare Worker secret (not in the database),
// so a copy of the database or a backup can't be used to guess the password offline.
async function adminSecret(env, pw) {
  pw = String(pw || "");
  if (!env.ADMIN_PEPPER) return pw;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PEPPER), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(pw)));
  return Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
}
__name(adminSecret, "adminSecret");
async function adminVerify(env, settings, pw) {
  const peppered = settings.admin_pep === "1";
  if (peppered && !env.ADMIN_PEPPER) return false;
  const ok = await verifySecret(peppered ? await adminSecret(env, pw) : String(pw || ""), settings.admin_salt, settings.admin_hash);
  if (ok && !peppered && env.ADMIN_PEPPER) {
    // upgrade an older password hash the first time the manager logs in
    const salt = randomHex(16);
    await saveSetting(env, "admin_hash", await hashSecret(await adminSecret(env, pw), salt));
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_pep", "1");
    settings.admin_pep = "1";
  }
  return ok;
}
__name(adminVerify, "adminVerify");
async function adminStore(env, pw) {
  const salt = randomHex(16);
  await saveSetting(env, "admin_hash", await hashSecret(await adminSecret(env, pw), salt));
  await saveSetting(env, "admin_salt", salt);
  await saveSetting(env, "admin_pep", env.ADMIN_PEPPER ? "1" : "0");
}
__name(adminStore, "adminStore");

