/* ---------- leave, drawn ---------- */
// Bars are SVG (widths are attributes, which the page's security policy allows; inline styles it doesn't).
// Colour is never the only signal: every bar has its numbers written beside it.
// One bar split into parts. parts: [{v, c, l}] with c one of u (used), e (emergency), p (waiting), r (this request), l (left), x (over).
function lvBar(parts,total,big){
  const t=Math.max(total||0,parts.reduce((a,p)=>a+Math.max(0,p.v),0))||1;let x0=0;
  const label=parts.filter(p=>p.v>0).map(p=>nf(p.v)+' '+p.l).join(', ');
  return `<svg class="lvb${big?' big':''}" width="100%" height="${big?14:10}" role="img" aria-label="${esc(label)}"><rect class="tr" x="0" y="0" width="100%" height="100%" rx="${big?7:5}"/>${parts.filter(p=>p.v>0).map(p=>{const w=p.v/t*100,s=`<rect class="${p.c}" x="${x0.toFixed(3)}%" y="0" width="${w.toFixed(3)}%" height="100%" rx="${big?7:5}"/>`;x0+=w;return s}).join('')}</svg>`;
}
const lvKey=(c,l,v)=>`<span class="lk"><i class="sw ${c}"></i>${esc(l)} <b>${esc(nf(v))}</b></span>`;
const avatar=id=>`<span class="av sm">${esc(initials(tc(nm(id))))}</span>`;
// one staff member's year: annual as the big bar, other types as a short list of aligned bars
function balViz(id,yr){
  const b=balOf(id,yr),an=b.find(v=>v.t.k==='annual');let h='';
  if(an){
    const used=Math.max(0,an.used-an.el),pend=an.pend,left=Math.max(0,an.left-pend),over=an.left<0?-an.left:0;
    h+=`<div class="lvhero"><b class="${an.left<0?'warn':''}">${esc(nf(an.left))}</b><span>${x('daripada ','of ')}${esc(nf(an.ent))} ${x('hari cuti tahunan berbaki','days of annual leave left')}</span></div>
${lvBar([{v:used,c:'u',l:'used'},{v:an.el,c:'e',l:'emergency'},{v:pend,c:'p',l:'waiting'},{v:left,c:'l',l:'left'},{v:over,c:'x',l:'over'}],an.ent,1)}
<div class="lks">${lvKey('u',x('Diambil','Used'),used)}${an.el?lvKey('e',x('Kecemasan','Emergency'),an.el):''}${pend?lvKey('p',x('Menunggu','Waiting'),pend):''}${lvKey('l',x('Baki','Left'),Math.max(0,an.left))}</div>`;
  }
  const rest=b.filter(v=>v.t.k!=='annual');
  if(rest.length)h+=`<div class="mlist">${rest.map(v=>`<div class="mrow"><span class="mn">${chip(v.t.k)}${esc(tn(v.t.k).replace(/ \(.*\)$/,''))}</span>${v.ent==null?`<span class="mv"><b>${esc(nf(v.used))}</b> ${x('hari','days')}</span>`:`${lvBar([{v:v.used,c:'u',l:'used'},{v:v.pend,c:'p',l:'waiting'}],v.ent)}<span class="mv"><b>${esc(nf(v.used))}</b>/${esc(nf(v.ent))}</span>`}</div>`).join('')}</div>`;
  return h;
}
// who was off when: staff × month, darker = more days
function yearGrid(ids,yr){
  const M=['J','F','M','A','M','J','J','A','S','O','N','D'],cnt={};
  for(const id of ids)for(const r of reqsOf(id)){if(!live(status(r)))continue;for(let m=1;m<=12;m++){const n=countDays(r,yr+'-'+pad(m));if(n)cnt[id+'|'+m]=(cnt[id+'|'+m]||0)+n}}
  const lv=n=>!n?0:n<=2?1:n<=5?2:n<=9?3:4,nowM=yr===YEAR?+TODAY.slice(5,7):0;
  return `<div class="card yg"><div class="sh m0"><h2 class="h18">${x('Siapa bercuti bila','Who was off when')}</h2><span class="mu">${yr}</span></div>
<div class="ygt" role="table" aria-label="Leave days per staff member per month, ${yr}"><div class="ygr hd" role="row"><span role="columnheader"></span>${M.map((m,i)=>`<span role="columnheader" class="${i+1===nowM?'cur':''}">${m}</span>`).join('')}</div>
${ids.map(id=>`<div class="ygr" role="row"><span class="ygn" role="rowheader">${esc(first(tc(nm(id))))}</span>${M.map((_,i)=>{const n=cnt[id+'|'+(i+1)]||0;return `<button class="ygc l${lv(n)}${i+1===nowM?' cur':''}" role="cell" data-act="ygcell" data-id="${id}" data-m="${yr}-${pad(i+1)}" aria-label="${esc(nm(id))}, ${new Date(yr,i,1).toLocaleDateString('en-GB',{month:'long'})}: ${nf(n)} days"${n?'':' disabled'}>${n?esc(nf(n)):''}</button>`}).join('')}</div>`).join('')}</div>
<div class="ygk"><span>${x('Hari cuti','Days off')}</span><i class="ygc l1"></i>1–2<i class="ygc l2"></i>3–5<i class="ygc l3"></i>6–9<i class="ygc l4"></i>10+</div></div>`;
}
function ygSheet(id,m){
  const rs=reqsOf(id).filter(r=>live(status(r))&&countDays(r,m));
  openSheet(`<div class="sh"><h2>${esc(tc(nm(id)))}, ${esc(new Date(+m.slice(0,4),+m.slice(5)-1,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'}))}</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<div class="recs">${rs.map(r=>`<button class="rr" data-act="req" data-id="${esc(r.id)}">${chip(r.type)}<span class="t"><b>${esc(rRange(r))}</b><span class="mu">${esc(tn(r.type))}, ${esc(dl(countDays(r,m)))} ${x('pada bulan ini','this month')}</span></span><span class="st ${status(r)}">${stl(status(r))}</span></button>`).join('')}</div>`);
}
// the year so far for approvals: what came in and how it ended
function apFlow(){
  const yr=String(YEAR),inYr=S.all.filter(r=>datesOf(r).some(d=>d.startsWith(yr))),c=k=>inYr.filter(r=>status(r)===k).length;
  const w=PEND.length,a=c('approved')+c('cancelreq'),n=c('rejected'),cx=c('cancelled');
  const box=(cls,l,v,h)=>`<${h?'a href="'+h+'"':'div'} class="fb ${cls}"><b>${v}</b><span>${l}</span></${h?'a':'div'}>`;
  return `<div class="flow" role="img" aria-label="${YEAR}: ${w} waiting, ${a} approved, ${n} not approved, ${cx} cancelled">
${box('w'+(w?' on':''),x('Menunggu','Waiting'),w)}<svg class="farr" viewBox="0 0 28 84" aria-hidden="true"><path d="M2 42 H12 M12 14 V70 M12 14 H24 M12 42 H24 M12 70 H24"/><path class="hd" d="M20 10 L25 14 L20 18 M20 38 L25 42 L20 46 M20 66 L25 70 L20 74"/></svg>
<div class="fo">${box('a',x('Diluluskan','Approved'),a)}${box('n',x('Tidak diluluskan','Not approved'),n)}${box('c',x('Dibatalkan','Cancelled'),cx)}</div></div><p class="hint2 fcap">${x('Semua permohonan untuk ','Every request for ')}${YEAR}</p>`;
}
// approval card: the balance before and after, and who else is away those days
function apBalance(r){
  const k=T[r.type].from||r.type,e=ent(r.staff_id,k);if(e==null)return '';
  const u=usage(reqsOf(r.staff_id)),a=avail(r.staff_id,u,r.type),n=countDays(r),tot=e+(k==='annual'?adj(r.staff_id,'annual'):0);
  const after=a-n,usedNow=Math.max(0,tot-a),thisV=Math.min(n,Math.max(0,a)),over=after<0?-after:0;
  return `<div class="apb"><p class="lbl f">${esc(tn(k).replace(/ \(.*\)$/,''))}: ${x('baki selepas diluluskan','balance if you approve')}</p>
${lvBar([{v:usedNow,c:'u',l:'already used'},{v:thisV,c:'r',l:'this request'},{v:Math.max(0,after),c:'l',l:'left after'},{v:over,c:'x',l:'over the limit'}],tot,1)}
<div class="lks">${lvKey('u',x('Sudah diambil','Already used'),usedNow)}${lvKey('r',x('Permohonan ini','This request'),n)}${over?`<span class="lk warn"><i class="sw x"></i>${x('Melebihi','Over by')} <b>${esc(nf(over))}</b></span>`:lvKey('l',x('Baki selepas','Left after'),after)}</div></div>`;
}
function apCover(r,ents){
  const ds=datesOf(r).filter(d=>isWork(d)||r.count_all).slice(0,10);if(!ds.length)return '';
  const cells=ds.map(d=>{const who=[...new Set(ents.filter(e=>e.staff_id!==r.staff_id&&(live(e.st)||e.st==='pending')&&covers(e,d)).map(e=>e.staff_id))];
    return `<div class="cvd${who.length?' clash':''}"><span class="cw">${esc(DOW()[pd(d).getDay()])}</span><b>${esc(pd(d).getDate())}</b><span class="cav">${who.map(id=>`<i title="${esc(nm(id))}">${esc(initials(tc(nm(id))))}</i>`).join('')||'<em>–</em>'}</span></div>`}).join('');
  const any=ds.some(d=>ents.some(e=>e.staff_id!==r.staff_id&&(live(e.st)||e.st==='pending')&&covers(e,d)));
  return `<div class="cov"><p class="lbl f">${x('Siapa lagi bercuti','Who else is off')}${datesOf(r).length>10?' ('+x('10 hari pertama','first 10 days')+')':''}</p><div class="cvs">${cells}</div><p class="hint2">${any?x('Huruf ialah staff lain yang bercuti hari itu.','Letters are other staff who are off that day.'):x('Tiada staff lain bercuti pada hari-hari ini.','No one else is off on these days.')}</p></div>`;
}
// a request's journey, as steps
function reqSteps(r){
  const s=status(r),d=ts=>ts?fts(ts):'';const st=[];
  st.push({k:'done',l:x('Dihantar','Sent'),t:d(r.created_at)+(r.urgent?' · '+x('segera','urgent'):'')});
  if(s==='pending')st.push({k:'cur',l:x('Menunggu keputusan pengurus','Waiting for the manager'),t:''});
  else if(s==='rejected')st.push({k:'no',l:x('Tidak diluluskan','Not approved'),t:d(r.decided_at)});
  else if(s==='cancelled')st.push({k:'no',l:x('Dibatalkan','Cancelled'),t:d(r.decided_at)});
  else{st.push({k:'done',l:x('Diluluskan','Approved'),t:d(r.decided_at)});
    if(s==='cancelreq')st.push({k:'cur',l:x('Minta batal, menunggu pengurus','Asked to cancel, waiting for the manager'),t:''});
    else{const last=datesOf(r).slice(-1)[0]||'',fst=datesOf(r)[0]||'';st.push(last<TODAY?{k:'done',l:x('Cuti telah diambil','Leave taken'),t:rRange(r)}:fst<=TODAY?{k:'cur',l:x('Sedang bercuti','On leave now'),t:x('Kembali ','Back ')+fdw(backAt(r))}:{k:'next',l:x('Cuti bermula','Leave starts'),t:fdw(fst)})}}
  return `<ol class="lsteps">${st.map(v=>`<li class="s-${v.k}"><i aria-hidden="true">${v.k==='done'?ic('chk',12):v.k==='no'?ic('x',12):''}</i><span><b>${esc(v.l)}</b>${v.t?`<small>${esc(v.t)}</small>`:''}</span></li>`).join('')}</ol>`;
}
