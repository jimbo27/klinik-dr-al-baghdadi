/* ---------- clinic cash ---------- */
// Front desk records money paid out of the clinic's cash; the manager sees the cash book.
let CASH={d:null,busy:false,file:null},CB={month:TODAY.slice(0,7),d:null,busy:false};
const CATS=[['medicine',['Ubat','Medicine']],['supplies',['Barang klinik','Clinic supplies']],['food',['Makanan & minuman','Food & drinks']],['utilities',['Bil & utiliti','Bills & utilities']],['repairs',['Pembaikan','Repairs']],['transport',['Pengangkutan & penghantaran','Transport & delivery']],['other',['Lain-lain','Other']]];
const catName=k=>{const c=CATS.find(v=>v[0]===k);return c?x(c[1][0],c[1][1]):x('Lain-lain','Other')};
const RMf=sen=>'RM '+(Math.abs(sen)/100).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const canCash=()=>!!(S.me&&S.att&&S.att.cash);
async function loadCash(){if(CASH.busy)return;CASH.busy=true;const r=await call('/api/cash').catch(()=>({error:x('Tiada sambungan.','No connection.')}));CASH.busy=false;CASH.d=r;if(S.view==='cash')draw(1)}
function cashRow(r,mgr){
  const out=r.kind==='out',vd=r.status!=='ok';
  return `<button class="cxr${vd?' vd':''}" data-act="${mgr?'cbopen':'cxopen'}" data-id="${esc(r.id)}"><span class="cxi ${out?'o':'i'}">${ic(out?'pay':'plus',18)}</span><span class="t"><b>${esc(!out&&r.item==='Cash added to the drawer'?x('Tunai dimasukkan ke laci','Cash added to the drawer'):r.item)}</b><span class="mu">${out?esc(catName(r.category)):r.staff_id?x('Tunai diterima','Cash received'):x('Tunai dimasukkan','Cash added')}${r.vendor?' · '+esc(r.vendor):''}${mgr?' · '+esc(r.staff_id?first(tc(nm(r.staff_id))):out?r.by:'Manager'):''}${vd?' · '+x('Dibatalkan','Cancelled'):''}</span></span><span class="cxa"><b class="${out?'':'g'}">${out?'−':'+'}${esc(RMf(r.sen))}</b><small>${r.receipt?ic('clip',14)+x('Resit','Receipt'):out?`<em>${x('Tiada resit','No receipt')}</em>`:''}${mgr&&r.checked?' · '+ic('chk',14):''}</small></span></button>`;
}
const byDayGroups=rows=>{let d='',h='';for(const r of rows){if(r.day!==d){if(d)h+='</div>';d=r.day;h+=`<p class="mg2 dmo">${esc(fdw(d))}</p><div class="card cxl">`}h+=r.__h}return h+(d?'</div>':'')};
function vCash(){
  if(!S.me)return needStaff(x('Tunai klinik','Clinic cash'));
  if(!CASH.d){loadCash();return `<h1 class="h1">${x('Tunai klinik','Clinic cash')}</h1><div class="card mt16"><p class="empty">${x('Memuatkan…','Loading…')}</p></div>`}
  if(CASH.d.error)return `<h1 class="h1">${x('Tunai klinik','Clinic cash')}</h1><div class="card mt16"><p class="empty">${esc(CASH.d.error)}</p></div>`;
  const d=CASH.d;
  return `<h1 class="h1">${x('Tunai klinik','Clinic cash')}</h1><p class="sub">${x('Rekod setiap kali anda bayar dengan duit tunai klinik, dan bila anda terima tunai ke dalam laci.','Record every time you pay with the clinic’s cash, and when you receive cash into the drawer.')}</p>
<div class="card cxbal"><span class="mu">${x('Sepatutnya ada dalam laci','Should be in the drawer')}</span><b class="${d.balance<0?'warn':''}">${d.balance<0?'−':''}${esc(RMf(d.balance))}</b><div class="btns mb0 cxbtns"><button class="btn p" data-act="cxnew">${ic('pay',18)}${x('Rekod bayaran','Record a payment')}</button><button class="btn" data-act="cxin">${ic('plus',18)}${x('Terima tunai','Cash received')}</button></div></div>
${byDayGroups(d.rows.map(r=>({...r,__h:cashRow(r)})))||`<div class="card"><p class="empty">${x('Belum ada rekod. Tekan Rekod bayaran bila anda guna duit tunai klinik.','Nothing recorded yet. Tap Record a payment when you use the clinic’s cash.')}</p></div>`}
<p class="hint2">${x('Menunjukkan 45 hari terakhir. Anda boleh batalkan rekod sendiri dalam masa 24 jam.','Showing the last 45 days. You can cancel your own entry within 24 hours.')}</p>`;
}
function cashForm(){
  CASH.file=null;
  openSheet(`<div class="sh"><h2>${x('Rekod bayaran','Record a payment')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<label class="lbl f" for="cxA">${x('Jumlah dibayar','Amount paid')}</label><div class="rmin"><span>RM</span><input class="fi" id="cxA" inputmode="decimal" placeholder="0.00" autocomplete="off"></div>
<label class="lbl" for="cxI">${x('Untuk apa','What for')}</label><input class="fi" id="cxI" maxlength="120" placeholder="${x('cth. Panadol 2 kotak','e.g. Panadol, 2 boxes')}">
<p class="lbl">${x('Kategori','Category')}</p><div class="cxcats" role="group">${CATS.map(([k,n],i)=>`<button type="button" data-act="cxcat" data-v="${k}" aria-pressed="${i===0}">${esc(x(n[0],n[1]))}</button>`).join('')}</div>
<div class="two"><div><label class="lbl" for="cxV">${x('Kedai / pembekal','Shop / supplier')}</label><input class="fi" id="cxV" maxlength="80" placeholder="${x('pilihan','optional')}"></div><div><label class="lbl" for="cxD">${x('Tarikh','Date')}</label><input class="fi" type="date" id="cxD" value="${esc(WDAY())}" max="${esc(WDAY())}"></div></div>
<p class="lbl">${x('Resit','Receipt')}</p><label class="up" id="cxR">${ic('clip',18)}<span>${x('Ambil gambar resit','Take a photo of the receipt')}</span><input type="file" accept="image/*,application/pdf" data-cxfile="1"></label>
<label class="lbl" for="cxN">${x('Nota','Note')}</label><input class="fi" id="cxN" maxlength="300" placeholder="${x('pilihan','optional')}">
<p class="msg" id="cxM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="cxsave">${x('Simpan','Save')}</button></div>`);
  setTimeout(()=>{const a=$('cxA');if(a)a.focus()},60);
}
async function cashSave(b){
  const m=$('cxM'),cat=(document.querySelector('.cxcats [aria-pressed=true]')||{}).dataset;
  const body={amount:$('cxA').value,item:$('cxI').value,vendor:$('cxV').value,day:$('cxD').value,note:$('cxN').value,category:cat?cat.v:'other'};
  if(!(+String(body.amount).replace(/[^0-9.]/g,'')>0))return m.textContent=x('Masukkan jumlah, cth. 45.90.','Enter the amount, e.g. 45.90.');
  if(body.item.trim().length<2)return m.textContent=x('Nyatakan untuk apa.','Say what it was for.');
  b.disabled=true;m.textContent=x('Menyimpan…','Saving…');
  try{if(CASH.file)body.receipt=await prepFile(CASH.file)}catch(e){b.disabled=false;return m.textContent=e.message}
  const r=await call('/api/cash/add',body).catch(()=>({error:x('Tiada sambungan. Cuba lagi.','No connection. Try again.')}));
  b.disabled=false;if(r.error)return m.textContent=r.error;
  closeSheet();flash(x('Disimpan.','Saved.'));buzz(30);CASH.d=null;loadCash();
}
// cash received into the drawer (a float handed over, change from the bank): the manager is told and checks it
function cashInForm(){
  openSheet(`<div class="sh"><h2>${x('Terima tunai','Cash received')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<p class="mu">${x('Rekod duit tunai yang anda masukkan ke dalam laci klinik. Pengurus akan semak.','Record cash you put into the clinic drawer. The clinic manager will check it.')}</p>
<label class="lbl f" for="ciA">${x('Jumlah diterima','Amount received')}</label><div class="rmin"><span>RM</span><input class="fi" id="ciA" inputmode="decimal" placeholder="0.00" autocomplete="off"></div>
<label class="lbl" for="ciI">${x('Dari mana','Where it came from')}</label><input class="fi" id="ciI" maxlength="120" placeholder="${x('cth. Duit float dari Dr Hafiz','e.g. Float from Dr Hafiz')}">
<label class="lbl" for="ciD">${x('Tarikh','Date')}</label><input class="fi" type="date" id="ciD" value="${esc(WDAY())}" max="${esc(WDAY())}">
<label class="lbl" for="ciN">${x('Nota','Note')}</label><input class="fi" id="ciN" maxlength="300" placeholder="${x('pilihan','optional')}">
<p class="msg" id="ciM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="cxinsave">${x('Simpan','Save')}</button></div>`);
  setTimeout(()=>{const a=$('ciA');if(a)a.focus()},60);
}
async function cashInSave(b){
  const m=$('ciM'),body={amount:$('ciA').value,item:$('ciI').value,day:$('ciD').value,note:$('ciN').value};
  if(!(+String(body.amount).replace(/[^0-9.]/g,'')>0))return m.textContent=x('Masukkan jumlah, cth. 200.','Enter the amount, e.g. 200.');
  if(body.item.trim().length<2)return m.textContent=x('Nyatakan dari mana tunai ini.','Say where the cash came from.');
  b.disabled=true;const r=await call('/api/cash/in',body);b.disabled=false;
  if(r.error)return m.textContent=r.error;
  closeSheet();flash(x('Disimpan. Pengurus akan semak.','Saved. The clinic manager will check it.'));buzz(30);CASH.d=null;loadCash();
}
function cashOpen(id,mgr){
  const rows=mgr?(CB.d&&CB.d.rows||[]):(CASH.d&&CASH.d.rows||[]),r=rows.find(v=>v.id===id);if(!r)return;
  const mine=!mgr&&r.staff_id===S.me&&r.status==='ok'&&Date.now()-r.created_at<864e5&&!r.checked;
  const src=(mgr?'/api/admin/cash/receipt/':'/api/cash/receipt/')+r.id;
  openSheet(`<div class="sh"><h2>${esc(r.item)}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<div class="chk"><dl><dt>${x('Jumlah','Amount')}</dt><dd><b>${r.kind==='out'?'−':'+'}${esc(RMf(r.sen))}</b></dd><dt>${x('Tarikh','Date')}</dt><dd>${esc(fdw(r.day))}</dd>${r.kind==='out'?`<dt>${x('Kategori','Category')}</dt><dd>${esc(catName(r.category))}</dd>`:''}${r.vendor?`<dt>${x('Kedai','Shop')}</dt><dd>${esc(r.vendor)}</dd>`:''}<dt>${x('Direkod oleh','Recorded by')}</dt><dd>${r.staff_id?esc(tc(nm(r.staff_id))):r.kind==='in'?x('Pengurus','Manager'):esc(r.by)} · ${esc(fts(r.created_at))}</dd>${r.note?`<dt>${x('Nota','Note')}</dt><dd>${esc(r.note)}</dd>`:''}${r.status!=='ok'?`<dt>${x('Status','Status')}</dt><dd class="warn">${x('Dibatalkan','Cancelled')}${r.void_note?': '+esc(r.void_note):''}</dd>`:mgr?`<dt>Status</dt><dd>${r.checked?'Checked':'Not checked yet'}</dd>`:''}</dl></div>
${r.receipt?`<a class="rcp" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${x('Resit','Receipt')}" loading="lazy"><span>${x('Buka resit','Open receipt')}</span></a>`:r.kind==='out'?`<p class="note">${ic('info',18)}<span>${x('Tiada resit dilampirkan.','No receipt attached.')}</span></p>`:''}
<p class="msg" id="cxM2" role="status"></p>
<div class="btns mb0">${mgr&&r.status==='ok'&&(r.kind==='out'||r.staff_id)?`<button class="btn ${r.checked?'':'p'}" data-act="cbcheck" data-id="${esc(r.id)}" data-v="${r.checked?'uncheck':'check'}">${r.checked?'Mark as not checked':'Mark as checked'}</button>`:''}${mgr&&r.status==='ok'?`<button class="btn" data-act="cbvoid" data-id="${esc(r.id)}">Cancel this entry</button>`:''}${mine?`<button class="btn" data-act="cxcancel" data-id="${esc(r.id)}">${x('Batalkan rekod ini','Cancel this entry')}</button>`:''}</div>`);
}
/* manager: the cash book */
async function loadCB(){if(CB.busy)return;CB.busy=true;const r=await call('/api/admin/cash?month='+CB.month).catch(()=>({error:'No connection.'}));CB.busy=false;CB.d=r;if(S.view==='cashbook')draw(1)}
function vCashbook(){
  if(!S.admin)return mgrOnly('Clinic cash');
  if(!CB.d||CB.d.month!==CB.month&&!CB.d.error){loadCB();return `<h1 class="h1">Clinic cash</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  if(CB.d.error)return `<h1 class="h1">Clinic cash</h1><div class="card mt16"><p class="empty">${esc(CB.d.error)}</p></div>`;
  const d=CB.d,ok=d.rows.filter(r=>r.status==='ok'),outS=ok.filter(r=>r.kind==='out').reduce((a,r)=>a+r.sen,0),inS=ok.filter(r=>r.kind==='in').reduce((a,r)=>a+r.sen,0);
  const cat={};ok.filter(r=>r.kind==='out').forEach(r=>cat[r.category]=(cat[r.category]||0)+r.sen);
  const top=Math.max(1,...Object.values(cat)),unchecked=ok.filter(r=>(r.kind==='out'||r.staff_id)&&!r.checked).length,norc=ok.filter(r=>r.kind==='out'&&!r.receipt).length;
  const who=S.staff.filter(s=>s.active);
  return `<h1 class="h1">Clinic cash</h1><p class="sub">Money paid out of the clinic’s cash and cash received into the drawer, recorded by the front desk. Check each staff entry.</p>
<div class="card cxbal"><span class="mu">Should be in the drawer now</span><b class="${d.balance<0?'warn':''}">${d.balance<0?'−':''}${esc(RMf(d.balance))}</b><div class="btns mb0"><button class="btn p" data-act="cbtop">${ic('plus',18)}Add cash to the drawer</button></div></div>
<div class="sec"><h2 class="h2">${esc(new Date(+CB.month.slice(0,4),+CB.month.slice(5)-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'}))}</h2><input class="fi mon" type="month" id="cbM" value="${esc(CB.month)}" aria-label="Month"></div>
<div class="card"><div class="cxsum"><span><small>Start of month</small><b>${esc(RMf(d.opening))}</b></span><span><small>Paid out</small><b class="r">−${esc(RMf(outS))}</b></span><span><small>Cash added</small><b class="g">+${esc(RMf(inS))}</b></span><span><small>End of month</small><b>${esc(RMf(d.opening-outS+inS))}</b></span></div>
${Object.keys(cat).length?`<div class="mlist">${CATS.filter(([k])=>cat[k]).map(([k,n])=>`<div class="mrow"><span class="mn">${esc(n[1])}</span>${lvBar([{v:cat[k],c:'u',l:'RM'}],top)}<span class="mv"><b>${esc(RMf(cat[k]).replace('RM ',''))}</b></span></div>`).join('')}</div>`:''}
${unchecked||norc?`<p class="note mt12">${ic('info',18)}<span>${unchecked?`<b>${unchecked}</b> not checked yet`:''}${unchecked&&norc?' · ':''}${norc?`<b>${norc}</b> without a receipt`:''}</span></p>`:''}
<div class="btns mb0"><button class="btn" data-act="cbxlsx">${ic('dl',18)}Download Excel</button></div></div>
${byDayGroups(d.rows.map(r=>({...r,__h:cashRow(r,1)})))||'<div class="card"><p class="empty">Nothing recorded this month.</p></div>'}
<h2 class="h2">Who can record</h2><div class="card"><p class="mu">Staff ticked here see Clinic cash in their menu. Usually the front desk.</p>${who.map(s=>`<label class="cb"><input type="checkbox" data-cbstaff="${s.id}" ${d.staff_ids.includes(s.id)?'checked':''}>${esc(tc(s.name))} <span class="mu">${esc(s.role||'')}</span></label>`).join('')}</div>`;
}
function cashTopup(){
  openSheet(`<div class="sh"><h2>Add cash to the drawer</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div><p class="mu">Record money you put into the clinic’s cash, so the balance stays right.</p>
<label class="lbl f" for="ctA">Amount</label><div class="rmin"><span>RM</span><input class="fi" id="ctA" inputmode="decimal" placeholder="0.00"></div>
<div class="two"><div><label class="lbl" for="ctD">Date</label><input class="fi" type="date" id="ctD" value="${esc(WDAY())}" max="${esc(WDAY())}"></div><div><label class="lbl" for="ctN">Note</label><input class="fi" id="ctN" maxlength="300" placeholder="optional"></div></div>
<p class="msg" id="ctM" role="status"></p><div class="btns mb0"><button class="btn p" data-act="cbtopsave">Save</button></div>`);
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act^=cx],[data-act^=cb]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  if(a==='cxnew')cashForm();
  else if(a==='cxin')cashInForm();
  else if(a==='cxinsave')cashInSave(b);
  else if(a==='cxcat'){b.parentNode.querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',v===b))}
  else if(a==='cxsave')cashSave(b);
  else if(a==='cxopen')cashOpen(id,0);
  else if(a==='cbopen')cashOpen(id,1);
  else if(a==='cxcancel'){b.disabled=true;const r=await call('/api/cash/cancel',{id});b.disabled=false;if(r.error)return $('cxM2').textContent=r.error;closeSheet();flash(x('Dibatalkan.','Cancelled.'));CASH.d=null;loadCash()}
  else if(a==='cbcheck'||a==='cbvoid'){b.disabled=true;const r=await call('/api/admin/cash/'+(a==='cbvoid'?'void':b.dataset.v),{id});b.disabled=false;if(r.error)return $('cxM2').textContent=r.error;closeSheet();flash(a==='cbvoid'?'Entry cancelled.':'Saved.');CB.d=null;loadCB()}
  else if(a==='cbtop')cashTopup();
  else if(a==='cbtopsave'){b.disabled=true;const r=await call('/api/admin/cash/topup',{amount:$('ctA').value,day:$('ctD').value,note:$('ctN').value});b.disabled=false;if(r.error)return $('ctM').textContent=r.error;closeSheet();flash('Cash added.');CB.d=null;loadCB()}
  else if(a==='cbxlsx'){const l=document.createElement('a');l.href='/api/admin/cash/export.xlsx?month='+encodeURIComponent(CB.month);document.body.appendChild(l);l.click();l.remove()}
});
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.cxfile&&t.files.length){CASH.file=t.files[0];const s=$('cxR');if(s)s.querySelector('span').textContent=x('Resit dipilih: ','Receipt added: ')+t.files[0].name;s.classList.add('on')}
  else if(t.id==='cbM'&&/^\d{4}-\d{2}$/.test(t.value)){CB.month=t.value;CB.d=null;draw(1)}
  else if(t.dataset&&t.dataset.cbstaff){const ids=[...document.querySelectorAll('[data-cbstaff]')].filter(v=>v.checked).map(v=>+v.dataset.cbstaff);const r=await call('/api/admin/cash/staff',{ids});flash(r.error||'Saved.');if(!r.error&&CB.d)CB.d.staff_ids=ids}
});
