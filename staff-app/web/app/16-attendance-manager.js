/* ---------- attendance (manager) ---------- */
function armed(b,label,fn){if(b.dataset.armed){delete b.dataset.armed;fn();return}const t=b.textContent;b.dataset.armed='1';b.textContent=label;setTimeout(()=>{if(b.isConnected&&b.dataset.armed){delete b.dataset.armed;b.textContent=t}},4e3)}
let AT={day:'',today:null,from:'',to:'',who:'',recs:null,busy:false};
async function loadAtt2(){
  if(!AT.day)AT.day=WDAY();if(!AT.to){AT.to=WDAY();AT.from=add(WDAY(),-6)}
  const [t,r]=await Promise.all([call('/api/admin/today?day='+AT.day).catch(()=>null),call('/api/admin/punches?from='+AT.from+'&to='+AT.to+'&staff='+(AT.who||'')).catch(()=>null)]);
  AT.today=t&&!t.error?t:{rows:[],error:(t&&t.error)||'Couldn\'t load.'};AT.recs=r&&!r.error?r.rows:[];if(S.view==='attendance')draw(1);
}
const FLN={wifi:'Not on clinic Wi-Fi',shared:"Another staff member's phone",phone:'Not their usual phone',nofp:'Without the fingerprint check',peranti:'Not their usual phone',manual:'Manual record'};
function vAtt(){
  if(!S.admin)return mgrOnly('Attendance');
  if(!S.sec)loadSec();
  if(!AT.today){loadAtt2();return `<h1 class="h1">Attendance</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const t=AT.today,isT=AT.day===WDAY();
  const st=r=>r.status==='in'?(r.live?'On duty':'Clocked in'):r.status==='out'?'Clocked out':r.status==='leave'?'On leave':r.status==='off'?(r.shift&&r.shift.src==='holiday'?'Public holiday':'Day off'):'Not in';
  return `<h1 class="h1">Attendance</h1><div class="ctb mt16"><button class="ib" data-act="aday" data-d="${add(AT.day,-1)}" aria-label="Previous day">${ic('l')}</button><h2>${esc(isT?'Today, ':'')}${esc(fdw(AT.day))}</h2><button class="ib" data-act="aday" data-d="${add(AT.day,1)}" aria-label="Next day" ${AT.day>=WDAY()?'disabled':''}>${ic('r')}</button></div>
<div class="card">${(t.rows||[]).map(r=>{const fl=[...(r.flags||[])].filter((v,i,a)=>a.indexOf(v)===i&&!(v==='peranti'&&a.includes('phone')));return `<div class="ar"><div class="t"><b>${esc(tc(r.name))}</b><span class="mu">${esc(r.code)}${r.shift_start?' · shift '+esc(r.shift_start):''}</span></div><div class="av"><span class="st ${r.status==='in'?'approved':r.status==='out'||r.status==='off'||r.status==='leave'?'cancelled':'pending'}">${st(r)}</span><span>In <b>${r.firstIn?esc(hm(r.firstIn)):'—'}</b></span><span>Out <b>${r.open?'—':r.lastOut?esc(hm(r.lastOut)):'—'}</b></span><span>${r.firstIn?esc(hrs(r.ms+(r.open&&r.live?Math.max(0,(t.now||Date.now())-r.openSince):0))):''}</span>${r.late>0?`<em class="lt">Late ${esc(r.late)} min</em>`:''}${r.open&&!r.live?'<em class="lt">No clock-out</em>':''}${fl.map(f=>`<em class="${f==='manual'?'mn':'lt'}">${esc(FLN[f]||f)}</em>`).join('')}</div></div>`}).join('')||'<p class="empty">No active staff.</p>'}</div>
${missBlock(0)}<div class="sec"><h2 class="h2">Clock records</h2><button class="lnk" data-act="aman">+ Manual record</button></div>
<div class="card"><div class="two"><div><label class="lbl f" for="atF">From</label><input class="fi" type="date" id="atF" data-at="from" value="${esc(AT.from)}"></div><div><label class="lbl f" for="atT">To</label><input class="fi" type="date" id="atT" data-at="to" value="${esc(AT.to)}"></div></div>
<label class="lbl" for="atW">Staff</label><select class="fi" id="atW" data-at="who"><option value="">Everyone</option>${S.staff.map(p=>`<option value="${p.id}" ${String(AT.who)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>
<div class="btns mb0"><span class="mu">${(AT.recs||[]).length} records</span><button class="btn p" data-act="axlsx">${ic('dl',18)}Download Excel</button><button class="lnk" data-act="acsv">CSV</button></div></div>
<div class="card recl">${(AT.recs||[]).map(p=>{const fl=String(p.flags||'').split(',').filter(Boolean).map(f=>f.split(':')[0]).filter(f=>f!=='phone');return `<div class="rcd${p.voided?' vd':''}"><time>${esc(fd(p.day))}<br>${esc(hm(p.ts))}</time><div><b>${esc(tc(p.name))}</b> <span>${p.type==='in'?'Clocked in':'Clocked out'}</span><small>${p.dist!=null?esc(Math.round(p.dist))+' m from clinic':'No location'}${p.acc!=null?', GPS ±'+esc(Math.round(p.acc))+' m':''}${p.note?', '+esc(p.note):''}${p.voided?' · Cancelled: '+esc(p.void_note||''):''}</small>${p.source==='manual'?'<em class="mn">Manual</em>':''}${p.device_ok===0?'<em class="lt">Not their usual phone</em>':''}${fl.map(f=>`<em class="lt">${esc(FLN[f]||f)}</em>`).join('')}</div>${p.voided?'':`<button class="lnk" data-act="avoid" data-id="${p.id}">Cancel</button>`}</div>`}).join('')||'<p class="empty">No records in these dates.</p>'}</div>`;
}
function attManual(pre){
  pre=pre||{};MPT=pre.type||'in';MPFIX=pre.inTs?pre:null;
  openSheet(`<div class="sh"><h2>Manual record</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">For a staff member who forgot to clock in or out. It's marked "Manual" and kept in the activity log.</p>
<label class="lbl f" for="mpS">Staff</label><select class="fi" id="mpS">${S.staff.map(p=>`<option value="${p.id}" ${String(pre.staff)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>
<div class="seg2 mt12" role="group"><button type="button" data-act="mptype" data-v="in" aria-pressed="${MPT==='in'}" id="mpIn">Clock in</button><button type="button" data-act="mptype" data-v="out" aria-pressed="${MPT==='out'}" id="mpOut">Clock out</button></div>
<div class="two"><div><label class="lbl" for="mpD">Date</label><input class="fi" type="date" id="mpD" value="${esc(pre.day||TODAY)}" max="${esc(TODAY)}"></div><div><label class="lbl" for="mpT">Time</label><input class="fi" type="time" id="mpT"></div></div>
<p class="mu">${pre.inTs?`Clocked in at ${esc(hm(pre.inTs))}. Enter the time they left. A time after midnight is fine.`:"Times before 5am count for the previous day's shift."}</p>
<label class="lbl" for="mpN">Reason</label><input class="fi" id="mpN" maxlength="200" value="${esc(pre.note||'')}" placeholder="e.g. Forgot to clock out, confirmed by Dr Adnan">
<p class="msg" id="mpM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="amansave">Save record</button></div>`);
}
let MPT='in';
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=mptype]');if(!b)return;MPT=b.dataset.v;$('mpIn').setAttribute('aria-pressed',MPT==='in');$('mpOut').setAttribute('aria-pressed',MPT==='out')});
let MPFIX=null;
async function attManualSave(b){
  let day=$('mpD').value;const time=$('mpT').value;
  if(MPFIX&&MPT==='out'&&+$('mpS').value===+MPFIX.staff&&day===MPFIX.day&&/^\d\d:\d\d$/.test(time)){
    const ts=Date.parse(day+'T'+time+':00Z')-288e5;
    if(ts<MPFIX.inTs){if(+time.slice(0,2)<5)day=add(day,1);else{$('mpM').textContent=`That's before they clocked in at ${hm(MPFIX.inTs)}.`;return}}
  }
  b.disabled=true;const v=await call('/api/admin/punch',{staff_id:+$('mpS').value,type:MPT,day,time,note:$('mpN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('mpM').textContent=v.error;return}closeSheet();flash('Manual record saved.');MPT='in';AT.today=null;loadAtt2();loadSec()}
function attVoid(id){const p=(AT.recs||[]).find(v=>v.id===id);if(!p)return;openSheet(`<div class="sh"><h2>Cancel this record?</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">${esc(tc(p.name))}, ${p.type==='in'?'clock in':'clock out'} at ${esc(hm(p.ts))} on ${esc(fdw(p.day))}. It stays in the history, marked cancelled, and no longer counts toward hours.</p><label class="lbl f" for="vdN">Reason</label><input class="fi" id="vdN" maxlength="200" placeholder="e.g. Pressed twice by mistake"><p class="msg" id="vdM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="avoidsave" data-id="${id}">Cancel the record</button></div>`)}
async function attVoidSave(id,b){b.disabled=true;const v=await call('/api/admin/punch/'+id+'/void',{note:$('vdN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('vdM').textContent=v.error;return}closeSheet();flash('Record cancelled.');AT.today=null;loadAtt2()}

