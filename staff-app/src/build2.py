import json,time
src=open('worker.original.js').read()
OLD='20261124004255'
NEW=time.strftime('%Y%m%d%H%M%S',time.gmtime())
s=src.replace(OLD,NEW)
s='import { EmailMessage } from "cloudflare:email";\n'+s
J=json.dumps
s=s.replace("style-src 'self';","style-src 'self'; font-src 'self';",1)
assert "font-src 'self'" in s
# admin page: forgot-password link + 2-step login redirect + link to staff app
a='<div id="authMsg" class="msg err" hidden></div></form></div>'
assert s.count(a)==1
s=s.replace(a,'<div id="authMsg" class="msg err" hidden></div></form><p class="login-foot"><a href="/admin/reset">Forgot password?</a></p></div>')
a='<button class="btn ghost sm" id="logoutBtn" type="button" hidden>'
assert s.count(a)==1
s=s.replace(a,'<a class="btn ghost sm" href="/#home"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg><span class="lbl">Leave &amp; staff app</span></a><a class="btn ghost sm" href="/#payroll"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v13H3zM3 10h18M7 15h4"/></svg><span class="lbl">Payslips</span></a>'+a)
a='r(S?"setup":"login",{password:t}).then(n=>{if(n.error)return l("authMsg",n.error);a("pw").value=a("pw2").value="",U()})'
assert s.count(a)==1
s=s.replace(a,'r(S?"setup":"login",{password:t}).then(n=>{if(n.error)return l("authMsg",n.error);if(n.step==="code"){a("pw").value="";location.href="/admin/verify";return}a("pw").value=a("pw2").value="",U()})')
# replace the staff page with the unified app
i=s.find('"index.html": \'');j=s.find('\', "admin.html"')
assert i>0 and j>i
s=s[:i]+'"index.html": '+J(open('app/index.html').read().replace('__VERSION__',NEW))+s[j+1:]
i=s.find('"app.js": \'');j=s.find('\\n\', "admin.js"')
assert i>0 and j>i
s=s[:i]+'"app.js": '+J(open('app/app.js').read())+s[j+3:]
mani={"name":"Staff · Klinik Dr. Al Baghdadi","short_name":"Staff Klinik","description":"Attendance and leave for Klinik Dr. Al Baghdadi staff","id":"/","start_url":"/#home","scope":"/","display":"standalone","orientation":"portrait","background_color":"#f3f7f6","theme_color":"#0d6b63","lang":"en","icons":[{"src":"/icon.svg","sizes":"any","type":"image/svg+xml","purpose":"any"},{"src":"/icon.svg","sizes":"any","type":"image/svg+xml","purpose":"maskable"},{"src":"https://klinikalbaghdadi.com/img/apple-touch-icon.png","sizes":"180x180","type":"image/png"}]}
i=s.find('"manifest.webmanifest": \'');j=s.find('}\' };',i)
assert i>0 and j>i
s=s[:i]+'"manifest.webmanifest": '+J(json.dumps(mani,ensure_ascii=False))+' };'+s[j+5:]
import base64
font=base64.b64encode(open('/home/claude/fonts/node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2','rb').read()).decode()
fontjs='ASSETS["archivo.woff2"] = Uint8Array.from(atob("%s"), (c) => c.charCodeAt(0));\n'%font
extra={'app.css':open('app/app.css').read(),'sw.js':open('app/sw.js').read(),'reset.html':open('reset/reset.html').read(),'reset.js':open('reset/reset.js').read(),'verify.html':open('verify/verify.html').read(),'verify.js':open('verify/verify.js').read()}
add=fontjs+''.join('ASSETS[%s] = %s;\n'%(J(k),J(v)) for k,v in extra.items())+'\n'
a='// src/shared/time.js'
assert s.count(a)==1
s=s.replace(a,add+a)
a='// src/worker.js'
assert s.count(a)==1
s=s.replace(a,open('leave-server.js').read()+'\n'+open('reset-server.js').read()+'\n'+open('sec-server.js').read()+'\n'+open('pay-server.js').read()+'\n'+open('otp-server.js').read()+'\n'+open('log-server.js').read()+'\n'+open('ops-server.js').read()+'\n'+open('docs-server.js').read()+'\n'+open('push-server.js').read()+'\n'+open('remind-server.js').read()+'\n'+open('payroll-server.js').read()+'\n'+open('roster-server.js').read()+'\n'+open('kiosk-server.js').read()+'\n'+open('privacy-server.js').read()+'\n'+open('pepper-server.js').read()+'\n'+open('errors-server.js').read()+'\n'+open('report-server.js').read()+'\n'+open('mfa-server.js').read()+'\n'+a)
a='  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"]\n'
assert a in s
s=s.replace(a,'''  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"],
  "/leave": ["index.html", "text/html; charset=utf-8"],
  "/leave/": ["index.html", "text/html; charset=utf-8"],
  "/app.css": ["app.css", "text/css; charset=utf-8"],
  "/sw.js": ["sw.js", "text/javascript; charset=utf-8"],
  "/admin/reset": ["reset.html", "text/html; charset=utf-8"],
  "/reset.js": ["reset.js", "text/javascript; charset=utf-8"],
  "/admin/verify": ["verify.html", "text/html; charset=utf-8"],
  "/verify.js": ["verify.js", "text/javascript; charset=utf-8"],
  "/fonts/archivo.woff2": ["archivo.woff2", "font/woff2", "public, max-age=31536000, immutable"]
''')
a='  const ctx = { request, env, settings, method, url, body, ip };\n'
assert a in s
s=s.replace(a,a+'''  if (path === "/api/admin/login" || path === "/api/admin/login-code")
    return handleAdminLogin2({ ...ctx, path: path.slice("/api/admin/".length) });
  if (path === "/api/admin/reset-request" || path === "/api/admin/reset")
    return handleAdminReset({ ...ctx, path: path.slice("/api/admin/".length) });
  await secEnsure(env);
  if (path === "/api/login-code" && method === "POST")
    return handleStaffCode(ctx);
  if (path.startsWith("/api/admin/privacy/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePrivacyAdmin({ ...ctx, path: path.slice("/api/admin/privacy/".length) });
  }
  if (path.startsWith("/api/privacy/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff && !await isAdmin(request, settings))
      return fail("Sila log masuk.", 401);
    return handlePrivacyStaff({ ...ctx, staff, path: path.slice("/api/privacy/".length) });
  }
  if (path.startsWith("/api/kiosk/"))
    return handleKiosk({ ...ctx, path: path.slice("/api/kiosk/".length) });
  if (path.startsWith("/api/admin/roster/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleRosterAdmin({ ...ctx, path: path.slice("/api/admin/roster/".length) });
  }
  if (path === "/api/admin/report/email" && method === "POST") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    if (!isMonth(body.month)) return fail("Choose a month.");
    const r = await sendMonthlyReport(env, settings, body.month);
    return r.error ? fail(r.error) : json(r);
  }
  if (path.startsWith("/api/push/"))
    return handlePush({ ...ctx, path: path.slice("/api/push/".length) });
  if (path.startsWith("/api/admin/ops/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleOpsAdmin({ ...ctx, path: path.slice("/api/admin/ops/".length) });
  }
  if (path === "/api/logout-all" && method === "POST") {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleOpsStaff({ ...ctx, staff });
  }
  if (path === "/api/admin/log" && method === "GET") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLogAdmin(ctx);
  }
  if (path.startsWith("/api/admin/pay/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePayAdmin({ ...ctx, path: path.slice("/api/admin/pay/".length) });
  }
  if (path.startsWith("/api/pay/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handlePayStaff({ ...ctx, staff, path: path.slice("/api/pay/".length) });
  }
  if (path.startsWith("/api/admin/sec/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleSecAdmin({ ...ctx, path: path.slice("/api/admin/sec/".length) });
  }
  if (path.startsWith("/api/admin/leave/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLeaveAdmin({ ...ctx, path: path.slice("/api/admin/leave/".length) });
  }
  if (path.startsWith("/api/leave/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleLeaveStaff({ ...ctx, staff, path: path.slice("/api/leave/".length) });
  }
''')
exec(open('sec_patch.py').read())
open('worker.js','w').write(s)
print('version',NEW,len(s))
