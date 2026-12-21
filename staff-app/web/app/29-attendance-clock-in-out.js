/* ---------- attendance (clock in/out) ---------- */
function deviceId(){let n=null;try{n=localStorage.getItem('sa_device')}catch(e){}if(!n){n=Array.from(crypto.getRandomValues(new Uint8Array(16)),o=>o.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('sa_device',n)}catch(e){}}return n}
function geo(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no({code:0});navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:2e4,maximumAge:0})})}
const geoErr=e=>e&&e.code===1?x('Akses lokasi ditolak. Buka tetapan pelayar → Lokasi → Benarkan untuk staff.klinikalbaghdadi.com, kemudian cuba lagi.','Location access was denied. Open browser settings → Location → Allow for staff.klinikalbaghdadi.com, then try again.'):e&&e.code===3?x('Lokasi ambil masa terlalu lama. Pastikan GPS hidup dan cuba lagi.','Getting your location took too long. Make sure GPS is on and try again.'):x('Tidak dapat lokasi. Pastikan GPS/Location hidup.',"Couldn't get your location. Make sure GPS/Location is on.");
async function loadAtt(){const a=await call('/api/me').catch(()=>null);if(a&&!a.error){S.att=a;SKEW=a.now-Date.now();if(S.view==='home')draw()}}
let KCODE='';
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.kc){KCODE=e.target.value.replace(/\D/g,'').slice(0,6);if(e.target.value!==KCODE)e.target.value=KCODE}});
async function punch(confirmed,extra){
  const a=S.att;if(!a||PUNCH.busy)return;
  const type=a.status==='in'?'out':'in';
  if(!confirmed&&!(PUNCH.arm&&Date.now()-PUNCH.arm<4e3)){PUNCH.arm=Date.now();PUNCH.msg='';draw(1);setTimeout(()=>{if(PUNCH.arm&&Date.now()-PUNCH.arm>=4e3){PUNCH.arm=0;draw()}},4100);return}
  PUNCH={busy:true,arm:0,msg:'',ok:false};draw(1);
  try{
    let c=null;if(a.geofence){try{c=(await geo()).coords}catch(e){throw{geo:geoErr(e)}}}
    const usedCode=!a.onsite&&KCODE.length===6?KCODE:'';const r=await call('/api/punch',{type,lat:c?c.latitude:null,lng:c?c.longitude:null,acc:c?c.accuracy:null,device:deviceId(),code:usedCode,...(extra||{})});KCODE='';
    if(r.error){PUNCH={busy:false,arm:0,msg:r.error,ok:false};if(extra&&extra.pk&&r._status===403)FP.fail=true}
    else{buzz(60);PUNCH={busy:false,arm:0,at:Date.now(),type,ok:!(r.flags||[]).length,msg:(type==='in'?x('Clock in berjaya pada ','Clocked in at '):x('Clock out berjaya pada ','Clocked out at '))+hm(r.ts)+'.'+((r.flags||[]).length?x(' Ia ditanda untuk disemak pengurus: ',' It was flagged for your manager to check: ')+r.flags.map(f=>(LANG==='ms'?{wifi:'bukan di Wi-Fi klinik',shared:'telefon ini digunakan staff lain hari ini',phone:'ini bukan telefon biasa anda',nofp:'dibuat tanpa cap jari'}:{wifi:'not on the clinic Wi-Fi',shared:'this phone was used by another staff member today',phone:'this is not your usual phone',nofp:'done without the fingerprint check'})[f]||f).join('; ')+'.':'')};if(r.on_leave)PUNCH.msg+=x(' Anda bercuti (diluluskan) hari ini. Pengurus sudah dimaklumkan, jadi hari itu boleh dikembalikan.',' You are on approved leave today. Your manager has been told, so the day can be given back.');if(r.fp){FP.fail=false;PUNCH.msg+=x(' Cap jari disahkan.',' Fingerprint checked.')}if(r.via==='code')PUNCH.msg+=x(' Disahkan dengan kod kaunter.',' Checked with the reception code.');else if(usedCode&&(r.flags||[]).includes('wifi'))PUNCH.msg+=x(' Kod kaunter tidak sepadan. Ia bertukar setiap 30 saat, jadi guna kod yang ada di skrin sekarang.'," The reception code didn't match. It changes every 30 seconds, so use the one on screen now.")}
  }catch(e){PUNCH={busy:false,arm:0,ok:false,msg:e&&e.geo?e.geo:x('Gagal menghantar. Semak internet dan cuba lagi.',"Couldn't send. Check your connection and try again.")}}
  await loadAtt();draw(1);
}


