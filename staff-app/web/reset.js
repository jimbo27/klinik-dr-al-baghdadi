(()=>{
const $=id=>document.getElementById(id);
const say=(t,ok)=>{const m=$('msg');m.textContent=t||'';m.className='msg '+(ok?'ok':'err');m.hidden=!t};
const post=(p,b)=>fetch('/api/admin/'+p,{method:'POST',credentials:'same-origin',headers:{'X-Req':'1','Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.json().catch(()=>({})).then(j=>Object.assign(j,{_status:r.status})));
addEventListener('hashchange',()=>{if(/[#&]t=/.test(location.hash))location.reload()});
const tok=(location.hash.match(/[#&]t=([a-f0-9]{48})/)||[])[1];
if(tok){
  history.replaceState(null,'',location.pathname);
  $('title').textContent='Set a new password';$('ask').hidden=true;$('setForm').hidden=false;$('pw').focus();
}
$('sendBtn').addEventListener('click',()=>{
  const b=$('sendBtn');b.disabled=true;say('');
  post('reset-request').then(j=>{
    if(j.error){say(j.error);b.disabled=false;return}
    say('If the clinic email is registered, a reset link has been sent. Check the inbox (and Spam folder) in a few minutes.',true);
    b.textContent='Link sent';
  }).catch(()=>{say('No connection. Try again.');b.disabled=false});
});
$('setForm').addEventListener('submit',e=>{
  e.preventDefault();say('');
  const p=$('pw').value;
  if(p.length<10)return say('The password must be at least 10 characters.');
  if(p!==$('pw2').value)return say('The passwords do not match.');
  const b=$('setBtn');b.disabled=true;
  post('reset',{token:tok,password:p}).then(j=>{
    if(j.error){say(j.error);b.disabled=false;return}
    $('pw').value=$('pw2').value='';
    say('Admin password changed. Opening admin…',true);
    setTimeout(()=>location.href='/admin',1200);
  }).catch(()=>{say('No connection. Try again.');b.disabled=false});
});
})();
