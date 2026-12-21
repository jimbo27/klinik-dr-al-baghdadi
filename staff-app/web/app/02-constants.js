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
// 764 → '12h 44m', 25 → '25 min'; 1520 m → '1.5 km'
const minTxt=m=>{m=Math.round(+m||0);return m<60?m+' min':Math.floor(m/60)+'h'+(m%60?' '+(m%60)+'m':'')};
const distTxt=d=>{d=Math.round(+d||0);return d<1000?d+' m':(d/1000).toFixed(d<1e4?1:0).replace(/\B(?=(\d{3})+(?!\d))/g,',')+' km'};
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

