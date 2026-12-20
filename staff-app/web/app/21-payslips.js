/* ---------- payslips ---------- */
let PAY={list:null,at:0,busy:false,pin:'',pinAt:0,slip:null,want:''},PADM={state:null,imp:null,sel:'',view:null,fs:'',fy:'',all:null};
const rm=n=>Number(n||0).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const monthName=m=>{const [y,mo]=String(m).split('-');return new Date(+y,+mo-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'})};
const monthLoc=m=>{const [y,mo]=String(m).split('-');return new Date(+y,+mo-1,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'})};
const cap=s=>String(s||'').toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase());
async function loadPayList(){if(PAY.busy)return;PAY.busy=true;const r=await call('/api/pay/list').catch(()=>null);PAY.busy=false;PAY.at=Date.now();PAY.list=r&&r.months||[];if(S.view==='payslips'||S.view==='home')draw()}
const toSign=()=>(PAY.list||[]).filter(m=>m.signed&&!m.ack_at);
// on Home: a payslip the clinic has signed and is waiting for theirs
function paySignCard(){
  if(!S.me)return '';if(PAY.list===null||Date.now()-PAY.at>3e5){loadPayList();if(PAY.list===null)return ''}
  const m=toSign()[0];if(!m)return '';
  return `<div class="card pask">${ic('pay',22)}<div><b>${x(`Slip gaji ${esc(monthLoc(m.month))} sedia untuk ditandatangan`,`Your ${esc(monthLoc(m.month))} payslip is ready to sign`)}</b><p class="mu">${m.query_at?x('Anda telah bertanya kepada klinik tentangnya. Tandatangan bila ia sudah selesai.','You asked the clinic about it. Sign once it’s sorted.'):x('Semak dan tandatangan untuk mengesahkan anda telah menerimanya.','Check it and sign to confirm you received it.')}</p><div class="btns mb0"><button class="btn p" data-act="payopen" data-m="${esc(m.month)}">${x('Buka slip gaji','Open payslip')}</button></div></div></div>`;
}
function slipHtml(p){
  const d=p.data||{},c=p.cfg||{},w=p.who||{},xl=cap(w.xlabel||'Extra hours');
  const row=(l,v)=>`<div class="sr"><span>${esc(l)}</span><b>${esc(rm(v))}</b></div>`;
  const xh=d.extra_hours!=null&&d.extra_hours!==0?` (${nf(d.extra_hours)} hrs x RM${rm(d.extra_rate)})`:'';
  return `<article class="slip"><header class="sh1"><h2>${esc(c.clinic||'KLINIK DR. AL BAGHDADI')}</h2><p>${esc(c.address||'')}</p><p>${c.phone?'Tel '+esc(c.phone):''}${c.phone&&c.email?' | ':''}${esc(c.email||'')}</p></header>
<h3 class="st1">PAYSLIP</h3>
<div class="sinfo"><dl><dt>Employee name</dt><dd>${esc(w.name||'')}</dd>${w.nric?`<dt>NRIC</dt><dd>${esc(w.nric)}</dd>`:''}${w.position?`<dt>Position</dt><dd>${esc(w.position)}</dd>`:''}<dt>Staff ID</dt><dd>${esc(p.code||w.code||'')}</dd></dl>
<dl><dt>Pay period</dt><dd>${esc(monthName(p.month))}</dd>${d.slip_no?`<dt>Payslip no.</dt><dd>${esc(d.slip_no)}</dd>`:''}${d.working_days!=null?`<dt>Working days</dt><dd>${esc(nf(d.working_days))}</dd>`:''}${d.unpaid_days!=null?`<dt>Unpaid leave (days)</dt><dd>${esc(nf(d.unpaid_days))}</dd>`:''}</dl></div>
<div class="scols"><section><h4><span>Earnings</span><span>RM</span></h4>${row('Basic salary',d.basic)}${row(xl+xh,d.extra_pay)}${row('Allowance',d.allowance)}<div class="sr tot"><span>(A) Gross salary</span><b>${esc(rm(d.gross))}</b></div></section>
<section><h4><span>Deductions</span><span>RM</span></h4>${row('EPF (employee)',d.epf)}${row('SOCSO (employee)',d.socso)}${row('EIS (employee)',d.eis)}${row('Unpaid leave',d.unpaid_ded)}${row('Other deductions',d.other_ded)}<div class="sr tot"><span>(B) Total deductions</span><b>${esc(rm(d.total_ded))}</b></div></section></div>
<div class="sr claim"><span>(C) Expense claims</span><b>${esc(rm(d.claims))}</b></div>
<div class="snet"><span>Net salary (A − B + C)</span><b>RM ${esc(rm(d.net))}</b></div>
<section class="ser"><h4><span>Employer contributions</span><span>RM</span></h4>${row('EPF (employer)',d.epf_er)}${row('SOCSO (employer)',d.socso_er)}${row('EIS (employer)',d.eis_er)}</section>
<div class="srem">${d.notes?`<p>Remarks: ${esc(d.notes)}</p>`:''}<p>Unpaid leave deduction = basic salary ÷ working days in the month × unpaid leave days.</p></div>
<div class="ssig"><div><span>Prepared by</span><i>${p.sig&&p.sig.png?`<img src="${esc(p.sig.png)}" alt="Signature">`:''}</i><b>${esc(c.prepared_by||p.sig&&p.sig.name||'')}</b><small>Date:${p.sig&&p.sig.at?' '+esc(new Date(p.sig.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuala_Lumpur'})):''}</small></div><div><span>Received by</span><i>${p.ack&&p.ack.png?`<img src="${esc(p.ack.png)}" alt="Signature">`:''}</i><b>${esc(w.name||'')}</b><small>Date:${p.ack&&p.ack.at?' '+esc(new Date(p.ack.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuala_Lumpur'})):''}</small></div></div></article>`;
}
function slipPage(p,back){
  return `${back==='payback'?ackPanel(p):adminAckPanel(p)}<div class="noprint slipbar"><button class="lnk back" data-act="${back}">${ic('back',18)}${x('Semua slip gaji','All payslips')}</button><button class="btn p" data-act="payprint">${ic('prn',18)}${x('Cetak atau simpan sebagai PDF','Print or save as PDF')}</button></div>${slipHtml(p)}`;
}
function ackPanel(p){
  if(p.ack)return `<p class="nw nwok noprint">${ic('chk',16)}${x('Anda telah menandatangani slip gaji ini pada ','You signed this payslip on ')}${esc(fdy(ymd(new Date(p.ack.at))))}.</p>`;
  if(!p.sig)return '';
  return `<div class="card pask noprint">${ic('pay',22)}<div><b>${x('Tandatangan untuk mengesahkan anda telah menerimanya','Sign to confirm you received it')}</b><p class="mu">${x('Semak angka di bawah. Jika semuanya betul, tandatangan. Jika ada yang tidak kena, beritahu klinik.','Check the figures below. If everything is right, sign it. If something looks wrong, tell the clinic.')}</p>${p.query?`<p class="note">${ic('info',18)}<span>${x('Anda telah memberitahu klinik: ','You told the clinic: ')}“${esc(p.query.note)}”</span></p>`:''}<div class="btns mb0"><button class="btn p" data-act="paysign">${x('Tandatangan slip gaji','Sign payslip')}</button><button class="lnk" data-act="payq">${x('Ada yang tidak kena?',"Something's not right?")}</button></div></div></div>`;
}
function adminAckPanel(p){
  if(!p.sig)return '';
  return p.ack?`<p class="nw nwok noprint">${ic('chk',16)}Signed by the staff member on ${esc(fdy(ymd(new Date(p.ack.at))))}.</p>`:p.query?`<p class="note warnn noprint">${ic('info',18)}<span>They asked: “${esc(p.query.note)}”</span></p>`:`<p class="note noprint">${ic('info',18)}<span>Waiting for the staff member to sign.</span></p>`;
}
function vPayslips(){
  if(!S.me)return needStaff(x('Slip gaji saya','My payslips'));
  if(PAY.list===null){loadPayList();return `<h1 class="h1">${x('Slip gaji saya','My payslips')}</h1><div class="card mt16"><p class="empty">${x('Memuatkan…','Loading…')}</p></div>`}
  if(PAY.slip)return slipPage(PAY.slip,'payback');
  return `<h1 class="h1">${x('Slip gaji saya','My payslips')}</h1><p class="sub">${x('Tekan sesuatu bulan dan masukkan PIN untuk membukanya. Anda boleh cetak atau simpan sebagai PDF. Slip gaji dalam Bahasa Inggeris.','Tap a month and enter your PIN to open it. You can print it or save it as a PDF.')}</p>
<div class="card mt16 plist">${PAY.list.map(m=>`<button class="pm" data-act="payopen" data-m="${esc(m.month)}">${ic('pay',20)}<span><b>${esc(monthLoc(m.month))}</b><small>${m.signed&&!m.ack_at?`<em class="tosign">${x('Perlu ditandatangan','Needs your signature')}</em>`:m.ack_at?x('Slip gaji · ditandatangan','Payslip · signed'):x('Slip gaji','Payslip')}</small></span>${ic('r',18)}</button>`).join('')||`<p class="empty">${x('Belum ada slip gaji. Ia akan muncul di sini bila klinik menerbitkannya.','No payslips yet. They show here once the clinic publishes them.')}</p>`}</div>`;
}
function payOpen(m){
  PAY.want=m;
  if(PAY.pin&&Date.now()-PAY.pinAt<5*6e4)return payUnlock();
  openSheet(`<div class="sh"><h2>${esc(monthLoc(m))}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<form id="payPinF"><p class="mu">${x('Slip gaji adalah peribadi. Masukkan PIN untuk membukanya.','Payslips are private. Enter your PIN to open it.')}</p><label class="lbl f" for="payPin">PIN</label><input class="fi" id="payPin" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password" required><p class="msg" id="payMsg" role="status"></p><div class="btns mb0"><button class="btn p" type="submit">${x('Buka slip gaji','Open payslip')}</button></div></form>`);
  setTimeout(()=>{const i=$('payPin');if(i)i.focus()},60);
}
async function payUnlock(){
  const i=$('payPin'),pin=i?i.value:PAY.pin,m=$('payMsg');if(m)m.textContent=x('Membuka…','Opening…');
  const r=await call('/api/pay/slip',{month:PAY.want,pin}).catch(()=>({error:x('Tiada sambungan. Cuba lagi.',"Couldn't connect. Try again.")}));
  if(r.error){PAY.pin='';if(m)m.textContent=r.error;else payOpen(PAY.want);return}
  PAY.pin=pin;PAY.pinAt=Date.now();PAY.slip={...r,code:S.code};closeSheet();if(S.view!=='payslips')location.hash='#payslips';else draw(1);window.scrollTo(0,0);
}
async function loadPayAdmin(){const r=await call('/api/admin/pay/state').catch(()=>null);if(r&&!r.error){PADM.state=r;if(S.view==='payroll')draw(1)}}
const PAYCOL={'month':'month','staff id':'code','working days':'working_days','unpaid leave (days)':'unpaid_days','allowance (rm)':'allowance','expense claims (rm)':'claims','other deductions (rm)':'other_ded','notes':'notes','name':'name','payslip no.':'slip_no','basic (rm)':'basic','extra hours':'extra_hours','extra rate (rm/hour)':'extra_rate','extra pay (rm)':'extra_pay','unpaid leave deduction (rm)':'unpaid_ded','gross salary (rm)':'gross','epf employee (rm)':'epf','socso employee (rm)':'socso','eis employee (rm)':'eis','total deductions (rm)':'total_ded','net salary (rm)':'net','epf employer (rm)':'epf_er','socso employer (rm)':'socso_er','eis employer (rm)':'eis_er'};
function csvRows(t){const out=[];let row=[],f='',q=false;t=t.replace(/^\uFEFF/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===','){row.push(f);f=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(f);out.push(row);row=[];f=''}else f+=ch}if(f!==''||row.length){row.push(f);out.push(row)}return out}
function toMonth(v){v=String(v||'').trim();let m=v.match(/^(\d{4})-(\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0');m=v.match(/^([A-Za-z]{3})[a-z]*\s+(\d{4})$/);if(m){const i=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(m[1].toLowerCase());if(i>=0)return m[2]+'-'+String(i+1).padStart(2,'0')}return ''}
async function payFile(f){
  if(!f)return;const t=await f.text().catch(()=>'');const rows=csvRows(t).filter(r=>r.some(c=>c.trim()));
  if(!rows.length){PADM.imp={err:"That file is empty."};draw(1);return}
  const h=rows[0].map(c=>PAYCOL[c.trim().toLowerCase()]||'');
  if(!h.includes('code')||!h.includes('net')||!h.includes('month')){PADM.imp={err:"This doesn't look like the Payroll tab. Download the Payroll tab of your PAYSLIP sheet as CSV and try again."};draw(1);return}
  const out=[];for(const r of rows.slice(1)){const o={};h.forEach((k,i)=>{if(k)o[k]=(r[i]||'').trim()});const month=toMonth(o.month),code=String(o.code||'').trim().toUpperCase();if(!month||!code||o.net==='')continue;out.push({month,code,name:o.name,data:o})}
  if(!out.length){PADM.imp={err:'No payslip rows were found in that file.'};draw(1);return}
  const months=[...new Set(out.map(r=>r.month))].sort().reverse();
  PADM.imp={rows:out,months,file:f.name};PADM.sel=months[0];draw(1);
}
function payShown(){const st=PADM.state;return st?st.slips.filter(v=>(!PADM.fs||v.code===PADM.fs)&&(!PADM.fy||v.month.startsWith(PADM.fy))):[]}
function vPayroll(){
  if(!S.admin)return mgrOnly('Payslips');
  if(PADM.all)return `<div class="noprint slipbar"><button class="lnk back" data-act="paydback">${ic('back',18)}Back</button><button class="btn p" data-act="payprint">${ic('prn',18)}Print all ${PADM.all.length}</button></div><div class="slips">${PADM.all.map(slipHtml).join('')}</div>`;
  if(PADM.view)return slipPage(PADM.view,'paydback');
  const st=PADM.state;if(!st){loadPayAdmin();return `<h1 class="h1">Payslips</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const pub=new Set(st.slips.map(v=>v.code+'|'+v.month)),imp=PADM.imp;
  let h=`<h1 class="h1">Payslips</h1><p class="sub">Publish each month's payslips from your PAYSLIP sheet. Staff see only their own, after entering their PIN.</p>
<div class="card mt16 prcta"><h2 class="h18">Prepare from attendance</h2><p class="mu">Working days, unpaid leave and extra hours are filled in from the calendar, approved leave and clock records. You check them, then publish.</p><div class="btns mb0"><a class="btn p" href="#payprep">Prepare payroll</a></div></div>
<div class="card"><h2 class="h18">Or publish from your PAYSLIP sheet</h2><ol class="mu steps2"><li>In your PAYSLIP Google Sheet, open the <b>Payroll</b> tab.</li><li>Choose <b>File → Download → Comma-separated values (.csv)</b>.</li><li>Choose that file below, check the figures, then publish.</li></ol>
<label class="up">${ic('clip',18)}Choose the Payroll CSV<input type="file" accept=".csv,text/csv" data-file="pay"></label>`;
  if(imp&&imp.err)h+=`<p class="msg">${esc(imp.err)}</p>`;
  if(imp&&imp.rows){const rs=imp.rows.filter(r=>r.month===PADM.sel);
    h+=`<p class="mu mt8">${esc(imp.file)}: ${imp.rows.length} payslips across ${imp.months.length} months.</p><label class="lbl" for="paySel">Month</label><select class="fi" id="paySel" data-pay="sel">${imp.months.map(m=>`<option value="${m}" ${m===PADM.sel?'selected':''}>${esc(monthName(m))}</option>`).join('')}</select>
<div class="ptab">${rs.map(r=>`<div class="pr"><b>${esc(r.code)} ${esc(cap(r.name||''))}</b><span>Gross RM ${esc(rm(+String(r.data.gross||0).replace(/[^0-9.\-]/g,'')))}</span><span>Net <b>RM ${esc(rm(+String(r.data.net||0).replace(/[^0-9.\-]/g,'')))}</b></span>${pub.has(r.code+'|'+r.month)?'<em>Replaces the published one</em>':''}</div>`).join('')}</div>
<div class="btns"><button class="btn p" data-act="paypub" data-m="${PADM.sel}">Publish ${esc(monthName(PADM.sel))} (${rs.length})</button><button class="btn" data-act="paypub" data-m="all">Publish all ${imp.rows.length}</button></div>`}
  h+=`</div>`;
  const years=[...new Set(st.slips.map(v=>v.month.slice(0,4)))].sort().reverse(),codes=[...new Set(st.slips.map(v=>v.code))].sort();
  const sh=payShown(),months=[...new Set(sh.map(v=>v.month))],sum=k=>sh.reduce((a,v)=>a+(+(v.data||{})[k]||0),0);
  h+=`<h2 class="h2">All published payslips</h2><div class="card"><div class="two"><div><label class="lbl f" for="pfS">Staff</label><select class="fi" id="pfS" data-pay="fs"><option value="">Everyone</option>${codes.map(c=>{const v=st.slips.find(x=>x.code===c);return `<option value="${esc(c)}" ${PADM.fs===c?'selected':''}>${esc(c)} ${esc(tc(v.name))}</option>`}).join('')}</select></div><div><label class="lbl f" for="pfY">Year</label><select class="fi" id="pfY" data-pay="fy"><option value="">All years</option>${years.map(y=>`<option ${PADM.fy===y?'selected':''}>${y}</option>`).join('')}</select></div></div>
${sh.length?`<div class="psum"><div><span>Payslips</span><b>${sh.length}</b></div><div><span>Gross</span><b>RM ${esc(rm(sum('gross')))}</b></div><div><span>Net paid</span><b>RM ${esc(rm(sum('net')))}</b></div><div><span>EPF (staff + clinic)</span><b>RM ${esc(rm(sum('epf')+sum('epf_er')))}</b></div><div><span>SOCSO + EIS (staff + clinic)</span><b>RM ${esc(rm(sum('socso')+sum('socso_er')+sum('eis')+sum('eis_er')))}</b></div><div><span>Expense claims</span><b>RM ${esc(rm(sum('claims')))}</b></div></div>
<div class="btns mb0"><button class="btn" data-act="payall">${ic('prn',18)}Print all ${sh.length} shown</button></div>`:''}</div>
${months.map(m=>`<div class="card"><h3 class="h18">${esc(monthName(m))}</h3>${sh.filter(v=>v.month===m).map(v=>`<div class="pr"><b>${esc(v.code)} ${esc(tc(v.name))}</b><span>Gross RM ${esc(rm(v.gross))}</span><span>Net <b>RM ${esc(rm(v.net))}</b></span>${v.ack_at?`<em class="sgd">Staff signed ${esc(fdy(ymd(new Date(v.ack_at))))}</em>`:v.query?`<em class="sgq">Question: “${esc(v.query)}”</em>`:v.signed_at?'<em class="sgw">Waiting for staff to sign</em>':''}<span class="pa">${v.signed_at&&!v.ack_at?`<button class="lnk" data-act="payrem" data-id="${v.staff_id}" data-m="${m}">Remind</button>`:''}<button class="lnk" data-act="payview" data-id="${v.staff_id}" data-m="${m}" data-c="${esc(v.code)}">View</button><button class="lnk" data-act="paydel" data-id="${v.staff_id}" data-m="${m}">Remove</button></span></div>`).join('')}</div>`).join('')||'<div class="card"><p class="empty">Nothing published for this choice.</p></div>'}`;
  return h;
}

