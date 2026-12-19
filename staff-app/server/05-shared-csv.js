// src/shared/csv.js
function csvCell(value) {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s))
    s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
__name(csvCell, "csvCell");
var csvRow = /* @__PURE__ */ __name((cells) => cells.map(csvCell).join(","), "csvRow");

