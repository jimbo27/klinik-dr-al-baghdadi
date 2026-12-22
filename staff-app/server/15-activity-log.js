// src/activity-log.js — one timeline of what staff and the manager did, for the manager
var LOG_EN = {
  "rekod tunai masuk": "Recorded cash put into the drawer", "daftar cap jari": "Set up fingerprint clock-in on a phone", "buang cap jari": "Removed fingerprint clock-in from a phone",
  "log masuk": "Logged in", "log masuk (kod e-mel)": "Logged in with the code from their email", "log masuk (2 langkah)": "Logged in (2-step)",
  "log keluar": "Logged out", "rekod belanja tunai": "Recorded a clinic cash payment", "batal belanja tunai": "Cancelled a clinic cash entry", "tambah tunai": "Added cash to the drawer", "tetapan tunai klinik": "Changed who can record clinic cash", "eksport Excel tunai": "Downloaded the clinic cash book (Excel)", "eksport Excel kehadiran": "Downloaded the attendance report (Excel)", "tandatangan terima slip gaji": "Signed to confirm they received their payslip", "pertikai slip gaji": "Asked a question about their payslip", "ingatkan tandatangan slip gaji": "Reminded a staff member to sign their payslip", "tandatangan baharu slip gaji": "Signed payslips with a new signature", "backup malam dihantar": "Nightly backup saved", "muat turun backup": "Downloaded a backup", "peranti baharu log masuk": "Manager signed in on a new device", "log keluar semua peranti": "Logged out of all their other devices", "log keluar semua peranti admin": "Logged the manager out on all other devices", "log keluar semua peranti staff": "Logged a staff member out on all devices", "ralat aplikasi": "Server errors reported", "buang hari cuti (bekerja)": "Took a worked day out of approved leave", "slip gaji perlu dikemas kini": "Payslips need updating (calendar changed after publishing)", "klinik ditutup": "Closed the clinic for a day", "klinik dibuka semula": "Reopened the clinic on a closed day", "baca notis privasi": "Read the privacy notice", "tetapan privasi": "Changed how long records are kept", "pembersihan data": "Old records deleted (retention rules)", "skrin kaunter disediakan": "Set up a reception screen", "skrin kaunter dibuang": "Turned off reception screens", "tukar jadual": "Changed a shift", "tukar jadual mingguan": "Changed a usual weekly shift", "dokumen dipindah ke R2": "Documents moved to file storage", "laporan bulanan dihantar": "Monthly report emailed", "simpan draf gaji": "Saved a payroll draft", "tetapan gaji": "Changed pay rules", "peringatan clock out": "Clock-out reminder sent (still clocked in at 10:30pm)", "kod log masuk dihantar": "Sign-in code emailed", "tukar PIN": "Changed their PIN",
  "buka slip gaji": "Opened a payslip", "minta batal cuti": "Asked to cancel approved leave", "batal permohonan cuti": "Cancelled a leave request",
  "kata laluan betul, kod dihantar": "Admin password correct, code emailed", "tukar tetapan": "Changed attendance settings",
  "tukar kata laluan admin": "Changed the admin password", "tolak batal cuti": "Kept leave (refused the cancellation)",
  "tetapan slip gaji": "Changed payslip details", "tetapan cuti": "Changed leave settings", "terbit slip gaji": "Published payslips",
  "tarik balik slip gaji": "Removed a payslip", "tambah staff": "Added a staff member", "tambah Wi-Fi klinik": "Added a clinic Wi-Fi network",
  "setup admin": "Set up the admin account", "semak rekod ditanda": "Marked a flagged clock-in as checked", "reset peranti": "Reset a registered phone",
  "reset kata laluan admin (emel)": "Reset the admin password by email", "reset PIN": "Reset a staff PIN", "rekod manual": "Added a manual clock record",
  "minta reset kata laluan": "Asked for an admin password reset", "lulus batal cuti": "Approved a leave cancellation", "kemas kini staff": "Updated a staff member",
  "kemas kini cuti staff": "Updated a staff member's leave settings", "eksport CSV": "Downloaded attendance CSV", "buat asal keputusan cuti": "Undid a leave decision",
  "buang Wi-Fi klinik": "Removed a clinic Wi-Fi network", "batal rekod": "Cancelled a clock record", "lulus cuti": "Approved leave", "tolak cuti": "Rejected leave"
};
var LOG_KIND = {
  "rekod tunai masuk": "cash", "daftar cap jari": "clock", "buang cap jari": "clock",
  "rekod manual": "clock", "klinik ditutup": "clock", "klinik dibuka semula": "clock", "skrin kaunter disediakan": "clock", "skrin kaunter dibuang": "clock", "tukar jadual": "clock", "tukar jadual mingguan": "clock", "batal rekod": "clock", "peringatan clock out": "clock", "semak rekod ditanda": "clock", "tukar tetapan": "clock", "reset peranti": "clock",
  "tambah Wi-Fi klinik": "clock", "buang Wi-Fi klinik": "clock", "eksport CSV": "clock",
  "minta batal cuti": "leave", "buang hari cuti (bekerja)": "leave", "batal permohonan cuti": "leave", "tolak batal cuti": "leave", "tetapan cuti": "leave", "lulus batal cuti": "leave",
  "kemas kini cuti staff": "leave", "buat asal keputusan cuti": "leave", "lulus cuti": "leave", "tolak cuti": "leave",
  "buka slip gaji": "pay", "tetapan slip gaji": "pay", "simpan draf gaji": "pay", "slip gaji perlu dikemas kini": "pay", "laporan bulanan dihantar": "pay", "tetapan gaji": "pay", "terbit slip gaji": "pay", "tarik balik slip gaji": "pay"
};
async function handleLogAdmin({ env, url }) {
  const q = url.searchParams;
  const day = /* @__PURE__ */ __name((s, d) => isDay(s) ? s : d, "day");
  const today = calendarDay(Date.now());
  const from = day(q.get("from"), calendarDay(Date.now() - 30 * DAY)), to = day(q.get("to"), today);
  const t0 = Date.parse(from + "T00:00:00+08:00"), t1 = Date.parse(to + "T23:59:59+08:00");
  const { results: staff } = await env.DB.prepare("SELECT id, code, name FROM staff").all();
  const byId = Object.fromEntries(staff.map((s) => [s.id, s]));
  const byCode = Object.fromEntries(staff.map((s) => [String(s.code).toUpperCase(), s]));
  const ev = [];
  const { results: au } = await env.DB.prepare("SELECT ts, actor, action, detail FROM audit WHERE ts BETWEEN ? AND ? ORDER BY ts DESC LIMIT 3000").bind(t0, t1).all();
  for (const a of au) {
    if (a.action === "mohon cuti" || a.action === "mohon cuti segera") continue;
    let who = String(a.actor || "");
    if (who.startsWith("staff:")) who = who.slice(6);
    const st = byCode[who.toUpperCase()];
    ev.push({ ts: a.ts, who: st ? st.code : "admin", name: st ? st.name : "Manager", kind: LOG_KIND[a.action] || "login", text: LOG_EN[a.action] || a.action, detail: a.detail || "" });
  }
  const { results: pu } = await env.DB.prepare("SELECT staff_id, type, ts, source, dist, acc, flags, net, voided, note FROM punches WHERE ts BETWEEN ? AND ? ORDER BY ts DESC LIMIT 3000").bind(t0, t1).all();
  for (const p of pu) {
    const s = byId[p.staff_id] || {};
    const flags = String(p.flags || "").split(",").filter(Boolean).map((f) => f.split(":")[0]);
    const bits = [];
    if (p.dist != null) bits.push((p.dist < 1000 ? Math.round(p.dist) + " m" : (p.dist / 1000).toFixed(p.dist < 1e4 ? 1 : 0) + " km") + " from clinic");
    if (p.acc != null) bits.push("GPS \xB1" + Math.round(p.acc) + " m");
    if (p.source === "manual") bits.push("manual record" + (p.note ? ": " + p.note : ""));
    if (p.voided) bits.push("cancelled");
    ev.push({ ts: p.ts, who: s.code || "?", name: s.name || "", kind: "clock", text: p.type === "in" ? "Clocked in" : "Clocked out", detail: bits.join(", "), flags });
  }
  const { results: lr } = await env.DB.prepare("SELECT id, staff_id, type, start, end_day, days, urgent, status, created_at FROM leave_req WHERE created_at BETWEEN ? AND ? ORDER BY created_at DESC LIMIT 2000").bind(t0, t1).all();
  for (const r of lr) {
    const s = byId[r.staff_id] || {};
    ev.push({ ts: r.created_at, who: s.code || "?", name: s.name || "", kind: "leave", text: (r.urgent ? "Sent urgent " : "Applied for ") + (LEAVE_TYPE_NAMES[r.type] || r.type).toLowerCase(), detail: `${r.start}${r.end_day !== r.start ? " to " + r.end_day : ""}, ${r.days} day${r.days == 1 ? "" : "s"}, now ${r.status}` });
  }
  try {
    const { results: dc } = await env.DB.prepare("SELECT d.staff_id, d.name, d.created_at, r.type, r.start FROM leave_doc d LEFT JOIN leave_req r ON r.id = d.req_id WHERE d.created_at BETWEEN ? AND ? ORDER BY d.created_at DESC LIMIT 1000").bind(t0, t1).all();
    for (const d of dc) {
      const s = byId[d.staff_id] || {};
      ev.push({ ts: d.created_at, who: s.code || "?", name: s.name || "", kind: "leave", text: "Uploaded a document", detail: `${d.name}${d.type ? " for " + (LEAVE_TYPE_NAMES[d.type] || d.type).toLowerCase() + " on " + d.start : ""}` });
    }
  } catch (e) { }
  ev.sort((a, b) => b.ts - a.ts);
  return json({ from, to, events: ev.slice(0, 5000), staff: staff.map((s) => ({ code: s.code, name: s.name })) });
}
__name(handleLogAdmin, "handleLogAdmin");

