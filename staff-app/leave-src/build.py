import json,time,sys
src=open('worker.original.js').read()
OLD='20261124004255'
NEW=time.strftime('%Y%m%d%H%M%S',time.gmtime())
s=src.replace(OLD,NEW)
# links in existing pages
a='<button class="btn ghost sm" id="menuBtn" type="button" hidden> Akaun </button>'
assert a in s
s=s.replace(a,'<a class="btn line sm" href="/leave">Cuti</a>'+a)
a='<button class="btn ghost sm" id="logoutBtn" type="button" hidden>'
assert s.count(a)==1
s=s.replace(a,'<a class="btn ghost sm" href="/leave#approvals"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg><span class="lbl">Cuti</span></a>'+a)
# assets
html=open('leave/leave.html').read().replace('__VERSION__',NEW)
assets='ASSETS["leave.html"] = %s;\nASSETS["leave.js"] = %s;\nASSETS["leave.css"] = %s;\n\n'%(json.dumps(html),json.dumps(open('leave/leave.js').read()),json.dumps(open('leave/leave.css').read()))
a='// src/shared/time.js'
assert s.count(a)==1
s=s.replace(a,assets+a)
a='// src/worker.js'
assert s.count(a)==1
s=s.replace(a,open('leave-server.js').read()+'\n'+a)
a='  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"]\n'
assert a in s
s=s.replace(a,'  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"],\n  "/leave": ["leave.html", "text/html; charset=utf-8"],\n  "/leave/": ["leave.html", "text/html; charset=utf-8"],\n  "/leave.js": ["leave.js", "text/javascript; charset=utf-8"],\n  "/leave.css": ["leave.css", "text/css; charset=utf-8"]\n')
a='  const ctx = { request, env, settings, method, url, body, ip };\n'
assert a in s
s=s.replace(a,a+'''  if (path.startsWith("/api/admin/leave/")) {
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
# --- admin password reset by email ---
s='import { EmailMessage } from "cloudflare:email";\n'+s
a2='<div id="authMsg" class="msg err" hidden></div></form></div>'
assert s.count(a2)==1
s=s.replace(a2,'<div id="authMsg" class="msg err" hidden></div></form><p class="login-foot"><a href="/admin/reset">Lupa kata laluan?</a></p></div>')
s=s.replace('ASSETS["leave.html"]','ASSETS["reset.html"] = %s;\nASSETS["reset.js"] = %s;\nASSETS["leave.html"]'%(json.dumps(open('reset/reset.html').read()),json.dumps(open('reset/reset.js').read())),1)
s=s.replace('// src/worker.js',open('reset-server.js').read()+'\n// src/worker.js',1)
a3='  "/leave.css": ["leave.css", "text/css; charset=utf-8"]\n'
assert a3 in s
s=s.replace(a3,'  "/leave.css": ["leave.css", "text/css; charset=utf-8"],\n  "/admin/reset": ["reset.html", "text/html; charset=utf-8"],\n  "/reset.js": ["reset.js", "text/javascript; charset=utf-8"]\n')
a4='  if (path.startsWith("/api/admin/leave/")) {'
assert a4 in s
s=s.replace(a4,'  if (path === "/api/admin/reset-request" || path === "/api/admin/reset")\n    return handleAdminReset({ ...ctx, path: path.slice("/api/admin/".length) });\n'+a4)
open('worker.js','w').write(s)
print('version',NEW,len(s))
