// src/leave-api.js
var LEAVE_TYPES = {
  annual: "work", emergency: "work", sick: "work", hosp: "work",
  maternity: "cal", paternity: "cal", unpaid: "work", festive: "work", replace: "work"
};
var LEAVE_TYPE_NAMES = {
  annual: "Annual leave", emergency: "Emergency leave", sick: "Medical leave", hosp: "Hospitalisation leave", maternity: "Maternity leave", paternity: "Paternity leave", unpaid: "Unpaid leave", festive: "Festive leave", replace: "Replacement leave"
};
var LEAVE_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS leave_req (id TEXT PRIMARY KEY, staff_id INTEGER NOT NULL, type TEXT NOT NULL, dates TEXT NOT NULL,
     start TEXT NOT NULL, end_day TEXT NOT NULL, half TEXT DEFAULT '', days REAL DEFAULT 0, reason TEXT DEFAULT '', standin INTEGER,
     contact TEXT DEFAULT '', urgent INTEGER DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending', cancel_req INTEGER DEFAULT 0,
     note TEXT DEFAULT '', decided_at INTEGER, created_at INTEGER NOT NULL)`,
  "CREATE INDEX IF NOT EXISTS leave_req_staff ON leave_req(staff_id, start)",
  "CREATE INDEX IF NOT EXISTS leave_req_end ON leave_req(end_day)",
  `CREATE TABLE IF NOT EXISTS leave_doc (id TEXT PRIMARY KEY, req_id TEXT NOT NULL, staff_id INTEGER NOT NULL, name TEXT, mime TEXT,
     size INTEGER, data BLOB, created_at INTEGER)`,
  "CREATE INDEX IF NOT EXISTS leave_doc_req ON leave_doc(req_id)",
  "CREATE TABLE IF NOT EXISTS leave_staff (staff_id INTEGER PRIMARY KEY, join_date TEXT DEFAULT '', ent TEXT DEFAULT '{}', adj TEXT DEFAULT '{}')"
];
var leaveReady = false;
async function ensureLeave(env) {
  if (leaveReady) return;
  await env.DB.batch(LEAVE_SCHEMA.map((sql) => env.DB.prepare(sql)));
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN gender TEXT DEFAULT ''").run(); } catch (e) { }
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN email TEXT DEFAULT ''").run(); } catch (e) { }
  // count_all = 1: every listed day counts, even a weekend or holiday (past records from when the clinic opened those days)
  try { await env.DB.prepare("ALTER TABLE leave_req ADD COLUMN count_all INTEGER DEFAULT 0").run(); } catch (e) { }
  leaveReady = true;
}
__name(ensureLeave, "ensureLeave");
var LEAVE_CFG = { approver: "", workdays: [1, 2, 3, 4, 5], holidays: [], defaults: {}, notice: 0, peaks: [] };
function leaveCfg(settings) {
  try {
    const c = JSON.parse(settings.leave_cfg || "{}");
    return { ...LEAVE_CFG, ...(c && typeof c === "object" ? c : {}) };
  } catch {
    return { ...LEAVE_CFG };
  }
}
__name(leaveCfg, "leaveCfg");
async function phWorked(env, cfg, staffId) {
  const days = (cfg.holidays || []).map((h) => h.date).filter(isDay);
  if (!days.length) return {};
  const q = "SELECT DISTINCT staff_id, day FROM punches WHERE voided = 0 AND type = 'in' AND day IN (" + days.map(() => "?").join(",") + ")" + (staffId ? " AND staff_id = ?" : "");
  const { results } = await env.DB.prepare(q).bind(...days, ...(staffId ? [staffId] : [])).all();
  const out = {};
  for (const r of results) (out[r.staff_id] = out[r.staff_id] || []).push(r.day);
  return out;
}
__name(phWorked, "phWorked");
var parseJson = /* @__PURE__ */ __name((s, d) => { try { const v = JSON.parse(s); return v && typeof v === "object" ? v : d; } catch { return d; } }, "parseJson");
var dayAdd = /* @__PURE__ */ __name((d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10), "dayAdd");
var dowOf = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").getUTCDay(), "dowOf");
function countLeave(type, dates, half, cfg, all) {
  const hol = new Set((cfg.holidays || []).map((h) => h.date));
  const wd = cfg.workdays || [1, 2, 3, 4, 5];
  const n = LEAVE_TYPES[type] === "cal" || all ? dates.length : dates.filter((d) => wd.includes(dowOf(d)) && !hol.has(d)).length;
  return half && n ? 0.5 : n;
}
__name(countLeave, "countLeave");
function leaveOut(r, full) {
  const o = {
    id: r.id, staff_id: r.staff_id, type: r.type, dates: parseJson(r.dates, []), start: r.start, end: r.end_day,
    half: r.half || "", days: r.days, count_all: !!r.count_all, urgent: !!r.urgent, status: r.status, cancel_req: !!r.cancel_req,
    created_at: r.created_at, decided_at: r.decided_at || null
  };
  if (full) Object.assign(o, { reason: r.reason || "", standin: r.standin || null, contact: r.contact || "", note: r.note || "" });
  return o;
}
__name(leaveOut, "leaveOut");
var DOC_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
var DOC_MAX = 1572864;
function docResponse(row) {
  const bytes = row.data instanceof ArrayBuffer ? new Uint8Array(row.data) : new Uint8Array(row.data || []);
  const mime = DOC_TYPES[row.mime] ? row.mime : "application/octet-stream";
  const name = String(row.name || "document").replace(/[^\w.\- ]+/g, "_").slice(0, 80) || "document";
  const headers = securityHeaders(new Headers({
    "Content-Type": mime,
    "Cache-Control": "private, no-store",
    "Content-Disposition": (mime.startsWith("image/") ? "inline" : "attachment") + `; filename="${name}"`
  }));
  return new Response(bytes, { headers });
}
__name(docResponse, "docResponse");
async function leaveStaffList(env) {
  const { results } = await env.DB.prepare("SELECT id, code, name, role, active FROM staff ORDER BY name").all();
  return results;
}
__name(leaveStaffList, "leaveStaffList");

async function handleLeaveStaff({ env, settings, path, method, body, staff }) {
  await ensureLeave(env);
  const cfg = leaveCfg(settings);
  const now = Date.now();
  const today = calendarDay(now);
  if (path === "state" && method === "GET") {
    const all = await leaveStaffList(env);
    const prof = await env.DB.prepare("SELECT * FROM leave_staff WHERE staff_id = ?").bind(staff.id).first();
    const mine = (await env.DB.prepare("SELECT * FROM leave_req WHERE staff_id = ? ORDER BY start DESC LIMIT 500").bind(staff.id).all()).results;
    const docs = (await env.DB.prepare("SELECT id, req_id, name, mime, size, created_at FROM leave_doc WHERE staff_id = ? ORDER BY created_at").bind(staff.id).all()).results;
    const team = (await env.DB.prepare(
      "SELECT staff_id, dates, half, count_all FROM leave_req WHERE staff_id <> ? AND status = 'approved' AND end_day >= ?"
    ).bind(staff.id, dayAdd(today, -400)).all()).results;
    return json({
      now, today,
      me: { id: staff.id, name: staff.name, code: staff.code, role: staff.role },
      staff: all.filter((s) => s.active).map((s) => ({ id: s.id, name: s.name, role: s.role })),
      cfg: { approver: cfg.approver, workdays: cfg.workdays, holidays: cfg.holidays, defaults: cfg.defaults, notice: cfg.notice || 0, peaks: cfg.peaks || [], cp: cfg.cp || [] },
      phw: (await phWorked(env, cfg, staff.id))[staff.id] || [],
      profile: { join: prof ? prof.join_date : "", gender: prof && prof.gender || "", ent: parseJson(prof && prof.ent, {}), adj: parseJson(prof && prof.adj, {}) },
      mine: mine.map((r) => leaveOut(r, true)),
      docs,
      team: team.map((t) => ({ staff_id: t.staff_id, dates: parseJson(t.dates, []), half: t.half || "", count_all: !!t.count_all }))
    });
  }
  if (path === "request" && method === "POST") {
    const type = String(body.type || "");
    if (!LEAVE_TYPES[type]) return fail("Choose a leave type.");
    let dates;
    if (LEAVE_TYPES[type] === "cal") {
      const s = String(body.start || ""), e = String(body.end || "");
      if (!isDay(s) || !isDay(e) || e < s) return fail("Choose the first and last day.");
      dates = [];
      for (let d = s; d <= e && dates.length < 200; d = dayAdd(d, 1)) dates.push(d);
    } else {
      dates = Array.isArray(body.dates) ? [...new Set(body.dates.map(String))].filter(isDay).sort() : [];
      if (!dates.length || dates.length > 60) return fail("Choose between 1 and 60 days.");
      const hol = new Set((cfg.holidays || []).map((h) => h.date));
      dates = dates.filter((d) => (cfg.workdays || [1, 2, 3, 4, 5]).includes(dowOf(d)) && !hol.has(d));
      if (!dates.length) return fail("Those dates fall on rest days or public holidays only.");
    }
    if (dates[0] < dayAdd(today, -60) || dates[dates.length - 1] > dayAdd(today, 400)) return fail("Those dates are too far away.");
    const urgent = !!body.urgent;
    const gp = await env.DB.prepare("SELECT gender FROM leave_staff WHERE staff_id = ?").bind(staff.id).first();
    const gender = gp && gp.gender || "";
    if (type === "maternity" && gender === "M" || type === "paternity" && gender === "F") return fail("That leave type doesn't apply to you.");
    if (urgent && (dates.length !== 1 || dates[0] !== today)) return fail("Urgent leave is for today only.");
    const notice = Math.max(0, parseInt(cfg.notice, 10) || 0);
    if (type === "annual" && !urgent && notice && dates[0] < dayAdd(today, notice))
      return fail(`Annual leave needs ${notice} days' notice. The earliest date is ${new Date(dayAdd(today, notice) + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" })}. For something sudden, use emergency leave.`);
    const half = LEAVE_TYPES[type] === "work" && dates.length === 1 && (body.half === "am" || body.half === "pm") ? body.half : "";
    const days = countLeave(type, dates, half, cfg);
    if (!days) return fail("Those dates fall on rest days or public holidays only.");
    const busy = (await env.DB.prepare(
      "SELECT dates FROM leave_req WHERE staff_id = ? AND status IN ('pending','approved') AND end_day >= ? AND start <= ?"
    ).bind(staff.id, dates[0], dates[dates.length - 1]).all()).results;
    const taken = new Set(busy.flatMap((b) => parseJson(b.dates, [])));
    const clash = dates.find((d) => taken.has(d));
    if (clash) return fail("You already have leave on " + clash + ".");
    let standin = parseInt(body.standin, 10);
    if (standin) {
      const s = await env.DB.prepare("SELECT id FROM staff WHERE id = ? AND active = 1").bind(standin).first();
      if (!s || standin === staff.id) standin = null;
    } else standin = null;
    const id = randomHex(12);
    await env.DB.prepare(
      `INSERT INTO leave_req (id, staff_id, type, dates, start, end_day, half, days, reason, standin, contact, urgent, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).bind(id, staff.id, type, JSON.stringify(dates), dates[0], dates[dates.length - 1], half, days,
      clean(body.reason, 500), standin, clean(body.contact, 30), urgent ? 1 : 0, now).run();
    await audit(env, staff.code, urgent ? "mohon cuti segera" : "mohon cuti", `${LEAVE_TYPE_NAMES[type]} ${dates[0]}${dates.length > 1 ? " - " + dates[dates.length - 1] : ""} (${days} hari)`);
    await pushNotify(env, { admin: true }, { title: urgent ? `Urgent leave: ${staff.name}` : `Leave request: ${staff.name}`, body: `${LEAVE_TYPE_NAMES[type]}, ${pushDates(dates)} (${days} day${days == 1 ? "" : "s"})${urgent ? " \u2014 today" : ""}. Tap to approve or reject.`, url: "/#approvals", tag: "lv-" + id });
    return json({ ok: true, id });
  }
  if (path === "cancel" && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ? AND staff_id = ?").bind(String(body.id || ""), staff.id).first();
    if (!r) return fail("Request not found.", 404);
    if (r.status === "pending") {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', decided_at = ? WHERE id = ?").bind(now, r.id).run();
      await audit(env, staff.code, "batal permohonan cuti", r.id);
      return json({ ok: true });
    }
    if (r.status === "approved" && r.end_day >= today && !r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET cancel_req = 1 WHERE id = ?").bind(r.id).run();
      await audit(env, staff.code, "minta batal cuti", r.id);
      await pushNotify(env, { admin: true }, { title: `Cancellation request: ${staff.name}`, body: `Wants to cancel approved ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} from ${pushDates(parseJson(r.dates, []))}.`, url: "/#approvals", tag: "lv-" + r.id });
      return json({ ok: true });
    }
    return fail("This request can't be cancelled.", 409);
  }
  if (path === "doc" && method === "POST") {
    const r = await env.DB.prepare("SELECT id FROM leave_req WHERE id = ? AND staff_id = ?").bind(String(body.req_id || ""), staff.id).first();
    if (!r) return fail("Request not found.", 404);
    const mime = String(body.mime || "");
    if (!DOC_TYPES[mime]) return fail("Attach a photo (JPG, PNG, WebP) or a PDF.");
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM leave_doc WHERE req_id = ?").bind(r.id).first();
    if (n && n.n >= 5) return fail("A request can have up to 5 documents.");
    let bytes;
    try {
      const bin = atob(String(body.data || ""));
      bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    } catch {
      return fail("The file couldn't be read.");
    }
    const max = env.DOCS ? DOC_MAX_R2 : DOC_MAX;
    if (!bytes.length || bytes.length > max) return fail(`The file must be under ${env.DOCS ? "8" : "1.5"} MB.`);
    const id = randomHex(12);
    const name = clean(body.name, 80) || "document." + DOC_TYPES[mime];
    await docsEnsure(env);
    const key = await docPut(env, id, bytes, mime);
    await env.DB.prepare("INSERT INTO leave_doc (id, req_id, staff_id, name, mime, size, data, created_at, r2) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, r.id, staff.id, name, mime, bytes.length, key ? null : bytes.buffer, now, key).run();
    await pushNotify(env, { admin: true }, { title: `New document from ${staff.name}`, body: `${name} was attached to their leave.`, url: "/#sdocs", tag: "doc-" + r.id });
    return json({ ok: true, doc: { id, req_id: r.id, name, mime, size: bytes.length, created_at: now } });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    await docsEnsure(env);
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ? AND staff_id = ?").bind(m[1], staff.id).first();
    return row ? docResponse({ ...row, data: await docBytes(env, row) }) : fail("Not found", 404);
  }
  return fail("Not found", 404);
}
__name(handleLeaveStaff, "handleLeaveStaff");

async function handleLeaveAdmin({ env, settings, path, method, body }) {
  await ensureLeave(env);
  const cfg = leaveCfg(settings);
  const now = Date.now();
  const today = calendarDay(now);
  if (path === "state" && method === "GET") {
    const staff = await leaveStaffList(env);
    const reqs = (await env.DB.prepare("SELECT * FROM leave_req WHERE end_day >= ? ORDER BY start DESC").bind(dayAdd(today, -800)).all()).results;
    const profs = (await env.DB.prepare("SELECT * FROM leave_staff").all()).results;
    const docs = (await env.DB.prepare("SELECT id, req_id, staff_id, name, mime, size, created_at FROM leave_doc ORDER BY created_at").all()).results;
    return json({
      now, today, staff, cfg, docs,
      phw: await phWorked(env, cfg, 0),
      reqs: reqs.map((r) => leaveOut(r, true)),
      profiles: Object.fromEntries(profs.map((p) => [p.staff_id, { join: p.join_date || "", gender: p.gender || "", email: p.email || "", ent: parseJson(p.ent, {}), adj: parseJson(p.adj, {}) }]))
    });
  }
  if (path === "dropday" && method === "POST") {
    // the staff member worked on a day of their approved leave: take that day out of the leave
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ?").bind(String(body.id || "")).first();
    if (!r || r.status !== "approved") return fail("Approved leave not found.", 404);
    const day = String(body.day || "");
    const dates = parseJson(r.dates, []).filter(isDay);
    if (!dates.includes(day)) return fail("That day isn't part of this leave.");
    const left = dates.filter((d) => d !== day).sort();
    const who = await env.DB.prepare("SELECT code, name FROM staff WHERE id = ?").bind(r.staff_id).first();
    if (!left.length) {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(clean("Worked that day, leave cancelled", 300), now, r.id).run();
    } else {
      await env.DB.prepare("UPDATE leave_req SET dates = ?, start = ?, end_day = ?, days = ?, half = '' WHERE id = ?").bind(JSON.stringify(left), left[0], left[left.length - 1], countLeave(r.type, left, "", cfg, r.count_all), r.id).run();
    }
    await audit(env, "admin", "buang hari cuti (bekerja)", `${who ? who.code : r.staff_id} ${LEAVE_TYPE_NAMES[r.type] || r.type} ${day}`);
    await pushNotify(env, { staff: r.staff_id }, { title: "Leave day given back", body: `You worked on ${new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" })}, so it no longer counts as ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()}.`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Hari cuti dikembalikan", body: `Anda bekerja pada ${msDay(day)}, jadi hari itu tidak lagi dikira sebagai ${msLeaveLow(r.type)}.` } });
    await payStaleAlert(env, settings, [day.slice(0, 7)]);
    return json({ ok: true, cancelled: !left.length });
  }
  if (path === "decide" && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ?").bind(String(body.id || "")).first();
    if (!r) return fail("Request not found.", 404);
    const note = clean(body.note, 300);
    const act = String(body.action || "");
    const who = await env.DB.prepare("SELECT code FROM staff WHERE id = ?").bind(r.staff_id).first();
    const tag = `${who ? who.code : r.staff_id} ${LEAVE_TYPE_NAMES[r.type] || r.type} ${r.start}`;
    if ((act === "approved" || act === "rejected") && r.status === "pending") {
      await env.DB.prepare("UPDATE leave_req SET status = ?, note = ?, decided_at = ? WHERE id = ?").bind(act, note, now, r.id).run();
      await audit(env, "admin", act === "approved" ? "lulus cuti" : "tolak cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: act === "approved" ? "Leave approved \u2714" : "Leave not approved", body: `${LEAVE_TYPE_NAMES[r.type] || "Leave"}, ${pushDates(parseJson(r.dates, []))}${note ? ". Note: " + note : ""}`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: act === "approved" ? "Cuti diluluskan \u2714" : "Cuti tidak diluluskan", body: `${msLeave(r.type)}, ${pushDatesMs(parseJson(r.dates, []))}${note ? ". Nota: " + note : ""}` } });
      return json({ ok: true });
    }
    if (act === "cancel_ok" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "lulus batal cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: "Leave cancelled", body: `Your ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} on ${pushDates(parseJson(r.dates, []))} is cancelled, as you asked.`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Cuti dibatalkan", body: `${msLeave(r.type)} anda pada ${pushDatesMs(parseJson(r.dates, []))} telah dibatalkan, seperti yang anda minta.` } });
      return json({ ok: true });
    }
    if (act === "cancel_no" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "tolak batal cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: "Leave stays booked", body: `Your request to cancel ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} on ${pushDates(parseJson(r.dates, []))} wasn't accepted${note ? ": " + note : "."}`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Cuti kekal", body: `Permintaan untuk membatalkan ${msLeaveLow(r.type)} pada ${pushDatesMs(parseJson(r.dates, []))} tidak diterima${note ? ": " + note : "."}` } });
      return json({ ok: true });
    }
    if (act === "undo" && (r.status === "approved" || r.status === "rejected")) {
      await env.DB.prepare("UPDATE leave_req SET status = 'pending', cancel_req = 0, note = '', decided_at = NULL WHERE id = ?").bind(r.id).run();
      await audit(env, "admin", "buat asal keputusan cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      return json({ ok: true });
    }
    return fail("That request has changed. Reload and try again.", 409);
  }
  if (path === "staff" && method === "POST") {
    const id = parseInt(body.staff_id, 10);
    const s = await env.DB.prepare("SELECT id, code FROM staff WHERE id = ?").bind(id).first();
    if (!s) return fail("Staff not found.", 404);
    const join = isDay(body.join) ? body.join : "";
    const gender = body.gender === "M" || body.gender === "F" ? body.gender : "";
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("That email address doesn't look right.");
    const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x * 2) / 2)) : null; };
    const ent = {};
    for (const k of Object.keys(LEAVE_TYPES)) {
      const v = body.ent && body.ent[k];
      if (v !== undefined && v !== null && v !== "") { const x = num(v, 0, 400); if (x !== null) ent[k] = x; }
    }
    const adj = {};
    if (body.adj && body.adj.annual !== undefined && body.adj.annual !== "") { const x = num(body.adj.annual, -60, 60); if (x !== null) adj.annual = x; }
    await env.DB.prepare(
      "INSERT INTO leave_staff (staff_id, join_date, ent, adj, gender, email) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id) DO UPDATE SET join_date = excluded.join_date, ent = excluded.ent, adj = excluded.adj, gender = excluded.gender, email = excluded.email"
    ).bind(id, join, JSON.stringify(ent), JSON.stringify(adj), gender, email).run();
    await audit(env, "admin", "kemas kini cuti staff", `${s.code} mula ${join || "-"} ${JSON.stringify(ent)} adj ${JSON.stringify(adj)}`);
    return json({ ok: true });
  }
  if (path === "cfg" && method === "POST") {
    const workdays = Array.isArray(body.workdays) ? [...new Set(body.workdays.map(Number))].filter((d) => d >= 0 && d <= 6) : LEAVE_CFG.workdays;
    const holidays = (Array.isArray(body.holidays) ? body.holidays : [])
      .filter((h) => h && isDay(h.date)).slice(0, 100)
      .map((h) => ({ date: h.date, name: clean(h.name, 60) || "Public holiday" }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const defaults = {};
    for (const k of Object.keys(LEAVE_TYPES)) {
      const v = body.defaults && body.defaults[k];
      if (v !== undefined && v !== null && v !== "" && Number.isFinite(Number(v))) defaults[k] = Math.min(400, Math.max(0, Number(v)));
    }
    const notice = Math.min(60, Math.max(0, parseInt(body.notice, 10) || 0));
    const peaks = (Array.isArray(body.peaks) ? body.peaks : [])
      .filter((p) => p && isDay(p.start) && isDay(p.end) && p.end >= p.start).slice(0, 30)
      .map((p) => ({ start: p.start, end: p.end, name: clean(p.name, 60) || "Peak period" }))
      .sort((a, b) => a.start.localeCompare(b.start));
    // cuti peristiwa the government announced: each one gives staff one CP day for that year
    const cp = (Array.isArray(body.cp) ? body.cp : [])
      .filter((c) => c && isDay(c.date)).slice(0, 40)
      .map((c) => ({ date: c.date, name: clean(c.name, 80) || "Cuti peristiwa" }))
      .filter((c, i, a) => a.findIndex((v) => v.date === c.date) === i)
      .sort((a, b) => a.date.localeCompare(b.date));
    delete defaults.festive;
    const out = { approver: clean(body.approver, 80), workdays, holidays, defaults, notice, peaks, cp };
    await saveSetting(env, "leave_cfg", JSON.stringify(out));
    await audit(env, "admin", "tetapan cuti", `${holidays.length} cuti umum, ${cp.length} cuti peristiwa, hari kerja ${workdays.join(",")}`);
    return json({ ok: true });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    await docsEnsure(env);
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ?").bind(m[1]).first();
    return row ? docResponse({ ...row, data: await docBytes(env, row) }) : fail("Not found", 404);
  }
  return fail("Not found", 404);
}
__name(handleLeaveAdmin, "handleLeaveAdmin");


