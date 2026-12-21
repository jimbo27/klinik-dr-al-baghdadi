// src/security.js — clinic Wi-Fi check, shared-phone check, flags and alert emails
// A flag, not a shared promise: Workers refuse a promise made by one request and awaited by another
// (that broke log-ins right after a deploy, when several requests start at once). Each step is safe to repeat.
var SEC_READY = false;
var SEC_NETS = null;
async function secEnsure(env) {
  if (SEC_READY) return;
  for (const q of [
    "ALTER TABLE punches ADD COLUMN flags TEXT",
    "ALTER TABLE punches ADD COLUMN dev TEXT",
    "ALTER TABLE punches ADD COLUMN net TEXT",
    "ALTER TABLE punches ADD COLUMN reviewed INTEGER DEFAULT 0",
    "ALTER TABLE punches ADD COLUMN via TEXT"
  ]) {
    try { await env.DB.prepare(q).run(); } catch (e) { }
  }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS trusted_net (id INTEGER PRIMARY KEY AUTOINCREMENT, net TEXT UNIQUE NOT NULL, label TEXT DEFAULT '', added_at INTEGER, added_by TEXT DEFAULT '')").run();
  SEC_READY = true;
}
__name(secEnsure, "secEnsure");
function netKey(ip) {
  let s = String(ip || "").trim().toLowerCase();
  if (s.includes(".") && s.includes(":")) s = s.slice(s.lastIndexOf(":") + 1);
  if (!s.includes(":")) return /^\d{1,3}(\.\d{1,3}){3}$/.test(s) ? s : "";
  const halves = s.split("::");
  if (halves.length > 2) return "";
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const parts = halves.length === 2 ? head.concat(Array(Math.max(0, 8 - head.length - tail.length)).fill("0"), tail) : head;
  if (parts.length < 4 || parts.some((p) => !/^[0-9a-f]{1,4}$/.test(p))) return "";
  return parts.slice(0, 4).map((p) => p.replace(/^0+(?=.)/, "")).join(":") + "::/64";
}
__name(netKey, "netKey");
async function secNets(env, fresh) {
  if (!fresh && SEC_NETS && Date.now() - SEC_NETS.at < 3e4) return SEC_NETS.rows;
  await secEnsure(env);
  const { results } = await env.DB.prepare("SELECT id, net, label, added_at, added_by FROM trusted_net ORDER BY id").all();
  SEC_NETS = { at: Date.now(), rows: results };
  return results;
}
__name(secNets, "secNets");
async function secOnsite(env, ip) {
  const nets = await secNets(env);
  const net = netKey(ip);
  return { net_check: nets.length > 0, onsite: nets.length === 0 || nets.some((n) => n.net === net) };
}
__name(secOnsite, "secOnsite");
// Demo staff accounts (settings.demo_staff) skip the location and clinic Wi-Fi checks, so the manager can try the app anywhere.
var demoStaff = /* @__PURE__ */ __name((settings) => { try { const v = JSON.parse(settings.demo_staff || "[]"); return Array.isArray(v) ? v.map(Number) : []; } catch { return []; } }, "demoStaff");
var SEC_TEXT = {
  wifi: "Not on the clinic Wi-Fi",
  shared: "Done on a phone another staff member used today",
  phone: "Not this staff member's usual phone",
  nofp: "Clocked without the fingerprint check"
};
async function secAfterPunch(env, staff, punchId, o) {
  await secEnsure(env);
  const net = netKey(o.ip);
  const flags = [];
  const nets = await secNets(env);
  let via = null;
  if (nets.length && !o.demo && !nets.some((n) => n.net === net)) {
    if (o.code && o.settings && await kioskCheck(env, o.settings, o.code)) via = "code";
    else flags.push("wifi");
  }
  const { results } = await env.DB.prepare(
    "SELECT p.staff_id, p.dev, p.ip, p.ua, p.ts, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day = ? AND p.staff_id <> ? AND p.voided = 0 AND p.source = 'app'"
  ).bind(o.day, staff.id).all();
  const ua = clean(o.ua, 200);
  // Shared phone: the phone belongs to another staff member, or another staff member clocked with it today
  // and it isn't this person's own registered phone (so the phone's owner is not flagged for their own punches).
  const mine = o.device && staff.device_id && staff.device_id === o.device;
  let other = null;
  if (o.device) {
    const owner = await env.DB.prepare("SELECT id AS staff_id, name FROM staff WHERE device_id = ? AND id <> ?").bind(o.device, staff.id).first();
    if (owner) other = owner;
  }
  if (!other && !mine)
    other = results.find((r) => o.device && r.dev && r.dev === o.device || String(o.ip).includes(":") && r.ip === o.ip && r.ua === ua && Math.abs(r.ts - o.now) < 3 * HOUR) || null;
  if (other) flags.push("shared:" + other.staff_id);
  if (!o.deviceOk) flags.push("phone");
  if (o.fpFlag) flags.push(o.fpFlag);
  await env.DB.prepare("UPDATE punches SET flags = ?, dev = ?, net = ?, via = ?, reviewed = 0 WHERE id = ?").bind(flags.join(","), o.device || null, net, via, punchId).run();
  if (flags.includes("wifi")) { try { await secNetChange(env, o, net); } catch (e) { console.error("net change", e && e.stack || e); } }
  if (flags.length) {
    const why = flags.map((f) => { const k = f.split(":")[0]; return k === "shared" ? (other ? "on " + other.name + "'s phone" : "on another staff member's phone") : k === "wifi" ? "not on the clinic Wi-Fi" : k === "nofp" ? "without the fingerprint check" : "not their usual phone"; }).join(", ");
    await pushNotify(env, { admin: true }, { title: `Flagged clock-${o.type}: ${staff.name}`, body: `${new Date(o.now + TZ_OFFSET_MS).toISOString().slice(11, 16)}, ${why}.`, url: "/#home", tag: "flag-" + punchId });
    try {
      await secMail(env, staff, o, flags, net, other);
    } catch (e) {
      console.error("flag mail", e && e.stack || e);
    }
  }
  let onLeave = null;
  if (o.type === "in") {
    try {
      const c = (await leaveClash(env, o.day, staff.id)).find((x) => x.day === o.day);
      if (c) {
        onLeave = c.type;
        await pushNotify(env, { admin: true }, { title: `${staff.name} clocked in on approved leave`, body: `${c.type_name}, ${o.day}. Take that day out of the leave so it isn't taken from the balance?`, url: "/#home", tag: "clash-" + c.id + o.day });
      }
    } catch (e) { console.error("leave clash", e && e.stack || e); }
  }
  return { flags: flags.map((f) => f.split(":")[0]), via, on_leave: onLeave };
}
__name(secAfterPunch, "secAfterPunch");
// Days of approved full-day leave on which the staff member clocked in anyway.
async function leaveClash(env, since, staffId) {
  const { results } = await env.DB.prepare(
    "SELECT r.id, r.staff_id, r.type, r.half, d.value AS day, s.name, s.code FROM leave_req r JOIN staff s ON s.id = r.staff_id, json_each(r.dates) d WHERE r.status = 'approved' AND r.end_day >= ? AND d.value >= ?" + (staffId ? " AND r.staff_id = ?" : "") + " AND EXISTS (SELECT 1 FROM punches p WHERE p.staff_id = r.staff_id AND p.day = d.value AND p.voided = 0 AND p.type = 'in') ORDER BY d.value DESC"
  ).bind(...(staffId ? [since, since, staffId] : [since, since])).all();
  return results.filter((x) => !x.half).map((x) => ({ id: x.id, staff_id: x.staff_id, name: x.name, code: x.code, day: x.day, type: x.type, type_name: LEAVE_TYPE_NAMES[x.type] || x.type }));
}
__name(leaveClash, "leaveClash");
// Unifi can give the clinic a new internet address. When 2 or more staff clock in from the same unknown
// network on one day, all within the clinic's GPS area, tell the manager once so it can be trusted in one tap.
async function secSuggest(env, days) {
  const radius = +((await env.DB.prepare("SELECT v FROM settings WHERE k = 'radius_m'").first()) || {}).v || 80;
  const since = workDay(Date.now() - (days || 7) * DAY);
  const trusted = new Set((await secNets(env, true)).map((n) => n.net));
  const { results } = await env.DB.prepare("SELECT net, COUNT(DISTINCT staff_id) AS staff, COUNT(*) AS punches, MAX(ts) AS last, MAX(day) AS day FROM punches WHERE day >= ? AND voided = 0 AND net IS NOT NULL AND net <> '' AND flags LIKE '%wifi%' AND dist IS NOT NULL AND dist <= ? GROUP BY net HAVING COUNT(DISTINCT staff_id) >= 2 ORDER BY last DESC").bind(since, radius).all();
  return results.filter((r) => !trusted.has(r.net));
}
__name(secSuggest, "secSuggest");
async function secNetChange(env, o, net) {
  if (!net || o.dist == null) return;
  const sug = (await secSuggest(env, 1)).find((r) => r.net === net && r.day === o.day);
  if (!sug) return;
  const key = "netsug:" + net + ":" + o.day;
  const done = await env.DB.prepare("SELECT v FROM settings WHERE k = ?").bind(key).first();
  if (done) return;
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES (?, '1')").bind(key).run();
  await pushNotify(env, { admin: true }, { title: "The clinic's internet address may have changed", body: `${sug.staff} staff clocked in today from a new network, all at the clinic by GPS. Open Clinic Wi-Fi to trust it in one tap.`, url: "/#wifi", tag: "netsug" });
  try {
    await sendClinicMail(env, "The clinic's internet address may have changed", [
      `${sug.staff} staff clocked in today (${o.day}) from a network the app doesn't know, and their phones' GPS put all of them at the clinic.`,
      "This usually means Unifi gave the clinic a new internet address, so their clock-ins were flagged \"not on the clinic Wi-Fi\".",
      "",
      "If you're sure they were at the clinic: open the staff app, Menu > Clinic Wi-Fi, and tap Trust next to the suggested network. Today's flags from it are cleared.",
      "https://staff.klinikalbaghdadi.com/#wifi"
    ]);
  } catch (e) { console.error("netsug mail", e && e.stack || e); }
}
__name(secNetChange, "secNetChange");
async function secMail(env, staff, o, flags, net, other) {
  if (!env.MAIL || !env.RESET_TO) return;
  const rules = [["secmail", 40, DAY]];
  if (await anyLimited(env, rules)) return;
  await recordFailures(env, rules);
  const t = new Date(o.now + TZ_OFFSET_MS);
  const hhmm2 = t.toISOString().slice(11, 16);
  const when = t.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const lines = flags.map((f) => {
    const k = f.split(":")[0];
    if (k === "wifi") return `- ${SEC_TEXT.wifi} (network ${net || "unknown"}).`;
    if (k === "shared") return `- Done on ${other ? other.name + "'s" : "another staff member's"} phone.`;
    return `- ${SEC_TEXT[k] || k}.`;
  });
  const from = "noreply@klinikalbaghdadi.com";
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: Flagged clock ${o.type}: ${staff.name.replace(/[\r\n]/g, " ")} at ${hhmm2}`,
    `Date: ${mailDate(o.now)}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    `${staff.name} clocked ${o.type} at ${hhmm2} on ${when} (Malaysia time).`,
    "The clock-" + o.type + " was recorded and marked red for you to check:",
    ...lines,
    o.dist != null ? `Location: ${o.dist} m from the clinic.` : "Location: not sent.",
    "",
    `Check it in the staff app: ${o.origin}/#home`,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
}
__name(secMail, "secMail");
async function handleSecAdmin({ request, env, settings, path, method, body, ip }) {
  await secEnsure(env);
  if (path === "state" && method === "GET") {
    const since = workDay(Date.now() - 30 * DAY);
    const { results } = await env.DB.prepare(
      "SELECT p.id, p.staff_id, s.name, s.code, p.type, p.ts, p.day, p.flags, p.net, p.dist FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day >= ? AND p.voided = 0 AND COALESCE(p.reviewed, 0) = 0 AND COALESCE(p.flags, '') <> '' ORDER BY p.ts DESC LIMIT 50"
    ).bind(since).all();
    const names = {};
    const { results: st } = await env.DB.prepare("SELECT id, name FROM staff").all();
    for (const r of st) names[r.id] = r.name;
    return json({
      here: netKey(ip),
      nets: await secNets(env, true),
      suggest: await secSuggest(env, 7),
      clash: await leaveClash(env, workDay(Date.now() - 45 * DAY)),
      kiosk: { here: await kioskScreen(request, settings) },
      flagged: results.map((r) => ({
        id: r.id, staff_id: r.staff_id, name: r.name, code: r.code, type: r.type, ts: r.ts, day: r.day, net: r.net, dist: r.dist,
        flags: String(r.flags).split(",").filter(Boolean).map((f) => {
          const [k, v] = f.split(":");
          return k === "shared" ? { k, other: names[v] || "" } : { k };
        })
      })),
      missing: await missingOuts(env, 45)
    });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "trust") {
    let net = "";
    if (body.punch_id) {
      const p = await env.DB.prepare("SELECT net FROM punches WHERE id = ?").bind(parseInt(body.punch_id, 10) || 0).first();
      net = p && p.net || "";
    } else net = body.here ? netKey(ip) : netKey(body.net);
    if (!net) return fail("That network address isn't valid.");
    const label = clean(body.label, 40) || "Clinic Wi-Fi";
    await env.DB.prepare("INSERT OR IGNORE INTO trusted_net (net, label, added_at, added_by) VALUES (?,?,?,?)").bind(net, label, Date.now(), "admin").run();
    const { results } = await env.DB.prepare("SELECT id, flags FROM punches WHERE net = ? AND flags LIKE '%wifi%'").bind(net).all();
    for (const r of results) {
      const f = String(r.flags).split(",").filter((x2) => x2 && x2 !== "wifi").join(",");
      await env.DB.prepare("UPDATE punches SET flags = ? WHERE id = ?").bind(f, r.id).run();
    }
    SEC_NETS = null;
    await audit(env, "admin", "tambah Wi-Fi klinik", `${label} ${net}`);
    return json({ ok: true, net, cleared: results.length });
  }
  if (path === "kiosk-pair") {
    await kioskKey(env, settings);
    await audit(env, "admin", "skrin kaunter disediakan", "IP " + ip);
    const res = json({ ok: true });
    res.headers.append("Set-Cookie", await kioskPair(settings));
    return res;
  }
  if (path === "kiosk-reset") {
    const ver = String((parseInt(settings.kiosk_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "kiosk_ver", ver);
    await audit(env, "admin", "skrin kaunter dibuang", "");
    return json({ ok: true });
  }
  if (path === "untrust") {
    const row = await env.DB.prepare("SELECT net, label FROM trusted_net WHERE id = ?").bind(parseInt(body.id, 10) || 0).first();
    if (!row) return fail("Not found", 404);
    await env.DB.prepare("DELETE FROM trusted_net WHERE id = ?").bind(parseInt(body.id, 10)).run();
    SEC_NETS = null;
    await audit(env, "admin", "buang Wi-Fi klinik", `${row.label} ${row.net}`);
    return json({ ok: true });
  }
  if (path === "review") {
    const id = parseInt(body.id, 10) || 0;
    const p = await env.DB.prepare("SELECT p.flags, p.day, p.type, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.id = ?").bind(id).first();
    if (!p) return fail("Not found", 404);
    await env.DB.prepare("UPDATE punches SET reviewed = 1 WHERE id = ?").bind(id).run();
    await audit(env, "admin", "semak rekod ditanda", `${p.code} ${p.name} ${p.type} ${p.day} (${p.flags})`);
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handleSecAdmin, "handleSecAdmin");

