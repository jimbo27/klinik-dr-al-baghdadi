import { EmailMessage } from "cloudflare:email";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// dist/assets.js
var VERSION = "20261218150937";
var ASSETS = { "index.html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"app-version\" content=\"20261218150937\"/><meta name=\"theme-color\" content=\"#0d6b63\"/><meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/><meta name=\"mobile-web-app-capable\" content=\"yes\"/><meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\"/><meta name=\"apple-mobile-web-app-title\" content=\"Staff Klinik\"/><title>Staff \u00b7 Klinik Dr. Al Baghdadi</title><link rel=\"manifest\" href=\"/manifest.webmanifest\"/><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"apple-touch-icon\" href=\"https://klinikalbaghdadi.com/img/apple-touch-icon.png\"/><link rel=\"stylesheet\" href=\"/app.css\"/><script src=\"/app.js\" defer></script></head><body>\n<header class=\"top\"><div class=\"in\"><a class=\"brand\" href=\"#home\"><img src=\"/icon.svg\" alt=\"\"/><span><b>Klinik Dr. Al Baghdadi</b><small id=\"brandSub\">Staff Portal</small></span></a><button class=\"ib\" id=\"bell\" type=\"button\" aria-label=\"Notifications\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4\"/></svg><span class=\"b\" id=\"bb\" hidden></span></button></div><p id=\"st\" role=\"status\"></p></header>\n<main id=\"view\"><p class=\"mu center pad\">Loading\u2026</p></main>\n<section id=\"login\" class=\"login\" hidden><div class=\"card\"><img class=\"lg\" src=\"/icon.svg\" alt=\"\"/><h1 class=\"h1\" id=\"lgT\">Staff log in</h1><p class=\"sub\" id=\"lgS\">Use your staff code and PIN.</p><form id=\"loginForm\" autocomplete=\"off\"><label class=\"lbl\" for=\"code\" id=\"lgC\">Staff code</label><input class=\"fi\" id=\"code\" type=\"text\" autocapitalize=\"characters\" spellcheck=\"false\" maxlength=\"12\" placeholder=\"S01\" required/><label class=\"lbl\" for=\"pin\">PIN</label><input class=\"fi\" id=\"pin\" type=\"password\" inputmode=\"numeric\" pattern=\"[0-9]{4,8}\" maxlength=\"8\" autocomplete=\"current-password\" required/><button class=\"btn p block\" type=\"submit\" id=\"lgB\">Log in</button><p class=\"msg\" id=\"loginMsg\" role=\"alert\"></p></form><p class=\"mu center\" id=\"lgM\">Clinic manager? <a class=\"lnk\" href=\"/admin\">Log in to admin</a></p></div><p class=\"mu center foot2\" id=\"lgF\">Secure connection \u00b7 Klinik Dr. Al Baghdadi</p></section>\n<nav class=\"nav\" id=\"nav\" aria-label=\"Main\" hidden><div class=\"in\"><a href=\"#home\" data-n=\"home\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><path d=\"M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z\"/></svg><span id=\"n1\">Home</span></a><a href=\"#requests\" data-n=\"requests\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M9 6h12M9 12h12M9 18h12M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2\"/></svg><span id=\"n2\">Requests</span></a><a href=\"#apply\" data-n=\"apply\" class=\"fab\"><i><svg class=\"ic\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></i><span id=\"n3\">Apply</span></a><a href=\"#calendar\" data-n=\"calendar\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M3 5h18v16H3zM3 10h18M8 3v4M16 3v4\"/></svg><span id=\"n4\">Calendar</span></a><button type=\"button\" data-act=\"menu\" data-n=\"menu\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg><span id=\"n5\">Menu</span></button></div></nav>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div><div class=\"sheet\" id=\"sheet\" role=\"dialog\" aria-modal=\"true\"><div class=\"bd\" data-act=\"close\"></div><div class=\"pn\" id=\"sp\"></div></div>\n</body></html>\n", "admin.html": '<!doctype html><html lang="ms"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/><meta name="robots" content="noindex, nofollow"/><meta name="app-version" content="20261218150937"/><meta name="theme-color" content="#08332f"/><title>Attendance Admin | Klinik Dr. Al Baghdadi</title><link rel="icon" href="/icon.svg" type="image/svg+xml"/><link rel="stylesheet" href="/style.css"/><script src="/admin.js" defer><\/script></head><body class="admin"><div class="adm-band" aria-hidden="true"></div><div class="adm-top"><header class="bar"><img src="/icon.svg" alt=""/><div class="t"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div><div class="adm-clock" aria-live="off"><b id="hClock">--:--</b><small id="hDate"></small></div><a class="btn ghost sm" href="/#home"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg><span class="lbl">Leave &amp; staff app</span></a><button class="btn ghost sm" id="logoutBtn" type="button" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg><span class="lbl">Log keluar</span></button></header><nav class="tabs" id="tabs" role="tablist" hidden><button role="tab" data-tab="today" aria-selected="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4"/></svg> Hari ini </button><button role="tab" data-tab="records" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Rekod </button><button role="tab" data-tab="monthly" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M7 17v-6M12 17V6M17 17v-9"/></svg> Bulanan </button><button role="tab" data-tab="staff" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/></svg> Staff </button><button role="tab" data-tab="settings" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></svg> Tetapan </button></nav></div><main class="wrap wide"><p id="boot" class="empty">Memuatkan\u2026</p><section id="authView" class="login" hidden><div class="card"><img class="logo" src="/icon.svg" alt=""/><h1 id="authTitle">Log masuk admin</h1><p class="sub" id="authSub"></p><form id="authForm"><input type="text" name="username" autocomplete="username" value="admin" hidden/><label for="pw">Kata laluan</label><input id="pw" type="password" autocomplete="current-password" required minlength="10"/><div id="pw2Wrap" hidden><label for="pw2">Ulang kata laluan</label><input id="pw2" type="password" autocomplete="new-password"/></div><button class="btn block mt16" type="submit" id="authBtn"> Log masuk </button><div id="authMsg" class="msg err" hidden></div></form><p class="login-foot"><a href="/admin/reset">Forgot password?</a></p></div><p class="login-foot">Sambungan selamat \xB7 Klinik Dr. Al Baghdadi</p></section><section id="tab-today" class="tab" hidden><div class="section-h"><div><h2 id="todayTitle">Hari ini</h2><p class="sub" id="todaySub"></p></div><div class="row"><input type="date" id="todayDay" aria-label="Tarikh"/><button class="btn line sm" id="todayRefresh" type="button"> Muat semula </button></div></div><div class="kpis"><div class="kpi k-in"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg></span><b id="kIn">0</b><span>Sedang bertugas</span><div class="meter"><i id="mIn"></i></div></div><div class="kpi k-done"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg></span><b id="kDone">0</b><span>Sudah clock out</span><div class="meter"><i id="mDone"></i></div></div><div class="kpi k-absent"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 8l4 4M21 8l-4 4"/></svg></span><b id="kAbsent">0</b><span>Belum / tidak hadir</span><div class="meter"><i id="mAbsent"></i></div></div><div class="kpi k-late"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M19 3l3 3"/></svg></span><b id="kLate">0</b><span>Lewat</span><div class="meter"><i id="mLate"></i></div></div></div><div class="card"><div class="card-h"><h3>Kehadiran staff</h3><span class="muted small" id="todayUpdated"></span></div><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th>Status</th><th>Syif</th><th>Masuk</th><th>Keluar</th><th class="num">Jam</th><th>Catatan</th></tr></thead><tbody id="todayBody"></tbody></table></div></div></section><section id="tab-records" class="tab" hidden><div class="section-h"><div><h2>Rekod clock in / out</h2><p class="sub">Semua punch, lokasi dan rekod manual.</p></div><button class="btn sm" id="addPunchBtn" type="button"> + Rekod manual </button></div><div class="card"><div class="toolbar"><div><label for="rFrom">Dari</label><input type="date" id="rFrom"/></div><div><label for="rTo">Hingga</label><input type="date" id="rTo"/></div><div class="grow"><label for="rStaff">Staff</label><select id="rStaff"><option value="">Semua staff</option></select></div><button class="btn" id="rGo" type="button">Papar</button><button class="btn line" id="rCsv" type="button"> Download CSV </button></div><div class="tbl-wrap"><table><thead><tr><th>Tarikh</th><th>Masa</th><th>Staff</th><th>Jenis</th><th class="num">Jarak</th><th class="num">GPS \xB1</th><th>Catatan</th><th></th></tr></thead><tbody id="recBody"></tbody></table></div></div></section><section id="tab-monthly" class="tab" hidden><div class="section-h"><div><h2>Ringkasan bulanan</h2><p class="sub">Jam kerja, kehadiran dan lewat setiap staff.</p></div><div class="row"><input type="month" id="mMonth" aria-label="Bulan"/><button class="btn line sm" id="mCsv" type="button"> Download CSV </button></div></div><div class="card"><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th class="num">Hari hadir</th><th class="num">Jumlah jam</th><th class="num">Purata/hari</th><th class="num">Kali lewat</th><th class="num">Minit lewat</th><th class="num">Tiada clock out</th><th class="num">Ditanda</th></tr></thead><tbody id="monBody"></tbody></table></div><p class="muted small mt10"> "Ditanda" = hari yang ada rekod manual atau clock in dari peranti lain. Semak di tab Rekod. </p></div></section><section id="tab-staff" class="tab" hidden><div class="section-h"><div><h2>Senarai staff</h2><p class="sub">Kod, PIN, syif dan telefon berdaftar.</p></div><button class="btn sm" id="addStaffBtn" type="button"> + Tambah staff </button></div><div class="card"><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th>Jawatan</th><th>Mula syif</th><th>Status</th><th>Peranti</th><th></th></tr></thead><tbody id="staffBody"></tbody></table></div><p class="muted small mt10"> Staff log masuk di <b>staff.klinikalbaghdadi.com</b> dengan kod + PIN. Telefon pertama yang digunakan untuk clock in akan didaftarkan; clock in dari telefon lain akan ditanda. </p></div></section><section id="tab-settings" class="tab" hidden><div class="section-h"><div><h2>Tetapan</h2><p class="sub">Lokasi klinik, peraturan dan keselamatan.</p></div></div><div class="grid2"><div class="card"><h2 class="h17">Lokasi &amp; peraturan</h2><form id="setForm"><label class="check"><input type="checkbox" id="sGeo"/> Wajibkan lokasi dalam radius klinik</label><div class="grid2"><div><label for="sLat">Latitud klinik</label><input id="sLat" type="text" inputmode="decimal"/></div><div><label for="sLng">Longitud klinik</label><input id="sLng" type="text" inputmode="decimal"/></div></div><button class="btn line sm mt10" type="button" id="useHere"> Guna lokasi saya sekarang (bila berada di klinik) </button><div class="grid2"><div><label for="sRad">Radius dibenarkan (m)</label><input id="sRad" type="number" min="30" max="2000"/></div><div><label for="sAcc">Had ketepatan GPS (m)</label><input id="sAcc" type="number" min="20" max="2000"/></div></div><label for="sGrace">Tempoh ihsan lewat (minit)</label><input id="sGrace" type="number" min="0" max="120"/><button class="btn mt16" type="submit"> Simpan tetapan </button><div id="setMsg" class="msg" hidden></div></form></div><div><div class="card"><h2 class="h17">Tukar kata laluan admin</h2><form id="pwForm"><input type="text" name="username" autocomplete="username" value="admin" hidden/><label for="pwCur">Kata laluan semasa</label><input id="pwCur" type="password" autocomplete="current-password"/><label for="pwNew">Kata laluan baharu (min. 10 aksara)</label><input id="pwNew" type="password" autocomplete="new-password" minlength="10"/><button class="btn mt16" type="submit">Tukar</button><div id="pwMsg" class="msg" hidden></div></form></div><div class="card"><h2 class="h17">Log audit</h2><ul class="list small" id="auditList"></ul></div></div></div></section></main><dialog id="staffDlg"><form id="staffForm" method="dialog"><h3 id="staffDlgTitle">Tambah staff</h3><label for="fName">Nama penuh</label><input id="fName" type="text" maxlength="60" required/><div class="grid2"><div><label for="fRole">Jawatan</label><input id="fRole" type="text" maxlength="40" placeholder="cth. Pembantu Klinik"/></div><div><label for="fShift">Mula syif</label><input id="fShift" type="time" value="10:00"/></div></div><div id="fNewOnly"><div class="grid2"><div><label for="fCode">Kod (kosong = auto)</label><input id="fCode" type="text" maxlength="12" placeholder="S01"/></div><div><label for="fPin">PIN awal (4\u20138 digit)</label><input id="fPin" type="text" inputmode="numeric" maxlength="8" autocomplete="off"/></div></div></div><label class="check" id="fActiveWrap"><input type="checkbox" id="fActive" checked/> Aktif</label><div id="staffMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan</button></div></form></dialog><dialog id="pinDlg"><form id="pinForm" method="dialog"><h3>Reset PIN</h3><p class="muted small" id="pinWho"></p><label for="pNew">PIN baharu (4\u20138 digit)</label><input id="pNew" type="text" inputmode="numeric" maxlength="8" autocomplete="off"/><div id="pinMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan PIN</button></div></form></dialog><dialog id="punchDlg"><form id="punchForm" method="dialog"><h3>Rekod manual</h3><p class="muted small"> Untuk staff yang terlupa clock in/out. Rekod akan ditanda "manual" dan masuk log audit. </p><label for="mpStaff">Staff</label><select id="mpStaff"></select><div class="grid2"><div><label for="mpType">Jenis</label><select id="mpType"><option value="in">Masuk (in)</option><option value="out">Keluar (out)</option></select></div><div><label for="mpDay">Tarikh</label><input id="mpDay" type="date"/></div></div><label for="mpTime">Masa</label><input id="mpTime" type="time"/><p class="muted small mt10"> Masukkan tarikh &amp; masa sebenar. Masa sebelum 5 pagi dikira untuk syif hari sebelumnya. </p><label for="mpNote">Sebab</label><input id="mpNote" type="text" maxlength="200" placeholder="cth. Lupa clock out, disahkan oleh Dr."/><div id="mpMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan</button></div></form></dialog><dialog id="voidDlg"><form id="voidForm" method="dialog"><h3>Batal rekod</h3><p class="muted small" id="voidWho"></p><label for="vNote">Sebab pembatalan</label><input id="vNote" type="text" maxlength="200"/><div id="vMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn danger" type="submit">Batalkan rekod</button></div></form></dialog></body></html>', "app.js": "(()=>{\n\"use strict\";\n/* ---------- language ---------- */\nconst LANG='en';\nconst x=(m,e)=>LANG==='en'?e:m;\nconst LOC=()=>LANG==='en'?'en-GB':'ms-MY';\nconst ERR={'Choose a leave type.':'Pilih jenis cuti.','Choose the first and last day.':'Pilih hari pertama dan terakhir.','Choose between 1 and 60 days.':'Pilih antara 1 hingga 60 hari.','Those dates fall on rest days or public holidays only.':'Tarikh itu hanya hari rehat atau cuti umum.','Those dates are too far away.':'Tarikh itu terlalu jauh.','Urgent leave is for today only.':'Cuti segera hanya untuk hari ini.','Request not found.':'Permohonan tidak dijumpai.',\"This request can't be cancelled.\":'Permohonan ini tidak boleh dibatalkan.','Attach a photo (JPG, PNG, WebP) or a PDF.':'Lampirkan gambar (JPG, PNG, WebP) atau PDF.','A request can have up to 5 documents.':'Satu permohonan boleh ada sehingga 5 dokumen.',\"The file couldn't be read.\":'Fail tidak dapat dibaca.','The file must be under 1.5 MB.':'Saiz fail mesti bawah 1.5 MB.','That request has changed. Reload and try again.':'Permohonan ini telah berubah. Muat semula dan cuba lagi.','Staff not found.':'Staff tidak dijumpai.'};\nconst EN={'Kod staff atau PIN salah.':'Wrong staff code or PIN.','Sila log masuk.':'Please log in.','Masukkan kod staff dan PIN (4\u20138 digit).':'Enter your staff code and PIN (4\u20138 digits).','Anda sudah clock in.':'You have already clocked in.','Anda belum clock in hari ini.':'You have not clocked in today.','Tunggu sebentar sebelum tekan lagi.':'Please wait a moment before pressing again.','Rekod sudah dihantar. Tunggu sebentar.':'Already recorded. Please wait a moment.','Lokasi diperlukan. Benarkan akses lokasi (GPS) untuk laman ini.':'Location is needed. Allow location (GPS) for this site.','PIN semasa salah.':'Current PIN is wrong.'};\nfunction tr(m){m=String(m||'');if(LANG==='ms'){if(ERR[m])return ERR[m];const k=m.match(/^You already have leave on (\\S+)\\.$/);if(k)return 'Anda sudah ada cuti pada '+k[1]+'.';return m}\n  if(EN[m])return EN[m];if(/^Terlalu banyak cubaan/.test(m))return 'Too many attempts. Try again later.';const d=m.match(/^Anda berada (\\d+) m dari klinik/);if(d)return `You are ${d[1]} m from the clinic. Clock in/out only works near the clinic.`;if(/^Lokasi kurang tepat/.test(m))return 'Your location is not precise enough. Turn on GPS / precise location and try again.';return m}\n\n/* ---------- constants ---------- */\nconst TYPES=[\n  {k:'annual',c:'AL',n:['Cuti tahunan','Annual leave'],cnt:'work'},\n  {k:'emergency',c:'EL',n:['Cuti kecemasan','Emergency leave'],cnt:'work',from:'annual',urg:1},\n  {k:'sick',c:'MC',n:['Cuti sakit (MC)','Medical leave (MC)'],cnt:'work',urg:1},\n  {k:'hosp',c:'H',n:['Cuti hospital','Hospitalisation leave'],cnt:'work',d:60,urg:1},\n  {k:'maternity',c:'ML',n:['Cuti bersalin','Maternity leave'],cnt:'cal',d:98},\n  {k:'paternity',c:'PL',n:['Cuti paterniti','Paternity leave'],cnt:'cal',d:7},\n  {k:'unpaid',c:'UL',n:['Cuti tanpa gaji','Unpaid leave'],cnt:'work',d:null}\n];\nconst T=Object.fromEntries(TYPES.map(t=>[t.k,t]));\nconst ENT=TYPES.filter(t=>!t.from&&t.k!=='unpaid');\nconst STL={pending:['Menunggu','Pending'],approved:['Diluluskan','Approved'],rejected:['Ditolak','Rejected'],cancelled:['Dibatalkan','Cancelled'],cancelreq:['Minta batal','Cancellation requested']};\nconst stl=s=>x(...STL[s]);\nconst I={x:'M6 6l12 12M18 6 6 18',l:'M15 18l-6-6 6-6',r:'M9 18l6-6-6-6',cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',th:'M10 14V4a2 2 0 1 1 4 0v10a4 4 0 1 1-4 0z',flt:'M4 6h16M7 12h10M10 18h4',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01',home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',plus:'M12 5v14M5 12h14',list:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',doc:'M6 3h9l4 4v14H6zM14 3v5h5',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',shd:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',ppl:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-5-6.7',set:'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',menu:'M4 6h16M4 12h16M4 18h16',clip:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',chk:'M5 12l5 5L20 7',back:'M19 12H5M11 18l-6-6 6-6',clock:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M9 2h6',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',chart:'M3 21h18M7 17v-6M12 17V6M17 17v-9',dl:'M12 3v12M7 10l5 5 5-5M5 21h14',phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',key:'M15 7a4 4 0 1 1-3.9 5H3v4h3v-2h2v2h3.1A4 4 0 0 1 15 7z'};\nconst ic=(n,s=20)=>`<svg class=\"ic\" width=\"${s}\" height=\"${s}\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"${I[n]}\"/></svg>`;\nconst $=id=>document.getElementById(id);\nconst esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst pad=n=>String(n).padStart(2,'0');\nconst ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());\nconst okd=s=>/^\\d{4}-\\d{2}-\\d{2}$/.test(s||'');\nconst pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};\nconst add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};\nlet SKEW=0;\nconst myNow=()=>new Date(Date.now()+SKEW+8*36e5+new Date().getTimezoneOffset()*6e4);\nlet TODAY=ymd(myNow()),YEAR=+TODAY.slice(0,4);\nconst fdw=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';\nconst fdl=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';\nconst fdy=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'}):'';\nconst fd=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short'}):'';\nconst fm=(y,m)=>new Date(y,m,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'});\nconst fts=ts=>ts?fdy(ymd(new Date(ts))):'';\nconst hm=ts=>ts?new Date(ts).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'}):'';\nconst nf=n=>String(Math.round(n*2)/2);\nconst dl=n=>nf(n)+' '+x('hari',n==1?'day':'days');\nconst hrs=ms=>{const m=Math.round(ms/6e4);return Math.floor(m/60)+x('j ','h ')+pad(m%60)+'m'};\nconst chip=k=>{const t=T[k]||T.annual;return `<span class=\"chip t-${t.k}\">${t.c}</span>`};\nconst offChip=()=>`<span class=\"chip t-off\">${x('CUTI','OFF')}</span>`;\nconst tn=k=>x(...(T[k]||T.annual).n);\nconst tc=s=>String(s||'').trim().split(/\\s+/).map(w=>w&&w===w.toLowerCase()?w[0].toUpperCase()+w.slice(1):w).join(' ');\n\n/* ---------- state ---------- */\nconst S={me:null,admin:false,cfg:{approver:'',workdays:[1,2,3,4,5],holidays:[],defaults:{}},staff:[],profile:{join:'',ent:{},adj:{}},myReq:[],docs:[],team:[],all:[],profiles:{},adocs:[],att:null,today:null,view:'home',loaded:false};\nconst blankW=()=>({step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''});\nlet W=blankW(),FILES=[];\nlet C={view:'month',cur:TODAY.slice(0,8)+'01',sel:TODAY,who:'all'};\nlet F={sort:'new',types:[],sts:[],year:''};\nlet HOL=null,REP={month:TODAY.slice(0,7),data:null,busy:false};\nlet PUNCH={busy:false,arm:0,msg:'',ok:false};\nlet INSTALL=null;\n\n/* ---------- api ---------- */\nfunction call(url,body){\n  const o={method:body?'POST':'GET',credentials:'same-origin',headers:{'X-Req':'1','X-Lang':LANG}};\n  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}\n  return fetch(url,o).then(r=>r.json().catch(()=>({})).then(j=>{if(j&&j.error)j.error=tr(j.error);return Object.assign(j,{_status:r.status})}));\n}\nconst api=(p,b)=>call('/api/leave/'+p,b);\nconst adm=(p,b)=>call('/api/admin/leave/'+p,b);\n\n/* ---------- maths ---------- */\nconst hols=()=>new Map((S.cfg.holidays||[]).filter(h=>okd(h.date)).map(h=>[h.date,h.name||x('Cuti umum','Public holiday')]));\nconst isWork=s=>(S.cfg.workdays||[1,2,3,4,5]).includes(pd(s).getDay())&&!hols().has(s);\nconst datesOf=r=>(r.dates||[]).filter(okd);\nconst covers=(r,s)=>datesOf(r).includes(s);\nfunction countDays(r,pre){\n  const t=T[r.type]||T.annual;\n  let ds=datesOf(r);if(pre)ds=ds.filter(d=>d.startsWith(pre));\n  const n=t.cnt==='cal'?ds.length:ds.filter(isWork).length;\n  return r.half&&n?0.5:n;\n}\nconst status=r=>r.status==='approved'&&r.cancel_req?'cancelreq':(r.status||'pending');\nconst live=s=>s==='approved'||s==='cancelreq';\nconst profOf=id=>(id===S.me&&!S.admin?S.profile:S.profiles[id]||(id===S.me?S.profile:null))||{join:'',ent:{},adj:{}};\nconst svc=j=>okd(j)?(Date.now()-pd(j))/31557600000:0;\nfunction autoEnt(join,k){const y=svc(join);if(k==='annual')return y>=5?16:y>=2?12:8;if(k==='sick')return y>=5?22:y>=2?18:14;return T[k].d??null}\nfunction ent(id,k){\n  const p=profOf(id),o=p.ent&&p.ent[k];\n  if(o!==undefined&&o!==null&&o!=='')return +o;\n  const df=S.cfg.defaults&&S.cfg.defaults[k];\n  let e=(df!==undefined&&df!==null&&df!=='')?+df:autoEnt(p.join,k);\n  if(k==='annual'&&e!=null&&okd(p.join)&&+p.join.slice(0,4)===YEAR)e=Math.floor(e*(12-pd(p.join).getMonth())/12*2)/2;\n  return e;\n}\nconst adj=(id,k)=>+((profOf(id).adj||{})[k]||0);\nconst reqsOf=id=>id===S.me&&!S.admin?S.myReq:S.all.filter(r=>r.staff_id===id);\nfunction usage(reqs,pre){\n  const u={};TYPES.forEach(t=>u[t.k]={used:0,pend:0});pre=pre||String(YEAR);\n  for(const r of reqs||[]){if(!u[r.type])continue;const s=status(r),n=countDays(r,pre);if(live(s))u[r.type].used+=n;else if(s==='pending')u[r.type].pend+=n}\n  return u;\n}\nfunction avail(id,u,k){\n  if(k==='emergency')k='annual';\n  const e=ent(id,k);if(e==null)return null;\n  let used=u[k].used;if(k==='annual')used+=u.emergency.used;\n  return e+adj(id,k)-used;\n}\nfunction backAt(r){let s=add(datesOf(r).slice(-1)[0]||TODAY,1);for(let i=0;i<30&&!isWork(s);i++)s=add(s,1);return s}\nfunction sumDates(ds){\n  ds=[...ds].sort();if(!ds.length)return '';\n  if(ds.length===1)return fdw(ds[0]);\n  const runs=[];let a=ds[0],b=ds[0];\n  for(const d of ds.slice(1)){let n=add(b,1);while(n<d&&!isWork(n))n=add(n,1);if(n===d)b=d;else{runs.push([a,b]);a=b=d}}\n  runs.push([a,b]);\n  return runs.map(([a,b])=>a===b?fdy(a):fd(a)+' \u2013 '+fdy(b)).join(', ');\n}\nconst rRange=r=>{const d=datesOf(r);return T[r.type]&&T[r.type].cnt==='cal'&&d.length?fd(d[0])+' \u2013 '+fdy(d[d.length-1]):sumDates(d)};\nconst nm=id=>{const s=S.staff.find(v=>v.id===id);return s?tc(s.name):(id===S.me?x('Anda','You'):x('Staff','Staff member'))};\nconst first=s=>{const w=String(s).split(' ');return /^dr\\.?$/i.test(w[0])&&w[1]?w[0]+' '+w[1]:w[0]};\nconst approver=()=>S.cfg.approver||x('Pengurus klinik','The clinic manager');\nconst myDocs=id=>S.docs.filter(d=>d.req_id===id);\nconst docUrl=d=>(S.admin&&d.staff_id!==undefined&&d.staff_id!==S.me?'/api/admin/leave/doc/':'/api/leave/doc/')+encodeURIComponent(d.id);\nconst docRow=d=>`<div class=\"fil\">${ic('doc',18)}<a href=\"${docUrl(d)}\" target=\"_blank\" rel=\"noopener\">${esc(d.name||x('Dokumen','Document'))}</a><span class=\"mu\">${esc(fts(d.created_at))}</span></div>`;\nconst half=h=>h==='am'?x('pagi','morning'):x('petang','afternoon');\nfunction greet(){const h=myNow().getHours();return LANG==='en'?(h<12?'Good morning':h<18?'Good afternoon':'Good evening'):(h<12?'Selamat pagi':h<14?'Selamat tengah hari':h<19?'Selamat petang':'Selamat malam')}\n\n/* ---------- home ---------- */\nfunction clockCard(){\n  const a=S.att;if(!a)return `<div class=\"card clockc\"><p class=\"mu\">${x('Memuatkan kehadiran\u2026','Loading attendance\u2026')}</p></div>`;\n  const on=a.status==='in',done=!on&&a.today.length;\n  const dayMs=a.today_ms+(on?Math.max(0,Date.now()+SKEW-a.since):0);\n  return `<div class=\"card clockc\"><div class=\"when\" id=\"clk\">${esc(clockText())}</div><div class=\"date\">${esc(fdl(TODAY))}</div>\n<div class=\"state${on?' in':done?' done':''}\"><i></i>${on?x('Bertugas sejak ','On duty since ')+esc(hm(a.since)):done?x('Selesai bertugas ','Finished at ')+esc(hm(a.since)):x('Belum clock in hari ini','Not clocked in yet today')}</div>\n<button class=\"punch${on?' out':''}${PUNCH.arm?' arm':''}\" data-act=\"punch\" type=\"button\" ${PUNCH.busy?'disabled':''}><span>${ic(on?'out':'clock',30)}<b>${on?'CLOCK OUT':'CLOCK IN'}</b><small>${PUNCH.busy?x('Menghantar\u2026','Sending\u2026'):PUNCH.arm?x('Tekan sekali lagi untuk sahkan','Tap again to confirm'):on?x('Tekan bila balik / rehat','Tap when leaving'):x('Tekan bila sampai','Tap when you arrive')}</small></span></button>\n${a.geofence?`<p class=\"hint\">${ic('info',14)} ${x('Hidupkan lokasi (GPS). Mesti dalam '+esc(a.radius)+' m dari klinik.','Turn on location (GPS). You must be within '+esc(a.radius)+' m of the clinic.')}</p>`:''}\n<p class=\"${PUNCH.ok?'okmsg':'msg'}\" role=\"status\">${esc(PUNCH.msg)}</p>\n${a.today.length?`<div class=\"punches\">${a.today.map(p=>`<span class=\"${p.voided?'v':''} ${p.type}\">${p.type==='in'?'\u2193 '+x('Masuk','In'):'\u2191 '+x('Keluar','Out')} ${esc(hm(p.ts))}${p.manual?' \u00b7 manual':''}</span>`).join('')}</div>`:''}\n<div class=\"stats\"><div><b>${esc(hrs(dayMs))}</b><span>${x('Jam hari ini','Hours today')}</span></div><div><b>${esc(a.month.days)}</b><span>${x('Hadir bulan ini','Days this month')}</span></div><div class=\"${a.month.lates?'lt':''}\"><b>${esc(a.month.lates)}</b><span>${x('Lewat bulan ini','Late this month')}</span></div></div>\n<p class=\"hint\">${x('Mula syif ','Shift starts ')}${esc(a.shift_start)}</p></div>`;\n}\nconst clockText=()=>{const d=myNow();return pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};\nfunction installCard(){\n  if(isStandalone())return '';\n  try{if(localStorage.getItem('noInstall'))return ''}catch(e){}\n  if(!INSTALL&&!isIOS())return '';\n  return `<div class=\"card install\">${ic('phone',26)}<div class=\"t\"><b>${x('Pasang di telefon','Install on your phone')}</b>${x('Buka terus dari skrin utama, macam app biasa.','Open it straight from your home screen, like a normal app.')}</div><button class=\"btn p\" data-act=\"install\">${x('Pasang','Install')}</button><button class=\"ib\" data-act=\"noinstall\" aria-label=\"${x('Tutup','Dismiss')}\">${ic('x',18)}</button></div>`;\n}\nfunction vHome(){\n  const me=S.staff.find(s=>s.id===S.me)||{};\n  let h=`<section class=\"hero\"><p class=\"hd\">${esc(fdl(TODAY))}</p><h1>${esc(greet())},<br>${esc(S.me?first(nm(S.me)):x('Pengurus','Manager'))}</h1><p class=\"hs\">${S.me?esc(me.role||'Staff')+' \u00b7 '+esc(S.code||''):x('Pengurus klinik','Clinic manager')}</p></section>`;\n  if(S.me){\n    h+=`<div class=\"lift\">${clockCard()}</div>`;\n    h+=`<div class=\"tiles\"><a href=\"#apply\" class=\"tl t1\"><i>${ic('plus',22)}</i>${x('Mohon cuti','Apply leave')}</a><a href=\"#urgent\" class=\"tl t2\"><i>${ic('th',22)}</i>${x('Cuti segera','Urgent leave')}</a><a href=\"#requests\" class=\"tl t3\"><i>${ic('list',22)}</i>${x('Permohonan','My requests')}</a><a href=\"#calendar\" class=\"tl t4\"><i>${ic('cal',22)}</i>${x('Kalendar','Calendar')}</a></div>`;\n    h+=nextLeave();\n  }\n  h+=installCard();\n  if(S.admin)h+=mgrBlock();\n  if(S.me){\n    h+=`<div class=\"sec\"><h2 class=\"h2\">${x('Baki cuti saya ','My leave balance ')}${YEAR}</h2><a class=\"lnk\" href=\"#me\">${x('Butiran','Details')}</a></div><div class=\"bals\">${balCards()}</div>`;\n  }\n  return h+holCard();\n}\nfunction nextLeave(){\n  const up=S.myReq.filter(r=>{const s=status(r);return (live(s)||s==='pending')&&(datesOf(r).slice(-1)[0]||'')>=TODAY}).sort((a,b)=>(datesOf(a)[0]||'').localeCompare(datesOf(b)[0]||''));\n  if(!up.length)return '';\n  const r=up[0],s=status(r),d0=datesOf(r)[0],days=Math.round((pd(d0)-pd(TODAY))/864e5);\n  const when=d0<=TODAY?x('Sedang bercuti','On leave now'):days===1?x('Esok','Tomorrow'):x('Dalam '+days+' hari','In '+days+' days');\n  return `<button class=\"card nextl\" data-act=\"req\" data-id=\"${esc(r.id)}\">${chip(r.type)}<span class=\"t\"><small>${x('Cuti seterusnya','Your next leave')} \u00b7 ${esc(when)}</small><b>${esc(tn(r.type))}</b><span class=\"mu\">${esc(rRange(r))} \u00b7 ${esc(dl(countDays(r)))}</span></span><span class=\"st ${s}\">${stl(s)}</span></button>`;\n}\nfunction balCards(){\n  const u=usage(S.myReq);\n  const ring=(pct,k)=>`<svg class=\"ring\" viewBox=\"0 0 36 36\" aria-hidden=\"true\"><circle class=\"rb\" cx=\"18\" cy=\"18\" r=\"15.9\"/><circle class=\"rf t-${k}s\" cx=\"18\" cy=\"18\" r=\"15.9\" stroke-dasharray=\"${Math.max(0,Math.min(100,pct)).toFixed(1)} 100\" transform=\"rotate(-90 18 18)\"/></svg>`;\n  return TYPES.filter(t=>!t.from).map(t=>{\n    const x1=u[t.k];\n    if(t.k==='unpaid'){if(!x1.used&&!x1.pend)return '';return `<div class=\"card bal\"><div class=\"rw\">${ring(0,t.k)}<b class=\"num\">${esc(nf(x1.used))}</b></div><div class=\"bn\">${esc(tn(t.k))}</div><div class=\"mu\">${x('hari diambil','days taken')}</div></div>`}\n    if((t.k==='maternity'||t.k==='paternity'||t.k==='hosp')&&!x1.used&&!x1.pend)return '';\n    const e=ent(S.me,t.k)+(t.k==='annual'?adj(S.me,'annual'):0),a=avail(S.me,u,t.k);\n    const pend=t.k==='annual'?x1.pend+u.emergency.pend:x1.pend;\n    return `<div class=\"card bal\"><div class=\"rw\">${ring(e?a/e*100:0,t.k)}<b class=\"num\">${esc(nf(a))}</b></div><div class=\"bn\">${chip(t.k)} ${esc(tn(t.k))}</div><div class=\"mu\">${x('baki daripada ','left of ')}${esc(nf(e))}${pend?'<br><span class=\"pd\">'+esc(nf(pend))+x(' menunggu',' pending')+'</span>':''}</div></div>`;\n  }).join('');\n}\nfunction holCard(){\n  const hs=[...hols()].filter(([d])=>d>=TODAY).sort().slice(0,5);\n  return `<div class=\"sec\"><h2 class=\"h2\">${x('Cuti umum akan datang','Upcoming public holidays')}</h2></div><div class=\"card\">${hs.length?hs.map(([d,n])=>`<div class=\"hol\"><b>${esc(n)}</b><span>${esc(fdw(d))}</span></div>`).join(''):`<p class=\"empty\">${x('Belum ada cuti umum ditambah.','No holidays added yet.')}${S.admin?' <a class=\"lnk\" href=\"#settings\">'+x('Tambah','Add')+'</a>':''}</p>`}</div>`;\n}\nfunction mgrBlock(){\n  const p=pendList();PEND=p;\n  const t=S.today;\n  let h=`<div class=\"sec\"><h2 class=\"h2\">${x('Kehadiran hari ini','Attendance today')}</h2><a class=\"lnk\" href=\"/admin\">${x('Buka admin','Open admin')}</a></div>`;\n  h+=t?`<div class=\"card\"><div class=\"kpis\"><div><b>${t.in}</b><span>${x('Bertugas','On duty')}</span></div><div><b>${t.out}</b><span>${x('Sudah keluar','Clocked out')}</span></div><div><b>${t.absent}</b><span>${x('Belum hadir','Not in')}</span></div><div><b>${t.late}</b><span>${x('Lewat','Late')}</span></div></div></div>`:`<div class=\"card\"><p class=\"empty\">${x('Memuatkan\u2026','Loading\u2026')}</p></div>`;\n  h+=`<div class=\"sec\"><h2 class=\"h2\">${x('Menunggu kelulusan','Waiting for approval')}${p.length?' ('+p.length+')':''}</h2><a class=\"lnk\" href=\"#approvals\">${x('Lihat semua','See all')}</a></div><div class=\"card\">`;\n  h+=p.length?p.slice(0,5).map((r,i)=>{const s=status(r),n=countDays(r);return `<div class=\"qa\">${chip(r.type)}<div class=\"t\"><b>${esc(nm(r.staff_id))}${r.urgent?' \u00b7 <span class=\"warn\">'+x('Segera','Urgent')+'</span>':''}</b><span class=\"mu\">${s==='cancelreq'?x('Minta batal: ','Wants to cancel: '):''}${esc(tn(r.type))} \u00b7 ${esc(rRange(r))} \u00b7 ${esc(dl(n))}</span>${r.reason?`<div class=\"mu\">\u201c${esc(r.reason)}\u201d</div>`:''}<div class=\"act\">${s==='cancelreq'?`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_ok\">${x('Batalkan cuti','Cancel leave')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_no\">${x('Kekalkan','Keep')}</button>`:`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"approved\">${x('Lulus','Approve')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"rejected\">${x('Tolak','Reject')}</button>`}</div></div></div>`}).join(''):`<p class=\"empty\">${x('Tiada permohonan menunggu.','Nothing waiting.')}</p>`;\n  h+=`</div><div class=\"quick\"><a href=\"#report\">${ic('chart')}${x('Laporan bulanan','Monthly report')}</a><a href=\"#staff\">${ic('ppl')}${x('Cuti staff','Staff leave')}</a><a href=\"#calendar\">${ic('cal')}${x('Kalendar','Calendar')}</a></div>`;\n  return h;\n}\n\n/* ---------- requests ---------- */\nfunction myList(){\n  let l=S.myReq.map(r=>({r,s:status(r)}));\n  if(F.types.length)l=l.filter(v=>F.types.includes(v.r.type));\n  if(F.sts.length)l=l.filter(v=>F.sts.includes(v.s));\n  if(F.year)l=l.filter(v=>datesOf(v.r).some(d=>d.startsWith(F.year)));\n  const k=v=>datesOf(v.r)[0]||'';\n  l.sort(F.sort==='old'?(a,b)=>k(a).localeCompare(k(b)):F.sort==='sent'?(a,b)=>b.r.created_at-a.r.created_at:(a,b)=>k(b).localeCompare(k(a)));\n  return l;\n}\nconst needStaff=t=>`<h1 class=\"h1\">${t}</h1><div class=\"card mt16\"><p class=\"empty\">${x('Log masuk dengan kod staff dan PIN untuk lihat ini.','Log in with your staff code and PIN to see this.')} <button class=\"lnk\" data-act=\"showlogin\">${x('Log masuk staff','Staff log in')}</button></p></div>`;\nfunction vRequests(){\n  if(!S.me)return needStaff(x('Permohonan saya','My requests'));\n  const l=myList(),nF=F.types.length+F.sts.length+(F.year?1:0)+(F.sort!=='new'?1:0);\n  return `<h1 class=\"h1\">${x('Permohonan saya','My requests')}</h1><p class=\"sub\">${x('Permohonan cuti ','Leave requests in ')}${YEAR}: ${S.myReq.filter(r=>datesOf(r).some(d=>d.startsWith(String(YEAR)))).length}</p>\n<div class=\"btns\"><button class=\"btn\" data-act=\"filter\">${ic('flt',18)}${x('Tapis','Filter')}${nF?` (${nF})`:''}</button><a class=\"btn p\" href=\"#apply\">${ic('plus',18)}${x('Mohon cuti','Apply for leave')}</a></div>\n${l.length?l.map(({r,s})=>`<button class=\"rq s-${s}\" data-act=\"req\" data-id=\"${esc(r.id)}\">${chip(r.type)}<span class=\"t\"><b>${esc(tn(r.type))}${r.urgent?' \u00b7 '+x('segera','urgent'):''}</b><span class=\"mu\">${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''} \u00b7 ${esc(dl(countDays(r)))}</span></span><span class=\"st ${s}\">${stl(s)}</span></button>`).join(''):`<div class=\"card emp\"><i>${ic('list',28)}</i><b>${S.myReq.length?x('Tiada yang sepadan','Nothing matches'):x('Belum ada permohonan','No requests yet')}</b><p class=\"mu\">${S.myReq.length?x('Cuba tukar tapisan.','Try changing the filter.'):x('Tekan butang + untuk mohon cuti pertama anda.','Tap the + button to apply for your first leave.')}</p></div>`}`;\n}\nfunction filterSheet(){\n  const yrs=[...new Set(S.myReq.flatMap(r=>datesOf(r).map(d=>d.slice(0,4))))].sort().reverse();\n  openSheet(`<div class=\"sh\"><h2>${x('Tapis','Filter')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<label class=\"lbl f\" for=\"fs\">${x('Susun ikut','Sort by')}</label><select class=\"fi\" id=\"fs\"><option value=\"new\">${x('Tarikh cuti, terbaru dahulu','Leave dates, newest first')}</option><option value=\"old\">${x('Tarikh cuti, terlama dahulu','Leave dates, oldest first')}</option><option value=\"sent\">${x('Baru dihantar','Recently sent')}</option></select>\n<p class=\"lbl\">${x('Jenis cuti','Leave type')}</p>${TYPES.map(t=>`<label class=\"cb\"><input type=\"checkbox\" name=\"ft\" value=\"${t.k}\" ${F.types.includes(t.k)?'checked':''}>${chip(t.k)} ${esc(tn(t.k))}</label>`).join('')}\n<p class=\"lbl\">Status</p>${Object.keys(STL).map(k=>`<label class=\"cb\"><input type=\"checkbox\" name=\"fst\" value=\"${k}\" ${F.sts.includes(k)?'checked':''}>${stl(k)}</label>`).join('')}\n<label class=\"lbl\" for=\"fy\">${x('Tahun','Year')}</label><select class=\"fi\" id=\"fy\"><option value=\"\">${x('Semua tahun','All years')}</option>${yrs.map(y=>`<option ${F.year===y?'selected':''}>${y}</option>`).join('')}</select>\n<div class=\"btns end\"><button class=\"btn d\" data-act=\"freset\">${x('Set semula','Reset')}</button><button class=\"btn p\" data-act=\"fshow\">${x('Papar','Show')}</button></div>`);\n  $('fs').value=F.sort;\n}\nfunction reqSheet(id){\n  const r=S.myReq.find(v=>v.id===id);if(!r)return;\n  const s=status(r),future=(datesOf(r).slice(-1)[0]||'')>=TODAY,ds=myDocs(r.id);\n  openSheet(`<div class=\"sh\"><h2 class=\"ttl\">${chip(r.type)}${esc(tn(r.type))}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<span class=\"st ${s}\">${stl(s)}</span>${r.urgent?' <span class=\"st cancelled\">'+x('Segera','Urgent')+'</span>':''}\n<div class=\"chk\"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(countDays(r)))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${r.note?`<dt>${x('Nota pengurus','Manager\\'s note')}</dt><dd>${esc(r.note)}</dd>`:''}</dl></div>\n<p class=\"lbl\">${x('Dokumen','Documents')}</p><div class=\"files\">${ds.map(docRow).join('')||'<p class=\"empty\">'+x('Tiada dokumen.','No documents.')+'</p>'}</div>\n${ds.length<5&&s!=='cancelled'?`<label class=\"up\">${ic('clip',18)}${x('Tambah gambar atau PDF','Add a photo or PDF')}<input type=\"file\" accept=\"image/*,application/pdf\" data-file=\"req\" data-id=\"${esc(r.id)}\"></label>`:''}\n<p class=\"msg\" id=\"rmsg\" role=\"status\"></p>\n<div class=\"btns mb0\">${s==='pending'?`<button class=\"btn\" data-act=\"rcancel\" data-id=\"${esc(r.id)}\">${x('Batalkan permohonan','Cancel this request')}</button>`:''}${s==='approved'&&future?`<button class=\"btn\" data-act=\"rcancel\" data-id=\"${esc(r.id)}\">${x('Minta batal cuti ini','Ask to cancel this leave')}</button>`:''}</div>`);\n}\n\n/* ---------- apply wizard ---------- */\nfunction availTxt(k){if(!S.me)return '';const a=avail(S.me,usage(S.myReq),k);return a==null?x('Tiada had','No limit'):dl(a)+x(' baki',' available')}\nconst foot=(l,r)=>`<div class=\"wf\"><div class=\"in\"><span>${l}</span>${r}</div></div>`;\nfunction monthCells(y,m,cell){const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();let h='';for(let i=0;i<off;i++)h+='<div class=\"c0\"></div>';for(let d=1;d<=dim;d++)h+=cell(y+'-'+pad(m+1)+'-'+pad(d));return h}\nconst DH=()=>LANG==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:['Is','Se','Ra','Kh','Ju','Sa','Ah'];\nconst activeMine=()=>S.myReq.filter(r=>r.status==='pending'||r.status==='approved');\nfunction vApply(){\n  if(!S.me)return needStaff(x('Mohon cuti','Apply for leave'));\n  const steps=[x('Jenis cuti','Leave type'),x('Tarikh','Dates'),x('Butiran & semak','Details & review')];\n  let h=`<div class=\"sh\"><h1 class=\"h1\">${x('Mohon cuti','Apply for leave')}</h1><button class=\"x g\" data-act=\"wclose\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<div class=\"steps\">${steps.map((s,i)=>`<div class=\"${i<W.step?'on':''}\">${i+1}. ${s}</div>`).join('')}</div>`;\n  if(W.step===1){\n    h+=`<h2 class=\"h2 mt8\">${x('Jenis cuti apa?','What kind of leave?')}</h2><div class=\"tgrid\" role=\"radiogroup\">`+TYPES.map(t=>`<button class=\"tcard${W.type===t.k?' on':''}\" role=\"radio\" aria-checked=\"${W.type===t.k}\" data-act=\"wtype\" data-k=\"${t.k}\">${chip(t.k)}<b>${esc(tn(t.k))}</b><span>${esc(availTxt(t.k))}</span></button>`).join('')+'</div>';\n    h+=foot('',`<button class=\"btn p\" data-act=\"wnext\" ${W.type?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);\n  }else if(W.step===2){\n    const t=T[W.type],cal=t.cnt==='cal';\n    const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');\n    const [y,mo]=m.split('-').map(Number);\n    const busy=teamEntries().filter(e=>e.staff_id!==S.me);\n    const mineD=new Set(activeMine().flatMap(datesOf));\n    const hl=hols();\n    h+=`<h2 class=\"h2 mt8\">${x('Bila?','When?')}</h2><p class=\"ttl n\">${chip(W.type)}${esc(tn(W.type))} <button class=\"lnk\" data-act=\"wstep\" data-s=\"1\">${x('Tukar','Change')}</button></p>\n<p class=\"mu\">${cal?x(`Tekan hari pertama. ${t.d||''} hari berturut-turut akan diisi; tekan hari lain untuk tukar hari terakhir.`,`Tap the first day. ${t.d||''} days in a row are filled in; tap another day to change the last day.`):x('Tekan tarikh untuk tambah atau buang. Titik kuning: ada staff lain bercuti.','Tap a date to add or remove it. A yellow dot means someone else is off.')}</p>\n<div class=\"card pick\" data-swipe=\"pick\"><div class=\"ctb\"><button class=\"ib\" data-act=\"wm\" data-d=\"-1\" aria-label=\"${x('Bulan lepas','Previous month')}\">${ic('l')}</button><h2>${esc(fm(y,mo-1))}</h2><button class=\"ib\" data-act=\"wm\" data-d=\"1\" aria-label=\"${x('Bulan depan','Next month')}\">${ic('r')}</button></div>\n<div class=\"gr swp${SL()}\">${DH().map(d=>`<div class=\"dh\">${d}</div>`).join('')}${monthCells(y,mo-1,s=>{\n      const rest=!isWork(s),cls=['dc',hl.has(s)?'hol':rest?'rest':'',W.dates.includes(s)?'on':'',s===TODAY?'today':''].join(' ');\n      return `<button class=\"${cls}\" data-act=\"wday\" data-d=\"${s}\" aria-pressed=\"${W.dates.includes(s)}\" aria-label=\"${esc(fdw(s))}${hl.has(s)?', '+esc(hl.get(s)):rest?', '+x('hari rehat','rest day'):''}\"><span class=\"n\">${+s.slice(8)}</span>${busy.some(e=>covers(e,s))||mineD.has(s)?'<i class=\"dot\"></i>':''}</button>`;\n    })}</div></div><p class=\"mu\" role=\"status\">${esc(W.msg||'')}</p>`;\n    if(W.dates.length===1&&!cal&&isWork(W.dates[0]))h+=`<div class=\"seg\" role=\"group\">${[['',x('Sehari penuh','Full day')],['am',x('Pagi','Morning')],['pm',x('Petang','Afternoon')]].map(([v,l])=>`<button data-act=\"whalf\" data-v=\"${v}\" aria-pressed=\"${W.half===v}\">${l}</button>`).join('')}</div>`;\n    const r={type:W.type,dates:W.dates,half:W.half};\n    if(W.dates.length)h+=`<div class=\"note\">${ic('info',18)}<span>${esc(dl(countDays(r)))} ${x('dipilih','selected')}: ${esc(cal?rRange(r):sumDates(W.dates))}</span></div>`;\n    h+=foot(`<button class=\"btn d\" data-act=\"wstep\" data-s=\"1\">${x('Kembali','Back')}</button>`,`<button class=\"btn p\" data-act=\"wnext\" ${countDays(r)?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);\n  }else if(W.step===3){\n    const r={type:W.type,dates:W.dates,half:W.half};\n    const a=avail(S.me,usage(S.myReq),W.type),n=countDays(r),k=T[W.type].from||W.type;\n    const others=S.staff.filter(p=>p.id!==S.me);\n    const clash=activeMine().find(v=>datesOf(v).some(d=>W.dates.includes(d)));\n    h+=`<label class=\"lbl f\" for=\"w_reason\">${x('Sebab','Reason')} <small>(${x('pilihan','optional')})</small></label><textarea class=\"fi\" id=\"w_reason\" data-w=\"reason\" maxlength=\"500\" placeholder=\"${x('cth. Majlis keluarga di Melaka','e.g. Family wedding in Melaka')}\">${esc(W.reason)}</textarea>\n<label class=\"lbl\" for=\"w_si\">${x('Pengganti','Stand-in')} <small>(${x('pilihan','optional')})</small></label><select class=\"fi\" id=\"w_si\" data-w=\"standin\"><option value=\"\">${x('Tiada pengganti','No stand-in')}</option>${others.map(p=>`<option value=\"${p.id}\" ${String(W.standin)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>\n<label class=\"lbl\" for=\"w_ct\">${x('No. telefon semasa cuti','Contact number while away')} <small>(${x('pilihan','optional')})</small></label><input class=\"fi\" id=\"w_ct\" data-w=\"contact\" type=\"tel\" inputmode=\"tel\" maxlength=\"30\" value=\"${esc(W.contact)}\" placeholder=\"012-345 6789\">\n<p class=\"lbl\">${x('Dokumen sokongan','Supporting document')} <small>(${x('pilihan, cth. slip MC','optional, e.g. MC slip')})</small></p>\n<label class=\"up\">${ic('clip',18)}${x('Lampir gambar atau PDF','Attach a photo or PDF')}<input type=\"file\" accept=\"image/*,application/pdf\" multiple data-file=\"w\"></label><div class=\"files\">${FILES.map((f,i)=>`<div class=\"fil\">${ic('doc',18)}${esc(f.name)}<button class=\"lnk\" data-act=\"wrmf\" data-i=\"${i}\">${x('Buang','Remove')}</button></div>`).join('')}</div>\n<div class=\"chk\"><h3>${x('Semak sebelum hantar','Check before sending')}</h3><dl><dt>${x('Cuti','Leave')}</dt><dd>${esc(tn(W.type))}</dd><dt>${x('Tarikh','Dates')}</dt><dd>${esc(T[W.type].cnt==='cal'?rRange(r):sumDates(W.dates))}${W.half?` (${half(W.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd><dt>${x('Pelulus','Approver')}</dt><dd>${esc(approver())}</dd></dl></div>\n${a!=null?`<div class=\"note\">${ic('info',18)}<span${a-n<0?' class=\"warn\"':''}>${x('Baki '+T[k].c+' selepas permohonan ini: ',T[k].c+' balance after this request: ')}${esc(dl(a-n))}.${a-n<0?x(' Melebihi baki anda.',' That is more than you have.'):''}</span></div>`:''}\n${clash?`<div class=\"note warn\">${ic('info',18)}${x('Anda sudah ada cuti pada ','You already have leave on ')}${esc(rRange(clash))}.</div>`:''}\n<p class=\"msg\" role=\"status\">${esc(W.msg||'')}</p>`;\n    h+=foot(`<button class=\"btn d\" data-act=\"wstep\" data-s=\"2\">${x('Kembali','Back')}</button>`,`<button class=\"btn p\" data-act=\"wsend\">${x('Hantar untuk kelulusan','Send for approval')}</button>`);\n  }else{\n    h+=`<div class=\"card done\"><div class=\"ok\">${ic('chk',22)}</div><h2>${x('Permohonan dihantar','Request sent')}</h2><p class=\"mu\">${esc(approver())} ${x('boleh lihat sekarang. Jawapan akan muncul di Permohonan saya.','can see it now. The answer will show under My requests.')}${W.msg?' '+esc(W.msg):''}</p><div class=\"btns mid\"><a class=\"btn p\" href=\"#requests\">${x('Permohonan saya','My requests')}</a><button class=\"btn\" data-act=\"wnew\">${x('Mohon lagi','Apply again')}</button></div></div>`;\n  }\n  return h;\n}\nfunction wDay(s){\n  const t=T[W.type];W.msg='';\n  if(t.cnt==='cal'){\n    if(!W.dates.length||W._end){const n=t.d||1;W.dates=[];for(let i=0;i<n;i++)W.dates.push(add(s,i));W._end=false;W.msg=n>1?x(`${n} hari diisi dari ${fd(s)}. Tekan hari lain untuk tukar hari terakhir.`,`Filled ${n} days from ${fd(s)}. Tap another day to change the last day.`):''}\n    else{const a=W.dates[0];W.dates=[];if(s<a)W.dates.push(s);else for(let v=a;v<=s;v=add(v,1))W.dates.push(v);W._end=true}\n  }else{\n    if(!isWork(s)){const h=hols().get(s);W.msg=`${fdw(s)}: ${h?h+x(' (cuti umum)',' (public holiday)'):x('Hari rehat','Rest day')}.`}\n    else if(W.dates.includes(s))W.dates=W.dates.filter(d=>d!==s);\n    else W.dates=[...W.dates,s].sort();\n    if(W.dates.length!==1)W.half='';\n  }\n}\nasync function prepFile(f){\n  if(/^image\\//.test(f.type)&&f.type!=='image/gif'){\n    const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});\n    const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});\n    const sc=Math.min(1,1600/Math.max(img.width,img.height));\n    const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);\n    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);\n    let q=.82,d=cv.toDataURL('image/jpeg',q);\n    while(d.length>1.9e6&&q>.4){q-=.12;d=cv.toDataURL('image/jpeg',q)}\n    return {name:f.name.replace(/\\.[^.]+$/,'')+'.jpg',mime:'image/jpeg',data:d.split(',')[1]};\n  }\n  if(f.type!=='application/pdf')throw new Error(x('Lampirkan gambar atau PDF.','Attach a photo or a PDF.'));\n  if(f.size>1572864)throw new Error(x('PDF mesti bawah 1.5 MB. Gambar slip pun boleh.','The PDF must be under 1.5 MB. A photo of the slip works too.'));\n  const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});\n  return {name:f.name,mime:'application/pdf',data:String(d).split(',')[1]};\n}\nasync function upload(reqId,files){\n  const bad=[];\n  for(const f of files){try{const p=await prepFile(f);const r=await api('doc',{req_id:reqId,...p});if(r.error)bad.push(f.name+': '+r.error)}catch(e){bad.push(f.name+': '+(e&&e.message||x('tidak dapat dibaca','could not be read')))}}\n  return bad;\n}\nasync function wSend(btn){\n  btn.disabled=true;btn.textContent=x('Menghantar\u2026','Sending\u2026');W.msg='';\n  const ds=[...W.dates].sort();\n  const r=await api('request',{type:W.type,dates:ds,start:ds[0],end:ds[ds.length-1],half:W.half,reason:W.reason,standin:W.standin,contact:W.contact}).catch(()=>({error:x('Tidak dapat dihantar. Semak internet dan cuba lagi.',\"Couldn't send. Check your connection and try again.\")}));\n  if(r.error){W.msg=r.error;if(r._status===401)return showLogin();draw(1);return}\n  let bad=[];if(FILES.length)bad=await upload(r.id,FILES);\n  FILES=[];W=blankW();W.step=4;W.msg=bad.length?x('Sesetengah fail tidak dilampirkan: ','Some files were not attached: ')+bad.join('; '):'';\n  await load();\n}\n\n/* ---------- urgent ---------- */\nfunction vUrgent(){\n  if(!S.me)return needStaff(x('Cuti segera','Urgent leave'));\n  const ok=isWork(TODAY);\n  return `<a class=\"lnk back\" href=\"#home\">${ic('back',18)}${x('Utama','Home')}</a>\n<h1 class=\"h1 mt12\">${x('Cuti segera','Urgent leave')}</h1><p class=\"sub\">${x(`Untuk hari ini, ${fdw(TODAY)}, sehari penuh. ${approver()} akan nampak serta-merta sebagai segera. Tambah butiran dan sijil bila anda kembali.`,`For today, ${fdw(TODAY)}, a full day. ${approver()} sees it straight away, marked urgent. Add details and any certificate when you're back.`)}</p>\n${ok?'':`<div class=\"note warn\">${ic('info',18)}${x('Hari ini bukan hari kerja.',\"Today isn't a working day.\")}</div>`}\n<p class=\"lbl\">${x('Jenis cuti','Leave type')}</p>${TYPES.filter(t=>t.urg).map(t=>`<button class=\"opt\" role=\"radio\" aria-checked=\"${W.utype===t.k}\" data-act=\"utype\" data-k=\"${t.k}\"><span class=\"r\"></span>${chip(t.k)}${esc(tn(t.k))}<span class=\"av\">${esc(availTxt(t.k))}</span></button>`).join('')}\n<label class=\"lbl\" for=\"u_r\">${x('Sebab','Reason')}</label><textarea class=\"fi\" id=\"u_r\" data-w=\"ureason\" maxlength=\"500\" placeholder=\"${x('cth. Demam sejak semalam','e.g. Fever since last night')}\">${esc(W.ureason||'')}</textarea>\n<p class=\"${W.uok?'okmsg':'msg'}\" role=\"status\">${esc(W.umsg||'')}</p>\n<div class=\"btns\"><button class=\"btn p\" data-act=\"usend\" ${ok&&W.utype?'':'disabled'}>${x('Hantar sekarang','Send now')}</button></div>`;\n}\nasync function uSend(btn){\n  btn.disabled=true;\n  const r=await api('request',{type:W.utype,dates:[TODAY],start:TODAY,end:TODAY,reason:W.ureason||'',urgent:true}).catch(()=>({error:x('Tidak dapat dihantar.',\"Couldn't send.\")}));\n  if(r.error){W.umsg=r.error;W.uok=false;if(r._status===401)return showLogin();draw(1);return}\n  W.utype='';W.ureason='';W.uok=true;W.umsg=x('Dihantar. Semoga cepat sembuh. Buka di Permohonan saya untuk tambah sijil nanti.','Sent. Get well soon. Open it under My requests to add a certificate later.');await load();\n}\n\n/* ---------- calendar ---------- */\nfunction teamEntries(){\n  const out=[];\n  if(S.admin){for(const r of S.all){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}\n  else{for(const c of S.team)out.push({...c,st:'approved'});for(const r of S.myReq){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}\n  return out;\n}\nfunction vCalendar(){\n  let ents=teamEntries();if(C.who==='me')ents=ents.filter(e=>e.staff_id===S.me);\n  const hl=hols(),seeType=e=>S.admin||e.staff_id===S.me;\n  const at=s=>ents.filter(e=>covers(e,s)&&(T[e.type]&&T[e.type].cnt==='cal'||isWork(s)));\n  let title,body;\n  if(C.view==='year'){\n    const y=+C.cur.slice(0,4);title=String(y);\n    body=`<div class=\"yr swp${SL()}\" data-swipe=\"cal\">${Array.from({length:12},(_,m)=>`<button class=\"ym\" data-act=\"cmonth\" data-d=\"${y}-${pad(m+1)}-01\"><b>${esc(new Date(y,m,1).toLocaleDateString(LOC(),{month:'short'}))}</b><div class=\"gr\">${monthCells(y,m,s=>`<span class=\"${[isWork(s)?'w':'',hl.has(s)?'h':at(s).length?'l':'',s===TODAY?'t':''].join(' ')}\">${+s.slice(8)}</span>`)}</div></button>`).join('')}</div>`;\n  }else{\n    const cell=s=>{const e=at(s),mine=e.some(v=>v.staff_id===S.me&&v.st!=='pending');return `<button class=\"${['dc',hl.has(s)?'hol':!isWork(s)?'rest':'',mine?'mine':'',s===TODAY?'today':'',s===C.sel?'sel':''].join(' ')}\" data-act=\"cday\" data-d=\"${s}\" aria-label=\"${esc(fdw(s))}${e.length?', '+e.length+x(' bercuti',' on leave'):''}\"><span class=\"n\">${+s.slice(8)}</span><span class=\"bars\">${e.slice(0,3).map(v=>`<i class=\"t-${seeType(v)?esc(v.type):'off'}${v.st==='pending'?' p':''}\"></i>`).join('')}</span>${e.length>3?`<span class=\"more\">+${e.length-3}</span>`:''}</button>`};\n    const hd=(LANG==='en'?['M','T','W','T','F','S','S']:['I','S','R','K','J','S','A']).map(d=>`<div class=\"dh\">${d}</div>`).join('');\n    if(C.view==='week'){title=x('Minggu ','Week of ')+fd(C.cur);body=`<div class=\"gr swp${SL()}\" data-swipe=\"cal\">${hd}${Array.from({length:7},(_,i)=>cell(add(C.cur,i))).join('')}</div>`}\n    else{const [y,m]=C.cur.split('-').map(Number);title=fm(y,m-1);body=`<div class=\"gr swp${SL()}\" data-swipe=\"cal\">${hd}${monthCells(y,m-1,cell)}</div>`}\n    const e=at(C.sel);\n    body+=`<div class=\"day\"><h3>${esc(fdw(C.sel))}</h3>${hl.has(C.sel)?`<div class=\"ev h\"><b>${esc(hl.get(C.sel))}</b><div class=\"mu\">${x('Cuti umum, sepanjang hari','Public holiday, all day')}</div></div>`:''}${!isWork(C.sel)&&!hl.has(C.sel)?'<p class=\"mu\">'+x('Hari rehat.','Rest day.')+'</p>':''}\n${e.map(v=>`<div class=\"ev l${v.st==='pending'?' p':''}\">${seeType(v)?chip(v.type):offChip()}<b>${esc(nm(v.staff_id))}</b><span class=\"mu\">${v.st==='pending'?x('Menunggu','Pending'):seeType(v)?esc(tn(v.type)):x('Bercuti','On leave')}${v.half?' \u00b7 '+x('separuh hari','half day'):''}</span></div>`).join('')}\n${!e.length&&isWork(C.sel)?'<p class=\"mu\">'+x('Tiada sesiapa bercuti hari ini.','Nobody is on leave this day.')+'</p>':''}\n${S.me&&isWork(C.sel)&&C.sel>=add(TODAY,-30)?`<button class=\"btn\" data-act=\"capply\" data-d=\"${C.sel}\">${ic('cal',18)}${x('Mohon cuti pada hari ini','Apply for leave on this day')}</button>`:''}</div>`;\n  }\n  return `<div class=\"ctb\"><button class=\"ib\" data-act=\"copts\" aria-label=\"${x('Pilihan kalendar','Calendar options')}\">${ic('menu')}</button><button class=\"ib\" data-act=\"cnav\" data-d=\"-1\" aria-label=\"${x('Sebelum','Previous')}\">${ic('l')}</button><h2>${esc(title)}</h2><button class=\"ib\" data-act=\"cnav\" data-d=\"1\" aria-label=\"${x('Seterusnya','Next')}\">${ic('r')}</button><button class=\"btn\" data-act=\"ctoday\">${x('Hari ini','Today')}</button></div>${body}`.replace('</div><div class=\"day\">','</div><p class=\"swh\">'+x('Leret ke kiri / kanan untuk tukar ','Swipe left / right to change ')+(C.view==='year'?x('tahun','year'):C.view==='week'?x('minggu','week'):x('bulan','month'))+'</p><div class=\"day\">');\n}\nfunction cOpts(){\n  openSheet(`<div class=\"sh\"><h2>${x('Pilihan kalendar','Calendar options')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<p class=\"lbl f\">${x('Paparan','View')}</p><div class=\"seg m0\">${[['year',x('Tahun','Year')],['month',x('Bulan','Month')],['week',x('Minggu','Week')]].map(([v,l])=>`<button data-act=\"cview\" data-v=\"${v}\" aria-pressed=\"${C.view===v}\">${l}</button>`).join('')}</div>\n${S.me?`<p class=\"lbl\">${x('Tunjuk','Show')}</p>${[['all',x('Semua','Everyone')],['me',x('Saya sahaja','Only me')]].map(([v,l])=>`<button class=\"opt\" role=\"radio\" aria-checked=\"${C.who===v}\" data-act=\"cwho\" data-v=\"${v}\"><span class=\"r\"></span>${l}</button>`).join('')}`:''}\n<p class=\"mu\">${x('Tekan sesuatu hari untuk lihat siapa bercuti. Rakan sekerja hanya nampak anda bercuti, bukan sebabnya.',\"Tap a day to see who's off. Colleagues only see that you're off, not why.\")}</p>`);\n}\n\n/* ---------- documents, me, help ---------- */\nfunction vDocs(){\n  if(!S.me)return needStaff(x('Dokumen saya','My documents'));\n  const all=S.docs.map(d=>({d,r:S.myReq.find(r=>r.id===d.req_id)})).filter(v=>v.r);\n  return `<h1 class=\"h1\">${x('Dokumen saya','My documents')}</h1><p class=\"sub\">${x('Semua dokumen pada permohonan cuti anda.','Every document on your leave requests.')}</p>\n<div class=\"mt16\">${all.length?all.map(({d,r})=>`<div class=\"card\">${docRow(d)}<p class=\"mu\">${chip(r.type)} ${esc(tn(r.type))} \u00b7 ${esc(rRange(r))} <button class=\"lnk\" data-act=\"req\" data-id=\"${esc(r.id)}\">${x('Buka','Open')}</button></p></div>`).join(''):'<div class=\"card\"><p class=\"empty\">'+x('Belum ada dokumen.','No documents yet.')+'</p></div>'}</div>`;\n}\nfunction vMe(){\n  if(!S.me)return needStaff(x('Profil saya','My profile'));\n  const p=profOf(S.me),me=S.staff.find(s=>s.id===S.me)||{};\n  return `<h1 class=\"h1\">${esc(nm(S.me))}</h1><p class=\"sub\">${esc(me.role||'Staff')} \u00b7 ${esc(S.code||'')}</p>\n<div class=\"card mt16\"><div class=\"kv\">${x('Tarikh mula kerja','Start date')}<b>${esc(fdy(p.join)||x('Belum ditetapkan','Not set yet'))}</b></div><div class=\"kv\">${x('Tempoh berkhidmat','Years of service')}<b>${okd(p.join)?esc(svc(p.join).toFixed(1))+x(' tahun',' years'):'\u2013'}</b></div><div class=\"kv\">${x('Pelulus','Approver')}<b>${esc(approver())}</b></div></div>\n<h2 class=\"h2\">${x('Kelayakan ','Entitlements ')}${YEAR}</h2><div class=\"card\">${ENT.map(t=>`<div class=\"kv\"><span class=\"ttl n\">${chip(t.k)}${esc(tn(t.k))}</span><b>${esc(dl(ent(S.me,t.k)))}</b></div>`).join('')}${adj(S.me,'annual')?`<div class=\"kv\">${x('Pelarasan AL','AL adjustment')}<b>${esc(nf(adj(S.me,'annual')))}</b></div>`:''}</div>\n<h2 class=\"h2\">${x('Tukar PIN','Change PIN')}</h2><form class=\"card pinf\" id=\"pinForm\"><div class=\"two\"><div><label class=\"lbl f\" for=\"pinCur\">${x('PIN semasa','Current PIN')}</label><input class=\"fi\" id=\"pinCur\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"current-password\"></div><div><label class=\"lbl f\" for=\"pinNew\">${x('PIN baharu (4\u20138 digit)','New PIN (4\u20138 digits)')}</label><input class=\"fi\" id=\"pinNew\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"new-password\"></div></div><div class=\"btns mb0\"><button class=\"btn p\" type=\"submit\">${x('Tukar PIN','Change PIN')}</button></div><p class=\"msg\" id=\"pinMsg\" role=\"status\"></p></form>\n<div class=\"btns\"><button class=\"btn\" data-act=\"logout\">${ic('out',18)}${x('Log keluar','Log out')}</button></div>`;\n}\nfunction vHelp(){\n  const q=LANG==='en'?[\n    ['Clock in and out','Open Home and tap CLOCK IN when you arrive. Tap CLOCK OUT twice when you leave. Location must be turned on.'],\n    ['Apply for leave','Tap the green + button. Pick the leave type, tap the dates, add a reason, then send it for approval.'],\n    ['Sick today?','Use Urgent leave on Home. It sends a full day for today straight away. Add your MC slip later from My requests.'],\n    ['Change your mind','Open the request in My requests. Cancel a pending request, or ask to cancel approved leave.'],\n    ['Balances','Annual and emergency leave share one balance. Rest days and public holidays are not counted.'],\n    ['Install the app','Menu \u2192 Install on your phone. On iPhone: Share \u2192 Add to Home Screen.']\n  ]:[\n    ['Clock in dan clock out','Buka Utama dan tekan CLOCK IN bila sampai. Tekan CLOCK OUT dua kali bila balik. Lokasi (GPS) mesti dihidupkan.'],\n    ['Mohon cuti','Tekan butang + hijau. Pilih jenis cuti, tekan tarikh, tulis sebab, kemudian hantar untuk kelulusan.'],\n    ['Sakit hari ini?','Guna Cuti segera di Utama. Ia hantar cuti sehari untuk hari ini terus. Tambah slip MC kemudian di Permohonan saya.'],\n    ['Tukar fikiran','Buka permohonan di Permohonan saya. Batalkan yang masih menunggu, atau minta batal cuti yang sudah diluluskan.'],\n    ['Baki cuti','Cuti tahunan dan cuti kecemasan guna baki yang sama. Hari rehat dan cuti umum tidak dikira.'],\n    ['Pasang app','Menu \u2192 Pasang di telefon. iPhone: Kongsi \u2192 Tambah ke Skrin Utama.']\n  ];\n  return `<h1 class=\"h1\">${x('Bantuan','Help')}</h1><div class=\"card mt16\">${q.map(([a,b])=>`<h3 class=\"mt12\">${a}</h3><p class=\"mu\">${b}</p>`).join('')}</div>`;\n}\n\n/* ---------- manager ---------- */\nfunction pendList(){return S.all.filter(r=>{const s=status(r);return s==='pending'||s==='cancelreq'}).sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0)||(a.start||'').localeCompare(b.start||''))}\nlet PEND=[],HIST=[];\nconst mgrOnly=t=>`<h1 class=\"h1\">${t}</h1><div class=\"card mt16\"><p class=\"empty\">${x('Hanya pengurus klinik boleh buka ini.','Only the clinic manager can open this.')} <a class=\"lnk\" href=\"/admin\">${x('Log masuk admin','Log in to admin')}</a></p></div>`;\nfunction vApprovals(){\n  if(!S.admin)return mgrOnly(x('Kelulusan','Approvals'));\n  PEND=pendList();\n  HIST=S.all.filter(r=>r.decided_at&&r.status!=='pending').sort((a,b)=>b.decided_at-a.decided_at).slice(0,40);\n  const ents=teamEntries();\n  return `<h1 class=\"h1\">${x('Kelulusan','Approvals')}</h1><p class=\"sub\">${PEND.length?PEND.length+x(' menunggu',' waiting for you'):x('Tiada yang menunggu','Nothing waiting')}</p><div class=\"mt16\">\n${PEND.map((r,i)=>{\n    const s=status(r),u=usage(reqsOf(r.staff_id)),k=T[r.type].from||r.type,a=avail(r.staff_id,u,r.type),n=countDays(r);\n    const also=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&live(e.st)&&datesOf(r).some(d=>covers(e,d))).map(e=>first(nm(e.staff_id))))];\n    const ds=S.adocs.filter(d=>d.req_id===r.id);\n    return `<div class=\"card ap\"><div class=\"sh m0\"><h2 class=\"ttl h18\">${esc(nm(r.staff_id))}</h2><span class=\"st ${s}\">${s==='cancelreq'?x('Minta batal','Wants to cancel'):r.urgent?x('Segera','Urgent'):x('Menunggu','Pending')}</span></div>\n<p class=\"ttl n mt8\">${chip(r.type)}${esc(tn(r.type))}</p>\n<div class=\"chk s\"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${a!=null&&s==='pending'?`<dt>${x('Baki ','')+T[k].c+x('',' balance')}</dt><dd${a-n<0?' class=\"warn\"':''}>${esc(nf(a))} \u2192 ${esc(nf(a-n))}</dd>`:''}${also.length?`<dt>${x('Turut bercuti','Also off')}</dt><dd class=\"warn\">${esc(also.join(', '))}</dd>`:''}</dl></div>\n${ds.length?`<div class=\"files\">${ds.map(docRow).join('')}</div>`:''}\n<div class=\"act\"><input class=\"fi\" id=\"note${i}\" placeholder=\"${x('Nota kepada ','Note to ')}${esc(first(nm(r.staff_id)))} (${x('pilihan','optional')})\" aria-label=\"${x('Nota','Note')}\" maxlength=\"300\">${s==='cancelreq'?`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_ok\">${x('Batalkan cuti','Cancel the leave')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_no\">${x('Kekalkan','Keep it')}</button>`:`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"approved\">${x('Lulus','Approve')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"rejected\">${x('Tolak','Reject')}</button>`}</div></div>`;\n  }).join('')||'<div class=\"card\"><p class=\"empty\">'+x('Permohonan baharu akan muncul di sini.','New requests appear here.')+'</p></div>'}</div>\n<h2 class=\"h2\">${x('Keputusan terkini','Recent decisions')}</h2>${HIST.map((r,i)=>{const s=status(r);return `<div class=\"rq\">${chip(r.type)}<span class=\"t\"><b>${esc(nm(r.staff_id))}</b><span class=\"mu\">${esc(rRange(r))} \u00b7 ${esc(dl(countDays(r)))}${r.note?' \u00b7 '+esc(r.note):''}</span></span><span class=\"st ${s}\">${stl(s)}</span>${r.status==='approved'||r.status==='rejected'?`<button class=\"btn d\" data-act=\"undo\" data-i=\"${i}\">${x('Buat asal','Undo')}</button>`:''}</div>`}).join('')||'<p class=\"empty\">'+x('Belum ada keputusan.','No decisions yet.')+'</p>'}`;\n}\nasync function decide(r,act,note,btn){\n  if(btn)btn.disabled=true;\n  const v=await adm('decide',{id:r.id,action:act,note}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  if(v.error){flash(v.error);if(btn)btn.disabled=false;return}\n  flash(act==='approved'?x('Diluluskan.','Approved.'):act==='rejected'?x('Ditolak.','Rejected.'):x('Disimpan.','Saved.'));\n  await load();\n}\nconst staffIds=()=>S.staff.filter(s=>s.active).map(s=>s.id);\nfunction vStaff(){\n  if(!S.admin)return mgrOnly(x('Cuti staff','Staff leave'));\n  const ids=staffIds();\n  return `<h1 class=\"h1\">${x('Cuti staff','Staff leave')}</h1>\n<p class=\"mu\">${x('Semua staff dari sistem kehadiran ada di sini (kod dan PIN yang sama). Tambah atau buang staff di ','Everyone from attendance is here, with the same code and PIN. Add or remove staff in ')}<a class=\"lnk\" href=\"/admin\">Admin</a>. ${x('Biarkan kosong untuk guna nilai asal (Akta Kerja 1955 ikut tempoh khidmat; cuti tahunan diprorata pada tahun mula kerja).','Leave a box empty to use the default (Employment Act 1955 by years of service; annual leave is prorated in the year someone joins).')}</p>\n${ids.map(id=>{const p=S.profiles[id]||{join:'',ent:{},adj:{}},u=usage(reqsOf(id)),s=S.staff.find(v=>v.id===id);\n  return `<div class=\"card\"><h2 class=\"h18\">${esc(nm(id))} <span class=\"mu\">${esc(s.code)} \u00b7 ${esc(s.role||'')}</span></h2><p class=\"mu\">AL ${esc(nf(avail(id,u,'annual')))} ${x('baki','left')} \u00b7 MC ${esc(nf(avail(id,u,'sick')))} ${x('baki','left')} \u00b7 UL ${esc(nf(u.unpaid.used))}${okd(p.join)?'':' \u00b7 <span class=\"warn\">'+x('tarikh mula belum ditetapkan','start date not set')+'</span>'}</p>\n<label class=\"lbl\" for=\"sj${id}\">${x('Tarikh mula kerja','Start date')}</label><input class=\"fi\" type=\"date\" id=\"sj${id}\" value=\"${esc(okd(p.join)?p.join:'')}\">\n<div class=\"ents\">${ENT.map(t=>`<div><label class=\"lbl\" for=\"se${id}_${t.k}\">${esc(tn(t.k))}</label><input class=\"fi\" type=\"number\" min=\"0\" step=\"0.5\" inputmode=\"decimal\" id=\"se${id}_${t.k}\" value=\"${esc((p.ent||{})[t.k]??'')}\" placeholder=\"${esc(nf(ent(id,t.k)??0))}\"></div>`).join('')}<div><label class=\"lbl\" for=\"sa${id}\">${x('Pelarasan AL','AL adjustment')}</label><input class=\"fi\" type=\"number\" step=\"0.5\" inputmode=\"decimal\" id=\"sa${id}\" value=\"${esc((p.adj||{}).annual??'')}\" placeholder=\"0\"></div></div>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"ssave\" data-id=\"${id}\">${x('Simpan','Save')}</button><span class=\"mu\" id=\"sm${id}\" role=\"status\"></span></div></div>`}).join('')||'<div class=\"card\"><p class=\"empty\">'+x('Tiada staff aktif.','No active staff.')+'</p></div>'}`;\n}\nasync function sSave(id,btn){\n  const e={};ENT.forEach(t=>{const v=$(`se${id}_${t.k}`).value;if(v!=='')e[t.k]=Math.max(0,+v)});\n  const av=$('sa'+id).value;btn.disabled=true;\n  const v=await adm('staff',{staff_id:id,join:$('sj'+id).value,ent:e,adj:av!==''?{annual:+av}:{}}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  btn.disabled=false;\n  if(v.error){$('sm'+id).textContent=v.error;return}\n  await load(true);const m=$('sm'+id);if(m)m.textContent=x('Disimpan','Saved');\n}\nfunction vSettings(){\n  if(!S.admin)return mgrOnly(x('Tetapan cuti','Leave settings'));\n  const s=S.cfg;if(!HOL)HOL=[...(s.holidays||[])].filter(h=>okd(h.date)).sort((a,b)=>a.date.localeCompare(b.date));\n  const DW=LANG==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];\n  return `<h1 class=\"h1\">${x('Tetapan cuti','Leave settings')}</h1>\n<div class=\"card mt16\"><label class=\"lbl f\" for=\"s_ap\">${x('Nama pelulus (dilihat staff)','Approver shown to staff')}</label><input class=\"fi\" id=\"s_ap\" maxlength=\"80\" value=\"${esc(s.approver||'')}\" placeholder=\"${x('cth. Hafiz (Pengurus klinik)','e.g. Hafiz (Clinic manager)')}\">\n<p class=\"lbl\">${x('Hari bekerja','Working days')}</p><div class=\"wdays\">${[1,2,3,4,5,6,0].map(d=>`<label class=\"cb\"><input type=\"checkbox\" id=\"wd${d}\" ${(s.workdays||[]).includes(d)?'checked':''}>${DW[d]}</label>`).join('')}</div>\n<p class=\"lbl\">${x('Kelayakan asal (hari setahun)','Default entitlements (days a year)')}</p><div class=\"ents\">${ENT.map(t=>`<div><label class=\"lbl\" for=\"df_${t.k}\">${esc(tn(t.k))}</label><input class=\"fi\" type=\"number\" min=\"0\" step=\"0.5\" inputmode=\"decimal\" id=\"df_${t.k}\" value=\"${esc((s.defaults||{})[t.k]??'')}\" placeholder=\"${t.k==='annual'||t.k==='sick'?x('Ikut khidmat','By service'):esc(t.d)}\"></div>`).join('')}</div>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"setsave\">${x('Simpan tetapan','Save settings')}</button><span class=\"mu\" id=\"s_msg\" role=\"status\"></span></div></div>\n<div class=\"card\"><h2 class=\"h18\">${x('Cuti umum','Public holidays')}</h2><p class=\"mu\">${x('Tidak dikira sebagai cuti. Tekan Simpan tetapan selepas ubah.','Not counted as leave. Press Save settings after changes.')}</p>\n<div class=\"two\"><div><label class=\"lbl\" for=\"h_d\">${x('Tarikh','Date')}</label><input class=\"fi\" type=\"date\" id=\"h_d\"></div><div><label class=\"lbl\" for=\"h_n\">${x('Nama','Name')}</label><input class=\"fi\" id=\"h_n\" maxlength=\"60\" placeholder=\"${x('cth. Hari Raya Aidilfitri','e.g. Hari Raya Aidilfitri')}\"></div></div>\n<div class=\"btns\"><button class=\"btn\" data-act=\"hadd\">${x('Tambah cuti umum','Add holiday')}</button></div>\n${HOL.map((h,i)=>`<div class=\"hol\"><b>${esc(h.name)}</b><span>${esc(fdw(h.date))} <button class=\"lnk\" data-act=\"hdel\" data-i=\"${i}\">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class=\"empty\">'+x('Belum ada.','None yet.')+'</p>'}</div>`;\n}\nasync function setSave(){\n  const defs={};ENT.forEach(t=>{const v=$('df_'+t.k).value;if(v!=='')defs[t.k]=Math.max(0,+v)});\n  $('s_msg').textContent=x('Menyimpan\u2026','Saving\u2026');\n  const v=await adm('cfg',{approver:$('s_ap').value.trim(),workdays:[0,1,2,3,4,5,6].filter(d=>$('wd'+d).checked),holidays:HOL||[],defaults:defs}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  if(v.error){$('s_msg').textContent=v.error;return}\n  HOL=null;await load(true);const m=$('s_msg');if(m)m.textContent=x('Disimpan.','Saved.');\n}\n\n/* ---------- report ---------- */\nasync function loadReport(){\n  if(REP.busy)return;REP.busy=true;\n  const r=await call('/api/admin/summary?month='+encodeURIComponent(REP.month)).catch(()=>({error:'x'}));\n  REP.busy=false;REP.data=r.error?{error:r.error}:r;if(S.view==='report')draw(1);\n}\nfunction repRows(){\n  const d=REP.data;if(!d||!d.rows)return [];\n  return d.rows.map(r=>{\n    const u=usage(S.all.filter(v=>v.staff_id===r.id),REP.month);\n    const lv=k=>u[k].used;\n    return {r,al:lv('annual'),el:lv('emergency'),mc:lv('sick'),hosp:lv('hosp'),other:lv('maternity')+lv('paternity'),ul:lv('unpaid')};\n  });\n}\nfunction vReport(){\n  if(!S.admin)return mgrOnly(x('Laporan bulanan','Monthly report'));\n  if(!REP.data||REP.data.month!==REP.month&&!REP.data.error)loadReport();\n  const rows=repRows();\n  return `<h1 class=\"h1\">${x('Laporan bulanan','Monthly report')}</h1><p class=\"sub\">${x('Kehadiran dan cuti setiap staff.','Attendance and leave for each staff member.')}</p>\n<div class=\"btns\"><input class=\"fi\" type=\"month\" id=\"repM\" value=\"${esc(REP.month)}\" aria-label=\"${x('Bulan','Month')}\"><button class=\"btn\" data-act=\"repcsv\" ${rows.length?'':'disabled'}>${ic('dl',18)}${x('Muat turun CSV','Download CSV')}</button></div>\n${REP.data&&REP.data.error?`<div class=\"card\"><p class=\"msg\">${esc(REP.data.error)}</p></div>`:!REP.data||REP.busy?`<div class=\"card\"><p class=\"empty\">${x('Memuatkan\u2026','Loading\u2026')}</p></div>`:rows.length?`<div class=\"card scroll\"><table class=\"rep\"><thead><tr><th>Staff</th><th>${x('Hadir','Days')}</th><th>${x('Jam','Hours')}</th><th>${x('Lewat','Late')}</th><th>${x('Tiada keluar','No clock-out')}</th><th>AL</th><th>EL</th><th>MC</th><th>H</th><th>${x('Lain','Other')}</th><th>UL</th></tr></thead><tbody>${rows.map(v=>`<tr><td><b>${esc(tc(v.r.name))}</b><div class=\"mu\">${esc(v.r.code)}</div></td><td>${v.r.days}</td><td>${esc(hrs(v.r.ms))}</td><td>${v.r.lates}${v.r.lateMin?' ('+v.r.lateMin+'m)':''}</td><td${v.r.missing?' class=\"warn\"':''}>${v.r.missing}</td><td>${nf(v.al)}</td><td>${nf(v.el)}</td><td>${nf(v.mc)}</td><td>${nf(v.hosp)}</td><td>${nf(v.other)}</td><td>${nf(v.ul)}</td></tr>`).join('')}</tbody></table></div><p class=\"mu\">${x('Cuti dikira dalam hari bekerja bagi bulan ini (hanya yang diluluskan). \"Tiada keluar\" = hari staff lupa clock out.','Leave is counted in working days within this month (approved only). \"No clock-out\" = days the staff member forgot to clock out.')}</p>`:`<div class=\"card\"><p class=\"empty\">${x('Tiada data untuk bulan ini.','No data for this month.')}</p></div>`}`;\n}\nfunction repCsv(){\n  const q=v=>{let t=String(v??'');if(/^[=+\\-@]/.test(t))t=\"'\"+t;return '\"'+t.replace(/\"/g,'\"\"')+'\"'};\n  const rows=[['Kod','Nama','Hari hadir','Jam','Kali lewat','Minit lewat','Tiada clock out','AL','EL','MC','Hospital','Lain-lain','Tanpa gaji']];\n  for(const v of repRows())rows.push([v.r.code,tc(v.r.name),v.r.days,(v.r.ms/36e5).toFixed(2),v.r.lates,v.r.lateMin,v.r.missing,v.al,v.el,v.mc,v.hosp,v.other,v.ul]);\n  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'}));a.download='laporan-staff-'+REP.month+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);\n}\n\n/* ---------- menu ---------- */\nfunction menu(){\n  const it=(v,i,l)=>`<a class=\"mi\" href=\"#${v}\" ${S.view===v?'aria-current=\"page\"':''}>${ic(i)}${l}</a>`;\n  const me=S.staff.find(s=>s.id===S.me);\n  openSheet(`<div class=\"sh\"><h2>Menu</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n${it('home','home',x('Utama','Home'))}\n${S.me?`<p class=\"mg\">${x('CUTI SAYA','MY LEAVE')}</p>${it('apply','plus',x('Mohon cuti','Apply for leave'))}${it('requests','list',x('Permohonan saya','My requests'))}${it('documents','doc',x('Dokumen saya','My documents'))}`:''}\n<p class=\"mg\">${x('PASUKAN','TEAM')}</p>${it('calendar','cal',x('Kalendar pasukan','Team calendar'))}\n${S.admin?`<p class=\"mg\">${x('PENGURUS','MANAGER')}</p>${it('approvals','shd',x('Kelulusan','Approvals'))}${it('report','chart',x('Laporan bulanan','Monthly report'))}${it('staff','ppl',x('Cuti staff','Staff leave'))}${it('settings','set',x('Tetapan cuti','Leave settings'))}<a class=\"mi\" href=\"/admin\">${ic('clock')}${x('Admin kehadiran','Attendance admin')}</a>`:''}\n<p class=\"mg\">${x('SAYA','ME')}</p>${S.me?it('me','user',x('Profil & PIN','Profile & PIN')):''}${isStandalone()?'':`<button class=\"mi\" data-act=\"install\">${ic('phone')}${x('Pasang di telefon','Install on your phone')}</button>`}${it('help','help',x('Bantuan','Help'))}\n<div class=\"foot\"><b>${esc(S.me?nm(S.me):x('Pengurus klinik','Clinic manager'))}</b><div class=\"mu\">${esc(me?(me.role||'Staff')+' \u00b7 '+(me.code||S.code||''):'Admin')}</div>${S.me?`<button class=\"btn block\" data-act=\"logout\">${ic('out',18)}${x('Log keluar','Log out')}</button>`:`<button class=\"btn block\" data-act=\"showlogin\">${x('Log masuk staff','Staff log in')}</button>`}</div>`,true);\n}\n\n/* ---------- install ---------- */\nconst isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;\nconst isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);\naddEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;if(S.view==='home')draw()});\naddEventListener('appinstalled',()=>{INSTALL=null;flash(x('App dipasang.','App installed.'));draw()});\nfunction doInstall(){\n  if(INSTALL){INSTALL.prompt();INSTALL.userChoice.finally(()=>{INSTALL=null;draw()});return}\n  openSheet(`<div class=\"sh\"><h2>${x('Pasang di telefon','Install on your phone')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n${isIOS()?`<ol class=\"mu\"><li>${x('Buka halaman ini dalam <b>Safari</b>.','Open this page in <b>Safari</b>.')}</li><li>${x('Tekan butang <b>Kongsi</b> (kotak dengan anak panah ke atas).','Tap the <b>Share</b> button (square with an up arrow).')}</li><li>${x('Pilih <b>Tambah ke Skrin Utama</b>, kemudian <b>Tambah</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.')}</li></ol>`:`<ol class=\"mu\"><li>${x('Buka halaman ini dalam <b>Chrome</b>.','Open this page in <b>Chrome</b>.')}</li><li>${x('Tekan menu <b>\u22ee</b> di atas kanan.','Tap the <b>\u22ee</b> menu at the top right.')}</li><li>${x('Pilih <b>Pasang app</b> atau <b>Tambah ke skrin Utama</b>.','Choose <b>Install app</b> or <b>Add to Home screen</b>.')}</li></ol>`}`);\n}\nif('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));\n\n/* ---------- attendance (clock in/out) ---------- */\nfunction deviceId(){let n=null;try{n=localStorage.getItem('sa_device')}catch(e){}if(!n){n=Array.from(crypto.getRandomValues(new Uint8Array(16)),o=>o.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sa_device',n)}catch(e){}}return n}\nfunction geo(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no({code:0});navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:2e4,maximumAge:0})})}\nconst geoErr=e=>e&&e.code===1?x('Akses lokasi ditolak. Buka tetapan pelayar \u2192 Lokasi \u2192 Benarkan untuk staff.klinikalbaghdadi.com, kemudian cuba lagi.','Location access was denied. Open browser settings \u2192 Location \u2192 Allow for staff.klinikalbaghdadi.com, then try again.'):e&&e.code===3?x('Lokasi ambil masa terlalu lama. Pastikan GPS hidup dan cuba lagi.','Getting your location took too long. Make sure GPS is on and try again.'):x('Tidak dapat lokasi. Pastikan GPS/Location hidup.',\"Couldn't get your location. Make sure GPS/Location is on.\");\nasync function loadAtt(){const a=await call('/api/me').catch(()=>null);if(a&&!a.error){S.att=a;SKEW=a.now-Date.now();if(S.view==='home')draw()}}\nasync function punch(){\n  const a=S.att;if(!a||PUNCH.busy)return;\n  const type=a.status==='in'?'out':'in';\n  if(type==='out'&&!(PUNCH.arm&&Date.now()-PUNCH.arm<4e3)){PUNCH.arm=Date.now();PUNCH.msg='';draw(1);setTimeout(()=>{if(PUNCH.arm&&Date.now()-PUNCH.arm>=4e3){PUNCH.arm=0;draw()}},4100);return}\n  PUNCH={busy:true,arm:0,msg:'',ok:false};draw(1);\n  try{\n    let c=null;if(a.geofence){try{c=(await geo()).coords}catch(e){throw{geo:geoErr(e)}}}\n    const r=await call('/api/punch',{type,lat:c?c.latitude:null,lng:c?c.longitude:null,acc:c?c.accuracy:null,device:deviceId()});\n    if(r.error){PUNCH={busy:false,arm:0,msg:r.error,ok:false}}\n    else{if(navigator.vibrate)navigator.vibrate(60);PUNCH={busy:false,arm:0,ok:true,msg:(type==='in'?x('Clock in berjaya pada ','Clocked in at '):x('Clock out berjaya pada ','Clocked out at '))+hm(r.ts)+'.'+(r.device_ok?'':x(' (Telefon lain dikesan \u2014 admin akan dimaklumkan.)',' (A different phone was detected \u2014 the admin will be told.)'))}}\n  }catch(e){PUNCH={busy:false,arm:0,ok:false,msg:e&&e.geo?e.geo:x('Gagal menghantar. Semak internet dan cuba lagi.',\"Couldn't send. Check your connection and try again.\")}}\n  await loadAtt();draw(1);\n}\n\n\n/* ---------- swipe ---------- */\nlet SLIDE='';\nconst SL=()=>{const v=SLIDE;return v?' sl-'+v:''};\nfunction calNav(n){const dt=pd(C.cur);if(C.view==='year')dt.setFullYear(dt.getFullYear()+n);else if(C.view==='week')dt.setDate(dt.getDate()+7*n);else dt.setMonth(dt.getMonth()+n);C.cur=ymd(dt);if(C.view==='week')C.sel=C.cur;SLIDE=n>0?'r':'l';draw(1);SLIDE=''}\nfunction pickNav(n){const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');const dt=pd(m);dt.setMonth(dt.getMonth()+n);W.m=ymd(dt);SLIDE=n>0?'r':'l';draw(1);SLIDE=''}\nlet SW=null;\ndocument.addEventListener('touchstart',e=>{const z=e.target.closest('[data-swipe]');if(!z||e.touches.length!==1){SW=null;return}const t=e.touches[0];SW={k:z.dataset.swipe,x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});\ndocument.addEventListener('touchend',e=>{if(!SW)return;const t=e.changedTouches[0],dx=t.clientX-SW.x,dy=t.clientY-SW.y,k=SW.k;SW=null;\n  if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;\n  const n=dx<0?1:-1;if(k==='cal')calNav(n);else if(k==='pick')pickNav(n);\n  if(navigator.vibrate)navigator.vibrate(8)},{passive:true});\n/* ---------- shell ---------- */\nconst VIEWS={home:vHome,requests:vRequests,apply:vApply,urgent:vUrgent,calendar:vCalendar,documents:vDocs,me:vMe,help:vHelp,approvals:vApprovals,staff:vStaff,settings:vSettings,report:vReport};\nfunction openSheet(html,full){$('sp').innerHTML=html;$('sheet').classList.toggle('full',!!full);$('sheet').classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const b=$('sp').querySelector('.x');if(b)b.focus()},30)}\nfunction closeSheet(){$('sheet').classList.remove('on');document.body.classList.remove('lock')}\nlet held=false;\nfunction draw(force){\n  if(!S.loaded)return;\n  const a=document.activeElement;\n  if(!force&&a&&$('view').contains(a)&&a.matches('input,textarea,select')){held=true;return}\n  held=false;\n  $('view').innerHTML=(VIEWS[S.view]||vHome)();\n  $('view').querySelectorAll('[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});\n  document.querySelectorAll('.nav [data-n]').forEach(n=>n.dataset.n===S.view?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));\n  const p=S.admin?pendList().length:0;$('bb').hidden=!p;$('bb').textContent=p;\n}\nfunction route(){\n  let v=location.hash.slice(1)||'home';if(!VIEWS[v])v='home';\n  if(v!==S.view){if(v==='apply'&&W.step===4)W.step=1;if(v==='settings')HOL=null;window.scrollTo(0,0)}\n  S.view=v;closeSheet();draw(true);\n}\ndocument.addEventListener('focusout',()=>setTimeout(()=>{if(held){const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea,select')))draw()}},0));\nfunction flash(t){const el=$('toast');if(!el)return;el.textContent=t||'';el.classList.toggle('on',!!t);clearTimeout(flash.t);if(t)flash.t=setTimeout(()=>el.classList.remove('on'),3500)}\nfunction chrome(){\n  document.documentElement.lang='en';\n  $('brandSub').textContent=S.admin&&!S.me?x('Portal Pengurus','Manager Portal'):x('Portal Staff','Staff Portal');\n  $('n1').textContent=x('Utama','Home');$('n2').textContent=x('Permohonan','Requests');$('n3').textContent=x('Mohon','Apply');$('n4').textContent=x('Kalendar','Calendar');\n  $('lgT').textContent=x('Log masuk staff','Staff log in');$('lgS').textContent=x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');$('lgC').textContent=x('Kod staff','Staff code');$('lgB').textContent=x('Log masuk','Log in');\n  $('lgM').innerHTML=x('Pengurus klinik? <a class=\"lnk\" href=\"/admin\">Log masuk admin</a>','Clinic manager? <a class=\"lnk\" href=\"/admin\">Log in to admin</a>');$('lgF').textContent=x('Sambungan selamat \u00b7 Klinik Dr. Al Baghdadi','Secure connection \u00b7 Klinik Dr. Al Baghdadi');\n}\n\nfunction showLogin(){closeSheet();$('view').hidden=true;$('nav').hidden=true;$('login').hidden=false;setTimeout(()=>$('code').focus(),50)}\nasync function load(force){\n  TODAY=ymd(myNow());YEAR=+TODAY.slice(0,4);\n  const [st,ad]=await Promise.all([api('state').catch(()=>({_status:0})),adm('state').catch(()=>({_status:0}))]);\n  if(st._status===0&&ad._status===0){flash(x('Tiada sambungan internet.','No internet connection.'));return}\n  S.admin=ad._status===200&&!ad.error;\n  if(st._status===200&&!st.error){S.me=st.me.id;S.code=st.me.code;S.cfg=st.cfg;S.profile=st.profile;S.myReq=st.mine;S.docs=st.docs;S.team=st.team;S.staff=st.staff}\n  else{S.me=null;S.myReq=[];S.docs=[];S.team=[];S.att=null}\n  if(S.admin){S.staff=ad.staff;S.cfg=ad.cfg;S.all=ad.reqs;S.profiles=ad.profiles;S.adocs=ad.docs;if(S.me)S.profile=S.profiles[S.me]||S.profile;\n    call('/api/admin/today?day='+TODAY).then(t=>{if(t&&t.rows){const k={in:0,out:0,absent:0,late:0};for(const r of t.rows){k[r.status]=(k[r.status]||0)+1;if(r.late>0)k.late++}S.today=k;if(S.view==='home')draw()}}).catch(()=>{})}\n  else{S.all=[];S.profiles={};S.adocs=[]}\n  if(!S.me&&!S.admin){S.loaded=false;showLogin();return}\n  $('login').hidden=true;$('view').hidden=false;$('nav').hidden=false;\n  S.loaded=true;chrome();\n  if(S.me)loadAtt();\n  draw(force);\n}\n\ndocument.addEventListener('click',e=>{\n  const b=e.target.closest('[data-act]');if(!b)return;\n  const a=b.dataset.act,d=b.dataset;\n  switch(a){\n    case 'menu':menu();break;\n    case 'close':closeSheet();break;\n    case 'showlogin':showLogin();break;\n    case 'install':closeSheet();doInstall();break;\n    case 'noinstall':try{localStorage.setItem('noInstall','1')}catch(err){}draw(1);break;\n    case 'punch':punch();break;\n    case 'logout':call('/api/logout',{}).then(()=>{S.me=null;S.att=null;closeSheet();location.hash='#home';load(true)});break;\n    case 'filter':filterSheet();break;\n    case 'fshow':F={sort:$('fs').value,types:[...document.querySelectorAll('[name=ft]:checked')].map(v=>v.value),sts:[...document.querySelectorAll('[name=fst]:checked')].map(v=>v.value),year:$('fy').value};closeSheet();draw(1);break;\n    case 'freset':F={sort:'new',types:[],sts:[],year:''};closeSheet();draw(1);break;\n    case 'req':reqSheet(d.id);break;\n    case 'rcancel':b.disabled=true;api('cancel',{id:d.id}).then(v=>{if(v.error){$('rmsg').textContent=v.error;b.disabled=false;return}closeSheet();flash(x('Selesai.','Done.'));load(true)});break;\n    case 'wtype':if(W.type!==d.k){const wasCal=W.type&&T[W.type].cnt==='cal';W.type=d.k;W.dates=wasCal?[]:T[d.k].cnt==='cal'?W.dates.slice(0,1):W.dates.filter(isWork);W._end=false;W.half=''}draw(1);break;\n    case 'wnext':W.msg='';W.step=Math.min(3,W.step+1);if(W.step===2&&T[W.type].cnt==='cal'&&W.dates.length===1){const s=W.dates[0];W.dates=[];wDay(s)}draw(1);window.scrollTo(0,0);break;\n    case 'wstep':W.msg='';W.step=+d.s;draw(1);break;\n    case 'wclose':W=blankW();FILES=[];location.hash='#home';break;\n    case 'wnew':W=blankW();draw(1);break;\n    case 'wm':pickNav(+d.d);break;\n    case 'wday':wDay(d.d);draw(1);break;\n    case 'whalf':W.half=d.v;draw(1);break;\n    case 'wrmf':FILES.splice(+d.i,1);draw(1);break;\n    case 'wsend':wSend(b);break;\n    case 'utype':W.utype=d.k;W.umsg='';draw(1);break;\n    case 'usend':uSend(b);break;\n    case 'copts':cOpts();break;\n    case 'cview':C.view=d.v;C.cur=d.v==='year'?C.sel.slice(0,4)+'-01-01':d.v==='week'?add(C.sel,-((pd(C.sel).getDay()+6)%7)):C.sel.slice(0,8)+'01';closeSheet();draw(1);break;\n    case 'cwho':C.who=d.v;closeSheet();draw(1);break;\n    case 'cnav':calNav(+d.d);break;\n    case 'ctoday':C.sel=TODAY;C.cur=C.view==='year'?TODAY.slice(0,4)+'-01-01':C.view==='week'?add(TODAY,-((pd(TODAY).getDay()+6)%7)):TODAY.slice(0,8)+'01';draw(1);break;\n    case 'cday':C.sel=d.d;draw(1);break;\n    case 'cmonth':C.view='month';C.cur=d.d;C.sel=d.d.slice(0,7)===TODAY.slice(0,7)?TODAY:d.d;draw(1);break;\n    case 'capply':W=blankW();W.dates=[d.d];W.m=d.d.slice(0,8)+'01';FILES=[];location.hash='#apply';break;\n    case 'dec':{const r=PEND[+d.i];const n=$('note'+d.i);if(r)decide(r,d.v,n?n.value:'',b);break}\n    case 'undo':{const r=HIST[+d.i];if(r)decide(r,'undo','',b);break}\n    case 'ssave':sSave(+d.id,b);break;\n    case 'setsave':setSave();break;\n    case 'repcsv':repCsv();break;\n    case 'hadd':{const dt=$('h_d').value;if(!okd(dt))return;HOL=HOL.filter(h=>h.date!==dt);HOL.push({date:dt,name:$('h_n').value.trim().slice(0,60)||x('Cuti umum','Public holiday')});HOL.sort((p,q)=>p.date.localeCompare(q.date));draw(1);break}\n    case 'hdel':HOL.splice(+d.i,1);draw(1);break;\n  }\n});\ndocument.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.w;if(k){W[k]=e.target.value;if(k==='ureason'){const b=document.querySelector('[data-act=usend]');if(b)b.disabled=!(isWork(TODAY)&&W.utype)}}});\ndocument.addEventListener('change',e=>{\n  if(e.target.id==='repM'&&/^\\d{4}-\\d{2}$/.test(e.target.value)){REP.month=e.target.value;REP.data=null;e.target.blur();draw(1);return}\n  const f=e.target.dataset&&e.target.dataset.file;if(!f||!e.target.files.length)return;\n  const list=[...e.target.files];\n  if(f==='w'){FILES.push(...list);draw(1)}\n  else{const m=$('rmsg'),id=e.target.dataset.id;m.textContent=x('Memuat naik\u2026','Uploading\u2026');upload(id,list).then(async bad=>{await load(true);reqSheet(id);const m2=$('rmsg');if(m2)m2.textContent=bad.join('; ')})}\n});\ndocument.addEventListener('submit',e=>{\n  if(e.target.id!=='pinForm')return;e.preventDefault();\n  const m=$('pinMsg'),cur=$('pinCur').value,pin=$('pinNew').value;m.className='msg';\n  if(!/^\\d{4,8}$/.test(pin)){m.textContent=x('PIN baharu mesti 4\u20138 digit.','The new PIN must be 4\u20138 digits.');return}\n  call('/api/pin',{current:cur,pin}).then(v=>{if(v.error){m.textContent=v.error;return}$('pinCur').value=$('pinNew').value='';m.className='okmsg';m.textContent=x('PIN ditukar.','PIN changed.')}).catch(()=>{m.textContent=x('Tiada sambungan.','No connection.')});\n});\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});\n$('bell').addEventListener('click',()=>{location.hash=S.admin?'#approvals':'#requests'});\n$('loginForm').addEventListener('submit',e=>{\n  e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;$('loginMsg').textContent='';\n  call('/api/login',{code:$('code').value,pin:$('pin').value}).then(v=>{if(v.error){$('loginMsg').textContent=v.error;return}$('pin').value='';load(true)}).catch(()=>{$('loginMsg').textContent=x('Tiada sambungan. Cuba lagi.','No connection. Try again.')}).then(()=>{b.disabled=false});\n});\naddEventListener('hashchange',route);\ndocument.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.loaded)load()});\nsetInterval(()=>{if(!document.hidden&&S.loaded)load()},90000);\nsetInterval(()=>{const c=$('clk');if(c)c.textContent=clockText()},1000);\n(function ver(){const t=document.querySelector('meta[name=app-version]'),v=t&&t.content;if(!v)return;let c=0;const o=()=>{if(document.hidden||Date.now()-c<6e4)return;c=Date.now();fetch('/api/version',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.v&&j.v!==v&&!$('sheet').classList.contains('on')&&S.view!=='apply')location.reload()}).catch(()=>{})};document.addEventListener('visibilitychange',o);setInterval(o,3e5)})();\nchrome();\nS.view=(location.hash.slice(1)||'home');\nload(true).then(route);\n})();\n", "admin.js": `(()=>{function W(e){let t=e==null?"":String(e);return/^[=+\\-@\\t\\r]/.test(t)&&(t="'"+t),/[",\\r\\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}var k=e=>e.map(W).join(",");var L=e=>(e<10?"0":"")+e,E=e=>new Date(e+288e5),w=e=>E(e).toISOString().slice(0,10),_=e=>w(e-18e6),f=e=>E(e).toISOString().slice(11,16);var m=(e,t)=>f(e)+(t&&w(e)!==t?" (+1)":"");function F(){let e=document.querySelector("meta[name=app-version]"),t=e&&e.content;if(!t)return;let n=0,o=()=>{document.hidden||Date.now()-n<6e4||(n=Date.now(),fetch("/api/version",{cache:"no-store"}).then(i=>i.json()).then(i=>{i&&i.v&&i.v!==t&&!document.querySelector("dialog[open]")&&location.reload()}).catch(()=>{}))};document.addEventListener("visibilitychange",o),setInterval(o,5*6e4)}var a=e=>document.getElementById(e),h=[],O="today",N={},C=0,p=null,S=!1,g=()=>_(Date.now()),R=(e,t)=>e?m(e,t):"\\u2014",M=e=>{let t=Math.round(e/6e4);return Math.floor(t/60)+"j "+L(t%60)+"m"},v=e=>e.split("-").reverse().join("/");function s(e,t,...n){let o=document.createElement(e);for(let i in t||{})i==="text"?o.textContent=t[i]:i==="cls"?o.className=t[i]:o.setAttribute(i,t[i]);for(let i of n)i!=null&&i!==!1&&o.appendChild(typeof i=="object"?i:document.createTextNode(String(i)));return o}var d=(e,t)=>s("span",{cls:"pill"+(t?" "+t:""),text:e});function x(e,t){let n=String(e||"?").trim().split(/\\s+/),o=(n[0][0]+(n.length>1?n[n.length-1][0]:"")).toUpperCase(),i=0;for(let u of String(e))i=i*31+u.charCodeAt(0)|0;return s("div",{cls:"who"},s("span",{cls:"av av"+Math.abs(i)%6,text:o,"aria-hidden":"true"}),s("div",null,s("b",{text:e}),t?s("div",{cls:"muted small",text:t}):null))}var G=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],V=["Jan","Feb","Mac","Apr","Mei","Jun","Julai","Ogos","Sep","Okt","Nov","Dis"];function I(){let e=Date.now(),t=new Date(e+288e5);a("hClock").textContent=f(e),a("hDate").textContent=G[t.getUTCDay()]+", "+t.getUTCDate()+" "+V[t.getUTCMonth()]+" "+t.getUTCFullYear()}I();setInterval(I,15e3);function r(e,t){let n={method:t?"POST":"GET",credentials:"same-origin",headers:{"X-Req":"1"}};return t&&(n.headers["Content-Type"]="application/json",n.body=JSON.stringify(t)),fetch("/api/admin/"+e,n).then(o=>o.json().catch(()=>({})).then(i=>(i._status=o.status,o.status===401&&e!=="login"&&e!=="state"&&D(!1),i)))}function l(e,t,n){let o=a(e);o.textContent=t||"",o.className="msg "+(n||"err"),o.hidden=!t}function c(e,t,n){e.textContent="",e.appendChild(s("tr",null,s("td",{colspan:t,cls:"empty",text:n})))}function $(e,t){let n=s("a",{href:URL.createObjectURL(new Blob(["\\uFEFF"+t],{type:"text/csv;charset=utf-8"})),download:e});document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3)}function D(e){S=e,clearInterval(C),a("boot").hidden=!0,a("tabs").hidden=!0,a("logoutBtn").hidden=!0,document.querySelectorAll(".tab").forEach(t=>t.hidden=!0),a("authView").hidden=!1,a("authTitle").textContent=e?"Tetapkan kata laluan admin":"Log masuk admin",a("authSub").textContent=e?"Kali pertama: pilih kata laluan admin (min. 10 aksara). Simpan di tempat selamat.":"Untuk Dr. / pengurus klinik sahaja.",a("pw2Wrap").hidden=!e,a("pw").setAttribute("autocomplete",e?"new-password":"current-password"),a("authBtn").textContent=e?"Simpan & masuk":"Log masuk",a("pw").focus()}function U(){a("boot").hidden=!0,a("authView").hidden=!0,a("tabs").hidden=!1,a("logoutBtn").hidden=!1,K().then(()=>j(O))}a("authForm").addEventListener("submit",e=>{e.preventDefault(),l("authMsg","");let t=a("pw").value;if(S&&t!==a("pw2").value)return l("authMsg","Kata laluan tidak sama.");a("authBtn").disabled=!0,r(S?"setup":"login",{password:t}).then(n=>{if(n.error)return l("authMsg",n.error);if(n.step==="code"){a("pw").value="";location.href="/admin/verify";return}a("pw").value=a("pw2").value="",U()}).catch(()=>l("authMsg","Tiada sambungan.")).then(()=>{a("authBtn").disabled=!1})});a("logoutBtn").addEventListener("click",()=>r("logout",{}).then(()=>D(!1)));var Z={today:y,records:b,monthly:P,staff:T,settings:q};function j(e){O=e,document.querySelectorAll("#tabs button").forEach(t=>t.setAttribute("aria-selected",String(t.dataset.tab===e))),document.querySelectorAll(".tab").forEach(t=>t.hidden=t.id!=="tab-"+e),clearInterval(C),Z[e](),e==="today"&&(C=setInterval(()=>{document.hidden||y()},6e4))}a("tabs").addEventListener("click",e=>{let t=e.target.closest("button[data-tab]");t&&j(t.dataset.tab)});function K(){return r("staff").then(e=>{h=e.rows||[];let t=(n,o)=>{n.textContent="",o&&n.appendChild(s("option",{value:"",text:"Semua staff"}));for(let i of h)n.appendChild(s("option",{value:i.id,text:i.code+" \\xB7 "+i.name+(i.active?"":" (tidak aktif)")}))};t(a("rStaff"),!0),t(a("mpStaff"),!1)})}a("todayDay").value=g();a("todayDay").addEventListener("change",y);a("todayRefresh").addEventListener("click",y);function y(){let e=a("todayDay").value||g();return r("today?day="+e).then(t=>{if(t.error)return;a("todayTitle").textContent=e===t.today?"Hari ini \\xB7 "+v(e):v(e);let n=a("todayBody"),o={in:0,out:0,absent:0,late:0};if(n.textContent="",a("todayUpdated").textContent="Dikemas kini "+f(Date.now()),!t.rows.length)return A(o,0),c(n,7,"Belum ada staff. Tambah di tab Staff.");for(let i of t.rows){o[i.status]++,i.late>0&&o.late++;let u=i.ms+(i.open&&i.live?Math.max(0,t.now-i.openSince):0),H=s("span",{cls:"row"},i.late>0&&d("Lewat "+i.late+" min","late"),i.open&&!i.live&&d("Tiada clock out","warn"),i.flags.includes("peranti")&&d("Peranti lain","warn"),i.flags.includes("manual")&&d("Manual","out")),J=i.status==="in"?d(i.live?"Bertugas":"Masuk",i.live?"st live":"st"):i.status==="out"?d("Keluar","st out"):d("Belum masuk","st absent");n.appendChild(s("tr",null,s("td",null,x(i.name,i.code+(i.role?" \\xB7 "+i.role:""))),s("td",null,J),s("td",{text:i.shift_start}),s("td",{text:R(i.firstIn,e)}),s("td",{text:i.open?"\\u2014":R(i.lastOut,e)}),s("td",{cls:"num",text:i.firstIn?M(u):"\\u2014"}),s("td",null,H)))}A(o,t.rows.length)})}function A(e,t){let n=i=>(t?Math.round(i/t*100):0)+"%";a("kIn").textContent=e.in,a("kDone").textContent=e.out,a("kAbsent").textContent=e.absent,a("kLate").textContent=e.late,a("mIn").style.width=n(e.in),a("mDone").style.width=n(e.out),a("mAbsent").style.width=n(e.absent),a("mLate").style.width=n(e.late);let o=e.in+e.out;a("todaySub").textContent=t?o+" daripada "+t+" staff hadir ("+n(o)+")"+(e.late?" \\xB7 "+e.late+" lewat":""):""}a("rTo").value=g();a("rFrom").value=new Date(Date.parse(g())-6*864e5).toISOString().slice(0,10);a("rGo").addEventListener("click",b);a("rCsv").addEventListener("click",()=>{let e=s("a",{href:"/api/admin/export.csv?from="+encodeURIComponent(a("rFrom").value)+"&to="+encodeURIComponent(a("rTo").value)});document.body.appendChild(e),e.click(),e.remove()});function b(){let e="from="+encodeURIComponent(a("rFrom").value)+"&to="+encodeURIComponent(a("rTo").value)+"&staff="+encodeURIComponent(a("rStaff").value);return r("punches?"+e).then(t=>{let n=a("recBody");if(n.textContent="",t.error)return c(n,8,t.error);if(!t.rows.length)return c(n,8,"Tiada rekod untuk tempoh ini.");for(let o of t.rows){N[o.id]=o;let i=s("span",{cls:"row"},o.source==="manual"&&d("Manual","out"),o.device_ok===0&&d("Peranti lain","warn"),!!o.note&&s("span",{cls:"small",text:o.note}),o.voided&&s("span",{cls:"small muted",text:"Batal: "+(o.void_note||"")})),u=o.lat!=null?s("a",{href:"https://www.google.com/maps?q="+o.lat+","+o.lng,target:"_blank",rel:"noopener noreferrer",text:o.dist+" m"}):o.dist!=null?o.dist+" m":"\\u2014";n.appendChild(s("tr",{cls:o.voided?"void":""},s("td",{text:v(o.day)}),s("td",{text:m(o.ts,o.day)}),s("td",null,x(o.name,o.code)),s("td",null,o.type==="in"?d("Masuk","st"):d("Keluar","st out")),s("td",{cls:"num"},u),s("td",{cls:"num",text:o.acc!=null?o.acc+" m":"\\u2014"}),s("td",null,i),s("td",null,o.voided?null:s("button",{cls:"btn ghost sm warn-text",type:"button","data-void":o.id,text:"Batal"}))))}})}a("recBody").addEventListener("click",e=>{let t=e.target.closest("[data-void]");if(!t)return;let n=N[t.dataset.void];a("voidForm").dataset.id=n.id,a("voidWho").textContent=n.name+" \\xB7 "+(n.type==="in"?"Masuk":"Keluar")+" \\xB7 "+v(n.day)+" "+m(n.ts,n.day),a("vNote").value="",l("vMsg",""),a("voidDlg").showModal()});a("voidForm").addEventListener("submit",e=>{e.preventDefault(),r("punch/"+a("voidForm").dataset.id+"/void",{note:a("vNote").value}).then(t=>{if(t.error)return l("vMsg",t.error);a("voidDlg").close(),b()})});a("addPunchBtn").addEventListener("click",()=>{a("mpDay").value=w(Date.now()),a("mpTime").value="",a("mpNote").value="",l("mpMsg",""),a("punchDlg").showModal()});a("punchForm").addEventListener("submit",e=>{e.preventDefault(),r("punch",{staff_id:a("mpStaff").value,type:a("mpType").value,day:a("mpDay").value,time:a("mpTime").value,note:a("mpNote").value}).then(t=>{if(t.error)return l("mpMsg",t.error);a("punchDlg").close(),b()})});a("mMonth").value=g().slice(0,7);a("mMonth").addEventListener("change",P);function P(){return r("summary?month="+a("mMonth").value).then(e=>{let t=a("monBody");if(t.textContent="",p=e,e.error)return c(t,8,e.error);if(!e.rows.length)return c(t,8,"Tiada data.");for(let n of e.rows)t.appendChild(s("tr",null,s("td",null,x(n.name,n.code+(n.active?"":" \\xB7 tidak aktif"))),s("td",{cls:"num",text:n.days}),s("td",{cls:"num",text:M(n.ms)}),s("td",{cls:"num",text:n.days?M(n.ms/n.days):"\\u2014"}),s("td",{cls:"num",text:n.lates}),s("td",{cls:"num",text:n.lateMin}),s("td",{cls:"num"},n.missing?d(String(n.missing),"warn"):"0"),s("td",{cls:"num"},n.flagged?d(String(n.flagged),"warn"):"0")))})}a("mCsv").addEventListener("click",()=>{if(!p||!p.rows)return;let e=[k(["Kod","Nama","Tarikh","Masuk pertama","Keluar terakhir","Jam","Minit lewat","Tiada clock out"])];for(let t of p.rows){for(let n of Object.keys(t.daily).sort()){let o=t.daily[n];e.push(k([t.code,t.name,n,o.in?f(o.in):"",o.out?m(o.out,n):"",(o.ms/36e5).toFixed(2),o.late,o.open?"Ya":""]))}e.push(k([t.code,t.name,"JUMLAH","","",(t.ms/36e5).toFixed(2),t.lateMin,t.missing]))}$("ringkasan-kehadiran-"+p.month+".csv",e.join(\`\\r
\`))});function T(){return K().then(()=>{let e=a("staffBody");if(e.textContent="",!h.length)return c(e,6,'Belum ada staff. Tekan "+ Tambah staff".');for(let t of h)e.appendChild(s("tr",null,s("td",null,x(t.name,t.code)),s("td",{text:t.role||"\\u2014"}),s("td",{text:t.shift_start}),s("td",null,t.active?d("Aktif","st"):d("Tidak aktif","st out")),s("td",null,t.has_device?d("Berdaftar","out"):s("span",{cls:"muted small",text:"Belum"})),s("td",null,s("span",{cls:"row"},s("button",{cls:"btn ghost sm",type:"button","data-edit":t.id,text:"Edit"}),s("button",{cls:"btn ghost sm",type:"button","data-pin":t.id,text:"Reset PIN"}),!!t.has_device&&s("button",{cls:"btn ghost sm",type:"button","data-dev":t.id,text:"Reset peranti"})))))})}var Y=e=>h.find(t=>String(t.id)===String(e));a("addStaffBtn").addEventListener("click",()=>{delete a("staffForm").dataset.id,a("staffDlgTitle").textContent="Tambah staff",a("fName").value="",a("fRole").value="",a("fShift").value="10:00",a("fCode").value="",a("fPin").value="",a("fActive").checked=!0,a("fNewOnly").hidden=!1,a("fActiveWrap").hidden=!0,l("staffMsg",""),a("staffDlg").showModal()});a("staffBody").addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let n=Y(t.dataset.edit||t.dataset.pin||t.dataset.dev);if(n){if(t.dataset.edit)a("staffForm").dataset.id=n.id,a("staffDlgTitle").textContent="Edit "+n.code,a("fName").value=n.name,a("fRole").value=n.role||"",a("fShift").value=n.shift_start,a("fActive").checked=!!n.active,a("fNewOnly").hidden=!0,a("fActiveWrap").hidden=!1,l("staffMsg",""),a("staffDlg").showModal();else if(t.dataset.pin)a("pinForm").dataset.id=n.id,a("pinWho").textContent=n.code+" \\xB7 "+n.name+" \\u2014 semua sesi lama akan dilog keluar.",a("pNew").value="",l("pinMsg",""),a("pinDlg").showModal();else if(t.dataset.dev){if(t.dataset.armed)return r("staff/"+n.id+"/reset-device",{}).then(T);t.dataset.armed="1",t.textContent="Sahkan reset?",setTimeout(()=>{delete t.dataset.armed,t.textContent="Reset peranti"},4e3)}}});a("staffForm").addEventListener("submit",e=>{e.preventDefault();let t=a("staffForm").dataset.id,n={name:a("fName").value,role:a("fRole").value,shift_start:a("fShift").value};t?n.active=a("fActive").checked:Object.assign(n,{code:a("fCode").value,pin:a("fPin").value}),r(t?"staff/"+t:"staff",n).then(o=>{if(o.error)return l("staffMsg",o.error);a("staffDlg").close(),T()})});a("pinForm").addEventListener("submit",e=>{e.preventDefault(),r("staff/"+a("pinForm").dataset.id+"/pin",{pin:a("pNew").value}).then(t=>{if(t.error)return l("pinMsg",t.error);a("pinDlg").close()})});function q(){r("settings").then(e=>{a("sGeo").checked=e.geofence==="1",a("sLat").value=e.clinic_lat,a("sLng").value=e.clinic_lng,a("sRad").value=e.radius_m,a("sAcc").value=e.max_acc,a("sGrace").value=e.grace_min}),r("audit").then(e=>{let t=a("auditList");t.textContent="";for(let n of(e.rows||[]).slice(0,60)){let o=new Date(n.ts+288e5).toISOString();t.appendChild(s("li",null,s("span",null,s("b",{text:n.action})," ",s("span",{cls:"muted",text:n.detail||""})),s("span",{cls:"muted",text:v(o.slice(0,10))+" "+o.slice(11,16)})))}t.children.length||t.appendChild(s("li",{cls:"muted",text:"Tiada aktiviti."}))})}a("useHere").addEventListener("click",()=>{if(!navigator.geolocation)return l("setMsg","Pelayar tidak menyokong lokasi.");l("setMsg","Mendapatkan lokasi\\u2026","ok"),navigator.geolocation.getCurrentPosition(e=>{a("sLat").value=e.coords.latitude.toFixed(7),a("sLng").value=e.coords.longitude.toFixed(7),l("setMsg","Lokasi diisi (\\xB1"+Math.round(e.coords.accuracy)+' m). Tekan "Simpan tetapan".',"ok")},()=>l("setMsg","Tidak dapat lokasi. Benarkan akses lokasi."),{enableHighAccuracy:!0,timeout:2e4,maximumAge:0})});a("setForm").addEventListener("submit",e=>{e.preventDefault(),r("settings",{geofence:a("sGeo").checked,clinic_lat:a("sLat").value,clinic_lng:a("sLng").value,radius_m:a("sRad").value,max_acc:a("sAcc").value,grace_min:a("sGrace").value}).then(t=>{l("setMsg",t.error||"Tetapan disimpan.",t.error?"err":"ok"),t.error||q()})});a("pwForm").addEventListener("submit",e=>{e.preventDefault(),r("password",{current:a("pwCur").value,password:a("pwNew").value}).then(t=>{if(t.error)return l("pwMsg",t.error);a("pwCur").value=a("pwNew").value="",l("pwMsg","Kata laluan ditukar. Sesi lain telah dilog keluar.","ok")})});document.addEventListener("click",e=>{let t=e.target.closest("[data-close]");t&&t.closest("dialog").close()});r("state").then(e=>e.authed?U():D(!!e.setup)).catch(()=>{a("boot").textContent="Tiada sambungan."});F();})();
`, "style.css": ':root{--bg: #f3f8f6;--surface: #fff;--ink: #143331;--text: #2f4a48;--muted: #6d8684;--line: #e4eeeb;--teal: #1aa597;--teal-600: #11887d;--teal-700: #0d6b63;--mint: #dff4ee;--mint-50: #f0faf7;--orange: #e8742f;--orange-50: #fff1e8;--red: #d64545;--red-50: #fdecec;--amber: #b7791f;--amber-50: #fdf5e6;--shadow: 0 10px 30px rgba(20, 70, 66, .08);--r: 18px;color-scheme:light}*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;min-height:100vh}button,input,select,textarea{font:inherit;color:inherit}h1,h2,h3{color:var(--ink);line-height:1.2;margin:0}[hidden]{display:none!important}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.bar{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}.bar img{width:34px;height:34px;border-radius:10px}.bar .t{flex:1;min-width:0}.bar .t b{display:block;color:var(--ink);font-size:15px}.bar .t small{color:var(--muted);font-size:12px}.wrap{max-width:560px;margin:0 auto;padding:16px}.wide{max-width:1180px}.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px;box-shadow:var(--shadow)}.card+.card{margin-top:14px}.muted{color:var(--muted)}.small{font-size:13px}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.grow{flex:1}label{display:block;font-size:13px;font-weight:600;color:var(--ink);margin:12px 0 6px}input[type=text],input[type=password],input[type=number],input[type=date],input[type=month],input[type=time],select,textarea{width:100%;padding:12px 14px;border:1px solid #cfdeda;border-radius:12px;background:#fff;min-height:46px}input:focus,select:focus,textarea:focus,button:focus-visible{outline:3px solid rgba(26,165,151,.3);outline-offset:1px;border-color:var(--teal)}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:12px;padding:11px 18px;min-height:44px;background:var(--teal);color:#fff;font-weight:600;cursor:pointer;text-decoration:none}.btn:hover{background:var(--teal-600)}.btn:disabled{opacity:.55;cursor:default}.btn.line{background:#fff;color:var(--teal-700);border:1px solid #cfdeda}.btn.line:hover{background:var(--mint-50)}.btn.ghost{background:transparent;color:var(--teal-700);padding:8px 10px;min-height:36px}.btn.danger{background:var(--red)}.btn.sm{padding:6px 12px;min-height:34px;font-size:13px;border-radius:10px}.btn.block{width:100%}.msg{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:14px}.msg.err{background:var(--red-50);color:#9b2c2c}.msg.ok{background:var(--mint);color:var(--teal-700)}.pill{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:600;background:var(--mint);color:var(--teal-700);white-space:nowrap}.pill.out{background:#eef2f1;color:var(--muted)}.pill.absent{background:var(--red-50);color:#9b2c2c}.pill.late{background:var(--amber-50);color:var(--amber)}.pill.warn{background:var(--orange-50);color:#a6501c}.hello h1{font-size:22px}.clock{font-variant-numeric:tabular-nums;font-size:44px;font-weight:700;color:var(--ink);letter-spacing:-.02em;margin-top:6px}.date{color:var(--muted)}.status{display:flex;align-items:center;gap:10px;margin-top:14px;padding:12px 14px;border-radius:14px;background:#eef2f1}.status.in{background:var(--mint);color:var(--teal-700)}.status .dot{width:10px;height:10px;border-radius:50%;background:var(--muted);flex:none}.status.in .dot{background:var(--teal);box-shadow:0 0 0 6px #1aa5972e}.punch{display:grid;place-items:center;margin:22px auto 6px;width:210px;height:210px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 35% 30%,#2fc3b3,var(--teal-700));color:#fff;box-shadow:0 18px 40px #0d6b6359,inset 0 -6px #0000001f;font-weight:800;font-size:24px;letter-spacing:.04em;transition:transform .12s;-webkit-tap-highlight-color:transparent}.punch small{display:block;font-size:13px;font-weight:500;letter-spacing:0;opacity:.9;margin-top:4px}.punch.out{background:radial-gradient(circle at 35% 30%,#f59a5f,#c4561a);box-shadow:0 18px 40px #c4561a59,inset 0 -6px #0000001f}.punch:active{transform:scale(.97)}.punch:disabled{filter:grayscale(.4);opacity:.75;cursor:progress}.hint{text-align:center;font-size:13px;color:var(--muted)}.list{list-style:none;margin:10px 0 0;padding:0}.list li{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid var(--line)}.list li:first-child{border-top:0}.list li.void{text-decoration:line-through;color:var(--muted)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.stat{background:var(--mint-50);border-radius:14px;padding:12px}.stat b{display:block;font-size:22px;color:var(--ink);font-variant-numeric:tabular-nums}.stat span{font-size:12px;color:var(--muted)}.done{text-align:center;padding:8px 0 2px}.done .big{font-size:34px;font-weight:800;color:var(--teal-700);font-variant-numeric:tabular-nums}.tabs{display:flex;gap:4px;overflow-x:auto;padding:0 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:63px;z-index:4;scrollbar-width:none}.tabs button{border:0;background:none;padding:12px 14px;font-weight:600;color:var(--muted);border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap}.tabs button[aria-selected=true]{color:var(--teal-700);border-bottom-color:var(--teal)}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}.kpi{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px}.kpi b{display:block;font-size:28px;color:var(--ink);font-variant-numeric:tabular-nums}.kpi span{font-size:13px;color:var(--muted)}.tbl-wrap{overflow-x:auto;margin:0 -18px;padding:0 18px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle}th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:600;white-space:nowrap}td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}tr.void td{color:var(--muted);text-decoration:line-through}.toolbar{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px}.toolbar>div{min-width:140px}.toolbar label{margin-top:0}.section-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap}.section-h h2{font-size:18px}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}dialog{border:0;border-radius:20px;padding:0;width:min(460px,calc(100vw - 32px));box-shadow:0 30px 80px #00000040}dialog::backdrop{background:#14333173}dialog form{padding:20px}dialog h3{font-size:18px}.dlg-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}.check{display:flex;align-items:center;gap:10px;margin-top:14px;font-weight:600;color:var(--ink)}.check input{width:20px;height:20px;accent-color:var(--teal)}.login{max-width:400px;margin:8vh auto 0}.login .logo{display:block;width:64px;height:64px;border-radius:18px;margin:0 auto 12px}.login h1{text-align:center;font-size:22px}.login p.sub{text-align:center;color:var(--muted);margin:6px 0 4px}.empty{text-align:center;color:var(--muted);padding:22px 0}@media (max-width: 760px){.kpis{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}.tabs{top:63px}th,td{padding:9px 6px}}@media (prefers-reduced-motion: reduce){*{transition:none!important}}.mt16{margin-top:16px}.mt10{margin:10px 0 0}.h17{font-size:17px}.section-h .row input{width:auto;min-height:38px;padding:6px 10px}td b{white-space:nowrap}td a{color:var(--teal-700)}.admin{--deep: #08332f;--gold: #d6b25e;--gold-600: #b8923f;--card-shadow: 0 1px 2px rgba(10, 50, 46, .06), 0 14px 36px rgba(10, 50, 46, .09);background:#eef4f2;position:relative}.admin .ico{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.adm-band{position:absolute;inset:0 0 auto;height:300px;z-index:0;background:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.5px) 0 0 / 22px 22px,radial-gradient(700px 280px at 88% -20%,rgba(214,178,94,.42),transparent 65%),radial-gradient(600px 300px at 0% 120%,rgba(26,165,151,.45),transparent 60%),linear-gradient(160deg,#062a27,#0b4f49 55%,#0f7a70);border-radius:0 0 28px 28px}.adm-band:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;border-radius:0 0 28px 28px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.55}.adm-top{position:sticky;top:0;z-index:10;background:#062a27d1;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border-bottom:1px solid rgba(255,255,255,.08)}.admin .bar{position:static;background:transparent;border:0;max-width:1180px;margin:0 auto;padding:14px 16px 10px}.admin .bar img{width:38px;height:38px;border-radius:12px;box-shadow:0 0 0 2px #d6b25ea6}.admin .bar .t b{color:#fff;font-size:16px;letter-spacing:.01em}.admin .bar .t small{color:#ffffff9e}.adm-clock{text-align:right;line-height:1.15}.adm-clock b{display:block;color:#fff;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.02em}.adm-clock small{color:var(--gold);font-size:12px;font-weight:600}.admin .bar .btn.ghost{color:#fff;background:#ffffff1a;border:1px solid rgba(255,255,255,.16);margin-left:6px}.admin .bar .btn.ghost:hover{background:#ffffff2e}.admin .tabs{position:static;max-width:1180px;margin:0 auto;padding:2px 16px 12px;gap:6px;background:transparent;border:0}.admin .tabs button{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:0;border-radius:99px;color:#ffffffb8;transition:background .15s,color .15s}.admin .tabs button:hover{color:#fff;background:#ffffff17}.admin .tabs button[aria-selected=true]{color:var(--deep);background:#fff;box-shadow:0 6px 18px #00000038}.admin .tabs button[aria-selected=true] .ico{color:var(--teal-600)}.admin main{position:relative;z-index:1;padding-top:22px;padding-bottom:40px}.admin #boot{color:#fffc}.admin .section-h{align-items:flex-end;margin-bottom:18px}.admin .section-h h2{color:#fff;font-size:26px;font-weight:800;letter-spacing:-.01em}.admin .section-h .sub{margin:4px 0 0;color:#ffffffb8;font-size:14px}.admin .section-h .row input{color-scheme:dark;background:#ffffff1a;border-color:#ffffff38;color:#fff;border-radius:10px}.admin .section-h .btn.line{background:#ffffff1a;border-color:#ffffff38;color:#fff}.admin .section-h .btn.line:hover{background:#fff3}.admin .section-h .btn:not(.line){background:linear-gradient(180deg,#e3c272,var(--gold-600));color:#1f1a0c;box-shadow:0 8px 22px #d6b25e59;padding:9px 18px;min-height:40px;font-size:14px}.admin .section-h .btn:not(.line):hover{filter:brightness(1.06)}.admin .btn{background:linear-gradient(180deg,#1fb3a4,var(--teal-600));box-shadow:0 6px 16px #11887d40;transition:filter .15s,transform .1s}.admin .btn:hover{filter:brightness(1.06)}.admin .btn:active{transform:translateY(1px)}.admin .btn.line{background:#fff;box-shadow:none}.admin .btn.ghost{background:transparent;box-shadow:none}.admin td .btn.ghost{background:var(--mint-50);color:var(--teal-700);min-height:30px;padding:5px 11px;font-size:12.5px}.admin td .btn.ghost:hover{background:var(--mint)}.admin td .btn.ghost.warn-text{background:var(--red-50);color:#a33a3a}.admin .btn.danger{background:linear-gradient(180deg,#e25656,#c03b3b);box-shadow:0 6px 16px #d6454540}.admin .card{border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:20px;box-shadow:var(--card-shadow)}.admin .card+.card{margin-top:16px}.admin .card .h17{font-size:17px;margin-bottom:4px;display:flex;align-items:center;gap:10px}.admin .card .h17:before{content:"";width:4px;height:18px;border-radius:4px;background:linear-gradient(180deg,var(--gold),var(--teal))}.card-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}.card-h h3{font-size:16px}.admin .kpis{gap:14px;margin-bottom:16px}.admin .kpi{--c: var(--teal);--c-bg: var(--mint);position:relative;overflow:hidden;border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:18px 18px 16px;box-shadow:var(--card-shadow)}.admin .kpi:after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:var(--c-bg);opacity:.55}.admin .kpi .ic{position:relative;z-index:1;display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--c-bg);color:var(--c);margin-bottom:12px}.admin .kpi .ic .ico{width:21px;height:21px}.admin .kpi b{position:relative;font-size:36px;font-weight:800;line-height:1;letter-spacing:-.02em}.admin .kpi>span:not(.ic){display:block;margin-top:6px;font-weight:600}.meter{height:6px;margin-top:14px;border-radius:99px;background:#edf3f1;overflow:hidden}.meter i{display:block;width:0;height:100%;border-radius:inherit;background:var(--c);transition:width .6s cubic-bezier(.2,.8,.2,1)}.admin .k-done{--c: #4f6f8f;--c-bg: #e8eef5}.admin .k-absent{--c: var(--red);--c-bg: var(--red-50)}.admin .k-late{--c: #c48a1c;--c-bg: #fbf0d9}.admin .tbl-wrap{margin:0 -20px;padding:0 20px}.admin table{border-collapse:separate;border-spacing:0}.admin th{background:#f4f8f7;color:#6a8582;font-size:11.5px;letter-spacing:.06em;padding:11px 12px;border-bottom:0}.admin th:first-child{border-radius:12px 0 0 12px}.admin th:last-child{border-radius:0 12px 12px 0}.admin td{padding:12px;border-bottom:1px solid #eef3f2}.admin tbody tr{transition:background .12s}.admin tbody tr:hover td{background:#f8fbfa}.admin tbody tr:last-child td{border-bottom:0}.admin td.empty{padding:40px 0}.admin .toolbar{margin-bottom:16px;padding-bottom:16px;border-bottom:1px dashed #e1ebe8}.who{display:flex;align-items:center;gap:11px;min-width:150px}.who b{color:var(--ink)}.av{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:12px;font-size:13px;font-weight:800;letter-spacing:.02em}.av0{background:#dff4ee;color:#0d6b63}.av1{background:#fbf0d9;color:#8a6212}.av2{background:#e8eef5;color:#3e5d7d}.av3{background:#fde8ef;color:#a23a5d}.av4{background:#ece8fb;color:#5b45a8}.av5{background:#e3f3fb;color:#1e6f93}.admin .pill{display:inline-flex;align-items:center;padding:4px 11px;font-size:12px}.admin .pill.st:before{content:"";width:7px;height:7px;margin-right:7px;border-radius:50%;background:currentColor}.admin .pill.live{background:#d4f3ea;color:#08735f}.admin .pill.live:before{animation:adm-pulse 1.8s ease-out infinite}@keyframes adm-pulse{0%{box-shadow:0 0 #08735f8c}70%{box-shadow:0 0 0 7px #08735f00}to{box-shadow:0 0 #08735f00}}.admin input[type=text],.admin input[type=password],.admin input[type=number],.admin input[type=date],.admin input[type=month],.admin input[type=time],.admin select{border-color:#d8e5e2;background:#fbfdfc;transition:border-color .15s,background .15s}.admin input:hover,.admin select:hover{border-color:#b9d2cd}.admin input:focus,.admin select:focus{background:#fff}.admin dialog{border-radius:24px;box-shadow:0 40px 100px #041e1c73}.admin dialog::backdrop{background:#062a278c;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.admin dialog form{padding:24px}.admin dialog h3{font-size:20px;font-weight:800;padding-bottom:12px;margin-bottom:4px;border-bottom:1px solid var(--line)}.admin .list li{padding:11px 0;border-top-color:#eef3f2}.admin .login{max-width:420px;margin-top:6vh}.admin .login .card{padding:32px 28px 28px;border-radius:26px;box-shadow:0 40px 90px #041e1c4d}.admin .login .logo{width:76px;height:76px;border-radius:22px;box-shadow:0 0 0 4px #fff,0 0 0 6px var(--gold),0 14px 30px #08332f4d;margin:-70px auto 18px}.admin .login h1{font-size:24px;font-weight:800}.admin .login .btn.block{min-height:50px;font-size:16px}.login-foot{text-align:center;color:var(--muted);font-size:12.5px;margin-top:16px}@media (max-width: 760px){.admin .bar{padding:12px 16px 8px}.admin .bar .t small,.adm-clock small,.admin .bar .lbl{display:none}.admin .bar .btn.ghost{padding:8px}.adm-clock b{font-size:17px}.admin .tabs{padding-bottom:10px}.admin .tabs button{padding:8px 13px}.admin .section-h h2{font-size:22px}.admin .kpis{gap:10px}.admin .kpi{padding:14px}.admin .kpi b{font-size:30px}.admin .kpi .ic{width:36px;height:36px;margin-bottom:10px}.admin .card{padding:16px}.admin .tbl-wrap{margin:0 -16px;padding:0 16px}.admin td{padding:10px 8px}}@media (prefers-reduced-motion: reduce){.admin .pill.live:before{animation:none}.meter i{transition:none}}\n', "icon.svg": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fc3b3"/><stop offset="1" stop-color="#0d6b63"/></linearGradient></defs><rect width="96" height="96" rx="22" fill="url(#g)"/><circle cx="48" cy="50" r="27" fill="none" stroke="#fff" stroke-width="7"/><path d="M48 34v17l11 7" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 14h7v7h7v7h-7v7h-7v-7h-7v-7h7z" fill="#fff"/></svg>', "manifest.webmanifest": "{\"name\": \"Staff \u00b7 Klinik Dr. Al Baghdadi\", \"short_name\": \"Staff Klinik\", \"description\": \"Attendance and leave for Klinik Dr. Al Baghdadi staff\", \"id\": \"/\", \"start_url\": \"/#home\", \"scope\": \"/\", \"display\": \"standalone\", \"orientation\": \"portrait\", \"background_color\": \"#f3f7f6\", \"theme_color\": \"#0d6b63\", \"lang\": \"en\", \"icons\": [{\"src\": \"/icon.svg\", \"sizes\": \"any\", \"type\": \"image/svg+xml\", \"purpose\": \"any\"}, {\"src\": \"/icon.svg\", \"sizes\": \"any\", \"type\": \"image/svg+xml\", \"purpose\": \"maskable\"}, {\"src\": \"https://klinikalbaghdadi.com/img/apple-touch-icon.png\", \"sizes\": \"180x180\", \"type\": \"image/png\"}]}" };

ASSETS["app.css"] = ":root{color-scheme:light dark;--bg:light-dark(#f3f7f6,#0f1413);--card:light-dark(#fff,#18201f);--card2:light-dark(#eaf1ef,#222c2a);--ink:light-dark(#10302d,#e9f1ef);--mu:light-dark(#5b6f6c,#9db0ac);--ln:light-dark(#dce6e3,#2b3735);--mint:light-dark(#0d6b63,#3fd0bd);--mx:light-dark(#0b6a61,#5fe0cc);--on:light-dark(#fff,#062420);--red:light-dark(#c4314b,#ff8a9d);--redbg:light-dark(#fde8ec,#47222b);--mbg:light-dark(#dcf3ee,#163a34);--amb:light-dark(#946200,#f0bd3a);--sh:light-dark(0 1px 2px rgba(16,48,45,.06),0 8px 24px rgba(16,48,45,.06),none)}\n*{box-sizing:border-box;min-width:0}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent}\nh1,h2,h3{margin:0;line-height:1.15;font-weight:700}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:2px solid var(--mint);outline-offset:2px}\n[hidden]{display:none!important}\n.ic{flex:none;vertical-align:middle}\n.mu{color:var(--mu);font-size:14px}\n.center{text-align:center}\n.m0{margin:0}.mt8{margin-top:8px}.mt12{margin-top:12px}.mt16{margin-top:16px}.mb0{margin-bottom:0}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n.top{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--ln);padding-top:env(safe-area-inset-top)}\n.top .in{max-width:720px;margin:0 auto;display:flex;align-items:center;gap:6px;padding:8px 12px 8px 16px}\n.ib{position:relative;width:44px;height:44px;border:0;background:none;color:var(--ink);display:grid;place-items:center;border-radius:10px;flex:none;text-decoration:none}\n.ib .b{position:absolute;top:5px;right:4px;min-width:18px;height:18px;border-radius:9px;background:var(--red);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;padding:0 4px}\n#st{max-width:720px;margin:0 auto;padding:0 16px 6px;font-size:13px;color:var(--mu)}\n#st:empty{display:none}\n\nmain{max-width:720px;margin:0 auto;padding:18px 16px calc(150px + env(safe-area-inset-bottom))}\n.h1{font-size:26px;letter-spacing:-.01em}\n.sub{color:var(--mu);font-size:14px;margin:4px 0 0}\n.btns{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 22px}\n.btns.end{justify-content:flex-end;margin-bottom:0}\n.btns.mid{justify-content:center;margin-bottom:0}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:9px 16px;border-radius:10px;border:1px solid var(--ln);background:var(--card);color:var(--ink);font-weight:500;font-size:15px;text-decoration:none}\n.btn.p{background:var(--mint);border-color:var(--mint);color:var(--on);font-weight:600}\n.btn.d{background:none;border-color:transparent}\n.btn.block{width:100%;margin-top:18px}\n.btn:disabled{opacity:.45;cursor:default}\n.lnk{background:none;border:0;padding:0;color:var(--mx);font-weight:600;text-decoration:underline;text-underline-offset:3px;font-size:inherit}\n.back{display:inline-flex;gap:6px;align-items:center;text-decoration:none}\n.h2{font-size:17px;margin:22px 0 10px}\n.card{background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:var(--sh)}\n.chip{display:inline-grid;place-items:center;min-width:30px;height:22px;padding:0 6px;border-radius:6px;color:#13161a;font-size:12px;font-weight:700;flex:none}\n.t-annual{background:#f2d518}.t-emergency{background:#93d36b}.t-sick{background:#7ee3c6}.t-hosp{background:#f6a463}.t-comp{background:#d3d7dc}.t-maternity{background:#f6a9c6}.t-paternity{background:#bcb7f7}.t-unpaid{background:#a9b1ba}.t-off{background:#a9b1ba}\n.ttl{display:flex;align-items:center;gap:10px;font-weight:600}\n.ttl.n{font-weight:500}\n.big{display:flex;align-items:baseline;gap:8px;margin:12px 0 8px}\n.big b{font-size:34px;font-weight:700;line-height:1}\n.big span{color:var(--mu)}\n.kv{display:flex;justify-content:space-between;gap:12px;font-size:14px;color:var(--mu);padding:2px 0}\n.kv b{color:var(--ink);font-weight:500;text-align:end}\n.empty{color:var(--mu);margin:0;padding:6px 0}\n.alert{display:flex;gap:10px;align-items:center;background:var(--mbg);color:var(--ink);border-radius:12px;padding:14px 16px;text-decoration:none;font-weight:600;margin-bottom:12px}\n.alert.g{background:var(--card2)}\n.att{display:flex;align-items:center;gap:12px}\n.att .dot{width:12px;height:12px;border-radius:50%;background:var(--mu);flex:none}\n.att .dot.in{background:var(--mint);box-shadow:0 0 0 4px var(--mbg)}\n.att .t{flex:1}\n.hol{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--ln)}\n.hol:last-child{border:0}\n.hol b{font-weight:500}\n.hol span{color:var(--mu);white-space:nowrap}\n\n.login{max-width:420px;margin:0 auto;padding:28px 16px}\n.login .lg{width:56px;height:56px;display:block;margin:0 auto 12px}\n.login .h1,.login .sub{text-align:center}\n.msg{margin:10px 0 0;color:var(--red);font-size:14px;font-weight:600}\n.msg:empty{display:none}\n\n.nav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--ln);padding-bottom:env(safe-area-inset-bottom)}\n.nav .in{max-width:720px;margin:0 auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:end;height:66px}\n.nav a,.nav button{display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--mu);font-size:12px;text-decoration:none;background:none;border:0;padding:8px 0;min-height:56px;justify-content:center}\n.nav [aria-current]{color:var(--mx)}\n.nav .fab{position:relative;top:-14px;color:var(--ink)}\n.fab i{width:56px;height:56px;border-radius:50%;background:var(--mint);color:var(--on);display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.3)}\n\n.sheet{position:fixed;inset:0;z-index:50;display:none}\n.sheet.on{display:block}\n.sheet .bd{position:absolute;inset:0;background:rgba(0,0,0,.55)}\n.sheet .pn{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;background:var(--card);border-radius:18px 18px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));max-width:720px;margin:0 auto}\n.sheet.full .pn{top:0;max-height:none;border-radius:0;padding-top:calc(16px + env(safe-area-inset-top))}\n.sh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.sh h2{font-size:19px}\n.sh.m0{margin:0}\n.x{width:44px;height:44px;border-radius:12px;border:1px solid var(--mint);background:none;color:var(--ink);display:grid;place-items:center;flex:none}\n.x.g{border-color:var(--ln)}\n.mi{display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;color:var(--ink);text-decoration:none;font-size:15px}\n.mi[aria-current]{background:var(--mbg);color:var(--mx);font-weight:600}\n.mg{font-size:12px;font-weight:700;color:var(--mu);margin:14px 12px 4px;letter-spacing:.02em}\n.foot{border-top:1px solid var(--ln);margin-top:20px;padding-top:14px}\n\n.lbl{display:block;font-size:14px;font-weight:600;margin:16px 0 6px}\n.lbl small{font-weight:400;color:var(--mu)}\n.lbl.f{margin-top:0}\n.fi{display:block;width:100%;min-height:46px;padding:10px 12px;border:1px solid var(--ln);border-radius:10px;background:var(--bg);font-size:16px}\ntextarea.fi{resize:vertical;min-height:90px}\n.opt{display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border:1px solid var(--ln);border-radius:12px;background:var(--card);margin-bottom:10px;text-align:start;font-size:15px;font-weight:500;color:var(--ink)}\n.opt .r{width:20px;height:20px;border-radius:50%;border:2px solid var(--mu);flex:none;display:grid;place-items:center}\n.opt[aria-checked=true]{border-color:var(--mint);box-shadow:0 0 0 1px var(--mint)}\n.opt[aria-checked=true] .r{border-color:var(--mint)}\n.opt[aria-checked=true] .r::after{content:\"\";width:10px;height:10px;border-radius:50%;background:var(--mint)}\n.opt .av{margin-left:auto;color:var(--mu);font-size:13px;font-weight:400;white-space:nowrap}\n.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0 18px}\n.steps div{border-top:3px solid var(--ln);padding-top:6px;font-size:12px;color:var(--mu)}\n.steps .on{border-color:var(--mint);color:var(--ink);font-weight:600}\n.wf{position:fixed;left:0;right:0;bottom:calc(66px + env(safe-area-inset-bottom));z-index:25;background:var(--bg);border-top:1px solid var(--ln)}\n.wf .in{max-width:720px;margin:0 auto;display:flex;justify-content:space-between;gap:10px;padding:10px 16px}\n.seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:var(--card2);padding:4px;border-radius:10px;margin-top:12px}\n.seg.m0{margin:0}\n.seg button{min-height:40px;border:0;border-radius:8px;background:none;font-size:14px;font-weight:500;color:var(--ink)}\n.seg button[aria-pressed=true]{background:var(--mint);color:var(--on);font-weight:600}\n.chk{background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:14px 16px;margin-top:18px}\n.chk.s{margin-top:8px}\n.chk h3{font-size:16px;margin-bottom:8px}\n.chk dl{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:4px 10px;margin:0;font-size:14px}\n.chk dt{color:var(--mu)}\n.chk dd{margin:0}\n.note{display:flex;gap:8px;align-items:flex-start;background:var(--card2);border-radius:10px;padding:10px 12px;margin-top:12px;font-size:14px}\n.warn{color:var(--red);font-weight:600}\n.files{margin-top:8px;display:grid;gap:6px}\n.fil{display:flex;align-items:center;gap:8px;font-size:14px;background:var(--card2);border-radius:8px;padding:8px 10px}\n.fil a{color:var(--mx)}\n.fil .mu,.fil .lnk{margin-left:auto}\n.up{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 14px;border:1px dashed var(--mu);border-radius:10px;cursor:pointer;font-size:15px;margin-top:4px}\n.up input{position:absolute;width:1px;height:1px;opacity:0}\n.ok{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--mint);color:var(--on);margin:0 auto 12px}\n.done{text-align:center;padding:28px 16px}\n\n.ctb{display:flex;align-items:center;gap:4px;margin-bottom:12px}\n.ctb h2{font-size:17px;flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ctb .btn{padding:8px 12px}\n.ctb .ib{width:40px}\n.gr{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}\n.gr .dh{text-align:center;font-size:12px;font-weight:600;color:var(--mu);padding:4px 0}\n.dc{position:relative;min-height:58px;border:0;border-radius:8px;background:none;color:var(--ink);padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:15px}\n.dc.rest{background:var(--card2);color:var(--mu)}\n.dc.hol{background:var(--redbg);color:var(--red)}\n.dc.mine{background:var(--mbg)}\n.dc.today .n{outline:2px solid var(--mint);border-radius:6px;padding:0 5px}\n.dc.sel{box-shadow:inset 0 0 0 2px var(--ink)}\n.dc .bars{display:flex;gap:2px;flex-wrap:wrap;justify-content:center;width:100%;padding:0 3px}\n.dc .bars i{height:4px;flex:1 1 30%;max-width:44%;border-radius:2px}\n.dc .bars i.p{opacity:.45}\n.dc .more{font-size:11px;color:var(--mu)}\n.c0{min-height:1px}\n.pick{padding:12px}\n.pick .dc{min-height:46px;justify-content:center}\n.pick .dc.on{background:var(--mint);color:var(--on);font-weight:700}\n.pick .dc .dot{width:5px;height:5px;border-radius:50%;background:#e9b308;position:absolute;bottom:5px}\n.yr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px 12px}\n.ym{border:0;background:none;padding:0;text-align:start;color:var(--ink)}\n.ym b{display:block;font-size:14px;margin-bottom:4px}\n.ym .gr{gap:1px}\n.ym span{font-size:10px;text-align:center;line-height:17px;border-radius:50%;color:var(--mu)}\n.ym span.w{color:var(--ink)}\n.ym span.h{background:var(--red);color:#fff}\n.ym span.l{background:var(--mint);color:var(--on)}\n.ym span.t{outline:1px solid var(--ink)}\n.day{margin-top:16px}\n.day h3{font-size:17px;margin-bottom:10px}\n.ev{border-radius:10px;padding:10px 12px;margin-bottom:8px;font-size:14px}\n.ev.h{background:var(--redbg)}\n.ev.h b{color:var(--red)}\n.ev.l{background:var(--card);border:1px solid var(--ln);display:flex;align-items:center;gap:10px}\n.ev.l.p{border-style:dashed}\n.ev.l b{font-weight:600}\n.ev.l .mu{margin-left:auto}\n\n.rq{display:flex;gap:12px;align-items:center;width:100%;text-align:start;background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:14px;margin-bottom:10px;color:var(--ink)}\n.rq .t{flex:1}\n.rq .t b{display:block;font-weight:600;font-size:15px}\n.st{display:inline-block;font-size:12px;font-weight:600;border-radius:99px;padding:2px 9px;border:1px solid;white-space:nowrap}\n.st.pending{color:var(--amb);border-color:var(--amb)}\n.st.approved{background:var(--mint);border-color:var(--mint);color:var(--on)}\n.st.rejected{color:var(--red);border-color:var(--red)}\n.st.cancelled{color:var(--mu);border-color:var(--ln)}\n.st.cancelreq{color:#d9822b;border-color:#d9822b}\n.cb{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:15px}\n.cb input{width:20px;height:20px;accent-color:var(--mint);margin:0}\n.ap{border-left:4px solid var(--amb)}\n.ap .act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}\n.ap .act input{flex:1 1 200px}\n.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}\n.ents{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:0 10px}\n.ents .lbl{font-size:13px}\n.wdays{display:flex;flex-wrap:wrap;gap:4px 16px}\n.h18{font-size:18px}\nbody.lock{overflow:hidden}\n\n.top{background:light-dark(#0d6b63,#0f1413);border-bottom:1px solid light-dark(#0d6b63,var(--ln));color:#fff}\n.top .in{gap:8px}\n.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;margin-right:auto;min-width:0}\n.brand img{width:38px;height:38px;border-radius:11px;flex:none;box-shadow:0 0 0 2px rgba(255,255,255,.25)}\n.brand span{display:flex;flex-direction:column;min-width:0;line-height:1.2}\n.brand b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.brand small{font-size:12px;opacity:.8}\n.top .ib{color:#fff}\n.lang{min-height:34px;min-width:44px;padding:0 10px;border-radius:99px;border:1px solid rgba(255,255,255,.45);background:transparent;color:#fff;font-size:13px;font-weight:700;letter-spacing:.03em}\n#st{color:#fff;opacity:.85}\n.pad{padding:40px 0}\n.foot2{margin-top:14px;font-size:13px}\n.login .lang{color:var(--ink);border-color:var(--ln)}\n.greet{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap}\n.clockc{padding:18px 16px 16px;text-align:center;position:relative;overflow:hidden}\n.clockc .when{font-size:44px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.05}\n.clockc .date{color:var(--mu);font-size:14px;margin-top:2px}\n.state{display:inline-flex;align-items:center;gap:8px;margin-top:12px;padding:6px 12px;border-radius:99px;background:var(--card2);font-size:14px;font-weight:600}\n.state i{width:9px;height:9px;border-radius:50%;background:var(--mu)}\n.state.in{background:var(--mbg);color:var(--mx)}\n.state.in i{background:var(--mint);box-shadow:0 0 0 4px color-mix(in srgb,var(--mint) 25%,transparent)}\n.punch{display:grid;place-items:center;width:168px;height:168px;margin:18px auto 8px;border-radius:50%;border:0;background:radial-gradient(circle at 35% 30%,#2fc3b3,#0d6b63);color:#fff;font-weight:800;font-size:21px;letter-spacing:.03em;box-shadow:0 14px 34px rgba(13,107,99,.35),inset 0 -5px rgba(0,0,0,.12)}\n.punch small{display:block;font-size:12.5px;font-weight:500;letter-spacing:0;opacity:.92;margin-top:4px}\n.punch.out{background:radial-gradient(circle at 35% 30%,#f59a5f,#c4561a);box-shadow:0 14px 34px rgba(196,86,26,.35),inset 0 -5px rgba(0,0,0,.12)}\n.punch.arm{outline:4px solid color-mix(in srgb,#c4561a 35%,transparent);outline-offset:4px}\n.punch:active{transform:scale(.97)}\n.punch:disabled{opacity:.7;cursor:progress}\n.hint{font-size:13px;color:var(--mu);margin:4px 0 0}\n.okmsg{margin:10px 0 0;color:var(--mx);font-weight:600;font-size:14px}\n.okmsg:empty{display:none}\n.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}\n.stats div{background:var(--card2);border-radius:12px;padding:10px 6px}\n.stats b{display:block;font-size:20px}\n.stats span{font-size:12px;color:var(--mu)}\n.punches{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}\n.punches span{font-size:13px;background:var(--card2);border-radius:99px;padding:3px 10px}\n.punches span.v{text-decoration:line-through;opacity:.6}\n.quick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:4px 0 18px}\n.quick a,.quick button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:14px;background:var(--card);border:1px solid var(--ln);color:var(--ink);text-decoration:none;font-size:13px;font-weight:600;text-align:center;box-shadow:var(--sh)}\n.quick .ic{color:var(--mx)}\n.bals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.bals .card{margin:0;padding:14px}\n.bals .big{margin:10px 0 2px}\n.bals .big b{font-size:28px}\n.bals .mu{font-size:13px}\n.bals .bar{height:6px;background:var(--card2);border-radius:99px;margin-top:10px;display:flex;overflow:hidden}\n.bals .bar i{background:var(--mint)}\n.bals .bar u{background:var(--amb);opacity:.7}\n.bals .w100{width:100%}\n.sec{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:22px 0 10px}\n.sec .h2{margin:0}\n.sec a,.sec button{font-size:14px}\n.qa{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--ln)}\n.qa:last-child{border:0;padding-bottom:0}\n.qa .t{flex:1}\n.qa .t b{display:block;font-size:15px}\n.qa .act{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}\n.qa .btn{min-height:38px;padding:6px 12px;font-size:14px}\n.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;text-align:center}\n.kpis div{background:var(--card2);border-radius:12px;padding:10px 4px}\n.kpis b{display:block;font-size:22px}\n.kpis span{font-size:12px;color:var(--mu)}\n.install{display:flex;align-items:center;gap:12px;border:1px dashed var(--mint);background:var(--mbg)}\n.install .t{flex:1;font-size:14px}\n.install .t b{display:block;font-size:15px}\n.rep{width:100%;border-collapse:collapse;font-size:14px}\n.rep th,.rep td{padding:8px 6px;border-bottom:1px solid var(--ln);text-align:end;white-space:nowrap}\n.rep th:first-child,.rep td:first-child{text-align:start;white-space:normal}\n.rep th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.rows{display:grid;gap:10px}\n.pinf .two{margin-top:4px}\n.seg2{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:var(--card2);padding:4px;border-radius:10px}\n.seg2 button{min-height:40px;border:0;border-radius:8px;background:none;font-weight:600;color:var(--ink)}\n.seg2 button[aria-pressed=true]{background:var(--mint);color:var(--on)}\n.nav a,.nav button{font-weight:500}\n.fab i{background:var(--mint);color:var(--on)}\n.btn.p{background:var(--mint);border-color:var(--mint);color:var(--on)}\n.st.approved{background:var(--mint);border-color:var(--mint);color:var(--on)}\n.pick .dc.on{background:var(--mint);color:var(--on)}\n.ym span.l{background:var(--mint);color:var(--on)}\n.ok{background:var(--mint);color:var(--on)}\n@media(max-width:360px){.clockc .when{font-size:38px}.punch{width:150px;height:150px}.kpis b{font-size:19px}}\n\n/* ---- v3 look ---- */\n.hero{margin:-18px -16px 0;padding:20px 20px 78px;background:linear-gradient(160deg,#0d6b63 0%,#13877b 55%,#1aa597 100%);color:#fff;position:relative;overflow:hidden}\n.hero::after{content:\"\";position:absolute;right:-60px;top:-40px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.07)}\n.hero::before{content:\"\";position:absolute;right:40px;bottom:-90px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.06)}\n.hero h1{font-size:27px;line-height:1.15;margin:4px 0 6px;position:relative;z-index:1}\n.hero .hd{margin:0;font-size:13px;opacity:.85;position:relative;z-index:1}\n.hero .hs{margin:0;font-size:14px;opacity:.9;position:relative;z-index:1}\n@media (prefers-color-scheme:dark){.hero{background:linear-gradient(160deg,#0b4f49,#0f675e)}}\n.lift{margin-top:-60px;position:relative;z-index:2}\n.lift+.tiles,.tiles{margin-top:4px}\n.clockc{border-radius:22px;padding:22px 16px 18px}\n.clockc .when{font-size:46px}\n.state.done{background:var(--card2);color:var(--ink)}\n.state.done i{background:var(--mx)}\n.punch{width:178px;height:178px;margin:20px auto 10px;transition:transform .12s}\n.punch>span{display:flex;flex-direction:column;align-items:center;gap:2px}\n.punch b{font-size:22px;letter-spacing:.04em}\n.punch .ic{opacity:.95;margin-bottom:2px}\n.punch:not(.out):not(:disabled){animation:pulse 2.4s ease-in-out infinite}\n@keyframes pulse{0%,100%{box-shadow:0 14px 34px rgba(13,107,99,.35),0 0 0 0 rgba(26,165,151,.35)}50%{box-shadow:0 14px 34px rgba(13,107,99,.35),0 0 0 16px rgba(26,165,151,0)}}\n.hint{display:flex;align-items:center;justify-content:center;gap:5px}\n.punches span.in{background:var(--mbg);color:var(--mx)}\n.punches span.out{background:light-dark(#fdeee4,#3a2518);color:light-dark(#a4481a,#f2a978)}\n.stats div.lt b{color:var(--amb)}\n.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:14px 0 6px}\n.tl{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px;border-radius:16px;background:var(--card);border:1px solid var(--ln);color:var(--ink);text-decoration:none;font-size:12.5px;font-weight:600;text-align:center;box-shadow:var(--sh);line-height:1.2}\n.tl i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;color:#fff}\n.tl.t1 i{background:linear-gradient(135deg,#1aa597,#0d6b63)}\n.tl.t2 i{background:linear-gradient(135deg,#f59a5f,#d8622a)}\n.tl.t3 i{background:linear-gradient(135deg,#8f88ef,#5b54c9)}\n.tl.t4 i{background:linear-gradient(135deg,#f2c94c,#d49b00)}\n.nextl{display:flex;align-items:center;gap:12px;width:100%;text-align:start;margin-top:12px;border-left:5px solid var(--mint);color:var(--ink);font:inherit;cursor:pointer}\n.nextl .t{flex:1;display:flex;flex-direction:column}\n.nextl small{color:var(--mx);font-weight:700;font-size:12px;text-transform:none}\n.nextl b{font-size:16px}\n.bals{grid-template-columns:repeat(2,minmax(0,1fr))}\n.bal{text-align:center;padding:16px 10px!important}\n.bal .rw{position:relative;width:88px;height:88px;margin:0 auto 8px}\n.bal .ring{width:88px;height:88px;display:block}\n.bal .rb{fill:none;stroke:var(--card2);stroke-width:3.4}\n.bal .rf{fill:none;stroke-width:3.4;stroke-linecap:round}\n.bal .num{position:absolute;inset:0;display:grid;place-items:center;font-size:26px;font-weight:800}\n.bal .bn{font-weight:600;font-size:14px;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}\n.bal .mu{font-size:12.5px;margin-top:2px}\n.bal .pd{color:var(--amb);font-weight:600}\n.t-annuals{stroke:#d4a900}.t-emergencys{stroke:#6bb84a}.t-sicks{stroke:#18b893}.t-hosps{stroke:#ef8a3c}.t-maternitys{stroke:#ec6fa0}.t-paternitys{stroke:#8f88ef}.t-unpaids{stroke:#8b949e}\n.rq{border-left:5px solid var(--ln);border-radius:14px;box-shadow:var(--sh)}\n.rq.s-pending{border-left-color:var(--amb)}.rq.s-approved{border-left-color:var(--mint)}.rq.s-rejected{border-left-color:var(--red)}.rq.s-cancelreq{border-left-color:#d9822b}\n.emp{text-align:center;padding:28px 16px}\n.emp i{width:60px;height:60px;border-radius:50%;background:var(--mbg);color:var(--mx);display:grid;place-items:center;margin:0 auto 10px}\n.emp b{display:block;font-size:16px}\n.tgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.tcard{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px;border:1.5px solid var(--ln);border-radius:16px;background:var(--card);color:var(--ink);text-align:start;min-height:104px;box-shadow:var(--sh)}\n.tcard b{font-size:15px;line-height:1.25}\n.tcard span:last-child{font-size:12.5px;color:var(--mu)}\n.tcard.on{border-color:var(--mint);box-shadow:0 0 0 2px var(--mint);background:var(--mbg)}\n.toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translate(-50%,20px);background:#10302d;color:#fff;padding:11px 18px;border-radius:12px;font-size:14px;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:60;max-width:calc(100% - 32px);text-align:center}\n.toast.on{opacity:1;transform:translate(-50%,0)}\n.toast:empty{display:none}\n.card{border-radius:18px}\n.btn{border-radius:12px}\n.nav{box-shadow:0 -6px 20px rgba(16,48,45,.06)}\n.fab i{box-shadow:0 8px 20px rgba(13,107,99,.4)}\n@media(max-width:360px){.tiles{gap:6px}.tl{font-size:11.5px}.tl i{width:40px;height:40px}.punch{width:156px;height:156px}.bal .rw,.bal .ring{width:76px;height:76px}}\n\nbutton.mi{border:0;background:none;width:100%;text-align:start;font:inherit;cursor:pointer}\n\n.swp{touch-action:pan-y;user-select:none;-webkit-user-select:none}\n.sl-r{animation:slr .22s ease-out}\n.sl-l{animation:sll .22s ease-out}\n@keyframes slr{from{opacity:.2;transform:translateX(40px)}to{opacity:1;transform:none}}\n@keyframes sll{from{opacity:.2;transform:translateX(-40px)}to{opacity:1;transform:none}}\n.swh{text-align:center;font-size:12px;color:var(--mu);margin:8px 0 0}\n";
ASSETS["sw.js"] = "// Staff app service worker: lets the app be installed and shows a clear message when offline.\n// It never caches staff data or API answers.\nconst OFFLINE = '<!doctype html><html lang=\"ms\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Tiada sambungan</title></head><body style=\"font:16px system-ui,sans-serif;text-align:center;padding:60px 20px;color:#10302d;background:#f3f7f6\"><h1 style=\"font-size:22px\">Tiada sambungan internet</h1><p>No internet connection.</p><p>Semak data / Wi-Fi dan cuba lagi.<br>Check your data or Wi-Fi and try again.</p></body></html>';\nself.addEventListener('install', (e) => { self.skipWaiting(); });\nself.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });\nself.addEventListener('fetch', (e) => {\n  if (e.request.mode !== 'navigate') return;\n  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));\n});\n";
ASSETS["reset.html"] = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"referrer\" content=\"no-referrer\"/><meta name=\"theme-color\" content=\"#08332f\"/><title>Reset admin password | Klinik Dr. Al Baghdadi</title><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"stylesheet\" href=\"/style.css\"/><script src=\"/reset.js\" defer></script></head><body class=\"admin\"><div class=\"adm-band\" aria-hidden=\"true\"></div><div class=\"adm-top\"><header class=\"bar\"><img src=\"/icon.svg\" alt=\"\"/><div class=\"t\"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div></header></div><main class=\"wrap wide\"><section class=\"login\"><div class=\"card\"><img class=\"logo\" src=\"/icon.svg\" alt=\"\"/><h1 id=\"title\">Forgot admin password</h1>\n<div id=\"ask\"><p class=\"sub\">We will email a reset link to the registered clinic email (<b id=\"mailHint\">dr.alb\u2026@gmail.com</b>). The link works for 30 minutes.</p><button class=\"btn block mt16\" id=\"sendBtn\" type=\"button\">Send reset link</button></div>\n<form id=\"setForm\" hidden><p class=\"sub\">Choose a new admin password (at least 10 characters). All other admin sessions will be signed out.</p><input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden/><label for=\"pw\">New password</label><input id=\"pw\" type=\"password\" autocomplete=\"new-password\" minlength=\"10\" required/><label for=\"pw2\">Repeat new password</label><input id=\"pw2\" type=\"password\" autocomplete=\"new-password\" minlength=\"10\" required/><button class=\"btn block mt16\" type=\"submit\" id=\"setBtn\">Save new password</button></form>\n<div id=\"msg\" class=\"msg\" hidden></div></div><p class=\"login-foot\"><a href=\"/admin\">Back to admin sign-in</a></p></section></main></body></html>\n";
ASSETS["reset.js"] = "(()=>{\nconst $=id=>document.getElementById(id);\nconst say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};\nconst post=(p,b)=>fetch('/api/admin/'+p,{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.json().catch(()=>({})).then(j=>Object.assign(j,{_status:r.status})));\naddEventListener('hashchange',()=>{if(/[#&]t=/.test(location.hash))location.reload()});\nconst tok=(location.hash.match(/[#&]t=([a-f0-9]{48})/)||[])[1];\nif(tok){\n  history.replaceState(null,'',location.pathname);\n  $('title').textContent='Set a new password';$('ask').hidden=true;$('setForm').hidden=false;$('pw').focus();\n}\n$('sendBtn').addEventListener('click',()=>{\n  const b=$('sendBtn');b.disabled=true;say('');\n  post('reset-request').then(j=>{\n    if(j.error){say(j.error);b.disabled=false;return}\n    say('If the clinic email is registered, a reset link has been sent. Check the inbox (and Spam folder) in a few minutes.',true);\n    b.textContent='Link sent';\n  }).catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n$('setForm').addEventListener('submit',e=>{\n  e.preventDefault();say('');\n  const p=$('pw').value;\n  if(p.length<10)return say('The password must be at least 10 characters.');\n  if(p!==$('pw2').value)return say('The passwords do not match.');\n  const b=$('setBtn');b.disabled=true;\n  post('reset',{token:tok,password:p}).then(j=>{\n    if(j.error){say(j.error);b.disabled=false;return}\n    $('pw').value=$('pw2').value='';\n    say('Admin password changed. Opening admin\u2026',true);\n    setTimeout(()=>location.href='/admin',1200);\n  }).catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n})();\n";
ASSETS["verify.html"] = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"referrer\" content=\"no-referrer\"/><meta name=\"theme-color\" content=\"#08332f\"/><title>Admin sign-in code | Klinik Dr. Al Baghdadi</title><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"stylesheet\" href=\"/style.css\"/><script src=\"/verify.js\" defer></script></head><body class=\"admin\"><div class=\"adm-band\" aria-hidden=\"true\"></div><div class=\"adm-top\"><header class=\"bar\"><img src=\"/icon.svg\" alt=\"\"/><div class=\"t\"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div></header></div><main class=\"wrap wide\"><section class=\"login\"><div class=\"card\"><img class=\"logo\" src=\"/icon.svg\" alt=\"\"/><h1>Enter the 6-digit code</h1><p class=\"sub\">We sent a sign-in code to the clinic email (<b>dr.alb\u2026@gmail.com</b>). It is valid for 10 minutes.</p><form id=\"codeForm\" autocomplete=\"off\"><label for=\"code\">Code</label><input id=\"code\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" pattern=\"[0-9]{6}\" maxlength=\"6\" required/><button class=\"btn block mt16\" type=\"submit\" id=\"codeBtn\">Verify &amp; sign in</button></form><div id=\"msg\" class=\"msg\" hidden></div></div><p class=\"login-foot\">No email? Check the Spam folder, or <a href=\"/admin\">sign in again</a> for a new code.</p></section></main></body></html>\n";
ASSETS["verify.js"] = "(()=>{\nconst $=id=>document.getElementById(id);\nconst say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};\n$('code').focus();\n$('code').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\\D/g,'').slice(0,6)});\n$('codeForm').addEventListener('submit',e=>{\n  e.preventDefault();say('');\n  const c=$('code').value.replace(/\\D/g,'');\n  if(c.length!==6)return say('Enter all 6 digits.');\n  const b=$('codeBtn');b.disabled=true;\n  fetch('/api/admin/login-code',{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify({code:c})})\n    .then(r=>r.json().catch(()=>({})))\n    .then(j=>{if(j.error){say(j.error);b.disabled=false;$('code').select();return}say('Done. Opening admin\u2026',true);location.replace('/admin')})\n    .catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n})();\n";

// src/shared/time.js
var TZ_OFFSET_MS = 8 * 36e5;
var DAY_ROLLOVER_HOUR = 5;
var toLocal = /* @__PURE__ */ __name((ts) => new Date(ts + TZ_OFFSET_MS), "toLocal");
var calendarDay = /* @__PURE__ */ __name((ts) => toLocal(ts).toISOString().slice(0, 10), "calendarDay");
var workDay = /* @__PURE__ */ __name((ts) => calendarDay(ts - DAY_ROLLOVER_HOUR * 36e5), "workDay");
var hhmm = /* @__PURE__ */ __name((ts) => toLocal(ts).toISOString().slice(11, 16), "hhmm");
var localToTs = /* @__PURE__ */ __name((day, time) => Date.parse(`${day}T${time}:00Z`) - TZ_OFFSET_MS, "localToTs");
var isDay = /* @__PURE__ */ __name((s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !Number.isNaN(Date.parse(s)), "isDay");
var isMonth = /* @__PURE__ */ __name((s) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s || ""), "isMonth");
var isTime = /* @__PURE__ */ __name((s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s || ""), "isTime");

// src/attendance.js
function distanceM(lat1, lng1, lat2, lng2) {
  const rad = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * rad / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin((lng2 - lng1) * rad / 2) ** 2;
  return 2 * 6371e3 * Math.asin(Math.sqrt(a));
}
__name(distanceM, "distanceM");
function summariseDay(punches, day, shiftStart, graceMin) {
  const valid = punches.filter((p) => !p.voided).sort((a, b) => a.ts - b.ts);
  let ms = 0;
  let openSince = null;
  let firstIn = null;
  let lastOut = null;
  const flags = /* @__PURE__ */ new Set();
  for (const p of valid) {
    if (p.type === "in") {
      if (openSince === null)
        openSince = p.ts;
      if (firstIn === null)
        firstIn = p.ts;
    } else {
      if (openSince !== null) {
        ms += p.ts - openSince;
        openSince = null;
      }
      lastOut = p.ts;
    }
    if (p.device_ok === 0)
      flags.add("peranti");
    if (p.source === "manual")
      flags.add("manual");
  }
  let late = 0;
  if (firstIn !== null && isTime(shiftStart)) {
    const start = localToTs(day, shiftStart);
    late = Math.max(0, Math.round((firstIn - start) / 6e4) - (parseInt(graceMin, 10) || 0));
  }
  return { ms, open: openSince !== null, openSince, firstIn, lastOut, late, flags: [...flags], count: valid.length };
}
__name(summariseDay, "summariseDay");
function byDay(rows) {
  const out = {};
  for (const r of rows)
    (out[r.day] ||= []).push(r);
  return out;
}
__name(byDay, "byDay");

// src/db.js
var DEFAULT_SETTINGS = {
  clinic_lat: "2.8204167",
  clinic_lng: "101.7957682",
  radius_m: "150",
  max_acc: "150",
  grace_min: "10",
  geofence: "1",
  min_gap_s: "60"
};
var SCHEMA = [
  `CREATE TABLE IF NOT EXISTS staff (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT UNIQUE NOT NULL, name TEXT NOT NULL, role TEXT DEFAULT '',
     pin_hash TEXT, pin_salt TEXT, pin_ver INTEGER DEFAULT 0, shift_start TEXT DEFAULT '10:00', active INTEGER DEFAULT 1,
     device_id TEXT, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS punches (id INTEGER PRIMARY KEY AUTOINCREMENT, staff_id INTEGER NOT NULL, type TEXT NOT NULL CHECK (type IN ('in','out')),
     ts INTEGER NOT NULL, day TEXT NOT NULL, lat REAL, lng REAL, acc REAL, dist REAL, device_ok INTEGER, ip TEXT, ua TEXT,
     source TEXT DEFAULT 'app', note TEXT, created_by TEXT, voided INTEGER DEFAULT 0, void_note TEXT)`,
  "CREATE INDEX IF NOT EXISTS punches_day ON punches(day)",
  "CREATE INDEX IF NOT EXISTS punches_staff ON punches(staff_id, ts)",
  "CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)",
  "CREATE TABLE IF NOT EXISTS attempts (k TEXT PRIMARY KEY, n INTEGER, first INTEGER)",
  "CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, actor TEXT, action TEXT, detail TEXT)"
];
var schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady)
    return;
  await env.DB.batch(SCHEMA.map((sql) => env.DB.prepare(sql)));
  schemaReady = true;
}
__name(ensureSchema, "ensureSchema");
async function loadSettings(env, randomHex2) {
  const { results } = await env.DB.prepare("SELECT k, v FROM settings").all();
  const settings = { ...DEFAULT_SETTINGS };
  for (const row of results)
    settings[row.k] = row.v;
  if (!settings.session_key) {
    await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES (?, ?)").bind("session_key", randomHex2(32)).run();
    const row = await env.DB.prepare("SELECT v FROM settings WHERE k = ?").bind("session_key").first();
    settings.session_key = row.v;
  }
  return settings;
}
__name(loadSettings, "loadSettings");
var saveSetting = /* @__PURE__ */ __name((env, k, v) => env.DB.prepare("INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(k, String(v)).run(), "saveSetting");
var clean = /* @__PURE__ */ __name((value, max) => String(value ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, max), "clean");
var audit = /* @__PURE__ */ __name((env, actor, action, detail) => env.DB.prepare("INSERT INTO audit (ts, actor, action, detail) VALUES (?, ?, ?, ?)").bind(Date.now(), actor, action, clean(detail, 500)).run(), "audit");

// src/http.js
var CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' https://klinikalbaghdadi.com data:; connect-src 'self'; manifest-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'";
function securityHeaders(headers) {
  headers.set("Content-Security-Policy", CSP);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "no-referrer");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Permissions-Policy", "geolocation=(self), camera=(), microphone=(), payment=(), usb=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("Strict-Transport-Security", "max-age=15552000");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return headers;
}
__name(securityHeaders, "securityHeaders");
function json(data, status = 200, extra = {}) {
  const headers = securityHeaders(
    new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra })
  );
  return new Response(JSON.stringify(data), { status, headers });
}
__name(json, "json");
var fail = /* @__PURE__ */ __name((message, status = 400) => json({ error: message }, status), "fail");
function asset(request, body, contentType, etag, cacheControl = "no-cache") {
  const headers = securityHeaders(new Headers({ "Content-Type": contentType, "Cache-Control": cacheControl, ETag: etag }));
  if (request.headers.get("If-None-Match") === etag)
    return new Response(null, { status: 304, headers });
  return new Response(request.method === "HEAD" ? null : body, { headers });
}
__name(asset, "asset");
var text = /* @__PURE__ */ __name((body, status = 200) => new Response(body, { status, headers: securityHeaders(new Headers({ "Content-Type": "text/plain; charset=utf-8" })) }), "text");

// src/shared/csv.js
function csvCell(value) {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s))
    s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
__name(csvCell, "csvCell");
var csvRow = /* @__PURE__ */ __name((cells) => cells.map(csvCell).join(","), "csvRow");

// src/shared/pin.js
var isPinFormat = /* @__PURE__ */ __name((pin) => /^\d{4,8}$/.test(pin), "isPinFormat");
var isWeakPin = /* @__PURE__ */ __name((pin) => /^(\d)\1+$/.test(pin) || "0123456789".includes(pin) || "9876543210".includes(pin), "isWeakPin");

// src/security.js
var enc = new TextEncoder();
var toHex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "toHex");
var randomHex = /* @__PURE__ */ __name((bytes) => toHex(crypto.getRandomValues(new Uint8Array(bytes))), "randomHex");
var b64urlEncode = /* @__PURE__ */ __name((s) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64urlEncode");
var b64urlDecode = /* @__PURE__ */ __name((s) => atob(s.replace(/-/g, "+").replace(/_/g, "/")), "b64urlDecode");
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++)
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
__name(safeEqual, "safeEqual");
async function hashSecret(secret, saltHex, iterations = 1e4) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveBits"]);
  const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
  return iterations + "$" + toHex(bits);
}
__name(hashSecret, "hashSecret");
async function verifySecret(secret, saltHex, stored) {
  if (!stored || !saltHex)
    return false;
  const iterations = parseInt(stored.split("$")[0], 10) || 1e4;
  return safeEqual(await hashSecret(secret, saltHex, iterations), stored);
}
__name(verifySecret, "verifySecret");
var dummyVerify = /* @__PURE__ */ __name((secret) => hashSecret(secret, "00".repeat(16)), "dummyVerify");
var hmacKey = /* @__PURE__ */ __name((settings) => crypto.subtle.importKey("raw", enc.encode(settings.session_key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), "hmacKey");
var sign = /* @__PURE__ */ __name(async (settings, data) => toHex(await crypto.subtle.sign("HMAC", await hmacKey(settings), enc.encode(data))), "sign");
async function makeToken(settings, payload) {
  const body = b64urlEncode(JSON.stringify(payload));
  return body + "." + await sign(settings, body);
}
__name(makeToken, "makeToken");
async function readToken(settings, token) {
  if (!token || !token.includes("."))
    return null;
  const [body, mac] = token.split(".");
  if (!safeEqual(await sign(settings, body), mac))
    return null;
  try {
    const payload = JSON.parse(b64urlDecode(body));
    return payload.exp > Date.now() ? payload : null;
  } catch {
    return null;
  }
}
__name(readToken, "readToken");
function getCookie(request, name) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : null;
}
__name(getCookie, "getCookie");
var cookie = /* @__PURE__ */ __name((name, value, maxAgeS) => `${name}=${value}; Path=/; Max-Age=${maxAgeS}; HttpOnly; Secure; SameSite=Strict`, "cookie");
var MIN = 6e4;
var HOUR = 60 * MIN;
var DAY = 24 * HOUR;
async function isLimited(env, key, max, windowMs) {
  const row = await env.DB.prepare("SELECT n, first FROM attempts WHERE k = ?").bind(key).first();
  return !!(row && Date.now() - row.first < windowMs && row.n >= max);
}
__name(isLimited, "isLimited");
async function anyLimited(env, rules) {
  for (const [key, max, windowMs] of rules)
    if (await isLimited(env, key, max, windowMs))
      return true;
  return false;
}
__name(anyLimited, "anyLimited");
async function recordFailure(env, key, windowMs) {
  await env.DB.prepare(
    `INSERT INTO attempts (k, n, first) VALUES (?1, 1, ?2)
     ON CONFLICT(k) DO UPDATE SET
       n = CASE WHEN ?2 - first > ?3 THEN 1 ELSE n + 1 END,
       first = CASE WHEN ?2 - first > ?3 THEN ?2 ELSE first END`
  ).bind(key, Date.now(), windowMs).run();
}
__name(recordFailure, "recordFailure");
var recordFailures = /* @__PURE__ */ __name(async (env, rules) => {
  for (const [key, , windowMs] of rules)
    await recordFailure(env, key, windowMs);
}, "recordFailures");
var clearAttempts = /* @__PURE__ */ __name((env, ...keys) => env.DB.batch(keys.map((k) => env.DB.prepare("DELETE FROM attempts WHERE k = ?").bind(k))), "clearAttempts");
var pruneAttempts = /* @__PURE__ */ __name((env) => env.DB.prepare("DELETE FROM attempts WHERE first < ?").bind(Date.now() - 2 * DAY).run(), "pruneAttempts");

// src/admin-api.js
var SESSION_HOURS = 12;
var MIN_PASSWORD = 10;
var adminCookie = /* @__PURE__ */ __name(async (settings, ver) => cookie(
  "sa_a",
  await makeToken(settings, { r: "a", v: String(ver), exp: Date.now() + SESSION_HOURS * HOUR }),
  SESSION_HOURS * 3600
), "adminCookie");
async function isAdmin(request, settings) {
  const token = await readToken(settings, getCookie(request, "sa_a"));
  return !!(token && token.r === "a" && String(token.v) === String(settings.admin_ver || "0"));
}
__name(isAdmin, "isAdmin");
async function handleAdmin({ request, env, settings, path, method, url, body, ip }) {
  if (path === "state" && method === "GET")
    return json({ setup: !settings.admin_hash, authed: await isAdmin(request, settings) });
  if (path === "setup" && method === "POST") {
    if (settings.admin_hash)
      return fail("Admin sudah ditetapkan.", 409);
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD)
      return fail(`Kata laluan mesti sekurang-kurangnya ${MIN_PASSWORD} aksara.`);
    const salt = randomHex(16);
    const res = await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('admin_hash', ?)").bind(await hashSecret(password, salt)).run();
    if (!res.meta.changes)
      return fail("Admin sudah ditetapkan.", 409);
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_ver", "1");
    await audit(env, "admin", "setup admin", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, "1") });
  }
  const loginLimits2 = [["aip:" + ip, 5, 15 * MIN], ["admin", 30, HOUR]];
  if (path === "login" && method === "POST") {
    if (await anyLimited(env, loginLimits2))
      return fail("Terlalu banyak cubaan. Cuba lagi kemudian.", 429);
    if (!await verifySecret(String(body.password || ""), settings.admin_salt, settings.admin_hash)) {
      await recordFailures(env, loginLimits2);
      return fail("Kata laluan salah.", 401);
    }
    await clearAttempts(env, "aip:" + ip);
    await audit(env, "admin", "log masuk", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, settings.admin_ver || "1") });
  }
  if (path === "logout" && method === "POST")
    return json({ ok: true }, 200, { "Set-Cookie": cookie("sa_a", "", 0) });
  if (!await isAdmin(request, settings))
    return fail("Sila log masuk sebagai admin.", 401);
  const now = Date.now();
  const today = workDay(now);
  const q = url.searchParams;
  if (path === "today" && method === "GET") {
    const day = isDay(q.get("day")) ? q.get("day") : today;
    const { results: staff } = await env.DB.prepare(
      "SELECT id, code, name, role, shift_start, active FROM staff WHERE active = 1 ORDER BY code"
    ).all();
    const { results: punches } = await env.DB.prepare("SELECT * FROM punches WHERE day = ? ORDER BY ts").bind(day).all();
    const rows = staff.map((s) => {
      const sum = summariseDay(punches.filter((p) => p.staff_id === s.id), day, s.shift_start, settings.grace_min);
      return {
        id: s.id,
        code: s.code,
        name: s.name,
        role: s.role,
        shift_start: s.shift_start,
        ...sum,
        status: sum.open ? "in" : sum.firstIn ? "out" : "absent",
        live: day === today
      };
    });
    return json({ now, day, today, rows });
  }
  if (path === "punches" && method === "GET") {
    const from = isDay(q.get("from")) ? q.get("from") : today;
    const to = isDay(q.get("to")) ? q.get("to") : from;
    const staffId = parseInt(q.get("staff") || "0", 10);
    let sql = "SELECT p.*, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day BETWEEN ? AND ?";
    const args = [from, to];
    if (staffId) {
      sql += " AND p.staff_id = ?";
      args.push(staffId);
    }
    const { results } = await env.DB.prepare(sql + " ORDER BY p.ts DESC LIMIT 2000").bind(...args).all();
    return json({
      from,
      to,
      rows: results.map((p) => ({
        id: p.id,
        staff_id: p.staff_id,
        code: p.code,
        name: p.name,
        type: p.type,
        ts: p.ts,
        day: p.day,
        dist: p.dist,
        acc: p.acc,
        lat: p.lat,
        lng: p.lng,
        device_ok: p.device_ok,
        source: p.source,
        note: p.note,
        voided: !!p.voided,
        void_note: p.void_note,
        ip: p.ip
      }))
    });
  }
  if (path === "summary" && method === "GET") {
    const month = isMonth(q.get("month")) ? q.get("month") : today.slice(0, 7);
    const { results: staff } = await env.DB.prepare(
      "SELECT id, code, name, role, shift_start, active FROM staff ORDER BY code"
    ).all();
    const { results: punches } = await env.DB.prepare(
      "SELECT staff_id, type, ts, day, voided, device_ok, source FROM punches WHERE day LIKE ? ORDER BY ts"
    ).bind(month + "%").all();
    const rows = [];
    for (const s of staff) {
      const days = byDay(punches.filter((p) => p.staff_id === s.id));
      let ms = 0, present = 0, lates = 0, lateMin = 0, missing = 0, flagged = 0;
      const daily = {};
      for (const day in days) {
        const sum = summariseDay(days[day], day, s.shift_start, settings.grace_min);
        const forgotOut = sum.open && day !== today;
        ms += sum.ms;
        if (sum.firstIn)
          present++;
        if (sum.late > 0) {
          lates++;
          lateMin += sum.late;
        }
        if (forgotOut)
          missing++;
        if (sum.flags.length)
          flagged++;
        daily[day] = { ms: sum.ms, late: sum.late, open: forgotOut, in: sum.firstIn, out: sum.lastOut };
      }
      if (s.active || present)
        rows.push({ id: s.id, code: s.code, name: s.name, role: s.role, active: !!s.active, ms, days: present, lates, lateMin, missing, flagged, daily });
    }
    return json({ month, rows });
  }
  if (path === "export.csv" && method === "GET") {
    const from = isDay(q.get("from")) ? q.get("from") : today;
    const to = isDay(q.get("to")) ? q.get("to") : from;
    const { results } = await env.DB.prepare(
      "SELECT p.*, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day BETWEEN ? AND ? ORDER BY p.ts"
    ).bind(from, to).all();
    const lines = [
      csvRow(["Tarikh", "Masa", "Kod", "Nama", "Jenis", "Jarak (m)", "Ketepatan GPS (m)", "Peranti sama", "Sumber", "Nota", "Dibatalkan", "Sebab batal"]),
      ...results.map(
        (p) => csvRow([
          p.day,
          hhmm(p.ts),
          p.code,
          p.name,
          p.type === "in" ? "Masuk" : "Keluar",
          p.dist,
          p.acc,
          p.device_ok ? "Ya" : "Tidak",
          p.source,
          p.note,
          p.voided ? "Ya" : "",
          p.void_note
        ])
      )
    ];
    await audit(env, "admin", "eksport CSV", from + " hingga " + to);
    return new Response("\uFEFF" + lines.join("\r\n"), {
      headers: securityHeaders(
        new Headers({
          "Content-Type": "text/csv; charset=utf-8",
          "Cache-Control": "no-store",
          "Content-Disposition": `attachment; filename="kehadiran-${from}-${to}.csv"`
        })
      )
    });
  }
  if (path === "staff" && method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT id, code, name, role, shift_start, active, device_id IS NOT NULL AS has_device, pin_hash IS NOT NULL AS has_pin, created_at FROM staff ORDER BY active DESC, code"
    ).all();
    return json({ rows: results });
  }
  if (path === "staff" && method === "POST") {
    const name = clean(body.name, 60);
    const role = clean(body.role, 40);
    const shift = isTime(body.shift_start) ? body.shift_start : "10:00";
    const pin = String(body.pin || "");
    if (!name)
      return fail("Nama diperlukan.");
    const pinError = checkPin(pin);
    if (pinError)
      return fail(pinError);
    let code = clean(body.code, 12).toUpperCase();
    if (code && !/^[A-Z0-9]{2,12}$/.test(code))
      return fail("Kod hanya huruf/nombor (2\u201312).");
    const codeTaken = /* @__PURE__ */ __name(async (c) => !!await env.DB.prepare("SELECT 1 FROM staff WHERE code = ?").bind(c).first(), "codeTaken");
    if (code) {
      if (await codeTaken(code))
        return fail("Kod sudah digunakan.", 409);
    } else {
      const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM staff").first();
      code = "S" + String((n || 0) + 1).padStart(2, "0");
      while (await codeTaken(code))
        code = "S" + randomHex(2).toUpperCase();
    }
    const salt = randomHex(16);
    await env.DB.prepare(
      "INSERT INTO staff (code, name, role, pin_hash, pin_salt, pin_ver, shift_start, active, created_at) VALUES (?,?,?,?,?,1,?,1,?)"
    ).bind(code, name, role, await hashSecret(pin, salt), salt, shift, now).run();
    await audit(env, "admin", "tambah staff", `${code} ${name}`);
    return json({ ok: true, code });
  }
  let m = path.match(/^staff\/(\d+)(?:\/(pin|reset-device))?$/);
  if (m && method === "POST") {
    const id = +m[1];
    const s = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(id).first();
    if (!s)
      return fail("Staff tidak dijumpai.", 404);
    if (m[2] === "pin") {
      const pin = String(body.pin || "");
      const pinError = checkPin(pin);
      if (pinError)
        return fail(pinError);
      const salt = randomHex(16);
      await env.DB.prepare("UPDATE staff SET pin_hash = ?, pin_salt = ?, pin_ver = pin_ver + 1 WHERE id = ?").bind(await hashSecret(pin, salt), salt, id).run();
      await clearAttempts(env, "st:" + s.code, "sd:" + s.code, "pc:" + s.id);
      await audit(env, "admin", "reset PIN", `${s.code} ${s.name}`);
      return json({ ok: true });
    }
    if (m[2] === "reset-device") {
      await env.DB.prepare("UPDATE staff SET device_id = NULL WHERE id = ?").bind(id).run();
      await audit(env, "admin", "reset peranti", `${s.code} ${s.name}`);
      return json({ ok: true });
    }
    const name = clean(body.name, 60) || s.name;
    const role = body.role != null ? clean(body.role, 40) : s.role;
    const shift = isTime(body.shift_start) ? body.shift_start : s.shift_start;
    const active = body.active == null ? s.active : body.active ? 1 : 0;
    await env.DB.prepare("UPDATE staff SET name = ?, role = ?, shift_start = ?, active = ?, pin_ver = pin_ver + ? WHERE id = ?").bind(name, role, shift, active, active ? 0 : 1, id).run();
    await audit(env, "admin", "kemas kini staff", `${s.code} ${name} \xB7 ${role} \xB7 ${shift} \xB7 ${active ? "aktif" : "tidak aktif"}`);
    return json({ ok: true });
  }
  if (path === "punch" && method === "POST") {
    const staffId = parseInt(body.staff_id, 10);
    const type = body.type === "in" ? "in" : body.type === "out" ? "out" : null;
    const note = clean(body.note, 200);
    if (!staffId || !type || !isDay(body.day) || !isTime(body.time))
      return fail("Lengkapkan staff, jenis, tarikh dan masa.");
    if (!note)
      return fail("Nota/sebab diperlukan untuk rekod manual.");
    const s = await env.DB.prepare("SELECT code, name FROM staff WHERE id = ?").bind(staffId).first();
    if (!s)
      return fail("Staff tidak dijumpai.", 404);
    const ts = localToTs(body.day, body.time);
    if (ts > now + 5 * MIN)
      return fail("Masa tidak boleh pada masa hadapan.");
    const day = workDay(ts);
    await env.DB.prepare(
      "INSERT INTO punches (staff_id, type, ts, day, source, note, created_by, device_ok) VALUES (?,?,?,?,'manual',?,'admin',1)"
    ).bind(staffId, type, ts, day, note).run();
    await audit(env, "admin", "rekod manual", `${s.code} ${s.name} ${type} ${body.day} ${body.time} \u2014 ${note}`);
    return json({ ok: true, day });
  }
  m = path.match(/^punch\/(\d+)\/void$/);
  if (m && method === "POST") {
    const note = clean(body.note, 200);
    if (!note)
      return fail("Nyatakan sebab pembatalan.");
    const p = await env.DB.prepare("SELECT p.*, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.id = ?").bind(+m[1]).first();
    if (!p)
      return fail("Rekod tidak dijumpai.", 404);
    await env.DB.prepare("UPDATE punches SET voided = 1, void_note = ? WHERE id = ?").bind(note, p.id).run();
    await audit(env, "admin", "batal rekod", `${p.code} ${p.name} ${p.type} ${p.day} ${hhmm(p.ts)} \u2014 ${note}`);
    return json({ ok: true });
  }
  if (path === "settings" && method === "GET") {
    const out = {};
    for (const k in DEFAULT_SETTINGS)
      out[k] = settings[k];
    return json(out);
  }
  if (path === "settings" && method === "POST") {
    const lat = Number(body.clinic_lat);
    const lng = Number(body.clinic_lng);
    const radius = parseInt(body.radius_m, 10);
    const maxAcc = parseInt(body.max_acc, 10);
    const grace = parseInt(body.grace_min, 10);
    if (!(Math.abs(lat) <= 90 && Math.abs(lng) <= 180))
      return fail("Koordinat tidak sah.");
    if (!(radius >= 30 && radius <= 2e3))
      return fail("Radius mesti 30\u20132000 m.");
    if (!(maxAcc >= 20 && maxAcc <= 2e3))
      return fail("Had ketepatan mesti 20\u20132000 m.");
    if (!(grace >= 0 && grace <= 120))
      return fail("Tempoh ihsan mesti 0\u2013120 minit.");
    const next = {
      clinic_lat: lat.toFixed(7),
      clinic_lng: lng.toFixed(7),
      radius_m: radius,
      max_acc: maxAcc,
      grace_min: grace,
      geofence: body.geofence ? "1" : "0"
    };
    for (const k in next)
      await saveSetting(env, k, next[k]);
    await audit(env, "admin", "tukar tetapan", JSON.stringify(next));
    return json({ ok: true });
  }
  if (path === "password" && method === "POST") {
    const limit = loginLimits2[0];
    if (await anyLimited(env, [limit]))
      return fail("Terlalu banyak cubaan.", 429);
    if (!await verifySecret(String(body.current || ""), settings.admin_salt, settings.admin_hash)) {
      await recordFailures(env, [limit]);
      return fail("Kata laluan semasa salah.", 401);
    }
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD)
      return fail(`Kata laluan baharu mesti sekurang-kurangnya ${MIN_PASSWORD} aksara.`);
    const salt = randomHex(16);
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "admin_hash", await hashSecret(password, salt));
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_ver", ver);
    await audit(env, "admin", "tukar kata laluan admin", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, ver) });
  }
  if (path === "audit" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT ts, actor, action, detail FROM audit ORDER BY id DESC LIMIT 200").all();
    return json({ rows: results });
  }
  return fail("Tidak dijumpai", 404);
}
__name(handleAdmin, "handleAdmin");
function checkPin(pin) {
  if (!isPinFormat(pin))
    return "PIN mesti 4\u20138 digit.";
  if (isWeakPin(pin))
    return "PIN terlalu mudah. Elak 1111 / 1234.";
  return null;
}
__name(checkPin, "checkPin");

// src/staff-api.js
var SESSION_DAYS = 60;
var staffCookie = /* @__PURE__ */ __name(async (settings, staff) => cookie(
  "sa_s",
  await makeToken(settings, { r: "s", id: staff.id, v: staff.pin_ver, exp: Date.now() + SESSION_DAYS * DAY }),
  SESSION_DAYS * 86400
), "staffCookie");
async function currentStaff(request, env, settings) {
  const token = await readToken(settings, getCookie(request, "sa_s"));
  if (!token || token.r !== "s")
    return null;
  const staff = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(token.id).first();
  return staff && staff.active && staff.pin_ver === token.v ? staff : null;
}
__name(currentStaff, "currentStaff");
var loginLimits = /* @__PURE__ */ __name((ip, code) => [
  ["ip:" + ip, 20, 15 * MIN],
  ["st:" + code, 5, 15 * MIN],
  ["sd:" + code, 15, DAY]
], "loginLimits");
async function handleStaff({ request, env, settings, path, method, body, ip }) {
  if (path === "login" && method === "POST") {
    const code = clean(body.code, 12).toUpperCase();
    const pin = String(body.pin || "");
    if (!code || !isPinFormat(pin))
      return fail("Masukkan kod staff dan PIN (4\u20138 digit).");
    const limits = loginLimits(ip, code);
    if (await anyLimited(env, limits))
      return fail("Terlalu banyak cubaan. Cuba lagi kemudian atau minta admin reset PIN.", 429);
    const staff2 = await env.DB.prepare("SELECT * FROM staff WHERE code = ?").bind(code).first();
    const ok = staff2 && staff2.active ? await verifySecret(pin, staff2.pin_salt, staff2.pin_hash) : (await dummyVerify(pin), false);
    if (!ok) {
      await recordFailures(env, limits);
      return fail("Kod staff atau PIN salah.", 401);
    }
    await clearAttempts(env, "st:" + code, "sd:" + code);
    await pruneAttempts(env);
    return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff2) });
  }
  if (path === "logout" && method === "POST")
    return json({ ok: true }, 200, { "Set-Cookie": cookie("sa_s", "", 0) });
  const staff = await currentStaff(request, env, settings);
  if (!staff)
    return fail("Sila log masuk.", 401);
  const now = Date.now();
  const today = workDay(now);
  if (path === "me" && method === "GET") {
    const month = today.slice(0, 7);
    const { results } = await env.DB.prepare(
      "SELECT type, ts, day, voided, device_ok, source FROM punches WHERE staff_id = ? AND day LIKE ? ORDER BY ts"
    ).bind(staff.id, month + "%").all();
    const days = byDay(results);
    let monthMs = 0, daysPresent = 0, lates = 0;
    for (const day in days) {
      const s = summariseDay(days[day], day, staff.shift_start, settings.grace_min);
      monthMs += s.ms;
      if (s.firstIn)
        daysPresent++;
      if (s.late > 0)
        lates++;
    }
    const todays = days[today] || [];
    const live = todays.filter((p) => !p.voided);
    const last = live[live.length - 1];
    return json({
      now,
      day: today,
      name: staff.name,
      code: staff.code,
      role: staff.role,
      shift_start: staff.shift_start,
      status: last && last.type === "in" ? "in" : "out",
      since: last ? last.ts : null,
      today: todays.map((p) => ({ type: p.type, ts: p.ts, voided: !!p.voided, manual: p.source === "manual" })),
      today_ms: summariseDay(todays, today, staff.shift_start, settings.grace_min).ms,
      month: { label: month, ms: monthMs, days: daysPresent, lates },
      geofence: settings.geofence === "1",
      radius: +settings.radius_m
    });
  }
  if (path === "punch" && method === "POST") {
    const type = body.type === "in" ? "in" : body.type === "out" ? "out" : null;
    if (!type)
      return fail("Jenis tidak sah.");
    const last = await env.DB.prepare(
      "SELECT type, ts FROM punches WHERE staff_id = ? AND day = ? AND voided = 0 ORDER BY ts DESC LIMIT 1"
    ).bind(staff.id, today).first();
    const state = last && last.type === "in" ? "in" : "out";
    if (type === state)
      return fail(type === "in" ? "Anda sudah clock in." : "Anda belum clock in hari ini.", 409);
    const gapMs = (+settings.min_gap_s || 60) * 1e3;
    if (last && now - last.ts < gapMs)
      return fail("Tunggu sebentar sebelum tekan lagi.", 429);
    const lat = Number(body.lat), lng = Number(body.lng), acc = Number(body.acc);
    const hasFix = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
    const dist = hasFix ? Math.round(distanceM(lat, lng, +settings.clinic_lat, +settings.clinic_lng)) : null;
    if (settings.geofence === "1") {
      if (!hasFix)
        return fail("Lokasi diperlukan. Benarkan akses lokasi (GPS) untuk laman ini.", 422);
      const accuracy = Number.isFinite(acc) ? acc : 9999;
      if (accuracy > +settings.max_acc)
        return fail(`Lokasi kurang tepat (\xB1${Math.round(accuracy)} m). Hidupkan GPS / "Precise location" dan cuba lagi.`, 422);
      if (dist - Math.min(accuracy, 50) > +settings.radius_m)
        return fail(`Anda berada ${dist} m dari klinik. Clock ${type} hanya boleh dalam ${settings.radius_m} m dari klinik.`, 422);
    }
    const device = clean(body.device, 64);
    let deviceOk = 1;
    if (!device)
      deviceOk = 0;
    else if (!staff.device_id)
      await env.DB.prepare("UPDATE staff SET device_id = ? WHERE id = ? AND device_id IS NULL").bind(device, staff.id).run();
    else if (staff.device_id !== device)
      deviceOk = 0;
    const res = await env.DB.prepare(
      `INSERT INTO punches (staff_id, type, ts, day, lat, lng, acc, dist, device_ok, ip, ua, source)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, 'app'
       WHERE COALESCE((SELECT type FROM punches WHERE staff_id = ?1 AND day = ?4 AND voided = 0 ORDER BY ts DESC LIMIT 1), 'out') <> ?2
         AND NOT EXISTS (SELECT 1 FROM punches WHERE staff_id = ?1 AND voided = 0 AND ts > ?12)`
    ).bind(
      staff.id,
      type,
      now,
      today,
      hasFix ? lat : null,
      hasFix ? lng : null,
      Number.isFinite(acc) ? Math.round(acc) : null,
      dist,
      deviceOk,
      ip,
      clean(request.headers.get("User-Agent"), 200),
      now - gapMs
    ).run();
    if (!res.meta.changes)
      return fail("Rekod sudah dihantar. Tunggu sebentar.", 409);
    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk });
  }
  if (path === "pin" && method === "POST") {
    const current = String(body.current || "");
    const pin = String(body.pin || "");
    if (!isPinFormat(pin))
      return fail("PIN baharu mesti 4\u20138 digit.");
    if (isWeakPin(pin))
      return fail("PIN terlalu mudah. Elak 1111 / 1234.");
    const limit = ["pc:" + staff.id, 5, 15 * MIN];
    if (await anyLimited(env, [limit]))
      return fail("Terlalu banyak cubaan. Cuba lagi selepas 15 minit.", 429);
    if (!await verifySecret(current, staff.pin_salt, staff.pin_hash)) {
      await recordFailure(env, limit[0], limit[2]);
      return fail("PIN semasa salah.", 401);
    }
    const salt = randomHex(16);
    const updated = { ...staff, pin_ver: staff.pin_ver + 1 };
    await env.DB.prepare("UPDATE staff SET pin_hash = ?, pin_salt = ?, pin_ver = ? WHERE id = ?").bind(await hashSecret(pin, salt), salt, updated.pin_ver, staff.id).run();
    await clearAttempts(env, limit[0]);
    await audit(env, "staff:" + staff.code, "tukar PIN", staff.name);
    return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, updated) });
  }
  return fail("Tidak dijumpai", 404);
}
__name(handleStaff, "handleStaff");

// src/leave-api.js
var LEAVE_TYPES = {
  annual: "work", emergency: "work", sick: "work", hosp: "work",
  maternity: "cal", paternity: "cal", unpaid: "work"
};
var LEAVE_TYPE_NAMES = {
  annual: "Annual leave", emergency: "Emergency leave", sick: "Medical leave", hosp: "Hospitalisation leave", maternity: "Maternity leave", paternity: "Paternity leave", unpaid: "Unpaid leave"
};
var LEAVE_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS leave_req (id TEXT PRIMARY KEY, staff_id INTEGER NOT NULL, type TEXT NOT NULL, dates TEXT NOT NULL,
     start TEXT NOT NULL, end_day TEXT NOT NULL, half TEXT DEFAULT '', days REAL DEFAULT 0, reason TEXT DEFAULT '', standin INTEGER,
     contact TEXT DEFAULT '', urgent INTEGER DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending', cancel_req INTEGER DEFAULT 0,
     note TEXT DEFAULT '', decided_at INTEGER, created_at INTEGER NOT NULL)`,
  "CREATE INDEX IF NOT EXISTS leave_req_staff ON leave_req(staff_id, start)",
  "CREATE INDEX IF NOT EXISTS leave_req_end ON leave_req(end_day)",
  `CREATE TABLE IF NOT EXISTS leave_doc (id TEXT PRIMARY KEY, req_id TEXT NOT NULL, staff_id INTEGER NOT NULL, name TEXT, mime TEXT,
     size INTEGER, data BLOB, created_at INTEGER)`,
  "CREATE INDEX IF NOT EXISTS leave_doc_req ON leave_doc(req_id)",
  "CREATE TABLE IF NOT EXISTS leave_staff (staff_id INTEGER PRIMARY KEY, join_date TEXT DEFAULT '', ent TEXT DEFAULT '{}', adj TEXT DEFAULT '{}')"
];
var leaveReady = false;
async function ensureLeave(env) {
  if (leaveReady) return;
  await env.DB.batch(LEAVE_SCHEMA.map((sql) => env.DB.prepare(sql)));
  leaveReady = true;
}
__name(ensureLeave, "ensureLeave");
var LEAVE_CFG = { approver: "", workdays: [1, 2, 3, 4, 5], holidays: [], defaults: {} };
function leaveCfg(settings) {
  try {
    const c = JSON.parse(settings.leave_cfg || "{}");
    return { ...LEAVE_CFG, ...(c && typeof c === "object" ? c : {}) };
  } catch {
    return { ...LEAVE_CFG };
  }
}
__name(leaveCfg, "leaveCfg");
var parseJson = /* @__PURE__ */ __name((s, d) => { try { const v = JSON.parse(s); return v && typeof v === "object" ? v : d; } catch { return d; } }, "parseJson");
var dayAdd = /* @__PURE__ */ __name((d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10), "dayAdd");
var dowOf = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").getUTCDay(), "dowOf");
function countLeave(type, dates, half, cfg) {
  const hol = new Set((cfg.holidays || []).map((h) => h.date));
  const wd = cfg.workdays || [1, 2, 3, 4, 5];
  const n = LEAVE_TYPES[type] === "cal" ? dates.length : dates.filter((d) => wd.includes(dowOf(d)) && !hol.has(d)).length;
  return half && n ? 0.5 : n;
}
__name(countLeave, "countLeave");
function leaveOut(r, full) {
  const o = {
    id: r.id, staff_id: r.staff_id, type: r.type, dates: parseJson(r.dates, []), start: r.start, end: r.end_day,
    half: r.half || "", days: r.days, urgent: !!r.urgent, status: r.status, cancel_req: !!r.cancel_req,
    created_at: r.created_at, decided_at: r.decided_at || null
  };
  if (full) Object.assign(o, { reason: r.reason || "", standin: r.standin || null, contact: r.contact || "", note: r.note || "" });
  return o;
}
__name(leaveOut, "leaveOut");
var DOC_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };
var DOC_MAX = 1572864;
function docResponse(row) {
  const bytes = row.data instanceof ArrayBuffer ? new Uint8Array(row.data) : new Uint8Array(row.data || []);
  const mime = DOC_TYPES[row.mime] ? row.mime : "application/octet-stream";
  const name = String(row.name || "document").replace(/[^\w.\- ]+/g, "_").slice(0, 80) || "document";
  const headers = securityHeaders(new Headers({
    "Content-Type": mime,
    "Cache-Control": "private, no-store",
    "Content-Disposition": (mime.startsWith("image/") ? "inline" : "attachment") + `; filename="${name}"`
  }));
  return new Response(bytes, { headers });
}
__name(docResponse, "docResponse");
async function leaveStaffList(env) {
  const { results } = await env.DB.prepare("SELECT id, code, name, role, active FROM staff ORDER BY name").all();
  return results;
}
__name(leaveStaffList, "leaveStaffList");

async function handleLeaveStaff({ env, settings, path, method, body, staff }) {
  await ensureLeave(env);
  const cfg = leaveCfg(settings);
  const now = Date.now();
  const today = calendarDay(now);
  if (path === "state" && method === "GET") {
    const all = await leaveStaffList(env);
    const prof = await env.DB.prepare("SELECT * FROM leave_staff WHERE staff_id = ?").bind(staff.id).first();
    const mine = (await env.DB.prepare("SELECT * FROM leave_req WHERE staff_id = ? ORDER BY start DESC LIMIT 500").bind(staff.id).all()).results;
    const docs = (await env.DB.prepare("SELECT id, req_id, name, mime, size, created_at FROM leave_doc WHERE staff_id = ? ORDER BY created_at").bind(staff.id).all()).results;
    const team = (await env.DB.prepare(
      "SELECT staff_id, dates, half FROM leave_req WHERE staff_id <> ? AND status = 'approved' AND end_day >= ?"
    ).bind(staff.id, dayAdd(today, -400)).all()).results;
    return json({
      now, today,
      me: { id: staff.id, name: staff.name, code: staff.code, role: staff.role },
      staff: all.filter((s) => s.active).map((s) => ({ id: s.id, name: s.name, role: s.role })),
      cfg: { approver: cfg.approver, workdays: cfg.workdays, holidays: cfg.holidays, defaults: cfg.defaults },
      profile: { join: prof ? prof.join_date : "", ent: parseJson(prof && prof.ent, {}), adj: parseJson(prof && prof.adj, {}) },
      mine: mine.map((r) => leaveOut(r, true)),
      docs,
      team: team.map((t) => ({ staff_id: t.staff_id, dates: parseJson(t.dates, []), half: t.half || "" }))
    });
  }
  if (path === "request" && method === "POST") {
    const type = String(body.type || "");
    if (!LEAVE_TYPES[type]) return fail("Choose a leave type.");
    let dates;
    if (LEAVE_TYPES[type] === "cal") {
      const s = String(body.start || ""), e = String(body.end || "");
      if (!isDay(s) || !isDay(e) || e < s) return fail("Choose the first and last day.");
      dates = [];
      for (let d = s; d <= e && dates.length < 200; d = dayAdd(d, 1)) dates.push(d);
    } else {
      dates = Array.isArray(body.dates) ? [...new Set(body.dates.map(String))].filter(isDay).sort() : [];
      if (!dates.length || dates.length > 60) return fail("Choose between 1 and 60 days.");
      const hol = new Set((cfg.holidays || []).map((h) => h.date));
      dates = dates.filter((d) => (cfg.workdays || [1, 2, 3, 4, 5]).includes(dowOf(d)) && !hol.has(d));
      if (!dates.length) return fail("Those dates fall on rest days or public holidays only.");
    }
    if (dates[0] < dayAdd(today, -60) || dates[dates.length - 1] > dayAdd(today, 400)) return fail("Those dates are too far away.");
    const urgent = !!body.urgent;
    if (urgent && (dates.length !== 1 || dates[0] !== today)) return fail("Urgent leave is for today only.");
    const half = LEAVE_TYPES[type] === "work" && dates.length === 1 && (body.half === "am" || body.half === "pm") ? body.half : "";
    const days = countLeave(type, dates, half, cfg);
    if (!days) return fail("Those dates fall on rest days or public holidays only.");
    const busy = (await env.DB.prepare(
      "SELECT dates FROM leave_req WHERE staff_id = ? AND status IN ('pending','approved') AND end_day >= ? AND start <= ?"
    ).bind(staff.id, dates[0], dates[dates.length - 1]).all()).results;
    const taken = new Set(busy.flatMap((b) => parseJson(b.dates, [])));
    const clash = dates.find((d) => taken.has(d));
    if (clash) return fail("You already have leave on " + clash + ".");
    let standin = parseInt(body.standin, 10);
    if (standin) {
      const s = await env.DB.prepare("SELECT id FROM staff WHERE id = ? AND active = 1").bind(standin).first();
      if (!s || standin === staff.id) standin = null;
    } else standin = null;
    const id = randomHex(12);
    await env.DB.prepare(
      `INSERT INTO leave_req (id, staff_id, type, dates, start, end_day, half, days, reason, standin, contact, urgent, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).bind(id, staff.id, type, JSON.stringify(dates), dates[0], dates[dates.length - 1], half, days,
      clean(body.reason, 500), standin, clean(body.contact, 30), urgent ? 1 : 0, now).run();
    await audit(env, staff.code, urgent ? "mohon cuti segera" : "mohon cuti", `${LEAVE_TYPE_NAMES[type]} ${dates[0]}${dates.length > 1 ? " - " + dates[dates.length - 1] : ""} (${days} hari)`);
    return json({ ok: true, id });
  }
  if (path === "cancel" && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ? AND staff_id = ?").bind(String(body.id || ""), staff.id).first();
    if (!r) return fail("Request not found.", 404);
    if (r.status === "pending") {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', decided_at = ? WHERE id = ?").bind(now, r.id).run();
      await audit(env, staff.code, "batal permohonan cuti", r.id);
      return json({ ok: true });
    }
    if (r.status === "approved" && r.end_day >= today && !r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET cancel_req = 1 WHERE id = ?").bind(r.id).run();
      await audit(env, staff.code, "minta batal cuti", r.id);
      return json({ ok: true });
    }
    return fail("This request can't be cancelled.", 409);
  }
  if (path === "doc" && method === "POST") {
    const r = await env.DB.prepare("SELECT id FROM leave_req WHERE id = ? AND staff_id = ?").bind(String(body.req_id || ""), staff.id).first();
    if (!r) return fail("Request not found.", 404);
    const mime = String(body.mime || "");
    if (!DOC_TYPES[mime]) return fail("Attach a photo (JPG, PNG, WebP) or a PDF.");
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM leave_doc WHERE req_id = ?").bind(r.id).first();
    if (n && n.n >= 5) return fail("A request can have up to 5 documents.");
    let bytes;
    try {
      const bin = atob(String(body.data || ""));
      bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    } catch {
      return fail("The file couldn't be read.");
    }
    if (!bytes.length || bytes.length > DOC_MAX) return fail("The file must be under 1.5 MB.");
    const id = randomHex(12);
    const name = clean(body.name, 80) || "document." + DOC_TYPES[mime];
    await env.DB.prepare("INSERT INTO leave_doc (id, req_id, staff_id, name, mime, size, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, r.id, staff.id, name, mime, bytes.length, bytes.buffer, now).run();
    return json({ ok: true, doc: { id, req_id: r.id, name, mime, size: bytes.length, created_at: now } });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ? AND staff_id = ?").bind(m[1], staff.id).first();
    return row ? docResponse(row) : fail("Not found", 404);
  }
  return fail("Not found", 404);
}
__name(handleLeaveStaff, "handleLeaveStaff");

async function handleLeaveAdmin({ env, settings, path, method, body }) {
  await ensureLeave(env);
  const cfg = leaveCfg(settings);
  const now = Date.now();
  const today = calendarDay(now);
  if (path === "state" && method === "GET") {
    const staff = await leaveStaffList(env);
    const reqs = (await env.DB.prepare("SELECT * FROM leave_req WHERE end_day >= ? ORDER BY start DESC").bind(dayAdd(today, -800)).all()).results;
    const profs = (await env.DB.prepare("SELECT * FROM leave_staff").all()).results;
    const docs = (await env.DB.prepare("SELECT id, req_id, staff_id, name, mime, size, created_at FROM leave_doc ORDER BY created_at").all()).results;
    return json({
      now, today, staff, cfg, docs,
      reqs: reqs.map((r) => leaveOut(r, true)),
      profiles: Object.fromEntries(profs.map((p) => [p.staff_id, { join: p.join_date || "", ent: parseJson(p.ent, {}), adj: parseJson(p.adj, {}) }]))
    });
  }
  if (path === "decide" && method === "POST") {
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ?").bind(String(body.id || "")).first();
    if (!r) return fail("Request not found.", 404);
    const note = clean(body.note, 300);
    const act = String(body.action || "");
    const who = await env.DB.prepare("SELECT code FROM staff WHERE id = ?").bind(r.staff_id).first();
    const tag = `${who ? who.code : r.staff_id} ${LEAVE_TYPE_NAMES[r.type] || r.type} ${r.start}`;
    if ((act === "approved" || act === "rejected") && r.status === "pending") {
      await env.DB.prepare("UPDATE leave_req SET status = ?, note = ?, decided_at = ? WHERE id = ?").bind(act, note, now, r.id).run();
      await audit(env, "admin", act === "approved" ? "lulus cuti" : "tolak cuti", tag);
      return json({ ok: true });
    }
    if (act === "cancel_ok" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "lulus batal cuti", tag);
      return json({ ok: true });
    }
    if (act === "cancel_no" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "tolak batal cuti", tag);
      return json({ ok: true });
    }
    if (act === "undo" && (r.status === "approved" || r.status === "rejected")) {
      await env.DB.prepare("UPDATE leave_req SET status = 'pending', cancel_req = 0, note = '', decided_at = NULL WHERE id = ?").bind(r.id).run();
      await audit(env, "admin", "buat asal keputusan cuti", tag);
      return json({ ok: true });
    }
    return fail("That request has changed. Reload and try again.", 409);
  }
  if (path === "staff" && method === "POST") {
    const id = parseInt(body.staff_id, 10);
    const s = await env.DB.prepare("SELECT id, code FROM staff WHERE id = ?").bind(id).first();
    if (!s) return fail("Staff not found.", 404);
    const join = isDay(body.join) ? body.join : "";
    const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x * 2) / 2)) : null; };
    const ent = {};
    for (const k of Object.keys(LEAVE_TYPES)) {
      const v = body.ent && body.ent[k];
      if (v !== undefined && v !== null && v !== "") { const x = num(v, 0, 400); if (x !== null) ent[k] = x; }
    }
    const adj = {};
    if (body.adj && body.adj.annual !== undefined && body.adj.annual !== "") { const x = num(body.adj.annual, -60, 60); if (x !== null) adj.annual = x; }
    await env.DB.prepare(
      "INSERT INTO leave_staff (staff_id, join_date, ent, adj) VALUES (?, ?, ?, ?) ON CONFLICT(staff_id) DO UPDATE SET join_date = excluded.join_date, ent = excluded.ent, adj = excluded.adj"
    ).bind(id, join, JSON.stringify(ent), JSON.stringify(adj)).run();
    await audit(env, "admin", "kemas kini cuti staff", `${s.code} mula ${join || "-"} ${JSON.stringify(ent)} adj ${JSON.stringify(adj)}`);
    return json({ ok: true });
  }
  if (path === "cfg" && method === "POST") {
    const workdays = Array.isArray(body.workdays) ? [...new Set(body.workdays.map(Number))].filter((d) => d >= 0 && d <= 6) : LEAVE_CFG.workdays;
    const holidays = (Array.isArray(body.holidays) ? body.holidays : [])
      .filter((h) => h && isDay(h.date)).slice(0, 100)
      .map((h) => ({ date: h.date, name: clean(h.name, 60) || "Public holiday" }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const defaults = {};
    for (const k of Object.keys(LEAVE_TYPES)) {
      const v = body.defaults && body.defaults[k];
      if (v !== undefined && v !== null && v !== "" && Number.isFinite(Number(v))) defaults[k] = Math.min(400, Math.max(0, Number(v)));
    }
    const out = { approver: clean(body.approver, 80), workdays, holidays, defaults };
    await saveSetting(env, "leave_cfg", JSON.stringify(out));
    await audit(env, "admin", "tetapan cuti", `${holidays.length} cuti umum, hari kerja ${workdays.join(",")}`);
    return json({ ok: true });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ?").bind(m[1]).first();
    return row ? docResponse(row) : fail("Not found", 404);
  }
  return fail("Not found", 404);
}
__name(handleLeaveAdmin, "handleLeaveAdmin");


// src/admin-reset.js
var RESET_MIN = 30;
var sha256Hex = /* @__PURE__ */ __name(async (s) => toHex(await crypto.subtle.digest("SHA-256", enc.encode(s))), "sha256Hex");
function mailDate(ts) {
  return new Date(ts).toUTCString().replace("GMT", "+0000");
}
__name(mailDate, "mailDate");
async function handleAdminReset({ env, settings, path, method, body, ip, url }) {
  if (method !== "POST") return fail("Not found", 404);
  const now = Date.now();
  if (path === "reset-request") {
    if (!settings.admin_hash) return fail("The admin account is not set up. Open /admin to set a password.", 409);
    if (!env.MAIL || !env.RESET_TO) return fail("Email reset is not set up.", 503);
    const rules = [["rst:" + ip, 3, HOUR], ["rst", 6, DAY]];
    if (await anyLimited(env, rules)) return fail("Too many reset requests. Try again later.", 429);
    await recordFailures(env, rules);
    const token = randomHex(24);
    await saveSetting(env, "reset_hash", await sha256Hex(token));
    await saveSetting(env, "reset_exp", String(now + RESET_MIN * MIN));
    const link = `${url.origin}/admin/reset#t=${token}`;
    const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
    const from = "noreply@klinikalbaghdadi.com";
    const raw = [
      `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
      `To: <${env.RESET_TO}>`,
      "Subject: Reset admin password - Klinik Dr. Al Baghdadi staff app",
      `Date: ${mailDate(now)}`,
      `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      `Someone asked to reset the admin password for ${url.host} at ${when} (Malaysia time), from IP ${ip}.`,
      "",
      `Open this link within ${RESET_MIN} minutes to set a new password:`,
      link,
      "",
      "The link works once. If this wasn't you, ignore this email; the current password stays the same.",
      ""
    ].join("\r\n");
    try {
      await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
    } catch (err) {
      console.error("reset mail", err && err.stack || err);
      await saveSetting(env, "reset_exp", "0");
      return fail("The email could not be sent. Try again later.", 502);
    }
    await audit(env, "admin", "minta reset kata laluan", "IP " + ip);
    return json({ ok: true });
  }
  if (path === "reset") {
    const rules = [["rsf:" + ip, 10, HOUR]];
    if (await anyLimited(env, rules)) return fail("Too many attempts. Try again later.", 429);
    const token = String(body.token || "");
    const valid = /^[a-f0-9]{48}$/.test(token) && settings.reset_hash && Number(settings.reset_exp || 0) > now &&
      safeEqual(await sha256Hex(token), settings.reset_hash);
    if (!valid) {
      await recordFailures(env, rules);
      return fail("This reset link is invalid or has expired. Request a new one.", 401);
    }
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD) return fail(`The password must be at least ${MIN_PASSWORD} characters.`);
    const salt = randomHex(16);
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "reset_exp", "0");
    await saveSetting(env, "reset_hash", "");
    await saveSetting(env, "admin_hash", await hashSecret(password, salt));
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_ver", ver);
    await clearAttempts(env, "aip:" + ip, "admin");
    await audit(env, "admin", "reset kata laluan admin (emel)", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, ver) });
  }
  return fail("Not found", 404);
}
__name(handleAdminReset, "handleAdminReset");


// src/admin-mfa.js
var MFA_MIN = 10;
async function sendClinicMail(env, subject, lines) {
  const from = "noreply@klinikalbaghdadi.com";
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: ${subject}`,
    `Date: ${mailDate(Date.now())}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    ...lines,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
}
__name(sendClinicMail, "sendClinicMail");
function withCookies(res, cookies) {
  for (const c of cookies) res.headers.append("Set-Cookie", c);
  return res;
}
__name(withCookies, "withCookies");
async function handleAdminLogin2({ request, env, settings, path, method, body, ip, url }) {
  if (method !== "POST") return fail("Not found", 404);
  const now = Date.now();
  const limits = [["aip:" + ip, 5, 15 * MIN], ["admin", 30, HOUR]];
  if (path === "login") {
    if (await anyLimited(env, limits)) return fail("Too many attempts. Try again later.", 429);
    if (!settings.admin_hash) return fail("The admin account is not set up yet.", 409);
    if (!await verifySecret(String(body.password || ""), settings.admin_salt, settings.admin_hash)) {
      await recordFailures(env, limits);
      return fail("Wrong password.", 401);
    }
    if (!env.MAIL || !env.RESET_TO) {
      await clearAttempts(env, "aip:" + ip);
      await audit(env, "admin", "log masuk", "IP " + ip);
      return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, settings.admin_ver || "1") });
    }
    const sendLimits = [["mfs:" + ip, 6, HOUR], ["mfs", 20, DAY]];
    if (await anyLimited(env, sendLimits)) return fail("Too many codes sent. Try again later.", 429);
    await recordFailures(env, sendLimits);
    const nonce = randomHex(16);
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
    await saveSetting(env, "mfa_hash", await sha256Hex(nonce + ":" + code));
    await saveSetting(env, "mfa_exp", String(now + MFA_MIN * MIN));
    await saveSetting(env, "mfa_tries", "0");
    const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
    try {
      await sendClinicMail(env, `Admin sign-in code: ${code}`, [
        `Your admin sign-in code is ${code}`,
        "",
        `Enter it within ${MFA_MIN} minutes to sign in to ${url.host}/admin.`,
        `Requested at ${when} (Malaysia time), from IP ${ip}.`,
        "",
        "If this wasn't you, someone may know the admin password. Change it now with \"Forgot password?\" on the admin sign-in page."
      ]);
    } catch (err) {
      console.error("mfa mail", err && err.stack || err);
      await saveSetting(env, "mfa_exp", "0");
      return fail("The code could not be emailed. Try again later.", 502);
    }
    await audit(env, "admin", "kata laluan betul, kod dihantar", "IP " + ip);
    const pending = await makeToken(settings, { r: "p", n: nonce, exp: now + MFA_MIN * MIN });
    return json({ ok: true, step: "code", mail: String(env.RESET_TO).replace(/^(.{4}).*(@.*)$/, "$1\u2026$2") }, 200, {
      "Set-Cookie": cookie("sa_p", pending, MFA_MIN * 60)
    });
  }
  if (path === "login-code") {
    if (await anyLimited(env, limits)) return fail("Too many attempts. Try again later.", 429);
    const token = await readToken(settings, getCookie(request, "sa_p"));
    if (!token || token.r !== "p") return fail("Sign-in session expired. Enter your password again.", 401);
    const tries = parseInt(settings.mfa_tries || "0", 10) || 0;
    const code = String(body.code || "").replace(/\D/g, "");
    const ok = tries < 5 && Number(settings.mfa_exp || 0) > now && settings.mfa_hash && code.length === 6 &&
      safeEqual(await sha256Hex(token.n + ":" + code), settings.mfa_hash);
    if (!ok) {
      await saveSetting(env, "mfa_tries", String(tries + 1));
      await recordFailures(env, limits);
      if (tries + 1 >= 5) {
        await saveSetting(env, "mfa_exp", "0");
        return fail("Too many wrong codes. Sign in again for a new code.", 401);
      }
      return fail("Wrong or expired code.", 401);
    }
    await saveSetting(env, "mfa_exp", "0");
    await saveSetting(env, "mfa_hash", "");
    await clearAttempts(env, "aip:" + ip);
    await audit(env, "admin", "log masuk (2 langkah)", "IP " + ip);
    return withCookies(json({ ok: true }), [await adminCookie(settings, settings.admin_ver || "1"), cookie("sa_p", "", 0)]);
  }
  return fail("Not found", 404);
}
__name(handleAdminLogin2, "handleAdminLogin2");


// src/worker.js
var ETAG = `"${VERSION}"`;
var PAGES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/admin": ["admin.html", "text/html; charset=utf-8"],
  "/admin/": ["admin.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/admin.js": ["admin.js", "text/javascript; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/manifest.webmanifest": ["manifest.webmanifest", "application/manifest+json"],
  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"],
  "/leave": ["index.html", "text/html; charset=utf-8"],
  "/leave/": ["index.html", "text/html; charset=utf-8"],
  "/app.css": ["app.css", "text/css; charset=utf-8"],
  "/sw.js": ["sw.js", "text/javascript; charset=utf-8"],
  "/admin/reset": ["reset.html", "text/html; charset=utf-8"],
  "/reset.js": ["reset.js", "text/javascript; charset=utf-8"],
  "/admin/verify": ["verify.html", "text/html; charset=utf-8"],
  "/verify.js": ["verify.js", "text/javascript; charset=utf-8"]
};
var worker_default = {
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (err) {
      console.error(err && err.stack || err);
      return fail("Ralat pelayan. Cuba lagi.", 500);
    }
  }
};
async function route(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  if (method === "GET" || method === "HEAD") {
    const page = PAGES[path];
    if (page)
      return asset(request, ASSETS[page[0]], page[1], ETAG, page[2]);
    if (path === "/api/version")
      return json({ v: VERSION });
    if (path === "/robots.txt")
      return text("User-agent: *\nDisallow: /\n");
  }
  if (!path.startsWith("/api/"))
    return text("Not found", 404);
  if (method !== "GET") {
    const origin = request.headers.get("Origin");
    if (origin && origin !== url.origin)
      return fail("Origin ditolak", 403);
    if (request.headers.get("X-Req") !== "1")
      return fail("Permintaan tidak sah", 403);
  }
  await ensureSchema(env);
  const settings = await loadSettings(env, randomHex);
  const ip = request.headers.get("CF-Connecting-IP") || "0.0.0.0";
  let body = {};
  if (method === "POST") {
    try {
      body = await request.json();
    } catch {
      body = {};
    }
    if (!body || typeof body !== "object")
      body = {};
  }
  const ctx = { request, env, settings, method, url, body, ip };
  if (path === "/api/admin/login" || path === "/api/admin/login-code")
    return handleAdminLogin2({ ...ctx, path: path.slice("/api/admin/".length) });
  if (path === "/api/admin/reset-request" || path === "/api/admin/reset")
    return handleAdminReset({ ...ctx, path: path.slice("/api/admin/".length) });
  if (path.startsWith("/api/admin/leave/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLeaveAdmin({ ...ctx, path: path.slice("/api/admin/leave/".length) });
  }
  if (path.startsWith("/api/leave/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleLeaveStaff({ ...ctx, staff, path: path.slice("/api/leave/".length) });
  }
  return path.startsWith("/api/admin/") ? handleAdmin({ ...ctx, path: path.slice("/api/admin/".length) }) : handleStaff({ ...ctx, path: path.slice("/api/".length) });
}
__name(route, "route");
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map

