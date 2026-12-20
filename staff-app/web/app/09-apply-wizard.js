/* ---------- apply wizard ---------- */
function availTxt(k){if(!S.me)return '';const a=avail(S.me,usage(S.myReq),k);return a==null?x('Tiada had','No limit'):dl(a)+x(' baki',' available')}
const foot=(l,r)=>`<div class="wf"><div class="in"><span>${l}</span>${r}</div></div>`;
function monthCells(y,m,cell){const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();let h='';for(let i=0;i<off;i++)h+='<div class="c0"></div>';for(let d=1;d<=dim;d++)h+=cell(y+'-'+pad(m+1)+'-'+pad(d));return h}
const DH=()=>LANG==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:['Is','Se','Ra','Kh','Ju','Sa','Ah'];
const activeMine=()=>S.myReq.filter(r=>r.status==='pending'||r.status==='approved');
function vApply(){
  if(!S.me)return needStaff(x('Mohon cuti','Apply for leave'));
  const steps=[x('Jenis cuti','Leave type'),x('Tarikh','Dates'),x('Butiran & semak','Details & review')];
  let h=`<div class="sh"><h1 class="h1">${x('Mohon cuti','Apply for leave')}</h1><button class="x g" data-act="wclose" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<div class="steps">${steps.map((s,i)=>`<div class="${i<W.step?'on':''}">${i+1}. ${s}</div>`).join('')}</div>`;
  if(W.step===1){
    h+=`<h2 class="h2 mt8">${x('Jenis cuti apa?','What kind of leave?')}</h2><div class="tgrid" role="radiogroup">`+TYPES.filter(t=>hasType(S.me,t.k)).map(t=>`<button class="tcard${W.type===t.k?' on':''}" role="radio" aria-checked="${W.type===t.k}" data-act="wtype" data-k="${t.k}">${chip(t.k)}<b>${esc(tn(t.k))}</b><span>${esc(availTxt(t.k))}</span></button>`).join('')+'</div>';
    h+=foot('',`<button class="btn p" data-act="wnext" ${W.type?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);
  }else if(W.step===2){
    const t=T[W.type],cal=t.cnt==='cal';
    const m=W.m||((W.dates[0]||TODAY).slice(0,8)+'01');
    const [y,mo]=m.split('-').map(Number);
    const busy=teamEntries().filter(e=>e.staff_id!==S.me);
    const mineD=new Set(activeMine().flatMap(datesOf));
    const hl=hols();
    h+=`<h2 class="h2 mt8">${x('Bila?','When?')}</h2><p class="ttl n">${chip(W.type)}${esc(tn(W.type))} <button class="lnk" data-act="wstep" data-s="1">${x('Tukar','Change')}</button></p>
<p class="mu">${cal?x(`Tekan hari pertama. ${t.d||''} hari berturut-turut akan diisi; tekan hari lain untuk tukar hari terakhir.`,`Tap the first day. ${t.d||''} days in a row are filled in; tap another day to change the last day.`):x('Tekan tarikh untuk tambah atau buang. Titik kuning: ada staff lain bercuti.','Tap a date to add or remove it. A yellow dot means someone else is off.')}</p>
<div class="card pick" data-swipe="pick"><div class="ctb"><button class="ib" data-act="wm" data-d="-1" aria-label="${x('Bulan lepas','Previous month')}">${ic('l')}</button><h2>${esc(fm(y,mo-1))}</h2><button class="ib" data-act="wm" data-d="1" aria-label="${x('Bulan depan','Next month')}">${ic('r')}</button></div>
<div class="gr swp${SL()}">${DH().map(d=>`<div class="dh">${d}</div>`).join('')}${monthCells(y,mo-1,s=>{
      const rest=!isWork(s)||tooSoon(W.type,s),cls=['dc',hl.has(s)?'hol':rest?'rest':'',peakOf(s)&&W.type==='annual'?'peak':'',W.dates.includes(s)?'on':'',s===TODAY?'today':''].join(' ');
      return `<button class="${cls}" data-act="wday" data-d="${s}" aria-pressed="${W.dates.includes(s)}" aria-label="${esc(fdw(s))}${hl.has(s)?', '+esc(hl.get(s)):rest?', '+x('hari rehat','rest day'):''}"><span class="n">${+s.slice(8)}</span>${busy.some(e=>covers(e,s))||mineD.has(s)?'<i class="dot"></i>':''}</button>`;
    })}</div></div>${W.type==='annual'&&NOTICE()?`<p class="mu">${x(`Cuti tahunan perlu notis ${NOTICE()} hari, jadi tarikh paling awal ialah ${esc(fdw(add(TODAY,NOTICE())))}. Untuk hal mengejut, guna cuti kecemasan.`,`Annual leave needs ${NOTICE()} days' notice, so the earliest date is ${esc(fdw(add(TODAY,NOTICE())))}. For something sudden, use emergency leave.`)}</p>`:''}<p class="mu" role="status">${esc(W.msg||'')}</p>`;
    if(W.dates.length===1&&!cal&&isWork(W.dates[0]))h+=`<div class="seg" role="group">${[['',x('Sehari penuh','Full day')],['am',x('Pagi','Morning')],['pm',x('Petang','Afternoon')]].map(([v,l])=>`<button data-act="whalf" data-v="${v}" aria-pressed="${W.half===v}">${l}</button>`).join('')}</div>`;
    const r={type:W.type,dates:W.dates,half:W.half};
    if(W.dates.length)h+=`<div class="note">${ic('info',18)}<span>${esc(dl(countDays(r)))} ${x('dipilih','selected')}: ${esc(cal?rRange(r):sumDates(W.dates))}</span></div>`;
    h+=peakNote(W.type,W.dates);
    h+=foot(`<button class="btn d" data-act="wstep" data-s="1">${x('Kembali','Back')}</button>`,`<button class="btn p" data-act="wnext" ${countDays(r)?'':'disabled'}>${x('Seterusnya','Continue')}</button>`);
  }else if(W.step===3){
    const r={type:W.type,dates:W.dates,half:W.half};
    const a=avail(S.me,usage(S.myReq),W.type),n=countDays(r),k=T[W.type].from||W.type;
    const others=S.staff.filter(p=>p.id!==S.me);
    const clash=activeMine().find(v=>datesOf(v).some(d=>W.dates.includes(d)));
    h+=`<label class="lbl f" for="w_reason">${x('Sebab','Reason')} <small>(${x('pilihan','optional')})</small></label><textarea class="fi" id="w_reason" data-w="reason" maxlength="500" placeholder="${x('cth. Majlis keluarga di Melaka','e.g. Family wedding in Melaka')}">${esc(W.reason)}</textarea>
<label class="lbl" for="w_si">${x('Pengganti','Stand-in')} <small>(${x('pilihan','optional')})</small></label><select class="fi" id="w_si" data-w="standin"><option value="">${x('Tiada pengganti','No stand-in')}</option>${others.map(p=>`<option value="${p.id}" ${String(W.standin)===String(p.id)?'selected':''}>${esc(tc(p.name))}</option>`).join('')}</select>
<label class="lbl" for="w_ct">${x('No. telefon semasa cuti','Contact number while away')} <small>(${x('pilihan','optional')})</small></label><input class="fi" id="w_ct" data-w="contact" type="tel" inputmode="tel" maxlength="30" value="${esc(W.contact)}" placeholder="012-345 6789">
<p class="lbl">${x('Dokumen sokongan','Supporting document')} <small>(${x('pilihan, cth. slip MC','optional, e.g. MC slip')})</small></p>
<label class="up">${ic('clip',18)}${x('Lampir gambar atau PDF','Attach a photo or PDF')}<input type="file" accept="image/*,application/pdf" multiple data-file="w"></label><div class="files">${FILES.map((f,i)=>`<div class="fil">${ic('doc',18)}${esc(f.name)}<button class="lnk" data-act="wrmf" data-i="${i}">${x('Buang','Remove')}</button></div>`).join('')}</div>
<div class="chk"><h3>${x('Semak sebelum hantar','Check before sending')}</h3><dl><dt>${x('Cuti','Leave')}</dt><dd>${esc(tn(W.type))}</dd><dt>${x('Tarikh','Dates')}</dt><dd>${esc(T[W.type].cnt==='cal'?rRange(r):sumDates(W.dates))}${W.half?` (${half(W.half)})`:''}</dd><dt>${x('Dikira','Counted')}</dt><dd>${esc(dl(n))}</dd><dt>${x('Kembali kerja','Back at work')}</dt><dd>${esc(fdw(backAt(r)))}</dd><dt>${x('Pelulus','Approver')}</dt><dd>${esc(approver())}</dd></dl></div>
${a!=null?`<div class="note">${ic('info',18)}<span${a-n<0?' class="warn"':''}>${x('Baki '+T[k].c+' selepas permohonan ini: ',T[k].c+' balance after this request: ')}${esc(dl(a-n))}.${a-n<0?x(' Melebihi baki anda.',' That is more than you have.'):''}</span></div>`:''}
${peakNote(W.type,W.dates)}${clash?`<div class="note warn">${ic('info',18)}${x('Anda sudah ada cuti pada ','You already have leave on ')}${esc(rRange(clash))}.</div>`:''}
<p class="msg" role="status">${esc(W.msg||'')}</p>`;
    h+=foot(`<button class="btn d" data-act="wstep" data-s="2">${x('Kembali','Back')}</button>`,`<button class="btn p" data-act="wsend">${x('Hantar untuk kelulusan','Send for approval')}</button>`);
  }else{
    h+=`<div class="card done"><div class="ok">${ic('chk',22)}</div><h2>${x('Permohonan dihantar','Request sent')}</h2><p class="mu">${esc(approver())} ${x('boleh lihat sekarang. Jawapan akan muncul di Permohonan saya.','can see it now. The answer will show under My requests.')}${W.msg?' '+esc(W.msg):''}</p><div class="btns mid"><a class="btn p" href="#requests">${x('Permohonan saya','My requests')}</a><button class="btn" data-act="wnew">${x('Mohon lagi','Apply again')}</button></div></div>`;
  }
  return h;
}
function peakNote(type,dates){
  if(type!=='annual')return '';const ps=[...new Set((dates||[]).map(peakOf).filter(Boolean))];if(!ps.length)return '';
  return `<div class="note warn">${ic('info',18)}<span>${x(`${esc(ps.map(p=>p.name).join(', '))} ialah musim sibuk. Cuti tahunan pada masa itu perlu kelulusan bertulis ${esc(approver())} dahulu.`,`${esc(ps.map(p=>p.name).join(', '))} is a peak period. Annual leave then needs ${esc(approver())}'s written approval first.`)}</span></div>`;
}
function wDay(s){
  const t=T[W.type];W.msg='';
  if(t.cnt==='cal'){
    if(!W.dates.length||W._end){const n=t.d||1;W.dates=[];for(let i=0;i<n;i++)W.dates.push(add(s,i));W._end=false;W.msg=n>1?x(`${n} hari diisi dari ${fd(s)}. Tekan hari lain untuk tukar hari terakhir.`,`Filled ${n} days from ${fd(s)}. Tap another day to change the last day.`):''}
    else{const a=W.dates[0];W.dates=[];if(s<a)W.dates.push(s);else for(let v=a;v<=s;v=add(v,1))W.dates.push(v);W._end=true}
  }else{
    if(!isWork(s)){const h=hols().get(s);W.msg=`${fdw(s)}: ${h?h+x(' (cuti umum)',' (public holiday)'):x('Hari rehat','Rest day')}.`}
    else if(tooSoon(W.type,s)&&!W.dates.includes(s))W.msg=x(`${fdw(s)} terlalu awal. Cuti tahunan perlu notis ${NOTICE()} hari. Guna cuti kecemasan untuk hal mengejut.`,`${fdw(s)} is too soon. Annual leave needs ${NOTICE()} days' notice. Use emergency leave for something sudden.`);
    else if(W.dates.includes(s))W.dates=W.dates.filter(d=>d!==s);
    else W.dates=[...W.dates,s].sort();
    if(W.dates.length!==1)W.half='';
  }
}
async function prepFile(f){
  if(/^image\//.test(f.type)&&f.type!=='image/gif'){
    const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
    const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
    const sc=Math.min(1,1600/Math.max(img.width,img.height));
    const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    let q=.82,d=cv.toDataURL('image/jpeg',q);
    while(d.length>1.9e6&&q>.4){q-=.12;d=cv.toDataURL('image/jpeg',q)}
    return {name:f.name.replace(/\.[^.]+$/,'')+'.jpg',mime:'image/jpeg',data:d.split(',')[1]};
  }
  if(f.type!=='application/pdf')throw new Error(x('Lampirkan gambar atau PDF.','Attach a photo or a PDF.'));
  if(f.size>8388608)throw new Error(x('PDF mesti bawah 8 MB. Gambar slip pun boleh.','The PDF must be under 8 MB. A photo of the slip works too.'));
  const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
  return {name:f.name,mime:'application/pdf',data:String(d).split(',')[1]};
}
async function upload(reqId,files){
  const bad=[];
  for(const f of files){try{const p=await prepFile(f);const r=await api('doc',{req_id:reqId,...p});if(r.error)bad.push(f.name+': '+r.error)}catch(e){bad.push(f.name+': '+(e&&e.message||x('tidak dapat dibaca','could not be read')))}}
  return bad;
}
async function wSend(btn){
  btn.disabled=true;btn.textContent=x('Menghantar…','Sending…');W.msg='';
  const ds=[...W.dates].sort();
  const r=await api('request',{type:W.type,dates:ds,start:ds[0],end:ds[ds.length-1],half:W.half,reason:W.reason,standin:W.standin,contact:W.contact}).catch(()=>({error:x('Tidak dapat dihantar. Semak internet dan cuba lagi.',"Couldn't send. Check your connection and try again.")}));
  if(r.error){W.msg=r.error;if(r._status===401)return showLogin();draw(1);return}
  let bad=[];if(FILES.length)bad=await upload(r.id,FILES);
  FILES=[];W=blankW();W.step=4;W.msg=bad.length?x('Sesetengah fail tidak dilampirkan: ','Some files were not attached: ')+bad.join('; '):'';
  await load();
}

