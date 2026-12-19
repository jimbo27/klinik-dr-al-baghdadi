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
  if(!PUSH.sup){flash(isIOS()&&!isStandalone()?'On iPhone: tap Share, then Add to Home Screen. Open the app from there and turn notifications on.':"This browser can't show notifications.");return}
  let perm=Notification.permission;if(perm==='default')perm=await Notification.requestPermission();
  if(perm!=='granted'){flash('Notifications are blocked for this site. Allow them in your phone or browser settings, then try again.');return}
  try{
    const k=await call('/api/push/key');const r=await navigator.serviceWorker.ready;
    let sub=await r.pushManager.getSubscription();if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(k.key)});
    for(const role of pushRoles()){const v=await call('/api/push/sub',{role,sub:sub.toJSON()});if(v.error){flash(v.error);return}}
    PUSH.on=true;lsSet('pushAsk','done');flash('Notifications are on for this device.');draw(1);
  }catch(e){flash("Couldn't turn on notifications. Try again.")}
}
async function pushOff(){
  try{const r=await navigator.serviceWorker.ready;const sub=await r.pushManager.getSubscription();if(sub){for(const role of pushRoles())await call('/api/push/unsub',{role,endpoint:sub.endpoint});await sub.unsubscribe()}}catch(_){}
  PUSH.on=false;flash('Notifications are off for this device.');draw(1);
}
function pushWhat(role){return role==='admin'?'New leave requests, urgent leave, cancellation requests, new documents, flagged clock-ins, and anyone still clocked in at 10:30pm.':'When your leave is approved or not, when a new payslip is ready, and a reminder if you are still clocked in at 10:30pm.'}
function pushCardBody(role){
  if(PUSH.on===null)pushState();
  const ios=isIOS()&&!isStandalone();
  return `<p class="mu">${esc(pushWhat(role))}</p>${!PUSH.sup?`<p class="note">${ic('info',18)}<span>${ios?'On iPhone, notifications only work from the installed app. Tap Share, then Add to Home Screen, open the app from your Home Screen and come back here.':"This browser can't show notifications. Try Chrome on Android or the installed app on iPhone."}</span></p>`:PUSH.on?`<p class="nw nwok">${ic('chk',16)}On for this device</p><div class="btns mb0"><button class="btn" data-act="pushtest" data-r="${role}">Send a test</button><button class="lnk" data-act="pushoff">Turn off</button></div>`:`<div class="btns mb0"><button class="btn p" data-act="pushon">Turn on notifications</button></div>`}`;
}
const pushCard=role=>`<div class="card">${pushCardBody(role)}</div>`;
function pushAsk(){
  if(PUSH.on===null){pushState();return ''}
  if(PUSH.on||lsGet('pushAsk')||(!PUSH.sup&&!(isIOS()&&!isStandalone()))||(PUSH.sup&&Notification.permission==='denied'))return '';
  const msg=S.admin&&!S.me?'Get notified straight away about new leave, urgent leave and flagged clock-ins.':S.admin?'Get notified about your own leave and payslips, and about new leave and flagged clock-ins for the team.':'Get notified when your leave is approved and when a new payslip is ready.';
  return `<div class="card pask">${ic('bell',22)}<div><b>Turn on notifications</b><p class="mu">${esc(msg)}</p><div class="btns mb0"><button class="btn p" data-act="pushon">Turn on</button><button class="lnk" data-act="pushno">Not now</button></div></div></div>`;
}

