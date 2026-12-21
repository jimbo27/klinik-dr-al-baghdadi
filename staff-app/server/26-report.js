// src/report.js — the month's staff report, emailed to the clinic on the 1st (or on request)
var rEsc = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "rEsc");
var rRm = /* @__PURE__ */ __name((n) => "RM " + (Number(n) || 0).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), "rRm");
var rDay = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }), "rDay");
var rMonth = /* @__PURE__ */ __name((m) => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" }), "rMonth");
var rTitle = /* @__PURE__ */ __name((s) => String(s || "").toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()), "rTitle");
var rShift = /* @__PURE__ */ __name((m, n) => { const d = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1)); return d.toISOString().slice(0, 7); }, "rShift");
var R_LEAVE = { annual: "Annual", emergency: "Emergency", sick: "Medical (MC)", hosp: "Hospitalisation", maternity: "Maternity", paternity: "Paternity", unpaid: "Unpaid", festive: "Festive", replace: "Replacement" };
var R_FLAG = { wifi: "not on the clinic Wi-Fi", shared: "on another staff member's phone", phone: "not their usual phone", nofp: "without the fingerprint check" };
async function reportData(env, settings, month) {
  const pr = await payrollMonth(env, settings, month);
  const md = monthDays(month), last = md[md.length - 1];
  const lc = leaveCfg(settings);
  const workSet = new Set(md.filter((d) => (lc.workdays || [1, 2, 3, 4, 5]).includes(dowOf(d)) && !(lc.holidays || []).some((h) => h.date === d)));
  const { results: punches } = await env.DB.prepare("SELECT staff_id, type, ts, day, voided, device_ok, source, flags FROM punches WHERE day >= ? AND day <= ?").bind(md[0], last).all();
  const { results: leave } = await env.DB.prepare("SELECT staff_id, type, dates, half, status FROM leave_req WHERE status IN ('approved', 'pending') AND start <= ? AND end_day >= ?").bind(last, md[0]).all();
  const { results: slips } = await env.DB.prepare("SELECT staff_id, data, published_at FROM payslip WHERE month = ?").bind(month).all();
  const { results: staffRows } = await env.DB.prepare("SELECT id, shift_start FROM staff").all();
  const rules = payRules(settings);
  const recordsFrom = pr.records_from;
  const RS = await rosterLoad(env, settings, md[0], last);
  const attDays = Math.max(0, ...pr.staff.map((v) => md.filter((d) => recordsFrom && d >= recordsFrom && d < pr.today && !RS.shift(v.staff_id, d).off).length));
  const staff = [];
  for (const v of pr.staff) {
    const s = staffRows.find((x) => x.id === v.staff_id) || {};
    const mine = punches.filter((p) => p.staff_id === v.staff_id);
    const byD = byDay(mine);
    let lates = 0, lateMin = 0, manual = 0;
    const flagged = {};
    for (const d of Object.keys(byD)) {
      const sm = summariseDay(byD[d], d, RS.shift(v.staff_id, d).lateFrom, settings.grace_min);
      if (sm.late > 0) { lates++; lateMin += sm.late; }
    }
    for (const p of mine) {
      if (p.voided) continue;
      if (p.source === "manual") manual++;
      for (const f of String(p.flags || "").split(",").filter(Boolean)) { const k = f.split(":")[0]; flagged[k] = (flagged[k] || 0) + 1; }
    }
    const onLeave = new Set(), pending = [];
    for (const q of leave.filter((x) => x.staff_id === v.staff_id)) {
      const ds = parseJson(q.dates, []).filter((d) => d.startsWith(month));
      if (q.status === "approved") ds.forEach((d) => onLeave.add(d));
      else if (ds.length) pending.push(`${R_LEAVE[q.type] || q.type} ${ds.length > 1 ? rDay(ds[0]) + " – " + rDay(ds[ds.length - 1]) : rDay(ds[0])}`);
    }
    const absent = md.filter((d) => { const sh = RS.shift(v.staff_id, d); return d < pr.today && recordsFrom && d >= recordsFrom && !sh.off && !(sh.leave && !sh.leave.half) && !byD[d]?.some((p) => !p.voided && p.type === "in") && !onLeave.has(d); });
    const rostered = md.filter((d) => recordsFrom && d >= recordsFrom && d < pr.today && !RS.shift(v.staff_id, d).off).length;
    const slip = slips.find((x) => x.staff_id === v.staff_id);
    let pay;
    if (slip) { const d = parseJson(slip.data, {}); pay = { published: slip.published_at, gross: d.gross, net: d.net, er: (d.epf_er || 0) + (d.socso_er || 0) + (d.eis_er || 0) }; }
    else if (!(Number(v.rules.basic) > 0)) pay = { none: true, published: 0, net: 0 };
    else { const c = payCalc(v.rules, { ...v.suggest, ...(v.draft || {}) }); pay = { published: 0, gross: c.gross, net: c.net, er: c.epf_er + c.socso_er + c.eis_er, draft: !!v.draft }; }
    staff.push({ code: v.code, name: rTitle(v.name), rostered, att: v.att, lates, lateMin, manual, flagged, absent, leave: v.leave, pending, pay, label: rTitle(v.label), extra: (v.draft || v.suggest).extra_hours });
  }
  const nm = rShift(month, 1), nmd = monthDays(nm);
  const nextHol = (lc.holidays || []).filter((h) => h.date.startsWith(nm) && (lc.workdays || [1, 2, 3, 4, 5]).includes(dowOf(h.date)));
  const { results: nl } = await env.DB.prepare("SELECT l.type, l.dates, s.name FROM leave_req l JOIN staff s ON s.id = l.staff_id WHERE l.status = 'approved' AND l.start <= ? AND l.end_day >= ? ORDER BY l.start").bind(nmd[nmd.length - 1], nmd[0]).all();
  const nextLeave = nl.map((r) => { const ds = parseJson(r.dates, []).filter((d) => d.startsWith(nm)); return ds.length ? `${rTitle(r.name)}: ${R_LEAVE[r.type] || r.type}, ${ds.length > 1 ? rDay(ds[0]) + " – " + rDay(ds[ds.length - 1]) : rDay(ds[0])}` : ""; }).filter(Boolean);
  return { month, att_days: attDays, work_days: pr.work_days, holidays: pr.holidays, records_from: recordsFrom, partial: recordsFrom && recordsFrom > md[0], staff, next: { month: nm, holidays: nextHol, leave: nextLeave }, rules };
}
__name(reportData, "reportData");
function reportText(r) {
  const L = [];
  const mn = rMonth(r.month);
  L.push(`Staff report for ${mn}, Klinik Dr. Al Baghdadi`, "");
  L.push(`${r.work_days} working days${r.holidays.length ? " (less " + r.holidays.map((h) => `${h.name}, ${rDay(h.date)}`).join("; ") + ")" : ""}.`);
  if (r.partial) L.push(`Clock records start on ${rDay(r.records_from)}, so attendance before then is not counted.`);
  const pubAll = r.staff.every((s) => s.pay.published || s.pay.none);
  const tot = r.staff.reduce((a, s) => a + (s.pay.net || 0), 0);
  L.push(pubAll ? `Payroll: published, net ${rRm(tot)} in total.` : `Payroll: not all published yet. By the calendar, net comes to ${rRm(tot)} in total.`, "");
  for (const s of r.staff) {
    L.push(`${s.name} (${s.code})`);
    const a = s.att;
    L.push(`  Attendance: ${a.present} of ${s.rostered} rostered days${r.partial ? " with clock records" : ""}, ${a.hours} hours after breaks.`);
    L.push(`  Late: ${s.lates ? `${s.lates} time${s.lates > 1 ? "s" : ""}, ${s.lateMin} minutes in all` : "never"}.`);
    if (s.absent.length) L.push(`  Absent with no leave or clock-in: ${s.absent.map(rDay).join(", ")}.`);
    if (a.missed.length) L.push(`  Missed clock-outs: ${a.missed.map(rDay).join(", ")}.`);
    const fl = Object.entries(s.flagged);
    if (fl.length) L.push(`  Flagged clock-ins: ${fl.map(([k, n]) => `${n} ${R_FLAG[k] || k}`).join(", ")}.`);
    if (s.manual) L.push(`  Manual records: ${s.manual}.`);
    const lv = Object.entries(s.leave);
    L.push(`  Leave taken: ${lv.length ? lv.map(([k, n]) => `${R_LEAVE[k] || k} ${n}`).join(", ") : "none"}.${s.pending.length ? ` Waiting for approval: ${s.pending.join("; ")}.` : ""}`);
    L.push(`  Pay: ${s.pay.none ? "no salary set in Pay rules" : s.pay.published ? `published, gross ${rRm(s.pay.gross)}, net ${rRm(s.pay.net)}` : `not published yet. By the calendar, gross ${rRm(s.pay.gross)}, net ${rRm(s.pay.net)} (${s.label.toLowerCase()} ${s.extra} h)`}.`, "");
  }
  L.push(`Coming up in ${rMonth(r.next.month)}`);
  L.push(`  Public holidays: ${r.next.holidays.length ? r.next.holidays.map((h) => `${h.name}, ${rDay(h.date)}`).join("; ") : "none on working days"}.`);
  L.push(`  Approved leave: ${r.next.leave.length ? r.next.leave.join("; ") : "none"}.`, "");
  L.push("Open the staff app for details: https://staff.klinikalbaghdadi.com/#report");
  return L.join("\r\n");
}
__name(reportText, "reportText");
function reportHtml(r) {
  const mn = rMonth(r.month), e = rEsc;
  const tot = r.staff.reduce((a, s) => a + (s.pay.net || 0), 0), pubAll = r.staff.every((s) => s.pay.published || s.pay.none);
  const row = /* @__PURE__ */ __name((k, v, warn) => `<tr><td style="padding:6px 12px 6px 0;color:#5b6b68;vertical-align:top;white-space:nowrap">${e(k)}</td><td style="padding:6px 0;${warn ? "color:#a3263f;" : ""}">${v}</td></tr>`, "row");
  let h = `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#17211f;max-width:640px;margin:0 auto;line-height:1.5">`;
  h += `<p style="margin:0;color:#5b6b68">Klinik Dr. Al Baghdadi</p><h1 style="margin:4px 0 12px;font-size:24px">Staff report, ${e(mn)}</h1>`;
  h += `<p style="margin:0 0 6px"><b>${r.work_days} working days</b>${r.holidays.length ? " (less " + r.holidays.map((x) => e(x.name) + ", " + e(rDay(x.date))).join("; ") + ")" : ""}.</p>`;
  if (r.partial) h += `<p style="margin:0 0 6px;color:#5b6b68">Clock records start on ${e(rDay(r.records_from))}, so attendance before then is not counted.</p>`;
  h += `<p style="margin:0 0 18px">Payroll: ${pubAll ? `published, net <b>${e(rRm(tot))}</b> in total.` : `not all published yet. By the calendar, net comes to <b>${e(rRm(tot))}</b>.`}</p>`;
  for (const s of r.staff) {
    const a = s.att, fl = Object.entries(s.flagged), lv = Object.entries(s.leave);
    h += `<div style="border:1px solid #d9e2e0;border-radius:12px;padding:14px 16px;margin:0 0 14px"><h2 style="margin:0 0 6px;font-size:18px">${e(s.name)} <span style="color:#5b6b68;font-weight:400">${e(s.code)}</span></h2><table style="border-collapse:collapse;font-size:14px;width:100%">`;
    h += row("Attendance", `${a.present} of ${s.rostered} rostered days${r.partial ? " with clock records" : ""}, ${e(a.hours)} h after breaks`);
    h += row("Late", s.lates ? `${s.lates} time${s.lates > 1 ? "s" : ""}, ${s.lateMin} min in all` : "Never", s.lates > 2);
    if (s.absent.length) h += row("Absent, no leave", e(s.absent.map(rDay).join(", ")), true);
    if (a.missed.length) h += row("Missed clock-outs", e(a.missed.map(rDay).join(", ")), true);
    if (fl.length) h += row("Flagged clock-ins", e(fl.map(([k, n]) => `${n} ${R_FLAG[k] || k}`).join(", ")), true);
    if (s.manual) h += row("Manual records", String(s.manual));
    h += row("Leave taken", lv.length ? e(lv.map(([k, n]) => `${R_LEAVE[k] || k} ${n}`).join(", ")) : "None");
    if (s.pending.length) h += row("Waiting for approval", e(s.pending.join("; ")), true);
    h += row("Pay", s.pay.none ? "No salary set in Pay rules" : s.pay.published ? `Gross ${e(rRm(s.pay.gross))}, net <b>${e(rRm(s.pay.net))}</b> (published)` : `Not published yet. By the calendar: gross ${e(rRm(s.pay.gross))}, net <b>${e(rRm(s.pay.net))}</b> (${e(s.label.toLowerCase())} ${e(s.extra)} h)`, !s.pay.published);
    h += `</table></div>`;
  }
  h += `<h2 style="font-size:18px;margin:22px 0 6px">Coming up in ${e(rMonth(r.next.month))}</h2><table style="border-collapse:collapse;font-size:14px">`;
  h += row("Public holidays", r.next.holidays.length ? e(r.next.holidays.map((x) => `${x.name}, ${rDay(x.date)}`).join("; ")) : "None on working days");
  h += row("Approved leave", r.next.leave.length ? e(r.next.leave.join("; ")) : "None");
  h += `</table><p style="margin:22px 0 0"><a href="https://staff.klinikalbaghdadi.com/#report" style="color:#0d6b63">Open the staff app</a> for day-by-day details.</p></div>`;
  return h;
}
__name(reportHtml, "reportHtml");
async function sendMonthlyReport(env, settings, month) {
  if (!env.MAIL || !env.RESET_TO) return { error: "Email isn't set up." };
  settings = settings || await loadSettings(env, randomHex);
  const r = await reportData(env, settings, month);
  const from = "noreply@klinikalbaghdadi.com", bound = "b" + randomHex(12);
  const b64 = /* @__PURE__ */ __name((s) => b64OfBytes(new TextEncoder().encode(s)).replace(/.{1,76}/g, "$&\r\n"), "b64");
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: Staff report for ${rMonth(month)}`,
    `Date: ${mailDate(Date.now())}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bound}"`,
    "",
    `--${bound}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(reportText(r)),
    `--${bound}`,
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(reportHtml(r)),
    `--${bound}--`,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
  await audit(env, "admin", "laporan bulanan dihantar", `${month} ke ${env.RESET_TO}`);
  return { ok: true, to: env.RESET_TO };
}
__name(sendMonthlyReport, "sendMonthlyReport");
async function scheduledMonthlyReport(env) {
  const month = rShift(calendarDay(Date.now()).slice(0, 7), -1);
  return sendMonthlyReport(env, null, month);
}
__name(scheduledMonthlyReport, "scheduledMonthlyReport");

