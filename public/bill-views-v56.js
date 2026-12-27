/* Shared v56 saved-view data model. No DOM, storage, or personal data. */
(function(root) {
  "use strict";
  const types=["all","credit-card","utilities","telecom","insurance","subscription","rent","management","loan","parking","education","tax","vehicle-fee","social-insurance","shopping-installment","other"];
  const choices=Object.freeze({
    type:types,status:["all","unpaid","paid","urgent","overdue","completed"],
    quick:["","today","week","overdue","auto","unpaid-month","month-total"],
    payment:["all","manual","auto"],billing:["all","manual","recurring"],
    amountState:["all","known","pending"],plan:["all","none","subscription","installment"],
    tracking:["all","expense","tracking"],sort:["priority","due","due-desc","amount-desc","amount-asc","type","name","name-desc","payment"],
    secondary:["default","due","due-desc","amount-desc","amount-asc","name","name-desc","type"],
    group:["auto","none","priority","month","type","payment","status"]
  });
  for(const v of Object.values(choices))Object.freeze(v);
  const defaults=Object.freeze({type:"all",status:"all",quick:"",keyword:"",payment:"all",billing:"all",amountState:"all",plan:"all",tracking:"all",dateFrom:"",dateTo:"",minAmount:null,maxAmount:null,sort:"priority",secondary:"default",group:"auto"});
  const MAX_VIEWS=12, MAX_AMOUNT=1e12;
  const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
  const validId=x=>typeof x==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
  function validDate(x) {
    if(typeof x!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;
    const d=new Date(x+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x;
  }
  const invalid=(strict,message)=>{if(strict)throw new Error(message);};
  function config(raw={}, strict=false) {
    if(!object(raw)){invalid(strict,"檢視條件格式不正確。");raw={};}
    const out={...defaults};
    for(const [key,allowed] of Object.entries(choices)){
      if(raw[key]===undefined)continue;
      if(allowed.includes(raw[key]))out[key]=raw[key];
      else invalid(strict,"檢視條件選項不正確。");
    }
    if(raw.keyword!==undefined){
      if(typeof raw.keyword==="string"&&raw.keyword.length<=120)out.keyword=raw.keyword.trim();
      else invalid(strict,"搜尋文字最多 120 字。");
    }
    for(const k of ["dateFrom","dateTo"]){
      if(raw[k]===undefined||raw[k]==="")continue;
      if(validDate(raw[k]))out[k]=raw[k];else invalid(strict,"截止日範圍格式不正確。");
    }
    for(const k of ["minAmount","maxAmount"]){
      if(raw[k]===undefined||raw[k]===null)continue;
      if(typeof raw[k]==="number"&&Number.isFinite(raw[k])&&raw[k]>=0&&raw[k]<=MAX_AMOUNT)out[k]=raw[k];
      else invalid(strict,"金額範圍必須是 0 到 1 兆元的有效數字。");
    }
    if(out.dateFrom&&out.dateTo&&out.dateFrom>out.dateTo){invalid(strict,"截止日開始不得晚於結束。");out.dateFrom=out.dateTo="";}
    if(out.minAmount!==null&&out.maxAmount!==null&&out.minAmount>out.maxAmount){invalid(strict,"最低金額不得高於最高金額。");out.minAmount=out.maxAmount=null;}
    return out;
  }
  function advancedCount(c){
    return ["payment","billing","amountState","plan","tracking"].filter(k=>c[k]!=="all").length+Number(!!c.dateFrom||!!c.dateTo)+Number(c.minAmount!==null||c.maxAmount!==null);
  }
  function matchesAdvanced(card,c,pending) {
    if(c.payment!=="all"&&(card.paymentMethod||"manual")!==c.payment)return false;
    if(c.billing!=="all"&&(card.billingMode||"recurring")!==c.billing)return false;
    if(c.amountState==="known"&&pending||c.amountState==="pending"&&!pending)return false;
    if(c.plan!=="all"&&(card.planType||"none")!==c.plan)return false;
    if(c.tracking==="expense"&&card.trackingOnly||c.tracking==="tracking"&&!card.trackingOnly)return false;
    if((c.dateFrom||c.dateTo)&&!validDate(card.dueDate))return false;
    if(c.dateFrom&&card.dueDate<c.dateFrom||c.dateTo&&card.dueDate>c.dateTo)return false;
    if(c.minAmount!==null||c.maxAmount!==null){
      const amount=Number(card.amount);
      if(pending||!Number.isFinite(amount))return false;
      if(c.minAmount!==null&&amount<c.minAmount||c.maxAmount!==null&&amount>c.maxAmount)return false;
    }
    return true;
  }
  const emptyStore=()=>({version:1,presets:[],defaultId:""});
  const nameKey=s=>s.trim().toLocaleLowerCase("zh-Hant");
  function store(raw,strict=false) {
    if(raw===undefined)return emptyStore();
    if(!object(raw)||raw.version!==1||!Array.isArray(raw.presets)||raw.presets.length>MAX_VIEWS){
      invalid(strict,"常用檢視格式不正確，最多可儲存 12 組。");return emptyStore();
    }
    const out=emptyStore(), ids=new Set(),names=new Set();
    for(const p of raw.presets){
      if(!object(p)||!validId(p.id)||typeof p.name!=="string"||!p.name.trim()||p.name.trim().length>40||!object(p.config)||ids.has(p.id.toLowerCase())||names.has(nameKey(p.name))){
        invalid(strict,"常用檢視含無效或重複的名稱／識別碼。");continue;
      }
      const id=p.id.toLowerCase(),name=p.name.trim();
      let cfg;
      try{cfg=config(p.config,true);}catch(error){invalid(strict,error.message);continue;}
      ids.add(id);names.add(nameKey(name));out.presets.push({id,name,config:cfg});
    }
    if(raw.defaultId!==undefined&&raw.defaultId!==""){
      if(typeof raw.defaultId==="string"&&ids.has(raw.defaultId.toLowerCase()))out.defaultId=raw.defaultId.toLowerCase();
      else invalid(strict,"預設檢視不存在。");
    }
    return out;
  }
  function mergeStores(current,incoming) {
    const a=store(current),b=store(incoming);const out=emptyStore();
    const ids=new Set(),names=new Set();
    for(const p of [...a.presets,...b.presets]){
      if(out.presets.length>=MAX_VIEWS||ids.has(p.id)||names.has(nameKey(p.name)))continue;
      ids.add(p.id);names.add(nameKey(p.name));out.presets.push(p);
    }
    out.defaultId=ids.has(a.defaultId)?a.defaultId:ids.has(b.defaultId)?b.defaultId:"";
    return out;
  }
  function csvCell(value) {
    let s=String(value??"");
    // Prevent spreadsheet formula evaluation of user-entered names/labels.
    if(/^[\s]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  }
  root.PaymentViewModel=Object.freeze({choices,defaults,MAX_VIEWS,MAX_AMOUNT,config,store,emptyStore,nameKey,mergeStores,matchesAdvanced,advancedCount,csvCell});
})(globalThis);
