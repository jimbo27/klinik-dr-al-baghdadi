/* ---------- staff & PINs (manager) ---------- */
let PP={rows:null,edit:null};
async function loadPeople(){const r=await call('/api/admin/staff').catch(()=>null);PP.rows=r&&r.rows||[];if(S.view==='people')draw(1)}
function vPeople(){
  if(!S.admin)return mgrOnly('Staff & PINs');
  if(!PP.rows){loadPeople();return `<h1 class="h1">Staff & PINs</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  return `<h1 class="h1">Staff & PINs</h1><p class="sub">Staff log in with their code and PIN. Leave entitlements, gender and sign-in email are under <a class="lnk" href="#staff">Staff leave</a>.</p>
<div class="btns"><button class="btn p" data-act="pnew">${ic('plus',18)}Add staff member</button></div>
${PP.rows.map(r=>`<div class="card pp${r.active?'':' off'}"><div class="sh m0"><h2 class="h18">${esc(tc(r.name))} <span class="mu">${esc(r.code)}</span></h2><span class="st ${r.active?'approved':'cancelled'}">${r.active?'Active':'Inactive'}</span></div>
<p class="mu">${esc(r.role||'No role set')} · shift starts ${esc(r.shift_start)} · ${r.has_device?'phone registered':'no phone registered yet'}</p>
<div class="pa2"><button class="btn" data-act="pedit" data-id="${r.id}">Edit</button><button class="btn" data-act="ppin" data-id="${r.id}">Reset PIN</button>${r.has_device?`<button class="btn" data-act="pdev" data-id="${r.id}">Reset phone</button>`:''}<button class="btn" data-act="pout" data-id="${r.id}">Log out all devices</button></div></div>`).join('')}`;
}
function peopleForm(id){
  const r=id?PP.rows.find(v=>v.id===id):null;PP.edit=id;
  openSheet(`<div class="sh"><h2>${r?'Edit '+esc(r.code):'Add staff member'}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<label class="lbl f" for="pfN">Full name</label><input class="fi" id="pfN" maxlength="60" value="${esc(r?r.name:'')}">
<div class="two"><div><label class="lbl" for="pfR">Position</label><input class="fi" id="pfR" maxlength="40" value="${esc(r?r.role:'')}" placeholder="e.g. Clinic assistant"></div><div><label class="lbl" for="pfS">Shift starts</label><input class="fi" type="time" id="pfS" value="${esc(r?r.shift_start:'10:00')}"></div></div>
${r?`<label class="cb mt12"><input type="checkbox" id="pfA" ${r.active?'checked':''}> Active (untick when someone leaves; they can no longer log in)</label>`:`<div class="two"><div><label class="lbl" for="pfC">Staff code</label><input class="fi" id="pfC" maxlength="12" placeholder="Leave empty for next number"></div><div><label class="lbl" for="pfP">First PIN (4–8 digits)</label><input class="fi" id="pfP" inputmode="numeric" maxlength="8" autocomplete="off"></div></div>`}
<p class="msg" id="pfM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="psave">Save</button></div>`);
}
async function peopleSave(b){
  const id=PP.edit,body={name:$('pfN').value.trim(),role:$('pfR').value.trim(),shift_start:$('pfS').value};
  if(id)body.active=$('pfA').checked;else{body.code=$('pfC').value.trim();body.pin=$('pfP').value.trim()}
  b.disabled=true;const v=await call(id?'/api/admin/staff/'+id:'/api/admin/staff',body).catch(()=>({error:'No connection.'}));b.disabled=false;
  if(v.error){$('pfM').textContent=v.error;return}closeSheet();flash(id?'Saved.':'Added '+(v.code||'')+'. Give them their code and PIN.');PP.rows=null;loadPeople();load(true);
}
function pinForm(id){const r=PP.rows.find(v=>v.id===id);openSheet(`<div class="sh"><h2>Reset PIN</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">${esc(tc(r.name))} (${esc(r.code)}) will be logged out everywhere and must use the new PIN.</p><label class="lbl f" for="npN">New PIN (4–8 digits)</label><input class="fi" id="npN" inputmode="numeric" maxlength="8" autocomplete="off"><p class="msg" id="npM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="ppinsave" data-id="${id}">Save new PIN</button></div>`)}
async function pinSave(id,b){b.disabled=true;const v=await call('/api/admin/staff/'+id+'/pin',{pin:$('npN').value.trim()}).catch(()=>({error:'No connection.'}));b.disabled=false;if(v.error){$('npM').textContent=v.error;return}closeSheet();flash('PIN changed. Tell them the new PIN in person.')}

