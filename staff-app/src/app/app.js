(()=>{
"use strict";
/* ---------- language ---------- */
const LANG='en';
const x=(m,e)=>LANG==='en'?e:m;
const LOC=()=>LANG==='en'?'en-GB':'ms-MY';
const ERR={'Choose a leave type.':'Pilih jenis cuti.','Choose the first and last day.':'Pilih hari pertama dan terakhir.','Choose between 1 and 60 days.':'Pilih antara 1 hingga 60 hari.','Those dates fall on rest days or public holidays only.':'Tarikh itu hanya hari rehat atau cuti umum.','Those dates are too far away.':'Tarikh itu terlalu jauh.','Urgent leave is for today only.':'Cuti segera hanya untuk hari ini.','Request not found.':'Permohonan tidak dijumpai.',"This request can't be cancelled.":'Permohonan ini tidak boleh dibatalkan.','Attach a photo (JPG, PNG, WebP) or a PDF.':'Lampirkan gambar (JPG, PNG, WebP) atau PDF.','A request can have up to 5 documents.':'Satu permohonan boleh ada sehingga 5 dokumen.',"The file couldn't be read.":'Fail tidak dapat dibaca.','The file must be under 1.5 MB.':'Saiz fail mesti bawah 1.5 MB.','That request has changed. Reload and try again.':'Permohonan ini telah berubah. Muat semula dan cuba lagi.','Staff not found.':'Staff tidak dijumpai.'};
const EN={'Kod staff atau PIN salah.':'Wrong staff code or PIN.','Sila log masuk.':'Please log in.','Masukkan kod staff dan PIN (4–8 digit).':'Enter your staff code and PIN (4–8 digits).','Anda sudah clock in.':'You have already clocked in.','Anda belum clock in hari ini.':'You have not clocked in today.','Tunggu sebentar sebelum tekan lagi.':'Please wait a moment before pressing again.','Rekod sudah dihantar. Tunggu sebentar.':'Already recorded. Please wait a moment.','Lokasi diperlukan. Benarkan akses lokasi (GPS) untuk laman ini.':'Location is needed. Allow location (GPS) for this site.','PIN semasa salah.':'Current PIN is wrong.','Sila log masuk sebagai admin.':'Please log in as the manager.','Lengkapkan staff, jenis, tarikh dan masa.':'Choose the staff member, type, date and time.','Nota/sebab diperlukan untuk rekod manual.':'Give a reason for the manual record.','Masa tidak boleh pada masa hadapan.':"The time can't be in the future.",'Nyatakan sebab pembatalan.':'Give a reason for cancelling.','Rekod tidak dijumpai.':'Record not found.','Koordinat tidak sah.':"Those coordinates aren't valid.",'Radius mesti 30–2000 m.':'The radius must be 30–2000 m.','Had ketepatan mesti 20–2000 m.':'The GPS accuracy limit must be 20–2000 m.','Tempoh ihsan mesti 0–120 minit.':'The grace period must be 0–120 minutes.','Kata laluan semasa salah.':'The current password is wrong.','Nama diperlukan.':'Enter a name.','Kod sudah digunakan.':'That staff code is already used.','Kod hanya huruf/nombor (2–12).':'The code can only be letters and numbers (2–12).','Staff tidak dijumpai.':'Staff member not found.','Terlalu banyak cubaan.':'Too many attempts. Try again later.'};
function tr(m){m=String(m||'');if(/^Kata laluan baharu mesti/.test(m))return 'The new password must be at least 10 characters.';if(/^PIN/.test(m)&&/digit/.test(m)&&LANG==='en'&&!/^PIN semasa/.test(m))return 'The PIN must be 4–8 digits and not too simple (like 1234 or 0000).';if(LANG==='ms'){if(ERR[m])return ERR[m];const k=m.match(/^You already have leave on (\S+)\.$/);if(k)return 'Anda sudah ada cuti pada '+k[1]+'.';return m}
  if(EN[m])return EN[m];if(/^Terlalu banyak cubaan/.test(m))return 'Too many attempts. Try again later.';const d=m.match(/^Anda berada (\d+) m dari klinik/);if(d)return `You are ${d[1]} m from the clinic. Clock in/out only works near the clinic.`;if(/^Lokasi kurang tepat/.test(m))return 'Your location is not precise enough. Turn on GPS / precise location and try again.';return m}

/* ---------- constants ---------- */
const TYPES=[
  {k:'annual',c:'AL',n:['Cuti tahunan','Annual leave'],cnt:'work'},
  {k:'emergency',c:'EL',n:['Cuti kecemasan','Emergency leave'],cnt:'work',from:'annual',urg:1},
  {k:'sick',c:'MC',n:['Cuti sakit (MC)','Medical leave (MC)'],cnt:'work',urg:1},
  {k:'hosp',c:'H',n:['Cuti hospital','Hospitalisation leave'],cnt:'work',d:60,urg:1},
  {k:'maternity',c:'ML',n:['Cuti bersalin','Maternity leave'],cnt:'cal',d:98},
  {k:'paternity',c:'PL',n:['Cuti paterniti','Paternity leave'],cnt:'cal',d:7},
  {k:'replace',c:'RL',n:['Cuti ganti','Replacement leave'],cnt:'work',earned:1},
  {k:'festive',c:'CP',n:['Cuti peristiwa','Festive leave (cuti peristiwa)'],cnt:'work',d:0},
  {k:'unpaid',c:'UL',n:['Cuti tanpa gaji','Unpaid leave'],cnt:'work',d:null}
];
const T=Object.fromEntries(TYPES.map(t=>[t.k,t]));
const ENT=TYPES.filter(t=>!t.from&&t.k!=='unpaid'&&!t.earned);
const STL={pending:['Menunggu','Pending'],approved:['Diluluskan','Approved'],rejected:['Ditolak','Rejected'],cancelled:['Dibatalkan','Cancelled'],cancelreq:['Minta batal','Cancellation requested']};
const stl=s=>x(...STL[s]);
const I={x:'M6 6l12 12M18 6 6 18',l:'M15 18l-6-6 6-6',r:'M9 18l6-6-6-6',cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',th:'M10 14V4a2 2 0 1 1 4 0v10a4 4 0 1 1-4 0z',flt:'M4 6h16M7 12h10M10 18h4',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01',home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',plus:'M12 5v14M5 12h14',list:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',doc:'M6 3h9l4 4v14H6zM14 3v5h5',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',shd:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',ppl:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-5-6.7',set:'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',menu:'M4 6h16M4 12h16M4 18h16',clip:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',chk:'M5 12l5 5L20 7',back:'M19 12H5M11 18l-6-6 6-6',clock:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M9 2h6',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',chart:'M3 21h18M7 17v-6M12 17V6M17 17v-9',dl:'M12 3v12M7 10l5 5 5-5M5 21h14',phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',key:'M15 7a4 4 0 1 1-3.9 5H3v4h3v-2h2v2h3.1A4 4 0 0 1 15 7z',wifi:'M2 8.8a15 15 0 0 1 20 0M5.5 12.4a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01',flag:'M5 21V4M5 4h11.5l-2 4 2 4H5',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4',pay:'M3 6h18v13H3zM3 10h18M7 15h4M16 15h1',prn:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z'};
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const okd=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'');
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
let SKEW=0;
const myNow=()=>new Date(Date.now()+SKEW+8*36e5+new Date().getTimezoneOffset()*6e4);
let TODAY=ymd(myNow()),YEAR=+TODAY.slice(0,4);
// the clinic's work day: clock-ins before 5am belong to the previous day's shift
const WDAY=()=>ymd(new Date(myNow().getTime()-5*36e5));
const fdw=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
const fdl=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';
const fdy=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'}):'';
const fd=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short'}):'';
const fm=(y,m)=>new Date(y,m,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'});
const fts=ts=>ts?fdy(ymd(new Date(ts))):'';
const hm=ts=>ts?new Date(ts).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'}):'';
const nf=n=>String(Math.round(n*2)/2);
const dl=n=>nf(n)+' '+x('hari',n==1?'day':'days');
const hrs=ms=>{const m=Math.round(ms/6e4);return Math.floor(m/60)+x('j ','h ')+pad(m%60)+'m'};
const chip=k=>{const t=T[k]||T.annual;return `<span class="chip t-${t.k}">${t.c}</span>`};
const offChip=()=>`<span class="chip t-off">${x('CUTI','OFF')}</span>`;
const tn=k=>x(...(T[k]||T.annual).n);
const tc=s=>String(s||'').trim().split(/\s+/).map(w=>w&&w===w.toLowerCase()?w[0].toUpperCase()+w.slice(1):w).join(' ');

/* ---------- state ---------- */
const S={me:null,admin:false,cfg:{approver:'',workdays:[1,2,3,4,5],holidays:[],defaults:{}},staff:[],profile:{join:'',ent:{},adj:{}},myReq:[],docs:[],team:[],all:[],profiles:{},adocs:[],att:null,today:null,sec:null,view:'home',loaded:false};
const blankW=()=>({step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''});
let W=blankW(),FILES=[];
let C={view:'month',cur:TODAY.slice(0,8)+'01',sel:TODAY,who:'all'};
let F={sort:'new',types:[],sts:[],year:''};
let HOL=null,PK=null,REP={month:TODAY.slice(0,7),data:null,busy:false};
let PUNCH={busy:false,arm:0,msg:'',ok:false};
let INSTALL=null;

/* ---------- api ---------- */
function call(url,body){
  const o={method:body?'POST':'GET',credentials:'same-origin',headers:{'X-Req':'1','X-Lang':LANG}};
  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}
  return fetch(url,o).then(r=>r.json().catch(()=>({})).then(j=>{if(j&&j.error)j.error=tr(j.error);return Object.assign(j,{_status:r.status})}));
}
const api=(p,b)=>call('/api/leave/'+p,b);
const adm=(p,b)=>call('/api/admin/leave/'+p,b);

/* ---------- maths ---------- */
const hols=()=>new Map((S.cfg.holidays||[]).filter(h=>okd(h.date)).map(h=>[h.date,h.name||x('Cuti umum','Public holiday')]));
const isWork=s=>(S.cfg.workdays||[1,2,3,4,5]).includes(pd(s).getDay())&&!hols().has(s);
const datesOf=r=>(r.dates||[]).filter(okd);
const covers=(r,s)=>datesOf(r).includes(s);
function countDays(r,pre){
  const t=T[r.type]||T.annual;
  let ds=datesOf(r);if(pre)ds=ds.filter(d=>d.startsWith(pre));
  const n=t.cnt==='cal'?ds.length:ds.filter(isWork).length;
  return r.half&&n?0.5:n;
}
const status=r=>r.status==='approved'&&r.cancel_req?'cancelreq':(r.status||'pending');
const live=s=>s==='approved'||s==='cancelreq';
const profOf=id=>(id===S.me&&!S.admin?S.profile:S.profiles[id]||(id===S.me?S.profile:null))||{join:'',ent:{},adj:{}};
const svc=j=>okd(j)?(Date.now()-pd(j))/31557600000:0;
function autoEnt(join,k){const y=svc(join);if(k==='annual')return y>=5?16:y>=2?12:8;if(k==='sick')return y>=5?22:y>=2?18:14;return T[k].d??null}
const phw=id=>((id===S.me&&!S.admin?S.phw:(S.phwAll||{})[id]||(id===S.me?S.phw:null))||[]).filter(d=>d.startsWith(String(YEAR))).sort();
function ent(id,k){
  if(k==='replace')return phw(id).length;
  const p=profOf(id),o=p.ent&&p.ent[k];
  if(o!==undefined&&o!==null&&o!=='')return +o;
  const df=S.cfg.defaults&&S.cfg.defaults[k];
  let e=(df!==undefined&&df!==null&&df!=='')?+df:autoEnt(p.join,k);
  if(k==='annual'&&e!=null&&okd(p.join)&&+p.join.slice(0,4)===YEAR)e=Math.floor(e*(12-pd(p.join).getMonth())/12*2)/2;
  return e;
}
const adj=(id,k)=>+((profOf(id).adj||{})[k]||0);
const reqsOf=id=>id===S.me&&!S.admin?S.myReq:S.all.filter(r=>r.staff_id===id);
function usage(reqs,pre){
  const u={};TYPES.forEach(t=>u[t.k]={used:0,pend:0});pre=pre||String(YEAR);
  for(const r of reqs||[]){if(!u[r.type])continue;const s=status(r),n=countDays(r,pre);if(live(s))u[r.type].used+=n;else if(s==='pending')u[r.type].pend+=n}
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
const nm=id=>{const s=S.staff.find(v=>v.id===id);return s?tc(s.name):(id===S.me?x('Anda','You'):x('Staff','Staff member'))};
const first=s=>{const w=String(s).split(' ');return /^dr\.?$/i.test(w[0])&&w[1]?w[0]+' '+w[1]:w[0]};
const approver=()=>S.cfg.approver||x('Pengurus klinik','The clinic manager');
const sexOf=id=>profOf(id).gender||'';
const hasType=(id,k)=>{const g=sexOf(id);if(k==='maternity'&&g==='M'||k==='paternity'&&g==='F')return usage(reqsOf(id))[k].used>0;return !(k==='festive'||k==='replace')||ent(id,k)>0||usage(reqsOf(id))[k].used>0};
const NOTICE=()=>Math.max(0,+(S.cfg.notice||0));
const tooSoon=(type,d)=>type==='annual'&&NOTICE()>0&&d<add(TODAY,NOTICE());
const peakOf=d=>(S.cfg.peaks||[]).find(p=>d>=p.start&&d<=p.end);
const myDocs=id=>S.docs.filter(d=>d.req_id===id);
const docUrl=d=>(S.admin&&d.staff_id!==undefined&&d.staff_id!==S.me?'/api/admin/leave/doc/':'/api/leave/doc/')+encodeURIComponent(d.id);
const docRow=d=>`<div class="fil">${ic('doc',18)}<a href="${docUrl(d)}" target="_blank" rel="noopener">${esc(d.name||x('Dokumen','Document'))}</a><span class="mu">${esc(fts(d.created_at))}</span></div>`;
const half=h=>h==='am'?x('pagi','morning'):x('petang','afternoon');
function greet(){const h=myNow().getHours();return LANG==='en'?(h<12?'Good morning':h<18?'Good afternoon':'Good evening'):(h<12?'Selamat pagi':h<14?'Selamat tengah hari':h<19?'Selamat petang':'Selamat malam')}

/* ---------- home ---------- */
function clockCard(){
  const a=S.att;if(!a)return `<div class="shiftc"><p class="mu">Loading attendance…</p></div>`;
  const on=a.status==='in',done=!on&&a.today.length;
  const dayMs=a.today_ms+(on?Math.max(0,Date.now()+SKEW-a.since):0);
  const st=on?`On duty since ${esc(hm(a.since))}`:done?`Clocked out at ${esc(hm(a.since))}`:'Not clocked in yet';
  return `<div class="shiftc${on?' on':''}">
<div class="dtop"><p class="tm"><span id="clk">${esc(clockText().slice(0,5))}</span><span class="ss" id="clks">${esc(clockText().slice(5))}</span></p><p class="dst"><i></i>${st}</p></div>
${dayStrip(a)}
<p class="worked"><b>${esc(hrs(dayMs))}</b> worked today${a.shift?(a.shift.leave&&!a.shift.leave.half?', on leave today':a.shift.off?(a.shift.src==='holiday'?', public holiday':', day off'):`, shift ${esc(a.shift.start)}–${esc(a.shift.end)}`):a.shift_start?`, shift starts ${esc(a.shift_start)}`:''}</p>
${slider(on)}
${a.net_check?(a.onsite?`<p class="nw nwok">${ic('wifi',16)}On the clinic Wi-Fi</p>`:`<p class="nw nwno">${ic('wifi',16)}<span><b>You're not on the clinic Wi-Fi.</b> Connect to it before you clock ${on?'out':'in'}, or this clock-${on?'out':'in'} will be flagged for your manager to check.</span></p>${a.kiosk?`<div class="kcb"><label class="lbl" for="kcode">Or type the code on the reception screen</label><input class="fi kci" id="kcode" data-kc="1" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" placeholder="6 digits" value="${esc(KCODE)}"><p class="hint2">It changes every 30 seconds.</p></div>`:''}`):''}
${a.geofence?`<p class="hint">Location must be on. You need to be within ${esc(a.radius)} m of the clinic.</p>`:''}
<p class="${PUNCH.ok?'okmsg':'msg'}" role="status">${esc(PUNCH.msg)}</p>
</div>`;
}
const MYM=ts=>{const d=new Date(ts+8*36e5);return d.getUTCHours()*60+d.getUTCMinutes()};
function dayStrip(a){
  const S0=8*60,S1=23*60,span=S1-S0,pc=m=>Math.max(0,Math.min(100,(m-S0)/span*100));
  const now=MYM(Date.now()+SKEW);
  const segs=[];let open=null;
  for(const p of [...a.today].filter(p=>!p.voided).sort((x,y)=>x.ts-y.ts)){if(p.type==='in'&&open===null)open=MYM(p.ts);else if(p.type==='out'&&open!==null){segs.push([open,MYM(p.ts),0]);open=null}}
  if(open!==null)segs.push([open,now,1]);
  const ss=a.shift_start&&/^\d\d:\d\d$/.test(a.shift_start)?(+a.shift_start.slice(0,2))*60+(+a.shift_start.slice(3)):null;
  const ticks=[8,10,12,14,16,18,20,22];
  return `<div class="strip" role="img" aria-label="Today's shift from 8am to 11pm. ${segs.length?'Worked '+segs.map(g=>pad(Math.floor(g[0]/60))+':'+pad(g[0]%60)+' to '+(g[2]?'now':pad(Math.floor(g[1]/60))+':'+pad(g[1]%60))).join(', '):'Nothing recorded yet'}.">
<div class="track">${ss!==null?`<span class="shift" data-l="${pc(ss).toFixed(2)}"></span>`:''}${segs.map(g=>`<span class="wseg${g[2]?' live':''}" data-l="${pc(g[0]).toFixed(2)}" data-w="${Math.max(.8,pc(g[1])-pc(g[0])).toFixed(2)}"></span>`).join('')}${now>=S0&&now<=S1?`<span class="now" data-l="${pc(now).toFixed(2)}"></span>`:''}</div>
<div class="ticks">${ticks.map(h=>`<span data-l="${pc(h*60).toFixed(2)}">${h>12?h-12:h}${h>=12?'pm':'am'}</span>`).join('')}</div></div>`;
}
function slider(on){
  const busy=PUNCH.busy;
  return `<div class="slide${on?' out':''}${busy?' busy':''}" id="slide"><span class="sl-fill"></span><span class="sl-text">${busy?'Sending…':PUNCH.arm?'Press again to confirm':on?'Slide to clock out':'Slide to clock in'}</span><button class="knob" type="button" data-act="punch" aria-label="${on?'Clock out':'Clock in'}. Slide right, or press twice." ${busy?'disabled':''}>${ic(on?'out':'clock',24)}</button></div>`;
}
const clockText=()=>{const d=myNow();return pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};
function installCard(){
  if(isStandalone())return '';
  try{if(localStorage.getItem('noInstall'))return ''}catch(e){}
  if(!INSTALL&&!isIOS())return '';
  return `<div class="card install">${ic('phone',26)}<div class="t"><b>${x('Pasang di telefon','Install on your phone')}</b>${x('Buka terus dari skrin utama, macam app biasa.','Open it straight from your home screen, like a normal app.')}</div><button class="btn p" data-act="install">${x('Pasang','Install')}</button><button class="ib" data-act="noinstall" aria-label="${x('Tutup','Dismiss')}">${ic('x',18)}</button></div>`;
}
function vHome(){
  const me=S.staff.find(s=>s.id===S.me)||{};
  let h='';
  if(S.me){
    const a=S.att,mo=myNow().toLocaleDateString('en-GB',{month:'long'});
    h+=`<section class="today"><p class="dline">${esc(fdl(TODAY))}</p><h1 class="hello">${esc(greet())}, ${esc(first(nm(S.me)))}</h1>
${clockCard()}
${a?`<p class="month">${esc(mo)} so far: <b>${esc(a.month.days)}</b> ${a.month.days==1?'day':'days'} present, <b class="${a.month.lates?'late':''}">${esc(a.month.lates)}</b> late, <b>${esc(Math.round(a.month.ms/36e5))}h</b> worked.</p>`:''}
<a class="urg" href="#urgent">${ic('th',18)}<span>Can't come in today? <u>Send urgent leave</u></span></a></section>`;
    h+=nextLeave();
    h+=myShifts();
  }else{
    h+=`<section class="today"><p class="dline">${esc(fdl(TODAY))}</p><h1 class="hello">${esc(greet())}</h1><p class="mu">Clinic manager</p></section>`;
  }
  h+=installCard();
  h+=pushAsk();
  h+=privAsk();
  if(S.admin)h+=mgrBlock();
  if(S.me)h+=`<div class="sec"><h2 class="h2">Leave left in ${YEAR}</h2><a class="lnk" href="#me">Details</a></div><div class="ledger">${balCards()}</div>`;
  if(S.me&&TODAY.slice(5,7)==='12'){const al=avail(S.me,usage(S.myReq),'annual');if(al>0)h+=`<p class="note">${ic('info',18)}<span>You have <b>${esc(nf(al))} ${al==1?'day':'days'}</b> of annual leave left. Unused leave doesn't carry forward to ${YEAR+1}, so apply before 31 December if you want to use it.</span></p>`}
  return h+holCard();
}
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function shText(x){if(x.leave&&!x.leave.half)return tn(x.leave.type);if(x.off)return x.src==='holiday'?(x.note||'Public holiday'):'Off';return x.start+'–'+x.end}
function myShifts(){
  const a=S.att;if(!a||!a.shifts)return '';
  const list=a.shifts.slice(1,8),changed=list.some(x=>x.src==='day');
  return `<div class="sec"><h2 class="h2">Your shifts this week</h2></div><div class="card shl">${list.map(x=>`<div class="shr${x.off||x.leave&&!x.leave.half?' off':''}${x.src==='day'?' chg':''}"><span>${esc(DOW[pd(x.day).getDay()])} ${esc(pd(x.day).getDate())}</span><b>${esc(shText(x))}</b>${x.note&&x.src==='day'?`<small>${esc(x.note)}</small>`:''}</div>`).join('')}${changed?'<p class="hint2">Highlighted days are changed from your usual week.</p>':''}</div>`;
}
function nextLeave(){
  const up=S.myReq.filter(r=>{const s=status(r);return (live(s)||s==='pending')&&(datesOf(r).slice(-1)[0]||'')>=TODAY}).sort((a,b)=>(datesOf(a)[0]||'').localeCompare(datesOf(b)[0]||''));
  if(!up.length)return '';
  const r=up[0],s=status(r),d0=datesOf(r)[0],days=Math.round((pd(d0)-pd(TODAY))/864e5);
  const when=d0<=TODAY?'On leave now':days===1?'Starts tomorrow':`Starts in ${days} days`;
  return `<div class="sec"><h2 class="h2">Your next leave</h2></div>${ticket(r,s,when)}`;
}
function ticket(r,s,extra){
  const d0=datesOf(r)[0]||TODAY,dd=pd(d0);
  return `<button class="rq s-${s}" data-act="req" data-id="${esc(r.id)}"><span class="stub t-${(T[r.type]||T.annual).k}"><b>${dd.getDate()}</b><small>${esc(dd.toLocaleDateString('en-GB',{month:'short'}))}</small></span><span class="t"><b>${esc(tn(r.type))}${r.urgent?', urgent':''}</b><span class="mu">${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}, ${esc(dl(countDays(r)))}</span>${extra?`<span class="ex">${esc(extra)}</span>`:''}</span><span class="st ${s}">${stl(s)}</span></button>`;
}
function balCards(){
  const u=usage(S.myReq);
  return TYPES.filter(t=>!t.from).map(t=>{
    const v=u[t.k];
    if(t.k==='unpaid'){if(!v.used&&!v.pend)return '';return `<div class="lrow"><div class="lhead"><span class="chip t-${t.k}">${t.c}</span><span class="ln">${esc(tn(t.k))}</span><span class="lv"><b>${esc(nf(v.used))}</b> taken</span></div></div>`}
    if((t.k==='maternity'||t.k==='paternity'||t.k==='hosp')&&!v.used&&!v.pend)return '';
    if((t.k==='festive'||t.k==='replace')&&!ent(S.me,t.k)&&!v.used&&!v.pend)return '';
    const e=ent(S.me,t.k)+(t.k==='annual'?adj(S.me,'annual'):0),a=avail(S.me,u,t.k);
    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;
    let viz;
    if(e>0&&e<=24){const c=[],av=Math.max(0,e-used-pend);for(let i=0;i<Math.ceil(e);i++){const k=i+1;c.push(k<=Math.floor(av)?'a':k-.5===av?'h':k<=Math.ceil(av+pend)?'p':'u')}viz=`<div class="cells" aria-hidden="true">${c.map(k=>`<i class="${k}"></i>`).join('')}</div>`}
    else viz=`<div class="lbar" aria-hidden="true"><i data-w="${e?Math.max(0,Math.min(100,(e-used-pend)/e*100)).toFixed(1):0}"></i><u data-w="${e?Math.min(100,pend/e*100).toFixed(1):0}"></u></div>`;
    return `<div class="lrow"><div class="lhead"><span class="chip t-${t.k}">${t.c}</span><span class="ln">${esc(tn(t.k))}</span><span class="lv"><b>${esc(nf(a))}</b> of ${esc(nf(e))} left</span></div>${viz}${pend?`<p class="lp">${esc(nf(pend))} ${pend==1?'day':'days'} waiting for approval</p>`:''}</div>`;
  }).join('');
}
function holCard(){
  const hs=[...hols()].filter(([d])=>d>=TODAY).sort().slice(0,5);
  return `<div class="sec"><h2 class="h2">${x('Cuti umum akan datang','Upcoming public holidays')}</h2></div><div class="card">${hs.length?hs.map(([d,n])=>`<div class="hol"><b>${esc(n)}</b><span>${esc(fdw(d))}</span></div>`).join(''):`<p class="empty">${x('Belum ada cuti umum ditambah.','No holidays added yet.')}${S.admin?' <a class="lnk" href="#settings">'+x('Tambah','Add')+'</a>':''}</p>`}</div>`;
}
function mgrBlock(){
  const p=pendList();PEND=p;
  const t=S.today;
  let h=`<div class="sec"><h2 class="h2">${x('Kehadiran hari ini','Attendance today')}</h2><a class="lnk" href="#attendance">Open attendance</a></div>`;
  h+=t?`<div class="card"><div class="kpis"><div><b>${t.in}</b><span>${x('Bertugas','On duty')}</span></div><div><b>${t.out}</b><span>${x('Sudah keluar','Clocked out')}</span></div><div><b>${t.absent}</b><span>${x('Belum hadir','Not in')}</span></div><div><b>${t.late}</b><span>${x('Lewat','Late')}</span></div></div></div>`:`<div class="card"><p class="empty">${x('Memuatkan…','Loading…')}</p></div>`;
  h+=bkWarn();
  h+=clashBlock();
  h+=staleBlock();
  h+=missBlock(3);
  h+=flagBlock();
  h+=`<div class="sec"><h2 class="h2">${x('Menunggu kelulusan','Waiting for approval')}${p.length?' ('+p.length+')':''}</h2><a class="lnk" href="#approvals">${x('Lihat semua','See all')}</a></div><div class="card">`;
  h+=p.length?p.slice(0,5).map((r,i)=>{const s=status(r),n=countDays(r);return `<div class="qa">${chip(r.type)}<div class="t"><b>${esc(nm(r.staff_id))}${r.urgent?' · <span class="warn">'+x('Segera','Urgent')+'</span>':''}</b><span class="mu">${s==='cancelreq'?x('Minta batal: ','Wants to cancel: '):''}${esc(tn(r.type))} · ${esc(rRange(r))} · ${esc(dl(n))}</span>${r.reason?`<div class="mu">“${esc(r.reason)}”</div>`:''}<div class="act">${s==='cancelreq'?`<button class="btn p" data-act="dec" data-i="${i}" data-v="cancel_ok">${x('Batalkan cuti','Cancel leave')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="cancel_no">${x('Kekalkan','Keep')}</button>`:`<button class="btn p" data-act="dec" data-i="${i}" data-v="approved">${x('Lulus','Approve')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="rejected">${x('Tolak','Reject')}</button>`}</div></div></div>`}).join(''):`<p class="empty">${x('Tiada permohonan menunggu.','Nothing waiting.')}</p>`;
  h+=`</div><div class="quick"><a href="#report">${ic('chart')}${x('Laporan bulanan','Monthly report')}</a><a href="#balances">${ic('list')}Leave balances</a><a href="#payroll">${ic('pay')}Payslips</a><a href="#sdocs">${ic('doc')}Staff documents</a><a href="#log">${ic('shd')}Activity log</a><a href="#staff">${ic('ppl')}${x('Cuti staff','Staff leave')}</a><a href="#calendar">${ic('cal')}${x('Kalendar','Calendar')}</a></div>`;
  return h;
}

/* ---------- attendance checks (manager) ---------- */
async function loadSec(){const v=await call('/api/admin/sec/state').catch(()=>null);if(v&&!v.error){S.sec=v;if(S.view==='home'||S.view==='wifi'||S.view==='attendance')draw(1)}}
const FLAGTXT={wifi:'Not on clinic Wi-Fi',shared:'Shared phone',phone:'Not usual phone'};
function flagWhy(f){return f.k==='shared'?'Done on '+(f.other?f.other+"'s":"another staff member's")+' phone':f.k==='wifi'?'Sent from a network that is not the clinic Wi-Fi':f.k==='phone'?'Not the phone this staff member normally uses':f.k}
function flagRow(p){
  const d=new Date(p.ts+8*36e5),when=d.toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'})+', '+hm(p.ts);
  const wifi=p.flags.some(f=>f.k==='wifi');
  return `<div class="fl"><span class="flic">${ic('flag',18)}</span><div class="t"><b>${esc(p.name)}</b><span class="mu">Clock ${esc(p.type)}, ${esc(when)}${p.dist!=null?', '+esc(p.dist)+' m from clinic':''}</span><ul>${p.flags.map(f=>`<li>${esc(flagWhy(f))}${f.k==='wifi'&&p.net?` <span class="mu">(${esc(p.net)})</span>`:''}</li>`).join('')}</ul><div class="act">${wifi?`<button class="btn" data-act="strust" data-id="${p.id}">It's the clinic Wi-Fi</button>`:''}<button class="btn p" data-act="sreview" data-id="${p.id}">Checked, it's fine</button></div></div></div>`;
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

/* ---------- requests ---------- */
function myList(){
  let l=S.myReq.map(r=>({r,s:status(r)}));
  if(F.types.length)l=l.filter(v=>F.types.includes(v.r.type));
  if(F.sts.length)l=l.filter(v=>F.sts.includes(v.s));
  if(F.year)l=l.filter(v=>datesOf(v.r).some(d=>d.startsWith(F.year)));
  const k=v=>datesOf(v.r)[0]||'';
  l.sort(F.sort==='old'?(a,b)=>k(a).localeCompare(k(b)):F.sort==='sent'?(a,b)=>b.r.created_at-a.r.created_at:(a,b)=>k(b).localeCompare(k(a)));
  return l;
}
const needStaff=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">${x('Log masuk dengan kod staff dan PIN untuk lihat ini.','Log in with your staff code and PIN to see this.')} <button class="lnk" data-act="showlogin">${x('Log masuk staff','Staff log in')}</button></p></div>`;
function vRequests(){
  if(!S.me)return needStaff(x('Permohonan saya','My requests'));
  const l=myList(),nF=F.types.length+F.sts.length+(F.year?1:0)+(F.sort!=='new'?1:0);
  return `<h1 class="h1">${x('Permohonan saya','My requests')}</h1><p class="sub">${x('Permohonan cuti ','Leave requests in ')}${YEAR}: ${S.myReq.filter(r=>datesOf(r).some(d=>d.startsWith(String(YEAR)))).length}</p>
<div class="btns"><button class="btn" data-act="filter">${ic('flt',18)}${x('Tapis','Filter')}${nF?` (${nF})`:''}</button><a class="btn p" href="#apply">${ic('plus',18)}${x('Mohon cuti','Apply for leave')}</a></div>
${l.length?l.map(({r,s})=>ticket(r,s,'')).join(''):`<div class="card emp"><i>${ic('list',28)}</i><b>${S.myReq.length?x('Tiada yang sepadan','Nothing matches'):x('Belum ada permohonan','No requests yet')}</b><p class="mu">${S.myReq.length?x('Cuba tukar tapisan.','Try changing the filter.'):x('Tekan butang + untuk mohon cuti pertama anda.','Tap the + button to apply for your first leave.')}</p></div>`}`;
}
function filterSheet(){
  const yrs=[...new Set(S.myReq.flatMap(r=>datesOf(r).map(d=>d.slice(0,4))))].sort().reverse();
  openSheet(`<div class="sh"><h2>${x('Tapis','Filter')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<label class="lbl f" for="fs">${x('Susun ikut','Sort by')}</label><select class="fi" id="fs"><option value="new">${x('Tarikh cuti, terbaru dahulu','Leave dates, newest first')}</option><option value="old">${x('Tarikh cuti, terlama dahulu','Leave dates, oldest first')}</option><option value="sent">${x('Baru dihantar','Recently sent')}</option></select>
<p class="lbl">${x('Jenis cuti','Leave type')}</p>${TYPES.map(t=>`<label class="cb"><input type="checkbox" name="ft" value="${t.k}" ${F.types.includes(t.k)?'checked':''}>${chip(t.k)} ${esc(tn(t.k))}</label>`).join('')}
<p class="lbl">Status</p>${Object.keys(STL).map(k=>`<label class="cb"><input type="checkbox" name="fst" value="${k}" ${F.sts.includes(k)?'checked':''}>${stl(k)}</label>`).join('')}
<label class="lbl" for="fy">${x('Tahun','Year')}</label><select class="fi" id="fy"><option value="">${x('Semua tahun','All years')}</option>${yrs.map(y=>`<option ${F.year===y?'selected':''}>${y}</option>`).join('')}</select>
<div class="btns end"><button class="btn d" data-act="freset">${x('Set semula','Reset')}</button><button class="btn p" data-act="fshow">${x('Papar','Show')}</button></div>`);
  $('fs').value=F.sort;
}
function reqSheet(id){
  const r=S.myReq.find(v=>v.id===id)||S.all.find(v=>v.id===id);if(!r)return;
  const mine=S.myReq.includes(r),s=status(r),future=(datesOf(r).slice(-1)[0]||'')>=TODAY,ds=mine?myDocs(r.id):S.adocs.filter(d=>d.req_id===r.id);
  openSheet(`<div class="sh"><h2 class="ttl">${chip(r.type)}${mine?'':esc(tc(nm(r.staff_id)))+', '}${esc(tn(r.type))}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<span class="st ${s}">${stl(s)}</span>${r.urgent?' <span class="st cancelled">'+x('Segera','Urgent')+'</span>':''}
<div class="chk"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(countDays(r)))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${r.note?`<dt>${x('Nota pengurus','Manager\'s note')}</dt><dd>${esc(r.note)}</dd>`:''}</dl></div>
<p class="lbl">${x('Dokumen','Documents')}</p><div class="files">${ds.map(docRow).join('')||'<p class="empty">'+x('Tiada dokumen.','No documents.')+'</p>'}</div>
${mine&&ds.length<5&&s!=='cancelled'?`<label class="up">${ic('clip',18)}${x('Tambah gambar atau PDF','Add a photo or PDF')}<input type="file" accept="image/*,application/pdf" data-file="req" data-id="${esc(r.id)}"></label>`:''}
<p class="msg" id="rmsg" role="status"></p>
<div class="btns mb0">${mine&&s==='pending'?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">${x('Batalkan permohonan','Cancel this request')}</button>`:''}${mine&&s==='approved'&&future?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">${x('Minta batal cuti ini','Ask to cancel this leave')}</button>`:''}</div>`);
}

/* ---------- apply wizard ---------- */
function availTxt(k){if(!S.me)return '';const a=avail(S.me,usage(S.myReq),k);return a==null?x('Tiada had','No limit'):dl(a)+x(' baki',' available')}
const foot=(l,r)=>`<div class="wf"><div class="in"><span>${l}</span>${r}</div></div>`;
function monthCells(y,m,cell){const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();let h='';for(let i=0;i<off;i++)h+='<div class="c0"></div>';for(let d=1;d<=dim;d++)h+=cell(y+'-'+pad(m+1)+'-'+pad(d));return h}
const DH=()=>LANG==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:['Is','Se','Ra','Kh','Ju','Sa','Ah'];
const activeMine=()=>S.myReq.filter(r=>r.status==='pending'||r.status==='approved');
function vApply(){
  if(!S.me)return needStaff(x('Mohon cuti','Apply for leave'));
  const steps=[x('Jenis cuti','Leave type'),x('Tarikh','Dates'),x('Butiran & semak','Details & review')];
  let h=`<div class="sh"><h1 class="h1">${x('Mohon cuti','Apply for leave')}</h1><button class="x g" data-act="wclose" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<div class="steps">${steps.map((s,i)=>`<div class="${i<W.step?'on':''}">${i+1}. ${s}</div>`).join('')}</div>`;
  if(W.step===1){
    h+=`<h2 class="h2 mt8">${x('Jenis cuti apa?','What kind of leave?')}</h2><div class="tgrid" role="radiogroup">`+TYPES.filter(t=>hasType(S.me,t.k)).map(t=>`<button class="tcard${W.type===t.k?' on':''}" role="radio" aria-checked="${W.type===t.k}" data-act="wtype" data-k="${t.k}">${chip(t.k)}<b>${esc(tn(t.k))}</b><span>${esc(availTxt(t.k))}</span></button>`).join('')+'</div>';
    h+=foot('',`<button class="btn p" data-act="wnext" ${W.type?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);
  }else if(W.step===2){
    const t=T[W.type],cal=t.cnt==='cal';
    const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');
    const [y,mo]=m.split('-').map(Number);
    const busy=teamEntries().filter(e=>e.staff_id!==S.me);
    const mineD=new Set(activeMine().flatMap(datesOf));
    const hl=hols();
    h+=`<h2 class="h2 mt8">${x('Bila?','When?')}</h2><p class="ttl n">${chip(W.type)}${esc(tn(W.type))} <button class="lnk" data-act="wstep" data-s="1">${x('Tukar','Change')}</button></p>
<p class="mu">${cal?x(`Tekan hari pertama. ${t.d||''} hari berturut-turut akan diisi; tekan hari lain untuk tukar hari terakhir.`,`Tap the first day. ${t.d||''} days in a row are filled in; tap another day to change the last day.`):x('Tekan tarikh untuk tambah atau buang. Titik kuning: ada staff lain bercuti.','Tap a date to add or remove it. A yellow dot means someone else is off.')}</p>
<div class="card pick" data-swipe="pick"><div class="ctb"><button class="ib" data-act="wm" data-d="-1" aria-label="${x('Bulan lepas','Previous month')}">${ic('l')}</button><h2>${esc(fm(y,mo-1))}</h2><button class="ib" data-act="wm" data-d="1" aria-label="${x('Bulan depan','Next month')}">${ic('r')}</button></div>
<div class="gr swp${SL()}">${DH().map(d=>`<div class="dh">${d}</div>`).join('')}${monthCells(y,mo-1,s=>{
      const rest=!isWork(s)||tooSoon(W.type,s),cls=['dc',hl.has(s)?'hol':rest?'rest':'',peakOf(s)&&W.type==='annual'?'peak':'',W.dates.includes(s)?'on':'',s===TODAY?'today':''].join(' ');
      return `<button class="${cls}" data-act="wday" data-d="${s}" aria-pressed="${W.dates.includes(s)}" aria-label="${esc(fdw(s))}${hl.has(s)?', '+esc(hl.get(s)):rest?', '+x('hari rehat','rest day'):''}"><span class="n">${+s.slice(8)}</span>${busy.some(e=>covers(e,s))||mineD.has(s)?'<i class="dot"></i>':''}</button>`;
    })}</div></div>${W.type==='annual'&&NOTICE()?`<p class="mu">Annual leave needs ${NOTICE()} days' notice, so the earliest date is ${esc(fdw(add(TODAY,NOTICE())))}. For something sudden, use emergency leave.</p>`:''}<p class="mu" role="status">${esc(W.msg||'')}</p>`;
    if(W.dates.length===1&&!cal&&isWork(W.dates[0]))h+=`<div class="seg" role="group">${[['',x('Sehari penuh','Full day')],['am',x('Pagi','Morning')],['pm',x('Petang','Afternoon')]].map(([v,l])=>`<button data-act="whalf" data-v="${v}" aria-pressed="${W.half===v}">${l}</button>`).join('')}</div>`;
    const r={type:W.type,dates:W.dates,half:W.half};
    if(W.dates.length)h+=`<div class="note">${ic('info',18)}<span>${esc(dl(countDays(r)))} ${x('dipilih','selected')}: ${esc(cal?rRange(r):sumDates(W.dates))}</span></div>`;
    h+=peakNote(W.type,W.dates);
    h+=foot(`<button class="btn d" data-act="wstep" data-s="1">${x('Kembali','Back')}</button>`,`<button class="btn p" data-act="wnext" ${countDays(r)?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);
  }else if(W.step===3){
    const r={type:W.type,dates:W.dates,half:W.half};
    const a=avail(S.me,usage(S.myReq),W.type),n=countDays(r),k=T[W.type].from||W.type;
    const others=S.staff.filter(p=>p.id!==S.me);
    const clash=activeMine().find(v=>datesOf(v).some(d=>W.dates.includes(d)));
    h+=`<label class="lbl f" for="w_reason">${x('Sebab','Reason')} <small>(${x('pilihan','optional')})</small></label><textarea class="fi" id="w_reason" data-w="reason" maxlength="500" placeholder="${x('cth. Majlis keluarga di Melaka','e.g. Family wedding in Melaka')}">${esc(W.reason)}</textarea>
<label class="lbl" for="w_si">${x('Pengganti','Stand-in')} <small>(${x('pilihan','optional')})</small></label><select class="fi" id="w_si" data-w="standin"><option value="">${x('Tiada pengganti','No stand-in')}</option>${others.map(p=>`<option value="${p.id}" ${String(W.standin)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>
<label class="lbl" for="w_ct">${x('No. telefon semasa cuti','Contact number while away')} <small>(${x('pilihan','optional')})</small></label><input class="fi" id="w_ct" data-w="contact" type="tel" inputmode="tel" maxlength="30" value="${esc(W.contact)}" placeholder="012-345 6789">
<p class="lbl">${x('Dokumen sokongan','Supporting document')} <small>(${x('pilihan, cth. slip MC','optional, e.g. MC slip')})</small></p>
<label class="up">${ic('clip',18)}${x('Lampir gambar atau PDF','Attach a photo or PDF')}<input type="file" accept="image/*,application/pdf" multiple data-file="w"></label><div class="files">${FILES.map((f,i)=>`<div class="fil">${ic('doc',18)}${esc(f.name)}<button class="lnk" data-act="wrmf" data-i="${i}">${x('Buang','Remove')}</button></div>`).join('')}</div>
<div class="chk"><h3>${x('Semak sebelum hantar','Check before sending')}</h3><dl><dt>${x('Cuti','Leave')}</dt><dd>${esc(tn(W.type))}</dd><dt>${x('Tarikh','Dates')}</dt><dd>${esc(T[W.type].cnt==='cal'?rRange(r):sumDates(W.dates))}${W.half?` (${half(W.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd><dt>${x('Pelulus','Approver')}</dt><dd>${esc(approver())}</dd></dl></div>
${a!=null?`<div class="note">${ic('info',18)}<span${a-n<0?' class="warn"':''}>${x('Baki '+T[k].c+' selepas permohonan ini: ',T[k].c+' balance after this request: ')}${esc(dl(a-n))}.${a-n<0?x(' Melebihi baki anda.',' That is more than you have.'):''}</span></div>`:''}
${peakNote(W.type,W.dates)}${clash?`<div class="note warn">${ic('info',18)}${x('Anda sudah ada cuti pada ','You already have leave on ')}${esc(rRange(clash))}.</div>`:''}
<p class="msg" role="status">${esc(W.msg||'')}</p>`;
    h+=foot(`<button class="btn d" data-act="wstep" data-s="2">${x('Kembali','Back')}</button>`,`<button class="btn p" data-act="wsend">${x('Hantar untuk kelulusan','Send for approval')}</button>`);
  }else{
    h+=`<div class="card done"><div class="ok">${ic('chk',22)}</div><h2>${x('Permohonan dihantar','Request sent')}</h2><p class="mu">${esc(approver())} ${x('boleh lihat sekarang. Jawapan akan muncul di Permohonan saya.','can see it now. The answer will show under My requests.')}${W.msg?' '+esc(W.msg):''}</p><div class="btns mid"><a class="btn p" href="#requests">${x('Permohonan saya','My requests')}</a><button class="btn" data-act="wnew">${x('Mohon lagi','Apply again')}</button></div></div>`;
  }
  return h;
}
function peakNote(type,dates){
  if(type!=='annual')return '';const ps=[...new Set((dates||[]).map(peakOf).filter(Boolean))];if(!ps.length)return '';
  return `<div class="note warn">${ic('info',18)}<span>${esc(ps.map(p=>p.name).join(', '))} is a peak period. Annual leave then needs ${esc(approver())}'s written approval first.</span></div>`;
}
function wDay(s){
  const t=T[W.type];W.msg='';
  if(t.cnt==='cal'){
    if(!W.dates.length||W._end){const n=t.d||1;W.dates=[];for(let i=0;i<n;i++)W.dates.push(add(s,i));W._end=false;W.msg=n>1?x(`${n} hari diisi dari ${fd(s)}. Tekan hari lain untuk tukar hari terakhir.`,`Filled ${n} days from ${fd(s)}. Tap another day to change the last day.`):''}
    else{const a=W.dates[0];W.dates=[];if(s<a)W.dates.push(s);else for(let v=a;v<=s;v=add(v,1))W.dates.push(v);W._end=true}
  }else{
    if(!isWork(s)){const h=hols().get(s);W.msg=`${fdw(s)}: ${h?h+x(' (cuti umum)',' (public holiday)'):x('Hari rehat','Rest day')}.`}
    else if(tooSoon(W.type,s)&&!W.dates.includes(s))W.msg=`${fdw(s)} is too soon. Annual leave needs ${NOTICE()} days' notice. Use emergency leave for something sudden.`;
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
  if(f.type!=='application/pdf')throw new Error(x('Lampirkan gambar atau PDF.','Attach a photo or a PDF.'));
  if(f.size>8388608)throw new Error(x('PDF mesti bawah 8 MB. Gambar slip pun boleh.','The PDF must be under 8 MB. A photo of the slip works too.'));
  const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
  return {name:f.name,mime:'application/pdf',data:String(d).split(',')[1]};
}
async function upload(reqId,files){
  const bad=[];
  for(const f of files){try{const p=await prepFile(f);const r=await api('doc',{req_id:reqId,...p});if(r.error)bad.push(f.name+': '+r.error)}catch(e){bad.push(f.name+': '+(e&&e.message||x('tidak dapat dibaca','could not be read')))}}
  return bad;
}
async function wSend(btn){
  btn.disabled=true;btn.textContent=x('Menghantar…','Sending…');W.msg='';
  const ds=[...W.dates].sort();
  const r=await api('request',{type:W.type,dates:ds,start:ds[0],end:ds[ds.length-1],half:W.half,reason:W.reason,standin:W.standin,contact:W.contact}).catch(()=>({error:x('Tidak dapat dihantar. Semak internet dan cuba lagi.',"Couldn't send. Check your connection and try again.")}));
  if(r.error){W.msg=r.error;if(r._status===401)return showLogin();draw(1);return}
  let bad=[];if(FILES.length)bad=await upload(r.id,FILES);
  FILES=[];W=blankW();W.step=4;W.msg=bad.length?x('Sesetengah fail tidak dilampirkan: ','Some files were not attached: ')+bad.join('; '):'';
  await load();
}

/* ---------- urgent ---------- */
function vUrgent(){
  if(!S.me)return needStaff(x('Cuti segera','Urgent leave'));
  const ok=isWork(TODAY);
  return `<a class="lnk back" href="#home">${ic('back',18)}${x('Utama','Home')}</a>
<h1 class="h1 mt12">${x('Cuti segera','Urgent leave')}</h1><p class="sub">${x(`Untuk hari ini, ${fdw(TODAY)}, sehari penuh. ${approver()} akan nampak serta-merta sebagai segera. Tambah butiran dan sijil bila anda kembali.`,`For today, ${fdw(TODAY)}, a full day. ${approver()} sees it straight away, marked urgent. Add details and any certificate when you're back.`)}</p>
${ok?'':`<div class="note warn">${ic('info',18)}${x('Hari ini bukan hari kerja.',"Today isn't a working day.")}</div>`}
<p class="lbl">${x('Jenis cuti','Leave type')}</p>${TYPES.filter(t=>t.urg).map(t=>`<button class="opt" role="radio" aria-checked="${W.utype===t.k}" data-act="utype" data-k="${t.k}"><span class="r"></span>${chip(t.k)}${esc(tn(t.k))}<span class="av">${esc(availTxt(t.k))}</span></button>`).join('')}
<label class="lbl" for="u_r">${x('Sebab','Reason')}</label><textarea class="fi" id="u_r" data-w="ureason" maxlength="500" placeholder="${x('cth. Demam sejak semalam','e.g. Fever since last night')}">${esc(W.ureason||'')}</textarea>
<p class="${W.uok?'okmsg':'msg'}" role="status">${esc(W.umsg||'')}</p>
<div class="btns"><button class="btn p" data-act="usend" ${ok&&W.utype?'':'disabled'}>${x('Hantar sekarang','Send now')}</button></div>`;
}
async function uSend(btn){
  btn.disabled=true;
  const r=await api('request',{type:W.utype,dates:[TODAY],start:TODAY,end:TODAY,reason:W.ureason||'',urgent:true}).catch(()=>({error:x('Tidak dapat dihantar.',"Couldn't send.")}));
  if(r.error){W.umsg=r.error;W.uok=false;if(r._status===401)return showLogin();draw(1);return}
  W.utype='';W.ureason='';W.uok=true;W.umsg=x('Dihantar. Semoga cepat sembuh. Buka di Permohonan saya untuk tambah sijil nanti.','Sent. Get well soon. Open it under My requests to add a certificate later.');await load();
}

/* ---------- calendar ---------- */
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
    body=`<div class="yr swp${SL()}" data-swipe="cal">${Array.from({length:12},(_,m)=>`<button class="ym" data-act="cmonth" data-d="${y}-${pad(m+1)}-01"><b>${esc(new Date(y,m,1).toLocaleDateString(LOC(),{month:'short'}))}</b><div class="gr">${monthCells(y,m,s=>`<span class="${[isWork(s)?'w':'',hl.has(s)?'h':at(s).length?'l':'',s===TODAY?'t':''].join(' ')}">${+s.slice(8)}</span>`)}</div></button>`).join('')}</div>`;
  }else{
    const cell=s=>{const e=at(s),mine=e.some(v=>v.staff_id===S.me&&v.st!=='pending');return `<button class="${['dc',hl.has(s)?'hol':!isWork(s)?'rest':'',mine?'mine':'',s===TODAY?'today':'',s===C.sel?'sel':''].join(' ')}" data-act="cday" data-d="${s}" aria-label="${esc(fdw(s))}${e.length?', '+e.length+x(' bercuti',' on leave'):''}"><span class="n">${+s.slice(8)}</span><span class="bars">${e.slice(0,3).map(v=>`<i class="t-${seeType(v)?esc(v.type):'off'}${v.st==='pending'?' p':''}"></i>`).join('')}</span>${e.length>3?`<span class="more">+${e.length-3}</span>`:''}</button>`};
    const hd=(LANG==='en'?['M','T','W','T','F','S','S']:['I','S','R','K','J','S','A']).map(d=>`<div class="dh">${d}</div>`).join('');
    if(C.view==='week'){title=x('Minggu ','Week of ')+fd(C.cur);body=`<div class="gr swp${SL()}" data-swipe="cal">${hd}${Array.from({length:7},(_,i)=>cell(add(C.cur,i))).join('')}</div>`}
    else{const [y,m]=C.cur.split('-').map(Number);title=fm(y,m-1);body=`<div class="gr swp${SL()}" data-swipe="cal">${hd}${monthCells(y,m-1,cell)}</div>`}
    const e=at(C.sel);
    body+=`<div class="day"><h3>${esc(fdw(C.sel))}</h3>${hl.has(C.sel)?`<div class="ev h"><b>${esc(hl.get(C.sel))}</b><div class="mu">${x('Cuti umum, sepanjang hari','Public holiday, all day')}</div></div>`:''}${!isWork(C.sel)&&!hl.has(C.sel)?'<p class="mu">'+x('Hari rehat.','Rest day.')+'</p>':''}
${e.map(v=>`<div class="ev l${v.st==='pending'?' p':''}">${seeType(v)?chip(v.type):offChip()}<b>${esc(nm(v.staff_id))}</b><span class="mu">${v.st==='pending'?x('Menunggu','Pending'):seeType(v)?esc(tn(v.type)):x('Bercuti','On leave')}${v.half?' · '+x('separuh hari','half day'):''}</span></div>`).join('')}
${!e.length&&isWork(C.sel)?'<p class="mu">'+x('Tiada sesiapa bercuti hari ini.','Nobody is on leave this day.')+'</p>':''}
${S.me&&isWork(C.sel)&&C.sel>=add(TODAY,-30)?`<button class="btn" data-act="capply" data-d="${C.sel}">${ic('cal',18)}${x('Mohon cuti pada hari ini','Apply for leave on this day')}</button>`:''}</div>`;
  }
  return `<div class="ctb"><button class="ib" data-act="copts" aria-label="${x('Pilihan kalendar','Calendar options')}">${ic('menu')}</button><button class="ib" data-act="cnav" data-d="-1" aria-label="${x('Sebelum','Previous')}">${ic('l')}</button><h2>${esc(title)}</h2><button class="ib" data-act="cnav" data-d="1" aria-label="${x('Seterusnya','Next')}">${ic('r')}</button><button class="btn" data-act="ctoday">${x('Hari ini','Today')}</button></div>${body}`.replace('</div><div class="day">','</div><p class="swh">'+x('Leret ke kiri / kanan untuk tukar ','Swipe left / right to change ')+(C.view==='year'?x('tahun','year'):C.view==='week'?x('minggu','week'):x('bulan','month'))+'</p><div class="day">');
}
function cOpts(){
  openSheet(`<div class="sh"><h2>${x('Pilihan kalendar','Calendar options')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<p class="lbl f">${x('Paparan','View')}</p><div class="seg m0">${[['year',x('Tahun','Year')],['month',x('Bulan','Month')],['week',x('Minggu','Week')]].map(([v,l])=>`<button data-act="cview" data-v="${v}" aria-pressed="${C.view===v}">${l}</button>`).join('')}</div>
${S.me?`<p class="lbl">${x('Tunjuk','Show')}</p>${[['all',x('Semua','Everyone')],['me',x('Saya sahaja','Only me')]].map(([v,l])=>`<button class="opt" role="radio" aria-checked="${C.who===v}" data-act="cwho" data-v="${v}"><span class="r"></span>${l}</button>`).join('')}`:''}
<p class="mu">${x('Tekan sesuatu hari untuk lihat siapa bercuti. Rakan sekerja hanya nampak anda bercuti, bukan sebabnya.',"Tap a day to see who's off. Colleagues only see that you're off, not why.")}</p>`);
}

/* ---------- documents, me, help ---------- */
function vDocs(){
  if(!S.me)return needStaff(x('Dokumen saya','My documents'));
  const all=S.docs.map(d=>({d,r:S.myReq.find(r=>r.id===d.req_id)})).filter(v=>v.r);
  return `<h1 class="h1">${x('Dokumen saya','My documents')}</h1><p class="sub">${x('Semua dokumen pada permohonan cuti anda.','Every document on your leave requests.')}</p>
<div class="mt16">${all.length?all.map(({d,r})=>`<div class="card">${docRow(d)}<p class="mu">${chip(r.type)} ${esc(tn(r.type))} · ${esc(rRange(r))} <button class="lnk" data-act="req" data-id="${esc(r.id)}">${x('Buka','Open')}</button></p></div>`).join(''):'<div class="card"><p class="empty">'+x('Belum ada dokumen.','No documents yet.')+'</p></div>'}</div>`;
}
function vMe(){
  if(!S.me)return needStaff(x('Profil saya','My profile'));
  const p=profOf(S.me),me=S.staff.find(s=>s.id===S.me)||{};
  return `<h1 class="h1">${esc(nm(S.me))}</h1><p class="sub">${esc(me.role||'Staff')} · ${esc(S.code||'')}</p>
<div class="card mt16"><div class="kv">${x('Tarikh mula kerja','Start date')}<b>${esc(fdy(p.join)||x('Belum ditetapkan','Not set yet'))}</b></div><div class="kv">${x('Tempoh berkhidmat','Years of service')}<b>${okd(p.join)?esc(svc(p.join).toFixed(1))+x(' tahun',' years'):'–'}</b></div><div class="kv">${x('Pelulus','Approver')}<b>${esc(approver())}</b></div></div>
<h2 class="h2">${x('Kelayakan ','Entitlements ')}${YEAR}</h2><div class="card">${ENT.filter(t=>hasType(S.me,t.k)).map(t=>`<div class="kv"><span class="ttl n">${chip(t.k)}${esc(tn(t.k))}</span><b>${esc(dl(ent(S.me,t.k)))}</b></div>`).join('')}${adj(S.me,'annual')?`<div class="kv">${x('Pelarasan AL','AL adjustment')}<b>${esc(nf(adj(S.me,'annual')))}</b></div>`:''}</div>
<h2 class="h2">${x('Tukar PIN','Change PIN')}</h2><form class="card pinf" id="pinForm"><div class="two"><div><label class="lbl f" for="pinCur">${x('PIN semasa','Current PIN')}</label><input class="fi" id="pinCur" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password"></div><div><label class="lbl f" for="pinNew">${x('PIN baharu (4–8 digit)','New PIN (4–8 digits)')}</label><input class="fi" id="pinNew" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"></div></div><div class="btns mb0"><button class="btn p" type="submit">${x('Tukar PIN','Change PIN')}</button></div><p class="msg" id="pinMsg" role="status"></p></form>
<h2 class="h2">Notifications</h2>${pushCard('staff')}
<h2 class="h2">Your devices</h2><div class="card"><p class="mu">Lost your phone, or logged in on someone else's? This logs you out everywhere except this phone.</p><div class="btns mb0"><button class="btn" data-act="meall">Log out all my other devices</button></div></div>
<div class="btns"><button class="btn" data-act="logout">${ic('out',18)}${x('Log keluar','Log out')}</button></div>`;
}
function vHelp(){
  const q=LANG==='en'?[
    ['Clock in and out','Connect to the clinic Wi-Fi and turn on location. On Home, slide the button to the right to clock in when you arrive, and again to clock out when you leave. Clock-ins from another network, or on a phone another staff member used that day, are flagged for your manager.'],
    ['Apply for leave','Tap the green + button. Pick the leave type, tap the dates, add a reason, then send it for approval.'],
    ['Sick today?','Use Urgent leave on Home. It sends a full day for today straight away. Add your MC slip later from My requests.'],
    ['Change your mind','Open the request in My requests. Cancel a pending request, or ask to cancel approved leave.'],
    ['Balances','Annual and emergency leave share one balance. Rest days and public holidays are not counted.'],
    ['Install the app','Menu → Install on your phone. On iPhone: Share → Add to Home Screen.']
  ]:[
    ['Clock in dan clock out','Buka Utama dan tekan CLOCK IN bila sampai. Tekan CLOCK OUT dua kali bila balik. Lokasi (GPS) mesti dihidupkan.'],
    ['Mohon cuti','Tekan butang + hijau. Pilih jenis cuti, tekan tarikh, tulis sebab, kemudian hantar untuk kelulusan.'],
    ['Sakit hari ini?','Guna Cuti segera di Utama. Ia hantar cuti sehari untuk hari ini terus. Tambah slip MC kemudian di Permohonan saya.'],
    ['Tukar fikiran','Buka permohonan di Permohonan saya. Batalkan yang masih menunggu, atau minta batal cuti yang sudah diluluskan.'],
    ['Baki cuti','Cuti tahunan dan cuti kecemasan guna baki yang sama. Hari rehat dan cuti umum tidak dikira.'],
    ['Pasang app','Menu → Pasang di telefon. iPhone: Kongsi → Tambah ke Skrin Utama.']
  ];
  return `<h1 class="h1">${x('Bantuan','Help')}</h1><div class="card mt16">${q.map(([a,b])=>`<h3 class="mt12">${a}</h3><p class="mu">${b}</p>`).join('')}</div>`;
}

/* ---------- manager ---------- */
function pendList(){return S.all.filter(r=>{const s=status(r);return s==='pending'||s==='cancelreq'}).sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0)||(a.start||'').localeCompare(b.start||''))}
let PEND=[],HIST=[];
const mgrOnly=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">${x('Hanya pengurus klinik boleh buka ini.','Only the clinic manager can open this.')} <a class="lnk" href="/admin">${x('Log masuk admin','Log in to admin')}</a></p></div>`;
function vApprovals(){
  if(!S.admin)return mgrOnly(x('Kelulusan','Approvals'));
  PEND=pendList();
  HIST=S.all.filter(r=>r.decided_at&&r.status!=='pending').sort((a,b)=>b.decided_at-a.decided_at).slice(0,40);
  const ents=teamEntries();
  return `<h1 class="h1">${x('Kelulusan','Approvals')}</h1><p class="sub">${PEND.length?PEND.length+x(' menunggu',' waiting for you'):x('Tiada yang menunggu','Nothing waiting')}</p><div class="mt16">
${PEND.map((r,i)=>{
    const s=status(r),u=usage(reqsOf(r.staff_id)),k=T[r.type].from||r.type,a=avail(r.staff_id,u,r.type),n=countDays(r);
    const also=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&live(e.st)&&datesOf(r).some(d=>covers(e,d))).map(e=>first(nm(e.staff_id))))];
    const ds=S.adocs.filter(d=>d.req_id===r.id);
    return `<div class="card ap"><div class="sh m0"><h2 class="ttl h18">${esc(nm(r.staff_id))}</h2><span class="st ${s}">${s==='cancelreq'?x('Minta batal','Wants to cancel'):r.urgent?x('Segera','Urgent'):x('Menunggu','Pending')}</span></div>
<p class="ttl n mt8">${chip(r.type)}${esc(tn(r.type))}</p>
<div class="chk s"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${a!=null&&s==='pending'?`<dt>${x('Baki ','')+T[k].c+x('',' balance')}</dt><dd${a-n<0?' class="warn"':''}>${esc(nf(a))} → ${esc(nf(a-n))}</dd>`:''}${also.length?`<dt>${x('Turut bercuti','Also off')}</dt><dd class="warn">${esc(also.join(', '))}</dd>`:''}${r.type==='annual'&&datesOf(r).some(peakOf)?`<dt>Peak period</dt><dd class="warn">${esc([...new Set(datesOf(r).map(peakOf).filter(Boolean).map(p=>p.name))].join(', '))}</dd>`:''}</dl></div>
${ds.length?`<div class="files">${ds.map(docRow).join('')}</div>`:''}
<div class="act"><input class="fi" id="note${i}" placeholder="${x('Nota kepada ','Note to ')}${esc(first(nm(r.staff_id)))} (${x('pilihan','optional')})" aria-label="${x('Nota','Note')}" maxlength="300">${s==='cancelreq'?`<button class="btn p" data-act="dec" data-i="${i}" data-v="cancel_ok">${x('Batalkan cuti','Cancel the leave')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="cancel_no">${x('Kekalkan','Keep it')}</button>`:`<button class="btn p" data-act="dec" data-i="${i}" data-v="approved">${x('Lulus','Approve')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="rejected">${x('Tolak','Reject')}</button>`}</div></div>`;
  }).join('')||'<div class="card"><p class="empty">'+x('Permohonan baharu akan muncul di sini.','New requests appear here.')+'</p></div>'}</div>
<h2 class="h2">${x('Keputusan terkini','Recent decisions')}</h2>${HIST.map((r,i)=>{const s=status(r);return `<div class="rq">${chip(r.type)}<span class="t"><b>${esc(nm(r.staff_id))}</b><span class="mu">${esc(rRange(r))} · ${esc(dl(countDays(r)))}${r.note?' · '+esc(r.note):''}</span></span><span class="st ${s}">${stl(s)}</span>${r.status==='approved'||r.status==='rejected'?`<button class="btn d" data-act="undo" data-i="${i}">${x('Buat asal','Undo')}</button>`:''}</div>`}).join('')||'<p class="empty">'+x('Belum ada keputusan.','No decisions yet.')+'</p>'}`;
}
async function decide(r,act,note,btn){
  if(btn)btn.disabled=true;
  const v=await adm('decide',{id:r.id,action:act,note}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  if(v.error){flash(v.error);if(btn)btn.disabled=false;return}
  flash(act==='approved'?x('Diluluskan.','Approved.'):act==='rejected'?x('Ditolak.','Rejected.'):x('Disimpan.','Saved.'));
  await load();
}
const staffIds=()=>S.staff.filter(s=>s.active).map(s=>s.id);
function vStaff(){
  if(!S.admin)return mgrOnly(x('Cuti staff','Staff leave'));
  const ids=staffIds();
  return `<h1 class="h1">${x('Cuti staff','Staff leave')}</h1>
<p class="mu">${x('Semua staff dari sistem kehadiran ada di sini (kod dan PIN yang sama). Tambah atau buang staff di ','Everyone from attendance is here, with the same code and PIN. Add or remove staff in ')}<a class="lnk" href="#people">Staff & PINs</a>. ${x('Biarkan kosong untuk guna nilai asal (Akta Kerja 1955 ikut tempoh khidmat; cuti tahunan diprorata pada tahun mula kerja).','Leave a box empty to use the default (Employment Act 1955 by years of service; annual leave is prorated in the year someone joins).')}</p>
${ids.map(id=>{const p=S.profiles[id]||{join:'',ent:{},adj:{}},u=usage(reqsOf(id)),s=S.staff.find(v=>v.id===id);
  return `<div class="card"><h2 class="h18">${esc(nm(id))} <span class="mu">${esc(s.code)} · ${esc(s.role||'')}</span></h2><p class="mu">AL ${esc(nf(avail(id,u,'annual')))} ${x('baki','left')} · MC ${esc(nf(avail(id,u,'sick')))} ${x('baki','left')} · UL ${esc(nf(u.unpaid.used))}${phw(id).length?' · RL '+esc(nf(avail(id,u,'replace')))+' left (worked '+esc(phw(id).map(fd).join(', '))+')':''}${okd(p.join)?'':' · <span class="warn">'+x('tarikh mula belum ditetapkan','start date not set')+'</span>'}</p>
<div class="two"><div><label class="lbl" for="sj${id}">${x('Tarikh mula kerja','Start date')}</label><input class="fi" type="date" id="sj${id}" value="${esc(okd(p.join)?p.join:'')}"></div><div><label class="lbl" for="sg${id}">Gender</label><select class="fi" id="sg${id}"><option value="">Not set</option><option value="M" ${p.gender==='M'?'selected':''}>Male</option><option value="F" ${p.gender==='F'?'selected':''}>Female</option></select></div></div>
<label class="lbl" for="sm_${id}">Email for sign-in codes</label><input class="fi" type="email" id="sm_${id}" value="${esc(p.email||'')}" placeholder="Leave empty to log in with code and PIN only" autocomplete="off">
<div class="ents">${ENT.filter(t=>hasType(id,t.k)||t.k==='festive').map(t=>`<div><label class="lbl" for="se${id}_${t.k}">${esc(tn(t.k))}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="se${id}_${t.k}" value="${esc((p.ent||{})[t.k]??'')}" placeholder="${esc(nf(ent(id,t.k)??0))}"></div>`).join('')}<div><label class="lbl" for="sa${id}">${x('Pelarasan AL','AL adjustment')}</label><input class="fi" type="number" step="0.5" inputmode="decimal" id="sa${id}" value="${esc((p.adj||{}).annual??'')}" placeholder="0"></div></div>
<div class="btns mb0"><button class="btn p" data-act="ssave" data-id="${id}">${x('Simpan','Save')}</button><span class="mu" id="sm${id}" role="status"></span></div></div>`}).join('')||'<div class="card"><p class="empty">'+x('Tiada staff aktif.','No active staff.')+'</p></div>'}`;
}
async function sSave(id,btn){
  const e={};ENT.forEach(t=>{const el=$(`se${id}_${t.k}`),v=el?el.value:String((profOf(id).ent||{})[t.k]??'');if(v!=='')e[t.k]=Math.max(0,+v)});
  const av=$('sa'+id).value;btn.disabled=true;
  const v=await adm('staff',{staff_id:id,join:$('sj'+id).value,gender:$('sg'+id).value,email:$('sm_'+id).value.trim(),ent:e,adj:av!==''?{annual:+av}:{}}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  btn.disabled=false;
  if(v.error){$('sm'+id).textContent=v.error;return}
  await load(true);const m=$('sm'+id);if(m)m.textContent=x('Disimpan','Saved');
}
function vSettings(){
  if(!S.admin)return mgrOnly(x('Tetapan cuti','Leave settings'));
  const s=S.cfg;if(!PK)PK=[...(s.peaks||[])];if(!HOL)HOL=[...(s.holidays||[])].filter(h=>okd(h.date)).sort((a,b)=>a.date.localeCompare(b.date));
  const DW=LANG==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  return `<h1 class="h1">${x('Tetapan cuti','Leave settings')}</h1>
<div class="card mt16"><label class="lbl f" for="s_ap">${x('Nama pelulus (dilihat staff)','Approver shown to staff')}</label><input class="fi" id="s_ap" maxlength="80" value="${esc(s.approver||'')}" placeholder="${x('cth. Hafiz (Pengurus klinik)','e.g. Hafiz (Clinic manager)')}">
<p class="lbl">${x('Hari bekerja','Working days')}</p><div class="wdays">${[1,2,3,4,5,6,0].map(d=>`<label class="cb"><input type="checkbox" id="wd${d}" ${(s.workdays||[]).includes(d)?'checked':''}>${DW[d]}</label>`).join('')}</div>
<p class="lbl">${x('Kelayakan asal (hari setahun)','Default entitlements (days a year)')}</p><div class="ents">${ENT.map(t=>`<div><label class="lbl" for="df_${t.k}">${esc(tn(t.k))}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="df_${t.k}" value="${esc((s.defaults||{})[t.k]??'')}" placeholder="${t.k==='annual'||t.k==='sick'?x('Ikut khidmat','By service'):esc(t.d)}"></div>`).join('')}</div>
<label class="lbl" for="s_nt">Notice needed for annual leave (days)</label><input class="fi" type="number" min="0" max="60" id="s_nt" value="${esc(s.notice||0)}"><p class="mu">0 means no minimum. Emergency and urgent leave aren't affected.</p>
<div class="btns mb0"><button class="btn p" data-act="setsave">${x('Simpan tetapan','Save settings')}</button><span class="mu" id="s_msg" role="status"></span></div></div>
<div class="card"><h2 class="h18">Peak periods</h2><p class="mu">Staff are told that annual leave on these dates needs your written approval first. Press Save settings after changes.</p>
<div class="two"><div><label class="lbl" for="pk_s">From</label><input class="fi" type="date" id="pk_s"></div><div><label class="lbl" for="pk_e">To</label><input class="fi" type="date" id="pk_e"></div></div>
<label class="lbl" for="pk_n">Name</label><input class="fi" id="pk_n" maxlength="60" placeholder="e.g. Ramadan rush, school holidays">
<div class="btns"><button class="btn" data-act="padd">Add peak period</button></div>
${PK.map((p,i)=>`<div class="hol"><b>${esc(p.name)}</b><span>${esc(fd(p.start))} – ${esc(fd(p.end))} <button class="lnk" data-act="pdel" data-i="${i}">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class="empty">None yet.</p>'}</div>
<div class="card"><h2 class="h18">${x('Cuti umum','Public holidays')}</h2><p class="mu">${x('Tidak dikira sebagai cuti. Tekan Simpan tetapan selepas ubah.','Not counted as leave. Press Save settings after changes.')}</p>
<div class="two"><div><label class="lbl" for="h_d">${x('Tarikh','Date')}</label><input class="fi" type="date" id="h_d"></div><div><label class="lbl" for="h_n">${x('Nama','Name')}</label><input class="fi" id="h_n" maxlength="60" placeholder="${x('cth. Hari Raya Aidilfitri','e.g. Hari Raya Aidilfitri')}"></div></div>
<div class="btns"><button class="btn" data-act="hadd">${x('Tambah cuti umum','Add holiday')}</button></div>
${HOL.map((h,i)=>`<div class="hol"><b>${esc(h.name)}</b><span>${esc(fdw(h.date))} <button class="lnk" data-act="hdel" data-i="${i}">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class="empty">'+x('Belum ada.','None yet.')+'</p>'}</div>`;
}
async function setSave(){
  const defs={};ENT.forEach(t=>{const v=$('df_'+t.k).value;if(v!=='')defs[t.k]=Math.max(0,+v)});
  $('s_msg').textContent=x('Menyimpan…','Saving…');
  const v=await adm('cfg',{approver:$('s_ap').value.trim(),workdays:[0,1,2,3,4,5,6].filter(d=>$('wd'+d).checked),holidays:HOL||[],defaults:defs,notice:+($('s_nt').value||0),peaks:PK||[]}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  if(v.error){$('s_msg').textContent=v.error;return}
  HOL=null;PK=null;await load(true);const m=$('s_msg');if(m)m.textContent=x('Disimpan.','Saved.');
}

/* ---------- leave balances (manager) ---------- */
let BY=null;const BOPEN=new Set();
function inYear(fn,yr){const y0=YEAR;YEAR=yr;try{return fn()}finally{YEAR=y0}}
function balOf(id,yr){return inYear(()=>{
  const u=usage(reqsOf(id),String(yr)),out=[];
  for(const t of TYPES){
    if(t.from)continue;const v=u[t.k];
    if(t.k==='unpaid'){if(v.used||v.pend)out.push({t,used:v.used,pend:v.pend,ent:null});continue}
    const e=ent(id,t.k);if(e==null)continue;
    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;
    if(['maternity','paternity','hosp','festive','replace'].includes(t.k)&&!used&&!pend&&!(t.k==='festive'||t.k==='replace'?e:0))continue;
    out.push({t,used,pend,ent:e+(t.k==='annual'?adj(id,'annual'):0),left:avail(id,u,t.k),el:t.k==='annual'?u.emergency.used:0});
  }
  return out;
},yr)}
function recsOf(id,yr){return reqsOf(id).filter(r=>datesOf(r).some(d=>d.startsWith(String(yr)))).sort((a,b)=>(datesOf(b)[0]||'').localeCompare(datesOf(a)[0]||''))}
function vBalances(){
  if(!S.admin)return mgrOnly('Leave balances');
  const yr=BY||YEAR,ids=staffIds();
  return `<h1 class="h1">Leave balances</h1><p class="sub">What each staff member has left in ${yr}, and every leave record behind it.</p>
<div class="seg m0 mt16" role="group">${[YEAR-1,YEAR,YEAR+1].map(y=>`<button data-act="byear" data-v="${y}" aria-pressed="${y===yr}">${y}</button>`).join('')}</div>
${ids.map(id=>{const b=balOf(id,yr),recs=recsOf(id,yr),open=BOPEN.has(id),s=S.staff.find(v=>v.id===id)||{};
  const pendN=b.reduce((a,v)=>a+v.pend,0);
  return `<div class="card bal"><div class="sh m0"><h2 class="h18">${esc(tc(nm(id)))} <span class="mu">${esc(s.code||'')}</span></h2>${pendN?`<span class="st pending">${esc(dl(pendN))} pending</span>`:''}</div>
<div class="bt">${b.map(v=>`<div class="br"><span class="ttl n">${chip(v.t.k)}${esc(tn(v.t.k))}</span>${v.ent==null?`<span class="bv"><b>${esc(nf(v.used))}</b> taken</span>`:`<span class="bv"><b class="${v.left<0?'warn':''}">${esc(nf(v.left))}</b> of ${esc(nf(v.ent))} left</span>`}${v.ent!=null&&(v.used||v.el)?`<span class="mu bs">${esc(nf(v.used))} used${v.el?` (incl. ${esc(nf(v.el))} emergency)`:''}</span>`:''}</div>`).join('')}</div>
<button class="lnk" data-act="brec" data-id="${id}" aria-expanded="${open}">${open?'Hide':'Show'} ${recs.length} ${recs.length===1?'record':'records'}</button>
${open?`<div class="recs">${recs.map(r=>{const st=status(r);return `<button class="rr" data-act="req" data-id="${esc(r.id)}">${chip(r.type)}<span class="t"><b>${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}</b><span class="mu">${esc(tn(r.type))}, ${esc(dl(countDays(r,String(yr))))}${r.reason&&r.reason!=='Past leave recorded by admin'?', '+esc(r.reason):''}</span></span><span class="st ${st}">${stl(st)}</span></button>`}).join('')||'<p class="empty">No leave in '+yr+'.</p>'}</div>`:''}</div>`}).join('')||'<div class="card"><p class="empty">No active staff.</p></div>'}
<div class="btns"><button class="btn" data-act="bcsv">${ic('dl',18)}Download ${yr} records (CSV)</button></div>`;
}
function balCsv(){
  const yr=BY||YEAR,q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Code','Name','Leave type','From','To','Dates','Days counted in '+yr,'Status','Reason','Manager note']];
  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const r of recsOf(id,yr).reverse()){const d=datesOf(r);rows.push([s.code,tc(nm(id)),tn(r.type),d[0],d[d.length-1],d.join(' '),countDays(r,String(yr)),stl(status(r)),r.reason,r.note])}}
  rows.push([]);rows.push(['Code','Name','Leave type','Entitlement','Used','Pending','Left']);
  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const v of balOf(id,yr))rows.push([s.code,tc(nm(id)),tn(v.t.k),v.ent??'',v.used,v.pend,v.left??''])}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='leave-'+yr+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

/* ---------- notifications ---------- */
const PUSH={sup:'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window,on:null};
function lsGet(k){try{return localStorage.getItem(k)}catch(_){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(_){}}
async function pushState(){
  if(!PUSH.sup){PUSH.on=false;return}
  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();PUSH.on=!!sub&&Notification.permission==='granted'}catch(_){PUSH.on=false}
  if(S.view==='home'||S.view==='me'||S.view==='csettings')draw(1);
}
const u8=k=>{k=k.replace(/-/g,'+').replace(/_/g,'/');while(k.length%4)k+='=';const b=atob(k);return Uint8Array.from(b,c=>c.charCodeAt(0))};
const pushRoles=()=>[S.me?'staff':null,S.admin?'admin':null].filter(Boolean);
async function pushOn(){
  if(!PUSH.sup){flash(isIOS()&&!isStandalone()?'On iPhone: tap Share, then Add to Home Screen. Open the app from there and turn notifications on.':"This browser can't show notifications.");return}
  let perm=Notification.permission;if(perm==='default')perm=await Notification.requestPermission();
  if(perm!=='granted'){flash('Notifications are blocked for this site. Allow them in your phone or browser settings, then try again.');return}
  try{
    const k=await call('/api/push/key');const r=await navigator.serviceWorker.ready;
    let sub=await r.pushManager.getSubscription();if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.key)});
    for(const role of pushRoles()){const v=await call('/api/push/sub',{role,sub:sub.toJSON()});if(v.error){flash(v.error);return}}
    PUSH.on=true;lsSet('pushAsk','done');flash('Notifications are on for this device.');draw(1);
  }catch(e){flash("Couldn't turn on notifications. Try again.")}
}
async function pushOff(){
  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();if(sub){for(const role of pushRoles())await call('/api/push/unsub',{role,endpoint:sub.endpoint});await sub.unsubscribe()}}catch(_){}
  PUSH.on=false;flash('Notifications are off for this device.');draw(1);
}
function pushWhat(role){return role==='admin'?'New leave requests, urgent leave, cancellation requests, new documents, flagged clock-ins, and anyone still clocked in at 10:30pm.':'When your leave is approved or not, when a new payslip is ready, and a reminder if you are still clocked in at 10:30pm.'}
function pushCardBody(role){
  if(PUSH.on===null)pushState();
  const ios=isIOS()&&!isStandalone();
  return `<p class="mu">${esc(pushWhat(role))}</p>${!PUSH.sup?`<p class="note">${ic('info',18)}<span>${ios?'On iPhone, notifications only work from the installed app. Tap Share, then Add to Home Screen, open the app from your Home Screen and come back here.':"This browser can't show notifications. Try Chrome on Android or the installed app on iPhone."}</span></p>`:PUSH.on?`<p class="nw nwok">${ic('chk',16)}On for this device</p><div class="btns mb0"><button class="btn" data-act="pushtest" data-r="${role}">Send a test</button><button class="lnk" data-act="pushoff">Turn off</button></div>`:`<div class="btns mb0"><button class="btn p" data-act="pushon">Turn on notifications</button></div>`}`;
}
const pushCard=role=>`<div class="card">${pushCardBody(role)}</div>`;
function pushAsk(){
  if(PUSH.on===null){pushState();return ''}
  if(PUSH.on||lsGet('pushAsk')||(!PUSH.sup&&!(isIOS()&&!isStandalone()))||(PUSH.sup&&Notification.permission==='denied'))return '';
  const msg=S.admin&&!S.me?'Get notified straight away about new leave, urgent leave and flagged clock-ins.':S.admin?'Get notified about your own leave and payslips, and about new leave and flagged clock-ins for the team.':'Get notified when your leave is approved and when a new payslip is ready.';
  return `<div class="card pask">${ic('bell',22)}<div><b>Turn on notifications</b><p class="mu">${esc(msg)}</p><div class="btns mb0"><button class="btn p" data-act="pushon">Turn on</button><button class="lnk" data-act="pushno">Not now</button></div></div></div>`;
}

/* ---------- attendance (manager) ---------- */
function armed(b,label,fn){if(b.dataset.armed){delete b.dataset.armed;fn();return}const t=b.textContent;b.dataset.armed='1';b.textContent=label;setTimeout(()=>{if(b.isConnected&&b.dataset.armed){delete b.dataset.armed;b.textContent=t}},4e3)}
let AT={day:'',today:null,from:'',to:'',who:'',recs:null,busy:false};
async function loadAtt2(){
  if(!AT.day)AT.day=WDAY();if(!AT.to){AT.to=WDAY();AT.from=add(WDAY(),-6)}
  const [t,r]=await Promise.all([call('/api/admin/today?day='+AT.day).catch(()=>null),call('/api/admin/punches?from='+AT.from+'&to='+AT.to+'&staff='+(AT.who||'')).catch(()=>null)]);
  AT.today=t&&!t.error?t:{rows:[],error:(t&&t.error)||'Couldn\'t load.'};AT.recs=r&&!r.error?r.rows:[];if(S.view==='attendance')draw(1);
}
const FLN={wifi:'Not on clinic Wi-Fi',shared:"Another staff member's phone",phone:'Not their usual phone',peranti:'Not their usual phone',manual:'Manual record'};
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
<div class="btns mb0"><span class="mu">${(AT.recs||[]).length} records</span><button class="btn" data-act="acsv">${ic('dl',18)}Download CSV</button></div></div>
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

/* ---------- staff & PINs (manager) ---------- */
let PP={rows:null,edit:null};
async function loadPeople(){const r=await call('/api/admin/staff').catch(()=>null);PP.rows=r&&r.rows||[];if(S.view==='people')draw(1)}
function vPeople(){
  if(!S.admin)return mgrOnly('Staff & PINs');
  if(!PP.rows){loadPeople();return `<h1 class="h1">Staff & PINs</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  return `<h1 class="h1">Staff & PINs</h1><p class="sub">Staff log in with their code and PIN. Leave entitlements, gender and sign-in email are under <a class="lnk" href="#staff">Staff leave</a>.</p>
<div class="btns"><button class="btn p" data-act="pnew">${ic('plus',18)}Add staff member</button></div>
${PP.rows.map(r=>`<div class="card pp${r.active?'':' off'}"><div class="sh m0"><h2 class="h18">${esc(tc(r.name))} <span class="mu">${esc(r.code)}</span></h2><span class="st ${r.active?'approved':'cancelled'}">${r.active?'Active':'Inactive'}</span></div>
<p class="mu">${esc(r.role||'No role set')} · shift starts ${esc(r.shift_start)} · ${r.has_device?'phone registered':'no phone registered yet'}</p>
<div class="pa2"><button class="btn" data-act="pedit" data-id="${r.id}">Edit</button><button class="btn" data-act="ppin" data-id="${r.id}">Reset PIN</button>${r.has_device?`<button class="btn" data-act="pdev" data-id="${r.id}">Reset phone</button>`:''}<button class="btn" data-act="pout" data-id="${r.id}">Log out all devices</button></div></div>`).join('')}`;
}
function peopleForm(id){
  const r=id?PP.rows.find(v=>v.id===id):null;PP.edit=id;
  openSheet(`<div class="sh"><h2>${r?'Edit '+esc(r.code):'Add staff member'}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<label class="lbl f" for="pfN">Full name</label><input class="fi" id="pfN" maxlength="60" value="${esc(r?r.name:'')}">
<div class="two"><div><label class="lbl" for="pfR">Position</label><input class="fi" id="pfR" maxlength="40" value="${esc(r?r.role:'')}" placeholder="e.g. Clinic assistant"></div><div><label class="lbl" for="pfS">Shift starts</label><input class="fi" type="time" id="pfS" value="${esc(r?r.shift_start:'10:00')}"></div></div>
${r?`<label class="cb mt12"><input type="checkbox" id="pfA" ${r.active?'checked':''}> Active (untick when someone leaves; they can no longer log in)</label>`:`<div class="two"><div><label class="lbl" for="pfC">Staff code</label><input class="fi" id="pfC" maxlength="12" placeholder="Leave empty for next number"></div><div><label class="lbl" for="pfP">First PIN (4–8 digits)</label><input class="fi" id="pfP" inputmode="numeric" maxlength="8" autocomplete="off"></div></div>`}
<p class="msg" id="pfM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="psave">Save</button></div>`);
}
async function peopleSave(b){
  const id=PP.edit,body={name:$('pfN').value.trim(),role:$('pfR').value.trim(),shift_start:$('pfS').value};
  if(id)body.active=$('pfA').checked;else{body.code=$('pfC').value.trim();body.pin=$('pfP').value.trim()}
  b.disabled=true;const v=await call(id?'/api/admin/staff/'+id:'/api/admin/staff',body).catch(()=>({error:'No connection.'}));b.disabled=false;
  if(v.error){$('pfM').textContent=v.error;return}closeSheet();flash(id?'Saved.':'Added '+(v.code||'')+'. Give them their code and PIN.');PP.rows=null;loadPeople();load(true);
}
function pinForm(id){const r=PP.rows.find(v=>v.id===id);openSheet(`<div class="sh"><h2>Reset PIN</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">${esc(tc(r.name))} (${esc(r.code)}) will be logged out everywhere and must use the new PIN.</p><label class="lbl f" for="npN">New PIN (4–8 digits)</label><input class="fi" id="npN" inputmode="numeric" maxlength="8" autocomplete="off"><p class="msg" id="npM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="ppinsave" data-id="${id}">Save new PIN</button></div>`)}
async function pinSave(id,b){b.disabled=true;const v=await call('/api/admin/staff/'+id+'/pin',{pin:$('npN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('npM').textContent=v.error;return}closeSheet();flash('PIN changed. Tell them the new PIN in person.')}

/* ---------- clinic settings (manager) ---------- */
let CS={set:null,dev:null,msg:''};
async function loadCs(){const [a,b,c,p,k]=await Promise.all([call('/api/admin/settings').catch(()=>null),call('/api/admin/ops/devices').catch(()=>null),call('/api/admin/ops/docs').catch(()=>null),call('/api/admin/privacy/state').catch(()=>null),call('/api/admin/ops/backup-status').catch(()=>null)]);CS.bk=k&&!k.error?k:null;CS.priv=p&&!p.error?p:null;CS.set=a&&!a.error?a:{};CS.dev=b&&b.devices||[];CS.docs=c&&!c.error?c:null;if(S.view==='csettings')draw(1)}
function vClinicSet(){
  if(!S.admin)return mgrOnly('Clinic settings');
  if(!CS.set){loadCs();return `<h1 class="h1">Clinic settings</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const s=CS.set,ua=u=>{u=String(u||'');const os=/iPhone|iPad/.test(u)?'iPhone/iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'Mac':'Device';const br=/Edg\//.test(u)?'Edge':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':/Firefox/.test(u)?'Firefox':'browser';return os+', '+br};
  return `<h1 class="h1">Clinic settings</h1>
<div class="card mt16"><h2 class="h18">Clock-in location</h2><label class="cb"><input type="checkbox" id="csG" ${s.geofence==='1'?'checked':''}> Staff must be near the clinic to clock in or out</label>
<div class="two"><div><label class="lbl" for="csLa">Clinic latitude</label><input class="fi" id="csLa" inputmode="decimal" value="${esc(s.clinic_lat||'')}"></div><div><label class="lbl" for="csLo">Clinic longitude</label><input class="fi" id="csLo" inputmode="decimal" value="${esc(s.clinic_lng||'')}"></div></div>
<button class="lnk mt8" data-act="chere">Use my location now (only when you're at the clinic)</button>
<div class="two"><div><label class="lbl" for="csR">Allowed distance (m)</label><input class="fi" type="number" id="csR" min="30" max="2000" value="${esc(s.radius_m||'')}"></div><div><label class="lbl" for="csA">GPS accuracy limit (m)</label><input class="fi" type="number" id="csA" min="20" max="2000" value="${esc(s.max_acc||'')}"></div></div>
<label class="lbl" for="csL">Minutes late before it counts as late</label><input class="fi" type="number" id="csL" min="0" max="120" value="${esc(s.grace_min||'')}">
<p class="msg" id="csM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="cset">Save</button><a class="lnk" href="#wifi">Clinic Wi-Fi networks</a></div></div>
<div class="card"><h2 class="h18">Notifications on this device</h2>${pushCardBody('admin')}</div>
<div class="card"><h2 class="h18">Manager password</h2><input type="text" name="username" autocomplete="username" value="admin" hidden><label class="lbl f" for="cpC">Current password</label><input class="fi" type="password" id="cpC" autocomplete="current-password"><label class="lbl" for="cpN">New password (at least 10 characters)</label><input class="fi" type="password" id="cpN" autocomplete="new-password" minlength="10"><p class="mu">Changing it logs out the manager on every other device.</p><p class="msg" id="cpM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="cpw">Change password</button></div></div>
<div class="card"><h2 class="h18">Devices signed in as manager</h2><p class="mu">You get an email whenever a new device signs in.</p>${(CS.dev||[]).slice().reverse().map(d=>`<div class="hol"><b>${esc(ua(d.ua))}${d.me?' <span class="st approved">This device</span>':''}</b><span>Last used ${esc(fts(d.last))}</span></div>`).join('')||'<p class="empty">No devices recorded yet.</p>'}<div class="btns mb0"><button class="btn" data-act="call">Log out all other devices</button></div></div>
${CS.docs?`<div class="card"><h2 class="h18">Document storage</h2><p class="mu">${CS.docs.in_db+CS.docs.in_r2} staff documents, ${esc((CS.docs.bytes/1048576).toFixed(1))} MB. ${CS.docs.connected?`File storage (R2) is connected: new uploads go there and can be up to 8 MB. ${CS.docs.in_db?`${CS.docs.in_db} older document${CS.docs.in_db>1?'s are':' is'} still in the database and will move tonight.`:'All documents are in file storage.'}`:'Documents are kept in the database, up to 1.5 MB each. Connect Cloudflare file storage (R2) to store them separately and allow larger files.'}</p>${CS.docs.connected&&CS.docs.in_db?`<div class="btns mb0"><button class="btn" data-act="cdocs">Move them now</button></div>`:''}</div>`:''}
${CS.priv?privCard():''}
<div class="card"><h2 class="h18">Backups and app health</h2>${bkLine(CS.bk)}${CS.bk?(CS.bk.errors7?`<p class="note warnn">${ic('info',18)}<span>${CS.bk.errors7} server error${CS.bk.errors7>1?'s':''} in the last 7 days. The details were emailed to the clinic Gmail.</span></p>`:`<p class="nw nwok">${ic('chk',16)}No server errors in the last 7 days.</p>`):''}<p class="mu">Every night at about 3am, everything (staff, attendance, leave, payslips, roster, the activity log and the list of documents) is saved to Cloudflare file storage, which keeps the last 30 nights, and emailed to dr.albaghdadigroup@gmail.com. MC slips and other documents are kept in file storage as files. The backups contain salaries and IC numbers, so don't forward them.</p>${CS.bk&&CS.bk.r2&&CS.bk.r2.length?`<details class="bkl"><summary>Backups in file storage (${CS.bk.r2.length})</summary>${CS.bk.r2.map(f=>`<div class="mo"><div class="t"><b>${esc(f.key.replace('klinik-staff-backup-','').replace('.json.gz',''))}</b><span class="mu">${esc(f.kb)} KB</span></div><a class="btn sm" href="/api/admin/ops/backup-file/${esc(f.key)}">Download</a></div>`).join('')}</details>`:''}<div class="btns mb0"><button class="btn" data-act="cbak">${ic('dl',18)}Download a full backup now</button></div></div>`;
}
const PVK={documents:'documents',leave:'leave requests',clock:'clock records',payslips:'payslips',roster:'roster changes',drafts:'payroll drafts',log:'activity log entries',locations:'clock-in locations'};
function privCard(){
  const p=CS.priv,c=p.cfg,pr=p.preview,due=Object.entries(pr.counts).filter(([,n])=>n);
  return `<div class="card"><h2 class="h18">Records and privacy</h2><p class="mu">Old records are deleted automatically each night, after the backup. The Employment Act asks for attendance and pay records to be kept at least 6 years; 7 also covers income tax.</p>
<div class="two"><div><label class="lbl f" for="prY">Keep records for (years)</label><input class="fi" type="number" id="prY" min="6" max="20" value="${esc(c.keep_years)}"></div><div><label class="lbl f" for="prM">Keep clock-in location for (months)</label><input class="fi" type="number" id="prM" min="3" max="60" value="${esc(c.loc_months)}"></div></div>
<p class="hint2">Records from before ${esc(fdy(pr.cutoffs.keep))} are deleted; location, network and phone details from before ${esc(fdy(pr.cutoffs.loc))} are cleared (the times stay). ${due.length?`Tonight: ${esc(due.map(([k,n])=>n+' '+(PVK[k]||k)).join(', '))}.`:'Nothing is due to be deleted yet.'}</p>
<p class="msg" id="prMsg" role="status"></p><div class="btns mb0"><button class="btn" data-act="prsave">Save</button><a class="lnk" href="#privacy">Read the staff notice</a></div>
<h3 class="h18 mt16">Privacy notice read by</h3>${p.acks.map(a=>`<div class="mo"><div class="t"><b>${esc(tc(a.name))}</b><span class="mu">${esc(a.code)}</span></div>${a.at?`<span>${esc(fts(a.at))}</span>`:'<span class="warn">Not yet</span>'}</div>`).join('')}</div>`;
}
async function prSave(b){b.disabled=true;const v=await call('/api/admin/privacy/cfg',{keep_years:$('prY').value,loc_months:$('prM').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('prMsg').className=v.error?'msg':'okmsg';$('prMsg').textContent=v.error||'Saved.';if(!v.error){CS.set=null;loadCs()}}
async function csetSave(b){b.disabled=true;const v=await call('/api/admin/settings',{geofence:$('csG').checked,clinic_lat:$('csLa').value,clinic_lng:$('csLo').value,radius_m:$('csR').value,max_acc:$('csA').value,grace_min:$('csL').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('csM').className=v.error?'msg':'okmsg';$('csM').textContent=v.error||'Saved.';if(!v.error)CS.set=null}
function csHere(){if(!navigator.geolocation)return flash("This browser can't share location.");flash('Getting your location…');navigator.geolocation.getCurrentPosition(p=>{$('csLa').value=p.coords.latitude.toFixed(7);$('csLo').value=p.coords.longitude.toFixed(7);flash('Filled in (±'+Math.round(p.coords.accuracy)+' m). Press Save.')},()=>flash("Couldn't get your location. Allow location and try again."),{enableHighAccuracy:true,timeout:2e4,maximumAge:0})}
async function cpwSave(b){b.disabled=true;const v=await call('/api/admin/password',{current:$('cpC').value,password:$('cpN').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('cpM').className=v.error?'msg':'okmsg';$('cpM').textContent=v.error||'Password changed. Other devices are logged out.';if(!v.error){$('cpC').value=$('cpN').value=''}}

/* ---------- activity log (manager) ---------- */
let LG={from:'',to:'',who:'',kind:'',data:null,busy:false};
async function loadLog(){
  if(LG.busy)return;LG.busy=true;if(!LG.to){LG.to=TODAY;LG.from=add(TODAY,-30)}
  const r=await call('/api/admin/log?from='+LG.from+'&to='+LG.to).catch(()=>null);
  LG.busy=false;LG.data=r&&!r.error?r:{error:(r&&r.error)||"Couldn't load the log."};if(S.view==='log')draw(1);
}
const LOGK={clock:'Clock in/out',leave:'Leave',pay:'Payslips',login:'Log-ins & security'};
function logShown(){return (LG.data&&LG.data.events||[]).filter(e=>(!LG.who||e.who===LG.who)&&(!LG.kind||e.kind===LG.kind))}
function vLog(){
  if(!S.admin)return mgrOnly('Activity log');
  if(!LG.data){loadLog();return `<h1 class="h1">Activity log</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const d=LG.data,ev=logShown(),dayOf=ts=>new Date(ts+8*36e5).toISOString().slice(0,10),tm=ts=>new Date(ts+8*36e5).toISOString().slice(11,16);
  const days=[...new Set(ev.map(e=>dayOf(e.ts)))];
  const FL={wifi:'Not on clinic Wi-Fi',shared:"On another staff member's phone",phone:'Not their usual phone'};
  return `<h1 class="h1">Activity log</h1><p class="sub">Everything staff and the manager did in the app: clock-ins, leave, documents, payslips and log-ins.</p>
<div class="card mt16"><div class="two"><div><label class="lbl f" for="lgW">Person</label><select class="fi" id="lgW" data-lg="who"><option value="">Everyone</option>${(d.staff||[]).map(s=>`<option value="${esc(s.code)}" ${LG.who===s.code?'selected':''}>${esc(s.code)} ${esc(tc(s.name))}</option>`).join('')}<option value="admin" ${LG.who==='admin'?'selected':''}>Manager (admin)</option></select></div>
<div><label class="lbl f" for="lgK">Type</label><select class="fi" id="lgK" data-lg="kind"><option value="">Everything</option>${Object.entries(LOGK).map(([k,v])=>`<option value="${k}" ${LG.kind===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
<div class="two"><div><label class="lbl" for="lgF">From</label><input class="fi" type="date" id="lgF" data-lg="from" value="${esc(d.from)}"></div><div><label class="lbl" for="lgT">To</label><input class="fi" type="date" id="lgT" data-lg="to" value="${esc(d.to)}"></div></div>
<div class="btns mb0"><span class="mu">${ev.length} ${ev.length===1?'entry':'entries'}</span><button class="btn" data-act="logcsv">${ic('dl',18)}Download CSV</button></div></div>
${d.error?`<p class="msg">${esc(d.error)}</p>`:''}
${days.map(dy=>`<h2 class="h2">${esc(fdw(dy))}</h2><div class="card lg">${ev.filter(e=>dayOf(e.ts)===dy).map(e=>`<div class="le${(e.flags||[]).length?' bad':''}"><time>${tm(e.ts)}</time><div><b>${esc(e.who==='admin'?'Manager':tc(e.name)||e.who)}</b> <span>${esc(e.text)}</span>${e.detail?`<small>${esc(e.detail)}</small>`:''}${(e.flags||[]).map(f=>`<em>${esc(FL[f]||f)}</em>`).join('')}</div><span class="lk">${esc(LOGK[e.kind]||'')}</span></div>`).join('')}</div>`).join('')||'<div class="card"><p class="empty">Nothing recorded for this choice.</p></div>'}`;
}
function logCsv(){
  const q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Date','Time','Staff code','Name','Type','Activity','Details','Flags']];
  for(const e of logShown()){const t=new Date(e.ts+8*36e5).toISOString();rows.push([t.slice(0,10),t.slice(11,16),e.who==='admin'?'':e.who,e.who==='admin'?'Manager':e.name,LOGK[e.kind]||'',e.text,e.detail,(e.flags||[]).join(' ')])}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='activity-log-'+LG.from+'-to-'+LG.to+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

/* ---------- staff documents (manager) ---------- */
let SD={fs:'',fm:''};
function vStaffDocs(){
  if(!S.admin)return mgrOnly('Staff documents');
  const ym=ts=>{const d=new Date(ts+8*36e5);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)};
  const rows=(S.adocs||[]).map(d=>({d,r:S.all.find(r=>r.id===d.req_id)})).filter(v=>v.r).sort((a,b)=>b.d.created_at-a.d.created_at);
  const months=[...new Set(rows.map(v=>ym(v.d.created_at)))];
  const ids=[...new Set(rows.map(v=>v.r.staff_id))];
  const sh=rows.filter(v=>(!SD.fs||String(v.r.staff_id)===SD.fs)&&(!SD.fm||ym(v.d.created_at)===SD.fm));
  return `<h1 class="h1">Staff documents</h1><p class="sub">Every file staff have attached to their leave, such as MC slips. Tap a file to open it.</p>
<div class="card mt16"><div class="two"><div><label class="lbl f" for="sdS">Staff</label><select class="fi" id="sdS" data-sd="fs"><option value="">Everyone</option>${ids.map(id=>`<option value="${id}" ${SD.fs===String(id)?'selected':''}>${esc(tc(nm(id)))}</option>`).join('')}</select></div><div><label class="lbl f" for="sdM">Uploaded in</label><select class="fi" id="sdM" data-sd="fm"><option value="">Any month</option>${months.map(m=>`<option value="${m}" ${SD.fm===m?'selected':''}>${esc(monthName(m))}</option>`).join('')}</select></div></div><p class="mu mt8">${sh.length} ${sh.length===1?'document':'documents'}</p></div>
${sh.map(({d,r})=>{const st=status(r);return `<div class="card sdoc">${docRow(d)}<div class="sdm"><b>${esc(tc(nm(r.staff_id)))}</b><span>${chip(r.type)} ${esc(tn(r.type))}, ${esc(rRange(r))}</span><span class="st ${st}">${stl(st)}</span><button class="lnk" data-act="req" data-id="${esc(r.id)}">Open request</button></div></div>`}).join('')||'<div class="card"><p class="empty">No documents for this choice.</p></div>'}`;
}

/* ---------- payslips ---------- */
let PAY={list:null,pin:'',pinAt:0,slip:null,want:''},PADM={state:null,imp:null,sel:'',view:null,fs:'',fy:'',all:null};
const rm=n=>Number(n||0).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const monthName=m=>{const [y,mo]=String(m).split('-');return new Date(+y,+mo-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'})};
const cap=s=>String(s||'').toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase());
async function loadPayList(){const r=await call('/api/pay/list').catch(()=>null);PAY.list=r&&r.months||[];if(S.view==='payslips')draw(1)}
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
<div class="ssig"><div><span>Prepared by</span><i></i><b>${esc(c.prepared_by||'')}</b><small>Date:</small></div><div><span>Received by</span><i></i><b>${esc(w.name||'')}</b><small>Date:</small></div></div></article>`;
}
function slipPage(p,back){
  return `<div class="noprint slipbar"><button class="lnk back" data-act="${back}">${ic('back',18)}All payslips</button><button class="btn p" data-act="payprint">${ic('prn',18)}Print or save as PDF</button></div>${slipHtml(p)}`;
}
function vPayslips(){
  if(!S.me)return needStaff('My payslips');
  if(PAY.list===null){loadPayList();return `<h1 class="h1">My payslips</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  if(PAY.slip)return slipPage(PAY.slip,'payback');
  return `<h1 class="h1">My payslips</h1><p class="sub">Tap a month and enter your PIN to open it. You can print it or save it as a PDF.</p>
<div class="card mt16 plist">${PAY.list.map(m=>`<button class="pm" data-act="payopen" data-m="${esc(m.month)}">${ic('pay',20)}<span><b>${esc(monthName(m.month))}</b><small>Payslip</small></span>${ic('r',18)}</button>`).join('')||'<p class="empty">No payslips yet. They show here once the clinic publishes them.</p>'}</div>`;
}
function payOpen(m){
  PAY.want=m;
  if(PAY.pin&&Date.now()-PAY.pinAt<5*6e4)return payUnlock();
  openSheet(`<div class="sh"><h2>${esc(monthName(m))}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<form id="payPinF"><p class="mu">Payslips are private. Enter your PIN to open it.</p><label class="lbl f" for="payPin">PIN</label><input class="fi" id="payPin" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password" required><p class="msg" id="payMsg" role="status"></p><div class="btns mb0"><button class="btn p" type="submit">Open payslip</button></div></form>`);
  setTimeout(()=>{const i=$('payPin');if(i)i.focus()},60);
}
async function payUnlock(){
  const i=$('payPin'),pin=i?i.value:PAY.pin,m=$('payMsg');if(m)m.textContent='Opening…';
  const r=await call('/api/pay/slip',{month:PAY.want,pin}).catch(()=>({error:"Couldn't connect. Try again."}));
  if(r.error){PAY.pin='';if(m)m.textContent=r.error;else payOpen(PAY.want);return}
  PAY.pin=pin;PAY.pinAt=Date.now();PAY.slip={...r,code:S.code};closeSheet();draw(1);window.scrollTo(0,0);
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
${months.map(m=>`<div class="card"><h3 class="h18">${esc(monthName(m))}</h3>${sh.filter(v=>v.month===m).map(v=>`<div class="pr"><b>${esc(v.code)} ${esc(tc(v.name))}</b><span>Gross RM ${esc(rm(v.gross))}</span><span>Net <b>RM ${esc(rm(v.net))}</b></span><span class="pa"><button class="lnk" data-act="payview" data-id="${v.staff_id}" data-m="${m}" data-c="${esc(v.code)}">View</button><button class="lnk" data-act="paydel" data-id="${v.staff_id}" data-m="${m}">Remove</button></span></div>`).join('')}</div>`).join('')||'<div class="card"><p class="empty">Nothing published for this choice.</p></div>'}`;
  return h;
}

/* ---------- privacy notice (PDPA) ---------- */
let PV={d:null,busy:false,lang:'en'};
async function loadPriv(){if(PV.busy)return;PV.busy=true;const r=await call('/api/privacy/state').catch(()=>null);PV.busy=false;PV.d=r&&!r.error?r:{cfg:{keep_years:7,loc_months:12},read_at:null};if(S.view==='privacy'||S.view==='home')draw(1)}
function privAsk(){
  if(!S.me)return '';if(!PV.d){loadPriv();return ''}if(PV.d.read_at)return '';
  return `<div class="card pask">${ic('shd',22)}<div><b>How your data is used</b><p class="mu">What this app records about you, why, and how long it's kept. Notis privasi dalam Bahasa Melayu juga ada.</p><div class="btns mb0"><a class="btn p" href="#privacy">Read it</a></div></div></div>`;
}
function privText(lang,c){
  const ky=c.keep_years,lm=c.loc_months;
  if(lang==='ms')return [
   ['Siapa kami','Klinik Dr. Al Baghdadi (klinik) menggunakan app ini untuk mengurus kehadiran, cuti dan gaji staff. Hubungi: dr.albaghdadigroup@gmail.com atau pengurus klinik.'],
   ['Apa yang direkodkan',['Nama, kod staff, jawatan, tarikh mula kerja, jam kontrak dan kelayakan cuti anda. Nombor IC anda tertera pada slip gaji.','Setiap clock in dan clock out: masa, lokasi telefon anda (pada saat itu sahaja, bukan sepanjang masa), rangkaian internet yang digunakan, dan telefon serta pelayar yang digunakan.','Permohonan cuti dan dokumen yang anda lampirkan, seperti slip MC. Slip MC mungkin mengandungi maklumat kesihatan.','Slip gaji anda: gaji, elaun, KWSP, PERKESO dan SIP.','Jadual syif anda.','Alamat e-mel anda jika anda memberinya untuk kod log masuk, dan tetapan notifikasi telefon jika anda menghidupkan notifikasi.','Log tindakan dalam app (log masuk, permohonan, kelulusan).']],
   ['Kenapa','Untuk merekod kehadiran dan jam kerja, mengira gaji dan cuti, meluluskan cuti, memastikan clock in dibuat di klinik oleh orang yang betul, dan menyimpan rekod yang dikehendaki oleh undang-undang.'],
   ['Siapa boleh lihat','Anda boleh lihat rekod anda sendiri. Pengurus klinik boleh lihat rekod semua staff. Data anda tidak dijual atau dikongsi dengan pihak lain, kecuali apabila dikehendaki oleh undang-undang (contohnya LHDN, KWSP, PERKESO atau Jabatan Tenaga Kerja).'],
   ['Di mana disimpan','Di pelayan Cloudflare yang menjalankan app ini, dan dalam salinan sandaran setiap malam yang dihantar ke akaun Gmail klinik.'],
   ['Berapa lama',`Rekod kehadiran, cuti, slip gaji, dokumen dan log disimpan selama ${ky} tahun, kemudian dipadam secara automatik. Butiran lokasi, rangkaian dan telefon bagi setiap clock in dipadam selepas ${lm} bulan; masanya kekal.`],
   ['Wajib atau tidak','Lokasi dan rangkaian semasa clock in diperlukan untuk merekod kehadiran; tanpanya clock in boleh ditanda atau ditolak. E-mel dan notifikasi adalah pilihan.'],
   ['Hak anda','Di bawah Akta Perlindungan Data Peribadi 2010, anda boleh meminta untuk melihat data tentang anda dan membetulkan apa-apa yang salah. Minta daripada pengurus klinik, secara bersemuka atau melalui e-mel.']];
  return [
   ['Who we are','Klinik Dr. Al Baghdadi (the clinic) runs this app to manage staff attendance, leave and pay. Contact: dr.albaghdadigroup@gmail.com or the clinic manager.'],
   ['What is recorded',['Your name, staff code, position, start date, contract hours and leave entitlements. Your IC number is on your payslips.','Each clock-in and clock-out: the time, your phone\'s location (at that moment only, never in between), the internet network you were on, and which phone and browser you used.','Leave requests and the documents you attach, such as MC slips. MC slips can contain health information.','Your payslips: salary, allowances, EPF, SOCSO and EIS.','Your shift roster.','Your email address, if you give it for sign-in codes, and your phone\'s notification settings, if you turn notifications on.','A log of actions in the app (log-ins, requests, approvals).']],
   ['Why','To record attendance and working hours, work out pay and leave, approve leave, check that clock-ins are made at the clinic by the right person, and keep the records the law requires.'],
   ['Who can see it','You see your own records. The clinic manager sees everyone\'s. Your data isn\'t sold or shared with anyone else, except where the law requires it (for example LHDN, EPF, SOCSO or the Labour Department).'],
   ['Where it\'s kept','On the Cloudflare servers that run this app, and in a nightly backup emailed to the clinic\'s Gmail account.'],
   ['How long',`Attendance, leave, payslips, documents and the activity log are kept for ${ky} years, then deleted automatically. The location, network and phone details of each clock-in are deleted after ${lm} months; the times stay.`],
   ['Do you have to give it','Location and network at clock-in are needed to record attendance; without them a clock-in can be flagged or refused. Email and notifications are optional.'],
   ['Your rights','Under the Personal Data Protection Act 2010 you can ask to see the data held about you and to have anything wrong corrected. Ask the clinic manager, in person or by email.']];
}
function vPrivacy(){
  if(!PV.d){loadPriv();return `<h1 class="h1">Your data & privacy</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const ms=PV.lang==='ms',sec=privText(PV.lang,PV.d.cfg);
  let h=`<h1 class="h1">${ms?'Data & privasi anda':'Your data & privacy'}</h1><div class="seg2 mt12" role="group" aria-label="Language"><button type="button" data-act="pvlang" data-l="en" aria-pressed="${!ms}">English</button><button type="button" data-act="pvlang" data-l="ms" aria-pressed="${ms}">Bahasa Melayu</button></div>`;
  h+=`<div class="card mt16 pvn">${sec.map(([t,b])=>`<h2 class="h18">${esc(t)}</h2>${Array.isArray(b)?`<ul>${b.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:`<p>${esc(b)}</p>`}`).join('')}</div>`;
  if(S.me)h+=PV.d.read_at?`<p class="nw nwok">${ic('chk',16)}${ms?'Anda telah membaca notis ini pada ':'You read this on '}${esc(fts(PV.d.read_at))}.</p>`:`<div class="btns"><button class="btn p" data-act="pvack">${ms?'Saya telah membaca notis ini':"I've read this"}</button></div>`;
  return h;
}

/* ---------- reception screen ---------- */
function kioskBoot(){
  document.body.className='kiosk';document.body.innerHTML='<main class="kio"><p class="kc">Klinik Dr. Al Baghdadi</p><h1>Clock-in code</h1><p class="kd" id="kd">······</p><div class="kbar"><i id="kb"></i></div><p class="kh">Not on the clinic Wi-Fi? Type this code in the staff app when you clock in or out.</p><p class="kt" id="kt"></p></main>';
  let left=0,step=3e4,base=0,lock=null;
  const tick=()=>{const l=Math.max(0,left-(Date.now()-base));const b=document.getElementById('kb');if(b)b.style.width=(l/step*100)+'%';const t=document.getElementById('kt');if(t)t.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'})};
  const get=async()=>{try{const r=await fetch('/api/kiosk/code',{credentials:'same-origin',headers:{'X-Req':'1'},cache:'no-store'});const v=await r.json();if(v.error){document.getElementById('kd').textContent='Not set up';document.querySelector('.kh').textContent=v.error;setTimeout(get,6e4);return}document.getElementById('kd').textContent=v.code.slice(0,3)+' '+v.code.slice(3);left=v.left;step=v.step;base=Date.now();setTimeout(get,Math.max(500,v.left+300))}catch(e){document.getElementById('kd').textContent='No internet';setTimeout(get,5e3)}};
  get();setInterval(tick,250);
  const wl=async()=>{try{if('wakeLock' in navigator&&!document.hidden)lock=await navigator.wakeLock.request('screen')}catch(e){}};wl();document.addEventListener('visibilitychange',()=>{if(!document.hidden){wl();get()}});
}
async function kioskPairHere(b){b.disabled=true;const v=await call('/api/admin/sec/kiosk-pair',{}).catch(()=>({error:'No connection.'}));if(v.error){b.disabled=false;return flash(v.error)}await call('/api/admin/logout',{}).catch(()=>{});location.href='/kiosk'}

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
  const wd=+i.working_days||0,ud=+i.unpaid_days||0,n=Math.max(0,wd-ud),[y,m]=d.month.split('-');
  const mn=new Date(+y,+m-1,1).toLocaleDateString('en-GB',{month:'short',year:'numeric'}),lab=String(v.label||'Extra').toLowerCase();
  const hol=(d.holidays||[]).map(x=>x.name+', '+pd(x.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})).join('; ');
  return `${wd} working days in ${mn}${hol?` (less ${hol})`:''}${ud?`, ${ud} unpaid`:''}. Clinic ${d.open}-${d.close} less ${d.break_h} h break = ${h.clinic} h a day; contract ${h.week} h a week = ${h.contract} h a day. ${lab[0].toUpperCase()+lab.slice(1)}: ${n} days x ${h.extra} h${v.rest&&v.rest.hours?` + ${v.rest.hours} h on rest days (${v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+(x.note?' '+x.note:'')).join(', ')})`:''} = ${r2h(n*h.extra+(v.rest?v.rest.hours:0))} h.`;
}
function prK(v){
  const i=PP2.inp[v.staff_id]||{},h=v.hours,wd=+i.working_days||0,n=Math.max(0,wd-(+i.unpaid_days||0)),d=PP2.d,lab=tc(String(v.label||'Extra').toLowerCase());
  return `<span class="tally"><span>Clinic: ${esc(n)} days × ${esc(h.clinic)} h (${esc(d.open)}–${esc(d.close)}, less ${esc(d.break_h)} h break)</span><b>${esc(r2h(n*h.clinic))} h</b><span>Contract: ${esc(h.week)} h a week = ${esc(h.contract)} h a day × ${esc(n)}</span><b>− ${esc(r2h(n*h.contract))} h</b>${v.rest&&v.rest.hours?`<span>Rest-day shifts: ${esc(v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+x.start+'–'+x.end+(x.note?' ('+x.note+')':'')).join('; '))}</span><b>+ ${esc(v.rest.hours)} h</b>`:''}<span>${esc(lab)} by the calendar</span><b>= ${esc(r2h(n*h.extra+(v.rest?v.rest.hours:0)))} h</b></span>`;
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
    if(v&&(k==='working_days'||k==='unpaid_days')&&(PP2.rules[v.code]||{}).extra!=='clock'){const cal=()=>r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const autoN=(i.notes||'')===prNote(v,i);if(+i.extra_hours===cal()){i[k]=t.value;i.extra_hours=cal();const f=$('pi'+id+'extra_hours');if(f)f.value=i.extra_hours}else i[k]=t.value;if(autoN){i.notes=prNote(v,i);const f=$('pn'+id);if(f)f.value=i.notes}}
    else i[k]=t.value;prRefresh(+id);return}
  if(ds.pr){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value;prRefresh();return}
  if(ds.rg){PP2.rg[ds.rg]=t.value;return}
  if(ds.pp==='month'&&/^\d{4}-\d\d$/.test(t.value)){PP2.month=t.value;PP2.d=null;draw(1)}
});
document.addEventListener('change',e=>{const t=e.target,ds=t.dataset||{};if(ds.pr&&t.tagName==='SELECT'){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value}});
const prRows=()=>PP2.d.staff.map(v=>({staff_id:v.staff_id,...PP2.inp[v.staff_id],rules:PP2.rules[v.code],basis:{working_days:v.suggest.working_days,unpaid_days:v.suggest.unpaid_days,extra_hours:v.suggest.extra_hours}}));
async function ppSave(b){b.disabled=true;const v=await call('/api/admin/pay/draft',{month:PP2.month,rows:prRows()}).catch(()=>({error:'No connection.'}));b.disabled=false;flash(v.error||'Draft saved. Nothing has been sent to staff.')}
async function ppPub(b){b.disabled=true;const v=await call('/api/admin/pay/publish',{month:PP2.month,rows:prRows()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error)return flash(v.error);flash(`Published ${v.published} payslip${v.published>1?'s':''}. Net total RM ${rm(v.total_net)}.`+(v.skipped&&v.skipped.length?` Left out (no basic salary): ${v.skipped.map(tc).join(', ')}.`:''));PADM.state=null;PP2.d=null;S.stale=null;loadStale();location.hash='#payroll'}
async function ppRules(b){const st={};for(const v of PP2.d.staff)st[v.code]=PP2.rules[v.code];b.disabled=true;const v=await call('/api/admin/pay/rules',{...PP2.rg,staff:st}).catch(()=>({error:'No connection.'}));b.disabled=false;$('rrM').className=v.error?'msg':'okmsg';$('rrM').textContent=v.error||'Pay rules saved.';if(!v.error){PP2.d=null;draw(1)}}

/* ---------- report ---------- */
async function loadReport(){
  if(REP.busy)return;REP.busy=true;
  const r=await call('/api/admin/summary?month='+encodeURIComponent(REP.month)).catch(()=>({error:'x'}));
  REP.busy=false;REP.data=r.error?{error:r.error}:r;if(S.view==='report')draw(1);
}
function repRows(){
  const d=REP.data;if(!d||!d.rows)return [];
  return d.rows.map(r=>{
    const u=usage(S.all.filter(v=>v.staff_id===r.id),REP.month);
    const lv=k=>u[k].used;
    return {r,al:lv('annual'),el:lv('emergency'),mc:lv('sick'),hosp:lv('hosp'),other:lv('maternity')+lv('paternity'),ul:lv('unpaid')};
  });
}
function vReport(){
  if(!S.admin)return mgrOnly(x('Laporan bulanan','Monthly report'));
  if(!REP.data||REP.data.month!==REP.month&&!REP.data.error)loadReport();
  const rows=repRows();
  return `<h1 class="h1">${x('Laporan bulanan','Monthly report')}</h1><p class="sub">${x('Kehadiran dan cuti setiap staff.','Attendance and leave for each staff member.')}</p>
<div class="btns"><input class="fi" type="month" id="repM" value="${esc(REP.month)}" aria-label="${x('Bulan','Month')}"><button class="btn" data-act="repcsv" ${rows.length?'':'disabled'}>${ic('dl',18)}${x('Muat turun CSV','Download CSV')}</button><button class="btn" data-act="repmail">Email me this report</button></div><p class="hint2">The report for the month before is also emailed to the clinic Gmail on the 1st of every month at about 9am: attendance, lateness, missed clock-outs, flags, leave and pay.</p>
${REP.data&&REP.data.error?`<div class="card"><p class="msg">${esc(REP.data.error)}</p></div>`:!REP.data||REP.busy?`<div class="card"><p class="empty">${x('Memuatkan…','Loading…')}</p></div>`:rows.length?`<div class="card scroll"><table class="rep"><thead><tr><th>Staff</th><th>${x('Hadir','Days')}</th><th>${x('Jam','Hours')}</th><th>${x('Lewat','Late')}</th><th>${x('Tiada keluar','No clock-out')}</th><th>AL</th><th>EL</th><th>MC</th><th>H</th><th>${x('Lain','Other')}</th><th>UL</th></tr></thead><tbody>${rows.map(v=>`<tr><td><b>${esc(tc(v.r.name))}</b><div class="mu">${esc(v.r.code)}</div></td><td>${v.r.days}</td><td>${esc(hrs(v.r.ms))}</td><td>${v.r.lates}${v.r.lateMin?' ('+v.r.lateMin+'m)':''}</td><td${v.r.missing?' class="warn"':''}>${v.r.missing}</td><td>${nf(v.al)}</td><td>${nf(v.el)}</td><td>${nf(v.mc)}</td><td>${nf(v.hosp)}</td><td>${nf(v.other)}</td><td>${nf(v.ul)}</td></tr>`).join('')}</tbody></table></div><p class="mu">${x('Cuti dikira dalam hari bekerja bagi bulan ini (hanya yang diluluskan). "Tiada keluar" = hari staff lupa clock out.','Leave is counted in working days within this month (approved only). "No clock-out" = days the staff member forgot to clock out.')}</p>`:`<div class="card"><p class="empty">${x('Tiada data untuk bulan ini.','No data for this month.')}</p></div>`}`;
}
function repCsv(){
  const q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Kod','Nama','Hari hadir','Jam','Kali lewat','Minit lewat','Tiada clock out','AL','EL','MC','Hospital','Lain-lain','Tanpa gaji']];
  for(const v of repRows())rows.push([v.r.code,tc(v.r.name),v.r.days,(v.r.ms/36e5).toFixed(2),v.r.lates,v.r.lateMin,v.r.missing,v.al,v.el,v.mc,v.hosp,v.other,v.ul]);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='laporan-staff-'+REP.month+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

/* ---------- menu ---------- */
function menu(){
  const it=(v,i,l)=>`<a class="mi" href="#${v}" ${S.view===v?'aria-current="page"':''}>${ic(i)}${l}</a>`;
  const me=S.staff.find(s=>s.id===S.me);
  openSheet(`<div class="sh"><h2>Menu</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
${it('home','home',x('Utama','Home'))}
${S.me?`<p class="mg">${x('CUTI SAYA','MY LEAVE')}</p>${it('apply','plus',x('Mohon cuti','Apply for leave'))}${it('requests','list',x('Permohonan saya','My requests'))}${it('documents','doc',x('Dokumen saya','My documents'))}`:''}
<p class="mg">${x('PASUKAN','TEAM')}</p>${it('calendar','cal',x('Kalendar pasukan','Team calendar'))}
${S.admin?`<p class="mg">${x('PENGURUS','MANAGER')}</p>${it('approvals','shd',x('Kelulusan','Approvals'))}${it('attendance','clock','Attendance')}${it('roster','cal','Roster')}${it('report','chart',x('Laporan bulanan','Monthly report'))}${it('balances','list','Leave balances')}${it('payroll','pay','Payslips')}${it('sdocs','doc','Staff documents')}${it('log','shd','Activity log')}<p class="mg">SETTINGS</p>${it('people','ppl','Staff & PINs')}${it('staff','ppl',x('Cuti staff','Staff leave'))}${it('settings','set',x('Tetapan cuti','Leave settings'))}${it('wifi','wifi','Clinic Wi-Fi')}${it('csettings','key','Clinic settings')}`:''}
<p class="mg">${x('SAYA','ME')}</p>${S.me?it('payslips','pay','My payslips')+it('me','user',x('Profil & PIN','Profile & PIN')):''}${isStandalone()?'':`<button class="mi" data-act="install">${ic('phone')}${x('Pasang di telefon','Install on your phone')}</button>`}${it('privacy','shd','Your data & privacy')}${it('help','help',x('Bantuan','Help'))}
<div class="foot"><b>${esc(S.me?nm(S.me):x('Pengurus klinik','Clinic manager'))}</b><div class="mu">${esc(me?(me.role||'Staff')+' · '+(me.code||S.code||''):'Admin')}</div>${S.me?`<button class="btn block" data-act="logout">${ic('out',18)}${x('Log keluar','Log out')}</button>`:`<button class="btn block" data-act="showlogin">${x('Log masuk staff','Staff log in')}</button>`}${S.admin?`<button class="btn block mt8" data-act="mlogout">${ic('out',18)}Log out of manager</button>`:''}</div>`,true);
}

/* ---------- install ---------- */
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;if(S.view==='home')draw()});
addEventListener('appinstalled',()=>{INSTALL=null;flash(x('App dipasang.','App installed.'));draw()});
function doInstall(){
  if(INSTALL){INSTALL.prompt();INSTALL.userChoice.finally(()=>{INSTALL=null;draw()});return}
  openSheet(`<div class="sh"><h2>${x('Pasang di telefon','Install on your phone')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
${isIOS()?`<ol class="mu"><li>${x('Buka halaman ini dalam <b>Safari</b>.','Open this page in <b>Safari</b>.')}</li><li>${x('Tekan butang <b>Kongsi</b> (kotak dengan anak panah ke atas).','Tap the <b>Share</b> button (square with an up arrow).')}</li><li>${x('Pilih <b>Tambah ke Skrin Utama</b>, kemudian <b>Tambah</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.')}</li></ol>`:`<ol class="mu"><li>${x('Buka halaman ini dalam <b>Chrome</b>.','Open this page in <b>Chrome</b>.')}</li><li>${x('Tekan menu <b>⋮</b> di atas kanan.','Tap the <b>⋮</b> menu at the top right.')}</li><li>${x('Pilih <b>Pasang app</b> atau <b>Tambah ke skrin Utama</b>.','Choose <b>Install app</b> or <b>Add to Home screen</b>.')}</li></ol>`}`);
}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));

/* ---------- attendance (clock in/out) ---------- */
function deviceId(){let n=null;try{n=localStorage.getItem('sa_device')}catch(e){}if(!n){n=Array.from(crypto.getRandomValues(new Uint8Array(16)),o=>o.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sa_device',n)}catch(e){}}return n}
function geo(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no({code:0});navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:2e4,maximumAge:0})})}
const geoErr=e=>e&&e.code===1?x('Akses lokasi ditolak. Buka tetapan pelayar → Lokasi → Benarkan untuk staff.klinikalbaghdadi.com, kemudian cuba lagi.','Location access was denied. Open browser settings → Location → Allow for staff.klinikalbaghdadi.com, then try again.'):e&&e.code===3?x('Lokasi ambil masa terlalu lama. Pastikan GPS hidup dan cuba lagi.','Getting your location took too long. Make sure GPS is on and try again.'):x('Tidak dapat lokasi. Pastikan GPS/Location hidup.',"Couldn't get your location. Make sure GPS/Location is on.");
async function loadAtt(){const a=await call('/api/me').catch(()=>null);if(a&&!a.error){S.att=a;SKEW=a.now-Date.now();if(S.view==='home')draw()}}
let KCODE='';
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.kc){KCODE=e.target.value.replace(/\D/g,'').slice(0,6);if(e.target.value!==KCODE)e.target.value=KCODE}});
async function punch(confirmed){
  const a=S.att;if(!a||PUNCH.busy)return;
  const type=a.status==='in'?'out':'in';
  if(!confirmed&&!(PUNCH.arm&&Date.now()-PUNCH.arm<4e3)){PUNCH.arm=Date.now();PUNCH.msg='';draw(1);setTimeout(()=>{if(PUNCH.arm&&Date.now()-PUNCH.arm>=4e3){PUNCH.arm=0;draw()}},4100);return}
  PUNCH={busy:true,arm:0,msg:'',ok:false};draw(1);
  try{
    let c=null;if(a.geofence){try{c=(await geo()).coords}catch(e){throw{geo:geoErr(e)}}}
    const usedCode=!a.onsite&&KCODE.length===6?KCODE:'';const r=await call('/api/punch',{type,lat:c?c.latitude:null,lng:c?c.longitude:null,acc:c?c.accuracy:null,device:deviceId(),code:usedCode});KCODE='';
    if(r.error){PUNCH={busy:false,arm:0,msg:r.error,ok:false}}
    else{if(navigator.vibrate)navigator.vibrate(60);PUNCH={busy:false,arm:0,ok:!(r.flags||[]).length,msg:(type==='in'?x('Clock in berjaya pada ','Clocked in at '):x('Clock out berjaya pada ','Clocked out at '))+hm(r.ts)+'.'+((r.flags||[]).length?' It was flagged for your manager to check: '+r.flags.map(f=>({wifi:'not on the clinic Wi-Fi',shared:'this phone was used by another staff member today',phone:'this is not your usual phone'})[f]||f).join('; ')+'.':'')};if(r.on_leave)PUNCH.msg+=' You are on approved leave today. Your manager has been told, so the day can be given back.';if(r.via==='code')PUNCH.msg+=' Checked with the reception code.';else if(usedCode&&(r.flags||[]).includes('wifi'))PUNCH.msg+=" The reception code didn't match. It changes every 30 seconds, so use the one on screen now."}
  }catch(e){PUNCH={busy:false,arm:0,ok:false,msg:e&&e.geo?e.geo:x('Gagal menghantar. Semak internet dan cuba lagi.',"Couldn't send. Check your connection and try again.")}}
  await loadAtt();draw(1);
}


/* ---------- swipe ---------- */
let SLIDE='';
const SL=()=>{const v=SLIDE;return v?' sl-'+v:''};
function calNav(n){const dt=pd(C.cur);if(C.view==='year')dt.setFullYear(dt.getFullYear()+n);else if(C.view==='week')dt.setDate(dt.getDate()+7*n);else dt.setMonth(dt.getMonth()+n);C.cur=ymd(dt);if(C.view==='week')C.sel=C.cur;SLIDE=n>0?'r':'l';draw(1);SLIDE=''}
function pickNav(n){const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');const dt=pd(m);dt.setMonth(dt.getMonth()+n);W.m=ymd(dt);SLIDE=n>0?'r':'l';draw(1);SLIDE=''}
let SW=null;
document.addEventListener('touchstart',e=>{const z=e.target.closest('[data-swipe]');if(!z||e.touches.length!==1){SW=null;return}const t=e.touches[0];SW={k:z.dataset.swipe,x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',e=>{if(!SW)return;const t=e.changedTouches[0],dx=t.clientX-SW.x,dy=t.clientY-SW.y,k=SW.k;SW=null;
  if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;
  const n=dx<0?1:-1;if(k==='cal')calNav(n);else if(k==='pick')pickNav(n);
  if(navigator.vibrate)navigator.vibrate(8)},{passive:true});

/* ---------- slide to clock ---------- */
const DRAG={on:false,end:0};
document.addEventListener('pointerdown',e=>{
  const k=e.target.closest('.knob');if(!k||k.disabled)return;
  const sl=$('slide');if(!sl)return;
  const r=sl.getBoundingClientRect(),kr=k.getBoundingClientRect(),max=r.width-kr.width-8;
  DRAG.on=true;DRAG.x0=e.clientX;DRAG.max=max;DRAG.dx=0;DRAG.moved=false;k.setPointerCapture(e.pointerId);sl.classList.add('drag');
  const mv=ev=>{DRAG.dx=Math.max(0,Math.min(max,ev.clientX-DRAG.x0));if(DRAG.dx>6)DRAG.moved=true;k.style.transform=`translateX(${DRAG.dx}px)`;sl.style.setProperty('--p',(DRAG.dx/max).toFixed(3))};
  const up=()=>{k.removeEventListener('pointermove',mv);k.removeEventListener('pointerup',up);k.removeEventListener('pointercancel',up);sl.classList.remove('drag');DRAG.on=false;
    if(DRAG.moved)DRAG.end=Date.now();
    if(DRAG.dx>=max*.85){k.style.transform=`translateX(${max}px)`;if(navigator.vibrate)navigator.vibrate(20);punch(true)}
    else{k.style.transform='';sl.style.setProperty('--p',0)}};
  k.addEventListener('pointermove',mv);k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);
});
/* ---------- shell ---------- */
const VIEWS={privacy:vPrivacy,home:vHome,requests:vRequests,apply:vApply,urgent:vUrgent,calendar:vCalendar,documents:vDocs,me:vMe,help:vHelp,approvals:vApprovals,staff:vStaff,settings:vSettings,report:vReport,wifi:vWifi,roster:vRoster,payprep:vPayPrep,attendance:vAtt,people:vPeople,csettings:vClinicSet,balances:vBalances,payslips:vPayslips,payroll:vPayroll,sdocs:vStaffDocs,log:vLog};
function openSheet(html,full){$('sp').innerHTML=html;$('sheet').classList.toggle('full',!!full);$('sheet').classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const b=$('sp').querySelector('.x');if(b)b.focus()},30)}
function closeSheet(){$('sheet').classList.remove('on');document.body.classList.remove('lock')}
let held=false;
function draw(force){
  if(!S.loaded)return;
  const a=document.activeElement;
  if(!force&&a&&$('view').contains(a)&&a.matches('input,textarea,select')){held=true;return}
  held=false;
  $('view').innerHTML=(VIEWS[S.view]||vHome)();
  $('view').querySelectorAll('[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});
  $('view').querySelectorAll('[data-l]').forEach(e=>{e.style.left=e.dataset.l+'%'});
  document.querySelectorAll('.nav [data-n]').forEach(n=>n.dataset.n===S.view?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  const p=S.admin?pendList().length:0;$('bb').hidden=!p;$('bb').textContent=p;
}
function route(){
  let v=location.hash.slice(1)||'home';if(!VIEWS[v])v='home';
  if(v!==S.view){if(v==='apply'&&W.step===4)W.step=1;if(v==='settings'){HOL=null;PK=null}window.scrollTo(0,0)}
  S.view=v;closeSheet();draw(true);
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(held){const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea,select')))draw()}},0));
function flash(t){const el=$('toast');if(!el)return;el.textContent=t||'';el.classList.toggle('on',!!t);clearTimeout(flash.t);if(t)flash.t=setTimeout(()=>el.classList.remove('on'),3500)}
function chrome(){
  document.documentElement.lang='en';
  $('brandSub').textContent=S.admin&&!S.me?'Manager':'Staff';
  $('n1').textContent=x('Utama','Home');$('n2').textContent=x('Permohonan','Requests');$('n3').textContent='Apply';$('n4').textContent=x('Kalendar','Calendar');
  $('lgT').textContent=x('Log masuk staff','Staff log in');$('lgS').textContent=x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');$('lgC').textContent=x('Kod staff','Staff code');$('lgB').textContent=x('Log masuk','Log in');
  $('lgM').innerHTML='Clinic manager? <button class="lnk" type="button" id="mgrT">Log in as manager</button>';$('mgrT').onclick=()=>mgrMode(true);$('lgF').textContent=x('Sambungan selamat · Klinik Dr. Al Baghdadi','Secure connection · Klinik Dr. Al Baghdadi');
}

function showLogin(){closeSheet();$('view').hidden=true;$('nav').hidden=true;$('login').hidden=false;mgrMode(/^\/admin/.test(location.pathname)&&!MGRT);setTimeout(()=>{const f=$(MGRON?'mpw':'code');if(f)f.focus()},50)}
let MGRON=false,MGRT=false;
function mgrMode(on){
  MGRON=on;let f=$('mgrForm');
  if(!f){f=document.createElement('form');f.id='mgrForm';f.hidden=true;f.innerHTML='<input type="text" name="username" autocomplete="username" value="admin" hidden><label class="lbl" for="mpw">Manager password</label><input class="fi" id="mpw" type="password" autocomplete="current-password" required minlength="10"><button class="btn p block" type="submit">Log in as manager</button><p class="msg" id="mpwMsg" role="alert"></p><p class="mu center"><a class="lnk" href="/admin/reset">Forgot password?</a> · <button class="lnk" type="button" id="mgrBack">Staff log in</button></p>';$('loginForm').after(f);
    $('mgrBack').onclick=()=>{MGRT=true;mgrMode(false)};
    f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('button[type=submit]');b.disabled=true;$('mpwMsg').textContent='';call('/api/admin/login',{password:$('mpw').value}).then(v=>{if(v.error){$('mpwMsg').textContent=v.error;return}$('mpw').value='';if(/^\/admin/.test(location.pathname))history.replaceState(null,'','/#home');load(true)}).catch(()=>{$('mpwMsg').textContent='No connection. Try again.'}).then(()=>{b.disabled=false})});}
  f.hidden=!on;$('loginForm').hidden=on;$('lgM').hidden=on;$('lgT').textContent=on?'Manager log in':x('Log masuk staff','Staff log in');$('lgS').textContent=on?'For the clinic manager only.':x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');
  if(on)setTimeout(()=>$('mpw').focus(),30);
}
async function load(force){
  TODAY=ymd(myNow());YEAR=+TODAY.slice(0,4);
  const [st,ad]=await Promise.all([api('state').catch(()=>({_status:0})),adm('state').catch(()=>({_status:0}))]);
  if(st._status===0&&ad._status===0){flash(x('Tiada sambungan internet.','No internet connection.'));return}
  S.admin=ad._status===200&&!ad.error;
  if(st._status===200&&!st.error){S.me=st.me.id;S.code=st.me.code;S.cfg=st.cfg;S.profile=st.profile;S.phw=st.phw||[];S.myReq=st.mine;S.docs=st.docs;S.team=st.team;S.staff=st.staff}
  else{S.me=null;S.myReq=[];S.docs=[];S.team=[];S.att=null}
  if(S.admin){S.staff=ad.staff;S.cfg=ad.cfg;S.all=ad.reqs;S.profiles=ad.profiles;S.phwAll=ad.phw||{};S.adocs=ad.docs;if(S.me)S.profile=S.profiles[S.me]||S.profile;
    loadSec();loadStale();loadBk();call('/api/admin/today?day='+WDAY()).then(t=>{if(t&&t.rows){const k={in:0,out:0,absent:0,late:0};for(const r of t.rows){k[r.status]=(k[r.status]||0)+1;if(r.late>0)k.late++}S.today=k;if(S.view==='home')draw()}}).catch(()=>{})}
  else{S.all=[];S.profiles={};S.adocs=[]}
  if(!S.me&&!S.admin){S.loaded=false;showLogin();return}
  $('login').hidden=true;$('view').hidden=false;$('nav').hidden=false;
  S.loaded=true;chrome();
  if(S.me)loadAtt();
  draw(force);
}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act,d=b.dataset;
  switch(a){
    case 'menu':menu();break;
    case 'close':closeSheet();break;
    case 'showlogin':showLogin();break;
    case 'install':closeSheet();doInstall();break;
    case 'noinstall':try{localStorage.setItem('noInstall','1')}catch(err){}draw(1);break;
    case 'punch':if(Date.now()-DRAG.end>400)punch(false);break;
    case 'logout':call('/api/logout',{}).then(()=>{S.me=null;S.att=null;closeSheet();location.hash='#home';load(true)});break;
    case 'filter':filterSheet();break;
    case 'fshow':F={sort:$('fs').value,types:[...document.querySelectorAll('[name=ft]:checked')].map(v=>v.value),sts:[...document.querySelectorAll('[name=fst]:checked')].map(v=>v.value),year:$('fy').value};closeSheet();draw(1);break;
    case 'freset':F={sort:'new',types:[],sts:[],year:''};closeSheet();draw(1);break;
    case 'req':reqSheet(d.id);break;
    case 'rcancel':b.disabled=true;api('cancel',{id:d.id}).then(v=>{if(v.error){$('rmsg').textContent=v.error;b.disabled=false;return}closeSheet();flash(x('Selesai.','Done.'));load(true)});break;
    case 'wtype':if(W.type!==d.k){const wasCal=W.type&&T[W.type].cnt==='cal';W.type=d.k;W.dates=wasCal?[]:T[d.k].cnt==='cal'?W.dates.slice(0,1):W.dates.filter(isWork);W._end=false;W.half=''}draw(1);break;
    case 'wnext':W.msg='';W.step=Math.min(3,W.step+1);if(W.step===2&&T[W.type].cnt==='cal'&&W.dates.length===1){const s=W.dates[0];W.dates=[];wDay(s)}draw(1);window.scrollTo(0,0);break;
    case 'wstep':W.msg='';W.step=+d.s;draw(1);break;
    case 'wclose':W=blankW();FILES=[];location.hash='#home';break;
    case 'wnew':W=blankW();draw(1);break;
    case 'wm':pickNav(+d.d);break;
    case 'wday':wDay(d.d);draw(1);break;
    case 'whalf':W.half=d.v;draw(1);break;
    case 'wrmf':FILES.splice(+d.i,1);draw(1);break;
    case 'wsend':wSend(b);break;
    case 'utype':W.utype=d.k;W.umsg='';draw(1);break;
    case 'usend':uSend(b);break;
    case 'copts':cOpts();break;
    case 'cview':C.view=d.v;C.cur=d.v==='year'?C.sel.slice(0,4)+'-01-01':d.v==='week'?add(C.sel,-((pd(C.sel).getDay()+6)%7)):C.sel.slice(0,8)+'01';closeSheet();draw(1);break;
    case 'cwho':C.who=d.v;closeSheet();draw(1);break;
    case 'cnav':calNav(+d.d);break;
    case 'ctoday':C.sel=TODAY;C.cur=C.view==='year'?TODAY.slice(0,4)+'-01-01':C.view==='week'?add(TODAY,-((pd(TODAY).getDay()+6)%7)):TODAY.slice(0,8)+'01';draw(1);break;
    case 'cday':C.sel=d.d;draw(1);break;
    case 'cmonth':C.view='month';C.cur=d.d;C.sel=d.d.slice(0,7)===TODAY.slice(0,7)?TODAY:d.d;draw(1);break;
    case 'capply':W=blankW();W.dates=[d.d];W.m=d.d.slice(0,8)+'01';FILES=[];location.hash='#apply';break;
    case 'dec':{const r=PEND[+d.i];const n=$('note'+d.i);if(r)decide(r,d.v,n?n.value:'',b);break}
    case 'undo':{const r=HIST[+d.i];if(r)decide(r,'undo','',b);break}
    case 'ssave':sSave(+d.id,b);break;
    case 'sreview':b.disabled=true;call('/api/admin/sec/review',{id:+d.id}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Marked as checked.');loadSec()});break;
    case 'strust':b.disabled=true;call('/api/admin/sec/trust',{punch_id:+d.id,label:'Clinic Wi-Fi'}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Saved as clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break;
    case 'shere':{const l=$('w_label');b.disabled=true;call('/api/admin/sec/trust',{here:1,label:l?l.value:''}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('This network is now clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break}
    case 'suntrust':if(b.dataset.armed){call('/api/admin/sec/untrust',{id:+d.id}).then(v=>{if(v.error)return flash(v.error);flash('Removed.');loadSec();if(S.me)loadAtt()})}else{b.dataset.armed='1';b.textContent='Tap again to remove';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Remove'}},4e3)}break;
    case 'setsave':setSave();break;
    case 'repcsv':repCsv();break;
    case 'hadd':{const dt=$('h_d').value;if(!okd(dt))return;HOL=HOL.filter(h=>h.date!==dt);HOL.push({date:dt,name:$('h_n').value.trim().slice(0,60)||x('Cuti umum','Public holiday')});HOL.sort((p,q)=>p.date.localeCompare(q.date));draw(1);break}
    case 'hdel':HOL.splice(+d.i,1);draw(1);break;
    case 'padd':{const a=$('pk_s').value,b=$('pk_e').value||a;if(!okd(a)||!okd(b)||b<a)return flash('Choose a start and end date.');PK.push({start:a,end:b,name:$('pk_n').value.trim().slice(0,60)||'Peak period'});PK.sort((p,q)=>p.start.localeCompare(q.start));draw(1);break}
    case 'pdel':PK.splice(+d.i,1);draw(1);break;
    case 'byear':BY=+d.v;draw(1);break;
    case 'brec':{const id=+d.id;BOPEN.has(id)?BOPEN.delete(id):BOPEN.add(id);draw(1);break}
    case 'bcsv':balCsv();break;
    case 'logcsv':logCsv();break;
    case 'pushon':pushOn();break;
    case 'pushoff':pushOff();break;
    case 'pushno':lsSet('pushAsk','later');draw(1);break;
    case 'pushtest':b.disabled=true;call('/api/push/test',{role:d.r}).then(v=>{b.disabled=false;flash(v.error||'Test sent. It should appear in a few seconds.')});break;
    case 'mlogout':call('/api/admin/logout',{}).then(()=>{closeSheet();S.admin=false;location.hash='#home';load(true)});break;
    case 'meall':if(b.dataset.armed){call('/api/logout-all',{}).then(v=>{if(v.error)return flash(v.error);flash('Logged out of all your other devices.');delete b.dataset.armed;b.textContent='Log out all my other devices'})}else{b.dataset.armed='1';b.textContent='Tap again to confirm';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Log out all my other devices'}},4e3)}break;
    case 'aday':AT.day=d.d;AT.today=null;loadAtt2();break;
    case 'avoid':attVoid(+d.id);break;
    case 'aman':attManual();break;
    case 'mofix':attManual({staff:d.s,type:'out',day:d.d,inTs:+d.i,note:'Forgot to clock out'});setTimeout(()=>{const t=$('mpT');if(t)t.focus()},60);break;
    case 'amansave':attManualSave(b);break;
    case 'avoidsave':attVoidSave(+d.id,b);break;
    case 'acsv':{const a=document.createElement('a');a.href='/api/admin/export.csv?from='+encodeURIComponent(AT.from)+'&to='+encodeURIComponent(AT.to);document.body.appendChild(a);a.click();a.remove();break}
    case 'pnew':peopleForm(null);break;
    case 'pedit':peopleForm(+d.id);break;
    case 'psave':peopleSave(b);break;
    case 'ppin':pinForm(+d.id);break;
    case 'ppinsave':pinSave(+d.id,b);break;
    case 'pdev':armed(b,'Tap again to reset',()=>call('/api/admin/staff/'+d.id+'/reset-device',{}).then(v=>{if(v.error)return flash(v.error);flash('Registered phone reset. Their next clock-in registers the new one.');loadPeople()}));break;
    case 'pout':armed(b,'Tap again to log them out',()=>call('/api/admin/ops/staff-logout',{staff_id:+d.id}).then(v=>{if(v.error)return flash(v.error);flash('Logged out on all their devices.')}));break;
    case 'cset':csetSave(b);break;
    case 'chere':csHere();break;
    case 'cpw':cpwSave(b);break;
    case 'call':armed(b,'Tap again to log out everywhere',()=>call('/api/admin/ops/logout-all',{}).then(v=>{if(v.error)return flash(v.error);flash('Logged out on all other devices.');CS.dev=null;loadCs()}));break;
    case 'cdocs':b.disabled=true;call('/api/admin/ops/docs-move',{}).then(v=>{b.disabled=false;flash(v.error||`Moved ${v.moved} document${v.moved===1?'':'s'} to file storage.`);CS.set=null;loadCs()});break;
    case 'cbak':location.href='/api/admin/ops/backup';break;
    case 'payopen':payOpen(d.m);break;
    case 'payback':PAY.slip=null;draw(1);break;
    case 'repmail':b.disabled=true;call('/api/admin/report/email',{month:REP.month}).then(v=>{b.disabled=false;flash(v.error||'Report for '+monthName(REP.month)+' emailed to '+v.to+'.')}).catch(()=>{b.disabled=false;flash('No connection. Try again.')});break;
    case 'paydback':PADM.view=null;PADM.all=null;draw(1);break;
    case 'ppback':location.hash='#payroll';break;
    case 'pvlang':PV.lang=d.l;draw(1);break;
    case 'pvack':b.disabled=true;call('/api/privacy/ack',{}).then(v=>{b.disabled=false;if(v.error)return flash(v.error);PV.d.read_at=v.read_at;flash(PV.lang==='ms'?'Terima kasih.':'Thank you.');draw(1)});break;
    case 'prsave':prSave(b);break;
    case 'kpair':kioskPairHere(b);break;
    case 'kreset':armed(b,'Tap again to turn them off',()=>call('/api/admin/sec/kiosk-reset',{}).then(v=>{flash(v.error||'Reception screens turned off. Set one up again to use codes.');loadSec()}));break;
    case 'strustn':b.disabled=true;call('/api/admin/sec/trust',{net:d.net,label:'Clinic Wi-Fi'}).then(v=>{b.disabled=false;flash(v.error||`Trusted. ${v.cleared} flag${v.cleared===1?'':'s'} cleared.`);loadSec()});break;
    case 'roweek':RO.from=add(RO.from||TODAY,+d.n);RO.d=null;draw(1);loadRoster();break;
    case 'roed':roEdit(+d.s,d.d);break;
    case 'roclose':roCloseSheet();break;
    case 'lvdrop':armed(b,'Tap again to confirm',()=>call('/api/admin/leave/dropday',{id:d.id,day:d.d}).then(v=>{if(v.error)return flash(v.error);flash(v.cancelled?'Leave cancelled. They worked that day.':'Day taken out of the leave and back in their balance.');loadSec();load(true)}));break;
    case 'stfix':PP2.month=d.m;PP2.d=null;location.hash='#payprep';break;
    case 'prfix':{const id=+d.id,v=PP2.d.staff.find(x=>x.staff_id===id),i=PP2.inp[id];i[d.k]=+d.v;const f=$('pi'+id+d.k);if(f)f.value=d.v;if(d.k!=='extra_hours'&&(PP2.rules[v.code]||{}).extra!=='clock'){i.extra_hours=r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const g=$('pi'+id+'extra_hours');if(g)g.value=i.extra_hours}prRefresh(id);b.closest('.note').remove();break}
    case 'rcpick':$('rcD').value=d.d;break;
    case 'rcgo':armed(b,'Tap again to close and tell staff',()=>roClose(b));break;
    case 'roopen':armed(b,'Tap again to open',()=>call('/api/admin/roster/reopen',{day:d.d}).then(v=>{if(v.error)return flash(v.error);flash('The clinic is open that day. Staff have been told.');RO.d=null;loadRoster();load(true)}));break;
    case 'roset':roSet(d.m,b);break;
    case 'ppuse':{const id=+d.id;PP2.inp[id].extra_hours=+d.h;const f=$('pi'+id+'extra_hours');if(f)f.value=d.h;prRefresh(id);break}
    case 'ppsave':ppSave(b);break;
    case 'pppub':armed(b,'Tap again to publish to staff',()=>ppPub(b));break;
    case 'pprules':ppRules(b);break;
    case 'payall':{const st=PADM.state,cfg=st.cfg||{};PADM.all=payShown().slice().sort((a,b)=>a.code.localeCompare(b.code)||a.month.localeCompare(b.month)).map(v=>({month:v.month,data:v.data,cfg,code:v.code,who:(cfg.staff||{})[v.code]||{name:v.name}}));draw(1);window.scrollTo(0,0);break}
    case 'payprint':window.print();break;
    case 'paypub':{const im=PADM.imp;if(!im||!im.rows)break;const rows=(d.m==='all'?im.rows:im.rows.filter(r=>r.month===d.m)).map(r=>({code:r.code,month:r.month,data:r.data}));b.disabled=true;call('/api/admin/pay/import',{rows}).then(v=>{b.disabled=false;if(v.error)return flash(v.error);flash(`Published ${v.published} payslip${v.published==1?'':'s'}.`+(v.skipped&&v.skipped.length?' Not matched: '+v.skipped.join(', '):''));PADM.imp=null;loadPayAdmin()});break}
    case 'payview':call('/api/admin/pay/slip?staff='+d.id+'&month='+d.m).then(v=>{if(v.error)return flash(v.error);PADM.view={...v,code:d.c};draw(1);window.scrollTo(0,0)});break;
    case 'paydel':if(b.dataset.armed){call('/api/admin/pay/delete',{staff_id:+d.id,month:d.m}).then(v=>{if(v.error)return flash(v.error);flash('Removed.');loadPayAdmin()})}else{b.dataset.armed='1';b.textContent='Tap again to remove';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Remove'}},4e3)}break;
  }
});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.w;if(k){W[k]=e.target.value;if(k==='ureason'){const b=document.querySelector('[data-act=usend]');if(b)b.disabled=!(isWork(TODAY)&&W.utype)}}});
document.addEventListener('change',e=>{
  if(e.target.dataset&&e.target.dataset.at){AT[e.target.dataset.at]=e.target.value;if(okd(AT.from)&&okd(AT.to))loadAtt2();return}
  if(e.target.dataset&&e.target.dataset.lg){const k=e.target.dataset.lg;LG[k]=e.target.value;if(k==='from'||k==='to'){if(!okd(LG.from)||!okd(LG.to))return;LG.data=null;loadLog()}draw(1);return}
  if(e.target.dataset&&e.target.dataset.sd){SD[e.target.dataset.sd]=e.target.value;draw(1);return}
  if(e.target.dataset&&e.target.dataset.pay){PADM[e.target.dataset.pay]=e.target.value;draw(1);return}
  if(e.target.id==='repM'&&/^\d{4}-\d{2}$/.test(e.target.value)){REP.month=e.target.value;REP.data=null;e.target.blur();draw(1);return}
  const f=e.target.dataset&&e.target.dataset.file;if(!f||!e.target.files.length)return;
  const list=[...e.target.files];
  if(f==='w'){FILES.push(...list);draw(1)}
  else if(f==='pay'){payFile(list[0]);e.target.value=''}
  else{const m=$('rmsg'),id=e.target.dataset.id;m.textContent=x('Memuat naik…','Uploading…');upload(id,list).then(async bad=>{await load(true);reqSheet(id);const m2=$('rmsg');if(m2)m2.textContent=bad.join('; ')})}
});
document.addEventListener('submit',e=>{
  if(e.target.id==='payPinF'){e.preventDefault();payUnlock();return}
  if(e.target.id!=='pinForm')return;e.preventDefault();
  const m=$('pinMsg'),cur=$('pinCur').value,pin=$('pinNew').value;m.className='msg';
  if(!/^\d{4,8}$/.test(pin)){m.textContent=x('PIN baharu mesti 4–8 digit.','The new PIN must be 4–8 digits.');return}
  call('/api/pin',{current:cur,pin}).then(v=>{if(v.error){m.textContent=v.error;return}$('pinCur').value=$('pinNew').value='';m.className='okmsg';m.textContent=x('PIN ditukar.','PIN changed.')}).catch(()=>{m.textContent=x('Tiada sambungan.','No connection.')});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('bell').addEventListener('click',()=>{location.hash=S.admin?'#approvals':'#requests'});
function otpMode(on,mail){
  let w=$('otpW');
  if(!w){w=document.createElement('div');w.id='otpW';w.hidden=true;w.innerHTML='<p class="note mt12" id="otpT"></p><label class="lbl" for="otp">Code from your email</label><input class="fi" id="otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}"><button class="lnk mt8" type="button" id="otpBack">Use a different staff code</button>';$('lgB').before(w);$('otpBack').addEventListener('click',()=>otpMode(false))}
  w.hidden=!on;$('code').closest('form').querySelectorAll('#code,#pin,[for=code],[for=pin],#lgC').forEach(el=>el.hidden=on);
  $('code').required=!on;$('pin').required=!on;$('otp').required=on;
  if(on){$('otpT').textContent='We emailed a 6-digit code to '+(mail||'your email')+'. It works for 10 minutes. You stay logged in on this phone until you log out.';$('otp').value='';$('lgB').textContent='Verify and log in';setTimeout(()=>$('otp').focus(),50)}
  else{$('lgB').textContent=x('Log masuk','Log in')}
}
$('loginForm').addEventListener('submit',e=>{
  e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;$('loginMsg').textContent='';
  const otp=$('otp');
  const req=otp&&!$('otpW').hidden?call('/api/login-code',{code:otp.value}):call('/api/login',{code:$('code').value,pin:$('pin').value});
  req.then(v=>{if(v.error){$('loginMsg').textContent=v.error;if(otp&&!$('otpW').hidden&&/expired|again for a new/.test(v.error))otpMode(false);return}
    if(v.step==='code'){otpMode(true,v.mail);return}
    $('pin').value='';otpMode(false);load(true)}).catch(()=>{$('loginMsg').textContent=x('Tiada sambungan. Cuba lagi.','No connection. Try again.')}).then(()=>{b.disabled=false});
});
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.loaded)load()});
setInterval(()=>{if(!document.hidden&&S.loaded)load()},90000);
let LASTMIN='';setInterval(()=>{const t=clockText(),c=$('clk'),k=$('clks');if(c)c.textContent=t.slice(0,5);if(k)k.textContent=t.slice(5);const m=t.slice(0,5);if(m!==LASTMIN){const first=!LASTMIN;LASTMIN=m;if(!first&&S.view==='home'&&!DRAG.on)draw()}},1000);
(function ver(){const t=document.querySelector('meta[name=app-version]'),v=t&&t.content;if(!v)return;let c=0;const o=()=>{if(document.hidden||Date.now()-c<6e4)return;c=Date.now();fetch('/api/version',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.v&&j.v!==v&&!$('sheet').classList.contains('on')&&S.view!=='apply')location.reload()}).catch(()=>{})};document.addEventListener('visibilitychange',o);setInterval(o,3e5)})();
if(location.pathname==='/kiosk')kioskBoot();
else{
chrome();
S.view=(location.hash.slice(1)||'home');
load(true).then(route);
}
})();
