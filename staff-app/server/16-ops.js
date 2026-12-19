// src/ops.js — new-device admin alert, log out all devices, backups (download + nightly email)
var DEV_DAYS = 730;
async function adminDeviceCheck(env, settings, request, ip) {
  let list = [];
  try { list = JSON.parse(settings.admin_devices || "[]"); } catch { list = []; }
  if (!Array.isArray(list)) list = [];
  let id = String(getCookie(request, "sa_dev") || "");
  if (!/^[a-f0-9]{32}$/.test(id)) id = "";
  const now = Date.now();
  const ua = clean(request.headers.get("User-Agent"), 160);
  const known = id && list.find((d) => d.id === id);
  if (known) {
    known.last = now;
    await saveSetting(env, "admin_devices", JSON.stringify(list.slice(-20)));
    return null;
  }
  id = randomHex(16);
  list.push({ id, ua, first: now, last: now, ip });
  await saveSetting(env, "admin_devices", JSON.stringify(list.slice(-20)));
  const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
  try {
    await sendClinicMail(env, "New device signed in to the clinic admin", [
      "The clinic admin was just opened on a device that hasn't signed in before.",
      "",
      `When: ${when} (Malaysia time)`,
      `Browser: ${ua || "unknown"}`,
      `IP address: ${ip}`,
      "",
      "If this was you, there's nothing to do.",
      "If it wasn't you, open the staff app now, go to Menu > Clinic settings > Log out all devices, and change the admin password."
    ]);
  } catch (e) {
    console.error("device mail", e && e.stack || e);
  }
  await audit(env, "admin", "peranti baharu log masuk", `${ua} IP ${ip}`);
  return cookie("sa_dev", id, DEV_DAYS * 86400);
}
__name(adminDeviceCheck, "adminDeviceCheck");
async function handleOpsAdmin({ request, env, settings, path, method, body, ip }) {
  if (path === "logout-all" && method === "POST") {
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "admin_ver", ver);
    await saveSetting(env, "admin_devices", JSON.stringify([]));
    await audit(env, "admin", "log keluar semua peranti admin", "IP " + ip);
    const res = json({ ok: true });
    res.headers.append("Set-Cookie", await adminCookie(settings, ver));
    res.headers.append("Set-Cookie", cookie("sa_dev", "", 0));
    return res;
  }
  if (path === "devices" && method === "GET") {
    let list = [];
    try { list = JSON.parse(settings.admin_devices || "[]"); } catch { }
    const me = String(getCookie(request, "sa_dev") || "");
    return json({ devices: (Array.isArray(list) ? list : []).map((d) => ({ ua: d.ua, first: d.first, last: d.last, ip: d.ip, me: d.id === me })) });
  }
  if (path === "staff-logout" && method === "POST") {
    const id = parseInt(body.staff_id, 10) || 0;
    const s = await env.DB.prepare("SELECT code, name FROM staff WHERE id = ?").bind(id).first();
    if (!s) return fail("Staff not found.", 404);
    await env.DB.prepare("UPDATE staff SET pin_ver = pin_ver + 1 WHERE id = ?").bind(id).run();
    await audit(env, "admin", "log keluar semua peranti staff", `${s.code} ${s.name}`);
    return json({ ok: true });
  }
  if (path === "errors" && method === "GET") return json({ errors: await recentErrors(env, 7 * 864e5) });
  if (path === "backup-status" && method === "GET") {
    const v = parseJson(settings.backup_last || "null", null);
    let r2 = [];
    if (env.DOCS) { try { r2 = (await env.DOCS.list({ prefix: "backups/", limit: 100 })).objects.map((x) => ({ key: x.key.slice(8), kb: Math.round(x.size / 1024) })).sort((a, b) => b.key.localeCompare(a.key)); } catch (e) { } }
    return json({ last: v, r2, connected: !!env.DOCS, errors7: (await recentErrors(env, 7 * 864e5)).length });
  }
  if (path.startsWith("backup-file/") && method === "GET") {
    const name = path.slice("backup-file/".length);
    if (!env.DOCS || !/^klinik-staff-backup-\d{4}-\d{2}-\d{2}\.json\.gz$/.test(name)) return fail("Not found", 404);
    const obj = await env.DOCS.get("backups/" + name);
    if (!obj) return fail("Not found", 404);
    await audit(env, "admin", "muat turun backup", name);
    return new Response(obj.body, { headers: { "Content-Type": "application/gzip", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
  }
  if (path === "docs" && method === "GET") {
    await docsEnsure(env);
    const r = await env.DB.prepare("SELECT SUM(CASE WHEN r2 IS NULL THEN 1 ELSE 0 END) AS db, SUM(CASE WHEN r2 IS NULL THEN 0 ELSE 1 END) AS r2, COALESCE(SUM(size), 0) AS bytes FROM leave_doc").first();
    return json({ connected: !!env.DOCS, in_db: r.db || 0, in_r2: r.r2 || 0, bytes: r.bytes || 0 });
  }
  if (path === "docs-move" && method === "POST") {
    if (!env.DOCS) return fail("File storage isn't connected yet.");
    const n = await docMigrate(env, 200);
    return json({ ok: true, moved: n });
  }
  if (path === "backup" && method === "GET") {
    const data = await backupData(env, { docs: "all" });
    const gz = await gzipText(JSON.stringify(data));
    await audit(env, "admin", "muat turun backup", `${data.counts.total} rows`);
    const name = `klinik-staff-backup-${calendarDay(Date.now())}.json.gz`;
    return new Response(gz, { headers: { "Content-Type": "application/gzip", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
  }
  return fail("Not found", 404);
}
__name(handleOpsAdmin, "handleOpsAdmin");
async function handleOpsStaff({ env, settings, staff, ip }) {
  await env.DB.prepare("UPDATE staff SET pin_ver = pin_ver + 1 WHERE id = ?").bind(staff.id).run();
  const fresh = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(staff.id).first();
  await audit(env, staff.code, "log keluar semua peranti", "IP " + ip);
  return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, fresh) });
}
__name(handleOpsStaff, "handleOpsStaff");
var SECRET_SETTINGS = ["session_key", "reset_hash", "reset_exp", "mfa_hash", "mfa_exp", "mfa_tries", "admin_devices", "vapid_jwk", "kiosk_key", "admin_hash", "admin_salt", "admin_pep"];
function b64OfBytes(v) {
  const u = v instanceof ArrayBuffer ? new Uint8Array(v) : v instanceof Uint8Array ? v : Uint8Array.from(v);
  let s = "";
  for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
  return btoa(s);
}
__name(b64OfBytes, "b64OfBytes");
async function backupData(env, opt) {
  const { results: tabs } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT IN ('attempts', 'push_sub', 'staff_otp') ORDER BY name").all();
  const out = { app: "staff.klinikalbaghdadi.com", format: 2, made_at: new Date().toISOString(), note: "Staff PIN hashes, the manager password and sign-in secrets are left out. After a restore, reset each staff PIN and use Forgot password for the manager. Documents kept in file storage (R2) are listed by their r2 key; their files stay in the R2 bucket.", schema: [], tables: {}, counts: { total: 0 } };
  const { results: sch } = await env.DB.prepare("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND (type = 'table' OR type = 'index') ORDER BY type DESC, name").all();
  out.schema = sch.filter((x) => !["attempts", "push_sub", "staff_otp"].includes(x.name)).map((x) => x.sql);
  for (const { name } of tabs) {
    let sql = `SELECT * FROM "${name}"`;
    const { results } = await env.DB.prepare(sql).all();
    if (name === "leave_doc") {
      await docsEnsure(env);
      // nightly: every document is listed; files still in the database are included if added in the last day,
      // files in R2 stay there. Manual download ("all"): every file is included.
      for (const r of results) {
        if (opt.docs === "all") { if (r.r2 && !r.data) r.data = await docBytes(env, r); }
        else if (r.r2 || r.created_at < Date.now() - 26 * HOUR) r.data = null;
      }
    }
    const rows = results.map((r) => {
      const o = {};
      for (const k in r) {
        const v = r[k];
        if (name === "staff" && (k === "pin_hash" || k === "pin_salt")) continue;
        o[k] = v instanceof ArrayBuffer || v instanceof Uint8Array || Array.isArray(v) && k === "data" ? { $b64: b64OfBytes(v) } : v;
      }
      return o;
    }).filter((o) => !(name === "settings" && SECRET_SETTINGS.includes(o.k)));
    out.tables[name] = rows;
    out.counts[name] = rows.length;
    out.counts.total += rows.length;
  }
  return out;
}
__name(backupData, "backupData");
async function gzipText(s) {
  return await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
}
__name(gzipText, "gzipText");
async function nightlyBackup(env) {
  const steps = [];
  try { await docMigrate(env, 50); } catch (e) { console.error("doc migrate", e && e.stack || e); }
  const data = await backupData(env, { docs: "nightly" });
  const gz = await gzipText(JSON.stringify(data));
  const day = calendarDay(Date.now());
  const fname = `klinik-staff-backup-${day}.json.gz`;
  const c = data.counts;
  let r2ok = false, kept = 0;
  if (env.DOCS) {
    try {
      await env.DOCS.put("backups/" + fname, gz, { httpMetadata: { contentType: "application/gzip" } });
      r2ok = !!await env.DOCS.head("backups/" + fname);
      // keep the last 30 nightly backups in file storage
      const list = await env.DOCS.list({ prefix: "backups/", limit: 1000 });
      const keys = list.objects.map((x) => x.key).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - 30))) await env.DOCS.delete(k);
      kept = Math.min(keys.length, 30);
    } catch (e) { console.error("r2 backup", e && e.stack || e); }
  }
  let mailed = false;
  if (env.MAIL && env.RESET_TO) {
    const attach = gz.byteLength < 15 * 1048576;
    const b64 = attach ? b64OfBytes(gz).replace(/.{1,76}/g, "$&\r\n") : "";
    const bound = "b" + randomHex(12);
    const from = "noreply@klinikalbaghdadi.com";
    const raw = [
      `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
      `To: <${env.RESET_TO}>`,
      `Subject: Staff app backup ${day}`,
      `Date: ${mailDate(Date.now())}`,
      `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
      "MIME-Version: 1.0",
      `Content-Type: multipart/mixed; boundary="${bound}"`,
      "",
      `--${bound}`,
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      `Nightly backup of the staff app (staff.klinikalbaghdadi.com), ${day}.`,
      "",
      `Staff: ${c.staff || 0}   Clock records: ${c.punches || 0}   Leave requests: ${c.leave_req || 0}   Payslips: ${c.payslip || 0}   Documents: ${c.leave_doc || 0}   Log entries: ${c.audit || 0}`,
      r2ok ? `Also saved in Cloudflare file storage (R2), which keeps the last ${kept} nights. MC slips and other documents are kept there as files.` : "File storage (R2) isn't connected, so this email is the only copy.",
      attach ? "" : "The backup is too big to attach; it's in file storage.",
      "",
      "Keep these emails. The attachment holds salaries and IC numbers, so don't forward it.",
      "",
      ...(attach ? [`--${bound}`, `Content-Type: application/gzip; name="${fname}"`, `Content-Disposition: attachment; filename="${fname}"`, "Content-Transfer-Encoding: base64", "", b64] : []),
      `--${bound}--`,
      ""
    ].join("\r\n");
    try { await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw)); mailed = true; } catch (e) { console.error("backup mail", e && e.stack || e); }
  }
  const kb = Math.round(gz.byteLength / 1024);
  await saveSetting(env, "backup_last", JSON.stringify({ at: Date.now(), kb, rows: c.total, r2: r2ok, mailed, kept }));
  await audit(env, "admin", "backup malam dihantar", `${c.total} rows, ${kb} KB${r2ok ? ", R2" : ""}${mailed ? ", e-mel" : ""}`);
  try { await privacyPurge(env, await loadSettings(env, randomHex), true); } catch (e) { console.error("privacy purge", e && e.stack || e); }
  await payStaleAlert(env, null, payMonthsAround(3), true);
  await errorDigest(env);
}
__name(nightlyBackup, "nightlyBackup");

