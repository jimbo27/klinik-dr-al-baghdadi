// src/admin-reset.js
var RESET_MIN = 30;
var sha256Hex = /* @__PURE__ */ __name(async (s) => toHex(await crypto.subtle.digest("SHA-256", enc.encode(s))), "sha256Hex");
function mailDate(ts) {
  return new Date(ts).toUTCString().replace("GMT", "+0000");
}
__name(mailDate, "mailDate");
async function handleAdminReset({ env, settings, path, method, body, ip, url }) {
  if (method !== "POST") return fail("Not found", 404);
  const now = Date.now();
  if (path === "reset-request") {
    if (!settings.admin_hash) return fail("The admin account is not set up. Open /admin to set a password.", 409);
    if (!env.MAIL || !env.RESET_TO) return fail("Email reset is not set up.", 503);
    const rules = [["rst:" + ip, 3, HOUR], ["rst", 6, DAY]];
    if (await anyLimited(env, rules)) return fail("Too many reset requests. Try again later.", 429);
    await recordFailures(env, rules);
    const token = randomHex(24);
    await saveSetting(env, "reset_hash", await sha256Hex(token));
    await saveSetting(env, "reset_exp", String(now + RESET_MIN * MIN));
    const link = `${url.origin}/admin/reset#t=${token}`;
    const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
    const from = "noreply@klinikalbaghdadi.com";
    const raw = [
      `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
      `To: <${env.RESET_TO}>`,
      "Subject: Reset admin password - Klinik Dr. Al Baghdadi staff app",
      `Date: ${mailDate(now)}`,
      `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      `Someone asked to reset the admin password for ${url.host} at ${when} (Malaysia time), from IP ${ip}.`,
      "",
      `Open this link within ${RESET_MIN} minutes to set a new password:`,
      link,
      "",
      "The link works once. If this wasn't you, ignore this email; the current password stays the same.",
      ""
    ].join("\r\n");
    try {
      await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
    } catch (err) {
      console.error("reset mail", err && err.stack || err);
      await saveSetting(env, "reset_exp", "0");
      return fail("The email could not be sent. Try again later.", 502);
    }
    await audit(env, "admin", "minta reset kata laluan", "IP " + ip);
    return json({ ok: true });
  }
  if (path === "reset") {
    const rules = [["rsf:" + ip, 10, HOUR]];
    if (await anyLimited(env, rules)) return fail("Too many attempts. Try again later.", 429);
    const token = String(body.token || "");
    const valid = /^[a-f0-9]{48}$/.test(token) && settings.reset_hash && Number(settings.reset_exp || 0) > now &&
      safeEqual(await sha256Hex(token), settings.reset_hash);
    if (!valid) {
      await recordFailures(env, rules);
      return fail("This reset link is invalid or has expired. Request a new one.", 401);
    }
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD) return fail(`The password must be at least ${MIN_PASSWORD} characters.`);
    const salt = randomHex(16);
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "reset_exp", "0");
    await saveSetting(env, "reset_hash", "");
    await saveSetting(env, "admin_hash", await hashSecret(password, salt));
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_ver", ver);
    await clearAttempts(env, "aip:" + ip, "admin");
    await audit(env, "admin", "reset kata laluan admin (emel)", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, ver) });
  }
  return fail("Not found", 404);
}
__name(handleAdminReset, "handleAdminReset");

