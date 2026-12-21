// Unit tests for the sums that matter: pay, leave days, hours, dates, codes. Run: node --test staff-app/test/unit.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const src = fs.readFileSync(new URL("../worker.js", import.meta.url), "utf8")
  .replace(/import \{ EmailMessage \} from "cloudflare:email";?\n/, "class EmailMessage {}\n");
const names = ["pushFor", "prefClean", "msDay", "msMonth", "pushDatesMs", "payCalc", "payHours", "rosterHours", "countLeave", "workDay", "calendarDay", "localToTs", "netKey", "kioskCodeAt", "privShift", "pushDates", "isDay", "isTime", "prSame", "payClean", "monthDays", "pkCbor", "pkAuthData", "pkCoseJwk", "pkDerToRaw", "pkClientData", "fpStaff", "demoStaff", "pkB64", "pkBytes"];
const file = new URL("./.unit-worker.mjs", import.meta.url);
fs.writeFileSync(file, src + `\nexport { ${names.join(", ")} };\n`);
const W = await import(file.href);

const near = (a, b) => assert.ok(Math.abs(a - b) < 0.005, `${a} ≠ ${b}`);
const adnan = { basic: 10000, rate: 45, epf_ee: 11, epf_er: 12, socso_ee: 29.75, socso_er: 104.15, eis_ee: 11.9, eis_er: 11.9 };
const qaseh = { basic: 1700, rate: 8, epf_ee: 0, epf_er: 0, socso_ee: 0, socso_er: 0, eis_ee: 0, eis_er: 0 };

test("Dr Adnan, November 2026 matches the published payslip", () => {
  const c = W.payCalc(adnan, { working_days: 20, unpaid_days: 0, extra_hours: 20, allowance: 0, claims: 0, other_ded: 0 });
  near(c.extra_pay, 900); near(c.gross, 10900); near(c.epf, 1100); near(c.total_ded, 1141.65); near(c.net, 9758.35); near(c.epf_er, 1200);
});
test("Qaseh, November 2026 matches the published payslip", () => {
  const c = W.payCalc(qaseh, { working_days: 20, unpaid_days: 0, extra_hours: 20 });
  near(c.gross, 1860); near(c.net, 1860); near(c.total_ded, 0);
});
test("unpaid leave is basic ÷ working days × days, and EPF is on basic less unpaid, rounded up to the ringgit", () => {
  const c = W.payCalc(adnan, { working_days: 22, unpaid_days: 5, extra_hours: 17 });
  near(c.unpaid_ded, 2272.73);
  assert.equal(c.epf, Math.ceil((10000 - 2272.73) * 0.11 - 1e-9));
  near(c.net, c.gross - c.total_ded);
});
test("EPF rounds up only after rounding to cents (no float drift)", () => {
  assert.equal(W.payCalc({ ...adnan, basic: 10000 }, { working_days: 20 }).epf, 1100);
  assert.equal(W.payCalc({ ...adnan, basic: 9523.81 }, { working_days: 20 }).epf, 1048);
});
test("expense claims are added after deductions, other deductions are taken off", () => {
  const c = W.payCalc(qaseh, { working_days: 20, extra_hours: 0, claims: 100, other_ded: 50 });
  near(c.net, 1700 - 50 + 100);
});
test("zero working days doesn't divide by zero", () => {
  const c = W.payCalc(qaseh, { working_days: 0, unpaid_days: 3 });
  near(c.unpaid_ded, 0);
});
test("clinic 10am–10pm less 2 h break against 45 h a week gives 1 extra hour a day", () => {
  assert.deepEqual(W.payHours({ open: "10:00", close: "22:00", break_h: 2 }, { week_hours: 45 }, 5), { clinic: 10, week: 45, contract: 9, extra: 1 });
  assert.equal(W.payHours({ open: "10:00", close: "22:00", break_h: 2 }, { week_hours: 50 }, 5).extra, 0);
});
test("shift hours: short shifts keep the break, long shifts lose it, overnight works", () => {
  assert.equal(W.rosterHours("08:00", "13:00", 2), 5);
  assert.equal(W.rosterHours("10:00", "22:00", 2), 10);
  assert.equal(W.rosterHours("22:00", "06:00", 2), 6);
  assert.equal(W.rosterHours("bad", "13:00", 2), 0);
});
test("leave days skip weekends and public holidays; maternity counts calendar days; half day is 0.5", () => {
  const cfg = { workdays: [1, 2, 3, 4, 5], holidays: [{ date: "2026-12-25", name: "Christmas" }] };
  assert.equal(W.countLeave("annual", ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28"], "", cfg), 2);
  assert.equal(W.countLeave("maternity", ["2026-12-24", "2026-12-25", "2026-12-26"], "", cfg), 3);
  assert.equal(W.countLeave("annual", ["2026-12-24"], "am", cfg), 0.5);
  assert.equal(W.countLeave("annual", ["2026-12-26"], "am", cfg), 0);
});
test("the work day rolls over at 5am Malaysia time", () => {
  assert.equal(W.workDay(Date.parse("2026-12-19T17:30:00Z")), "2026-12-19"); // 1:30am on the 20th
  assert.equal(W.workDay(Date.parse("2026-12-19T21:30:00Z")), "2026-12-20"); // 5:30am on the 20th
  assert.equal(W.calendarDay(Date.parse("2026-12-19T17:30:00Z")), "2026-12-20");
  assert.equal(W.localToTs("2026-12-20", "10:00"), Date.parse("2026-12-20T02:00:00Z"));
});
test("network keys: IPv6 to its /64, IPv4 as is", () => {
  assert.equal(W.netKey("2001:f40:935:e2d9:1234:5678:9abc:def0"), "2001:f40:935:e2d9::/64");
  assert.equal(W.netKey("2001:0f40:0935:e2d9::1"), "2001:f40:935:e2d9::/64");
  assert.equal(W.netKey("202.184.157.32"), "202.184.157.32");
  assert.equal(W.netKey("::ffff:202.184.157.32"), "202.184.157.32");
  assert.equal(W.netKey("garbage"), "");
});
test("reception codes are 6 digits, repeatable, and change between steps", async () => {
  const a = await W.kioskCodeAt("k", 1000), b = await W.kioskCodeAt("k", 1000), c = await W.kioskCodeAt("k", 1001);
  assert.match(a, /^\d{6}$/); assert.equal(a, b); assert.notEqual(a, c);
});
test("retention dates", () => {
  assert.equal(W.privShift("2026-12-20", 7 * 12), "2019-12-20");
  assert.equal(W.privShift("2026-12-20", 12), "2025-12-20");
});
test("month days", () => {
  assert.equal(W.monthDays("2027-02").length, 28);
  assert.equal(W.monthDays("2028-02").length, 29);
  assert.equal(W.monthDays("2026-12")[30], "2026-12-31");
});
test("payslip figures are cleaned to numbers with 2 decimals", () => {
  const d = W.payClean({ basic: "10,000.00", net: "9758.349", notes: "x<y" });
  assert.equal(d.basic, 10000); assert.equal(d.net, 9758.35); assert.equal(d.notes, "xy");
});

test("notification settings: turned-off kinds aren't sent, closures always are, Malay text when chosen", () => {
  const msg = { title: "Leave approved", body: "Annual leave", url: "/#requests", tag: "lv-1", kind: "leave", ms: { title: "Cuti diluluskan", body: "Cuti tahunan" } };
  assert.equal(W.pushFor(W.prefClean({ mute: ["leave"] }), msg), null);
  assert.deepEqual(W.pushFor(W.prefClean({}), msg), { title: "Leave approved", body: "Annual leave", url: "/#requests", tag: "lv-1" });
  assert.equal(W.pushFor(W.prefClean({ lang: "ms" }), msg).title, "Cuti diluluskan");
  const closed = { title: "The clinic is closed today", body: "x", ms: { title: "Klinik tutup hari ini" } };
  assert.equal(W.pushFor(W.prefClean({ lang: "ms", mute: ["leave", "payslip", "shift"] }), closed).title, "Klinik tutup hari ini");
  assert.deepEqual(W.prefClean({ lang: "fr", mute: '["shift","bogus","shift"]' }), { lang: "en", mute: ["shift"] });
  assert.deepEqual(W.prefClean(null), { lang: "en", mute: [] });
});
test("Malay dates are written out without relying on the runtime's locales", () => {
  assert.equal(W.msDay("2026-12-21"), "Isn 21 Dis");
  assert.equal(W.msDay("2026-12-25", true), "Jumaat 25 Disember");
  assert.equal(W.msMonth("2026-08"), "Ogos 2026");
  assert.equal(W.pushDatesMs(["2026-12-23", "2026-12-21"]), "Isn 21 Dis \u2013 Rab 23 Dis");
});

test("past leave kept with count_all counts its Sunday; normal leave skips weekends and holidays", () => {
  const cfg = { workdays: [1, 2, 3, 4, 5], holidays: [{ date: "2026-08-31", name: "National Day" }] };
  assert.equal(W.countLeave("sick", ["2026-07-05"], "", cfg), 0);
  assert.equal(W.countLeave("sick", ["2026-07-05"], "", cfg, 1), 1);
  assert.equal(W.countLeave("annual", ["2026-08-30", "2026-08-31", "2026-09-01"], "", cfg), 1);
  assert.equal(W.countLeave("annual", ["2026-08-30", "2026-08-31", "2026-09-01"], "", cfg, 1), 3);
  assert.equal(W.countLeave("annual", ["2026-07-05"], "am", cfg, 1), 0.5);
});

// fingerprint (passkey): a phone's key, as sent at setup, is read correctly, and its signatures check out
const toDer = (raw) => { const int = (b) => { let i = 0; while (i < b.length - 1 && b[i] === 0) i++; b = b.slice(i); if (b[0] & 128) b = Uint8Array.of(0, ...b); return [2, b.length, ...b]; }; const body = [...int(raw.slice(0, 32)), ...int(raw.slice(32))]; return Uint8Array.from([48, body.length, ...body]); };
test("fingerprint key from setup is read and a clock-in signature verifies; a changed one fails", async () => {
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = await crypto.subtle.exportKey("jwk", kp.publicKey);
  const x = W.pkBytes(pub.x), y = W.pkBytes(pub.y);
  const cose = Uint8Array.from([0xa5, 0x01, 0x02, 0x03, 0x26, 0x20, 0x01, 0x21, 0x58, 32, ...x, 0x22, 0x58, 32, ...y]);
  const rp = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("staff.klinikalbaghdadi.com")));
  const credId = crypto.getRandomValues(new Uint8Array(16));
  const regAd = Uint8Array.from([...rp, 0x45, 0, 0, 0, 0, ...new Uint8Array(16), 0, 16, ...credId, ...cose]);
  const ao = Uint8Array.from([0xa3, 0x63, ...new TextEncoder().encode("fmt"), 0x64, ...new TextEncoder().encode("none"), 0x67, ...new TextEncoder().encode("attStmt"), 0xa0, 0x68, ...new TextEncoder().encode("authData"), 0x59, regAd.length >> 8, regAd.length & 255, ...regAd]);
  const parsed = W.pkAuthData(W.pkCbor(ao)[0].get("authData"));
  assert.equal(W.pkB64(parsed.credId), W.pkB64(credId));
  const { alg, jwk } = W.pkCoseJwk(parsed.cose);
  assert.equal(alg, -7); assert.equal(jwk.x, pub.x); assert.equal(jwk.y, pub.y);
  const chal = "abc123";
  const cd = new TextEncoder().encode(JSON.stringify({ type: "webauthn.get", challenge: chal, origin: "https://staff.klinikalbaghdadi.com" }));
  assert.ok(W.pkClientData(cd, "webauthn.get", chal, "https://staff.klinikalbaghdadi.com"));
  assert.ok(!W.pkClientData(cd, "webauthn.get", "other", "https://staff.klinikalbaghdadi.com"));
  assert.ok(!W.pkClientData(cd, "webauthn.get", chal, "https://evil.example"));
  const ad = Uint8Array.from([...rp, 0x05, 0, 0, 0, 1]);
  const data = Uint8Array.from([...ad, ...new Uint8Array(await crypto.subtle.digest("SHA-256", cd))]);
  const raw = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, kp.privateKey, data));
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  assert.ok(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, W.pkDerToRaw(toDer(raw)), data));
  data[40] ^= 1;
  assert.ok(!await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, W.pkDerToRaw(toDer(raw)), data));
  assert.deepEqual(W.fpStaff({ fp_staff: "[3]" }), [3]); assert.deepEqual(W.fpStaff({}), []);
  assert.deepEqual(W.demoStaff({ demo_staff: "[3]" }), [3]); assert.deepEqual(W.demoStaff({ demo_staff: "bad" }), []);
});
