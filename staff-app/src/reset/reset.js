(()=>{
const $=id=>document.getElementById(id);
const say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};
const post=(p,b)=>fetch('/api/admin/'+p,{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.json().catch(()=>({})).then(j=>Object.assign(j,{_status:r.status})));
addEventListener('hashchange',()=>{if(/[#&]t=/.test(location.hash))location.reload()});
const tok=(location.hash.match(/[#&]t=([a-f0-9]{48})/)||[])[1];
if(tok){
  history.replaceState(null,'',location.pathname);
  $('title').textContent='Tetapkan kata laluan baharu';$('ask').hidden=true;$('setForm').hidden=false;$('pw').focus();
}
$('sendBtn').addEventListener('click',()=>{
  const b=$('sendBtn');b.disabled=true;say('');
  post('reset-request').then(j=>{
    if(j.error){say(j.error);b.disabled=false;return}
    say('Jika emel klinik berdaftar, pautan reset telah dihantar. Semak peti masuk (dan folder Spam) dalam beberapa minit.',true);
    b.textContent='Pautan dihantar';
  }).catch(()=>{say('Tiada sambungan. Cuba lagi.');b.disabled=false});
});
$('setForm').addEventListener('submit',e=>{
  e.preventDefault();say('');
  const p=$('pw').value;
  if(p.length<10)return say('Kata laluan mesti sekurang-kurangnya 10 aksara.');
  if(p!==$('pw2').value)return say('Kata laluan tidak sama.');
  const b=$('setBtn');b.disabled=true;
  post('reset',{token:tok,password:p}).then(j=>{
    if(j.error){say(j.error);b.disabled=false;return}
    $('pw').value=$('pw2').value='';
    say('Kata laluan admin ditukar. Membuka halaman admin…',true);
    setTimeout(()=>location.href='/admin',1200);
  }).catch(()=>{say('Tiada sambungan. Cuba lagi.');b.disabled=false});
});
})();
