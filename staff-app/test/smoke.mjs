// Smoke test for the staff app, run before every deploy. Uses a fresh local database, never the live one.
// Covers: pages, manager set-up and log-in, staff, staff log-in, clock in/out, leave request and approval,
// documents, roster, payroll and payslips, monthly report, backup, notifications and the scheduled jobs.
const BASE = process.env.BASE || "http://127.0.0.1:8799";
let failures = 0, passes = 0;
const jars = { a: {}, s: {} };
function ok(cond, what, extra) {
  if (cond) { passes++; console.log("  ok   " + what); }
  else { failures++; console.log("  FAIL " + what + (extra !== undefined ? "  →  " + JSON.stringify(extra).slice(0, 300) : "")); }
}
async function req(path, { who, body, method, ip = "198.51.100.7", raw } = {}) {
  const jar = who ? jars[who] : {};
  const headers = { "X-Req": "1", "CF-Connecting-IP": ip };
  const ck = Object.entries(jar).map(([k, v]) => k + "=" + v).join("; ");
  if (ck) headers.Cookie = ck;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const r = await fetch(BASE + path, { method: method || (body !== undefined ? "POST" : "GET"), headers, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" });
  for (const c of r.headers.getSetCookie ? r.headers.getSetCookie() : []) {
    const [kv] = c.split(";"); const i = kv.indexOf("="); if (who && i > 0) jar[kv.slice(0, i)] = kv.slice(i + 1);
  }
  if (raw) return { status: r.status, type: r.headers.get("content-type") || "", buf: Buffer.from(await r.arrayBuffer()) };
  const text = await r.text();
  let j; try { j = JSON.parse(text); } catch { j = { _text: text.slice(0, 200) }; }
  j._status = r.status;
  return j;
}
const ymd = (d) => d.toISOString().slice(0, 10);
const myToday = () => ymd(new Date(Date.now() + 8 * 36e5));
function nextWeekday(fromDays) { const d = new Date(Date.now() + 8 * 36e5 + fromDays * 864e5); while ([0, 6].includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + 1); return ymd(d); }

async function main() {
  console.log("Pages");
  const v = await req("/api/version"); ok(v._status === 200 && v.v, "version answers", v);
  for (const p of ["/", "/admin", "/kiosk"]) { const r = await req(p, { raw: true }); ok(r.status === 200 && /<!doctype html>/i.test(r.buf.toString()), p + " loads", r.status); }
  for (const p of ["/app.js", "/app.css", "/sw.js"]) { const r = await req(p, { raw: true }); ok(r.status === 200 && r.buf.length > 200, p + " loads", r.status); }
  const js = await req("/app.js", { raw: true });
  try { new Function(js.buf.toString()); ok(true, "app.js has no syntax errors"); } catch (e) { ok(false, "app.js has no syntax errors", String(e)); }
  const sw = await req("/sw.js", { raw: true });
  try { new Function(sw.buf.toString()); ok(true, "sw.js has no syntax errors"); } catch (e) { ok(false, "sw.js has no syntax errors", String(e)); }

  console.log("Manager");
  const PW = "test-password-123";
  let r = await req("/api/admin/setup", { who: "a", body: { password: PW } });
  if (r._status === 409) r = await req("/api/admin/login", { who: "a", body: { password: PW } });
  ok(r.ok, "manager set-up / log-in", r);
  ok((await req("/api/admin/leave/state", { who: "a" }))._status === 200, "manager can open leave data");
  ok((await req("/api/admin/leave/state"))._status === 401, "leave data is closed without log-in");
  const set = await req("/api/admin/settings", { who: "a" });
  ok(set._status === 200 && set.clinic_lat, "clinic settings load", set);

  console.log("Staff");
  r = await req("/api/admin/staff", { who: "a", body: { name: "Test Person", role: "Tester", shift_start: "10:00", code: "T01", pin: "4826" } });
  ok(r.ok || r._status === 409, "add a staff member", r);
  const people = await req("/api/admin/staff", { who: "a" });
  const me = (people.rows || []).find((p) => p.code === "T01");
  ok(!!me, "staff member is listed", people);
  r = await req("/api/login", { who: "s", body: { code: "T01", pin: "0000" } }); ok(r._status >= 400, "wrong PIN is refused", r);
  r = await req("/api/login", { who: "s", body: { code: "T01", pin: "4826" } }); ok(r.ok, "staff log-in", r);
  let m = await req("/api/me", { who: "s" }); ok(m._status === 200 && m.code === "T01", "staff home data", m);
  ok(Array.isArray(m.shifts) && m.shifts.length === 14, "staff sees their next shifts", m.shifts);

  console.log("Clock in and out");
  const lat = +set.clinic_lat, lng = +set.clinic_lng;
  const t1 = m.status === "in" ? "out" : "in";
  r = await req("/api/punch", { who: "s", body: { type: t1, lat, lng, acc: 10, device: "test-device-1" } }); ok(r.ok, "clock " + t1, r);
  r = await req("/api/punch", { who: "s", body: { type: t1 === "in" ? "out" : "in", lat, lng, acc: 10, device: "test-device-1" } }); ok(r._status === 429, "a second press within a minute is refused", r);
  m = await req("/api/me", { who: "s" }); ok(m.status === t1 || (t1 === "out" && m.status === "out"), "staff home shows the clock-" + t1, m.status);
  const today = await req("/api/admin/today", { who: "a" }); ok(today._status === 200 && Array.isArray(today.rows), "attendance today", today);
  ok((await req("/api/admin/sec/state", { who: "a" }))._status === 200, "clinic Wi-Fi page data");
  ok((await req("/api/kiosk/code"))._status === 401, "reception code is hidden from unpaired devices");
  jars.k = {};
  r = await req("/api/admin/sec/kiosk-pair", { who: "a", body: {} }); ok(r.ok, "set up a reception screen", r);
  jars.k = Object.fromEntries(Object.entries(jars.a).filter(([k]) => k === "sa_k"));
  const kc = await req("/api/kiosk/code", { who: "k" }); ok(/^\d{6}$/.test(kc.code || ""), "reception screen shows a 6-digit code", kc);

  console.log("Leave");
  const day = nextWeekday(20);
  r = await req("/api/leave/request", { who: "s", body: { type: "annual", dates: [day], reason: "smoke test" } }); ok(r.ok && r.id, "apply for annual leave on " + day, r);
  const lid = r.id;
  if (lid) {
    r = await req("/api/leave/doc", { who: "s", body: { req_id: lid, name: "slip.pdf", mime: "application/pdf", data: Buffer.from("%PDF-1.4 test").toString("base64") } }); ok(r.ok, "attach a document", r);
    if (r.doc) { const d = await req("/api/admin/leave/doc/" + r.doc.id, { who: "a", raw: true }); ok(d.status === 200 && d.buf.toString().startsWith("%PDF"), "manager opens the document", d.status); }
    r = await req("/api/admin/leave/decide", { who: "a", body: { id: lid, action: "approved", note: "ok" } }); ok(r.ok, "manager approves", r);
    const st = await req("/api/leave/state", { who: "s" }); ok(JSON.stringify(st).includes(lid), "staff sees the request", st._status);
  }

  const myNow = new Date(Date.now() + 8 * 36e5), td = myToday();
  if (![0, 6].includes(myNow.getUTCDay()) && myNow.getUTCHours() >= 6) {
    r = await req("/api/leave/request", { who: "s", body: { type: "sick", dates: [td], urgent: true, reason: "smoke test" } });
    if (r.ok) {
      await req("/api/admin/leave/decide", { who: "a", body: { id: r.id, action: "approved", note: "" } });
      let sec = await req("/api/admin/sec/state", { who: "a" });
      ok((sec.clash || []).some((c) => c.id === r.id && c.day === td), "clock-in on an approved leave day is caught", sec.clash);
      const dr = await req("/api/admin/leave/dropday", { who: "a", body: { id: r.id, day: td } }); ok(dr.ok && dr.cancelled, "give the day back", dr);
      sec = await req("/api/admin/sec/state", { who: "a" }); ok(!(sec.clash || []).some((c) => c.id === r.id), "no longer flagged", sec.clash);
    } else ok(false, "urgent leave for today", r);
  } else console.log("  skip leave-day clash check (weekend or before 6am)");

  console.log("Roster");
  const wk = await req("/api/admin/roster/week?from=" + day, { who: "a" }); ok(wk._status === 200 && wk.days && wk.days.length === 7, "roster week", wk);
  r = await req("/api/admin/roster/set", { who: "a", body: { staff_id: me && me.id, day: nextWeekday(30), start: "14:00", end: "22:00", note: "test", mode: "day" } }); ok(r.ok, "change one shift", r);
  const cd = nextWeekday(40);
  r = await req("/api/admin/roster/close", { who: "a", body: { day: cd, reason: "test" } }); ok(r.ok, "close the clinic for a day", r);
  const cw = await req("/api/admin/roster/week?from=" + cd, { who: "a" });
  ok((cw.holidays || []).some((h) => h.day === cd && h.closed) && cw.staff.every((s) => s.days.find((x) => x.day === cd).off), "everyone is off that day", cw.holidays);
  r = await req("/api/admin/roster/reopen", { who: "a", body: { day: cd } }); ok(r.ok, "open it again", r);

  console.log("Payroll and payslips");
  const month = myToday().slice(0, 7);
  r = await req("/api/admin/pay/rules", { who: "a", body: { open: "10:00", close: "22:00", break_h: 2, staff: { T01: { basic: 2000, rate: 10, week_hours: 45, epf_ee: 11, epf_er: 13, socso_ee: 0, socso_er: 0, eis_ee: 0, eis_er: 0, extra: "contract" } } } }); ok(r.ok, "save pay rules", r);
  const prep = await req("/api/admin/pay/prepare?month=" + month, { who: "a" });
  const row = (prep.staff || []).find((s) => s.code === "T01");
  ok(!!row && row.suggest.working_days > 0, "prepare payroll", prep);
  if (row) {
    ok(row.hours && row.hours.clinic === 10 && row.hours.contract === 9, "clinic 10 h a day against 9 h contract", row.hours);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest, notes: "test" }] } }); ok(r.ok && r.published === 1, "publish payslip", r);
    const wd = row.suggest.working_days, xh = row.suggest.extra_hours;
    const want = Math.round((2000 + xh * 10 - Math.ceil(2000 * 0.11)) * 100) / 100;
    const slip = await req("/api/pay/slip", { who: "s", body: { month, pin: "4826" } });
    ok(slip.data && Math.abs(slip.data.net - want) < 0.01, `payslip net is right (${wd} days, ${xh} h)`, { got: slip.data && slip.data.net, want });
    ok((await req("/api/pay/slip", { who: "s", body: { month, pin: "1111" } }))._status === 401, "payslip needs the right PIN");
    // signing on publish
    const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
    ok(!slip.sig, "a payslip published without signing has no signature", slip.sig);
    r = await req("/api/admin/pay/sig", { who: "a" }); ok(r._status === 200 && r.sig === null, "no saved signature yet", r);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest }], sig: { png: "data:image/jpeg;base64,AAAA" } } }); ok(r._status === 400, "a signature that isn't a drawn PNG is refused", r);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest }], sig: { png: PNG } } }); ok(r.ok, "sign and publish", r);
    const sg = await req("/api/admin/pay/sig", { who: "a" }); ok(sg.sig && sg.sig.png === PNG && sg.sig.id, "the signature is saved for next time", sg);
    const ss = await req("/api/pay/slip", { who: "s", body: { month, pin: "4826" } }); ok(ss.sig && ss.sig.png === PNG && ss.sig.at > 0, "staff see the signature and date on their payslip", ss.sig);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest }], sig_id: 99999 } }); ok(r._status === 400, "an unknown saved signature is refused", r);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest }], sig_id: sg.sig.id } }); ok(r.ok, "publish again with the saved signature", r);
    const st2 = await req("/api/admin/pay/state", { who: "a" }); const mine = (st2.slips || []).find((v) => v.code === "T01" && v.month === month);
    ok(mine && mine.signed_at && st2.sigs && st2.sigs[mine.sig_id], "the manager's list shows it signed, ready to print all", mine);
    // staff confirm they received it
    let ls = await req("/api/pay/list", { who: "s" }); ok((ls.months || []).some((m) => m.month === month && m.signed && !m.ack_at), "staff see it needs their signature", ls);
    r = await req("/api/admin/pay/remind", { who: "a", body: { staff_id: row.staff_id, month } }); ok(r.ok || /notifications on/.test(r.error || ""), "manager can remind them", r);
    r = await req("/api/pay/query", { who: "s", body: { month, note: "Extra hours look short" } }); ok(r.ok, "staff can say something isn't right", r);
    let st3 = await req("/api/admin/pay/state", { who: "a" }); ok((st3.slips || []).some((v) => v.code === "T01" && v.month === month && v.query === "Extra hours look short"), "the manager sees the question", st3.slips && st3.slips.length);
    r = await req("/api/pay/sign", { who: "s", body: { month, pin: "0000", png: PNG, agree: true } }); ok(r._status === 401, "signing needs the right PIN", r);
    r = await req("/api/pay/sign", { who: "s", body: { month, pin: "4826", png: PNG } }); ok(r._status === 400, "signing needs them to agree", r);
    r = await req("/api/pay/sign", { who: "s", body: { month, pin: "4826", png: PNG, agree: true } }); ok(r.ok && r.at > 0, "staff sign their payslip", r);
    const s3 = await req("/api/pay/slip", { who: "s", body: { month, pin: "4826" } }); ok(s3.ack && s3.ack.png === PNG && !s3.query, "their signature is on the payslip and the question is cleared", { ack: !!s3.ack, query: s3.query });
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest }], sig_id: sg.sig.id } }); ok(r.ok, "publishing the same figures again", r);
    st3 = await req("/api/admin/pay/state", { who: "a" }); ok((st3.slips || []).some((v) => v.code === "T01" && v.month === month && v.ack_at), "keeps the staff signature when nothing changed", null);
    r = await req("/api/admin/pay/acks", { who: "a" }); ok(r.acks && r.acks[row.staff_id + "|" + month], "staff signatures for printing all", null);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: row.staff_id, ...row.suggest, allowance: 50 }], sig_id: sg.sig.id } }); ok(r.ok, "publishing changed figures", r);
    ls = await req("/api/pay/list", { who: "s" }); ok((ls.months || []).some((m) => m.month === month && m.signed && !m.ack_at), "changed figures need signing again", ls);
    // keeping payslips in step: a closure after publishing marks the payslip out of date until it's fixed
    let wd0 = null; for (let i = 1; i <= 28; i++) { const d = month + "-" + String(i).padStart(2, "0"); if (![0, 6].includes(new Date(d + "T00:00:00Z").getUTCDay())) { wd0 = d; break; } }
    r = await req("/api/admin/roster/close", { who: "a", body: { day: wd0, reason: "sync test" } }); ok(r.ok, "close the clinic on " + wd0 + " after publishing", r);
    let stl = await req("/api/admin/pay/stale", { who: "a" });
    ok((stl.stale || []).some((x) => x.code === "T01" && x.month === month && x.stale.some((k) => k.k === "working_days" && k.now === wd - 1)), "payslip is flagged out of date (working days " + wd + " → " + (wd - 1) + ")", stl);
    const p2 = await req("/api/admin/pay/prepare?month=" + month, { who: "a" }); const r2 = (p2.staff || []).find((s) => s.code === "T01");
    ok(r2 && r2.suggest.working_days === wd - 1 && r2.published.stale.length, "prepare payroll shows the new figures and the warning", r2 && r2.published);
    r = await req("/api/admin/pay/publish", { who: "a", body: { month, rows: [{ staff_id: r2.staff_id, ...r2.suggest }] } }); ok(r.ok, "publish again", r);
    stl = await req("/api/admin/pay/stale", { who: "a" }); ok(!(stl.stale || []).some((x) => x.code === "T01"), "no longer out of date", stl);
    await req("/api/admin/roster/reopen", { who: "a", body: { day: wd0 } });
  }

  console.log("Reports, backup, notifications");
  r = await req("/api/admin/report/email", { who: "a", body: { month } }); ok(r.ok, "monthly report email builds", r);
  const bk = await req("/api/admin/ops/backup", { who: "a", raw: true }); ok(bk.status === 200 && bk.buf[0] === 0x1f && bk.buf[1] === 0x8b, "backup downloads", bk.status);
  if (bk.status === 200) (await import("node:fs")).writeFileSync(new URL("./.state/backup.json.gz", import.meta.url), bk.buf);
  r = await req("/api/admin/ops/backup-status", { who: "a" }); ok(r._status === 200, "backup status", r);
  for (const f of ["/icon-192.png", "/icon-512.png", "/icon-maskable-512.png", "/apple-touch-icon.png"]) { const ic = await req(f, { raw: true }); ok(ic.status === 200 && ic.buf[1] === 0x50 && ic.buf[2] === 0x4e, "home-screen icon " + f, ic.status); }
  const pk = await req("/api/push/key"); ok(pk._status === 200 && pk.key && pk.key.length > 60, "notification key", pk);
  ok((await req("/api/admin/ops/docs", { who: "a" }))._status === 200, "document storage status");
  r = await req("/api/admin/log", { who: "a" }); ok(r._status === 200, "activity log", r._status);

  console.log("Privacy");
  r = await req("/api/privacy/state", { who: "s" }); ok(r.cfg && r.cfg.keep_years >= 6, "staff privacy notice settings", r);
  r = await req("/api/privacy/ack", { who: "s", body: {} }); ok(r.ok && r.read_at, "staff marks the notice as read", r);
  r = await req("/api/admin/privacy/state", { who: "a" }); ok(r.preview && (r.acks || []).some((a) => a.code === "T01" && a.at), "manager sees who read it and what is due for deletion", r);
  r = await req("/api/admin/privacy/cfg", { who: "a", body: { keep_years: 3, loc_months: 12 } }); ok(r._status === 400, "keeping records under 6 years is refused", r);

  console.log("Attendance report");
  {
    const to = myToday(), from = new Date(Date.parse(to) - 6 * 864e5).toISOString().slice(0, 10);
    const x = await req(`/api/admin/export.xlsx?from=${from}&to=${to}`, { who: "a", raw: true });
    ok(x.status === 200 && /spreadsheetml/.test(x.type) && x.buf[0] === 0x50 && x.buf[1] === 0x4b, "attendance report downloads as an Excel file", x.status);
    const txt = x.buf.toString("latin1");
    ok(["xl/worksheets/sheet1.xml", "xl/worksheets/sheet2.xml", "xl/worksheets/sheet3.xml", "Summary", "Daily", "All records"].every((k) => txt.includes(k)), "it has the Summary, Daily and All records tabs", null);
    const c = await req(`/api/admin/export.csv?from=${from}&to=${to}`, { who: "a", raw: true });
    const head = c.buf.toString("utf8").replace(/^\uFEFF/, "").split("\r\n")[0];
    ok(c.status === 200 && head.startsWith("Date,Time,Code,Name,Record"), "the CSV has English headings", head);
    ok((await req(`/api/admin/export.xlsx?from=2026-01-01&to=2026-12-31`, { who: "a" }))._status === 400, "a report longer than 3 months is refused", null);
    ok((await req(`/api/admin/export.xlsx?from=${from}&to=${to}`, { raw: true })).status === 401, "the report needs the manager", null);
  }

  console.log("Cuti peristiwa");
  {
    const st0 = await req("/api/admin/leave/state", { who: "a" });
    const cfg = st0.cfg || {};
    const yr = myToday().slice(0, 4);
    r = await req("/api/admin/leave/cfg", { who: "a", body: { ...cfg, defaults: { ...(cfg.defaults || {}), festive: 5 }, cp: [{ date: yr + "-03-20", name: "Extra Hari Raya holiday" }, { date: yr + "-03-20", name: "duplicate" }, { date: "not-a-date" }] } });
    ok(r.ok, "manager saves an announced cuti peristiwa", r);
    const st1 = await req("/api/admin/leave/state", { who: "a" });
    ok((st1.cfg.cp || []).length === 1 && st1.cfg.cp[0].name === "Extra Hari Raya holiday", "it's kept once, with bad dates dropped", st1.cfg.cp);
    ok(!(st1.cfg.defaults || {}).festive, "CP isn't a fixed yearly number any more", st1.cfg.defaults);
    const ss = await req("/api/leave/state", { who: "s" });
    ok((ss.cfg.cp || []).length === 1, "staff receive the announcements, so their CP balance follows them", ss.cfg && ss.cfg.cp);
    await req("/api/admin/leave/cfg", { who: "a", body: { ...cfg, cp: [] } });
  }

  console.log("Clinic cash");
  {
    const JPG = "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==";
    ok((await req("/api/cash", { who: "s" }))._status === 403, "clinic cash is closed to staff who aren't switched on", null);
    const sid = ((await req("/api/admin/staff", { who: "a" })).rows || []).find((v) => v.code === "T01").id;
    r = await req("/api/admin/cash/staff", { who: "a", body: { ids: [sid] } }); ok(r.ok, "manager switches clinic cash on for the front desk", r);
    ok((await req("/api/me", { who: "s" })).cash === true, "the app knows to show Clinic cash to them", null);
    r = await req("/api/cash/add", { who: "s", body: { amount: "abc", item: "Panadol" } }); ok(r._status === 400, "an amount is needed", r);
    r = await req("/api/cash/add", { who: "s", body: { amount: "45.90", item: "Panadol 2 boxes", category: "medicine", vendor: "Farmasi Nilai", receipt: { mime: "image/jpeg", data: JPG } } });
    ok(r.ok && r.balance === -4590, "staff record a payment with a receipt; the drawer goes down by RM45.90", r);
    const cid = r.id;
    const st = await req("/api/cash", { who: "s" }); ok(st.rows.length === 1 && st.rows[0].receipt && st.rows[0].category === "medicine", "staff see it in the list", st.rows && st.rows[0]);
    const rc = await req("/api/cash/receipt/" + cid, { who: "s", raw: true }); ok(rc.status === 200 && rc.buf[0] === 0xff && rc.buf[1] === 0xd8, "the receipt photo opens", rc.status);
    r = await req("/api/admin/cash/topup", { who: "a", body: { amount: "500" } }); ok(r.ok && r.balance === 45410, "manager adds RM500; RM454.10 should be in the drawer", r);
    r = await req("/api/cash/add", { who: "s", body: { amount: "12", item: "Mineral water", category: "food" } }); const c2 = r.id;
    r = await req("/api/cash/cancel", { who: "s", body: { id: c2 } }); ok(r.ok && r.balance === 45410, "staff can cancel their own entry the same day", r);
    r = await req("/api/admin/cash/check", { who: "a", body: { id: cid } }); ok(r.ok, "manager marks an entry checked", r);
    r = await req("/api/cash/cancel", { who: "s", body: { id: cid } }); ok(r._status === 400, "a checked entry can't be cancelled by staff", r);
    const mb = await req("/api/admin/cash?month=" + myToday().slice(0, 7), { who: "a" }); ok(mb.rows.length === 3 && mb.balance === 45410 && mb.rows.some((v) => v.checked), "the manager's cash book has every entry and the balance", { n: mb.rows && mb.rows.length, b: mb.balance });
    const xl = await req("/api/admin/cash/export.xlsx?month=" + myToday().slice(0, 7), { who: "a", raw: true }); ok(xl.status === 200 && xl.buf[0] === 0x50 && xl.buf.toString("latin1").includes("Cash book"), "the cash book downloads as Excel", xl.status);
    ok((await req("/api/admin/cash"))._status === 401, "the cash book needs the manager", null);
  }

  console.log("App settings");
  r = await req("/api/prefs", { who: "s" }); ok(r.lang === "en" && Array.isArray(r.mute) && !r.mute.length, "staff settings start in English with every notification on", r);
  r = await req("/api/prefs", { who: "s", body: { lang: "ms", mute: ["payslip", "shift"] } }); ok(r.lang === "ms" && r.mute.join() === "payslip,shift", "staff choose Bahasa Melayu and turn two notifications off", r);
  r = await req("/api/prefs", { who: "s", body: { mute: ["closures"] } }); ok(r._status === 400, "clinic closures can't be turned off", r);
  r = await req("/api/prefs", { who: "s", body: { lang: "fr" } }); ok(r._status === 400, "only English or Bahasa Melayu", r);
  r = await req("/api/prefs", { who: "s" }); ok(r.lang === "ms" && r.mute.length === 2, "settings are kept", r);
  r = await req("/api/prefs", { who: "s", body: { lang: "en", mute: [] } }); ok(r.lang === "en" && !r.mute.length, "settings change back", r);
  r = await req("/api/prefs"); ok(r._status === 401, "settings need a staff log-in", r);

  console.log("Scheduled jobs");
  for (const c of ["17 19 * * *", "30 14 * * *", "7 1 1 * *"]) {
    const s = await req("/__scheduled?cron=" + encodeURIComponent(c), { raw: true }); ok(s.status === 200, "job " + c + " runs", s.status);
  }
  await new Promise((r) => setTimeout(r, 1500));
  const bs = await req("/api/admin/ops/backup-status", { who: "a" });
  ok(bs.last && bs.last.r2 && (bs.r2 || []).length >= 1, "nightly backup saved to file storage", bs);
  ok((await req("/api/admin/ops/errors", { who: "a" }))._status === 200, "error list for the manager");

  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
