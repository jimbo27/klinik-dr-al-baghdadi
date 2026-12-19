/* ---------- roster (manager) ---------- */
let RO={from:'',d:null,busy:false,ed:null};
async function loadRoster(){if(RO.busy)return;RO.busy=true;const want=RO.from;const r=await call('/api/admin/roster/week?from='+(want||TODAY)).catch(()=>({error:'No connection. Try again.'}));RO.busy=false;if(want!==RO.from)return loadRoster();RO.d=r;if(!r.error)RO.from=r.from;if(S.view==='roster')draw(1)}
function vRoster(){
  if(!S.admin)return mgrOnly('Roster');
  const d=RO.d;if(!d||d.error&&!RO.busy&&!d.days){if(!d)loadRoster();return `<h1 class="h1">Roster</h1><div class="card mt16"><p class="${d&&d.error?'msg':'empty'}">${esc(d&&d.error||'Loading…')}</p></div>`}
  const f=pd(d.from),t=pd(d.to),lab=f.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' – '+t.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  let h=`<h1 class="h1">Roster</h1><p class="sub">Each person's usual week, with changes for single days, such as a Saturday screening or a swap. Late, absent and payroll follow it. Tap a shift to change it.</p>
<div class="btns"><button class="btn" data-act="roclose">Close the clinic for a day</button></div>
<div class="ctb mt16"><button class="ib" data-act="roweek" data-n="-7" aria-label="Previous week">${ic('l')}</button><h2>${esc(lab)}</h2><button class="ib" data-act="roweek" data-n="7" aria-label="Next week">${ic('r')}</button></div>`;
  h+=d.days.map(day=>{const dt=pd(day),hl=(d.holidays||[]).find(v=>v.day===day);return `<div class="card rod${day===d.today?' today':''}${hl&&hl.closed?' closed':''}"><h3 class="h18">${esc(dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'}))}${day===d.today?' <span class="st approved">Today</span>':''}</h3>${hl?`<p class="rohl">${esc(hl.name)}${hl.closed?` <button class="lnk" data-act="roopen" data-d="${day}">Open after all</button>`:''}</p>`:''}${d.staff.map(s=>{const x=s.days.find(v=>v.day===day);const off=x.off||x.leave&&!x.leave.half;return `<button class="ror${off?' off':''}${x.src==='day'?' chg':''}" data-act="roed" data-s="${s.id}" data-d="${day}"><span>${esc(tc(s.name))}</span><b>${esc(shText(x))}${x.leave&&x.leave.half?' · half-day leave':''}</b>${x.note&&x.src==='day'?`<small>${esc(x.note)}</small>`:''}</button>`}).join('')}</div>`}).join('');
  h+=`<p class="hint2">Highlighted shifts are changes for that day only. Public holidays and approved leave are filled in automatically.</p>`;
  return h;
}
function roCloseSheet(){
  const tm=add(TODAY,1);
  openSheet(`<div class="sh"><h2>Close the clinic</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">Everyone is off that day. Nobody is counted late or absent, leave on that day isn't taken from balances, and payroll has one working day less. Staff get a notification.</p>
<label class="lbl f" for="rcD">Date</label><input class="fi" type="date" id="rcD" value="${esc(TODAY)}" min="${esc(add(TODAY,-60))}">
<div class="pa2"><button class="btn" type="button" data-act="rcpick" data-d="${esc(TODAY)}">Today</button><button class="btn" type="button" data-act="rcpick" data-d="${esc(tm)}">Tomorrow</button></div>
<label class="lbl" for="rcR">Reason (staff see this)</label><input class="fi" id="rcR" maxlength="50" placeholder="e.g. Flood, power cut, doctor unwell">
<p class="msg" id="rcM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="rcgo">Close the clinic</button></div>`);
}
async function roClose(b){const day=$('rcD').value;if(!okd(day)){$('rcM').textContent='Choose a date.';return}b.disabled=true;const v=await call('/api/admin/roster/close',{day,reason:$('rcR').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('rcM').textContent=v.error;return}closeSheet();flash(`Clinic closed on ${fdw(day)}. Staff have been told.`);RO.from=day;RO.d=null;loadRoster();load(true);AT.today=null}
function roEdit(sid,day){
  const s=RO.d.staff.find(v=>v.id===sid),x=s.days.find(v=>v.day===day),dn=pd(day).toLocaleDateString('en-GB',{weekday:'long'});RO.ed={sid,day};
  const st=x.off?(s.week[pd(day).getDay()]||[RO.d.clinic.open,RO.d.clinic.close])[0]:x.start,en=x.off?(s.week[pd(day).getDay()]||[RO.d.clinic.open,RO.d.clinic.close])[1]:x.end;
  openSheet(`<div class="sh"><h2>${esc(tc(s.name))}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">${esc(pd(day).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}))}. Now: <b>${esc(shText(x))}</b>${x.src==='day'?' (changed for this day)':x.src==='holiday'?' (public holiday)':' (usual week)'}.</p>
${x.leave?`<p class="note">${ic('info',18)}<span>Approved ${esc(tn(x.leave.type).toLowerCase())}${x.leave.half?' (half day)':''} on this day.</span></p>`:''}
<div class="two"><div><label class="lbl f" for="roS">Start</label><input class="fi" type="time" id="roS" value="${esc(st)}"></div><div><label class="lbl f" for="roE">End</label><input class="fi" type="time" id="roE" value="${esc(en)}"></div></div>
<label class="lbl" for="roN">Note (for this day only)</label><input class="fi" id="roN" maxlength="80" value="${esc(x.src==='day'?x.note||'':'')}" placeholder="e.g. MILDEF screening, swap with Qaseh">
<p class="msg" id="roM" role="status"></p>
<div class="pa2"><button class="btn p" data-act="roset" data-m="day">Save for this day</button><button class="btn" data-act="roset" data-m="week">Every ${esc(dn)}</button><button class="btn" data-act="roset" data-m="off">Day off this day</button>${x.src==='day'?`<button class="btn" data-act="roset" data-m="reset">Back to usual</button>`:''}</div>
<p class="hint2">"Every ${esc(dn)}" changes their usual week from this date on. They get a notification for changes in the next two weeks.</p>`);
}
async function roSet(m,b){
  const e=RO.ed,body={staff_id:e.sid,day:e.day,start:$('roS').value,end:$('roE').value,note:$('roN').value.trim(),off:m==='off',mode:m==='week'?'week':m==='reset'?'reset':'day'};
  if(m==='week'&&b&&!b.dataset.armed){b.dataset.armed='1';b.textContent='Tap again: change every week';return}
  b.disabled=true;const v=await call('/api/admin/roster/set',body).catch(()=>({error:'No connection.'}));b.disabled=false;
  if(v.error){$('roM').textContent=v.error;return}closeSheet();flash(m==='week'?'Usual week changed.':m==='reset'?'Back to the usual shift.':'Shift changed for that day.');loadRoster();AT.today=null;
}

