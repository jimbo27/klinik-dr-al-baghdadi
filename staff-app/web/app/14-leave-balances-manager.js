/* ---------- leave balances (manager) ---------- */
let BY=null;const BOPEN=new Set();
function inYear(fn,yr){const y0=YEAR;YEAR=yr;try{return fn()}finally{YEAR=y0}}
function balOf(id,yr){return inYear(()=>{
  const u=usage(reqsOf(id),String(yr)),out=[];
  for(const t of TYPES){
    if(t.from)continue;const v=u[t.k];
    if(t.k==='unpaid'){if(v.used||v.pend)out.push({t,used:v.used,pend:v.pend,ent:null});continue}
    const e=ent(id,t.k);if(e==null)continue;
    const used=t.k==='annual'?v.used+u.emergency.used:v.used,pend=t.k==='annual'?v.pend+u.emergency.pend:v.pend;
    if(['maternity','paternity','hosp','festive','replace'].includes(t.k)&&!used&&!pend&&!(t.k==='festive'||t.k==='replace'?e:0))continue;
    out.push({t,used,pend,ent:e+(t.k==='annual'?adj(id,'annual'):0),left:avail(id,u,t.k),el:t.k==='annual'?u.emergency.used:0});
  }
  return out;
},yr)}
function recsOf(id,yr){return reqsOf(id).filter(r=>datesOf(r).some(d=>d.startsWith(String(yr)))).sort((a,b)=>(datesOf(b)[0]||'').localeCompare(datesOf(a)[0]||''))}
function vBalances(){
  if(!S.admin)return mgrOnly('Leave balances');
  const yr=BY||YEAR,ids=staffIds();
  return `<h1 class="h1">Leave balances</h1><p class="sub">What each staff member has left in ${yr}, and every leave record behind it.</p>
<div class="seg m0 mt16" role="group">${[YEAR-1,YEAR,YEAR+1].map(y=>`<button data-act="byear" data-v="${y}" aria-pressed="${y===yr}">${y}</button>`).join('')}</div>
${ids.map(id=>{const b=balOf(id,yr),recs=recsOf(id,yr),open=BOPEN.has(id),s=S.staff.find(v=>v.id===id)||{};
  const pendN=b.reduce((a,v)=>a+v.pend,0);
  return `<div class="card bal"><div class="sh m0"><h2 class="h18">${esc(tc(nm(id)))} <span class="mu">${esc(s.code||'')}</span></h2>${pendN?`<span class="st pending">${esc(dl(pendN))} pending</span>`:''}</div>
<div class="bt">${b.map(v=>`<div class="br"><span class="ttl n">${chip(v.t.k)}${esc(tn(v.t.k))}</span>${v.ent==null?`<span class="bv"><b>${esc(nf(v.used))}</b> taken</span>`:`<span class="bv"><b class="${v.left<0?'warn':''}">${esc(nf(v.left))}</b> of ${esc(nf(v.ent))} left</span>`}${v.ent!=null&&(v.used||v.el)?`<span class="mu bs">${esc(nf(v.used))} used${v.el?` (incl. ${esc(nf(v.el))} emergency)`:''}</span>`:''}</div>`).join('')}</div>
<button class="lnk" data-act="brec" data-id="${id}" aria-expanded="${open}">${open?'Hide':'Show'} ${recs.length} ${recs.length===1?'record':'records'}</button>
${open?`<div class="recs">${recs.map(r=>{const st=status(r);return `<button class="rr" data-act="req" data-id="${esc(r.id)}">${chip(r.type)}<span class="t"><b>${esc(rRange(r))}${r.half?' ('+half(r.half)+')':''}</b><span class="mu">${esc(tn(r.type))}, ${esc(dl(countDays(r,String(yr))))}${r.reason&&r.reason!=='Past leave recorded by admin'?', '+esc(r.reason):''}</span></span><span class="st ${st}">${stl(st)}</span></button>`}).join('')||'<p class="empty">No leave in '+yr+'.</p>'}</div>`:''}</div>`}).join('')||'<div class="card"><p class="empty">No active staff.</p></div>'}
<div class="btns"><button class="btn" data-act="bcsv">${ic('dl',18)}Download ${yr} records (CSV)</button></div>`;
}
function balCsv(){
  const yr=BY||YEAR,q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Code','Name','Leave type','From','To','Dates','Days counted in '+yr,'Status','Reason','Manager note']];
  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const r of recsOf(id,yr).reverse()){const d=datesOf(r);rows.push([s.code,tc(nm(id)),tn(r.type),d[0],d[d.length-1],d.join(' '),countDays(r,String(yr)),stl(status(r)),r.reason,r.note])}}
  rows.push([]);rows.push(['Code','Name','Leave type','Entitlement','Used','Pending','Left']);
  for(const id of staffIds()){const s=S.staff.find(v=>v.id===id)||{};for(const v of balOf(id,yr))rows.push([s.code,tc(nm(id)),tn(v.t.k),v.ent??'',v.used,v.pend,v.left??''])}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='leave-'+yr+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

