/* ---------- fingerprint clock-in (passkey), for staff the manager switched on ---------- */
// The phone checks the finger or face; the app only gets a signature it can check. Phones need the
// fingerprint prompt to start straight from the tap, so the one-time challenge is fetched beforehand.
const u8b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64u8=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const fpOk=()=>!!(window.PublicKeyCredential&&navigator.credentials&&navigator.credentials.create);
const fpLabel=()=>{const u=navigator.userAgent;return /iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?((u.match(/Android[^;]*;\s*([^;)]+)/)||[])[1]||'Android phone').replace(/ Build.*/,'').trim():/Windows/.test(u)?'Windows computer':/Mac/.test(u)?'Mac':'Phone'};
let fpLoading=false;
async function fpPrefetch(force){
  const a=S.att;if(!a||!a.fp||!a.fpn||fpLoading)return;
  if(!force&&FP.chal&&Date.now()-FP.at<(FP.ttl||6e5)-6e4)return;
  if(!force&&!FP.chal&&FP.tried&&Date.now()-FP.tried<3e4)return;
  fpLoading=true;FP.tried=Date.now();
  try{const r=await call('/api/passkey/get-options',{});if(r&&r.challenge){FP.chal=r.challenge;FP.allow=r.allow||[];FP.ttl=r.ttl||6e5;FP.at=Date.now()}else if(r&&r._status===409&&S.att){S.att.fpn=0;draw(1)}}catch(e){}
  fpLoading=false;
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fpPrefetch()});
function fpErr(e){
  const n=e&&e.name;
  if(n==='NotAllowedError')return x('Cap jari tidak disahkan atau dibatalkan. Cuba lagi.','The fingerprint wasn\'t confirmed, or it was cancelled. Try again.');
  if(n==='InvalidStateError')return x('Telefon ini sudah disediakan.','This phone is already set up.');
  if(n==='NotSupportedError'||n==='SecurityError')return x('Telefon atau pelayar ini tidak menyokong cap jari untuk laman web.','This phone or browser can\'t use fingerprint for websites.');
  return x('Cap jari tidak berjaya. Cuba lagi.','The fingerprint didn\'t work. Try again.');
}
// clock in or out: start the phone's fingerprint prompt straight away, then send the signed result
function fpPunch(){
  const a=S.att;if(!a||PUNCH.busy||FP.scan)return;
  if(!fpOk()){PUNCH.msg=fpErr({name:'NotSupportedError'});FP.fail=true;draw(1);return}
  if(!FP.chal){PUNCH.msg=x('Sedang bersedia. Tekan sekali lagi sebentar lagi.','Getting ready. Tap again in a moment.');draw(1);fpPrefetch(true);return}
  const chal=FP.chal;FP.chal=null;
  let p;
  try{p=navigator.credentials.get({publicKey:{challenge:b64u8(chal),rpId:location.hostname,allowCredentials:FP.allow.map(id=>({type:'public-key',id:b64u8(id)})),userVerification:'required',timeout:6e4}})}
  catch(e){PUNCH.msg=fpErr(e);FP.fail=true;draw(1);fpPrefetch(true);return}
  FP.scan=true;PUNCH.msg='';buzz(10);draw(1);
  p.then(c=>{FP.scan=false;return punch(true,{pk:{id:c.id,cd:u8b64(c.response.clientDataJSON),ad:u8b64(c.response.authenticatorData),sig:u8b64(c.response.signature)}})},
    e=>{FP.scan=false;FP.fail=true;PUNCH={busy:false,arm:0,ok:false,msg:fpErr(e)};draw(1)})
   .finally(()=>fpPrefetch(true));
}
// one-time setup on this phone
async function fpSetupSheet(){
  FP.reg=null;
  let ok=fpOk();
  if(ok&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable){try{ok=await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch(e){}}
  openSheet(`<div class="sh"><h2>${x('Sediakan cap jari','Set up fingerprint')}</h2><button class="x" type="button" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x',20)}</button></div>
<div class="fpset">${FP_SVG}</div>
<p>${x('Selepas ini, setiap kali anda clock in atau clock out, telefon akan minta cap jari (atau Face ID) anda.','After this, each time you clock in or out, your phone asks for your fingerprint (or Face ID).')}</p>
<p class="mu">${x('Cap jari anda kekal dalam telefon. App klinik tidak menerima atau menyimpannya, hanya kunci keselamatan.','Your fingerprint stays on your phone. The clinic app never receives or stores it, only a security key.')}</p>
${ok?`<button class="btn p fpw100 mt16" type="button" data-act="fpreg" id="fpreg" disabled>${x('Sediakan sekarang','Set up now')}</button>`:`<p class="note warnn">${ic('info',16)}<span>${x('Telefon ini belum ada cap jari, Face ID atau kunci skrin. Tetapkan dalam tetapan telefon dahulu, kemudian cuba lagi.','This phone has no fingerprint, Face ID or screen lock set up. Add one in your phone settings first, then try again.')}</span></p>`}`);
  if(!ok)return;
  const r=await call('/api/passkey/reg-options',{}).catch(()=>null);
  const b=$('fpreg');
  if(!r||r.error){if(b)b.insertAdjacentHTML('afterend',`<p class="fperr mt8">${esc(r&&r.error||x('Tiada sambungan. Cuba lagi.','No connection. Try again.'))}</p>`);return}
  FP.reg=r;if(b)b.disabled=false;
}
function fpRegister(){
  const r=FP.reg,b=$('fpreg');if(!r||!b)return;
  let p;
  try{p=navigator.credentials.create({publicKey:{challenge:b64u8(r.challenge),rp:r.rp,user:{id:b64u8(r.user.id),name:r.user.name,displayName:r.user.displayName},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
    authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},
    attestation:'none',excludeCredentials:(r.exclude||[]).map(id=>({type:'public-key',id:b64u8(id)})),timeout:6e4}})}
  catch(e){flash(fpErr(e));return}
  b.disabled=true;b.textContent=x('Menunggu cap jari…','Waiting for your fingerprint…');
  p.then(c=>call('/api/passkey/register',{id:c.id,cd:u8b64(c.response.clientDataJSON),ao:u8b64(c.response.attestationObject),label:fpLabel()}))
   .then(v=>{
     if(!v||v.error){flash(v&&v.error||x('Tidak berjaya. Cuba lagi.','That didn\'t work. Try again.'));fpSetupSheet();return}
     FP.keys=v.keys;if(S.att)S.att.fpn=v.keys.length;FP.fail=false;closeSheet();buzz(40);
     flash(x('Cap jari sudah disediakan. Tekan butang untuk clock in.','Fingerprint is set up. Tap the button to clock in.'));fpPrefetch(true);draw(1);
   },e=>{flash(fpErr(e));fpSetupSheet()});
}
// App settings: the phones set up for this account
async function fpLoadKeys(){const r=await call('/api/passkey').catch(()=>null);FP.keys=r&&r.keys?r.keys:[];if(S.view==='prefs')draw(1)}
function fpPrefsCard(){
  if(!S.att||!S.att.fp)return '';
  if(!FP.keys){fpLoadKeys();return `<h2 class="h2">${x('Cap jari','Fingerprint')}</h2><div class="card" aria-busy="true"><p class="mu">${x('Memuatkan…','Loading…')}</p></div>`}
  const rows=FP.keys.map(k=>`<div class="fpk"><span>${ic('phone',18)}</span><div><b>${esc(k.label||'Phone')}</b><small>${x('Disediakan ','Set up ')}${esc(fts(k.created))}${k.used?x(', terakhir guna ',', last used ')+esc(fts(k.used)):''}</small></div><button class="lnk fprm" type="button" data-act="fprm" data-id="${esc(k.id)}">${x('Buang','Remove')}</button></div>`).join('');
  return `<h2 class="h2">${x('Cap jari','Fingerprint')}</h2><div class="card prf">${rows||`<p class="mu">${x('Belum disediakan di mana-mana telefon.','Not set up on any phone yet.')}</p>`}
<button class="btn fpw100 mt12" type="button" data-act="fpsetup">${x('Sediakan pada telefon ini','Set up on this phone')}</button>
<p class="hint2">${x('Telefon baru? Sediakan di telefon baru, kemudian buang yang lama.','New phone? Set it up on the new phone, then remove the old one.')}</p></div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act^=fp]');if(!b)return;
  const k=b.dataset.act;
  if(k==='fppunch')fpPunch();
  else if(k==='fpsetup')fpSetupSheet();
  else if(k==='fpreg')fpRegister();
  else if(k==='fpskip'){FP.fail=false;punch(true)}
  else if(k==='fprm'){
    if(!confirm(x('Buang cap jari untuk telefon ini? Anda perlu sediakan semula untuk guna cap jari pada telefon itu.','Remove fingerprint for this phone? You will need to set it up again to use it on that phone.')))return;
    call('/api/passkey/remove',{id:b.dataset.id}).then(v=>{if(v.error){flash(v.error);return}FP.keys=v.keys;if(S.att)S.att.fpn=v.keys.length;FP.chal=null;flash(x('Dibuang.','Removed.'));draw(1)});
  }
});
