/* ---------- app settings (theme, text size, language, vibration, notifications) ---------- */
// Theme, text size and vibration belong to this phone. Language is kept on the phone and, for staff,
// on the server too, so notifications arrive in it. Notification choices are kept on the server.
const PREF={get:k=>lsGet('sa_'+k),set:(k,v)=>lsSet('sa_'+k,v)};
let PRS={d:null,busy:false};
const buzz=ms=>{if(PREF.get('buzz')!=='off'&&navigator.vibrate)navigator.vibrate(ms)};
function applyLook(){
  const r=document.documentElement,t=PREF.get('theme'),z=PREF.get('size');
  if(t==='light'||t==='dark'||t==='gold')r.dataset.theme=t;else delete r.dataset.theme;
  if(z==='l'||z==='xl')r.dataset.size=z;else delete r.dataset.size;
  const m=document.querySelector('meta[name=theme-color]');
  if(m)requestAnimationFrame(()=>{const c=getComputedStyle(document.body).backgroundColor;if(c)m.content=c});
}
applyLook();
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!PREF.get('theme')||PREF.get('theme')==='auto')applyLook()})}catch(e){}
async function loadPrefs(){if(PRS.busy||!S.me)return;PRS.busy=true;const r=await call('/api/prefs').catch(()=>null);PRS.busy=false;PRS.d=r&&!r.error?r:{lang:LANG,mute:[]};
  // a phone that never chose keeps what the server knows, so a new phone picks up the language they chose before
  if(!PREF.get('lang')&&PRS.d.lang!==LANG){setLang(PRS.d.lang,true);return}
  if(S.view==='prefs')draw(1)}
function setLang(l,quiet){
  LANG=l==='ms'?'ms':'en';PREF.set('lang',LANG);PV.lang=LANG;
  if(S.me&&!quiet)call('/api/prefs',{lang:LANG}).then(v=>{if(!v.error)PRS.d=v});
  chrome();draw(1);
}
const segP=(name,cur,opts)=>`<div class="seg m0 n${opts.length}" role="group" aria-label="${esc(name)}">${opts.map(([v,l])=>`<button type="button" data-act="prefset" data-k="${name}" data-v="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
const swP=(k,on,title,sub)=>`<label class="swr"><span><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span><input type="checkbox" role="switch" data-pref="${k}" ${on?'checked':''}></label>`;
function vPrefs(){
  const th=PREF.get('theme')||'auto',sz=PREF.get('size')||'m';
  let h=`<h1 class="h1">${x('Tetapan app','App settings')}</h1><p class="sub">${x('Tema, saiz teks dan getaran hanya untuk telefon ini.','Theme, text size and vibration are for this phone only.')}</p>`;
  h+=`<h2 class="h2">${x('Rupa','Look')}</h2><div class="card prf">
<p class="lbl f">${x('Tema','Theme')}</p>${segP('theme',th,[['auto',x('Ikut telefon','Automatic')],['light',x('Cerah','Light')],['dark',x('Gelap','Dark')],['gold',x('Emas','Gold')]])}
<p class="hint2">${th==='gold'?x('Emas: hitam dan emas, seperti laman web klinik.',"Gold: black and gold, like the clinic's website."):x('Ikut telefon bertukar sendiri antara cerah dan gelap mengikut tetapan telefon anda.',"Automatic switches between light and dark with your phone's setting.")}</p>
<p class="lbl">${x('Saiz teks','Text size')}</p>${segP('size',sz,[['m',x('Biasa','Standard')],['l',x('Besar','Large')],['xl',x('Lebih besar','Larger')]])}
<p class="prv">${x('Beginilah rupa teks dalam app.','This is how text looks in the app.')}</p></div>`;
  h+=`<h2 class="h2">${x('Bahasa','Language')}</h2><div class="card prf">${segP('lang',LANG,[['en','English'],['ms','Bahasa Melayu']])}
<p class="hint2">${S.me?x('Notifikasi anda juga akan datang dalam bahasa ini. Slip gaji kekal dalam Bahasa Inggeris.','Your notifications come in this language too. Payslips stay in English.'):x('Skrin pengurus kekal dalam Bahasa Inggeris.','Manager screens stay in English.')}</p></div>`;
  if(S.me){
    if(!PRS.d)loadPrefs();
    const mute=PRS.d?PRS.d.mute:[],on=k=>!mute.includes(k),dis=PRS.d?'':' aria-busy="true"';
    h+=`<h2 class="h2">${x('Notifikasi','Notifications')}</h2><div class="card">${pushCardBody('staff')}</div>`;
    h+=`<div class="card prf sws"${dis}>${swP('leave',on('leave'),x('Keputusan cuti','Leave decisions'),x('Diluluskan, tidak diluluskan, dibatalkan, atau hari dikembalikan','Approved, not approved, cancelled, or a day given back'))}${swP('payslip',on('payslip'),x('Slip gaji','Payslips'),x('Bila slip gaji baharu sudah sedia','When a new payslip is ready'))}${swP('shift',on('shift'),x('Perubahan syif','Shift changes'),x('Bila pengurus menukar syif anda dalam dua minggu akan datang','When your manager changes a shift in the next two weeks'))}
<p class="hint2">${x('Notis klinik tutup dan peringatan clock out pada 10:30 malam sentiasa dihantar.','Clinic closures and the 10:30pm clock-out reminder always come through.')}</p></div>`;
  }
  h+=fpPrefsCard();
  h+=`<h2 class="h2">${x('Clock in','Clocking in')}</h2><div class="card prf sws">${swP('buzz',PREF.get('buzz')!=='off',x('Getar','Vibrate'),x('Telefon bergetar sedikit bila clock in atau clock out berjaya','A short buzz when a clock-in or clock-out goes through'))}</div>`;
  h+=`<p class="mu center mt16">${x('Versi','Version')} ${esc((document.querySelector('meta[name=app-version]')||{}).content||'')}</p>`;
  return h;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act=prefset]');if(!b)return;
  const k=b.dataset.k,v=b.dataset.v;
  if(k==='lang'){if(v!==LANG)setLang(v);flash(v==='ms'?'Bahasa ditukar ke Bahasa Melayu.':'Language changed to English.');return}
  PREF.set(k,v);applyLook();draw(1);
});
document.addEventListener('change',e=>{
  const k=e.target.dataset&&e.target.dataset.pref;if(!k)return;
  if(k==='buzz'){PREF.set('buzz',e.target.checked?'on':'off');if(e.target.checked)buzz(30);return}
  if(!PRS.d)return;
  const mute=new Set(PRS.d.mute);e.target.checked?mute.delete(k):mute.add(k);
  const prev=PRS.d.mute;PRS.d.mute=[...mute].sort();
  call('/api/prefs',{mute:PRS.d.mute}).then(v=>{if(v.error){PRS.d.mute=prev;flash(v.error);draw(1);return}PRS.d=v;flash(x('Disimpan.','Saved.'))}).catch(()=>{PRS.d.mute=prev;flash(x('Tiada sambungan. Cuba lagi.','No connection. Try again.'));draw(1)});
});
