/* ---------- swipe ---------- */
let SLIDE='';
const SL=()=>{const v=SLIDE;return v?' sl-'+v:''};
function calNav(n){const dt=pd(C.cur);if(C.view==='year')dt.setFullYear(dt.getFullYear()+n);else if(C.view==='week')dt.setDate(dt.getDate()+7*n);else dt.setMonth(dt.getMonth()+n);C.cur=ymd(dt);if(C.view==='week')C.sel=C.cur;SLIDE=n>0?'r':'l';draw(1);SLIDE=''}
function pickNav(n){const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');const dt=pd(m);dt.setMonth(dt.getMonth()+n);W.m=ymd(dt);SLIDE=n>0?'r':'l';draw(1);SLIDE=''}
let SW=null;
document.addEventListener('touchstart',e=>{const z=e.target.closest('[data-swipe]');if(!z||e.touches.length!==1){SW=null;return}const t=e.touches[0];SW={k:z.dataset.swipe,x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',e=>{if(!SW)return;const t=e.changedTouches[0],dx=t.clientX-SW.x,dy=t.clientY-SW.y,k=SW.k;SW=null;
  if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.4)return;
  const n=dx<0?1:-1;if(k==='cal')calNav(n);else if(k==='pick')pickNav(n);
  if(navigator.vibrate)navigator.vibrate(8)},{passive:true});

