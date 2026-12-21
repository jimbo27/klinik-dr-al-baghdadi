/* ---------- privacy notice (PDPA) ---------- */
let PV={d:null,busy:false,lang:LANG};
async function loadPriv(){if(PV.busy)return;PV.busy=true;const r=await call('/api/privacy/state').catch(()=>null);PV.busy=false;PV.d=r&&!r.error?r:{cfg:{keep_years:7,loc_months:12},read_at:null};if(S.view==='privacy'||S.view==='home')draw(1)}
function privAsk(){
  if(!S.me)return '';if(!PV.d){loadPriv();return ''}if(PV.d.read_at)return '';
  return `<div class="card pask">${ic('shd',22)}<div><b>${x('Bagaimana data anda digunakan','How your data is used')}</b><p class="mu">${x('Apa yang app ini rekod tentang anda, kenapa, dan berapa lama ia disimpan.',"What this app records about you, why, and how long it's kept. Notis privasi dalam Bahasa Melayu juga ada.")}</p><div class="btns mb0"><a class="btn p" href="#privacy">${x('Baca','Read it')}</a></div></div></div>`;
}
function privText(lang,c){
  const ky=c.keep_years,lm=c.loc_months;
  if(lang==='ms')return [
   ['Siapa kami','Klinik Dr. Al Baghdadi (klinik) menggunakan app ini untuk mengurus kehadiran, cuti dan gaji staff. Hubungi: dr.albaghdadigroup@gmail.com atau pengurus klinik.'],
   ['Apa yang direkodkan',['Nama, kod staff, jawatan, tarikh mula kerja, jam kontrak dan kelayakan cuti anda. Nombor IC anda tertera pada slip gaji.','Setiap clock in dan clock out: masa, lokasi telefon anda (pada saat itu sahaja, bukan sepanjang masa), rangkaian internet yang digunakan, dan telefon serta pelayar yang digunakan.','Permohonan cuti dan dokumen yang anda lampirkan, seperti slip MC. Slip MC mungkin mengandungi maklumat kesihatan.','Slip gaji anda: gaji, elaun, KWSP, PERKESO dan SIP. Tandatangan anda bila mengesahkan slip gaji, dan sebarang pertanyaan yang anda hantar tentangnya.','Jika anda merekod tunai klinik: bayaran yang direkod dan gambar resit.','Jika anda guna cap jari untuk clock in: hanya kunci keselamatan daripada telefon anda. Cap jari atau wajah anda tidak pernah keluar dari telefon.','Jadual syif anda.','Alamat e-mel anda jika anda memberinya untuk kod log masuk, dan tetapan notifikasi telefon jika anda menghidupkan notifikasi.','Log tindakan dalam app (log masuk, permohonan, kelulusan).']],
   ['Kenapa','Untuk merekod kehadiran dan jam kerja, mengira gaji dan cuti, meluluskan cuti, memastikan clock in dibuat di klinik oleh orang yang betul, dan menyimpan rekod yang dikehendaki oleh undang-undang.'],
   ['Siapa boleh lihat','Anda boleh lihat rekod anda sendiri. Pengurus klinik boleh lihat rekod semua staff. Data anda tidak dijual atau dikongsi dengan pihak lain, kecuali apabila dikehendaki oleh undang-undang (contohnya LHDN, KWSP, PERKESO atau Jabatan Tenaga Kerja).'],
   ['Di mana disimpan','Di pelayan dan storan fail Cloudflare yang menjalankan app ini, dan dalam salinan sandaran setiap malam yang dihantar ke akaun Gmail klinik.'],
   ['Berapa lama',`Rekod kehadiran, cuti, slip gaji, dokumen dan log disimpan selama ${ky} tahun, kemudian dipadam secara automatik. Butiran lokasi, rangkaian dan telefon bagi setiap clock in dipadam selepas ${lm} bulan; masanya kekal.`],
   ['Wajib atau tidak','Lokasi dan rangkaian semasa clock in diperlukan untuk merekod kehadiran; tanpanya clock in boleh ditanda atau ditolak. E-mel dan notifikasi adalah pilihan.'],
   ['Hak anda','Di bawah Akta Perlindungan Data Peribadi 2010, anda boleh meminta untuk melihat data tentang anda dan membetulkan apa-apa yang salah. Minta daripada pengurus klinik, secara bersemuka atau melalui e-mel.']];
  return [
   ['Who we are','Klinik Dr. Al Baghdadi (the clinic) runs this app to manage staff attendance, leave and pay. Contact: dr.albaghdadigroup@gmail.com or the clinic manager.'],
   ['What is recorded',['Your name, staff code, position, start date, contract hours and leave entitlements. Your IC number is on your payslips.','Each clock-in and clock-out: the time, your phone\'s location (at that moment only, never in between), the internet network you were on, and which phone and browser you used.','Leave requests and the documents you attach, such as MC slips. MC slips can contain health information.','Your payslips: salary, allowances, EPF, SOCSO and EIS. Your signature when you confirm a payslip, and any question you send about it.','If you record clinic cash: the payments you record and the receipt photos.','If you use fingerprint clock-in: only a security key from your phone. Your fingerprint or face never leaves your phone.','Your shift roster.','Your email address, if you give it for sign-in codes, and your phone\'s notification settings, if you turn notifications on.','A log of actions in the app (log-ins, requests, approvals).']],
   ['Why','To record attendance and working hours, work out pay and leave, approve leave, check that clock-ins are made at the clinic by the right person, and keep the records the law requires.'],
   ['Who can see it','You see your own records. The clinic manager sees everyone\'s. Your data isn\'t sold or shared with anyone else, except where the law requires it (for example LHDN, EPF, SOCSO or the Labour Department).'],
   ['Where it\'s kept','On the Cloudflare servers and file storage that run this app, and in a nightly backup emailed to the clinic\'s Gmail account.'],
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

