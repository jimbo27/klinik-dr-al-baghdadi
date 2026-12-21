/* ---------- menu ---------- */
// A bottom pop-up, not a full page. Nothing that's already in the tab bar (Home, Requests, Apply, Calendar).
// Manager tools are a grid of tiles with counts; the clinic set-up pages sit one level down.
const MI={ // icon tint for each destination
  approvals:'g',attendance:'b',roster:'v',report:'a',balances:'b',payroll:'g',sdocs:'s',log:'s',
  people:'v',staff:'g',settings:'a',wifi:'b',csettings:'s',
  cashbook:'a',cash:'a',documents:'s',payslips:'g',me:'b',prefs:'v',privacy:'s',help:'a',install:'b',setup:'s'};
const initials=s=>String(s||'').replace(/^dr\.?\s+/i,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||'?';
function menu(sub){
  const me=S.staff.find(s=>s.id===S.me);
  const badge=n=>n?`<span class="mb">${n>99?'99+':n}</span>`:'';
  const row=(v,i,l,extra)=>`<a class="mr" href="#${v}" ${S.view===v?'aria-current="page"':''}><span class="mt t-${MI[v]||'s'}">${ic(i,18)}</span><span class="ml">${l}</span>${extra||''}${ic('r',16)}</a>`;
  const btnRow=(act,i,k,l,extra)=>`<button class="mr" type="button" data-act="${act}"><span class="mt t-${MI[k]||'s'}">${ic(i,18)}</span><span class="ml">${l}</span>${extra||''}${ic('r',16)}</button>`;
  const head=`<div class="mh"><span class="grab" aria-hidden="true"></span><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>`;
  if(sub==='setup'){
    openSheet(`${head}<button class="mback" type="button" data-act="mback">${ic('l',18)}Menu</button><h2 class="mtitle">Clinic setup</h2><p class="mu msub">Things you set once and change now and then.</p>
<div class="mgrp">${row('people','ppl','Staff &amp; PINs')}${row('staff','ppl',x('Cuti staff','Staff leave'))}${row('settings','set',x('Tetapan cuti','Leave settings'))}${row('wifi','wifi','Clinic Wi-Fi')}${row('csettings','key','Clinic settings')}</div>`,false,'mnu');
    return;
  }
  const who=S.me?nm(S.me):(S.cfg.approver?tc(S.cfg.approver):x('Pengurus klinik','Clinic manager'));
  const role=S.me?esc((me&&me.role)||'Staff')+' · '+esc((me&&me.code)||S.code||''):x('Pengurus klinik','Clinic manager');
  let h=`${head}<div class="mprof"><span class="av">${esc(initials(who))}</span><span><b>${esc(who)}</b><small>${role}${S.admin&&S.me?' · '+x('Pengurus','Manager'):''}</small></span></div>`;
  if(S.admin){
    const pend=pendList().length,chk=S.sec?((S.sec.flagged||[]).length+(S.sec.missing||[]).length):0;
    const tile=(v,i,l,n)=>`<a class="mtile" href="#${v}" ${S.view===v?'aria-current="page"':''}><span class="mt t-${MI[v]}">${ic(i,20)}</span><span>${l}</span>${badge(n)}</a>`;
    h+=`<p class="mg2">${x('Pengurus','Manager')}</p><div class="mgrid">${tile('approvals','shd',x('Kelulusan','Approvals'),pend)}${tile('attendance','clock',x('Kehadiran','Attendance'),chk)}${tile('roster','cal',x('Syif','Roster'))}${tile('payroll','pay',x('Slip gaji','Payslips'))}${tile('report','chart',x('Laporan','Report'))}${tile('balances','list',x('Baki cuti','Balances'))}${tile('sdocs','doc',x('Dokumen','Documents'))}${tile('log','shd',x('Aktiviti','Activity'))}${tile('cashbook','pay',x('Tunai','Cash'))}</div>
<div class="mgrp">${btnRow('msetup','set','setup','Clinic setup','<span class="mhint">Staff, leave, Wi-Fi</span>')}</div>`;
  }
  if(S.me){
    const sign=typeof toSign==='function'?toSign().length:0;
    h+=`<p class="mg2">${x('Saya','You')}</p><div class="mgrp">${canCash()?row('cash','pay',x('Tunai klinik','Clinic cash')):''}${row('payslips','pay',x('Slip gaji saya','My payslips'),badge(sign))}${row('documents','doc',x('Dokumen saya','My documents'))}${row('me','user',x('Profil & PIN','Profile & PIN'))}</div>`;
  }
  h+=`<div class="mgrp">${row('prefs','set',x('Tetapan app','App settings'))}${isStandalone()?'':btnRow('install','phone','install',x('Pasang di telefon','Install on your phone'))}${row('privacy','shd',x('Data & privasi','Data & privacy'))}${row('help','help',x('Bantuan','Help'))}</div>`;
  h+=`<div class="mgrp mout">${S.me?`<button class="mr" type="button" data-act="logout"><span class="ml">${x('Log keluar','Log out')}</span></button>`:`<button class="mr" type="button" data-act="showlogin"><span class="ml g">${x('Log masuk staff','Staff log in')}</span></button>`}${S.admin?`<button class="mr" type="button" data-act="mlogout"><span class="ml">Log out of manager</span></button>`:''}</div>
<p class="mver">${x('Versi','Version')} ${esc((document.querySelector('meta[name=app-version]')||{}).content||'')}</p>`;
  openSheet(h,false,'mnu');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=msetup],[data-act=mback]');if(!b)return;menu(b.dataset.act==='msetup'?'setup':'');$('sp').scrollTop=0});
// drag the top of the pop-up down to close it
document.addEventListener('pointerdown',e=>{
  const h=e.target.closest('.sheet.mnu .mh');if(!h||e.target.closest('.x'))return;
  const pn=$('sp'),y0=e.clientY;let dy=0;pn.style.transition='none';h.setPointerCapture(e.pointerId);
  const mv=ev=>{dy=Math.max(0,ev.clientY-y0);pn.style.transform=`translateY(${dy}px)`};
  const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);pn.style.transition='transform .2s ease';
    if(dy>90){pn.style.transform='translateY(100%)';setTimeout(()=>{closeSheet();pn.style.transform='';pn.style.transition=''},180)}else{pn.style.transform='';setTimeout(()=>{pn.style.transition=''},200)}};
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
});
