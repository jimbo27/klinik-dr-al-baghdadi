/* ---------- urgent ---------- */
function vUrgent(){
  if(!S.me)return needStaff(x('Cuti segera','Urgent leave'));
  const ok=isWork(TODAY);
  return `<a class="lnk back" href="#home">${ic('back',18)}${x('Utama','Home')}</a>
<h1 class="h1 mt12">${x('Cuti segera','Urgent leave')}</h1><p class="sub">${x(`Untuk hari ini, ${fdw(TODAY)}, sehari penuh. ${approver()} akan nampak serta-merta sebagai segera. Tambah butiran dan sijil bila anda kembali.`,`For today, ${fdw(TODAY)}, a full day. ${approver()} sees it straight away, marked urgent. Add details and any certificate when you're back.`)}</p>
${ok?'':`<div class="note warn">${ic('info',18)}${x('Hari ini bukan hari kerja.',"Today isn't a working day.")}</div>`}
<p class="lbl">${x('Jenis cuti','Leave type')}</p>${TYPES.filter(t=>t.urg).map(t=>`<button class="opt" role="radio" aria-checked="${W.utype===t.k}" data-act="utype" data-k="${t.k}"><span class="r"></span>${chip(t.k)}${esc(tn(t.k))}<span class="av">${esc(availTxt(t.k))}</span></button>`).join('')}
<label class="lbl" for="u_r">${x('Sebab','Reason')}</label><textarea class="fi" id="u_r" data-w="ureason" maxlength="500" placeholder="${x('cth. Demam sejak semalam','e.g. Fever since last night')}">${esc(W.ureason||'')}</textarea>
<p class="${W.uok?'okmsg':'msg'}" role="status">${esc(W.umsg||'')}</p>
<div class="btns"><button class="btn p" data-act="usend" ${ok&&W.utype?'':'disabled'}>${x('Hantar sekarang','Send now')}</button></div>`;
}
async function uSend(btn){
  btn.disabled=true;
  const r=await api('request',{type:W.utype,dates:[TODAY],start:TODAY,end:TODAY,reason:W.ureason||'',urgent:true}).catch(()=>({error:x('Tidak dapat dihantar.',"Couldn't send.")}));
  if(r.error){W.umsg=r.error;W.uok=false;if(r._status===401)return showLogin();draw(1);return}
  W.utype='';W.ureason='';W.uok=true;W.umsg=x('Dihantar. Semoga cepat sembuh. Buka di Permohonan saya untuk tambah sijil nanti.','Sent. Get well soon. Open it under My requests to add a certificate later.');await load();
}

