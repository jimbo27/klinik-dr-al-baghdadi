// src/docs.js — staff documents (MC slips etc.) kept in Cloudflare R2 file storage when it is connected
var DOC_MAX_R2 = 8 * 1024 * 1024;
var docsReady = false;
async function docsEnsure(env) {
  if (docsReady) return;
  try { await env.DB.prepare("ALTER TABLE leave_doc ADD COLUMN r2 TEXT").run(); } catch { }
  docsReady = true;
}
__name(docsEnsure, "docsEnsure");
async function docPut(env, id, bytes, mime) {
  if (!env.DOCS) return null;
  const key = `docs/${id}`;
  await env.DOCS.put(key, bytes, { httpMetadata: { contentType: mime } });
  return key;
}
__name(docPut, "docPut");
async function docBytes(env, row) {
  if (row && row.r2 && env.DOCS) {
    const obj = await env.DOCS.get(row.r2);
    if (obj) return await obj.arrayBuffer();
  }
  return row ? row.data : null;
}
__name(docBytes, "docBytes");
// Copy documents still held in the database into R2, a few at a time, then clear them from the database.
async function docMigrate(env, max) {
  if (!env.DOCS) return 0;
  await docsEnsure(env);
  const { results } = await env.DB.prepare("SELECT id, mime, data FROM leave_doc WHERE r2 IS NULL AND data IS NOT NULL LIMIT ?").bind(max || 25).all();
  let n = 0;
  for (const r of results) {
    const bytes = r.data instanceof ArrayBuffer ? new Uint8Array(r.data) : new Uint8Array(r.data || []);
    if (!bytes.length) continue;
    const key = await docPut(env, r.id, bytes, r.mime);
    const back = await env.DOCS.head(key);
    if (!back || back.size !== bytes.length) continue;
    await env.DB.prepare("UPDATE leave_doc SET r2 = ?, data = NULL WHERE id = ?").bind(key, r.id).run();
    n++;
  }
  if (n) await audit(env, "admin", "dokumen dipindah ke R2", `${n} dokumen`);
  return n;
}
__name(docMigrate, "docMigrate");

