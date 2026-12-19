// src/shared/time.js
var TZ_OFFSET_MS = 8 * 36e5;
var DAY_ROLLOVER_HOUR = 5;
var toLocal = /* @__PURE__ */ __name((ts) => new Date(ts + TZ_OFFSET_MS), "toLocal");
var calendarDay = /* @__PURE__ */ __name((ts) => toLocal(ts).toISOString().slice(0, 10), "calendarDay");
var workDay = /* @__PURE__ */ __name((ts) => calendarDay(ts - DAY_ROLLOVER_HOUR * 36e5), "workDay");
var hhmm = /* @__PURE__ */ __name((ts) => toLocal(ts).toISOString().slice(11, 16), "hhmm");
var localToTs = /* @__PURE__ */ __name((day, time) => Date.parse(`${day}T${time}:00Z`) - TZ_OFFSET_MS, "localToTs");
var isDay = /* @__PURE__ */ __name((s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !Number.isNaN(Date.parse(s)), "isDay");
var isMonth = /* @__PURE__ */ __name((s) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s || ""), "isMonth");
var isTime = /* @__PURE__ */ __name((s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s || ""), "isTime");

