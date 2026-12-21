/* ---------- attendance checks (manager) ---------- */
async function loadSec(){const v=await call('/api/admin/sec/state').catch(()=>null);if(v&&!v.error){S.sec=v;if(S.view==='home'||S.view==='wifi'||S.view==='attendance')draw(1)}}
const FLAGTXT={wifi:'Not on clinic Wi-Fi',shared:'Shared phone',phone:'Not usual phone',nofp:'No fingerprint'};
function flagWhy(f){return f.k==='shared'?'Done on '+(f.other?f.other+"'s":"another staff member's")+' phone':f.k==='wifi'?'Sent from a network that is not the clinic Wi-Fi':f.k==='phone'?'Not the phone this staff member normally uses':f.k==='nofp'?'Clocked without the fingerprint check (the phone check failed or was skipped)':f.k}
function flagRow(p){
  const d=new Date(p.ts+8*36e5),when=d.toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'})+', '+hm(p.ts);
  const wifi=p.flags.some(f=>f.k==='wifi');
  return `<div class="fl"><span class="flic">${ic('flag',18)}</span><div class="t"><b>${esc(p.name)}</b><span class="mu">Clock ${esc(p.type)}, ${esc(when)}${p.dist!=null?', '+esc(distTxt(p.dist))+' from clinic':''}</span><ul>${p.flags.map(f=>`<li>${esc(flagWhy(f))}${f.k==='wifi'&&p.net?` <span class="mu">(${esc(p.net)})</span>`:''}</li>`).join('')}</ul><div class="act">${wifi?`<button class="btn" data-act="strust" data-id="${p.id}">It's the clinic Wi-Fi</button>`:''}<button class="btn p" data-act="sreview" data-id="${p.id}">Checked, it's fine</button></div></div></div>`;
}
async function loadStale(){const v=await call('/api/admin/pay/stale').catch(()=>null);S.stale=v&&v.stale||[];if(S.view==='home'||S.view==='payroll')draw(1)}
function clashBlock(){
  const c=S.sec&&S.sec.clash||[];if(!c.length)return '';
  return `<div class="sec"><h2 class="h2">Worked on a leave day (${c.length})</h2></div><div class="card"><p class="mu">These staff clocked in on a day of approved leave, so the day is still being taken from their leave balance.</p>${c.map(x=>`<div class="mo"><div class="t"><b>${esc(tc(x.name))}</b><span class="mu">${esc(fdw(x.day))} · ${esc(x.type_name)}</span></div><button class="btn sm" data-act="lvdrop" data-id="${esc(x.id)}" data-d="${esc(x.day)}">Give the day back</button></div>`).join('')}</div>`;
}
function bkLine(k){
  if(!k)return '';const l=k.last;
  if(!l)return `<p class="note">${ic('info',18)}<span>No nightly backup has run yet. The first one runs at about 3am.</span></p>`;
  const age=(Date.now()-l.at)/36e5,ok=age<36;
  return `<p class="${ok?'nw nwok':'note warnn'}">${ic(ok?'chk':'info',16)}<span>Last backup ${esc(fts(l.at))} at ${esc(hm(l.at))}: ${esc(l.kb)} KB${l.r2?', saved to file storage':''}${l.mailed?', emailed':''}.${ok?'':' That is more than a day ago. Something may be wrong.'}</span></p>`;
}
async function loadBk(){const v=await call('/api/admin/ops/backup-status').catch(()=>null);S.bk=v&&!v.error?v:null;if(S.view==='home')draw(1)}
function bkWarn(){const l=S.bk&&S.bk.last;if(!l||(Date.now()-l.at)/36e5<36)return '';return `<div class="card">${bkLine(S.bk)}<div class="btns mb0"><a class="lnk" href="#csettings">Clinic settings</a></div></div>`}
function staleBlock(){
  const st=S.stale||[];if(!st.length)return '';
  return `<div class="sec"><h2 class="h2">Payslips to update</h2><a class="lnk" href="#payprep">Prepare payroll</a></div><div class="card stl"><p class="mu">Something changed after these were published (leave, roster, a closure or attendance), so they no longer match the calendar.</p>${st.map(x=>`<div class="mo"><div class="t"><b>${esc(tc(x.name))} · ${esc(monthName(x.month))}</b><span class="mu">${esc(x.stale.map(k=>`${k.name} ${k.then} → ${k.now}`).join(', '))}</span></div><button class="btn sm" data-act="stfix" data-m="${esc(x.month)}">Fix</button></div>`).join('')}</div>`;
}
function missRow(r){return `<div class="mo"><div class="t"><b>${esc(tc(r.name))}</b><span class="mu">${esc(fdw(r.day))} · clocked in ${esc(hm(r.in_ts))}, no clock-out</span></div><button class="btn sm" data-act="mofix" data-s="${r.staff_id}" data-d="${esc(r.day)}" data-i="${r.in_ts}">Add clock-out</button></div>`}
function missBlock(max){
  const m=S.sec&&S.sec.missing||[];if(!m.length)return '';
  return `<div class="sec"><h2 class="h2">Missed clock-outs (${m.length})</h2>${max?'<a class="lnk" href="#attendance">See all</a>':''}</div><div class="card"><p class="mu">These days have a clock-in but no clock-out, so their hours don't count. Add the time they left.</p>${m.slice(0,max||99).map(missRow).join('')}${max&&m.length>max?`<p class="mu">${m.length-max} more in Attendance.</p>`:''}</div>`;
}
function flagBlock(){
  const f=S.sec&&S.sec.flagged||[];if(!f.length)return '';
  return `<div class="sec"><h2 class="h2">Clock-ins to check (${f.length})</h2><a class="lnk" href="#attendance">All records</a></div><div class="card flags">${f.slice(0,6).map(flagRow).join('')}${f.length>6?`<p class="mu">${f.length-6} more in the attendance admin.</p>`:''}</div>`;
}
function vWifi(){
  if(!S.admin)return needStaff('Clinic Wi-Fi');
  const v=S.sec;if(!v)return `<h1 class="h1">Clinic Wi-Fi</h1><div class="card mt16"><p class="empty">Loading…</p></div>`;
  const here=v.nets.find(n=>n.net===v.here);
  return `<h1 class="h1">Clinic Wi-Fi</h1><p class="sub">Clock-ins are checked against these networks. A fake-GPS app can't change which network a phone is on, so a clock-in from anywhere else is flagged red and emailed to you.</p>
<div class="card mt16 nethere"><p class="lbl f">The network you're on now</p><p class="addr">${esc(v.here||'Unknown')}</p>${here?`<p class="nw nwok">${ic('wifi',16)}Saved as ${esc(here.label||'clinic Wi-Fi')}</p>`:`<p class="mu">Not saved. Only add it if this phone or computer is on the clinic Wi-Fi right now.</p><label class="lbl f" for="w_label">Name</label><input class="fi" id="w_label" value="Clinic Wi-Fi" maxlength="40"><div class="btns mb0"><button class="btn p" data-act="shere">Add this network</button></div>`}</div>
<h2 class="h2">Saved networks</h2><div class="card">${v.nets.map(n=>`<div class="hol"><b>${esc(n.label||'Clinic Wi-Fi')}<span class="mu addr">${esc(n.net)}</span></b><span><button class="lnk" data-act="suntrust" data-id="${n.id}">Remove</button></span></div>`).join('')||'<p class="empty">None yet, so the Wi-Fi check is off.</p>'}</div>
${(v.suggest||[]).length?`<h2 class="h2">Maybe the clinic's new address</h2><div class="card">${v.suggest.map(g=>`<div class="mo"><div class="t"><b class="addr">${esc(g.net)}</b><span class="mu">${g.staff} staff, ${g.punches} clock-ins, all at the clinic by GPS. Last ${esc(fts(g.last))}.</span></div><button class="btn sm" data-act="strustn" data-net="${esc(g.net)}">Trust</button></div>`).join('')}<p class="hint2">Trust it if you're sure they were at the clinic. Their "not on the clinic Wi-Fi" flags from it are cleared.</p></div>`:''}
<p class="mu">Your internet provider may change the clinic's address now and then. When 2 or more staff clock in from a new network at the clinic on the same day, you get a notification and it shows above, ready to trust.</p>
<h2 class="h2">Reception screen</h2><div class="card"><p class="mu">A tablet or computer at reception shows a code that changes every 30 seconds. Staff who aren't on the clinic Wi-Fi type it when they clock in, so their clock-in isn't flagged. A photo of the code sent to someone at home stops working within a minute.</p>
${v.kiosk&&v.kiosk.here?`<p class="nw nwok">${ic('chk',16)}This device is a reception screen.</p><div class="btns mb0"><a class="btn p" href="/kiosk">Open the reception screen</a></div>`:`<ol class="mu steps2"><li>On the reception tablet or computer, open staff.klinikalbaghdadi.com/admin and log in as manager.</li><li>Open Menu, then Clinic Wi-Fi, and tap the button below.</li><li>You're logged out of manager on that device, and it shows the code. Leave it open.</li></ol><div class="btns mb0"><button class="btn p" data-act="kpair">Use this device as the reception screen</button></div>`}
<div class="btns mb0"><button class="lnk" data-act="kreset">Turn off all reception screens</button></div></div>`;
}

