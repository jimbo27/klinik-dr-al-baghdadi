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
open('worker.js','w').write(s)
print('version',NEW,len(s))
