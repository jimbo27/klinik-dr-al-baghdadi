/* ---------- signing payslips when they're published ---------- */
// The manager signs once with a finger; the signature is kept and offered again next month.
// Signing again saves a new one; payslips already published keep the signature they went out with.
let SIG={cur:undefined,redraw:false,go:null,title:'',staff:false};
const PAD={strokes:0,box:null};
function sigMsg(t){const m=$('sgMsg');if(m)m.textContent=t;else flash(t)}
async function signSheet(title,go,staff){
  SIG.title=title;SIG.go=go;SIG.redraw=false;SIG.staff=!!staff;
  if(staff)return staffSignDraw();
  if(SIG.cur===undefined){const r=await call('/api/admin/pay/sig').catch(()=>null);SIG.cur=r&&!r.error?r.sig:null}
  sigDraw();
}
function sigDraw(){
  const c=SIG.cur,useSaved=c&&!SIG.redraw;
  openSheet(`<div class="sh"><h2>Sign and publish</h2><button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>
<p class="mu">${esc(SIG.title)}. Your signature and today's date go in the <b>Prepared by</b> box on each payslip.</p>
${useSaved?`<div class="sgbox saved"><img src="${esc(c.png)}" alt="Your saved signature"></div><p class="hint2">Your signature from ${esc(fts(c.created_at))}. <button class="lnk" type="button" data-act="sgnew">Sign again</button></p>`
:`<div class="sgbox"><canvas id="sgc" aria-label="Signature pad. Sign with your finger."></canvas><span class="sgx">Sign here</span></div><p class="hint2"><button class="lnk" type="button" data-act="sgclear">Clear</button>${c?` · <button class="lnk" type="button" data-act="sgold">Use my saved signature</button>`:''}</p>`}
<p class="msg" id="sgMsg" role="status"></p>
<div class="btns mb0"><button class="btn p" data-act="sggo">${ic('chk',18)}Sign and publish</button></div>`);
  if(!useSaved)setTimeout(padInit,30);
}
// staff confirming their payslip: a fresh signature each month, and an explicit agreement
function staffSignDraw(){
  openSheet(`<div class="sh"><h2>${x('Tandatangan slip gaji','Sign your payslip')}</h2><button class="x" data-act="close" aria-label="${x('Tutup','Close')}">${ic('x')}</button></div>
<p class="mu">${esc(SIG.title)}</p>
<label class="cb agr"><input type="checkbox" id="sgAgree">${x('Saya telah menerima dan menyemak slip gaji ini, dan saya bersetuju dengannya.',"I've received and checked this payslip, and I agree with it.")}</label>
<div class="sgbox"><canvas id="sgc" aria-label="${x('Ruang tandatangan. Tandatangan dengan jari anda.','Signature pad. Sign with your finger.')}"></canvas><span class="sgx">${x('Tandatangan di sini','Sign here')}</span></div><p class="hint2"><button class="lnk" type="button" data-act="sgclear">${x('Padam','Clear')}</button></p>
<p class="msg" id="sgMsg" role="status"></p>
<div class="btns mb0"><button class="btn p" data-act="sggo">${ic('chk',18)}${x('Tandatangan untuk sahkan','Sign to confirm')}</button></div>`);
  setTimeout(padInit,30);
}
function padInit(){
  const cv=$('sgc');if(!cv)return;
  const r=cv.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
  cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);
  const g=cv.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#1b2f6b';
  PAD.strokes=0;PAD.box=null;
  let pts=null,w=2.4;
  const at=e=>{const b=cv.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top,t:e.timeStamp}};
  const grow=p=>{const b=PAD.box||{x0:p.x,y0:p.y,x1:p.x,y1:p.y};PAD.box={x0:Math.min(b.x0,p.x),y0:Math.min(b.y0,p.y),x1:Math.max(b.x1,p.x),y1:Math.max(b.y1,p.y)}};
  cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);pts=[at(e)];grow(pts[0]);cv.parentNode.classList.add('inked');
    g.beginPath();g.fillStyle='#1b2f6b';g.arc(pts[0].x,pts[0].y,1.2,0,7);g.fill()};
  cv.onpointermove=e=>{if(!pts)return;const p=at(e),q=pts[pts.length-1],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<1.2)return;
    // a little thinner when the finger moves fast, like ink
    const v=d/Math.max(1,p.t-q.t);w=w*.7+Math.max(1.4,Math.min(3.2,3.4-v*1.1))*.3;
    const m={x:(q.x+p.x)/2,y:(q.y+p.y)/2},pm=pts.length>1?{x:(pts[pts.length-2].x+q.x)/2,y:(pts[pts.length-2].y+q.y)/2}:q;
    g.lineWidth=w;g.beginPath();g.moveTo(pm.x,pm.y);g.quadraticCurveTo(q.x,q.y,m.x,m.y);g.stroke();pts.push(p);grow(p)};
  const end=()=>{if(pts){PAD.strokes++;pts=null}};
  cv.onpointerup=end;cv.onpointercancel=end;
}
function padPng(){
  const cv=$('sgc'),b=PAD.box;if(!cv||!b||!PAD.strokes)return null;
  const box=cv.getBoundingClientRect(),k=cv.width/box.width,pad=8;
  const x0=Math.max(0,(b.x0-pad)*k),y0=Math.max(0,(b.y0-pad)*k),x1=Math.min(cv.width,(b.x1+pad)*k),y1=Math.min(cv.height,(b.y1+pad)*k);
  if(x1-x0<30*k&&y1-y0<12*k)return null;
  const h=Math.min(180,Math.round(y1-y0)),s=h/(y1-y0),out=document.createElement('canvas');
  out.width=Math.max(1,Math.round((x1-x0)*s));out.height=Math.max(1,h);
  out.getContext('2d').drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,out.width,out.height);
  return out.toDataURL('image/png');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act=sgnew],[data-act=sgold],[data-act=sgclear],[data-act=sggo]');if(!b)return;
  const a=b.dataset.act;
  if(a==='sgnew'){SIG.redraw=true;sigDraw();return}
  if(a==='sgold'){SIG.redraw=false;sigDraw();return}
  if(a==='sgclear'){const box=b.closest('.pn').querySelector('.sgbox');if(box)box.classList.remove('inked');padInit();sigMsg('');return}
  let p;
  if(SIG.staff){const ag=$('sgAgree');if(!ag||!ag.checked)return sigMsg(x('Tandakan kotak untuk sahkan anda bersetuju.','Tick the box to confirm you agree.'));const png=padPng();if(!png)return sigMsg(x('Tandatangan dalam kotak dahulu.','Sign in the box first.'));p={png,agree:true}}
  else if(SIG.cur&&!SIG.redraw)p={sig_id:SIG.cur.id};
  else{const png=padPng();if(!png)return sigMsg('Sign in the box first.');p={sig:{png}}}
  b.disabled=true;sigMsg(SIG.staff?x('Menghantar…','Sending…'):'Publishing…');SIG.go(p,b);
});
document.addEventListener('change',e=>{if(e.target.id==='sgAgree'&&e.target.checked)sigMsg('')});
