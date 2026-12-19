# attendance security patches (clinic Wi-Fi, shared phone, flags); exec'd by build2.py with s in scope
def P(a, c, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a))
    s = s.replace(a, c)

P('      geofence: settings.geofence === "1",\n      radius: +settings.radius_m\n    });',
  '      geofence: settings.geofence === "1",\n      radius: +settings.radius_m,\n      ...await secOnsite(env, ip)\n    });')
P('    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk });',
  '    const sec = await secAfterPunch(env, staff, res.meta.last_row_id, { ip, ua: request.headers.get("User-Agent"), device, deviceOk, type, now, day: today, dist, origin: new URL(request.url).origin, code: body.code, settings });\n'
  '    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags });')
P('    if (p.device_ok === 0)\n      flags.add("peranti");',
  '    if (p.device_ok === 0)\n      flags.add("peranti");\n    if (p.flags)\n      for (const f of String(p.flags).split(","))\n        if (f) flags.add(f.split(":")[0]);')
P('"SELECT staff_id, type, ts, day, voided, device_ok, source FROM punches WHERE day LIKE ? ORDER BY ts"',
  '"SELECT staff_id, type, ts, day, voided, device_ok, source, flags FROM punches WHERE day LIKE ? ORDER BY ts"')
P('        ip: p.ip\n      }))', '        ip: p.ip,\n        flags: p.flags || "",\n        reviewed: p.reviewed || 0\n      }))')
P('o.device_ok===0&&d("Peranti lain","warn")',
  'o.device_ok===0&&d("Peranti lain","warn"),...String(o.flags||"").split(",").filter(f=>f&&f!=="phone").map(f=>d({wifi:"Bukan Wi-Fi klinik",shared:"Telefon staff lain"}[f.split(":")[0]]||f,"bad"))')
P('i.flags.includes("peranti")&&d("Peranti lain","warn")',
  'i.flags.includes("peranti")&&d("Peranti lain","warn"),i.flags.includes("wifi")&&d("Bukan Wi-Fi klinik","bad"),i.flags.includes("shared")&&d("Telefon staff lain","bad")')
P('.pill.warn{background:var(--orange-50);color:#a6501c}', '.pill.warn{background:var(--orange-50);color:#a6501c}.pill.bad{background:#fbe4e8;color:#a8324a}')

# sessions: admin 30 days (no emailed code); staff 1 year until they log out
P('var SESSION_HOURS = 12;', 'var SESSION_HOURS = 720;')
P('var SESSION_DAYS = 60;', 'var SESSION_DAYS = 365;')
P('    return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff2) });', '    return await staffLoginDone(env, settings, staff2, ip, request);')

# activity log: record staff log-outs
P('  if (path === "logout" && method === "POST")\n    return json({ ok: true }, 200, { "Set-Cookie": cookie("sa_s", "", 0) });',
  '  if (path === "logout" && method === "POST") {\n    const who = await currentStaff(request, env, settings);\n    if (who) await audit(env, who.code, "log keluar", "IP " + ip);\n    return json({ ok: true }, 200, { "Set-Cookie": cookie("sa_s", "", 0) });\n  }')

# nightly backup (cron) and /admin opens the new app
P('var worker_default = {\n  async fetch(request, env) {', 'var worker_default = {\n  async scheduled(event, env, ctx) {\n    if (event.cron === "30 14 * * *") ctx.waitUntil(clockoutReminder(env).catch((e) => (console.error("remind", e && e.stack || e), recordError(env, null, e, "scheduled remind"))));\n    else if (event.cron === "7 1 1 * *") ctx.waitUntil(scheduledMonthlyReport(env).catch((e) => (console.error("report", e && e.stack || e), recordError(env, null, e, "scheduled report"))));\n    else ctx.waitUntil(nightlyBackup(env).catch((e) => (console.error("backup", e && e.stack || e), recordError(env, null, e, "scheduled backup"))));\n  },\n  async fetch(request, env) {')
P('  "/admin": ["admin.html", "text/html; charset=utf-8"],', '  "/admin": ["index.html", "text/html; charset=utf-8"],\n  "/admin/old": ["admin.html", "text/html; charset=utf-8"],')

# roster: late, absent and days off follow each day's shift
P('''    const { results: punches } = await env.DB.prepare("SELECT * FROM punches WHERE day = ? ORDER BY ts").bind(day).all();
    const rows = staff.map((s) => {
      const sum = summariseDay(punches.filter((p) => p.staff_id === s.id), day, s.shift_start, settings.grace_min);''', '''    const { results: punches } = await env.DB.prepare("SELECT * FROM punches WHERE day = ? ORDER BY ts").bind(day).all();
    const RS = await rosterLoad(env, settings, day, day);
    const rows = staff.map((s) => {
      const sh = RS.shift(s.id, day);
      const sum = summariseDay(punches.filter((p) => p.staff_id === s.id), day, sh.lateFrom, settings.grace_min);''')
P('''        shift_start: s.shift_start,
        ...sum,
        status: sum.open ? "in" : sum.firstIn ? "out" : "absent",''', '''        shift_start: sh.off ? null : sh.start,
        shift: sh,
        ...sum,
        status: sum.open ? "in" : sum.firstIn ? "out" : sh.leave && !sh.leave.half ? "leave" : sh.off ? "off" : "absent",''')
P('''    ).bind(month + "%").all();
    const rows = [];
    for (const s of staff) {''', '''    ).bind(month + "%").all();
    const RS = await rosterLoad(env, settings, month + "-01", month + "-31");
    const rows = [];
    for (const s of staff) {''')
P('''        const sum = summariseDay(days[day], day, s.shift_start, settings.grace_min);
        const forgotOut''', '''        const sum = summariseDay(days[day], day, RS.shift(s.id, day).lateFrom, settings.grace_min);
        const forgotOut''')
P('''    const days = byDay(results);
    let monthMs = 0, daysPresent = 0, lates = 0;
    for (const day in days) {
      const s = summariseDay(days[day], day, staff.shift_start, settings.grace_min);''', '''    const days = byDay(results);
    const RS = await rosterLoad(env, settings, month + "-01", month + "-31");
    let monthMs = 0, daysPresent = 0, lates = 0;
    for (const day in days) {
      const s = summariseDay(days[day], day, RS.shift(staff.id, day).lateFrom, settings.grace_min);''')
P('''      shift_start: staff.shift_start,
      status: last''', '''      shift_start: (() => { const t = RS.shift(staff.id, today); return t.off ? null : t.start; })(),
      shift: RS.shift(staff.id, today),
      shifts: await rosterMine(env, settings, staff),
      status: last''')

P('    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags });', '    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags, via: sec.via });')
P('  "/admin/old": ["admin.html", "text/html; charset=utf-8"],', '  "/admin/old": ["admin.html", "text/html; charset=utf-8"],\n  "/kiosk": ["index.html", "text/html; charset=utf-8"],')

P('      ...await secOnsite(env, ip)\n    });', '      ...await secOnsite(env, ip),\n      kiosk: !!settings.kiosk_key\n    });')

# manager password: pepper kept as a Worker secret
P('    if (!await verifySecret(String(body.password || ""), settings.admin_salt, settings.admin_hash)) {', '    if (!await adminVerify(env, settings, body.password)) {')
P('    if (!await verifySecret(String(body.current || ""), settings.admin_salt, settings.admin_hash)) {', '    if (!await adminVerify(env, settings, body.current)) {')
P('    await saveSetting(env, "admin_hash", await hashSecret(password, salt));\n    await saveSetting(env, "admin_salt", salt);', '    await adminStore(env, password);')
P('    const res = await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES (\'admin_hash\', ?)").bind(await hashSecret(password, salt)).run();', '    const res = await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES (\'admin_hash\', ?)").bind(await hashSecret(await adminSecret(env, password), salt)).run();')
P('    await saveSetting(env, "admin_salt", salt);\n    await saveSetting(env, "admin_ver", "1");', '    await saveSetting(env, "admin_salt", salt);\n    await saveSetting(env, "admin_pep", env.ADMIN_PEPPER ? "1" : "0");\n    await saveSetting(env, "admin_ver", "1");')

P('    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags, via: sec.via });', '    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags, via: sec.via, on_leave: sec.on_leave });')

# record server errors
P('      console.error(err && err.stack || err);\n      return fail("Ralat pelayan. Cuba lagi.", 500);', '      console.error(err && err.stack || err);\n      await recordError(env, request, err);\n      return fail("Ralat pelayan. Cuba lagi.", 500);')
