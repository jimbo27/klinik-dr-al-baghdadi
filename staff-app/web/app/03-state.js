/* ---------- state ---------- */
const S={me:null,admin:false,cfg:{approver:'',workdays:[1,2,3,4,5],holidays:[],defaults:{}},staff:[],profile:{join:'',ent:{},adj:{}},myReq:[],docs:[],team:[],all:[],profiles:{},adocs:[],att:null,today:null,sec:null,view:'home',loaded:false};
const blankW=()=>({step:1,type:'',dates:[],half:'',reason:'',standin:'',contact:'',m:''});
let W=blankW(),FILES=[];
let C={view:'month',cur:TODAY.slice(0,8)+'01',sel:TODAY,who:'all'};
let F={sort:'new',types:[],sts:[],year:''};
let HOL=null,PK=null,CPL=null,REP={month:TODAY.slice(0,7),data:null,busy:false};
let PUNCH={busy:false,arm:0,msg:'',ok:false};
let FP={chal:null,at:0,ttl:0,allow:[],scan:false,fail:false,reg:null,keys:null};
let INSTALL=null;

