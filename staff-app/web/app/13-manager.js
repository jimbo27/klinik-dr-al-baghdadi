/* ---------- manager ---------- */
function pendList(){return S.all.filter(r=>{const s=status(r);return s==='pending'||s==='cancelreq'}).sort((a,b)=>(b.urgent?1:0)-(a.urgent?1:0)||(a.start||'').localeCompare(b.start||''))}
let PEND=[],HIST=[];
const mgrOnly=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">${x('Hanya pengurus klinik boleh buka ini.','Only the clinic manager can open this.')} <a class="lnk" href="/admin">${x('Log masuk admin','Log in to admin')}</a></p></div>`;
function vApprovals(){
  if(!S.admin)return mgrOnly(x('Kelulusan','Approvals'));
  PEND=pendList();
  HIST=S.all.filter(r=>r.decided_at&&r.status!=='pending').sort((a,b)=>b.decided_at-a.decided_at);
  const ents=teamEntries();
  const tabs=`<div class="seg m0 mt16 aptabs" role="group" aria-label="Approvals"><button data-act="aptab" data-v="wait" aria-pressed="${AP.tab==='wait'}">${x('Menunggu','Waiting')}${PEND.length?` <span class="mb">${PEND.length}</span>`:''}</button><button data-act="aptab" data-v="done" aria-pressed="${AP.tab==='done'}">${x('Sudah diputuskan','Decided')}</button></div>`;
  if(AP.tab==='done')return `<h1 class="h1">${x('Kelulusan','Approvals')}</h1><p class="sub">${PEND.length?PEND.length+x(' menunggu',' waiting for you'):x('Tiada yang menunggu','Nothing waiting')}</p>${tabs}${apDecided()}`;
  return `<h1 class="h1">${x('Kelulusan','Approvals')}</h1><p class="sub">${PEND.length?PEND.length+x(' menunggu',' waiting for you'):x('Tiada yang menunggu','Nothing waiting')}</p>${tabs}${apFlow()}<div class="mt16">
${PEND.map((r,i)=>{
    const s=status(r),u=usage(reqsOf(r.staff_id)),k=T[r.type].from||r.type,a=avail(r.staff_id,u,r.type),n=countDays(r);
    const also=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&live(e.st)&&datesOf(r).some(d=>covers(e,d))).map(e=>first(nm(e.staff_id))))];
    const ds=S.adocs.filter(d=>d.req_id===r.id);
    return `<div class="card ap"><div class="sh m0"><h2 class="ttl h18">${esc(nm(r.staff_id))}</h2><span class="st ${s}">${s==='cancelreq'?x('Minta batal','Wants to cancel'):r.urgent?x('Segera','Urgent'):x('Menunggu','Pending')}</span></div>
<p class="ttl n mt8">${chip(r.type)}${esc(tn(r.type))}</p>
<div class="chk s"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${r.type==='annual'&&datesOf(r).some(peakOf)?`<dt>Peak period</dt><dd class="warn">${esc([...new Set(datesOf(r).map(peakOf).filter(Boolean).map(p=>p.name))].join(', '))}</dd>`:''}</dl></div>
${s==='pending'?apBalance(r):''}${apCover(r,ents)}
${ds.length?`<div class="files">${ds.map(docRow).join('')}</div>`:''}
<div class="act"><input class="fi" id="note${i}" placeholder="${x('Nota kepada ','Note to ')}${esc(first(nm(r.staff_id)))} (${x('pilihan','optional')})" aria-label="${x('Nota','Note')}" maxlength="300">${s==='cancelreq'?`<button class="btn p" data-act="dec" data-i="${i}" data-v="cancel_ok">${x('Batalkan cuti','Cancel the leave')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="cancel_no">${x('Kekalkan','Keep it')}</button>`:`<button class="btn p" data-act="dec" data-i="${i}" data-v="approved">${x('Lulus','Approve')}</button><button class="btn" data-act="dec" data-i="${i}" data-v="rejected">${x('Tolak','Reject')}</button>`}</div></div>`;
  }).join('')||'<div class="card"><p class="empty">'+x('Permohonan baharu akan muncul di sini.','New requests appear here.')+'</p></div>'}</div>
${HIST.length?`<button class="lnk mt16" data-act="aptab" data-v="done">${x('Lihat keputusan terdahulu','See past decisions')} (${HIST.length})</button>`:''}`;
}
// past decisions: pick a person, grouped by month, a page at a time
let AP={tab:'wait',who:0,more:12};
function apDecided(){
  const ids=[...new Set(HIST.map(r=>r.staff_id))].sort((a,b)=>nm(a).localeCompare(nm(b)));
  const list=HIST.map((r,i)=>({r,i})).filter(v=>!AP.who||v.r.staff_id===AP.who).sort((a,b)=>(datesOf(b.r)[0]||'').localeCompare(datesOf(a.r)[0]||'')||b.r.decided_at-a.r.decided_at);
  const shown=list.slice(0,AP.more),cnt=k=>list.filter(v=>status(v.r)===k).length;
  let h=`<div class="chips2 mt12" role="group" aria-label="Staff"><button data-act="apwho" data-v="0" aria-pressed="${!AP.who}">${x('Semua','Everyone')} <b>${HIST.length}</b></button>${ids.map(id=>`<button data-act="apwho" data-v="${id}" aria-pressed="${AP.who===id}">${esc(tc(nm(id)))} <b>${HIST.filter(r=>r.staff_id===id).length}</b></button>`).join('')}</div>`;
  h+=`<div class="dsum"><span><b class="g">${cnt('approved')+cnt('cancelreq')}</b> ${x('diluluskan','approved')}</span><span><b class="r">${cnt('rejected')}</b> ${x('tidak diluluskan','not approved')}</span><span><b>${cnt('cancelled')}</b> ${x('dibatalkan','cancelled')}</span></div>`;
  let mo='';
  h+=shown.map(({r,i})=>{const s=status(r),m=(datesOf(r)[0]||'').slice(0,7),head=m!==mo?`<p class="mg2 dmo">${esc(new Date(+m.slice(0,4),+m.slice(5)-1,1).toLocaleDateString(LOC(),{month:'long',year:'numeric'}))}</p>`:'';mo=m;
    return `${head}<div class="rq dq">${chip(r.type)}<span class="t"><b>${AP.who?esc(rRange(r)):esc(tc(nm(r.staff_id)))}</b><span class="mu">${AP.who?esc(tn(r.type))+' · ':esc(rRange(r))+' · '}${esc(dl(countDays(r)))}${r.note?' · '+esc(r.note):''}</span></span><span class="st ${s}">${stl(s)}</span>${r.status==='approved'||r.status==='rejected'?`<button class="lnk dundo" data-act="undo" data-i="${i}">${x('Buat asal','Undo')}</button>`:''}</div>`}).join('')||`<div class="card"><p class="empty">${x('Belum ada keputusan.','No decisions yet.')}</p></div>`;
  if(list.length>shown.length)h+=`<div class="btns"><button class="btn" data-act="apmore">${x('Tunjuk lagi','Show more')} (${list.length-shown.length})</button></div>`;
  return h;
}
async function decide(r,act,note,btn){
  if(btn)btn.disabled=true;
  const v=await adm('decide',{id:r.id,action:act,note}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  if(v.error){flash(v.error);if(btn)btn.disabled=false;return}
  flash(act==='approved'?x('Diluluskan.','Approved.'):act==='rejected'?x('Ditolak.','Rejected.'):x('Disimpan.','Saved.'));
  await load();
}
const staffIds=()=>S.staff.filter(s=>s.active).map(s=>s.id);
function vStaff(){
  if(!S.admin)return mgrOnly(x('Cuti staff','Staff leave'));
  const ids=staffIds();
  return `<h1 class="h1">${x('Cuti staff','Staff leave')}</h1>
<p class="mu">${x('Semua staff dari sistem kehadiran ada di sini (kod dan PIN yang sama). Tambah atau buang staff di ','Everyone from attendance is here, with the same code and PIN. Add or remove staff in ')}<a class="lnk" href="#people">Staff & PINs</a>. ${x('Biarkan kosong untuk guna nilai asal (Akta Kerja 1955 ikut tempoh khidmat; cuti tahunan diprorata pada tahun mula kerja).','Leave a box empty to use the default (Employment Act 1955 by years of service; annual leave is prorated in the year someone joins).')}</p>
${ids.map(id=>{const p=S.profiles[id]||{join:'',ent:{},adj:{}},u=usage(reqsOf(id)),s=S.staff.find(v=>v.id===id);
  return `<div class="card"><h2 class="h18">${esc(nm(id))} <span class="mu">${esc(s.code)} · ${esc(s.role||'')}</span></h2><p class="mu">AL ${esc(nf(avail(id,u,'annual')))} ${x('baki','left')} · MC ${esc(nf(avail(id,u,'sick')))} ${x('baki','left')} · UL ${esc(nf(u.unpaid.used))}${phw(id).length?' · RL '+esc(nf(avail(id,u,'replace')))+' left (worked '+esc(phw(id).map(fd).join(', '))+')':''}${okd(p.join)?'':' · <span class="warn">'+x('tarikh mula belum ditetapkan','start date not set')+'</span>'}</p>
<div class="two"><div><label class="lbl" for="sj${id}">${x('Tarikh mula kerja','Start date')}</label><input class="fi" type="date" id="sj${id}" value="${esc(okd(p.join)?p.join:'')}"></div><div><label class="lbl" for="sg${id}">Gender</label><select class="fi" id="sg${id}"><option value="">Not set</option><option value="M" ${p.gender==='M'?'selected':''}>Male</option><option value="F" ${p.gender==='F'?'selected':''}>Female</option></select></div></div>
<label class="lbl" for="sm_${id}">Email for sign-in codes</label><input class="fi" type="email" id="sm_${id}" value="${esc(p.email||'')}" placeholder="Leave empty to log in with code and PIN only" autocomplete="off">
<div class="ents">${ENT.filter(t=>hasType(id,t.k)||t.k==='festive').map(t=>`<div><label class="lbl" for="se${id}_${t.k}">${esc(tn(t.k))}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="se${id}_${t.k}" value="${esc((p.ent||{})[t.k]??'')}" placeholder="${esc(nf(ent(id,t.k)??0))}"></div>`).join('')}<div><label class="lbl" for="sa${id}">${x('Pelarasan AL','AL adjustment')}</label><input class="fi" type="number" step="0.5" inputmode="decimal" id="sa${id}" value="${esc((p.adj||{}).annual??'')}" placeholder="0"></div></div>
<div class="btns mb0"><button class="btn p" data-act="ssave" data-id="${id}">${x('Simpan','Save')}</button><span class="mu" id="sm${id}" role="status"></span></div></div>`}).join('')||'<div class="card"><p class="empty">'+x('Tiada staff aktif.','No active staff.')+'</p></div>'}`;
}
async function sSave(id,btn){
  const e={};ENT.forEach(t=>{const el=$(`se${id}_${t.k}`),v=el?el.value:String((profOf(id).ent||{})[t.k]??'');if(v!=='')e[t.k]=Math.max(0,+v)});
  const av=$('sa'+id).value;btn.disabled=true;
  const v=await adm('staff',{staff_id:id,join:$('sj'+id).value,gender:$('sg'+id).value,email:$('sm_'+id).value.trim(),ent:e,adj:av!==''?{annual:+av}:{}}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  btn.disabled=false;
  if(v.error){$('sm'+id).textContent=v.error;return}
  await load(true);const m=$('sm'+id);if(m)m.textContent=x('Disimpan','Saved');
}
function vSettings(){
  if(!S.admin)return mgrOnly(x('Tetapan cuti','Leave settings'));
  const s=S.cfg;if(!PK)PK=[...(s.peaks||[])];if(!HOL)HOL=[...(s.holidays||[])].filter(h=>okd(h.date)).sort((a,b)=>a.date.localeCompare(b.date));if(!CPL)CPL=[...(s.cp||[])].filter(c=>okd(c.date)).sort((a,b)=>a.date.localeCompare(b.date));
  const DW=LANG==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  return `<h1 class="h1">${x('Tetapan cuti','Leave settings')}</h1>
<div class="card mt16"><label class="lbl f" for="s_ap">${x('Nama pelulus (dilihat staff)','Approver shown to staff')}</label><input class="fi" id="s_ap" maxlength="80" value="${esc(s.approver||'')}" placeholder="${x('cth. Hafiz (Pengurus klinik)','e.g. Hafiz (Clinic manager)')}">
<p class="lbl">${x('Hari bekerja','Working days')}</p><div class="wdays">${[1,2,3,4,5,6,0].map(d=>`<label class="cb"><input type="checkbox" id="wd${d}" ${(s.workdays||[]).includes(d)?'checked':''}>${DW[d]}</label>`).join('')}</div>
<p class="lbl">${x('Kelayakan asal (hari setahun)','Default entitlements (days a year)')}</p><div class="ents">${ENT.filter(t=>t.k!=='festive').map(t=>`<div><label class="lbl" for="df_${t.k}">${esc(tn(t.k))}</label><input class="fi" type="number" min="0" step="0.5" inputmode="decimal" id="df_${t.k}" value="${esc((s.defaults||{})[t.k]??'')}" placeholder="${t.k==='annual'||t.k==='sick'?x('Ikut khidmat','By service'):esc(t.d)}"></div>`).join('')}</div>
<label class="lbl" for="s_nt">Notice needed for annual leave (days)</label><input class="fi" type="number" min="0" max="60" id="s_nt" value="${esc(s.notice||0)}"><p class="mu">0 means no minimum. Emergency and urgent leave aren't affected.</p>
<div class="btns mb0"><button class="btn p" data-act="setsave">${x('Simpan tetapan','Save settings')}</button><span class="mu" id="s_msg" role="status"></span></div></div>
<div class="card"><h2 class="h18">Peak periods</h2><p class="mu">Staff are told that annual leave on these dates needs your written approval first. Press Save settings after changes.</p>
<div class="two"><div><label class="lbl" for="pk_s">From</label><input class="fi" type="date" id="pk_s"></div><div><label class="lbl" for="pk_e">To</label><input class="fi" type="date" id="pk_e"></div></div>
<label class="lbl" for="pk_n">Name</label><input class="fi" id="pk_n" maxlength="60" placeholder="e.g. Ramadan rush, school holidays">
<div class="btns"><button class="btn" data-act="padd">Add peak period</button></div>
${PK.map((p,i)=>`<div class="hol"><b>${esc(p.name)}</b><span>${esc(fd(p.start))} – ${esc(fd(p.end))} <button class="lnk" data-act="pdel" data-i="${i}">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class="empty">None yet.</p>'}</div>
<div class="card"><h2 class="h18">${x('Cuti umum','Public holidays')}</h2><p class="mu">${x('Tidak dikira sebagai cuti. Tekan Simpan tetapan selepas ubah.','Not counted as leave. Press Save settings after changes.')}</p>
<div class="two"><div><label class="lbl" for="h_d">${x('Tarikh','Date')}</label><input class="fi" type="date" id="h_d"></div><div><label class="lbl" for="h_n">${x('Nama','Name')}</label><input class="fi" id="h_n" maxlength="60" placeholder="${x('cth. Hari Raya Aidilfitri','e.g. Hari Raya Aidilfitri')}"></div></div>
<div class="btns"><button class="btn" data-act="hadd">${x('Tambah cuti umum','Add holiday')}</button></div>
${HOL.map((h,i)=>`<div class="hol"><b>${esc(h.name)}</b><span>${esc(fdw(h.date))} <button class="lnk" data-act="hdel" data-i="${i}">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class="empty">'+x('Belum ada.','None yet.')+'</p>'}</div>
<div class="card" id="cpcard"><h2 class="h18">Cuti peristiwa announced</h2><p class="mu">When the government announces a cuti peristiwa, add it here. Each one gives every staff member <b>1 day of cuti peristiwa (CP)</b> for that year, if they had started by that date. If the clinic also closes that day, add it to Public holidays too. Press Save settings after changes.</p>
<div class="two"><div><label class="lbl" for="cp_d">Date announced for</label><input class="fi" type="date" id="cp_d"></div><div><label class="lbl" for="cp_n">Name</label><input class="fi" id="cp_n" maxlength="80" placeholder="e.g. Extra Hari Raya holiday"></div></div>
<div class="btns"><button class="btn" data-act="cpadd">Add cuti peristiwa</button></div>
${CPL.map((c,i)=>`<div class="hol"><b>${esc(c.name)}</b><span>${esc(fdw(c.date))} <button class="lnk" data-act="cpdel" data-i="${i}">${x('Buang','Remove')}</button></span></div>`).join('')||'<p class="empty">None yet. Staff have 0 CP days until one is added.</p>'}
<div class="btns mb0"><button class="btn p" data-act="setsave">Save settings</button></div></div>`;
}
async function setSave(){
  const defs={};ENT.filter(t=>t.k!=='festive').forEach(t=>{const v=$('df_'+t.k).value;if(v!=='')defs[t.k]=Math.max(0,+v)});
  $('s_msg').textContent=x('Menyimpan…','Saving…');
  const v=await adm('cfg',{approver:$('s_ap').value.trim(),workdays:[0,1,2,3,4,5,6].filter(d=>$('wd'+d).checked),holidays:HOL||[],defaults:defs,notice:+($('s_nt').value||0),peaks:PK||[],cp:CPL||[]}).catch(()=>({error:x('Tidak dapat disimpan.',"Couldn't save.")}));
  if(v.error){$('s_msg').textContent=v.error;return}
  HOL=null;PK=null;CPL=null;await load(true);const m=$('s_msg');if(m)m.textContent=x('Disimpan.','Saved.');
}

