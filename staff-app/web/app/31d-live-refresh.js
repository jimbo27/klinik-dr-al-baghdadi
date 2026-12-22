/* ---------- keep the screen up to date ---------- */
// The app refreshes what's on screen by itself: when you come back to it, when a notification arrives
// while it's open, when you tap a notification, and every 30 seconds while it's on screen.
// It waits while you're typing or have a pop-up open, so nothing you're entering is lost.
const LIVE={at:0,busy:false};
const LIVE_VIEWS={cashbook:()=>loadCB(),cash:()=>loadCash(),attendance:()=>loadAtt2(),log:()=>loadLog(),payslips:()=>loadPayList()};
function liveBusy(){
  if($('sheet')&&$('sheet').classList.contains('on'))return true;
  const a=document.activeElement;return !!(a&&a.matches&&a.matches('input,textarea,select,[contenteditable]')&&a.closest('#view,#sp'));
}
async function liveRefresh(why){
  if(!S.loaded||document.hidden||LIVE.busy)return;
  if(why==='tick'&&(liveBusy()||Date.now()-LIVE.at<25e3))return;
  if(why!=='tick'&&liveBusy()){LIVE.pending=1;return}
  LIVE.busy=true;LIVE.at=Date.now();LIVE.pending=0;
  try{const f=LIVE_VIEWS[S.view];await Promise.all([load(false,true),f?Promise.resolve(f()).catch(()=>{}):null])}catch(e){}
  LIVE.busy=false;
}
setInterval(()=>liveRefresh('tick'),3e4);
// a refresh that had to wait for a pop-up or typing runs once that's done
document.addEventListener('focusout',()=>{if(LIVE.pending)setTimeout(()=>{if(!liveBusy())liveRefresh('pending')},400)});
// messages from the service worker: a notification arrived, or one was tapped while the app was open
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='open'&&d.url){try{const h=new URL(d.url,location.href).hash;if(h&&h!==location.hash){location.hash=h;setTimeout(()=>liveRefresh('open'),50);return}}catch(_){}liveRefresh('open')}
  else if(d.type==='push')liveRefresh('push');
});
