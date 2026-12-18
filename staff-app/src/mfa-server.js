// src/admin-mfa.js
var MFA_MIN = 10;
async function sendClinicMail(env, subject, lines) {
  const from = "noreply@klinikalbaghdadi.com";
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: ${subject}`,
    `Date: ${mailDate(Date.now())}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    ...lines,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
}
__name(sendClinicMail, "sendClinicMail");
function withCookies(res, cookies) {
  for (const c of cookies) res.headers.append("Set-Cookie", c);
  return res;
}
__name(withCookies, "withCookies");
async function handleAdminLogin2({ request, env, settings, path, method, body, ip, url }) {
  if (method !== "POST") return fail("Not found", 404);
  const now = Date.now();
  const limits = [["aip:" + ip, 5, 15 * MIN], ["admin", 30, HOUR]];
  if (path === "login") {
    if (await anyLimited(env, limits)) return fail("Terlalu banyak cubaan. Cuba lagi kemudian.", 429);
    if (!settings.admin_hash) return fail("Admin belum ditetapkan.", 409);
    if (!await verifySecret(String(body.password || ""), settings.admin_salt, settings.admin_hash)) {
      await recordFailures(env, limits);
      return fail("Kata laluan salah.", 401);
    }
    if (!env.MAIL || !env.RESET_TO) {
      await clearAttempts(env, "aip:" + ip);
      await audit(env, "admin", "log masuk", "IP " + ip);
      return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, settings.admin_ver || "1") });
    }
    const sendLimits = [["mfs:" + ip, 6, HOUR], ["mfs", 20, DAY]];
    if (await anyLimited(env, sendLimits)) return fail("Terlalu banyak kod dihantar. Cuba lagi kemudian.", 429);
    await recordFailures(env, sendLimits);
    const nonce = randomHex(16);
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
    await saveSetting(env, "mfa_hash", await sha256Hex(nonce + ":" + code));
    await saveSetting(env, "mfa_exp", String(now + MFA_MIN * MIN));
    await saveSetting(env, "mfa_tries", "0");
    const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
    try {
      await sendClinicMail(env, `Kod log masuk admin: ${code}`, [
        `Kod log masuk admin anda: ${code}`,
        "",
        `Masukkan kod ini dalam ${MFA_MIN} minit untuk log masuk ke ${url.host}/admin.`,
        `Diminta pada ${when} (waktu Malaysia), dari IP ${ip}.`,
        "",
        "Jika bukan anda, kata laluan admin mungkin telah diketahui orang lain. Tukar kata laluan segera melalui \"Lupa kata laluan?\" di halaman log masuk admin.",
        "",
        `Your admin sign-in code is ${code}. It expires in ${MFA_MIN} minutes.`
      ]);
    } catch (err) {
      console.error("mfa mail", err && err.stack || err);
      await saveSetting(env, "mfa_exp", "0");
      return fail("Kod tidak dapat dihantar ke emel. Cuba lagi kemudian.", 502);
    }
    await audit(env, "admin", "kata laluan betul, kod dihantar", "IP " + ip);
    const pending = await makeToken(settings, { r: "p", n: nonce, exp: now + MFA_MIN * MIN });
    return json({ ok: true, step: "code", mail: String(env.RESET_TO).replace(/^(.{4}).*(@.*)$/, "$1\u2026$2") }, 200, {
      "Set-Cookie": cookie("sa_p", pending, MFA_MIN * 60)
    });
  }
  if (path === "login-code") {
    if (await anyLimited(env, limits)) return fail("Terlalu banyak cubaan. Cuba lagi kemudian.", 429);
    const token = await readToken(settings, getCookie(request, "sa_p"));
    if (!token || token.r !== "p") return fail("Sesi log masuk tamat. Masukkan kata laluan semula.", 401);
    const tries = parseInt(settings.mfa_tries || "0", 10) || 0;
    const code = String(body.code || "").replace(/\D/g, "");
    const ok = tries < 5 && Number(settings.mfa_exp || 0) > now && settings.mfa_hash && code.length === 6 &&
      safeEqual(await sha256Hex(token.n + ":" + code), settings.mfa_hash);
    if (!ok) {
      await saveSetting(env, "mfa_tries", String(tries + 1));
      await recordFailures(env, limits);
      if (tries + 1 >= 5) {
        await saveSetting(env, "mfa_exp", "0");
        return fail("Terlalu banyak kod salah. Log masuk semula untuk kod baharu.", 401);
      }
      return fail("Kod salah atau sudah tamat tempoh.", 401);
    }
    await saveSetting(env, "mfa_exp", "0");
    await saveSetting(env, "mfa_hash", "");
    await clearAttempts(env, "aip:" + ip);
    await audit(env, "admin", "log masuk (2 langkah)", "IP " + ip);
    return withCookies(json({ ok: true }), [await adminCookie(settings, settings.admin_ver || "1"), cookie("sa_p", "", 0)]);
  }
  return fail("Not found", 404);
}
__name(handleAdminLogin2, "handleAdminLogin2");

