// src/cash.js: clinic cash. Front-desk staff record money paid out of the clinic's cash (medicine, items),
// with a receipt photo, and cash they receive into the drawer (e.g. a float handed over); the manager records
// cash put into the drawer too, and checks the staff entries. The difference is what should be there.
// Amounts are kept in sen (whole numbers) so totals never drift.
var cashReady = false;
async function cashEnsure(env) {
  if (cashReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS cash_tx (id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK (kind IN ('out','in')), day TEXT NOT NULL, sen INTEGER NOT NULL, category TEXT DEFAULT '', item TEXT DEFAULT '', vendor TEXT DEFAULT '', note TEXT DEFAULT '', staff_id INTEGER, by TEXT DEFAULT '', receipt TEXT, receipt_mime TEXT, status TEXT NOT NULL DEFAULT 'ok', void_note TEXT DEFAULT '', checked_at INTEGER, created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS cash_day ON cash_tx (day)").run();
  cashReady = true;
}
__name(cashEnsure, "cashEnsure");
var CASH_CATS = { medicine: "Medicine", supplies: "Clinic supplies", food: "Food & drinks", utilities: "Bills & utilities", repairs: "Repairs", transport: "Transport & delivery", other: "Other" };
var cashStaff = /* @__PURE__ */ __name((settings) => { try { const v = JSON.parse(settings.cash_staff || "[]"); return Array.isArray(v) ? v.map(Number) : []; } catch { return []; } }, "cashStaff");
var cashSen = /* @__PURE__ */ __name((v) => { const n = Math.round(Number(String(v).replace(/[^0-9.]/g, "")) * 100); return Number.isFinite(n) && n >= 1 && n <= 1e6 ? n : null; }, "cashSen");
function cashOut(r) {
  return { id: r.id, kind: r.kind, day: r.day, sen: r.sen, category: r.category, item: r.item, vendor: r.vendor, note: r.note, staff_id: r.staff_id, by: r.by, receipt: !!r.receipt, status: r.status, void_note: r.void_note, checked: !!r.checked_at, created_at: r.created_at };
}
__name(cashOut, "cashOut");
async function cashBalance(env) {
  const r = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN kind = 'in' THEN sen ELSE -sen END), 0) AS b FROM cash_tx WHERE status = 'ok'").first();
  return r ? r.b : 0;
}
__name(cashBalance, "cashBalance");
async function cashReceiptSave(env, id, body) {
  if (!body.receipt || !body.receipt.data) return { key: null };
  if (!env.DOCS) return { error: "Receipt storage isn't connected yet. Save it without the photo." };
  const mime = body.receipt.mime === "application/pdf" ? "application/pdf" : "image/jpeg";
  let bytes;
  try { bytes = Uint8Array.from(atob(String(body.receipt.data)), (c) => c.charCodeAt(0)); } catch { return { error: "The receipt photo couldn't be read. Try again." }; }
  if (bytes.length > DOC_MAX_R2) return { error: "The receipt must be under 8 MB." };
  const key = `cash/${id}`;
  await env.DOCS.put(key, bytes, { httpMetadata: { contentType: mime } });
  return { key, mime };
}
__name(cashReceiptSave, "cashReceiptSave");
async function cashReceiptGet(env, id) {
  const r = await env.DB.prepare("SELECT receipt, receipt_mime FROM cash_tx WHERE id = ?").bind(id).first();
  if (!r || !r.receipt || !env.DOCS) return fail("Not found", 404);
  const obj = await env.DOCS.get(r.receipt);
  if (!obj) return fail("Not found", 404);
  return new Response(obj.body, { headers: securityHeaders(new Headers({ "Content-Type": r.receipt_mime || "image/jpeg", "Cache-Control": "private, max-age=300", "Content-Disposition": "inline" })) });
}
__name(cashReceiptGet, "cashReceiptGet");
var cashId = /* @__PURE__ */ __name(() => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join(""), "cashId");
// staff side: only staff the manager switched on
async function handleCash({ env, method, body, path, staff, settings }) {
  const today = workDay(Date.now());
  if (!cashStaff(settings).includes(staff.id)) return fail("Clinic cash is for front-desk staff. Ask the clinic manager.", 403);
  await cashEnsure(env);
  const m = path.match(/^receipt\/([a-f0-9]{24})$/);
  if (m && method === "GET") return cashReceiptGet(env, m[1]);
  if (path === "" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM cash_tx WHERE day >= ? ORDER BY day DESC, created_at DESC LIMIT 200").bind(dayAdd(today, -45)).all();
    return json({ balance: await cashBalance(env), cats: CASH_CATS, rows: results.map(cashOut) });
  }
  if (path === "add" && method === "POST") {
    const sen = cashSen(body.amount);
    if (!sen) return fail("Enter the amount paid, e.g. 45.90.");
    const item = clean(body.item, 120);
    if (item.length < 2) return fail("Say what it was for.");
    const day = isDay(body.day) && body.day <= today && body.day >= dayAdd(today, -31) ? body.day : today;
    const category = CASH_CATS[body.category] ? body.category : "other";
    const id = cashId(), rc = await cashReceiptSave(env, id, body);
    if (rc.error) return fail(rc.error);
    await env.DB.prepare("INSERT INTO cash_tx (id, kind, day, sen, category, item, vendor, note, staff_id, by, receipt, receipt_mime, created_at) VALUES (?, 'out', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(id, day, sen, category, item, clean(body.vendor, 80), clean(body.note, 300), staff.id, staff.code, rc.key, rc.mime || null, Date.now()).run();
    await audit(env, staff.code, "rekod belanja tunai", `RM${(sen / 100).toFixed(2)} ${item}`);
    await pushNotify(env, { admin: true }, { title: `Clinic cash: RM${(sen / 100).toFixed(2)}`, body: `${staff.name} paid for ${item}${rc.key ? " (receipt attached)" : " (no receipt)"}.`, url: "/#cashbook", tag: "cash-" + id });
    return json({ ok: true, id, balance: await cashBalance(env) });
  }
  // cash received into the drawer by front desk; left unchecked so the manager confirms it
  if (path === "in" && method === "POST") {
    const sen = cashSen(body.amount);
    if (!sen) return fail("Enter the amount received, e.g. 200.");
    const item = clean(body.item, 120);
    if (item.length < 2) return fail("Say where the cash came from.");
    const day = isDay(body.day) && body.day <= today && body.day >= dayAdd(today, -31) ? body.day : today;
    const id = cashId();
    await env.DB.prepare("INSERT INTO cash_tx (id, kind, day, sen, item, note, staff_id, by, created_at) VALUES (?, 'in', ?, ?, ?, ?, ?, ?, ?)").bind(id, day, sen, item, clean(body.note, 300), staff.id, staff.code, Date.now()).run();
    await audit(env, staff.code, "rekod tunai masuk", `RM${(sen / 100).toFixed(2)} ${item}`);
    await pushNotify(env, { admin: true }, { title: `Clinic cash in: RM${(sen / 100).toFixed(2)}`, body: `${staff.name} put cash into the drawer: ${item}. Please check it.`, url: "/#cashbook", tag: "cash-" + id });
    return json({ ok: true, id, balance: await cashBalance(env) });
  }
  if (path === "cancel" && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM cash_tx WHERE id = ?").bind(String(body.id || "")).first();
    if (!r || r.staff_id !== staff.id || r.status !== "ok") return fail("You can only cancel your own entries.");
    if (Date.now() - r.created_at > 24 * 36e5 || r.checked_at) return fail("It's been checked or is over a day old. Ask the clinic manager to change it.");
    await env.DB.prepare("UPDATE cash_tx SET status = 'void', void_note = ? WHERE id = ?").bind(clean(body.note, 200) || "Cancelled by staff", r.id).run();
    await audit(env, staff.code, "batal belanja tunai", `RM${(r.sen / 100).toFixed(2)} ${r.item}`);
    return json({ ok: true, balance: await cashBalance(env) });
  }
  return fail("Not found", 404);
}
__name(handleCash, "handleCash");
// manager side
async function handleCashAdmin({ env, method, body, path, settings, url }) {
  const today = workDay(Date.now()), q = url.searchParams;
  await cashEnsure(env);
  const m = path.match(/^receipt\/([a-f0-9]{24})$/);
  if (m && method === "GET") return cashReceiptGet(env, m[1]);
  if (path === "" && method === "GET") {
    const month = isMonth(q.get("month")) ? q.get("month") : today.slice(0, 7);
    const { results } = await env.DB.prepare("SELECT * FROM cash_tx WHERE day LIKE ? ORDER BY day DESC, created_at DESC").bind(month + "%").all();
    const before = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN kind = 'in' THEN sen ELSE -sen END), 0) AS b FROM cash_tx WHERE status = 'ok' AND day < ?").bind(month + "-01").first();
    return json({ month, balance: await cashBalance(env), opening: before ? before.b : 0, cats: CASH_CATS, staff_ids: cashStaff(settings), rows: results.map(cashOut) });
  }
  if (path === "topup" && method === "POST") {
    const sen = cashSen(body.amount);
    if (!sen) return fail("Enter the amount, e.g. 500.");
    const day = isDay(body.day) && body.day <= today ? body.day : today, id = cashId();
    await env.DB.prepare("INSERT INTO cash_tx (id, kind, day, sen, item, note, by, created_at, checked_at) VALUES (?, 'in', ?, ?, ?, ?, 'admin', ?, ?)").bind(id, day, sen, clean(body.item, 120) || "Cash added to the drawer", clean(body.note, 300), Date.now(), Date.now()).run();
    await audit(env, "admin", "tambah tunai", `RM${(sen / 100).toFixed(2)}`);
    return json({ ok: true, balance: await cashBalance(env) });
  }
  if ((path === "void" || path === "check" || path === "uncheck") && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM cash_tx WHERE id = ?").bind(String(body.id || "")).first();
    if (!r) return fail("Not found", 404);
    if (path === "void") {
      if (r.status !== "ok") return fail("Already cancelled.");
      await env.DB.prepare("UPDATE cash_tx SET status = 'void', void_note = ? WHERE id = ?").bind(clean(body.note, 200) || "Cancelled by the manager", r.id).run();
      await audit(env, "admin", "batal belanja tunai", `RM${(r.sen / 100).toFixed(2)} ${r.item}`);
    } else await env.DB.prepare("UPDATE cash_tx SET checked_at = ? WHERE id = ?").bind(path === "check" ? Date.now() : null, r.id).run();
    return json({ ok: true, balance: await cashBalance(env) });
  }
  if (path === "staff" && method === "POST") {
    const ids = Array.isArray(body.ids) ? [...new Set(body.ids.map((v) => parseInt(v, 10)).filter((v) => v > 0))] : [];
    await saveSetting(env, "cash_staff", JSON.stringify(ids));
    await audit(env, "admin", "tetapan tunai klinik", ids.join(","));
    return json({ ok: true, staff_ids: ids });
  }
  if (path === "export.xlsx" && method === "GET") {
    const month = isMonth(q.get("month")) ? q.get("month") : today.slice(0, 7);
    const { results } = await env.DB.prepare("SELECT c.*, s.name AS sname FROM cash_tx c LEFT JOIN staff s ON s.id = c.staff_id WHERE c.day LIKE ? ORDER BY c.day, c.created_at").bind(month + "%").all();
    const before = await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN kind = 'in' THEN sen ELSE -sen END), 0) AS b FROM cash_tx WHERE status = 'ok' AND day < ?").bind(month + "-01").first();
    let run = before ? before.b : 0;
    const rows = [["", "", "Opening balance", "", "", "", "", "", "", { hours: run / 100 }, "", ""]];
    const tot = {};
    for (const r of results) {
      const ok = r.status === "ok", v = r.sen / 100;
      if (ok) { run += r.kind === "in" ? r.sen : -r.sen; if (r.kind === "out") tot[r.category] = (tot[r.category] || 0) + r.sen; }
      rows.push([{ date: r.day }, r.kind === "in" ? "Cash added" : CASH_CATS[r.category] || "Other", r.item, r.vendor, r.staff_id ? tcName(r.sname || r.by) : "Manager", r.kind === "out" ? { hours: v } : "", r.kind === "in" ? { hours: v } : "", r.kind === "in" ? "" : r.receipt ? "Yes" : { warn: "No receipt" }, ok ? r.checked_at ? "Checked" : "" : { warn: "Cancelled: " + (r.void_note || "") }, ok ? { hours: run / 100 } : "", r.note, ""]);
    }
    const sum = Object.entries(CASH_CATS).map(([k, l]) => [l, { hours: (tot[k] || 0) / 100 }]).filter((r) => r[1].hours);
    sum.push(["Total paid out", { hours: Object.values(tot).reduce((a, b) => a + b, 0) / 100 }]);
    const file = xlsxBuild([
      { name: "Cash book", head: ["Date", "Category", "What for", "Shop / supplier", "Recorded by", "Paid out (RM)", "Cash in (RM)", "Receipt", "Status", "Balance (RM)", "Note", ""], widths: [18, 18, 30, 22, 18, 13, 12, 12, 20, 13, 30, 2], rows },
      { name: "By category", head: ["Category", "Paid out (RM)"], widths: [26, 16], rows: sum }
    ]);
    await audit(env, "admin", "eksport Excel tunai", month);
    return new Response(file, { headers: securityHeaders(new Headers({ "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Cache-Control": "no-store", "Content-Disposition": `attachment; filename="clinic-cash-${month}.xlsx"` })) });
  }
  return fail("Not found", 404);
}
__name(handleCashAdmin, "handleCashAdmin");
