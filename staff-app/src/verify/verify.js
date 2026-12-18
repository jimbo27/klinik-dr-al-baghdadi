(()=>{
const $=id=>document.getElementById(id);
const say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};
$('code').focus();
$('code').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,6)});
$('codeForm').addEventListener('submit',e=>{
  e.preventDefault();say('');
  const c=$('code').value.replace(/\D/g,'');
  if(c.length!==6)return say('Masukkan 6 digit.');
  const b=$('codeBtn');b.disabled=true;
  fetch('/api/admin/login-code',{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify({code:c})})
    .then(r=>r.json().catch(()=>({})))
    .then(j=>{if(j.error){say(j.error);b.disabled=false;$('code').select();return}say('Berjaya. Membuka admin…',true);location.replace('/admin')})
    .catch(()=>{say('Tiada sambungan. Cuba lagi.');b.disabled=false});
});
})();
