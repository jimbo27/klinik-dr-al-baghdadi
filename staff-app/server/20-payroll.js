// src/payroll.js — prepare a month's payroll from attendance and leave, then publish it as payslips
var PAYROLL_SCHEMA = "CREATE TABLE IF NOT EXISTS pay_draft (month TEXT NOT NULL, staff_id INTEGER NOT NULL, input TEXT NOT NULL, updated_at INTEGER, PRIMARY KEY (month, staff_id))";
var payrollReady = false;
var PR_RULE_NUM = ["basic", "rate", "epf_ee", "epf_er", "socso_ee", "socso_er", "eis_ee", "eis_er"];
var PR_IN_NUM = ["working_days", "unpaid_days", "extra_hours", "allowance", "claims", "other_ded"];
var prNum = /* @__PURE__ */ __name((v) => { const n = Number(String(v ?? "").replace(/[^0-9.\-]/g, "")); return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0; }, "prNum");
function payRules(settings) {
  let r = {};
  try { r = JSON.parse(settings.pay_rules || "{}") || {}; } catch { r = {}; }
  const t = /* @__PURE__ */ __name((v, d) => isTime(v) ? v : d, "t");
  return { open: t(r.open, "10:00"), close: t(r.close, "22:00"), break_h: r.break_h ?? 2, staff: r.staff && typeof r.staff === "object" ? r.staff : {}, seeded: !!settings.pay_rules };
}
__name(payRules, "payRules");
// Same sums as the Payroll tab of the PAYSLIP sheet.
function payCalc(r, i) {
  const r2 = /* @__PURE__ */ __name((v) => Math.round(v * 100) / 100, "r2");
  const up = /* @__PURE__ */ __name((v) => Math.ceil(r2(v) - 1e-9), "up");
  const n = /* @__PURE__ */ __name((v) => Number(v) || 0, "n");
  const wd = n(i.working_days), ud = n(i.unpaid_days), basic = n(r.basic), rate = n(r.rate), xh = n(i.extra_hours);
  const extra_pay = r2(xh * rate);
  const unpaid_ded = wd ? r2(basic / wd * ud) : 0;
  const allowance = n(i.allowance), claims = n(i.claims), other_ded = n(i.other_ded);
  const gross = r2(basic + extra_pay + allowance);
  const base = basic - unpaid_ded;
  const epf = up(base * n(r.epf_ee) / 100), epf_er = up(base * n(r.epf_er) / 100);
  const socso = n(r.socso_ee), eis = n(r.eis_ee);
  const total_ded = r2(epf + socso + eis + unpaid_ded + other_ded);
  return { working_days: wd, unpaid_days: ud, basic, extra_hours: xh, extra_rate: rate, extra_pay, allowance, unpaid_ded, gross, epf, socso, eis, other_ded, total_ded, claims, net: r2(gross - total_ded + claims), epf_er, socso_er: n(r.socso_er), eis_er: n(r.eis_er) };
}
__name(payCalc, "payCalc");
// Clinic hours a day (open to close, less the break), contract hours a day, and the extra hours a day between them.
function payHours(rules, staffRule, nWorkdays) {
  const mins = /* @__PURE__ */ __name((v) => +v.slice(0, 2) * 60 + +v.slice(3, 5), "mins");
  const clinic = Math.max(0, (mins(rules.close) - mins(rules.open)) / 60 - (Number(rules.break_h) || 0));
  const week = Number(staffRule && staffRule.week_hours) || 45;
  const contract = Math.round(week / (nWorkdays || 5) * 100) / 100;
  return { clinic, week, contract, extra: Math.max(0, Math.round((clinic - contract) * 100) / 100) };
}
__name(payHours, "payHours");
var monthDays = /* @__PURE__ */ __name((m) => { const [y, mo] = m.split("-").map(Number); const n = new Date(Date.UTC(y, mo, 0)).getUTCDate(); return Array.from({ length: n }, (_, i) => `${m}-${String(i + 1).padStart(2, "0")}`); }, "monthDays");
async function payrollEnsure(env) {
  if (payrollReady) return;
  await ensurePay(env);
  await env.DB.prepare(PAYROLL_SCHEMA).run();
  try { await env.DB.prepare("ALTER TABLE payslip ADD COLUMN basis TEXT").run(); } catch (e) { }
  payrollReady = true;
}
__name(payrollEnsure, "payrollEnsure");
// From this month, days on approved leave (annual, emergency, MC and the rest) earn no locum or overtime hours:
// the person isn't at the clinic, and their basic pay already covers the day. Earlier months stay as they were paid.
var PR_LEAVE_NO_EXTRA_FROM = "2026-12";
var PR_AUTO = ["working_days", "unpaid_days", "extra_hours"];
var PR_AUTO_NAME = { working_days: "working days", unpaid_days: "unpaid leave days", extra_hours: "extra hours" };
var prSame = /* @__PURE__ */ __name((a, b) => Math.abs((Number(a) || 0) - (Number(b) || 0)) < 0.005, "prSame");
async function payrollMonth(env, settings, month) {
  await payrollEnsure(env);
  const rules = payRules(settings);
  const lc = leaveCfg(settings);
  const days = monthDays(month), today = workDay(Date.now());
  const hol = new Map((lc.holidays || []).filter((h) => h.date.startsWith(month)).map((h) => [h.date, h.name]));
  const wdays = lc.workdays || [1, 2, 3, 4, 5];
  const workDays = days.filter((d) => wdays.includes(dowOf(d)) && !hol.has(d));
  const holOnWork = [...hol].filter(([d]) => wdays.includes(dowOf(d))).map(([date, name]) => ({ date, name }));
  const { results: staff } = await env.DB.prepare("SELECT id, code, name, shift_start, active FROM staff ORDER BY code").all();
  const { results: punches } = await env.DB.prepare("SELECT staff_id, type, ts, day, voided, source, device_ok FROM punches WHERE day >= ? AND day <= ?").bind(days[0], days[days.length - 1]).all();
  const first = await env.DB.prepare("SELECT MIN(day) AS d FROM punches WHERE voided = 0").first();
  const { results: leave } = await env.DB.prepare("SELECT staff_id, type, dates, half, count_all FROM leave_req WHERE status = 'approved' AND start <= ? AND end_day >= ?").bind(days[days.length - 1], days[0]).all();
  const { results: pub } = await env.DB.prepare("SELECT staff_id, month, data, published_at, basis FROM payslip ORDER BY month DESC").all();
  const { results: drafts } = await env.DB.prepare("SELECT staff_id, input, updated_at FROM pay_draft WHERE month = ?").bind(month).all();
  const cfg = payCfg(settings);
  const RS = await rosterLoad(env, settings, days[0], days[days.length - 1]);
  const out = [];
  for (const s of staff) {
    const all = pub.filter((p) => p.staff_id === s.id), mine = all.filter((p) => p.month <= month);
    const thisSlip = mine.find((p) => p.month === month);
    const prev = mine.find((p) => p.month < month);
    if (!s.active && !thisSlip) continue;
    // pay rules: saved ones, else worked out from the latest published payslip
    let r = rules.staff[s.code];
    let guessed = false;
    if (!r) {
      const d = parseJson((all[0] || {}).data, {});
      const base = (d.basic || 0) - (d.unpaid_ded || 0);
      r = { basic: d.basic || 0, rate: d.extra_rate || 0, epf_ee: base ? Math.round(d.epf / base * 100) : 0, epf_er: base ? Math.round(d.epf_er / base * 100) : 0, socso_ee: d.socso || 0, socso_er: d.socso_er || 0, eis_ee: d.eis || 0, eis_er: d.eis_er || 0, week_hours: 45, extra: "contract" };
      guessed = true;
    }
    // leave in this month
    const lv = {};
    let unpaid = 0, paidOff = 0;
    for (const q of leave.filter((v) => v.staff_id === s.id)) {
      const ds = parseJson(q.dates, []).filter((d) => d.startsWith(month));
      const n = countLeave(q.type, ds, q.half, lc, q.count_all);
      if (!n) continue;
      lv[q.type] = (lv[q.type] || 0) + n;
      if (q.type === "unpaid") unpaid += n;
      else if (month >= PR_LEAVE_NO_EXTRA_FROM) paidOff += countLeave(q.type, ds.filter((d) => workDays.includes(d)), q.half, lc, 0);
    }
    paidOff = Math.round(paidOff * 100) / 100;
    // attendance in this month
    const hrs = { ...payHours(rules, r, wdays.length), leave_days: paidOff };
    const byD = byDay(punches.filter((p) => p.staff_id === s.id));
    let present = 0, ms = 0, over = 0, offDays = 0;
    const missed = [], seen = new Set();
    for (const d of Object.keys(byD).sort()) {
      const sm = summariseDay(byD[d], d, s.shift_start, 0);
      if (sm.firstIn === null) continue;
      seen.add(d);
      present++;
      // one clock-in and one clock-out across a long day: take the unpaid break off
      const worked = sm.count <= 2 && sm.ms > 6 * 36e5 ? Math.max(0, sm.ms - (Number(rules.break_h) || 0) * 36e5) : sm.ms;
      ms += worked;
      if (sm.open && d < today) missed.push(d);
      if (!sm.open) over += workDays.includes(d) ? Math.max(0, worked - hrs.contract * 36e5) : worked;
      if (!workDays.includes(d)) offDays++;
    }
    // rostered working days with no clock-in and no approved leave (only where clock records exist)
    const absent = days.filter((d) => { const sh = RS.shift(s.id, d); return d < today && first && first.d && d >= first.d && !sh.off && !(sh.leave && !sh.leave.half) && !seen.has(d); });
    const worked_leave = days.filter((d) => { const sh = RS.shift(s.id, d); return sh.leave && !sh.leave.half && seen.has(d); });
    const draft = drafts.find((v) => v.staff_id === s.id);
    const wd = workDays.length;
    const pd = parseJson((prev || {}).data, {});
    // shifts rostered on rest days or public holidays (e.g. a Saturday screening) are all extra hours
    const restShifts = days.filter((d) => !workDays.includes(d)).map((d) => ({ day: d, ...RS.shift(s.id, d) })).filter((x) => !x.off && x.hours > 0).map((x) => ({ day: x.day, start: x.start, end: x.end, hours: x.hours, note: x.note || "" }));
    const restH = Math.round(restShifts.reduce((a, x) => a + x.hours, 0) * 100) / 100;
    const xh = Math.max(0, Math.round((Math.max(0, wd - unpaid - paidOff) * hrs.extra + restH) * 100) / 100);
    const suggest = { working_days: wd, unpaid_days: unpaid, extra_hours: xh, allowance: pd.allowance || 0, claims: 0, other_ded: 0, notes: "" };
    if (r.extra === "clock") suggest.extra_hours = Math.round(over / 36e5 * 4) / 4;
    // a saved draft follows the calendar for figures the manager didn't change; changed ones are kept and flagged
    let dOut = null;
    const changes = [];
    if (draft) {
      const din = parseJson(draft.input, {});
      dOut = { ...din, updated_at: draft.updated_at };
      delete dOut.basis;
      const b = din.basis;
      if (b) for (const k of PR_AUTO) {
        if (prSame(din[k], b[k])) { if (!prSame(din[k], suggest[k])) { changes.push({ k, name: PR_AUTO_NAME[k], from: din[k], to: suggest[k], auto: true }); dOut[k] = suggest[k]; } }
        else if (!prSame(b[k], suggest[k])) changes.push({ k, name: PR_AUTO_NAME[k], yours: din[k], now: suggest[k], auto: false });
      }
    }
    // a published payslip whose calendar figures have changed since it was published
    let pubOut = null;
    if (thisSlip) {
      const pdx = parseJson(thisSlip.data, {}), bs = parseJson(thisSlip.basis, null);
      const stale = bs ? PR_AUTO.filter((k) => !prSame(bs[k], suggest[k])).map((k) => ({ k, name: PR_AUTO_NAME[k], then: bs[k], now: suggest[k], slip: pdx[k] })) : [];
      pubOut = { at: thisSlip.published_at, net: pdx.net, stale, tracked: !!bs };
    }
    out.push({
      staff_id: s.id, code: s.code, name: s.name, label: ((cfg.staff || {})[s.code] || {}).xlabel || "Extra hours",
      rules: r, guessed, leave: lv, hours: hrs, rest: { shifts: restShifts, hours: restH },
      att: { present, hours: Math.round(ms / 36e5 * 100) / 100, over: Math.round(over / 36e5 * 4) / 4, missed, off_days: offDays, absent, worked_leave },
      suggest, draft: dOut, changes,
      published: pubOut,
      prev: prev ? { month: prev.month, net: pd.net, allowance: pd.allowance || 0 } : null
    });
  }
  const md = monthDays(month);
  return { month, today, work_days: workDays.length, holidays: holOnWork, records_from: first && first.d || null, partial: !first || !first.d || first.d > md[0] || md[md.length - 1] >= today, open: rules.open, close: rules.close, break_h: rules.break_h, staff: out };
}
__name(payrollMonth, "payrollMonth");
// Published payslips whose working days, unpaid leave or extra hours no longer match the calendar, roster and leave.
async function payStale(env, settings, months) {
  const out = [];
  for (const m of months) {
    const pm = await payrollMonth(env, settings, m);
    for (const v of pm.staff) if (v.published && v.published.stale.length) out.push({ month: m, staff_id: v.staff_id, code: v.code, name: v.name, stale: v.published.stale });
  }
  return out;
}
__name(payStale, "payStale");
var payMonthsAround = /* @__PURE__ */ __name((n) => { const t = workDay(Date.now()); const out = []; for (let i = 0; i < n; i++) { const d = new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1 - i, 1)); out.push(d.toISOString().slice(0, 7)); } return out; }, "payMonthsAround");
// Tell the manager (once per change) when something makes a published payslip out of date.
async function payStaleAlert(env, settings, months, email) {
  try {
    settings = settings || await loadSettings(env, randomHex);
    const list = await payStale(env, settings, [...new Set(months)].filter(isMonth));
    for (const m of [...new Set(list.map((x) => x.month))]) {
      const items = list.filter((x) => x.month === m);
      const sig = JSON.stringify(items.map((x) => [x.code, x.stale.map((s) => [s.k, s.now])]));
      const key = "paystale:" + m;
      const prev = await env.DB.prepare("SELECT v FROM settings WHERE k = ?").bind(key).first();
      if (prev && prev.v === sig) continue;
      await saveSetting(env, key, sig);
      const mn = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
      const what = items.map((x) => `${x.name}: ${x.stale.map((s) => `${s.name} ${s.then} → ${s.now}`).join(", ")}`).join("; ");
      await pushNotify(env, { admin: true }, { title: `${mn} payslips need updating`, body: `${what}. Open Prepare payroll and publish again.`, url: "/#payprep", tag: "paystale-" + m });
      if (email) { try { await sendClinicMail(env, `${mn} payslips need updating`, [`Something changed after the ${mn} payslips were published (leave, roster, a clinic closure or attendance), so these figures no longer match:`, "", ...items.map((x) => `${x.name}: ${x.stale.map((s) => `${s.name} was ${s.then}, now ${s.now}`).join("; ")}`), "", "Open the staff app, Payslips > Prepare payroll, check the figures and publish again:", "https://staff.klinikalbaghdadi.com/#payprep"]); } catch (e) { } }
      await audit(env, "admin", "slip gaji perlu dikemas kini", `${m}: ${what}`);
    }
    return list;
  } catch (e) { console.error("pay stale", e && e.stack || e); return []; }
}
__name(payStaleAlert, "payStaleAlert");
async function handlePayroll({ env, settings, path, method, body, url }) {
  await payrollEnsure(env);
  const rules = payRules(settings);
  if (path === "stale" && method === "GET") return json({ stale: await payStale(env, settings, payMonthsAround(3)) });
  if (path === "prepare" && method === "GET") {
    const month = url.searchParams.get("month") || "";
    if (!isMonth(month)) return fail("Choose a month.");
    return json(await payrollMonth(env, settings, month));
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "draft") {
    if (!isMonth(body.month)) return fail("Choose a month.");
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 50) : [];
    const now = Date.now();
    for (const r of rows) {
      const id = parseInt(r.staff_id, 10) || 0;
      if (!id) continue;
      const input = { notes: clean(r.notes, 600) };
      for (const k of PR_IN_NUM) input[k] = prNum(r[k]);
      if (r.basis && typeof r.basis === "object") { input.basis = {}; for (const k of PR_AUTO) input.basis[k] = prNum(r.basis[k]); }
      await env.DB.prepare("INSERT INTO pay_draft (month, staff_id, input, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(month, staff_id) DO UPDATE SET input = excluded.input, updated_at = excluded.updated_at").bind(body.month, id, JSON.stringify(input), now).run();
    }
    await audit(env, "admin", "simpan draf gaji", `${body.month}, ${rows.length} staff`);
    return json({ ok: true, at: now });
  }
  if (path === "publish") {
    if (!isMonth(body.month)) return fail("Choose a month.");
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 50) : [];
    const sg = await paySign(env, settings, body);
    if (sg.error) return fail(sg.error);
    const { results: staff } = await env.DB.prepare("SELECT id, code, name FROM staff").all();
    const now = Date.now(), done = [], skipped = [];
    const fresh = await payrollMonth(env, settings, body.month);
    const newRules = { ...rules.staff };
    for (const r of rows) {
      const s = staff.find((v) => v.id === (parseInt(r.staff_id, 10) || 0));
      if (!s) continue;
      let rule = rules.staff[s.code];
      if (!rule) {
        const g = r.rules || {};
        rule = { extra: g.extra === "clock" ? "clock" : "contract", week_hours: prNum(g.week_hours) || 45 };
        for (const k of PR_RULE_NUM) rule[k] = prNum(g[k]);
        newRules[s.code] = rule;
      }
      const input = {};
      for (const k of PR_IN_NUM) input[k] = prNum(r[k]);
      const data = payClean({ ...payCalc(rule, input), slip_no: body.month.replace("-", "") + "-" + s.code, notes: clean(r.notes, 600) });
      if (!(data.basic > 0)) { skipped.push(s.name); continue; }
      await env.DB.prepare("INSERT INTO payslip (staff_id, month, data, published_at, sig_id, signed_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, month) DO UPDATE SET data = excluded.data, published_at = excluded.published_at, sig_id = excluded.sig_id, signed_at = excluded.signed_at, ack_png = CASE WHEN payslip.data = excluded.data THEN payslip.ack_png END, ack_at = CASE WHEN payslip.data = excluded.data THEN payslip.ack_at END, query_note = CASE WHEN payslip.data = excluded.data THEN payslip.query_note END, query_at = CASE WHEN payslip.data = excluded.data THEN payslip.query_at END").bind(s.id, body.month, JSON.stringify(data), now, sg.id || null, sg.id ? now : null).run();
      const fs = fresh.staff.find((x) => x.staff_id === s.id);
      if (fs) { const bs = {}; for (const k of PR_AUTO) bs[k] = fs.suggest[k]; await env.DB.prepare("UPDATE payslip SET basis = ? WHERE staff_id = ? AND month = ?").bind(JSON.stringify(bs), s.id, body.month).run(); }
      await env.DB.prepare("DELETE FROM pay_draft WHERE month = ? AND staff_id = ?").bind(body.month, s.id).run();
      done.push({ s, data });
    }
    if (!done.length) return fail("Nothing to publish. Set each staff member's basic salary under Pay rules first.");
    if (JSON.stringify(newRules) !== JSON.stringify(rules.staff)) await saveSetting(env, "pay_rules", JSON.stringify({ open: rules.open, close: rules.close, break_h: rules.break_h, staff: newRules }));
    await audit(env, "admin", "terbit slip gaji", `${body.month}: ${done.map((d) => d.s.code + " RM" + d.data.net.toFixed(2)).join(", ")} (dari kehadiran${sg.id ? ", ditandatangan" : ""})`);
    const [y, mo] = body.month.split("-");
    const mname = new Date(Date.UTC(+y, +mo - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
    for (const d of done) await pushNotify(env, { staff: d.s.id }, { ...payReadyMsg(mname, msMonth(body.month), !!sg.id), url: "/#payslips", tag: "pay-" + body.month, kind: "payslip" });
    return json({ ok: true, published: done.length, skipped, total_net: Math.round(done.reduce((a, d) => a + d.data.net, 0) * 100) / 100 });
  }
  if (path === "rules") {
    const st = {};
    const inS = body.staff && typeof body.staff === "object" ? body.staff : {};
    for (const code of Object.keys(inS).slice(0, 50)) {
      const v = inS[code] || {};
      const o = { extra: v.extra === "clock" ? "clock" : "contract", week_hours: prNum(v.week_hours) || 45 };
      for (const k of PR_RULE_NUM) o[k] = prNum(v[k]);
      if (o.week_hours < 1 || o.week_hours > 72) return fail("Contract hours a week must be 1–72.");
      if (o.epf_ee > 30 || o.epf_er > 30) return fail("EPF rates are percentages, for example 11 and 12.");
      st[clean(code, 12).toUpperCase()] = o;
    }
    const open = String(body.open || ""), close = String(body.close || ""), br = prNum(body.break_h);
    if (!isTime(open) || !isTime(close) || close <= open) return fail("Set the clinic's opening and closing times.");
    if (br < 0 || br > 6) return fail("The break must be 0–6 hours.");
    await saveSetting(env, "pay_rules", JSON.stringify({ open, close, break_h: br, staff: { ...rules.staff, ...st } }));
    await audit(env, "admin", "tetapan gaji", Object.keys(st).join(","));
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePayroll, "handlePayroll");

