/* ---------- install ---------- */
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;if(S.view==='home')draw()});
addEventListener('appinstalled',()=>{INSTALL=null;flash(x('App dipasang.','App installed.'));draw()});
function doInstall(){
  if(INSTALL){INSTALL.prompt();INSTALL.userChoice.finally(()=>{INSTALL=null;draw()});return}
  openSheet(`<div class="sh"><h2>${x('Pasang di telefon','Install on your phone')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
${isIOS()?`<ol class="mu"><li>${x('Buka halaman ini dalam <b>Safari</b>.','Open this page in <b>Safari</b>.')}</li><li>${x('Tekan butang <b>Kongsi</b> (kotak dengan anak panah ke atas).','Tap the <b>Share</b> button (square with an up arrow).')}</li><li>${x('Pilih <b>Tambah ke Skrin Utama</b>, kemudian <b>Tambah</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.')}</li></ol>`:`<ol class="mu"><li>${x('Buka halaman ini dalam <b>Chrome</b>.','Open this page in <b>Chrome</b>.')}</li><li>${x('Tekan menu <b>⋮</b> di atas kanan.','Tap the <b>⋮</b> menu at the top right.')}</li><li>${x('Pilih <b>Pasang app</b> atau <b>Tambah ke skrin Utama</b>.','Choose <b>Install app</b> or <b>Add to Home screen</b>.')}</li></ol>`}`);
}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));

