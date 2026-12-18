var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// dist/assets.js
var VERSION = "20261124004255";
var ASSETS = { "index.html": '<!doctype html><html lang="ms"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/><meta name="robots" content="noindex, nofollow"/><meta name="app-version" content="20261124004255"/><meta name="theme-color" content="#0d6b63"/><meta name="apple-mobile-web-app-capable" content="yes"/><meta name="apple-mobile-web-app-title" content="Attendance"/><title>Attendance Record | Klinik Dr. Al Baghdadi</title><link rel="manifest" href="/manifest.webmanifest"/><link rel="icon" href="/icon.svg" type="image/svg+xml"/><link rel="apple-touch-icon" href="https://klinikalbaghdadi.com/img/apple-touch-icon.png"/><link rel="stylesheet" href="/style.css"/><script src="/app.js" defer><\/script></head><body><header class="bar"><img src="/icon.svg" alt=""/><div class="t"><b>Attendance Record</b><small>Klinik Dr. Al Baghdadi</small></div><button class="btn ghost sm" id="menuBtn" type="button" hidden> Akaun </button></header><main class="wrap"><p id="boot" class="empty">Memuatkan\u2026</p><section id="loginView" class="login" hidden><div class="card"><img class="logo" src="/icon.svg" alt=""/><h1>Log masuk staff</h1><p class="sub">Guna kod staff dan PIN yang diberi oleh admin.</p><form id="loginForm" autocomplete="off"><label for="code">Kod staff</label><input id="code" type="text" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="cth. S01" required/><label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" autocomplete="current-password" required/><button class="btn block mt16" type="submit">Log masuk</button><div id="loginMsg" class="msg err" hidden></div></form></div></section><section id="mainView" hidden><div class="card hello"><p class="muted small" id="role"></p><h1 id="hello"></h1><div class="clock" id="clock">--:--:--</div><div class="date" id="date"></div><div class="status" id="status"><span class="dot"></span><span id="statusText"></span></div><button class="punch" id="punchBtn" type="button"><span><span id="punchLabel">CLOCK IN</span><small id="punchSub">Tekan untuk rekod</small></span></button><p class="hint" id="geoHint"></p><div id="punchMsg" class="msg" hidden></div></div><div class="card"><div class="row"><h2 class="grow h17">Hari ini</h2><span class="pill" id="todayHours">0j 0m</span></div><ul class="list" id="todayList"></ul></div><div class="card"><h2 class="h17">Bulan ini</h2><div class="stats"><div class="stat"><b id="mDays">0</b><span>Hari hadir</span></div><div class="stat"><b id="mHours">0j</b><span>Jumlah jam</span></div><div class="stat"><b id="mLate">0</b><span>Kali lewat</span></div></div><p class="muted small mt10" id="shiftInfo"></p></div></section></main><dialog id="acctDlg"><form id="pinForm" method="dialog"><h3>Akaun</h3><p class="muted small" id="acctWho"></p><label for="pinCur">PIN semasa</label><input id="pinCur" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password"/><label for="pinNew">PIN baharu (4\u20138 digit)</label><input id="pinNew" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"/><div id="pinMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" id="logoutBtn"> Log keluar</button><span class="grow"></span><button class="btn line" type="button" id="acctClose">Tutup</button><button class="btn" type="submit">Tukar PIN</button></div></form></dialog></body></html>', "admin.html": '<!doctype html><html lang="ms"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/><meta name="robots" content="noindex, nofollow"/><meta name="app-version" content="20261124004255"/><meta name="theme-color" content="#08332f"/><title>Attendance Admin | Klinik Dr. Al Baghdadi</title><link rel="icon" href="/icon.svg" type="image/svg+xml"/><link rel="stylesheet" href="/style.css"/><script src="/admin.js" defer><\/script></head><body class="admin"><div class="adm-band" aria-hidden="true"></div><div class="adm-top"><header class="bar"><img src="/icon.svg" alt=""/><div class="t"><b>Attendance Admin</b><small>Klinik Dr. Al Baghdadi</small></div><div class="adm-clock" aria-live="off"><b id="hClock">--:--</b><small id="hDate"></small></div><button class="btn ghost sm" id="logoutBtn" type="button" hidden><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg><span class="lbl">Log keluar</span></button></header><nav class="tabs" id="tabs" role="tablist" hidden><button role="tab" data-tab="today" aria-selected="true"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4"/></svg> Hari ini </button><button role="tab" data-tab="records" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Rekod </button><button role="tab" data-tab="monthly" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M7 17v-6M12 17V6M17 17v-9"/></svg> Bulanan </button><button role="tab" data-tab="staff" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/></svg> Staff </button><button role="tab" data-tab="settings" aria-selected="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></svg> Tetapan </button></nav></div><main class="wrap wide"><p id="boot" class="empty">Memuatkan\u2026</p><section id="authView" class="login" hidden><div class="card"><img class="logo" src="/icon.svg" alt=""/><h1 id="authTitle">Log masuk admin</h1><p class="sub" id="authSub"></p><form id="authForm"><input type="text" name="username" autocomplete="username" value="admin" hidden/><label for="pw">Kata laluan</label><input id="pw" type="password" autocomplete="current-password" required minlength="10"/><div id="pw2Wrap" hidden><label for="pw2">Ulang kata laluan</label><input id="pw2" type="password" autocomplete="new-password"/></div><button class="btn block mt16" type="submit" id="authBtn"> Log masuk </button><div id="authMsg" class="msg err" hidden></div></form></div><p class="login-foot">Sambungan selamat \xB7 Klinik Dr. Al Baghdadi</p></section><section id="tab-today" class="tab" hidden><div class="section-h"><div><h2 id="todayTitle">Hari ini</h2><p class="sub" id="todaySub"></p></div><div class="row"><input type="date" id="todayDay" aria-label="Tarikh"/><button class="btn line sm" id="todayRefresh" type="button"> Muat semula </button></div></div><div class="kpis"><div class="kpi k-in"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg></span><b id="kIn">0</b><span>Sedang bertugas</span><div class="meter"><i id="mIn"></i></div></div><div class="kpi k-done"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg></span><b id="kDone">0</b><span>Sudah clock out</span><div class="meter"><i id="mDone"></i></div></div><div class="kpi k-absent"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 8l4 4M21 8l-4 4"/></svg></span><b id="kAbsent">0</b><span>Belum / tidak hadir</span><div class="meter"><i id="mAbsent"></i></div></div><div class="kpi k-late"><span class="ic"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M19 3l3 3"/></svg></span><b id="kLate">0</b><span>Lewat</span><div class="meter"><i id="mLate"></i></div></div></div><div class="card"><div class="card-h"><h3>Kehadiran staff</h3><span class="muted small" id="todayUpdated"></span></div><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th>Status</th><th>Syif</th><th>Masuk</th><th>Keluar</th><th class="num">Jam</th><th>Catatan</th></tr></thead><tbody id="todayBody"></tbody></table></div></div></section><section id="tab-records" class="tab" hidden><div class="section-h"><div><h2>Rekod clock in / out</h2><p class="sub">Semua punch, lokasi dan rekod manual.</p></div><button class="btn sm" id="addPunchBtn" type="button"> + Rekod manual </button></div><div class="card"><div class="toolbar"><div><label for="rFrom">Dari</label><input type="date" id="rFrom"/></div><div><label for="rTo">Hingga</label><input type="date" id="rTo"/></div><div class="grow"><label for="rStaff">Staff</label><select id="rStaff"><option value="">Semua staff</option></select></div><button class="btn" id="rGo" type="button">Papar</button><button class="btn line" id="rCsv" type="button"> Download CSV </button></div><div class="tbl-wrap"><table><thead><tr><th>Tarikh</th><th>Masa</th><th>Staff</th><th>Jenis</th><th class="num">Jarak</th><th class="num">GPS \xB1</th><th>Catatan</th><th></th></tr></thead><tbody id="recBody"></tbody></table></div></div></section><section id="tab-monthly" class="tab" hidden><div class="section-h"><div><h2>Ringkasan bulanan</h2><p class="sub">Jam kerja, kehadiran dan lewat setiap staff.</p></div><div class="row"><input type="month" id="mMonth" aria-label="Bulan"/><button class="btn line sm" id="mCsv" type="button"> Download CSV </button></div></div><div class="card"><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th class="num">Hari hadir</th><th class="num">Jumlah jam</th><th class="num">Purata/hari</th><th class="num">Kali lewat</th><th class="num">Minit lewat</th><th class="num">Tiada clock out</th><th class="num">Ditanda</th></tr></thead><tbody id="monBody"></tbody></table></div><p class="muted small mt10"> "Ditanda" = hari yang ada rekod manual atau clock in dari peranti lain. Semak di tab Rekod. </p></div></section><section id="tab-staff" class="tab" hidden><div class="section-h"><div><h2>Senarai staff</h2><p class="sub">Kod, PIN, syif dan telefon berdaftar.</p></div><button class="btn sm" id="addStaffBtn" type="button"> + Tambah staff </button></div><div class="card"><div class="tbl-wrap"><table><thead><tr><th>Staff</th><th>Jawatan</th><th>Mula syif</th><th>Status</th><th>Peranti</th><th></th></tr></thead><tbody id="staffBody"></tbody></table></div><p class="muted small mt10"> Staff log masuk di <b>staff.klinikalbaghdadi.com</b> dengan kod + PIN. Telefon pertama yang digunakan untuk clock in akan didaftarkan; clock in dari telefon lain akan ditanda. </p></div></section><section id="tab-settings" class="tab" hidden><div class="section-h"><div><h2>Tetapan</h2><p class="sub">Lokasi klinik, peraturan dan keselamatan.</p></div></div><div class="grid2"><div class="card"><h2 class="h17">Lokasi &amp; peraturan</h2><form id="setForm"><label class="check"><input type="checkbox" id="sGeo"/> Wajibkan lokasi dalam radius klinik</label><div class="grid2"><div><label for="sLat">Latitud klinik</label><input id="sLat" type="text" inputmode="decimal"/></div><div><label for="sLng">Longitud klinik</label><input id="sLng" type="text" inputmode="decimal"/></div></div><button class="btn line sm mt10" type="button" id="useHere"> Guna lokasi saya sekarang (bila berada di klinik) </button><div class="grid2"><div><label for="sRad">Radius dibenarkan (m)</label><input id="sRad" type="number" min="30" max="2000"/></div><div><label for="sAcc">Had ketepatan GPS (m)</label><input id="sAcc" type="number" min="20" max="2000"/></div></div><label for="sGrace">Tempoh ihsan lewat (minit)</label><input id="sGrace" type="number" min="0" max="120"/><button class="btn mt16" type="submit"> Simpan tetapan </button><div id="setMsg" class="msg" hidden></div></form></div><div><div class="card"><h2 class="h17">Tukar kata laluan admin</h2><form id="pwForm"><input type="text" name="username" autocomplete="username" value="admin" hidden/><label for="pwCur">Kata laluan semasa</label><input id="pwCur" type="password" autocomplete="current-password"/><label for="pwNew">Kata laluan baharu (min. 10 aksara)</label><input id="pwNew" type="password" autocomplete="new-password" minlength="10"/><button class="btn mt16" type="submit">Tukar</button><div id="pwMsg" class="msg" hidden></div></form></div><div class="card"><h2 class="h17">Log audit</h2><ul class="list small" id="auditList"></ul></div></div></div></section></main><dialog id="staffDlg"><form id="staffForm" method="dialog"><h3 id="staffDlgTitle">Tambah staff</h3><label for="fName">Nama penuh</label><input id="fName" type="text" maxlength="60" required/><div class="grid2"><div><label for="fRole">Jawatan</label><input id="fRole" type="text" maxlength="40" placeholder="cth. Pembantu Klinik"/></div><div><label for="fShift">Mula syif</label><input id="fShift" type="time" value="10:00"/></div></div><div id="fNewOnly"><div class="grid2"><div><label for="fCode">Kod (kosong = auto)</label><input id="fCode" type="text" maxlength="12" placeholder="S01"/></div><div><label for="fPin">PIN awal (4\u20138 digit)</label><input id="fPin" type="text" inputmode="numeric" maxlength="8" autocomplete="off"/></div></div></div><label class="check" id="fActiveWrap"><input type="checkbox" id="fActive" checked/> Aktif</label><div id="staffMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan</button></div></form></dialog><dialog id="pinDlg"><form id="pinForm" method="dialog"><h3>Reset PIN</h3><p class="muted small" id="pinWho"></p><label for="pNew">PIN baharu (4\u20138 digit)</label><input id="pNew" type="text" inputmode="numeric" maxlength="8" autocomplete="off"/><div id="pinMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan PIN</button></div></form></dialog><dialog id="punchDlg"><form id="punchForm" method="dialog"><h3>Rekod manual</h3><p class="muted small"> Untuk staff yang terlupa clock in/out. Rekod akan ditanda "manual" dan masuk log audit. </p><label for="mpStaff">Staff</label><select id="mpStaff"></select><div class="grid2"><div><label for="mpType">Jenis</label><select id="mpType"><option value="in">Masuk (in)</option><option value="out">Keluar (out)</option></select></div><div><label for="mpDay">Tarikh</label><input id="mpDay" type="date"/></div></div><label for="mpTime">Masa</label><input id="mpTime" type="time"/><p class="muted small mt10"> Masukkan tarikh &amp; masa sebenar. Masa sebelum 5 pagi dikira untuk syif hari sebelumnya. </p><label for="mpNote">Sebab</label><input id="mpNote" type="text" maxlength="200" placeholder="cth. Lupa clock out, disahkan oleh Dr."/><div id="mpMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn" type="submit">Simpan</button></div></form></dialog><dialog id="voidDlg"><form id="voidForm" method="dialog"><h3>Batal rekod</h3><p class="muted small" id="voidWho"></p><label for="vNote">Sebab pembatalan</label><input id="vNote" type="text" maxlength="200"/><div id="vMsg" class="msg" hidden></div><div class="dlg-actions"><button class="btn line" type="button" data-close>Batal</button><button class="btn danger" type="submit">Batalkan rekod</button></div></form></dialog></body></html>', "app.js": '(()=>{var m=t=>(t<10?"0":"")+t,b=t=>new Date(t+288e5),S=t=>b(t).toISOString().slice(0,10);var v=t=>b(t).toISOString().slice(11,16);var u=(t,n)=>v(t)+(n&&S(t)!==n?" (+1)":"");function x(){let t=document.querySelector("meta[name=app-version]"),n=t&&t.content;if(!n)return;let c=0,o=()=>{document.hidden||Date.now()-c<6e4||(c=Date.now(),fetch("/api/version",{cache:"no-store"}).then(i=>i.json()).then(i=>{i&&i.v&&i.v!==n&&!document.querySelector("dialog[open]")&&location.reload()}).catch(()=>{}))};document.addEventListener("visibilitychange",o),setInterval(o,5*6e4)}var e=t=>document.getElementById(t),M=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],D=["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],f=0,a=null,g=!1,w=t=>new Date(t+288e5),L=t=>{let n=Math.round(t/6e4);return Math.floor(n/60)+"j "+n%60+"m"};function O(){let t="sa_device",n=null;try{n=localStorage.getItem(t)}catch{}if(!n){let c=crypto.getRandomValues(new Uint8Array(16));n=Array.from(c,o=>o.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(t,n)}catch{}}return n}function d(t,n){let c={method:n?"POST":"GET",credentials:"same-origin",headers:{"X-Req":"1"}};return n&&(c.headers["Content-Type"]="application/json",c.body=JSON.stringify(n)),fetch("/api/"+t,c).then(o=>o.json().catch(()=>({})).then(i=>Object.assign(i,{_status:o.status})))}function s(t,n,c){t.textContent=n,t.className="msg "+(c||"err"),t.hidden=!n}function p(t){e("boot").hidden=!0,e("loginView").hidden=t!=="login",e("mainView").hidden=t!=="main",e("menuBtn").hidden=t!=="main"}function l(){return d("me").then(t=>{if(t._status===401)return p("login");if(t.error){e("boot").textContent=t.error;return}a=t,f=t.now-Date.now(),h(),p("main")}).catch(()=>{e("boot").textContent="Tiada sambungan internet. Cuba lagi."})}function h(){let t=a.status==="in";e("hello").textContent="Hai, "+a.name.split(" ")[0],e("role").textContent=(a.role?a.role+" \\xB7 ":"")+a.code,e("status").className="status"+(t?" in":""),e("statusText").textContent=t?"Sedang bertugas sejak "+u(a.since,a.day):a.today.length?"Sudah clock out pada "+u(a.since,a.day):"Belum clock in hari ini",e("punchBtn").className="punch"+(t?" out":""),e("punchLabel").textContent=t?"CLOCK OUT":"CLOCK IN",e("punchSub").textContent=t?"Tamat / rehat":"Mula bertugas",e("geoHint").textContent=a.geofence?"Lokasi anda akan disemak (dalam "+a.radius+" m dari klinik).":"";let n=e("todayList");if(n.textContent="",!a.today.length){let o=document.createElement("li");o.className="muted",o.textContent="Tiada rekod lagi.",n.appendChild(o)}for(let o of a.today){let i=document.createElement("li");o.voided&&(i.className="void");let k=document.createElement("span");k.textContent=(o.type==="in"?"Masuk":"Keluar")+(o.manual?" (manual)":"")+(o.voided?" (dibatalkan)":"");let C=document.createElement("b");C.textContent=u(o.ts,a.day),i.append(k,C),n.appendChild(i)}let c=a.today_ms+(t?Math.max(0,Date.now()+f-a.since):0);e("todayHours").textContent=L(c),e("mDays").textContent=a.month.days,e("mHours").textContent=Math.round(a.month.ms/36e4)/10+"j",e("mLate").textContent=a.month.lates,e("shiftInfo").textContent="Waktu mula syif anda: "+a.shift_start+".",e("acctWho").textContent=a.name+" \\xB7 "+a.code}function y(){let t=w(Date.now()+f);e("clock").textContent=m(t.getUTCHours())+":"+m(t.getUTCMinutes())+":"+m(t.getUTCSeconds()),e("date").textContent=M[t.getUTCDay()]+", "+t.getUTCDate()+" "+D[t.getUTCMonth()]+" "+t.getUTCFullYear(),a&&a.status==="in"&&t.getUTCSeconds()===0&&h()}function E(){return new Promise((t,n)=>{if(!navigator.geolocation)return n({code:0});navigator.geolocation.getCurrentPosition(t,n,{enableHighAccuracy:!0,timeout:2e4,maximumAge:0})})}function _(t){return t&&t.code===1?"Akses lokasi ditolak. Buka tetapan pelayar \\u2192 Lokasi \\u2192 Benarkan untuk staff.klinikalbaghdadi.com, kemudian cuba lagi.":t&&t.code===3?"Lokasi mengambil masa terlalu lama. Pastikan GPS hidup dan cuba lagi.":"Tidak dapat lokasi. Pastikan GPS/Location hidup."}var r=0;function N(){return Date.now()-r<4e3?(r=0,!0):(r=Date.now(),e("punchSub").textContent="Tekan sekali lagi untuk sahkan",setTimeout(()=>{r&&Date.now()-r>=4e3&&(r=0,h())},4100),!1)}function F(){if(g||!a)return;let t=a.status==="in"?"out":"in";if(t==="out"&&!N())return;g=!0,e("punchBtn").disabled=!0,s(e("punchMsg"),""),e("punchSub").textContent=a.geofence?"Mendapatkan lokasi\\u2026":"Menghantar\\u2026";let n=o=>{let i=o&&o.coords;return e("punchSub").textContent="Menghantar\\u2026",d("punch",{type:t,lat:i?i.latitude:null,lng:i?i.longitude:null,acc:i?i.accuracy:null,device:O()})};(a.geofence?E().then(n,o=>{throw{geo:_(o)}}):n(null)).then(o=>{if(o.error)return s(e("punchMsg"),o.error),l();navigator.vibrate&&navigator.vibrate(60);let i=(t==="in"?"Clock in berjaya pada ":"Clock out berjaya pada ")+u(o.ts,a.day)+".";return o.device_ok||(i+=" (Peranti lain dikesan \\u2014 admin akan dimaklumkan.)"),l().then(()=>s(e("punchMsg"),i,"ok"))}).catch(o=>{s(e("punchMsg"),o&&o.geo?o.geo:"Gagal menghantar. Semak internet dan cuba lagi."),h()}).then(()=>{g=!1,e("punchBtn").disabled=!1})}e("loginForm").addEventListener("submit",t=>{t.preventDefault();let n=t.target.querySelector("button");n.disabled=!0,s(e("loginMsg"),""),d("login",{code:e("code").value,pin:e("pin").value}).then(c=>c.error?s(e("loginMsg"),c.error):(e("pin").value="",l())).catch(()=>s(e("loginMsg"),"Tiada sambungan. Cuba lagi.")).then(()=>{n.disabled=!1})});e("punchBtn").addEventListener("click",F);e("menuBtn").addEventListener("click",()=>{s(e("pinMsg"),""),e("acctDlg").showModal()});e("acctClose").addEventListener("click",()=>e("acctDlg").close());e("logoutBtn").addEventListener("click",()=>d("logout",{}).then(()=>{e("acctDlg").close(),a=null,p("login")}));e("pinForm").addEventListener("submit",t=>{t.preventDefault(),d("pin",{current:e("pinCur").value,pin:e("pinNew").value}).then(n=>{if(n.error)return s(e("pinMsg"),n.error);e("pinCur").value=e("pinNew").value="",s(e("pinMsg"),"PIN ditukar.","ok")}).catch(()=>s(e("pinMsg"),"Tiada sambungan. Cuba lagi."))});document.addEventListener("visibilitychange",()=>{!document.hidden&&a&&l()});setInterval(y,1e3);y();l();x();})();\n', "admin.js": `(()=>{function W(e){let t=e==null?"":String(e);return/^[=+\\-@\\t\\r]/.test(t)&&(t="'"+t),/[",\\r\\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}var k=e=>e.map(W).join(",");var L=e=>(e<10?"0":"")+e,E=e=>new Date(e+288e5),w=e=>E(e).toISOString().slice(0,10),_=e=>w(e-18e6),f=e=>E(e).toISOString().slice(11,16);var m=(e,t)=>f(e)+(t&&w(e)!==t?" (+1)":"");function F(){let e=document.querySelector("meta[name=app-version]"),t=e&&e.content;if(!t)return;let n=0,o=()=>{document.hidden||Date.now()-n<6e4||(n=Date.now(),fetch("/api/version",{cache:"no-store"}).then(i=>i.json()).then(i=>{i&&i.v&&i.v!==t&&!document.querySelector("dialog[open]")&&location.reload()}).catch(()=>{}))};document.addEventListener("visibilitychange",o),setInterval(o,5*6e4)}var a=e=>document.getElementById(e),h=[],O="today",N={},C=0,p=null,S=!1,g=()=>_(Date.now()),R=(e,t)=>e?m(e,t):"\\u2014",M=e=>{let t=Math.round(e/6e4);return Math.floor(t/60)+"j "+L(t%60)+"m"},v=e=>e.split("-").reverse().join("/");function s(e,t,...n){let o=document.createElement(e);for(let i in t||{})i==="text"?o.textContent=t[i]:i==="cls"?o.className=t[i]:o.setAttribute(i,t[i]);for(let i of n)i!=null&&i!==!1&&o.appendChild(typeof i=="object"?i:document.createTextNode(String(i)));return o}var d=(e,t)=>s("span",{cls:"pill"+(t?" "+t:""),text:e});function x(e,t){let n=String(e||"?").trim().split(/\\s+/),o=(n[0][0]+(n.length>1?n[n.length-1][0]:"")).toUpperCase(),i=0;for(let u of String(e))i=i*31+u.charCodeAt(0)|0;return s("div",{cls:"who"},s("span",{cls:"av av"+Math.abs(i)%6,text:o,"aria-hidden":"true"}),s("div",null,s("b",{text:e}),t?s("div",{cls:"muted small",text:t}):null))}var G=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],V=["Jan","Feb","Mac","Apr","Mei","Jun","Julai","Ogos","Sep","Okt","Nov","Dis"];function I(){let e=Date.now(),t=new Date(e+288e5);a("hClock").textContent=f(e),a("hDate").textContent=G[t.getUTCDay()]+", "+t.getUTCDate()+" "+V[t.getUTCMonth()]+" "+t.getUTCFullYear()}I();setInterval(I,15e3);function r(e,t){let n={method:t?"POST":"GET",credentials:"same-origin",headers:{"X-Req":"1"}};return t&&(n.headers["Content-Type"]="application/json",n.body=JSON.stringify(t)),fetch("/api/admin/"+e,n).then(o=>o.json().catch(()=>({})).then(i=>(i._status=o.status,o.status===401&&e!=="login"&&e!=="state"&&D(!1),i)))}function l(e,t,n){let o=a(e);o.textContent=t||"",o.className="msg "+(n||"err"),o.hidden=!t}function c(e,t,n){e.textContent="",e.appendChild(s("tr",null,s("td",{colspan:t,cls:"empty",text:n})))}function $(e,t){let n=s("a",{href:URL.createObjectURL(new Blob(["\\uFEFF"+t],{type:"text/csv;charset=utf-8"})),download:e});document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3)}function D(e){S=e,clearInterval(C),a("boot").hidden=!0,a("tabs").hidden=!0,a("logoutBtn").hidden=!0,document.querySelectorAll(".tab").forEach(t=>t.hidden=!0),a("authView").hidden=!1,a("authTitle").textContent=e?"Tetapkan kata laluan admin":"Log masuk admin",a("authSub").textContent=e?"Kali pertama: pilih kata laluan admin (min. 10 aksara). Simpan di tempat selamat.":"Untuk Dr. / pengurus klinik sahaja.",a("pw2Wrap").hidden=!e,a("pw").setAttribute("autocomplete",e?"new-password":"current-password"),a("authBtn").textContent=e?"Simpan & masuk":"Log masuk",a("pw").focus()}function U(){a("boot").hidden=!0,a("authView").hidden=!0,a("tabs").hidden=!1,a("logoutBtn").hidden=!1,K().then(()=>j(O))}a("authForm").addEventListener("submit",e=>{e.preventDefault(),l("authMsg","");let t=a("pw").value;if(S&&t!==a("pw2").value)return l("authMsg","Kata laluan tidak sama.");a("authBtn").disabled=!0,r(S?"setup":"login",{password:t}).then(n=>{if(n.error)return l("authMsg",n.error);a("pw").value=a("pw2").value="",U()}).catch(()=>l("authMsg","Tiada sambungan.")).then(()=>{a("authBtn").disabled=!1})});a("logoutBtn").addEventListener("click",()=>r("logout",{}).then(()=>D(!1)));var Z={today:y,records:b,monthly:P,staff:T,settings:q};function j(e){O=e,document.querySelectorAll("#tabs button").forEach(t=>t.setAttribute("aria-selected",String(t.dataset.tab===e))),document.querySelectorAll(".tab").forEach(t=>t.hidden=t.id!=="tab-"+e),clearInterval(C),Z[e](),e==="today"&&(C=setInterval(()=>{document.hidden||y()},6e4))}a("tabs").addEventListener("click",e=>{let t=e.target.closest("button[data-tab]");t&&j(t.dataset.tab)});function K(){return r("staff").then(e=>{h=e.rows||[];let t=(n,o)=>{n.textContent="",o&&n.appendChild(s("option",{value:"",text:"Semua staff"}));for(let i of h)n.appendChild(s("option",{value:i.id,text:i.code+" \\xB7 "+i.name+(i.active?"":" (tidak aktif)")}))};t(a("rStaff"),!0),t(a("mpStaff"),!1)})}a("todayDay").value=g();a("todayDay").addEventListener("change",y);a("todayRefresh").addEventListener("click",y);function y(){let e=a("todayDay").value||g();return r("today?day="+e).then(t=>{if(t.error)return;a("todayTitle").textContent=e===t.today?"Hari ini \\xB7 "+v(e):v(e);let n=a("todayBody"),o={in:0,out:0,absent:0,late:0};if(n.textContent="",a("todayUpdated").textContent="Dikemas kini "+f(Date.now()),!t.rows.length)return A(o,0),c(n,7,"Belum ada staff. Tambah di tab Staff.");for(let i of t.rows){o[i.status]++,i.late>0&&o.late++;let u=i.ms+(i.open&&i.live?Math.max(0,t.now-i.openSince):0),H=s("span",{cls:"row"},i.late>0&&d("Lewat "+i.late+" min","late"),i.open&&!i.live&&d("Tiada clock out","warn"),i.flags.includes("peranti")&&d("Peranti lain","warn"),i.flags.includes("manual")&&d("Manual","out")),J=i.status==="in"?d(i.live?"Bertugas":"Masuk",i.live?"st live":"st"):i.status==="out"?d("Keluar","st out"):d("Belum masuk","st absent");n.appendChild(s("tr",null,s("td",null,x(i.name,i.code+(i.role?" \\xB7 "+i.role:""))),s("td",null,J),s("td",{text:i.shift_start}),s("td",{text:R(i.firstIn,e)}),s("td",{text:i.open?"\\u2014":R(i.lastOut,e)}),s("td",{cls:"num",text:i.firstIn?M(u):"\\u2014"}),s("td",null,H)))}A(o,t.rows.length)})}function A(e,t){let n=i=>(t?Math.round(i/t*100):0)+"%";a("kIn").textContent=e.in,a("kDone").textContent=e.out,a("kAbsent").textContent=e.absent,a("kLate").textContent=e.late,a("mIn").style.width=n(e.in),a("mDone").style.width=n(e.out),a("mAbsent").style.width=n(e.absent),a("mLate").style.width=n(e.late);let o=e.in+e.out;a("todaySub").textContent=t?o+" daripada "+t+" staff hadir ("+n(o)+")"+(e.late?" \\xB7 "+e.late+" lewat":""):""}a("rTo").value=g();a("rFrom").value=new Date(Date.parse(g())-6*864e5).toISOString().slice(0,10);a("rGo").addEventListener("click",b);a("rCsv").addEventListener("click",()=>{let e=s("a",{href:"/api/admin/export.csv?from="+encodeURIComponent(a("rFrom").value)+"&to="+encodeURIComponent(a("rTo").value)});document.body.appendChild(e),e.click(),e.remove()});function b(){let e="from="+encodeURIComponent(a("rFrom").value)+"&to="+encodeURIComponent(a("rTo").value)+"&staff="+encodeURIComponent(a("rStaff").value);return r("punches?"+e).then(t=>{let n=a("recBody");if(n.textContent="",t.error)return c(n,8,t.error);if(!t.rows.length)return c(n,8,"Tiada rekod untuk tempoh ini.");for(let o of t.rows){N[o.id]=o;let i=s("span",{cls:"row"},o.source==="manual"&&d("Manual","out"),o.device_ok===0&&d("Peranti lain","warn"),!!o.note&&s("span",{cls:"small",text:o.note}),o.voided&&s("span",{cls:"small muted",text:"Batal: "+(o.void_note||"")})),u=o.lat!=null?s("a",{href:"https://www.google.com/maps?q="+o.lat+","+o.lng,target:"_blank",rel:"noopener noreferrer",text:o.dist+" m"}):o.dist!=null?o.dist+" m":"\\u2014";n.appendChild(s("tr",{cls:o.voided?"void":""},s("td",{text:v(o.day)}),s("td",{text:m(o.ts,o.day)}),s("td",null,x(o.name,o.code)),s("td",null,o.type==="in"?d("Masuk","st"):d("Keluar","st out")),s("td",{cls:"num"},u),s("td",{cls:"num",text:o.acc!=null?o.acc+" m":"\\u2014"}),s("td",null,i),s("td",null,o.voided?null:s("button",{cls:"btn ghost sm warn-text",type:"button","data-void":o.id,text:"Batal"}))))}})}a("recBody").addEventListener("click",e=>{let t=e.target.closest("[data-void]");if(!t)return;let n=N[t.dataset.void];a("voidForm").dataset.id=n.id,a("voidWho").textContent=n.name+" \\xB7 "+(n.type==="in"?"Masuk":"Keluar")+" \\xB7 "+v(n.day)+" "+m(n.ts,n.day),a("vNote").value="",l("vMsg",""),a("voidDlg").showModal()});a("voidForm").addEventListener("submit",e=>{e.preventDefault(),r("punch/"+a("voidForm").dataset.id+"/void",{note:a("vNote").value}).then(t=>{if(t.error)return l("vMsg",t.error);a("voidDlg").close(),b()})});a("addPunchBtn").addEventListener("click",()=>{a("mpDay").value=w(Date.now()),a("mpTime").value="",a("mpNote").value="",l("mpMsg",""),a("punchDlg").showModal()});a("punchForm").addEventListener("submit",e=>{e.preventDefault(),r("punch",{staff_id:a("mpStaff").value,type:a("mpType").value,day:a("mpDay").value,time:a("mpTime").value,note:a("mpNote").value}).then(t=>{if(t.error)return l("mpMsg",t.error);a("punchDlg").close(),b()})});a("mMonth").value=g().slice(0,7);a("mMonth").addEventListener("change",P);function P(){return r("summary?month="+a("mMonth").value).then(e=>{let t=a("monBody");if(t.textContent="",p=e,e.error)return c(t,8,e.error);if(!e.rows.length)return c(t,8,"Tiada data.");for(let n of e.rows)t.appendChild(s("tr",null,s("td",null,x(n.name,n.code+(n.active?"":" \\xB7 tidak aktif"))),s("td",{cls:"num",text:n.days}),s("td",{cls:"num",text:M(n.ms)}),s("td",{cls:"num",text:n.days?M(n.ms/n.days):"\\u2014"}),s("td",{cls:"num",text:n.lates}),s("td",{cls:"num",text:n.lateMin}),s("td",{cls:"num"},n.missing?d(String(n.missing),"warn"):"0"),s("td",{cls:"num"},n.flagged?d(String(n.flagged),"warn"):"0")))})}a("mCsv").addEventListener("click",()=>{if(!p||!p.rows)return;let e=[k(["Kod","Nama","Tarikh","Masuk pertama","Keluar terakhir","Jam","Minit lewat","Tiada clock out"])];for(let t of p.rows){for(let n of Object.keys(t.daily).sort()){let o=t.daily[n];e.push(k([t.code,t.name,n,o.in?f(o.in):"",o.out?m(o.out,n):"",(o.ms/36e5).toFixed(2),o.late,o.open?"Ya":""]))}e.push(k([t.code,t.name,"JUMLAH","","",(t.ms/36e5).toFixed(2),t.lateMin,t.missing]))}$("ringkasan-kehadiran-"+p.month+".csv",e.join(\`\\r
\`))});function T(){return K().then(()=>{let e=a("staffBody");if(e.textContent="",!h.length)return c(e,6,'Belum ada staff. Tekan "+ Tambah staff".');for(let t of h)e.appendChild(s("tr",null,s("td",null,x(t.name,t.code)),s("td",{text:t.role||"\\u2014"}),s("td",{text:t.shift_start}),s("td",null,t.active?d("Aktif","st"):d("Tidak aktif","st out")),s("td",null,t.has_device?d("Berdaftar","out"):s("span",{cls:"muted small",text:"Belum"})),s("td",null,s("span",{cls:"row"},s("button",{cls:"btn ghost sm",type:"button","data-edit":t.id,text:"Edit"}),s("button",{cls:"btn ghost sm",type:"button","data-pin":t.id,text:"Reset PIN"}),!!t.has_device&&s("button",{cls:"btn ghost sm",type:"button","data-dev":t.id,text:"Reset peranti"})))))})}var Y=e=>h.find(t=>String(t.id)===String(e));a("addStaffBtn").addEventListener("click",()=>{delete a("staffForm").dataset.id,a("staffDlgTitle").textContent="Tambah staff",a("fName").value="",a("fRole").value="",a("fShift").value="10:00",a("fCode").value="",a("fPin").value="",a("fActive").checked=!0,a("fNewOnly").hidden=!1,a("fActiveWrap").hidden=!0,l("staffMsg",""),a("staffDlg").showModal()});a("staffBody").addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let n=Y(t.dataset.edit||t.dataset.pin||t.dataset.dev);if(n){if(t.dataset.edit)a("staffForm").dataset.id=n.id,a("staffDlgTitle").textContent="Edit "+n.code,a("fName").value=n.name,a("fRole").value=n.role||"",a("fShift").value=n.shift_start,a("fActive").checked=!!n.active,a("fNewOnly").hidden=!0,a("fActiveWrap").hidden=!1,l("staffMsg",""),a("staffDlg").showModal();else if(t.dataset.pin)a("pinForm").dataset.id=n.id,a("pinWho").textContent=n.code+" \\xB7 "+n.name+" \\u2014 semua sesi lama akan dilog keluar.",a("pNew").value="",l("pinMsg",""),a("pinDlg").showModal();else if(t.dataset.dev){if(t.dataset.armed)return r("staff/"+n.id+"/reset-device",{}).then(T);t.dataset.armed="1",t.textContent="Sahkan reset?",setTimeout(()=>{delete t.dataset.armed,t.textContent="Reset peranti"},4e3)}}});a("staffForm").addEventListener("submit",e=>{e.preventDefault();let t=a("staffForm").dataset.id,n={name:a("fName").value,role:a("fRole").value,shift_start:a("fShift").value};t?n.active=a("fActive").checked:Object.assign(n,{code:a("fCode").value,pin:a("fPin").value}),r(t?"staff/"+t:"staff",n).then(o=>{if(o.error)return l("staffMsg",o.error);a("staffDlg").close(),T()})});a("pinForm").addEventListener("submit",e=>{e.preventDefault(),r("staff/"+a("pinForm").dataset.id+"/pin",{pin:a("pNew").value}).then(t=>{if(t.error)return l("pinMsg",t.error);a("pinDlg").close()})});function q(){r("settings").then(e=>{a("sGeo").checked=e.geofence==="1",a("sLat").value=e.clinic_lat,a("sLng").value=e.clinic_lng,a("sRad").value=e.radius_m,a("sAcc").value=e.max_acc,a("sGrace").value=e.grace_min}),r("audit").then(e=>{let t=a("auditList");t.textContent="";for(let n of(e.rows||[]).slice(0,60)){let o=new Date(n.ts+288e5).toISOString();t.appendChild(s("li",null,s("span",null,s("b",{text:n.action})," ",s("span",{cls:"muted",text:n.detail||""})),s("span",{cls:"muted",text:v(o.slice(0,10))+" "+o.slice(11,16)})))}t.children.length||t.appendChild(s("li",{cls:"muted",text:"Tiada aktiviti."}))})}a("useHere").addEventListener("click",()=>{if(!navigator.geolocation)return l("setMsg","Pelayar tidak menyokong lokasi.");l("setMsg","Mendapatkan lokasi\\u2026","ok"),navigator.geolocation.getCurrentPosition(e=>{a("sLat").value=e.coords.latitude.toFixed(7),a("sLng").value=e.coords.longitude.toFixed(7),l("setMsg","Lokasi diisi (\\xB1"+Math.round(e.coords.accuracy)+' m). Tekan "Simpan tetapan".',"ok")},()=>l("setMsg","Tidak dapat lokasi. Benarkan akses lokasi."),{enableHighAccuracy:!0,timeout:2e4,maximumAge:0})});a("setForm").addEventListener("submit",e=>{e.preventDefault(),r("settings",{geofence:a("sGeo").checked,clinic_lat:a("sLat").value,clinic_lng:a("sLng").value,radius_m:a("sRad").value,max_acc:a("sAcc").value,grace_min:a("sGrace").value}).then(t=>{l("setMsg",t.error||"Tetapan disimpan.",t.error?"err":"ok"),t.error||q()})});a("pwForm").addEventListener("submit",e=>{e.preventDefault(),r("password",{current:a("pwCur").value,password:a("pwNew").value}).then(t=>{if(t.error)return l("pwMsg",t.error);a("pwCur").value=a("pwNew").value="",l("pwMsg","Kata laluan ditukar. Sesi lain telah dilog keluar.","ok")})});document.addEventListener("click",e=>{let t=e.target.closest("[data-close]");t&&t.closest("dialog").close()});r("state").then(e=>e.authed?U():D(!!e.setup)).catch(()=>{a("boot").textContent="Tiada sambungan."});F();})();
`, "style.css": ':root{--bg: #f3f8f6;--surface: #fff;--ink: #143331;--text: #2f4a48;--muted: #6d8684;--line: #e4eeeb;--teal: #1aa597;--teal-600: #11887d;--teal-700: #0d6b63;--mint: #dff4ee;--mint-50: #f0faf7;--orange: #e8742f;--orange-50: #fff1e8;--red: #d64545;--red-50: #fdecec;--amber: #b7791f;--amber-50: #fdf5e6;--shadow: 0 10px 30px rgba(20, 70, 66, .08);--r: 18px;color-scheme:light}*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;min-height:100vh}button,input,select,textarea{font:inherit;color:inherit}h1,h2,h3{color:var(--ink);line-height:1.2;margin:0}[hidden]{display:none!important}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.bar{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}.bar img{width:34px;height:34px;border-radius:10px}.bar .t{flex:1;min-width:0}.bar .t b{display:block;color:var(--ink);font-size:15px}.bar .t small{color:var(--muted);font-size:12px}.wrap{max-width:560px;margin:0 auto;padding:16px}.wide{max-width:1180px}.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px;box-shadow:var(--shadow)}.card+.card{margin-top:14px}.muted{color:var(--muted)}.small{font-size:13px}.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.grow{flex:1}label{display:block;font-size:13px;font-weight:600;color:var(--ink);margin:12px 0 6px}input[type=text],input[type=password],input[type=number],input[type=date],input[type=month],input[type=time],select,textarea{width:100%;padding:12px 14px;border:1px solid #cfdeda;border-radius:12px;background:#fff;min-height:46px}input:focus,select:focus,textarea:focus,button:focus-visible{outline:3px solid rgba(26,165,151,.3);outline-offset:1px;border-color:var(--teal)}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:12px;padding:11px 18px;min-height:44px;background:var(--teal);color:#fff;font-weight:600;cursor:pointer;text-decoration:none}.btn:hover{background:var(--teal-600)}.btn:disabled{opacity:.55;cursor:default}.btn.line{background:#fff;color:var(--teal-700);border:1px solid #cfdeda}.btn.line:hover{background:var(--mint-50)}.btn.ghost{background:transparent;color:var(--teal-700);padding:8px 10px;min-height:36px}.btn.danger{background:var(--red)}.btn.sm{padding:6px 12px;min-height:34px;font-size:13px;border-radius:10px}.btn.block{width:100%}.msg{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:14px}.msg.err{background:var(--red-50);color:#9b2c2c}.msg.ok{background:var(--mint);color:var(--teal-700)}.pill{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:600;background:var(--mint);color:var(--teal-700);white-space:nowrap}.pill.out{background:#eef2f1;color:var(--muted)}.pill.absent{background:var(--red-50);color:#9b2c2c}.pill.late{background:var(--amber-50);color:var(--amber)}.pill.warn{background:var(--orange-50);color:#a6501c}.hello h1{font-size:22px}.clock{font-variant-numeric:tabular-nums;font-size:44px;font-weight:700;color:var(--ink);letter-spacing:-.02em;margin-top:6px}.date{color:var(--muted)}.status{display:flex;align-items:center;gap:10px;margin-top:14px;padding:12px 14px;border-radius:14px;background:#eef2f1}.status.in{background:var(--mint);color:var(--teal-700)}.status .dot{width:10px;height:10px;border-radius:50%;background:var(--muted);flex:none}.status.in .dot{background:var(--teal);box-shadow:0 0 0 6px #1aa5972e}.punch{display:grid;place-items:center;margin:22px auto 6px;width:210px;height:210px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 35% 30%,#2fc3b3,var(--teal-700));color:#fff;box-shadow:0 18px 40px #0d6b6359,inset 0 -6px #0000001f;font-weight:800;font-size:24px;letter-spacing:.04em;transition:transform .12s;-webkit-tap-highlight-color:transparent}.punch small{display:block;font-size:13px;font-weight:500;letter-spacing:0;opacity:.9;margin-top:4px}.punch.out{background:radial-gradient(circle at 35% 30%,#f59a5f,#c4561a);box-shadow:0 18px 40px #c4561a59,inset 0 -6px #0000001f}.punch:active{transform:scale(.97)}.punch:disabled{filter:grayscale(.4);opacity:.75;cursor:progress}.hint{text-align:center;font-size:13px;color:var(--muted)}.list{list-style:none;margin:10px 0 0;padding:0}.list li{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid var(--line)}.list li:first-child{border-top:0}.list li.void{text-decoration:line-through;color:var(--muted)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}.stat{background:var(--mint-50);border-radius:14px;padding:12px}.stat b{display:block;font-size:22px;color:var(--ink);font-variant-numeric:tabular-nums}.stat span{font-size:12px;color:var(--muted)}.done{text-align:center;padding:8px 0 2px}.done .big{font-size:34px;font-weight:800;color:var(--teal-700);font-variant-numeric:tabular-nums}.tabs{display:flex;gap:4px;overflow-x:auto;padding:0 16px;background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:63px;z-index:4;scrollbar-width:none}.tabs button{border:0;background:none;padding:12px 14px;font-weight:600;color:var(--muted);border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap}.tabs button[aria-selected=true]{color:var(--teal-700);border-bottom-color:var(--teal)}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}.kpi{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px}.kpi b{display:block;font-size:28px;color:var(--ink);font-variant-numeric:tabular-nums}.kpi span{font-size:13px;color:var(--muted)}.tbl-wrap{overflow-x:auto;margin:0 -18px;padding:0 18px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle}th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);font-weight:600;white-space:nowrap}td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}tr.void td{color:var(--muted);text-decoration:line-through}.toolbar{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px}.toolbar>div{min-width:140px}.toolbar label{margin-top:0}.section-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap}.section-h h2{font-size:18px}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}dialog{border:0;border-radius:20px;padding:0;width:min(460px,calc(100vw - 32px));box-shadow:0 30px 80px #00000040}dialog::backdrop{background:#14333173}dialog form{padding:20px}dialog h3{font-size:18px}.dlg-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:18px}.check{display:flex;align-items:center;gap:10px;margin-top:14px;font-weight:600;color:var(--ink)}.check input{width:20px;height:20px;accent-color:var(--teal)}.login{max-width:400px;margin:8vh auto 0}.login .logo{display:block;width:64px;height:64px;border-radius:18px;margin:0 auto 12px}.login h1{text-align:center;font-size:22px}.login p.sub{text-align:center;color:var(--muted);margin:6px 0 4px}.empty{text-align:center;color:var(--muted);padding:22px 0}@media (max-width: 760px){.kpis{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}.tabs{top:63px}th,td{padding:9px 6px}}@media (prefers-reduced-motion: reduce){*{transition:none!important}}.mt16{margin-top:16px}.mt10{margin:10px 0 0}.h17{font-size:17px}.section-h .row input{width:auto;min-height:38px;padding:6px 10px}td b{white-space:nowrap}td a{color:var(--teal-700)}.admin{--deep: #08332f;--gold: #d6b25e;--gold-600: #b8923f;--card-shadow: 0 1px 2px rgba(10, 50, 46, .06), 0 14px 36px rgba(10, 50, 46, .09);background:#eef4f2;position:relative}.admin .ico{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.adm-band{position:absolute;inset:0 0 auto;height:300px;z-index:0;background:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.5px) 0 0 / 22px 22px,radial-gradient(700px 280px at 88% -20%,rgba(214,178,94,.42),transparent 65%),radial-gradient(600px 300px at 0% 120%,rgba(26,165,151,.45),transparent 60%),linear-gradient(160deg,#062a27,#0b4f49 55%,#0f7a70);border-radius:0 0 28px 28px}.adm-band:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;border-radius:0 0 28px 28px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:.55}.adm-top{position:sticky;top:0;z-index:10;background:#062a27d1;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border-bottom:1px solid rgba(255,255,255,.08)}.admin .bar{position:static;background:transparent;border:0;max-width:1180px;margin:0 auto;padding:14px 16px 10px}.admin .bar img{width:38px;height:38px;border-radius:12px;box-shadow:0 0 0 2px #d6b25ea6}.admin .bar .t b{color:#fff;font-size:16px;letter-spacing:.01em}.admin .bar .t small{color:#ffffff9e}.adm-clock{text-align:right;line-height:1.15}.adm-clock b{display:block;color:#fff;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.02em}.adm-clock small{color:var(--gold);font-size:12px;font-weight:600}.admin .bar .btn.ghost{color:#fff;background:#ffffff1a;border:1px solid rgba(255,255,255,.16);margin-left:6px}.admin .bar .btn.ghost:hover{background:#ffffff2e}.admin .tabs{position:static;max-width:1180px;margin:0 auto;padding:2px 16px 12px;gap:6px;background:transparent;border:0}.admin .tabs button{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:0;border-radius:99px;color:#ffffffb8;transition:background .15s,color .15s}.admin .tabs button:hover{color:#fff;background:#ffffff17}.admin .tabs button[aria-selected=true]{color:var(--deep);background:#fff;box-shadow:0 6px 18px #00000038}.admin .tabs button[aria-selected=true] .ico{color:var(--teal-600)}.admin main{position:relative;z-index:1;padding-top:22px;padding-bottom:40px}.admin #boot{color:#fffc}.admin .section-h{align-items:flex-end;margin-bottom:18px}.admin .section-h h2{color:#fff;font-size:26px;font-weight:800;letter-spacing:-.01em}.admin .section-h .sub{margin:4px 0 0;color:#ffffffb8;font-size:14px}.admin .section-h .row input{color-scheme:dark;background:#ffffff1a;border-color:#ffffff38;color:#fff;border-radius:10px}.admin .section-h .btn.line{background:#ffffff1a;border-color:#ffffff38;color:#fff}.admin .section-h .btn.line:hover{background:#fff3}.admin .section-h .btn:not(.line){background:linear-gradient(180deg,#e3c272,var(--gold-600));color:#1f1a0c;box-shadow:0 8px 22px #d6b25e59;padding:9px 18px;min-height:40px;font-size:14px}.admin .section-h .btn:not(.line):hover{filter:brightness(1.06)}.admin .btn{background:linear-gradient(180deg,#1fb3a4,var(--teal-600));box-shadow:0 6px 16px #11887d40;transition:filter .15s,transform .1s}.admin .btn:hover{filter:brightness(1.06)}.admin .btn:active{transform:translateY(1px)}.admin .btn.line{background:#fff;box-shadow:none}.admin .btn.ghost{background:transparent;box-shadow:none}.admin td .btn.ghost{background:var(--mint-50);color:var(--teal-700);min-height:30px;padding:5px 11px;font-size:12.5px}.admin td .btn.ghost:hover{background:var(--mint)}.admin td .btn.ghost.warn-text{background:var(--red-50);color:#a33a3a}.admin .btn.danger{background:linear-gradient(180deg,#e25656,#c03b3b);box-shadow:0 6px 16px #d6454540}.admin .card{border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:20px;box-shadow:var(--card-shadow)}.admin .card+.card{margin-top:16px}.admin .card .h17{font-size:17px;margin-bottom:4px;display:flex;align-items:center;gap:10px}.admin .card .h17:before{content:"";width:4px;height:18px;border-radius:4px;background:linear-gradient(180deg,var(--gold),var(--teal))}.card-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}.card-h h3{font-size:16px}.admin .kpis{gap:14px;margin-bottom:16px}.admin .kpi{--c: var(--teal);--c-bg: var(--mint);position:relative;overflow:hidden;border:1px solid rgba(10,50,46,.05);border-radius:20px;padding:18px 18px 16px;box-shadow:var(--card-shadow)}.admin .kpi:after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:var(--c-bg);opacity:.55}.admin .kpi .ic{position:relative;z-index:1;display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--c-bg);color:var(--c);margin-bottom:12px}.admin .kpi .ic .ico{width:21px;height:21px}.admin .kpi b{position:relative;font-size:36px;font-weight:800;line-height:1;letter-spacing:-.02em}.admin .kpi>span:not(.ic){display:block;margin-top:6px;font-weight:600}.meter{height:6px;margin-top:14px;border-radius:99px;background:#edf3f1;overflow:hidden}.meter i{display:block;width:0;height:100%;border-radius:inherit;background:var(--c);transition:width .6s cubic-bezier(.2,.8,.2,1)}.admin .k-done{--c: #4f6f8f;--c-bg: #e8eef5}.admin .k-absent{--c: var(--red);--c-bg: var(--red-50)}.admin .k-late{--c: #c48a1c;--c-bg: #fbf0d9}.admin .tbl-wrap{margin:0 -20px;padding:0 20px}.admin table{border-collapse:separate;border-spacing:0}.admin th{background:#f4f8f7;color:#6a8582;font-size:11.5px;letter-spacing:.06em;padding:11px 12px;border-bottom:0}.admin th:first-child{border-radius:12px 0 0 12px}.admin th:last-child{border-radius:0 12px 12px 0}.admin td{padding:12px;border-bottom:1px solid #eef3f2}.admin tbody tr{transition:background .12s}.admin tbody tr:hover td{background:#f8fbfa}.admin tbody tr:last-child td{border-bottom:0}.admin td.empty{padding:40px 0}.admin .toolbar{margin-bottom:16px;padding-bottom:16px;border-bottom:1px dashed #e1ebe8}.who{display:flex;align-items:center;gap:11px;min-width:150px}.who b{color:var(--ink)}.av{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:12px;font-size:13px;font-weight:800;letter-spacing:.02em}.av0{background:#dff4ee;color:#0d6b63}.av1{background:#fbf0d9;color:#8a6212}.av2{background:#e8eef5;color:#3e5d7d}.av3{background:#fde8ef;color:#a23a5d}.av4{background:#ece8fb;color:#5b45a8}.av5{background:#e3f3fb;color:#1e6f93}.admin .pill{display:inline-flex;align-items:center;padding:4px 11px;font-size:12px}.admin .pill.st:before{content:"";width:7px;height:7px;margin-right:7px;border-radius:50%;background:currentColor}.admin .pill.live{background:#d4f3ea;color:#08735f}.admin .pill.live:before{animation:adm-pulse 1.8s ease-out infinite}@keyframes adm-pulse{0%{box-shadow:0 0 #08735f8c}70%{box-shadow:0 0 0 7px #08735f00}to{box-shadow:0 0 #08735f00}}.admin input[type=text],.admin input[type=password],.admin input[type=number],.admin input[type=date],.admin input[type=month],.admin input[type=time],.admin select{border-color:#d8e5e2;background:#fbfdfc;transition:border-color .15s,background .15s}.admin input:hover,.admin select:hover{border-color:#b9d2cd}.admin input:focus,.admin select:focus{background:#fff}.admin dialog{border-radius:24px;box-shadow:0 40px 100px #041e1c73}.admin dialog::backdrop{background:#062a278c;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.admin dialog form{padding:24px}.admin dialog h3{font-size:20px;font-weight:800;padding-bottom:12px;margin-bottom:4px;border-bottom:1px solid var(--line)}.admin .list li{padding:11px 0;border-top-color:#eef3f2}.admin .login{max-width:420px;margin-top:6vh}.admin .login .card{padding:32px 28px 28px;border-radius:26px;box-shadow:0 40px 90px #041e1c4d}.admin .login .logo{width:76px;height:76px;border-radius:22px;box-shadow:0 0 0 4px #fff,0 0 0 6px var(--gold),0 14px 30px #08332f4d;margin:-70px auto 18px}.admin .login h1{font-size:24px;font-weight:800}.admin .login .btn.block{min-height:50px;font-size:16px}.login-foot{text-align:center;color:var(--muted);font-size:12.5px;margin-top:16px}@media (max-width: 760px){.admin .bar{padding:12px 16px 8px}.admin .bar .t small,.adm-clock small,.admin .bar .lbl{display:none}.admin .bar .btn.ghost{padding:8px}.adm-clock b{font-size:17px}.admin .tabs{padding-bottom:10px}.admin .tabs button{padding:8px 13px}.admin .section-h h2{font-size:22px}.admin .kpis{gap:10px}.admin .kpi{padding:14px}.admin .kpi b{font-size:30px}.admin .kpi .ic{width:36px;height:36px;margin-bottom:10px}.admin .card{padding:16px}.admin .tbl-wrap{margin:0 -16px;padding:0 16px}.admin td{padding:10px 8px}}@media (prefers-reduced-motion: reduce){.admin .pill.live:before{animation:none}.meter i{transition:none}}\n', "icon.svg": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fc3b3"/><stop offset="1" stop-color="#0d6b63"/></linearGradient></defs><rect width="96" height="96" rx="22" fill="url(#g)"/><circle cx="48" cy="50" r="27" fill="none" stroke="#fff" stroke-width="7"/><path d="M48 34v17l11 7" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 14h7v7h7v7h-7v7h-7v-7h-7v-7h7z" fill="#fff"/></svg>', "manifest.webmanifest": '{"name":"Attendance Record Klinik Dr. Al Baghdadi","short_name":"Attendance","start_url":"/","scope":"/","display":"standalone","background_color":"#f3f8f6","theme_color":"#0d6b63","lang":"ms","icons":[{"src":"/icon.svg","sizes":"any","type":"image/svg+xml","purpose":"any"},{"src":"https://klinikalbaghdadi.com/img/apple-touch-icon.png","sizes":"180x180","type":"image/png"}]}' };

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
  "/icon.svg": ["icon.svg", "image/svg+xml", "max-age=86400"]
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
  return path.startsWith("/api/admin/") ? handleAdmin({ ...ctx, path: path.slice("/api/admin/".length) }) : handleStaff({ ...ctx, path: path.slice("/api/".length) });
}
__name(route, "route");
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map

