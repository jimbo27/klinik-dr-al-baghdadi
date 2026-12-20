/* ---------- menu ---------- */
function menu(){
  const it=(v,i,l)=>`<a class="mi" href="#${v}" ${S.view===v?'aria-current="page"':''}>${ic(i)}${l}</a>`;
  const me=S.staff.find(s=>s.id===S.me);
  openSheet(`<div class="sh"><h2>Menu</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
${it('home','home',x('Utama','Home'))}
${S.me?`<p class="mg">${x('Cuti saya','My leave')}</p>${it('apply','plus',x('Mohon cuti','Apply for leave'))}${it('requests','list',x('Permohonan saya','My requests'))}${it('documents','doc',x('Dokumen saya','My documents'))}`:''}
<p class="mg">${x('Pasukan','Team')}</p>${it('calendar','cal',x('Kalendar pasukan','Team calendar'))}
${S.admin?`<p class="mg">${x('Pengurus','Manager')}</p>${it('approvals','shd',x('Kelulusan','Approvals'))}${it('attendance','clock','Attendance')}${it('roster','cal','Roster')}${it('report','chart',x('Laporan bulanan','Monthly report'))}${it('balances','list','Leave balances')}${it('payroll','pay','Payslips')}${it('sdocs','doc','Staff documents')}${it('log','shd','Activity log')}<p class="mg">Settings</p>${it('people','ppl','Staff & PINs')}${it('staff','ppl',x('Cuti staff','Staff leave'))}${it('settings','set',x('Tetapan cuti','Leave settings'))}${it('wifi','wifi','Clinic Wi-Fi')}${it('csettings','key','Clinic settings')}`:''}
<p class="mg">${x('Saya','You')}</p>${S.me?it('payslips','pay',x('Slip gaji saya','My payslips'))+it('me','user',x('Profil & PIN','Profile & PIN')):''}${it('prefs','set',x('Tetapan app','App settings'))}${isStandalone()?'':`<button class="mi" data-act="install">${ic('phone')}${x('Pasang di telefon','Install on your phone')}</button>`}${it('privacy','shd',x('Data & privasi anda','Your data & privacy'))}${it('help','help',x('Bantuan','Help'))}
<div class="foot"><b>${esc(S.me?nm(S.me):x('Pengurus klinik','Clinic manager'))}</b><div class="mu">${esc(me?(me.role||'Staff')+' · '+(me.code||S.code||''):'Admin')}</div>${S.me?`<button class="btn block" data-act="logout">${ic('out',18)}${x('Log keluar','Log out')}</button>`:`<button class="btn block" data-act="showlogin">${x('Log masuk staff','Staff log in')}</button>`}${S.admin?`<button class="btn block mt8" data-act="mlogout">${ic('out',18)}Log out of manager</button>`:''}</div>`,true);
}

