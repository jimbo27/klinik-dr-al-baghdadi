/* ---------- maths ---------- */
// Malaysian holiday names in Bahasa Melayu; anything else is shown as typed
const HOL_MS={"New Year's Day":'Tahun Baharu',"Israk and Mikraj":'Israk dan Mikraj',"Thaipusam":'Thaipusam',"Chinese New Year":'Tahun Baharu Cina',"Labour Day":'Hari Pekerja',"Wesak Day":'Hari Wesak',"Hari Raya Aidilfitri":'Hari Raya Aidilfitri',"Hari Raya Haji":'Hari Raya Haji',"Awal Muharram":'Awal Muharram',"Maulidur Rasul":'Maulidur Rasul',"National Day":'Hari Kebangsaan',"Malaysia Day":'Hari Malaysia',"Deepavali":'Deepavali',"Christmas Day":'Hari Krismas',"Nuzul Al-Quran":'Nuzul Al-Quran',"Birthday of Yang di-Pertuan Agong":'Hari Keputeraan Yang di-Pertuan Agong',"Birthday of the Yang di-Pertuan Agong":'Hari Keputeraan Yang di-Pertuan Agong',"Birthday of Yang di-Pertuan Besar Negeri Sembilan":'Hari Keputeraan Yang di-Pertuan Besar Negeri Sembilan'};
function holName(n){if(LANG!=='ms'||!n)return n;const m=String(n).match(/^(.*?)( holiday)?( \((2nd day|replacement)\))?$/),base=HOL_MS[m[1]];if(!base)return /^Clinic closed/.test(n)?n.replace(/^Clinic closed/,'Klinik tutup'):n;return base+(m[3]?(m[4]==='2nd day'?' (hari kedua)':' (ganti)'):'')}
const hols=()=>new Map((S.cfg.holidays||[]).filter(h=>okd(h.date)).map(h=>[h.date,holName(h.name)||x('Cuti umum','Public holiday')]));
const isWork=s=>(S.cfg.workdays||[1,2,3,4,5]).includes(pd(s).getDay())&&!hols().has(s);
const datesOf=r=>(r.dates||[]).filter(okd);
const covers=(r,s)=>datesOf(r).includes(s);
function countDays(r,pre){
  const t=T[r.type]||T.annual;
  let ds=datesOf(r);if(pre)ds=ds.filter(d=>d.startsWith(pre));
  const n=t.cnt==='cal'||r.count_all?ds.length:ds.filter(isWork).length;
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
  // cuti peristiwa: one day for each one the government announced that year, if they had started by then
  if(k==='festive')return cpEarned(p.join).length;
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


// dates in CSV files are written out ("Mon, 21 Dec 2026") so spreadsheet apps keep them as text instead of showing ######
const csvDay=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';
const cpEarned=(join,yr)=>(S.cfg.cp||[]).filter(c=>c.date.startsWith(String(yr||YEAR))&&(!okd(join)||join<=c.date));
