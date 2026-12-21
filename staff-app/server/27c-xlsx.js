// src/xlsx.js: a small Excel (.xlsx) writer, so reports open with readable dates, set column widths and a frozen header.
// An .xlsx file is a zip of XML parts; this writes the zip uncompressed ("stored"), which every spreadsheet app reads.
// Cells: a string, a number, null, or { date: "YYYY-MM-DD" }, { time: ms-since-epoch }, { hours: n }, { n, s } for a styled number.
var XLSX_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1; t[n] = c >>> 0; } return t; })();
function xlsxCrc(b) { let c = 4294967295; for (let i = 0; i < b.length; i++) c = XLSX_CRC[(c ^ b[i]) & 255] ^ c >>> 8; return (c ^ 4294967295) >>> 0; }
__name(xlsxCrc, "xlsxCrc");
function xlsxZip(files) {
  const enc = new TextEncoder(), parts = [], cen = [];
  let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = xlsxCrc(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 67324752, true); h.setUint16(4, 20, true); h.setUint16(6, 2048, true); h.setUint16(8, 0, true);
    h.setUint16(10, 0, true); h.setUint16(12, 33, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true);
    h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 33639248, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 2048, true);
    c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 33, true); c.setUint32(16, crc, true);
    c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true);
    c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const cenSize = cen.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 101010256, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, cenSize, true); e.setUint32(16, off, true);
  const all = [...parts, ...cen, new Uint8Array(e.buffer)], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
  let p = 0; for (const a of all) { out.set(a, p); p += a.length; }
  return out;
}
__name(xlsxZip, "xlsxZip");
var xEsc = /* @__PURE__ */ __name((s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ""), "xEsc");
var xCol = /* @__PURE__ */ __name((i) => { let s = ""; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; }, "xCol");
// Excel counts days from 30 Dec 1899; times are fractions of a day, in Malaysia time
var xDate = /* @__PURE__ */ __name((d) => (Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) - Date.UTC(1899, 11, 30)) / 864e5, "xDate");
var xTime = /* @__PURE__ */ __name((ts) => (ts + 8 * 36e5) % 864e5 / 864e5, "xTime");
function xCell(v, ref, head) {
  if (v == null || v === "") return "";
  if (head) return `<c r="${ref}" t="inlineStr" s="1"><is><t>${xEsc(v)}</t></is></c>`;
  if (typeof v === "number") return Number.isFinite(v) ? `<c r="${ref}"><v>${v}</v></c>` : "";
  if (typeof v === "object") {
    if (v.date) return `<c r="${ref}" s="2"><v>${xDate(v.date)}</v></c>`;
    if (v.time != null) return `<c r="${ref}" s="3"><v>${xTime(v.time).toFixed(8)}</v></c>`;
    if (v.hours != null) return `<c r="${ref}" s="4"><v>${Math.round(v.hours * 100) / 100}</v></c>`;
    if (v.warn) return `<c r="${ref}" t="inlineStr" s="5"><is><t>${xEsc(v.warn)}</t></is></c>`;
  }
  return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xEsc(v)}</t></is></c>`;
}
__name(xCell, "xCell");
function xlsxBuild(sheets) {
  const NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const files = [];
  files.push({ name: "[Content_Types].xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>` });
  files.push({ name: "_rels/.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` });
  files.push({ name: "xl/workbook.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook ${NS}><sheets>${sheets.map((s, i) => `<sheet name="${xEsc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>` });
  files.push({ name: "xl/_rels/workbook.xml.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` });
  files.push({ name: "xl/styles.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="ddd, d mmm yyyy"/><numFmt numFmtId="165" formatCode="h:mm AM/PM"/><numFmt numFmtId="166" formatCode="0.00"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/><family val="2"/></font><font><sz val="11"/><color rgb="FFB42B3C"/><name val="Calibri"/><family val="2"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0E6A5C"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"><alignment horizontal="left"/></xf><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>` });
  sheets.forEach((s, i) => {
    const rows = [s.head, ...s.rows];
    const body = rows.map((r, ri) => `<row r="${ri + 1}"${ri === 0 ? ' ht="30" customHeight="1"' : ""}>${r.map((v, ci) => xCell(v, xCol(ci) + (ri + 1), ri === 0)).join("")}</row>`).join("");
    const last = xCol(s.head.length - 1) + rows.length;
    files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet ${NS}><sheetViews><sheetView workbookViewId="0"${i === 0 ? ' tabSelected="1"' : ""}><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${s.widths.map((w, ci) => `<col min="${ci + 1}" max="${ci + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${body}</sheetData>${rows.length > 1 ? `<autoFilter ref="A1:${last}"/>` : ""}</worksheet>` });
  });
  return xlsxZip(files);
}
__name(xlsxBuild, "xlsxBuild");
// The attendance report: a summary per person, a line per person per day, and every clock record.
var ATT_FLAG = { wifi: "Not on clinic Wi-Fi", shared: "Another staff member's phone", phone: "Not their usual phone", peranti: "Not their usual phone", manual: "Manual record", nofp: "No fingerprint check", on_leave: "Clocked in on a leave day" };
async function attendanceXlsx(env, settings, from, to, staffId, today) {
  const { results: staff } = await env.DB.prepare("SELECT id, code, name, role, active FROM staff ORDER BY code").all();
  let pq = "SELECT p.*, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day BETWEEN ? AND ?";
  const args = [from, to];
  if (staffId) { pq += " AND p.staff_id = ?"; args.push(staffId); }
  const { results: punches } = await env.DB.prepare(pq + " ORDER BY p.ts").bind(...args).all();
  const RS = await rosterLoad(env, settings, from, to);
  // before anyone clocked in through the app there is nothing to compare against, so those days aren't "absent"
  const first = (await env.DB.prepare("SELECT MIN(day) AS d FROM punches").first() || {}).d || today;
  const people = staff.filter((s) => staffId ? s.id === staffId : s.active || punches.some((p) => p.staff_id === s.id));
  const days = [];
  for (let d = from; d <= to && d <= today; d = dayAdd(d, 1)) days.push(d);
  const flagText = (fl) => [...new Set(fl.map((f) => String(f).split(":")[0]))].filter((f) => f !== "phone" || !fl.includes("peranti")).map((f) => ATT_FLAG[f] || f).join("; ");
  const daily = [], summary = [];
  for (const s of people) {
    const mine = byDay(punches.filter((p) => p.staff_id === s.id));
    const t = { present: 0, ms: 0, lates: 0, lateMin: 0, missing: 0, flagged: 0, absent: 0, leave: {} };
    for (const day of days) {
      const sh = RS.shift(s.id, day), sum = summariseDay(mine[day] || [], day, sh.lateFrom, settings.grace_min);
      const lv = sh.leave ? LEAVE_TYPE_NAMES[sh.leave.type] || "Leave" : "";
      if (sh.leave) t.leave[lv] = (t.leave[lv] || 0) + (sh.leave.half ? 0.5 : 1);
      let status;
      if (sum.firstIn) {
        t.present++; t.ms += sum.ms;
        if (sum.late > 0) { t.lates++; t.lateMin += sum.late; }
        if (sum.flags.length) t.flagged++;
        if (sum.open && day !== today) { t.missing++; status = { warn: "Forgot to clock out" }; }
        else status = sum.open ? "On duty" : "Present" + (sh.leave && sh.leave.half ? ` (half-day ${lv.toLowerCase()})` : "");
      } else if (sh.leave && !sh.leave.half) status = "On leave: " + lv;
      else if (sh.off) status = sh.src === "holiday" ? "Public holiday" + (sh.note ? ": " + sh.note : "") : "Day off";
      else if (day === today) status = "Not in yet";
      else if (day < first) status = "No records (before the app)";
      else { t.absent++; status = { warn: "Absent" }; }
      const shift = sh.off ? "" : `${sh.start}–${sh.end}`;
      daily.push([{ date: day }, s.code, tcName(s.name), shift, sum.firstIn ? { time: sum.firstIn } : "", sum.lastOut && !sum.open ? { time: sum.lastOut } : "", sum.ms ? { hours: sum.ms / 36e5 } : "", sum.late > 0 ? sum.late : "", status, flagText(sum.flags)]);
    }
    summary.push([s.code, tcName(s.name), s.role || "", t.present, { hours: t.ms / 36e5 }, t.lates, t.lateMin, t.missing, t.flagged, t.absent, Object.entries(t.leave).map(([k, v]) => `${k} ${v}`).join(", ")]);
  }
  daily.sort((a, b) => a[0].date.localeCompare(b[0].date) || String(a[1]).localeCompare(String(b[1])));
  const SRC = { app: "App", manual: "Manual (manager)", kiosk: "Reception code" };
  const recs = punches.map((p) => [{ date: p.day }, { time: p.ts }, p.code, tcName(p.name), p.type === "in" ? "Clock in" : "Clock out", p.dist != null ? Math.round(p.dist) : "", p.via === "code" ? "Reception code" : SRC[p.source] || p.source || "", flagText(String(p.flags || "").split(",").filter(Boolean)), p.note || "", p.voided ? { warn: "Cancelled" } : "", p.void_note || ""]);
  return xlsxBuild([
    { name: "Summary", head: ["Code", "Name", "Role", "Days present", "Hours worked", "Times late", "Minutes late", "Forgot to clock out", "Flagged days", "Days absent", "Leave taken"], widths: [8, 24, 18, 13, 14, 12, 13, 18, 13, 12, 34], rows: summary },
    { name: "Daily", head: ["Date", "Code", "Name", "Shift", "Clock in", "Clock out", "Hours", "Minutes late", "Status", "Flags"], widths: [18, 8, 24, 13, 11, 11, 9, 13, 30, 36], rows: daily },
    { name: "All records", head: ["Date", "Time", "Code", "Name", "Record", "Distance from clinic (m)", "Recorded by", "Flags", "Note", "Cancelled", "Why cancelled"], widths: [18, 11, 8, 24, 11, 14, 17, 34, 30, 11, 30], rows: recs }
  ]);
}
__name(attendanceXlsx, "attendanceXlsx");
// names were typed in different cases ("Dr mohd adnan"); show them tidily
var tcName = /* @__PURE__ */ __name((s) => String(s || "").replace(/\S+/g, (w) => /^(bin|binti|bt|b\.|a\/l|a\/p|@)$/i.test(w) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()), "tcName");
