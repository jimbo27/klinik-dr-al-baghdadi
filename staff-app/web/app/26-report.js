/* ---------- report ---------- */
async function loadReport(){
  if(REP.busy)return;REP.busy=true;
  const r=await call('/api/admin/summary?month='+encodeURIComponent(REP.month)).catch(()=>({error:'x'}));
  REP.busy=false;REP.data=r.error?{error:r.error}:r;if(S.view==='report')draw(1);
}
function repRows(){
  const d=REP.data;if(!d||!d.rows)return [];
  return d.rows.map(r=>{
    const u=usage(S.all.filter(v=>v.staff_id===r.id),REP.month);
    const lv=k=>u[k].used;
    return {r,al:lv('annual'),el:lv('emergency'),mc:lv('sick'),hosp:lv('hosp'),other:lv('maternity')+lv('paternity'),ul:lv('unpaid')};
  });
}
function vReport(){
  if(!S.admin)return mgrOnly(x('Laporan bulanan','Monthly report'));
  if(!REP.data||REP.data.month!==REP.month&&!REP.data.error)loadReport();
  const rows=repRows();
  return `<h1 class="h1">${x('Laporan bulanan','Monthly report')}</h1><p class="sub">${x('Kehadiran dan cuti setiap staff.','Attendance and leave for each staff member.')}</p>
<div class="btns"><input class="fi" type="month" id="repM" value="${esc(REP.month)}" aria-label="${x('Bulan','Month')}"><button class="btn" data-act="repcsv" ${rows.length?'':'disabled'}>${ic('dl',18)}${x('Muat turun CSV','Download CSV')}</button><button class="btn" data-act="repmail">Email me this report</button></div><p class="hint2">The report for the month before is also emailed to the clinic Gmail on the 1st of every month at about 9am: attendance, lateness, missed clock-outs, flags, leave and pay.</p>
${REP.data&&REP.data.error?`<div class="card"><p class="msg">${esc(REP.data.error)}</p></div>`:!REP.data||REP.busy?`<div class="card"><p class="empty">${x('Memuatkan…','Loading…')}</p></div>`:rows.length?`<div class="card scroll"><table class="rep"><thead><tr><th>Staff</th><th>${x('Hadir','Days')}</th><th>${x('Jam','Hours')}</th><th>${x('Lewat','Late')}</th><th>${x('Tiada keluar','No clock-out')}</th><th>AL</th><th>EL</th><th>MC</th><th>H</th><th>${x('Lain','Other')}</th><th>UL</th></tr></thead><tbody>${rows.map(v=>`<tr><td><b>${esc(tc(v.r.name))}</b><div class="mu">${esc(v.r.code)}</div></td><td>${v.r.days}</td><td>${esc(hrs(v.r.ms))}</td><td>${v.r.lates}${v.r.lateMin?' ('+minTxt(v.r.lateMin)+')':''}</td><td${v.r.missing?' class="warn"':''}>${v.r.missing}</td><td>${nf(v.al)}</td><td>${nf(v.el)}</td><td>${nf(v.mc)}</td><td>${nf(v.hosp)}</td><td>${nf(v.other)}</td><td>${nf(v.ul)}</td></tr>`).join('')}</tbody></table></div><p class="mu">${x('Cuti dikira dalam hari bekerja bagi bulan ini (hanya yang diluluskan). "Tiada keluar" = hari staff lupa clock out.','Leave is counted in working days within this month (approved only). "No clock-out" = days the staff member forgot to clock out.')}</p>`:`<div class="card"><p class="empty">${x('Tiada data untuk bulan ini.','No data for this month.')}</p></div>`}`;
}
function repCsv(){
  const q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Code','Name','Days present','Hours worked','Times late','Minutes late','Forgot to clock out','Annual leave','Emergency leave','Medical leave (MC)','Hospital leave','Other leave','Unpaid leave']];
  for(const v of repRows())rows.push([v.r.code,tc(v.r.name),v.r.days,(v.r.ms/36e5).toFixed(2),v.r.lates,v.r.lateMin,v.r.missing,v.al,v.el,v.mc,v.hosp,v.other,v.ul]);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='staff-report-'+REP.month+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

