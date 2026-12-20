import { EmailMessage } from "cloudflare:email";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// dist/assets.js
var VERSION = "20261220132638";
var ASSETS = { "index.html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"app-version\" content=\"20261220132638\"/><meta name=\"theme-color\" content=\"#0d6b63\"/><meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/><meta name=\"mobile-web-app-capable\" content=\"yes\"/><meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\"/><meta name=\"apple-mobile-web-app-title\" content=\"Staff Klinik\"/><title>Staff · Klinik Dr. Al Baghdadi</title><link rel=\"manifest\" href=\"/manifest.webmanifest\"/><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"apple-touch-icon\" href=\"https://klinikalbaghdadi.com/img/apple-touch-icon.png\"/><link rel=\"stylesheet\" href=\"/app.css\"/><script src=\"/app.js\" defer></script></head><body>\n<header class=\"top\"><div class=\"in\"><a class=\"brand\" href=\"#home\"><img src=\"/icon.svg\" alt=\"\"/><span><b>Klinik Dr. Al Baghdadi</b><small id=\"brandSub\">Staff</small></span></a><button class=\"ib\" id=\"bell\" type=\"button\" aria-label=\"Notifications\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4\"/></svg><span class=\"b\" id=\"bb\" hidden></span></button></div><p id=\"st\" role=\"status\"></p></header>\n<main id=\"view\"><p class=\"mu center pad\">Loading…</p></main>\n<section id=\"login\" class=\"login\" hidden><div class=\"lgb\"><img class=\"lgo\" src=\"/icon.svg\" alt=\"\"/><span><b>Klinik Dr. Al Baghdadi</b><small>Staff app</small></span></div><h1 class=\"h1\" id=\"lgT\">Staff log in</h1><p class=\"sub\" id=\"lgS\">Use your staff code and PIN.</p><form id=\"loginForm\" autocomplete=\"off\"><label class=\"lbl\" for=\"code\" id=\"lgC\">Staff code</label><input class=\"fi\" id=\"code\" type=\"text\" autocapitalize=\"characters\" spellcheck=\"false\" maxlength=\"12\" placeholder=\"S01\" required/><label class=\"lbl\" for=\"pin\">PIN</label><input class=\"fi\" id=\"pin\" type=\"password\" inputmode=\"numeric\" pattern=\"[0-9]{4,8}\" maxlength=\"8\" autocomplete=\"current-password\" required/><button class=\"btn p block\" type=\"submit\" id=\"lgB\">Log in</button><p class=\"msg\" id=\"loginMsg\" role=\"alert\"></p></form><p class=\"mu lgm\" id=\"lgM\">Clinic manager? <a class=\"lnk\" href=\"/admin\">Log in to admin</a></p><p class=\"mu foot2\" id=\"lgFt\">Your connection to the clinic is encrypted.</p></section>\n<nav class=\"nav\" id=\"nav\" aria-label=\"Main\" hidden><div class=\"in\"><a href=\"#home\" data-n=\"home\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><path d=\"M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z\"/></svg><span id=\"n1\">Home</span></a><a href=\"#requests\" data-n=\"requests\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M9 6h12M9 12h12M9 18h12M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2\"/></svg><span id=\"n2\">Requests</span></a><a href=\"#apply\" data-n=\"apply\" class=\"fab\"><i><svg class=\"ic\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></i><span id=\"n3\">Apply</span></a><a href=\"#calendar\" data-n=\"calendar\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M3 5h18v16H3zM3 10h18M8 3v4M16 3v4\"/></svg><span id=\"n4\">Calendar</span></a><button type=\"button\" data-act=\"menu\" data-n=\"menu\"><svg class=\"ic\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg><span id=\"n5\">Menu</span></button></div></nav>\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div><div class=\"sheet\" id=\"sheet\" role=\"dialog\" aria-modal=\"true\"><div class=\"bd\" data-act=\"close\"></div><div class=\"pn\" id=\"sp\"></div></div>\n</body></html>\n", "admin.html": "<!doctype html><html lang=\"ms\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"app-version\" content=\"20261220132638\"/><meta name=\"theme-color\" content=\"#08332f\"/><title>Attendance Admin | Klinik Dr. Al Baghdadi</title><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"stylesheet\" href=\"/style.css\"/><script src=\"/admin.js\" defer></script></head><body class=\"admin\"><div class=\"adm-band\" aria-hidden=\"true\"></div><div class=\"adm-top\"><header class=\"bar\"><img src=\"/icon.svg\" alt=\"\"/><div class=\"t\"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div><div class=\"adm-clock\" aria-live=\"off\"><b id=\"hClock\">--:--</b><small id=\"hDate\"></small></div><a class=\"btn ghost sm\" href=\"/#home\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 2v4M16 2v4M3 10h18\"/></svg><span class=\"lbl\">Leave &amp; staff app</span></a><a class=\"btn ghost sm\" href=\"/#payroll\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h18v13H3zM3 10h18M7 15h4\"/></svg><span class=\"lbl\">Payslips</span></a><button class=\"btn ghost sm\" id=\"logoutBtn\" type=\"button\" hidden><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/></svg><span class=\"lbl\">Log keluar</span></button></header><nav class=\"tabs\" id=\"tabs\" role=\"tablist\" hidden><button role=\"tab\" data-tab=\"today\" aria-selected=\"true\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4\"/></svg> Hari ini </button><button role=\"tab\" data-tab=\"records\" aria-selected=\"false\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg> Rekod </button><button role=\"tab\" data-tab=\"monthly\" aria-selected=\"false\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 21h18M7 17v-6M12 17V6M17 17v-9\"/></svg> Bulanan </button><button role=\"tab\" data-tab=\"staff\" aria-selected=\"false\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6\"/></svg> Staff </button><button role=\"tab\" data-tab=\"settings\" aria-selected=\"false\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1\"/><circle cx=\"15\" cy=\"6\" r=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/></svg> Tetapan </button></nav></div><main class=\"wrap wide\"><p id=\"boot\" class=\"empty\">Memuatkan…</p><section id=\"authView\" class=\"login\" hidden><div class=\"card\"><img class=\"logo\" src=\"/icon.svg\" alt=\"\"/><h1 id=\"authTitle\">Log masuk admin</h1><p class=\"sub\" id=\"authSub\"></p><form id=\"authForm\"><input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden/><label for=\"pw\">Kata laluan</label><input id=\"pw\" type=\"password\" autocomplete=\"current-password\" required minlength=\"10\"/><div id=\"pw2Wrap\" hidden><label for=\"pw2\">Ulang kata laluan</label><input id=\"pw2\" type=\"password\" autocomplete=\"new-password\"/></div><button class=\"btn block mt16\" type=\"submit\" id=\"authBtn\"> Log masuk </button><div id=\"authMsg\" class=\"msg err\" hidden></div></form><p class=\"login-foot\"><a href=\"/admin/reset\">Forgot password?</a></p></div><p class=\"login-foot\">Sambungan selamat · Klinik Dr. Al Baghdadi</p></section><section id=\"tab-today\" class=\"tab\" hidden><div class=\"section-h\"><div><h2 id=\"todayTitle\">Hari ini</h2><p class=\"sub\" id=\"todaySub\"></p></div><div class=\"row\"><input type=\"date\" id=\"todayDay\" aria-label=\"Tarikh\"/><button class=\"btn line sm\" id=\"todayRefresh\" type=\"button\"> Muat semula </button></div></div><div class=\"kpis\"><div class=\"kpi k-in\"><span class=\"ic\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3\"/></svg></span><b id=\"kIn\">0</b><span>Sedang bertugas</span><div class=\"meter\"><i id=\"mIn\"></i></div></div><div class=\"kpi k-done\"><span class=\"ic\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/></svg></span><b id=\"kDone\">0</b><span>Sudah clock out</span><div class=\"meter\"><i id=\"mDone\"></i></div></div><div class=\"kpi k-absent\"><span class=\"ic\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0M17 8l4 4M21 8l-4 4\"/></svg></span><b id=\"kAbsent\">0</b><span>Belum / tidak hadir</span><div class=\"meter\"><i id=\"mAbsent\"></i></div></div><div class=\"kpi k-late\"><span class=\"ic\"><svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2 2M5 3 2 6M19 3l3 3\"/></svg></span><b id=\"kLate\">0</b><span>Lewat</span><div class=\"meter\"><i id=\"mLate\"></i></div></div></div><div class=\"card\"><div class=\"card-h\"><h3>Kehadiran staff</h3><span class=\"muted small\" id=\"todayUpdated\"></span></div><div class=\"tbl-wrap\"><table><thead><tr><th>Staff</th><th>Status</th><th>Syif</th><th>Masuk</th><th>Keluar</th><th class=\"num\">Jam</th><th>Catatan</th></tr></thead><tbody id=\"todayBody\"></tbody></table></div></div></section><section id=\"tab-records\" class=\"tab\" hidden><div class=\"section-h\"><div><h2>Rekod clock in / out</h2><p class=\"sub\">Semua punch, lokasi dan rekod manual.</p></div><button class=\"btn sm\" id=\"addPunchBtn\" type=\"button\"> + Rekod manual </button></div><div class=\"card\"><div class=\"toolbar\"><div><label for=\"rFrom\">Dari</label><input type=\"date\" id=\"rFrom\"/></div><div><label for=\"rTo\">Hingga</label><input type=\"date\" id=\"rTo\"/></div><div class=\"grow\"><label for=\"rStaff\">Staff</label><select id=\"rStaff\"><option value=\"\">Semua staff</option></select></div><button class=\"btn\" id=\"rGo\" type=\"button\">Papar</button><button class=\"btn line\" id=\"rCsv\" type=\"button\"> Download CSV </button></div><div class=\"tbl-wrap\"><table><thead><tr><th>Tarikh</th><th>Masa</th><th>Staff</th><th>Jenis</th><th class=\"num\">Jarak</th><th class=\"num\">GPS ±</th><th>Catatan</th><th></th></tr></thead><tbody id=\"recBody\"></tbody></table></div></div></section><section id=\"tab-monthly\" class=\"tab\" hidden><div class=\"section-h\"><div><h2>Ringkasan bulanan</h2><p class=\"sub\">Jam kerja, kehadiran dan lewat setiap staff.</p></div><div class=\"row\"><input type=\"month\" id=\"mMonth\" aria-label=\"Bulan\"/><button class=\"btn line sm\" id=\"mCsv\" type=\"button\"> Download CSV </button></div></div><div class=\"card\"><div class=\"tbl-wrap\"><table><thead><tr><th>Staff</th><th class=\"num\">Hari hadir</th><th class=\"num\">Jumlah jam</th><th class=\"num\">Purata/hari</th><th class=\"num\">Kali lewat</th><th class=\"num\">Minit lewat</th><th class=\"num\">Tiada clock out</th><th class=\"num\">Ditanda</th></tr></thead><tbody id=\"monBody\"></tbody></table></div><p class=\"muted small mt10\"> \"Ditanda\" = hari yang ada rekod manual atau clock in dari peranti lain. Semak di tab Rekod. </p></div></section><section id=\"tab-staff\" class=\"tab\" hidden><div class=\"section-h\"><div><h2>Senarai staff</h2><p class=\"sub\">Kod, PIN, syif dan telefon berdaftar.</p></div><button class=\"btn sm\" id=\"addStaffBtn\" type=\"button\"> + Tambah staff </button></div><div class=\"card\"><div class=\"tbl-wrap\"><table><thead><tr><th>Staff</th><th>Jawatan</th><th>Mula syif</th><th>Status</th><th>Peranti</th><th></th></tr></thead><tbody id=\"staffBody\"></tbody></table></div><p class=\"muted small mt10\"> Staff log masuk di <b>staff.klinikalbaghdadi.com</b> dengan kod + PIN. Telefon pertama yang digunakan untuk clock in akan didaftarkan; clock in dari telefon lain akan ditanda. </p></div></section><section id=\"tab-settings\" class=\"tab\" hidden><div class=\"section-h\"><div><h2>Tetapan</h2><p class=\"sub\">Lokasi klinik, peraturan dan keselamatan.</p></div></div><div class=\"grid2\"><div class=\"card\"><h2 class=\"h17\">Lokasi &amp; peraturan</h2><form id=\"setForm\"><label class=\"check\"><input type=\"checkbox\" id=\"sGeo\"/> Wajibkan lokasi dalam radius klinik</label><div class=\"grid2\"><div><label for=\"sLat\">Latitud klinik</label><input id=\"sLat\" type=\"text\" inputmode=\"decimal\"/></div><div><label for=\"sLng\">Longitud klinik</label><input id=\"sLng\" type=\"text\" inputmode=\"decimal\"/></div></div><button class=\"btn line sm mt10\" type=\"button\" id=\"useHere\"> Guna lokasi saya sekarang (bila berada di klinik) </button><div class=\"grid2\"><div><label for=\"sRad\">Radius dibenarkan (m)</label><input id=\"sRad\" type=\"number\" min=\"30\" max=\"2000\"/></div><div><label for=\"sAcc\">Had ketepatan GPS (m)</label><input id=\"sAcc\" type=\"number\" min=\"20\" max=\"2000\"/></div></div><label for=\"sGrace\">Tempoh ihsan lewat (minit)</label><input id=\"sGrace\" type=\"number\" min=\"0\" max=\"120\"/><button class=\"btn mt16\" type=\"submit\"> Simpan tetapan </button><div id=\"setMsg\" class=\"msg\" hidden></div></form></div><div><div class=\"card\"><h2 class=\"h17\">Tukar kata laluan admin</h2><form id=\"pwForm\"><input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden/><label for=\"pwCur\">Kata laluan semasa</label><input id=\"pwCur\" type=\"password\" autocomplete=\"current-password\"/><label for=\"pwNew\">Kata laluan baharu (min. 10 aksara)</label><input id=\"pwNew\" type=\"password\" autocomplete=\"new-password\" minlength=\"10\"/><button class=\"btn mt16\" type=\"submit\">Tukar</button><div id=\"pwMsg\" class=\"msg\" hidden></div></form></div><div class=\"card\"><h2 class=\"h17\">Log audit</h2><ul class=\"list small\" id=\"auditList\"></ul></div></div></div></section></main><dialog id=\"staffDlg\"><form id=\"staffForm\" method=\"dialog\"><h3 id=\"staffDlgTitle\">Tambah staff</h3><label for=\"fName\">Nama penuh</label><input id=\"fName\" type=\"text\" maxlength=\"60\" required/><div class=\"grid2\"><div><label for=\"fRole\">Jawatan</label><input id=\"fRole\" type=\"text\" maxlength=\"40\" placeholder=\"cth. Pembantu Klinik\"/></div><div><label for=\"fShift\">Mula syif</label><input id=\"fShift\" type=\"time\" value=\"10:00\"/></div></div><div id=\"fNewOnly\"><div class=\"grid2\"><div><label for=\"fCode\">Kod (kosong = auto)</label><input id=\"fCode\" type=\"text\" maxlength=\"12\" placeholder=\"S01\"/></div><div><label for=\"fPin\">PIN awal (4–8 digit)</label><input id=\"fPin\" type=\"text\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"off\"/></div></div></div><label class=\"check\" id=\"fActiveWrap\"><input type=\"checkbox\" id=\"fActive\" checked/> Aktif</label><div id=\"staffMsg\" class=\"msg\" hidden></div><div class=\"dlg-actions\"><button class=\"btn line\" type=\"button\" data-close>Batal</button><button class=\"btn\" type=\"submit\">Simpan</button></div></form></dialog><dialog id=\"pinDlg\"><form id=\"pinForm\" method=\"dialog\"><h3>Reset PIN</h3><p class=\"muted small\" id=\"pinWho\"></p><label for=\"pNew\">PIN baharu (4–8 digit)</label><input id=\"pNew\" type=\"text\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"off\"/><div id=\"pinMsg\" class=\"msg\" hidden></div><div class=\"dlg-actions\"><button class=\"btn line\" type=\"button\" data-close>Batal</button><button class=\"btn\" type=\"submit\">Simpan PIN</button></div></form></dialog><dialog id=\"punchDlg\"><form id=\"punchForm\" method=\"dialog\"><h3>Rekod manual</h3><p class=\"muted small\"> Untuk staff yang terlupa clock in/out. Rekod akan ditanda \"manual\" dan masuk log audit. </p><label for=\"mpStaff\">Staff</label><select id=\"mpStaff\"></select><div class=\"grid2\"><div><label for=\"mpType\">Jenis</label><select id=\"mpType\"><option value=\"in\">Masuk (in)</option><option value=\"out\">Keluar (out)</option></select></div><div><label for=\"mpDay\">Tarikh</label><input id=\"mpDay\" type=\"date\"/></div></div><label for=\"mpTime\">Masa</label><input id=\"mpTime\" type=\"time\"/><p class=\"muted small mt10\"> Masukkan tarikh &amp; masa sebenar. Masa sebelum 5 pagi dikira untuk syif hari sebelumnya. </p><label for=\"mpNote\">Sebab</label><input id=\"mpNote\" type=\"text\" maxlength=\"200\" placeholder=\"cth. Lupa clock out, disahkan oleh Dr.\"/><div id=\"mpMsg\" class=\"msg\" hidden></div><div class=\"dlg-actions\"><button class=\"btn line\" type=\"button\" data-close>Batal</button><button class=\"btn\" type=\"submit\">Simpan</button></div></form></dialog><dialog id=\"voidDlg\"><form id=\"voidForm\" method=\"dialog\"><h3>Batal rekod</h3><p class=\"muted small\" id=\"voidWho\"></p><label for=\"vNote\">Sebab pembatalan</label><input id=\"vNote\" type=\"text\" maxlength=\"200\"/><div id=\"vMsg\" class=\"msg\" hidden></div><div class=\"dlg-actions\"><button class=\"btn line\" type=\"button\" data-close>Batal</button><button class=\"btn danger\" type=\"submit\">Batalkan rekod</button></div></form></dialog></body></html>", "app.js": "(()=>{\n\"use strict\";\n/* ---------- language ---------- */\n// Chosen in App settings, kept on this phone. Staff screens follow it; manager screens are in English.\nlet LANG=(()=>{try{return localStorage.getItem('sa_lang')==='ms'?'ms':'en'}catch(e){return 'en'}})();\nconst x=(m,e)=>LANG==='en'?e:m;\nconst LOC=()=>LANG==='en'?'en-GB':'ms-MY';\nconst ERR={'Choose a leave type.':'Pilih jenis cuti.','Choose the first and last day.':'Pilih hari pertama dan terakhir.','Choose between 1 and 60 days.':'Pilih antara 1 hingga 60 hari.','Those dates fall on rest days or public holidays only.':'Tarikh itu hanya hari rehat atau cuti umum.','Those dates are too far away.':'Tarikh itu terlalu jauh.','Urgent leave is for today only.':'Cuti segera hanya untuk hari ini.','Request not found.':'Permohonan tidak dijumpai.',\"This request can't be cancelled.\":'Permohonan ini tidak boleh dibatalkan.','Attach a photo (JPG, PNG, WebP) or a PDF.':'Lampirkan gambar (JPG, PNG, WebP) atau PDF.','A request can have up to 5 documents.':'Satu permohonan boleh ada sehingga 5 dokumen.',\"The file couldn't be read.\":'Fail tidak dapat dibaca.','The file must be under 1.5 MB.':'Saiz fail mesti bawah 1.5 MB.','That request has changed. Reload and try again.':'Permohonan ini telah berubah. Muat semula dan cuba lagi.','Staff not found.':'Staff tidak dijumpai.','Please log in.':'Sila log masuk.','Approved leave not found.':'Cuti yang diluluskan tidak dijumpai.','Choose a month.':'Pilih bulan.',\"File storage isn't connected yet.\":'Storan fail belum disambung.',\"Sign-in codes can't be emailed right now. Ask the clinic manager.\":'Kod log masuk tidak dapat dihantar sekarang. Tanya pengurus klinik.',\"That PIN isn't right.\":'PIN itu salah.','That code has expired. Enter your staff code and PIN again for a new one.':'Kod itu sudah tamat tempoh. Masukkan kod staff dan PIN sekali lagi untuk kod baharu.',\"That code isn't right. Check the latest email and try again.\":'Kod itu salah. Semak e-mel terbaru dan cuba lagi.',\"That email address doesn't look right.\":'Alamat e-mel itu nampak tidak betul.',\"That leave type doesn't apply to you.\":'Jenis cuti itu tidak terpakai untuk anda.',\"That payslip isn't available.\":'Slip gaji itu tiada.',\"The code couldn't be emailed to you. Ask the clinic manager to check your email address.\":'Kod tidak dapat dihantar ke e-mel anda. Minta pengurus klinik semak alamat e-mel anda.','Too many codes sent. Wait a while and try again.':'Terlalu banyak kod dihantar. Tunggu sebentar dan cuba lagi.','Too many tries. Wait 15 minutes and try again.':'Terlalu banyak cubaan. Tunggu 15 minit dan cuba lagi.','Too many wrong codes. Enter your staff code and PIN again for a new one.':'Terlalu banyak kod salah. Masukkan kod staff dan PIN sekali lagi untuk kod baharu.','Your sign-in expired. Enter your staff code and PIN again.':'Log masuk anda sudah tamat. Masukkan kod staff dan PIN sekali lagi.','The file must be under 8 MB.':'Saiz fail mesti bawah 8 MB.',\"That isn't a notification you can turn off.\":'Notifikasi itu tidak boleh dimatikan.'};\nconst EN={'Kod staff atau PIN salah.':'Wrong staff code or PIN.','Sila log masuk.':'Please log in.','Masukkan kod staff dan PIN (4–8 digit).':'Enter your staff code and PIN (4–8 digits).','Anda sudah clock in.':'You have already clocked in.','Anda belum clock in hari ini.':'You have not clocked in today.','Tunggu sebentar sebelum tekan lagi.':'Please wait a moment before pressing again.','Rekod sudah dihantar. Tunggu sebentar.':'Already recorded. Please wait a moment.','Lokasi diperlukan. Benarkan akses lokasi (GPS) untuk laman ini.':'Location is needed. Allow location (GPS) for this site.','PIN semasa salah.':'Current PIN is wrong.','Sila log masuk sebagai admin.':'Please log in as the manager.','Lengkapkan staff, jenis, tarikh dan masa.':'Choose the staff member, type, date and time.','Nota/sebab diperlukan untuk rekod manual.':'Give a reason for the manual record.','Masa tidak boleh pada masa hadapan.':\"The time can't be in the future.\",'Nyatakan sebab pembatalan.':'Give a reason for cancelling.','Rekod tidak dijumpai.':'Record not found.','Koordinat tidak sah.':\"Those coordinates aren't valid.\",'Radius mesti 30–2000 m.':'The radius must be 30–2000 m.','Had ketepatan mesti 20–2000 m.':'The GPS accuracy limit must be 20–2000 m.','Tempoh ihsan mesti 0–120 minit.':'The grace period must be 0–120 minutes.','Kata laluan semasa salah.':'The current password is wrong.','Nama diperlukan.':'Enter a name.','Kod sudah digunakan.':'That staff code is already used.','Kod hanya huruf/nombor (2–12).':'The code can only be letters and numbers (2–12).','Staff tidak dijumpai.':'Staff member not found.','Terlalu banyak cubaan.':'Too many attempts. Try again later.'};\nfunction tr(m){m=String(m||'');if(/^Kata laluan baharu mesti/.test(m))return 'The new password must be at least 10 characters.';if(/^PIN/.test(m)&&/digit/.test(m)&&LANG==='en'&&!/^PIN semasa/.test(m))return 'The PIN must be 4–8 digits and not too simple (like 1234 or 0000).';if(LANG==='ms'){if(ERR[m])return ERR[m];const k=m.match(/^You already have leave on (\\S+)\\.$/);if(k)return 'Anda sudah ada cuti pada '+k[1]+'.';const n=m.match(/^Annual leave needs (\\d+) days' notice\\. The earliest date is (.+?)\\./);if(n)return `Cuti tahunan perlu notis ${n[1]} hari. Tarikh paling awal ialah ${n[2]}. Untuk hal mengejut, guna cuti kecemasan.`;return m}\n  if(EN[m])return EN[m];if(/^Terlalu banyak cubaan/.test(m))return 'Too many attempts. Try again later.';const d=m.match(/^Anda berada (\\d+) m dari klinik/);if(d)return `You are ${d[1]} m from the clinic. Clock in/out only works near the clinic.`;if(/^Lokasi kurang tepat/.test(m))return 'Your location is not precise enough. Turn on GPS / precise location and try again.';return m}\n\n/* ---------- constants ---------- */\nconst TYPES=[\n  {k:'annual',c:'AL',n:['Cuti tahunan','Annual leave'],cnt:'work'},\n  {k:'emergency',c:'EL',n:['Cuti kecemasan','Emergency leave'],cnt:'work',from:'annual',urg:1},\n  {k:'sick',c:'MC',n:['Cuti sakit (MC)','Medical leave (MC)'],cnt:'work',urg:1},\n  {k:'hosp',c:'H',n:['Cuti hospital','Hospitalisation leave'],cnt:'work',d:60,urg:1},\n  {k:'maternity',c:'ML',n:['Cuti bersalin','Maternity leave'],cnt:'cal',d:98},\n  {k:'paternity',c:'PL',n:['Cuti paterniti','Paternity leave'],cnt:'cal',d:7},\n  {k:'replace',c:'RL',n:['Cuti ganti','Replacement leave'],cnt:'work',earned:1},\n  {k:'festive',c:'CP',n:['Cuti peristiwa','Festive leave (cuti peristiwa)'],cnt:'work',d:0},\n  {k:'unpaid',c:'UL',n:['Cuti tanpa gaji','Unpaid leave'],cnt:'work',d:null}\n];\nconst T=Object.fromEntries(TYPES.map(t=>[t.k,t]));\nconst ENT=TYPES.filter(t=>!t.from&&t.k!=='unpaid'&&!t.earned);\nconst STL={pending:['Menunggu','Pending'],approved:['Diluluskan','Approved'],rejected:['Ditolak','Rejected'],cancelled:['Dibatalkan','Cancelled'],cancelreq:['Minta batal','Cancellation requested']};\nconst stl=s=>x(...STL[s]);\nconst I={x:'M6 6l12 12M18 6 6 18',l:'M15 18l-6-6 6-6',r:'M9 18l6-6-6-6',cal:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',th:'M10 14V4a2 2 0 1 1 4 0v10a4 4 0 1 1-4 0z',flt:'M4 6h16M7 12h10M10 18h4',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01',home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',plus:'M12 5v14M5 12h14',list:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',doc:'M6 3h9l4 4v14H6zM14 3v5h5',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',shd:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',ppl:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-5-6.7',set:'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',menu:'M4 6h16M4 12h16M4 18h16',clip:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',chk:'M5 12l5 5L20 7',back:'M19 12H5M11 18l-6-6 6-6',clock:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M9 2h6',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',chart:'M3 21h18M7 17v-6M12 17V6M17 17v-9',dl:'M12 3v12M7 10l5 5 5-5M5 21h14',phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',key:'M15 7a4 4 0 1 1-3.9 5H3v4h3v-2h2v2h3.1A4 4 0 0 1 15 7z',wifi:'M2 8.8a15 15 0 0 1 20 0M5.5 12.4a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01',flag:'M5 21V4M5 4h11.5l-2 4 2 4H5',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4',pay:'M3 6h18v13H3zM3 10h18M7 15h4M16 15h1',prn:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z'};\nconst ic=(n,s=20)=>`<svg class=\"ic\" width=\"${s}\" height=\"${s}\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"${I[n]}\"/></svg>`;\nconst $=id=>document.getElementById(id);\nconst esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst pad=n=>String(n).padStart(2,'0');\nconst ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());\nconst okd=s=>/^\\d{4}-\\d{2}-\\d{2}$/.test(s||'');\nconst pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};\nconst add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};\nlet SKEW=0;\nconst myNow=()=>new Date(Date.now()+SKEW+8*36e5+new Date().getTimezoneOffset()*6e4);\nlet TODAY=ymd(myNow()),YEAR=+TODAY.slice(0,4);\n// the clinic's work day: clock-ins before 5am belong to the previous day's shift\nconst WDAY=()=>ymd(new Date(myNow().getTime()-5*36e5));\nconst fdw=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';\nconst fdl=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';\nconst fdy=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'}):'';\nconst fd=s=>okd(s)?pd(s).toLocaleDateString(LOC(),{day:'numeric',month:'short'}):'';\nconst fm=(y,m)=>new Date(y,m,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'});\nconst fts=ts=>ts?fdy(ymd(new Date(ts))):'';\nconst hm=ts=>ts?new Date(ts).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'}):'';\nconst nf=n=>String(Math.round(n*2)/2);\nconst dl=n=>nf(n)+' '+x('hari',n==1?'day':'days');\nconst hrs=ms=>{const m=Math.round(ms/6e4);return Math.floor(m/60)+x('j ','h ')+pad(m%60)+'m'};\nconst chip=k=>{const t=T[k]||T.annual;return `<span class=\"chip t-${t.k}\">${t.c}</span>`};\nconst offChip=()=>`<span class=\"chip t-off\">${x('CUTI','OFF')}</span>`;\nconst tn=k=>x(...(T[k]||T.annual).n);\nconst tc=s=>String(s||'').trim().split(/\\s+/).map(w=>w&&w===w.toLowerCase()?w[0].toUpperCase()+w.slice(1):w).join(' ');\n\n/* ---------- state ---------- */\nconst S={me:null,admin:false,cfg:{approver:'',workdays:[1,2,3,4,5],holidays:[],defaults:{}},staff:[],profile:{join:'',ent:{},adj:{}},myReq:[],docs:[],team:[],all:[],profiles:{},adocs:[],att:null,today:null,sec:null,view:'home',loaded:false};\nconst blankW=()=>({step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''});\nlet W=blankW(),FILES=[];\nlet C={view:'month',cur:TODAY.slice(0,8)+'01',sel:TODAY,who:'all'};\nlet F={sort:'new',types:[],sts:[],year:''};\nlet HOL=null,PK=null,REP={month:TODAY.slice(0,7),data:null,busy:false};\nlet PUNCH={busy:false,arm:0,msg:'',ok:false};\nlet INSTALL=null;\n\n/* ---------- api ---------- */\nfunction call(url,body){\n  const o={method:body?'POST':'GET',credentials:'same-origin',headers:{'X-Req':'1','X-Lang':LANG}};\n  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}\n  return fetch(url,o).then(r=>r.json().catch(()=>({})).then(j=>{if(j&&j.error)j.error=tr(j.error);return Object.assign(j,{_status:r.status})}));\n}\nconst api=(p,b)=>call('/api/leave/'+p,b);\nconst adm=(p,b)=>call('/api/admin/leave/'+p,b);\n\n/* ---------- maths ---------- */\nconst hols=()=>new Map((S.cfg.holidays||[]).filter(h=>okd(h.date)).map(h=>[h.date,h.name||x('Cuti umum','Public holiday')]));\nconst isWork=s=>(S.cfg.workdays||[1,2,3,4,5]).includes(pd(s).getDay())&&!hols().has(s);\nconst datesOf=r=>(r.dates||[]).filter(okd);\nconst covers=(r,s)=>datesOf(r).includes(s);\nfunction countDays(r,pre){\n  const t=T[r.type]||T.annual;\n  let ds=datesOf(r);if(pre)ds=ds.filter(d=>d.startsWith(pre));\n  const n=t.cnt==='cal'?ds.length:ds.filter(isWork).length;\n  return r.half&&n?0.5:n;\n}\nconst status=r=>r.status==='approved'&&r.cancel_req?'cancelreq':(r.status||'pending');\nconst live=s=>s==='approved'||s==='cancelreq';\nconst profOf=id=>(id===S.me&&!S.admin?S.profile:S.profiles[id]||(id===S.me?S.profile:null))||{join:'',ent:{},adj:{}};\nconst svc=j=>okd(j)?(Date.now()-pd(j))/31557600000:0;\nfunction autoEnt(join,k){const y=svc(join);if(k==='annual')return y>=5?16:y>=2?12:8;if(k==='sick')return y>=5?22:y>=2?18:14;return T[k].d??null}\nconst phw=id=>((id===S.me&&!S.admin?S.phw:(S.phwAll||{})[id]||(id===S.me?S.phw:null))||[]).filter(d=>d.startsWith(String(YEAR))).sort();\nfunction ent(id,k){\n  if(k==='replace')return phw(id).length;\n  const p=profOf(id),o=p.ent&&p.ent[k];\n  if(o!==undefined&&o!==null&&o!=='')return +o;\n  const df=S.cfg.defaults&&S.cfg.defaults[k];\n  let e=(df!==undefined&&df!==null&&df!=='')?+df:autoEnt(p.join,k);\n  if(k==='annual'&&e!=null&&okd(p.join)&&+p.join.slice(0,4)===YEAR)e=Math.floor(e*(12-pd(p.join).getMonth())/12*2)/2;\n  return e;\n}\nconst adj=(id,k)=>+((profOf(id).adj||{})[k]||0);\nconst reqsOf=id=>id===S.me&&!S.admin?S.myReq:S.all.filter(r=>r.staff_id===id);\nfunction usage(reqs,pre){\n  const u={};TYPES.forEach(t=>u[t.k]={used:0,pend:0});pre=pre||String(YEAR);\n  for(const r of reqs||[]){if(!u[r.type])continue;const s=status(r),n=countDays(r,pre);if(live(s))u[r.type].used+=n;else if(s==='pending')u[r.type].pend+=n}\n  return u;\n}\nfunction avail(id,u,k){\n  if(k==='emergency')k='annual';\n  const e=ent(id,k);if(e==null)return null;\n  let used=u[k].used;if(k==='annual')used+=u.emergency.used;\n  return e+adj(id,k)-used;\n}\nfunction backAt(r){let s=add(datesOf(r).slice(-1)[0]||TODAY,1);for(let i=0;i<30&&!isWork(s);i++)s=add(s,1);return s}\nfunction sumDates(ds){\n  ds=[...ds].sort();if(!ds.length)return '';\n  if(ds.length===1)return fdw(ds[0]);\n  const runs=[];let a=ds[0],b=ds[0];\n  for(const d of ds.slice(1)){let n=add(b,1);while(n<d&&!isWork(n))n=add(n,1);if(n===d)b=d;else{runs.push([a,b]);a=b=d}}\n  runs.push([a,b]);\n  return runs.map(([a,b])=>a===b?fdy(a):fd(a)+' – '+fdy(b)).join(', ');\n}\nconst rRange=r=>{const d=datesOf(r);return T[r.type]&&T[r.type].cnt==='cal'&&d.length?fd(d[0])+' – '+fdy(d[d.length-1]):sumDates(d)};\nconst nm=id=>{const s=S.staff.find(v=>v.id===id);return s?tc(s.name):(id===S.me?x('Anda','You'):x('Staff','Staff member'))};\nconst first=s=>{const w=String(s).split(' ');return /^dr\\.?$/i.test(w[0])&&w[1]?w[0]+' '+w[1]:w[0]};\nconst approver=()=>S.cfg.approver||x('Pengurus klinik','The clinic manager');\nconst sexOf=id=>profOf(id).gender||'';\nconst hasType=(id,k)=>{const g=sexOf(id);if(k==='maternity'&&g==='M'||k==='paternity'&&g==='F')return usage(reqsOf(id))[k].used>0;return !(k==='festive'||k==='replace')||ent(id,k)>0||usage(reqsOf(id))[k].used>0};\nconst NOTICE=()=>Math.max(0,+(S.cfg.notice||0));\nconst tooSoon=(type,d)=>type==='annual'&&NOTICE()>0&&d<add(TODAY,NOTICE());\nconst peakOf=d=>(S.cfg.peaks||[]).find(p=>d>=p.start&&d<=p.end);\nconst myDocs=id=>S.docs.filter(d=>d.req_id===id);\nconst docUrl=d=>(S.admin&&d.staff_id!==undefined&&d.staff_id!==S.me?'/api/admin/leave/doc/':'/api/leave/doc/')+encodeURIComponent(d.id);\nconst docRow=d=>`<div class=\"fil\">${ic('doc',18)}<a href=\"${docUrl(d)}\" target=\"_blank\" rel=\"noopener\">${esc(d.name||x('Dokumen','Document'))}</a><span class=\"mu\">${esc(fts(d.created_at))}</span></div>`;\nconst half=h=>h==='am'?x('pagi','morning'):x('petang','afternoon');\nfunction greet(){const h=myNow().getHours();return LANG==='en'?(h<12?'Good morning':h<18?'Good afternoon':'Good evening'):(h<12?'Selamat pagi':h<14?'Selamat tengah hari':h<19?'Selamat petang':'Selamat malam')}\n\n/* ---------- home ---------- */\nfunction clockCard(){\n  const a=S.att;if(!a)return `<div class=\"shiftc\"><p class=\"mu\">${x('Memuatkan kehadiran…','Loading attendance…')}</p></div>`;\n  const on=a.status==='in',done=!on&&a.today.length;\n  const dayMs=a.today_ms+(on?Math.max(0,Date.now()+SKEW-a.since):0);\n  const st=on?x('Bertugas sejak ','On duty since ')+esc(hm(a.since)):done?x('Clock out pada ','Clocked out at ')+esc(hm(a.since)):x('Belum clock in','Not clocked in yet');\n  return `<div class=\"shiftc${on?' on':''}\">\n<div class=\"dtop\"><p class=\"tm\"><span id=\"clk\">${esc(clockText().slice(0,5))}</span><span class=\"ss\" id=\"clks\">${esc(clockText().slice(5))}</span></p><p class=\"dst\"><i></i>${st}</p></div>\n${dayStrip(a)}\n<p class=\"worked\"><b>${esc(hrs(dayMs))}</b> ${x('bekerja hari ini','worked today')}${a.shift?(a.shift.leave&&!a.shift.leave.half?x(', bercuti hari ini',', on leave today'):a.shift.off?(a.shift.src==='holiday'?x(', cuti umum',', public holiday'):x(', hari rehat',', day off')):`, ${x('syif','shift')} ${esc(a.shift.start)}–${esc(a.shift.end)}`):a.shift_start?`, ${x('syif bermula','shift starts')} ${esc(a.shift_start)}`:''}</p>\n${slider(on)}\n${a.net_check?(a.onsite?`<p class=\"nw nwok\">${ic('wifi',16)}${x('Di Wi-Fi klinik','On the clinic Wi-Fi')}</p>`:`<p class=\"nw nwno\">${ic('wifi',16)}<span>${x(`<b>Anda tidak di Wi-Fi klinik.</b> Sambung dahulu sebelum clock ${on?'out':'in'}, atau clock ${on?'out':'in'} ini akan ditanda untuk disemak pengurus.`,`<b>You're not on the clinic Wi-Fi.</b> Connect to it before you clock ${on?'out':'in'}, or this clock-${on?'out':'in'} will be flagged for your manager to check.`)}</span></p>${a.kiosk?`<div class=\"kcb\"><label class=\"lbl\" for=\"kcode\">${x('Atau taip kod di skrin kaunter','Or type the code on the reception screen')}</label><input class=\"fi kci\" id=\"kcode\" data-kc=\"1\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" pattern=\"[0-9]*\" placeholder=\"${x('6 digit','6 digits')}\" value=\"${esc(KCODE)}\"><p class=\"hint2\">${x('Kod bertukar setiap 30 saat.','It changes every 30 seconds.')}</p></div>`:''}`):''}\n${a.geofence?`<p class=\"hint\">${x(`Lokasi mesti dihidupkan. Anda perlu berada dalam ${esc(a.radius)} m dari klinik.`,`Location must be on. You need to be within ${esc(a.radius)} m of the clinic.`)}</p>`:''}\n<p class=\"${PUNCH.ok?'okmsg':'msg'}\" role=\"status\">${esc(PUNCH.msg)}</p>\n</div>`;\n}\nconst MYM=ts=>{const d=new Date(ts+8*36e5);return d.getUTCHours()*60+d.getUTCMinutes()};\nfunction dayStrip(a){\n  const S0=8*60,S1=23*60,span=S1-S0,pc=m=>Math.max(0,Math.min(100,(m-S0)/span*100));\n  const now=MYM(Date.now()+SKEW);\n  const segs=[];let open=null;\n  for(const p of [...a.today].filter(p=>!p.voided).sort((x,y)=>x.ts-y.ts)){if(p.type==='in'&&open===null)open=MYM(p.ts);else if(p.type==='out'&&open!==null){segs.push([open,MYM(p.ts),0]);open=null}}\n  if(open!==null)segs.push([open,now,1]);\n  const ss=a.shift_start&&/^\\d\\d:\\d\\d$/.test(a.shift_start)?(+a.shift_start.slice(0,2))*60+(+a.shift_start.slice(3)):null;\n  const ticks=[8,10,12,14,16,18,20,22];\n  return `<div class=\"strip\" role=\"img\" aria-label=\"${x('Hari ini dari 8 pagi hingga 11 malam. ',\"Today's shift from 8am to 11pm. \")}${segs.length?x('Bekerja ','Worked ')+segs.map(g=>pad(Math.floor(g[0]/60))+':'+pad(g[0]%60)+x(' hingga ',' to ')+(g[2]?x('sekarang','now'):pad(Math.floor(g[1]/60))+':'+pad(g[1]%60))).join(', '):x('Belum ada rekod','Nothing recorded yet')}.\">\n<div class=\"track\">${ss!==null?`<span class=\"shift\" data-l=\"${pc(ss).toFixed(2)}\"></span>`:''}${segs.map(g=>`<span class=\"wseg${g[2]?' live':''}\" data-l=\"${pc(g[0]).toFixed(2)}\" data-w=\"${Math.max(.8,pc(g[1])-pc(g[0])).toFixed(2)}\"></span>`).join('')}${now>=S0&&now<=S1?`<span class=\"now\" data-l=\"${pc(now).toFixed(2)}\"></span>`:''}</div>\n<div class=\"ticks\">${ticks.map(h=>`<span data-l=\"${pc(h*60).toFixed(2)}\">${h>12?h-12:h}${h>=12?'pm':'am'}</span>`).join('')}</div></div>`;\n}\nfunction slider(on){\n  const busy=PUNCH.busy;\n  return `<div class=\"slide${on?' out':''}${busy?' busy':''}\" id=\"slide\"><span class=\"sl-fill\"></span><span class=\"sl-text\">${busy?x('Menghantar…','Sending…'):PUNCH.arm?x('Tekan sekali lagi untuk sahkan','Press again to confirm'):on?x('Leret untuk clock out','Slide to clock out'):x('Leret untuk clock in','Slide to clock in')}</span><button class=\"knob\" type=\"button\" data-act=\"punch\" aria-label=\"${on?'Clock out':'Clock in'}. ${x('Leret ke kanan, atau tekan dua kali.','Slide right, or press twice.')}\" ${busy?'disabled':''}>${ic(on?'out':'clock',24)}</button></div>`;\n}\nconst clockText=()=>{const d=myNow();return pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};\nfunction installCard(){\n  if(isStandalone())return '';\n  try{if(localStorage.getItem('noInstall'))return ''}catch(e){}\n  if(!INSTALL&&!isIOS())return '';\n  return `<div class=\"card install\">${ic('phone',26)}<div class=\"t\"><b>${x('Pasang di telefon','Install on your phone')}</b>${x('Buka terus dari skrin utama, macam app biasa.','Open it straight from your home screen, like a normal app.')}</div><button class=\"btn p\" data-act=\"install\">${x('Pasang','Install')}</button><button class=\"ib\" data-act=\"noinstall\" aria-label=\"${x('Tutup','Dismiss')}\">${ic('x',18)}</button></div>`;\n}\nfunction vHome(){\n  const me=S.staff.find(s=>s.id===S.me)||{};\n  let h='';\n  if(S.me){\n    const a=S.att,mo=myNow().toLocaleDateString(LOC(),{month:'long'});\n    h+=`<section class=\"today\"><p class=\"dline\">${esc(fdl(TODAY))}</p><h1 class=\"hello\">${esc(greet())}, ${esc(first(nm(S.me)))}</h1>\n${clockCard()}\n${a?`<p class=\"month\">${esc(mo)} ${x('setakat ini','so far')}: <b>${esc(a.month.days)}</b> ${x('hari hadir',a.month.days==1?'day present':'days present')}, <b class=\"${a.month.lates?'late':''}\">${esc(a.month.lates)}</b> ${x('lewat','late')}, <b>${esc(Math.round(a.month.ms/36e5))}${x('j','h')}</b> ${x('bekerja','worked')}.</p>`:''}\n<a class=\"urg\" href=\"#urgent\">${ic('th',18)}<span>${x('Tak dapat datang hari ini? <u>Hantar cuti segera</u>',\"Can't come in today? <u>Send urgent leave</u>\")}</span></a></section>`;\n    h+=paySignCard();\n    h+=nextLeave();\n    h+=myShifts();\n  }else{\n    h+=`<section class=\"today\"><p class=\"dline\">${esc(fdl(TODAY))}</p><h1 class=\"hello\">${esc(greet())}</h1><p class=\"mu\">${x('Pengurus klinik','Clinic manager')}</p></section>`;\n  }\n  h+=installCard();\n  h+=pushAsk();\n  h+=privAsk();\n  if(S.admin)h+=mgrBlock();\n  if(S.me)h+=`<div class=\"sec\"><h2 class=\"h2\">${x('Baki cuti ','Leave left in ')}${YEAR}</h2><a class=\"lnk\" href=\"#me\">${x('Butiran','Details')}</a></div><div class=\"ledger\">${balCards()}</div>`;\n  if(S.me&&TODAY.slice(5,7)==='12'){const al=avail(S.me,usage(S.myReq),'annual');if(al>0)h+=`<p class=\"note\">${ic('info',18)}<span>${x(`Anda ada baki <b>${esc(nf(al))} hari</b> cuti tahunan. Cuti yang tidak digunakan tidak dibawa ke ${YEAR+1}, jadi mohon sebelum 31 Disember jika mahu gunakannya.`,`You have <b>${esc(nf(al))} ${al==1?'day':'days'}</b> of annual leave left. Unused leave doesn't carry forward to ${YEAR+1}, so apply before 31 December if you want to use it.`)}</span></p>`}\n  return h+holCard();\n}\nconst DOW=()=>LANG==='ms'?['Ahd','Isn','Sel','Rab','Kha','Jum','Sab']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];\nfunction shText(x){if(x.leave&&!x.leave.half)return tn(x.leave.type);if(x.off)return x.src==='holiday'?(x.note||(LANG==='ms'?'Cuti umum':'Public holiday')):(LANG==='ms'?'Rehat':'Off');return x.start+'–'+x.end}\nfunction myShifts(){\n  const a=S.att;if(!a||!a.shifts)return '';\n  const list=a.shifts.slice(1,8),changed=list.some(x=>x.src==='day');\n  return `<div class=\"sec\"><h2 class=\"h2\">${x('Syif anda minggu ini','Your shifts this week')}</h2></div><div class=\"card shl\">${list.map(x=>`<div class=\"shr${x.off||x.leave&&!x.leave.half?' off':''}${x.src==='day'?' chg':''}\"><span>${esc(DOW()[pd(x.day).getDay()])} ${esc(pd(x.day).getDate())}</span><b>${esc(shText(x))}</b>${x.note&&x.src==='day'?`<small>${esc(x.note)}</small>`:''}</div>`).join('')}${changed?'<p class=\"hint2\">'+(LANG==='ms'?'Hari yang ditanda berbeza daripada minggu biasa anda.':'Highlighted days are changed from your usual week.')+'</p>':''}</div>`;\n}\nfunction nextLeave(){\n  const up=S.myReq.filter(r=>{const s=status(r);return (live(s)||s==='pending')&&(datesOf(r).slice(-1)[0]||'')>=TODAY}).sort((a,b)=>(datesOf(a)[0]||'').localeCompare(datesOf(b)[0]||''));\n  if(!up.length)return '';\n  const r=up[0],s=status(r),d0=datesOf(r)[0],days=Math.round((pd(d0)-pd(TODAY))/864e5);\n  const when=d0<=TODAY?x('Sedang bercuti','On leave now'):days===1?x('Bermula esok','Starts tomorrow'):x(`Bermula dalam ${days} hari`,`Starts in ${days} days`);\n  return `<div class=\"sec\"><h2 class=\"h2\">${x('Cuti anda seterusnya','Your next leave')}</h2></div>${ticket(r,s,when)}`;\n}\nfunction ticket(r,s,extra){\n  const d0=datesOf(r)[0]||TODAY,dd=pd(d0);\n  return `<button class=\"rq s-${s}\" data-act=\"req\" data-id=\"${esc(r.id)}\"><span class=\"stub t-${(T[r.type]||T.annual).k}\"><b>${dd.getDate()}</b><small>${esc(dd.toLocaleDateString(LOC(),{month:'short'}))}</small></span><span class=\"t\"><b>${esc(tn(r.type))}${r.urgent?x(', segera',', urgent'):''}</b><span class=\"mu\">${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}, ${esc(dl(countDays(r)))}</span>${extra?`<span class=\"ex\">${esc(extra)}</span>`:''}</span><span class=\"st ${s}\">${stl(s)}</span></button>`;\n}\nfunction balCards(){\n  const u=usage(S.myReq);\n  return TYPES.filter(t=>!t.from).map(t=>{\n    const v=u[t.k];\n    if(t.k==='unpaid'){if(!v.used&&!v.pend)return '';return `<div class=\"lrow\"><div class=\"lhead\"><span class=\"chip t-${t.k}\">${t.c}</span><span class=\"ln\">${esc(tn(t.k))}</span><span class=\"lv\"><b>${esc(nf(v.used))}</b> ${x('diambil','taken')}</span></div></div>`}\n    if((t.k==='maternity'||t.k==='paternity'||t.k==='hosp')&&!v.used&&!v.pend)return '';\n    if((t.k==='festive'||t.k==='replace')&&!ent(S.me,t.k)&&!v.used&&!v.pend)return '';\n    const e=ent(S.me,t.k)+(t.k==='annual'?adj(S.me,'annual'):0),a=avail(S.me,u,t.k);\n    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;\n    let viz;\n    if(e>0&&e<=24){const c=[],av=Math.max(0,e-used-pend);for(let i=0;i<Math.ceil(e);i++){const k=i+1;c.push(k<=Math.floor(av)?'a':k-.5===av?'h':k<=Math.ceil(av+pend)?'p':'u')}viz=`<div class=\"cells\" aria-hidden=\"true\">${c.map(k=>`<i class=\"${k}\"></i>`).join('')}</div>`}\n    else viz=`<div class=\"lbar\" aria-hidden=\"true\"><i data-w=\"${e?Math.max(0,Math.min(100,(e-used-pend)/e*100)).toFixed(1):0}\"></i><u data-w=\"${e?Math.min(100,pend/e*100).toFixed(1):0}\"></u></div>`;\n    return `<div class=\"lrow\"><div class=\"lhead\"><span class=\"chip t-${t.k}\">${t.c}</span><span class=\"ln\">${esc(tn(t.k))}</span><span class=\"lv\">${x(`<b>${esc(nf(a))}</b> daripada ${esc(nf(e))} baki`,`<b>${esc(nf(a))}</b> of ${esc(nf(e))} left`)}</span></div>${viz}${pend?`<p class=\"lp\">${esc(nf(pend))} ${x('hari menunggu kelulusan',pend==1?'day waiting for approval':'days waiting for approval')}</p>`:''}</div>`;\n  }).join('');\n}\nfunction holCard(){\n  const hs=[...hols()].filter(([d])=>d>=TODAY).sort().slice(0,5);\n  return `<div class=\"sec\"><h2 class=\"h2\">${x('Cuti umum akan datang','Upcoming public holidays')}</h2></div><div class=\"card\">${hs.length?hs.map(([d,n])=>`<div class=\"hol\"><b>${esc(n)}</b><span>${esc(fdw(d))}</span></div>`).join(''):`<p class=\"empty\">${x('Belum ada cuti umum ditambah.','No holidays added yet.')}${S.admin?' <a class=\"lnk\" href=\"#settings\">'+x('Tambah','Add')+'</a>':''}</p>`}</div>`;\n}\nfunction mgrBlock(){\n  const p=pendList();PEND=p;\n  const t=S.today;\n  let h=`<div class=\"sec\"><h2 class=\"h2\">${x('Kehadiran hari ini','Attendance today')}</h2><a class=\"lnk\" href=\"#attendance\">Open attendance</a></div>`;\n  h+=t?`<div class=\"card\"><div class=\"kpis\"><div><b>${t.in}</b><span>${x('Bertugas','On duty')}</span></div><div><b>${t.out}</b><span>${x('Sudah keluar','Clocked out')}</span></div><div><b>${t.absent}</b><span>${x('Belum hadir','Not in')}</span></div><div><b>${t.late}</b><span>${x('Lewat','Late')}</span></div></div></div>`:`<div class=\"card\"><p class=\"empty\">${x('Memuatkan…','Loading…')}</p></div>`;\n  h+=bkWarn();\n  h+=clashBlock();\n  h+=staleBlock();\n  h+=missBlock(3);\n  h+=flagBlock();\n  h+=`<div class=\"sec\"><h2 class=\"h2\">${x('Menunggu kelulusan','Waiting for approval')}${p.length?' ('+p.length+')':''}</h2><a class=\"lnk\" href=\"#approvals\">${x('Lihat semua','See all')}</a></div><div class=\"card\">`;\n  h+=p.length?p.slice(0,5).map((r,i)=>{const s=status(r),n=countDays(r);return `<div class=\"qa\">${chip(r.type)}<div class=\"t\"><b>${esc(nm(r.staff_id))}${r.urgent?' · <span class=\"warn\">'+x('Segera','Urgent')+'</span>':''}</b><span class=\"mu\">${s==='cancelreq'?x('Minta batal: ','Wants to cancel: '):''}${esc(tn(r.type))} · ${esc(rRange(r))} · ${esc(dl(n))}</span>${r.reason?`<div class=\"mu\">“${esc(r.reason)}”</div>`:''}<div class=\"act\">${s==='cancelreq'?`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_ok\">${x('Batalkan cuti','Cancel leave')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_no\">${x('Kekalkan','Keep')}</button>`:`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"approved\">${x('Lulus','Approve')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"rejected\">${x('Tolak','Reject')}</button>`}</div></div></div>`}).join(''):`<p class=\"empty\">${x('Tiada permohonan menunggu.','Nothing waiting.')}</p>`;\n  h+=`</div><div class=\"quick\"><a href=\"#report\">${ic('chart')}${x('Laporan bulanan','Monthly report')}</a><a href=\"#balances\">${ic('list')}Leave balances</a><a href=\"#payroll\">${ic('pay')}Payslips</a><a href=\"#sdocs\">${ic('doc')}Staff documents</a><a href=\"#log\">${ic('shd')}Activity log</a><a href=\"#staff\">${ic('ppl')}${x('Cuti staff','Staff leave')}</a><a href=\"#calendar\">${ic('cal')}${x('Kalendar','Calendar')}</a></div>`;\n  return h;\n}\n\n/* ---------- attendance checks (manager) ---------- */\nasync function loadSec(){const v=await call('/api/admin/sec/state').catch(()=>null);if(v&&!v.error){S.sec=v;if(S.view==='home'||S.view==='wifi'||S.view==='attendance')draw(1)}}\nconst FLAGTXT={wifi:'Not on clinic Wi-Fi',shared:'Shared phone',phone:'Not usual phone'};\nfunction flagWhy(f){return f.k==='shared'?'Done on '+(f.other?f.other+\"'s\":\"another staff member's\")+' phone':f.k==='wifi'?'Sent from a network that is not the clinic Wi-Fi':f.k==='phone'?'Not the phone this staff member normally uses':f.k}\nfunction flagRow(p){\n  const d=new Date(p.ts+8*36e5),when=d.toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'})+', '+hm(p.ts);\n  const wifi=p.flags.some(f=>f.k==='wifi');\n  return `<div class=\"fl\"><span class=\"flic\">${ic('flag',18)}</span><div class=\"t\"><b>${esc(p.name)}</b><span class=\"mu\">Clock ${esc(p.type)}, ${esc(when)}${p.dist!=null?', '+esc(p.dist)+' m from clinic':''}</span><ul>${p.flags.map(f=>`<li>${esc(flagWhy(f))}${f.k==='wifi'&&p.net?` <span class=\"mu\">(${esc(p.net)})</span>`:''}</li>`).join('')}</ul><div class=\"act\">${wifi?`<button class=\"btn\" data-act=\"strust\" data-id=\"${p.id}\">It's the clinic Wi-Fi</button>`:''}<button class=\"btn p\" data-act=\"sreview\" data-id=\"${p.id}\">Checked, it's fine</button></div></div></div>`;\n}\nasync function loadStale(){const v=await call('/api/admin/pay/stale').catch(()=>null);S.stale=v&&v.stale||[];if(S.view==='home'||S.view==='payroll')draw(1)}\nfunction clashBlock(){\n  const c=S.sec&&S.sec.clash||[];if(!c.length)return '';\n  return `<div class=\"sec\"><h2 class=\"h2\">Worked on a leave day (${c.length})</h2></div><div class=\"card\"><p class=\"mu\">These staff clocked in on a day of approved leave, so the day is still being taken from their leave balance.</p>${c.map(x=>`<div class=\"mo\"><div class=\"t\"><b>${esc(tc(x.name))}</b><span class=\"mu\">${esc(fdw(x.day))} · ${esc(x.type_name)}</span></div><button class=\"btn sm\" data-act=\"lvdrop\" data-id=\"${esc(x.id)}\" data-d=\"${esc(x.day)}\">Give the day back</button></div>`).join('')}</div>`;\n}\nfunction bkLine(k){\n  if(!k)return '';const l=k.last;\n  if(!l)return `<p class=\"note\">${ic('info',18)}<span>No nightly backup has run yet. The first one runs at about 3am.</span></p>`;\n  const age=(Date.now()-l.at)/36e5,ok=age<36;\n  return `<p class=\"${ok?'nw nwok':'note warnn'}\">${ic(ok?'chk':'info',16)}<span>Last backup ${esc(fts(l.at))} at ${esc(hm(l.at))}: ${esc(l.kb)} KB${l.r2?', saved to file storage':''}${l.mailed?', emailed':''}.${ok?'':' That is more than a day ago. Something may be wrong.'}</span></p>`;\n}\nasync function loadBk(){const v=await call('/api/admin/ops/backup-status').catch(()=>null);S.bk=v&&!v.error?v:null;if(S.view==='home')draw(1)}\nfunction bkWarn(){const l=S.bk&&S.bk.last;if(!l||(Date.now()-l.at)/36e5<36)return '';return `<div class=\"card\">${bkLine(S.bk)}<div class=\"btns mb0\"><a class=\"lnk\" href=\"#csettings\">Clinic settings</a></div></div>`}\nfunction staleBlock(){\n  const st=S.stale||[];if(!st.length)return '';\n  return `<div class=\"sec\"><h2 class=\"h2\">Payslips to update</h2><a class=\"lnk\" href=\"#payprep\">Prepare payroll</a></div><div class=\"card stl\"><p class=\"mu\">Something changed after these were published (leave, roster, a closure or attendance), so they no longer match the calendar.</p>${st.map(x=>`<div class=\"mo\"><div class=\"t\"><b>${esc(tc(x.name))} · ${esc(monthName(x.month))}</b><span class=\"mu\">${esc(x.stale.map(k=>`${k.name} ${k.then} → ${k.now}`).join(', '))}</span></div><button class=\"btn sm\" data-act=\"stfix\" data-m=\"${esc(x.month)}\">Fix</button></div>`).join('')}</div>`;\n}\nfunction missRow(r){return `<div class=\"mo\"><div class=\"t\"><b>${esc(tc(r.name))}</b><span class=\"mu\">${esc(fdw(r.day))} · clocked in ${esc(hm(r.in_ts))}, no clock-out</span></div><button class=\"btn sm\" data-act=\"mofix\" data-s=\"${r.staff_id}\" data-d=\"${esc(r.day)}\" data-i=\"${r.in_ts}\">Add clock-out</button></div>`}\nfunction missBlock(max){\n  const m=S.sec&&S.sec.missing||[];if(!m.length)return '';\n  return `<div class=\"sec\"><h2 class=\"h2\">Missed clock-outs (${m.length})</h2>${max?'<a class=\"lnk\" href=\"#attendance\">See all</a>':''}</div><div class=\"card\"><p class=\"mu\">These days have a clock-in but no clock-out, so their hours don't count. Add the time they left.</p>${m.slice(0,max||99).map(missRow).join('')}${max&&m.length>max?`<p class=\"mu\">${m.length-max} more in Attendance.</p>`:''}</div>`;\n}\nfunction flagBlock(){\n  const f=S.sec&&S.sec.flagged||[];if(!f.length)return '';\n  return `<div class=\"sec\"><h2 class=\"h2\">Clock-ins to check (${f.length})</h2><a class=\"lnk\" href=\"#attendance\">All records</a></div><div class=\"card flags\">${f.slice(0,6).map(flagRow).join('')}${f.length>6?`<p class=\"mu\">${f.length-6} more in the attendance admin.</p>`:''}</div>`;\n}\nfunction vWifi(){\n  if(!S.admin)return needStaff('Clinic Wi-Fi');\n  const v=S.sec;if(!v)return `<h1 class=\"h1\">Clinic Wi-Fi</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`;\n  const here=v.nets.find(n=>n.net===v.here);\n  return `<h1 class=\"h1\">Clinic Wi-Fi</h1><p class=\"sub\">Clock-ins are checked against these networks. A fake-GPS app can't change which network a phone is on, so a clock-in from anywhere else is flagged red and emailed to you.</p>\n<div class=\"card mt16 nethere\"><p class=\"lbl f\">The network you're on now</p><p class=\"addr\">${esc(v.here||'Unknown')}</p>${here?`<p class=\"nw nwok\">${ic('wifi',16)}Saved as ${esc(here.label||'clinic Wi-Fi')}</p>`:`<p class=\"mu\">Not saved. Only add it if this phone or computer is on the clinic Wi-Fi right now.</p><label class=\"lbl f\" for=\"w_label\">Name</label><input class=\"fi\" id=\"w_label\" value=\"Clinic Wi-Fi\" maxlength=\"40\"><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"shere\">Add this network</button></div>`}</div>\n<h2 class=\"h2\">Saved networks</h2><div class=\"card\">${v.nets.map(n=>`<div class=\"hol\"><b>${esc(n.label||'Clinic Wi-Fi')}<span class=\"mu addr\">${esc(n.net)}</span></b><span><button class=\"lnk\" data-act=\"suntrust\" data-id=\"${n.id}\">Remove</button></span></div>`).join('')||'<p class=\"empty\">None yet, so the Wi-Fi check is off.</p>'}</div>\n${(v.suggest||[]).length?`<h2 class=\"h2\">Maybe the clinic's new address</h2><div class=\"card\">${v.suggest.map(g=>`<div class=\"mo\"><div class=\"t\"><b class=\"addr\">${esc(g.net)}</b><span class=\"mu\">${g.staff} staff, ${g.punches} clock-ins, all at the clinic by GPS. Last ${esc(fts(g.last))}.</span></div><button class=\"btn sm\" data-act=\"strustn\" data-net=\"${esc(g.net)}\">Trust</button></div>`).join('')}<p class=\"hint2\">Trust it if you're sure they were at the clinic. Their \"not on the clinic Wi-Fi\" flags from it are cleared.</p></div>`:''}\n<p class=\"mu\">Your internet provider may change the clinic's address now and then. When 2 or more staff clock in from a new network at the clinic on the same day, you get a notification and it shows above, ready to trust.</p>\n<h2 class=\"h2\">Reception screen</h2><div class=\"card\"><p class=\"mu\">A tablet or computer at reception shows a code that changes every 30 seconds. Staff who aren't on the clinic Wi-Fi type it when they clock in, so their clock-in isn't flagged. A photo of the code sent to someone at home stops working within a minute.</p>\n${v.kiosk&&v.kiosk.here?`<p class=\"nw nwok\">${ic('chk',16)}This device is a reception screen.</p><div class=\"btns mb0\"><a class=\"btn p\" href=\"/kiosk\">Open the reception screen</a></div>`:`<ol class=\"mu steps2\"><li>On the reception tablet or computer, open staff.klinikalbaghdadi.com/admin and log in as manager.</li><li>Open Menu, then Clinic Wi-Fi, and tap the button below.</li><li>You're logged out of manager on that device, and it shows the code. Leave it open.</li></ol><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"kpair\">Use this device as the reception screen</button></div>`}\n<div class=\"btns mb0\"><button class=\"lnk\" data-act=\"kreset\">Turn off all reception screens</button></div></div>`;\n}\n\n/* ---------- requests ---------- */\nfunction myList(){\n  let l=S.myReq.map(r=>({r,s:status(r)}));\n  if(F.types.length)l=l.filter(v=>F.types.includes(v.r.type));\n  if(F.sts.length)l=l.filter(v=>F.sts.includes(v.s));\n  if(F.year)l=l.filter(v=>datesOf(v.r).some(d=>d.startsWith(F.year)));\n  const k=v=>datesOf(v.r)[0]||'';\n  l.sort(F.sort==='old'?(a,b)=>k(a).localeCompare(k(b)):F.sort==='sent'?(a,b)=>b.r.created_at-a.r.created_at:(a,b)=>k(b).localeCompare(k(a)));\n  return l;\n}\nconst needStaff=t=>`<h1 class=\"h1\">${t}</h1><div class=\"card mt16\"><p class=\"empty\">${x('Log masuk dengan kod staff dan PIN untuk lihat ini.','Log in with your staff code and PIN to see this.')} <button class=\"lnk\" data-act=\"showlogin\">${x('Log masuk staff','Staff log in')}</button></p></div>`;\nfunction vRequests(){\n  if(!S.me)return needStaff(x('Permohonan saya','My requests'));\n  const l=myList(),nF=F.types.length+F.sts.length+(F.year?1:0)+(F.sort!=='new'?1:0);\n  return `<h1 class=\"h1\">${x('Permohonan saya','My requests')}</h1><p class=\"sub\">${x('Permohonan cuti ','Leave requests in ')}${YEAR}: ${S.myReq.filter(r=>datesOf(r).some(d=>d.startsWith(String(YEAR)))).length}</p>\n<div class=\"btns\"><button class=\"btn\" data-act=\"filter\">${ic('flt',18)}${x('Tapis','Filter')}${nF?` (${nF})`:''}</button><a class=\"btn p\" href=\"#apply\">${ic('plus',18)}${x('Mohon cuti','Apply for leave')}</a></div>\n${l.length?l.map(({r,s})=>ticket(r,s,'')).join(''):`<div class=\"card emp\"><i>${ic('list',28)}</i><b>${S.myReq.length?x('Tiada yang sepadan','Nothing matches'):x('Belum ada permohonan','No requests yet')}</b><p class=\"mu\">${S.myReq.length?x('Cuba tukar tapisan.','Try changing the filter.'):x('Tekan butang + untuk mohon cuti pertama anda.','Tap the + button to apply for your first leave.')}</p></div>`}`;\n}\nfunction filterSheet(){\n  const yrs=[...new Set(S.myReq.flatMap(r=>datesOf(r).map(d=>d.slice(0,4))))].sort().reverse();\n  openSheet(`<div class=\"sh\"><h2>${x('Tapis','Filter')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<label class=\"lbl f\" for=\"fs\">${x('Susun ikut','Sort by')}</label><select class=\"fi\" id=\"fs\"><option value=\"new\">${x('Tarikh cuti, terbaru dahulu','Leave dates, newest first')}</option><option value=\"old\">${x('Tarikh cuti, terlama dahulu','Leave dates, oldest first')}</option><option value=\"sent\">${x('Baru dihantar','Recently sent')}</option></select>\n<p class=\"lbl\">${x('Jenis cuti','Leave type')}</p>${TYPES.map(t=>`<label class=\"cb\"><input type=\"checkbox\" name=\"ft\" value=\"${t.k}\" ${F.types.includes(t.k)?'checked':''}>${chip(t.k)} ${esc(tn(t.k))}</label>`).join('')}\n<p class=\"lbl\">Status</p>${Object.keys(STL).map(k=>`<label class=\"cb\"><input type=\"checkbox\" name=\"fst\" value=\"${k}\" ${F.sts.includes(k)?'checked':''}>${stl(k)}</label>`).join('')}\n<label class=\"lbl\" for=\"fy\">${x('Tahun','Year')}</label><select class=\"fi\" id=\"fy\"><option value=\"\">${x('Semua tahun','All years')}</option>${yrs.map(y=>`<option ${F.year===y?'selected':''}>${y}</option>`).join('')}</select>\n<div class=\"btns end\"><button class=\"btn d\" data-act=\"freset\">${x('Set semula','Reset')}</button><button class=\"btn p\" data-act=\"fshow\">${x('Papar','Show')}</button></div>`);\n  $('fs').value=F.sort;\n}\nfunction reqSheet(id){\n  const r=S.myReq.find(v=>v.id===id)||S.all.find(v=>v.id===id);if(!r)return;\n  const mine=S.myReq.includes(r),s=status(r),future=(datesOf(r).slice(-1)[0]||'')>=TODAY,ds=mine?myDocs(r.id):S.adocs.filter(d=>d.req_id===r.id);\n  openSheet(`<div class=\"sh\"><h2 class=\"ttl\">${chip(r.type)}${mine?'':esc(tc(nm(r.staff_id)))+', '}${esc(tn(r.type))}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<span class=\"st ${s}\">${stl(s)}</span>${r.urgent?' <span class=\"st cancelled\">'+x('Segera','Urgent')+'</span>':''}\n<div class=\"chk\"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(countDays(r)))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${r.note?`<dt>${x('Nota pengurus','Manager\\'s note')}</dt><dd>${esc(r.note)}</dd>`:''}</dl></div>\n<p class=\"lbl\">${x('Dokumen','Documents')}</p><div class=\"files\">${ds.map(docRow).join('')||'<p class=\"empty\">'+x('Tiada dokumen.','No documents.')+'</p>'}</div>\n${mine&&ds.length<5&&s!=='cancelled'?`<label class=\"up\">${ic('clip',18)}${x('Tambah gambar atau PDF','Add a photo or PDF')}<input type=\"file\" accept=\"image/*,application/pdf\" data-file=\"req\" data-id=\"${esc(r.id)}\"></label>`:''}\n<p class=\"msg\" id=\"rmsg\" role=\"status\"></p>\n<div class=\"btns mb0\">${mine&&s==='pending'?`<button class=\"btn\" data-act=\"rcancel\" data-id=\"${esc(r.id)}\">${x('Batalkan permohonan','Cancel this request')}</button>`:''}${mine&&s==='approved'&&future?`<button class=\"btn\" data-act=\"rcancel\" data-id=\"${esc(r.id)}\">${x('Minta batal cuti ini','Ask to cancel this leave')}</button>`:''}</div>`);\n}\n\n/* ---------- apply wizard ---------- */\nfunction availTxt(k){if(!S.me)return '';const a=avail(S.me,usage(S.myReq),k);return a==null?x('Tiada had','No limit'):dl(a)+x(' baki',' available')}\nconst foot=(l,r)=>`<div class=\"wf\"><div class=\"in\"><span>${l}</span>${r}</div></div>`;\nfunction monthCells(y,m,cell){const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();let h='';for(let i=0;i<off;i++)h+='<div class=\"c0\"></div>';for(let d=1;d<=dim;d++)h+=cell(y+'-'+pad(m+1)+'-'+pad(d));return h}\nconst DH=()=>LANG==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:['Is','Se','Ra','Kh','Ju','Sa','Ah'];\nconst activeMine=()=>S.myReq.filter(r=>r.status==='pending'||r.status==='approved');\nfunction vApply(){\n  if(!S.me)return needStaff(x('Mohon cuti','Apply for leave'));\n  const steps=[x('Jenis cuti','Leave type'),x('Tarikh','Dates'),x('Butiran & semak','Details & review')];\n  let h=`<div class=\"sh\"><h1 class=\"h1\">${x('Mohon cuti','Apply for leave')}</h1><button class=\"x g\" data-act=\"wclose\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<div class=\"steps\">${steps.map((s,i)=>`<div class=\"${i<W.step?'on':''}\">${i+1}. ${s}</div>`).join('')}</div>`;\n  if(W.step===1){\n    h+=`<h2 class=\"h2 mt8\">${x('Jenis cuti apa?','What kind of leave?')}</h2><div class=\"tgrid\" role=\"radiogroup\">`+TYPES.filter(t=>hasType(S.me,t.k)).map(t=>`<button class=\"tcard${W.type===t.k?' on':''}\" role=\"radio\" aria-checked=\"${W.type===t.k}\" data-act=\"wtype\" data-k=\"${t.k}\">${chip(t.k)}<b>${esc(tn(t.k))}</b><span>${esc(availTxt(t.k))}</span></button>`).join('')+'</div>';\n    h+=foot('',`<button class=\"btn p\" data-act=\"wnext\" ${W.type?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);\n  }else if(W.step===2){\n    const t=T[W.type],cal=t.cnt==='cal';\n    const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');\n    const [y,mo]=m.split('-').map(Number);\n    const busy=teamEntries().filter(e=>e.staff_id!==S.me);\n    const mineD=new Set(activeMine().flatMap(datesOf));\n    const hl=hols();\n    h+=`<h2 class=\"h2 mt8\">${x('Bila?','When?')}</h2><p class=\"ttl n\">${chip(W.type)}${esc(tn(W.type))} <button class=\"lnk\" data-act=\"wstep\" data-s=\"1\">${x('Tukar','Change')}</button></p>\n<p class=\"mu\">${cal?x(`Tekan hari pertama. ${t.d||''} hari berturut-turut akan diisi; tekan hari lain untuk tukar hari terakhir.`,`Tap the first day. ${t.d||''} days in a row are filled in; tap another day to change the last day.`):x('Tekan tarikh untuk tambah atau buang. Titik kuning: ada staff lain bercuti.','Tap a date to add or remove it. A yellow dot means someone else is off.')}</p>\n<div class=\"card pick\" data-swipe=\"pick\"><div class=\"ctb\"><button class=\"ib\" data-act=\"wm\" data-d=\"-1\" aria-label=\"${x('Bulan lepas','Previous month')}\">${ic('l')}</button><h2>${esc(fm(y,mo-1))}</h2><button class=\"ib\" data-act=\"wm\" data-d=\"1\" aria-label=\"${x('Bulan depan','Next month')}\">${ic('r')}</button></div>\n<div class=\"gr swp${SL()}\">${DH().map(d=>`<div class=\"dh\">${d}</div>`).join('')}${monthCells(y,mo-1,s=>{\n      const rest=!isWork(s)||tooSoon(W.type,s),cls=['dc',hl.has(s)?'hol':rest?'rest':'',peakOf(s)&&W.type==='annual'?'peak':'',W.dates.includes(s)?'on':'',s===TODAY?'today':''].join(' ');\n      return `<button class=\"${cls}\" data-act=\"wday\" data-d=\"${s}\" aria-pressed=\"${W.dates.includes(s)}\" aria-label=\"${esc(fdw(s))}${hl.has(s)?', '+esc(hl.get(s)):rest?', '+x('hari rehat','rest day'):''}\"><span class=\"n\">${+s.slice(8)}</span>${busy.some(e=>covers(e,s))||mineD.has(s)?'<i class=\"dot\"></i>':''}</button>`;\n    })}</div></div>${W.type==='annual'&&NOTICE()?`<p class=\"mu\">${x(`Cuti tahunan perlu notis ${NOTICE()} hari, jadi tarikh paling awal ialah ${esc(fdw(add(TODAY,NOTICE())))}. Untuk hal mengejut, guna cuti kecemasan.`,`Annual leave needs ${NOTICE()} days' notice, so the earliest date is ${esc(fdw(add(TODAY,NOTICE())))}. For something sudden, use emergency leave.`)}</p>`:''}<p class=\"mu\" role=\"status\">${esc(W.msg||'')}</p>`;\n    if(W.dates.length===1&&!cal&&isWork(W.dates[0]))h+=`<div class=\"seg\" role=\"group\">${[['',x('Sehari penuh','Full day')],['am',x('Pagi','Morning')],['pm',x('Petang','Afternoon')]].map(([v,l])=>`<button data-act=\"whalf\" data-v=\"${v}\" aria-pressed=\"${W.half===v}\">${l}</button>`).join('')}</div>`;\n    const r={type:W.type,dates:W.dates,half:W.half};\n    if(W.dates.length)h+=`<div class=\"note\">${ic('info',18)}<span>${esc(dl(countDays(r)))} ${x('dipilih','selected')}: ${esc(cal?rRange(r):sumDates(W.dates))}</span></div>`;\n    h+=peakNote(W.type,W.dates);\n    h+=foot(`<button class=\"btn d\" data-act=\"wstep\" data-s=\"1\">${x('Kembali','Back')}</button>`,`<button class=\"btn p\" data-act=\"wnext\" ${countDays(r)?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);\n  }else if(W.step===3){\n    const r={type:W.type,dates:W.dates,half:W.half};\n    const a=avail(S.me,usage(S.myReq),W.type),n=countDays(r),k=T[W.type].from||W.type;\n    const others=S.staff.filter(p=>p.id!==S.me);\n    const clash=activeMine().find(v=>datesOf(v).some(d=>W.dates.includes(d)));\n    h+=`<label class=\"lbl f\" for=\"w_reason\">${x('Sebab','Reason')} <small>(${x('pilihan','optional')})</small></label><textarea class=\"fi\" id=\"w_reason\" data-w=\"reason\" maxlength=\"500\" placeholder=\"${x('cth. Majlis keluarga di Melaka','e.g. Family wedding in Melaka')}\">${esc(W.reason)}</textarea>\n<label class=\"lbl\" for=\"w_si\">${x('Pengganti','Stand-in')} <small>(${x('pilihan','optional')})</small></label><select class=\"fi\" id=\"w_si\" data-w=\"standin\"><option value=\"\">${x('Tiada pengganti','No stand-in')}</option>${others.map(p=>`<option value=\"${p.id}\" ${String(W.standin)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>\n<label class=\"lbl\" for=\"w_ct\">${x('No. telefon semasa cuti','Contact number while away')} <small>(${x('pilihan','optional')})</small></label><input class=\"fi\" id=\"w_ct\" data-w=\"contact\" type=\"tel\" inputmode=\"tel\" maxlength=\"30\" value=\"${esc(W.contact)}\" placeholder=\"012-345 6789\">\n<p class=\"lbl\">${x('Dokumen sokongan','Supporting document')} <small>(${x('pilihan, cth. slip MC','optional, e.g. MC slip')})</small></p>\n<label class=\"up\">${ic('clip',18)}${x('Lampir gambar atau PDF','Attach a photo or PDF')}<input type=\"file\" accept=\"image/*,application/pdf\" multiple data-file=\"w\"></label><div class=\"files\">${FILES.map((f,i)=>`<div class=\"fil\">${ic('doc',18)}${esc(f.name)}<button class=\"lnk\" data-act=\"wrmf\" data-i=\"${i}\">${x('Buang','Remove')}</button></div>`).join('')}</div>\n<div class=\"chk\"><h3>${x('Semak sebelum hantar','Check before sending')}</h3><dl><dt>${x('Cuti','Leave')}</dt><dd>${esc(tn(W.type))}</dd><dt>${x('Tarikh','Dates')}</dt><dd>${esc(T[W.type].cnt==='cal'?rRange(r):sumDates(W.dates))}${W.half?` (${half(W.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd><dt>${x('Pelulus','Approver')}</dt><dd>${esc(approver())}</dd></dl></div>\n${a!=null?`<div class=\"note\">${ic('info',18)}<span${a-n<0?' class=\"warn\"':''}>${x('Baki '+T[k].c+' selepas permohonan ini: ',T[k].c+' balance after this request: ')}${esc(dl(a-n))}.${a-n<0?x(' Melebihi baki anda.',' That is more than you have.'):''}</span></div>`:''}\n${peakNote(W.type,W.dates)}${clash?`<div class=\"note warn\">${ic('info',18)}${x('Anda sudah ada cuti pada ','You already have leave on ')}${esc(rRange(clash))}.</div>`:''}\n<p class=\"msg\" role=\"status\">${esc(W.msg||'')}</p>`;\n    h+=foot(`<button class=\"btn d\" data-act=\"wstep\" data-s=\"2\">${x('Kembali','Back')}</button>`,`<button class=\"btn p\" data-act=\"wsend\">${x('Hantar untuk kelulusan','Send for approval')}</button>`);\n  }else{\n    h+=`<div class=\"card done\"><div class=\"ok\">${ic('chk',22)}</div><h2>${x('Permohonan dihantar','Request sent')}</h2><p class=\"mu\">${esc(approver())} ${x('boleh lihat sekarang. Jawapan akan muncul di Permohonan saya.','can see it now. The answer will show under My requests.')}${W.msg?' '+esc(W.msg):''}</p><div class=\"btns mid\"><a class=\"btn p\" href=\"#requests\">${x('Permohonan saya','My requests')}</a><button class=\"btn\" data-act=\"wnew\">${x('Mohon lagi','Apply again')}</button></div></div>`;\n  }\n  return h;\n}\nfunction peakNote(type,dates){\n  if(type!=='annual')return '';const ps=[...new Set((dates||[]).map(peakOf).filter(Boolean))];if(!ps.length)return '';\n  return `<div class=\"note warn\">${ic('info',18)}<span>${x(`${esc(ps.map(p=>p.name).join(', '))} ialah musim sibuk. Cuti tahunan pada masa itu perlu kelulusan bertulis ${esc(approver())} dahulu.`,`${esc(ps.map(p=>p.name).join(', '))} is a peak period. Annual leave then needs ${esc(approver())}'s written approval first.`)}</span></div>`;\n}\nfunction wDay(s){\n  const t=T[W.type];W.msg='';\n  if(t.cnt==='cal'){\n    if(!W.dates.length||W._end){const n=t.d||1;W.dates=[];for(let i=0;i<n;i++)W.dates.push(add(s,i));W._end=false;W.msg=n>1?x(`${n} hari diisi dari ${fd(s)}. Tekan hari lain untuk tukar hari terakhir.`,`Filled ${n} days from ${fd(s)}. Tap another day to change the last day.`):''}\n    else{const a=W.dates[0];W.dates=[];if(s<a)W.dates.push(s);else for(let v=a;v<=s;v=add(v,1))W.dates.push(v);W._end=true}\n  }else{\n    if(!isWork(s)){const h=hols().get(s);W.msg=`${fdw(s)}: ${h?h+x(' (cuti umum)',' (public holiday)'):x('Hari rehat','Rest day')}.`}\n    else if(tooSoon(W.type,s)&&!W.dates.includes(s))W.msg=x(`${fdw(s)} terlalu awal. Cuti tahunan perlu notis ${NOTICE()} hari. Guna cuti kecemasan untuk hal mengejut.`,`${fdw(s)} is too soon. Annual leave needs ${NOTICE()} days' notice. Use emergency leave for something sudden.`);\n    else if(W.dates.includes(s))W.dates=W.dates.filter(d=>d!==s);\n    else W.dates=[...W.dates,s].sort();\n    if(W.dates.length!==1)W.half='';\n  }\n}\nasync function prepFile(f){\n  if(/^image\\//.test(f.type)&&f.type!=='image/gif'){\n    const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});\n    const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});\n    const sc=Math.min(1,1600/Math.max(img.width,img.height));\n    const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);\n    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);\n    let q=.82,d=cv.toDataURL('image/jpeg',q);\n    while(d.length>1.9e6&&q>.4){q-=.12;d=cv.toDataURL('image/jpeg',q)}\n    return {name:f.name.replace(/\\.[^.]+$/,'')+'.jpg',mime:'image/jpeg',data:d.split(',')[1]};\n  }\n  if(f.type!=='application/pdf')throw new Error(x('Lampirkan gambar atau PDF.','Attach a photo or a PDF.'));\n  if(f.size>8388608)throw new Error(x('PDF mesti bawah 8 MB. Gambar slip pun boleh.','The PDF must be under 8 MB. A photo of the slip works too.'));\n  const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});\n  return {name:f.name,mime:'application/pdf',data:String(d).split(',')[1]};\n}\nasync function upload(reqId,files){\n  const bad=[];\n  for(const f of files){try{const p=await prepFile(f);const r=await api('doc',{req_id:reqId,...p});if(r.error)bad.push(f.name+': '+r.error)}catch(e){bad.push(f.name+': '+(e&&e.message||x('tidak dapat dibaca','could not be read')))}}\n  return bad;\n}\nasync function wSend(btn){\n  btn.disabled=true;btn.textContent=x('Menghantar…','Sending…');W.msg='';\n  const ds=[...W.dates].sort();\n  const r=await api('request',{type:W.type,dates:ds,start:ds[0],end:ds[ds.length-1],half:W.half,reason:W.reason,standin:W.standin,contact:W.contact}).catch(()=>({error:x('Tidak dapat dihantar. Semak internet dan cuba lagi.',\"Couldn't send. Check your connection and try again.\")}));\n  if(r.error){W.msg=r.error;if(r._status===401)return showLogin();draw(1);return}\n  let bad=[];if(FILES.length)bad=await upload(r.id,FILES);\n  FILES=[];W=blankW();W.step=4;W.msg=bad.length?x('Sesetengah fail tidak dilampirkan: ','Some files were not attached: ')+bad.join('; '):'';\n  await load();\n}\n\n/* ---------- urgent ---------- */\nfunction vUrgent(){\n  if(!S.me)return needStaff(x('Cuti segera','Urgent leave'));\n  const ok=isWork(TODAY);\n  return `<a class=\"lnk back\" href=\"#home\">${ic('back',18)}${x('Utama','Home')}</a>\n<h1 class=\"h1 mt12\">${x('Cuti segera','Urgent leave')}</h1><p class=\"sub\">${x(`Untuk hari ini, ${fdw(TODAY)}, sehari penuh. ${approver()} akan nampak serta-merta sebagai segera. Tambah butiran dan sijil bila anda kembali.`,`For today, ${fdw(TODAY)}, a full day. ${approver()} sees it straight away, marked urgent. Add details and any certificate when you're back.`)}</p>\n${ok?'':`<div class=\"note warn\">${ic('info',18)}${x('Hari ini bukan hari kerja.',\"Today isn't a working day.\")}</div>`}\n<p class=\"lbl\">${x('Jenis cuti','Leave type')}</p>${TYPES.filter(t=>t.urg).map(t=>`<button class=\"opt\" role=\"radio\" aria-checked=\"${W.utype===t.k}\" data-act=\"utype\" data-k=\"${t.k}\"><span class=\"r\"></span>${chip(t.k)}${esc(tn(t.k))}<span class=\"av\">${esc(availTxt(t.k))}</span></button>`).join('')}\n<label class=\"lbl\" for=\"u_r\">${x('Sebab','Reason')}</label><textarea class=\"fi\" id=\"u_r\" data-w=\"ureason\" maxlength=\"500\" placeholder=\"${x('cth. Demam sejak semalam','e.g. Fever since last night')}\">${esc(W.ureason||'')}</textarea>\n<p class=\"${W.uok?'okmsg':'msg'}\" role=\"status\">${esc(W.umsg||'')}</p>\n<div class=\"btns\"><button class=\"btn p\" data-act=\"usend\" ${ok&&W.utype?'':'disabled'}>${x('Hantar sekarang','Send now')}</button></div>`;\n}\nasync function uSend(btn){\n  btn.disabled=true;\n  const r=await api('request',{type:W.utype,dates:[TODAY],start:TODAY,end:TODAY,reason:W.ureason||'',urgent:true}).catch(()=>({error:x('Tidak dapat dihantar.',\"Couldn't send.\")}));\n  if(r.error){W.umsg=r.error;W.uok=false;if(r._status===401)return showLogin();draw(1);return}\n  W.utype='';W.ureason='';W.uok=true;W.umsg=x('Dihantar. Semoga cepat sembuh. Buka di Permohonan saya untuk tambah sijil nanti.','Sent. Get well soon. Open it under My requests to add a certificate later.');await load();\n}\n\n/* ---------- calendar ---------- */\nfunction teamEntries(){\n  const out=[];\n  if(S.admin){for(const r of S.all){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}\n  else{for(const c of S.team)out.push({...c,st:'approved'});for(const r of S.myReq){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}\n  return out;\n}\nfunction vCalendar(){\n  let ents=teamEntries();if(C.who==='me')ents=ents.filter(e=>e.staff_id===S.me);\n  const hl=hols(),seeType=e=>S.admin||e.staff_id===S.me;\n  const at=s=>ents.filter(e=>covers(e,s)&&(T[e.type]&&T[e.type].cnt==='cal'||isWork(s)));\n  let title,body;\n  if(C.view==='year'){\n    const y=+C.cur.slice(0,4);title=String(y);\n    body=`<div class=\"yr swp${SL()}\" data-swipe=\"cal\">${Array.from({length:12},(_,m)=>`<button class=\"ym\" data-act=\"cmonth\" data-d=\"${y}-${pad(m+1)}-01\"><b>${esc(new Date(y,m,1).toLocaleDateString(LOC(),{month:'short'}))}</b><div class=\"gr\">${monthCells(y,m,s=>`<span class=\"${[isWork(s)?'w':'',hl.has(s)?'h':at(s).length?'l':'',s===TODAY?'t':''].join(' ')}\">${+s.slice(8)}</span>`)}</div></button>`).join('')}</div>`;\n  }else{\n    const cell=s=>{const e=at(s),mine=e.some(v=>v.staff_id===S.me&&v.st!=='pending');return `<button class=\"${['dc',hl.has(s)?'hol':!isWork(s)?'rest':'',mine?'mine':'',s===TODAY?'today':'',s===C.sel?'sel':''].join(' ')}\" data-act=\"cday\" data-d=\"${s}\" aria-label=\"${esc(fdw(s))}${e.length?', '+e.length+x(' bercuti',' on leave'):''}\"><span class=\"n\">${+s.slice(8)}</span><span class=\"bars\">${e.slice(0,3).map(v=>`<i class=\"t-${seeType(v)?esc(v.type):'off'}${v.st==='pending'?' p':''}\"></i>`).join('')}</span>${e.length>3?`<span class=\"more\">+${e.length-3}</span>`:''}</button>`};\n    const hd=(LANG==='en'?['M','T','W','T','F','S','S']:['I','S','R','K','J','S','A']).map(d=>`<div class=\"dh\">${d}</div>`).join('');\n    if(C.view==='week'){title=x('Minggu ','Week of ')+fd(C.cur);body=`<div class=\"gr swp${SL()}\" data-swipe=\"cal\">${hd}${Array.from({length:7},(_,i)=>cell(add(C.cur,i))).join('')}</div>`}\n    else{const [y,m]=C.cur.split('-').map(Number);title=fm(y,m-1);body=`<div class=\"gr swp${SL()}\" data-swipe=\"cal\">${hd}${monthCells(y,m-1,cell)}</div>`}\n    const e=at(C.sel);\n    body+=`<div class=\"day\"><h3>${esc(fdw(C.sel))}</h3>${hl.has(C.sel)?`<div class=\"ev h\"><b>${esc(hl.get(C.sel))}</b><div class=\"mu\">${x('Cuti umum, sepanjang hari','Public holiday, all day')}</div></div>`:''}${!isWork(C.sel)&&!hl.has(C.sel)?'<p class=\"mu\">'+x('Hari rehat.','Rest day.')+'</p>':''}\n${e.map(v=>`<div class=\"ev l${v.st==='pending'?' p':''}\">${seeType(v)?chip(v.type):offChip()}<b>${esc(nm(v.staff_id))}</b><span class=\"mu\">${v.st==='pending'?x('Menunggu','Pending'):seeType(v)?esc(tn(v.type)):x('Bercuti','On leave')}${v.half?' · '+x('separuh hari','half day'):''}</span></div>`).join('')}\n${!e.length&&isWork(C.sel)?'<p class=\"mu\">'+x('Tiada sesiapa bercuti hari ini.','Nobody is on leave this day.')+'</p>':''}\n${S.me&&isWork(C.sel)&&C.sel>=add(TODAY,-30)?`<button class=\"btn\" data-act=\"capply\" data-d=\"${C.sel}\">${ic('cal',18)}${x('Mohon cuti pada hari ini','Apply for leave on this day')}</button>`:''}</div>`;\n  }\n  return `<div class=\"ctb\"><button class=\"ib\" data-act=\"copts\" aria-label=\"${x('Pilihan kalendar','Calendar options')}\">${ic('menu')}</button><button class=\"ib\" data-act=\"cnav\" data-d=\"-1\" aria-label=\"${x('Sebelum','Previous')}\">${ic('l')}</button><h2>${esc(title)}</h2><button class=\"ib\" data-act=\"cnav\" data-d=\"1\" aria-label=\"${x('Seterusnya','Next')}\">${ic('r')}</button><button class=\"btn\" data-act=\"ctoday\">${x('Hari ini','Today')}</button></div>${body}`.replace('</div><div class=\"day\">','</div><p class=\"swh\">'+x('Leret ke kiri / kanan untuk tukar ','Swipe left / right to change ')+(C.view==='year'?x('tahun','year'):C.view==='week'?x('minggu','week'):x('bulan','month'))+'</p><div class=\"day\">');\n}\nfunction cOpts(){\n  openSheet(`<div class=\"sh\"><h2>${x('Pilihan kalendar','Calendar options')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<p class=\"lbl f\">${x('Paparan','View')}</p><div class=\"seg m0\">${[['year',x('Tahun','Year')],['month',x('Bulan','Month')],['week',x('Minggu','Week')]].map(([v,l])=>`<button data-act=\"cview\" data-v=\"${v}\" aria-pressed=\"${C.view===v}\">${l}</button>`).join('')}</div>\n${S.me?`<p class=\"lbl\">${x('Tunjuk','Show')}</p>${[['all',x('Semua','Everyone')],['me',x('Saya sahaja','Only me')]].map(([v,l])=>`<button class=\"opt\" role=\"radio\" aria-checked=\"${C.who===v}\" data-act=\"cwho\" data-v=\"${v}\"><span class=\"r\"></span>${l}</button>`).join('')}`:''}\n<p class=\"mu\">${x('Tekan sesuatu hari untuk lihat siapa bercuti. Rakan sekerja hanya nampak anda bercuti, bukan sebabnya.',\"Tap a day to see who's off. Colleagues only see that you're off, not why.\")}</p>`);\n}\n\n/* ---------- documents, me, help ---------- */\nfunction vDocs(){\n  if(!S.me)return needStaff(x('Dokumen saya','My documents'));\n  const all=S.docs.map(d=>({d,r:S.myReq.find(r=>r.id===d.req_id)})).filter(v=>v.r);\n  return `<h1 class=\"h1\">${x('Dokumen saya','My documents')}</h1><p class=\"sub\">${x('Semua dokumen pada permohonan cuti anda.','Every document on your leave requests.')}</p>\n<div class=\"mt16\">${all.length?all.map(({d,r})=>`<div class=\"card\">${docRow(d)}<p class=\"mu\">${chip(r.type)} ${esc(tn(r.type))} · ${esc(rRange(r))} <button class=\"lnk\" data-act=\"req\" data-id=\"${esc(r.id)}\">${x('Buka','Open')}</button></p></div>`).join(''):'<div class=\"card\"><p class=\"empty\">'+x('Belum ada dokumen.','No documents yet.')+'</p></div>'}</div>`;\n}\nfunction vMe(){\n  if(!S.me)return needStaff(x('Profil saya','My profile'));\n  const p=profOf(S.me),me=S.staff.find(s=>s.id===S.me)||{};\n  return `<h1 class=\"h1\">${esc(nm(S.me))}</h1><p class=\"sub\">${esc(me.role||'Staff')} · ${esc(S.code||'')}</p>\n<div class=\"card mt16\"><div class=\"kv\">${x('Tarikh mula kerja','Start date')}<b>${esc(fdy(p.join)||x('Belum ditetapkan','Not set yet'))}</b></div><div class=\"kv\">${x('Tempoh berkhidmat','Years of service')}<b>${okd(p.join)?esc(svc(p.join).toFixed(1))+x(' tahun',' years'):'–'}</b></div><div class=\"kv\">${x('Pelulus','Approver')}<b>${esc(approver())}</b></div></div>\n<h2 class=\"h2\">${x('Kelayakan ','Entitlements ')}${YEAR}</h2><div class=\"card\">${ENT.filter(t=>hasType(S.me,t.k)).map(t=>`<div class=\"kv\"><span class=\"ttl n\">${chip(t.k)}${esc(tn(t.k))}</span><b>${esc(dl(ent(S.me,t.k)))}</b></div>`).join('')}${adj(S.me,'annual')?`<div class=\"kv\">${x('Pelarasan AL','AL adjustment')}<b>${esc(nf(adj(S.me,'annual')))}</b></div>`:''}</div>\n<h2 class=\"h2\">${x('Tukar PIN','Change PIN')}</h2><form class=\"card pinf\" id=\"pinForm\"><div class=\"two\"><div><label class=\"lbl f\" for=\"pinCur\">${x('PIN semasa','Current PIN')}</label><input class=\"fi\" id=\"pinCur\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"current-password\"></div><div><label class=\"lbl f\" for=\"pinNew\">${x('PIN baharu (4–8 digit)','New PIN (4–8 digits)')}</label><input class=\"fi\" id=\"pinNew\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"new-password\"></div></div><div class=\"btns mb0\"><button class=\"btn p\" type=\"submit\">${x('Tukar PIN','Change PIN')}</button></div><p class=\"msg\" id=\"pinMsg\" role=\"status\"></p></form>\n<h2 class=\"h2\">${x('Notifikasi','Notifications')}</h2><div class=\"card\"><p class=\"mu\">${x('Pilih notifikasi yang anda mahu, dan tema, saiz teks serta bahasa, di Tetapan app.','Choose which notifications you get, and the theme, text size and language, in App settings.')}</p><div class=\"btns mb0\"><a class=\"btn\" href=\"#prefs\">${x('Buka Tetapan app','Open App settings')}</a></div></div>\n<h2 class=\"h2\">${x('Peranti anda','Your devices')}</h2><div class=\"card\"><p class=\"mu\">${x('Telefon hilang, atau pernah log masuk di telefon orang lain? Ini log keluar anda di semua tempat kecuali telefon ini.',\"Lost your phone, or logged in on someone else's? This logs you out everywhere except this phone.\")}</p><div class=\"btns mb0\"><button class=\"btn\" data-act=\"meall\">${x('Log keluar semua peranti lain','Log out all my other devices')}</button></div></div>\n<div class=\"btns\"><button class=\"btn\" data-act=\"logout\">${ic('out',18)}${x('Log keluar','Log out')}</button></div>`;\n}\nfunction vHelp(){\n  const q=LANG==='en'?[\n    ['Clock in and out','Connect to the clinic Wi-Fi and turn on location. On Home, slide the button to the right to clock in when you arrive, and again to clock out when you leave. Clock-ins from another network, or on a phone another staff member used that day, are flagged for your manager.'],\n    ['Apply for leave','Tap the green + button. Pick the leave type, tap the dates, add a reason, then send it for approval.'],\n    ['Sick today?','Use Urgent leave on Home. It sends a full day for today straight away. Add your MC slip later from My requests.'],\n    ['Change your mind','Open the request in My requests. Cancel a pending request, or ask to cancel approved leave.'],\n    ['Balances','Annual and emergency leave share one balance. Rest days and public holidays are not counted.'],\n    ['Install the app','Menu → Install on your phone. On iPhone: Share → Add to Home Screen.'],\n    ['Theme, text size and language','Menu → App settings. Choose a light or dark theme, larger text, English or Bahasa Melayu, and which notifications you get.']\n  ]:[\n    ['Clock in dan clock out','Sambung ke Wi-Fi klinik dan hidupkan lokasi. Di Utama, leret butang ke kanan untuk clock in bila sampai, dan sekali lagi untuk clock out bila balik. Clock-in dari rangkaian lain, atau dari telefon yang digunakan staff lain pada hari itu, akan ditanda untuk pengurus.'],\n    ['Mohon cuti','Tekan butang + hijau. Pilih jenis cuti, tekan tarikh, tulis sebab, kemudian hantar untuk kelulusan.'],\n    ['Sakit hari ini?','Guna Cuti segera di Utama. Ia hantar cuti sehari untuk hari ini terus. Tambah slip MC kemudian di Permohonan saya.'],\n    ['Tukar fikiran','Buka permohonan di Permohonan saya. Batalkan yang masih menunggu, atau minta batal cuti yang sudah diluluskan.'],\n    ['Baki cuti','Cuti tahunan dan cuti kecemasan guna baki yang sama. Hari rehat dan cuti umum tidak dikira.'],\n    ['Pasang app','Menu → Pasang di telefon. iPhone: Kongsi → Tambah ke Skrin Utama.'],\n    ['Tema, saiz teks dan bahasa','Menu → Tetapan app. Pilih tema cerah atau gelap, teks lebih besar, Bahasa Melayu atau English, dan notifikasi yang anda mahu.']\n  ];\n  return `<h1 class=\"h1\">${x('Bantuan','Help')}</h1><div class=\"card mt16\">${q.map(([a,b])=>`<h3 class=\"mt12\">${a}</h3><p class=\"mu\">${b}</p>`).join('')}</div>`;\n}\n\n/* ---------- manager ---------- */\nfunction pendList(){return S.all.filter(r=>{const s=status(r);return s==='pending'||s==='cancelreq'}).sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0)||(a.start||'').localeCompare(b.start||''))}\nlet PEND=[],HIST=[];\nconst mgrOnly=t=>`<h1 class=\"h1\">${t}</h1><div class=\"card mt16\"><p class=\"empty\">${x('Hanya pengurus klinik boleh buka ini.','Only the clinic manager can open this.')} <a class=\"lnk\" href=\"/admin\">${x('Log masuk admin','Log in to admin')}</a></p></div>`;\nfunction vApprovals(){\n  if(!S.admin)return mgrOnly(x('Kelulusan','Approvals'));\n  PEND=pendList();\n  HIST=S.all.filter(r=>r.decided_at&&r.status!=='pending').sort((a,b)=>b.decided_at-a.decided_at).slice(0,40);\n  const ents=teamEntries();\n  return `<h1 class=\"h1\">${x('Kelulusan','Approvals')}</h1><p class=\"sub\">${PEND.length?PEND.length+x(' menunggu',' waiting for you'):x('Tiada yang menunggu','Nothing waiting')}</p><div class=\"mt16\">\n${PEND.map((r,i)=>{\n    const s=status(r),u=usage(reqsOf(r.staff_id)),k=T[r.type].from||r.type,a=avail(r.staff_id,u,r.type),n=countDays(r);\n    const also=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&live(e.st)&&datesOf(r).some(d=>covers(e,d))).map(e=>first(nm(e.staff_id))))];\n    const ds=S.adocs.filter(d=>d.req_id===r.id);\n    return `<div class=\"card ap\"><div class=\"sh m0\"><h2 class=\"ttl h18\">${esc(nm(r.staff_id))}</h2><span class=\"st ${s}\">${s==='cancelreq'?x('Minta batal','Wants to cancel'):r.urgent?x('Segera','Urgent'):x('Menunggu','Pending')}</span></div>\n<p class=\"ttl n mt8\">${chip(r.type)}${esc(tn(r.type))}</p>\n<div class=\"chk s\"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${a!=null&&s==='pending'?`<dt>${x('Baki ','')+T[k].c+x('',' balance')}</dt><dd${a-n<0?' class=\"warn\"':''}>${esc(nf(a))} → ${esc(nf(a-n))}</dd>`:''}${also.length?`<dt>${x('Turut bercuti','Also off')}</dt><dd class=\"warn\">${esc(also.join(', '))}</dd>`:''}${r.type==='annual'&&datesOf(r).some(peakOf)?`<dt>Peak period</dt><dd class=\"warn\">${esc([...new Set(datesOf(r).map(peakOf).filter(Boolean).map(p=>p.name))].join(', '))}</dd>`:''}</dl></div>\n${ds.length?`<div class=\"files\">${ds.map(docRow).join('')}</div>`:''}\n<div class=\"act\"><input class=\"fi\" id=\"note${i}\" placeholder=\"${x('Nota kepada ','Note to ')}${esc(first(nm(r.staff_id)))} (${x('pilihan','optional')})\" aria-label=\"${x('Nota','Note')}\" maxlength=\"300\">${s==='cancelreq'?`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_ok\">${x('Batalkan cuti','Cancel the leave')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"cancel_no\">${x('Kekalkan','Keep it')}</button>`:`<button class=\"btn p\" data-act=\"dec\" data-i=\"${i}\" data-v=\"approved\">${x('Lulus','Approve')}</button><button class=\"btn\" data-act=\"dec\" data-i=\"${i}\" data-v=\"rejected\">${x('Tolak','Reject')}</button>`}</div></div>`;\n  }).join('')||'<div class=\"card\"><p class=\"empty\">'+x('Permohonan baharu akan muncul di sini.','New requests appear here.')+'</p></div>'}</div>\n<h2 class=\"h2\">${x('Keputusan terkini','Recent decisions')}</h2>${HIST.map((r,i)=>{const s=status(r);return `<div class=\"rq\">${chip(r.type)}<span class=\"t\"><b>${esc(nm(r.staff_id))}</b><span class=\"mu\">${esc(rRange(r))} · ${esc(dl(countDays(r)))}${r.note?' · '+esc(r.note):''}</span></span><span class=\"st ${s}\">${stl(s)}</span>${r.status==='approved'||r.status==='rejected'?`<button class=\"btn d\" data-act=\"undo\" data-i=\"${i}\">${x('Buat asal','Undo')}</button>`:''}</div>`}).join('')||'<p class=\"empty\">'+x('Belum ada keputusan.','No decisions yet.')+'</p>'}`;\n}\nasync function decide(r,act,note,btn){\n  if(btn)btn.disabled=true;\n  const v=await adm('decide',{id:r.id,action:act,note}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  if(v.error){flash(v.error);if(btn)btn.disabled=false;return}\n  flash(act==='approved'?x('Diluluskan.','Approved.'):act==='rejected'?x('Ditolak.','Rejected.'):x('Disimpan.','Saved.'));\n  await load();\n}\nconst staffIds=()=>S.staff.filter(s=>s.active).map(s=>s.id);\nfunction vStaff(){\n  if(!S.admin)return mgrOnly(x('Cuti staff','Staff leave'));\n  const ids=staffIds();\n  return `<h1 class=\"h1\">${x('Cuti staff','Staff leave')}</h1>\n<p class=\"mu\">${x('Semua staff dari sistem kehadiran ada di sini (kod dan PIN yang sama). Tambah atau buang staff di ','Everyone from attendance is here, with the same code and PIN. Add or remove staff in ')}<a class=\"lnk\" href=\"#people\">Staff & PINs</a>. ${x('Biarkan kosong untuk guna nilai asal (Akta Kerja 1955 ikut tempoh khidmat; cuti tahunan diprorata pada tahun mula kerja).','Leave a box empty to use the default (Employment Act 1955 by years of service; annual leave is prorated in the year someone joins).')}</p>\n${ids.map(id=>{const p=S.profiles[id]||{join:'',ent:{},adj:{}},u=usage(reqsOf(id)),s=S.staff.find(v=>v.id===id);\n  return `<div class=\"card\"><h2 class=\"h18\">${esc(nm(id))} <span class=\"mu\">${esc(s.code)} · ${esc(s.role||'')}</span></h2><p class=\"mu\">AL ${esc(nf(avail(id,u,'annual')))} ${x('baki','left')} · MC ${esc(nf(avail(id,u,'sick')))} ${x('baki','left')} · UL ${esc(nf(u.unpaid.used))}${phw(id).length?' · RL '+esc(nf(avail(id,u,'replace')))+' left (worked '+esc(phw(id).map(fd).join(', '))+')':''}${okd(p.join)?'':' · <span class=\"warn\">'+x('tarikh mula belum ditetapkan','start date not set')+'</span>'}</p>\n<div class=\"two\"><div><label class=\"lbl\" for=\"sj${id}\">${x('Tarikh mula kerja','Start date')}</label><input class=\"fi\" type=\"date\" id=\"sj${id}\" value=\"${esc(okd(p.join)?p.join:'')}\"></div><div><label class=\"lbl\" for=\"sg${id}\">Gender</label><select class=\"fi\" id=\"sg${id}\"><option value=\"\">Not set</option><option value=\"M\" ${p.gender==='M'?'selected':''}>Male</option><option value=\"F\" ${p.gender==='F'?'selected':''}>Female</option></select></div></div>\n<label class=\"lbl\" for=\"sm_${id}\">Email for sign-in codes</label><input class=\"fi\" type=\"email\" id=\"sm_${id}\" value=\"${esc(p.email||'')}\" placeholder=\"Leave empty to log in with code and PIN only\" autocomplete=\"off\">\n<div class=\"ents\">${ENT.filter(t=>hasType(id,t.k)||t.k==='festive').map(t=>`<div><label class=\"lbl\" for=\"se${id}_${t.k}\">${esc(tn(t.k))}</label><input class=\"fi\" type=\"number\" min=\"0\" step=\"0.5\" inputmode=\"decimal\" id=\"se${id}_${t.k}\" value=\"${esc((p.ent||{})[t.k]??'')}\" placeholder=\"${esc(nf(ent(id,t.k)??0))}\"></div>`).join('')}<div><label class=\"lbl\" for=\"sa${id}\">${x('Pelarasan AL','AL adjustment')}</label><input class=\"fi\" type=\"number\" step=\"0.5\" inputmode=\"decimal\" id=\"sa${id}\" value=\"${esc((p.adj||{}).annual??'')}\" placeholder=\"0\"></div></div>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"ssave\" data-id=\"${id}\">${x('Simpan','Save')}</button><span class=\"mu\" id=\"sm${id}\" role=\"status\"></span></div></div>`}).join('')||'<div class=\"card\"><p class=\"empty\">'+x('Tiada staff aktif.','No active staff.')+'</p></div>'}`;\n}\nasync function sSave(id,btn){\n  const e={};ENT.forEach(t=>{const el=$(`se${id}_${t.k}`),v=el?el.value:String((profOf(id).ent||{})[t.k]??'');if(v!=='')e[t.k]=Math.max(0,+v)});\n  const av=$('sa'+id).value;btn.disabled=true;\n  const v=await adm('staff',{staff_id:id,join:$('sj'+id).value,gender:$('sg'+id).value,email:$('sm_'+id).value.trim(),ent:e,adj:av!==''?{annual:+av}:{}}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  btn.disabled=false;\n  if(v.error){$('sm'+id).textContent=v.error;return}\n  await load(true);const m=$('sm'+id);if(m)m.textContent=x('Disimpan','Saved');\n}\nfunction vSettings(){\n  if(!S.admin)return mgrOnly(x('Tetapan cuti','Leave settings'));\n  const s=S.cfg;if(!PK)PK=[...(s.peaks||[])];if(!HOL)HOL=[...(s.holidays||[])].filter(h=>okd(h.date)).sort((a,b)=>a.date.localeCompare(b.date));\n  const DW=LANG==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];\n  return `<h1 class=\"h1\">${x('Tetapan cuti','Leave settings')}</h1>\n<div class=\"card mt16\"><label class=\"lbl f\" for=\"s_ap\">${x('Nama pelulus (dilihat staff)','Approver shown to staff')}</label><input class=\"fi\" id=\"s_ap\" maxlength=\"80\" value=\"${esc(s.approver||'')}\" placeholder=\"${x('cth. Hafiz (Pengurus klinik)','e.g. Hafiz (Clinic manager)')}\">\n<p class=\"lbl\">${x('Hari bekerja','Working days')}</p><div class=\"wdays\">${[1,2,3,4,5,6,0].map(d=>`<label class=\"cb\"><input type=\"checkbox\" id=\"wd${d}\" ${(s.workdays||[]).includes(d)?'checked':''}>${DW[d]}</label>`).join('')}</div>\n<p class=\"lbl\">${x('Kelayakan asal (hari setahun)','Default entitlements (days a year)')}</p><div class=\"ents\">${ENT.map(t=>`<div><label class=\"lbl\" for=\"df_${t.k}\">${esc(tn(t.k))}</label><input class=\"fi\" type=\"number\" min=\"0\" step=\"0.5\" inputmode=\"decimal\" id=\"df_${t.k}\" value=\"${esc((s.defaults||{})[t.k]??'')}\" placeholder=\"${t.k==='annual'||t.k==='sick'?x('Ikut khidmat','By service'):esc(t.d)}\"></div>`).join('')}</div>\n<label class=\"lbl\" for=\"s_nt\">Notice needed for annual leave (days)</label><input class=\"fi\" type=\"number\" min=\"0\" max=\"60\" id=\"s_nt\" value=\"${esc(s.notice||0)}\"><p class=\"mu\">0 means no minimum. Emergency and urgent leave aren't affected.</p>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"setsave\">${x('Simpan tetapan','Save settings')}</button><span class=\"mu\" id=\"s_msg\" role=\"status\"></span></div></div>\n<div class=\"card\"><h2 class=\"h18\">Peak periods</h2><p class=\"mu\">Staff are told that annual leave on these dates needs your written approval first. Press Save settings after changes.</p>\n<div class=\"two\"><div><label class=\"lbl\" for=\"pk_s\">From</label><input class=\"fi\" type=\"date\" id=\"pk_s\"></div><div><label class=\"lbl\" for=\"pk_e\">To</label><input class=\"fi\" type=\"date\" id=\"pk_e\"></div></div>\n<label class=\"lbl\" for=\"pk_n\">Name</label><input class=\"fi\" id=\"pk_n\" maxlength=\"60\" placeholder=\"e.g. Ramadan rush, school holidays\">\n<div class=\"btns\"><button class=\"btn\" data-act=\"padd\">Add peak period</button></div>\n${PK.map((p,i)=>`<div class=\"hol\"><b>${esc(p.name)}</b><span>${esc(fd(p.start))} – ${esc(fd(p.end))} <button class=\"lnk\" data-act=\"pdel\" data-i=\"${i}\">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class=\"empty\">None yet.</p>'}</div>\n<div class=\"card\"><h2 class=\"h18\">${x('Cuti umum','Public holidays')}</h2><p class=\"mu\">${x('Tidak dikira sebagai cuti. Tekan Simpan tetapan selepas ubah.','Not counted as leave. Press Save settings after changes.')}</p>\n<div class=\"two\"><div><label class=\"lbl\" for=\"h_d\">${x('Tarikh','Date')}</label><input class=\"fi\" type=\"date\" id=\"h_d\"></div><div><label class=\"lbl\" for=\"h_n\">${x('Nama','Name')}</label><input class=\"fi\" id=\"h_n\" maxlength=\"60\" placeholder=\"${x('cth. Hari Raya Aidilfitri','e.g. Hari Raya Aidilfitri')}\"></div></div>\n<div class=\"btns\"><button class=\"btn\" data-act=\"hadd\">${x('Tambah cuti umum','Add holiday')}</button></div>\n${HOL.map((h,i)=>`<div class=\"hol\"><b>${esc(h.name)}</b><span>${esc(fdw(h.date))} <button class=\"lnk\" data-act=\"hdel\" data-i=\"${i}\">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class=\"empty\">'+x('Belum ada.','None yet.')+'</p>'}</div>`;\n}\nasync function setSave(){\n  const defs={};ENT.forEach(t=>{const v=$('df_'+t.k).value;if(v!=='')defs[t.k]=Math.max(0,+v)});\n  $('s_msg').textContent=x('Menyimpan…','Saving…');\n  const v=await adm('cfg',{approver:$('s_ap').value.trim(),workdays:[0,1,2,3,4,5,6].filter(d=>$('wd'+d).checked),holidays:HOL||[],defaults:defs,notice:+($('s_nt').value||0),peaks:PK||[]}).catch(()=>({error:x('Tidak dapat disimpan.',\"Couldn't save.\")}));\n  if(v.error){$('s_msg').textContent=v.error;return}\n  HOL=null;PK=null;await load(true);const m=$('s_msg');if(m)m.textContent=x('Disimpan.','Saved.');\n}\n\n/* ---------- leave balances (manager) ---------- */\nlet BY=null;const BOPEN=new Set();\nfunction inYear(fn,yr){const y0=YEAR;YEAR=yr;try{return fn()}finally{YEAR=y0}}\nfunction balOf(id,yr){return inYear(()=>{\n  const u=usage(reqsOf(id),String(yr)),out=[];\n  for(const t of TYPES){\n    if(t.from)continue;const v=u[t.k];\n    if(t.k==='unpaid'){if(v.used||v.pend)out.push({t,used:v.used,pend:v.pend,ent:null});continue}\n    const e=ent(id,t.k);if(e==null)continue;\n    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;\n    if(['maternity','paternity','hosp','festive','replace'].includes(t.k)&&!used&&!pend&&!(t.k==='festive'||t.k==='replace'?e:0))continue;\n    out.push({t,used,pend,ent:e+(t.k==='annual'?adj(id,'annual'):0),left:avail(id,u,t.k),el:t.k==='annual'?u.emergency.used:0});\n  }\n  return out;\n},yr)}\nfunction recsOf(id,yr){return reqsOf(id).filter(r=>datesOf(r).some(d=>d.startsWith(String(yr)))).sort((a,b)=>(datesOf(b)[0]||'').localeCompare(datesOf(a)[0]||''))}\nfunction vBalances(){\n  if(!S.admin)return mgrOnly('Leave balances');\n  const yr=BY||YEAR,ids=staffIds();\n  return `<h1 class=\"h1\">Leave balances</h1><p class=\"sub\">What each staff member has left in ${yr}, and every leave record behind it.</p>\n<div class=\"seg m0 mt16\" role=\"group\">${[YEAR-1,YEAR,YEAR+1].map(y=>`<button data-act=\"byear\" data-v=\"${y}\" aria-pressed=\"${y===yr}\">${y}</button>`).join('')}</div>\n${ids.map(id=>{const b=balOf(id,yr),recs=recsOf(id,yr),open=BOPEN.has(id),s=S.staff.find(v=>v.id===id)||{};\n  const pendN=b.reduce((a,v)=>a+v.pend,0);\n  return `<div class=\"card bal\"><div class=\"sh m0\"><h2 class=\"h18\">${esc(tc(nm(id)))} <span class=\"mu\">${esc(s.code||'')}</span></h2>${pendN?`<span class=\"st pending\">${esc(dl(pendN))} pending</span>`:''}</div>\n<div class=\"bt\">${b.map(v=>`<div class=\"br\"><span class=\"ttl n\">${chip(v.t.k)}${esc(tn(v.t.k))}</span>${v.ent==null?`<span class=\"bv\"><b>${esc(nf(v.used))}</b> taken</span>`:`<span class=\"bv\"><b class=\"${v.left<0?'warn':''}\">${esc(nf(v.left))}</b> of ${esc(nf(v.ent))} left</span>`}${v.ent!=null&&(v.used||v.el)?`<span class=\"mu bs\">${esc(nf(v.used))} used${v.el?` (incl. ${esc(nf(v.el))} emergency)`:''}</span>`:''}</div>`).join('')}</div>\n<button class=\"lnk\" data-act=\"brec\" data-id=\"${id}\" aria-expanded=\"${open}\">${open?'Hide':'Show'} ${recs.length} ${recs.length===1?'record':'records'}</button>\n${open?`<div class=\"recs\">${recs.map(r=>{const st=status(r);return `<button class=\"rr\" data-act=\"req\" data-id=\"${esc(r.id)}\">${chip(r.type)}<span class=\"t\"><b>${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}</b><span class=\"mu\">${esc(tn(r.type))}, ${esc(dl(countDays(r,String(yr))))}${r.reason&&r.reason!=='Past leave recorded by admin'?', '+esc(r.reason):''}</span></span><span class=\"st ${st}\">${stl(st)}</span></button>`}).join('')||'<p class=\"empty\">No leave in '+yr+'.</p>'}</div>`:''}</div>`}).join('')||'<div class=\"card\"><p class=\"empty\">No active staff.</p></div>'}\n<div class=\"btns\"><button class=\"btn\" data-act=\"bcsv\">${ic('dl',18)}Download ${yr} records (CSV)</button></div>`;\n}\nfunction balCsv(){\n  const yr=BY||YEAR,q=v=>{let t=String(v??'');if(/^[=+\\-@]/.test(t))t=\"'\"+t;return '\"'+t.replace(/\"/g,'\"\"')+'\"'};\n  const rows=[['Code','Name','Leave type','From','To','Dates','Days counted in '+yr,'Status','Reason','Manager note']];\n  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const r of recsOf(id,yr).reverse()){const d=datesOf(r);rows.push([s.code,tc(nm(id)),tn(r.type),d[0],d[d.length-1],d.join(' '),countDays(r,String(yr)),stl(status(r)),r.reason,r.note])}}\n  rows.push([]);rows.push(['Code','Name','Leave type','Entitlement','Used','Pending','Left']);\n  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const v of balOf(id,yr))rows.push([s.code,tc(nm(id)),tn(v.t.k),v.ent??'',v.used,v.pend,v.left??''])}\n  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'}));a.download='leave-'+yr+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);\n}\n\n/* ---------- notifications ---------- */\nconst PUSH={sup:'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window,on:null};\nfunction lsGet(k){try{return localStorage.getItem(k)}catch(_){return null}}\nfunction lsSet(k,v){try{localStorage.setItem(k,v)}catch(_){}}\nasync function pushState(){\n  if(!PUSH.sup){PUSH.on=false;return}\n  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();PUSH.on=!!sub&&Notification.permission==='granted'}catch(_){PUSH.on=false}\n  if(S.view==='home'||S.view==='me'||S.view==='csettings')draw(1);\n}\nconst u8=k=>{k=k.replace(/-/g,'+').replace(/_/g,'/');while(k.length%4)k+='=';const b=atob(k);return Uint8Array.from(b,c=>c.charCodeAt(0))};\nconst pushRoles=()=>[S.me?'staff':null,S.admin?'admin':null].filter(Boolean);\nasync function pushOn(){\n  if(!PUSH.sup){flash(isIOS()&&!isStandalone()?x('Di iPhone: tekan Kongsi, kemudian Tambah ke Skrin Utama. Buka app dari situ dan hidupkan notifikasi.','On iPhone: tap Share, then Add to Home Screen. Open the app from there and turn notifications on.'):x('Pelayar ini tidak boleh papar notifikasi.',\"This browser can't show notifications.\"));return}\n  let perm=Notification.permission;if(perm==='default')perm=await Notification.requestPermission();\n  if(perm!=='granted'){flash(x('Notifikasi disekat untuk laman ini. Benarkan dalam tetapan telefon atau pelayar, kemudian cuba lagi.','Notifications are blocked for this site. Allow them in your phone or browser settings, then try again.'));return}\n  try{\n    const k=await call('/api/push/key');const r=await navigator.serviceWorker.ready;\n    let sub=await r.pushManager.getSubscription();if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.key)});\n    for(const role of pushRoles()){const v=await call('/api/push/sub',{role,sub:sub.toJSON()});if(v.error){flash(v.error);return}}\n    PUSH.on=true;lsSet('pushAsk','done');flash(x('Notifikasi dihidupkan untuk peranti ini.','Notifications are on for this device.'));draw(1);\n  }catch(e){flash(x('Notifikasi tidak dapat dihidupkan. Cuba lagi.',\"Couldn't turn on notifications. Try again.\"))}\n}\nasync function pushOff(){\n  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();if(sub){for(const role of pushRoles())await call('/api/push/unsub',{role,endpoint:sub.endpoint});await sub.unsubscribe()}}catch(_){}\n  PUSH.on=false;flash(x('Notifikasi dimatikan untuk peranti ini.','Notifications are off for this device.'));draw(1);\n}\nfunction pushWhat(role){return role==='admin'?'New leave requests, urgent leave, cancellation requests, new documents, flagged clock-ins, and anyone still clocked in at 10:30pm.':x('Bila cuti anda diluluskan atau tidak, bila slip gaji baharu sudah sedia, perubahan syif, dan peringatan jika anda masih clock in pada 10:30 malam.','When your leave is decided, when a new payslip is ready, when your shift changes, and a reminder if you are still clocked in at 10:30pm.')}\nfunction pushCardBody(role){\n  if(PUSH.on===null)pushState();\n  const ios=isIOS()&&!isStandalone();\n  return `<p class=\"mu\">${esc(pushWhat(role))}</p>${!PUSH.sup?`<p class=\"note\">${ic('info',18)}<span>${ios?x('Di iPhone, notifikasi hanya berfungsi dari app yang dipasang. Tekan Kongsi, kemudian Tambah ke Skrin Utama, buka app dari Skrin Utama dan kembali ke sini.','On iPhone, notifications only work from the installed app. Tap Share, then Add to Home Screen, open the app from your Home Screen and come back here.'):x('Pelayar ini tidak boleh papar notifikasi. Cuba Chrome di Android atau app yang dipasang di iPhone.',\"This browser can't show notifications. Try Chrome on Android or the installed app on iPhone.\")}</span></p>`:PUSH.on?`<p class=\"nw nwok\">${ic('chk',16)}${x('Hidup untuk peranti ini','On for this device')}</p><div class=\"btns mb0\"><button class=\"btn\" data-act=\"pushtest\" data-r=\"${role}\">${x('Hantar ujian','Send a test')}</button><button class=\"lnk\" data-act=\"pushoff\">${x('Matikan','Turn off')}</button></div>`:`<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"pushon\">${x('Hidupkan notifikasi','Turn on notifications')}</button></div>`}`;\n}\nconst pushCard=role=>`<div class=\"card\">${pushCardBody(role)}</div>`;\nfunction pushAsk(){\n  if(PUSH.on===null){pushState();return ''}\n  if(PUSH.on||lsGet('pushAsk')||(!PUSH.sup&&!(isIOS()&&!isStandalone()))||(PUSH.sup&&Notification.permission==='denied'))return '';\n  const msg=S.admin&&!S.me?'Get notified straight away about new leave, urgent leave and flagged clock-ins.':S.admin?'Get notified about your own leave and payslips, and about new leave and flagged clock-ins for the team.':x('Dapatkan notifikasi bila cuti anda diluluskan dan bila slip gaji baharu sudah sedia.','Get notified when your leave is approved and when a new payslip is ready.');\n  return `<div class=\"card pask\">${ic('bell',22)}<div><b>${x('Hidupkan notifikasi','Turn on notifications')}</b><p class=\"mu\">${esc(msg)}</p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"pushon\">${x('Hidupkan','Turn on')}</button><button class=\"lnk\" data-act=\"pushno\">${x('Nanti','Not now')}</button></div></div></div>`;\n}\n\n/* ---------- attendance (manager) ---------- */\nfunction armed(b,label,fn){if(b.dataset.armed){delete b.dataset.armed;fn();return}const t=b.textContent;b.dataset.armed='1';b.textContent=label;setTimeout(()=>{if(b.isConnected&&b.dataset.armed){delete b.dataset.armed;b.textContent=t}},4e3)}\nlet AT={day:'',today:null,from:'',to:'',who:'',recs:null,busy:false};\nasync function loadAtt2(){\n  if(!AT.day)AT.day=WDAY();if(!AT.to){AT.to=WDAY();AT.from=add(WDAY(),-6)}\n  const [t,r]=await Promise.all([call('/api/admin/today?day='+AT.day).catch(()=>null),call('/api/admin/punches?from='+AT.from+'&to='+AT.to+'&staff='+(AT.who||'')).catch(()=>null)]);\n  AT.today=t&&!t.error?t:{rows:[],error:(t&&t.error)||'Couldn\\'t load.'};AT.recs=r&&!r.error?r.rows:[];if(S.view==='attendance')draw(1);\n}\nconst FLN={wifi:'Not on clinic Wi-Fi',shared:\"Another staff member's phone\",phone:'Not their usual phone',peranti:'Not their usual phone',manual:'Manual record'};\nfunction vAtt(){\n  if(!S.admin)return mgrOnly('Attendance');\n  if(!S.sec)loadSec();\n  if(!AT.today){loadAtt2();return `<h1 class=\"h1\">Attendance</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  const t=AT.today,isT=AT.day===WDAY();\n  const st=r=>r.status==='in'?(r.live?'On duty':'Clocked in'):r.status==='out'?'Clocked out':r.status==='leave'?'On leave':r.status==='off'?(r.shift&&r.shift.src==='holiday'?'Public holiday':'Day off'):'Not in';\n  return `<h1 class=\"h1\">Attendance</h1><div class=\"ctb mt16\"><button class=\"ib\" data-act=\"aday\" data-d=\"${add(AT.day,-1)}\" aria-label=\"Previous day\">${ic('l')}</button><h2>${esc(isT?'Today, ':'')}${esc(fdw(AT.day))}</h2><button class=\"ib\" data-act=\"aday\" data-d=\"${add(AT.day,1)}\" aria-label=\"Next day\" ${AT.day>=WDAY()?'disabled':''}>${ic('r')}</button></div>\n<div class=\"card\">${(t.rows||[]).map(r=>{const fl=[...(r.flags||[])].filter((v,i,a)=>a.indexOf(v)===i&&!(v==='peranti'&&a.includes('phone')));return `<div class=\"ar\"><div class=\"t\"><b>${esc(tc(r.name))}</b><span class=\"mu\">${esc(r.code)}${r.shift_start?' · shift '+esc(r.shift_start):''}</span></div><div class=\"av\"><span class=\"st ${r.status==='in'?'approved':r.status==='out'||r.status==='off'||r.status==='leave'?'cancelled':'pending'}\">${st(r)}</span><span>In <b>${r.firstIn?esc(hm(r.firstIn)):'—'}</b></span><span>Out <b>${r.open?'—':r.lastOut?esc(hm(r.lastOut)):'—'}</b></span><span>${r.firstIn?esc(hrs(r.ms+(r.open&&r.live?Math.max(0,(t.now||Date.now())-r.openSince):0))):''}</span>${r.late>0?`<em class=\"lt\">Late ${esc(r.late)} min</em>`:''}${r.open&&!r.live?'<em class=\"lt\">No clock-out</em>':''}${fl.map(f=>`<em class=\"${f==='manual'?'mn':'lt'}\">${esc(FLN[f]||f)}</em>`).join('')}</div></div>`}).join('')||'<p class=\"empty\">No active staff.</p>'}</div>\n${missBlock(0)}<div class=\"sec\"><h2 class=\"h2\">Clock records</h2><button class=\"lnk\" data-act=\"aman\">+ Manual record</button></div>\n<div class=\"card\"><div class=\"two\"><div><label class=\"lbl f\" for=\"atF\">From</label><input class=\"fi\" type=\"date\" id=\"atF\" data-at=\"from\" value=\"${esc(AT.from)}\"></div><div><label class=\"lbl f\" for=\"atT\">To</label><input class=\"fi\" type=\"date\" id=\"atT\" data-at=\"to\" value=\"${esc(AT.to)}\"></div></div>\n<label class=\"lbl\" for=\"atW\">Staff</label><select class=\"fi\" id=\"atW\" data-at=\"who\"><option value=\"\">Everyone</option>${S.staff.map(p=>`<option value=\"${p.id}\" ${String(AT.who)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>\n<div class=\"btns mb0\"><span class=\"mu\">${(AT.recs||[]).length} records</span><button class=\"btn\" data-act=\"acsv\">${ic('dl',18)}Download CSV</button></div></div>\n<div class=\"card recl\">${(AT.recs||[]).map(p=>{const fl=String(p.flags||'').split(',').filter(Boolean).map(f=>f.split(':')[0]).filter(f=>f!=='phone');return `<div class=\"rcd${p.voided?' vd':''}\"><time>${esc(fd(p.day))}<br>${esc(hm(p.ts))}</time><div><b>${esc(tc(p.name))}</b> <span>${p.type==='in'?'Clocked in':'Clocked out'}</span><small>${p.dist!=null?esc(Math.round(p.dist))+' m from clinic':'No location'}${p.acc!=null?', GPS ±'+esc(Math.round(p.acc))+' m':''}${p.note?', '+esc(p.note):''}${p.voided?' · Cancelled: '+esc(p.void_note||''):''}</small>${p.source==='manual'?'<em class=\"mn\">Manual</em>':''}${p.device_ok===0?'<em class=\"lt\">Not their usual phone</em>':''}${fl.map(f=>`<em class=\"lt\">${esc(FLN[f]||f)}</em>`).join('')}</div>${p.voided?'':`<button class=\"lnk\" data-act=\"avoid\" data-id=\"${p.id}\">Cancel</button>`}</div>`}).join('')||'<p class=\"empty\">No records in these dates.</p>'}</div>`;\n}\nfunction attManual(pre){\n  pre=pre||{};MPT=pre.type||'in';MPFIX=pre.inTs?pre:null;\n  openSheet(`<div class=\"sh\"><h2>Manual record</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div><p class=\"mu\">For a staff member who forgot to clock in or out. It's marked \"Manual\" and kept in the activity log.</p>\n<label class=\"lbl f\" for=\"mpS\">Staff</label><select class=\"fi\" id=\"mpS\">${S.staff.map(p=>`<option value=\"${p.id}\" ${String(pre.staff)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>\n<div class=\"seg2 mt12\" role=\"group\"><button type=\"button\" data-act=\"mptype\" data-v=\"in\" aria-pressed=\"${MPT==='in'}\" id=\"mpIn\">Clock in</button><button type=\"button\" data-act=\"mptype\" data-v=\"out\" aria-pressed=\"${MPT==='out'}\" id=\"mpOut\">Clock out</button></div>\n<div class=\"two\"><div><label class=\"lbl\" for=\"mpD\">Date</label><input class=\"fi\" type=\"date\" id=\"mpD\" value=\"${esc(pre.day||TODAY)}\" max=\"${esc(TODAY)}\"></div><div><label class=\"lbl\" for=\"mpT\">Time</label><input class=\"fi\" type=\"time\" id=\"mpT\"></div></div>\n<p class=\"mu\">${pre.inTs?`Clocked in at ${esc(hm(pre.inTs))}. Enter the time they left. A time after midnight is fine.`:\"Times before 5am count for the previous day's shift.\"}</p>\n<label class=\"lbl\" for=\"mpN\">Reason</label><input class=\"fi\" id=\"mpN\" maxlength=\"200\" value=\"${esc(pre.note||'')}\" placeholder=\"e.g. Forgot to clock out, confirmed by Dr Adnan\">\n<p class=\"msg\" id=\"mpM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"amansave\">Save record</button></div>`);\n}\nlet MPT='in';\ndocument.addEventListener('click',e=>{const b=e.target.closest('[data-act=mptype]');if(!b)return;MPT=b.dataset.v;$('mpIn').setAttribute('aria-pressed',MPT==='in');$('mpOut').setAttribute('aria-pressed',MPT==='out')});\nlet MPFIX=null;\nasync function attManualSave(b){\n  let day=$('mpD').value;const time=$('mpT').value;\n  if(MPFIX&&MPT==='out'&&+$('mpS').value===+MPFIX.staff&&day===MPFIX.day&&/^\\d\\d:\\d\\d$/.test(time)){\n    const ts=Date.parse(day+'T'+time+':00Z')-288e5;\n    if(ts<MPFIX.inTs){if(+time.slice(0,2)<5)day=add(day,1);else{$('mpM').textContent=`That's before they clocked in at ${hm(MPFIX.inTs)}.`;return}}\n  }\n  b.disabled=true;const v=await call('/api/admin/punch',{staff_id:+$('mpS').value,type:MPT,day,time,note:$('mpN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('mpM').textContent=v.error;return}closeSheet();flash('Manual record saved.');MPT='in';AT.today=null;loadAtt2();loadSec()}\nfunction attVoid(id){const p=(AT.recs||[]).find(v=>v.id===id);if(!p)return;openSheet(`<div class=\"sh\"><h2>Cancel this record?</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div><p class=\"mu\">${esc(tc(p.name))}, ${p.type==='in'?'clock in':'clock out'} at ${esc(hm(p.ts))} on ${esc(fdw(p.day))}. It stays in the history, marked cancelled, and no longer counts toward hours.</p><label class=\"lbl f\" for=\"vdN\">Reason</label><input class=\"fi\" id=\"vdN\" maxlength=\"200\" placeholder=\"e.g. Pressed twice by mistake\"><p class=\"msg\" id=\"vdM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"avoidsave\" data-id=\"${id}\">Cancel the record</button></div>`)}\nasync function attVoidSave(id,b){b.disabled=true;const v=await call('/api/admin/punch/'+id+'/void',{note:$('vdN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('vdM').textContent=v.error;return}closeSheet();flash('Record cancelled.');AT.today=null;loadAtt2()}\n\n/* ---------- staff & PINs (manager) ---------- */\nlet PP={rows:null,edit:null};\nasync function loadPeople(){const r=await call('/api/admin/staff').catch(()=>null);PP.rows=r&&r.rows||[];if(S.view==='people')draw(1)}\nfunction vPeople(){\n  if(!S.admin)return mgrOnly('Staff & PINs');\n  if(!PP.rows){loadPeople();return `<h1 class=\"h1\">Staff & PINs</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  return `<h1 class=\"h1\">Staff & PINs</h1><p class=\"sub\">Staff log in with their code and PIN. Leave entitlements, gender and sign-in email are under <a class=\"lnk\" href=\"#staff\">Staff leave</a>.</p>\n<div class=\"btns\"><button class=\"btn p\" data-act=\"pnew\">${ic('plus',18)}Add staff member</button></div>\n${PP.rows.map(r=>`<div class=\"card pp${r.active?'':' off'}\"><div class=\"sh m0\"><h2 class=\"h18\">${esc(tc(r.name))} <span class=\"mu\">${esc(r.code)}</span></h2><span class=\"st ${r.active?'approved':'cancelled'}\">${r.active?'Active':'Inactive'}</span></div>\n<p class=\"mu\">${esc(r.role||'No role set')} · shift starts ${esc(r.shift_start)} · ${r.has_device?'phone registered':'no phone registered yet'}</p>\n<div class=\"pa2\"><button class=\"btn\" data-act=\"pedit\" data-id=\"${r.id}\">Edit</button><button class=\"btn\" data-act=\"ppin\" data-id=\"${r.id}\">Reset PIN</button>${r.has_device?`<button class=\"btn\" data-act=\"pdev\" data-id=\"${r.id}\">Reset phone</button>`:''}<button class=\"btn\" data-act=\"pout\" data-id=\"${r.id}\">Log out all devices</button></div></div>`).join('')}`;\n}\nfunction peopleForm(id){\n  const r=id?PP.rows.find(v=>v.id===id):null;PP.edit=id;\n  openSheet(`<div class=\"sh\"><h2>${r?'Edit '+esc(r.code):'Add staff member'}</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div>\n<label class=\"lbl f\" for=\"pfN\">Full name</label><input class=\"fi\" id=\"pfN\" maxlength=\"60\" value=\"${esc(r?r.name:'')}\">\n<div class=\"two\"><div><label class=\"lbl\" for=\"pfR\">Position</label><input class=\"fi\" id=\"pfR\" maxlength=\"40\" value=\"${esc(r?r.role:'')}\" placeholder=\"e.g. Clinic assistant\"></div><div><label class=\"lbl\" for=\"pfS\">Shift starts</label><input class=\"fi\" type=\"time\" id=\"pfS\" value=\"${esc(r?r.shift_start:'10:00')}\"></div></div>\n${r?`<label class=\"cb mt12\"><input type=\"checkbox\" id=\"pfA\" ${r.active?'checked':''}> Active (untick when someone leaves; they can no longer log in)</label>`:`<div class=\"two\"><div><label class=\"lbl\" for=\"pfC\">Staff code</label><input class=\"fi\" id=\"pfC\" maxlength=\"12\" placeholder=\"Leave empty for next number\"></div><div><label class=\"lbl\" for=\"pfP\">First PIN (4–8 digits)</label><input class=\"fi\" id=\"pfP\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"off\"></div></div>`}\n<p class=\"msg\" id=\"pfM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"psave\">Save</button></div>`);\n}\nasync function peopleSave(b){\n  const id=PP.edit,body={name:$('pfN').value.trim(),role:$('pfR').value.trim(),shift_start:$('pfS').value};\n  if(id)body.active=$('pfA').checked;else{body.code=$('pfC').value.trim();body.pin=$('pfP').value.trim()}\n  b.disabled=true;const v=await call(id?'/api/admin/staff/'+id:'/api/admin/staff',body).catch(()=>({error:'No connection.'}));b.disabled=false;\n  if(v.error){$('pfM').textContent=v.error;return}closeSheet();flash(id?'Saved.':'Added '+(v.code||'')+'. Give them their code and PIN.');PP.rows=null;loadPeople();load(true);\n}\nfunction pinForm(id){const r=PP.rows.find(v=>v.id===id);openSheet(`<div class=\"sh\"><h2>Reset PIN</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div><p class=\"mu\">${esc(tc(r.name))} (${esc(r.code)}) will be logged out everywhere and must use the new PIN.</p><label class=\"lbl f\" for=\"npN\">New PIN (4–8 digits)</label><input class=\"fi\" id=\"npN\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"off\"><p class=\"msg\" id=\"npM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"ppinsave\" data-id=\"${id}\">Save new PIN</button></div>`)}\nasync function pinSave(id,b){b.disabled=true;const v=await call('/api/admin/staff/'+id+'/pin',{pin:$('npN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('npM').textContent=v.error;return}closeSheet();flash('PIN changed. Tell them the new PIN in person.')}\n\n/* ---------- clinic settings (manager) ---------- */\nlet CS={set:null,dev:null,msg:''};\nasync function loadCs(){const [a,b,c,p,k]=await Promise.all([call('/api/admin/settings').catch(()=>null),call('/api/admin/ops/devices').catch(()=>null),call('/api/admin/ops/docs').catch(()=>null),call('/api/admin/privacy/state').catch(()=>null),call('/api/admin/ops/backup-status').catch(()=>null)]);CS.bk=k&&!k.error?k:null;CS.priv=p&&!p.error?p:null;CS.set=a&&!a.error?a:{};CS.dev=b&&b.devices||[];CS.docs=c&&!c.error?c:null;if(S.view==='csettings')draw(1)}\nfunction vClinicSet(){\n  if(!S.admin)return mgrOnly('Clinic settings');\n  if(!CS.set){loadCs();return `<h1 class=\"h1\">Clinic settings</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  const s=CS.set,ua=u=>{u=String(u||'');const os=/iPhone|iPad/.test(u)?'iPhone/iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'Mac':'Device';const br=/Edg\\//.test(u)?'Edge':/Chrome\\//.test(u)?'Chrome':/Safari\\//.test(u)?'Safari':/Firefox/.test(u)?'Firefox':'browser';return os+', '+br};\n  return `<h1 class=\"h1\">Clinic settings</h1>\n<div class=\"card mt16\"><h2 class=\"h18\">Clock-in location</h2><label class=\"cb\"><input type=\"checkbox\" id=\"csG\" ${s.geofence==='1'?'checked':''}> Staff must be near the clinic to clock in or out</label>\n<div class=\"two\"><div><label class=\"lbl\" for=\"csLa\">Clinic latitude</label><input class=\"fi\" id=\"csLa\" inputmode=\"decimal\" value=\"${esc(s.clinic_lat||'')}\"></div><div><label class=\"lbl\" for=\"csLo\">Clinic longitude</label><input class=\"fi\" id=\"csLo\" inputmode=\"decimal\" value=\"${esc(s.clinic_lng||'')}\"></div></div>\n<button class=\"lnk mt8\" data-act=\"chere\">Use my location now (only when you're at the clinic)</button>\n<div class=\"two\"><div><label class=\"lbl\" for=\"csR\">Allowed distance (m)</label><input class=\"fi\" type=\"number\" id=\"csR\" min=\"30\" max=\"2000\" value=\"${esc(s.radius_m||'')}\"></div><div><label class=\"lbl\" for=\"csA\">GPS accuracy limit (m)</label><input class=\"fi\" type=\"number\" id=\"csA\" min=\"20\" max=\"2000\" value=\"${esc(s.max_acc||'')}\"></div></div>\n<label class=\"lbl\" for=\"csL\">Minutes late before it counts as late</label><input class=\"fi\" type=\"number\" id=\"csL\" min=\"0\" max=\"120\" value=\"${esc(s.grace_min||'')}\">\n<p class=\"msg\" id=\"csM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"cset\">Save</button><a class=\"lnk\" href=\"#wifi\">Clinic Wi-Fi networks</a></div></div>\n<div class=\"card\"><h2 class=\"h18\">Notifications on this device</h2>${pushCardBody('admin')}</div>\n<div class=\"card\"><h2 class=\"h18\">Manager password</h2><input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden><label class=\"lbl f\" for=\"cpC\">Current password</label><input class=\"fi\" type=\"password\" id=\"cpC\" autocomplete=\"current-password\"><label class=\"lbl\" for=\"cpN\">New password (at least 10 characters)</label><input class=\"fi\" type=\"password\" id=\"cpN\" autocomplete=\"new-password\" minlength=\"10\"><p class=\"mu\">Changing it logs out the manager on every other device.</p><p class=\"msg\" id=\"cpM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"cpw\">Change password</button></div></div>\n<div class=\"card\"><h2 class=\"h18\">Devices signed in as manager</h2><p class=\"mu\">You get an email whenever a new device signs in.</p>${(CS.dev||[]).slice().reverse().map(d=>`<div class=\"hol\"><b>${esc(ua(d.ua))}${d.me?' <span class=\"st approved\">This device</span>':''}</b><span>Last used ${esc(fts(d.last))}</span></div>`).join('')||'<p class=\"empty\">No devices recorded yet.</p>'}<div class=\"btns mb0\"><button class=\"btn\" data-act=\"call\">Log out all other devices</button></div></div>\n${CS.docs?`<div class=\"card\"><h2 class=\"h18\">Document storage</h2><p class=\"mu\">${CS.docs.in_db+CS.docs.in_r2} staff documents, ${esc((CS.docs.bytes/1048576).toFixed(1))} MB. ${CS.docs.connected?`File storage (R2) is connected: new uploads go there and can be up to 8 MB. ${CS.docs.in_db?`${CS.docs.in_db} older document${CS.docs.in_db>1?'s are':' is'} still in the database and will move tonight.`:'All documents are in file storage.'}`:'Documents are kept in the database, up to 1.5 MB each. Connect Cloudflare file storage (R2) to store them separately and allow larger files.'}</p>${CS.docs.connected&&CS.docs.in_db?`<div class=\"btns mb0\"><button class=\"btn\" data-act=\"cdocs\">Move them now</button></div>`:''}</div>`:''}\n${CS.priv?privCard():''}\n<div class=\"card\"><h2 class=\"h18\">Backups and app health</h2>${bkLine(CS.bk)}${CS.bk?(CS.bk.errors7?`<p class=\"note warnn\">${ic('info',18)}<span>${CS.bk.errors7} server error${CS.bk.errors7>1?'s':''} in the last 7 days. The details were emailed to the clinic Gmail.</span></p>`:`<p class=\"nw nwok\">${ic('chk',16)}No server errors in the last 7 days.</p>`):''}<p class=\"mu\">Every night at about 3am, everything (staff, attendance, leave, payslips, roster, the activity log and the list of documents) is saved to Cloudflare file storage, which keeps the last 30 nights, and emailed to dr.albaghdadigroup@gmail.com. MC slips and other documents are kept in file storage as files. The backups contain salaries and IC numbers, so don't forward them.</p>${CS.bk&&CS.bk.r2&&CS.bk.r2.length?`<details class=\"bkl\"><summary>Backups in file storage (${CS.bk.r2.length})</summary>${CS.bk.r2.map(f=>`<div class=\"mo\"><div class=\"t\"><b>${esc(f.key.replace('klinik-staff-backup-','').replace('.json.gz',''))}</b><span class=\"mu\">${esc(f.kb)} KB</span></div><a class=\"btn sm\" href=\"/api/admin/ops/backup-file/${esc(f.key)}\">Download</a></div>`).join('')}</details>`:''}<div class=\"btns mb0\"><button class=\"btn\" data-act=\"cbak\">${ic('dl',18)}Download a full backup now</button></div></div>`;\n}\nconst PVK={documents:'documents',leave:'leave requests',clock:'clock records',payslips:'payslips',roster:'roster changes',drafts:'payroll drafts',log:'activity log entries',locations:'clock-in locations'};\nfunction privCard(){\n  const p=CS.priv,c=p.cfg,pr=p.preview,due=Object.entries(pr.counts).filter(([,n])=>n);\n  return `<div class=\"card\"><h2 class=\"h18\">Records and privacy</h2><p class=\"mu\">Old records are deleted automatically each night, after the backup. The Employment Act asks for attendance and pay records to be kept at least 6 years; 7 also covers income tax.</p>\n<div class=\"two\"><div><label class=\"lbl f\" for=\"prY\">Keep records for (years)</label><input class=\"fi\" type=\"number\" id=\"prY\" min=\"6\" max=\"20\" value=\"${esc(c.keep_years)}\"></div><div><label class=\"lbl f\" for=\"prM\">Keep clock-in location for (months)</label><input class=\"fi\" type=\"number\" id=\"prM\" min=\"3\" max=\"60\" value=\"${esc(c.loc_months)}\"></div></div>\n<p class=\"hint2\">Records from before ${esc(fdy(pr.cutoffs.keep))} are deleted; location, network and phone details from before ${esc(fdy(pr.cutoffs.loc))} are cleared (the times stay). ${due.length?`Tonight: ${esc(due.map(([k,n])=>n+' '+(PVK[k]||k)).join(', '))}.`:'Nothing is due to be deleted yet.'}</p>\n<p class=\"msg\" id=\"prMsg\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn\" data-act=\"prsave\">Save</button><a class=\"lnk\" href=\"#privacy\">Read the staff notice</a></div>\n<h3 class=\"h18 mt16\">Privacy notice read by</h3>${p.acks.map(a=>`<div class=\"mo\"><div class=\"t\"><b>${esc(tc(a.name))}</b><span class=\"mu\">${esc(a.code)}</span></div>${a.at?`<span>${esc(fts(a.at))}</span>`:'<span class=\"warn\">Not yet</span>'}</div>`).join('')}</div>`;\n}\nasync function prSave(b){b.disabled=true;const v=await call('/api/admin/privacy/cfg',{keep_years:$('prY').value,loc_months:$('prM').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('prMsg').className=v.error?'msg':'okmsg';$('prMsg').textContent=v.error||'Saved.';if(!v.error){CS.set=null;loadCs()}}\nasync function csetSave(b){b.disabled=true;const v=await call('/api/admin/settings',{geofence:$('csG').checked,clinic_lat:$('csLa').value,clinic_lng:$('csLo').value,radius_m:$('csR').value,max_acc:$('csA').value,grace_min:$('csL').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('csM').className=v.error?'msg':'okmsg';$('csM').textContent=v.error||'Saved.';if(!v.error)CS.set=null}\nfunction csHere(){if(!navigator.geolocation)return flash(\"This browser can't share location.\");flash('Getting your location…');navigator.geolocation.getCurrentPosition(p=>{$('csLa').value=p.coords.latitude.toFixed(7);$('csLo').value=p.coords.longitude.toFixed(7);flash('Filled in (±'+Math.round(p.coords.accuracy)+' m). Press Save.')},()=>flash(\"Couldn't get your location. Allow location and try again.\"),{enableHighAccuracy:true,timeout:2e4,maximumAge:0})}\nasync function cpwSave(b){b.disabled=true;const v=await call('/api/admin/password',{current:$('cpC').value,password:$('cpN').value}).catch(()=>({error:'No connection.'}));b.disabled=false;$('cpM').className=v.error?'msg':'okmsg';$('cpM').textContent=v.error||'Password changed. Other devices are logged out.';if(!v.error){$('cpC').value=$('cpN').value=''}}\n\n/* ---------- activity log (manager) ---------- */\nlet LG={from:'',to:'',who:'',kind:'',data:null,busy:false};\nasync function loadLog(){\n  if(LG.busy)return;LG.busy=true;if(!LG.to){LG.to=TODAY;LG.from=add(TODAY,-30)}\n  const r=await call('/api/admin/log?from='+LG.from+'&to='+LG.to).catch(()=>null);\n  LG.busy=false;LG.data=r&&!r.error?r:{error:(r&&r.error)||\"Couldn't load the log.\"};if(S.view==='log')draw(1);\n}\nconst LOGK={clock:'Clock in/out',leave:'Leave',pay:'Payslips',login:'Log-ins & security'};\nfunction logShown(){return (LG.data&&LG.data.events||[]).filter(e=>(!LG.who||e.who===LG.who)&&(!LG.kind||e.kind===LG.kind))}\nfunction vLog(){\n  if(!S.admin)return mgrOnly('Activity log');\n  if(!LG.data){loadLog();return `<h1 class=\"h1\">Activity log</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  const d=LG.data,ev=logShown(),dayOf=ts=>new Date(ts+8*36e5).toISOString().slice(0,10),tm=ts=>new Date(ts+8*36e5).toISOString().slice(11,16);\n  const days=[...new Set(ev.map(e=>dayOf(e.ts)))];\n  const FL={wifi:'Not on clinic Wi-Fi',shared:\"On another staff member's phone\",phone:'Not their usual phone'};\n  return `<h1 class=\"h1\">Activity log</h1><p class=\"sub\">Everything staff and the manager did in the app: clock-ins, leave, documents, payslips and log-ins.</p>\n<div class=\"card mt16\"><div class=\"two\"><div><label class=\"lbl f\" for=\"lgW\">Person</label><select class=\"fi\" id=\"lgW\" data-lg=\"who\"><option value=\"\">Everyone</option>${(d.staff||[]).map(s=>`<option value=\"${esc(s.code)}\" ${LG.who===s.code?'selected':''}>${esc(s.code)} ${esc(tc(s.name))}</option>`).join('')}<option value=\"admin\" ${LG.who==='admin'?'selected':''}>Manager (admin)</option></select></div>\n<div><label class=\"lbl f\" for=\"lgK\">Type</label><select class=\"fi\" id=\"lgK\" data-lg=\"kind\"><option value=\"\">Everything</option>${Object.entries(LOGK).map(([k,v])=>`<option value=\"${k}\" ${LG.kind===k?'selected':''}>${v}</option>`).join('')}</select></div></div>\n<div class=\"two\"><div><label class=\"lbl\" for=\"lgF\">From</label><input class=\"fi\" type=\"date\" id=\"lgF\" data-lg=\"from\" value=\"${esc(d.from)}\"></div><div><label class=\"lbl\" for=\"lgT\">To</label><input class=\"fi\" type=\"date\" id=\"lgT\" data-lg=\"to\" value=\"${esc(d.to)}\"></div></div>\n<div class=\"btns mb0\"><span class=\"mu\">${ev.length} ${ev.length===1?'entry':'entries'}</span><button class=\"btn\" data-act=\"logcsv\">${ic('dl',18)}Download CSV</button></div></div>\n${d.error?`<p class=\"msg\">${esc(d.error)}</p>`:''}\n${days.map(dy=>`<h2 class=\"h2\">${esc(fdw(dy))}</h2><div class=\"card lg\">${ev.filter(e=>dayOf(e.ts)===dy).map(e=>`<div class=\"le${(e.flags||[]).length?' bad':''}\"><time>${tm(e.ts)}</time><div><b>${esc(e.who==='admin'?'Manager':tc(e.name)||e.who)}</b> <span>${esc(e.text)}</span>${e.detail?`<small>${esc(e.detail)}</small>`:''}${(e.flags||[]).map(f=>`<em>${esc(FL[f]||f)}</em>`).join('')}</div><span class=\"lk\">${esc(LOGK[e.kind]||'')}</span></div>`).join('')}</div>`).join('')||'<div class=\"card\"><p class=\"empty\">Nothing recorded for this choice.</p></div>'}`;\n}\nfunction logCsv(){\n  const q=v=>{let t=String(v??'');if(/^[=+\\-@]/.test(t))t=\"'\"+t;return '\"'+t.replace(/\"/g,'\"\"')+'\"'};\n  const rows=[['Date','Time','Staff code','Name','Type','Activity','Details','Flags']];\n  for(const e of logShown()){const t=new Date(e.ts+8*36e5).toISOString();rows.push([t.slice(0,10),t.slice(11,16),e.who==='admin'?'':e.who,e.who==='admin'?'Manager':e.name,LOGK[e.kind]||'',e.text,e.detail,(e.flags||[]).join(' ')])}\n  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'}));a.download='activity-log-'+LG.from+'-to-'+LG.to+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);\n}\n\n/* ---------- staff documents (manager) ---------- */\nlet SD={fs:'',fm:''};\nfunction vStaffDocs(){\n  if(!S.admin)return mgrOnly('Staff documents');\n  const ym=ts=>{const d=new Date(ts+8*36e5);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)};\n  const rows=(S.adocs||[]).map(d=>({d,r:S.all.find(r=>r.id===d.req_id)})).filter(v=>v.r).sort((a,b)=>b.d.created_at-a.d.created_at);\n  const months=[...new Set(rows.map(v=>ym(v.d.created_at)))];\n  const ids=[...new Set(rows.map(v=>v.r.staff_id))];\n  const sh=rows.filter(v=>(!SD.fs||String(v.r.staff_id)===SD.fs)&&(!SD.fm||ym(v.d.created_at)===SD.fm));\n  return `<h1 class=\"h1\">Staff documents</h1><p class=\"sub\">Every file staff have attached to their leave, such as MC slips. Tap a file to open it.</p>\n<div class=\"card mt16\"><div class=\"two\"><div><label class=\"lbl f\" for=\"sdS\">Staff</label><select class=\"fi\" id=\"sdS\" data-sd=\"fs\"><option value=\"\">Everyone</option>${ids.map(id=>`<option value=\"${id}\" ${SD.fs===String(id)?'selected':''}>${esc(tc(nm(id)))}</option>`).join('')}</select></div><div><label class=\"lbl f\" for=\"sdM\">Uploaded in</label><select class=\"fi\" id=\"sdM\" data-sd=\"fm\"><option value=\"\">Any month</option>${months.map(m=>`<option value=\"${m}\" ${SD.fm===m?'selected':''}>${esc(monthName(m))}</option>`).join('')}</select></div></div><p class=\"mu mt8\">${sh.length} ${sh.length===1?'document':'documents'}</p></div>\n${sh.map(({d,r})=>{const st=status(r);return `<div class=\"card sdoc\">${docRow(d)}<div class=\"sdm\"><b>${esc(tc(nm(r.staff_id)))}</b><span>${chip(r.type)} ${esc(tn(r.type))}, ${esc(rRange(r))}</span><span class=\"st ${st}\">${stl(st)}</span><button class=\"lnk\" data-act=\"req\" data-id=\"${esc(r.id)}\">Open request</button></div></div>`}).join('')||'<div class=\"card\"><p class=\"empty\">No documents for this choice.</p></div>'}`;\n}\n\n/* ---------- payslips ---------- */\nlet PAY={list:null,at:0,busy:false,pin:'',pinAt:0,slip:null,want:''},PADM={state:null,imp:null,sel:'',view:null,fs:'',fy:'',all:null};\nconst rm=n=>Number(n||0).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});\nconst monthName=m=>{const [y,mo]=String(m).split('-');return new Date(+y,+mo-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'})};\nconst monthLoc=m=>{const [y,mo]=String(m).split('-');return new Date(+y,+mo-1,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'})};\nconst cap=s=>String(s||'').toLowerCase().replace(/(^|\\s)\\S/g,c=>c.toUpperCase());\nasync function loadPayList(){if(PAY.busy)return;PAY.busy=true;const r=await call('/api/pay/list').catch(()=>null);PAY.busy=false;PAY.at=Date.now();PAY.list=r&&r.months||[];if(S.view==='payslips'||S.view==='home')draw()}\nconst toSign=()=>(PAY.list||[]).filter(m=>m.signed&&!m.ack_at);\n// on Home: a payslip the clinic has signed and is waiting for theirs\nfunction paySignCard(){\n  if(!S.me)return '';if(PAY.list===null||Date.now()-PAY.at>3e5){loadPayList();if(PAY.list===null)return ''}\n  const m=toSign()[0];if(!m)return '';\n  return `<div class=\"card pask\">${ic('pay',22)}<div><b>${x(`Slip gaji ${esc(monthLoc(m.month))} sedia untuk ditandatangan`,`Your ${esc(monthLoc(m.month))} payslip is ready to sign`)}</b><p class=\"mu\">${m.query_at?x('Anda telah bertanya kepada klinik tentangnya. Tandatangan bila ia sudah selesai.','You asked the clinic about it. Sign once it’s sorted.'):x('Semak dan tandatangan untuk mengesahkan anda telah menerimanya.','Check it and sign to confirm you received it.')}</p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"payopen\" data-m=\"${esc(m.month)}\">${x('Buka slip gaji','Open payslip')}</button></div></div></div>`;\n}\nfunction slipHtml(p){\n  const d=p.data||{},c=p.cfg||{},w=p.who||{},xl=cap(w.xlabel||'Extra hours');\n  const row=(l,v)=>`<div class=\"sr\"><span>${esc(l)}</span><b>${esc(rm(v))}</b></div>`;\n  const xh=d.extra_hours!=null&&d.extra_hours!==0?` (${nf(d.extra_hours)} hrs x RM${rm(d.extra_rate)})`:'';\n  return `<article class=\"slip\"><header class=\"sh1\"><h2>${esc(c.clinic||'KLINIK DR. AL BAGHDADI')}</h2><p>${esc(c.address||'')}</p><p>${c.phone?'Tel '+esc(c.phone):''}${c.phone&&c.email?' | ':''}${esc(c.email||'')}</p></header>\n<h3 class=\"st1\">PAYSLIP</h3>\n<div class=\"sinfo\"><dl><dt>Employee name</dt><dd>${esc(w.name||'')}</dd>${w.nric?`<dt>NRIC</dt><dd>${esc(w.nric)}</dd>`:''}${w.position?`<dt>Position</dt><dd>${esc(w.position)}</dd>`:''}<dt>Staff ID</dt><dd>${esc(p.code||w.code||'')}</dd></dl>\n<dl><dt>Pay period</dt><dd>${esc(monthName(p.month))}</dd>${d.slip_no?`<dt>Payslip no.</dt><dd>${esc(d.slip_no)}</dd>`:''}${d.working_days!=null?`<dt>Working days</dt><dd>${esc(nf(d.working_days))}</dd>`:''}${d.unpaid_days!=null?`<dt>Unpaid leave (days)</dt><dd>${esc(nf(d.unpaid_days))}</dd>`:''}</dl></div>\n<div class=\"scols\"><section><h4><span>Earnings</span><span>RM</span></h4>${row('Basic salary',d.basic)}${row(xl+xh,d.extra_pay)}${row('Allowance',d.allowance)}<div class=\"sr tot\"><span>(A) Gross salary</span><b>${esc(rm(d.gross))}</b></div></section>\n<section><h4><span>Deductions</span><span>RM</span></h4>${row('EPF (employee)',d.epf)}${row('SOCSO (employee)',d.socso)}${row('EIS (employee)',d.eis)}${row('Unpaid leave',d.unpaid_ded)}${row('Other deductions',d.other_ded)}<div class=\"sr tot\"><span>(B) Total deductions</span><b>${esc(rm(d.total_ded))}</b></div></section></div>\n<div class=\"sr claim\"><span>(C) Expense claims</span><b>${esc(rm(d.claims))}</b></div>\n<div class=\"snet\"><span>Net salary (A − B + C)</span><b>RM ${esc(rm(d.net))}</b></div>\n<section class=\"ser\"><h4><span>Employer contributions</span><span>RM</span></h4>${row('EPF (employer)',d.epf_er)}${row('SOCSO (employer)',d.socso_er)}${row('EIS (employer)',d.eis_er)}</section>\n<div class=\"srem\">${d.notes?`<p>Remarks: ${esc(d.notes)}</p>`:''}<p>Unpaid leave deduction = basic salary ÷ working days in the month × unpaid leave days.</p></div>\n<div class=\"ssig\"><div><span>Prepared by</span><i>${p.sig&&p.sig.png?`<img src=\"${esc(p.sig.png)}\" alt=\"Signature\">`:''}</i><b>${esc(c.prepared_by||p.sig&&p.sig.name||'')}</b><small>Date:${p.sig&&p.sig.at?' '+esc(new Date(p.sig.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuala_Lumpur'})):''}</small></div><div><span>Received by</span><i>${p.ack&&p.ack.png?`<img src=\"${esc(p.ack.png)}\" alt=\"Signature\">`:''}</i><b>${esc(w.name||'')}</b><small>Date:${p.ack&&p.ack.at?' '+esc(new Date(p.ack.at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuala_Lumpur'})):''}</small></div></div></article>`;\n}\nfunction slipPage(p,back){\n  return `${back==='payback'?ackPanel(p):adminAckPanel(p)}<div class=\"noprint slipbar\"><button class=\"lnk back\" data-act=\"${back}\">${ic('back',18)}${x('Semua slip gaji','All payslips')}</button><button class=\"btn p\" data-act=\"payprint\">${ic('prn',18)}${x('Cetak atau simpan sebagai PDF','Print or save as PDF')}</button></div>${slipHtml(p)}`;\n}\nfunction ackPanel(p){\n  if(p.ack)return `<p class=\"nw nwok noprint\">${ic('chk',16)}${x('Anda telah menandatangani slip gaji ini pada ','You signed this payslip on ')}${esc(fdy(ymd(new Date(p.ack.at))))}.</p>`;\n  if(!p.sig)return '';\n  return `<div class=\"card pask noprint\">${ic('pay',22)}<div><b>${x('Tandatangan untuk mengesahkan anda telah menerimanya','Sign to confirm you received it')}</b><p class=\"mu\">${x('Semak angka di bawah. Jika semuanya betul, tandatangan. Jika ada yang tidak kena, beritahu klinik.','Check the figures below. If everything is right, sign it. If something looks wrong, tell the clinic.')}</p>${p.query?`<p class=\"note\">${ic('info',18)}<span>${x('Anda telah memberitahu klinik: ','You told the clinic: ')}“${esc(p.query.note)}”</span></p>`:''}<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"paysign\">${x('Tandatangan slip gaji','Sign payslip')}</button><button class=\"lnk\" data-act=\"payq\">${x('Ada yang tidak kena?',\"Something's not right?\")}</button></div></div></div>`;\n}\nfunction adminAckPanel(p){\n  if(!p.sig)return '';\n  return p.ack?`<p class=\"nw nwok noprint\">${ic('chk',16)}Signed by the staff member on ${esc(fdy(ymd(new Date(p.ack.at))))}.</p>`:p.query?`<p class=\"note warnn noprint\">${ic('info',18)}<span>They asked: “${esc(p.query.note)}”</span></p>`:`<p class=\"note noprint\">${ic('info',18)}<span>Waiting for the staff member to sign.</span></p>`;\n}\nfunction vPayslips(){\n  if(!S.me)return needStaff(x('Slip gaji saya','My payslips'));\n  if(PAY.list===null){loadPayList();return `<h1 class=\"h1\">${x('Slip gaji saya','My payslips')}</h1><div class=\"card mt16\"><p class=\"empty\">${x('Memuatkan…','Loading…')}</p></div>`}\n  if(PAY.slip)return slipPage(PAY.slip,'payback');\n  return `<h1 class=\"h1\">${x('Slip gaji saya','My payslips')}</h1><p class=\"sub\">${x('Tekan sesuatu bulan dan masukkan PIN untuk membukanya. Anda boleh cetak atau simpan sebagai PDF. Slip gaji dalam Bahasa Inggeris.','Tap a month and enter your PIN to open it. You can print it or save it as a PDF.')}</p>\n<div class=\"card mt16 plist\">${PAY.list.map(m=>`<button class=\"pm\" data-act=\"payopen\" data-m=\"${esc(m.month)}\">${ic('pay',20)}<span><b>${esc(monthLoc(m.month))}</b><small>${m.signed&&!m.ack_at?`<em class=\"tosign\">${x('Perlu ditandatangan','Needs your signature')}</em>`:m.ack_at?x('Slip gaji · ditandatangan','Payslip · signed'):x('Slip gaji','Payslip')}</small></span>${ic('r',18)}</button>`).join('')||`<p class=\"empty\">${x('Belum ada slip gaji. Ia akan muncul di sini bila klinik menerbitkannya.','No payslips yet. They show here once the clinic publishes them.')}</p>`}</div>`;\n}\nfunction payOpen(m){\n  PAY.want=m;\n  if(PAY.pin&&Date.now()-PAY.pinAt<5*6e4)return payUnlock();\n  openSheet(`<div class=\"sh\"><h2>${esc(monthLoc(m))}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<form id=\"payPinF\"><p class=\"mu\">${x('Slip gaji adalah peribadi. Masukkan PIN untuk membukanya.','Payslips are private. Enter your PIN to open it.')}</p><label class=\"lbl f\" for=\"payPin\">PIN</label><input class=\"fi\" id=\"payPin\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"current-password\" required><p class=\"msg\" id=\"payMsg\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" type=\"submit\">${x('Buka slip gaji','Open payslip')}</button></div></form>`);\n  setTimeout(()=>{const i=$('payPin');if(i)i.focus()},60);\n}\nasync function payUnlock(){\n  const i=$('payPin'),pin=i?i.value:PAY.pin,m=$('payMsg');if(m)m.textContent=x('Membuka…','Opening…');\n  const r=await call('/api/pay/slip',{month:PAY.want,pin}).catch(()=>({error:x('Tiada sambungan. Cuba lagi.',\"Couldn't connect. Try again.\")}));\n  if(r.error){PAY.pin='';if(m)m.textContent=r.error;else payOpen(PAY.want);return}\n  PAY.pin=pin;PAY.pinAt=Date.now();PAY.slip={...r,code:S.code};closeSheet();if(S.view!=='payslips')location.hash='#payslips';else draw(1);window.scrollTo(0,0);\n}\nasync function loadPayAdmin(){const r=await call('/api/admin/pay/state').catch(()=>null);if(r&&!r.error){PADM.state=r;if(S.view==='payroll')draw(1)}}\nconst PAYCOL={'month':'month','staff id':'code','working days':'working_days','unpaid leave (days)':'unpaid_days','allowance (rm)':'allowance','expense claims (rm)':'claims','other deductions (rm)':'other_ded','notes':'notes','name':'name','payslip no.':'slip_no','basic (rm)':'basic','extra hours':'extra_hours','extra rate (rm/hour)':'extra_rate','extra pay (rm)':'extra_pay','unpaid leave deduction (rm)':'unpaid_ded','gross salary (rm)':'gross','epf employee (rm)':'epf','socso employee (rm)':'socso','eis employee (rm)':'eis','total deductions (rm)':'total_ded','net salary (rm)':'net','epf employer (rm)':'epf_er','socso employer (rm)':'socso_er','eis employer (rm)':'eis_er'};\nfunction csvRows(t){const out=[];let row=[],f='',q=false;t=t.replace(/^\\uFEFF/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='\"'){if(t[i+1]==='\"'){f+='\"';i++}else q=false}else f+=ch}else if(ch==='\"')q=true;else if(ch===','){row.push(f);f=''}else if(ch==='\\n'||ch==='\\r'){if(ch==='\\r'&&t[i+1]==='\\n')i++;row.push(f);out.push(row);row=[];f=''}else f+=ch}if(f!==''||row.length){row.push(f);out.push(row)}return out}\nfunction toMonth(v){v=String(v||'').trim();let m=v.match(/^(\\d{4})-(\\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0');m=v.match(/^([A-Za-z]{3})[a-z]*\\s+(\\d{4})$/);if(m){const i=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(m[1].toLowerCase());if(i>=0)return m[2]+'-'+String(i+1).padStart(2,'0')}return ''}\nasync function payFile(f){\n  if(!f)return;const t=await f.text().catch(()=>'');const rows=csvRows(t).filter(r=>r.some(c=>c.trim()));\n  if(!rows.length){PADM.imp={err:\"That file is empty.\"};draw(1);return}\n  const h=rows[0].map(c=>PAYCOL[c.trim().toLowerCase()]||'');\n  if(!h.includes('code')||!h.includes('net')||!h.includes('month')){PADM.imp={err:\"This doesn't look like the Payroll tab. Download the Payroll tab of your PAYSLIP sheet as CSV and try again.\"};draw(1);return}\n  const out=[];for(const r of rows.slice(1)){const o={};h.forEach((k,i)=>{if(k)o[k]=(r[i]||'').trim()});const month=toMonth(o.month),code=String(o.code||'').trim().toUpperCase();if(!month||!code||o.net==='')continue;out.push({month,code,name:o.name,data:o})}\n  if(!out.length){PADM.imp={err:'No payslip rows were found in that file.'};draw(1);return}\n  const months=[...new Set(out.map(r=>r.month))].sort().reverse();\n  PADM.imp={rows:out,months,file:f.name};PADM.sel=months[0];draw(1);\n}\nfunction payShown(){const st=PADM.state;return st?st.slips.filter(v=>(!PADM.fs||v.code===PADM.fs)&&(!PADM.fy||v.month.startsWith(PADM.fy))):[]}\nfunction vPayroll(){\n  if(!S.admin)return mgrOnly('Payslips');\n  if(PADM.all)return `<div class=\"noprint slipbar\"><button class=\"lnk back\" data-act=\"paydback\">${ic('back',18)}Back</button><button class=\"btn p\" data-act=\"payprint\">${ic('prn',18)}Print all ${PADM.all.length}</button></div><div class=\"slips\">${PADM.all.map(slipHtml).join('')}</div>`;\n  if(PADM.view)return slipPage(PADM.view,'paydback');\n  const st=PADM.state;if(!st){loadPayAdmin();return `<h1 class=\"h1\">Payslips</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  const pub=new Set(st.slips.map(v=>v.code+'|'+v.month)),imp=PADM.imp;\n  let h=`<h1 class=\"h1\">Payslips</h1><p class=\"sub\">Publish each month's payslips from your PAYSLIP sheet. Staff see only their own, after entering their PIN.</p>\n<div class=\"card mt16 prcta\"><h2 class=\"h18\">Prepare from attendance</h2><p class=\"mu\">Working days, unpaid leave and extra hours are filled in from the calendar, approved leave and clock records. You check them, then publish.</p><div class=\"btns mb0\"><a class=\"btn p\" href=\"#payprep\">Prepare payroll</a></div></div>\n<div class=\"card\"><h2 class=\"h18\">Or publish from your PAYSLIP sheet</h2><ol class=\"mu steps2\"><li>In your PAYSLIP Google Sheet, open the <b>Payroll</b> tab.</li><li>Choose <b>File → Download → Comma-separated values (.csv)</b>.</li><li>Choose that file below, check the figures, then publish.</li></ol>\n<label class=\"up\">${ic('clip',18)}Choose the Payroll CSV<input type=\"file\" accept=\".csv,text/csv\" data-file=\"pay\"></label>`;\n  if(imp&&imp.err)h+=`<p class=\"msg\">${esc(imp.err)}</p>`;\n  if(imp&&imp.rows){const rs=imp.rows.filter(r=>r.month===PADM.sel);\n    h+=`<p class=\"mu mt8\">${esc(imp.file)}: ${imp.rows.length} payslips across ${imp.months.length} months.</p><label class=\"lbl\" for=\"paySel\">Month</label><select class=\"fi\" id=\"paySel\" data-pay=\"sel\">${imp.months.map(m=>`<option value=\"${m}\" ${m===PADM.sel?'selected':''}>${esc(monthName(m))}</option>`).join('')}</select>\n<div class=\"ptab\">${rs.map(r=>`<div class=\"pr\"><b>${esc(r.code)} ${esc(cap(r.name||''))}</b><span>Gross RM ${esc(rm(+String(r.data.gross||0).replace(/[^0-9.\\-]/g,'')))}</span><span>Net <b>RM ${esc(rm(+String(r.data.net||0).replace(/[^0-9.\\-]/g,'')))}</b></span>${pub.has(r.code+'|'+r.month)?'<em>Replaces the published one</em>':''}</div>`).join('')}</div>\n<div class=\"btns\"><button class=\"btn p\" data-act=\"paypub\" data-m=\"${PADM.sel}\">Publish ${esc(monthName(PADM.sel))} (${rs.length})</button><button class=\"btn\" data-act=\"paypub\" data-m=\"all\">Publish all ${imp.rows.length}</button></div>`}\n  h+=`</div>`;\n  const years=[...new Set(st.slips.map(v=>v.month.slice(0,4)))].sort().reverse(),codes=[...new Set(st.slips.map(v=>v.code))].sort();\n  const sh=payShown(),months=[...new Set(sh.map(v=>v.month))],sum=k=>sh.reduce((a,v)=>a+(+(v.data||{})[k]||0),0);\n  h+=`<h2 class=\"h2\">All published payslips</h2><div class=\"card\"><div class=\"two\"><div><label class=\"lbl f\" for=\"pfS\">Staff</label><select class=\"fi\" id=\"pfS\" data-pay=\"fs\"><option value=\"\">Everyone</option>${codes.map(c=>{const v=st.slips.find(x=>x.code===c);return `<option value=\"${esc(c)}\" ${PADM.fs===c?'selected':''}>${esc(c)} ${esc(tc(v.name))}</option>`}).join('')}</select></div><div><label class=\"lbl f\" for=\"pfY\">Year</label><select class=\"fi\" id=\"pfY\" data-pay=\"fy\"><option value=\"\">All years</option>${years.map(y=>`<option ${PADM.fy===y?'selected':''}>${y}</option>`).join('')}</select></div></div>\n${sh.length?`<div class=\"psum\"><div><span>Payslips</span><b>${sh.length}</b></div><div><span>Gross</span><b>RM ${esc(rm(sum('gross')))}</b></div><div><span>Net paid</span><b>RM ${esc(rm(sum('net')))}</b></div><div><span>EPF (staff + clinic)</span><b>RM ${esc(rm(sum('epf')+sum('epf_er')))}</b></div><div><span>SOCSO + EIS (staff + clinic)</span><b>RM ${esc(rm(sum('socso')+sum('socso_er')+sum('eis')+sum('eis_er')))}</b></div><div><span>Expense claims</span><b>RM ${esc(rm(sum('claims')))}</b></div></div>\n<div class=\"btns mb0\"><button class=\"btn\" data-act=\"payall\">${ic('prn',18)}Print all ${sh.length} shown</button></div>`:''}</div>\n${months.map(m=>`<div class=\"card\"><h3 class=\"h18\">${esc(monthName(m))}</h3>${sh.filter(v=>v.month===m).map(v=>`<div class=\"pr\"><b>${esc(v.code)} ${esc(tc(v.name))}</b><span>Gross RM ${esc(rm(v.gross))}</span><span>Net <b>RM ${esc(rm(v.net))}</b></span>${v.ack_at?`<em class=\"sgd\">Staff signed ${esc(fdy(ymd(new Date(v.ack_at))))}</em>`:v.query?`<em class=\"sgq\">Question: “${esc(v.query)}”</em>`:v.signed_at?'<em class=\"sgw\">Waiting for staff to sign</em>':''}<span class=\"pa\">${v.signed_at&&!v.ack_at?`<button class=\"lnk\" data-act=\"payrem\" data-id=\"${v.staff_id}\" data-m=\"${m}\">Remind</button>`:''}<button class=\"lnk\" data-act=\"payview\" data-id=\"${v.staff_id}\" data-m=\"${m}\" data-c=\"${esc(v.code)}\">View</button><button class=\"lnk\" data-act=\"paydel\" data-id=\"${v.staff_id}\" data-m=\"${m}\">Remove</button></span></div>`).join('')}</div>`).join('')||'<div class=\"card\"><p class=\"empty\">Nothing published for this choice.</p></div>'}`;\n  return h;\n}\n\n/* ---------- privacy notice (PDPA) ---------- */\nlet PV={d:null,busy:false,lang:LANG};\nasync function loadPriv(){if(PV.busy)return;PV.busy=true;const r=await call('/api/privacy/state').catch(()=>null);PV.busy=false;PV.d=r&&!r.error?r:{cfg:{keep_years:7,loc_months:12},read_at:null};if(S.view==='privacy'||S.view==='home')draw(1)}\nfunction privAsk(){\n  if(!S.me)return '';if(!PV.d){loadPriv();return ''}if(PV.d.read_at)return '';\n  return `<div class=\"card pask\">${ic('shd',22)}<div><b>${x('Bagaimana data anda digunakan','How your data is used')}</b><p class=\"mu\">${x('Apa yang app ini rekod tentang anda, kenapa, dan berapa lama ia disimpan.',\"What this app records about you, why, and how long it's kept. Notis privasi dalam Bahasa Melayu juga ada.\")}</p><div class=\"btns mb0\"><a class=\"btn p\" href=\"#privacy\">${x('Baca','Read it')}</a></div></div></div>`;\n}\nfunction privText(lang,c){\n  const ky=c.keep_years,lm=c.loc_months;\n  if(lang==='ms')return [\n   ['Siapa kami','Klinik Dr. Al Baghdadi (klinik) menggunakan app ini untuk mengurus kehadiran, cuti dan gaji staff. Hubungi: dr.albaghdadigroup@gmail.com atau pengurus klinik.'],\n   ['Apa yang direkodkan',['Nama, kod staff, jawatan, tarikh mula kerja, jam kontrak dan kelayakan cuti anda. Nombor IC anda tertera pada slip gaji.','Setiap clock in dan clock out: masa, lokasi telefon anda (pada saat itu sahaja, bukan sepanjang masa), rangkaian internet yang digunakan, dan telefon serta pelayar yang digunakan.','Permohonan cuti dan dokumen yang anda lampirkan, seperti slip MC. Slip MC mungkin mengandungi maklumat kesihatan.','Slip gaji anda: gaji, elaun, KWSP, PERKESO dan SIP.','Jadual syif anda.','Alamat e-mel anda jika anda memberinya untuk kod log masuk, dan tetapan notifikasi telefon jika anda menghidupkan notifikasi.','Log tindakan dalam app (log masuk, permohonan, kelulusan).']],\n   ['Kenapa','Untuk merekod kehadiran dan jam kerja, mengira gaji dan cuti, meluluskan cuti, memastikan clock in dibuat di klinik oleh orang yang betul, dan menyimpan rekod yang dikehendaki oleh undang-undang.'],\n   ['Siapa boleh lihat','Anda boleh lihat rekod anda sendiri. Pengurus klinik boleh lihat rekod semua staff. Data anda tidak dijual atau dikongsi dengan pihak lain, kecuali apabila dikehendaki oleh undang-undang (contohnya LHDN, KWSP, PERKESO atau Jabatan Tenaga Kerja).'],\n   ['Di mana disimpan','Di pelayan Cloudflare yang menjalankan app ini, dan dalam salinan sandaran setiap malam yang dihantar ke akaun Gmail klinik.'],\n   ['Berapa lama',`Rekod kehadiran, cuti, slip gaji, dokumen dan log disimpan selama ${ky} tahun, kemudian dipadam secara automatik. Butiran lokasi, rangkaian dan telefon bagi setiap clock in dipadam selepas ${lm} bulan; masanya kekal.`],\n   ['Wajib atau tidak','Lokasi dan rangkaian semasa clock in diperlukan untuk merekod kehadiran; tanpanya clock in boleh ditanda atau ditolak. E-mel dan notifikasi adalah pilihan.'],\n   ['Hak anda','Di bawah Akta Perlindungan Data Peribadi 2010, anda boleh meminta untuk melihat data tentang anda dan membetulkan apa-apa yang salah. Minta daripada pengurus klinik, secara bersemuka atau melalui e-mel.']];\n  return [\n   ['Who we are','Klinik Dr. Al Baghdadi (the clinic) runs this app to manage staff attendance, leave and pay. Contact: dr.albaghdadigroup@gmail.com or the clinic manager.'],\n   ['What is recorded',['Your name, staff code, position, start date, contract hours and leave entitlements. Your IC number is on your payslips.','Each clock-in and clock-out: the time, your phone\\'s location (at that moment only, never in between), the internet network you were on, and which phone and browser you used.','Leave requests and the documents you attach, such as MC slips. MC slips can contain health information.','Your payslips: salary, allowances, EPF, SOCSO and EIS.','Your shift roster.','Your email address, if you give it for sign-in codes, and your phone\\'s notification settings, if you turn notifications on.','A log of actions in the app (log-ins, requests, approvals).']],\n   ['Why','To record attendance and working hours, work out pay and leave, approve leave, check that clock-ins are made at the clinic by the right person, and keep the records the law requires.'],\n   ['Who can see it','You see your own records. The clinic manager sees everyone\\'s. Your data isn\\'t sold or shared with anyone else, except where the law requires it (for example LHDN, EPF, SOCSO or the Labour Department).'],\n   ['Where it\\'s kept','On the Cloudflare servers that run this app, and in a nightly backup emailed to the clinic\\'s Gmail account.'],\n   ['How long',`Attendance, leave, payslips, documents and the activity log are kept for ${ky} years, then deleted automatically. The location, network and phone details of each clock-in are deleted after ${lm} months; the times stay.`],\n   ['Do you have to give it','Location and network at clock-in are needed to record attendance; without them a clock-in can be flagged or refused. Email and notifications are optional.'],\n   ['Your rights','Under the Personal Data Protection Act 2010 you can ask to see the data held about you and to have anything wrong corrected. Ask the clinic manager, in person or by email.']];\n}\nfunction vPrivacy(){\n  if(!PV.d){loadPriv();return `<h1 class=\"h1\">Your data & privacy</h1><div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  const ms=PV.lang==='ms',sec=privText(PV.lang,PV.d.cfg);\n  let h=`<h1 class=\"h1\">${ms?'Data & privasi anda':'Your data & privacy'}</h1><div class=\"seg2 mt12\" role=\"group\" aria-label=\"Language\"><button type=\"button\" data-act=\"pvlang\" data-l=\"en\" aria-pressed=\"${!ms}\">English</button><button type=\"button\" data-act=\"pvlang\" data-l=\"ms\" aria-pressed=\"${ms}\">Bahasa Melayu</button></div>`;\n  h+=`<div class=\"card mt16 pvn\">${sec.map(([t,b])=>`<h2 class=\"h18\">${esc(t)}</h2>${Array.isArray(b)?`<ul>${b.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:`<p>${esc(b)}</p>`}`).join('')}</div>`;\n  if(S.me)h+=PV.d.read_at?`<p class=\"nw nwok\">${ic('chk',16)}${ms?'Anda telah membaca notis ini pada ':'You read this on '}${esc(fts(PV.d.read_at))}.</p>`:`<div class=\"btns\"><button class=\"btn p\" data-act=\"pvack\">${ms?'Saya telah membaca notis ini':\"I've read this\"}</button></div>`;\n  return h;\n}\n\n/* ---------- reception screen ---------- */\nfunction kioskBoot(){\n  document.body.className='kiosk';document.body.innerHTML='<main class=\"kio\"><p class=\"kc\">Klinik Dr. Al Baghdadi</p><h1>Clock-in code</h1><p class=\"kd\" id=\"kd\">······</p><div class=\"kbar\"><i id=\"kb\"></i></div><p class=\"kh\">Not on the clinic Wi-Fi? Type this code in the staff app when you clock in or out.</p><p class=\"kt\" id=\"kt\"></p></main>';\n  let left=0,step=3e4,base=0,lock=null;\n  const tick=()=>{const l=Math.max(0,left-(Date.now()-base));const b=document.getElementById('kb');if(b)b.style.width=(l/step*100)+'%';const t=document.getElementById('kt');if(t)t.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'})};\n  const get=async()=>{try{const r=await fetch('/api/kiosk/code',{credentials:'same-origin',headers:{'X-Req':'1'},cache:'no-store'});const v=await r.json();if(v.error){document.getElementById('kd').textContent='Not set up';document.querySelector('.kh').textContent=v.error;setTimeout(get,6e4);return}document.getElementById('kd').textContent=v.code.slice(0,3)+' '+v.code.slice(3);left=v.left;step=v.step;base=Date.now();setTimeout(get,Math.max(500,v.left+300))}catch(e){document.getElementById('kd').textContent='No internet';setTimeout(get,5e3)}};\n  get();setInterval(tick,250);\n  const wl=async()=>{try{if('wakeLock' in navigator&&!document.hidden)lock=await navigator.wakeLock.request('screen')}catch(e){}};wl();document.addEventListener('visibilitychange',()=>{if(!document.hidden){wl();get()}});\n}\nasync function kioskPairHere(b){b.disabled=true;const v=await call('/api/admin/sec/kiosk-pair',{}).catch(()=>({error:'No connection.'}));if(v.error){b.disabled=false;return flash(v.error)}await call('/api/admin/logout',{}).catch(()=>{});location.href='/kiosk'}\n\n/* ---------- roster (manager) ---------- */\nlet RO={from:'',d:null,busy:false,ed:null};\nasync function loadRoster(){if(RO.busy)return;RO.busy=true;const want=RO.from;const r=await call('/api/admin/roster/week?from='+(want||TODAY)).catch(()=>({error:'No connection. Try again.'}));RO.busy=false;if(want!==RO.from)return loadRoster();RO.d=r;if(!r.error)RO.from=r.from;if(S.view==='roster')draw(1)}\nfunction vRoster(){\n  if(!S.admin)return mgrOnly('Roster');\n  const d=RO.d;if(!d||d.error&&!RO.busy&&!d.days){if(!d)loadRoster();return `<h1 class=\"h1\">Roster</h1><div class=\"card mt16\"><p class=\"${d&&d.error?'msg':'empty'}\">${esc(d&&d.error||'Loading…')}</p></div>`}\n  const f=pd(d.from),t=pd(d.to),lab=f.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' – '+t.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});\n  let h=`<h1 class=\"h1\">Roster</h1><p class=\"sub\">Each person's usual week, with changes for single days, such as a Saturday screening or a swap. Late, absent and payroll follow it. Tap a shift to change it.</p>\n<div class=\"btns\"><button class=\"btn\" data-act=\"roclose\">Close the clinic for a day</button></div>\n<div class=\"ctb mt16\"><button class=\"ib\" data-act=\"roweek\" data-n=\"-7\" aria-label=\"Previous week\">${ic('l')}</button><h2>${esc(lab)}</h2><button class=\"ib\" data-act=\"roweek\" data-n=\"7\" aria-label=\"Next week\">${ic('r')}</button></div>`;\n  h+=d.days.map(day=>{const dt=pd(day),hl=(d.holidays||[]).find(v=>v.day===day);return `<div class=\"card rod${day===d.today?' today':''}${hl&&hl.closed?' closed':''}\"><h3 class=\"h18\">${esc(dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'}))}${day===d.today?' <span class=\"st approved\">Today</span>':''}</h3>${hl?`<p class=\"rohl\">${esc(hl.name)}${hl.closed?` <button class=\"lnk\" data-act=\"roopen\" data-d=\"${day}\">Open after all</button>`:''}</p>`:''}${d.staff.map(s=>{const x=s.days.find(v=>v.day===day);const off=x.off||x.leave&&!x.leave.half;return `<button class=\"ror${off?' off':''}${x.src==='day'?' chg':''}\" data-act=\"roed\" data-s=\"${s.id}\" data-d=\"${day}\"><span>${esc(tc(s.name))}</span><b>${esc(shText(x))}${x.leave&&x.leave.half?' · half-day leave':''}</b>${x.note&&x.src==='day'?`<small>${esc(x.note)}</small>`:''}</button>`}).join('')}</div>`}).join('');\n  h+=`<p class=\"hint2\">Highlighted shifts are changes for that day only. Public holidays and approved leave are filled in automatically.</p>`;\n  return h;\n}\nfunction roCloseSheet(){\n  const tm=add(TODAY,1);\n  openSheet(`<div class=\"sh\"><h2>Close the clinic</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div><p class=\"mu\">Everyone is off that day. Nobody is counted late or absent, leave on that day isn't taken from balances, and payroll has one working day less. Staff get a notification.</p>\n<label class=\"lbl f\" for=\"rcD\">Date</label><input class=\"fi\" type=\"date\" id=\"rcD\" value=\"${esc(TODAY)}\" min=\"${esc(add(TODAY,-60))}\">\n<div class=\"pa2\"><button class=\"btn\" type=\"button\" data-act=\"rcpick\" data-d=\"${esc(TODAY)}\">Today</button><button class=\"btn\" type=\"button\" data-act=\"rcpick\" data-d=\"${esc(tm)}\">Tomorrow</button></div>\n<label class=\"lbl\" for=\"rcR\">Reason (staff see this)</label><input class=\"fi\" id=\"rcR\" maxlength=\"50\" placeholder=\"e.g. Flood, power cut, doctor unwell\">\n<p class=\"msg\" id=\"rcM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"rcgo\">Close the clinic</button></div>`);\n}\nasync function roClose(b){const day=$('rcD').value;if(!okd(day)){$('rcM').textContent='Choose a date.';return}b.disabled=true;const v=await call('/api/admin/roster/close',{day,reason:$('rcR').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('rcM').textContent=v.error;return}closeSheet();flash(`Clinic closed on ${fdw(day)}. Staff have been told.`);RO.from=day;RO.d=null;loadRoster();load(true);AT.today=null}\nfunction roEdit(sid,day){\n  const s=RO.d.staff.find(v=>v.id===sid),x=s.days.find(v=>v.day===day),dn=pd(day).toLocaleDateString('en-GB',{weekday:'long'});RO.ed={sid,day};\n  const st=x.off?(s.week[pd(day).getDay()]||[RO.d.clinic.open,RO.d.clinic.close])[0]:x.start,en=x.off?(s.week[pd(day).getDay()]||[RO.d.clinic.open,RO.d.clinic.close])[1]:x.end;\n  openSheet(`<div class=\"sh\"><h2>${esc(tc(s.name))}</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div><p class=\"mu\">${esc(pd(day).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}))}. Now: <b>${esc(shText(x))}</b>${x.src==='day'?' (changed for this day)':x.src==='holiday'?' (public holiday)':' (usual week)'}.</p>\n${x.leave?`<p class=\"note\">${ic('info',18)}<span>Approved ${esc(tn(x.leave.type).toLowerCase())}${x.leave.half?' (half day)':''} on this day.</span></p>`:''}\n<div class=\"two\"><div><label class=\"lbl f\" for=\"roS\">Start</label><input class=\"fi\" type=\"time\" id=\"roS\" value=\"${esc(st)}\"></div><div><label class=\"lbl f\" for=\"roE\">End</label><input class=\"fi\" type=\"time\" id=\"roE\" value=\"${esc(en)}\"></div></div>\n<label class=\"lbl\" for=\"roN\">Note (for this day only)</label><input class=\"fi\" id=\"roN\" maxlength=\"80\" value=\"${esc(x.src==='day'?x.note||'':'')}\" placeholder=\"e.g. MILDEF screening, swap with Qaseh\">\n<p class=\"msg\" id=\"roM\" role=\"status\"></p>\n<div class=\"pa2\"><button class=\"btn p\" data-act=\"roset\" data-m=\"day\">Save for this day</button><button class=\"btn\" data-act=\"roset\" data-m=\"week\">Every ${esc(dn)}</button><button class=\"btn\" data-act=\"roset\" data-m=\"off\">Day off this day</button>${x.src==='day'?`<button class=\"btn\" data-act=\"roset\" data-m=\"reset\">Back to usual</button>`:''}</div>\n<p class=\"hint2\">\"Every ${esc(dn)}\" changes their usual week from this date on. They get a notification for changes in the next two weeks.</p>`);\n}\nasync function roSet(m,b){\n  const e=RO.ed,body={staff_id:e.sid,day:e.day,start:$('roS').value,end:$('roE').value,note:$('roN').value.trim(),off:m==='off',mode:m==='week'?'week':m==='reset'?'reset':'day'};\n  if(m==='week'&&b&&!b.dataset.armed){b.dataset.armed='1';b.textContent='Tap again: change every week';return}\n  b.disabled=true;const v=await call('/api/admin/roster/set',body).catch(()=>({error:'No connection.'}));b.disabled=false;\n  if(v.error){$('roM').textContent=v.error;return}closeSheet();flash(m==='week'?'Usual week changed.':m==='reset'?'Back to the usual shift.':'Shift changed for that day.');loadRoster();AT.today=null;\n}\n\n/* ---------- prepare payroll (manager) ---------- */\nlet PP2={month:'',d:null,busy:false,inp:{},rules:{},rg:{}};\nfunction prDefMonth(){if(+TODAY.slice(8,10)>=20)return TODAY.slice(0,7);const m=pd(TODAY.slice(0,7)+'-01');m.setMonth(m.getMonth()-1);return ymd(m).slice(0,7)}\nasync function loadPrep(){\n  if(PP2.busy)return;PP2.busy=true;const want=PP2.month;\n  const r=await call('/api/admin/pay/prepare?month='+want).catch(()=>({error:'No connection. Try again.'}));\n  PP2.busy=false;if(want!==PP2.month)return loadPrep();\n  PP2.d={...r,month:want};PP2.inp={};PP2.rules={};\n  if(!r.error){PP2.rg={open:r.open,close:r.close,break_h:r.break_h};for(const v of r.staff){PP2.inp[v.staff_id]={...v.suggest,...(v.draft||{})};PP2.rules[v.code]={...v.rules};if(!v.draft)PP2.inp[v.staff_id].notes=prNote(v,PP2.inp[v.staff_id],{...r,month:want})}}\n  if(S.view==='payprep')draw(1);\n}\nfunction payCalc(r,i){\n  const r2=v=>Math.round(v*100)/100,up=v=>Math.ceil(r2(v)-1e-9),n=v=>Number(v)||0;\n  const wd=n(i.working_days),ud=n(i.unpaid_days),basic=n(r.basic),rate=n(r.rate),xh=n(i.extra_hours);\n  const extra_pay=r2(xh*rate),unpaid_ded=wd?r2(basic/wd*ud):0,allowance=n(i.allowance),claims=n(i.claims),other_ded=n(i.other_ded);\n  const gross=r2(basic+extra_pay+allowance),base=basic-unpaid_ded,epf=up(base*n(r.epf_ee)/100),epf_er=up(base*n(r.epf_er)/100),socso=n(r.socso_ee),eis=n(r.eis_ee);\n  const total_ded=r2(epf+socso+eis+unpaid_ded+other_ded);\n  return {extra_pay,unpaid_ded,gross,epf,socso,eis,other_ded,total_ded,claims,net:r2(gross-total_ded+claims),epf_er,socso_er:n(r.socso_er),eis_er:n(r.eis_er)};\n}\nfunction prRes(v){\n  const c=payCalc(PP2.rules[v.code]||{},PP2.inp[v.staff_id]||{}),ded=[c.epf&&'EPF '+rm(c.epf),c.socso&&'SOCSO '+rm(c.socso),c.eis&&'EIS '+rm(c.eis),c.unpaid_ded&&'unpaid leave '+rm(c.unpaid_ded),c.other_ded&&'other '+rm(c.other_ded)].filter(Boolean).join(', ');\n  return `<div class=\"prl\"><span>Gross</span><b>RM ${esc(rm(c.gross))}</b></div><div class=\"prl\"><span>Deductions${ded?' <small>('+esc(ded)+')</small>':''}</span><b>− RM ${esc(rm(c.total_ded))}</b></div>${c.claims?`<div class=\"prl\"><span>Expense claims</span><b>+ RM ${esc(rm(c.claims))}</b></div>`:''}<div class=\"prl net\"><span>Net pay</span><b>RM ${esc(rm(c.net))}</b></div>`;\n}\nconst r2h=n=>Math.round(n*100)/100;\nfunction prNote(v,i,d){\n  d=d||PP2.d;const h=v.hours;if(!h||!h.extra)return '';\n  const wd=+i.working_days||0,ud=+i.unpaid_days||0,n=Math.max(0,wd-ud),[y,m]=d.month.split('-');\n  const mn=new Date(+y,+m-1,1).toLocaleDateString('en-GB',{month:'short',year:'numeric'}),lab=String(v.label||'Extra').toLowerCase();\n  const hol=(d.holidays||[]).map(x=>x.name+', '+pd(x.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})).join('; ');\n  return `${wd} working days in ${mn}${hol?` (less ${hol})`:''}${ud?`, ${ud} unpaid`:''}. Clinic ${d.open}-${d.close} less ${d.break_h} h break = ${h.clinic} h a day; contract ${h.week} h a week = ${h.contract} h a day. ${lab[0].toUpperCase()+lab.slice(1)}: ${n} days x ${h.extra} h${v.rest&&v.rest.hours?` + ${v.rest.hours} h on rest days (${v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+(x.note?' '+x.note:'')).join(', ')})`:''} = ${r2h(n*h.extra+(v.rest?v.rest.hours:0))} h.`;\n}\nfunction prK(v){\n  const i=PP2.inp[v.staff_id]||{},h=v.hours,wd=+i.working_days||0,n=Math.max(0,wd-(+i.unpaid_days||0)),d=PP2.d,lab=tc(String(v.label||'Extra').toLowerCase());\n  return `<span class=\"tally\"><span>Clinic: ${esc(n)} days × ${esc(h.clinic)} h (${esc(d.open)}–${esc(d.close)}, less ${esc(d.break_h)} h break)</span><b>${esc(r2h(n*h.clinic))} h</b><span>Contract: ${esc(h.week)} h a week = ${esc(h.contract)} h a day × ${esc(n)}</span><b>− ${esc(r2h(n*h.contract))} h</b>${v.rest&&v.rest.hours?`<span>Rest-day shifts: ${esc(v.rest.shifts.map(x=>pd(x.day).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+x.start+'–'+x.end+(x.note?' ('+x.note+')':'')).join('; '))}</span><b>+ ${esc(v.rest.hours)} h</b>`:''}<span>${esc(lab)} by the calendar</span><b>= ${esc(r2h(n*h.extra+(v.rest?v.rest.hours:0)))} h</b></span>`;\n}\nfunction prTot(){\n  const d=PP2.d;let net=0,gross=0,er=0;for(const v of d.staff){const c=payCalc(PP2.rules[v.code]||{},PP2.inp[v.staff_id]||{});net+=c.net;gross+=c.gross;er+=c.epf_er+c.socso_er+c.eis_er}\n  return `<div class=\"psum\"><div><span>Net pay, all staff</span><b>RM ${esc(rm(net))}</b></div><div><span>Gross</span><b>RM ${esc(rm(gross))}</b></div><div><span>Clinic's EPF, SOCSO and EIS</span><b>RM ${esc(rm(er))}</b></div></div>`;\n}\nconst LVS={annual:'AL',emergency:'EL',sick:'MC',hosp:'Hospital',maternity:'Maternity',paternity:'Paternity',unpaid:'Unpaid',festive:'Festive',replace:'Replacement'};\nfunction prField(v,k,label,hint,step){const val=(PP2.inp[v.staff_id]||{})[k];return `<div><label class=\"lbl\" for=\"pi${v.staff_id}${k}\">${esc(label)}</label><input class=\"fi\" id=\"pi${v.staff_id}${k}\" type=\"number\" inputmode=\"decimal\" step=\"${step||'0.01'}\" min=\"0\" data-pi=\"${v.staff_id}|${k}\" value=\"${esc(val??'')}\">${hint?`<p class=\"hint2\">${hint}</p>`:''}</div>`}\nfunction vPayPrep(){\n  if(!S.admin)return mgrOnly('Prepare payroll');\n  if(!PP2.month)PP2.month=prDefMonth();\n  const top=`<button class=\"lnk back\" data-act=\"ppback\">${ic('back',18)}Payslips</button><h1 class=\"h1\">Prepare payroll</h1><p class=\"sub\">Filled in from the calendar, approved leave and clock records. Check each figure, change anything that's wrong, then publish.</p><label class=\"lbl f\" for=\"ppM\">Month</label><input class=\"fi\" type=\"month\" id=\"ppM\" data-pp=\"month\" value=\"${esc(PP2.month)}\" max=\"${esc(TODAY.slice(0,7))}\">`;\n  const d=PP2.d;if(!d||d.month!==PP2.month){loadPrep();return top+`<div class=\"card mt16\"><p class=\"empty\">Loading…</p></div>`}\n  if(d.error)return top+`<div class=\"card mt16\"><p class=\"msg\">${esc(d.error)}</p></div>`;\n  const mn=monthName(d.month),notDone=d.month>=d.today.slice(0,7);\n  let h=top+`<div class=\"card mt16\"><p><b>${d.work_days} working days</b> in ${esc(mn)} (Mon–Fri${d.holidays.length?', less '+d.holidays.map(x=>esc(x.name)+' on '+esc(fd(x.date))).join(', '):''}).</p>${d.holidays.length?'':`<p class=\"mu\">No public holidays are set for this month. If the clinic was closed on a weekday, lower the working days below, or add the day in <a class=\"lnk\" href=\"#settings\">Leave settings</a>.</p>`}${notDone?`<p class=\"note\">${ic('info',18)}<span>${esc(mn)} isn't over yet, so attendance figures are only up to today.</span></p>`:''}${d.records_from&&d.records_from>d.month+'-01'?`<p class=\"note\">${ic('info',18)}<span>Clock records start on ${esc(fd(d.records_from))}, so attendance figures before then are missing. The contract figures still work.</span></p>`:''}</div>`;\n  for(const v of d.staff){\n    const i=PP2.inp[v.staff_id],r=PP2.rules[v.code]||{},a=v.att,wd=+i.working_days||0,ud=+i.unpaid_days||0;\n    const lv=Object.entries(v.leave).map(([k,n])=>`${LVS[k]||k} ${n}`).join(', ');\n    const lab=String(v.label||'Extra').toLowerCase();\n    h+=`<div class=\"card prc\"><div class=\"sh m0\"><h2 class=\"h18\">${esc(tc(v.name))} <span class=\"mu\">${esc(v.code)}</span></h2>${v.published?`<span class=\"st approved\">Published</span>`:v.draft?`<span class=\"st pending\">Draft saved</span>`:''}</div>\n${!(+r.basic>0)?`<p class=\"note warnn\">${ic('info',18)}<span>No basic salary set, so ${esc(tc(v.name).split(' ')[0])} is left out when you publish. Add it under Pay rules below.</span></p>`:v.guessed?`<p class=\"note\">${ic('info',18)}<span>Pay rules were worked out from the latest payslip. Check them under Pay rules below, then save them.</span></p>`:''}\n${(v.published&&v.published.stale||[]).length?`<p class=\"note warnn\">${ic('info',18)}<span><b>The published payslip is out of date:</b> ${esc(v.published.stale.map(k=>`${k.name} ${k.then} → ${k.now}`).join(', '))}. Check the figures below and publish again.</span></p>`:''}\n${(v.changes||[]).filter(c=>c.auto).length?`<p class=\"note\">${ic('info',18)}<span>Updated from the calendar since your draft: ${esc(v.changes.filter(c=>c.auto).map(c=>`${c.name} ${c.from} → ${c.to}`).join(', '))}.</span></p>`:''}\n${(v.changes||[]).filter(c=>!c.auto).map(c=>`<p class=\"note warnn\">${ic('info',18)}<span>You set ${esc(c.name)} to ${esc(c.yours)}; the calendar now says ${esc(c.now)}. <button class=\"lnk\" data-act=\"prfix\" data-id=\"${v.staff_id}\" data-k=\"${c.k}\" data-v=\"${esc(c.now)}\">Use ${esc(c.now)}</button></span></p>`).join('')}\n${(a.worked_leave||[]).length?`<p class=\"note warnn\">${ic('info',18)}<span>Clocked in on approved leave: ${esc(a.worked_leave.map(fd).join(', '))}. Give the day back on <a class=\"lnk\" href=\"#home\">Home</a> so the leave${v.leave.unpaid?' and unpaid deduction are':' is'} right.</span></p>`:''}\n${(a.absent||[]).length?`<p class=\"note warnn\">${ic('info',18)}<span>Absent with no leave and no clock-in: ${esc(a.absent.map(fd).join(', '))}. Fix the attendance, or <button class=\"lnk\" data-act=\"prfix\" data-id=\"${v.staff_id}\" data-k=\"unpaid_days\" data-v=\"${esc((+i.unpaid_days||0)+a.absent.length)}\">count ${a.absent.length} as unpaid</button>.</span></p>`:''}\n${a.missed.length?`<p class=\"note warnn\">${ic('info',18)}<span>${a.missed.length} missed clock-out${a.missed.length>1?'s':''} (${a.missed.map(fd).map(esc).join(', ')}). Those days count 0 hours until fixed in <a class=\"lnk\" href=\"#attendance\">Attendance</a>.</span></p>`:''}\n<div class=\"two\">${prField(v,'working_days','Working days','Mon–Fri less public holidays','0.5')}${prField(v,'unpaid_days','Unpaid leave (days)',lv?'Approved leave: '+esc(lv):'No approved leave this month.','0.5')}</div>\n${prField(v,'extra_hours',tc(lab)+' hours',`<span id=\"pk${v.staff_id}\">${prK(v)}</span>${a.present?`Clock records: ${a.present} day${a.present>1?'s':''}, ${esc(a.hours)} h after breaks, of which <b>${esc(a.over)} h</b> beyond ${esc(v.hours.contract)} h a day${a.off_days?` (${a.off_days} day${a.off_days>1?'s':''} on rest days or holidays)`:''}. <button class=\"lnk\" data-act=\"ppuse\" data-id=\"${v.staff_id}\" data-h=\"${esc(a.over)}\">Use ${esc(a.over)} h</button>`:'No clock records this month.'}<br>Rate RM ${esc(rm(r.rate))} an hour.`,'0.25')}\n<div class=\"two\">${prField(v,'allowance','Allowance (RM)',v.prev?'Last month: RM '+esc(rm(v.prev.allowance)):'')}${prField(v,'claims','Expense claims (RM)','Paid back on top of net pay.')}</div>\n<div class=\"two\">${prField(v,'other_ded','Other deductions (RM)','')}<div></div></div>\n<label class=\"lbl\" for=\"pn${v.staff_id}\">Notes on the payslip</label><input class=\"fi\" id=\"pn${v.staff_id}\" maxlength=\"600\" data-pi=\"${v.staff_id}|notes\" value=\"${esc(i.notes||'')}\" placeholder=\"e.g. Clinic closed Mon 9 Nov\">\n<div class=\"prres\" id=\"prr${v.staff_id}\">${prRes(v)}</div>${v.published?`<p class=\"mu\">Already published, net RM ${esc(rm(v.published.net))}. Publishing again replaces it.</p>`:''}</div>`;\n  }\n  h+=`<div class=\"card\" id=\"prtot\">${prTot()}</div><div class=\"btns\"><button class=\"btn\" data-act=\"ppsave\">Save draft</button><button class=\"btn p\" data-act=\"pppub\">Publish ${esc(mn)} payslips</button></div>`;\n  h+=`<details class=\"card prrules\"><summary class=\"h18\">Pay rules</summary><p class=\"mu\">Used every month. Change them when a salary, rate or contribution changes. SOCSO and EIS amounts follow the PERKESO table for each wage.</p>\n<h3 class=\"h18 mt16\">Clinic hours</h3><div class=\"two\"><div><label class=\"lbl\" for=\"rgO\">Opens</label><input class=\"fi\" type=\"time\" id=\"rgO\" data-rg=\"open\" value=\"${esc(PP2.rg.open)}\"></div><div><label class=\"lbl\" for=\"rgC\">Closes</label><input class=\"fi\" type=\"time\" id=\"rgC\" data-rg=\"close\" value=\"${esc(PP2.rg.close)}\"></div></div><label class=\"lbl\" for=\"rgB\">Unpaid break (hours a day)</label><input class=\"fi\" type=\"number\" step=\"0.25\" min=\"0\" id=\"rgB\" data-rg=\"break_h\" value=\"${esc(PP2.rg.break_h)}\"><p class=\"hint2\">Open days follow Leave settings (Mon–Fri). Public holidays come from the clinic calendar.</p>\n${d.staff.map(v=>{const r=PP2.rules[v.code]||{},f=(k,l,st)=>`<div><label class=\"lbl\" for=\"rr${v.code}${k}\">${l}</label><input class=\"fi\" type=\"number\" step=\"${st||'0.01'}\" id=\"rr${v.code}${k}\" data-pr=\"${esc(v.code)}|${k}\" value=\"${esc(r[k]??0)}\"></div>`;return `<h3 class=\"h18 mt16\">${esc(tc(v.name))}</h3><div class=\"two\">${f('basic','Basic salary (RM)')}${f('week_hours','Contract hours a week','0.5')}</div><div class=\"two\">${f('rate',esc(tc(String(v.label||'Extra').toLowerCase()))+' rate (RM/hour)')}<div></div></div><div class=\"two\">${f('epf_ee','EPF staff (%)','1')}${f('epf_er','EPF clinic (%)','1')}</div><div class=\"two\">${f('socso_ee','SOCSO staff (RM)')}${f('socso_er','SOCSO clinic (RM)')}</div><div class=\"two\">${f('eis_ee','EIS staff (RM)')}${f('eis_er','EIS clinic (RM)')}</div><label class=\"lbl\" for=\"rx${v.code}\">Extra hours filled in from</label><select class=\"fi\" id=\"rx${v.code}\" data-pr=\"${esc(v.code)}|extra\"><option value=\"contract\" ${r.extra!=='clock'?'selected':''}>Contract (extra hours per working day)</option><option value=\"clock\" ${r.extra==='clock'?'selected':''}>Clock records (hours beyond a normal day)</option></select>`}).join('')}\n<p class=\"msg\" id=\"rrM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"pprules\">Save pay rules</button></div><p class=\"hint2\">After saving, the page reloads with the new hours.</p></details>`;\n  return h;\n}\nfunction prRefresh(id){const d=PP2.d;if(!d||!d.staff)return;for(const v of d.staff){if(id&&v.staff_id!==id)continue;const el=$('prr'+v.staff_id);if(el)el.innerHTML=prRes(v);const k=$('pk'+v.staff_id);if(k)k.innerHTML=prK(v)}const t=$('prtot');if(t)t.innerHTML=prTot()}\ndocument.addEventListener('input',e=>{const t=e.target,ds=t.dataset||{};\n  if(ds.pi){const [id,k]=ds.pi.split('|'),i=PP2.inp[id]||(PP2.inp[id]={}),v=(PP2.d.staff||[]).find(x=>x.staff_id===+id);\n    if(v&&(k==='working_days'||k==='unpaid_days')&&(PP2.rules[v.code]||{}).extra!=='clock'){const cal=()=>r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const autoN=(i.notes||'')===prNote(v,i);if(+i.extra_hours===cal()){i[k]=t.value;i.extra_hours=cal();const f=$('pi'+id+'extra_hours');if(f)f.value=i.extra_hours}else i[k]=t.value;if(autoN){i.notes=prNote(v,i);const f=$('pn'+id);if(f)f.value=i.notes}}\n    else i[k]=t.value;prRefresh(+id);return}\n  if(ds.pr){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value;prRefresh();return}\n  if(ds.rg){PP2.rg[ds.rg]=t.value;return}\n  if(ds.pp==='month'&&/^\\d{4}-\\d\\d$/.test(t.value)){PP2.month=t.value;PP2.d=null;draw(1)}\n});\ndocument.addEventListener('change',e=>{const t=e.target,ds=t.dataset||{};if(ds.pr&&t.tagName==='SELECT'){const [c,k]=ds.pr.split('|');(PP2.rules[c]||(PP2.rules[c]={}))[k]=t.value}});\nconst prRows=()=>PP2.d.staff.map(v=>({staff_id:v.staff_id,...PP2.inp[v.staff_id],rules:PP2.rules[v.code],basis:{working_days:v.suggest.working_days,unpaid_days:v.suggest.unpaid_days,extra_hours:v.suggest.extra_hours}}));\nasync function ppSave(b){b.disabled=true;const v=await call('/api/admin/pay/draft',{month:PP2.month,rows:prRows()}).catch(()=>({error:'No connection.'}));b.disabled=false;flash(v.error||'Draft saved. Nothing has been sent to staff.')}\nasync function ppPub(b,sig){b.disabled=true;const v=await call('/api/admin/pay/publish',{month:PP2.month,rows:prRows(),...(sig||{})}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error||!v.ok)return sigMsg(v.error||\"Couldn't publish. Try again.\");closeSheet();if(sig&&sig.sig)SIG.cur=undefined;flash(`Published ${v.published} payslip${v.published>1?'s':''}. Net total RM ${rm(v.total_net)}.`+(v.skipped&&v.skipped.length?` Left out (no basic salary): ${v.skipped.map(tc).join(', ')}.`:''));PADM.state=null;PP2.d=null;S.stale=null;loadStale();location.hash='#payroll'}\nasync function ppRules(b){const st={};for(const v of PP2.d.staff)st[v.code]=PP2.rules[v.code];b.disabled=true;const v=await call('/api/admin/pay/rules',{...PP2.rg,staff:st}).catch(()=>({error:'No connection.'}));b.disabled=false;$('rrM').className=v.error?'msg':'okmsg';$('rrM').textContent=v.error||'Pay rules saved.';if(!v.error){PP2.d=null;draw(1)}}\n\n/* ---------- signing payslips when they're published ---------- */\n// The manager signs once with a finger; the signature is kept and offered again next month.\n// Signing again saves a new one; payslips already published keep the signature they went out with.\nlet SIG={cur:undefined,redraw:false,go:null,title:'',staff:false};\nconst PAD={strokes:0,box:null};\nfunction sigMsg(t){const m=$('sgMsg');if(m)m.textContent=t;else flash(t)}\nasync function signSheet(title,go,staff){\n  SIG.title=title;SIG.go=go;SIG.redraw=false;SIG.staff=!!staff;\n  if(staff)return staffSignDraw();\n  if(SIG.cur===undefined){const r=await call('/api/admin/pay/sig').catch(()=>null);SIG.cur=r&&!r.error?r.sig:null}\n  sigDraw();\n}\nfunction sigDraw(){\n  const c=SIG.cur,useSaved=c&&!SIG.redraw;\n  openSheet(`<div class=\"sh\"><h2>Sign and publish</h2><button class=\"x\" data-act=\"close\" aria-label=\"Close\">${ic('x')}</button></div>\n<p class=\"mu\">${esc(SIG.title)}. Your signature and today's date go in the <b>Prepared by</b> box on each payslip.</p>\n${useSaved?`<div class=\"sgbox saved\"><img src=\"${esc(c.png)}\" alt=\"Your saved signature\"></div><p class=\"hint2\">Your signature from ${esc(fts(c.created_at))}. <button class=\"lnk\" type=\"button\" data-act=\"sgnew\">Sign again</button></p>`\n:`<div class=\"sgbox\"><canvas id=\"sgc\" aria-label=\"Signature pad. Sign with your finger.\"></canvas><span class=\"sgx\">Sign here</span></div><p class=\"hint2\"><button class=\"lnk\" type=\"button\" data-act=\"sgclear\">Clear</button>${c?` · <button class=\"lnk\" type=\"button\" data-act=\"sgold\">Use my saved signature</button>`:''}</p>`}\n<p class=\"msg\" id=\"sgMsg\" role=\"status\"></p>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"sggo\">${ic('chk',18)}Sign and publish</button></div>`);\n  if(!useSaved)setTimeout(padInit,30);\n}\n// staff confirming their payslip: a fresh signature each month, and an explicit agreement\nfunction staffSignDraw(){\n  openSheet(`<div class=\"sh\"><h2>${x('Tandatangan slip gaji','Sign your payslip')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n<p class=\"mu\">${esc(SIG.title)}</p>\n<label class=\"cb agr\"><input type=\"checkbox\" id=\"sgAgree\">${x('Saya telah menerima dan menyemak slip gaji ini, dan saya bersetuju dengannya.',\"I've received and checked this payslip, and I agree with it.\")}</label>\n<div class=\"sgbox\"><canvas id=\"sgc\" aria-label=\"${x('Ruang tandatangan. Tandatangan dengan jari anda.','Signature pad. Sign with your finger.')}\"></canvas><span class=\"sgx\">${x('Tandatangan di sini','Sign here')}</span></div><p class=\"hint2\"><button class=\"lnk\" type=\"button\" data-act=\"sgclear\">${x('Padam','Clear')}</button></p>\n<p class=\"msg\" id=\"sgMsg\" role=\"status\"></p>\n<div class=\"btns mb0\"><button class=\"btn p\" data-act=\"sggo\">${ic('chk',18)}${x('Tandatangan untuk sahkan','Sign to confirm')}</button></div>`);\n  setTimeout(padInit,30);\n}\nfunction padInit(){\n  const cv=$('sgc');if(!cv)return;\n  const r=cv.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);\n  cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);\n  const g=cv.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#1b2f6b';\n  PAD.strokes=0;PAD.box=null;\n  let pts=null,w=2.4;\n  const at=e=>{const b=cv.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top,t:e.timeStamp}};\n  const grow=p=>{const b=PAD.box||{x0:p.x,y0:p.y,x1:p.x,y1:p.y};PAD.box={x0:Math.min(b.x0,p.x),y0:Math.min(b.y0,p.y),x1:Math.max(b.x1,p.x),y1:Math.max(b.y1,p.y)}};\n  cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);pts=[at(e)];grow(pts[0]);cv.parentNode.classList.add('inked');\n    g.beginPath();g.fillStyle='#1b2f6b';g.arc(pts[0].x,pts[0].y,1.2,0,7);g.fill()};\n  cv.onpointermove=e=>{if(!pts)return;const p=at(e),q=pts[pts.length-1],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<1.2)return;\n    // a little thinner when the finger moves fast, like ink\n    const v=d/Math.max(1,p.t-q.t);w=w*.7+Math.max(1.4,Math.min(3.2,3.4-v*1.1))*.3;\n    const m={x:(q.x+p.x)/2,y:(q.y+p.y)/2},pm=pts.length>1?{x:(pts[pts.length-2].x+q.x)/2,y:(pts[pts.length-2].y+q.y)/2}:q;\n    g.lineWidth=w;g.beginPath();g.moveTo(pm.x,pm.y);g.quadraticCurveTo(q.x,q.y,m.x,m.y);g.stroke();pts.push(p);grow(p)};\n  const end=()=>{if(pts){PAD.strokes++;pts=null}};\n  cv.onpointerup=end;cv.onpointercancel=end;\n}\nfunction padPng(){\n  const cv=$('sgc'),b=PAD.box;if(!cv||!b||!PAD.strokes)return null;\n  const box=cv.getBoundingClientRect(),k=cv.width/box.width,pad=8;\n  const x0=Math.max(0,(b.x0-pad)*k),y0=Math.max(0,(b.y0-pad)*k),x1=Math.min(cv.width,(b.x1+pad)*k),y1=Math.min(cv.height,(b.y1+pad)*k);\n  if(x1-x0<30*k&&y1-y0<12*k)return null;\n  const h=Math.min(180,Math.round(y1-y0)),s=h/(y1-y0),out=document.createElement('canvas');\n  out.width=Math.max(1,Math.round((x1-x0)*s));out.height=Math.max(1,h);\n  out.getContext('2d').drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,out.width,out.height);\n  return out.toDataURL('image/png');\n}\ndocument.addEventListener('click',e=>{\n  const b=e.target.closest('[data-act=sgnew],[data-act=sgold],[data-act=sgclear],[data-act=sggo]');if(!b)return;\n  const a=b.dataset.act;\n  if(a==='sgnew'){SIG.redraw=true;sigDraw();return}\n  if(a==='sgold'){SIG.redraw=false;sigDraw();return}\n  if(a==='sgclear'){const box=b.closest('.pn').querySelector('.sgbox');if(box)box.classList.remove('inked');padInit();sigMsg('');return}\n  let p;\n  if(SIG.staff){const ag=$('sgAgree');if(!ag||!ag.checked)return sigMsg(x('Tandakan kotak untuk sahkan anda bersetuju.','Tick the box to confirm you agree.'));const png=padPng();if(!png)return sigMsg(x('Tandatangan dalam kotak dahulu.','Sign in the box first.'));p={png,agree:true}}\n  else if(SIG.cur&&!SIG.redraw)p={sig_id:SIG.cur.id};\n  else{const png=padPng();if(!png)return sigMsg('Sign in the box first.');p={sig:{png}}}\n  b.disabled=true;sigMsg(SIG.staff?x('Menghantar…','Sending…'):'Publishing…');SIG.go(p,b);\n});\ndocument.addEventListener('change',e=>{if(e.target.id==='sgAgree'&&e.target.checked)sigMsg('')});\n/* ---------- report ---------- */\nasync function loadReport(){\n  if(REP.busy)return;REP.busy=true;\n  const r=await call('/api/admin/summary?month='+encodeURIComponent(REP.month)).catch(()=>({error:'x'}));\n  REP.busy=false;REP.data=r.error?{error:r.error}:r;if(S.view==='report')draw(1);\n}\nfunction repRows(){\n  const d=REP.data;if(!d||!d.rows)return [];\n  return d.rows.map(r=>{\n    const u=usage(S.all.filter(v=>v.staff_id===r.id),REP.month);\n    const lv=k=>u[k].used;\n    return {r,al:lv('annual'),el:lv('emergency'),mc:lv('sick'),hosp:lv('hosp'),other:lv('maternity')+lv('paternity'),ul:lv('unpaid')};\n  });\n}\nfunction vReport(){\n  if(!S.admin)return mgrOnly(x('Laporan bulanan','Monthly report'));\n  if(!REP.data||REP.data.month!==REP.month&&!REP.data.error)loadReport();\n  const rows=repRows();\n  return `<h1 class=\"h1\">${x('Laporan bulanan','Monthly report')}</h1><p class=\"sub\">${x('Kehadiran dan cuti setiap staff.','Attendance and leave for each staff member.')}</p>\n<div class=\"btns\"><input class=\"fi\" type=\"month\" id=\"repM\" value=\"${esc(REP.month)}\" aria-label=\"${x('Bulan','Month')}\"><button class=\"btn\" data-act=\"repcsv\" ${rows.length?'':'disabled'}>${ic('dl',18)}${x('Muat turun CSV','Download CSV')}</button><button class=\"btn\" data-act=\"repmail\">Email me this report</button></div><p class=\"hint2\">The report for the month before is also emailed to the clinic Gmail on the 1st of every month at about 9am: attendance, lateness, missed clock-outs, flags, leave and pay.</p>\n${REP.data&&REP.data.error?`<div class=\"card\"><p class=\"msg\">${esc(REP.data.error)}</p></div>`:!REP.data||REP.busy?`<div class=\"card\"><p class=\"empty\">${x('Memuatkan…','Loading…')}</p></div>`:rows.length?`<div class=\"card scroll\"><table class=\"rep\"><thead><tr><th>Staff</th><th>${x('Hadir','Days')}</th><th>${x('Jam','Hours')}</th><th>${x('Lewat','Late')}</th><th>${x('Tiada keluar','No clock-out')}</th><th>AL</th><th>EL</th><th>MC</th><th>H</th><th>${x('Lain','Other')}</th><th>UL</th></tr></thead><tbody>${rows.map(v=>`<tr><td><b>${esc(tc(v.r.name))}</b><div class=\"mu\">${esc(v.r.code)}</div></td><td>${v.r.days}</td><td>${esc(hrs(v.r.ms))}</td><td>${v.r.lates}${v.r.lateMin?' ('+v.r.lateMin+'m)':''}</td><td${v.r.missing?' class=\"warn\"':''}>${v.r.missing}</td><td>${nf(v.al)}</td><td>${nf(v.el)}</td><td>${nf(v.mc)}</td><td>${nf(v.hosp)}</td><td>${nf(v.other)}</td><td>${nf(v.ul)}</td></tr>`).join('')}</tbody></table></div><p class=\"mu\">${x('Cuti dikira dalam hari bekerja bagi bulan ini (hanya yang diluluskan). \"Tiada keluar\" = hari staff lupa clock out.','Leave is counted in working days within this month (approved only). \"No clock-out\" = days the staff member forgot to clock out.')}</p>`:`<div class=\"card\"><p class=\"empty\">${x('Tiada data untuk bulan ini.','No data for this month.')}</p></div>`}`;\n}\nfunction repCsv(){\n  const q=v=>{let t=String(v??'');if(/^[=+\\-@]/.test(t))t=\"'\"+t;return '\"'+t.replace(/\"/g,'\"\"')+'\"'};\n  const rows=[['Kod','Nama','Hari hadir','Jam','Kali lewat','Minit lewat','Tiada clock out','AL','EL','MC','Hospital','Lain-lain','Tanpa gaji']];\n  for(const v of repRows())rows.push([v.r.code,tc(v.r.name),v.r.days,(v.r.ms/36e5).toFixed(2),v.r.lates,v.r.lateMin,v.r.missing,v.al,v.el,v.mc,v.hosp,v.other,v.ul]);\n  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\\r\\n')],{type:'text/csv;charset=utf-8'}));a.download='laporan-staff-'+REP.month+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);\n}\n\n/* ---------- menu ---------- */\nfunction menu(){\n  const it=(v,i,l)=>`<a class=\"mi\" href=\"#${v}\" ${S.view===v?'aria-current=\"page\"':''}>${ic(i)}${l}</a>`;\n  const me=S.staff.find(s=>s.id===S.me);\n  openSheet(`<div class=\"sh\"><h2>Menu</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n${it('home','home',x('Utama','Home'))}\n${S.me?`<p class=\"mg\">${x('Cuti saya','My leave')}</p>${it('apply','plus',x('Mohon cuti','Apply for leave'))}${it('requests','list',x('Permohonan saya','My requests'))}${it('documents','doc',x('Dokumen saya','My documents'))}`:''}\n<p class=\"mg\">${x('Pasukan','Team')}</p>${it('calendar','cal',x('Kalendar pasukan','Team calendar'))}\n${S.admin?`<p class=\"mg\">${x('Pengurus','Manager')}</p>${it('approvals','shd',x('Kelulusan','Approvals'))}${it('attendance','clock','Attendance')}${it('roster','cal','Roster')}${it('report','chart',x('Laporan bulanan','Monthly report'))}${it('balances','list','Leave balances')}${it('payroll','pay','Payslips')}${it('sdocs','doc','Staff documents')}${it('log','shd','Activity log')}<p class=\"mg\">Settings</p>${it('people','ppl','Staff & PINs')}${it('staff','ppl',x('Cuti staff','Staff leave'))}${it('settings','set',x('Tetapan cuti','Leave settings'))}${it('wifi','wifi','Clinic Wi-Fi')}${it('csettings','key','Clinic settings')}`:''}\n<p class=\"mg\">${x('Saya','You')}</p>${S.me?it('payslips','pay',x('Slip gaji saya','My payslips'))+it('me','user',x('Profil & PIN','Profile & PIN')):''}${it('prefs','set',x('Tetapan app','App settings'))}${isStandalone()?'':`<button class=\"mi\" data-act=\"install\">${ic('phone')}${x('Pasang di telefon','Install on your phone')}</button>`}${it('privacy','shd',x('Data & privasi anda','Your data & privacy'))}${it('help','help',x('Bantuan','Help'))}\n<div class=\"foot\"><b>${esc(S.me?nm(S.me):x('Pengurus klinik','Clinic manager'))}</b><div class=\"mu\">${esc(me?(me.role||'Staff')+' · '+(me.code||S.code||''):'Admin')}</div>${S.me?`<button class=\"btn block\" data-act=\"logout\">${ic('out',18)}${x('Log keluar','Log out')}</button>`:`<button class=\"btn block\" data-act=\"showlogin\">${x('Log masuk staff','Staff log in')}</button>`}${S.admin?`<button class=\"btn block mt8\" data-act=\"mlogout\">${ic('out',18)}Log out of manager</button>`:''}</div>`,true);\n}\n\n/* ---------- install ---------- */\nconst isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;\nconst isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);\naddEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;if(S.view==='home')draw()});\naddEventListener('appinstalled',()=>{INSTALL=null;flash(x('App dipasang.','App installed.'));draw()});\nfunction doInstall(){\n  if(INSTALL){INSTALL.prompt();INSTALL.userChoice.finally(()=>{INSTALL=null;draw()});return}\n  openSheet(`<div class=\"sh\"><h2>${x('Pasang di telefon','Install on your phone')}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div>\n${isIOS()?`<ol class=\"mu\"><li>${x('Buka halaman ini dalam <b>Safari</b>.','Open this page in <b>Safari</b>.')}</li><li>${x('Tekan butang <b>Kongsi</b> (kotak dengan anak panah ke atas).','Tap the <b>Share</b> button (square with an up arrow).')}</li><li>${x('Pilih <b>Tambah ke Skrin Utama</b>, kemudian <b>Tambah</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.')}</li></ol>`:`<ol class=\"mu\"><li>${x('Buka halaman ini dalam <b>Chrome</b>.','Open this page in <b>Chrome</b>.')}</li><li>${x('Tekan menu <b>⋮</b> di atas kanan.','Tap the <b>⋮</b> menu at the top right.')}</li><li>${x('Pilih <b>Pasang app</b> atau <b>Tambah ke skrin Utama</b>.','Choose <b>Install app</b> or <b>Add to Home screen</b>.')}</li></ol>`}`);\n}\nif('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));\n\n/* ---------- attendance (clock in/out) ---------- */\nfunction deviceId(){let n=null;try{n=localStorage.getItem('sa_device')}catch(e){}if(!n){n=Array.from(crypto.getRandomValues(new Uint8Array(16)),o=>o.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sa_device',n)}catch(e){}}return n}\nfunction geo(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no({code:0});navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:2e4,maximumAge:0})})}\nconst geoErr=e=>e&&e.code===1?x('Akses lokasi ditolak. Buka tetapan pelayar → Lokasi → Benarkan untuk staff.klinikalbaghdadi.com, kemudian cuba lagi.','Location access was denied. Open browser settings → Location → Allow for staff.klinikalbaghdadi.com, then try again.'):e&&e.code===3?x('Lokasi ambil masa terlalu lama. Pastikan GPS hidup dan cuba lagi.','Getting your location took too long. Make sure GPS is on and try again.'):x('Tidak dapat lokasi. Pastikan GPS/Location hidup.',\"Couldn't get your location. Make sure GPS/Location is on.\");\nasync function loadAtt(){const a=await call('/api/me').catch(()=>null);if(a&&!a.error){S.att=a;SKEW=a.now-Date.now();if(S.view==='home')draw()}}\nlet KCODE='';\ndocument.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.kc){KCODE=e.target.value.replace(/\\D/g,'').slice(0,6);if(e.target.value!==KCODE)e.target.value=KCODE}});\nasync function punch(confirmed){\n  const a=S.att;if(!a||PUNCH.busy)return;\n  const type=a.status==='in'?'out':'in';\n  if(!confirmed&&!(PUNCH.arm&&Date.now()-PUNCH.arm<4e3)){PUNCH.arm=Date.now();PUNCH.msg='';draw(1);setTimeout(()=>{if(PUNCH.arm&&Date.now()-PUNCH.arm>=4e3){PUNCH.arm=0;draw()}},4100);return}\n  PUNCH={busy:true,arm:0,msg:'',ok:false};draw(1);\n  try{\n    let c=null;if(a.geofence){try{c=(await geo()).coords}catch(e){throw{geo:geoErr(e)}}}\n    const usedCode=!a.onsite&&KCODE.length===6?KCODE:'';const r=await call('/api/punch',{type,lat:c?c.latitude:null,lng:c?c.longitude:null,acc:c?c.accuracy:null,device:deviceId(),code:usedCode});KCODE='';\n    if(r.error){PUNCH={busy:false,arm:0,msg:r.error,ok:false}}\n    else{buzz(60);PUNCH={busy:false,arm:0,ok:!(r.flags||[]).length,msg:(type==='in'?x('Clock in berjaya pada ','Clocked in at '):x('Clock out berjaya pada ','Clocked out at '))+hm(r.ts)+'.'+((r.flags||[]).length?x(' Ia ditanda untuk disemak pengurus: ',' It was flagged for your manager to check: ')+r.flags.map(f=>(LANG==='ms'?{wifi:'bukan di Wi-Fi klinik',shared:'telefon ini digunakan staff lain hari ini',phone:'ini bukan telefon biasa anda'}:{wifi:'not on the clinic Wi-Fi',shared:'this phone was used by another staff member today',phone:'this is not your usual phone'})[f]||f).join('; ')+'.':'')};if(r.on_leave)PUNCH.msg+=x(' Anda bercuti (diluluskan) hari ini. Pengurus sudah dimaklumkan, jadi hari itu boleh dikembalikan.',' You are on approved leave today. Your manager has been told, so the day can be given back.');if(r.via==='code')PUNCH.msg+=x(' Disahkan dengan kod kaunter.',' Checked with the reception code.');else if(usedCode&&(r.flags||[]).includes('wifi'))PUNCH.msg+=x(' Kod kaunter tidak sepadan. Ia bertukar setiap 30 saat, jadi guna kod yang ada di skrin sekarang.',\" The reception code didn't match. It changes every 30 seconds, so use the one on screen now.\")}\n  }catch(e){PUNCH={busy:false,arm:0,ok:false,msg:e&&e.geo?e.geo:x('Gagal menghantar. Semak internet dan cuba lagi.',\"Couldn't send. Check your connection and try again.\")}}\n  await loadAtt();draw(1);\n}\n\n\n/* ---------- swipe ---------- */\nlet SLIDE='';\nconst SL=()=>{const v=SLIDE;return v?' sl-'+v:''};\nfunction calNav(n){const dt=pd(C.cur);if(C.view==='year')dt.setFullYear(dt.getFullYear()+n);else if(C.view==='week')dt.setDate(dt.getDate()+7*n);else dt.setMonth(dt.getMonth()+n);C.cur=ymd(dt);if(C.view==='week')C.sel=C.cur;SLIDE=n>0?'r':'l';draw(1);SLIDE=''}\nfunction pickNav(n){const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');const dt=pd(m);dt.setMonth(dt.getMonth()+n);W.m=ymd(dt);SLIDE=n>0?'r':'l';draw(1);SLIDE=''}\nlet SW=null;\ndocument.addEventListener('touchstart',e=>{const z=e.target.closest('[data-swipe]');if(!z||e.touches.length!==1){SW=null;return}const t=e.touches[0];SW={k:z.dataset.swipe,x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});\ndocument.addEventListener('touchend',e=>{if(!SW)return;const t=e.changedTouches[0],dx=t.clientX-SW.x,dy=t.clientY-SW.y,k=SW.k;SW=null;\n  if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;\n  const n=dx<0?1:-1;if(k==='cal')calNav(n);else if(k==='pick')pickNav(n);\n  buzz(8)},{passive:true});\n\n/* ---------- slide to clock ---------- */\nconst DRAG={on:false,end:0};\ndocument.addEventListener('pointerdown',e=>{\n  const k=e.target.closest('.knob');if(!k||k.disabled)return;\n  const sl=$('slide');if(!sl)return;\n  const r=sl.getBoundingClientRect(),kr=k.getBoundingClientRect(),max=r.width-kr.width-8;\n  DRAG.on=true;DRAG.x0=e.clientX;DRAG.max=max;DRAG.dx=0;DRAG.moved=false;k.setPointerCapture(e.pointerId);sl.classList.add('drag');\n  const mv=ev=>{DRAG.dx=Math.max(0,Math.min(max,ev.clientX-DRAG.x0));if(DRAG.dx>6)DRAG.moved=true;k.style.transform=`translateX(${DRAG.dx}px)`;sl.style.setProperty('--p',(DRAG.dx/max).toFixed(3))};\n  const up=()=>{k.removeEventListener('pointermove',mv);k.removeEventListener('pointerup',up);k.removeEventListener('pointercancel',up);sl.classList.remove('drag');DRAG.on=false;\n    if(DRAG.moved)DRAG.end=Date.now();\n    if(DRAG.dx>=max*.85){k.style.transform=`translateX(${max}px)`;buzz(20);punch(true)}\n    else{k.style.transform='';sl.style.setProperty('--p',0)}};\n  k.addEventListener('pointermove',mv);k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);\n});\n/* ---------- app settings (theme, text size, language, vibration, notifications) ---------- */\n// Theme, text size and vibration belong to this phone. Language is kept on the phone and, for staff,\n// on the server too, so notifications arrive in it. Notification choices are kept on the server.\nconst PREF={get:k=>lsGet('sa_'+k),set:(k,v)=>lsSet('sa_'+k,v)};\nlet PRS={d:null,busy:false};\nconst buzz=ms=>{if(PREF.get('buzz')!=='off'&&navigator.vibrate)navigator.vibrate(ms)};\nfunction applyLook(){\n  const r=document.documentElement,t=PREF.get('theme'),z=PREF.get('size');\n  if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme;\n  if(z==='l'||z==='xl')r.dataset.size=z;else delete r.dataset.size;\n  const m=document.querySelector('meta[name=theme-color]');\n  if(m)requestAnimationFrame(()=>{const c=getComputedStyle(document.body).backgroundColor;if(c)m.content=c});\n}\napplyLook();\ntry{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!PREF.get('theme')||PREF.get('theme')==='auto')applyLook()})}catch(e){}\nasync function loadPrefs(){if(PRS.busy||!S.me)return;PRS.busy=true;const r=await call('/api/prefs').catch(()=>null);PRS.busy=false;PRS.d=r&&!r.error?r:{lang:LANG,mute:[]};\n  // a phone that never chose keeps what the server knows, so a new phone picks up the language they chose before\n  if(!PREF.get('lang')&&PRS.d.lang!==LANG){setLang(PRS.d.lang,true);return}\n  if(S.view==='prefs')draw(1)}\nfunction setLang(l,quiet){\n  LANG=l==='ms'?'ms':'en';PREF.set('lang',LANG);PV.lang=LANG;\n  if(S.me&&!quiet)call('/api/prefs',{lang:LANG}).then(v=>{if(!v.error)PRS.d=v});\n  chrome();draw(1);\n}\nconst segP=(name,cur,opts)=>`<div class=\"seg m0 n${opts.length}\" role=\"radiogroup\" aria-label=\"${esc(name)}\">${opts.map(([v,l])=>`<button type=\"button\" role=\"radio\" data-act=\"prefset\" data-k=\"${name}\" data-v=\"${v}\" aria-checked=\"${cur===v}\" aria-pressed=\"${cur===v}\">${l}</button>`).join('')}</div>`;\nconst swP=(k,on,title,sub)=>`<label class=\"swr\"><span><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span><input type=\"checkbox\" role=\"switch\" data-pref=\"${k}\" ${on?'checked':''}></label>`;\nfunction vPrefs(){\n  const th=PREF.get('theme')||'auto',sz=PREF.get('size')||'m';\n  let h=`<h1 class=\"h1\">${x('Tetapan app','App settings')}</h1><p class=\"sub\">${x('Tema, saiz teks dan getaran hanya untuk telefon ini.','Theme, text size and vibration are for this phone only.')}</p>`;\n  h+=`<h2 class=\"h2\">${x('Rupa','Look')}</h2><div class=\"card prf\">\n<p class=\"lbl f\">${x('Tema','Theme')}</p>${segP('theme',th,[['auto',x('Ikut telefon','Automatic')],['light',x('Cerah','Light')],['dark',x('Gelap','Dark')]])}\n<p class=\"hint2\">${x('Ikut telefon bertukar sendiri antara cerah dan gelap mengikut tetapan telefon anda.',\"Automatic switches between light and dark with your phone's setting.\")}</p>\n<p class=\"lbl\">${x('Saiz teks','Text size')}</p>${segP('size',sz,[['m',x('Biasa','Standard')],['l',x('Besar','Large')],['xl',x('Lebih besar','Larger')]])}\n<p class=\"prv\">${x('Beginilah rupa teks dalam app.','This is how text looks in the app.')}</p></div>`;\n  h+=`<h2 class=\"h2\">${x('Bahasa','Language')}</h2><div class=\"card prf\">${segP('lang',LANG,[['en','English'],['ms','Bahasa Melayu']])}\n<p class=\"hint2\">${S.me?x('Notifikasi anda juga akan datang dalam bahasa ini. Slip gaji kekal dalam Bahasa Inggeris.','Your notifications come in this language too. Payslips stay in English.'):x('Skrin pengurus kekal dalam Bahasa Inggeris.','Manager screens stay in English.')}</p></div>`;\n  if(S.me){\n    if(!PRS.d)loadPrefs();\n    const mute=PRS.d?PRS.d.mute:[],on=k=>!mute.includes(k),dis=PRS.d?'':' aria-busy=\"true\"';\n    h+=`<h2 class=\"h2\">${x('Notifikasi','Notifications')}</h2><div class=\"card\">${pushCardBody('staff')}</div>`;\n    h+=`<div class=\"card prf sws\"${dis}>${swP('leave',on('leave'),x('Keputusan cuti','Leave decisions'),x('Diluluskan, tidak diluluskan, dibatalkan, atau hari dikembalikan','Approved, not approved, cancelled, or a day given back'))}${swP('payslip',on('payslip'),x('Slip gaji','Payslips'),x('Bila slip gaji baharu sudah sedia','When a new payslip is ready'))}${swP('shift',on('shift'),x('Perubahan syif','Shift changes'),x('Bila pengurus menukar syif anda dalam dua minggu akan datang','When your manager changes a shift in the next two weeks'))}\n<p class=\"hint2\">${x('Notis klinik tutup dan peringatan clock out pada 10:30 malam sentiasa dihantar.','Clinic closures and the 10:30pm clock-out reminder always come through.')}</p></div>`;\n  }\n  h+=`<h2 class=\"h2\">${x('Clock in','Clocking in')}</h2><div class=\"card prf sws\">${swP('buzz',PREF.get('buzz')!=='off',x('Getar','Vibrate'),x('Telefon bergetar sedikit bila clock in atau clock out berjaya','A short buzz when a clock-in or clock-out goes through'))}</div>`;\n  h+=`<p class=\"mu center mt16\">${x('Versi','Version')} ${esc((document.querySelector('meta[name=app-version]')||{}).content||'')}</p>`;\n  return h;\n}\ndocument.addEventListener('click',e=>{\n  const b=e.target.closest('[data-act=prefset]');if(!b)return;\n  const k=b.dataset.k,v=b.dataset.v;\n  if(k==='lang'){if(v!==LANG)setLang(v);flash(v==='ms'?'Bahasa ditukar ke Bahasa Melayu.':'Language changed to English.');return}\n  PREF.set(k,v);applyLook();draw(1);\n});\ndocument.addEventListener('change',e=>{\n  const k=e.target.dataset&&e.target.dataset.pref;if(!k)return;\n  if(k==='buzz'){PREF.set('buzz',e.target.checked?'on':'off');if(e.target.checked)buzz(30);return}\n  if(!PRS.d)return;\n  const mute=new Set(PRS.d.mute);e.target.checked?mute.delete(k):mute.add(k);\n  const prev=PRS.d.mute;PRS.d.mute=[...mute].sort();\n  call('/api/prefs',{mute:PRS.d.mute}).then(v=>{if(v.error){PRS.d.mute=prev;flash(v.error);draw(1);return}PRS.d=v;flash(x('Disimpan.','Saved.'))}).catch(()=>{PRS.d.mute=prev;flash(x('Tiada sambungan. Cuba lagi.','No connection. Try again.'));draw(1)});\n});\n/* ---------- shell ---------- */\nconst VIEWS={privacy:vPrivacy,home:vHome,requests:vRequests,apply:vApply,urgent:vUrgent,calendar:vCalendar,documents:vDocs,me:vMe,help:vHelp,approvals:vApprovals,staff:vStaff,settings:vSettings,report:vReport,wifi:vWifi,roster:vRoster,payprep:vPayPrep,attendance:vAtt,people:vPeople,csettings:vClinicSet,balances:vBalances,payslips:vPayslips,payroll:vPayroll,sdocs:vStaffDocs,log:vLog,prefs:vPrefs};\nfunction openSheet(html,full){$('sp').innerHTML=html;$('sheet').classList.toggle('full',!!full);$('sheet').classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const b=$('sp').querySelector('.x');if(b)b.focus()},30)}\nfunction closeSheet(){$('sheet').classList.remove('on');document.body.classList.remove('lock')}\nlet held=false;\nfunction draw(force){\n  if(!S.loaded)return;\n  const a=document.activeElement;\n  if(!force&&a&&$('view').contains(a)&&a.matches('input,textarea,select')){held=true;return}\n  held=false;\n  $('view').innerHTML=(VIEWS[S.view]||vHome)();\n  $('view').querySelectorAll('[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});\n  $('view').querySelectorAll('[data-l]').forEach(e=>{e.style.left=e.dataset.l+'%'});\n  document.querySelectorAll('.nav [data-n]').forEach(n=>n.dataset.n===S.view?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));\n  const p=S.admin?pendList().length:0;$('bb').hidden=!p;$('bb').textContent=p;\n}\nfunction route(){\n  let v=location.hash.slice(1)||'home';if(!VIEWS[v])v='home';\n  if(v!==S.view){if(v==='apply'&&W.step===4)W.step=1;if(v==='settings'){HOL=null;PK=null}window.scrollTo(0,0)}\n  S.view=v;closeSheet();draw(true);\n}\ndocument.addEventListener('focusout',()=>setTimeout(()=>{if(held){const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea,select')))draw()}},0));\nfunction flash(t){const el=$('toast');if(!el)return;el.textContent=t||'';el.classList.toggle('on',!!t);clearTimeout(flash.t);if(t)flash.t=setTimeout(()=>el.classList.remove('on'),3500)}\nfunction chrome(){\n  document.documentElement.lang=LANG;\n  $('brandSub').textContent=S.admin&&!S.me?x('Pengurus','Manager'):'Staff';document.querySelector('.lgb small').textContent=x('App staff','Staff app');\n  $('n1').textContent=x('Utama','Home');$('n2').textContent=x('Permohonan','Requests');$('n3').textContent=x('Mohon','Apply');$('n5').textContent='Menu';$('bell').setAttribute('aria-label',x('Notifikasi','Notifications'));$('n4').textContent=x('Kalendar','Calendar');\n  $('lgT').textContent=x('Log masuk staff','Staff log in');$('lgS').textContent=x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');$('lgC').textContent=x('Kod staff','Staff code');$('lgB').textContent=x('Log masuk','Log in');\n  $('lgM').innerHTML=x('Pengurus klinik? <button class=\"lnk\" type=\"button\" id=\"mgrT\">Log masuk sebagai pengurus</button>','Clinic manager? <button class=\"lnk\" type=\"button\" id=\"mgrT\">Log in as manager</button>');$('mgrT').onclick=()=>mgrMode(true);$('lgFt').textContent=x('Sambungan anda ke klinik disulitkan.','Your connection to the clinic is encrypted.');\n}\n\nfunction showLogin(){closeSheet();$('view').hidden=true;$('nav').hidden=true;$('login').hidden=false;mgrMode(/^\\/admin/.test(location.pathname)&&!MGRT);setTimeout(()=>{const f=$(MGRON?'mpw':'code');if(f)f.focus()},50)}\nlet MGRON=false,MGRT=false;\nfunction mgrMode(on){\n  MGRON=on;let f=$('mgrForm');\n  if(!f){f=document.createElement('form');f.id='mgrForm';f.hidden=true;f.innerHTML='<input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden><label class=\"lbl\" for=\"mpw\">Manager password</label><input class=\"fi\" id=\"mpw\" type=\"password\" autocomplete=\"current-password\" required minlength=\"10\"><button class=\"btn p block\" type=\"submit\">Log in as manager</button><p class=\"msg\" id=\"mpwMsg\" role=\"alert\"></p><p class=\"mu center\"><a class=\"lnk\" href=\"/admin/reset\">Forgot password?</a> · <button class=\"lnk\" type=\"button\" id=\"mgrBack\">Staff log in</button></p>';$('loginForm').after(f);\n    $('mgrBack').onclick=()=>{MGRT=true;mgrMode(false)};\n    f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('button[type=submit]');b.disabled=true;$('mpwMsg').textContent='';call('/api/admin/login',{password:$('mpw').value}).then(v=>{if(v.error){$('mpwMsg').textContent=v.error;return}$('mpw').value='';if(/^\\/admin/.test(location.pathname))history.replaceState(null,'','/#home');load(true)}).catch(()=>{$('mpwMsg').textContent='No connection. Try again.'}).then(()=>{b.disabled=false})});}\n  f.hidden=!on;$('loginForm').hidden=on;$('lgM').hidden=on;$('lgT').textContent=on?'Manager log in':x('Log masuk staff','Staff log in');$('lgS').textContent=on?'For the clinic manager only.':x('Guna kod staff dan PIN anda. Satu log masuk untuk kehadiran dan cuti.','Use your staff code and PIN. One log-in for attendance and leave.');\n  if(on)setTimeout(()=>$('mpw').focus(),30);\n}\nasync function load(force){\n  TODAY=ymd(myNow());YEAR=+TODAY.slice(0,4);\n  const [st,ad]=await Promise.all([api('state').catch(()=>({_status:0})),adm('state').catch(()=>({_status:0}))]);\n  if(st._status===0&&ad._status===0){flash(x('Tiada sambungan internet.','No internet connection.'));return}\n  S.admin=ad._status===200&&!ad.error;\n  if(st._status===200&&!st.error){S.me=st.me.id;S.code=st.me.code;S.cfg=st.cfg;S.profile=st.profile;S.phw=st.phw||[];S.myReq=st.mine;S.docs=st.docs;S.team=st.team;S.staff=st.staff}\n  else{S.me=null;S.myReq=[];S.docs=[];S.team=[];S.att=null}\n  if(S.admin){S.staff=ad.staff;S.cfg=ad.cfg;S.all=ad.reqs;S.profiles=ad.profiles;S.phwAll=ad.phw||{};S.adocs=ad.docs;if(S.me)S.profile=S.profiles[S.me]||S.profile;\n    loadSec();loadStale();loadBk();call('/api/admin/today?day='+WDAY()).then(t=>{if(t&&t.rows){const k={in:0,out:0,absent:0,late:0};for(const r of t.rows){k[r.status]=(k[r.status]||0)+1;if(r.late>0)k.late++}S.today=k;if(S.view==='home')draw()}}).catch(()=>{})}\n  else{S.all=[];S.profiles={};S.adocs=[]}\n  if(!S.me&&!S.admin){S.loaded=false;showLogin();return}\n  $('login').hidden=true;$('view').hidden=false;$('nav').hidden=false;\n  S.loaded=true;chrome();\n  if(S.me){loadAtt();if(!PRS.d)loadPrefs()}else PRS.d=null;\n  draw(force);\n}\n\ndocument.addEventListener('click',e=>{\n  const b=e.target.closest('[data-act]');if(!b)return;\n  const a=b.dataset.act,d=b.dataset;\n  switch(a){\n    case 'menu':menu();break;\n    case 'close':closeSheet();break;\n    case 'showlogin':showLogin();break;\n    case 'install':closeSheet();doInstall();break;\n    case 'noinstall':try{localStorage.setItem('noInstall','1')}catch(err){}draw(1);break;\n    case 'punch':if(Date.now()-DRAG.end>400)punch(false);break;\n    case 'logout':call('/api/logout',{}).then(()=>{S.me=null;S.att=null;closeSheet();location.hash='#home';load(true)});break;\n    case 'filter':filterSheet();break;\n    case 'fshow':F={sort:$('fs').value,types:[...document.querySelectorAll('[name=ft]:checked')].map(v=>v.value),sts:[...document.querySelectorAll('[name=fst]:checked')].map(v=>v.value),year:$('fy').value};closeSheet();draw(1);break;\n    case 'freset':F={sort:'new',types:[],sts:[],year:''};closeSheet();draw(1);break;\n    case 'req':reqSheet(d.id);break;\n    case 'rcancel':b.disabled=true;api('cancel',{id:d.id}).then(v=>{if(v.error){$('rmsg').textContent=v.error;b.disabled=false;return}closeSheet();flash(x('Selesai.','Done.'));load(true)});break;\n    case 'wtype':if(W.type!==d.k){const wasCal=W.type&&T[W.type].cnt==='cal';W.type=d.k;W.dates=wasCal?[]:T[d.k].cnt==='cal'?W.dates.slice(0,1):W.dates.filter(isWork);W._end=false;W.half=''}draw(1);break;\n    case 'wnext':W.msg='';W.step=Math.min(3,W.step+1);if(W.step===2&&T[W.type].cnt==='cal'&&W.dates.length===1){const s=W.dates[0];W.dates=[];wDay(s)}draw(1);window.scrollTo(0,0);break;\n    case 'wstep':W.msg='';W.step=+d.s;draw(1);break;\n    case 'wclose':W=blankW();FILES=[];location.hash='#home';break;\n    case 'wnew':W=blankW();draw(1);break;\n    case 'wm':pickNav(+d.d);break;\n    case 'wday':wDay(d.d);draw(1);break;\n    case 'whalf':W.half=d.v;draw(1);break;\n    case 'wrmf':FILES.splice(+d.i,1);draw(1);break;\n    case 'wsend':wSend(b);break;\n    case 'utype':W.utype=d.k;W.umsg='';draw(1);break;\n    case 'usend':uSend(b);break;\n    case 'copts':cOpts();break;\n    case 'cview':C.view=d.v;C.cur=d.v==='year'?C.sel.slice(0,4)+'-01-01':d.v==='week'?add(C.sel,-((pd(C.sel).getDay()+6)%7)):C.sel.slice(0,8)+'01';closeSheet();draw(1);break;\n    case 'cwho':C.who=d.v;closeSheet();draw(1);break;\n    case 'cnav':calNav(+d.d);break;\n    case 'ctoday':C.sel=TODAY;C.cur=C.view==='year'?TODAY.slice(0,4)+'-01-01':C.view==='week'?add(TODAY,-((pd(TODAY).getDay()+6)%7)):TODAY.slice(0,8)+'01';draw(1);break;\n    case 'cday':C.sel=d.d;draw(1);break;\n    case 'cmonth':C.view='month';C.cur=d.d;C.sel=d.d.slice(0,7)===TODAY.slice(0,7)?TODAY:d.d;draw(1);break;\n    case 'capply':W=blankW();W.dates=[d.d];W.m=d.d.slice(0,8)+'01';FILES=[];location.hash='#apply';break;\n    case 'dec':{const r=PEND[+d.i];const n=$('note'+d.i);if(r)decide(r,d.v,n?n.value:'',b);break}\n    case 'undo':{const r=HIST[+d.i];if(r)decide(r,'undo','',b);break}\n    case 'ssave':sSave(+d.id,b);break;\n    case 'sreview':b.disabled=true;call('/api/admin/sec/review',{id:+d.id}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Marked as checked.');loadSec()});break;\n    case 'strust':b.disabled=true;call('/api/admin/sec/trust',{punch_id:+d.id,label:'Clinic Wi-Fi'}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('Saved as clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break;\n    case 'shere':{const l=$('w_label');b.disabled=true;call('/api/admin/sec/trust',{here:1,label:l?l.value:''}).then(v=>{if(v.error){flash(v.error);b.disabled=false;return}flash('This network is now clinic Wi-Fi.');loadSec();if(S.me)loadAtt()});break}\n    case 'suntrust':if(b.dataset.armed){call('/api/admin/sec/untrust',{id:+d.id}).then(v=>{if(v.error)return flash(v.error);flash('Removed.');loadSec();if(S.me)loadAtt()})}else{b.dataset.armed='1';b.textContent='Tap again to remove';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Remove'}},4e3)}break;\n    case 'setsave':setSave();break;\n    case 'repcsv':repCsv();break;\n    case 'hadd':{const dt=$('h_d').value;if(!okd(dt))return;HOL=HOL.filter(h=>h.date!==dt);HOL.push({date:dt,name:$('h_n').value.trim().slice(0,60)||x('Cuti umum','Public holiday')});HOL.sort((p,q)=>p.date.localeCompare(q.date));draw(1);break}\n    case 'hdel':HOL.splice(+d.i,1);draw(1);break;\n    case 'padd':{const a=$('pk_s').value,b=$('pk_e').value||a;if(!okd(a)||!okd(b)||b<a)return flash('Choose a start and end date.');PK.push({start:a,end:b,name:$('pk_n').value.trim().slice(0,60)||'Peak period'});PK.sort((p,q)=>p.start.localeCompare(q.start));draw(1);break}\n    case 'pdel':PK.splice(+d.i,1);draw(1);break;\n    case 'byear':BY=+d.v;draw(1);break;\n    case 'brec':{const id=+d.id;BOPEN.has(id)?BOPEN.delete(id):BOPEN.add(id);draw(1);break}\n    case 'bcsv':balCsv();break;\n    case 'logcsv':logCsv();break;\n    case 'pushon':pushOn();break;\n    case 'pushoff':pushOff();break;\n    case 'pushno':lsSet('pushAsk','later');draw(1);break;\n    case 'pushtest':b.disabled=true;call('/api/push/test',{role:d.r}).then(v=>{b.disabled=false;flash(v.error||x('Ujian dihantar. Ia patut muncul dalam beberapa saat.','Test sent. It should appear in a few seconds.'))});break;\n    case 'mlogout':call('/api/admin/logout',{}).then(()=>{closeSheet();S.admin=false;location.hash='#home';load(true)});break;\n    case 'meall':if(b.dataset.armed){call('/api/logout-all',{}).then(v=>{if(v.error)return flash(v.error);flash(x('Anda telah log keluar dari semua peranti lain.','Logged out of all your other devices.'));delete b.dataset.armed;b.textContent=x('Log keluar semua peranti lain','Log out all my other devices')})}else{b.dataset.armed='1';b.textContent=x('Tekan sekali lagi untuk sahkan','Tap again to confirm');setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=x('Log keluar semua peranti lain','Log out all my other devices')}},4e3)}break;\n    case 'aday':AT.day=d.d;AT.today=null;loadAtt2();break;\n    case 'avoid':attVoid(+d.id);break;\n    case 'aman':attManual();break;\n    case 'mofix':attManual({staff:d.s,type:'out',day:d.d,inTs:+d.i,note:'Forgot to clock out'});setTimeout(()=>{const t=$('mpT');if(t)t.focus()},60);break;\n    case 'amansave':attManualSave(b);break;\n    case 'avoidsave':attVoidSave(+d.id,b);break;\n    case 'acsv':{const a=document.createElement('a');a.href='/api/admin/export.csv?from='+encodeURIComponent(AT.from)+'&to='+encodeURIComponent(AT.to);document.body.appendChild(a);a.click();a.remove();break}\n    case 'pnew':peopleForm(null);break;\n    case 'pedit':peopleForm(+d.id);break;\n    case 'psave':peopleSave(b);break;\n    case 'ppin':pinForm(+d.id);break;\n    case 'ppinsave':pinSave(+d.id,b);break;\n    case 'pdev':armed(b,'Tap again to reset',()=>call('/api/admin/staff/'+d.id+'/reset-device',{}).then(v=>{if(v.error)return flash(v.error);flash('Registered phone reset. Their next clock-in registers the new one.');loadPeople()}));break;\n    case 'pout':armed(b,'Tap again to log them out',()=>call('/api/admin/ops/staff-logout',{staff_id:+d.id}).then(v=>{if(v.error)return flash(v.error);flash('Logged out on all their devices.')}));break;\n    case 'cset':csetSave(b);break;\n    case 'chere':csHere();break;\n    case 'cpw':cpwSave(b);break;\n    case 'call':armed(b,'Tap again to log out everywhere',()=>call('/api/admin/ops/logout-all',{}).then(v=>{if(v.error)return flash(v.error);flash('Logged out on all other devices.');CS.dev=null;loadCs()}));break;\n    case 'cdocs':b.disabled=true;call('/api/admin/ops/docs-move',{}).then(v=>{b.disabled=false;flash(v.error||`Moved ${v.moved} document${v.moved===1?'':'s'} to file storage.`);CS.set=null;loadCs()});break;\n    case 'cbak':location.href='/api/admin/ops/backup';break;\n    case 'payopen':payOpen(d.m);break;\n    case 'payback':PAY.slip=null;draw(1);break;\n    case 'repmail':b.disabled=true;call('/api/admin/report/email',{month:REP.month}).then(v=>{b.disabled=false;flash(v.error||'Report for '+monthName(REP.month)+' emailed to '+v.to+'.')}).catch(()=>{b.disabled=false;flash('No connection. Try again.')});break;\n    case 'paydback':PADM.view=null;PADM.all=null;draw(1);break;\n    case 'ppback':location.hash='#payroll';break;\n    case 'pvlang':PV.lang=d.l;draw(1);break;\n    case 'pvack':b.disabled=true;call('/api/privacy/ack',{}).then(v=>{b.disabled=false;if(v.error)return flash(v.error);PV.d.read_at=v.read_at;flash(PV.lang==='ms'?'Terima kasih.':'Thank you.');draw(1)});break;\n    case 'prsave':prSave(b);break;\n    case 'kpair':kioskPairHere(b);break;\n    case 'kreset':armed(b,'Tap again to turn them off',()=>call('/api/admin/sec/kiosk-reset',{}).then(v=>{flash(v.error||'Reception screens turned off. Set one up again to use codes.');loadSec()}));break;\n    case 'strustn':b.disabled=true;call('/api/admin/sec/trust',{net:d.net,label:'Clinic Wi-Fi'}).then(v=>{b.disabled=false;flash(v.error||`Trusted. ${v.cleared} flag${v.cleared===1?'':'s'} cleared.`);loadSec()});break;\n    case 'roweek':RO.from=add(RO.from||TODAY,+d.n);RO.d=null;draw(1);loadRoster();break;\n    case 'roed':roEdit(+d.s,d.d);break;\n    case 'roclose':roCloseSheet();break;\n    case 'lvdrop':armed(b,'Tap again to confirm',()=>call('/api/admin/leave/dropday',{id:d.id,day:d.d}).then(v=>{if(v.error)return flash(v.error);flash(v.cancelled?'Leave cancelled. They worked that day.':'Day taken out of the leave and back in their balance.');loadSec();load(true)}));break;\n    case 'stfix':PP2.month=d.m;PP2.d=null;location.hash='#payprep';break;\n    case 'prfix':{const id=+d.id,v=PP2.d.staff.find(x=>x.staff_id===id),i=PP2.inp[id];i[d.k]=+d.v;const f=$('pi'+id+d.k);if(f)f.value=d.v;if(d.k!=='extra_hours'&&(PP2.rules[v.code]||{}).extra!=='clock'){i.extra_hours=r2h(Math.max(0,(+i.working_days||0)-(+i.unpaid_days||0))*v.hours.extra+(v.rest?v.rest.hours:0));const g=$('pi'+id+'extra_hours');if(g)g.value=i.extra_hours}prRefresh(id);b.closest('.note').remove();break}\n    case 'rcpick':$('rcD').value=d.d;break;\n    case 'rcgo':armed(b,'Tap again to close and tell staff',()=>roClose(b));break;\n    case 'roopen':armed(b,'Tap again to open',()=>call('/api/admin/roster/reopen',{day:d.d}).then(v=>{if(v.error)return flash(v.error);flash('The clinic is open that day. Staff have been told.');RO.d=null;loadRoster();load(true)}));break;\n    case 'roset':roSet(d.m,b);break;\n    case 'ppuse':{const id=+d.id;PP2.inp[id].extra_hours=+d.h;const f=$('pi'+id+'extra_hours');if(f)f.value=d.h;prRefresh(id);break}\n    case 'ppsave':ppSave(b);break;\n    case 'pppub':signSheet(`Publish ${monthName(PP2.month)} payslips`,(p,btn)=>ppPub(btn,p));break;\n    case 'pprules':ppRules(b);break;\n    case 'payall':{const st=PADM.state,cfg=st.cfg||{};b.disabled=true;call('/api/admin/pay/acks').then(ak=>{b.disabled=false;const acks=ak&&ak.acks||{};PADM.all=payShown().slice().sort((a,b)=>a.code.localeCompare(b.code)||a.month.localeCompare(b.month)).map(v=>({month:v.month,data:v.data,cfg,code:v.code,who:(cfg.staff||{})[v.code]||{name:v.name},sig:v.sig_id&&(st.sigs||{})[v.sig_id]?{...st.sigs[v.sig_id],at:v.signed_at}:null,ack:acks[v.staff_id+'|'+v.month]||null}));draw(1);window.scrollTo(0,0)});break}\n    case 'payprint':window.print();break;\n    case 'paysign':{const sl=PAY.slip;if(!sl)break;signSheet(x(`Slip gaji ${monthLoc(sl.month)}. Tandatangan anda dan tarikh hari ini akan dimasukkan dalam kotak Diterima oleh.`,`${monthName(sl.month)} payslip. Your signature and today's date go in the Received by box.`),(p,btn)=>call('/api/pay/sign',{month:sl.month,pin:PAY.pin,...p}).then(v=>{btn.disabled=false;if(v.error||!v.ok){if(v._status===401){closeSheet();PAY.slip=null;PAY.pin='';draw(1);return flash(x('Buka slip gaji sekali lagi dengan PIN anda, kemudian tandatangan.','Open the payslip again with your PIN, then sign.'))}return sigMsg(v.error||x('Tidak dapat dihantar. Cuba lagi.',\"Couldn't send. Try again.\"))}sl.ack={png:p.png,at:v.at};sl.query=null;closeSheet();flash(x('Ditandatangan. Terima kasih.','Signed. Thank you.'));loadPayList();draw(1)}).catch(()=>{btn.disabled=false;sigMsg(x('Tiada sambungan. Cuba lagi.','No connection. Try again.'))}),true);break}\n    case 'payq':openSheet(`<div class=\"sh\"><h2>${x('Ada yang tidak kena?',\"Something's not right?\")}</h2><button class=\"x\" data-act=\"close\" aria-label=\"${x('Tutup','Close')}\">${ic('x')}</button></div><p class=\"mu\">${x('Beritahu pengurus klinik apa yang nampak salah. Mereka akan dimaklumkan, dan anda boleh tandatangan bila ia sudah selesai.','Tell the clinic manager what looks wrong. They will be notified, and you can sign once it’s sorted.')}</p><label class=\"lbl f\" for=\"pqN\">${x('Apa yang tidak kena?','What looks wrong?')}</label><textarea class=\"fi\" id=\"pqN\" maxlength=\"400\" placeholder=\"${x('cth. Jam tambahan sepatutnya 24, bukan 20','e.g. Extra hours should be 24, not 20')}\"></textarea><p class=\"msg\" id=\"pqM\" role=\"status\"></p><div class=\"btns mb0\"><button class=\"btn p\" data-act=\"payqsend\">${x('Hantar kepada pengurus','Send to the manager')}</button></div>`);setTimeout(()=>{const t=$('pqN');if(t)t.focus()},60);break;\n    case 'payqsend':{const sl=PAY.slip,n=$('pqN');if(!sl||!n)break;b.disabled=true;call('/api/pay/query',{month:sl.month,note:n.value}).then(v=>{b.disabled=false;if(v.error)return $('pqM').textContent=v.error;sl.query={note:n.value.trim(),at:Date.now()};closeSheet();flash(x('Dihantar kepada pengurus klinik.','Sent to the clinic manager.'));loadPayList();draw(1)}).catch(()=>{b.disabled=false;$('pqM').textContent=x('Tiada sambungan. Cuba lagi.','No connection. Try again.')});break}\n    case 'payrem':b.disabled=true;call('/api/admin/pay/remind',{staff_id:+d.id,month:d.m}).then(v=>{b.disabled=false;flash(v.error||'Reminder sent.')});break;\n    case 'paypub':{const im=PADM.imp;if(!im||!im.rows)break;const rows=(d.m==='all'?im.rows:im.rows.filter(r=>r.month===d.m)).map(r=>({code:r.code,month:r.month,data:r.data}));signSheet(d.m==='all'?`Publish all ${rows.length} payslips`:`Publish ${monthName(d.m)} payslips`,(p,btn)=>call('/api/admin/pay/import',{rows,...p}).then(v=>{btn.disabled=false;if(v.error||!v.ok)return sigMsg(v.error||\"Couldn't publish. Try again.\");closeSheet();if(p.sig)SIG.cur=undefined;flash(`Published ${v.published} payslip${v.published==1?'':'s'}.`+(v.skipped&&v.skipped.length?' Not matched: '+v.skipped.join(', '):''));PADM.imp=null;loadPayAdmin()}).catch(()=>{btn.disabled=false;sigMsg('No connection. Try again.')}));break}\n    case 'payview':call('/api/admin/pay/slip?staff='+d.id+'&month='+d.m).then(v=>{if(v.error)return flash(v.error);PADM.view={...v,code:d.c};draw(1);window.scrollTo(0,0)});break;\n    case 'paydel':if(b.dataset.armed){call('/api/admin/pay/delete',{staff_id:+d.id,month:d.m}).then(v=>{if(v.error)return flash(v.error);flash('Removed.');loadPayAdmin()})}else{b.dataset.armed='1';b.textContent='Tap again to remove';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent='Remove'}},4e3)}break;\n  }\n});\ndocument.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.w;if(k){W[k]=e.target.value;if(k==='ureason'){const b=document.querySelector('[data-act=usend]');if(b)b.disabled=!(isWork(TODAY)&&W.utype)}}});\ndocument.addEventListener('change',e=>{\n  if(e.target.dataset&&e.target.dataset.at){AT[e.target.dataset.at]=e.target.value;if(okd(AT.from)&&okd(AT.to))loadAtt2();return}\n  if(e.target.dataset&&e.target.dataset.lg){const k=e.target.dataset.lg;LG[k]=e.target.value;if(k==='from'||k==='to'){if(!okd(LG.from)||!okd(LG.to))return;LG.data=null;loadLog()}draw(1);return}\n  if(e.target.dataset&&e.target.dataset.sd){SD[e.target.dataset.sd]=e.target.value;draw(1);return}\n  if(e.target.dataset&&e.target.dataset.pay){PADM[e.target.dataset.pay]=e.target.value;draw(1);return}\n  if(e.target.id==='repM'&&/^\\d{4}-\\d{2}$/.test(e.target.value)){REP.month=e.target.value;REP.data=null;e.target.blur();draw(1);return}\n  const f=e.target.dataset&&e.target.dataset.file;if(!f||!e.target.files.length)return;\n  const list=[...e.target.files];\n  if(f==='w'){FILES.push(...list);draw(1)}\n  else if(f==='pay'){payFile(list[0]);e.target.value=''}\n  else{const m=$('rmsg'),id=e.target.dataset.id;m.textContent=x('Memuat naik…','Uploading…');upload(id,list).then(async bad=>{await load(true);reqSheet(id);const m2=$('rmsg');if(m2)m2.textContent=bad.join('; ')})}\n});\ndocument.addEventListener('submit',e=>{\n  if(e.target.id==='payPinF'){e.preventDefault();payUnlock();return}\n  if(e.target.id!=='pinForm')return;e.preventDefault();\n  const m=$('pinMsg'),cur=$('pinCur').value,pin=$('pinNew').value;m.className='msg';\n  if(!/^\\d{4,8}$/.test(pin)){m.textContent=x('PIN baharu mesti 4–8 digit.','The new PIN must be 4–8 digits.');return}\n  call('/api/pin',{current:cur,pin}).then(v=>{if(v.error){m.textContent=v.error;return}$('pinCur').value=$('pinNew').value='';m.className='okmsg';m.textContent=x('PIN ditukar.','PIN changed.')}).catch(()=>{m.textContent=x('Tiada sambungan.','No connection.')});\n});\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});\n$('bell').addEventListener('click',()=>{location.hash=S.admin?'#approvals':'#requests'});\nfunction otpMode(on,mail){\n  let w=$('otpW');\n  if(!w){w=document.createElement('div');w.id='otpW';w.hidden=true;w.innerHTML='<p class=\"note mt12\" id=\"otpT\"></p><label class=\"lbl\" for=\"otp\">'+x('Kod dari e-mel anda','Code from your email')+'</label><input class=\"fi\" id=\"otp\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" pattern=\"[0-9]{6}\"><button class=\"lnk mt8\" type=\"button\" id=\"otpBack\">'+x('Guna kod staff lain','Use a different staff code')+'</button>';$('lgB').before(w);$('otpBack').addEventListener('click',()=>otpMode(false))}\n  w.hidden=!on;$('code').closest('form').querySelectorAll('#code,#pin,[for=code],[for=pin],#lgC').forEach(el=>el.hidden=on);\n  $('code').required=!on;$('pin').required=!on;$('otp').required=on;\n  if(on){$('otpT').textContent=x('Kami telah e-melkan kod 6 digit ke '+(mail||'e-mel anda')+'. Ia sah selama 10 minit. Anda kekal log masuk di telefon ini sehingga anda log keluar.','We emailed a 6-digit code to '+(mail||'your email')+'. It works for 10 minutes. You stay logged in on this phone until you log out.');$('otp').value='';$('lgB').textContent=x('Sahkan dan log masuk','Verify and log in');setTimeout(()=>$('otp').focus(),50)}\n  else{$('lgB').textContent=x('Log masuk','Log in')}\n}\n$('loginForm').addEventListener('submit',e=>{\n  e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;$('loginMsg').textContent='';\n  const otp=$('otp');\n  const req=otp&&!$('otpW').hidden?call('/api/login-code',{code:otp.value}):call('/api/login',{code:$('code').value,pin:$('pin').value});\n  req.then(v=>{if(v.error){$('loginMsg').textContent=v.error;if(otp&&!$('otpW').hidden&&/expired|again for a new/.test(v.error))otpMode(false);return}\n    if(v.step==='code'){otpMode(true,v.mail);return}\n    $('pin').value='';otpMode(false);load(true)}).catch(()=>{$('loginMsg').textContent=x('Tiada sambungan. Cuba lagi.','No connection. Try again.')}).then(()=>{b.disabled=false});\n});\naddEventListener('hashchange',route);\ndocument.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.loaded)load()});\nsetInterval(()=>{if(!document.hidden&&S.loaded)load()},90000);\nlet LASTMIN='';setInterval(()=>{const t=clockText(),c=$('clk'),k=$('clks');if(c)c.textContent=t.slice(0,5);if(k)k.textContent=t.slice(5);const m=t.slice(0,5);if(m!==LASTMIN){const first=!LASTMIN;LASTMIN=m;if(!first&&S.view==='home'&&!DRAG.on)draw()}},1000);\n(function ver(){const t=document.querySelector('meta[name=app-version]'),v=t&&t.content;if(!v)return;let c=0;const o=()=>{if(document.hidden||Date.now()-c<6e4)return;c=Date.now();fetch('/api/version',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.v&&j.v!==v&&!$('sheet').classList.contains('on')&&S.view!=='apply')location.reload()}).catch(()=>{})};document.addEventListener('visibilitychange',o);setInterval(o,3e5)})();\nif(location.pathname==='/kiosk')kioskBoot();\nelse{\nchrome();\nS.view=(location.hash.slice(1)||'home');\nload(true).then(route);\n}\n})();\n", "admin.js": "(()=>{function W(e){let t=e==null?\"\":String(e);return/^[=+\\-@\\t\\r]/.test(t)&&(t=\"'\"+t),/[\",\\r\\n]/.test(t)?'\"'+t.replace(/\"/g,'\"\"')+'\"':t}var k=e=>e.map(W).join(\",\");var L=e=>(e<10?\"0\":\"\")+e,E=e=>new Date(e+288e5),w=e=>E(e).toISOString().slice(0,10),_=e=>w(e-18e6),f=e=>E(e).toISOString().slice(11,16);var m=(e,t)=>f(e)+(t&&w(e)!==t?\" (+1)\":\"\");function F(){let e=document.querySelector(\"meta[name=app-version]\"),t=e&&e.content;if(!t)return;let n=0,o=()=>{document.hidden||Date.now()-n<6e4||(n=Date.now(),fetch(\"/api/version\",{cache:\"no-store\"}).then(i=>i.json()).then(i=>{i&&i.v&&i.v!==t&&!document.querySelector(\"dialog[open]\")&&location.reload()}).catch(()=>{}))};document.addEventListener(\"visibilitychange\",o),setInterval(o,5*6e4)}var a=e=>document.getElementById(e),h=[],O=\"today\",N={},C=0,p=null,S=!1,g=()=>_(Date.now()),R=(e,t)=>e?m(e,t):\"\\u2014\",M=e=>{let t=Math.round(e/6e4);return Math.floor(t/60)+\"j \"+L(t%60)+\"m\"},v=e=>e.split(\"-\").reverse().join(\"/\");function s(e,t,...n){let o=document.createElement(e);for(let i in t||{})i===\"text\"?o.textContent=t[i]:i===\"cls\"?o.className=t[i]:o.setAttribute(i,t[i]);for(let i of n)i!=null&&i!==!1&&o.appendChild(typeof i==\"object\"?i:document.createTextNode(String(i)));return o}var d=(e,t)=>s(\"span\",{cls:\"pill\"+(t?\" \"+t:\"\"),text:e});function x(e,t){let n=String(e||\"?\").trim().split(/\\s+/),o=(n[0][0]+(n.length>1?n[n.length-1][0]:\"\")).toUpperCase(),i=0;for(let u of String(e))i=i*31+u.charCodeAt(0)|0;return s(\"div\",{cls:\"who\"},s(\"span\",{cls:\"av av\"+Math.abs(i)%6,text:o,\"aria-hidden\":\"true\"}),s(\"div\",null,s(\"b\",{text:e}),t?s(\"div\",{cls:\"muted small\",text:t}):null))}var G=[\"Ahad\",\"Isnin\",\"Selasa\",\"Rabu\",\"Khamis\",\"Jumaat\",\"Sabtu\"],V=[\"Jan\",\"Feb\",\"Mac\",\"Apr\",\"Mei\",\"Jun\",\"Julai\",\"Ogos\",\"Sep\",\"Okt\",\"Nov\",\"Dis\"];function I(){let e=Date.now(),t=new Date(e+288e5);a(\"hClock\").textContent=f(e),a(\"hDate\").textContent=G[t.getUTCDay()]+\", \"+t.getUTCDate()+\" \"+V[t.getUTCMonth()]+\" \"+t.getUTCFullYear()}I();setInterval(I,15e3);function r(e,t){let n={method:t?\"POST\":\"GET\",credentials:\"same-origin\",headers:{\"X-Req\":\"1\"}};return t&&(n.headers[\"Content-Type\"]=\"application/json\",n.body=JSON.stringify(t)),fetch(\"/api/admin/\"+e,n).then(o=>o.json().catch(()=>({})).then(i=>(i._status=o.status,o.status===401&&e!==\"login\"&&e!==\"state\"&&D(!1),i)))}function l(e,t,n){let o=a(e);o.textContent=t||\"\",o.className=\"msg \"+(n||\"err\"),o.hidden=!t}function c(e,t,n){e.textContent=\"\",e.appendChild(s(\"tr\",null,s(\"td\",{colspan:t,cls:\"empty\",text:n})))}function $(e,t){let n=s(\"a\",{href:URL.createObjectURL(new Blob([\"\\uFEFF\"+t],{type:\"text/csv;charset=utf-8\"})),download:e});document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3)}function D(e){S=e,clearInterval(C),a(\"boot\").hidden=!0,a(\"tabs\").hidden=!0,a(\"logoutBtn\").hidden=!0,document.querySelectorAll(\".tab\").forEach(t=>t.hidden=!0),a(\"authView\").hidden=!1,a(\"authTitle\").textContent=e?\"Tetapkan kata laluan admin\":\"Log masuk admin\",a(\"authSub\").textContent=e?\"Kali pertama: pilih kata laluan admin (min. 10 aksara). Simpan di tempat selamat.\":\"Untuk Dr. / pengurus klinik sahaja.\",a(\"pw2Wrap\").hidden=!e,a(\"pw\").setAttribute(\"autocomplete\",e?\"new-password\":\"current-password\"),a(\"authBtn\").textContent=e?\"Simpan & masuk\":\"Log masuk\",a(\"pw\").focus()}function U(){a(\"boot\").hidden=!0,a(\"authView\").hidden=!0,a(\"tabs\").hidden=!1,a(\"logoutBtn\").hidden=!1,K().then(()=>j(O))}a(\"authForm\").addEventListener(\"submit\",e=>{e.preventDefault(),l(\"authMsg\",\"\");let t=a(\"pw\").value;if(S&&t!==a(\"pw2\").value)return l(\"authMsg\",\"Kata laluan tidak sama.\");a(\"authBtn\").disabled=!0,r(S?\"setup\":\"login\",{password:t}).then(n=>{if(n.error)return l(\"authMsg\",n.error);if(n.step===\"code\"){a(\"pw\").value=\"\";location.href=\"/admin/verify\";return}a(\"pw\").value=a(\"pw2\").value=\"\",U()}).catch(()=>l(\"authMsg\",\"Tiada sambungan.\")).then(()=>{a(\"authBtn\").disabled=!1})});a(\"logoutBtn\").addEventListener(\"click\",()=>r(\"logout\",{}).then(()=>D(!1)));var Z={today:y,records:b,monthly:P,staff:T,settings:q};function j(e){O=e,document.querySelectorAll(\"#tabs button\").forEach(t=>t.setAttribute(\"aria-selected\",String(t.dataset.tab===e))),document.querySelectorAll(\".tab\").forEach(t=>t.hidden=t.id!==\"tab-\"+e),clearInterval(C),Z[e](),e===\"today\"&&(C=setInterval(()=>{document.hidden||y()},6e4))}a(\"tabs\").addEventListener(\"click\",e=>{let t=e.target.closest(\"button[data-tab]\");t&&j(t.dataset.tab)});function K(){return r(\"staff\").then(e=>{h=e.rows||[];let t=(n,o)=>{n.textContent=\"\",o&&n.appendChild(s(\"option\",{value:\"\",text:\"Semua staff\"}));for(let i of h)n.appendChild(s(\"option\",{value:i.id,text:i.code+\" \\xB7 \"+i.name+(i.active?\"\":\" (tidak aktif)\")}))};t(a(\"rStaff\"),!0),t(a(\"mpStaff\"),!1)})}a(\"todayDay\").value=g();a(\"todayDay\").addEventListener(\"change\",y);a(\"todayRefresh\").addEventListener(\"click\",y);function y(){let e=a(\"todayDay\").value||g();return r(\"today?day=\"+e).then(t=>{if(t.error)return;a(\"todayTitle\").textContent=e===t.today?\"Hari ini \\xB7 \"+v(e):v(e);let n=a(\"todayBody\"),o={in:0,out:0,absent:0,late:0};if(n.textContent=\"\",a(\"todayUpdated\").textContent=\"Dikemas kini \"+f(Date.now()),!t.rows.length)return A(o,0),c(n,7,\"Belum ada staff. Tambah di tab Staff.\");for(let i of t.rows){o[i.status]++,i.late>0&&o.late++;let u=i.ms+(i.open&&i.live?Math.max(0,t.now-i.openSince):0),H=s(\"span\",{cls:\"row\"},i.late>0&&d(\"Lewat \"+i.late+\" min\",\"late\"),i.open&&!i.live&&d(\"Tiada clock out\",\"warn\"),i.flags.includes(\"peranti\")&&d(\"Peranti lain\",\"warn\"),i.flags.includes(\"wifi\")&&d(\"Bukan Wi-Fi klinik\",\"bad\"),i.flags.includes(\"shared\")&&d(\"Telefon staff lain\",\"bad\"),i.flags.includes(\"manual\")&&d(\"Manual\",\"out\")),J=i.status===\"in\"?d(i.live?\"Bertugas\":\"Masuk\",i.live?\"st live\":\"st\"):i.status===\"out\"?d(\"Keluar\",\"st out\"):d(\"Belum masuk\",\"st absent\");n.appendChild(s(\"tr\",null,s(\"td\",null,x(i.name,i.code+(i.role?\" \\xB7 \"+i.role:\"\"))),s(\"td\",null,J),s(\"td\",{text:i.shift_start}),s(\"td\",{text:R(i.firstIn,e)}),s(\"td\",{text:i.open?\"\\u2014\":R(i.lastOut,e)}),s(\"td\",{cls:\"num\",text:i.firstIn?M(u):\"\\u2014\"}),s(\"td\",null,H)))}A(o,t.rows.length)})}function A(e,t){let n=i=>(t?Math.round(i/t*100):0)+\"%\";a(\"kIn\").textContent=e.in,a(\"kDone\").textContent=e.out,a(\"kAbsent\").textContent=e.absent,a(\"kLate\").textContent=e.late,a(\"mIn\").style.width=n(e.in),a(\"mDone\").style.width=n(e.out),a(\"mAbsent\").style.width=n(e.absent),a(\"mLate\").style.width=n(e.late);let o=e.in+e.out;a(\"todaySub\").textContent=t?o+\" daripada \"+t+\" staff hadir (\"+n(o)+\")\"+(e.late?\" \\xB7 \"+e.late+\" lewat\":\"\"):\"\"}a(\"rTo\").value=g();a(\"rFrom\").value=new Date(Date.parse(g())-6*864e5).toISOString().slice(0,10);a(\"rGo\").addEventListener(\"click\",b);a(\"rCsv\").addEventListener(\"click\",()=>{let e=s(\"a\",{href:\"/api/admin/export.csv?from=\"+encodeURIComponent(a(\"rFrom\").value)+\"&to=\"+encodeURIComponent(a(\"rTo\").value)});document.body.appendChild(e),e.click(),e.remove()});function b(){let e=\"from=\"+encodeURIComponent(a(\"rFrom\").value)+\"&to=\"+encodeURIComponent(a(\"rTo\").value)+\"&staff=\"+encodeURIComponent(a(\"rStaff\").value);return r(\"punches?\"+e).then(t=>{let n=a(\"recBody\");if(n.textContent=\"\",t.error)return c(n,8,t.error);if(!t.rows.length)return c(n,8,\"Tiada rekod untuk tempoh ini.\");for(let o of t.rows){N[o.id]=o;let i=s(\"span\",{cls:\"row\"},o.source===\"manual\"&&d(\"Manual\",\"out\"),o.device_ok===0&&d(\"Peranti lain\",\"warn\"),...String(o.flags||\"\").split(\",\").filter(f=>f&&f!==\"phone\").map(f=>d({wifi:\"Bukan Wi-Fi klinik\",shared:\"Telefon staff lain\"}[f.split(\":\")[0]]||f,\"bad\")),!!o.note&&s(\"span\",{cls:\"small\",text:o.note}),o.voided&&s(\"span\",{cls:\"small muted\",text:\"Batal: \"+(o.void_note||\"\")})),u=o.lat!=null?s(\"a\",{href:\"https://www.google.com/maps?q=\"+o.lat+\",\"+o.lng,target:\"_blank\",rel:\"noopener noreferrer\",text:o.dist+\" m\"}):o.dist!=null?o.dist+\" m\":\"\\u2014\";n.appendChild(s(\"tr\",{cls:o.voided?\"void\":\"\"},s(\"td\",{text:v(o.day)}),s(\"td\",{text:m(o.ts,o.day)}),s(\"td\",null,x(o.name,o.code)),s(\"td\",null,o.type===\"in\"?d(\"Masuk\",\"st\"):d(\"Keluar\",\"st out\")),s(\"td\",{cls:\"num\"},u),s(\"td\",{cls:\"num\",text:o.acc!=null?o.acc+\" m\":\"\\u2014\"}),s(\"td\",null,i),s(\"td\",null,o.voided?null:s(\"button\",{cls:\"btn ghost sm warn-text\",type:\"button\",\"data-void\":o.id,text:\"Batal\"}))))}})}a(\"recBody\").addEventListener(\"click\",e=>{let t=e.target.closest(\"[data-void]\");if(!t)return;let n=N[t.dataset.void];a(\"voidForm\").dataset.id=n.id,a(\"voidWho\").textContent=n.name+\" \\xB7 \"+(n.type===\"in\"?\"Masuk\":\"Keluar\")+\" \\xB7 \"+v(n.day)+\" \"+m(n.ts,n.day),a(\"vNote\").value=\"\",l(\"vMsg\",\"\"),a(\"voidDlg\").showModal()});a(\"voidForm\").addEventListener(\"submit\",e=>{e.preventDefault(),r(\"punch/\"+a(\"voidForm\").dataset.id+\"/void\",{note:a(\"vNote\").value}).then(t=>{if(t.error)return l(\"vMsg\",t.error);a(\"voidDlg\").close(),b()})});a(\"addPunchBtn\").addEventListener(\"click\",()=>{a(\"mpDay\").value=w(Date.now()),a(\"mpTime\").value=\"\",a(\"mpNote\").value=\"\",l(\"mpMsg\",\"\"),a(\"punchDlg\").showModal()});a(\"punchForm\").addEventListener(\"submit\",e=>{e.preventDefault(),r(\"punch\",{staff_id:a(\"mpStaff\").value,type:a(\"mpType\").value,day:a(\"mpDay\").value,time:a(\"mpTime\").value,note:a(\"mpNote\").value}).then(t=>{if(t.error)return l(\"mpMsg\",t.error);a(\"punchDlg\").close(),b()})});a(\"mMonth\").value=g().slice(0,7);a(\"mMonth\").addEventListener(\"change\",P);function P(){return r(\"summary?month=\"+a(\"mMonth\").value).then(e=>{let t=a(\"monBody\");if(t.textContent=\"\",p=e,e.error)return c(t,8,e.error);if(!e.rows.length)return c(t,8,\"Tiada data.\");for(let n of e.rows)t.appendChild(s(\"tr\",null,s(\"td\",null,x(n.name,n.code+(n.active?\"\":\" \\xB7 tidak aktif\"))),s(\"td\",{cls:\"num\",text:n.days}),s(\"td\",{cls:\"num\",text:M(n.ms)}),s(\"td\",{cls:\"num\",text:n.days?M(n.ms/n.days):\"\\u2014\"}),s(\"td\",{cls:\"num\",text:n.lates}),s(\"td\",{cls:\"num\",text:n.lateMin}),s(\"td\",{cls:\"num\"},n.missing?d(String(n.missing),\"warn\"):\"0\"),s(\"td\",{cls:\"num\"},n.flagged?d(String(n.flagged),\"warn\"):\"0\")))})}a(\"mCsv\").addEventListener(\"click\",()=>{if(!p||!p.rows)return;let e=[k([\"Kod\",\"Nama\",\"Tarikh\",\"Masuk pertama\",\"Keluar terakhir\",\"Jam\",\"Minit lewat\",\"Tiada clock out\"])];for(let t of p.rows){for(let n of Object.keys(t.daily).sort()){let o=t.daily[n];e.push(k([t.code,t.name,n,o.in?f(o.in):\"\",o.out?m(o.out,n):\"\",(o.ms/36e5).toFixed(2),o.late,o.open?\"Ya\":\"\"]))}e.push(k([t.code,t.name,\"JUMLAH\",\"\",\"\",(t.ms/36e5).toFixed(2),t.lateMin,t.missing]))}$(\"ringkasan-kehadiran-\"+p.month+\".csv\",e.join(`\\r\n`))});function T(){return K().then(()=>{let e=a(\"staffBody\");if(e.textContent=\"\",!h.length)return c(e,6,'Belum ada staff. Tekan \"+ Tambah staff\".');for(let t of h)e.appendChild(s(\"tr\",null,s(\"td\",null,x(t.name,t.code)),s(\"td\",{text:t.role||\"\\u2014\"}),s(\"td\",{text:t.shift_start}),s(\"td\",null,t.active?d(\"Aktif\",\"st\"):d(\"Tidak aktif\",\"st out\")),s(\"td\",null,t.has_device?d(\"Berdaftar\",\"out\"):s(\"span\",{cls:\"muted small\",text:\"Belum\"})),s(\"td\",null,s(\"span\",{cls:\"row\"},s(\"button\",{cls:\"btn ghost sm\",type:\"button\",\"data-edit\":t.id,text:\"Edit\"}),s(\"button\",{cls:\"btn ghost sm\",type:\"button\",\"data-pin\":t.id,text:\"Reset PIN\"}),!!t.has_device&&s(\"button\",{cls:\"btn ghost sm\",type:\"button\",\"data-dev\":t.id,text:\"Reset peranti\"})))))})}var Y=e=>h.find(t=>String(t.id)===String(e));a(\"addStaffBtn\").addEventListener(\"click\",()=>{delete a(\"staffForm\").dataset.id,a(\"staffDlgTitle\").textContent=\"Tambah staff\",a(\"fName\").value=\"\",a(\"fRole\").value=\"\",a(\"fShift\").value=\"10:00\",a(\"fCode\").value=\"\",a(\"fPin\").value=\"\",a(\"fActive\").checked=!0,a(\"fNewOnly\").hidden=!1,a(\"fActiveWrap\").hidden=!0,l(\"staffMsg\",\"\"),a(\"staffDlg\").showModal()});a(\"staffBody\").addEventListener(\"click\",e=>{let t=e.target.closest(\"button\");if(!t)return;let n=Y(t.dataset.edit||t.dataset.pin||t.dataset.dev);if(n){if(t.dataset.edit)a(\"staffForm\").dataset.id=n.id,a(\"staffDlgTitle\").textContent=\"Edit \"+n.code,a(\"fName\").value=n.name,a(\"fRole\").value=n.role||\"\",a(\"fShift\").value=n.shift_start,a(\"fActive\").checked=!!n.active,a(\"fNewOnly\").hidden=!0,a(\"fActiveWrap\").hidden=!1,l(\"staffMsg\",\"\"),a(\"staffDlg\").showModal();else if(t.dataset.pin)a(\"pinForm\").dataset.id=n.id,a(\"pinWho\").textContent=n.code+\" \\xB7 \"+n.name+\" \\u2014 semua sesi lama akan dilog keluar.\",a(\"pNew\").value=\"\",l(\"pinMsg\",\"\"),a(\"pinDlg\").showModal();else if(t.dataset.dev){if(t.dataset.armed)return r(\"staff/\"+n.id+\"/reset-device\",{}).then(T);t.dataset.armed=\"1\",t.textContent=\"Sahkan reset?\",setTimeout(()=>{delete t.dataset.armed,t.textContent=\"Reset peranti\"},4e3)}}});a(\"staffForm\").addEventListener(\"submit\",e=>{e.preventDefault();let t=a(\"staffForm\").dataset.id,n={name:a(\"fName\").value,role:a(\"fRole\").value,shift_start:a(\"fShift\").value};t?n.active=a(\"fActive\").checked:Object.assign(n,{code:a(\"fCode\").value,pin:a(\"fPin\").value}),r(t?\"staff/\"+t:\"staff\",n).then(o=>{if(o.error)return l(\"staffMsg\",o.error);a(\"staffDlg\").close(),T()})});a(\"pinForm\").addEventListener(\"submit\",e=>{e.preventDefault(),r(\"staff/\"+a(\"pinForm\").dataset.id+\"/pin\",{pin:a(\"pNew\").value}).then(t=>{if(t.error)return l(\"pinMsg\",t.error);a(\"pinDlg\").close()})});function q(){r(\"settings\").then(e=>{a(\"sGeo\").checked=e.geofence===\"1\",a(\"sLat\").value=e.clinic_lat,a(\"sLng\").value=e.clinic_lng,a(\"sRad\").value=e.radius_m,a(\"sAcc\").value=e.max_acc,a(\"sGrace\").value=e.grace_min}),r(\"audit\").then(e=>{let t=a(\"auditList\");t.textContent=\"\";for(let n of(e.rows||[]).slice(0,60)){let o=new Date(n.ts+288e5).toISOString();t.appendChild(s(\"li\",null,s(\"span\",null,s(\"b\",{text:n.action}),\" \",s(\"span\",{cls:\"muted\",text:n.detail||\"\"})),s(\"span\",{cls:\"muted\",text:v(o.slice(0,10))+\" \"+o.slice(11,16)})))}t.children.length||t.appendChild(s(\"li\",{cls:\"muted\",text:\"Tiada aktiviti.\"}))})}a(\"useHere\").addEventListener(\"click\",()=>{if(!navigator.geolocation)return l(\"setMsg\",\"Pelayar tidak menyokong lokasi.\");l(\"setMsg\",\"Mendapatkan lokasi\\u2026\",\"ok\"),navigator.geolocation.getCurrentPosition(e=>{a(\"sLat\").value=e.coords.latitude.toFixed(7),a(\"sLng\").value=e.coords.longitude.toFixed(7),l(\"setMsg\",\"Lokasi diisi (\\xB1\"+Math.round(e.coords.accuracy)+' m). Tekan \"Simpan tetapan\".',\"ok\")},()=>l(\"setMsg\",\"Tidak dapat lokasi. Benarkan akses lokasi.\"),{enableHighAccuracy:!0,timeout:2e4,maximumAge:0})});a(\"setForm\").addEventListener(\"submit\",e=>{e.preventDefault(),r(\"settings\",{geofence:a(\"sGeo\").checked,clinic_lat:a(\"sLat\").value,clinic_lng:a(\"sLng\").value,radius_m:a(\"sRad\").value,max_acc:a(\"sAcc\").value,grace_min:a(\"sGrace\").value}).then(t=>{l(\"setMsg\",t.error||\"Tetapan disimpan.\",t.error?\"err\":\"ok\"),t.error||q()})});a(\"pwForm\").addEventListener(\"submit\",e=>{e.preventDefault(),r(\"password\",{current:a(\"pwCur\").value,password:a(\"pwNew\").value}).then(t=>{if(t.error)return l(\"pwMsg\",t.error);a(\"pwCur\").value=a(\"pwNew\").value=\"\",l(\"pwMsg\",\"Kata laluan ditukar. Sesi lain telah dilog keluar.\",\"ok\")})});document.addEventListener(\"click\",e=>{let t=e.target.closest(\"[data-close]\");t&&t.closest(\"dialog\").close()});r(\"state\").then(e=>e.authed?U():D(!!e.setup)).catch(()=>{a(\"boot\").textContent=\"Tiada sambungan.\"});F();})();\n", "style.css": ":root{--bg: #f3f8f6;--surface: #fff;--ink: #143331;--text: #2f4a48;--muted: #6d8684;--line: #e4eeeb;--teal: #1aa597;--teal-600: #11887d;--teal-700: #0d6b63;--mint: #dff4ee;--mint-50: #f0faf7;--orange: #e8742f;--orange-50: #fff1e8;--red: #d64545;--red-50: #fdecec;--amber: #b7791f;--amber-50: #fdf5e6;--shadow: 0 10px 30px rgba(20, 70, 66, .08);--r: 18px;color-scheme:light}*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;min-height:100vh}button,input,select,textarea{font:inherit;color:inherit}h1,h2,h3{color:var(--ink);line-height:1.2;margin:0}[hidden]{display:none!important}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.bar{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}.bar img{width:34px;height:34px;border-radius:10px}.bar .t{flex:1;min-width:0}.bar .t b{display:block;color:var(--ink);font-size:15px}.bar .t small{color:var(--muted);font-size:12px}.wrap{max-width:560px;margin:0 auto;padding:16px}.wide{max-width:1180px}.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px;box-shadow:var(--shadow)}.card+.card{margin-top:14px}.muted{color:var(--muted)}.small{font-size:13px}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.grow{flex:1}label{display:block;font-size:13px;font-weight:600;color:var(--ink);margin:12px 0 6px}input[type=text],input[type=password],input[type=number],input[type=date],input[type=month],input[type=time],select,textarea{width:100%;padding:12px 14px;border:1px solid #cfdeda;border-radius:12px;background:#fff;min-height:46px}input:focus,select:focus,textarea:focus,button:focus-visible{outline:3px solid rgba(26,165,151,.3);outline-offset:1px;border-color:var(--teal)}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:12px;padding:11px 18px;min-height:44px;background:var(--teal);color:#fff;font-weight:600;cursor:pointer;text-decoration:none}.btn:hover{background:var(--teal-600)}.btn:disabled{opacity:.55;cursor:default}.btn.line{background:#fff;color:var(--teal-700);border:1px solid #cfdeda}.btn.line:hover{background:var(--mint-50)}.btn.ghost{background:transparent;color:var(--teal-700);padding:8px 10px;min-height:36px}.btn.danger{background:var(--red)}.btn.sm{padding:6px 12px;min-height:34px;font-size:13px;border-radius:10px}.btn.block{width:100%}.msg{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:14px}.msg.err{background:var(--red-50);color:#9b2c2c}.msg.ok{background:var(--mint);color:var(--teal-700)}.pill{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:600;background:var(--mint);color:var(--teal-700);white-space:nowrap}.pill.out{background:#eef2f1;color:var(--muted)}.pill.absent{background:var(--red-50);color:#9b2c2c}.pill.late{background:var(--amber-50);color:var(--amber)}.pill.warn{background:var(--orange-50);color:#a6501c}.pill.bad{background:#fbe4e8;color:#a8324a}.hello h1{font-size:22px}.clock{font-variant-numeric:tabular-nums;font-size:44px;font-weight:700;color:var(--ink);letter-spacing:-.02em;margin-top:6px}.date{color:var(--muted)}.status{display:flex;align-items:center;gap:10px;margin-top:14px;padding:12px 14px;border-radius:14px;background:#eef2f1}.status.in{background:var(--mint);color:var(--teal-700)}.status .dot{width:10px;height:10px;border-radius:50%;background:var(--muted);flex:none}.status.in .dot{background:var(--teal);box-shadow:0 0 0 6px #1aa5972e}.punch{display:grid;place-items:center;margin:22px auto 6px;width:210px;height:210px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 35% 30%,#2fc3b3,var(--teal-700));color:#fff;box-shadow:0 18px 40px #0d6b6359,inset 0 -6px #0000001f;font-weight:800;font-size:24px;letter-spacing:.04em;transition:transform .12s;-webkit-tap-highlight-color:transparent}.punch small{display:block;font-size:13px;font-weight:500;letter-spacing:0;opacity:.9;margin-top:4px}.punch.out{background:radial-gradient(circle at 35% 30%,#f59a5f,#c4561a);box-shadow:0 18px 40px #c4561a59,inset 0 -6px #0000001f}.punch:active{transform:scale(.97)}.punch:disabled{filter:grayscale(.4);opacity:.75;cursor:progress}.hint{text-align:center;font-size:13px;color:var(--muted)}.list{list-style:none;margin:10px 0 0;padding:0}.list li{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid var(--line)}.list li:first-child{border-top:0}.list li.void{text-decoration:line-through;color:var(--muted)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.stat{background:var(--mint-50);border-radius:14px;padding:12px}.stat b{display:block;font-size:22px;color:var(--ink);font-variant-numeric:tabular-nums}.stat span{font-size:12px;color:var(--muted)}.done{text-align:center;padding:8px 0 2px}.done .big{font-size:34px;font-weight:800;color:var(--teal-700);font-variant-numeric:tabular-nums}.tabs{display:flex;gap:4px;overflow-x:auto;padding:0 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:63px;z-index:4;scrollbar-width:none}.tabs button{border:0;background:none;padding:12px 14px;font-weight:600;color:var(--muted);border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap}.tabs button[aria-selected=true]{color:var(--teal-700);border-bottom-color:var(--teal)}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}.kpi{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px}.kpi b{display:block;font-size:28px;color:var(--ink);font-variant-numeric:tabular-nums}.kpi span{font-size:13px;color:var(--muted)}.tbl-wrap{overflow-x:auto;margin:0 -18px;padding:0 18px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle}th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:600;white-space:nowrap}td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}tr.void td{color:var(--muted);text-decoration:line-through}.toolbar{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px}.toolbar>div{min-width:140px}.toolbar label{margin-top:0}.section-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap}.section-h h2{font-size:18px}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}dialog{border:0;border-radius:20px;padding:0;width:min(460px,calc(100vw - 32px));box-shadow:0 30px 80px #00000040}dialog::backdrop{background:#14333173}dialog form{padding:20px}dialog h3{font-size:18px}.dlg-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}.check{display:flex;align-items:center;gap:10px;margin-top:14px;font-weight:600;color:var(--ink)}.check input{width:20px;height:20px;accent-color:var(--teal)}.login{max-width:400px;margin:8vh auto 0}.login .logo{display:block;width:64px;height:64px;border-radius:18px;margin:0 auto 12px}.login h1{text-align:center;font-size:22px}.login p.sub{text-align:center;color:var(--muted);margin:6px 0 4px}.empty{text-align:center;color:var(--muted);padding:22px 0}@media (max-width: 760px){.kpis{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}.tabs{top:63px}th,td{padding:9px 6px}}@media (prefers-reduced-motion: reduce){*{transition:none!important}}.mt16{margin-top:16px}.mt10{margin:10px 0 0}.h17{font-size:17px}.section-h .row input{width:auto;min-height:38px;padding:6px 10px}td b{white-space:nowrap}td a{color:var(--teal-700)}.admin{--deep: #08332f;--gold: #d6b25e;--gold-600: #b8923f;--card-shadow: 0 1px 2px rgba(10, 50, 46, .06), 0 14px 36px rgba(10, 50, 46, .09);background:#eef4f2;position:relative}.admin .ico{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.adm-band{position:absolute;inset:0 0 auto;height:300px;z-index:0;background:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.5px) 0 0 / 22px 22px,radial-gradient(700px 280px at 88% -20%,rgba(214,178,94,.42),transparent 65%),radial-gradient(600px 300px at 0% 120%,rgba(26,165,151,.45),transparent 60%),linear-gradient(160deg,#062a27,#0b4f49 55%,#0f7a70);border-radius:0 0 28px 28px}.adm-band:after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:2px;border-radius:0 0 28px 28px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.55}.adm-top{position:sticky;top:0;z-index:10;background:#062a27d1;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border-bottom:1px solid rgba(255,255,255,.08)}.admin .bar{position:static;background:transparent;border:0;max-width:1180px;margin:0 auto;padding:14px 16px 10px}.admin .bar img{width:38px;height:38px;border-radius:12px;box-shadow:0 0 0 2px #d6b25ea6}.admin .bar .t b{color:#fff;font-size:16px;letter-spacing:.01em}.admin .bar .t small{color:#ffffff9e}.adm-clock{text-align:right;line-height:1.15}.adm-clock b{display:block;color:#fff;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.02em}.adm-clock small{color:var(--gold);font-size:12px;font-weight:600}.admin .bar .btn.ghost{color:#fff;background:#ffffff1a;border:1px solid rgba(255,255,255,.16);margin-left:6px}.admin .bar .btn.ghost:hover{background:#ffffff2e}.admin .tabs{position:static;max-width:1180px;margin:0 auto;padding:2px 16px 12px;gap:6px;background:transparent;border:0}.admin .tabs button{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:0;border-radius:99px;color:#ffffffb8;transition:background .15s,color .15s}.admin .tabs button:hover{color:#fff;background:#ffffff17}.admin .tabs button[aria-selected=true]{color:var(--deep);background:#fff;box-shadow:0 6px 18px #00000038}.admin .tabs button[aria-selected=true] .ico{color:var(--teal-600)}.admin main{position:relative;z-index:1;padding-top:22px;padding-bottom:40px}.admin #boot{color:#fffc}.admin .section-h{align-items:flex-end;margin-bottom:18px}.admin .section-h h2{color:#fff;font-size:26px;font-weight:800;letter-spacing:-.01em}.admin .section-h .sub{margin:4px 0 0;color:#ffffffb8;font-size:14px}.admin .section-h .row input{color-scheme:dark;background:#ffffff1a;border-color:#ffffff38;color:#fff;border-radius:10px}.admin .section-h .btn.line{background:#ffffff1a;border-color:#ffffff38;color:#fff}.admin .section-h .btn.line:hover{background:#fff3}.admin .section-h .btn:not(.line){background:linear-gradient(180deg,#e3c272,var(--gold-600));color:#1f1a0c;box-shadow:0 8px 22px #d6b25e59;padding:9px 18px;min-height:40px;font-size:14px}.admin .section-h .btn:not(.line):hover{filter:brightness(1.06)}.admin .btn{background:linear-gradient(180deg,#1fb3a4,var(--teal-600));box-shadow:0 6px 16px #11887d40;transition:filter .15s,transform .1s}.admin .btn:hover{filter:brightness(1.06)}.admin .btn:active{transform:translateY(1px)}.admin .btn.line{background:#fff;box-shadow:none}.admin .btn.ghost{background:transparent;box-shadow:none}.admin td .btn.ghost{background:var(--mint-50);color:var(--teal-700);min-height:30px;padding:5px 11px;font-size:12.5px}.admin td .btn.ghost:hover{background:var(--mint)}.admin td .btn.ghost.warn-text{background:var(--red-50);color:#a33a3a}.admin .btn.danger{background:linear-gradient(180deg,#e25656,#c03b3b);box-shadow:0 6px 16px #d6454540}.admin .card{border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:20px;box-shadow:var(--card-shadow)}.admin .card+.card{margin-top:16px}.admin .card .h17{font-size:17px;margin-bottom:4px;display:flex;align-items:center;gap:10px}.admin .card .h17:before{content:\"\";width:4px;height:18px;border-radius:4px;background:linear-gradient(180deg,var(--gold),var(--teal))}.card-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}.card-h h3{font-size:16px}.admin .kpis{gap:14px;margin-bottom:16px}.admin .kpi{--c: var(--teal);--c-bg: var(--mint);position:relative;overflow:hidden;border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:18px 18px 16px;box-shadow:var(--card-shadow)}.admin .kpi:after{content:\"\";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:var(--c-bg);opacity:.55}.admin .kpi .ic{position:relative;z-index:1;display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--c-bg);color:var(--c);margin-bottom:12px}.admin .kpi .ic .ico{width:21px;height:21px}.admin .kpi b{position:relative;font-size:36px;font-weight:800;line-height:1;letter-spacing:-.02em}.admin .kpi>span:not(.ic){display:block;margin-top:6px;font-weight:600}.meter{height:6px;margin-top:14px;border-radius:99px;background:#edf3f1;overflow:hidden}.meter i{display:block;width:0;height:100%;border-radius:inherit;background:var(--c);transition:width .6s cubic-bezier(.2,.8,.2,1)}.admin .k-done{--c: #4f6f8f;--c-bg: #e8eef5}.admin .k-absent{--c: var(--red);--c-bg: var(--red-50)}.admin .k-late{--c: #c48a1c;--c-bg: #fbf0d9}.admin .tbl-wrap{margin:0 -20px;padding:0 20px}.admin table{border-collapse:separate;border-spacing:0}.admin th{background:#f4f8f7;color:#6a8582;font-size:11.5px;letter-spacing:.06em;padding:11px 12px;border-bottom:0}.admin th:first-child{border-radius:12px 0 0 12px}.admin th:last-child{border-radius:0 12px 12px 0}.admin td{padding:12px;border-bottom:1px solid #eef3f2}.admin tbody tr{transition:background .12s}.admin tbody tr:hover td{background:#f8fbfa}.admin tbody tr:last-child td{border-bottom:0}.admin td.empty{padding:40px 0}.admin .toolbar{margin-bottom:16px;padding-bottom:16px;border-bottom:1px dashed #e1ebe8}.who{display:flex;align-items:center;gap:11px;min-width:150px}.who b{color:var(--ink)}.av{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:12px;font-size:13px;font-weight:800;letter-spacing:.02em}.av0{background:#dff4ee;color:#0d6b63}.av1{background:#fbf0d9;color:#8a6212}.av2{background:#e8eef5;color:#3e5d7d}.av3{background:#fde8ef;color:#a23a5d}.av4{background:#ece8fb;color:#5b45a8}.av5{background:#e3f3fb;color:#1e6f93}.admin .pill{display:inline-flex;align-items:center;padding:4px 11px;font-size:12px}.admin .pill.st:before{content:\"\";width:7px;height:7px;margin-right:7px;border-radius:50%;background:currentColor}.admin .pill.live{background:#d4f3ea;color:#08735f}.admin .pill.live:before{animation:adm-pulse 1.8s ease-out infinite}@keyframes adm-pulse{0%{box-shadow:0 0 #08735f8c}70%{box-shadow:0 0 0 7px #08735f00}to{box-shadow:0 0 #08735f00}}.admin input[type=text],.admin input[type=password],.admin input[type=number],.admin input[type=date],.admin input[type=month],.admin input[type=time],.admin select{border-color:#d8e5e2;background:#fbfdfc;transition:border-color .15s,background .15s}.admin input:hover,.admin select:hover{border-color:#b9d2cd}.admin input:focus,.admin select:focus{background:#fff}.admin dialog{border-radius:24px;box-shadow:0 40px 100px #041e1c73}.admin dialog::backdrop{background:#062a278c;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.admin dialog form{padding:24px}.admin dialog h3{font-size:20px;font-weight:800;padding-bottom:12px;margin-bottom:4px;border-bottom:1px solid var(--line)}.admin .list li{padding:11px 0;border-top-color:#eef3f2}.admin .login{max-width:420px;margin-top:6vh}.admin .login .card{padding:32px 28px 28px;border-radius:26px;box-shadow:0 40px 90px #041e1c4d}.admin .login .logo{width:76px;height:76px;border-radius:22px;box-shadow:0 0 0 4px #fff,0 0 0 6px var(--gold),0 14px 30px #08332f4d;margin:-70px auto 18px}.admin .login h1{font-size:24px;font-weight:800}.admin .login .btn.block{min-height:50px;font-size:16px}.login-foot{text-align:center;color:var(--muted);font-size:12.5px;margin-top:16px}@media (max-width: 760px){.admin .bar{padding:12px 16px 8px}.admin .bar .t small,.adm-clock small,.admin .bar .lbl{display:none}.admin .bar .btn.ghost{padding:8px}.adm-clock b{font-size:17px}.admin .tabs{padding-bottom:10px}.admin .tabs button{padding:8px 13px}.admin .section-h h2{font-size:22px}.admin .kpis{gap:10px}.admin .kpi{padding:14px}.admin .kpi b{font-size:30px}.admin .kpi .ic{width:36px;height:36px;margin-bottom:10px}.admin .card{padding:16px}.admin .tbl-wrap{margin:0 -16px;padding:0 16px}.admin td{padding:10px 8px}}@media (prefers-reduced-motion: reduce){.admin .pill.live:before{animation:none}.meter i{transition:none}}\n", "icon.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 96 96\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2fc3b3\"/><stop offset=\"1\" stop-color=\"#0d6b63\"/></linearGradient></defs><rect width=\"96\" height=\"96\" rx=\"22\" fill=\"url(#g)\"/><circle cx=\"48\" cy=\"50\" r=\"27\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\"/><path d=\"M48 34v17l11 7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M68 14h7v7h7v7h-7v7h-7v-7h-7v-7h7z\" fill=\"#fff\"/></svg>", "manifest.webmanifest": "{\"name\": \"Staff · Klinik Dr. Al Baghdadi\", \"short_name\": \"Staff Klinik\", \"description\": \"Attendance and leave for Klinik Dr. Al Baghdadi staff\", \"id\": \"/\", \"start_url\": \"/#home\", \"scope\": \"/\", \"display\": \"standalone\", \"orientation\": \"portrait\", \"background_color\": \"#f3f7f6\", \"theme_color\": \"#0d6b63\", \"lang\": \"en\", \"icons\": [{\"src\": \"/icon.svg\", \"sizes\": \"any\", \"type\": \"image/svg+xml\", \"purpose\": \"any\"}, {\"src\": \"/icon.svg\", \"sizes\": \"any\", \"type\": \"image/svg+xml\", \"purpose\": \"maskable\"}, {\"src\": \"https://klinikalbaghdadi.com/img/apple-touch-icon.png\", \"sizes\": \"180x180\", \"type\": \"image/png\"}]}", "app.css": "/* Staff app, Klinik Dr. Al Baghdadi.\n   Calm glass: a still aura of mint, sky, lilac and dawn behind frosted panels.\n   One clinic green for actions, red only for problems. The clock on Home is the one loud element.\n   One family (Archivo, self-hosted): narrow width for the clock and figures, normal width for everything else.\n   The glass layer at the end of this file sets the surfaces; it falls back to solid panels where blur isn't\n   supported, when the phone asks for less transparency, and in print. */\n@font-face{font-family:\"Archivo\";src:url(/fonts/archivo.woff2) format(\"woff2-variations\"),url(/fonts/archivo.woff2) format(\"woff2\");font-weight:100 900;font-stretch:62% 125%;font-style:normal;font-display:swap}\n:root{color-scheme:light dark;\n--paper:light-dark(#f3f4f1,#0f1312);--surface:light-dark(#fff,#171c1b);--sunk:light-dark(#eceeea,#1f2624);\n--ink:light-dark(#1b201f,#e8ecea);--ink2:light-dark(#5e6865,#9aa5a1);--line:light-dark(#e3e6e2,#2a3230);--line2:light-dark(#cfd4cf,#3a4441);\n--green:light-dark(#0e6a5c,#5fc4b1);--green-d:light-dark(#0a554a,#7fd3c3);--green2:light-dark(#e4efeb,#16302b);--on:light-dark(#fff,#062019);\n--berry:light-dark(#b42b3c,#f28d9a);--berry2:light-dark(#fbe9eb,#3a1c22);--amber:light-dark(#975a00,#e8b24a);--amber2:light-dark(#fbf0db,#352a12);\n--r1:6px;--r2:10px;--r3:16px;--fn:\"Archivo\",system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\n:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}\n*{box-sizing:border-box;min-width:0}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--paper);color:var(--ink);font:400 15.5px/1.5 var(--fn);font-stretch:100%;overflow-x:clip;-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}\nbody.lock{overflow:hidden}\nh1,h2,h3{margin:0;font-weight:650;line-height:1.2;letter-spacing:-.01em}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n[hidden]{display:none!important}\n:focus-visible{outline:3px solid color-mix(in srgb,var(--green) 55%,transparent);outline-offset:2px}\n.ic{flex:none;vertical-align:middle}\n.mu{color:var(--ink2);font-size:14px}\n.center{text-align:center}\n.pad{padding:40px 0}\n.m0{margin:0}.mt8{margin-top:8px}.mt12{margin-top:12px}.mt16{margin-top:16px}.mb0{margin-bottom:0}\n.warn{color:var(--berry);font-weight:600}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n/* header: quiet, on paper */\n.top{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--paper) 92%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);padding-top:env(safe-area-inset-top);border-bottom:1px solid transparent}\n.top .in{max-width:640px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px 10px 16px}\n.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;margin-right:auto}\n.brand img{width:32px;height:32px;border-radius:9px}\n.brand span{display:flex;flex-direction:column;line-height:1.15}\n.brand b{font-size:15px;font-weight:650;letter-spacing:-.005em}\n.brand small{font-size:12.5px;color:var(--ink2)}\n.ib{position:relative;width:44px;height:44px;border:0;background:none;color:var(--ink);display:grid;place-items:center;border-radius:var(--r2);flex:none;text-decoration:none}\n.ib:hover{background:var(--sunk)}\n.ib .b{position:absolute;top:6px;right:5px;min-width:18px;height:18px;border-radius:9px;background:var(--berry);color:#fff;font-size:11.5px;font-weight:700;display:grid;place-items:center;padding:0 4px}\n#st{display:none}\n\nmain{max-width:640px;margin:0 auto;padding:8px 16px calc(120px + env(safe-area-inset-bottom))}\n.h1{font-size:27px;font-weight:680;letter-spacing:-.02em;line-height:1.15}\n.sub{color:var(--ink2);font-size:14px;margin:4px 0 0}\n.h2{font-size:16px;font-weight:650;letter-spacing:-.005em}\n.h18{font-size:17px;font-weight:650}\n.sec{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:28px 2px 10px}\n.sec .lnk{font-size:14px}\n.lnk{background:none;border:0;padding:0;color:var(--green);font-weight:600;text-decoration:none;font-size:15px;cursor:pointer}\n.lnk:hover{text-decoration:underline;text-underline-offset:3px}\np .lnk,.note .lnk,.hint2 .lnk,.mu .lnk{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px;text-decoration-color:color-mix(in srgb,var(--green) 45%,transparent)}\n.back{display:inline-flex;gap:6px;align-items:center;text-decoration:none}\n.empty{color:var(--ink2);margin:0;padding:4px 0}\n\n/* buttons */\n.btns{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 20px}\n.btns.end{justify-content:flex-end;margin-bottom:0}.btns.mid{justify-content:center;margin-bottom:0}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:10px 18px;border-radius:var(--r2);border:1px solid var(--line2);background:var(--surface);color:var(--ink);font-weight:600;font-size:15px;text-decoration:none;transition:background-color .15s,border-color .15s}\n.btn:hover{border-color:var(--ink2)}\n.btn:active{transform:translateY(1px)}\n.btn.p{background:var(--green);border-color:var(--green);color:var(--on)}\n.btn.p:hover{background:var(--green-d);border-color:var(--green-d)}\n.btn.sm{min-height:36px;padding:6px 12px;font-size:14px}\n.btn.d{background:none;border-color:transparent}\n.btn.block{width:100%;margin-top:18px}\n.btn:disabled{opacity:.45;cursor:default}\n\n/* surfaces: hierarchy by flatness, not shadows */\n.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r3);padding:16px;margin-bottom:12px}\n.card>.h18:first-child,.card>h2:first-child{margin-bottom:4px}\n.kv{display:flex;justify-content:space-between;gap:12px;font-size:15px;color:var(--ink2);padding:7px 0;border-bottom:1px solid var(--line)}\n.kv:last-child{border:0}\n.kv b{color:var(--ink);font-weight:600;text-align:end}\n.ttl{display:flex;align-items:center;gap:10px;font-weight:650}.ttl.n{font-weight:500}\n\n/* leave type chips: printed label colours */\n.chip{display:inline-grid;place-items:center;min-width:30px;height:22px;padding:0 6px;border-radius:var(--r1);color:#1d2422;font-size:12px;font-weight:750;font-stretch:85%;flex:none;letter-spacing:.02em}\n.t-annual{background:#e9c46a}.t-emergency{background:#9ccc87}.t-sick{background:#7dd0bd}.t-hosp{background:#f1a46b}.t-maternity{background:#efa7c3}.t-paternity{background:#b2adf2}.t-unpaid,.t-off{background:#b9c2c8}.t-replace{background:#8fc1e8}.t-festive{background:#d9b8f0}\n\n/* ---------- today ---------- */\n.today{padding-top:8px}\n.dline{margin:0;color:var(--ink2);font-size:14px}\n.hello{font-size:30px;line-height:1.1;letter-spacing:-.025em;font-weight:700;font-stretch:92%;margin:2px 0 18px}\n.shiftc{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:18px 16px 16px}\n.dtop{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap}\n.tm{white-space:nowrap;margin:0;font-size:64px;line-height:.9;font-weight:780;font-stretch:72%;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n.tm .ss{font-size:26px;color:var(--ink2);font-weight:600;margin-left:2px;letter-spacing:0}\n.dst{display:inline-flex;align-items:center;gap:8px;margin:0 0 6px;font-size:14px;font-weight:600;color:var(--ink2)}\n.dst i{width:9px;height:9px;border-radius:50%;background:var(--line)}\n.shiftc.on .dst{color:var(--green)}\n.shiftc.on .dst i{background:var(--green);animation:beat 1.6s ease-in-out infinite}\n@keyframes beat{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--green) 45%,transparent)}50%{box-shadow:0 0 0 6px transparent}}\n/* the day strip: clinic hours 8am–11pm */\n.strip{margin:18px 0 6px}\n.track{position:relative;height:28px;border-radius:7px;background:repeating-linear-gradient(90deg,var(--sunk) 0 calc(100%/15 - 1px),var(--surface) calc(100%/15 - 1px) calc(100%/15))}\n.wseg{position:absolute;top:4px;bottom:4px;border-radius:5px;background:var(--green)}\n.wseg.live{background:repeating-linear-gradient(-45deg,var(--green) 0 6px,color-mix(in srgb,var(--green) 72%,var(--surface)) 6px 12px)}\n.shift{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:var(--ink2);opacity:.5}\n.now{position:absolute;top:-6px;bottom:-6px;width:2px;margin-left:-1px;background:var(--berry);border-radius:2px}\n.now::before{content:\"\";position:absolute;top:-4px;left:-3px;width:8px;height:8px;border-radius:50%;background:var(--berry)}\n.ticks{position:relative;height:18px;margin-top:6px}\n.ticks span{position:absolute;transform:translateX(-50%);font-size:11.5px;color:var(--ink2);font-variant-numeric:tabular-nums;font-stretch:85%}\n.worked{margin:6px 0 14px;font-size:14.5px;color:var(--ink2)}\n.worked b{color:var(--ink);font-weight:700}\n/* slide to clock */\n.slide{--p:0;position:relative;height:64px;border-radius:999px;background:var(--green2);display:flex;align-items:center;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}\n.slide.out{background:var(--berry2)}\n.sl-fill{position:absolute;inset:0;width:calc(56px + var(--p)*(100% - 56px));background:var(--green);border-radius:999px;opacity:.18}\n.slide.out .sl-fill{background:var(--berry)}\n.sl-text{position:relative;flex:1;text-align:center;padding-left:56px;font-weight:650;font-size:16px;color:var(--green);opacity:calc(1 - var(--p)*1.4)}\n.slide.out .sl-text{color:var(--berry)}\n.knob{position:absolute;left:4px;top:4px;width:56px;height:56px;border-radius:50%;border:0;background:var(--green);color:var(--on);display:grid;place-items:center;box-shadow:0 1px 2px rgba(0,0,0,.18),0 4px 10px color-mix(in srgb,var(--green) 30%,transparent);transition:transform .25s cubic-bezier(.2,.8,.2,1);cursor:grab;touch-action:none}\n.slide.out .knob{background:var(--berry);color:#fff}\n.slide.drag .knob{transition:none;cursor:grabbing}\n.slide.busy .sl-text{opacity:1}\n.slide:not(.out):not(.busy) .knob{animation:nudge 2.8s ease-in-out 1s infinite}\n@keyframes nudge{0%,70%,100%{transform:none}80%{transform:translateX(12px)}90%{transform:translateX(0)}85%{transform:translateX(6px)}}\n.slide.drag .knob{animation:none}\n.hint{font-size:13px;color:var(--ink2);margin:10px 0 0;text-align:center}\n.msg{margin:10px 0 0;color:var(--berry);font-size:14px;font-weight:600}\n.msg:empty,.okmsg:empty{display:none}\n.okmsg{margin:10px 0 0;color:var(--green);font-weight:600;font-size:14px}\n.month{margin:14px 2px 0;font-size:15px;color:var(--ink2)}\n.month b{color:var(--ink);font-weight:700}\n.month b.late{color:var(--amber)}\n.urg{display:flex;align-items:center;gap:10px;margin-top:14px;padding:13px 14px;border-radius:var(--r2);border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font-size:15px}\n.urg .ic{color:var(--berry)}\n.urg u{text-decoration:none;color:var(--berry);font-weight:600}\n\n/* ---------- ledger: one square per day ---------- */\n.ledger{background:var(--surface);border:1px solid var(--line);border-radius:var(--r3);padding:4px 16px}\n.lrow{padding:14px 0;border-bottom:1px solid var(--line)}\n.lrow:last-child{border:0}\n.lhead{display:flex;align-items:center;gap:10px}\n.ln{flex:1;font-weight:600;font-size:15px}\n.lv{font-size:14px;color:var(--ink2);white-space:nowrap}\n.lv b{font-size:22px;font-weight:780;font-stretch:75%;color:var(--ink);margin-right:2px;font-variant-numeric:tabular-nums}\n.cells{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;margin-top:10px}\n.cells i{aspect-ratio:1;border-radius:4px;border:1.5px solid var(--line);background:var(--surface)}\n.cells i.a{background:var(--green);border-color:var(--green)}\n.cells i.u{background:var(--sunk);border-color:var(--sunk)}\n.cells i.h{background:linear-gradient(90deg,var(--green) 50%,var(--surface) 50%);border-color:var(--green)}\n.cells i.p{border-color:var(--amber);background:repeating-linear-gradient(-45deg,var(--amber2) 0 3px,var(--surface) 3px 6px)}\n.lbar{height:10px;border-radius:5px;background:var(--sunk);margin-top:10px;display:flex;overflow:hidden}\n.lbar i{background:var(--green)}.lbar u{background:var(--amber)}\n.lp{margin:8px 0 0;font-size:13px;color:var(--amber);font-weight:600}\n\n/* ---------- tickets (requests) ---------- */\n.rq{display:flex;align-items:stretch;gap:0;width:100%;text-align:start;background:var(--surface);border:1px solid var(--line);border-radius:var(--r3);padding:0;margin-bottom:10px;color:var(--ink);overflow:hidden}\n.rq .stub{flex:none;width:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 0;color:#1d2422;background-image:linear-gradient(rgba(255,255,255,.42),rgba(255,255,255,.42))}\n.rq .stub b{font-size:28px;line-height:1;font-weight:800;font-stretch:72%}\n.rq .stub small{font-size:12.5px;font-weight:650}\n.rq .t{flex:1;padding:12px 12px 12px 14px;display:flex;flex-direction:column;gap:2px}\n.rq .t b{font-weight:650;font-size:15.5px}\n.rq .ex{font-size:13px;color:var(--green);font-weight:600;margin-top:2px}\n.rq .st{align-self:center;margin-right:12px}\n.st{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;border-radius:999px;padding:3px 9px 3px 8px;white-space:nowrap;line-height:1.3}\n.st::before{content:\"\";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.85}\n.st.pending{background:var(--amber2);color:var(--amber)}\n.st.approved{background:var(--green2);color:var(--green)}\n.st.rejected{background:var(--berry2);color:var(--berry)}\n.st.cancelled{background:var(--sunk);color:var(--ink2)}\n.st.cancelreq{background:var(--amber2);color:var(--amber)}\n.emp{text-align:center;padding:30px 16px}\n.emp i{width:52px;height:52px;border-radius:14px;background:var(--green2);color:var(--green);display:grid;place-items:center;margin:0 auto 12px}\n.emp b{display:block;font-size:16px}\n\n/* holidays */\n.hol{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}\n.hol:last-child{border:0}\n.hol b{font-weight:550}\n.hol span{color:var(--berry);white-space:nowrap;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}\n\n/* install banner */\n.install{display:flex;align-items:center;gap:12px;margin-top:16px}\n.install .t{flex:1;font-size:14px;color:var(--ink2)}\n.install .t b{display:block;font-size:15px;color:var(--ink)}\n\n/* manager */\n.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));text-align:start}\n.kpis div{padding:4px 10px;border-left:1px solid var(--line)}\n.kpis div:first-child{border:0;padding-left:0}\n.kpis b{display:block;font-size:30px;font-weight:760;font-stretch:72%;line-height:1;font-variant-numeric:tabular-nums}\n.kpis span{display:block;font-size:12px;line-height:1.3;color:var(--ink2);margin-top:4px}\n.qa{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line)}\n.qa:last-child{border:0;padding-bottom:4px}\n.qa .t{flex:1}\n.qa .t b{display:block;font-size:15px}\n.qa .act{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}\n.qa .btn{min-height:40px;padding:6px 14px;font-size:14px}\n.quick{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 0}\n.quick a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:var(--r2);border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font-size:14px;font-weight:600}\n.quick .ic{color:var(--green)}\n.ap{box-shadow:inset 3px 0 0 var(--amber)}\n.ap .act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}\n.ap .act input{flex:1 1 200px}\n.rep{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}\n.rep th,.rep td{padding:9px 6px;border-bottom:1px solid var(--line);text-align:end;white-space:nowrap}\n.rep th:first-child,.rep td:first-child{text-align:start;white-space:normal}\n.rep th{font-size:12.5px;color:var(--ink2);font-weight:600}\n.scroll{overflow-x:auto}\n\n/* forms */\n.lbl{display:block;font-size:13.5px;font-weight:600;margin:16px 0 6px;color:var(--ink)}\n.lbl small{font-weight:400;color:var(--ink2)}\n.lbl.f{margin-top:0}\n.fi{display:block;width:100%;min-height:48px;padding:11px 13px;border:1px solid var(--line2);border-radius:var(--r2);background:var(--surface);font-size:16px;transition:border-color .15s,box-shadow .15s}\n.fi::placeholder{color:color-mix(in srgb,var(--ink2) 70%,transparent)}\n.fi:hover{border-color:var(--ink2)}\n.fi:focus{border-color:var(--green);outline:0;box-shadow:0 0 0 3px color-mix(in srgb,var(--green) 18%,transparent)}\ntextarea.fi{resize:vertical;min-height:96px}\n.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}\n.ents{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:0 10px}\n.ents .lbl{font-size:13px}\n.wdays{display:flex;flex-wrap:wrap;gap:4px 16px}\n.cb{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:15px}\n.cb input{width:20px;height:20px;accent-color:var(--green);margin:0}\n.opt{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:1px solid var(--line);border-radius:var(--r2);background:var(--surface);margin-bottom:8px;text-align:start;font-size:15px;font-weight:500;color:var(--ink)}\n.opt .r{width:20px;height:20px;border-radius:50%;border:2px solid var(--ink2);flex:none;display:grid;place-items:center}\n.opt[aria-checked=true]{border-color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}\n.opt[aria-checked=true] .r{border-color:var(--green)}\n.opt[aria-checked=true] .r::after{content:\"\";width:10px;height:10px;border-radius:50%;background:var(--green)}\n.opt .av{margin-left:auto;color:var(--ink2);font-size:13px;font-weight:400;white-space:nowrap}\n.seg,.seg2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:var(--sunk);padding:4px;border-radius:var(--r2);margin-top:12px}\n.seg2{grid-template-columns:1fr 1fr}\n.seg.m0{margin:0}\n.seg button,.seg2 button{min-height:42px;border:0;border-radius:9px;background:none;font-size:14px;font-weight:600;color:var(--ink2)}\n.seg button[aria-pressed=true],.seg2 button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.12)}\n.files{margin-top:8px;display:grid;gap:6px}\n.fil{display:flex;align-items:center;gap:8px;font-size:14px;background:var(--sunk);border-radius:var(--r2);padding:10px 12px}\n.fil a{color:var(--green);font-weight:600}\n.fil .mu,.fil .lnk{margin-left:auto}\n.up{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:10px 14px;border:1.5px dashed var(--ink2);border-radius:var(--r2);cursor:pointer;font-size:15px;margin-top:4px}\n.up input{position:absolute;width:1px;height:1px;opacity:0}\n.note{display:flex;gap:9px;align-items:flex-start;background:var(--sunk);border-radius:var(--r1);box-shadow:inset 3px 0 0 var(--line2);padding:10px 12px 10px 14px;margin-top:12px;font-size:14px;line-height:1.45}\n.note>svg{flex:none;margin-top:1px;color:var(--ink2)}\n.chk{background:var(--surface);border:1px solid var(--line);border-radius:var(--r3);padding:14px 16px;margin-top:18px}\n.chk.s{margin-top:10px}\n.chk h3{font-size:16px;margin-bottom:8px}\n.chk dl{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:6px 10px;margin:0;font-size:14.5px}\n.chk dt{color:var(--ink2)}\n.chk dd{margin:0}\n\n/* apply wizard */\n.sh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}\n.sh h2{font-size:20px}\n.sh.m0{margin:0}\n.x{width:44px;height:44px;border-radius:var(--r2);border:1px solid var(--line);background:var(--surface);color:var(--ink);display:grid;place-items:center;flex:none}\n.x.g{background:none}\n.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0 20px}\n.steps div{border-top:3px solid var(--line);padding-top:7px;font-size:12.5px;color:var(--ink2)}\n.steps .on{border-color:var(--green);color:var(--ink);font-weight:650}\n.tgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.tcard{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:14px;border:1px solid var(--line);border-radius:var(--r3);background:var(--surface);color:var(--ink);text-align:start;min-height:108px}\n.tcard b{font-size:15px;line-height:1.25;font-weight:650}\n.tcard span:last-child{font-size:13px;color:var(--ink2)}\n.tcard.on{border-color:var(--green);box-shadow:inset 0 0 0 1.5px var(--green);background:color-mix(in srgb,var(--green2) 45%,var(--surface))}\n.wf{position:fixed;left:0;right:0;bottom:calc(70px + env(safe-area-inset-bottom));z-index:25;background:color-mix(in srgb,var(--paper) 94%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-top:1px solid var(--line)}\n.wf .in{max-width:640px;margin:0 auto;display:flex;justify-content:space-between;gap:10px;padding:10px 16px}\n.done{text-align:center;padding:30px 16px}\n.ok{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--green);color:var(--on);margin:0 auto 14px}\n\n/* calendars */\n.ctb{display:flex;align-items:center;gap:4px;margin-bottom:12px}\n.ctb h2{font-size:22px;flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-stretch:85%;font-weight:750}\n.ctb .btn{padding:8px 12px;min-height:40px}\n.ctb .ib{width:40px}\n.gr{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}\n.gr .dh{text-align:center;font-size:12px;font-weight:650;color:var(--ink2);padding:4px 0 8px}\n.dc{position:relative;min-height:56px;border:0;border-radius:10px;background:none;color:var(--ink);padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:15px;font-variant-numeric:tabular-nums}\n.dc .n{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-weight:550}\n.dc.rest{color:var(--ink2)}\n.dc.rest .n{font-weight:400}\n.dc.hol{color:var(--berry)}\n.dc.hol .n{font-weight:700;box-shadow:inset 0 0 0 1.5px var(--berry)}\n.dc.mine{background:var(--green2)}\n.dc.today .n{background:var(--green);color:var(--on);font-weight:700}\n.dc.sel{background:var(--sunk)}\n.dc.sel.mine{background:var(--green2);box-shadow:inset 0 0 0 1.5px var(--green)}\n.dc .bars{display:flex;gap:2px;flex-wrap:wrap;justify-content:center;width:100%;padding:0 4px}\n.dc .bars i{height:4px;flex:1 1 30%;max-width:44%;border-radius:2px}\n.dc .bars i.p{opacity:.45}\n.dc .more{font-size:11px;color:var(--ink2)}\n.c0{min-height:1px}\n.pick{padding:12px}\n.pick .dc{min-height:48px;justify-content:center}\n.pick .dc.on .n{background:var(--green);color:var(--on);font-weight:700;box-shadow:none}\n.pick .dc .dot{width:5px;height:5px;border-radius:50%;background:var(--amber);position:absolute;bottom:5px}\n.yr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px 14px}\n.ym{border:0;background:none;padding:0;text-align:start;color:var(--ink)}\n.ym b{display:block;font-size:15px;margin-bottom:6px;font-weight:700}\n.ym .gr{gap:1px}\n.ym span{font-size:10.5px;text-align:center;line-height:18px;border-radius:50%;color:var(--ink2);font-variant-numeric:tabular-nums}\n.ym span.w{color:var(--ink)}\n.ym span.h{background:var(--berry);color:#fff}\n.ym span.l{background:var(--green);color:var(--on)}\n.ym span.t{outline:1.5px solid var(--green)}\n.day h3{font-size:17px;margin:18px 0 10px}\n.ev{border-radius:var(--r2);padding:11px 13px;margin-bottom:8px;font-size:14.5px}\n.ev.h{background:var(--berry2)}\n.ev.h b{color:var(--berry)}\n.ev.l{background:var(--surface);border:1px solid var(--line);display:flex;align-items:center;gap:10px}\n.ev.l.p{border-style:dashed}\n.ev.l b{font-weight:650}\n.ev.l .mu{margin-left:auto}\n.swp{touch-action:pan-y;user-select:none;-webkit-user-select:none}\n.sl-r{animation:slr .22s ease-out}.sl-l{animation:sll .22s ease-out}\n@keyframes slr{from{opacity:.25;transform:translateX(36px)}to{opacity:1;transform:none}}\n@keyframes sll{from{opacity:.25;transform:translateX(-36px)}to{opacity:1;transform:none}}\n.swh{text-align:center;font-size:12.5px;color:var(--ink2);margin:10px 0 0}\n\n/* sheets & menu */\n.sheet{position:fixed;inset:0;z-index:50;display:none}\n.sheet.on{display:block}\n.sheet .bd{position:absolute;inset:0;background:rgba(10,20,18,.5)}\n.sheet .pn{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;background:var(--paper);border-radius:22px 22px 0 0;padding:18px 16px calc(22px + env(safe-area-inset-bottom));max-width:640px;margin:0 auto;animation:up .22s cubic-bezier(.2,.8,.2,1)}\n@keyframes up{from{transform:translateY(24px);opacity:.6}to{transform:none;opacity:1}}\n.sheet.full .pn{top:0;max-height:none;border-radius:0;padding-top:calc(16px + env(safe-area-inset-top))}\n.mi{display:flex;align-items:center;gap:14px;padding:12px 12px;border-radius:var(--r2);color:var(--ink);text-decoration:none;font-size:15.5px}\n.mi:hover{background:var(--surface)}\n.mi .ic{color:var(--ink2)}\n.mi[aria-current]{background:var(--surface);font-weight:650}\n.mi[aria-current] .ic{color:var(--green)}\nbutton.mi{border:0;background:none;width:100%;text-align:start;font:inherit;cursor:pointer}\n.mg{font-size:13px;font-weight:600;color:var(--ink2);margin:20px 12px 4px}\n.foot{border-top:1px solid var(--line);margin-top:20px;padding-top:16px}\n\n/* bottom bar: apply is a labelled pill, not a floating circle */\n.nav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:color-mix(in srgb,var(--surface) 94%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}\n.nav .in{max-width:640px;margin:0 auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;height:66px;padding:0 4px}\n.nav a,.nav button{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--ink2);font-size:11.5px;font-weight:550;text-decoration:none;background:none;border:0;padding:6px 0;min-height:56px;justify-content:center;letter-spacing:.005em}\n.nav [aria-current]{color:var(--green);font-weight:650}\n.nav [aria-current] .ic{color:var(--green)}\n.nav [aria-current]:not(.fab)::before{content:\"\";position:absolute;top:0;width:22px;height:2.5px;border-radius:0 0 3px 3px;background:var(--green)}\n.nav .fab{color:var(--green);font-weight:650}\n.nav .fab i{display:grid;place-items:center;width:46px;height:30px;border-radius:10px;background:var(--green);color:var(--on)}\n.nav .fab .ic{width:20px;height:20px;color:var(--on)}\n.nav .fab[aria-current] .ic{color:var(--on)}\n\n/* login */\n.login{max-width:400px;margin:0 auto;padding:28px 20px 40px}\n.lgb{display:flex;align-items:center;gap:12px;margin:8px 0 40px}\n.lgo{width:44px;height:44px;border-radius:12px;flex:none}\n.lgb span{display:flex;flex-direction:column;line-height:1.2}\n.lgb b{font-size:16px;font-weight:650}\n.lgb small{font-size:13px;color:var(--ink2)}\n.login .sub{margin-bottom:8px}\n.lgm{margin:22px 0 0}\n.login .h1{font-size:28px;font-stretch:92%;font-weight:700}\n.foot2{margin-top:28px;font-size:12.5px;padding-top:16px;border-top:1px solid var(--line)}\n#loginMsg{margin:12px 0 0;color:var(--berry);font-size:14px;font-weight:600}\n#loginMsg:empty{display:none}\n\n/* toast */\n.toast{position:fixed;left:50%;bottom:calc(82px + env(safe-area-inset-bottom));transform:translate(-50%,16px);background:var(--ink);color:var(--paper);padding:12px 18px;border-radius:var(--r2);font-size:14.5px;font-weight:600;box-shadow:0 6px 20px rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:60;max-width:calc(100% - 32px);text-align:center}\n.toast.on{opacity:1;transform:translate(-50%,0)}\n.toast:empty{display:none}\n\n@media(max-width:360px){.tm{font-size:54px}.hello{font-size:27px}.cells{gap:3px}}\n@media(min-width:700px){main{padding-top:20px}.hello{font-size:40px}}\n\n/* attendance checks */\n.nw{display:flex;gap:8px;align-items:flex-start;margin:10px 0 0;font-size:14px;line-height:1.4}\n.nw svg{flex:none;margin-top:2px}\n.nwok{color:var(--green)}\n.nwno{color:var(--berry);background:var(--berry2);border-radius:var(--r1);box-shadow:inset 3px 0 0 var(--berry);padding:10px 12px 10px 14px}\n.nwno b{font-weight:700}\n.flags{padding:4px 16px}\n.fl{display:flex;gap:12px;padding:14px 0;border-top:1px solid var(--line)}\n.fl:first-child{border-top:0}\n.flic{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--berry2);color:var(--berry)}\n.fl .t{flex:1;min-width:0}\n.fl .t>b{display:block}\n.fl ul{margin:6px 0 0;padding:0 0 0 18px;color:var(--berry);font-size:14px;font-weight:600}\n.fl ul .mu{font-weight:400}\n.fl .act{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n.addr{font-variant-numeric:tabular-nums;word-break:break-all;font-size:14px}\n.nethere .addr{font-size:17px;font-weight:650;margin:2px 0 4px}\n.hol b .addr{display:block;font-weight:400;color:var(--ink2)}\n\n.dc.peak{box-shadow:inset 0 -3px 0 var(--amber)}\n\n/* leave balances */\n.bal .bt{margin:12px 0 4px}\n.br{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}\n.br:first-child{border-top:0}\n.bv{font-size:14px;color:var(--ink2);white-space:nowrap}\n.bv b{font-size:20px;font-stretch:80%;font-weight:750;color:var(--ink);margin-right:3px}\n.bv b.warn{color:var(--berry)}\n.bs{grid-column:1/-1;font-size:13px;padding-left:38px}\n.recs{margin-top:6px;border-top:1px solid var(--line)}\n.rr{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:11px 0;color:var(--ink);font:inherit}\n.rr .t{flex:1;min-width:0;display:flex;flex-direction:column}\n.rr .t .mu{font-size:13px}\n\n/* payslips */\n.plist{padding:4px 16px}\n.pm{display:flex;align-items:center;gap:12px;width:100%;padding:14px 0;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left}\n.pm:last-child{border-bottom:0}\n.pm span{flex:1;display:flex;flex-direction:column}.pm small{color:var(--ink2)}\n.steps2{padding-left:20px;line-height:1.6}\n.ptab{margin-top:12px;border-top:1px solid var(--line)}\n.pr{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}\n.pr>b:first-child{flex:1 1 100%}\n.pr em{color:var(--amber);font-style:normal;font-size:13px}\n.pa{margin-left:auto;display:flex;gap:14px}\n.slipbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}\n.slip{background:#fff;color:#14211f;border:1px solid var(--line);border-radius:var(--r2);padding:22px 18px;font-size:13.5px;line-height:1.45}\n.slip .sh1{text-align:center;border-bottom:2px solid #0b5d55;padding-bottom:10px}\n.slip .sh1 h2{margin:0;font-size:19px;letter-spacing:.02em;color:#0b5d55}\n.slip .sh1 p{margin:2px 0 0;font-size:12px;color:#51625e}\n.slip .st1{text-align:center;margin:14px 0 10px;font-size:15px;letter-spacing:.14em}\n.sinfo{display:grid;grid-template-columns:1fr;gap:6px 24px;margin-bottom:14px}\n.sinfo dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:0}\n.sinfo dt{color:#51625e}.sinfo dd{margin:0;font-weight:600}\n.scols{display:grid;grid-template-columns:1fr;gap:14px}\n.slip h4{display:flex;justify-content:space-between;margin:0 0 4px;padding:6px 8px;background:#e3eae7;font-size:12px;letter-spacing:.06em;text-transform:uppercase}\n.sr{display:flex;justify-content:space-between;gap:10px;padding:4px 8px;border-bottom:1px solid #e3eae7}\n.sr b{font-variant-numeric:tabular-nums;font-weight:600}\n.sr.tot{border-bottom:0;border-top:1.5px solid #14211f;margin-top:2px;font-weight:700}\n.sr.claim{margin-top:10px;border:1px solid #d2dcd9}\n.snet{display:flex;justify-content:space-between;align-items:baseline;margin:12px 0;padding:10px 12px;background:#0b5d55;color:#fff;font-weight:700}\n.snet b{font-size:20px;font-variant-numeric:tabular-nums}\n.ser{margin-top:8px}\n.srem{margin-top:12px;font-size:12px;color:#51625e}.srem p{margin:2px 0}\n.ssig{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:26px}\n.ssig div{display:flex;flex-direction:column;gap:4px;font-size:12px}\n.ssig i{display:block;height:34px;border-bottom:1px solid #14211f}\n@media (min-width:560px){.sinfo,.scols{grid-template-columns:1fr 1fr}}\n@media print{\n  @page{size:A4;margin:14mm}\n  body{background:#fff!important}\n  header.top,#nav,.noprint,#toast,#sheet{display:none!important}\n  main#view{padding:0!important;margin:0!important;max-width:none!important}\n  .slip{border:0;padding:0;font-size:12px}\n  .sinfo,.scols{grid-template-columns:1fr 1fr}\n  .snet,.slip h4{-webkit-print-color-adjust:exact;print-color-adjust:exact}\n}\n\n.psum{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}\n.psum div{background:var(--sunk);border-radius:var(--r1);padding:10px 12px;display:flex;flex-direction:column;gap:2px}\n.psum span{font-size:12.5px;color:var(--ink2)}.psum b{font-size:16px;font-variant-numeric:tabular-nums}\n.slips .slip+.slip{margin-top:16px}\n@media print{.slips .slip+.slip{break-before:page;margin-top:0}}\n\n.sdoc .sdm{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:8px;font-size:14px}\n.sdoc .sdm b{flex:1 1 100%}\n.sdoc .sdm .lnk{margin-left:auto}\n\n/* activity log */\n.lg{padding:2px 16px}\n.le{display:grid;grid-template-columns:44px 1fr auto;gap:10px;padding:11px 0;border-top:1px solid var(--line);font-size:14px;align-items:start}\n.le:first-child{border-top:0}\n.le time{font-variant-numeric:tabular-nums;color:var(--ink2);font-weight:600;padding-top:1px}\n.le small{display:block;color:var(--ink2);font-size:12.5px;margin-top:2px}\n.le em{display:inline-block;margin:4px 6px 0 0;padding:1px 8px;border-radius:99px;background:var(--berry2);color:var(--berry);font-style:normal;font-size:12px;font-weight:600}\n.le .lk{font-size:11.5px;color:var(--ink2);white-space:nowrap;padding-top:2px}\n.le.bad time{color:var(--berry)}\n@media (max-width:420px){.le .lk{display:none}.le{grid-template-columns:44px 1fr}}\n\n/* attendance, staff, settings (manager) */\n.ar{display:flex;flex-wrap:wrap;gap:6px 14px;padding:12px 0;border-top:1px solid var(--line)}\n.ar:first-child{border-top:0}\n.ar .t{flex:1 1 100%;display:flex;gap:8px;align-items:baseline}\n.ar .av{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14px}\n.ar em,.rcd em{display:inline-block;padding:1px 8px;border-radius:99px;font-style:normal;font-size:12px;font-weight:600;margin:4px 6px 0 0}\nem.lt{background:var(--berry2);color:var(--berry)}\nem.mn{background:var(--amber2);color:var(--amber)}\n.recl{padding:2px 16px}\n.rcd{display:grid;grid-template-columns:58px 1fr auto;gap:10px;padding:11px 0;border-top:1px solid var(--line);font-size:14px;align-items:start}\n.rcd:first-child{border-top:0}\n.rcd time{font-size:12.5px;color:var(--ink2);font-variant-numeric:tabular-nums;line-height:1.35}\n.rcd small{display:block;color:var(--ink2);font-size:12.5px}\n.rcd.vd{opacity:.55}.rcd.vd b,.rcd.vd span{text-decoration:line-through}\n.pp.off{opacity:.65}\n.pa2{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.cb{display:flex;gap:10px;align-items:flex-start;font-size:14.5px}\n.mt8{margin-top:8px}\n\n.pask{display:flex;gap:12px;align-items:flex-start;background:var(--green2);border-color:transparent}\n.pask>svg{color:var(--green)}\n.pask>svg{flex:none;color:var(--green);margin-top:2px}\n.pask b{display:block}\n\n.mo{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:11px 0;border-top:1px solid var(--line)}\n.mo .t{display:flex;flex-direction:column;gap:2px;min-width:0}\n.card>.mu+.mo{border-top:0}\n.btn.sm{padding:7px 12px;font-size:14px;min-height:0;flex:none;white-space:nowrap}\n\n/* prepare payroll */\n.prc .two{margin-top:2px}\n.hint2{margin:6px 0 0;font-size:12.5px;line-height:1.45;color:var(--ink2)}\n.hint2 .lnk{font-size:12.5px}\n.prres{margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--bg,#eef2f1)}\n.prl{display:flex;justify-content:space-between;gap:12px;padding:4px 0;font-size:14px}\n.prl small{color:var(--ink2);font-size:12px}\n.prl b{white-space:nowrap;font-variant-numeric:tabular-nums}\n.prl.net{border-top:1px solid var(--line);margin-top:4px;padding-top:8px;font-size:16px}\n.prl.net b{font-size:19px}\n.note.warnn{color:var(--berry);background:var(--berry2);box-shadow:inset 3px 0 0 var(--berry)}\n.note.warnn>svg{color:var(--berry)}\n.prrules summary{cursor:pointer;list-style:revert}\n.prcta{border:1.5px solid var(--green)}\n.tally{display:grid;grid-template-columns:1fr auto;gap:2px 12px;margin:2px 0 6px;padding:8px 10px;border-radius:10px;background:var(--bg,#eef2f1)}\n.tally b{text-align:right;font-variant-numeric:tabular-nums;color:var(--ink)}\n.tally>:nth-last-child(-n+2){border-top:1px solid var(--line);padding-top:3px;margin-top:2px}\n\n/* roster */\n.shl{padding:6px 16px}\n.shr{display:grid;grid-template-columns:72px 1fr;gap:2px 10px;padding:9px 0;border-top:1px solid var(--line);font-size:14.5px;align-items:baseline}\n.shr:first-child{border-top:0}\n.shr span{color:var(--ink2)}\n.shr small{grid-column:2;color:var(--ink2);font-size:12.5px}\n.shr.off b{color:var(--ink2);font-weight:500}\n.shr.chg b,.ror.chg b{color:var(--green)}\n.rod{padding:12px 14px}\n.rod.today{border:1.5px solid var(--green)}\n.rod h3{margin:0 0 6px}\n.ror{display:grid;grid-template-columns:1fr auto;gap:2px 10px;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:10px 2px;font:inherit;color:inherit;cursor:pointer;align-items:baseline}\n.ror:first-of-type{border-top:0}\n.ror b{font-variant-numeric:tabular-nums}\n.ror small{grid-column:1/3;color:var(--ink2);font-size:12.5px}\n.ror.off b{color:var(--ink2);font-weight:500}\n.ror:focus-visible{outline:2px solid var(--green);outline-offset:2px;border-radius:8px}\n\n/* reception code */\n.kcb{margin-top:10px}\n.kci{font-size:22px;letter-spacing:.3em;text-align:center;font-variant-numeric:tabular-nums;max-width:220px}\nbody.kiosk{margin:0;min-height:100vh;background:#0d6b63;color:#fff;display:flex;align-items:center;justify-content:center}\n.kio{text-align:center;padding:24px;width:min(92vw,760px)}\n.kio .kc{margin:0;opacity:.85;font-size:clamp(16px,2.4vw,22px)}\n.kio h1{margin:6px 0 18px;font-size:clamp(28px,5vw,48px);font-weight:750}\n.kio .kd{margin:0;white-space:nowrap;font-size:clamp(56px,14vw,170px);font-weight:800;letter-spacing:.06em;font-variant-numeric:tabular-nums;line-height:1}\n.kbar{height:10px;border-radius:99px;background:rgba(255,255,255,.22);margin:26px auto 22px;overflow:hidden;max-width:520px}\n.kbar i{display:block;height:100%;background:#fff;border-radius:99px;transition:width .25s linear}\n.kio .kh{font-size:clamp(16px,2.4vw,22px);margin:0 auto;max-width:560px;line-height:1.45}\n.kio .kt{margin-top:18px;opacity:.75;font-size:clamp(16px,2.2vw,20px);font-variant-numeric:tabular-nums}\n@media (prefers-reduced-motion:reduce){.kbar i{transition:none}}\n.card>.mo:first-child{border-top:0;padding-top:2px}\n\n/* privacy notice */\n.pvn h2{margin:18px 0 6px}.pvn h2:first-child{margin-top:0}\n.pvn p,.pvn li{font-size:15px;line-height:1.55;margin:0}\n.pvn ul{margin:0;padding-left:20px;display:grid;gap:6px}\n.rohl{margin:0 0 6px;font-size:14px;font-weight:600;color:var(--berry)}\n.rod.closed{background:var(--berry2)}\n.bkl{margin:10px 0 0}.bkl summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:6px 0}\n\n/* refresh: small fixes */\n.sub+.lbl,.sub+label.lbl.f{margin-top:20px}\n.kci::placeholder{letter-spacing:.04em;font-size:16px}\n.card>.mo:first-child,.card>.mu+.mo{border-top:0}\n.rq>.chip{margin:14px 0 0 14px;align-self:flex-start}\n.rq>.btn.d{align-self:center;min-height:36px;padding:6px 12px;margin-right:4px;color:var(--green)}\n.card+.h2,.rq+.h2,.card+h2.h2{display:block;margin:26px 2px 10px}\nbody:has(#login:not([hidden])) .top{display:none}\n\n/* App settings */\nhtml[data-size=l]{zoom:1.1}html[data-size=xl]{zoom:1.2}\n.seg.n2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.prf .lbl{margin-top:20px}.prf .lbl.f{margin-top:0}\n.prf .hint2{margin:10px 2px 0}\n.prv{margin:14px 0 0;padding:12px 14px;border-radius:var(--r2);background:var(--sunk);font-size:15.5px}\n.sws{padding-top:4px;padding-bottom:4px}.sws[aria-busy=true]{opacity:.55;pointer-events:none}\n.swr{display:flex;align-items:center;gap:16px;justify-content:space-between;padding:14px 0;cursor:pointer}\n.swr+.swr{border-top:1px solid var(--line)}\n.swr b{display:block;font-weight:600}.swr small{display:block;margin-top:2px;color:var(--ink2);font-size:13px;line-height:1.35}\n.swr input{appearance:none;-webkit-appearance:none;flex:none;width:46px;height:28px;margin:0;border-radius:14px;background:var(--line2);position:relative;cursor:pointer;transition:background .18s}\n.swr input::after{content:\"\";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .18s}\n.swr input:checked{background:var(--green)}.swr input:checked::after{transform:translateX(18px)}\n.swr input:focus-visible{outline:2px solid var(--green);outline-offset:2px}\n.sws .hint2{margin:4px 0 12px}\n@media (prefers-reduced-motion:reduce){.swr input,.swr input::after{transition:none}}\n.sub+.h2{margin-top:26px}\n.seg button[aria-pressed=true],.seg2 button[aria-pressed=true]{background:light-dark(#fff,#34413d)}\n\n/* ===================== Glass layer ===================== */\n:root{\n--paper:light-dark(#edf2f1,#091113);\n--a1:light-dark(#aee0cf,#0e3a34);--a2:light-dark(#c2d8f6,#13264a);--a3:light-dark(#dacff6,#261d41);--a4:light-dark(#f3e2cd,#0d2c28);\n--glass:light-dark(rgba(255,255,255,.5),rgba(24,34,36,.52));\n--glass2:light-dark(rgba(255,255,255,.8),rgba(36,48,50,.7));\n--gsunk:light-dark(rgba(18,52,47,.055),rgba(255,255,255,.055));\n--rim:light-dark(rgba(255,255,255,.85),rgba(255,255,255,.085));\n--edge:light-dark(rgba(20,46,42,.07),rgba(0,0,0,.4));\n--shc:light-dark(rgba(24,62,56,.22),rgba(0,0,0,.6));\n--hi:light-dark(rgba(255,255,255,.7),rgba(255,255,255,.05));\n--line:light-dark(rgba(20,44,40,.085),rgba(255,255,255,.075));\n--line2:light-dark(rgba(20,44,40,.15),rgba(255,255,255,.13));\n--sw:light-dark(#d3dbd8,#3a4644);\n--blur:saturate(175%) blur(22px);\n--r2:14px;--r3:22px}\nhtml{background:var(--paper);min-height:100%}\nbody{background:transparent}\nbody::before{content:\"\";position:fixed;inset:-12vmax;z-index:-1;pointer-events:none;background:\n radial-gradient(40vmax 34vmax at 14% 10%,var(--a1),transparent 70%),\n radial-gradient(36vmax 30vmax at 90% 16%,var(--a2),transparent 70%),\n radial-gradient(42vmax 36vmax at 80% 64%,var(--a3),transparent 70%),\n radial-gradient(38vmax 32vmax at 12% 90%,var(--a4),transparent 70%),var(--paper)}\n\n/* panels */\n.card,.shiftc,.ledger,.rq,.chk,.tcard,.opt,.ev.l,.urg,.login #loginForm,.login #mgrForm{\n background:var(--glass);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);\n border:1px solid var(--rim);box-shadow:inset 0 1px 0 var(--hi),0 0 0 .5px var(--edge),0 14px 34px -22px var(--shc)}\n.card{padding:18px}\n.rq{border-radius:var(--r3)}\n.opt{border-radius:16px}\n.ev.l{border-radius:16px}\n.urg{border-radius:18px}\n.login #loginForm,.login #mgrForm{border-radius:24px;padding:20px 18px 14px;margin-top:20px}\n.login #loginForm .lbl:first-of-type,.login #mgrForm .lbl:first-of-type{margin-top:0}\n.sheet .card,.sheet .chk,.sheet .opt,.sheet .ev.l{-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 1px 0 var(--hi),0 0 0 .5px var(--edge)}\n\n/* type: Apple Health-like section titles */\n.h1{font-size:31px;font-weight:720;font-stretch:94%;letter-spacing:-.025em}\n.hello{font-size:33px;font-weight:720}\n.h2{font-size:19px;font-weight:700;letter-spacing:-.015em}\n.sec{margin:32px 4px 12px}\n.card+.h2,.sub+.h2{margin:30px 4px 12px}\n\n/* controls */\n.btn{border:1px solid var(--rim);background:var(--glass2);box-shadow:inset 0 1px 0 var(--hi),0 0 0 .5px var(--edge),0 4px 12px -8px var(--shc);border-radius:var(--r2)}\n.btn.p{border-color:transparent;color:var(--on);background:linear-gradient(180deg,color-mix(in srgb,var(--green) 84%,#fff),var(--green));box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 8px 18px -10px color-mix(in srgb,var(--green) 80%,transparent)}\n.btn.p:hover{background:linear-gradient(180deg,var(--green),var(--green-d))}\n.btn.p:disabled{opacity:.45;box-shadow:none}\n.x{border:1px solid var(--rim);background:var(--glass2);border-radius:14px}\n.fi{background:var(--glass2);border:1px solid var(--line2);border-radius:var(--r2)}\n.seg,.seg2{background:var(--gsunk);border-radius:16px}\n.seg button,.seg2 button{border-radius:12px}\n.seg button[aria-pressed=true],.seg2 button[aria-pressed=true]{background:var(--glass2);box-shadow:inset 0 1px 0 var(--hi),0 0 0 .5px var(--edge),0 4px 10px -6px var(--shc)}\n.quick a{border:1px solid var(--rim);background:var(--glass);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);border-radius:999px;box-shadow:0 0 0 .5px var(--edge)}\n.tcard{border-radius:20px}\n.tcard.on{background:color-mix(in srgb,var(--green2) 70%,transparent);border-color:color-mix(in srgb,var(--green) 40%,transparent);box-shadow:inset 0 0 0 1.5px var(--green),0 14px 30px -22px var(--shc)}\n.note{background:var(--gsunk);border-radius:12px}\n.note.warnn{background:color-mix(in srgb,var(--berry2) 82%,transparent)}\n.pask{background:color-mix(in srgb,var(--green2) 74%,transparent);border-color:var(--rim)}\n.prv{background:var(--gsunk)}\n.swr input{background:var(--sw)}\n.cells i{background:var(--glass2)}\n.mi:hover,.mi[aria-current]{background:var(--glass2)}\n\n/* the clock card */\n.shiftc{border-radius:28px;padding:22px 18px 18px}\n.shiftc.on{background:linear-gradient(160deg,color-mix(in srgb,var(--green2) 78%,transparent),var(--glass) 62%)}\n.shiftc.on .dst i{background:var(--green);animation:breathe 3.4s ease-in-out infinite}\n@keyframes breathe{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--green) 40%,transparent)}50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--green) 0%,transparent)}}\n.track{border-radius:9px;background:repeating-linear-gradient(90deg,var(--gsunk) 0 calc(100%/15 - 1.5px),transparent calc(100%/15 - 1.5px) calc(100%/15))}\n.slide{background:color-mix(in srgb,var(--green) 10%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--green) 18%,transparent)}\n.slide.out{background:color-mix(in srgb,var(--berry) 9%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--berry) 18%,transparent)}\n.knob{background:linear-gradient(180deg,color-mix(in srgb,var(--green) 80%,#fff),var(--green));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px -6px color-mix(in srgb,var(--green) 75%,transparent)}\n.slide.out .knob{background:linear-gradient(180deg,color-mix(in srgb,var(--berry) 82%,#fff),var(--berry));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px -6px color-mix(in srgb,var(--berry) 75%,transparent)}\n\n/* top bar and floating tab bar */\n.top{background:color-mix(in srgb,var(--paper) 50%,transparent);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur)}\n.nav{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;padding-bottom:0;border:1px solid var(--rim);border-radius:28px;background:var(--glass2);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);box-shadow:inset 0 1px 0 var(--hi),0 0 0 .5px var(--edge),0 18px 40px -16px var(--shc)}\n.nav .in{height:66px;padding:0 6px}\n.nav [aria-current]:not(.fab)::before{top:7px;bottom:7px;left:4px;right:4px;width:auto;height:auto;border-radius:20px;background:color-mix(in srgb,var(--green2) 85%,transparent);z-index:-1}\n.nav .fab i{border-radius:14px;width:48px;height:32px;background:linear-gradient(180deg,color-mix(in srgb,var(--green) 82%,#fff),var(--green));box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 14px -6px color-mix(in srgb,var(--green) 80%,transparent)}\nmain{padding-bottom:calc(128px + env(safe-area-inset-bottom))}\n.wf{left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;border:1px solid var(--rim);border-radius:22px;background:var(--glass2);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);box-shadow:0 0 0 .5px var(--edge),0 14px 30px -18px var(--shc)}\n.wf .in{padding:10px 12px}\n.toast{bottom:calc(92px + env(safe-area-inset-bottom));border-radius:16px;background:color-mix(in srgb,var(--ink) 84%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\n\n/* sheets */\n.sheet .bd{background:rgba(8,22,20,.26);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}\n.sheet .pn{background:color-mix(in srgb,var(--paper) 76%,transparent);-webkit-backdrop-filter:saturate(180%) blur(30px);backdrop-filter:saturate(180%) blur(30px);border-top:1px solid var(--rim);border-radius:28px 28px 0 0;box-shadow:0 -20px 50px -30px var(--shc)}\n.sheet.full .pn{border-radius:0}\n\n@media (prefers-reduced-motion:reduce){.shiftc.on .dst i{animation:none}}\n/* solid panels where glass isn't possible or wanted */\n@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){:root{--glass:light-dark(rgba(255,255,255,.9),rgba(24,34,36,.94));--glass2:light-dark(#fff,#243032)}.sheet .pn{background:var(--paper)}}\n@media (prefers-reduced-transparency:reduce){:root{--glass:light-dark(#fff,#18222a);--glass2:light-dark(#fff,#243032);--blur:none}.sheet .pn{background:var(--paper)}.nav,.top,.wf{background:var(--glass2)}}\n@media print{body::before{display:none}html{background:#fff}.card,.chk,.rq{-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;background:#fff}}\n/* signing payslips */\n.sgbox{position:relative;margin-top:14px;height:190px;border-radius:18px;background:#fbfcfb;border:1px solid var(--line2);box-shadow:inset 0 1px 3px rgba(20,44,40,.08);overflow:hidden}\n.sgbox::after{content:\"\";position:absolute;left:22px;right:22px;bottom:46px;border-bottom:1.5px dashed #b9c4c0;pointer-events:none}\n.sgbox canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair;z-index:1}\n.sgx{position:absolute;left:24px;bottom:22px;font-size:13px;color:#8a9692;pointer-events:none}\n.sgbox.inked .sgx{opacity:0}\n.sgbox.saved{display:grid;place-items:center;padding:14px}\n.sgbox.saved::after{display:none}\n.sgbox.saved img{max-width:100%;max-height:150px}\n.ssig i{position:relative}\n.ssig i img{position:absolute;left:0;bottom:-8px;height:60px;max-width:100%;object-fit:contain;object-position:left bottom}\n.pr em.sgd{font-style:normal;font-size:12px;font-weight:600;color:var(--green)}\n.cb.agr{align-items:flex-start;margin-top:14px;padding:12px 14px;border-radius:14px;background:var(--gsunk);font-size:14.5px;line-height:1.45}\n.cb.agr input{margin-top:3px}\n.pm em.tosign{font-style:normal;font-weight:650;color:var(--amber)}\n.pr em.sgw{font-style:normal;font-size:12px;font-weight:600;color:var(--amber)}\n.pr em.sgq{font-style:normal;font-size:12px;font-weight:600;color:var(--berry)}\n", "sw.js": "// Staff app service worker: lets the app be installed and shows a clear message when offline.\n// It never caches staff data or API answers.\nconst OFFLINE = '<!doctype html><html lang=\"ms\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Tiada sambungan</title></head><body style=\"font:16px system-ui,sans-serif;text-align:center;padding:60px 20px;color:#10302d;background:#f3f7f6\"><h1 style=\"font-size:22px\">Tiada sambungan internet</h1><p>No internet connection.</p><p>Semak data / Wi-Fi dan cuba lagi.<br>Check your data or Wi-Fi and try again.</p></body></html>';\nself.addEventListener('install', (e) => { self.skipWaiting(); });\nself.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });\nself.addEventListener('fetch', (e) => {\n  if (e.request.mode !== 'navigate') return;\n  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));\n});\n\n// Notifications from the clinic (leave decisions, payslips, manager alerts)\nconst ICON = 'https://klinikalbaghdadi.com/img/apple-touch-icon.png';\nself.addEventListener('push', (e) => {\n  let d = {};\n  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }\n  e.waitUntil(self.registration.showNotification(d.title || 'Klinik Dr. Al Baghdadi', { body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag, icon: ICON, data: { url: d.url || '/#home' } }));\n});\nself.addEventListener('notificationclick', (e) => {\n  e.notification.close();\n  const url = new URL((e.notification.data && e.notification.data.url) || '/#home', self.location.origin).href;\n  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {\n    for (const w of ws) {\n      if (new URL(w.url).origin === self.location.origin) { return w.focus().then((f) => (f && f.navigate ? f.navigate(url).catch(() => f) : f)); }\n    }\n    return self.clients.openWindow(url);\n  }));\n});\n", "reset.html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"referrer\" content=\"no-referrer\"/><meta name=\"theme-color\" content=\"#08332f\"/><title>Reset admin password | Klinik Dr. Al Baghdadi</title><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"stylesheet\" href=\"/style.css\"/><script src=\"/reset.js\" defer></script></head><body class=\"admin\"><div class=\"adm-band\" aria-hidden=\"true\"></div><div class=\"adm-top\"><header class=\"bar\"><img src=\"/icon.svg\" alt=\"\"/><div class=\"t\"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div></header></div><main class=\"wrap wide\"><section class=\"login\"><div class=\"card\"><img class=\"logo\" src=\"/icon.svg\" alt=\"\"/><h1 id=\"title\">Forgot admin password</h1>\n<div id=\"ask\"><p class=\"sub\">We will email a reset link to the registered clinic email (<b id=\"mailHint\">dr.alb…@gmail.com</b>). The link works for 30 minutes.</p><button class=\"btn block mt16\" id=\"sendBtn\" type=\"button\">Send reset link</button></div>\n<form id=\"setForm\" hidden><p class=\"sub\">Choose a new admin password (at least 10 characters). All other admin sessions will be signed out.</p><input type=\"text\" name=\"username\" autocomplete=\"username\" value=\"admin\" hidden/><label for=\"pw\">New password</label><input id=\"pw\" type=\"password\" autocomplete=\"new-password\" minlength=\"10\" required/><label for=\"pw2\">Repeat new password</label><input id=\"pw2\" type=\"password\" autocomplete=\"new-password\" minlength=\"10\" required/><button class=\"btn block mt16\" type=\"submit\" id=\"setBtn\">Save new password</button></form>\n<div id=\"msg\" class=\"msg\" hidden></div></div><p class=\"login-foot\"><a href=\"/admin\">Back to admin sign-in</a></p></section></main></body></html>\n", "reset.js": "(()=>{\nconst $=id=>document.getElementById(id);\nconst say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};\nconst post=(p,b)=>fetch('/api/admin/'+p,{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.json().catch(()=>({})).then(j=>Object.assign(j,{_status:r.status})));\naddEventListener('hashchange',()=>{if(/[#&]t=/.test(location.hash))location.reload()});\nconst tok=(location.hash.match(/[#&]t=([a-f0-9]{48})/)||[])[1];\nif(tok){\n  history.replaceState(null,'',location.pathname);\n  $('title').textContent='Set a new password';$('ask').hidden=true;$('setForm').hidden=false;$('pw').focus();\n}\n$('sendBtn').addEventListener('click',()=>{\n  const b=$('sendBtn');b.disabled=true;say('');\n  post('reset-request').then(j=>{\n    if(j.error){say(j.error);b.disabled=false;return}\n    say('If the clinic email is registered, a reset link has been sent. Check the inbox (and Spam folder) in a few minutes.',true);\n    b.textContent='Link sent';\n  }).catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n$('setForm').addEventListener('submit',e=>{\n  e.preventDefault();say('');\n  const p=$('pw').value;\n  if(p.length<10)return say('The password must be at least 10 characters.');\n  if(p!==$('pw2').value)return say('The passwords do not match.');\n  const b=$('setBtn');b.disabled=true;\n  post('reset',{token:tok,password:p}).then(j=>{\n    if(j.error){say(j.error);b.disabled=false;return}\n    $('pw').value=$('pw2').value='';\n    say('Admin password changed. Opening admin…',true);\n    setTimeout(()=>location.href='/admin',1200);\n  }).catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n})();\n", "verify.html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\"/><meta name=\"robots\" content=\"noindex, nofollow\"/><meta name=\"referrer\" content=\"no-referrer\"/><meta name=\"theme-color\" content=\"#08332f\"/><title>Admin sign-in code | Klinik Dr. Al Baghdadi</title><link rel=\"icon\" href=\"/icon.svg\" type=\"image/svg+xml\"/><link rel=\"stylesheet\" href=\"/style.css\"/><script src=\"/verify.js\" defer></script></head><body class=\"admin\"><div class=\"adm-band\" aria-hidden=\"true\"></div><div class=\"adm-top\"><header class=\"bar\"><img src=\"/icon.svg\" alt=\"\"/><div class=\"t\"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div></header></div><main class=\"wrap wide\"><section class=\"login\"><div class=\"card\"><img class=\"logo\" src=\"/icon.svg\" alt=\"\"/><h1>Enter the 6-digit code</h1><p class=\"sub\">We sent a sign-in code to the clinic email (<b>dr.alb…@gmail.com</b>). It is valid for 10 minutes.</p><form id=\"codeForm\" autocomplete=\"off\"><label for=\"code\">Code</label><input id=\"code\" type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" pattern=\"[0-9]{6}\" maxlength=\"6\" required/><button class=\"btn block mt16\" type=\"submit\" id=\"codeBtn\">Verify &amp; sign in</button></form><div id=\"msg\" class=\"msg\" hidden></div></div><p class=\"login-foot\">No email? Check the Spam folder, or <a href=\"/admin\">sign in again</a> for a new code.</p></section></main></body></html>\n", "verify.js": "(()=>{\nconst $=id=>document.getElementById(id);\nconst say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};\n$('code').focus();\n$('code').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\\D/g,'').slice(0,6)});\n$('codeForm').addEventListener('submit',e=>{\n  e.preventDefault();say('');\n  const c=$('code').value.replace(/\\D/g,'');\n  if(c.length!==6)return say('Enter all 6 digits.');\n  const b=$('codeBtn');b.disabled=true;\n  fetch('/api/admin/login-code',{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify({code:c})})\n    .then(r=>r.json().catch(()=>({})))\n    .then(j=>{if(j.error){say(j.error);b.disabled=false;$('code').select();return}say('Done. Opening admin…',true);location.replace('/admin')})\n    .catch(()=>{say('No connection. Try again.');b.disabled=false});\n});\n})();\n" };
ASSETS["archivo.woff2"] = Uint8Array.from(atob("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"), (c) => c.charCodeAt(0));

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
    if (p.flags)
      for (const f of String(p.flags).split(","))
        if (f) flags.add(f.split(":")[0]);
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
var CSP = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' https://klinikalbaghdadi.com data:; connect-src 'self'; manifest-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'";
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
var SESSION_HOURS = 720;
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
    const res = await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('admin_hash', ?)").bind(await hashSecret(await adminSecret(env, password), salt)).run();
    if (!res.meta.changes)
      return fail("Admin sudah ditetapkan.", 409);
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_pep", env.ADMIN_PEPPER ? "1" : "0");
    await saveSetting(env, "admin_ver", "1");
    await audit(env, "admin", "setup admin", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, "1") });
  }
  const loginLimits2 = [["aip:" + ip, 5, 15 * MIN], ["admin", 30, HOUR]];
  if (path === "login" && method === "POST") {
    if (await anyLimited(env, loginLimits2))
      return fail("Terlalu banyak cubaan. Cuba lagi kemudian.", 429);
    if (!await adminVerify(env, settings, body.password)) {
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
    const RS = await rosterLoad(env, settings, day, day);
    const rows = staff.map((s) => {
      const sh = RS.shift(s.id, day);
      const sum = summariseDay(punches.filter((p) => p.staff_id === s.id), day, sh.lateFrom, settings.grace_min);
      return {
        id: s.id,
        code: s.code,
        name: s.name,
        role: s.role,
        shift_start: sh.off ? null : sh.start,
        shift: sh,
        ...sum,
        status: sum.open ? "in" : sum.firstIn ? "out" : sh.leave && !sh.leave.half ? "leave" : sh.off ? "off" : "absent",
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
        ip: p.ip,
        flags: p.flags || "",
        reviewed: p.reviewed || 0
      }))
    });
  }
  if (path === "summary" && method === "GET") {
    const month = isMonth(q.get("month")) ? q.get("month") : today.slice(0, 7);
    const { results: staff } = await env.DB.prepare(
      "SELECT id, code, name, role, shift_start, active FROM staff ORDER BY code"
    ).all();
    const { results: punches } = await env.DB.prepare(
      "SELECT staff_id, type, ts, day, voided, device_ok, source, flags FROM punches WHERE day LIKE ? ORDER BY ts"
    ).bind(month + "%").all();
    const RS = await rosterLoad(env, settings, month + "-01", month + "-31");
    const rows = [];
    for (const s of staff) {
      const days = byDay(punches.filter((p) => p.staff_id === s.id));
      let ms = 0, present = 0, lates = 0, lateMin = 0, missing = 0, flagged = 0;
      const daily = {};
      for (const day in days) {
        const sum = summariseDay(days[day], day, RS.shift(s.id, day).lateFrom, settings.grace_min);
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
    if (!await adminVerify(env, settings, body.current)) {
      await recordFailures(env, [limit]);
      return fail("Kata laluan semasa salah.", 401);
    }
    const password = String(body.password || "");
    if (password.length < MIN_PASSWORD)
      return fail(`Kata laluan baharu mesti sekurang-kurangnya ${MIN_PASSWORD} aksara.`);
    const salt = randomHex(16);
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await adminStore(env, password);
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
var SESSION_DAYS = 365;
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
    return await staffLoginDone(env, settings, staff2, ip, request);
  }
  if (path === "logout" && method === "POST") {
    const who = await currentStaff(request, env, settings);
    if (who) await audit(env, who.code, "log keluar", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": cookie("sa_s", "", 0) });
  }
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
    const RS = await rosterLoad(env, settings, month + "-01", month + "-31");
    let monthMs = 0, daysPresent = 0, lates = 0;
    for (const day in days) {
      const s = summariseDay(days[day], day, RS.shift(staff.id, day).lateFrom, settings.grace_min);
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
      shift_start: (() => { const t = RS.shift(staff.id, today); return t.off ? null : t.start; })(),
      shift: RS.shift(staff.id, today),
      shifts: await rosterMine(env, settings, staff),
      status: last && last.type === "in" ? "in" : "out",
      since: last ? last.ts : null,
      today: todays.map((p) => ({ type: p.type, ts: p.ts, voided: !!p.voided, manual: p.source === "manual" })),
      today_ms: summariseDay(todays, today, staff.shift_start, settings.grace_min).ms,
      month: { label: month, ms: monthMs, days: daysPresent, lates },
      geofence: settings.geofence === "1",
      radius: +settings.radius_m,
      ...await secOnsite(env, ip),
      kiosk: !!settings.kiosk_key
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
    const sec = await secAfterPunch(env, staff, res.meta.last_row_id, { ip, ua: request.headers.get("User-Agent"), device, deviceOk, type, now, day: today, dist, origin: new URL(request.url).origin, code: body.code, settings });
    return json({ ok: true, type, ts: now, dist, device_ok: !!deviceOk, flags: sec.flags, via: sec.via, on_leave: sec.on_leave });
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
  maternity: "cal", paternity: "cal", unpaid: "work", festive: "work", replace: "work"
};
var LEAVE_TYPE_NAMES = {
  annual: "Annual leave", emergency: "Emergency leave", sick: "Medical leave", hosp: "Hospitalisation leave", maternity: "Maternity leave", paternity: "Paternity leave", unpaid: "Unpaid leave", festive: "Festive leave", replace: "Replacement leave"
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
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN gender TEXT DEFAULT ''").run(); } catch (e) { }
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN email TEXT DEFAULT ''").run(); } catch (e) { }
  leaveReady = true;
}
__name(ensureLeave, "ensureLeave");
var LEAVE_CFG = { approver: "", workdays: [1, 2, 3, 4, 5], holidays: [], defaults: {}, notice: 0, peaks: [] };
function leaveCfg(settings) {
  try {
    const c = JSON.parse(settings.leave_cfg || "{}");
    return { ...LEAVE_CFG, ...(c && typeof c === "object" ? c : {}) };
  } catch {
    return { ...LEAVE_CFG };
  }
}
__name(leaveCfg, "leaveCfg");
async function phWorked(env, cfg, staffId) {
  const days = (cfg.holidays || []).map((h) => h.date).filter(isDay);
  if (!days.length) return {};
  const q = "SELECT DISTINCT staff_id, day FROM punches WHERE voided = 0 AND type = 'in' AND day IN (" + days.map(() => "?").join(",") + ")" + (staffId ? " AND staff_id = ?" : "");
  const { results } = await env.DB.prepare(q).bind(...days, ...(staffId ? [staffId] : [])).all();
  const out = {};
  for (const r of results) (out[r.staff_id] = out[r.staff_id] || []).push(r.day);
  return out;
}
__name(phWorked, "phWorked");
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
      cfg: { approver: cfg.approver, workdays: cfg.workdays, holidays: cfg.holidays, defaults: cfg.defaults, notice: cfg.notice || 0, peaks: cfg.peaks || [] },
      phw: (await phWorked(env, cfg, staff.id))[staff.id] || [],
      profile: { join: prof ? prof.join_date : "", gender: prof && prof.gender || "", ent: parseJson(prof && prof.ent, {}), adj: parseJson(prof && prof.adj, {}) },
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
    const gp = await env.DB.prepare("SELECT gender FROM leave_staff WHERE staff_id = ?").bind(staff.id).first();
    const gender = gp && gp.gender || "";
    if (type === "maternity" && gender === "M" || type === "paternity" && gender === "F") return fail("That leave type doesn't apply to you.");
    if (urgent && (dates.length !== 1 || dates[0] !== today)) return fail("Urgent leave is for today only.");
    const notice = Math.max(0, parseInt(cfg.notice, 10) || 0);
    if (type === "annual" && !urgent && notice && dates[0] < dayAdd(today, notice))
      return fail(`Annual leave needs ${notice} days' notice. The earliest date is ${new Date(dayAdd(today, notice) + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" })}. For something sudden, use emergency leave.`);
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
    await pushNotify(env, { admin: true }, { title: urgent ? `Urgent leave: ${staff.name}` : `Leave request: ${staff.name}`, body: `${LEAVE_TYPE_NAMES[type]}, ${pushDates(dates)} (${days} day${days == 1 ? "" : "s"})${urgent ? " \u2014 today" : ""}. Tap to approve or reject.`, url: "/#approvals", tag: "lv-" + id });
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
      await pushNotify(env, { admin: true }, { title: `Cancellation request: ${staff.name}`, body: `Wants to cancel approved ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} from ${pushDates(parseJson(r.dates, []))}.`, url: "/#approvals", tag: "lv-" + r.id });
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
    const max = env.DOCS ? DOC_MAX_R2 : DOC_MAX;
    if (!bytes.length || bytes.length > max) return fail(`The file must be under ${env.DOCS ? "8" : "1.5"} MB.`);
    const id = randomHex(12);
    const name = clean(body.name, 80) || "document." + DOC_TYPES[mime];
    await docsEnsure(env);
    const key = await docPut(env, id, bytes, mime);
    await env.DB.prepare("INSERT INTO leave_doc (id, req_id, staff_id, name, mime, size, data, created_at, r2) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, r.id, staff.id, name, mime, bytes.length, key ? null : bytes.buffer, now, key).run();
    await pushNotify(env, { admin: true }, { title: `New document from ${staff.name}`, body: `${name} was attached to their leave.`, url: "/#sdocs", tag: "doc-" + r.id });
    return json({ ok: true, doc: { id, req_id: r.id, name, mime, size: bytes.length, created_at: now } });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    await docsEnsure(env);
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ? AND staff_id = ?").bind(m[1], staff.id).first();
    return row ? docResponse({ ...row, data: await docBytes(env, row) }) : fail("Not found", 404);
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
      phw: await phWorked(env, cfg, 0),
      reqs: reqs.map((r) => leaveOut(r, true)),
      profiles: Object.fromEntries(profs.map((p) => [p.staff_id, { join: p.join_date || "", gender: p.gender || "", email: p.email || "", ent: parseJson(p.ent, {}), adj: parseJson(p.adj, {}) }]))
    });
  }
  if (path === "dropday" && method === "POST") {
    // the staff member worked on a day of their approved leave: take that day out of the leave
    const r = await env.DB.prepare("SELECT * FROM leave_req WHERE id = ?").bind(String(body.id || "")).first();
    if (!r || r.status !== "approved") return fail("Approved leave not found.", 404);
    const day = String(body.day || "");
    const dates = parseJson(r.dates, []).filter(isDay);
    if (!dates.includes(day)) return fail("That day isn't part of this leave.");
    const left = dates.filter((d) => d !== day).sort();
    const who = await env.DB.prepare("SELECT code, name FROM staff WHERE id = ?").bind(r.staff_id).first();
    if (!left.length) {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(clean("Worked that day, leave cancelled", 300), now, r.id).run();
    } else {
      await env.DB.prepare("UPDATE leave_req SET dates = ?, start = ?, end_day = ?, days = ?, half = '' WHERE id = ?").bind(JSON.stringify(left), left[0], left[left.length - 1], countLeave(r.type, left, "", cfg), r.id).run();
    }
    await audit(env, "admin", "buang hari cuti (bekerja)", `${who ? who.code : r.staff_id} ${LEAVE_TYPE_NAMES[r.type] || r.type} ${day}`);
    await pushNotify(env, { staff: r.staff_id }, { title: "Leave day given back", body: `You worked on ${new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" })}, so it no longer counts as ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()}.`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Hari cuti dikembalikan", body: `Anda bekerja pada ${msDay(day)}, jadi hari itu tidak lagi dikira sebagai ${msLeaveLow(r.type)}.` } });
    await payStaleAlert(env, settings, [day.slice(0, 7)]);
    return json({ ok: true, cancelled: !left.length });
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
      await audit(env, "admin", act === "approved" ? "lulus cuti" : "tolak cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: act === "approved" ? "Leave approved \u2714" : "Leave not approved", body: `${LEAVE_TYPE_NAMES[r.type] || "Leave"}, ${pushDates(parseJson(r.dates, []))}${note ? ". Note: " + note : ""}`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: act === "approved" ? "Cuti diluluskan \u2714" : "Cuti tidak diluluskan", body: `${msLeave(r.type)}, ${pushDatesMs(parseJson(r.dates, []))}${note ? ". Nota: " + note : ""}` } });
      return json({ ok: true });
    }
    if (act === "cancel_ok" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET status = 'cancelled', cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "lulus batal cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: "Leave cancelled", body: `Your ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} on ${pushDates(parseJson(r.dates, []))} is cancelled, as you asked.`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Cuti dibatalkan", body: `${msLeave(r.type)} anda pada ${pushDatesMs(parseJson(r.dates, []))} telah dibatalkan, seperti yang anda minta.` } });
      return json({ ok: true });
    }
    if (act === "cancel_no" && r.status === "approved" && r.cancel_req) {
      await env.DB.prepare("UPDATE leave_req SET cancel_req = 0, note = ?, decided_at = ? WHERE id = ?").bind(note || r.note || "", now, r.id).run();
      await audit(env, "admin", "tolak batal cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      await pushNotify(env, { staff: r.staff_id }, { title: "Leave stays booked", body: `Your request to cancel ${(LEAVE_TYPE_NAMES[r.type] || "leave").toLowerCase()} on ${pushDates(parseJson(r.dates, []))} wasn't accepted${note ? ": " + note : "."}`, url: "/#requests", tag: "lv-" + r.id, kind: "leave", ms: { title: "Cuti kekal", body: `Permintaan untuk membatalkan ${msLeaveLow(r.type)} pada ${pushDatesMs(parseJson(r.dates, []))} tidak diterima${note ? ": " + note : "."}` } });
      return json({ ok: true });
    }
    if (act === "undo" && (r.status === "approved" || r.status === "rejected")) {
      await env.DB.prepare("UPDATE leave_req SET status = 'pending', cancel_req = 0, note = '', decided_at = NULL WHERE id = ?").bind(r.id).run();
      await audit(env, "admin", "buat asal keputusan cuti", tag); await payStaleAlert(env, settings, parseJson(r.dates, []).map((d) => String(d).slice(0, 7)));
      return json({ ok: true });
    }
    return fail("That request has changed. Reload and try again.", 409);
  }
  if (path === "staff" && method === "POST") {
    const id = parseInt(body.staff_id, 10);
    const s = await env.DB.prepare("SELECT id, code FROM staff WHERE id = ?").bind(id).first();
    if (!s) return fail("Staff not found.", 404);
    const join = isDay(body.join) ? body.join : "";
    const gender = body.gender === "M" || body.gender === "F" ? body.gender : "";
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("That email address doesn't look right.");
    const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x * 2) / 2)) : null; };
    const ent = {};
    for (const k of Object.keys(LEAVE_TYPES)) {
      const v = body.ent && body.ent[k];
      if (v !== undefined && v !== null && v !== "") { const x = num(v, 0, 400); if (x !== null) ent[k] = x; }
    }
    const adj = {};
    if (body.adj && body.adj.annual !== undefined && body.adj.annual !== "") { const x = num(body.adj.annual, -60, 60); if (x !== null) adj.annual = x; }
    await env.DB.prepare(
      "INSERT INTO leave_staff (staff_id, join_date, ent, adj, gender, email) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id) DO UPDATE SET join_date = excluded.join_date, ent = excluded.ent, adj = excluded.adj, gender = excluded.gender, email = excluded.email"
    ).bind(id, join, JSON.stringify(ent), JSON.stringify(adj), gender, email).run();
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
    const notice = Math.min(60, Math.max(0, parseInt(body.notice, 10) || 0));
    const peaks = (Array.isArray(body.peaks) ? body.peaks : [])
      .filter((p) => p && isDay(p.start) && isDay(p.end) && p.end >= p.start).slice(0, 30)
      .map((p) => ({ start: p.start, end: p.end, name: clean(p.name, 60) || "Peak period" }))
      .sort((a, b) => a.start.localeCompare(b.start));
    const out = { approver: clean(body.approver, 80), workdays, holidays, defaults, notice, peaks };
    await saveSetting(env, "leave_cfg", JSON.stringify(out));
    await audit(env, "admin", "tetapan cuti", `${holidays.length} cuti umum, hari kerja ${workdays.join(",")}`);
    return json({ ok: true });
  }
  const m = path.match(/^doc\/([a-f0-9]{24})$/);
  if (m && method === "GET") {
    await docsEnsure(env);
    const row = await env.DB.prepare("SELECT * FROM leave_doc WHERE id = ?").bind(m[1]).first();
    return row ? docResponse({ ...row, data: await docBytes(env, row) }) : fail("Not found", 404);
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
    await adminStore(env, password);
    await saveSetting(env, "admin_ver", ver);
    await clearAttempts(env, "aip:" + ip, "admin");
    await audit(env, "admin", "reset kata laluan admin (emel)", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, ver) });
  }
  return fail("Not found", 404);
}
__name(handleAdminReset, "handleAdminReset");


// src/security.js — clinic Wi-Fi check, shared-phone check, flags and alert emails
var SEC_READY = null;
var SEC_NETS = null;
async function secEnsure(env) {
  if (!SEC_READY)
    SEC_READY = (async () => {
      for (const q of [
        "ALTER TABLE punches ADD COLUMN flags TEXT",
        "ALTER TABLE punches ADD COLUMN dev TEXT",
        "ALTER TABLE punches ADD COLUMN net TEXT",
        "ALTER TABLE punches ADD COLUMN reviewed INTEGER DEFAULT 0",
        "ALTER TABLE punches ADD COLUMN via TEXT"
      ]) {
        try { await env.DB.prepare(q).run(); } catch (e) { }
      }
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS trusted_net (id INTEGER PRIMARY KEY AUTOINCREMENT, net TEXT UNIQUE NOT NULL, label TEXT DEFAULT '', added_at INTEGER, added_by TEXT DEFAULT '')").run();
    })().catch((e) => { SEC_READY = null; throw e; });
  return SEC_READY;
}
__name(secEnsure, "secEnsure");
function netKey(ip) {
  let s = String(ip || "").trim().toLowerCase();
  if (s.includes(".") && s.includes(":")) s = s.slice(s.lastIndexOf(":") + 1);
  if (!s.includes(":")) return /^\d{1,3}(\.\d{1,3}){3}$/.test(s) ? s : "";
  const halves = s.split("::");
  if (halves.length > 2) return "";
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const parts = halves.length === 2 ? head.concat(Array(Math.max(0, 8 - head.length - tail.length)).fill("0"), tail) : head;
  if (parts.length < 4 || parts.some((p) => !/^[0-9a-f]{1,4}$/.test(p))) return "";
  return parts.slice(0, 4).map((p) => p.replace(/^0+(?=.)/, "")).join(":") + "::/64";
}
__name(netKey, "netKey");
async function secNets(env, fresh) {
  if (!fresh && SEC_NETS && Date.now() - SEC_NETS.at < 3e4) return SEC_NETS.rows;
  await secEnsure(env);
  const { results } = await env.DB.prepare("SELECT id, net, label, added_at, added_by FROM trusted_net ORDER BY id").all();
  SEC_NETS = { at: Date.now(), rows: results };
  return results;
}
__name(secNets, "secNets");
async function secOnsite(env, ip) {
  const nets = await secNets(env);
  const net = netKey(ip);
  return { net_check: nets.length > 0, onsite: nets.length === 0 || nets.some((n) => n.net === net) };
}
__name(secOnsite, "secOnsite");
var SEC_TEXT = {
  wifi: "Not on the clinic Wi-Fi",
  shared: "Done on a phone another staff member used today",
  phone: "Not this staff member's usual phone"
};
async function secAfterPunch(env, staff, punchId, o) {
  await secEnsure(env);
  const net = netKey(o.ip);
  const flags = [];
  const nets = await secNets(env);
  let via = null;
  if (nets.length && !nets.some((n) => n.net === net)) {
    if (o.code && o.settings && await kioskCheck(env, o.settings, o.code)) via = "code";
    else flags.push("wifi");
  }
  const { results } = await env.DB.prepare(
    "SELECT p.staff_id, p.dev, p.ip, p.ua, p.ts, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day = ? AND p.staff_id <> ? AND p.voided = 0 AND p.source = 'app'"
  ).bind(o.day, staff.id).all();
  const ua = clean(o.ua, 200);
  // Shared phone: the phone belongs to another staff member, or another staff member clocked with it today
  // and it isn't this person's own registered phone (so the phone's owner is not flagged for their own punches).
  const mine = o.device && staff.device_id && staff.device_id === o.device;
  let other = null;
  if (o.device) {
    const owner = await env.DB.prepare("SELECT id AS staff_id, name FROM staff WHERE device_id = ? AND id <> ?").bind(o.device, staff.id).first();
    if (owner) other = owner;
  }
  if (!other && !mine)
    other = results.find((r) => o.device && r.dev && r.dev === o.device || String(o.ip).includes(":") && r.ip === o.ip && r.ua === ua && Math.abs(r.ts - o.now) < 3 * HOUR) || null;
  if (other) flags.push("shared:" + other.staff_id);
  if (!o.deviceOk) flags.push("phone");
  await env.DB.prepare("UPDATE punches SET flags = ?, dev = ?, net = ?, via = ?, reviewed = 0 WHERE id = ?").bind(flags.join(","), o.device || null, net, via, punchId).run();
  if (flags.includes("wifi")) { try { await secNetChange(env, o, net); } catch (e) { console.error("net change", e && e.stack || e); } }
  if (flags.length) {
    const why = flags.map((f) => { const k = f.split(":")[0]; return k === "shared" ? (other ? "on " + other.name + "'s phone" : "on another staff member's phone") : k === "wifi" ? "not on the clinic Wi-Fi" : "not their usual phone"; }).join(", ");
    await pushNotify(env, { admin: true }, { title: `Flagged clock-${o.type}: ${staff.name}`, body: `${new Date(o.now + TZ_OFFSET_MS).toISOString().slice(11, 16)}, ${why}.`, url: "/#home", tag: "flag-" + punchId });
    try {
      await secMail(env, staff, o, flags, net, other);
    } catch (e) {
      console.error("flag mail", e && e.stack || e);
    }
  }
  let onLeave = null;
  if (o.type === "in") {
    try {
      const c = (await leaveClash(env, o.day, staff.id)).find((x) => x.day === o.day);
      if (c) {
        onLeave = c.type;
        await pushNotify(env, { admin: true }, { title: `${staff.name} clocked in on approved leave`, body: `${c.type_name}, ${o.day}. Take that day out of the leave so it isn't taken from the balance?`, url: "/#home", tag: "clash-" + c.id + o.day });
      }
    } catch (e) { console.error("leave clash", e && e.stack || e); }
  }
  return { flags: flags.map((f) => f.split(":")[0]), via, on_leave: onLeave };
}
__name(secAfterPunch, "secAfterPunch");
// Days of approved full-day leave on which the staff member clocked in anyway.
async function leaveClash(env, since, staffId) {
  const { results } = await env.DB.prepare(
    "SELECT r.id, r.staff_id, r.type, r.half, d.value AS day, s.name, s.code FROM leave_req r JOIN staff s ON s.id = r.staff_id, json_each(r.dates) d WHERE r.status = 'approved' AND r.end_day >= ? AND d.value >= ?" + (staffId ? " AND r.staff_id = ?" : "") + " AND EXISTS (SELECT 1 FROM punches p WHERE p.staff_id = r.staff_id AND p.day = d.value AND p.voided = 0 AND p.type = 'in') ORDER BY d.value DESC"
  ).bind(...(staffId ? [since, since, staffId] : [since, since])).all();
  return results.filter((x) => !x.half).map((x) => ({ id: x.id, staff_id: x.staff_id, name: x.name, code: x.code, day: x.day, type: x.type, type_name: LEAVE_TYPE_NAMES[x.type] || x.type }));
}
__name(leaveClash, "leaveClash");
// Unifi can give the clinic a new internet address. When 2 or more staff clock in from the same unknown
// network on one day, all within the clinic's GPS area, tell the manager once so it can be trusted in one tap.
async function secSuggest(env, days) {
  const radius = +((await env.DB.prepare("SELECT v FROM settings WHERE k = 'radius_m'").first()) || {}).v || 80;
  const since = workDay(Date.now() - (days || 7) * DAY);
  const trusted = new Set((await secNets(env, true)).map((n) => n.net));
  const { results } = await env.DB.prepare("SELECT net, COUNT(DISTINCT staff_id) AS staff, COUNT(*) AS punches, MAX(ts) AS last, MAX(day) AS day FROM punches WHERE day >= ? AND voided = 0 AND net IS NOT NULL AND net <> '' AND flags LIKE '%wifi%' AND dist IS NOT NULL AND dist <= ? GROUP BY net HAVING COUNT(DISTINCT staff_id) >= 2 ORDER BY last DESC").bind(since, radius).all();
  return results.filter((r) => !trusted.has(r.net));
}
__name(secSuggest, "secSuggest");
async function secNetChange(env, o, net) {
  if (!net || o.dist == null) return;
  const sug = (await secSuggest(env, 1)).find((r) => r.net === net && r.day === o.day);
  if (!sug) return;
  const key = "netsug:" + net + ":" + o.day;
  const done = await env.DB.prepare("SELECT v FROM settings WHERE k = ?").bind(key).first();
  if (done) return;
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES (?, '1')").bind(key).run();
  await pushNotify(env, { admin: true }, { title: "The clinic's internet address may have changed", body: `${sug.staff} staff clocked in today from a new network, all at the clinic by GPS. Open Clinic Wi-Fi to trust it in one tap.`, url: "/#wifi", tag: "netsug" });
  try {
    await sendClinicMail(env, "The clinic's internet address may have changed", [
      `${sug.staff} staff clocked in today (${o.day}) from a network the app doesn't know, and their phones' GPS put all of them at the clinic.`,
      "This usually means Unifi gave the clinic a new internet address, so their clock-ins were flagged \"not on the clinic Wi-Fi\".",
      "",
      "If you're sure they were at the clinic: open the staff app, Menu > Clinic Wi-Fi, and tap Trust next to the suggested network. Today's flags from it are cleared.",
      "https://staff.klinikalbaghdadi.com/#wifi"
    ]);
  } catch (e) { console.error("netsug mail", e && e.stack || e); }
}
__name(secNetChange, "secNetChange");
async function secMail(env, staff, o, flags, net, other) {
  if (!env.MAIL || !env.RESET_TO) return;
  const rules = [["secmail", 40, DAY]];
  if (await anyLimited(env, rules)) return;
  await recordFailures(env, rules);
  const t = new Date(o.now + TZ_OFFSET_MS);
  const hhmm2 = t.toISOString().slice(11, 16);
  const when = t.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const lines = flags.map((f) => {
    const k = f.split(":")[0];
    if (k === "wifi") return `- ${SEC_TEXT.wifi} (network ${net || "unknown"}).`;
    if (k === "shared") return `- Done on ${other ? other.name + "'s" : "another staff member's"} phone.`;
    return `- ${SEC_TEXT[k] || k}.`;
  });
  const from = "noreply@klinikalbaghdadi.com";
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: Flagged clock ${o.type}: ${staff.name.replace(/[\r\n]/g, " ")} at ${hhmm2}`,
    `Date: ${mailDate(o.now)}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    `${staff.name} clocked ${o.type} at ${hhmm2} on ${when} (Malaysia time).`,
    "The clock-" + o.type + " was recorded and marked red for you to check:",
    ...lines,
    o.dist != null ? `Location: ${o.dist} m from the clinic.` : "Location: not sent.",
    "",
    `Check it in the staff app: ${o.origin}/#home`,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
}
__name(secMail, "secMail");
async function handleSecAdmin({ request, env, settings, path, method, body, ip }) {
  await secEnsure(env);
  if (path === "state" && method === "GET") {
    const since = workDay(Date.now() - 30 * DAY);
    const { results } = await env.DB.prepare(
      "SELECT p.id, p.staff_id, s.name, s.code, p.type, p.ts, p.day, p.flags, p.net, p.dist FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day >= ? AND p.voided = 0 AND COALESCE(p.reviewed, 0) = 0 AND COALESCE(p.flags, '') <> '' ORDER BY p.ts DESC LIMIT 50"
    ).bind(since).all();
    const names = {};
    const { results: st } = await env.DB.prepare("SELECT id, name FROM staff").all();
    for (const r of st) names[r.id] = r.name;
    return json({
      here: netKey(ip),
      nets: await secNets(env, true),
      suggest: await secSuggest(env, 7),
      clash: await leaveClash(env, workDay(Date.now() - 45 * DAY)),
      kiosk: { here: await kioskScreen(request, settings) },
      flagged: results.map((r) => ({
        id: r.id, staff_id: r.staff_id, name: r.name, code: r.code, type: r.type, ts: r.ts, day: r.day, net: r.net, dist: r.dist,
        flags: String(r.flags).split(",").filter(Boolean).map((f) => {
          const [k, v] = f.split(":");
          return k === "shared" ? { k, other: names[v] || "" } : { k };
        })
      })),
      missing: await missingOuts(env, 45)
    });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "trust") {
    let net = "";
    if (body.punch_id) {
      const p = await env.DB.prepare("SELECT net FROM punches WHERE id = ?").bind(parseInt(body.punch_id, 10) || 0).first();
      net = p && p.net || "";
    } else net = body.here ? netKey(ip) : netKey(body.net);
    if (!net) return fail("That network address isn't valid.");
    const label = clean(body.label, 40) || "Clinic Wi-Fi";
    await env.DB.prepare("INSERT OR IGNORE INTO trusted_net (net, label, added_at, added_by) VALUES (?,?,?,?)").bind(net, label, Date.now(), "admin").run();
    const { results } = await env.DB.prepare("SELECT id, flags FROM punches WHERE net = ? AND flags LIKE '%wifi%'").bind(net).all();
    for (const r of results) {
      const f = String(r.flags).split(",").filter((x2) => x2 && x2 !== "wifi").join(",");
      await env.DB.prepare("UPDATE punches SET flags = ? WHERE id = ?").bind(f, r.id).run();
    }
    SEC_NETS = null;
    await audit(env, "admin", "tambah Wi-Fi klinik", `${label} ${net}`);
    return json({ ok: true, net, cleared: results.length });
  }
  if (path === "kiosk-pair") {
    await kioskKey(env, settings);
    await audit(env, "admin", "skrin kaunter disediakan", "IP " + ip);
    const res = json({ ok: true });
    res.headers.append("Set-Cookie", await kioskPair(settings));
    return res;
  }
  if (path === "kiosk-reset") {
    const ver = String((parseInt(settings.kiosk_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "kiosk_ver", ver);
    await audit(env, "admin", "skrin kaunter dibuang", "");
    return json({ ok: true });
  }
  if (path === "untrust") {
    const row = await env.DB.prepare("SELECT net, label FROM trusted_net WHERE id = ?").bind(parseInt(body.id, 10) || 0).first();
    if (!row) return fail("Not found", 404);
    await env.DB.prepare("DELETE FROM trusted_net WHERE id = ?").bind(parseInt(body.id, 10)).run();
    SEC_NETS = null;
    await audit(env, "admin", "buang Wi-Fi klinik", `${row.label} ${row.net}`);
    return json({ ok: true });
  }
  if (path === "review") {
    const id = parseInt(body.id, 10) || 0;
    const p = await env.DB.prepare("SELECT p.flags, p.day, p.type, s.code, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.id = ?").bind(id).first();
    if (!p) return fail("Not found", 404);
    await env.DB.prepare("UPDATE punches SET reviewed = 1 WHERE id = ?").bind(id).run();
    await audit(env, "admin", "semak rekod ditanda", `${p.code} ${p.name} ${p.type} ${p.day} (${p.flags})`);
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handleSecAdmin, "handleSecAdmin");

// src/payslip.js — monthly payslips published by the manager, opened by staff with their PIN
var PAY_SCHEMA = [
  "CREATE TABLE IF NOT EXISTS payslip (staff_id INTEGER NOT NULL, month TEXT NOT NULL, data TEXT NOT NULL, published_at INTEGER NOT NULL, PRIMARY KEY (staff_id, month))",
  // the manager's signatures: each publish points at the one used, so signing again later leaves older payslips as they were
  "CREATE TABLE IF NOT EXISTS pay_sig (id INTEGER PRIMARY KEY AUTOINCREMENT, png TEXT NOT NULL, name TEXT DEFAULT '', created_at INTEGER NOT NULL)"
];
var payReady = false;
async function ensurePay(env) {
  if (payReady) return;
  await env.DB.batch(PAY_SCHEMA.map((q) => env.DB.prepare(q)));
  const { results: cols } = await env.DB.prepare("SELECT name FROM pragma_table_info('payslip')").all();
  for (const c of ["sig_id INTEGER", "signed_at INTEGER", "ack_png TEXT", "ack_at INTEGER", "query_note TEXT", "query_at INTEGER"]) if (!cols.some((r) => r.name === c.split(" ")[0])) {
    // two requests can arrive together on a fresh copy of the worker; the second finds the column already added
    try { await env.DB.prepare("ALTER TABLE payslip ADD COLUMN " + c).run(); } catch (e) { if (!/duplicate column/i.test(String(e && e.message))) throw e; }
  }
  payReady = true;
}
__name(ensurePay, "ensurePay");
var PAY_NUM = ["working_days", "unpaid_days", "basic", "extra_hours", "extra_rate", "extra_pay", "allowance", "unpaid_ded", "gross", "epf", "socso", "eis", "other_ded", "total_ded", "claims", "net", "epf_er", "socso_er", "eis_er"];
function payClean(d) {
  const out = {};
  for (const k of PAY_NUM) {
    const v = d && d[k];
    if (v === "" || v === null || v === undefined) { out[k] = null; continue; }
    const n = Number(String(v).replace(/[^0-9.\-]/g, ""));
    out[k] = Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
  }
  out.slip_no = clean(d && d.slip_no, 40);
  out.notes = clean(d && d.notes, 600);
  return out;
}
__name(payClean, "payClean");
function payCfg(settings) {
  try { const c = JSON.parse(settings.pay_cfg || "{}"); return c && typeof c === "object" ? c : {}; } catch { return {}; }
}
__name(payCfg, "payCfg");
// A signature drawn in the app: a PNG under 150 KB.
function sigPng(s) {
  s = String(s || "");
  const m = s.match(/^data:image\/png;base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!m || s.length > 150000) return null;
  try { if (atob(m[1].slice(0, 12)).slice(1, 4) !== "PNG") return null; } catch (e) { return null; }
  return s;
}
__name(sigPng, "sigPng");
// What a publish signs with: { sig: { png } } saves a new signature, { sig_id } reuses one. Returns { id } or { error }, or {} for unsigned.
async function paySign(env, settings, body) {
  if (body.sig && body.sig.png !== undefined) {
    const png = sigPng(body.sig.png);
    if (!png) return { error: "The signature couldn't be read. Sign again." };
    const r = await env.DB.prepare("INSERT INTO pay_sig (png, name, created_at) VALUES (?, ?, ?)").bind(png, clean(payCfg(settings).prepared_by, 80), Date.now()).run();
    await saveSetting(env, "pay_sig_cur", String(r.meta.last_row_id));
    await audit(env, "admin", "tandatangan baharu slip gaji", "#" + r.meta.last_row_id);
    return { id: r.meta.last_row_id };
  }
  if (body.sig_id) {
    const r = await env.DB.prepare("SELECT id FROM pay_sig WHERE id = ?").bind(parseInt(body.sig_id, 10) || 0).first();
    return r ? { id: r.id } : { error: "That signature isn't saved any more. Sign again." };
  }
  return {};
}
__name(paySign, "paySign");
async function sigFor(env, row) {
  if (!row || !row.sig_id) return null;
  const s = await env.DB.prepare("SELECT png, name FROM pay_sig WHERE id = ?").bind(row.sig_id).first();
  return s ? { png: s.png, name: s.name, at: row.signed_at } : null;
}
__name(sigFor, "sigFor");
var ackOf = /* @__PURE__ */ __name((row) => row && row.ack_at ? { png: row.ack_png, at: row.ack_at } : null, "ackOf");
var MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// "Your payslip is ready"; once the clinic has signed it, staff are asked to sign too
function payReadyMsg(en, ms, signed) {
  return signed
    ? { title: "Your payslip is ready to sign", body: `${en}. Open My payslips, check it, and sign to confirm you received it.`, ms: { title: "Slip gaji anda sedia untuk ditandatangan", body: `${ms}. Buka Slip gaji saya, semak, dan tandatangan untuk mengesahkan anda telah menerimanya.` } }
    : { title: "Your payslip is ready", body: `${en}. Open My payslips and enter your PIN to view or print it.`, ms: { title: "Slip gaji anda sudah sedia", body: `${ms}. Buka Slip gaji saya dan masukkan PIN untuk lihat atau cetak.` } };
}
__name(payReadyMsg, "payReadyMsg");
var isMonth = /* @__PURE__ */ __name((m) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(m || "")), "isMonth");
async function handlePayStaff({ env, settings, staff, path, method, body, ip }) {
  await ensurePay(env);
  if (path === "list" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT month, published_at, CASE WHEN sig_id IS NULL THEN 0 ELSE 1 END AS signed, ack_at, query_at FROM payslip WHERE staff_id = ? ORDER BY month DESC").bind(staff.id).all();
    return json({ months: results });
  }
  const month = String(body && body.month || "");
  // payslips are opened, and signed, with the PIN again
  const pinCheck = async () => {
    const pin = String(body.pin || "");
    const rules = [["pay:" + staff.code, 5, 15 * MIN], ["payip:" + ip, 20, 15 * MIN]];
    if (await anyLimited(env, rules)) return fail("Too many tries. Wait 15 minutes and try again.", 429);
    if (!isPinFormat(pin) || !await verifySecret(pin, staff.pin_salt, staff.pin_hash)) {
      await recordFailures(env, rules);
      return fail("That PIN isn't right.", 401);
    }
    await clearAttempts(env, "pay:" + staff.code);
    return null;
  };
  if (path === "sign" && method === "POST") {
    if (!isMonth(month)) return fail("Choose a month.");
    const bad = await pinCheck(); if (bad) return bad;
    const png = sigPng(body.png);
    if (!png) return fail("Sign in the box first.");
    if (body.agree !== true) return fail("Tick the box to confirm you agree.");
    const row = await env.DB.prepare("SELECT sig_id, ack_at FROM payslip WHERE staff_id = ? AND month = ?").bind(staff.id, month).first();
    if (!row) return fail("That payslip isn't available.", 404);
    if (!row.sig_id) return fail("The clinic hasn't signed this payslip yet.");
    if (row.ack_at) return json({ ok: true, at: row.ack_at });
    const now = Date.now();
    await env.DB.prepare("UPDATE payslip SET ack_png = ?, ack_at = ?, query_note = NULL, query_at = NULL WHERE staff_id = ? AND month = ?").bind(png, now, staff.id, month).run();
    await audit(env, staff.code, "tandatangan terima slip gaji", month);
    await pushNotify(env, { admin: true }, { title: `${staff.name} signed their payslip`, body: `${MONTHS_EN[+month.slice(5) - 1]} ${month.slice(0, 4)}: received, checked and agreed.`, url: "/#payroll", tag: "ack-" + staff.id + "-" + month });
    return json({ ok: true, at: now });
  }
  if (path === "query" && method === "POST") {
    if (!isMonth(month)) return fail("Choose a month.");
    const note = clean(body.note, 400);
    if (note.length < 3) return fail("Say what doesn't look right.");
    const row = await env.DB.prepare("SELECT ack_at FROM payslip WHERE staff_id = ? AND month = ?").bind(staff.id, month).first();
    if (!row) return fail("That payslip isn't available.", 404);
    if (row.ack_at) return fail("You've already signed this payslip. Speak to the clinic manager.");
    await env.DB.prepare("UPDATE payslip SET query_note = ?, query_at = ? WHERE staff_id = ? AND month = ?").bind(note, Date.now(), staff.id, month).run();
    await audit(env, staff.code, "pertikai slip gaji", `${month}: ${note}`);
    await pushNotify(env, { admin: true }, { title: `${staff.name} has a question about their payslip`, body: note, url: "/#payroll", tag: "query-" + staff.id + "-" + month });
    return json({ ok: true });
  }
  if (path === "slip" && method === "POST") {
    if (!isMonth(month)) return fail("Choose a month.");
    const bad = await pinCheck(); if (bad) return bad;
    const row = await env.DB.prepare("SELECT data, published_at, sig_id, signed_at, ack_png, ack_at, query_note, query_at FROM payslip WHERE staff_id = ? AND month = ?").bind(staff.id, month).first();
    if (!row) return fail("That payslip isn't available.", 404);
    const cfg = payCfg(settings);
    await audit(env, staff.code, "buka slip gaji", month);
    return json({ month, data: parseJson(row.data, {}), published_at: row.published_at, cfg: { clinic: cfg.clinic, address: cfg.address, phone: cfg.phone, email: cfg.email, prepared_by: cfg.prepared_by }, sig: await sigFor(env, row), ack: ackOf(row), query: row.query_note ? { note: row.query_note, at: row.query_at } : null, who: (cfg.staff || {})[staff.code] || { name: staff.name } });
  }
  return fail("Not found", 404);
}
__name(handlePayStaff, "handlePayStaff");
async function handlePayAdmin({ env, settings, path, method, body, url }) {
  await ensurePay(env);
  if (path === "prepare" || path === "draft" || path === "rules" || path === "publish" || path === "stale") return handlePayroll({ env, settings, path, method, body, url });
  const cfg = payCfg(settings);
  if (path === "state" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT p.staff_id, s.code, s.name, p.month, p.data, p.published_at, p.sig_id, p.signed_at, p.ack_at, p.query_note FROM payslip p JOIN staff s ON s.id = p.staff_id ORDER BY p.month DESC, s.code").all();
    const ids = [...new Set(results.map((r) => r.sig_id).filter(Boolean))], sigs = {};
    for (const id of ids) { const g = await env.DB.prepare("SELECT png, name FROM pay_sig WHERE id = ?").bind(id).first(); if (g) sigs[id] = g; }
    return json({ cfg, sigs, slips: results.map((r) => { const d = parseJson(r.data, {}); return { staff_id: r.staff_id, code: r.code, name: r.name, month: r.month, net: d.net, gross: d.gross, published_at: r.published_at, sig_id: r.sig_id || null, signed_at: r.signed_at || null, ack_at: r.ack_at || null, query: r.query_note || null, data: d }; }) });
  }
  if (path === "acks" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT staff_id, month, ack_png, ack_at FROM payslip WHERE ack_at IS NOT NULL").all();
    return json({ acks: Object.fromEntries(results.map((r) => [r.staff_id + "|" + r.month, { png: r.ack_png, at: r.ack_at }])) });
  }
  if (path === "sig" && method === "GET") {
    const id = parseInt(settings.pay_sig_cur || "0", 10);
    const s = id ? await env.DB.prepare("SELECT id, png, name, created_at FROM pay_sig WHERE id = ?").bind(id).first() : null;
    return json({ sig: s || null });
  }
  if (path === "slip" && method === "GET") {
    const id = parseInt(url.searchParams.get("staff") || "0", 10), month = url.searchParams.get("month") || "";
    const row = await env.DB.prepare("SELECT p.data, p.published_at, p.sig_id, p.signed_at, p.ack_png, p.ack_at, p.query_note, p.query_at, s.code, s.name FROM payslip p JOIN staff s ON s.id = p.staff_id WHERE p.staff_id = ? AND p.month = ?").bind(id, month).first();
    if (!row) return fail("Not found", 404);
    return json({ month, data: parseJson(row.data, {}), published_at: row.published_at, cfg, sig: await sigFor(env, row), ack: ackOf(row), query: row.query_note ? { note: row.query_note, at: row.query_at } : null, who: (cfg.staff || {})[row.code] || { name: row.name } });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "import") {
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 200) : [];
    const sg = await paySign(env, settings, body);
    if (sg.error) return fail(sg.error);
    const { results: st } = await env.DB.prepare("SELECT id, code FROM staff").all();
    const byCode = Object.fromEntries(st.map((s) => [String(s.code).toUpperCase(), s.id]));
    const now = Date.now();
    let n = 0;
    const skipped = [];
    for (const r of rows) {
      const id = byCode[String(r.code || "").toUpperCase()];
      if (!id || !isMonth(r.month)) { skipped.push(`${r.code || "?"} ${r.month || "?"}`); continue; }
      await env.DB.prepare("INSERT INTO payslip (staff_id, month, data, published_at, sig_id, signed_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, month) DO UPDATE SET data = excluded.data, published_at = excluded.published_at, sig_id = excluded.sig_id, signed_at = excluded.signed_at, ack_png = CASE WHEN payslip.data = excluded.data THEN payslip.ack_png END, ack_at = CASE WHEN payslip.data = excluded.data THEN payslip.ack_at END, query_note = CASE WHEN payslip.data = excluded.data THEN payslip.query_note END, query_at = CASE WHEN payslip.data = excluded.data THEN payslip.query_at END").bind(id, r.month, JSON.stringify(payClean(r.data)), now, sg.id || null, sg.id ? now : null).run();
      n++;
    }
    await audit(env, "admin", "terbit slip gaji", `${n} slip${sg.id ? ", ditandatangan" : ""}${skipped.length ? ", tidak dikenal: " + skipped.join(", ") : ""}`);
    const latest = {};
    for (const r of rows) { const id = byCode[String(r.code || "").toUpperCase()]; if (id && isMonth(r.month) && (!latest[id] || r.month > latest[id])) latest[id] = r.month; }
    for (const [id, m] of Object.entries(latest)) {
      const [y, mo] = m.split("-");
      await pushNotify(env, { staff: +id }, { ...payReadyMsg(MONTHS_EN[+mo - 1] + " " + y, msMonth(m), !!sg.id), url: "/#payslips", tag: "pay-" + m, kind: "payslip" });
    }
    return json({ ok: true, published: n, skipped });
  }
  if (path === "remind") {
    const id = parseInt(body.staff_id, 10) || 0;
    if (!isMonth(body.month)) return fail("Choose a month.");
    const row = await env.DB.prepare("SELECT sig_id, ack_at FROM payslip WHERE staff_id = ? AND month = ?").bind(id, body.month).first();
    if (!row) return fail("Not found", 404);
    if (row.ack_at) return fail("They've already signed it.");
    if (!row.sig_id) return fail("Sign and publish this payslip first.");
    const n = await pushNotify(env, { staff: id }, { title: "Please sign your payslip", body: `${MONTHS_EN[+body.month.slice(5) - 1]} ${body.month.slice(0, 4)}. Open My payslips, check it, and sign to confirm you received it.`, url: "/#payslips", tag: "pay-" + body.month, ms: { title: "Sila tandatangan slip gaji anda", body: `${msMonth(body.month)}. Buka Slip gaji saya, semak, dan tandatangan untuk mengesahkan anda telah menerimanya.` } });
    await audit(env, "admin", "ingatkan tandatangan slip gaji", `${id} ${body.month}`);
    return n ? json({ ok: true, sent: n }) : fail("They don't have notifications on. Ask them in person.");
  }
  if (path === "delete") {
    const id = parseInt(body.staff_id, 10) || 0;
    if (!isMonth(body.month)) return fail("Choose a month.");
    await env.DB.prepare("DELETE FROM payslip WHERE staff_id = ? AND month = ?").bind(id, body.month).run();
    await audit(env, "admin", "tarik balik slip gaji", `${id} ${body.month}`);
    return json({ ok: true });
  }
  if (path === "cfg") {
    const staffIn = body.staff && typeof body.staff === "object" ? body.staff : {};
    const staff = {};
    for (const code of Object.keys(staffIn).slice(0, 50)) {
      const v = staffIn[code] || {};
      staff[clean(code, 12).toUpperCase()] = { name: clean(v.name, 80), nric: clean(v.nric, 20), position: clean(v.position, 60), xlabel: clean(v.xlabel, 30) };
    }
    const out = { clinic: clean(body.clinic, 80), address: clean(body.address, 200), phone: clean(body.phone, 40), email: clean(body.email, 80), prepared_by: clean(body.prepared_by, 80), staff };
    await saveSetting(env, "pay_cfg", JSON.stringify(out));
    await audit(env, "admin", "tetapan slip gaji", Object.keys(staff).join(","));
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePayAdmin, "handlePayAdmin");

// src/staff-otp.js — staff sign-in code sent to the staff member's own email (only when an email is set)
var OTP_MIN = 10;
var otpReady = false;
async function ensureOtp(env) {
  if (otpReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS staff_otp (staff_id INTEGER PRIMARY KEY, hash TEXT NOT NULL, exp INTEGER NOT NULL, tries INTEGER DEFAULT 0)").run();
  try { await env.DB.prepare("ALTER TABLE leave_staff ADD COLUMN email TEXT DEFAULT ''").run(); } catch (e) { }
  otpReady = true;
}
__name(ensureOtp, "ensureOtp");
var maskMail = /* @__PURE__ */ __name((m) => String(m).replace(/^(.{2})[^@]*(@.*)$/, "$1\u2026$2"), "maskMail");
async function staffEmailOf(env, id) {
  await ensureOtp(env);
  const r = await env.DB.prepare("SELECT email FROM leave_staff WHERE staff_id = ?").bind(id).first();
  const m = r && String(r.email || "").trim();
  return m && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m) ? m : "";
}
__name(staffEmailOf, "staffEmailOf");
// Called after a correct staff code + PIN. Without an email on file, signs in as before.
async function staffLoginDone(env, settings, staff, ip, request) {
  const email = await staffEmailOf(env, staff.id);
  if (!email) {
    await audit(env, staff.code, "log masuk", "IP " + ip);
    return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff) });
  }
  const mailer = env.STAFF_MAIL;
  if (!mailer) return fail("Sign-in codes can't be emailed right now. Ask the clinic manager.", 503);
  const sendLimits = [["osd:" + staff.code, 6, HOUR], ["osi:" + ip, 12, HOUR]];
  if (await anyLimited(env, sendLimits)) return fail("Too many codes sent. Wait a while and try again.", 429);
  await recordFailures(env, sendLimits);
  const now = Date.now();
  const nonce = randomHex(16);
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
  await env.DB.prepare("INSERT INTO staff_otp (staff_id, hash, exp, tries) VALUES (?, ?, ?, 0) ON CONFLICT(staff_id) DO UPDATE SET hash = excluded.hash, exp = excluded.exp, tries = 0").bind(staff.id, await sha256Hex(nonce + ":" + code), now + OTP_MIN * MIN).run();
  const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
  const from = "noreply@klinikalbaghdadi.com";
  const host = new URL(request.url).host;
  const raw = [
    `From: Klinik Dr. Al Baghdadi Staff <${from}>`,
    `To: <${email}>`,
    `Subject: Your staff sign-in code: ${code}`,
    `Date: ${mailDate(now)}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    `Hi ${staff.name},`,
    "",
    `Your sign-in code for the staff app is ${code}`,
    "",
    `Enter it within ${OTP_MIN} minutes on ${host}. Requested at ${when} (Malaysia time).`,
    "",
    "If this wasn't you, someone knows your PIN. Tell the clinic manager so they can reset it.",
    ""
  ].join("\r\n");
  try {
    await mailer.send(new EmailMessage(from, email, raw));
  } catch (err) {
    console.error("staff otp mail", err && err.stack || err);
    await env.DB.prepare("DELETE FROM staff_otp WHERE staff_id = ?").bind(staff.id).run();
    return fail("The code couldn't be emailed to you. Ask the clinic manager to check your email address.", 502);
  }
  await audit(env, staff.code, "kod log masuk dihantar", maskMail(email));
  const pending = await makeToken(settings, { r: "sp", id: staff.id, v: staff.pin_ver, n: nonce, exp: now + OTP_MIN * MIN });
  return json({ ok: true, step: "code", mail: maskMail(email) }, 200, { "Set-Cookie": cookie("sa_sp", pending, OTP_MIN * 60) });
}
__name(staffLoginDone, "staffLoginDone");
async function handleStaffCode({ request, env, settings, body, ip }) {
  await ensureOtp(env);
  const token = await readToken(settings, getCookie(request, "sa_sp"));
  if (!token || token.r !== "sp") return fail("Your sign-in expired. Enter your staff code and PIN again.", 401);
  const staff = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(token.id).first();
  if (!staff || !staff.active || staff.pin_ver !== token.v) return fail("Your sign-in expired. Enter your staff code and PIN again.", 401);
  const row = await env.DB.prepare("SELECT * FROM staff_otp WHERE staff_id = ?").bind(staff.id).first();
  if (!row || row.exp < Date.now()) return fail("That code has expired. Enter your staff code and PIN again for a new one.", 401);
  if ((row.tries || 0) >= 5) return fail("Too many wrong codes. Enter your staff code and PIN again for a new one.", 429);
  const code = String(body.code || "").replace(/\D/g, "");
  if (code.length !== 6 || await sha256Hex(token.n + ":" + code) !== row.hash) {
    await env.DB.prepare("UPDATE staff_otp SET tries = tries + 1 WHERE staff_id = ?").bind(staff.id).run();
    return fail("That code isn't right. Check the latest email and try again.", 401);
  }
  await env.DB.prepare("DELETE FROM staff_otp WHERE staff_id = ?").bind(staff.id).run();
  await clearAttempts(env, "st:" + staff.code, "sd:" + staff.code);
  await audit(env, staff.code, "log masuk (kod e-mel)", "IP " + ip);
  const res = json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, staff) });
  res.headers.append("Set-Cookie", cookie("sa_sp", "", 0));
  return res;
}
__name(handleStaffCode, "handleStaffCode");

// src/activity-log.js — one timeline of what staff and the manager did, for the manager
var LOG_EN = {
  "log masuk": "Logged in", "log masuk (kod e-mel)": "Logged in with the code from their email", "log masuk (2 langkah)": "Logged in (2-step)",
  "log keluar": "Logged out", "tandatangan terima slip gaji": "Signed to confirm they received their payslip", "pertikai slip gaji": "Asked a question about their payslip", "ingatkan tandatangan slip gaji": "Reminded a staff member to sign their payslip", "tandatangan baharu slip gaji": "Signed payslips with a new signature", "backup malam dihantar": "Nightly backup saved", "muat turun backup": "Downloaded a backup", "peranti baharu log masuk": "Manager signed in on a new device", "log keluar semua peranti": "Logged out of all their other devices", "log keluar semua peranti admin": "Logged the manager out on all other devices", "log keluar semua peranti staff": "Logged a staff member out on all devices", "ralat aplikasi": "Server errors reported", "buang hari cuti (bekerja)": "Took a worked day out of approved leave", "slip gaji perlu dikemas kini": "Payslips need updating (calendar changed after publishing)", "klinik ditutup": "Closed the clinic for a day", "klinik dibuka semula": "Reopened the clinic on a closed day", "baca notis privasi": "Read the privacy notice", "tetapan privasi": "Changed how long records are kept", "pembersihan data": "Old records deleted (retention rules)", "skrin kaunter disediakan": "Set up a reception screen", "skrin kaunter dibuang": "Turned off reception screens", "tukar jadual": "Changed a shift", "tukar jadual mingguan": "Changed a usual weekly shift", "dokumen dipindah ke R2": "Documents moved to file storage", "laporan bulanan dihantar": "Monthly report emailed", "simpan draf gaji": "Saved a payroll draft", "tetapan gaji": "Changed pay rules", "peringatan clock out": "Clock-out reminder sent (still clocked in at 10:30pm)", "kod log masuk dihantar": "Sign-in code emailed", "tukar PIN": "Changed their PIN",
  "buka slip gaji": "Opened a payslip", "minta batal cuti": "Asked to cancel approved leave", "batal permohonan cuti": "Cancelled a leave request",
  "kata laluan betul, kod dihantar": "Admin password correct, code emailed", "tukar tetapan": "Changed attendance settings",
  "tukar kata laluan admin": "Changed the admin password", "tolak batal cuti": "Kept leave (refused the cancellation)",
  "tetapan slip gaji": "Changed payslip details", "tetapan cuti": "Changed leave settings", "terbit slip gaji": "Published payslips",
  "tarik balik slip gaji": "Removed a payslip", "tambah staff": "Added a staff member", "tambah Wi-Fi klinik": "Added a clinic Wi-Fi network",
  "setup admin": "Set up the admin account", "semak rekod ditanda": "Marked a flagged clock-in as checked", "reset peranti": "Reset a registered phone",
  "reset kata laluan admin (emel)": "Reset the admin password by email", "reset PIN": "Reset a staff PIN", "rekod manual": "Added a manual clock record",
  "minta reset kata laluan": "Asked for an admin password reset", "lulus batal cuti": "Approved a leave cancellation", "kemas kini staff": "Updated a staff member",
  "kemas kini cuti staff": "Updated a staff member's leave settings", "eksport CSV": "Downloaded attendance CSV", "buat asal keputusan cuti": "Undid a leave decision",
  "buang Wi-Fi klinik": "Removed a clinic Wi-Fi network", "batal rekod": "Cancelled a clock record", "lulus cuti": "Approved leave", "tolak cuti": "Rejected leave"
};
var LOG_KIND = {
  "rekod manual": "clock", "klinik ditutup": "clock", "klinik dibuka semula": "clock", "skrin kaunter disediakan": "clock", "skrin kaunter dibuang": "clock", "tukar jadual": "clock", "tukar jadual mingguan": "clock", "batal rekod": "clock", "peringatan clock out": "clock", "semak rekod ditanda": "clock", "tukar tetapan": "clock", "reset peranti": "clock",
  "tambah Wi-Fi klinik": "clock", "buang Wi-Fi klinik": "clock", "eksport CSV": "clock",
  "minta batal cuti": "leave", "buang hari cuti (bekerja)": "leave", "batal permohonan cuti": "leave", "tolak batal cuti": "leave", "tetapan cuti": "leave", "lulus batal cuti": "leave",
  "kemas kini cuti staff": "leave", "buat asal keputusan cuti": "leave", "lulus cuti": "leave", "tolak cuti": "leave",
  "buka slip gaji": "pay", "tetapan slip gaji": "pay", "simpan draf gaji": "pay", "slip gaji perlu dikemas kini": "pay", "laporan bulanan dihantar": "pay", "tetapan gaji": "pay", "terbit slip gaji": "pay", "tarik balik slip gaji": "pay"
};
async function handleLogAdmin({ env, url }) {
  const q = url.searchParams;
  const day = /* @__PURE__ */ __name((s, d) => isDay(s) ? s : d, "day");
  const today = calendarDay(Date.now());
  const from = day(q.get("from"), calendarDay(Date.now() - 30 * DAY)), to = day(q.get("to"), today);
  const t0 = Date.parse(from + "T00:00:00+08:00"), t1 = Date.parse(to + "T23:59:59+08:00");
  const { results: staff } = await env.DB.prepare("SELECT id, code, name FROM staff").all();
  const byId = Object.fromEntries(staff.map((s) => [s.id, s]));
  const byCode = Object.fromEntries(staff.map((s) => [String(s.code).toUpperCase(), s]));
  const ev = [];
  const { results: au } = await env.DB.prepare("SELECT ts, actor, action, detail FROM audit WHERE ts BETWEEN ? AND ? ORDER BY ts DESC LIMIT 3000").bind(t0, t1).all();
  for (const a of au) {
    if (a.action === "mohon cuti" || a.action === "mohon cuti segera") continue;
    let who = String(a.actor || "");
    if (who.startsWith("staff:")) who = who.slice(6);
    const st = byCode[who.toUpperCase()];
    ev.push({ ts: a.ts, who: st ? st.code : "admin", name: st ? st.name : "Manager", kind: LOG_KIND[a.action] || "login", text: LOG_EN[a.action] || a.action, detail: a.detail || "" });
  }
  const { results: pu } = await env.DB.prepare("SELECT staff_id, type, ts, source, dist, acc, flags, net, voided, note FROM punches WHERE ts BETWEEN ? AND ? ORDER BY ts DESC LIMIT 3000").bind(t0, t1).all();
  for (const p of pu) {
    const s = byId[p.staff_id] || {};
    const flags = String(p.flags || "").split(",").filter(Boolean).map((f) => f.split(":")[0]);
    const bits = [];
    if (p.dist != null) bits.push(Math.round(p.dist) + " m from clinic");
    if (p.acc != null) bits.push("GPS \xB1" + Math.round(p.acc) + " m");
    if (p.source === "manual") bits.push("manual record" + (p.note ? ": " + p.note : ""));
    if (p.voided) bits.push("cancelled");
    ev.push({ ts: p.ts, who: s.code || "?", name: s.name || "", kind: "clock", text: p.type === "in" ? "Clocked in" : "Clocked out", detail: bits.join(", "), flags });
  }
  const { results: lr } = await env.DB.prepare("SELECT id, staff_id, type, start, end_day, days, urgent, status, created_at FROM leave_req WHERE created_at BETWEEN ? AND ? ORDER BY created_at DESC LIMIT 2000").bind(t0, t1).all();
  for (const r of lr) {
    const s = byId[r.staff_id] || {};
    ev.push({ ts: r.created_at, who: s.code || "?", name: s.name || "", kind: "leave", text: (r.urgent ? "Sent urgent " : "Applied for ") + (LEAVE_TYPE_NAMES[r.type] || r.type).toLowerCase(), detail: `${r.start}${r.end_day !== r.start ? " to " + r.end_day : ""}, ${r.days} day${r.days == 1 ? "" : "s"}, now ${r.status}` });
  }
  try {
    const { results: dc } = await env.DB.prepare("SELECT d.staff_id, d.name, d.created_at, r.type, r.start FROM leave_doc d LEFT JOIN leave_req r ON r.id = d.req_id WHERE d.created_at BETWEEN ? AND ? ORDER BY d.created_at DESC LIMIT 1000").bind(t0, t1).all();
    for (const d of dc) {
      const s = byId[d.staff_id] || {};
      ev.push({ ts: d.created_at, who: s.code || "?", name: s.name || "", kind: "leave", text: "Uploaded a document", detail: `${d.name}${d.type ? " for " + (LEAVE_TYPE_NAMES[d.type] || d.type).toLowerCase() + " on " + d.start : ""}` });
    }
  } catch (e) { }
  ev.sort((a, b) => b.ts - a.ts);
  return json({ from, to, events: ev.slice(0, 5000), staff: staff.map((s) => ({ code: s.code, name: s.name })) });
}
__name(handleLogAdmin, "handleLogAdmin");

// src/ops.js — new-device admin alert, log out all devices, backups (download + nightly email)
var DEV_DAYS = 730;
async function adminDeviceCheck(env, settings, request, ip) {
  let list = [];
  try { list = JSON.parse(settings.admin_devices || "[]"); } catch { list = []; }
  if (!Array.isArray(list)) list = [];
  let id = String(getCookie(request, "sa_dev") || "");
  if (!/^[a-f0-9]{32}$/.test(id)) id = "";
  const now = Date.now();
  const ua = clean(request.headers.get("User-Agent"), 160);
  const known = id && list.find((d) => d.id === id);
  if (known) {
    known.last = now;
    await saveSetting(env, "admin_devices", JSON.stringify(list.slice(-20)));
    return null;
  }
  id = randomHex(16);
  list.push({ id, ua, first: now, last: now, ip });
  await saveSetting(env, "admin_devices", JSON.stringify(list.slice(-20)));
  const when = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ");
  try {
    await sendClinicMail(env, "New device signed in to the clinic admin", [
      "The clinic admin was just opened on a device that hasn't signed in before.",
      "",
      `When: ${when} (Malaysia time)`,
      `Browser: ${ua || "unknown"}`,
      `IP address: ${ip}`,
      "",
      "If this was you, there's nothing to do.",
      "If it wasn't you, open the staff app now, go to Menu > Clinic settings > Log out all devices, and change the admin password."
    ]);
  } catch (e) {
    console.error("device mail", e && e.stack || e);
  }
  await audit(env, "admin", "peranti baharu log masuk", `${ua} IP ${ip}`);
  return cookie("sa_dev", id, DEV_DAYS * 86400);
}
__name(adminDeviceCheck, "adminDeviceCheck");
async function handleOpsAdmin({ request, env, settings, path, method, body, ip }) {
  if (path === "logout-all" && method === "POST") {
    const ver = String((parseInt(settings.admin_ver || "1", 10) || 1) + 1);
    await saveSetting(env, "admin_ver", ver);
    await saveSetting(env, "admin_devices", JSON.stringify([]));
    await audit(env, "admin", "log keluar semua peranti admin", "IP " + ip);
    const res = json({ ok: true });
    res.headers.append("Set-Cookie", await adminCookie(settings, ver));
    res.headers.append("Set-Cookie", cookie("sa_dev", "", 0));
    return res;
  }
  if (path === "devices" && method === "GET") {
    let list = [];
    try { list = JSON.parse(settings.admin_devices || "[]"); } catch { }
    const me = String(getCookie(request, "sa_dev") || "");
    return json({ devices: (Array.isArray(list) ? list : []).map((d) => ({ ua: d.ua, first: d.first, last: d.last, ip: d.ip, me: d.id === me })) });
  }
  if (path === "staff-logout" && method === "POST") {
    const id = parseInt(body.staff_id, 10) || 0;
    const s = await env.DB.prepare("SELECT code, name FROM staff WHERE id = ?").bind(id).first();
    if (!s) return fail("Staff not found.", 404);
    await env.DB.prepare("UPDATE staff SET pin_ver = pin_ver + 1 WHERE id = ?").bind(id).run();
    await audit(env, "admin", "log keluar semua peranti staff", `${s.code} ${s.name}`);
    return json({ ok: true });
  }
  if (path === "errors" && method === "GET") return json({ errors: await recentErrors(env, 7 * 864e5) });
  if (path === "backup-status" && method === "GET") {
    const v = parseJson(settings.backup_last || "null", null);
    let r2 = [];
    if (env.DOCS) { try { r2 = (await env.DOCS.list({ prefix: "backups/", limit: 100 })).objects.map((x) => ({ key: x.key.slice(8), kb: Math.round(x.size / 1024) })).sort((a, b) => b.key.localeCompare(a.key)); } catch (e) { } }
    return json({ last: v, r2, connected: !!env.DOCS, errors7: (await recentErrors(env, 7 * 864e5)).length });
  }
  if (path.startsWith("backup-file/") && method === "GET") {
    const name = path.slice("backup-file/".length);
    if (!env.DOCS || !/^klinik-staff-backup-\d{4}-\d{2}-\d{2}\.json\.gz$/.test(name)) return fail("Not found", 404);
    const obj = await env.DOCS.get("backups/" + name);
    if (!obj) return fail("Not found", 404);
    await audit(env, "admin", "muat turun backup", name);
    return new Response(obj.body, { headers: { "Content-Type": "application/gzip", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
  }
  if (path === "docs" && method === "GET") {
    await docsEnsure(env);
    const r = await env.DB.prepare("SELECT SUM(CASE WHEN r2 IS NULL THEN 1 ELSE 0 END) AS db, SUM(CASE WHEN r2 IS NULL THEN 0 ELSE 1 END) AS r2, COALESCE(SUM(size), 0) AS bytes FROM leave_doc").first();
    return json({ connected: !!env.DOCS, in_db: r.db || 0, in_r2: r.r2 || 0, bytes: r.bytes || 0 });
  }
  if (path === "docs-move" && method === "POST") {
    if (!env.DOCS) return fail("File storage isn't connected yet.");
    const n = await docMigrate(env, 200);
    return json({ ok: true, moved: n });
  }
  if (path === "backup" && method === "GET") {
    const data = await backupData(env, { docs: "all" });
    const gz = await gzipText(JSON.stringify(data));
    await audit(env, "admin", "muat turun backup", `${data.counts.total} rows`);
    const name = `klinik-staff-backup-${calendarDay(Date.now())}.json.gz`;
    return new Response(gz, { headers: { "Content-Type": "application/gzip", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
  }
  return fail("Not found", 404);
}
__name(handleOpsAdmin, "handleOpsAdmin");
async function handleOpsStaff({ env, settings, staff, ip }) {
  await env.DB.prepare("UPDATE staff SET pin_ver = pin_ver + 1 WHERE id = ?").bind(staff.id).run();
  const fresh = await env.DB.prepare("SELECT * FROM staff WHERE id = ?").bind(staff.id).first();
  await audit(env, staff.code, "log keluar semua peranti", "IP " + ip);
  return json({ ok: true }, 200, { "Set-Cookie": await staffCookie(settings, fresh) });
}
__name(handleOpsStaff, "handleOpsStaff");
var SECRET_SETTINGS = ["session_key", "reset_hash", "reset_exp", "mfa_hash", "mfa_exp", "mfa_tries", "admin_devices", "vapid_jwk", "kiosk_key", "admin_hash", "admin_salt", "admin_pep"];
function b64OfBytes(v) {
  const u = v instanceof ArrayBuffer ? new Uint8Array(v) : v instanceof Uint8Array ? v : Uint8Array.from(v);
  let s = "";
  for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
  return btoa(s);
}
__name(b64OfBytes, "b64OfBytes");
async function backupData(env, opt) {
  const { results: tabs } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT IN ('attempts', 'push_sub', 'staff_otp') ORDER BY name").all();
  const out = { app: "staff.klinikalbaghdadi.com", format: 2, made_at: new Date().toISOString(), note: "Staff PIN hashes, the manager password and sign-in secrets are left out. After a restore, reset each staff PIN and use Forgot password for the manager. Documents kept in file storage (R2) are listed by their r2 key; their files stay in the R2 bucket.", schema: [], tables: {}, counts: { total: 0 } };
  const { results: sch } = await env.DB.prepare("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND (type = 'table' OR type = 'index') ORDER BY type DESC, name").all();
  out.schema = sch.filter((x) => !["attempts", "push_sub", "staff_otp"].includes(x.name)).map((x) => x.sql);
  for (const { name } of tabs) {
    let sql = `SELECT * FROM "${name}"`;
    const { results } = await env.DB.prepare(sql).all();
    if (name === "leave_doc") {
      await docsEnsure(env);
      // nightly: every document is listed; files still in the database are included if added in the last day,
      // files in R2 stay there. Manual download ("all"): every file is included.
      for (const r of results) {
        if (opt.docs === "all") { if (r.r2 && !r.data) r.data = await docBytes(env, r); }
        else if (r.r2 || r.created_at < Date.now() - 26 * HOUR) r.data = null;
      }
    }
    const rows = results.map((r) => {
      const o = {};
      for (const k in r) {
        const v = r[k];
        if (name === "staff" && (k === "pin_hash" || k === "pin_salt")) continue;
        o[k] = v instanceof ArrayBuffer || v instanceof Uint8Array || Array.isArray(v) && k === "data" ? { $b64: b64OfBytes(v) } : v;
      }
      return o;
    }).filter((o) => !(name === "settings" && SECRET_SETTINGS.includes(o.k)));
    out.tables[name] = rows;
    out.counts[name] = rows.length;
    out.counts.total += rows.length;
  }
  return out;
}
__name(backupData, "backupData");
async function gzipText(s) {
  return await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
}
__name(gzipText, "gzipText");
async function nightlyBackup(env) {
  const steps = [];
  try { await docMigrate(env, 50); } catch (e) { console.error("doc migrate", e && e.stack || e); }
  const data = await backupData(env, { docs: "nightly" });
  const gz = await gzipText(JSON.stringify(data));
  const day = calendarDay(Date.now());
  const fname = `klinik-staff-backup-${day}.json.gz`;
  const c = data.counts;
  let r2ok = false, kept = 0;
  if (env.DOCS) {
    try {
      await env.DOCS.put("backups/" + fname, gz, { httpMetadata: { contentType: "application/gzip" } });
      r2ok = !!await env.DOCS.head("backups/" + fname);
      // keep the last 30 nightly backups in file storage
      const list = await env.DOCS.list({ prefix: "backups/", limit: 1000 });
      const keys = list.objects.map((x) => x.key).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - 30))) await env.DOCS.delete(k);
      kept = Math.min(keys.length, 30);
    } catch (e) { console.error("r2 backup", e && e.stack || e); }
  }
  let mailed = false;
  if (env.MAIL && env.RESET_TO) {
    const attach = gz.byteLength < 15 * 1048576;
    const b64 = attach ? b64OfBytes(gz).replace(/.{1,76}/g, "$&\r\n") : "";
    const bound = "b" + randomHex(12);
    const from = "noreply@klinikalbaghdadi.com";
    const raw = [
      `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
      `To: <${env.RESET_TO}>`,
      `Subject: Staff app backup ${day}`,
      `Date: ${mailDate(Date.now())}`,
      `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
      "MIME-Version: 1.0",
      `Content-Type: multipart/mixed; boundary="${bound}"`,
      "",
      `--${bound}`,
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      `Nightly backup of the staff app (staff.klinikalbaghdadi.com), ${day}.`,
      "",
      `Staff: ${c.staff || 0}   Clock records: ${c.punches || 0}   Leave requests: ${c.leave_req || 0}   Payslips: ${c.payslip || 0}   Documents: ${c.leave_doc || 0}   Log entries: ${c.audit || 0}`,
      r2ok ? `Also saved in Cloudflare file storage (R2), which keeps the last ${kept} nights. MC slips and other documents are kept there as files.` : "File storage (R2) isn't connected, so this email is the only copy.",
      attach ? "" : "The backup is too big to attach; it's in file storage.",
      "",
      "Keep these emails. The attachment holds salaries and IC numbers, so don't forward it.",
      "",
      ...(attach ? [`--${bound}`, `Content-Type: application/gzip; name="${fname}"`, `Content-Disposition: attachment; filename="${fname}"`, "Content-Transfer-Encoding: base64", "", b64] : []),
      `--${bound}--`,
      ""
    ].join("\r\n");
    try { await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw)); mailed = true; } catch (e) { console.error("backup mail", e && e.stack || e); }
  }
  const kb = Math.round(gz.byteLength / 1024);
  await saveSetting(env, "backup_last", JSON.stringify({ at: Date.now(), kb, rows: c.total, r2: r2ok, mailed, kept }));
  await audit(env, "admin", "backup malam dihantar", `${c.total} rows, ${kb} KB${r2ok ? ", R2" : ""}${mailed ? ", e-mel" : ""}`);
  try { await privacyPurge(env, await loadSettings(env, randomHex), true); } catch (e) { console.error("privacy purge", e && e.stack || e); }
  await payStaleAlert(env, null, payMonthsAround(3), true);
  await errorDigest(env);
}
__name(nightlyBackup, "nightlyBackup");

// src/docs.js — staff documents (MC slips etc.) kept in Cloudflare R2 file storage when it is connected
var DOC_MAX_R2 = 8 * 1024 * 1024;
var docsReady = false;
async function docsEnsure(env) {
  if (docsReady) return;
  try { await env.DB.prepare("ALTER TABLE leave_doc ADD COLUMN r2 TEXT").run(); } catch { }
  docsReady = true;
}
__name(docsEnsure, "docsEnsure");
async function docPut(env, id, bytes, mime) {
  if (!env.DOCS) return null;
  const key = `docs/${id}`;
  await env.DOCS.put(key, bytes, { httpMetadata: { contentType: mime } });
  return key;
}
__name(docPut, "docPut");
async function docBytes(env, row) {
  if (row && row.r2 && env.DOCS) {
    const obj = await env.DOCS.get(row.r2);
    if (obj) return await obj.arrayBuffer();
  }
  return row ? row.data : null;
}
__name(docBytes, "docBytes");
// Copy documents still held in the database into R2, a few at a time, then clear them from the database.
async function docMigrate(env, max) {
  if (!env.DOCS) return 0;
  await docsEnsure(env);
  const { results } = await env.DB.prepare("SELECT id, mime, data FROM leave_doc WHERE r2 IS NULL AND data IS NOT NULL LIMIT ?").bind(max || 25).all();
  let n = 0;
  for (const r of results) {
    const bytes = r.data instanceof ArrayBuffer ? new Uint8Array(r.data) : new Uint8Array(r.data || []);
    if (!bytes.length) continue;
    const key = await docPut(env, r.id, bytes, r.mime);
    const back = await env.DOCS.head(key);
    if (!back || back.size !== bytes.length) continue;
    await env.DB.prepare("UPDATE leave_doc SET r2 = ?, data = NULL WHERE id = ?").bind(key, r.id).run();
    n++;
  }
  if (n) await audit(env, "admin", "dokumen dipindah ke R2", `${n} dokumen`);
  return n;
}
__name(docMigrate, "docMigrate");

// src/push.js — Web Push (VAPID + aes128gcm, RFC 8291/8292) for staff and the manager
var pushReady = false;
async function ensurePush(env) {
  if (pushReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_sub (endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL, staff_id INTEGER, is_admin INTEGER DEFAULT 0, ua TEXT DEFAULT '', created_at INTEGER, last_ok INTEGER)").run();
  pushReady = true;
}
__name(ensurePush, "ensurePush");
var b64u = /* @__PURE__ */ __name((buf) => { const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }, "b64u");
var unb64u = /* @__PURE__ */ __name((s) => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }, "unb64u");
var cat = /* @__PURE__ */ __name((...a) => { const n = a.reduce((t, x) => t + x.length, 0); const o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; }, "cat");
var VAPID = null;
async function vapidKeys(env, settings) {
  if (VAPID) return VAPID;
  let jwk = null;
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'vapid_jwk'").first();
  if (row && row.v) { try { jwk = JSON.parse(row.v); } catch { jwk = null; } }
  if (!jwk) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    await env.DB.prepare("INSERT INTO settings (k, v) VALUES ('vapid_jwk', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(jwk)).run();
  }
  const priv = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const pub = cat(new Uint8Array([4]), unb64u(jwk.x), unb64u(jwk.y));
  VAPID = { priv, pub, pubB64: b64u(pub) };
  return VAPID;
}
__name(vapidKeys, "vapidKeys");
async function hkdf(salt, ikm, info, bytes) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, bytes * 8));
}
__name(hkdf, "hkdf");
var enc = new TextEncoder();
async function pushEncrypt(sub, payload) {
  const uaPub = unb64u(sub.p256dh), auth = unb64u(sub.auth);
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, shared, cat(enc.encode("WebPush: info\0"), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(enc.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);
  return cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
__name(pushEncrypt, "pushEncrypt");
async function vapidAuth(v, endpoint) {
  const aud = new URL(endpoint).origin;
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: "mailto:dr.albaghdadigroup@gmail.com" })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, v.priv, enc.encode(head + "." + body)));
  return `vapid t=${head}.${body}.${b64u(sig)}, k=${v.pubB64}`;
}
__name(vapidAuth, "vapidAuth");
async function pushSendOne(env, v, sub, msg) {
  try {
    const body = await pushEncrypt(sub, JSON.stringify(msg));
    const r = await fetch(sub.endpoint, { method: "POST", headers: { "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "high", Authorization: await vapidAuth(v, sub.endpoint) }, body });
    if (r.status === 404 || r.status === 410) await env.DB.prepare("DELETE FROM push_sub WHERE endpoint = ?").bind(sub.endpoint).run();
    else if (r.ok) await env.DB.prepare("UPDATE push_sub SET last_ok = ? WHERE endpoint = ?").bind(Date.now(), sub.endpoint).run();
    else console.error("push", r.status, (await r.text()).slice(0, 200));
    return r.ok;
  } catch (e) {
    console.error("push send", e && e.stack || e);
    return false;
  }
}
__name(pushSendOne, "pushSendOne");
// to: { admin: true } or { staff: id }. msg: { title, body, url, tag }
async function pushNotify(env, to, msg) {
  try {
    await ensurePush(env);
    const q = to.admin ? "SELECT * FROM push_sub WHERE is_admin = 1" : "SELECT * FROM push_sub WHERE staff_id = ?";
    const st = env.DB.prepare(q);
    const { results } = await (to.admin ? st : st.bind(to.staff)).all();
    if (!results.length) return 0;
    msg = to.admin ? { title: msg.title, body: msg.body, url: msg.url, tag: msg.tag } : pushFor(await staffPref(env, to.staff), msg);
    if (!msg) return 0;
    const settings = null;
    const v = await vapidKeys(env, settings);
    const out = await Promise.all(results.map((s) => pushSendOne(env, v, s, msg)));
    return out.filter(Boolean).length;
  } catch (e) {
    console.error("pushNotify", e && e.stack || e);
    return 0;
  }
}
__name(pushNotify, "pushNotify");
async function handlePush({ request, env, settings, path, method, body }) {
  await ensurePush(env);
  if (path === "key" && method === "GET") return json({ key: (await vapidKeys(env, settings)).pubB64 });
  const role = body && body.role === "admin" ? "admin" : "staff";
  let staff = null;
  if (role === "admin") {
    if (!await isAdmin(request, settings)) return fail("Sila log masuk sebagai admin.", 401);
  } else {
    staff = await currentStaff(request, env, settings);
    if (!staff) return fail("Please log in.", 401);
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "sub") {
    const s = body.sub || {};
    const ep = String(s.endpoint || ""), keys = s.keys || {};
    if (!/^https:\/\/[^\s]{10,800}$/.test(ep) || !keys.p256dh || !keys.auth) return fail("That browser didn't give a valid subscription.");
    await env.DB.prepare(
      "INSERT INTO push_sub (endpoint, p256dh, auth, staff_id, is_admin, ua, created_at) VALUES (?,?,?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, staff_id = COALESCE(excluded.staff_id, push_sub.staff_id), is_admin = MAX(push_sub.is_admin, excluded.is_admin), ua = excluded.ua"
    ).bind(ep, clean(keys.p256dh, 200), clean(keys.auth, 60), staff ? staff.id : null, role === "admin" ? 1 : 0, clean(request.headers.get("User-Agent"), 160), Date.now()).run();
    return json({ ok: true });
  }
  if (path === "unsub") {
    const ep = String(body.endpoint || "");
    if (role === "admin") await env.DB.prepare("UPDATE push_sub SET is_admin = 0 WHERE endpoint = ?").bind(ep).run();
    else await env.DB.prepare("UPDATE push_sub SET staff_id = NULL WHERE endpoint = ? AND staff_id = ?").bind(ep, staff.id).run();
    await env.DB.prepare("DELETE FROM push_sub WHERE endpoint = ? AND staff_id IS NULL AND is_admin = 0").bind(ep).run();
    return json({ ok: true });
  }
  if (path === "test") {
    const n = await pushNotify(env, role === "admin" ? { admin: true } : { staff: staff.id }, { title: "Notifications are on", body: role === "admin" ? "You'll be told about new leave, urgent leave and flagged clock-ins." : "You'll be told when your leave is decided and when a payslip is ready.", url: "/#home", tag: "test", ms: { title: "Notifikasi dihidupkan", body: "Anda akan dimaklumkan bila cuti anda diputuskan dan bila slip gaji sudah sedia." } });
    return n ? json({ ok: true, sent: n }) : fail("No device is set up for notifications yet.");
  }
  return fail("Not found", 404);
}
__name(handlePush, "handlePush");

function pushDates(ds) {
  ds = (ds || []).filter(isDay).sort();
  const f = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }), "f");
  if (!ds.length) return "";
  return ds.length === 1 ? f(ds[0]) : f(ds[0]) + " \u2013 " + f(ds[ds.length - 1]);
}
__name(pushDates, "pushDates");

// src/remind.js — missed clock-outs: a 10:30pm reminder and a list for the manager to fix
var LAST_PUNCH_SQL = "p.voided = 0 AND p.ts = (SELECT MAX(q.ts) FROM punches q WHERE q.staff_id = p.staff_id AND q.day = p.day AND q.voided = 0)";
async function missingOuts(env, days) {
  const now = Date.now(), today = workDay(now), from = workDay(now - days * DAY);
  const { results } = await env.DB.prepare(
    `SELECT p.id, p.staff_id, p.day, p.type, p.ts, s.name, s.code, s.shift_start FROM punches p JOIN staff s ON s.id = p.staff_id WHERE p.day >= ? AND p.day < ? AND ${LAST_PUNCH_SQL} ORDER BY p.day DESC, s.name`
  ).bind(from, today).all();
  return results.filter((r) => r.type === "in").map((r) => ({ id: r.id, staff_id: r.staff_id, name: r.name, code: r.code, day: r.day, in_ts: r.ts }));
}
__name(missingOuts, "missingOuts");
async function clockoutReminder(env) {
  const day = workDay(Date.now());
  const { results } = await env.DB.prepare(
    `SELECT p.staff_id, p.type, p.ts, s.name FROM punches p JOIN staff s ON s.id = p.staff_id WHERE s.active = 1 AND p.day = ? AND ${LAST_PUNCH_SQL}`
  ).bind(day).all();
  const open = results.filter((r) => r.type === "in");
  let reached = 0;
  for (const r of open) {
    reached += (await pushNotify(env, { staff: r.staff_id }, { title: "Still clocked in", body: `You clocked in at ${hhmm(r.ts)}. If you've finished for the day, open the app and clock out now.`, url: "/#home", tag: "out-" + day, ms: { title: "Masih clock in", body: `Anda clock in pada ${hhmm(r.ts)}. Jika sudah habis kerja, buka app dan clock out sekarang.` } })) ? 1 : 0;
  }
  if (open.length) {
    await pushNotify(env, { admin: true }, { title: open.length === 1 ? `${open[0].name} is still clocked in` : `${open.length} staff still clocked in`, body: `${open.map((r) => `${r.name} (since ${hhmm(r.ts)})`).join(", ")}. ${reached ? "They've been sent a reminder." : "They don't have notifications on, so they weren't reminded."}`, url: "/#attendance", tag: "out-" + day });
    await audit(env, "admin", "peringatan clock out", open.map((r) => r.name).join(", "));
  }
  return open.length;
}
__name(clockoutReminder, "clockoutReminder");

// src/payroll.js — prepare a month's payroll from attendance and leave, then publish it as payslips
var PAYROLL_SCHEMA = "CREATE TABLE IF NOT EXISTS pay_draft (month TEXT NOT NULL, staff_id INTEGER NOT NULL, input TEXT NOT NULL, updated_at INTEGER, PRIMARY KEY (month, staff_id))";
var payrollReady = false;
var PR_RULE_NUM = ["basic", "rate", "epf_ee", "epf_er", "socso_ee", "socso_er", "eis_ee", "eis_er"];
var PR_IN_NUM = ["working_days", "unpaid_days", "extra_hours", "allowance", "claims", "other_ded"];
var prNum = /* @__PURE__ */ __name((v) => { const n = Number(String(v ?? "").replace(/[^0-9.\-]/g, "")); return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0; }, "prNum");
function payRules(settings) {
  let r = {};
  try { r = JSON.parse(settings.pay_rules || "{}") || {}; } catch { r = {}; }
  const t = /* @__PURE__ */ __name((v, d) => isTime(v) ? v : d, "t");
  return { open: t(r.open, "10:00"), close: t(r.close, "22:00"), break_h: r.break_h ?? 2, staff: r.staff && typeof r.staff === "object" ? r.staff : {}, seeded: !!settings.pay_rules };
}
__name(payRules, "payRules");
// Same sums as the Payroll tab of the PAYSLIP sheet.
function payCalc(r, i) {
  const r2 = /* @__PURE__ */ __name((v) => Math.round(v * 100) / 100, "r2");
  const up = /* @__PURE__ */ __name((v) => Math.ceil(r2(v) - 1e-9), "up");
  const n = /* @__PURE__ */ __name((v) => Number(v) || 0, "n");
  const wd = n(i.working_days), ud = n(i.unpaid_days), basic = n(r.basic), rate = n(r.rate), xh = n(i.extra_hours);
  const extra_pay = r2(xh * rate);
  const unpaid_ded = wd ? r2(basic / wd * ud) : 0;
  const allowance = n(i.allowance), claims = n(i.claims), other_ded = n(i.other_ded);
  const gross = r2(basic + extra_pay + allowance);
  const base = basic - unpaid_ded;
  const epf = up(base * n(r.epf_ee) / 100), epf_er = up(base * n(r.epf_er) / 100);
  const socso = n(r.socso_ee), eis = n(r.eis_ee);
  const total_ded = r2(epf + socso + eis + unpaid_ded + other_ded);
  return { working_days: wd, unpaid_days: ud, basic, extra_hours: xh, extra_rate: rate, extra_pay, allowance, unpaid_ded, gross, epf, socso, eis, other_ded, total_ded, claims, net: r2(gross - total_ded + claims), epf_er, socso_er: n(r.socso_er), eis_er: n(r.eis_er) };
}
__name(payCalc, "payCalc");
// Clinic hours a day (open to close, less the break), contract hours a day, and the extra hours a day between them.
function payHours(rules, staffRule, nWorkdays) {
  const mins = /* @__PURE__ */ __name((v) => +v.slice(0, 2) * 60 + +v.slice(3, 5), "mins");
  const clinic = Math.max(0, (mins(rules.close) - mins(rules.open)) / 60 - (Number(rules.break_h) || 0));
  const week = Number(staffRule && staffRule.week_hours) || 45;
  const contract = Math.round(week / (nWorkdays || 5) * 100) / 100;
  return { clinic, week, contract, extra: Math.max(0, Math.round((clinic - contract) * 100) / 100) };
}
__name(payHours, "payHours");
var monthDays = /* @__PURE__ */ __name((m) => { const [y, mo] = m.split("-").map(Number); const n = new Date(Date.UTC(y, mo, 0)).getUTCDate(); return Array.from({ length: n }, (_, i) => `${m}-${String(i + 1).padStart(2, "0")}`); }, "monthDays");
async function payrollEnsure(env) {
  if (payrollReady) return;
  await ensurePay(env);
  await env.DB.prepare(PAYROLL_SCHEMA).run();
  try { await env.DB.prepare("ALTER TABLE payslip ADD COLUMN basis TEXT").run(); } catch (e) { }
  payrollReady = true;
}
__name(payrollEnsure, "payrollEnsure");
var PR_AUTO = ["working_days", "unpaid_days", "extra_hours"];
var PR_AUTO_NAME = { working_days: "working days", unpaid_days: "unpaid leave days", extra_hours: "extra hours" };
var prSame = /* @__PURE__ */ __name((a, b) => Math.abs((Number(a) || 0) - (Number(b) || 0)) < 0.005, "prSame");
async function payrollMonth(env, settings, month) {
  await payrollEnsure(env);
  const rules = payRules(settings);
  const lc = leaveCfg(settings);
  const days = monthDays(month), today = workDay(Date.now());
  const hol = new Map((lc.holidays || []).filter((h) => h.date.startsWith(month)).map((h) => [h.date, h.name]));
  const wdays = lc.workdays || [1, 2, 3, 4, 5];
  const workDays = days.filter((d) => wdays.includes(dowOf(d)) && !hol.has(d));
  const holOnWork = [...hol].filter(([d]) => wdays.includes(dowOf(d))).map(([date, name]) => ({ date, name }));
  const { results: staff } = await env.DB.prepare("SELECT id, code, name, shift_start, active FROM staff ORDER BY code").all();
  const { results: punches } = await env.DB.prepare("SELECT staff_id, type, ts, day, voided, source, device_ok FROM punches WHERE day >= ? AND day <= ?").bind(days[0], days[days.length - 1]).all();
  const first = await env.DB.prepare("SELECT MIN(day) AS d FROM punches WHERE voided = 0").first();
  const { results: leave } = await env.DB.prepare("SELECT staff_id, type, dates, half FROM leave_req WHERE status = 'approved' AND start <= ? AND end_day >= ?").bind(days[days.length - 1], days[0]).all();
  const { results: pub } = await env.DB.prepare("SELECT staff_id, month, data, published_at, basis FROM payslip ORDER BY month DESC").all();
  const { results: drafts } = await env.DB.prepare("SELECT staff_id, input, updated_at FROM pay_draft WHERE month = ?").bind(month).all();
  const cfg = payCfg(settings);
  const RS = await rosterLoad(env, settings, days[0], days[days.length - 1]);
  const out = [];
  for (const s of staff) {
    const all = pub.filter((p) => p.staff_id === s.id), mine = all.filter((p) => p.month <= month);
    const thisSlip = mine.find((p) => p.month === month);
    const prev = mine.find((p) => p.month < month);
    if (!s.active && !thisSlip) continue;
    // pay rules: saved ones, else worked out from the latest published payslip
    let r = rules.staff[s.code];
    let guessed = false;
    if (!r) {
      const d = parseJson((all[0] || {}).data, {});
      const base = (d.basic || 0) - (d.unpaid_ded || 0);
      r = { basic: d.basic || 0, rate: d.extra_rate || 0, epf_ee: base ? Math.round(d.epf / base * 100) : 0, epf_er: base ? Math.round(d.epf_er / base * 100) : 0, socso_ee: d.socso || 0, socso_er: d.socso_er || 0, eis_ee: d.eis || 0, eis_er: d.eis_er || 0, week_hours: 45, extra: "contract" };
      guessed = true;
    }
    // leave in this month
    const lv = {};
    let unpaid = 0;
    for (const q of leave.filter((v) => v.staff_id === s.id)) {
      const ds = parseJson(q.dates, []).filter((d) => d.startsWith(month));
      const n = countLeave(q.type, ds, q.half, lc);
      if (!n) continue;
      lv[q.type] = (lv[q.type] || 0) + n;
      if (q.type === "unpaid") unpaid += n;
    }
    // attendance in this month
    const hrs = payHours(rules, r, wdays.length);
    const byD = byDay(punches.filter((p) => p.staff_id === s.id));
    let present = 0, ms = 0, over = 0, offDays = 0;
    const missed = [], seen = new Set();
    for (const d of Object.keys(byD).sort()) {
      const sm = summariseDay(byD[d], d, s.shift_start, 0);
      if (sm.firstIn === null) continue;
      seen.add(d);
      present++;
      // one clock-in and one clock-out across a long day: take the unpaid break off
      const worked = sm.count <= 2 && sm.ms > 6 * 36e5 ? Math.max(0, sm.ms - (Number(rules.break_h) || 0) * 36e5) : sm.ms;
      ms += worked;
      if (sm.open && d < today) missed.push(d);
      if (!sm.open) over += workDays.includes(d) ? Math.max(0, worked - hrs.contract * 36e5) : worked;
      if (!workDays.includes(d)) offDays++;
    }
    // rostered working days with no clock-in and no approved leave (only where clock records exist)
    const absent = days.filter((d) => { const sh = RS.shift(s.id, d); return d < today && first && first.d && d >= first.d && !sh.off && !(sh.leave && !sh.leave.half) && !seen.has(d); });
    const worked_leave = days.filter((d) => { const sh = RS.shift(s.id, d); return sh.leave && !sh.leave.half && seen.has(d); });
    const draft = drafts.find((v) => v.staff_id === s.id);
    const wd = workDays.length;
    const pd = parseJson((prev || {}).data, {});
    // shifts rostered on rest days or public holidays (e.g. a Saturday screening) are all extra hours
    const restShifts = days.filter((d) => !workDays.includes(d)).map((d) => ({ day: d, ...RS.shift(s.id, d) })).filter((x) => !x.off && x.hours > 0).map((x) => ({ day: x.day, start: x.start, end: x.end, hours: x.hours, note: x.note || "" }));
    const restH = Math.round(restShifts.reduce((a, x) => a + x.hours, 0) * 100) / 100;
    const xh = Math.max(0, Math.round(((wd - unpaid) * hrs.extra + restH) * 100) / 100);
    const suggest = { working_days: wd, unpaid_days: unpaid, extra_hours: xh, allowance: pd.allowance || 0, claims: 0, other_ded: 0, notes: "" };
    if (r.extra === "clock") suggest.extra_hours = Math.round(over / 36e5 * 4) / 4;
    // a saved draft follows the calendar for figures the manager didn't change; changed ones are kept and flagged
    let dOut = null;
    const changes = [];
    if (draft) {
      const din = parseJson(draft.input, {});
      dOut = { ...din, updated_at: draft.updated_at };
      delete dOut.basis;
      const b = din.basis;
      if (b) for (const k of PR_AUTO) {
        if (prSame(din[k], b[k])) { if (!prSame(din[k], suggest[k])) { changes.push({ k, name: PR_AUTO_NAME[k], from: din[k], to: suggest[k], auto: true }); dOut[k] = suggest[k]; } }
        else if (!prSame(b[k], suggest[k])) changes.push({ k, name: PR_AUTO_NAME[k], yours: din[k], now: suggest[k], auto: false });
      }
    }
    // a published payslip whose calendar figures have changed since it was published
    let pubOut = null;
    if (thisSlip) {
      const pdx = parseJson(thisSlip.data, {}), bs = parseJson(thisSlip.basis, null);
      const stale = bs ? PR_AUTO.filter((k) => !prSame(bs[k], suggest[k])).map((k) => ({ k, name: PR_AUTO_NAME[k], then: bs[k], now: suggest[k], slip: pdx[k] })) : [];
      pubOut = { at: thisSlip.published_at, net: pdx.net, stale, tracked: !!bs };
    }
    out.push({
      staff_id: s.id, code: s.code, name: s.name, label: ((cfg.staff || {})[s.code] || {}).xlabel || "Extra hours",
      rules: r, guessed, leave: lv, hours: hrs, rest: { shifts: restShifts, hours: restH },
      att: { present, hours: Math.round(ms / 36e5 * 100) / 100, over: Math.round(over / 36e5 * 4) / 4, missed, off_days: offDays, absent, worked_leave },
      suggest, draft: dOut, changes,
      published: pubOut,
      prev: prev ? { month: prev.month, net: pd.net, allowance: pd.allowance || 0 } : null
    });
  }
  const md = monthDays(month);
  return { month, today, work_days: workDays.length, holidays: holOnWork, records_from: first && first.d || null, partial: !first || !first.d || first.d > md[0] || md[md.length - 1] >= today, open: rules.open, close: rules.close, break_h: rules.break_h, staff: out };
}
__name(payrollMonth, "payrollMonth");
// Published payslips whose working days, unpaid leave or extra hours no longer match the calendar, roster and leave.
async function payStale(env, settings, months) {
  const out = [];
  for (const m of months) {
    const pm = await payrollMonth(env, settings, m);
    for (const v of pm.staff) if (v.published && v.published.stale.length) out.push({ month: m, staff_id: v.staff_id, code: v.code, name: v.name, stale: v.published.stale });
  }
  return out;
}
__name(payStale, "payStale");
var payMonthsAround = /* @__PURE__ */ __name((n) => { const t = workDay(Date.now()); const out = []; for (let i = 0; i < n; i++) { const d = new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1 - i, 1)); out.push(d.toISOString().slice(0, 7)); } return out; }, "payMonthsAround");
// Tell the manager (once per change) when something makes a published payslip out of date.
async function payStaleAlert(env, settings, months, email) {
  try {
    settings = settings || await loadSettings(env, randomHex);
    const list = await payStale(env, settings, [...new Set(months)].filter(isMonth));
    for (const m of [...new Set(list.map((x) => x.month))]) {
      const items = list.filter((x) => x.month === m);
      const sig = JSON.stringify(items.map((x) => [x.code, x.stale.map((s) => [s.k, s.now])]));
      const key = "paystale:" + m;
      const prev = await env.DB.prepare("SELECT v FROM settings WHERE k = ?").bind(key).first();
      if (prev && prev.v === sig) continue;
      await saveSetting(env, key, sig);
      const mn = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
      const what = items.map((x) => `${x.name}: ${x.stale.map((s) => `${s.name} ${s.then} → ${s.now}`).join(", ")}`).join("; ");
      await pushNotify(env, { admin: true }, { title: `${mn} payslips need updating`, body: `${what}. Open Prepare payroll and publish again.`, url: "/#payprep", tag: "paystale-" + m });
      if (email) { try { await sendClinicMail(env, `${mn} payslips need updating`, [`Something changed after the ${mn} payslips were published (leave, roster, a clinic closure or attendance), so these figures no longer match:`, "", ...items.map((x) => `${x.name}: ${x.stale.map((s) => `${s.name} was ${s.then}, now ${s.now}`).join("; ")}`), "", "Open the staff app, Payslips > Prepare payroll, check the figures and publish again:", "https://staff.klinikalbaghdadi.com/#payprep"]); } catch (e) { } }
      await audit(env, "admin", "slip gaji perlu dikemas kini", `${m}: ${what}`);
    }
    return list;
  } catch (e) { console.error("pay stale", e && e.stack || e); return []; }
}
__name(payStaleAlert, "payStaleAlert");
async function handlePayroll({ env, settings, path, method, body, url }) {
  await payrollEnsure(env);
  const rules = payRules(settings);
  if (path === "stale" && method === "GET") return json({ stale: await payStale(env, settings, payMonthsAround(3)) });
  if (path === "prepare" && method === "GET") {
    const month = url.searchParams.get("month") || "";
    if (!isMonth(month)) return fail("Choose a month.");
    return json(await payrollMonth(env, settings, month));
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "draft") {
    if (!isMonth(body.month)) return fail("Choose a month.");
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 50) : [];
    const now = Date.now();
    for (const r of rows) {
      const id = parseInt(r.staff_id, 10) || 0;
      if (!id) continue;
      const input = { notes: clean(r.notes, 600) };
      for (const k of PR_IN_NUM) input[k] = prNum(r[k]);
      if (r.basis && typeof r.basis === "object") { input.basis = {}; for (const k of PR_AUTO) input.basis[k] = prNum(r.basis[k]); }
      await env.DB.prepare("INSERT INTO pay_draft (month, staff_id, input, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(month, staff_id) DO UPDATE SET input = excluded.input, updated_at = excluded.updated_at").bind(body.month, id, JSON.stringify(input), now).run();
    }
    await audit(env, "admin", "simpan draf gaji", `${body.month}, ${rows.length} staff`);
    return json({ ok: true, at: now });
  }
  if (path === "publish") {
    if (!isMonth(body.month)) return fail("Choose a month.");
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 50) : [];
    const sg = await paySign(env, settings, body);
    if (sg.error) return fail(sg.error);
    const { results: staff } = await env.DB.prepare("SELECT id, code, name FROM staff").all();
    const now = Date.now(), done = [], skipped = [];
    const fresh = await payrollMonth(env, settings, body.month);
    const newRules = { ...rules.staff };
    for (const r of rows) {
      const s = staff.find((v) => v.id === (parseInt(r.staff_id, 10) || 0));
      if (!s) continue;
      let rule = rules.staff[s.code];
      if (!rule) {
        const g = r.rules || {};
        rule = { extra: g.extra === "clock" ? "clock" : "contract", week_hours: prNum(g.week_hours) || 45 };
        for (const k of PR_RULE_NUM) rule[k] = prNum(g[k]);
        newRules[s.code] = rule;
      }
      const input = {};
      for (const k of PR_IN_NUM) input[k] = prNum(r[k]);
      const data = payClean({ ...payCalc(rule, input), slip_no: body.month.replace("-", "") + "-" + s.code, notes: clean(r.notes, 600) });
      if (!(data.basic > 0)) { skipped.push(s.name); continue; }
      await env.DB.prepare("INSERT INTO payslip (staff_id, month, data, published_at, sig_id, signed_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, month) DO UPDATE SET data = excluded.data, published_at = excluded.published_at, sig_id = excluded.sig_id, signed_at = excluded.signed_at, ack_png = CASE WHEN payslip.data = excluded.data THEN payslip.ack_png END, ack_at = CASE WHEN payslip.data = excluded.data THEN payslip.ack_at END, query_note = CASE WHEN payslip.data = excluded.data THEN payslip.query_note END, query_at = CASE WHEN payslip.data = excluded.data THEN payslip.query_at END").bind(s.id, body.month, JSON.stringify(data), now, sg.id || null, sg.id ? now : null).run();
      const fs = fresh.staff.find((x) => x.staff_id === s.id);
      if (fs) { const bs = {}; for (const k of PR_AUTO) bs[k] = fs.suggest[k]; await env.DB.prepare("UPDATE payslip SET basis = ? WHERE staff_id = ? AND month = ?").bind(JSON.stringify(bs), s.id, body.month).run(); }
      await env.DB.prepare("DELETE FROM pay_draft WHERE month = ? AND staff_id = ?").bind(body.month, s.id).run();
      done.push({ s, data });
    }
    if (!done.length) return fail("Nothing to publish. Set each staff member's basic salary under Pay rules first.");
    if (JSON.stringify(newRules) !== JSON.stringify(rules.staff)) await saveSetting(env, "pay_rules", JSON.stringify({ open: rules.open, close: rules.close, break_h: rules.break_h, staff: newRules }));
    await audit(env, "admin", "terbit slip gaji", `${body.month}: ${done.map((d) => d.s.code + " RM" + d.data.net.toFixed(2)).join(", ")} (dari kehadiran${sg.id ? ", ditandatangan" : ""})`);
    const [y, mo] = body.month.split("-");
    const mname = new Date(Date.UTC(+y, +mo - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
    for (const d of done) await pushNotify(env, { staff: d.s.id }, { ...payReadyMsg(mname, msMonth(body.month), !!sg.id), url: "/#payslips", tag: "pay-" + body.month, kind: "payslip" });
    return json({ ok: true, published: done.length, skipped, total_net: Math.round(done.reduce((a, d) => a + d.data.net, 0) * 100) / 100 });
  }
  if (path === "rules") {
    const st = {};
    const inS = body.staff && typeof body.staff === "object" ? body.staff : {};
    for (const code of Object.keys(inS).slice(0, 50)) {
      const v = inS[code] || {};
      const o = { extra: v.extra === "clock" ? "clock" : "contract", week_hours: prNum(v.week_hours) || 45 };
      for (const k of PR_RULE_NUM) o[k] = prNum(v[k]);
      if (o.week_hours < 1 || o.week_hours > 72) return fail("Contract hours a week must be 1–72.");
      if (o.epf_ee > 30 || o.epf_er > 30) return fail("EPF rates are percentages, for example 11 and 12.");
      st[clean(code, 12).toUpperCase()] = o;
    }
    const open = String(body.open || ""), close = String(body.close || ""), br = prNum(body.break_h);
    if (!isTime(open) || !isTime(close) || close <= open) return fail("Set the clinic's opening and closing times.");
    if (br < 0 || br > 6) return fail("The break must be 0–6 hours.");
    await saveSetting(env, "pay_rules", JSON.stringify({ open, close, break_h: br, staff: { ...rules.staff, ...st } }));
    await audit(env, "admin", "tetapan gaji", Object.keys(st).join(","));
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePayroll, "handlePayroll");

// src/roster.js — weekly shift pattern per staff member, with changes for single days (Saturday screenings, swaps, days off)
var rosterReady = false;
async function rosterEnsure(env) {
  if (rosterReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS roster (staff_id INTEGER NOT NULL, day TEXT NOT NULL, start TEXT, end_t TEXT, off INTEGER DEFAULT 0, note TEXT DEFAULT '', updated_at INTEGER, PRIMARY KEY (staff_id, day))").run();
  rosterReady = true;
}
__name(rosterEnsure, "rosterEnsure");
function rosterPatterns(settings) {
  try { const p = JSON.parse(settings.roster_pattern || "{}"); return p && typeof p === "object" ? p : {}; } catch { return {}; }
}
__name(rosterPatterns, "rosterPatterns");
// Versions of one staff member's usual week, each in force from a date: [{ from, week }], oldest first.
// week: index 0 = Sunday ... 6 = Saturday; each [start, end] or null for a rest day.
function rosterVersions(settings, sid) {
  const p = rosterPatterns(settings)[sid];
  const fix = /* @__PURE__ */ __name((w) => w.map((v) => Array.isArray(v) && isTime(v[0]) && isTime(v[1]) ? v : null), "fix");
  if (Array.isArray(p) && p.length === 7 && !p[0]?.from) return [{ from: "0000-00-00", week: fix(p) }];
  return Array.isArray(p) ? p.filter((v) => v && isDay(v.from) && Array.isArray(v.week) && v.week.length === 7).map((v) => ({ from: v.from, week: fix(v.week) })).sort((a, b) => a.from.localeCompare(b.from)) : [];
}
__name(rosterVersions, "rosterVersions");
function rosterWeek(settings, s, day) {
  const vs = rosterVersions(settings, s.id).filter((v) => !day || v.from <= day);
  if (vs.length) return vs[vs.length - 1].week;
  const lc = leaveCfg(settings), rules = payRules(settings);
  const start = isTime(s.shift_start) ? s.shift_start : rules.open;
  return [0, 1, 2, 3, 4, 5, 6].map((d) => (lc.workdays || [1, 2, 3, 4, 5]).includes(d) ? [start, rules.close] : null);
}
__name(rosterWeek, "rosterWeek");
var rosterHours = /* @__PURE__ */ __name((start, end, breakH) => {
  if (!isTime(start) || !isTime(end)) return 0;
  const m = (v) => +v.slice(0, 2) * 60 + +v.slice(3, 5);
  let h = (m(end) - m(start) + (m(end) <= m(start) ? 1440 : 0)) / 60;
  if (h > 6) h -= Number(breakH) || 0;
  return Math.max(0, Math.round(h * 100) / 100);
}, "rosterHours");
// Everything needed to answer "what is this person's shift on this day?" for a range of days.
async function rosterLoad(env, settings, from, to) {
  await rosterEnsure(env);
  const lc = leaveCfg(settings);
  const hol = new Map((lc.holidays || []).map((h) => [h.date, h.name]));
  const { results: staff } = await env.DB.prepare("SELECT id, shift_start FROM staff").all();
  const { results: over } = await env.DB.prepare("SELECT staff_id, day, start, end_t, off, note FROM roster WHERE day >= ? AND day <= ?").bind(from, to).all();
  let leave = [];
  try {
    leave = (await env.DB.prepare("SELECT staff_id, type, dates, half FROM leave_req WHERE status = 'approved' AND start <= ? AND end_day >= ?").bind(to, from).all()).results;
  } catch { }
  const weekOf = /* @__PURE__ */ __name((sid, day) => { const s = staff.find((x) => x.id === sid); return s ? rosterWeek(settings, s, day) : []; }, "weekOf");
  const weeks = {};
  for (const s of staff) weeks[s.id] = rosterWeek(settings, s, from);
  const ov = new Map(over.map((r) => [r.staff_id + "|" + r.day, r]));
  const lv = new Map();
  for (const q of leave) for (const d of parseJson(q.dates, [])) lv.set(q.staff_id + "|" + d, { type: q.type, half: q.half || "" });
  const breakH = payRules(settings).break_h;
  const shift = /* @__PURE__ */ __name((sid, day) => {
    const o = ov.get(sid + "|" + day), l = lv.get(sid + "|" + day) || null;
    let r;
    if (o) r = o.off ? { off: true, src: "day", note: o.note || "" } : { start: o.start, end: o.end_t, src: "day", note: o.note || "" };
    else if (hol.has(day)) r = { off: true, src: "holiday", note: hol.get(day) };
    else {
      const w = weekOf(sid, day)[dowOf(day)];
      r = w ? { start: w[0], end: w[1], src: "week" } : { off: true, src: "week" };
    }
    r.leave = l;
    r.hours = r.off ? 0 : rosterHours(r.start, r.end, breakH);
    // a full day of approved leave means no shift to be late for
    r.lateFrom = r.off || l && !l.half ? null : r.start;
    return r;
  }, "shift");
  return { shift, weeks };
}
__name(rosterLoad, "rosterLoad");
var addDays = /* @__PURE__ */ __name((d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10), "addDays");
async function handleRosterAdmin({ env, settings, path, method, body, url }) {
  await rosterEnsure(env);
  if (path === "week" && method === "GET") {
    let from = url.searchParams.get("from") || workDay(Date.now());
    if (!isDay(from)) return fail("Choose a week.");
    from = addDays(from, -((dowOf(from) + 6) % 7));
    const to = addDays(from, 6);
    const R = await rosterLoad(env, settings, from, to);
    const { results: staff } = await env.DB.prepare("SELECT id, code, name, active FROM staff WHERE active = 1 ORDER BY code").all();
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(from, i));
    const rules = payRules(settings);
    const hol = new Map((leaveCfg(settings).holidays || []).map((h) => [h.date, h.name]));
    return json({
      from, to, days, today: workDay(Date.now()), holidays: days.filter((d) => hol.has(d)).map((d) => ({ day: d, name: hol.get(d), closed: /^Clinic closed/i.test(hol.get(d)) })), clinic: { open: rules.open, close: rules.close, break_h: rules.break_h },
      staff: staff.map((s) => ({ id: s.id, code: s.code, name: s.name, week: R.weeks[s.id], days: days.map((d) => ({ day: d, ...R.shift(s.id, d) })) }))
    });
  }
  if (method !== "POST") return fail("Not found", 404);
  if (path === "close" || path === "reopen") {
    const day = String(body.day || ""), today = workDay(Date.now());
    if (!isDay(day) || day < addDays(today, -60) || day > addDays(today, 365)) return fail("Choose a date from the last 2 months to a year ahead.");
    const lc = leaveCfg(settings);
    const hols = (lc.holidays || []).slice();
    const at = hols.findIndex((h) => h.date === day);
    const nice = new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" });
    const { results: staff } = await env.DB.prepare("SELECT id FROM staff WHERE active = 1").all();
    if (path === "close") {
      const reason = clean(body.reason, 50);
      if (at >= 0) return fail(/^Clinic closed/i.test(hols[at].name) ? "The clinic is already closed that day." : `That day is already a public holiday (${hols[at].name}).`);
      hols.push({ date: day, name: "Clinic closed" + (reason ? ": " + reason : "") });
      hols.sort((a, b) => a.date.localeCompare(b.date));
      await saveSetting(env, "leave_cfg", JSON.stringify({ ...lc, holidays: hols }));
      await audit(env, "admin", "klinik ditutup", `${day}${reason ? " (" + reason + ")" : ""}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      if (day >= today) for (const s of staff) await pushNotify(env, { staff: s.id }, { title: day === today ? "The clinic is closed today" : `The clinic is closed on ${nice}`, body: `${reason ? reason + ". " : ""}You don't need to come in, and it doesn't use your leave.`, url: "/#calendar", tag: "closed-" + day, ms: { title: day === today ? "Klinik tutup hari ini" : `Klinik tutup pada ${msDay(day, true)}`, body: `${reason ? reason + ". " : ""}Anda tidak perlu datang, dan ia tidak menggunakan cuti anda.` } });
      return json({ ok: true });
    }
    if (at < 0 || !/^Clinic closed/i.test(hols[at].name)) return fail("The clinic isn't marked closed that day.");
    hols.splice(at, 1);
    await saveSetting(env, "leave_cfg", JSON.stringify({ ...lc, holidays: hols }));
    await audit(env, "admin", "klinik dibuka semula", day);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
    if (day >= today) for (const s of staff) await pushNotify(env, { staff: s.id }, { title: `The clinic is open on ${nice} after all`, body: "Your usual shift applies. Check your shifts in the app.", url: "/#home", tag: "closed-" + day, ms: { title: `Klinik dibuka pada ${msDay(day, true)}`, body: "Syif biasa anda terpakai. Semak syif anda dalam app." } });
    return json({ ok: true });
  }
  if (path === "set") {
    const sid = parseInt(body.staff_id, 10) || 0, day = String(body.day || "");
    const s = await env.DB.prepare("SELECT id, code, name, shift_start FROM staff WHERE id = ?").bind(sid).first();
    if (!s || !isDay(day)) return fail("Choose a staff member and a day.");
    const off = !!body.off, start = String(body.start || ""), end = String(body.end || ""), note = clean(body.note, 80);
    if (!off && (!isTime(start) || !isTime(end) || start === end)) return fail("Set a start and an end time.");
    const now = Date.now();
    if (body.mode === "week") {
      const pats = rosterPatterns(settings);
      const val = off ? null : [start, end], dw = dowOf(day);
      let vs = rosterVersions(settings, sid);
      const base = rosterWeek(settings, s, day).slice();
      base[dw] = val;
      vs = vs.filter((v) => v.from !== day).map((v) => v.from > day ? { from: v.from, week: v.week.map((x, i) => i === dw ? val : x) } : v);
      vs.push({ from: day, week: base });
      pats[sid] = vs.sort((a, b) => a.from.localeCompare(b.from));
      await saveSetting(env, "roster_pattern", JSON.stringify(pats));
      await env.DB.prepare("DELETE FROM roster WHERE staff_id = ? AND day >= ? AND CAST(strftime('%w', day) AS INTEGER) = ?").bind(sid, day, dowOf(day)).run();
      const dn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dowOf(day)];
      await audit(env, "admin", "tukar jadual mingguan", `${s.code} ${dn}: ${off ? "cuti rehat" : start + "-" + end}, mulai ${day}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      return json({ ok: true });
    }
    if (body.mode === "reset") {
      await env.DB.prepare("DELETE FROM roster WHERE staff_id = ? AND day = ?").bind(sid, day).run();
      await audit(env, "admin", "tukar jadual", `${s.code} ${day}: ikut jadual biasa`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
      return json({ ok: true });
    }
    await env.DB.prepare("INSERT INTO roster (staff_id, day, start, end_t, off, note, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(staff_id, day) DO UPDATE SET start = excluded.start, end_t = excluded.end_t, off = excluded.off, note = excluded.note, updated_at = excluded.updated_at")
      .bind(sid, day, off ? null : start, off ? null : end, off ? 1 : 0, note, now).run();
    await audit(env, "admin", "tukar jadual", `${s.code} ${day}: ${off ? "tidak bertugas" : start + "-" + end}${note ? " (" + note + ")" : ""}`);
    await payStaleAlert(env, await loadSettings(env, randomHex), [day.slice(0, 7)]);
    if (day >= workDay(now) && day <= addDays(workDay(now), 14)) {
      await pushNotify(env, { staff: sid }, { title: "Your shift changed", body: `${new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "short" })}: ${off ? "day off" : start + " to " + end}${note ? " (" + note + ")" : ""}.`, url: "/#home", tag: "roster-" + day, kind: "shift", ms: { title: "Syif anda bertukar", body: `${msDay(day, true)}: ${off ? "tidak bertugas" : start + " hingga " + end}${note ? " (" + note + ")" : ""}.` } });
    }
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handleRosterAdmin, "handleRosterAdmin");
async function rosterMine(env, settings, staff) {
  const today = workDay(Date.now()), to = addDays(today, 13);
  const R = await rosterLoad(env, settings, today, to);
  const out = [];
  for (let i = 0; i <= 13; i++) { const d = addDays(today, i); out.push({ day: d, ...R.shift(staff.id, d) }); }
  return out;
}
__name(rosterMine, "rosterMine");

// src/kiosk.js — reception screen with a code that changes every 30 seconds.
// A staff member who isn't on the clinic Wi-Fi types the code when clocking in, which proves they're at the clinic.
var KIOSK_STEP = 3e4;
async function kioskKey(env, settings) {
  if (settings.kiosk_key) return settings.kiosk_key;
  const k = randomHex(32);
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('kiosk_key', ?)").bind(k).run();
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'kiosk_key'").first();
  settings.kiosk_key = row.v;
  return row.v;
}
__name(kioskKey, "kioskKey");
async function kioskCodeAt(key, step) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("kiosk:" + step)));
  const o = mac[mac.length - 1] & 15;
  const n = ((mac[o] & 127) << 24 | mac[o + 1] << 16 | mac[o + 2] << 8 | mac[o + 3]) % 1e6;
  return String(n).padStart(6, "0");
}
__name(kioskCodeAt, "kioskCodeAt");
// The current code or the one just before it (about a minute in all).
async function kioskCheck(env, settings, code) {
  code = String(code || "").replace(/\D/g, "");
  if (code.length !== 6) return false;
  const key = await kioskKey(env, settings), step = Math.floor(Date.now() / KIOSK_STEP);
  for (const s of [step, step - 1]) if (safeEqual(await kioskCodeAt(key, s), code)) return true;
  return false;
}
__name(kioskCheck, "kioskCheck");
async function kioskScreen(request, settings) {
  const t = await readToken(settings, getCookie(request, "sa_k"));
  return !!(t && t.k === 1 && String(t.v) === String(settings.kiosk_ver || "1"));
}
__name(kioskScreen, "kioskScreen");
async function handleKiosk({ request, env, settings, path, method }) {
  if (path === "code" && method === "GET") {
    if (!await kioskScreen(request, settings)) return fail("This screen isn't set up. Ask the manager to set it up from Clinic Wi-Fi.", 401);
    const key = await kioskKey(env, settings), now = Date.now(), step = Math.floor(now / KIOSK_STEP);
    return json({ code: await kioskCodeAt(key, step), left: KIOSK_STEP - now % KIOSK_STEP, step: KIOSK_STEP, now });
  }
  return fail("Not found", 404);
}
__name(handleKiosk, "handleKiosk");
async function kioskPair(settings) {
  const tok = await makeToken(settings, { k: 1, v: settings.kiosk_ver || "1", exp: Date.now() + 730 * DAY });
  return cookie("sa_k", tok, 730 * 86400);
}
__name(kioskPair, "kioskPair");

// src/privacy.js — PDPA: how long records are kept (deleted automatically each night), and staff reading the notice
var PRIV_DEF = { keep_years: 7, loc_months: 12 };
function privCfg(settings) {
  let c = {};
  try { c = JSON.parse(settings.privacy_cfg || "{}") || {}; } catch { c = {}; }
  const ky = Math.round(Number(c.keep_years)), lm = Math.round(Number(c.loc_months));
  return { keep_years: ky >= 6 && ky <= 20 ? ky : PRIV_DEF.keep_years, loc_months: lm >= 3 && lm <= 60 ? lm : PRIV_DEF.loc_months };
}
__name(privCfg, "privCfg");
function privAcks(settings) {
  try { const a = JSON.parse(settings.privacy_ack || "{}"); return a && typeof a === "object" ? a : {}; } catch { return {}; }
}
__name(privAcks, "privAcks");
var privShift = /* @__PURE__ */ __name((day, months) => { const d = new Date(day + "T00:00:00Z"); d.setUTCMonth(d.getUTCMonth() - months); return d.toISOString().slice(0, 10); }, "privShift");
function privCutoffs(settings) {
  const c = privCfg(settings), today = workDay(Date.now());
  const keep = privShift(today, c.keep_years * 12), loc = privShift(today, c.loc_months);
  return { ...c, keep, keepTs: Date.parse(keep + "T00:00:00Z") - TZ_OFFSET_MS, loc };
}
__name(privCutoffs, "privCutoffs");
var PRIV_TABLES = ["punches", "leave_req", "leave_doc", "payslip", "audit", "roster", "pay_draft"];
async function privTableSet(env) {
  const { results } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
  return new Set(results.map((r) => r.name));
}
__name(privTableSet, "privTableSet");
// What the rules would remove right now (preview) or do remove (run).
async function privacyPurge(env, settings, run) {
  const c = privCutoffs(settings), have = await privTableSet(env), out = {};
  const q = /* @__PURE__ */ __name(async (key, table, where, binds) => {
    if (!have.has(table)) { out[key] = 0; return; }
    const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).bind(...binds).first();
    out[key] = r ? r.n : 0;
    if (run && out[key]) {
      if (table === "leave_doc" && env.DOCS) {
        const { results } = await env.DB.prepare(`SELECT r2 FROM leave_doc WHERE ${where} AND r2 IS NOT NULL`).bind(...binds).all();
        for (const d of results) { try { await env.DOCS.delete(d.r2); } catch (e) { } }
      }
      await env.DB.prepare(`DELETE FROM ${table} WHERE ${where}`).bind(...binds).run();
    }
  }, "q");
  await q("documents", "leave_doc", "created_at < ? OR req_id IN (SELECT id FROM leave_req WHERE end_day < ?)", [c.keepTs, c.keep]);
  await q("leave", "leave_req", "end_day < ?", [c.keep]);
  await q("clock", "punches", "day < ?", [c.keep]);
  await q("payslips", "payslip", "month < ?", [c.keep.slice(0, 7)]);
  await q("roster", "roster", "day < ?", [c.keep]);
  await q("drafts", "pay_draft", "month < ?", [c.keep.slice(0, 7)]);
  await q("log", "audit", "ts < ?", [c.keepTs]);
  // location, network and phone details of older clock-ins: the times stay
  if (have.has("punches")) {
    const where = "day < ? AND (lat IS NOT NULL OR lng IS NOT NULL OR ip IS NOT NULL OR ua IS NOT NULL OR dev IS NOT NULL OR net IS NOT NULL)";
    let n = 0;
    try { n = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM punches WHERE ${where}`).bind(c.loc).first()).n; } catch { n = 0; }
    out.locations = n;
    if (run && n) await env.DB.prepare(`UPDATE punches SET lat = NULL, lng = NULL, acc = NULL, ip = NULL, ua = NULL, dev = NULL, net = NULL WHERE ${where}`).bind(c.loc).run();
  }
  const total = Object.values(out).reduce((a, n) => a + n, 0);
  if (run && total) await audit(env, "admin", "pembersihan data", Object.entries(out).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(", ") + ` (sebelum ${c.keep}; lokasi sebelum ${c.loc})`);
  return { cutoffs: { keep: c.keep, loc: c.loc }, counts: out, total };
}
__name(privacyPurge, "privacyPurge");
async function handlePrivacyAdmin({ env, settings, path, method, body }) {
  if (path === "state" && method === "GET") {
    const { results: staff } = await env.DB.prepare("SELECT id, code, name, active FROM staff ORDER BY code").all();
    const acks = privAcks(settings);
    return json({ cfg: privCfg(settings), preview: await privacyPurge(env, settings, false), acks: staff.filter((s) => s.active).map((s) => ({ id: s.id, code: s.code, name: s.name, at: acks[s.id] || null })) });
  }
  if (path === "cfg" && method === "POST") {
    const ky = Math.round(Number(body.keep_years)), lm = Math.round(Number(body.loc_months));
    if (!(ky >= 6 && ky <= 20)) return fail("Keep records for 6 to 20 years. The Employment Act asks for at least 6.");
    if (!(lm >= 3 && lm <= 60)) return fail("Keep clock-in location for 3 to 60 months.");
    await saveSetting(env, "privacy_cfg", JSON.stringify({ keep_years: ky, loc_months: lm }));
    await audit(env, "admin", "tetapan privasi", `simpan ${ky} tahun, lokasi ${lm} bulan`);
    return json({ ok: true });
  }
  return fail("Not found", 404);
}
__name(handlePrivacyAdmin, "handlePrivacyAdmin");
async function handlePrivacyStaff({ env, settings, staff, path, method }) {
  const acks = privAcks(settings);
  if (path === "state" && method === "GET") return json({ cfg: privCfg(settings), read_at: staff ? acks[staff.id] || null : null });
  if (path === "ack" && method === "POST") {
    if (!staff) return fail("Please log in.", 401);
    if (!acks[staff.id]) {
      acks[staff.id] = Date.now();
      await saveSetting(env, "privacy_ack", JSON.stringify(acks));
      await audit(env, staff.code, "baca notis privasi", "");
    }
    return json({ ok: true, read_at: acks[staff.id] });
  }
  return fail("Not found", 404);
}
__name(handlePrivacyStaff, "handlePrivacyStaff");

// src/pepper.js — the manager password is mixed with a secret kept as a Cloudflare Worker secret (not in the database),
// so a copy of the database or a backup can't be used to guess the password offline.
async function adminSecret(env, pw) {
  pw = String(pw || "");
  if (!env.ADMIN_PEPPER) return pw;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PEPPER), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(pw)));
  return Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
}
__name(adminSecret, "adminSecret");
async function adminVerify(env, settings, pw) {
  const peppered = settings.admin_pep === "1";
  if (peppered && !env.ADMIN_PEPPER) return false;
  const ok = await verifySecret(peppered ? await adminSecret(env, pw) : String(pw || ""), settings.admin_salt, settings.admin_hash);
  if (ok && !peppered && env.ADMIN_PEPPER) {
    // upgrade an older password hash the first time the manager logs in
    const salt = randomHex(16);
    await saveSetting(env, "admin_hash", await hashSecret(await adminSecret(env, pw), salt));
    await saveSetting(env, "admin_salt", salt);
    await saveSetting(env, "admin_pep", "1");
    settings.admin_pep = "1";
  }
  return ok;
}
__name(adminVerify, "adminVerify");
async function adminStore(env, pw) {
  const salt = randomHex(16);
  await saveSetting(env, "admin_hash", await hashSecret(await adminSecret(env, pw), salt));
  await saveSetting(env, "admin_salt", salt);
  await saveSetting(env, "admin_pep", env.ADMIN_PEPPER ? "1" : "0");
}
__name(adminStore, "adminStore");

// src/errors.js — server errors are recorded so the manager hears about them, instead of nobody knowing
async function recordError(env, request, err, where) {
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS app_error (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, place TEXT, msg TEXT)").run();
    const place = where || (() => { try { const u = new URL(request.url); return request.method + " " + u.pathname; } catch { return "?"; } })();
    const msg = String(err && (err.stack || err.message) || err).slice(0, 800);
    await env.DB.prepare("INSERT INTO app_error (ts, place, msg) VALUES (?, ?, ?)").bind(Date.now(), String(place).slice(0, 120), msg).run();
    await env.DB.prepare("DELETE FROM app_error WHERE ts < ?").bind(Date.now() - 90 * 864e5).run();
  } catch (e) { console.error("record error", e && e.stack || e); }
}
__name(recordError, "recordError");
async function recentErrors(env, sinceMs) {
  try {
    const { results } = await env.DB.prepare("SELECT ts, place, msg FROM app_error WHERE ts > ? ORDER BY ts DESC LIMIT 50").bind(Date.now() - sinceMs).all();
    return results;
  } catch { return []; }
}
__name(recentErrors, "recentErrors");
// Once a day: tell the manager if anything went wrong in the last 24 hours.
async function errorDigest(env) {
  const list = await recentErrors(env, 24 * 36e5);
  if (!list.length) return 0;
  const by = {};
  for (const e of list) by[e.place] = (by[e.place] || 0) + 1;
  const what = Object.entries(by).map(([p, n]) => `${p} (${n}×)`).join(", ");
  await pushNotify(env, { admin: true }, { title: "The staff app had errors today", body: `${list.length} error${list.length > 1 ? "s" : ""}: ${what}. Details are in the email.`, url: "/#csettings", tag: "errors" });
  try {
    await sendClinicMail(env, `Staff app: ${list.length} error${list.length > 1 ? "s" : ""} in the last 24 hours`, [
      "These requests failed on the server. Staff may have seen \"Server error, try again\".",
      "",
      ...list.slice(0, 20).map((e) => `${new Date(e.ts + TZ_OFFSET_MS).toISOString().slice(0, 16).replace("T", " ")}  ${e.place}\n  ${String(e.msg).split("\n").slice(0, 3).join("\n  ")}`),
      "",
      "Forward this email to whoever maintains the app."
    ]);
  } catch (e) { }
  await audit(env, "admin", "ralat aplikasi", `${list.length}: ${what}`.slice(0, 400));
  return list.length;
}
__name(errorDigest, "errorDigest");

// src/report.js — the month's staff report, emailed to the clinic on the 1st (or on request)
var rEsc = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "rEsc");
var rRm = /* @__PURE__ */ __name((n) => "RM " + (Number(n) || 0).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), "rRm");
var rDay = /* @__PURE__ */ __name((d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }), "rDay");
var rMonth = /* @__PURE__ */ __name((m) => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1, 1)).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" }), "rMonth");
var rTitle = /* @__PURE__ */ __name((s) => String(s || "").toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()), "rTitle");
var rShift = /* @__PURE__ */ __name((m, n) => { const d = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1)); return d.toISOString().slice(0, 7); }, "rShift");
var R_LEAVE = { annual: "Annual", emergency: "Emergency", sick: "Medical (MC)", hosp: "Hospitalisation", maternity: "Maternity", paternity: "Paternity", unpaid: "Unpaid", festive: "Festive", replace: "Replacement" };
var R_FLAG = { wifi: "not on the clinic Wi-Fi", shared: "on another staff member's phone", phone: "not their usual phone" };
async function reportData(env, settings, month) {
  const pr = await payrollMonth(env, settings, month);
  const md = monthDays(month), last = md[md.length - 1];
  const lc = leaveCfg(settings);
  const workSet = new Set(md.filter((d) => (lc.workdays || [1, 2, 3, 4, 5]).includes(dowOf(d)) && !(lc.holidays || []).some((h) => h.date === d)));
  const { results: punches } = await env.DB.prepare("SELECT staff_id, type, ts, day, voided, device_ok, source, flags FROM punches WHERE day >= ? AND day <= ?").bind(md[0], last).all();
  const { results: leave } = await env.DB.prepare("SELECT staff_id, type, dates, half, status FROM leave_req WHERE status IN ('approved', 'pending') AND start <= ? AND end_day >= ?").bind(last, md[0]).all();
  const { results: slips } = await env.DB.prepare("SELECT staff_id, data, published_at FROM payslip WHERE month = ?").bind(month).all();
  const { results: staffRows } = await env.DB.prepare("SELECT id, shift_start FROM staff").all();
  const rules = payRules(settings);
  const recordsFrom = pr.records_from;
  const RS = await rosterLoad(env, settings, md[0], last);
  const attDays = Math.max(0, ...pr.staff.map((v) => md.filter((d) => recordsFrom && d >= recordsFrom && d < pr.today && !RS.shift(v.staff_id, d).off).length));
  const staff = [];
  for (const v of pr.staff) {
    const s = staffRows.find((x) => x.id === v.staff_id) || {};
    const mine = punches.filter((p) => p.staff_id === v.staff_id);
    const byD = byDay(mine);
    let lates = 0, lateMin = 0, manual = 0;
    const flagged = {};
    for (const d of Object.keys(byD)) {
      const sm = summariseDay(byD[d], d, RS.shift(v.staff_id, d).lateFrom, settings.grace_min);
      if (sm.late > 0) { lates++; lateMin += sm.late; }
    }
    for (const p of mine) {
      if (p.voided) continue;
      if (p.source === "manual") manual++;
      for (const f of String(p.flags || "").split(",").filter(Boolean)) { const k = f.split(":")[0]; flagged[k] = (flagged[k] || 0) + 1; }
    }
    const onLeave = new Set(), pending = [];
    for (const q of leave.filter((x) => x.staff_id === v.staff_id)) {
      const ds = parseJson(q.dates, []).filter((d) => d.startsWith(month));
      if (q.status === "approved") ds.forEach((d) => onLeave.add(d));
      else if (ds.length) pending.push(`${R_LEAVE[q.type] || q.type} ${ds.length > 1 ? rDay(ds[0]) + " – " + rDay(ds[ds.length - 1]) : rDay(ds[0])}`);
    }
    const absent = md.filter((d) => { const sh = RS.shift(v.staff_id, d); return d < pr.today && recordsFrom && d >= recordsFrom && !sh.off && !(sh.leave && !sh.leave.half) && !byD[d]?.some((p) => !p.voided && p.type === "in") && !onLeave.has(d); });
    const rostered = md.filter((d) => recordsFrom && d >= recordsFrom && d < pr.today && !RS.shift(v.staff_id, d).off).length;
    const slip = slips.find((x) => x.staff_id === v.staff_id);
    let pay;
    if (slip) { const d = parseJson(slip.data, {}); pay = { published: slip.published_at, gross: d.gross, net: d.net, er: (d.epf_er || 0) + (d.socso_er || 0) + (d.eis_er || 0) }; }
    else if (!(Number(v.rules.basic) > 0)) pay = { none: true, published: 0, net: 0 };
    else { const c = payCalc(v.rules, { ...v.suggest, ...(v.draft || {}) }); pay = { published: 0, gross: c.gross, net: c.net, er: c.epf_er + c.socso_er + c.eis_er, draft: !!v.draft }; }
    staff.push({ code: v.code, name: rTitle(v.name), rostered, att: v.att, lates, lateMin, manual, flagged, absent, leave: v.leave, pending, pay, label: rTitle(v.label), extra: (v.draft || v.suggest).extra_hours });
  }
  const nm = rShift(month, 1), nmd = monthDays(nm);
  const nextHol = (lc.holidays || []).filter((h) => h.date.startsWith(nm) && (lc.workdays || [1, 2, 3, 4, 5]).includes(dowOf(h.date)));
  const { results: nl } = await env.DB.prepare("SELECT l.type, l.dates, s.name FROM leave_req l JOIN staff s ON s.id = l.staff_id WHERE l.status = 'approved' AND l.start <= ? AND l.end_day >= ? ORDER BY l.start").bind(nmd[nmd.length - 1], nmd[0]).all();
  const nextLeave = nl.map((r) => { const ds = parseJson(r.dates, []).filter((d) => d.startsWith(nm)); return ds.length ? `${rTitle(r.name)}: ${R_LEAVE[r.type] || r.type}, ${ds.length > 1 ? rDay(ds[0]) + " – " + rDay(ds[ds.length - 1]) : rDay(ds[0])}` : ""; }).filter(Boolean);
  return { month, att_days: attDays, work_days: pr.work_days, holidays: pr.holidays, records_from: recordsFrom, partial: recordsFrom && recordsFrom > md[0], staff, next: { month: nm, holidays: nextHol, leave: nextLeave }, rules };
}
__name(reportData, "reportData");
function reportText(r) {
  const L = [];
  const mn = rMonth(r.month);
  L.push(`Staff report for ${mn}, Klinik Dr. Al Baghdadi`, "");
  L.push(`${r.work_days} working days${r.holidays.length ? " (less " + r.holidays.map((h) => `${h.name}, ${rDay(h.date)}`).join("; ") + ")" : ""}.`);
  if (r.partial) L.push(`Clock records start on ${rDay(r.records_from)}, so attendance before then is not counted.`);
  const pubAll = r.staff.every((s) => s.pay.published || s.pay.none);
  const tot = r.staff.reduce((a, s) => a + (s.pay.net || 0), 0);
  L.push(pubAll ? `Payroll: published, net ${rRm(tot)} in total.` : `Payroll: not all published yet. By the calendar, net comes to ${rRm(tot)} in total.`, "");
  for (const s of r.staff) {
    L.push(`${s.name} (${s.code})`);
    const a = s.att;
    L.push(`  Attendance: ${a.present} of ${s.rostered} rostered days${r.partial ? " with clock records" : ""}, ${a.hours} hours after breaks.`);
    L.push(`  Late: ${s.lates ? `${s.lates} time${s.lates > 1 ? "s" : ""}, ${s.lateMin} minutes in all` : "never"}.`);
    if (s.absent.length) L.push(`  Absent with no leave or clock-in: ${s.absent.map(rDay).join(", ")}.`);
    if (a.missed.length) L.push(`  Missed clock-outs: ${a.missed.map(rDay).join(", ")}.`);
    const fl = Object.entries(s.flagged);
    if (fl.length) L.push(`  Flagged clock-ins: ${fl.map(([k, n]) => `${n} ${R_FLAG[k] || k}`).join(", ")}.`);
    if (s.manual) L.push(`  Manual records: ${s.manual}.`);
    const lv = Object.entries(s.leave);
    L.push(`  Leave taken: ${lv.length ? lv.map(([k, n]) => `${R_LEAVE[k] || k} ${n}`).join(", ") : "none"}.${s.pending.length ? ` Waiting for approval: ${s.pending.join("; ")}.` : ""}`);
    L.push(`  Pay: ${s.pay.none ? "no salary set in Pay rules" : s.pay.published ? `published, gross ${rRm(s.pay.gross)}, net ${rRm(s.pay.net)}` : `not published yet. By the calendar, gross ${rRm(s.pay.gross)}, net ${rRm(s.pay.net)} (${s.label.toLowerCase()} ${s.extra} h)`}.`, "");
  }
  L.push(`Coming up in ${rMonth(r.next.month)}`);
  L.push(`  Public holidays: ${r.next.holidays.length ? r.next.holidays.map((h) => `${h.name}, ${rDay(h.date)}`).join("; ") : "none on working days"}.`);
  L.push(`  Approved leave: ${r.next.leave.length ? r.next.leave.join("; ") : "none"}.`, "");
  L.push("Open the staff app for details: https://staff.klinikalbaghdadi.com/#report");
  return L.join("\r\n");
}
__name(reportText, "reportText");
function reportHtml(r) {
  const mn = rMonth(r.month), e = rEsc;
  const tot = r.staff.reduce((a, s) => a + (s.pay.net || 0), 0), pubAll = r.staff.every((s) => s.pay.published || s.pay.none);
  const row = /* @__PURE__ */ __name((k, v, warn) => `<tr><td style="padding:6px 12px 6px 0;color:#5b6b68;vertical-align:top;white-space:nowrap">${e(k)}</td><td style="padding:6px 0;${warn ? "color:#a3263f;" : ""}">${v}</td></tr>`, "row");
  let h = `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#17211f;max-width:640px;margin:0 auto;line-height:1.5">`;
  h += `<p style="margin:0;color:#5b6b68">Klinik Dr. Al Baghdadi</p><h1 style="margin:4px 0 12px;font-size:24px">Staff report, ${e(mn)}</h1>`;
  h += `<p style="margin:0 0 6px"><b>${r.work_days} working days</b>${r.holidays.length ? " (less " + r.holidays.map((x) => e(x.name) + ", " + e(rDay(x.date))).join("; ") + ")" : ""}.</p>`;
  if (r.partial) h += `<p style="margin:0 0 6px;color:#5b6b68">Clock records start on ${e(rDay(r.records_from))}, so attendance before then is not counted.</p>`;
  h += `<p style="margin:0 0 18px">Payroll: ${pubAll ? `published, net <b>${e(rRm(tot))}</b> in total.` : `not all published yet. By the calendar, net comes to <b>${e(rRm(tot))}</b>.`}</p>`;
  for (const s of r.staff) {
    const a = s.att, fl = Object.entries(s.flagged), lv = Object.entries(s.leave);
    h += `<div style="border:1px solid #d9e2e0;border-radius:12px;padding:14px 16px;margin:0 0 14px"><h2 style="margin:0 0 6px;font-size:18px">${e(s.name)} <span style="color:#5b6b68;font-weight:400">${e(s.code)}</span></h2><table style="border-collapse:collapse;font-size:14px;width:100%">`;
    h += row("Attendance", `${a.present} of ${s.rostered} rostered days${r.partial ? " with clock records" : ""}, ${e(a.hours)} h after breaks`);
    h += row("Late", s.lates ? `${s.lates} time${s.lates > 1 ? "s" : ""}, ${s.lateMin} min in all` : "Never", s.lates > 2);
    if (s.absent.length) h += row("Absent, no leave", e(s.absent.map(rDay).join(", ")), true);
    if (a.missed.length) h += row("Missed clock-outs", e(a.missed.map(rDay).join(", ")), true);
    if (fl.length) h += row("Flagged clock-ins", e(fl.map(([k, n]) => `${n} ${R_FLAG[k] || k}`).join(", ")), true);
    if (s.manual) h += row("Manual records", String(s.manual));
    h += row("Leave taken", lv.length ? e(lv.map(([k, n]) => `${R_LEAVE[k] || k} ${n}`).join(", ")) : "None");
    if (s.pending.length) h += row("Waiting for approval", e(s.pending.join("; ")), true);
    h += row("Pay", s.pay.none ? "No salary set in Pay rules" : s.pay.published ? `Gross ${e(rRm(s.pay.gross))}, net <b>${e(rRm(s.pay.net))}</b> (published)` : `Not published yet. By the calendar: gross ${e(rRm(s.pay.gross))}, net <b>${e(rRm(s.pay.net))}</b> (${e(s.label.toLowerCase())} ${e(s.extra)} h)`, !s.pay.published);
    h += `</table></div>`;
  }
  h += `<h2 style="font-size:18px;margin:22px 0 6px">Coming up in ${e(rMonth(r.next.month))}</h2><table style="border-collapse:collapse;font-size:14px">`;
  h += row("Public holidays", r.next.holidays.length ? e(r.next.holidays.map((x) => `${x.name}, ${rDay(x.date)}`).join("; ")) : "None on working days");
  h += row("Approved leave", r.next.leave.length ? e(r.next.leave.join("; ")) : "None");
  h += `</table><p style="margin:22px 0 0"><a href="https://staff.klinikalbaghdadi.com/#report" style="color:#0d6b63">Open the staff app</a> for day-by-day details.</p></div>`;
  return h;
}
__name(reportHtml, "reportHtml");
async function sendMonthlyReport(env, settings, month) {
  if (!env.MAIL || !env.RESET_TO) return { error: "Email isn't set up." };
  settings = settings || await loadSettings(env, randomHex);
  const r = await reportData(env, settings, month);
  const from = "noreply@klinikalbaghdadi.com", bound = "b" + randomHex(12);
  const b64 = /* @__PURE__ */ __name((s) => b64OfBytes(new TextEncoder().encode(s)).replace(/.{1,76}/g, "$&\r\n"), "b64");
  const raw = [
    `From: Staff Klinik Dr. Al Baghdadi <${from}>`,
    `To: <${env.RESET_TO}>`,
    `Subject: Staff report for ${rMonth(month)}`,
    `Date: ${mailDate(Date.now())}`,
    `Message-ID: <${randomHex(12)}@klinikalbaghdadi.com>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${bound}"`,
    "",
    `--${bound}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(reportText(r)),
    `--${bound}`,
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(reportHtml(r)),
    `--${bound}--`,
    ""
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(from, env.RESET_TO, raw));
  await audit(env, "admin", "laporan bulanan dihantar", `${month} ke ${env.RESET_TO}`);
  return { ok: true, to: env.RESET_TO };
}
__name(sendMonthlyReport, "sendMonthlyReport");
async function scheduledMonthlyReport(env) {
  const month = rShift(calendarDay(Date.now()).slice(0, 7), -1);
  return sendMonthlyReport(env, null, month);
}
__name(scheduledMonthlyReport, "scheduledMonthlyReport");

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
    if (!await adminVerify(env, settings, body.password)) {
      await recordFailures(env, limits);
      return fail("Wrong password.", 401);
    }
    if (true) {
      await clearAttempts(env, "aip:" + ip);
      await audit(env, "admin", "log masuk", "IP " + ip);
      const res = json({ ok: true }, 200, { "Set-Cookie": await adminCookie(settings, settings.admin_ver || "1") });
      const dc = await adminDeviceCheck(env, settings, request, ip);
      if (dc) res.headers.append("Set-Cookie", dc);
      return res;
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


// src/prefs.js: the app settings the server needs for each staff member:
// the language their notifications come in, and which notifications they've turned off.
// Clinic closures and the 10:30pm clock-out reminder have no kind, so they can't be turned off.
var prefsReady = false;
async function ensurePrefs(env) {
  if (prefsReady) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS staff_pref (staff_id INTEGER PRIMARY KEY, lang TEXT DEFAULT 'en', mute TEXT DEFAULT '[]', updated_at INTEGER)").run();
  prefsReady = true;
}
__name(ensurePrefs, "ensurePrefs");
var PUSH_KINDS = ["leave", "payslip", "shift"];
function prefClean(p) {
  p = p || {};
  let mute = p.mute;
  if (typeof mute === "string") { try { mute = JSON.parse(mute); } catch (e) { mute = []; } }
  if (!Array.isArray(mute)) mute = [];
  return { lang: p.lang === "ms" ? "ms" : "en", mute: [...new Set(mute.filter((k) => PUSH_KINDS.includes(k)))].sort() };
}
__name(prefClean, "prefClean");
async function staffPref(env, id) {
  await ensurePrefs(env);
  return prefClean(await env.DB.prepare("SELECT lang, mute FROM staff_pref WHERE staff_id = ?").bind(id).first());
}
__name(staffPref, "staffPref");
async function handlePrefs({ env, method, body, staff }) {
  if (method === "GET") return json(await staffPref(env, staff.id));
  if (method !== "POST") return fail("Not found", 404);
  if (body.lang !== undefined && body.lang !== "en" && body.lang !== "ms") return fail("Choose English or Bahasa Melayu.");
  if (body.mute !== undefined && (!Array.isArray(body.mute) || body.mute.some((k) => !PUSH_KINDS.includes(k)))) return fail("That isn't a notification you can turn off.");
  const cur = await staffPref(env, staff.id);
  const next = prefClean({ lang: body.lang === undefined ? cur.lang : body.lang, mute: body.mute === undefined ? cur.mute : body.mute });
  await env.DB.prepare("INSERT INTO staff_pref (staff_id, lang, mute, updated_at) VALUES (?,?,?,?) ON CONFLICT(staff_id) DO UPDATE SET lang = excluded.lang, mute = excluded.mute, updated_at = excluded.updated_at").bind(staff.id, next.lang, JSON.stringify(next.mute), Date.now()).run();
  return json(next);
}
__name(handlePrefs, "handlePrefs");
// What one staff member's phone is sent: null if they turned that kind off; the Malay text if they chose Bahasa Melayu.
function pushFor(pref, msg) {
  if (msg.kind && pref.mute.includes(msg.kind)) return null;
  const ms = pref.lang === "ms" && msg.ms ? msg.ms : {};
  return { title: ms.title || msg.title, body: ms.body || msg.body, url: msg.url, tag: msg.tag };
}
__name(pushFor, "pushFor");
var MS_LEAVE = { annual: "Cuti tahunan", emergency: "Cuti kecemasan", sick: "Cuti sakit (MC)", hosp: "Cuti hospital", maternity: "Cuti bersalin", paternity: "Cuti paterniti", replace: "Cuti ganti", festive: "Cuti peristiwa", unpaid: "Cuti tanpa gaji" };
var msLeave = /* @__PURE__ */ __name((t) => MS_LEAVE[t] || "Cuti", "msLeave");
var msLeaveLow = /* @__PURE__ */ __name((t) => (MS_LEAVE[t] || "Cuti").replace(/^Cuti/, "cuti"), "msLeaveLow");
var MS_DAYS = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
var MS_MONTHS = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
// Written out by hand so it doesn't depend on which languages the runtime ships with.
function msDay(day, long) {
  const d = new Date(day + "T00:00:00Z");
  const w = MS_DAYS[d.getUTCDay()], m = MS_MONTHS[d.getUTCMonth()];
  return `${long ? w : w.slice(0, 3)} ${d.getUTCDate()} ${long ? m : m.slice(0, 3)}`;
}
__name(msDay, "msDay");
var msMonth = /* @__PURE__ */ __name((ym) => MS_MONTHS[+String(ym).slice(5, 7) - 1] + " " + String(ym).slice(0, 4), "msMonth");
function pushDatesMs(ds) {
  ds = (ds || []).filter(isDay).sort();
  if (!ds.length) return "";
  return ds.length === 1 ? msDay(ds[0]) : msDay(ds[0]) + " \u2013 " + msDay(ds[ds.length - 1]);
}
__name(pushDatesMs, "pushDatesMs");

// src/worker.js
var ETAG = `"${VERSION}"`;
var PAGES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/admin": ["index.html", "text/html; charset=utf-8"],
  "/admin/old": ["admin.html", "text/html; charset=utf-8"],
  "/kiosk": ["index.html", "text/html; charset=utf-8"],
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
  "/verify.js": ["verify.js", "text/javascript; charset=utf-8"],
  "/fonts/archivo.woff2": ["archivo.woff2", "font/woff2", "public, max-age=31536000, immutable"]
};
var worker_default = {
  async scheduled(event, env, ctx) {
    if (event.cron === "30 14 * * *") ctx.waitUntil(clockoutReminder(env).catch((e) => (console.error("remind", e && e.stack || e), recordError(env, null, e, "scheduled remind"))));
    else if (event.cron === "7 1 1 * *") ctx.waitUntil(scheduledMonthlyReport(env).catch((e) => (console.error("report", e && e.stack || e), recordError(env, null, e, "scheduled report"))));
    else ctx.waitUntil(nightlyBackup(env).catch((e) => (console.error("backup", e && e.stack || e), recordError(env, null, e, "scheduled backup"))));
  },
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (err) {
      console.error(err && err.stack || err);
      await recordError(env, request, err);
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
  await secEnsure(env);
  if (path === "/api/login-code" && method === "POST")
    return handleStaffCode(ctx);
  if (path.startsWith("/api/admin/privacy/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePrivacyAdmin({ ...ctx, path: path.slice("/api/admin/privacy/".length) });
  }
  if (path.startsWith("/api/privacy/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff && !await isAdmin(request, settings))
      return fail("Sila log masuk.", 401);
    return handlePrivacyStaff({ ...ctx, staff, path: path.slice("/api/privacy/".length) });
  }
  if (path.startsWith("/api/kiosk/"))
    return handleKiosk({ ...ctx, path: path.slice("/api/kiosk/".length) });
  if (path.startsWith("/api/admin/roster/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleRosterAdmin({ ...ctx, path: path.slice("/api/admin/roster/".length) });
  }
  if (path === "/api/admin/report/email" && method === "POST") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    if (!isMonth(body.month)) return fail("Choose a month.");
    const r = await sendMonthlyReport(env, settings, body.month);
    return r.error ? fail(r.error) : json(r);
  }
  if (path === "/api/prefs") {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Please log in.", 401);
    return handlePrefs({ ...ctx, staff });
  }
  if (path.startsWith("/api/push/"))
    return handlePush({ ...ctx, path: path.slice("/api/push/".length) });
  if (path.startsWith("/api/admin/ops/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleOpsAdmin({ ...ctx, path: path.slice("/api/admin/ops/".length) });
  }
  if (path === "/api/logout-all" && method === "POST") {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handleOpsStaff({ ...ctx, staff });
  }
  if (path === "/api/admin/log" && method === "GET") {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleLogAdmin(ctx);
  }
  if (path.startsWith("/api/admin/pay/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handlePayAdmin({ ...ctx, path: path.slice("/api/admin/pay/".length) });
  }
  if (path.startsWith("/api/pay/")) {
    const staff = await currentStaff(request, env, settings);
    if (!staff)
      return fail("Sila log masuk.", 401);
    return handlePayStaff({ ...ctx, staff, path: path.slice("/api/pay/".length) });
  }
  if (path.startsWith("/api/admin/sec/")) {
    if (!await isAdmin(request, settings))
      return fail("Sila log masuk sebagai admin.", 401);
    return handleSecAdmin({ ...ctx, path: path.slice("/api/admin/sec/".length) });
  }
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

