// src/prefs.js: the app settings the server needs for each staff member:
// the language their notifications come in, and which notifications they've turned off.
// Clinic closures and the 10:30pm clock-out reminder have no kind, so they can't be turned off.
var prefsReady = false;
async function ensurePrefs(env) {
  if (prefsReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS staff_pref (staff_id INTEGER PRIMARY KEY, lang TEXT DEFAULT 'en', mute TEXT DEFAULT '[]', updated_at INTEGER)").run();
  prefsReady = true;
}
__name(ensurePrefs, "ensurePrefs");
var PUSH_KINDS = ["leave", "payslip", "shift"];
function prefClean(p) {
  p = p || {};
  let mute = p.mute;
  if (typeof mute === "string") { try { mute = JSON.parse(mute); } catch (e) { mute = []; } }
  if (!Array.isArray(mute)) mute = [];
  return { lang: p.lang === "ms" ? "ms" : "en", mute: [...new Set(mute.filter((k) => PUSH_KINDS.includes(k)))].sort() };
}
__name(prefClean, "prefClean");
async function staffPref(env, id) {
  await ensurePrefs(env);
  return prefClean(await env.DB.prepare("SELECT lang, mute FROM staff_pref WHERE staff_id = ?").bind(id).first());
}
__name(staffPref, "staffPref");
async function handlePrefs({ env, method, body, staff }) {
  if (method === "GET") return json(await staffPref(env, staff.id));
  if (method !== "POST") return fail("Not found", 404);
  if (body.lang !== undefined && body.lang !== "en" && body.lang !== "ms") return fail("Choose English or Bahasa Melayu.");
  if (body.mute !== undefined && (!Array.isArray(body.mute) || body.mute.some((k) => !PUSH_KINDS.includes(k)))) return fail("That isn't a notification you can turn off.");
  const cur = await staffPref(env, staff.id);
  const next = prefClean({ lang: body.lang === undefined ? cur.lang : body.lang, mute: body.mute === undefined ? cur.mute : body.mute });
  await env.DB.prepare("INSERT INTO staff_pref (staff_id, lang, mute, updated_at) VALUES (?,?,?,?) ON CONFLICT(staff_id) DO UPDATE SET lang = excluded.lang, mute = excluded.mute, updated_at = excluded.updated_at").bind(staff.id, next.lang, JSON.stringify(next.mute), Date.now()).run();
  return json(next);
}
__name(handlePrefs, "handlePrefs");
// What one staff member's phone is sent: null if they turned that kind off; the Malay text if they chose Bahasa Melayu.
function pushFor(pref, msg) {
  if (msg.kind && pref.mute.includes(msg.kind)) return null;
  const ms = pref.lang === "ms" && msg.ms ? msg.ms : {};
  return { title: ms.title || msg.title, body: ms.body || msg.body, url: msg.url, tag: msg.tag };
}
__name(pushFor, "pushFor");
var MS_LEAVE = { annual: "Cuti tahunan", emergency: "Cuti kecemasan", sick: "Cuti sakit (MC)", hosp: "Cuti hospital", maternity: "Cuti bersalin", paternity: "Cuti paterniti", replace: "Cuti ganti", festive: "Cuti peristiwa", unpaid: "Cuti tanpa gaji" };
var msLeave = /* @__PURE__ */ __name((t) => MS_LEAVE[t] || "Cuti", "msLeave");
var msLeaveLow = /* @__PURE__ */ __name((t) => (MS_LEAVE[t] || "Cuti").replace(/^Cuti/, "cuti"), "msLeaveLow");
var MS_DAYS = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
var MS_MONTHS = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
// Written out by hand so it doesn't depend on which languages the runtime ships with.
function msDay(day, long) {
  const d = new Date(day + "T00:00:00Z");
  const w = MS_DAYS[d.getUTCDay()], m = MS_MONTHS[d.getUTCMonth()];
  return `${long ? w : w.slice(0, 3)} ${d.getUTCDate()} ${long ? m : m.slice(0, 3)}`;
}
__name(msDay, "msDay");
var msMonth = /* @__PURE__ */ __name((ym) => MS_MONTHS[+String(ym).slice(5, 7) - 1] + " " + String(ym).slice(0, 4), "msMonth");
function pushDatesMs(ds) {
  ds = (ds || []).filter(isDay).sort();
  if (!ds.length) return "";
  return ds.length === 1 ? msDay(ds[0]) : msDay(ds[0]) + " \u2013 " + msDay(ds[ds.length - 1]);
}
__name(pushDatesMs, "pushDatesMs");

