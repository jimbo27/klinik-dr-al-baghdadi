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
async function payrollMonth(env, settings, month) {
  if (!payrollReady) { await env.DB.prepare(PAYROLL_SCHEMA).run(); payrollReady = true; }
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
  const { results: leave } = await env.DB.prepare("SELECT staff_id, type, dates, half FROM leave_req WHERE status = 'approved' AND start <= ? AND end_day >= ?").bind(days[days.length - 1], days[0]).all();
  const { results: pub } = await env.DB.prepare("SELECT staff_id, month, data, published_at FROM payslip ORDER BY month DESC").all();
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
    let unpaid = 0;
    for (const q of leave.filter((v) => v.staff_id === s.id)) {
      const ds = parseJson(q.dates, []).filter((d) => d.startsWith(month));
      const n = countLeave(q.type, ds, q.half, lc);
      if (!n) continue;
      lv[q.type] = (lv[q.type] || 0) + n;
      if (q.type === "unpaid") unpaid += n;
    }
    // attendance in this month
    const hrs = payHours(rules, r, wdays.length);
    const byD = byDay(punches.filter((p) => p.staff_id === s.id));
    let present = 0, ms = 0, over = 0, offDays = 0;
    const missed = [];
    for (const d of Object.keys(byD).sort()) {
      const sm = summariseDay(byD[d], d, s.shift_start, 0);
      if (sm.firstIn === null) continue;
      present++;
      // one clock-in and one clock-out across a long day: take the unpaid break off
      const worked = sm.count <= 2 && sm.ms > 6 * 36e5 ? Math.max(0, sm.ms - (Number(rules.break_h) || 0) * 36e5) : sm.ms;
      ms += worked;
      if (sm.open && d < today) missed.push(d);
      if (!sm.open) over += workDays.includes(d) ? Math.max(0, worked - hrs.contract * 36e5) : worked;
      if (!workDays.includes(d)) offDays++;
    }
    const draft = drafts.find((v) => v.staff_id === s.id);
    const wd = workDays.length;
    const pd = parseJson((prev || {}).data, {});
    // shifts rostered on rest days or public holidays (e.g. a Saturday screening) are all extra hours
    const restShifts = days.filter((d) => !workDays.includes(d)).map((d) => ({ day: d, ...RS.shift(s.id, d) })).filter((x) => !x.off && x.hours > 0).map((x) => ({ day: x.day, start: x.start, end: x.end, hours: x.hours, note: x.note || "" }));
    const restH = Math.round(restShifts.reduce((a, x) => a + x.hours, 0) * 100) / 100;
    const xh = Math.max(0, Math.round(((wd - unpaid) * hrs.extra + restH) * 100) / 100);
    const suggest = { working_days: wd, unpaid_days: unpaid, extra_hours: xh, allowance: pd.allowance || 0, claims: 0, other_ded: 0, notes: "" };
    if (r.extra === "clock") suggest.extra_hours = Math.round(over / 36e5 * 4) / 4;
    out.push({
      staff_id: s.id, code: s.code, name: s.name, label: ((cfg.staff || {})[s.code] || {}).xlabel || "Extra hours",
      rules: r, guessed, leave: lv, hours: hrs, rest: { shifts: restShifts, hours: restH },
      att: { present, hours: Math.round(ms / 36e5 * 100) / 100, over: Math.round(over / 36e5 * 4) / 4, missed, off_days: offDays },
      suggest, draft: draft ? { ...parseJson(draft.input, {}), updated_at: draft.updated_at } : null,
      published: thisSlip ? { at: thisSlip.published_at, net: parseJson(thisSlip.data, {}).net } : null,
      prev: prev ? { month: prev.month, net: pd.net, allowance: pd.allowance || 0 } : null
    });
  }
  const md = monthDays(month);
  return { month, today, work_days: workDays.length, holidays: holOnWork, records_from: first && first.d || null, partial: !first || !first.d || first.d > md[0] || md[md.length - 1] >= today, open: rules.open, close: rules.close, break_h: rules.break_h, staff: out };
}
__name(payrollMonth, "payrollMonth");
async function handlePayroll({ env, settings, path, method, body, url }) {
  if (!payrollReady) { await env.DB.prepare(PAYROLL_SCHEMA).run(); payrollReady = true; }
  const rules = payRules(settings);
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
      await env.DB.prepare("INSERT INTO pay_draft (month, staff_id, input, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(month, staff_id) DO UPDATE SET input = excluded.input, updated_at = excluded.updated_at").bind(body.month, id, JSON.stringify(input), now).run();
    }
    await audit(env, "admin", "simpan draf gaji", `${body.month}, ${rows.length} staff`);
    return json({ ok: true, at: now });
  }
  if (path === "publish") {
    if (!isMonth(body.month)) return fail("Choose a month.");
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 50) : [];
    const { results: staff } = await env.DB.prepare("SELECT id, code, name FROM staff").all();
    const now = Date.now(), done = [], skipped = [];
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
      await env.DB.prepare("INSERT INTO payslip (staff_id, month, data, published_at) VALUES (?, ?, ?, ?) ON CONFLICT(staff_id, month) DO UPDATE SET data = excluded.data, published_at = excluded.published_at").bind(s.id, body.month, JSON.stringify(data), now).run();
      await env.DB.prepare("DELETE FROM pay_draft WHERE month = ? AND staff_id = ?").bind(body.month, s.id).run();
      done.push({ s, data });
    }
    if (!done.length) return fail("Nothing to publish. Set each staff member's basic salary under Pay rules first.");
    if (JSON.stringify(newRules) !== JSON.stringify(rules.staff)) await saveSetting(env, "pay_rules", JSON.stringify({ open: rules.open, close: rules.close, break_h: rules.break_h, staff: newRules }));
    await audit(env, "admin", "terbit slip gaji", `${body.month}: ${done.map((d) => d.s.code + " RM" + d.data.net.toFixed(2)).join(", ")} (dari kehadiran)`);
    const [y, mo] = body.month.split("-");
    const mname = new Date(Date.UTC(+y, +mo - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
    for (const d of done) await pushNotify(env, { staff: d.s.id }, { title: "Your payslip is ready", body: `${mname}. Open My payslips and enter your PIN to view or print it.`, url: "/#payslips", tag: "pay-" + body.month });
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
