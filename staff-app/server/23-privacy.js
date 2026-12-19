// src/privacy.js — PDPA: how long records are kept (deleted automatically each night), and staff reading the notice
var PRIV_DEF = { keep_years: 7, loc_months: 12 };
function privCfg(settings) {
  let c = {};
  try { c = JSON.parse(settings.privacy_cfg || "{}") || {}; } catch { c = {}; }
  const ky = Math.round(Number(c.keep_years)), lm = Math.round(Number(c.loc_months));
  return { keep_years: ky >= 6 && ky <= 20 ? ky : PRIV_DEF.keep_years, loc_months: lm >= 3 && lm <= 60 ? lm : PRIV_DEF.loc_months };
}
__name(privCfg, "privCfg");
function privAcks(settings) {
  try { const a = JSON.parse(settings.privacy_ack || "{}"); return a && typeof a === "object" ? a : {}; } catch { return {}; }
}
__name(privAcks, "privAcks");
var privShift = /* @__PURE__ */ __name((day, months) => { const d = new Date(day + "T00:00:00Z"); d.setUTCMonth(d.getUTCMonth() - months); return d.toISOString().slice(0, 10); }, "privShift");
function privCutoffs(settings) {
  const c = privCfg(settings), today = workDay(Date.now());
  const keep = privShift(today, c.keep_years * 12), loc = privShift(today, c.loc_months);
  return { ...c, keep, keepTs: Date.parse(keep + "T00:00:00Z") - TZ_OFFSET_MS, loc };
}
__name(privCutoffs, "privCutoffs");
var PRIV_TABLES = ["punches", "leave_req", "leave_doc", "payslip", "audit", "roster", "pay_draft"];
async function privTableSet(env) {
  const { results } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
  return new Set(results.map((r) => r.name));
}
__name(privTableSet, "privTableSet");
// What the rules would remove right now (preview) or do remove (run).
async function privacyPurge(env, settings, run) {
  const c = privCutoffs(settings), have = await privTableSet(env), out = {};
  const q = /* @__PURE__ */ __name(async (key, table, where, binds) => {
    if (!have.has(table)) { out[key] = 0; return; }
    const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).bind(...binds).first();
    out[key] = r ? r.n : 0;
    if (run && out[key]) {
      if (table === "leave_doc" && env.DOCS) {
        const { results } = await env.DB.prepare(`SELECT r2 FROM leave_doc WHERE ${where} AND r2 IS NOT NULL`).bind(...binds).all();
        for (const d of results) { try { await env.DOCS.delete(d.r2); } catch (e) { } }
      }
      await env.DB.prepare(`DELETE FROM ${table} WHERE ${where}`).bind(...binds).run();
    }
  }, "q");
  await q("documents", "leave_doc", "created_at < ? OR req_id IN (SELECT id FROM leave_req WHERE end_day < ?)", [c.keepTs, c.keep]);
  await q("leave", "leave_req", "end_day < ?", [c.keep]);
  await q("clock", "punches", "day < ?", [c.keep]);
  await q("payslips", "payslip", "month < ?", [c.keep.slice(0, 7)]);
  await q("roster", "roster", "day < ?", [c.keep]);
  await q("drafts", "pay_draft", "month < ?", [c.keep.slice(0, 7)]);
  await q("log", "audit", "ts < ?", [c.keepTs]);
  // location, network and phone details of older clock-ins: the times stay
  if (have.has("punches")) {
    const where = "day < ? AND (lat IS NOT NULL OR lng IS NOT NULL OR ip IS NOT NULL OR ua IS NOT NULL OR dev IS NOT NULL OR net IS NOT NULL)";
    let n = 0;
    try { n = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM punches WHERE ${where}`).bind(c.loc).first()).n; } catch { n = 0; }
    out.locations = n;
    if (run && n) await env.DB.prepare(`UPDATE punches SET lat = NULL, lng = NULL, acc = NULL, ip = NULL, ua = NULL, dev = NULL, net = NULL WHERE ${where}`).bind(c.loc).run();
  }
  const total = Object.values(out).reduce((a, n) => a + n, 0);
  if (run && total) await audit(env, "admin", "pembersihan data", Object.entries(out).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(", ") + ` (sebelum ${c.keep}; lokasi sebelum ${c.loc})`);
  return { cutoffs: { keep: c.keep, loc: c.loc }, counts: out, total };
}
__name(privacyPurge, "privacyPurge");
async function handlePrivacyAdmin({ env, settings, path, method, body }) {
  if (path === "state" && method === "GET") {
    const { results: staff } = await env.DB.prepare("SELECT id, code, name, active FROM staff ORDER BY code").all();
    const acks = privAcks(settings);
    return json({ cfg: privCfg(settings), preview: await privacyPurge(env, settings, false), acks: staff.filter((s) => s.active).map((s) => ({ id: s.id, code: s.code, name: s.name, at: acks[s.id] || null })) });
  }
  if (path === "cfg" && method === "POST") {
    const ky = Math.round(Number(body.keep_years)), lm = Math.round(Number(body.loc_months));
    if (!(ky >= 6 && ky <= 20)) return fail("Keep records for 6 to 20 years. The Employment Act asks for at least 6.");
    if (!(lm >= 3 && lm <= 60)) return fail("Keep clock-in location for 3 to 60 months.");
    await saveSetting(env, "privacy_cfg", JSON.stringify({ keep_years: ky, loc_months: lm }));
    await audit(env, "admin", "tetapan privasi", `simpan ${ky} tahun, lokasi ${lm} bulan`);
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePrivacyAdmin, "handlePrivacyAdmin");
async function handlePrivacyStaff({ env, settings, staff, path, method }) {
  const acks = privAcks(settings);
  if (path === "state" && method === "GET") return json({ cfg: privCfg(settings), read_at: staff ? acks[staff.id] || null : null });
  if (path === "ack" && method === "POST") {
    if (!staff) return fail("Please log in.", 401);
    if (!acks[staff.id]) {
      acks[staff.id] = Date.now();
      await saveSetting(env, "privacy_ack", JSON.stringify(acks));
      await audit(env, staff.code, "baca notis privasi", "");
    }
    return json({ ok: true, read_at: acks[staff.id] });
  }
  return fail("Not found", 404);
}
__name(handlePrivacyStaff, "handlePrivacyStaff");

