/* ---------- shell ---------- */
const VIEWS={privacy:vPrivacy,home:vHome,requests:vRequests,apply:vApply,urgent:vUrgent,calendar:vCalendar,documents:vDocs,me:vMe,help:vHelp,approvals:vApprovals,staff:vStaff,settings:vSettings,report:vReport,wifi:vWifi,roster:vRoster,payprep:vPayPrep,attendance:vAtt,people:vPeople,csettings:vClinicSet,balances:vBalances,payslips:vPayslips,payroll:vPayroll,sdocs:vStaffDocs,log:vLog,prefs:vPrefs,cash:vCash,cashbook:vCashbook};
function openSheet(html,full,cls){$('sp').innerHTML=html;$('sheet').className='sheet'+(full?' full':'')+(cls?' '+cls:'');$('sheet').classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const b=$('sp').querySelector('.x');if(b)b.focus()},30)}
function closeSheet(){$('sheet').classList.remove('on');document.body.classList.remove('lock')}
let held=false;
function draw(force){
  if(!S.loaded)return;
  const a=document.activeElement;
  if(!force&&a&&$('view').contains(a)&&a.matches('input,textarea,select')){held=true;return}
  held=false;
  // A screen you open rises in once. If it redraws while still rising (its data arrived), the new blocks
  // carry on from the same point instead of starting again: the delay goes negative by the time passed.
  const vw=$('view');
  if(S.enter){S.enter=0;draw.at=Date.now();vw.classList.remove('enter');void vw.offsetWidth}
  vw.innerHTML=(VIEWS[S.view]||vHome)();
  const el=Date.now()-(draw.at||0);
  if(el<1300){vw.style.setProperty('--el',-el+'ms');vw.classList.add('enter')}else vw.classList.remove('enter');
  $('view').querySelectorAll('[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});
  $('view').querySelectorAll('[data-l]').forEach(e=>{e.style.left=e.dataset.l+'%'});
  document.querySelectorAll('.nav [data-n]').forEach(n=>n.dataset.n===S.view?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  const p=S.admin?pendList().length:0;$('bb').hidden=!p;$('bb').textContent=p;
}
function route(){
  let v=location.hash.slice(1)||'home';if(!VIEWS[v])v='home';
  if(v!==S.view){S.enter=1;if(v==='apply'&&W.step===4)W.step=1;if(v==='settings'){HOL=null;PK=null;CPL=null}window.scrollTo(0,0)}
  S.view=v;closeSheet();draw(true);
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(held){const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea,select')))draw()}},0));
function flash(t){const el=$('toast');if(!el)return;el.textContent=t||'';el.classList.toggle('on',!!t);clearTimeout(flash.t);if(t)flash.t=setTimeout(()=>el.classList.remove('on'),3500)}
function chrome(){
  document.documentElement.lang=LANG;
  $('brandSub').textContent=S.admin&&!S.me?x('Pengurus','Manager'):'Staff';document.querySelector('.lgb small').textContent=x('App staff','Staff app');
  $('n1').textContent=x('Utama','Home');$('n2').textContent=x('Permohonan','Requests');$('n3').textContent=x('Mohon','Apply');$('n5').textContent='Menu';$('bell').setAttribute('aria-label',x('Notifikasi','Notifications'));$('n4').textContent=x('Kalendar','Calendar');
  $('lgT').textContent=x('Log masuk staff','Staff log in');$('lgS').textContent=x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');$('lgC').textContent=x('Kod staff','Staff code');$('lgB').textContent=x('Log masuk','Log in');
  $('lgM').innerHTML=x('Pengurus klinik? <button class="lnk" type="button" id="mgrT">Log masuk sebagai pengurus</button>','Clinic manager? <button class="lnk" type="button" id="mgrT">Log in as manager</button>');$('mgrT').onclick=()=>mgrMode(true);$('lgFt').textContent=x('Sambungan anda ke klinik disulitkan.','Your connection to the clinic is encrypted.');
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
async function load(force,quiet){
  TODAY=ymd(myNow());YEAR=+TODAY.slice(0,4);
  const [st,ad]=await Promise.all([api('state').catch(()=>({_status:0})),adm('state').catch(()=>({_status:0}))]);
  if(st._status===0&&ad._status===0){if(!quiet)flash(x('Tiada sambungan internet.','No internet connection.'));return}
  S.admin=ad._status===200&&!ad.error;
  if(st._status===200&&!st.error){S.me=st.me.id;S.code=st.me.code;S.cfg=st.cfg;S.profile=st.profile;S.phw=st.phw||[];S.myReq=st.mine;S.docs=st.docs;S.team=st.team;S.staff=st.staff}
  else{S.me=null;S.myReq=[];S.docs=[];S.team=[];S.att=null}
  if(S.admin){S.staff=ad.staff;S.cfg=ad.cfg;S.all=ad.reqs;S.profiles=ad.profiles;S.phwAll=ad.phw||{};S.adocs=ad.docs;if(S.me)S.profile=S.profiles[S.me]||S.profile;
    loadSec();loadStale();loadBk();call('/api/admin/today?day='+WDAY()).then(t=>{if(t&&t.rows){const k={in:0,out:0,absent:0,late:0};for(const r of t.rows){k[r.status]=(k[r.status]||0)+1;if(r.late>0)k.late++}S.today=k;if(S.view==='home')draw()}}).catch(()=>{})}
  else{S.all=[];S.profiles={};S.adocs=[]}
  if(!S.me&&!S.admin){S.loaded=false;showLogin();return}
  $('login').hidden=true;$('view').hidden=false;$('nav').hidden=false;
  S.loaded=true;chrome();
  if(S.me){loadAtt();if(!PRS.d)loadPrefs()}else PRS.d=null;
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
    case 'aptab':AP.tab=d.v;AP.more=12;draw(1);window.scrollTo(0,0);break;
    case 'apwho':AP.who=+d.v;AP.more=12;draw(1);break;
    case 'apmore':AP.more+=12;draw(1);break;
    case 'undo':{const r=HIST[+d.i];if(r)decide(r,'undo','',b);break}
    case 'ssave':sSave(+d.id,b);break;
    case 'sreview':b.disabled=true;call('/api/admin/sec/review',{id:+d.id}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Marked as checked.');loadSec()});break;
    case 'strust':b.disabled=true;call('/api/admin/sec/trust',{punch_id:+d.id,label:'Clinic Wi-Fi'}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Saved as clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break;
    case 'shere':{const l=$('w_label');b.disabled=true;call('/api/admin/sec/trust',{here:1,label:l?l.value:''}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('This network is now clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break}
    case 'suntrust':if(b.dataset.armed){call('/api/admin/sec/untrust',{id:+d.id}).then(v=>{if(v.error)return flash(v.error);flash('Removed.');loadSec();if(S.me)loadAtt()})}else{b.dataset.armed='1';b.textContent='Tap again to remove';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Remove'}},4e3)}break;
    case 'setsave':setSave();break;
    case 'repcsv':repCsv();break;
    case 'hadd':{const dt=$('h_d').value;if(!okd(dt))return;HOL=HOL.filter(h=>h.date!==dt);HOL.push({date:dt,name:$('h_n').value.trim().slice(0,60)||x('Cuti umum','Public holiday')});HOL.sort((p,q)=>p.date.localeCompare(q.date));draw(1);break}
    case 'cpadd':{const dt=$('cp_d').value;if(!okd(dt))return flash('Choose the date first.');CPL=CPL.filter(c=>c.date!==dt);CPL.push({date:dt,name:$('cp_n').value.trim().slice(0,80)||'Cuti peristiwa'});CPL.sort((p,q)=>p.date.localeCompare(q.date));draw(1);break}
    case 'cpdel':CPL.splice(+d.i,1);draw(1);break;
    case 'hdel':HOL.splice(+d.i,1);draw(1);break;
    case 'padd':{const a=$('pk_s').value,b=$('pk_e').value||a;if(!okd(a)||!okd(b)||b<a)return flash('Choose a start and end date.');PK.push({start:a,end:b,name:$('pk_n').value.trim().slice(0,60)||'Peak period'});PK.sort((p,q)=>p.start.localeCompare(q.start));draw(1);break}
    case 'pdel':PK.splice(+d.i,1);draw(1);break;
    case 'byear':BY=+d.v;draw(1);break;
    case 'ygcell':ygSheet(+d.id,d.m);break;
    case 'brec':{const id=+d.id;BOPEN.has(id)?BOPEN.delete(id):BOPEN.add(id);draw(1);break}
    case 'bcsv':balCsv();break;
    case 'logcsv':logCsv();break;
    case 'pushon':pushOn();break;
    case 'pushoff':pushOff();break;
    case 'pushno':lsSet('pushAsk','later');draw(1);break;
    case 'pushtest':b.disabled=true;call('/api/push/test',{role:d.r}).then(v=>{b.disabled=false;flash(v.error||x('Ujian dihantar. Ia patut muncul dalam beberapa saat.','Test sent. It should appear in a few seconds.'))});break;
    case 'mlogout':call('/api/admin/logout',{}).then(()=>{closeSheet();S.admin=false;location.hash='#home';load(true)});break;
    case 'meall':if(b.dataset.armed){call('/api/logout-all',{}).then(v=>{if(v.error)return flash(v.error);flash(x('Anda telah log keluar dari semua peranti lain.','Logged out of all your other devices.'));delete b.dataset.armed;b.textContent=x('Log keluar semua peranti lain','Log out all my other devices')})}else{b.dataset.armed='1';b.textContent=x('Tekan sekali lagi untuk sahkan','Tap again to confirm');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=x('Log keluar semua peranti lain','Log out all my other devices')}},4e3)}break;
    case 'aday':AT.day=d.d;AT.today=null;loadAtt2();break;
    case 'avoid':attVoid(+d.id);break;
    case 'aman':attManual();break;
    case 'mofix':attManual({staff:d.s,type:'out',day:d.d,inTs:+d.i,note:'Forgot to clock out'});setTimeout(()=>{const t=$('mpT');if(t)t.focus()},60);break;
    case 'amansave':attManualSave(b);break;
    case 'avoidsave':attVoidSave(+d.id,b);break;
    case 'axlsx':{const a=document.createElement('a');a.href='/api/admin/export.xlsx?from='+encodeURIComponent(AT.from)+'&to='+encodeURIComponent(AT.to)+'&staff='+encodeURIComponent(AT.who||'');document.body.appendChild(a);a.click();a.remove();break}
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
    case 'prfix':{const id=+d.id,v=PP2.d.staff.find(x=>x.staff_id===id),i=PP2.inp[id];i[d.k]=+d.v;const f=$('pi'+id+d.k);if(f)f.value=d.v;if(d.k!=='extra_hours'&&(PP2.rules[v.code]||{}).extra!=='clock'){i.extra_hours=r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0)-(+v.hours.leave_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const g=$('pi'+id+'extra_hours');if(g)g.value=i.extra_hours}prRefresh(id);b.closest('.note').remove();break}
    case 'rcpick':$('rcD').value=d.d;break;
    case 'rcgo':armed(b,'Tap again to close and tell staff',()=>roClose(b));break;
    case 'roopen':armed(b,'Tap again to open',()=>call('/api/admin/roster/reopen',{day:d.d}).then(v=>{if(v.error)return flash(v.error);flash('The clinic is open that day. Staff have been told.');RO.d=null;loadRoster();load(true)}));break;
    case 'roset':roSet(d.m,b);break;
    case 'ppuse':{const id=+d.id;PP2.inp[id].extra_hours=+d.h;const f=$('pi'+id+'extra_hours');if(f)f.value=d.h;prRefresh(id);break}
    case 'ppsave':ppSave(b);break;
    case 'pppub':signSheet(`Publish ${monthName(PP2.month)} payslips`,(p,btn)=>ppPub(btn,p));break;
    case 'pprules':ppRules(b);break;
    case 'payall':{const st=PADM.state,cfg=st.cfg||{};b.disabled=true;call('/api/admin/pay/acks').then(ak=>{b.disabled=false;const acks=ak&&ak.acks||{};PADM.all=payShown().slice().sort((a,b)=>a.code.localeCompare(b.code)||a.month.localeCompare(b.month)).map(v=>({month:v.month,data:v.data,cfg,code:v.code,who:(cfg.staff||{})[v.code]||{name:v.name},sig:v.sig_id&&(st.sigs||{})[v.sig_id]?{...st.sigs[v.sig_id],at:v.signed_at}:null,ack:acks[v.staff_id+'|'+v.month]||null}));draw(1);window.scrollTo(0,0)});break}
    case 'payprint':window.print();break;
    case 'paysign':{const sl=PAY.slip;if(!sl)break;signSheet(x(`Slip gaji ${monthLoc(sl.month)}. Tandatangan anda dan tarikh hari ini akan dimasukkan dalam kotak Diterima oleh.`,`${monthName(sl.month)} payslip. Your signature and today's date go in the Received by box.`),(p,btn)=>call('/api/pay/sign',{month:sl.month,pin:PAY.pin,...p}).then(v=>{btn.disabled=false;if(v.error||!v.ok){if(v._status===401){closeSheet();PAY.slip=null;PAY.pin='';draw(1);return flash(x('Buka slip gaji sekali lagi dengan PIN anda, kemudian tandatangan.','Open the payslip again with your PIN, then sign.'))}return sigMsg(v.error||x('Tidak dapat dihantar. Cuba lagi.',"Couldn't send. Try again."))}sl.ack={png:p.png,at:v.at};sl.query=null;closeSheet();flash(x('Ditandatangan. Terima kasih.','Signed. Thank you.'));loadPayList();draw(1)}).catch(()=>{btn.disabled=false;sigMsg(x('Tiada sambungan. Cuba lagi.','No connection. Try again.'))}),true);break}
    case 'payq':openSheet(`<div class="sh"><h2>${x('Ada yang tidak kena?',"Something's not right?")}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div><p class="mu">${x('Beritahu pengurus klinik apa yang nampak salah. Mereka akan dimaklumkan, dan anda boleh tandatangan bila ia sudah selesai.','Tell the clinic manager what looks wrong. They will be notified, and you can sign once it’s sorted.')}</p><label class="lbl f" for="pqN">${x('Apa yang tidak kena?','What looks wrong?')}</label><textarea class="fi" id="pqN" maxlength="400" placeholder="${x('cth. Jam tambahan sepatutnya 24, bukan 20','e.g. Extra hours should be 24, not 20')}"></textarea><p class="msg" id="pqM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="payqsend">${x('Hantar kepada pengurus','Send to the manager')}</button></div>`);setTimeout(()=>{const t=$('pqN');if(t)t.focus()},60);break;
    case 'payqsend':{const sl=PAY.slip,n=$('pqN');if(!sl||!n)break;b.disabled=true;call('/api/pay/query',{month:sl.month,note:n.value}).then(v=>{b.disabled=false;if(v.error)return $('pqM').textContent=v.error;sl.query={note:n.value.trim(),at:Date.now()};closeSheet();flash(x('Dihantar kepada pengurus klinik.','Sent to the clinic manager.'));loadPayList();draw(1)}).catch(()=>{b.disabled=false;$('pqM').textContent=x('Tiada sambungan. Cuba lagi.','No connection. Try again.')});break}
    case 'payrem':b.disabled=true;call('/api/admin/pay/remind',{staff_id:+d.id,month:d.m}).then(v=>{b.disabled=false;flash(v.error||'Reminder sent.')});break;
    case 'paypub':{const im=PADM.imp;if(!im||!im.rows)break;const rows=(d.m==='all'?im.rows:im.rows.filter(r=>r.month===d.m)).map(r=>({code:r.code,month:r.month,data:r.data}));signSheet(d.m==='all'?`Publish all ${rows.length} payslips`:`Publish ${monthName(d.m)} payslips`,(p,btn)=>call('/api/admin/pay/import',{rows,...p}).then(v=>{btn.disabled=false;if(v.error||!v.ok)return sigMsg(v.error||"Couldn't publish. Try again.");closeSheet();if(p.sig)SIG.cur=undefined;flash(`Published ${v.published} payslip${v.published==1?'':'s'}.`+(v.skipped&&v.skipped.length?' Not matched: '+v.skipped.join(', '):''));PADM.imp=null;loadPayAdmin()}).catch(()=>{btn.disabled=false;sigMsg('No connection. Try again.')}));break}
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
  if(!w){w=document.createElement('div');w.id='otpW';w.hidden=true;w.innerHTML='<p class="note mt12" id="otpT"></p><label class="lbl" for="otp">'+x('Kod dari e-mel anda','Code from your email')+'</label><input class="fi" id="otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}"><button class="lnk mt8" type="button" id="otpBack">'+x('Guna kod staff lain','Use a different staff code')+'</button>';$('lgB').before(w);$('otpBack').addEventListener('click',()=>otpMode(false))}
  w.hidden=!on;$('code').closest('form').querySelectorAll('#code,#pin,[for=code],[for=pin],#lgC').forEach(el=>el.hidden=on);
  $('code').required=!on;$('pin').required=!on;$('otp').required=on;
  if(on){$('otpT').textContent=x('Kami telah e-melkan kod 6 digit ke '+(mail||'e-mel anda')+'. Ia sah selama 10 minit. Anda kekal log masuk di telefon ini sehingga anda log keluar.','We emailed a 6-digit code to '+(mail||'your email')+'. It works for 10 minutes. You stay logged in on this phone until you log out.');$('otp').value='';$('lgB').textContent=x('Sahkan dan log masuk','Verify and log in');setTimeout(()=>$('otp').focus(),50)}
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
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.loaded)liveRefresh('visible')});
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
