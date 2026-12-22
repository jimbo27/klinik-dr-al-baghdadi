/* ---------- prepare payroll (manager) ---------- */
let PP2={month:'',d:null,busy:false,inp:{},rules:{},rg:{}};
function prDefMonth(){if(+TODAY.slice(8,10)>=20)return TODAY.slice(0,7);const m=pd(TODAY.slice(0,7)+'-01');m.setMonth(m.getMonth()-1);return ymd(m).slice(0,7)}
async function loadPrep(){
  if(PP2.busy)return;PP2.busy=true;const want=PP2.month;
  const r=await call('/api/admin/pay/prepare?month='+want).catch(()=>({error:'No connection. Try again.'}));
  PP2.busy=false;if(want!==PP2.month)return loadPrep();
  PP2.d={...r,month:want};PP2.inp={};PP2.rules={};
  if(!r.error){PP2.rg={open:r.open,close:r.close,break_h:r.break_h};for(const v of r.staff){PP2.inp[v.staff_id]={...v.suggest,...(v.draft||{})};PP2.rules[v.code]={...v.rules};if(!v.draft)PP2.inp[v.staff_id].notes=prNote(v,PP2.inp[v.staff_id],{...r,month:want})}}
  if(S.view==='payprep')draw(1);
}
function payCalc(r,i){
  const r2=v=>Math.round(v*100)/100,up=v=>Math.ceil(r2(v)-1e-9),n=v=>Number(v)||0;
  const wd=n(i.working_days),ud=n(i.unpaid_days),basic=n(r.basic),rate=n(r.rate),xh=n(i.extra_hours);
  const extra_pay=r2(xh*rate),unpaid_ded=wd?r2(basic/wd*ud):0,allowance=n(i.allowance),claims=n(i.claims),other_ded=n(i.other_ded);
  const gross=r2(basic+extra_pay+allowance),base=basic-unpaid_ded,epf=up(base*n(r.epf_ee)/100),epf_er=up(base*n(r.epf_er)/100),socso=n(r.socso_ee),eis=n(r.eis_ee);
  const total_ded=r2(epf+socso+eis+unpaid_ded+other_ded);
  return {extra_pay,unpaid_ded,gross,epf,socso,eis,other_ded,total_ded,claims,net:r2(gross-total_ded+claims),epf_er,socso_er:n(r.socso_er),eis_er:n(r.eis_er)};
}
function prRes(v){
  const c=payCalc(PP2.rules[v.code]||{},PP2.inp[v.staff_id]||{}),ded=[c.epf&&'EPF '+rm(c.epf),c.socso&&'SOCSO '+rm(c.socso),c.eis&&'EIS '+rm(c.eis),c.unpaid_ded&&'unpaid leave '+rm(c.unpaid_ded),c.other_ded&&'other '+rm(c.other_ded)].filter(Boolean).join(', ');
  return `<div class="prl"><span>Gross</span><b>RM ${esc(rm(c.gross))}</b></div><div class="prl"><span>Deductions${ded?' <small>('+esc(ded)+')</small>':''}</span><b>− RM ${esc(rm(c.total_ded))}</b></div>${c.claims?`<div class="prl"><span>Expense claims</span><b>+ RM ${esc(rm(c.claims))}</b></div>`:''}<div class="prl net"><span>Net pay</span><b>RM ${esc(rm(c.net))}</b></div>`;
}
const r2h=n=>Math.round(n*100)/100;
function prNote(v,i,d){
  d=d||PP2.d;const h=v.hours;if(!h||!h.extra)return '';
  const wd=+i.working_days||0,ud=+i.unpaid_days||0,lv=+h.leave_days||0,n=Math.max(0,wd-ud-lv),[y,m]=d.month.split('-');
  const mn=new Date(+y,+m-1,1).toLocaleDateString('en-GB',{month:'short',year:'numeric'}),lab=String(v.label||'Extra').toLowerCase();
  const hol=(d.holidays||[]).map(x=>x.name+', '+pd(x.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})).join('; ');
  return `${wd} working days in ${mn}${hol?` (less ${hol})`:''}${ud?`, ${ud} unpaid`:''}${lv?`, ${lv} on paid leave (no ${lab} on leave days)`:''}. Clinic ${d.open}-${d.close} less ${d.break_h} h break = ${h.clinic} h a day; contract ${h.week} h a week = ${h.contract} h a day. ${lab[0].toUpperCase()+lab.slice(1)}: ${n} days x ${h.extra} h${v.rest&&v.rest.hours?` + ${v.rest.hours} h on rest days (${v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+(x.note?' '+x.note:'')).join(', ')})`:''} = ${r2h(n*h.extra+(v.rest?v.rest.hours:0))} h.`;
}
function prK(v){
  const i=PP2.inp[v.staff_id]||{},h=v.hours,wd=+i.working_days||0,lv=+h.leave_days||0,n=Math.max(0,wd-(+i.unpaid_days||0)-lv),d=PP2.d,lab=tc(String(v.label||'Extra').toLowerCase());
  return `<span class="tally">${lv?`<span>Days at work: ${esc(wd)} working days − ${esc(+i.unpaid_days||0)} unpaid − ${esc(lv)} on leave</span><b>${esc(n)} days</b>`:''}<span>Clinic: ${esc(n)} days × ${esc(h.clinic)} h (${esc(d.open)}–${esc(d.close)}, less ${esc(d.break_h)} h break)</span><b>${esc(r2h(n*h.clinic))} h</b><span>Contract: ${esc(h.week)} h a week = ${esc(h.contract)} h a day × ${esc(n)}</span><b>− ${esc(r2h(n*h.contract))} h</b>${v.rest&&v.rest.hours?`<span>Rest-day shifts: ${esc(v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+x.start+'–'+x.end+(x.note?' ('+x.note+')':'')).join('; '))}</span><b>+ ${esc(v.rest.hours)} h</b>`:''}<span>${esc(lab)} by the calendar</span><b>= ${esc(r2h(n*h.extra+(v.rest?v.rest.hours:0)))} h</b></span>`;
}
function prTot(){
  const d=PP2.d;let net=0,gross=0,er=0;for(const v of d.staff){const c=payCalc(PP2.rules[v.code]||{},PP2.inp[v.staff_id]||{});net+=c.net;gross+=c.gross;er+=c.epf_er+c.socso_er+c.eis_er}
  return `<div class="psum"><div><span>Net pay, all staff</span><b>RM ${esc(rm(net))}</b></div><div><span>Gross</span><b>RM ${esc(rm(gross))}</b></div><div><span>Clinic's EPF, SOCSO and EIS</span><b>RM ${esc(rm(er))}</b></div></div>`;
}
const LVS={annual:'AL',emergency:'EL',sick:'MC',hosp:'Hospital',maternity:'Maternity',paternity:'Paternity',unpaid:'Unpaid',festive:'Festive',replace:'Replacement'};
function prField(v,k,label,hint,step){const val=(PP2.inp[v.staff_id]||{})[k];return `<div><label class="lbl" for="pi${v.staff_id}${k}">${esc(label)}</label><input class="fi" id="pi${v.staff_id}${k}" type="number" inputmode="decimal" step="${step||'0.01'}" min="0" data-pi="${v.staff_id}|${k}" value="${esc(val??'')}">${hint?`<p class="hint2">${hint}</p>`:''}</div>`}
function vPayPrep(){
  if(!S.admin)return mgrOnly('Prepare payroll');
  if(!PP2.month)PP2.month=prDefMonth();
  const top=`<button class="lnk back" data-act="ppback">${ic('back',18)}Payslips</button><h1 class="h1">Prepare payroll</h1><p class="sub">Filled in from the calendar, approved leave and clock records. Check each figure, change anything that's wrong, then publish.</p><label class="lbl f" for="ppM">Month</label><input class="fi" type="month" id="ppM" data-pp="month" value="${esc(PP2.month)}" max="${esc(TODAY.slice(0,7))}">`;
  const d=PP2.d;if(!d||d.month!==PP2.month){loadPrep();return top+`<div class="card mt16"><p class="empty">Loading…</p></div>`}
  if(d.error)return top+`<div class="card mt16"><p class="msg">${esc(d.error)}</p></div>`;
  const mn=monthName(d.month),notDone=d.month>=d.today.slice(0,7);
  let h=top+`<div class="card mt16"><p><b>${d.work_days} working days</b> in ${esc(mn)} (Mon–Fri${d.holidays.length?', less '+d.holidays.map(x=>esc(x.name)+' on '+esc(fd(x.date))).join(', '):''}).</p>${d.holidays.length?'':`<p class="mu">No public holidays are set for this month. If the clinic was closed on a weekday, lower the working days below, or add the day in <a class="lnk" href="#settings">Leave settings</a>.</p>`}${notDone?`<p class="note">${ic('info',18)}<span>${esc(mn)} isn't over yet, so attendance figures are only up to today.</span></p>`:''}${d.records_from&&d.records_from>d.month+'-01'?`<p class="note">${ic('info',18)}<span>Clock records start on ${esc(fd(d.records_from))}, so attendance figures before then are missing. The contract figures still work.</span></p>`:''}</div>`;
  for(const v of d.staff){
    const i=PP2.inp[v.staff_id],r=PP2.rules[v.code]||{},a=v.att,wd=+i.working_days||0,ud=+i.unpaid_days||0;
    const lv=Object.entries(v.leave).map(([k,n])=>`${LVS[k]||k} ${n}`).join(', ');
    const lab=String(v.label||'Extra').toLowerCase();
    h+=`<div class="card prc"><div class="sh m0"><h2 class="h18">${esc(tc(v.name))} <span class="mu">${esc(v.code)}</span></h2>${v.published?`<span class="st approved">Published</span>`:v.draft?`<span class="st pending">Draft saved</span>`:''}</div>
${!(+r.basic>0)?`<p class="note warnn">${ic('info',18)}<span>No basic salary set, so ${esc(tc(v.name).split(' ')[0])} is left out when you publish. Add it under Pay rules below.</span></p>`:v.guessed?`<p class="note">${ic('info',18)}<span>Pay rules were worked out from the latest payslip. Check them under Pay rules below, then save them.</span></p>`:''}
${(v.published&&v.published.stale||[]).length?`<p class="note warnn">${ic('info',18)}<span><b>The published payslip is out of date:</b> ${esc(v.published.stale.map(k=>`${k.name} ${k.then} → ${k.now}`).join(', '))}. Check the figures below and publish again.</span></p>`:''}
${(v.changes||[]).filter(c=>c.auto).length?`<p class="note">${ic('info',18)}<span>Updated from the calendar since your draft: ${esc(v.changes.filter(c=>c.auto).map(c=>`${c.name} ${c.from} → ${c.to}`).join(', '))}.</span></p>`:''}
${(v.changes||[]).filter(c=>!c.auto).map(c=>`<p class="note warnn">${ic('info',18)}<span>You set ${esc(c.name)} to ${esc(c.yours)}; the calendar now says ${esc(c.now)}. <button class="lnk" data-act="prfix" data-id="${v.staff_id}" data-k="${c.k}" data-v="${esc(c.now)}">Use ${esc(c.now)}</button></span></p>`).join('')}
${(a.worked_leave||[]).length?`<p class="note warnn">${ic('info',18)}<span>Clocked in on approved leave: ${esc(a.worked_leave.map(fd).join(', '))}. Give the day back on <a class="lnk" href="#home">Home</a> so the leave${v.leave.unpaid?' and unpaid deduction are':' is'} right.</span></p>`:''}
${(a.absent||[]).length?`<p class="note warnn">${ic('info',18)}<span>Absent with no leave and no clock-in: ${esc(a.absent.map(fd).join(', '))}. Fix the attendance, or <button class="lnk" data-act="prfix" data-id="${v.staff_id}" data-k="unpaid_days" data-v="${esc((+i.unpaid_days||0)+a.absent.length)}">count ${a.absent.length} as unpaid</button>.</span></p>`:''}
${a.missed.length?`<p class="note warnn">${ic('info',18)}<span>${a.missed.length} missed clock-out${a.missed.length>1?'s':''} (${a.missed.map(fd).map(esc).join(', ')}). Those days count 0 hours until fixed in <a class="lnk" href="#attendance">Attendance</a>.</span></p>`:''}
<div class="two">${prField(v,'working_days','Working days','Mon–Fri less public holidays','0.5')}${prField(v,'unpaid_days','Unpaid leave (days)',lv?'Approved leave: '+esc(lv):'No approved leave this month.','0.5')}</div>
${prField(v,'extra_hours',tc(lab)+' hours',`<span id="pk${v.staff_id}">${prK(v)}</span>${a.present?`Clock records: ${a.present} day${a.present>1?'s':''}, ${esc(a.hours)} h after breaks, of which <b>${esc(a.over)} h</b> beyond ${esc(v.hours.contract)} h a day${a.off_days?` (${a.off_days} day${a.off_days>1?'s':''} on rest days or holidays)`:''}. <button class="lnk" data-act="ppuse" data-id="${v.staff_id}" data-h="${esc(a.over)}">Use ${esc(a.over)} h</button>`:'No clock records this month.'}<br>Rate RM ${esc(rm(r.rate))} an hour.`,'0.25')}
<div class="two">${prField(v,'allowance','Allowance (RM)',v.prev?'Last month: RM '+esc(rm(v.prev.allowance)):'')}${prField(v,'claims','Expense claims (RM)','Paid back on top of net pay.')}</div>
<div class="two">${prField(v,'other_ded','Other deductions (RM)','')}<div></div></div>
<label class="lbl" for="pn${v.staff_id}">Notes on the payslip</label><input class="fi" id="pn${v.staff_id}" maxlength="600" data-pi="${v.staff_id}|notes" value="${esc(i.notes||'')}" placeholder="e.g. Clinic closed Mon 9 Nov">
<div class="prres" id="prr${v.staff_id}">${prRes(v)}</div>${v.published?`<p class="mu">Already published, net RM ${esc(rm(v.published.net))}. Publishing again replaces it.</p>`:''}</div>`;
  }
  h+=`<div class="card" id="prtot">${prTot()}</div><div class="btns"><button class="btn" data-act="ppsave">Save draft</button><button class="btn p" data-act="pppub">Publish ${esc(mn)} payslips</button></div>`;
  h+=`<details class="card prrules"><summary class="h18">Pay rules</summary><p class="mu">Used every month. Change them when a salary, rate or contribution changes. SOCSO and EIS amounts follow the PERKESO table for each wage.</p>
<h3 class="h18 mt16">Clinic hours</h3><div class="two"><div><label class="lbl" for="rgO">Opens</label><input class="fi" type="time" id="rgO" data-rg="open" value="${esc(PP2.rg.open)}"></div><div><label class="lbl" for="rgC">Closes</label><input class="fi" type="time" id="rgC" data-rg="close" value="${esc(PP2.rg.close)}"></div></div><label class="lbl" for="rgB">Unpaid break (hours a day)</label><input class="fi" type="number" step="0.25" min="0" id="rgB" data-rg="break_h" value="${esc(PP2.rg.break_h)}"><p class="hint2">Open days follow Leave settings (Mon–Fri). Public holidays come from the clinic calendar.</p>
${d.staff.map(v=>{const r=PP2.rules[v.code]||{},f=(k,l,st)=>`<div><label class="lbl" for="rr${v.code}${k}">${l}</label><input class="fi" type="number" step="${st||'0.01'}" id="rr${v.code}${k}" data-pr="${esc(v.code)}|${k}" value="${esc(r[k]??0)}"></div>`;return `<h3 class="h18 mt16">${esc(tc(v.name))}</h3><div class="two">${f('basic','Basic salary (RM)')}${f('week_hours','Contract hours a week','0.5')}</div><div class="two">${f('rate',esc(tc(String(v.label||'Extra').toLowerCase()))+' rate (RM/hour)')}<div></div></div><div class="two">${f('epf_ee','EPF staff (%)','1')}${f('epf_er','EPF clinic (%)','1')}</div><div class="two">${f('socso_ee','SOCSO staff (RM)')}${f('socso_er','SOCSO clinic (RM)')}</div><div class="two">${f('eis_ee','EIS staff (RM)')}${f('eis_er','EIS clinic (RM)')}</div><label class="lbl" for="rx${v.code}">Extra hours filled in from</label><select class="fi" id="rx${v.code}" data-pr="${esc(v.code)}|extra"><option value="contract" ${r.extra!=='clock'?'selected':''}>Contract (extra hours per working day)</option><option value="clock" ${r.extra==='clock'?'selected':''}>Clock records (hours beyond a normal day)</option></select>`}).join('')}
<p class="msg" id="rrM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="pprules">Save pay rules</button></div><p class="hint2">After saving, the page reloads with the new hours.</p></details>`;
  return h;
}
function prRefresh(id){const d=PP2.d;if(!d||!d.staff)return;for(const v of d.staff){if(id&&v.staff_id!==id)continue;const el=$('prr'+v.staff_id);if(el)el.innerHTML=prRes(v);const k=$('pk'+v.staff_id);if(k)k.innerHTML=prK(v)}const t=$('prtot');if(t)t.innerHTML=prTot()}
document.addEventListener('input',e=>{const t=e.target,ds=t.dataset||{};
  if(ds.pi){const [id,k]=ds.pi.split('|'),i=PP2.inp[id]||(PP2.inp[id]={}),v=(PP2.d.staff||[]).find(x=>x.staff_id===+id);
    if(v&&(k==='working_days'||k==='unpaid_days')&&(PP2.rules[v.code]||{}).extra!=='clock'){const cal=()=>r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0)-(+v.hours.leave_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const autoN=(i.notes||'')===prNote(v,i);if(+i.extra_hours===cal()){i[k]=t.value;i.extra_hours=cal();const f=$('pi'+id+'extra_hours');if(f)f.value=i.extra_hours}else i[k]=t.value;if(autoN){i.notes=prNote(v,i);const f=$('pn'+id);if(f)f.value=i.notes}}
    else i[k]=t.value;prRefresh(+id);return}
  if(ds.pr){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value;prRefresh();return}
  if(ds.rg){PP2.rg[ds.rg]=t.value;return}
  if(ds.pp==='month'&&/^\d{4}-\d\d$/.test(t.value)){PP2.month=t.value;PP2.d=null;draw(1)}
});
document.addEventListener('change',e=>{const t=e.target,ds=t.dataset||{};if(ds.pr&&t.tagName==='SELECT'){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value}});
const prRows=()=>PP2.d.staff.map(v=>({staff_id:v.staff_id,...PP2.inp[v.staff_id],rules:PP2.rules[v.code],basis:{working_days:v.suggest.working_days,unpaid_days:v.suggest.unpaid_days,extra_hours:v.suggest.extra_hours}}));
async function ppSave(b){b.disabled=true;const v=await call('/api/admin/pay/draft',{month:PP2.month,rows:prRows()}).catch(()=>({error:'No connection.'}));b.disabled=false;flash(v.error||'Draft saved. Nothing has been sent to staff.')}
async function ppPub(b,sig){b.disabled=true;const v=await call('/api/admin/pay/publish',{month:PP2.month,rows:prRows(),...(sig||{})}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error||!v.ok)return sigMsg(v.error||"Couldn't publish. Try again.");closeSheet();if(sig&&sig.sig)SIG.cur=undefined;flash(`Published ${v.published} payslip${v.published>1?'s':''}. Net total RM ${rm(v.total_net)}.`+(v.skipped&&v.skipped.length?` Left out (no basic salary): ${v.skipped.map(tc).join(', ')}.`:''));PADM.state=null;PP2.d=null;S.stale=null;loadStale();location.hash='#payroll'}
async function ppRules(b){const st={};for(const v of PP2.d.staff)st[v.code]=PP2.rules[v.code];b.disabled=true;const v=await call('/api/admin/pay/rules',{...PP2.rg,staff:st}).catch(()=>({error:'No connection.'}));b.disabled=false;$('rrM').className=v.error?'msg':'okmsg';$('rrM').textContent=v.error||'Pay rules saved.';if(!v.error){PP2.d=null;draw(1)}}

