/* ---------- notifications ---------- */
const PUSH={sup:'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window,on:null};
function lsGet(k){try{return localStorage.getItem(k)}catch(_){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(_){}}
async function pushState(){
  if(!PUSH.sup){PUSH.on=false;return}
  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();PUSH.on=!!sub&&Notification.permission==='granted'}catch(_){PUSH.on=false}
  if(S.view==='home'||S.view==='me'||S.view==='csettings')draw(1);
}
const u8=k=>{k=k.replace(/-/g,'+').replace(/_/g,'/');while(k.length%4)k+='=';const b=atob(k);return Uint8Array.from(b,c=>c.charCodeAt(0))};
const pushRoles=()=>[S.me?'staff':null,S.admin?'admin':null].filter(Boolean);
async function pushOn(){
  if(!PUSH.sup){flash(isIOS()&&!isStandalone()?x('Di iPhone: tekan Kongsi, kemudian Tambah ke Skrin Utama. Buka app dari situ dan hidupkan notifikasi.','On iPhone: tap Share, then Add to Home Screen. Open the app from there and turn notifications on.'):x('Pelayar ini tidak boleh papar notifikasi.',"This browser can't show notifications."));return}
  let perm=Notification.permission;if(perm==='default')perm=await Notification.requestPermission();
  if(perm!=='granted'){flash(x('Notifikasi disekat untuk laman ini. Benarkan dalam tetapan telefon atau pelayar, kemudian cuba lagi.','Notifications are blocked for this site. Allow them in your phone or browser settings, then try again.'));return}
  try{
    const k=await call('/api/push/key');const r=await navigator.serviceWorker.ready;
    let sub=await r.pushManager.getSubscription();if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.key)});
    for(const role of pushRoles()){const v=await call('/api/push/sub',{role,sub:sub.toJSON()});if(v.error){flash(v.error);return}}
    PUSH.on=true;lsSet('pushAsk','done');flash(x('Notifikasi dihidupkan untuk peranti ini.','Notifications are on for this device.'));draw(1);
  }catch(e){flash(x('Notifikasi tidak dapat dihidupkan. Cuba lagi.',"Couldn't turn on notifications. Try again."))}
}
async function pushOff(){
  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();if(sub){for(const role of pushRoles())await call('/api/push/unsub',{role,endpoint:sub.endpoint});await sub.unsubscribe()}}catch(_){}
  PUSH.on=false;flash(x('Notifikasi dimatikan untuk peranti ini.','Notifications are off for this device.'));draw(1);
}
function pushWhat(role){return role==='admin'?'New leave requests, urgent leave, cancellation requests, new documents, flagged clock-ins, and anyone still clocked in at 10:30pm.':x('Bila cuti anda diluluskan atau tidak, bila slip gaji baharu sudah sedia, perubahan syif, dan peringatan jika anda masih clock in pada 10:30 malam.','When your leave is decided, when a new payslip is ready, when your shift changes, and a reminder if you are still clocked in at 10:30pm.')}
function pushCardBody(role){
  if(PUSH.on===null)pushState();
  const ios=isIOS()&&!isStandalone();
  return `<p class="mu">${esc(pushWhat(role))}</p>${!PUSH.sup?`<p class="note">${ic('info',18)}<span>${ios?x('Di iPhone, notifikasi hanya berfungsi dari app yang dipasang. Tekan Kongsi, kemudian Tambah ke Skrin Utama, buka app dari Skrin Utama dan kembali ke sini.','On iPhone, notifications only work from the installed app. Tap Share, then Add to Home Screen, open the app from your Home Screen and come back here.'):x('Pelayar ini tidak boleh papar notifikasi. Cuba Chrome di Android atau app yang dipasang di iPhone.',"This browser can't show notifications. Try Chrome on Android or the installed app on iPhone.")}</span></p>`:PUSH.on?`<p class="nw nwok">${ic('chk',16)}${x('Hidup untuk peranti ini','On for this device')}</p><div class="btns mb0"><button class="btn" data-act="pushtest" data-r="${role}">${x('Hantar ujian','Send a test')}</button><button class="lnk" data-act="pushoff">${x('Matikan','Turn off')}</button></div>`:`<div class="btns mb0"><button class="btn p" data-act="pushon">${x('Hidupkan notifikasi','Turn on notifications')}</button></div>`}`;
}
const pushCard=role=>`<div class="card">${pushCardBody(role)}</div>`;
function pushAsk(){
  if(PUSH.on===null){pushState();return ''}
  if(PUSH.on||lsGet('pushAsk')||(!PUSH.sup&&!(isIOS()&&!isStandalone()))||(PUSH.sup&&Notification.permission==='denied'))return '';
  const msg=S.admin&&!S.me?'Get notified straight away about new leave, urgent leave and flagged clock-ins.':S.admin?'Get notified about your own leave and payslips, and about new leave and flagged clock-ins for the team.':x('Dapatkan notifikasi bila cuti anda diluluskan dan bila slip gaji baharu sudah sedia.','Get notified when your leave is approved and when a new payslip is ready.');
  return `<div class="card pask">${ic('bell',22)}<div><b>${x('Hidupkan notifikasi','Turn on notifications')}</b><p class="mu">${esc(msg)}</p><div class="btns mb0"><button class="btn p" data-act="pushon">${x('Hidupkan','Turn on')}</button><button class="lnk" data-act="pushno">${x('Nanti','Not now')}</button></div></div></div>`;
}

