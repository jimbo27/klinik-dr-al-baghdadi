/* ---------- activity log (manager) ---------- */
let LG={from:'',to:'',who:'',kind:'',data:null,busy:false};
async function loadLog(){
  if(LG.busy)return;LG.busy=true;if(!LG.to){LG.to=TODAY;LG.from=add(TODAY,-30)}
  const r=await call('/api/admin/log?from='+LG.from+'&to='+LG.to).catch(()=>null);
  LG.busy=false;LG.data=r&&!r.error?r:{error:(r&&r.error)||"Couldn't load the log."};if(S.view==='log')draw(1);
}
const LOGK={clock:'Clock in/out',leave:'Leave',pay:'Payslips',login:'Log-ins & security'};
function logShown(){return (LG.data&&LG.data.events||[]).filter(e=>(!LG.who||e.who===LG.who)&&(!LG.kind||e.kind===LG.kind))}
function vLog(){
  if(!S.admin)return mgrOnly('Activity log');
  if(!LG.data){loadLog();return `<h1 class="h1">Activity log</h1><div class="card mt16"><p class="empty">Loading…</p></div>`}
  const d=LG.data,ev=logShown(),dayOf=ts=>new Date(ts+8*36e5).toISOString().slice(0,10),tm=ts=>new Date(ts+8*36e5).toISOString().slice(11,16);
  const days=[...new Set(ev.map(e=>dayOf(e.ts)))];
  const FL={wifi:'Not on clinic Wi-Fi',shared:"On another staff member's phone",phone:'Not their usual phone',nofp:'Without the fingerprint check'};
  return `<h1 class="h1">Activity log</h1><p class="sub">Everything staff and the manager did in the app: clock-ins, leave, documents, payslips and log-ins.</p>
<div class="card mt16"><div class="two"><div><label class="lbl f" for="lgW">Person</label><select class="fi" id="lgW" data-lg="who"><option value="">Everyone</option>${(d.staff||[]).map(s=>`<option value="${esc(s.code)}" ${LG.who===s.code?'selected':''}>${esc(s.code)} ${esc(tc(s.name))}</option>`).join('')}<option value="admin" ${LG.who==='admin'?'selected':''}>Manager (admin)</option></select></div>
<div><label class="lbl f" for="lgK">Type</label><select class="fi" id="lgK" data-lg="kind"><option value="">Everything</option>${Object.entries(LOGK).map(([k,v])=>`<option value="${k}" ${LG.kind===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
<div class="two"><div><label class="lbl" for="lgF">From</label><input class="fi" type="date" id="lgF" data-lg="from" value="${esc(d.from)}"></div><div><label class="lbl" for="lgT">To</label><input class="fi" type="date" id="lgT" data-lg="to" value="${esc(d.to)}"></div></div>
<div class="btns mb0"><span class="mu">${ev.length} ${ev.length===1?'entry':'entries'}</span><button class="btn" data-act="logcsv">${ic('dl',18)}Download CSV</button></div></div>
${d.error?`<p class="msg">${esc(d.error)}</p>`:''}
${days.map(dy=>`<h2 class="h2">${esc(fdw(dy))}</h2><div class="card lg">${ev.filter(e=>dayOf(e.ts)===dy).map(e=>`<div class="le${(e.flags||[]).length?' bad':''}"><time>${tm(e.ts)}</time><div><b>${esc(e.who==='admin'?'Manager':tc(e.name)||e.who)}</b> <span>${esc(e.text)}</span>${e.detail?`<small>${esc(logDetail(e.detail))}</small>`:''}${(e.flags||[]).map(f=>`<em>${esc(FL[f]||f)}</em>`).join('')}</div><span class="lk">${esc(LOGK[e.kind]||'')}</span></div>`).join('')}</div>`).join('')||'<div class="card"><p class="empty">Nothing recorded for this choice.</p></div>'}`;
}
function logCsv(){
  const q=v=>{let t=String(v??'');if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  const rows=[['Date','Time','Staff code','Name','Type','Activity','Details','Flags']];
  for(const e of logShown()){const t=new Date(e.ts+8*36e5).toISOString();rows.push([csvDay(t.slice(0,10)),t.slice(11,16),e.who==='admin'?'':e.who,e.who==='admin'?'Manager':e.name,LOGK[e.kind]||'',e.text,logDetail(e.detail),(e.flags||[]).join(' ')])}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='activity-log-'+LG.from+'-to-'+LG.to+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}


// details were written in Malay or as raw settings; show them in plain English
const LOG_KEYS={clinic_lat:'clinic latitude',clinic_lng:'clinic longitude',radius_m:'radius',max_acc:'GPS accuracy limit',grace_min:'grace period',geofence:'location check'};
const LOG_UNIT={radius_m:' m',max_acc:' m',grace_min:' min'};
function logDetail(d){
  d=String(d||'');
  if(/^\s*\{/.test(d)){try{const o=JSON.parse(d);return Object.entries(o).map(([k,v])=>(LOG_KEYS[k]||k.replace(/_/g,' '))+' '+(k==='geofence'?(String(v)==='1'||v===true?'on':'off'):v+(LOG_UNIT[k]||''))).join(', ')}catch(e){}}
  return d.replace(/dari kehadiran/g,'from attendance').replace(/ditandatangan/g,'signed').replace(/\be-mel\b/g,'email').replace(/tidak dikenal/g,'not matched').replace(/tidak bertugas/g,'off duty').replace(/tidak aktif/g,'inactive').replace(/\baktif\b/g,'active').replace(/cuti umum/g,'public holidays').replace(/hari kerja/g,'workdays');
}
