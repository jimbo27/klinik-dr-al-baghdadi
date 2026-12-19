/* ---------- slide to clock ---------- */
const DRAG={on:false,end:0};
document.addEventListener('pointerdown',e=>{
  const k=e.target.closest('.knob');if(!k||k.disabled)return;
  const sl=$('slide');if(!sl)return;
  const r=sl.getBoundingClientRect(),kr=k.getBoundingClientRect(),max=r.width-kr.width-8;
  DRAG.on=true;DRAG.x0=e.clientX;DRAG.max=max;DRAG.dx=0;DRAG.moved=false;k.setPointerCapture(e.pointerId);sl.classList.add('drag');
  const mv=ev=>{DRAG.dx=Math.max(0,Math.min(max,ev.clientX-DRAG.x0));if(DRAG.dx>6)DRAG.moved=true;k.style.transform=`translateX(${DRAG.dx}px)`;sl.style.setProperty('--p',(DRAG.dx/max).toFixed(3))};
  const up=()=>{k.removeEventListener('pointermove',mv);k.removeEventListener('pointerup',up);k.removeEventListener('pointercancel',up);sl.classList.remove('drag');DRAG.on=false;
    if(DRAG.moved)DRAG.end=Date.now();
    if(DRAG.dx>=max*.85){k.style.transform=`translateX(${max}px)`;if(navigator.vibrate)navigator.vibrate(20);punch(true)}
    else{k.style.transform='';sl.style.setProperty('--p',0)}};
  k.addEventListener('pointermove',mv);k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);
});
