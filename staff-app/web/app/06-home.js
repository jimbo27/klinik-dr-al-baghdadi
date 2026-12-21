/* ---------- home ---------- */
function clockCard(){
  const a=S.att;if(!a)return `<div class="shiftc"><p class="mu">${x('Memuatkan kehadiran…','Loading attendance…')}</p></div>`;
  const on=a.status==='in',done=!on&&a.today.length;
  const dayMs=a.today_ms+(on?Math.max(0,Date.now()+SKEW-a.since):0);
  const st=on?x('Bertugas sejak ','On duty since ')+esc(hm(a.since)):done?x('Clock out pada ','Clocked out at ')+esc(hm(a.since)):x('Belum clock in','Not clocked in yet');
  return `<div class="shiftc${on?' on':''}">
<div class="dtop"><p class="tm"><span id="clk">${esc(clockText().slice(0,5))}</span><span class="ss" id="clks">${esc(clockText().slice(5))}</span></p><p class="dst"><i></i>${st}</p></div>
${dayStrip(a)}
<p class="worked"><b>${esc(hrs(dayMs))}</b> ${x('bekerja hari ini','worked today')}${a.shift?(a.shift.leave&&!a.shift.leave.half?x(', bercuti hari ini',', on leave today'):a.shift.off?(a.shift.src==='holiday'?x(', cuti umum',', public holiday'):x(', hari rehat',', day off')):`, ${x('syif','shift')} ${esc(a.shift.start)}–${esc(a.shift.end)}`):a.shift_start?`, ${x('syif bermula','shift starts')} ${esc(a.shift_start)}`:''}</p>
${a.fp?fpBtn(on):slider(on)}
${a.net_check?(a.onsite?`<p class="nw nwok">${ic('wifi',16)}${x('Di Wi-Fi klinik','On the clinic Wi-Fi')}</p>`:`<p class="nw nwno">${ic('wifi',16)}<span>${x(`<b>Anda tidak di Wi-Fi klinik.</b> Sambung dahulu sebelum clock ${on?'out':'in'}, atau clock ${on?'out':'in'} ini akan ditanda untuk disemak pengurus.`,`<b>You're not on the clinic Wi-Fi.</b> Connect to it before you clock ${on?'out':'in'}, or this clock-${on?'out':'in'} will be flagged for your manager to check.`)}</span></p>${a.kiosk?`<div class="kcb"><label class="lbl" for="kcode">${x('Atau taip kod di skrin kaunter','Or type the code on the reception screen')}</label><input class="fi kci" id="kcode" data-kc="1" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" placeholder="${x('6 digit','6 digits')}" value="${esc(KCODE)}"><p class="hint2">${x('Kod bertukar setiap 30 saat.','It changes every 30 seconds.')}</p></div>`:''}`):''}
${a.geofence?`<p class="hint">${x(`Lokasi mesti dihidupkan. Anda perlu berada dalam ${esc(a.radius)} m dari klinik.`,`Location must be on. You need to be within ${esc(a.radius)} m of the clinic.`)}</p>`:''}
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
  return `<div class="strip" role="img" aria-label="${x('Hari ini dari 8 pagi hingga 11 malam. ',"Today's shift from 8am to 11pm. ")}${segs.length?x('Bekerja ','Worked ')+segs.map(g=>pad(Math.floor(g[0]/60))+':'+pad(g[0]%60)+x(' hingga ',' to ')+(g[2]?x('sekarang','now'):pad(Math.floor(g[1]/60))+':'+pad(g[1]%60))).join(', '):x('Belum ada rekod','Nothing recorded yet')}.">
<div class="track">${ss!==null?`<span class="shift" data-l="${pc(ss).toFixed(2)}"></span>`:''}${segs.map(g=>`<span class="wseg${g[2]?' live':''}" data-l="${pc(g[0]).toFixed(2)}" data-w="${Math.max(.8,pc(g[1])-pc(g[0])).toFixed(2)}"></span>`).join('')}${now>=S0&&now<=S1?`<span class="now" data-l="${pc(now).toFixed(2)}"></span>`:''}</div>
<div class="ticks">${ticks.map(h=>`<span data-l="${pc(h*60).toFixed(2)}">${h>12?h-12:h}${h>=12?'pm':'am'}</span>`).join('')}</div></div>`;
}
function slider(on){
  const busy=PUNCH.busy;
  return `<div class="slide${on?' out':''}${busy?' busy':''}" id="slide"><span class="sl-fill"></span><span class="sl-text">${busy?x('Menghantar…','Sending…'):PUNCH.arm?x('Tekan sekali lagi untuk sahkan','Press again to confirm'):on?x('Leret untuk clock out','Slide to clock out'):x('Leret untuk clock in','Slide to clock in')}</span><button class="knob" type="button" data-act="punch" aria-label="${on?'Clock out':'Clock in'}. ${x('Leret ke kanan, atau tekan dua kali.','Slide right, or press twice.')}" ${busy?'disabled':''}>${ic(on?'out':'clock',24)}</button></div>`;
}
// fingerprint clock-in (staff the manager switched on): tap, the phone checks the finger or face, then it sends
const FP_SVG='<svg viewBox="0 0 48 48" width="66" height="66" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10.5 15.5C13.6 10.9 18.5 8 24 8s10.4 2.9 13.5 7.5"/><path d="M8 30c0-9.4 7.2-17 16-17s16 7.6 16 17"/><path d="M13 39c-.8-2.6-1.2-5.6-1.2-9 0-7 5.5-12.6 12.2-12.6S36.2 23 36.2 30c0 2.6-.3 5.2-.9 7.6"/><path d="M18.3 42.5c-1.3-3.4-2-7.6-2-12.3 0-4.6 3.4-8.3 7.7-8.3s7.7 3.7 7.7 8.3c0 4.2-.6 8-1.8 11.4"/><path d="M24 26.4c-1.9 0-3.3 1.6-3.3 3.6 0 5 .8 9.2 2.4 13"/><path d="M27.3 30c0 4.4-.6 8.4-1.8 11.8"/></svg>';
function fpBtn(on){
  const a=S.att,busy=PUNCH.busy,scan=FP.scan,did=PUNCH.ok&&PUNCH.at&&Date.now()-PUNCH.at<2400,set=a.fpn>0;
  if(set&&!FP.chal&&!scan&&!busy)fpPrefetch();
  if(did)setTimeout(()=>{if(S.view==='home')draw()},2500);
  const lbl=!set?x('Sediakan cap jari untuk clock in','Set up fingerprint to clock in'):scan?x('Sahkan dengan cap jari…','Confirm with your fingerprint…'):busy?x('Menghantar…','Sending…'):did?PUNCH.type==='in'?x('Clock in berjaya','Clocked in'):x('Clock out berjaya','Clocked out'):on?x('Tekan untuk clock out','Tap to clock out'):x('Tekan untuk clock in','Tap to clock in');
  return `<div class="fpw${on&&!did?' out':''}${busy?' busy':''}${scan?' hold':''}${did?' did':''}${set?'':' setup'}" id="slide"><button class="fp" type="button" data-act="${set?'fppunch':'fpsetup'}" aria-label="${set?(on?'Clock out':'Clock in')+'. '+x('Telefon akan minta cap jari atau Face ID.','Your phone will ask for your fingerprint or Face ID.'):x('Sediakan cap jari','Set up fingerprint')}" ${busy||scan?'disabled':''}><svg class="fpr" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="56"/><circle class="pr" cx="60" cy="60" r="56" pathLength="100"/></svg><span class="fpi">${did?ic('chk',46):busy?'<i class="spin"></i>':FP_SVG}</span></button><span class="fpl" id="fpl">${lbl}</span>${FP.fail&&set&&!busy&&!scan&&!did?`<button class="lnk fpskip" type="button" data-act="fpskip">${on?x('Clock out tanpa cap jari','Clock out without fingerprint'):x('Clock in tanpa cap jari','Clock in without fingerprint')}</button><span class="fph">${x('Pengurus akan nampak ia dibuat tanpa cap jari.','Your manager will see it was done without the fingerprint.')}</span>`:''}</div>`;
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
    const a=S.att,mo=myNow().toLocaleDateString(LOC(),{month:'long'});
    h+=`<section class="today"><i class="spot" aria-hidden="true"></i><p class="dline">${esc(fdl(TODAY))}</p><h1 class="hello">${x('Hai','Hello')}, <em>${esc(nm(S.me))}</em></h1>
${clockCard()}
${a?`<p class="month">${esc(mo)} ${x('setakat ini','so far')}: <b>${esc(a.month.days)}</b> ${x('hari hadir',a.month.days==1?'day present':'days present')}, <b class="${a.month.lates?'late':''}">${esc(a.month.lates)}</b> ${x('lewat','late')}, <b>${esc(Math.round(a.month.ms/36e5))}${x('j','h')}</b> ${x('bekerja','worked')}.</p>`:''}
<a class="urg" href="#urgent">${ic('th',18)}<span>${x('Tak dapat datang hari ini? <u>Hantar cuti segera</u>',"Can't come in today? <u>Send urgent leave</u>")}</span></a></section>`;
    h+=paySignCard();
    h+=nextLeave();
    h+=myShifts();
  }else{
    h+=`<section class="today"><i class="spot" aria-hidden="true"></i><p class="dline">${esc(fdl(TODAY))}</p><h1 class="hello">${x('Hai','Hello')}${S.cfg.approver?', <em>'+esc(tc(S.cfg.approver))+'</em>':''}</h1><p class="mu">${x('Pengurus klinik','Clinic manager')}</p></section>`;
  }
  h+=installCard();
  h+=pushAsk();
  h+=privAsk();
  if(S.admin)h+=mgrBlock();
  if(S.me)h+=`<div class="sec"><h2 class="h2">${x('Baki cuti ','Leave left in ')}${YEAR}</h2><a class="lnk" href="#me">${x('Butiran','Details')}</a></div><div class="ledger">${balCards()}</div>`;
  if(S.me&&TODAY.slice(5,7)==='12'){const al=avail(S.me,usage(S.myReq),'annual');if(al>0)h+=`<p class="note">${ic('info',18)}<span>${x(`Anda ada baki <b>${esc(nf(al))} hari</b> cuti tahunan. Cuti yang tidak digunakan tidak dibawa ke ${YEAR+1}, jadi mohon sebelum 31 Disember jika mahu gunakannya.`,`You have <b>${esc(nf(al))} ${al==1?'day':'days'}</b> of annual leave left. Unused leave doesn't carry forward to ${YEAR+1}, so apply before 31 December if you want to use it.`)}</span></p>`}
  return h+holCard();
}
const DOW=()=>LANG==='ms'?['Ahd','Isn','Sel','Rab','Kha','Jum','Sab']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function shText(x){if(x.leave&&!x.leave.half)return tn(x.leave.type);if(x.off)return x.src==='holiday'?(x.note||(LANG==='ms'?'Cuti umum':'Public holiday')):(LANG==='ms'?'Rehat':'Off');return x.start+'–'+x.end}
function myShifts(){
  const a=S.att;if(!a||!a.shifts)return '';
  const list=a.shifts.slice(1,8),changed=list.some(x=>x.src==='day');
  return `<div class="sec"><h2 class="h2">${x('Syif anda minggu ini','Your shifts this week')}</h2></div><div class="card shl">${list.map(x=>`<div class="shr${x.off||x.leave&&!x.leave.half?' off':''}${x.src==='day'?' chg':''}"><span>${esc(DOW()[pd(x.day).getDay()])} ${esc(pd(x.day).getDate())}</span><b>${esc(shText(x))}</b>${x.note&&x.src==='day'?`<small>${esc(x.note)}</small>`:''}</div>`).join('')}${changed?'<p class="hint2">'+(LANG==='ms'?'Hari yang ditanda berbeza daripada minggu biasa anda.':'Highlighted days are changed from your usual week.')+'</p>':''}</div>`;
}
function nextLeave(){
  const up=S.myReq.filter(r=>{const s=status(r);return (live(s)||s==='pending')&&(datesOf(r).slice(-1)[0]||'')>=TODAY}).sort((a,b)=>(datesOf(a)[0]||'').localeCompare(datesOf(b)[0]||''));
  if(!up.length)return '';
  const r=up[0],s=status(r),d0=datesOf(r)[0],days=Math.round((pd(d0)-pd(TODAY))/864e5);
  const when=d0<=TODAY?x('Sedang bercuti','On leave now'):days===1?x('Bermula esok','Starts tomorrow'):x(`Bermula dalam ${days} hari`,`Starts in ${days} days`);
  return `<div class="sec"><h2 class="h2">${x('Cuti anda seterusnya','Your next leave')}</h2></div>${ticket(r,s,when)}`;
}
function ticket(r,s,extra){
  const d0=datesOf(r)[0]||TODAY,dd=pd(d0);
  return `<button class="rq s-${s}" data-act="req" data-id="${esc(r.id)}"><span class="stub t-${(T[r.type]||T.annual).k}"><b>${dd.getDate()}</b><small>${esc(dd.toLocaleDateString(LOC(),{month:'short'}))}</small></span><span class="t"><b>${esc(tn(r.type))}${r.urgent?x(', segera',', urgent'):''}</b><span class="mu">${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}, ${esc(dl(countDays(r)))}</span>${extra?`<span class="ex">${esc(extra)}</span>`:''}</span><span class="st ${s}">${stl(s)}</span></button>`;
}
function balCards(){
  const u=usage(S.myReq);
  return TYPES.filter(t=>!t.from).map(t=>{
    const v=u[t.k];
    if(t.k==='unpaid'){if(!v.used&&!v.pend)return '';return `<div class="lrow"><div class="lhead"><span class="chip t-${t.k}">${t.c}</span><span class="ln">${esc(tn(t.k))}</span><span class="lv"><b>${esc(nf(v.used))}</b> ${x('diambil','taken')}</span></div></div>`}
    if((t.k==='maternity'||t.k==='paternity'||t.k==='hosp')&&!v.used&&!v.pend)return '';
    if((t.k==='festive'||t.k==='replace')&&!ent(S.me,t.k)&&!v.used&&!v.pend)return '';
    const e=ent(S.me,t.k)+(t.k==='annual'?adj(S.me,'annual'):0),a=avail(S.me,u,t.k);
    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;
    let viz;
    if(e>0&&e<=24){const c=[],av=Math.max(0,e-used-pend);for(let i=0;i<Math.ceil(e);i++){const k=i+1;c.push(k<=Math.floor(av)?'a':k-.5===av?'h':k<=Math.ceil(av+pend)?'p':'u')}viz=`<div class="cells" aria-hidden="true">${c.map(k=>`<i class="${k}"></i>`).join('')}</div>`}
    else viz=`<div class="lbar" aria-hidden="true"><i data-w="${e?Math.max(0,Math.min(100,(e-used-pend)/e*100)).toFixed(1):0}"></i><u data-w="${e?Math.min(100,pend/e*100).toFixed(1):0}"></u></div>`;
    return `<div class="lrow"><div class="lhead"><span class="chip t-${t.k}">${t.c}</span><span class="ln">${esc(tn(t.k))}</span><span class="lv">${x(`<b>${esc(nf(a))}</b> daripada ${esc(nf(e))} baki`,`<b>${esc(nf(a))}</b> of ${esc(nf(e))} left`)}</span></div>${viz}${pend?`<p class="lp">${esc(nf(pend))} ${x('hari menunggu kelulusan',pend==1?'day waiting for approval':'days waiting for approval')}</p>`:''}</div>`;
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

