/* ---------- calendar ---------- */
function teamEntries(){
  const out=[];
  if(S.admin){for(const r of S.all){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}
  else{for(const c of S.team)out.push({...c,st:'approved'});for(const r of S.myReq){const s=status(r);if(live(s)||s==='pending')out.push({...r,st:s})}}
  return out;
}
function vCalendar(){
  let ents=teamEntries();if(C.who==='me')ents=ents.filter(e=>e.staff_id===S.me);
  const hl=hols(),seeType=e=>S.admin||e.staff_id===S.me;
  const at=s=>ents.filter(e=>covers(e,s)&&(T[e.type]&&T[e.type].cnt==='cal'||e.count_all||isWork(s)));
  let title,body;
  if(C.view==='year'){
    const y=+C.cur.slice(0,4);title=String(y);
    body=`<div class="yr swp${SL()}" data-swipe="cal">${Array.from({length:12},(_,m)=>`<button class="ym" data-act="cmonth" data-d="${y}-${pad(m+1)}-01"><b>${esc(new Date(y,m,1).toLocaleDateString(LOC(),{month:'short'}))}</b><div class="gr">${monthCells(y,m,s=>`<span class="${[isWork(s)?'w':'',hl.has(s)?'h':at(s).length?'l':'',s===TODAY?'t':''].join(' ')}">${+s.slice(8)}</span>`)}</div></button>`).join('')}</div>`;
  }else{
    const cell=s=>{const e=at(s),mine=e.some(v=>v.staff_id===S.me&&v.st!=='pending');return `<button class="${['dc',hl.has(s)?'hol':!isWork(s)?'rest':'',mine?'mine':'',s===TODAY?'today':'',s===C.sel?'sel':''].join(' ')}" data-act="cday" data-d="${s}" aria-label="${esc(fdw(s))}${e.length?', '+e.length+x(' bercuti',' on leave'):''}"><span class="n">${+s.slice(8)}</span><span class="bars">${e.slice(0,3).map(v=>`<i class="t-${seeType(v)?esc(v.type):'off'}${v.st==='pending'?' p':''}"></i>`).join('')}</span>${e.length>3?`<span class="more">+${e.length-3}</span>`:''}</button>`};
    const hd=(LANG==='en'?['M','T','W','T','F','S','S']:['I','S','R','K','J','S','A']).map(d=>`<div class="dh">${d}</div>`).join('');
    if(C.view==='week'){title=x('Minggu ','Week of ')+fd(C.cur);body=`<div class="gr swp${SL()}" data-swipe="cal">${hd}${Array.from({length:7},(_,i)=>cell(add(C.cur,i))).join('')}</div>`}
    else{const [y,m]=C.cur.split('-').map(Number);title=fm(y,m-1);body=`<div class="gr swp${SL()}" data-swipe="cal">${hd}${monthCells(y,m-1,cell)}</div>`}
    const e=at(C.sel);
    body+=`<div class="day"><h3>${esc(fdw(C.sel))}</h3>${hl.has(C.sel)?`<div class="ev h"><b>${esc(hl.get(C.sel))}</b><div class="mu">${x('Cuti umum, sepanjang hari','Public holiday, all day')}</div></div>`:''}${!isWork(C.sel)&&!hl.has(C.sel)?'<p class="mu">'+x('Hari rehat.','Rest day.')+'</p>':''}
${e.map(v=>`<div class="ev l${v.st==='pending'?' p':''}">${seeType(v)?chip(v.type):offChip()}<b>${esc(nm(v.staff_id))}</b><span class="mu">${v.st==='pending'?x('Menunggu','Pending'):seeType(v)?esc(tn(v.type)):x('Bercuti','On leave')}${v.half?' · '+x('separuh hari','half day'):''}</span></div>`).join('')}
${!e.length&&isWork(C.sel)?'<p class="mu">'+x('Tiada sesiapa bercuti hari ini.','Nobody is on leave this day.')+'</p>':''}
${S.me&&isWork(C.sel)&&C.sel>=add(TODAY,-30)?`<button class="btn" data-act="capply" data-d="${C.sel}">${ic('cal',18)}${x('Mohon cuti pada hari ini','Apply for leave on this day')}</button>`:''}</div>`;
  }
  return `<div class="ctb"><button class="ib" data-act="copts" aria-label="${x('Pilihan kalendar','Calendar options')}">${ic('menu')}</button><button class="ib" data-act="cnav" data-d="-1" aria-label="${x('Sebelum','Previous')}">${ic('l')}</button><h2>${esc(title)}</h2><button class="ib" data-act="cnav" data-d="1" aria-label="${x('Seterusnya','Next')}">${ic('r')}</button><button class="btn" data-act="ctoday">${x('Hari ini','Today')}</button></div>${body}`.replace('</div><div class="day">','</div><p class="swh">'+x('Leret ke kiri / kanan untuk tukar ','Swipe left / right to change ')+(C.view==='year'?x('tahun','year'):C.view==='week'?x('minggu','week'):x('bulan','month'))+'</p><div class="day">');
}
function cOpts(){
  openSheet(`<div class="sh"><h2>${x('Pilihan kalendar','Calendar options')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<p class="lbl f">${x('Paparan','View')}</p><div class="seg m0">${[['year',x('Tahun','Year')],['month',x('Bulan','Month')],['week',x('Minggu','Week')]].map(([v,l])=>`<button data-act="cview" data-v="${v}" aria-pressed="${C.view===v}">${l}</button>`).join('')}</div>
${S.me?`<p class="lbl">${x('Tunjuk','Show')}</p>${[['all',x('Semua','Everyone')],['me',x('Saya sahaja','Only me')]].map(([v,l])=>`<button class="opt" role="radio" aria-checked="${C.who===v}" data-act="cwho" data-v="${v}"><span class="r"></span>${l}</button>`).join('')}`:''}
<p class="mu">${x('Tekan sesuatu hari untuk lihat siapa bercuti. Rakan sekerja hanya nampak anda bercuti, bukan sebabnya.',"Tap a day to see who's off. Colleagues only see that you're off, not why.")}</p>`);
}

