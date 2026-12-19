/* ---------- requests ---------- */
function myList(){
  let l=S.myReq.map(r=>({r,s:status(r)}));
  if(F.types.length)l=l.filter(v=>F.types.includes(v.r.type));
  if(F.sts.length)l=l.filter(v=>F.sts.includes(v.s));
  if(F.year)l=l.filter(v=>datesOf(v.r).some(d=>d.startsWith(F.year)));
  const k=v=>datesOf(v.r)[0]||'';
  l.sort(F.sort==='old'?(a,b)=>k(a).localeCompare(k(b)):F.sort==='sent'?(a,b)=>b.r.created_at-a.r.created_at:(a,b)=>k(b).localeCompare(k(a)));
  return l;
}
const needStaff=t=>`<h1 class="h1">${t}</h1><div class="card mt16"><p class="empty">${x('Log masuk dengan kod staff dan PIN untuk lihat ini.','Log in with your staff code and PIN to see this.')} <button class="lnk" data-act="showlogin">${x('Log masuk staff','Staff log in')}</button></p></div>`;
function vRequests(){
  if(!S.me)return needStaff(x('Permohonan saya','My requests'));
  const l=myList(),nF=F.types.length+F.sts.length+(F.year?1:0)+(F.sort!=='new'?1:0);
  return `<h1 class="h1">${x('Permohonan saya','My requests')}</h1><p class="sub">${x('Permohonan cuti ','Leave requests in ')}${YEAR}: ${S.myReq.filter(r=>datesOf(r).some(d=>d.startsWith(String(YEAR)))).length}</p>
<div class="btns"><button class="btn" data-act="filter">${ic('flt',18)}${x('Tapis','Filter')}${nF?` (${nF})`:''}</button><a class="btn p" href="#apply">${ic('plus',18)}${x('Mohon cuti','Apply for leave')}</a></div>
${l.length?l.map(({r,s})=>ticket(r,s,'')).join(''):`<div class="card emp"><i>${ic('list',28)}</i><b>${S.myReq.length?x('Tiada yang sepadan','Nothing matches'):x('Belum ada permohonan','No requests yet')}</b><p class="mu">${S.myReq.length?x('Cuba tukar tapisan.','Try changing the filter.'):x('Tekan butang + untuk mohon cuti pertama anda.','Tap the + button to apply for your first leave.')}</p></div>`}`;
}
function filterSheet(){
  const yrs=[...new Set(S.myReq.flatMap(r=>datesOf(r).map(d=>d.slice(0,4))))].sort().reverse();
  openSheet(`<div class="sh"><h2>${x('Tapis','Filter')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<label class="lbl f" for="fs">${x('Susun ikut','Sort by')}</label><select class="fi" id="fs"><option value="new">${x('Tarikh cuti, terbaru dahulu','Leave dates, newest first')}</option><option value="old">${x('Tarikh cuti, terlama dahulu','Leave dates, oldest first')}</option><option value="sent">${x('Baru dihantar','Recently sent')}</option></select>
<p class="lbl">${x('Jenis cuti','Leave type')}</p>${TYPES.map(t=>`<label class="cb"><input type="checkbox" name="ft" value="${t.k}" ${F.types.includes(t.k)?'checked':''}>${chip(t.k)} ${esc(tn(t.k))}</label>`).join('')}
<p class="lbl">Status</p>${Object.keys(STL).map(k=>`<label class="cb"><input type="checkbox" name="fst" value="${k}" ${F.sts.includes(k)?'checked':''}>${stl(k)}</label>`).join('')}
<label class="lbl" for="fy">${x('Tahun','Year')}</label><select class="fi" id="fy"><option value="">${x('Semua tahun','All years')}</option>${yrs.map(y=>`<option ${F.year===y?'selected':''}>${y}</option>`).join('')}</select>
<div class="btns end"><button class="btn d" data-act="freset">${x('Set semula','Reset')}</button><button class="btn p" data-act="fshow">${x('Papar','Show')}</button></div>`);
  $('fs').value=F.sort;
}
function reqSheet(id){
  const r=S.myReq.find(v=>v.id===id)||S.all.find(v=>v.id===id);if(!r)return;
  const mine=S.myReq.includes(r),s=status(r),future=(datesOf(r).slice(-1)[0]||'')>=TODAY,ds=mine?myDocs(r.id):S.adocs.filter(d=>d.req_id===r.id);
  openSheet(`<div class="sh"><h2 class="ttl">${chip(r.type)}${mine?'':esc(tc(nm(r.staff_id)))+', '}${esc(tn(r.type))}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<span class="st ${s}">${stl(s)}</span>${r.urgent?' <span class="st cancelled">'+x('Segera','Urgent')+'</span>':''}
<div class="chk"><dl><dt>${x('Tarikh','Dates')}</dt><dd>${esc(rRange(r))}${r.half?` (${half(r.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(countDays(r)))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd>${r.reason?`<dt>${x('Sebab','Reason')}</dt><dd>${esc(r.reason)}</dd>`:''}${r.standin?`<dt>${x('Pengganti','Stand-in')}</dt><dd>${esc(nm(r.standin))}</dd>`:''}${r.contact?`<dt>${x('Telefon','Contact')}</dt><dd>${esc(r.contact)}</dd>`:''}<dt>${x('Dihantar','Sent')}</dt><dd>${esc(fts(r.created_at))}</dd>${r.note?`<dt>${x('Nota pengurus','Manager\'s note')}</dt><dd>${esc(r.note)}</dd>`:''}</dl></div>
<p class="lbl">${x('Dokumen','Documents')}</p><div class="files">${ds.map(docRow).join('')||'<p class="empty">'+x('Tiada dokumen.','No documents.')+'</p>'}</div>
${mine&&ds.length<5&&s!=='cancelled'?`<label class="up">${ic('clip',18)}${x('Tambah gambar atau PDF','Add a photo or PDF')}<input type="file" accept="image/*,application/pdf" data-file="req" data-id="${esc(r.id)}"></label>`:''}
<p class="msg" id="rmsg" role="status"></p>
<div class="btns mb0">${mine&&s==='pending'?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">${x('Batalkan permohonan','Cancel this request')}</button>`:''}${mine&&s==='approved'&&future?`<button class="btn" data-act="rcancel" data-id="${esc(r.id)}">${x('Minta batal cuti ini','Ask to cancel this leave')}</button>`:''}</div>`);
}

