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
<h2 class="h2">${x('Notifikasi','Notifications')}</h2><div class="card"><p class="mu">${x('Pilih notifikasi yang anda mahu, dan tema, saiz teks serta bahasa, di Tetapan app.','Choose which notifications you get, and the theme, text size and language, in App settings.')}</p><div class="btns mb0"><a class="btn" href="#prefs">${x('Buka Tetapan app','Open App settings')}</a></div></div>
<h2 class="h2">${x('Peranti anda','Your devices')}</h2><div class="card"><p class="mu">${x('Telefon hilang, atau pernah log masuk di telefon orang lain? Ini log keluar anda di semua tempat kecuali telefon ini.',"Lost your phone, or logged in on someone else's? This logs you out everywhere except this phone.")}</p><div class="btns mb0"><button class="btn" data-act="meall">${x('Log keluar semua peranti lain','Log out all my other devices')}</button></div></div>
<div class="btns"><button class="btn" data-act="logout">${ic('out',18)}${x('Log keluar','Log out')}</button></div>`;
}
function vHelp(){
  const q=LANG==='en'?[
    ['Clock in and out','Connect to the clinic Wi-Fi and turn on location. '+(S.att&&S.att.fp?'On Home, tap the fingerprint button and confirm with your fingerprint or Face ID to clock in when you arrive, and again to clock out when you leave.':'On Home, slide the button to the right to clock in when you arrive, and again to clock out when you leave.')+' Clock-ins from another network, or on a phone another staff member used that day, are flagged for your manager.'],
    ['Apply for leave','Tap the green + button. Pick the leave type, tap the dates, add a reason, then send it for approval.'],
    ['Sick today?','Use Urgent leave on Home. It sends a full day for today straight away. Add your MC slip later from My requests.'],
    ['Change your mind','Open the request in My requests. Cancel a pending request, or ask to cancel approved leave.'],
    ['Balances','Annual and emergency leave share one balance. Rest days and public holidays are not counted.'],
    ['Install the app','Menu → Install on your phone. On iPhone: Share → Add to Home Screen.'],
    ['Theme, text size and language','Menu → App settings. Choose a light or dark theme, larger text, English or Bahasa Melayu, and which notifications you get.']
  ]:[
    ['Clock in dan clock out','Sambung ke Wi-Fi klinik dan hidupkan lokasi. '+(S.att&&S.att.fp?'Di Utama, tekan butang cap jari dan sahkan dengan cap jari atau Face ID untuk clock in bila sampai, dan sekali lagi untuk clock out bila balik.':'Di Utama, leret butang ke kanan untuk clock in bila sampai, dan sekali lagi untuk clock out bila balik.')+' Clock-in dari rangkaian lain, atau dari telefon yang digunakan staff lain pada hari itu, akan ditanda untuk pengurus.'],
    ['Mohon cuti','Tekan butang + hijau. Pilih jenis cuti, tekan tarikh, tulis sebab, kemudian hantar untuk kelulusan.'],
    ['Sakit hari ini?','Guna Cuti segera di Utama. Ia hantar cuti sehari untuk hari ini terus. Tambah slip MC kemudian di Permohonan saya.'],
    ['Tukar fikiran','Buka permohonan di Permohonan saya. Batalkan yang masih menunggu, atau minta batal cuti yang sudah diluluskan.'],
    ['Baki cuti','Cuti tahunan dan cuti kecemasan guna baki yang sama. Hari rehat dan cuti umum tidak dikira.'],
    ['Pasang app','Menu → Pasang di telefon. iPhone: Kongsi → Tambah ke Skrin Utama.'],
    ['Tema, saiz teks dan bahasa','Menu → Tetapan app. Pilih tema cerah atau gelap, teks lebih besar, Bahasa Melayu atau English, dan notifikasi yang anda mahu.']
  ];
  return `<h1 class="h1">${x('Bantuan','Help')}</h1><div class="card mt16">${q.map(([a,b])=>`<h3 class="mt12">${a}</h3><p class="mu">${b}</p>`).join('')}</div>`;
}

