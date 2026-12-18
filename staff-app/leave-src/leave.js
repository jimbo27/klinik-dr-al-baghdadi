(()=>{
"use strict";
/* ---------- constants ---------- */
const TYPES=[
  {k:'annual',c:'AL',n:'Annual leave',cnt:'work'},
  {k:'emergency',c:'EL',n:'Emergency leave',cnt:'work',from:'annual',urg:1},
  {k:'sick',c:'MC',n:'Medical leave',cnt:'work',urg:1},
  {k:'hosp',c:'H',n:'Hospitalisation leave',cnt:'work',d:60,urg:1},
  {k:'comp',c:'CL',n:'Compassionate leave',cnt:'work',d:3,urg:1},
  {k:'maternity',c:'ML',n:'Maternity leave',cnt:'cal',d:98},
  {k:'paternity',c:'PL',n:'Paternity leave',cnt:'cal',d:7},
  {k:'unpaid',c:'UL',n:'Unpaid leave',cnt:'work',d:null}
];
const T=Object.fromEntries(TYPES.map(t=>[t.k,t]));
const ENT=TYPES.filter(t=>!t.from&&t.k!=='unpaid');
const STL={pending:'Pending',approved:'Approved',rejected:'Rejected',cancelled:'Cancelled',cancelreq:'Cancellation requested'};
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const I={x:'M6 6l12 12M18 6 6 18',l:'M15 18l-6-6 6-6',r:'M9 18l6-6-6-6',cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',th:'M10 14V4a2 2 0 1 1 4 0v10a4 4 0 1 1-4 0z',flt:'M4 6h16M7 12h10M10 18h4',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01',home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',plus:'M12 5v14M5 12h14',list:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',doc:'M6 3h9l4 4v14H6zM14 3v5h5',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',shd:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',ppl:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-5-6.7',set:'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',menu:'M4 6h16M4 12h16M4 18h16',clip:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',chk:'M5 12l5 5L20 7',back:'M19 12H5M11 18l-6-6 6-6',clock:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M9 2h6',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'};
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const okd=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'');
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const myNow=()=>new Date(Date.now()+8*36e5+new Date().getTimezoneOffset()*6e4);
let TODAY=ymd(myNow()),YEAR=+TODAY.slice(0,4);
const fdw=s=>okd(s)?pd(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
const fdy=s=>okd(s)?pd(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
const fd=s=>okd(s)?pd(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';
const fts=ts=>ts?fdy(ymd(new Date(ts))):'';
const nf=n=>String(Math.round(n*2)/2);
const dl=n=>nf(n)+(n==1?' day':' days');
const chip=k=>{const t=T[k]||T.annual;return `<span class="chip t-${t.k}">${t.c}</span>`};
const offChip='<span class="chip t-off">OFF</span>';
const tn=k=>(T[k]||T.annual).n;
const tc=s=>String(s||'').trim().split(/\s+/).map(w=>w&&w===w.toLowerCase()?w[0].toUpperCase()+w.slice(1):w).join(' ');

/* ---------- state ---------- */
const S={me:null,admin:false,cfg:{approver:'',workdays:[1,2,3,4,5],holidays:[],defaults:{}},staff:[],profile:{join:'',ent:{},adj:{}},myReq:[],docs:[],team:[],all:[],profiles:{},adocs:[],att:null,view:'home',loaded:false};
let W={step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''};
let FILES=[];
let C={view:'month',cur:TODAY.slice(0,8)+'01',sel:TODAY,who:'all'};
let F={sort:'new',types:[],sts:[],year:''};
let HOL=null;

/* ---------- api ---------- */
function call(url,body){
  const o={method:body?'POST':'GET',credentials:'same-origin',headers:{'X-Req':'1'}};
  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}
  return fetch(url,o).then(r=>r.json().catch(()=>({})).then(j=>Object.assign(j,{_status:r.status})));
}
const api=(p,b)=>call('/api/leave/'+p,b);
const adm=(p,b)=>call('/api/admin/leave/'+p,b);

/* ---------- maths ---------- */
const hols=()=>new Map((S.cfg.holidays||[]).filter(h=>okd(h.date)).map(h=>[h.date,h.name||'Public holiday']));
const isWork=s=>(S.cfg.workdays||[1,2,3,4,5]).includes(pd(s).getDay())&&!hols().has(s);
const datesOf=r=>(r.dates||[]).filter(okd);
const covers=(r,s)=>datesOf(r).includes(s);
function countDays(r,year){
  const t=T[r.type]||T.annual;
  let ds=datesOf(r);if(year)ds=ds.filter(d=>d.startsWith(year+'-'));
  const n=t.cnt==='cal'?ds.length:ds.filter(isWork).length;
  return r.half&&n?0.5:n;
}
const status=r=>r.status==='approved'&&r.cancel_req?'cancelreq':(r.status||'pending');
const live=s=>s==='approved'||s==='cancelreq';
const profOf=id=>(id===S.me&&!S.admin?S.profile:S.profiles[id]||(id===S.me?S.profile:null))||{join:'',ent:{},adj:{}};
const svc=j=>okd(j)?(Date.now()-pd(j))/31557600000:0;
function autoEnt(join,k){const y=svc(join);if(k==='annual')return y>=5?16:y>=2?12:8;if(k==='sick')return y>=5?22:y>=2?18:14;return T[k].d??null}
function ent(id,k){
  const p=profOf(id),o=p.ent&&p.ent[k];
  if(o!==undefined&&o!==null&&o!=='')return +o;
  const df=S.cfg.defaults&&S.cfg.defaults[k];
  let e=(df!==undefined&&df!==null&&df!=='')?+df:autoEnt(p.join,k);
  if(k==='annual'&&e!=null&&okd(p.join)&&+p.join.slice(0,4)===YEAR)e=Math.floor(e*(12-pd(p.join).getMonth())/12*2)/2;
  return e;
}
const adj=(id,k)=>+((profOf(id).adj||{})[k]||0);
const reqsOf=id=>id===S.me&&!S.admin?S.myReq:S.all.filter(r=>r.staff_id===id);
function usage(reqs){
  const u={};TYPES.forEach(t=>u[t.k]={used:0,pend:0});
  for(const r of reqs||[]){if(!u[r.type])continue;const s=status(r),n=countDays(r,YEAR);if(live(s))u[r.type].used+=n;else if(s==='pending')u[r.type].pend+=n}
  return u;
}
function avail(id,u,k){
  if(k==='emergency')k='annual';
  const e=ent(id,k);if(e==null)return null;
  let used=u[k].used;if(k==='annual')used+=u.emergency.used;
  return e+adj(id,k)-used;
}
function backAt(r){let s=add(datesOf(r).slice(-1)[0]||TODAY,1);for(let i=0;i<30&&!isWork(s);i++)s=add(s,1);return s}
function sumDates(ds){
  ds=[...ds].sort();if(!ds.length)return '';
  if(ds.length===1)return fdw(ds[0]);
  const runs=[];let a=ds[0],b=ds[0];
  for(const d of ds.slice(1)){let n=add(b,1);while(n<d&&!isWork(n))n=add(n,1);if(n===d)b=d;else{runs.push([a,b]);a=b=d}}
  runs.push([a,b]);
  return runs.map(([a,b])=>a===b?fdy(a):fd(a)+' – '+fdy(b)).join(', ');
}
const rRange=r=>{const d=datesOf(r);return T[r.type]&&T[r.type].cnt==='cal'&&d.length?fd(d[0])+' – '+fdy(d[d.length-1]):sumDates(d)};
const nm=id=>{const s=S.staff.find(x=>x.id===id);return s?tc(s.name):(id===S.me?'You':'Staff member')};
const first=s=>{const w=String(s).split(' ');return /^dr\.?$/i.test(w[0])&&w[1]?w[0]+' '+w[1]:w[0]};
const approver=()=>S.cfg.approver||'The clinic manager';
const myDocs=id=>S.docs.filter(d=>d.req_id===id);
const docUrl=d=>(S.admin&&d.staff_id!==undefined&&d.staff_id!==S.me?'/api/admin/leave/doc/':'/api/leave/doc/')+encodeURIComponent(d.id);
const docRow=d=>`<div class="fil">${ic('doc',18)}<a href="${docUrl(d)}" target="_blank" rel="noopener">${esc(d.name||'Document')}</a><span class="mu">${esc(fts(d.created_at))}</span></div>`;

/* ---------- views ---------- */
function vHome(){
  if(!S.me)return vMgrHome();
  const u=usage(S.myReq),me=S.staff.find(s=>s.id===S.me)||{};
  const pend=S.admin?pendList().length:0;
  let h=`<h1 class="h1">Hello, ${esc(nm(S.me))}</h1><p class="sub">${esc(fdw(TODAY))} · Klinik Dr. Al Baghdadi${me.role?' · '+esc(me.role):''}</p>
<div class="btns"><a class="btn" href="#urgent">${ic('th',18)}Urgent leave</a><a class="btn" href="#calendar">${ic('cal',18)}Calendar</a></div>`;
  if(pend)h+=`<a class="alert" href="#approvals">${ic('shd')}${pend} request${pend>1?'s':''} waiting for your approval</a>`;
  const mine=S.myReq.filter(r=>status(r)==='pending');
  if(mine.length)h+=`<a class="alert g" href="#requests">${ic('list')}${mine.length>1?mine.length+' of your requests are':'1 of your requests is'} waiting for approval</a>`;
  const a=S.att;
  if(a)h+=`<a class="alert g att" href="/"><span class="dot${a.status==='in'?' in':''}"></span><span class="t">${a.status==='in'?'On duty since '+esc(hm(a.since)):a.today&&a.today.length?'Clocked out at '+esc(hm(a.since)):'Not clocked in today'}</span>${ic('clock')}Attendance</a>`;
  h+=`<h2 class="h2">Your ${YEAR} balances</h2>`;
  for(const t of TYPES){
    if(t.from)continue;
    const x=u[t.k],e=ent(S.me,t.k);
    if(t.k==='unpaid'){if(x.used||x.pend)h+=`<div class="card"><div class="ttl">${chip(t.k)}${t.n}</div><div class="big"><b>${esc(nf(x.used))}</b><span>days taken</span></div><div class="kv">Pending approval<b>${esc(nf(x.pend))}</b></div></div>`;continue}
    if((t.k==='maternity'||t.k==='paternity')&&!x.used&&!x.pend)continue;
    const av=avail(S.me,u,t.k);
    h+=`<div class="card"><div class="ttl">${chip(t.k)}${t.n}</div><div class="big"><b>${esc(nf(av))}</b><span>days available</span></div>
<div class="kv">Entitlement<b>${esc(nf(e))}</b></div>${t.k==='annual'?`<div class="kv">Adjustments<b>${adj(S.me,'annual')>0?'+':''}${esc(nf(adj(S.me,'annual')))}</b></div><div class="kv">AL taken<b>${esc(nf(x.used))}</b></div><div class="kv">EL taken<b>${esc(nf(u.emergency.used))}</b></div><div class="kv">Pending approval<b>${esc(nf(x.pend+u.emergency.pend))}</b></div>`:`<div class="kv">Taken<b>${esc(nf(x.used))}</b></div><div class="kv">Pending approval<b>${esc(nf(x.pend))}</b></div>`}</div>`;
  }
  return h+holCard();
}
function holCard(){
  const hs=[...hols()].filter(([d])=>d>=TODAY).sort().slice(0,6);
  return `<div class="card"><div class="ttl">${ic('cal',18)}Upcoming holidays</div><p class="mu">Days off for everyone. They aren't counted as leave.</p>${hs.length?hs.map(([d,n])=>`<div class="hol"><b>${esc(n)}</b><span>${esc(fdw(d))}</span></div>`).join(''):`<p class="empty">No holidays added yet.${S.admin?' Add them in Settings.':''}</p>`}</div>`;
}
function vMgrHome(){
  const p=pendList().length;
  return `<h1 class="h1">Leave manager</h1><p class="sub">${esc(fdw(TODAY))} · Klinik Dr. Al Baghdadi</p>
<div class="btns"><a class="btn" href="#calendar">${ic('cal',18)}Team calendar</a><a class="btn" href="/admin">${ic('clock',18)}Attendance admin</a></div>
<a class="alert${p?'':' g'}" href="#approvals">${ic('shd')}${p?p+' request'+(p>1?'s':'')+' waiting for your approval':'No requests waiting'}</a>
<p class="mu">You're logged in as admin. To apply for your own leave, also log in with your staff code. <button class="lnk" data-act="showlogin">Staff log in</button></p>`+holCard();
}
const hm=ts=>ts?new Date(ts).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'}):'';

function myList(){
  let l=S.myReq.map(r=>({r,s:status(r)}));
  if(F.types.length)l=l.filter(x=>F.types.includes(x.r.type));
  if(F.sts.length)l=l.filter(x=>F.sts.includes(x.s));
  if(F.year)l=l.filter(x=>datesOf(x.r).some(d=>d.startsWith(F.year)));
  const k=x=>datesOf(x.r)[0]||'';
  l.sort(F.sort==='old'?(a,b)=>k(a).localeCompare(k(b)):F.sort==='sent'?(a,b)=>b.r.created_at-a.r.created_at:(a,b)=>k(b).localeCompare(k(a)));
  return l;
}
function vRequests(){
  if(!S.me)return needStaff('My requests');
  const l=myList(),nF=F.types.length+F.sts.length+(F.year?1:0)+(F.sort!=='new'?1:0);
  return `<h1 class="h1">My requests</h1><p class="sub">Leave requests in ${YEAR}: ${S.myReq.filter(r=>datesOf(r).some(d=>d.startsWith(String(YEAR)))).length}</p>
<div class="btns"><button class="btn" data-act="filter">${ic('flt',18)}Filter${nF?` (${nF})`:''}</button></div>
${l.length?l.map(({r,s})=>`<button class="rq" data-act="req" data-id="${esc(r.id)}">${chip(r.type)}<span class="t"><b>${esc(tn(r.type))}${r.urgent?' · urgent':''}</b><span class="mu">${esc(rRange(r))}${r.half?' (half day)':''} · ${esc(dl(countDays(r)))}</span></span><span class="st ${s}">${STL[s]}</span></button>`).join(''):`<div class="card"><p class="empty">${S.myReq.length?'Nothing matches your filter.':'No requests yet.'} <a class="lnk" href="#apply">Apply for leave</a></p></div>`}`;
}
const needStaff=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">Log in with your staff code and PIN to see this. <button class="lnk" data-act="showlogin">Staff log in</button></p></div>`;
function filterSheet(){
  const yrs=[...new Set(S.myReq.flatMap(r=>datesOf(r).map(d=>d.slice(0,4))))].sort().reverse();
  openSheet(`<div class="sh"><h2>Filter</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<label class="lbl" for="fs">Sort by</label><select class="fi" id="fs"><option value="new">Leave dates, newest first</option><option value="old">Leave dates, oldest first</option><option value="sent">Recently sent</option></select>
<p class="lbl">Leave type</p>${TYPES.map(t=>`<label class="cb"><input type="checkbox" name="ft" value="${t.k}" ${F.types.includes(t.k)?'checked':''}>${chip(t.k)} ${t.n}</label>`).join('')}
<p class="lbl">Status</p>${Object.entries(STL).map(([k,v])=>`<label class="cb"><input type="checkbox" name="fst" value="${k}" ${F.sts.includes(k)?'checked':''}>${v}</label>`).join('')}
<label class="lbl" for="fy">Year</label><select class="fi" id="fy"><option value="">All years</option>${yrs.map(y=>`<option ${F.year===y?'selected':''}>${y}</option>`).join('')}</select>
<div class="btns end"><button class="btn d" data-act="freset">Reset</button><button class="btn p" data-act="fshow">Show</button></div>`);
  $('fs').value=F.sort;
}
function reqSheet(id){
  const r=S.myReq.find(x=>x.id===id);if(!r)return;
  const s=status(r),future=(datesOf(r).slice(-1)[0]||'')>=TODAY,ds=myDocs(r.id);
  openSheet(`<div class="sh"><h2 class="ttl">${chip(r.type)}${esc(tn(r.type))}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<span class="st ${s}">${STL[s]}</span>${r.urgent?' <span class="st cancelled">Urgent</span>':''}
<div class="chk"><dl><dt>Dates</dt><dd>${esc(rRange(r))}${r.half?` (${r.half==='am'?'morning':'afternoon'})`:''}</dd><dt>Counted</dt><dd>${esc(dl(countDays(r)))}</dd><dt>Back at work</dt><dd>${esc(fdw(backAt(r)))}</dd>${r.reason?`<dt>Reason</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>Stand-in</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>Contact</dt><dd>${esc(r.contact)}</dd>`:''}<dt>Sent</dt><dd>${esc(fts(r.created_at))}</dd>${r.note?`<dt>Manager's note</dt><dd>${esc(r.note)}</dd>`:''}</dl></div>
<p class="lbl">Documents</p><div class="files">${ds.map(docRow).join('')||'<p class="empty">No documents.</p>'}</div>
${ds.length<5&&s!=='cancelled'?`<label class="up">${ic('clip',18)}Add a photo or PDF<input type="file" accept="image/*,application/pdf" data-file="req" data-id="${esc(r.id)}"></label>`:''}
<p class="msg" id="rmsg" role="status"></p>
<div class="btns mb0">${s==='pending'?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">Cancel this request</button>`:''}${s==='approved'&&future?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">Ask to cancel this leave</button>`:''}</div>`);
}

/* apply wizard */
function availTxt(k){
  if(!S.me)return '';
  const a=avail(S.me,usage(S.myReq),k);
  return a==null?'No limit':dl(a)+' available';
}
const foot=(l,r)=>`<div class="wf"><div class="in"><span>${l}</span>${r}</div></div>`;
function monthCells(y,m,cell){
  const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
  let h='';for(let i=0;i<off;i++)h+='<div class="c0"></div>';
  for(let d=1;d<=dim;d++)h+=cell(y+'-'+pad(m+1)+'-'+pad(d));
  return h;
}
const activeMine=()=>S.myReq.filter(r=>r.status==='pending'||r.status==='approved');
function vApply(){
  if(!S.me)return needStaff('Apply for leave');
  const steps=['Leave type','Dates','Details and review'];
  let h=`<div class="sh"><h1 class="h1">Apply for leave</h1><button class="x g" data-act="wclose" aria-label="Close">${ic('x')}</button></div>
<div class="steps">${steps.map((s,i)=>`<div class="${i<W.step?'on':''}">${i+1}. ${s}</div>`).join('')}</div>`;
  if(W.step===1){
    h+=`<h2 class="h2 mt8">What kind of leave?</h2>`+TYPES.map(t=>`<button class="opt" role="radio" aria-checked="${W.type===t.k}" data-act="wtype" data-k="${t.k}"><span class="r"></span>${chip(t.k)}${t.n}<span class="av">${esc(availTxt(t.k))}</span></button>`).join('');
    h+=foot('',`<button class="btn p" data-act="wnext" ${W.type?'':'disabled'}>Continue</button>`);
  }else if(W.step===2){
    const t=T[W.type],cal=t.cnt==='cal';
    const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');
    const [y,mo]=m.split('-').map(Number);
    const busy=teamEntries().filter(e=>e.staff_id!==S.me);
    const mineD=new Set(activeMine().flatMap(datesOf));
    const hl=hols();
    h+=`<h2 class="h2 mt8">When?</h2><p class="ttl n">${chip(W.type)}${t.n} <button class="lnk" data-act="wstep" data-s="1">Change</button></p>
<p class="mu">${cal?`Tap the first day.${t.d?' '+esc(t.d)+' days in a row are filled in; tap another day to change the last day.':''}`:'Tap a date to add or remove it. A yellow dot means someone else is already off.'}</p>
<div class="card pick"><div class="ctb"><button class="ib" data-act="wm" data-d="-1" aria-label="Previous month">${ic('l')}</button><h2>${esc(new Date(y,mo-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'}))}</h2><button class="ib" data-act="wm" data-d="1" aria-label="Next month">${ic('r')}</button></div>
<div class="gr">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>`<div class="dh">${d}</div>`).join('')}${monthCells(y,mo-1,s=>{
      const rest=!isWork(s),cls=['dc',hl.has(s)?'hol':rest?'rest':'',W.dates.includes(s)?'on':'',s===TODAY?'today':''].join(' ');
      return `<button class="${cls}" data-act="wday" data-d="${s}" aria-pressed="${W.dates.includes(s)}" aria-label="${esc(fdw(s))}${hl.has(s)?', '+esc(hl.get(s)):rest?', rest day':''}${mineD.has(s)?', you already have leave':''}"><span class="n">${+s.slice(8)}</span>${busy.some(e=>covers(e,s))||mineD.has(s)?'<i class="dot"></i>':''}</button>`;
    })}</div></div>
<p class="mu" role="status">${esc(W.msg||'')}</p>`;
    if(W.dates.length===1&&!cal&&isWork(W.dates[0]))h+=`<div class="seg" role="group" aria-label="How long">${[['','Full day'],['am','Morning'],['pm','Afternoon']].map(([v,l])=>`<button data-act="whalf" data-v="${v}" aria-pressed="${W.half===v}">${l}</button>`).join('')}</div>`;
    const r={type:W.type,dates:W.dates,half:W.half};
    if(W.dates.length)h+=`<div class="note">${ic('info',18)}<span>${esc(dl(countDays(r)))} selected: ${esc(cal?rRange(r):sumDates(W.dates))}</span></div>`;
    h+=foot(`<button class="btn d" data-act="wstep" data-s="1">Back</button>`,`<button class="btn p" data-act="wnext" ${countDays(r)?'':'disabled'}>Continue</button>`);
  }else if(W.step===3){
    const r={type:W.type,dates:W.dates,half:W.half};
    const a=avail(S.me,usage(S.myReq),W.type),n=countDays(r),k=T[W.type].from||W.type;
    const others=S.staff.filter(p=>p.id!==S.me);
    const clash=activeMine().find(x=>datesOf(x).some(d=>W.dates.includes(d)));
    h+=`<label class="lbl f" for="w_reason">Reason <small>(optional)</small></label><textarea class="fi" id="w_reason" data-w="reason" maxlength="500" placeholder="e.g. Family wedding in Melaka">${esc(W.reason)}</textarea>
<label class="lbl" for="w_si">Stand-in <small>(optional)</small></label><select class="fi" id="w_si" data-w="standin"><option value="">No stand-in</option>${others.map(p=>`<option value="${p.id}" ${String(W.standin)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>
<label class="lbl" for="w_ct">Contact number while away <small>(optional)</small></label><input class="fi" id="w_ct" data-w="contact" type="tel" inputmode="tel" maxlength="30" value="${esc(W.contact)}" placeholder="e.g. 012-345 6789">
<p class="lbl">Supporting document <small>(optional, e.g. MC slip)</small></p>
<label class="up">${ic('clip',18)}Attach a photo or PDF<input type="file" accept="image/*,application/pdf" multiple data-file="w"></label><div class="files">${FILES.map((f,i)=>`<div class="fil">${ic('doc',18)}${esc(f.name)}<button class="lnk" data-act="wrmf" data-i="${i}">Remove</button></div>`).join('')}</div>
<div class="chk"><h3>Check before sending</h3><dl><dt>Leave</dt><dd>${esc(tn(W.type))}</dd><dt>Dates</dt><dd>${esc(T[W.type].cnt==='cal'?rRange(r):sumDates(W.dates))}${W.half?` (${W.half==='am'?'morning':'afternoon'})`:''}</dd><dt>Counted</dt><dd>${esc(dl(n))}</dd><dt>Back at work</dt><dd>${esc(fdw(backAt(r)))}</dd><dt>Approver</dt><dd>${esc(approver())}</dd></dl></div>
${a!=null?`<div class="note">${ic('info',18)}<span${a-n<0?' class="warn"':''}>${T[k].c} balance after this request: ${esc(dl(a-n))}.${a-n<0?' That is more than you have.':''}</span></div>`:''}
${clash?`<div class="note warn">${ic('info',18)}You already have leave on ${esc(rRange(clash))}.</div>`:''}
<p class="msg" role="status">${esc(W.msg||'')}</p>`;
    h+=foot(`<button class="btn d" data-act="wstep" data-s="2">Back</button>`,`<button class="btn p" data-act="wsend">Send for approval</button>`);
  }else{
    h+=`<div class="card done"><div class="ok">${ic('chk',22)}</div><h2>Request sent</h2><p class="mu">${esc(approver())} can see it now. You'll find the answer under My requests.${W.msg?' '+esc(W.msg):''}</p><div class="btns mid"><a class="btn p" href="#requests">My requests</a><button class="btn" data-act="wnew">Apply again</button></div></div>`;
  }
  return h;
}
function wDay(s){
  const t=T[W.type];W.msg='';
  if(t.cnt==='cal'){
    if(!W.dates.length||W._end){const n=t.d||1;W.dates=[];for(let i=0;i<n;i++)W.dates.push(add(s,i));W._end=false;W.msg=n>1?`Filled ${n} days from ${fd(s)}. Tap another day to change the last day.`:''}
    else{const a=W.dates[0];W.dates=[];if(s<a)W.dates.push(s);else for(let x=a;x<=s;x=add(x,1))W.dates.push(x);W._end=true}
  }else{
    if(!isWork(s)){const h=hols().get(s);W.msg=`${fdw(s)}: ${h?h+' (public holiday)':'Rest day'}.`}
    else if(W.dates.includes(s))W.dates=W.dates.filter(d=>d!==s);
    else W.dates=[...W.dates,s].sort();
    if(W.dates.length!==1)W.half='';
  }
}
async function prepFile(f){
  if(/^image\//.test(f.type)&&f.type!=='image/gif'){
    const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
    const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
    const sc=Math.min(1,1600/Math.max(img.width,img.height));
    const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    let q=.82,d=cv.toDataURL('image/jpeg',q);
    while(d.length>1.9e6&&q>.4){q-=.12;d=cv.toDataURL('image/jpeg',q)}
    return {name:f.name.replace(/\.[^.]+$/,'')+'.jpg',mime:'image/jpeg',data:d.split(',')[1]};
  }
  if(f.type!=='application/pdf')throw new Error('Attach a photo or a PDF.');
  if(f.size>1572864)throw new Error('The PDF must be under 1.5 MB. A photo of the slip works too.');
  const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
  return {name:f.name,mime:'application/pdf',data:String(d).split(',')[1]};
}
async function upload(reqId,files){
  const bad=[];
  for(const f of files){
    try{const p=await prepFile(f);const r=await api('doc',{req_id:reqId,...p});if(r.error)bad.push(f.name+': '+r.error)}
    catch(e){bad.push(f.name+': '+(e&&e.message||'could not be read'))}
  }
  return bad;
}
async function wSend(btn){
  btn.disabled=true;btn.textContent='Sending…';W.msg='';
  const ds=[...W.dates].sort(),cal=T[W.type].cnt==='cal';
  const r=await api('request',{type:W.type,dates:ds,start:ds[0],end:ds[ds.length-1],half:W.half,reason:W.reason,standin:W.standin,contact:W.contact}).catch(()=>({error:"Couldn't send. Check your connection and try again."}));
  if(r.error){W.msg=r.error;if(r._status===401)return showLogin();draw(1);return}
  let bad=[];if(FILES.length)bad=await upload(r.id,FILES);
  FILES=[];W={step:4,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:'',msg:bad.length?'Some files were not attached: '+bad.join('; '):''};
  void cal;
  await load();
}

/* urgent */
function vUrgent(){
  if(!S.me)return needStaff('Urgent leave');
  const ok=isWork(TODAY);
  return `<a class="lnk back" href="#home">${ic('back',18)}Home</a>
<h1 class="h1 mt12">Urgent leave</h1><p class="sub">For today, ${esc(fdw(TODAY))}, a full day. ${esc(approver())} sees it straight away, marked urgent. Add the details and any certificate when you're back.</p>
${ok?'':`<div class="note warn">${ic('info',18)}Today isn't a working day, so there's nothing to apply for.</div>`}
<p class="lbl">Leave type</p>${TYPES.filter(t=>t.urg).map(t=>`<button class="opt" role="radio" aria-checked="${W.utype===t.k}" data-act="utype" data-k="${t.k}"><span class="r"></span>${chip(t.k)}${t.n}<span class="av">${esc(availTxt(t.k))}</span></button>`).join('')}
<label class="lbl" for="u_r">Reason</label><textarea class="fi" id="u_r" data-w="ureason" maxlength="500" placeholder="e.g. Fever since last night">${esc(W.ureason||'')}</textarea>
<p class="${W.uok?'mu':'msg'}" role="status">${esc(W.umsg||'')}</p>
<div class="btns"><button class="btn p" data-act="usend" ${ok&&W.utype?'':'disabled'}>Send now</button></div>`;
}
async function uSend(btn){
  btn.disabled=true;
  const r=await api('request',{type:W.utype,dates:[TODAY],start:TODAY,end:TODAY,reason:W.ureason||'',urgent:true}).catch(()=>({error:"Couldn't send. Check your connection and try again."}));
  if(r.error){W.umsg=r.error;W.uok=false;if(r._status===401)return showLogin()}
  else{W.utype='';W.ureason='';W.uok=true;W.umsg='Sent. Get well soon. Open it under My requests to add a certificate later.';await load();return}
  draw(1);
}

/* calendar */
function teamEntries(){
  const out=[];
  if(S.admin){for(const r of S.all){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}
  else{for(const c of S.team)out.push({...c,st:'approved'});for(const r of S.myReq){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}
  return out;
}
function vCalendar(){
  let ents=teamEntries();if(C.who==='me')ents=ents.filter(e=>e.staff_id===S.me);
  const hl=hols(),seeType=e=>S.admin||e.staff_id===S.me;
  const at=s=>ents.filter(e=>covers(e,s)&&(T[e.type]&&T[e.type].cnt==='cal'||isWork(s)));
  let title,body;
  if(C.view==='year'){
    const y=+C.cur.slice(0,4);title=String(y);
    body=`<div class="yr">${Array.from({length:12},(_,m)=>`<button class="ym" data-act="cmonth" data-d="${y}-${pad(m+1)}-01"><b>${new Date(y,m,1).toLocaleDateString('en-GB',{month:'short'})}</b><div class="gr">${monthCells(y,m,s=>`<span class="${[isWork(s)?'w':'',hl.has(s)?'h':at(s).length?'l':'',s===TODAY?'t':''].join(' ')}">${+s.slice(8)}</span>`)}</div></button>`).join('')}</div>`;
  }else{
    const cell=s=>{const e=at(s),mine=e.some(x=>x.staff_id===S.me&&x.st!=='pending');return `<button class="${['dc',hl.has(s)?'hol':!isWork(s)?'rest':'',mine?'mine':'',s===TODAY?'today':'',s===C.sel?'sel':''].join(' ')}" data-act="cday" data-d="${s}" aria-label="${esc(fdw(s))}${e.length?', '+e.length+' on leave':''}"><span class="n">${+s.slice(8)}</span><span class="bars">${e.slice(0,3).map(x=>`<i class="t-${seeType(x)?esc(x.type):'off'}${x.st==='pending'?' p':''}"></i>`).join('')}</span>${e.length>3?`<span class="more">+${e.length-3}</span>`:''}</button>`};
    const hd=['M','T','W','T','F','S','S'].map(d=>`<div class="dh">${d}</div>`).join('');
    if(C.view==='week'){title='Week of '+fd(C.cur);body=`<div class="gr">${hd}${Array.from({length:7},(_,i)=>cell(add(C.cur,i))).join('')}</div>`}
    else{const [y,m]=C.cur.split('-').map(Number);title=new Date(y,m-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'});body=`<div class="gr">${hd}${monthCells(y,m-1,cell)}</div>`}
    const e=at(C.sel);
    body+=`<div class="day"><h3>${esc(fdw(C.sel))}</h3>${hl.has(C.sel)?`<div class="ev h"><b>${esc(hl.get(C.sel))}</b><div class="mu">Public holiday, all day</div></div>`:''}${!isWork(C.sel)&&!hl.has(C.sel)?'<p class="mu">Rest day.</p>':''}
${e.map(x=>`<div class="ev l${x.st==='pending'?' p':''}">${seeType(x)?chip(x.type):offChip}<b>${esc(nm(x.staff_id))}</b><span class="mu">${x.st==='pending'?'Pending':seeType(x)?esc(tn(x.type)):'On leave'}${x.half?' · half day':''}</span></div>`).join('')}
${!e.length&&isWork(C.sel)?'<p class="mu">Nobody is on leave this day.</p>':''}
${S.me&&isWork(C.sel)&&C.sel>=add(TODAY,-30)?`<button class="btn" data-act="capply" data-d="${C.sel}">${ic('cal',18)}Apply for leave on this day</button>`:''}</div>`;
  }
  return `<div class="ctb"><button class="ib" data-act="copts" aria-label="Calendar options">${ic('menu')}</button><button class="ib" data-act="cnav" data-d="-1" aria-label="Previous">${ic('l')}</button><h2>${esc(title)}</h2><button class="ib" data-act="cnav" data-d="1" aria-label="Next">${ic('r')}</button><button class="btn" data-act="ctoday">Today</button></div>${body}`;
}
function cOpts(){
  openSheet(`<div class="sh"><h2>Calendar options</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<p class="lbl f">View</p><div class="seg m0">${[['year','Year'],['month','Month'],['week','Week']].map(([v,l])=>`<button data-act="cview" data-v="${v}" aria-pressed="${C.view===v}">${l}</button>`).join('')}</div>
${S.me?`<p class="lbl">Show</p>${[['all','Everyone'],['me','Only me']].map(([v,l])=>`<button class="opt" role="radio" aria-checked="${C.who===v}" data-act="cwho" data-v="${v}"><span class="r"></span>${l}</button>`).join('')}`:''}
<p class="mu">${S.staff.filter(s=>s.active!==0).length} people on this calendar. Public holidays and rest days come from the clinic's leave settings. Tap a day to see who's off.</p>`);
}

/* documents, me, help */
function vDocs(){
  if(!S.me)return needStaff('My documents');
  const all=S.docs.map(d=>({d,r:S.myReq.find(r=>r.id===d.req_id)})).filter(x=>x.r);
  return `<h1 class="h1">My documents</h1><p class="sub">Every document on your leave requests. Open a file to view it, or its leave to see the request.</p>
<div class="mt16">${all.length?all.map(({d,r})=>`<div class="card">${docRow(d)}<p class="mu">${chip(r.type)} ${esc(tn(r.type))} · ${esc(rRange(r))} <button class="lnk" data-act="req" data-id="${esc(r.id)}">Open leave</button></p></div>`).join(''):'<div class="card"><p class="empty">You have no documents yet. Documents you add to a leave request appear here.</p></div>'}</div>`;
}
function vMe(){
  if(!S.me)return needStaff('Me');
  const p=profOf(S.me),me=S.staff.find(s=>s.id===S.me)||{};
  return `<h1 class="h1">${esc(nm(S.me))}</h1><p class="sub">${esc(me.role||'Staff')} · ${esc(S.code||'')}</p>
<div class="card mt16"><div class="kv">Start date<b>${esc(fdy(p.join)||'Not set yet')}</b></div><div class="kv">Years of service<b>${okd(p.join)?esc(svc(p.join).toFixed(1)):'–'}</b></div><div class="kv">Approver<b>${esc(approver())}</b></div></div>
<h2 class="h2">Entitlements for ${YEAR}</h2><div class="card">${ENT.map(t=>`<div class="kv"><span class="ttl n">${chip(t.k)}${t.n}</span><b>${esc(dl(ent(S.me,t.k)))}</b></div>`).join('')}</div>
<p class="mu">The clinic manager sets your start date and entitlements. Ask them if something looks wrong. To change your PIN, open Attendance and tap Akaun.</p>`;
}
function vHelp(){
  return `<h1 class="h1">Help</h1><div class="card mt16">${[
    ['Apply for leave','Tap the green + button. Pick the leave type, tap the dates on the calendar, add a reason, then send it for approval.'],
    ['Sick today?','Use Urgent leave on the Home page. It sends a full day for today straight away. Add your MC slip later from My requests.'],
    ['Change your mind','Open the request in My requests. You can cancel a pending request, or ask to cancel leave that was already approved.'],
    ['Balances','Annual leave and emergency leave come from the same balance. Rest days and public holidays aren\'t counted.'],
    ['Attendance','Tap the clock at the top to go back to attendance. Staff go to clock in or out with the same PIN; the clinic manager goes back to Attendance admin.'],
    ['Team calendar','See who is off on any day, by year, month or week. Colleagues see that you\'re off, not why.']
  ].map(([a,b])=>`<h3 class="mt12">${a}</h3><p class="mu">${b}</p>`).join('')}</div>`;
}

/* ---------- manager ---------- */
function pendList(){
  return S.all.filter(r=>{const s=status(r);return s==='pending'||s==='cancelreq'})
    .sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0)||(a.start||'').localeCompare(b.start||''));
}
let PEND=[],HIST=[];
function vApprovals(){
  if(!S.admin)return mgrOnly('Approvals');
  PEND=pendList();
  HIST=S.all.filter(r=>r.decided_at&&r.status!=='pending').sort((a,b)=>b.decided_at-a.decided_at).slice(0,40);
  const ents=teamEntries();
  return `<h1 class="h1">Approvals</h1><p class="sub">${PEND.length?PEND.length+' waiting for you':'Nothing waiting'}</p><div class="mt16">
${PEND.map((r,i)=>{
    const s=status(r),u=usage(reqsOf(r.staff_id)),k=T[r.type].from||r.type,a=avail(r.staff_id,u,r.type),n=countDays(r);
    const also=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&live(e.st)&&datesOf(r).some(d=>covers(e,d))).map(e=>first(nm(e.staff_id))))];
    const ds=S.adocs.filter(d=>d.req_id===r.id);
    return `<div class="card ap"><div class="sh m0"><h2 class="ttl h18">${esc(nm(r.staff_id))}</h2><span class="st ${s}">${s==='cancelreq'?'Wants to cancel':r.urgent?'Urgent':'Pending'}</span></div>
<p class="ttl n mt8">${chip(r.type)}${esc(tn(r.type))}</p>
<div class="chk s"><dl><dt>Dates</dt><dd>${esc(rRange(r))}${r.half?` (${r.half==='am'?'morning':'afternoon'})`:''}</dd><dt>Counted</dt><dd>${esc(dl(n))}</dd>${r.reason?`<dt>Reason</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>Stand-in</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>Contact</dt><dd>${esc(r.contact)}</dd>`:''}<dt>Sent</dt><dd>${esc(fts(r.created_at))}</dd>${a!=null&&s==='pending'?`<dt>${T[k].c} balance</dt><dd${a-n<0?' class="warn"':''}>${esc(nf(a))} → ${esc(nf(a-n))} after</dd>`:''}${also.length?`<dt>Also off</dt><dd class="warn">${esc(also.join(', '))}</dd>`:''}</dl></div>
${ds.length?`<div class="files">${ds.map(docRow).join('')}</div>`:''}
<div class="act"><input class="fi" id="note${i}" placeholder="Note to ${esc(first(nm(r.staff_id)))} (optional)" aria-label="Note" maxlength="300">${s==='cancelreq'?`<button class="btn p" data-act="dec" data-i="${i}" data-v="cancel_ok">Cancel the leave</button><button class="btn" data-act="dec" data-i="${i}" data-v="cancel_no">Keep it</button>`:`<button class="btn p" data-act="dec" data-i="${i}" data-v="approved">Approve</button><button class="btn" data-act="dec" data-i="${i}" data-v="rejected">Reject</button>`}</div></div>`;
  }).join('')||'<div class="card"><p class="empty">New requests appear here.</p></div>'}</div>
<h2 class="h2">Recent decisions</h2>${HIST.map((r,i)=>{const s=status(r);return `<div class="rq">${chip(r.type)}<span class="t"><b>${esc(nm(r.staff_id))}</b><span class="mu">${esc(rRange(r))} · ${esc(dl(countDays(r)))}${r.note?' · '+esc(r.note):''}</span></span><span class="st ${s}">${STL[s]}</span>${r.status==='approved'||r.status==='rejected'?`<button class="btn d" data-act="undo" data-i="${i}">Undo</button>`:''}</div>`}).join('')||'<p class="empty">No decisions yet.</p>'}`;
}
const mgrOnly=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">Only the clinic manager can open this. <a class="lnk" href="/admin">Log in to admin</a>, then come back.</p></div>`;
async function decide(r,act,note,btn){
  if(btn)btn.disabled=true;
  const x=await adm('decide',{id:r.id,action:act,note}).catch(()=>({error:"Couldn't save. Check your connection."}));
  if(x.error){flash(x.error);if(btn)btn.disabled=false;return}
  await load();
}
const staffIds=()=>S.staff.filter(s=>s.active).map(s=>s.id);
function vStaff(){
  if(!S.admin)return mgrOnly('Staff');
  const ids=staffIds();
  return `<div class="sh"><h1 class="h1">Staff</h1><button class="btn" data-act="csv">Copy year summary</button></div>
<p class="mu">Everyone from the attendance app is here, with the same code and PIN. Add or remove staff in <a class="lnk" href="/admin">Attendance admin</a>. Leave a box empty to use the default: annual and sick leave follow the Employment Act by years of service, and annual leave is prorated in the year someone joins. Put carried-forward days in Adjustments.</p>
${ids.map(id=>{const p=S.profiles[id]||{join:'',ent:{},adj:{}},u=usage(reqsOf(id)),s=S.staff.find(x=>x.id===id);
  return `<div class="card"><h2 class="h18">${esc(nm(id))} <span class="mu">${esc(s.code)} · ${esc(s.role||'')}</span></h2><p class="mu">AL ${esc(nf(avail(id,u,'annual')))} left · MC ${esc(nf(avail(id,u,'sick')))} left · unpaid ${esc(nf(u.unpaid.used))} taken (${YEAR})${okd(p.join)?'':' · <span class="warn">start date not set</span>'}</p>
<label class="lbl" for="sj${id}">Start date</label><input class="fi" type="date" id="sj${id}" value="${esc(okd(p.join)?p.join:'')}">
<div class="ents">${ENT.map(t=>`<div><label class="lbl" for="se${id}_${t.k}">${t.n}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="se${id}_${t.k}" value="${esc((p.ent||{})[t.k]??'')}" placeholder="${esc(nf(ent(id,t.k)??0))}"></div>`).join('')}<div><label class="lbl" for="sa${id}">AL adjustments</label><input class="fi" type="number" step="0.5" inputmode="decimal" id="sa${id}" value="${esc((p.adj||{}).annual??'')}" placeholder="0"></div></div>
<div class="btns mb0"><button class="btn p" data-act="ssave" data-id="${id}">Save</button><span class="mu" id="sm${id}" role="status"></span></div></div>`}).join('')||'<div class="card"><p class="empty">No active staff. Add them in Attendance admin.</p></div>'}`;
}
async function sSave(id,btn){
  const e={};ENT.forEach(t=>{const v=$(`se${id}_${t.k}`).value;if(v!=='')e[t.k]=Math.max(0,+v)});
  const av=$('sa'+id).value;btn.disabled=true;
  const x=await adm('staff',{staff_id:id,join:$('sj'+id).value,ent:e,adj:av!==''?{annual:+av}:{}}).catch(()=>({error:"Couldn't save."}));
  btn.disabled=false;
  if(x.error){$('sm'+id).textContent=x.error;return}
  await load(true);const m=$('sm'+id);if(m)m.textContent='Saved';
}
function csv(btn){
  const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const rows=[['Code','Name','Position','Start date',...ENT.flatMap(t=>[t.n+' entitled',t.n+' taken']),'AL adjustments','Emergency taken','Unpaid taken']];
  for(const id of staffIds()){const s=S.staff.find(x=>x.id===id),p=S.profiles[id]||{},u=usage(reqsOf(id));rows.push([s.code,nm(id),s.role||'',p.join||'',...ENT.flatMap(t=>[ent(id,t.k),u[t.k].used]),adj(id,'annual'),u.emergency.used,u.unpaid.used])}
  navigator.clipboard.writeText(rows.map(r=>r.map(q).join(',')).join('\n')).then(()=>btn.textContent='Copied',()=>btn.textContent="Couldn't copy");
  setTimeout(()=>btn.textContent='Copy year summary',2500);
}
function vSettings(){
  if(!S.admin)return mgrOnly('Leave settings');
  const s=S.cfg;if(!HOL)HOL=[...(s.holidays||[])].filter(h=>okd(h.date)).sort((a,b)=>a.date.localeCompare(b.date));
  return `<h1 class="h1">Leave settings</h1>
<div class="card mt16"><label class="lbl f" for="s_ap">Approver shown to staff</label><input class="fi" id="s_ap" maxlength="80" value="${esc(s.approver||'')}" placeholder="e.g. Hafiz (Clinic manager)">
<p class="lbl">Working days</p><div class="wdays">${[1,2,3,4,5,6,0].map(d=>`<label class="cb"><input type="checkbox" id="wd${d}" ${(s.workdays||[]).includes(d)?'checked':''}>${DOW[d]}</label>`).join('')}</div>
<p class="lbl">Default entitlements (days a year)</p><div class="ents">${ENT.map(t=>`<div><label class="lbl" for="df_${t.k}">${t.n}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="df_${t.k}" value="${esc((s.defaults||{})[t.k]??'')}" placeholder="${t.k==='annual'||t.k==='sick'?'By service':esc(t.d)}"></div>`).join('')}</div>
<div class="btns mb0"><button class="btn p" data-act="setsave">Save settings</button><span class="mu" id="s_msg" role="status"></span></div></div>
<div class="card"><h2 class="h18">Public holidays</h2><p class="mu">Not counted as leave. Press Save settings after changes.</p>
<div class="two"><div><label class="lbl" for="h_d">Date</label><input class="fi" type="date" id="h_d"></div><div><label class="lbl" for="h_n">Name</label><input class="fi" id="h_n" maxlength="60" placeholder="e.g. Hari Raya Aidilfitri"></div></div>
<div class="btns"><button class="btn" data-act="hadd">Add holiday</button></div>
${HOL.map((h,i)=>`<div class="hol"><b>${esc(h.name)}</b><span>${esc(fdw(h.date))} <button class="lnk" data-act="hdel" data-i="${i}">Remove</button></span></div>`).join('')||'<p class="empty">No holidays yet.</p>'}</div>`;
}
async function setSave(){
  const defs={};ENT.forEach(t=>{const v=$('df_'+t.k).value;if(v!=='')defs[t.k]=Math.max(0,+v)});
  $('s_msg').textContent='Saving…';
  const x=await adm('cfg',{approver:$('s_ap').value.trim(),workdays:[0,1,2,3,4,5,6].filter(d=>$('wd'+d).checked),holidays:HOL||[],defaults:defs}).catch(()=>({error:"Couldn't save."}));
  if(x.error){$('s_msg').textContent=x.error;return}
  HOL=null;await load(true);const m=$('s_msg');if(m)m.textContent='Saved.';
}

/* ---------- menu ---------- */
function menu(){
  const it=(v,i,l)=>`<a class="mi" href="#${v}" ${S.view===v?'aria-current="page"':''}>${ic(i)}${l}</a>`;
  const me=S.staff.find(s=>s.id===S.me);
  openSheet(`<div class="sh"><h2>Menu</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
${it('home','home','Home')}${S.admin?`<a class="mi" href="/admin">${ic('clock')}Attendance admin</a>`:''}${S.me?`<a class="mi" href="/">${ic('clock')}My attendance (clock in / out)</a>`:''}
${S.me?`<p class="mg">MY LEAVE</p>${it('apply','plus','Apply')}${it('requests','list','My requests')}${it('documents','doc','My documents')}`:''}
<p class="mg">TEAM</p>${it('calendar','cal','Team calendar')}
${S.admin?`<p class="mg">MANAGER</p>${it('approvals','shd','Approvals')}${it('staff','ppl','Staff leave')}${it('settings','set','Leave settings')}`:''}
<p class="mg">ME</p>${S.me?it('me','user','Me'):''}${it('help','help','Help')}
<div class="foot"><b>${esc(S.me?nm(S.me):'Clinic manager')}</b><div class="mu">${esc(me?(me.role||'Staff')+' · '+me.code:'Admin')}</div>${S.me?`<button class="btn block" data-act="logout">${ic('out',18)}Log out</button>`:`<button class="btn block" data-act="showlogin">Staff log in</button>`}</div>`,true);
}

/* ---------- shell ---------- */
const VIEWS={home:vHome,requests:vRequests,apply:vApply,urgent:vUrgent,calendar:vCalendar,documents:vDocs,me:vMe,help:vHelp,approvals:vApprovals,staff:vStaff,settings:vSettings};
function openSheet(html,full){$('sp').innerHTML=html;$('sheet').classList.toggle('full',!!full);$('sheet').classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const b=$('sp').querySelector('.x');if(b)b.focus()},30)}
function closeSheet(){$('sheet').classList.remove('on');document.body.classList.remove('lock')}
let held=false;
function draw(force){
  if(!S.loaded)return;
  const a=document.activeElement;
  if(!force&&a&&$('view').contains(a)&&a.matches('input,textarea,select')){held=true;return}
  held=false;
  $('view').innerHTML=(VIEWS[S.view]||vHome)();
  document.querySelectorAll('.nav [data-n]').forEach(n=>n.dataset.n===S.view?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  const p=S.admin?pendList().length:0;$('bb').hidden=!p;$('bb').textContent=p;
}
function route(){
  let v=location.hash.slice(1)||'home';
  if(!VIEWS[v])v='home';
  if(v!==S.view){if(v==='apply'&&W.step===4)W.step=1;if(v==='settings')HOL=null;window.scrollTo(0,0)}
  S.view=v;closeSheet();draw(true);
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(held){const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea,select')))draw()}},0));
function flash(t){$('st').textContent=t||''}

function showLogin(){
  closeSheet();$('view').hidden=true;$('nav').hidden=true;$('login').hidden=false;
  setTimeout(()=>$('code').focus(),50);
}
async function load(force){
  TODAY=ymd(myNow());YEAR=+TODAY.slice(0,4);
  const [st,ad]=await Promise.all([api('state').catch(()=>({_status:0})),adm('state').catch(()=>({_status:0}))]);
  if(st._status===0&&ad._status===0){flash('No internet connection. Showing the last data.');return}
  flash('');
  S.admin=ad._status===200&&!ad.error;
  if(st._status===200&&!st.error){
    S.me=st.me.id;S.code=st.me.code;S.cfg=st.cfg;S.profile=st.profile;S.myReq=st.mine;S.docs=st.docs;S.team=st.team;S.staff=st.staff;
  }else{S.me=null;S.myReq=[];S.docs=[];S.team=[]}
  if(S.admin){
    S.staff=ad.staff;S.cfg=ad.cfg;S.all=ad.reqs;S.profiles=ad.profiles;S.adocs=ad.docs;
    if(S.me){S.profile=S.profiles[S.me]||S.profile}
  }else{S.all=[];S.profiles={};S.adocs=[]}
  if(!S.me&&!S.admin){S.loaded=false;showLogin();return}
  $('login').hidden=true;$('view').hidden=false;$('nav').hidden=false;
  {const l=$('attLink');l.href=S.admin?'/admin':'/';l.title=S.admin?'Attendance admin':'Attendance';l.setAttribute('aria-label',S.admin?'Attendance admin':'Attendance (clock in and out)')}
  S.loaded=true;
  if(S.me)call('/api/me').then(a=>{if(a&&!a.error){S.att=a;if(S.view==='home')draw()}}).catch(()=>{});
  draw(force);
}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act,d=b.dataset;
  switch(a){
    case 'menu':menu();break;
    case 'close':closeSheet();break;
    case 'showlogin':showLogin();break;
    case 'logout':call('/api/logout',{}).then(()=>{S.me=null;closeSheet();load(true)});break;
    case 'filter':filterSheet();break;
    case 'fshow':F={sort:$('fs').value,types:[...document.querySelectorAll('[name=ft]:checked')].map(x=>x.value),sts:[...document.querySelectorAll('[name=fst]:checked')].map(x=>x.value),year:$('fy').value};closeSheet();draw(1);break;
    case 'freset':F={sort:'new',types:[],sts:[],year:''};closeSheet();draw(1);break;
    case 'req':reqSheet(d.id);break;
    case 'rcancel':b.disabled=true;api('cancel',{id:d.id}).then(x=>{if(x.error){$('rmsg').textContent=x.error;b.disabled=false;return}closeSheet();flash(x.ok?'Done.':'');load(true)});break;
    case 'wtype':if(W.type!==d.k){const wasCal=W.type&&T[W.type].cnt==='cal';W.type=d.k;W.dates=wasCal?[]:T[d.k].cnt==='cal'?W.dates.slice(0,1):W.dates.filter(isWork);W._end=false;W.half=''}draw(1);break;
    case 'wnext':W.msg='';W.step=Math.min(3,W.step+1);if(W.step===2&&T[W.type].cnt==='cal'&&W.dates.length===1){const s=W.dates[0];W.dates=[];wDay(s)}draw(1);window.scrollTo(0,0);break;
    case 'wstep':W.msg='';W.step=+d.s;draw(1);break;
    case 'wclose':W={step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''};FILES=[];location.hash='#home';break;
    case 'wnew':W={step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''};draw(1);break;
    case 'wm':{const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');const dt=pd(m);dt.setMonth(dt.getMonth()+ +d.d);W.m=ymd(dt);draw(1);break}
    case 'wday':wDay(d.d);draw(1);break;
    case 'whalf':W.half=d.v;draw(1);break;
    case 'wrmf':FILES.splice(+d.i,1);draw(1);break;
    case 'wsend':wSend(b);break;
    case 'utype':W.utype=d.k;W.umsg='';draw(1);break;
    case 'usend':uSend(b);break;
    case 'copts':cOpts();break;
    case 'cview':C.view=d.v;C.cur=d.v==='year'?C.sel.slice(0,4)+'-01-01':d.v==='week'?add(C.sel,-((pd(C.sel).getDay()+6)%7)):C.sel.slice(0,8)+'01';closeSheet();draw(1);break;
    case 'cwho':C.who=d.v;closeSheet();draw(1);break;
    case 'cnav':{const dt=pd(C.cur),n=+d.d;if(C.view==='year')dt.setFullYear(dt.getFullYear()+n);else if(C.view==='week')dt.setDate(dt.getDate()+7*n);else dt.setMonth(dt.getMonth()+n);C.cur=ymd(dt);if(C.view==='week')C.sel=C.cur;draw(1);break}
    case 'ctoday':C.sel=TODAY;C.cur=C.view==='year'?TODAY.slice(0,4)+'-01-01':C.view==='week'?add(TODAY,-((pd(TODAY).getDay()+6)%7)):TODAY.slice(0,8)+'01';draw(1);break;
    case 'cday':C.sel=d.d;draw(1);break;
    case 'cmonth':C.view='month';C.cur=d.d;C.sel=d.d.slice(0,7)===TODAY.slice(0,7)?TODAY:d.d;draw(1);break;
    case 'capply':W={step:1,type:'',dates:[d.d],half:'',reason:'',standin:'',contact:'',m:d.d.slice(0,8)+'01'};FILES=[];location.hash='#apply';break;
    case 'dec':{const r=PEND[+d.i];if(r)decide(r,d.v,$('note'+d.i).value,b);break}
    case 'undo':{const r=HIST[+d.i];if(r)decide(r,'undo','',b);break}
    case 'ssave':sSave(+d.id,b);break;
    case 'csv':csv(b);break;
    case 'setsave':setSave();break;
    case 'hadd':{const dt=$('h_d').value;if(!okd(dt))return;HOL=HOL.filter(h=>h.date!==dt);HOL.push({date:dt,name:$('h_n').value.trim().slice(0,60)||'Public holiday'});HOL.sort((x,y)=>x.date.localeCompare(y.date));draw(1);break}
    case 'hdel':HOL.splice(+d.i,1);draw(1);break;
  }
});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.w;if(k){W[k]=e.target.value;if(k==='ureason'){const b=document.querySelector('[data-act=usend]');if(b)b.disabled=!(isWork(TODAY)&&W.utype)}}});
document.addEventListener('change',e=>{
  const f=e.target.dataset&&e.target.dataset.file;if(!f||!e.target.files.length)return;
  const list=[...e.target.files];
  if(f==='w'){FILES.push(...list);draw(1)}
  else{const m=$('rmsg'),id=e.target.dataset.id;m.textContent='Uploading…';upload(id,list).then(async bad=>{await load(true);reqSheet(id);const m2=$('rmsg');if(m2)m2.textContent=bad.join('; ')})}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('bell').addEventListener('click',()=>{location.hash=S.admin?'#approvals':'#requests'});
$('loginForm').addEventListener('submit',e=>{
  e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;$('loginMsg').textContent='';
  call('/api/login',{code:$('code').value,pin:$('pin').value}).then(x=>{if(x.error){$('loginMsg').textContent=x.error;return}$('pin').value='';load(true)}).catch(()=>{$('loginMsg').textContent='No connection. Try again.'}).then(()=>{b.disabled=false});
});
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.loaded)load()});
setInterval(()=>{if(!document.hidden&&S.loaded)load()},90000);
(function ver(){const t=document.querySelector('meta[name=app-version]'),v=t&&t.content;if(!v)return;let c=0;const o=()=>{if(document.hidden||Date.now()-c<6e4)return;c=Date.now();fetch('/api/version',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.v&&j.v!==v&&!$('sheet').classList.contains('on')&&S.view!=='apply')location.reload()}).catch(()=>{})};document.addEventListener('visibilitychange',o);setInterval(o,3e5)})();
S.view=(location.hash.slice(1)||'home');
load(true).then(route);
})();
