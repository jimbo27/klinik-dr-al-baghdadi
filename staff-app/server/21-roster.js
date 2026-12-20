// src/roster.js — weekly shift pattern per staff member, with changes for single days (Saturday screenings, swaps, days off)
var rosterReady = false;
async function rosterEnsure(env) {
  if (rosterReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS roster (staff_id INTEGER NOT NULL, day TEXT NOT NULL, start TEXT, end_t TEXT, off INTEGER DEFAULT 0, note TEXT DEFAULT '', updated_at INTEGER, PRIMARY KEY (staff_id, day))").run();
  rosterReady = true;
}
__name(rosterEnsure, "rosterEnsure");
function rosterPatterns(settings) {
  try { const p = JSON.parse(settings.roster_pattern || "{}"); return p && typeof p === "object" ? p : {}; } catch { return {}; }
}
__name(rosterPatterns, "rosterPatterns");
// Versions of one staff member's usual week, each in force from a date: [{ from, week }], oldest first.
// week: index 0 = Sunday ... 6 = Saturday; each [start, end] or null for a rest day.
function rosterVersions(settings, sid) {
  const p = rosterPatterns(settings)[sid];
  const fix = /* @__PURE__ */ __name((w) => w.map((v) => Array.isArray(v) && isTime(v[0]) && isTime(v[1]) ? v : null), "fix");
  if (Array.isArray(p) && p.length === 7 && !p[0]?.from) return [{ from: "0000-00-00", week: fix(p) }];
  return Array.isArray(p) ? p.filter((v) => v && isDay(v.from) && Array.isArray(v.week) && v.week.length === 7).map((v) => ({ from: v.from, week: fix(v.week) })).sort((a, b) => a.from.localeCompare(b.from)) : [];
}
__name(rosterVersions, "rosterVersions");
function rosterWeek(settings, s, day) {
  const vs = rosterVersions(settings, s.id).filter((v) => !day || v.from <= day);
  if (vs.length) return vs[vs.length - 1].week;
  const lc = leaveCfg(settings), rules = payRules(settings);
  const start = isTime(s.shift_start) ? s.shift_start : rules.open;
  return [0, 1, 2, 3, 4, 5, 6].map((d) => (lc.workdays || [1, 2, 3, 4, 5]).includes(d) ? [start, rules.close] : null);
}
__name(rosterWeek, "rosterWeek");
var rosterHours = /* @__PURE__ */ __name((start, end, breakH) => {
  if (!isTime(start) || !isTime(end)) return 0;
  const m = (v) => +v.slice(0, 2) * 60 + +v.slice(3, 5);
  let h = (m(end) - m(start) + (m(end) <= m(start) ? 1440 : 0)) / 60;
  if (h > 6) h -= Number(breakH) || 0;
  return Math.max(0, Math.round(h * 100) / 100);
}, "rosterHours");
// Everything needed to answer "what is this person's shift on this day?" for a range of days.
async function rosterLoad(env, settings, from, to) {
  await rosterEnsure(env);
  const lc = leaveCfg(settings);
  const hol = new Map((lc.holidays || []).map((h) => [h.date, h.name]));
  const { results: staff } = await env.DB.prepare("SELECT id, shift_start FROM staff").all();
  const { results: over } = await env.DB.prepare("SELECT staff_id, day, start, end_t, off, note FROM roster WHERE day >= ? AND day <= ?").bind(from, to).all();
  let leave = [];
  try {
    leave = (await env.DB.prepare("SELECT staff_id, type, dates, half FROM leave_req WHERE status = 'approved' AND start <= ? AND end_day >= ?").bind(to, from).all()).results;
  } catch { }
  const weekOf = /* @__PURE__ */ __name((sid, day) => { const s = staff.find((x) => x.id === sid); return s ? rosterWeek(settings, s, day) : []; }, "weekOf");
  const weeks = {};
  for (const s of staff) weeks[s.id] = rosterWeek(settings, s, from);
  const ov = new Map(over.map((r) => [r.staff_id + "|" + r.day, r]));
  const lv = new Map();
  for (const q of leave) for (const d of parseJson(q.dates, [])) lv.set(q.staff_id + "|" + d, { type: q.type, half: q.half || "" });
  const breakH = payRules(settings).break_h;
  const shift = /* @__PURE__ */ __name((sid, day) => {
    const o = ov.get(sid + "|" + day), l = lv.get(sid + "|" + day) || null;
    let r;
    if (o) r = o.off ? { off: true, src: "day", note: o.note || "" } : { start: o.start, end: o.end_t, src: "day", note: o.note || "" };
    else if (hol.has(day)) r = { off: true, src: "holiday", note: hol.get(day) };
    else {
      const w = weekOf(sid, day)[dowOf(day)];
      r = w ? { start: w[0], end: w[1], src: "week" } : { off: true, src: "week" };
    }
    r.leave = l;
    r.hours = r.off ? 0 : rosterHours(r.start, r.end, breakH);
    // a full day of approved leave means no shift to be late for
    r.lateFrom = r.off || l && !l.half ? null : r.start;
    return r;
  }, "shift");
  return { shift, weeks };
}
__name(rosterLoad, "rosterLoad");
var addDays = /* @__PURE__ */ __name((d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10), "addDays");
async function handleRosterAdmin({ env, settings, path, method, body, url }) {
  await rosterEnsure(env);
  if (path === "week" && method === "GET") {
    let from = url.searchParams.get("from") || workDay(Date.now());
    if (!isDay(from)) return fail("Choose a week.");
    from = addDays(from, -((dowOf(from) + 6) % 7));
    const to = addDays(from, 6);
    const R = await rosterLoad(env, settings, from, to);
    const { results: staff } = await env.DB.prepare("SELECT id, code, name, active FROM staff WHERE active = 1 ORDER BY code").all();
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(from, i));
    const rules = payRules(settings);
    const hol = new Map((leaveCfg(settings).holidays || []).map((h) => [h.date, h.name]));
    return json({
      from, to, days, today: workDay(Date.now()), holidays: days.filter((d) => hol.has(d)).map((d) => ({ day: d, name: hol.get(d), closed: /^Clinic closed/i.test(hol.get(d)) })), clinic: { open: rules.open, close: rules.close, break_h: rules.break_h },
      staff: staff.map((s) => ({ id: s.id, code: s.code, name: s.name, week: R.weeks[s.id], days: days.map((d) => ({ day: d, ...R.shift(s.id, d) })) }))
    });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "close" || path === "reopen") {
    const day = String(body.day || ""), today = workDay(Date.now());
    if (!isDay(day) || day < addDays(today, -60) || day > addDays(today, 365)) return fail("Choose a date from the last 2 months to a year ahead.");
    const lc = leaveCfg(settings);
    const hols = (lc.holidays || []).slice();
    const at = hols.findIndex((h) => h.date === day);
    const nice = new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });
    const { results: staff } = await env.DB.prepare("SELECT id FROM staff WHERE active = 1").all();
    if (path === "close") {
      const reason = clean(body.reason, 50);
      if (at >= 0) return fail(/^Clinic closed/i.test(hols[at].name) ? "The clinic is already closed that day." : `That day is already a public holiday (${hols[at].name}).`);
      hols.push({ date: day, name: "Clinic closed" + (reason ? ": " + reason : "") });
      hols.sort((a, b) => a.date.localeCompare(b.date));
      await saveSetting(env, "leave_cfg", JSON.stringify({ ...lc, holidays: hols }));
      await audit(env, "admin", "klinik ditutup", `${day}${reason ? " (" + reason + ")" : ""}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      if (day >= today) for (const s of staff) await pushNotify(env, { staff: s.id }, { title: day === today ? "The clinic is closed today" : `The clinic is closed on ${nice}`, body: `${reason ? reason + ". " : ""}You don't need to come in, and it doesn't use your leave.`, url: "/#calendar", tag: "closed-" + day, ms: { title: day === today ? "Klinik tutup hari ini" : `Klinik tutup pada ${msDay(day, true)}`, body: `${reason ? reason + ". " : ""}Anda tidak perlu datang, dan ia tidak menggunakan cuti anda.` } });
      return json({ ok: true });
    }
    if (at < 0 || !/^Clinic closed/i.test(hols[at].name)) return fail("The clinic isn't marked closed that day.");
    hols.splice(at, 1);
    await saveSetting(env, "leave_cfg", JSON.stringify({ ...lc, holidays: hols }));
    await audit(env, "admin", "klinik dibuka semula", day);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
    if (day >= today) for (const s of staff) await pushNotify(env, { staff: s.id }, { title: `The clinic is open on ${nice} after all`, body: "Your usual shift applies. Check your shifts in the app.", url: "/#home", tag: "closed-" + day, ms: { title: `Klinik dibuka pada ${msDay(day, true)}`, body: "Syif biasa anda terpakai. Semak syif anda dalam app." } });
    return json({ ok: true });
  }
  if (path === "set") {
    const sid = parseInt(body.staff_id, 10) || 0, day = String(body.day || "");
    const s = await env.DB.prepare("SELECT id, code, name, shift_start FROM staff WHERE id = ?").bind(sid).first();
    if (!s || !isDay(day)) return fail("Choose a staff member and a day.");
    const off = !!body.off, start = String(body.start || ""), end = String(body.end || ""), note = clean(body.note, 80);
    if (!off && (!isTime(start) || !isTime(end) || start === end)) return fail("Set a start and an end time.");
    const now = Date.now();
    if (body.mode === "week") {
      const pats = rosterPatterns(settings);
      const val = off ? null : [start, end], dw = dowOf(day);
      let vs = rosterVersions(settings, sid);
      const base = rosterWeek(settings, s, day).slice();
      base[dw] = val;
      vs = vs.filter((v) => v.from !== day).map((v) => v.from > day ? { from: v.from, week: v.week.map((x, i) => i === dw ? val : x) } : v);
      vs.push({ from: day, week: base });
      pats[sid] = vs.sort((a, b) => a.from.localeCompare(b.from));
      await saveSetting(env, "roster_pattern", JSON.stringify(pats));
      await env.DB.prepare("DELETE FROM roster WHERE staff_id = ? AND day >= ? AND CAST(strftime('%w', day) AS INTEGER) = ?").bind(sid, day, dowOf(day)).run();
      const dn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dowOf(day)];
      await audit(env, "admin", "tukar jadual mingguan", `${s.code} ${dn}: ${off ? "cuti rehat" : start + "-" + end}, mulai ${day}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      return json({ ok: true });
    }
    if (body.mode === "reset") {
      await env.DB.prepare("DELETE FROM roster WHERE staff_id = ? AND day = ?").bind(sid, day).run();
      await audit(env, "admin", "tukar jadual", `${s.code} ${day}: ikut jadual biasa`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      return json({ ok: true });
    }
    await env.DB.prepare("INSERT INTO roster (staff_id, day, start, end_t, off, note, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, day) DO UPDATE SET start = excluded.start, end_t = excluded.end_t, off = excluded.off, note = excluded.note, updated_at = excluded.updated_at")
      .bind(sid, day, off ? null : start, off ? null : end, off ? 1 : 0, note, now).run();
    await audit(env, "admin", "tukar jadual", `${s.code} ${day}: ${off ? "tidak bertugas" : start + "-" + end}${note ? " (" + note + ")" : ""}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
    if (day >= workDay(now) && day <= addDays(workDay(now), 14)) {
      await pushNotify(env, { staff: sid }, { title: "Your shift changed", body: `${new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "short" })}: ${off ? "day off" : start + " to " + end}${note ? " (" + note + ")" : ""}.`, url: "/#home", tag: "roster-" + day, kind: "shift", ms: { title: "Syif anda bertukar", body: `${msDay(day, true)}: ${off ? "tidak bertugas" : start + " hingga " + end}${note ? " (" + note + ")" : ""}.` } });
    }
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handleRosterAdmin, "handleRosterAdmin");
async function rosterMine(env, settings, staff) {
  const today = workDay(Date.now()), to = addDays(today, 13);
  const R = await rosterLoad(env, settings, today, to);
  const out = [];
  for (let i = 0; i <= 13; i++) { const d = addDays(today, i); out.push({ day: d, ...R.shift(staff.id, d) }); }
  return out;
}
__name(rosterMine, "rosterMine");

