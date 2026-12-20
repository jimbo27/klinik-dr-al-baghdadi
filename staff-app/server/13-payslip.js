// src/payslip.js — monthly payslips published by the manager, opened by staff with their PIN
var PAY_SCHEMA = [
  "CREATE TABLE IF NOT EXISTS payslip (staff_id INTEGER NOT NULL, month TEXT NOT NULL, data TEXT NOT NULL, published_at INTEGER NOT NULL, PRIMARY KEY (staff_id, month))",
  // the manager's signatures: each publish points at the one used, so signing again later leaves older payslips as they were
  "CREATE TABLE IF NOT EXISTS pay_sig (id INTEGER PRIMARY KEY AUTOINCREMENT, png TEXT NOT NULL, name TEXT DEFAULT '', created_at INTEGER NOT NULL)"
];
var payReady = false;
async function ensurePay(env) {
  if (payReady) return;
  await env.DB.batch(PAY_SCHEMA.map((q) => env.DB.prepare(q)));
  const { results: cols } = await env.DB.prepare("SELECT name FROM pragma_table_info('payslip')").all();
  for (const c of ["sig_id INTEGER", "signed_at INTEGER"]) if (!cols.some((r) => r.name === c.split(" ")[0])) {
    // two requests can arrive together on a fresh copy of the worker; the second finds the column already added
    try { await env.DB.prepare("ALTER TABLE payslip ADD COLUMN " + c).run(); } catch (e) { if (!/duplicate column/i.test(String(e && e.message))) throw e; }
  }
  payReady = true;
}
__name(ensurePay, "ensurePay");
var PAY_NUM = ["working_days", "unpaid_days", "basic", "extra_hours", "extra_rate", "extra_pay", "allowance", "unpaid_ded", "gross", "epf", "socso", "eis", "other_ded", "total_ded", "claims", "net", "epf_er", "socso_er", "eis_er"];
function payClean(d) {
  const out = {};
  for (const k of PAY_NUM) {
    const v = d && d[k];
    if (v === "" || v === null || v === undefined) { out[k] = null; continue; }
    const n = Number(String(v).replace(/[^0-9.\-]/g, ""));
    out[k] = Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
  }
  out.slip_no = clean(d && d.slip_no, 40);
  out.notes = clean(d && d.notes, 600);
  return out;
}
__name(payClean, "payClean");
function payCfg(settings) {
  try { const c = JSON.parse(settings.pay_cfg || "{}"); return c && typeof c === "object" ? c : {}; } catch { return {}; }
}
__name(payCfg, "payCfg");
// A signature drawn in the app: a PNG under 150 KB.
function sigPng(s) {
  s = String(s || "");
  const m = s.match(/^data:image\/png;base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!m || s.length > 150000) return null;
  try { if (atob(m[1].slice(0, 12)).slice(1, 4) !== "PNG") return null; } catch (e) { return null; }
  return s;
}
__name(sigPng, "sigPng");
// What a publish signs with: { sig: { png } } saves a new signature, { sig_id } reuses one. Returns { id } or { error }, or {} for unsigned.
async function paySign(env, settings, body) {
  if (body.sig && body.sig.png !== undefined) {
    const png = sigPng(body.sig.png);
    if (!png) return { error: "The signature couldn't be read. Sign again." };
    const r = await env.DB.prepare("INSERT INTO pay_sig (png, name, created_at) VALUES (?, ?, ?)").bind(png, clean(payCfg(settings).prepared_by, 80), Date.now()).run();
    await saveSetting(env, "pay_sig_cur", String(r.meta.last_row_id));
    await audit(env, "admin", "tandatangan baharu slip gaji", "#" + r.meta.last_row_id);
    return { id: r.meta.last_row_id };
  }
  if (body.sig_id) {
    const r = await env.DB.prepare("SELECT id FROM pay_sig WHERE id = ?").bind(parseInt(body.sig_id, 10) || 0).first();
    return r ? { id: r.id } : { error: "That signature isn't saved any more. Sign again." };
  }
  return {};
}
__name(paySign, "paySign");
async function sigFor(env, row) {
  if (!row || !row.sig_id) return null;
  const s = await env.DB.prepare("SELECT png, name FROM pay_sig WHERE id = ?").bind(row.sig_id).first();
  return s ? { png: s.png, name: s.name, at: row.signed_at } : null;
}
__name(sigFor, "sigFor");
var isMonth = /* @__PURE__ */ __name((m) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(m || "")), "isMonth");
async function handlePayStaff({ env, settings, staff, path, method, body, ip }) {
  await ensurePay(env);
  if (path === "list" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT month, published_at FROM payslip WHERE staff_id = ? ORDER BY month DESC").bind(staff.id).all();
    return json({ months: results });
  }
  if (path === "slip" && method === "POST") {
    const month = String(body.month || "");
    if (!isMonth(month)) return fail("Choose a month.");
    const pin = String(body.pin || "");
    const rules = [["pay:" + staff.code, 5, 15 * MIN], ["payip:" + ip, 20, 15 * MIN]];
    if (await anyLimited(env, rules)) return fail("Too many tries. Wait 15 minutes and try again.", 429);
    if (!isPinFormat(pin) || !await verifySecret(pin, staff.pin_salt, staff.pin_hash)) {
      await recordFailures(env, rules);
      return fail("That PIN isn't right.", 401);
    }
    await clearAttempts(env, "pay:" + staff.code);
    const row = await env.DB.prepare("SELECT data, published_at, sig_id, signed_at FROM payslip WHERE staff_id = ? AND month = ?").bind(staff.id, month).first();
    if (!row) return fail("That payslip isn't available.", 404);
    const cfg = payCfg(settings);
    await audit(env, staff.code, "buka slip gaji", month);
    return json({ month, data: parseJson(row.data, {}), published_at: row.published_at, cfg: { clinic: cfg.clinic, address: cfg.address, phone: cfg.phone, email: cfg.email, prepared_by: cfg.prepared_by }, sig: await sigFor(env, row), who: (cfg.staff || {})[staff.code] || { name: staff.name } });
  }
  return fail("Not found", 404);
}
__name(handlePayStaff, "handlePayStaff");
async function handlePayAdmin({ env, settings, path, method, body, url }) {
  await ensurePay(env);
  if (path === "prepare" || path === "draft" || path === "rules" || path === "publish" || path === "stale") return handlePayroll({ env, settings, path, method, body, url });
  const cfg = payCfg(settings);
  if (path === "state" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT p.staff_id, s.code, s.name, p.month, p.data, p.published_at, p.sig_id, p.signed_at FROM payslip p JOIN staff s ON s.id = p.staff_id ORDER BY p.month DESC, s.code").all();
    const ids = [...new Set(results.map((r) => r.sig_id).filter(Boolean))], sigs = {};
    for (const id of ids) { const g = await env.DB.prepare("SELECT png, name FROM pay_sig WHERE id = ?").bind(id).first(); if (g) sigs[id] = g; }
    return json({ cfg, sigs, slips: results.map((r) => { const d = parseJson(r.data, {}); return { staff_id: r.staff_id, code: r.code, name: r.name, month: r.month, net: d.net, gross: d.gross, published_at: r.published_at, sig_id: r.sig_id || null, signed_at: r.signed_at || null, data: d }; }) });
  }
  if (path === "sig" && method === "GET") {
    const id = parseInt(settings.pay_sig_cur || "0", 10);
    const s = id ? await env.DB.prepare("SELECT id, png, name, created_at FROM pay_sig WHERE id = ?").bind(id).first() : null;
    return json({ sig: s || null });
  }
  if (path === "slip" && method === "GET") {
    const id = parseInt(url.searchParams.get("staff") || "0", 10), month = url.searchParams.get("month") || "";
    const row = await env.DB.prepare("SELECT p.data, p.published_at, p.sig_id, p.signed_at, s.code, s.name FROM payslip p JOIN staff s ON s.id = p.staff_id WHERE p.staff_id = ? AND p.month = ?").bind(id, month).first();
    if (!row) return fail("Not found", 404);
    return json({ month, data: parseJson(row.data, {}), published_at: row.published_at, cfg, sig: await sigFor(env, row), who: (cfg.staff || {})[row.code] || { name: row.name } });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "import") {
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 200) : [];
    const sg = await paySign(env, settings, body);
    if (sg.error) return fail(sg.error);
    const { results: st } = await env.DB.prepare("SELECT id, code FROM staff").all();
    const byCode = Object.fromEntries(st.map((s) => [String(s.code).toUpperCase(), s.id]));
    const now = Date.now();
    let n = 0;
    const skipped = [];
    for (const r of rows) {
      const id = byCode[String(r.code || "").toUpperCase()];
      if (!id || !isMonth(r.month)) { skipped.push(`${r.code || "?"} ${r.month || "?"}`); continue; }
      await env.DB.prepare("INSERT INTO payslip (staff_id, month, data, published_at, sig_id, signed_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, month) DO UPDATE SET data = excluded.data, published_at = excluded.published_at, sig_id = excluded.sig_id, signed_at = excluded.signed_at").bind(id, r.month, JSON.stringify(payClean(r.data)), now, sg.id || null, sg.id ? now : null).run();
      n++;
    }
    await audit(env, "admin", "terbit slip gaji", `${n} slip${sg.id ? ", ditandatangan" : ""}${skipped.length ? ", tidak dikenal: " + skipped.join(", ") : ""}`);
    const latest = {};
    for (const r of rows) { const id = byCode[String(r.code || "").toUpperCase()]; if (id && isMonth(r.month) && (!latest[id] || r.month > latest[id])) latest[id] = r.month; }
    for (const [id, m] of Object.entries(latest)) {
      const [y, mo] = m.split("-");
      await pushNotify(env, { staff: +id }, { title: "Your payslip is ready", body: `${new Date(Date.UTC(+y, +mo - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" })}. Open My payslips and enter your PIN to view or print it.`, url: "/#payslips", tag: "pay-" + m, kind: "payslip", ms: { title: "Slip gaji anda sudah sedia", body: `${msMonth(m)}. Buka Slip gaji saya dan masukkan PIN untuk lihat atau cetak.` } });
    }
    return json({ ok: true, published: n, skipped });
  }
  if (path === "delete") {
    const id = parseInt(body.staff_id, 10) || 0;
    if (!isMonth(body.month)) return fail("Choose a month.");
    await env.DB.prepare("DELETE FROM payslip WHERE staff_id = ? AND month = ?").bind(id, body.month).run();
    await audit(env, "admin", "tarik balik slip gaji", `${id} ${body.month}`);
    return json({ ok: true });
  }
  if (path === "cfg") {
    const staffIn = body.staff && typeof body.staff === "object" ? body.staff : {};
    const staff = {};
    for (const code of Object.keys(staffIn).slice(0, 50)) {
      const v = staffIn[code] || {};
      staff[clean(code, 12).toUpperCase()] = { name: clean(v.name, 80), nric: clean(v.nric, 20), position: clean(v.position, 60), xlabel: clean(v.xlabel, 30) };
    }
    const out = { clinic: clean(body.clinic, 80), address: clean(body.address, 200), phone: clean(body.phone, 40), email: clean(body.email, 80), prepared_by: clean(body.prepared_by, 80), staff };
    await saveSetting(env, "pay_cfg", JSON.stringify(out));
    await audit(env, "admin", "tetapan slip gaji", Object.keys(staff).join(","));
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePayAdmin, "handlePayAdmin");

