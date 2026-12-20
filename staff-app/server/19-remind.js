// src/remind.js — missed clock-outs: a 10:30pm reminder and a list for the manager to fix
var LAST_PUNCH_SQL = "p.voided = 0 AND p.ts = (SELECT MAX(q.ts) FROM punches q WHERE q.staff_id = p.staff_id AND q.day = p.day AND q.voided = 0)";
async function missingOuts(env, days) {
  const now = Date.now(), today = workDay(now), from = workDay(now - days * DAY);
  const { results } = await env.DB.prepare(
    `SELECT p.id, p.staff_id, p.day, p.type, p.ts, s.name, s.code, s.shift_start FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day >= ? AND p.day < ? AND ${LAST_PUNCH_SQL} ORDER BY p.day DESC, s.name`
  ).bind(from, today).all();
  return results.filter((r) => r.type === "in").map((r) => ({ id: r.id, staff_id: r.staff_id, name: r.name, code: r.code, day: r.day, in_ts: r.ts }));
}
__name(missingOuts, "missingOuts");
async function clockoutReminder(env) {
  const day = workDay(Date.now());
  const { results } = await env.DB.prepare(
    `SELECT p.staff_id, p.type, p.ts, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE s.active = 1 AND p.day = ? AND ${LAST_PUNCH_SQL}`
  ).bind(day).all();
  const open = results.filter((r) => r.type === "in");
  let reached = 0;
  for (const r of open) {
    reached += (await pushNotify(env, { staff: r.staff_id }, { title: "Still clocked in", body: `You clocked in at ${hhmm(r.ts)}. If you've finished for the day, open the app and clock out now.`, url: "/#home", tag: "out-" + day, ms: { title: "Masih clock in", body: `Anda clock in pada ${hhmm(r.ts)}. Jika sudah habis kerja, buka app dan clock out sekarang.` } })) ? 1 : 0;
  }
  if (open.length) {
    await pushNotify(env, { admin: true }, { title: open.length === 1 ? `${open[0].name} is still clocked in` : `${open.length} staff still clocked in`, body: `${open.map((r) => `${r.name} (since ${hhmm(r.ts)})`).join(", ")}. ${reached ? "They've been sent a reminder." : "They don't have notifications on, so they weren't reminded."}`, url: "/#attendance", tag: "out-" + day });
    await audit(env, "admin", "peringatan clock out", open.map((r) => r.name).join(", "));
  }
  return open.length;
}
__name(clockoutReminder, "clockoutReminder");

