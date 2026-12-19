// src/staff-otp.js — staff sign-in code sent to the staff member's own email (only when an email is set)
var OTP_MIN = 10;
var otpReady = false;
async function ensureOtp(env) {
  if (otpReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS staff_otp (staff_id INTEGER PRIMARY KEY, hash TEXT NOT NULL, exp INTEGER NOT NULL, tries INTEGER DEFAULT 0)").run();
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN email TEXT DEFAULT ''").run(); } catch (e) { }
  otpReady = true;
}
__name(ensureOtp, "ensureOtp");
var maskMail = /* @__PURE__ */ __name((m) => String(m).replace(/^(.{2})[^@]*(@.*)$/, "$1\u2026$2"), "maskMail");
async function staffEmailOf(env, id) {
  await ensureOtp(env);
  const r = await env.DB.prepare("SELECT email FROM leave_staff WHERE staff_id = ?").bind(id).first();
  const m = r && String(r.email || "").trim();
  return m && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m) ? m : "";
}
__name(staffEmailOf, "staffEmailOf");
// Called after a correct staff code + PIN. Without an email on file, signs in as before.
async function staffLoginDone(env, settings, staff, ip, request) {
  const email = await staffEmailOf(env, staff.id);
  if (!email) {
    await audit(env, staff.code, "log masuk", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff) });
  }
  const mailer = env.STAFF_MAIL;
  if (!mailer) return fail("Sign-in codes can't be emailed right now. Ask the clinic manager.", 503);
  const sendLimits = [["osd:" + staff.code, 6, HOUR], ["osi:" + ip, 12, HOUR]];
  if (await anyLimited(env, sendLimits)) return fail("Too many codes sent. Wait a while and try again.", 429);
  await recordFailures(env, sendLimits);
  const now = Date.now();
  const nonce = randomHex(16);
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
  await env.DB.prepare("INSERT INTO staff_otp (staff_id, hash, exp, tries) VALUES (?, ?, ?, 0) ON CONFLICT(staff_id) DO UPDATE SET hash = excluded.hash, exp = excluded.exp, tries = 0").bind(staff.id, await sha256Hex(nonce + ":" + code), now + OTP_MIN * MIN).run();
  const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
  const from = "noreply@klinikalbaghdadi.com";
  const host = new URL(request.url).host;
  const raw = [
    `From: Klinik Dr. Al Baghdadi Staff <${from}>`,
    `To: <${email}>`,
    `Subject: Your staff sign-in code: ${code}`,
    `Date: ${mailDate(now)}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    `Hi ${staff.name},`,
    "",
    `Your sign-in code for the staff app is ${code}`,
    "",
    `Enter it within ${OTP_MIN} minutes on ${host}. Requested at ${when} (Malaysia time).`,
    "",
    "If this wasn't you, someone knows your PIN. Tell the clinic manager so they can reset it.",
    ""
  ].join("\r\n");
  try {
    await mailer.send(new EmailMessage(from, email, raw));
  } catch (err) {
    console.error("staff otp mail", err && err.stack || err);
    await env.DB.prepare("DELETE FROM staff_otp WHERE staff_id = ?").bind(staff.id).run();
    return fail("The code couldn't be emailed to you. Ask the clinic manager to check your email address.", 502);
  }
  await audit(env, staff.code, "kod log masuk dihantar", maskMail(email));
  const pending = await makeToken(settings, { r: "sp", id: staff.id, v: staff.pin_ver, n: nonce, exp: now + OTP_MIN * MIN });
  return json({ ok: true, step: "code", mail: maskMail(email) }, 200, { "Set-Cookie": cookie("sa_sp", pending, OTP_MIN * 60) });
}
__name(staffLoginDone, "staffLoginDone");
async function handleStaffCode({ request, env, settings, body, ip }) {
  await ensureOtp(env);
  const token = await readToken(settings, getCookie(request, "sa_sp"));
  if (!token || token.r !== "sp") return fail("Your sign-in expired. Enter your staff code and PIN again.", 401);
  const staff = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(token.id).first();
  if (!staff || !staff.active || staff.pin_ver !== token.v) return fail("Your sign-in expired. Enter your staff code and PIN again.", 401);
  const row = await env.DB.prepare("SELECT * FROM staff_otp WHERE staff_id = ?").bind(staff.id).first();
  if (!row || row.exp < Date.now()) return fail("That code has expired. Enter your staff code and PIN again for a new one.", 401);
  if ((row.tries || 0) >= 5) return fail("Too many wrong codes. Enter your staff code and PIN again for a new one.", 429);
  const code = String(body.code || "").replace(/\D/g, "");
  if (code.length !== 6 || await sha256Hex(token.n + ":" + code) !== row.hash) {
    await env.DB.prepare("UPDATE staff_otp SET tries = tries + 1 WHERE staff_id = ?").bind(staff.id).run();
    return fail("That code isn't right. Check the latest email and try again.", 401);
  }
  await env.DB.prepare("DELETE FROM staff_otp WHERE staff_id = ?").bind(staff.id).run();
  await clearAttempts(env, "st:" + staff.code, "sd:" + staff.code);
  await audit(env, staff.code, "log masuk (kod e-mel)", "IP " + ip);
  const res = json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff) });
  res.headers.append("Set-Cookie", cookie("sa_sp", "", 0));
  return res;
}
__name(handleStaffCode, "handleStaffCode");

