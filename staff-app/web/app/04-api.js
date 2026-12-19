/* ---------- api ---------- */
function call(url,body){
  const o={method:body?'POST':'GET',credentials:'same-origin',headers:{'X-Req':'1','X-Lang':LANG}};
  if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}
  return fetch(url,o).then(r=>r.json().catch(()=>({})).then(j=>{if(j&&j.error)j.error=tr(j.error);return Object.assign(j,{_status:r.status})}));
}
const api=(p,b)=>call('/api/leave/'+p,b);
const adm=(p,b)=>call('/api/admin/leave/'+p,b);

