/* ---------- staff documents (manager) ---------- */
let SD={fs:'',fm:''};
function vStaffDocs(){
  if(!S.admin)return mgrOnly('Staff documents');
  const ym=ts=>{const d=new Date(ts+8*36e5);return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)};
  const rows=(S.adocs||[]).map(d=>({d,r:S.all.find(r=>r.id===d.req_id)})).filter(v=>v.r).sort((a,b)=>b.d.created_at-a.d.created_at);
  const months=[...new Set(rows.map(v=>ym(v.d.created_at)))];
  const ids=[...new Set(rows.map(v=>v.r.staff_id))];
  const sh=rows.filter(v=>(!SD.fs||String(v.r.staff_id)===SD.fs)&&(!SD.fm||ym(v.d.created_at)===SD.fm));
  return `<h1 class="h1">Staff documents</h1><p class="sub">Every file staff have attached to their leave, such as MC slips. Tap a file to open it.</p>
<div class="card mt16"><div class="two"><div><label class="lbl f" for="sdS">Staff</label><select class="fi" id="sdS" data-sd="fs"><option value="">Everyone</option>${ids.map(id=>`<option value="${id}" ${SD.fs===String(id)?'selected':''}>${esc(tc(nm(id)))}</option>`).join('')}</select></div><div><label class="lbl f" for="sdM">Uploaded in</label><select class="fi" id="sdM" data-sd="fm"><option value="">Any month</option>${months.map(m=>`<option value="${m}" ${SD.fm===m?'selected':''}>${esc(monthName(m))}</option>`).join('')}</select></div></div><p class="mu mt8">${sh.length} ${sh.length===1?'document':'documents'}</p></div>
${sh.map(({d,r})=>{const st=status(r);return `<div class="card sdoc">${docRow(d)}<div class="sdm"><b>${esc(tc(nm(r.staff_id)))}</b><span>${chip(r.type)} ${esc(tn(r.type))}, ${esc(rRange(r))}</span><span class="st ${st}">${stl(st)}</span><button class="lnk" data-act="req" data-id="${esc(r.id)}">Open request</button></div></div>`}).join('')||'<div class="card"><p class="empty">No documents for this choice.</p></div>'}`;
}

