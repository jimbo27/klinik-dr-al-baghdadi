// Restore test: turns a backup file (.json.gz) into SQL that rebuilds the database, so a backup can be proven usable.
// Usage: node restore.mjs backup.json.gz restore.sql
import fs from "node:fs";
import zlib from "node:zlib";
const [, , inFile, outFile] = process.argv;
const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(inFile)).toString("utf8"));
if (!data.tables || !Array.isArray(data.schema) || !data.schema.length) { console.error("Not a format-2 backup (no schema)."); process.exit(1); }
const q = (v) => {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "NULL";
  if (typeof v === "boolean") return v ? "1" : "0";
  if (typeof v === "object" && v.$b64 !== undefined) return "X'" + Buffer.from(v.$b64, "base64").toString("hex") + "'";
  return "'" + String(v).replace(/'/g, "''") + "'";
};
const out = [];
for (const s of data.schema) out.push(s.replace(/^CREATE (TABLE|INDEX|UNIQUE INDEX) /i, (m) => m + "IF NOT EXISTS ") + ";");
for (const [t, rows] of Object.entries(data.tables)) {
  for (const r of rows) {
    const cols = Object.keys(r);
    out.push(`INSERT INTO "${t}" (${cols.map((c) => `"${c}"`).join(", ")}) VALUES (${cols.map((c) => q(r[c])).join(", ")});`);
  }
}
fs.writeFileSync(outFile, out.join("\n") + "\n");
fs.writeFileSync(outFile + ".counts.json", JSON.stringify(data.counts));
console.log(`restore SQL written: ${data.schema.length} tables/indexes, ${data.counts.total} rows`);
