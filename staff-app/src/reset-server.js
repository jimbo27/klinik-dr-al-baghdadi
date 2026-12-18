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
    if (!settings.admin_hash) return fail("Admin belum ditetapkan. Buka /admin untuk tetapkan kata laluan.", 409);
    if (!env.MAIL || !env.RESET_TO) return fail("Reset melalui emel belum disediakan. Hubungi pengurus sistem.", 503);
    const rules = [["rst:" + ip, 3, HOUR], ["rst", 6, DAY]];
    if (await anyLimited(env, rules)) return fail("Terlalu banyak permintaan reset. Cuba lagi kemudian.", 429);
    await recordFailures(env, rules);
    const token = randomHex(24);
    await saveSetting(env, "reset_hash", await sha256Hex(token));
    await saveSetting(env, "reset_exp", String(now + RESET_MIN * MIN));
    const link = `${url.origin}/admin/reset#t=${token}`;
    const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
    const from = "noreply@klinikalbaghdadi.com";
    const raw = [
      `From: Attendance Record Klinik <${from}>`,
      `To: <${env.RESET_TO}>`,
      "Subject: Reset kata laluan admin - Attendance Record",
      `Date: ${mailDate(now)}`,
      `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      `Seseorang meminta reset kata laluan admin untuk ${url.host} pada ${when} (waktu Malaysia), dari IP ${ip}.`,
      "",
      `Buka pautan ini dalam ${RESET_MIN} minit untuk tetapkan kata laluan baharu:`,
      link,
      "",
      "Pautan ini hanya boleh digunakan sekali. Jika bukan anda yang meminta, abaikan emel ini; kata laluan semasa tidak berubah.",
      ""
    ].join("\r\n");
    try {
      await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
    } catch (err) {
      console.error("reset mail", err && err.stack || err);
      await saveSetting(env, "reset_exp", "0");
      return fail("Emel tidak dapat dihantar. Cuba lagi kemudian.", 502);
    }
    await audit(env, "admin", "minta reset kata laluan", "IP " + ip);
    return json({ ok: true });
  }
  if (path === "reset") {
    const rules = [["rsf:" + ip, 10, HOUR]];
    if (await anyLimited(env, rules)) return fail("Terlalu banyak cubaan. Cuba lagi kemudian.", 429);
    const token = String(body.token || "");
    const valid = /^[a-f0-9]{48}$/.test(token) && settings.reset_hash && Number(settings.reset_exp || 0) > now &&
      safeEqual(await sha256Hex(token), settings.reset_hash);
    if (!valid) {
      await recordFailures(env, rules);
      return fail("Pautan reset tidak sah atau sudah tamat tempoh. Minta pautan baharu.", 401);
    }
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD) return fail(`Kata laluan mesti sekurang-kurangnya ${MIN_PASSWORD} aksara.`);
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

