/* ---------- reception screen ---------- */
function kioskBoot(){
  document.body.className='kiosk';document.body.innerHTML='<main class="kio"><p class="kc">Klinik Dr. Al Baghdadi</p><h1>Clock-in code</h1><p class="kd" id="kd">······</p><div class="kbar"><i id="kb"></i></div><p class="kh">Not on the clinic Wi-Fi? Type this code in the staff app when you clock in or out.</p><p class="kt" id="kt"></p></main>';
  let left=0,step=3e4,base=0,lock=null;
  const tick=()=>{const l=Math.max(0,left-(Date.now()-base));const b=document.getElementById('kb');if(b)b.style.width=(l/step*100)+'%';const t=document.getElementById('kt');if(t)t.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kuala_Lumpur'})};
  const get=async()=>{try{const r=await fetch('/api/kiosk/code',{credentials:'same-origin',headers:{'X-Req':'1'},cache:'no-store'});const v=await r.json();if(v.error){document.getElementById('kd').textContent='Not set up';document.querySelector('.kh').textContent=v.error;setTimeout(get,6e4);return}document.getElementById('kd').textContent=v.code.slice(0,3)+' '+v.code.slice(3);left=v.left;step=v.step;base=Date.now();setTimeout(get,Math.max(500,v.left+300))}catch(e){document.getElementById('kd').textContent='No internet';setTimeout(get,5e3)}};
  get();setInterval(tick,250);
  const wl=async()=>{try{if('wakeLock' in navigator&&!document.hidden)lock=await navigator.wakeLock.request('screen')}catch(e){}};wl();document.addEventListener('visibilitychange',()=>{if(!document.hidden){wl();get()}});
}
async function kioskPairHere(b){b.disabled=true;const v=await call('/api/admin/sec/kiosk-pair',{}).catch(()=>({error:'No connection.'}));if(v.error){b.disabled=false;return flash(v.error)}await call('/api/admin/logout',{}).catch(()=>{});location.href='/kiosk'}

