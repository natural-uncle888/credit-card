/* Run: node tests/test-regressions.cjs
   No dependencies. Core functions and UI picker logic tested with small DOM doubles. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const {webcrypto} = require("node:crypto");
const root = path.resolve(__dirname,"../public");
const app = fs.readFileSync(path.join(root,"app-v56.js"),"utf8");
const html = fs.readFileSync(path.join(root,"index.html"),"utf8");
const ui = fs.readFileSync(path.join(root,"ui-v53.js"),"utf8");
const css = fs.readFileSync(path.join(root,"ui-v53.css"),"utf8");
const sw = fs.readFileSync(path.join(root,"service-worker.js"),"utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));
const tests = [];
function test(name,fn) {tests.push([name,fn]);}

test("v55 HTML asset order, cache entries, and unique static IDs",()=>{
  assert.match(html,/ui-v53\.css\?v=56/);
  assert.ok(html.indexOf("ui-v53.js?v=56") < html.indexOf("app-v56.js?v=56"));
  assert.match(html,/目前版本 v56/);
  assert.match(manifest.description,/v56/);
  assert.match(sw,/payment-manager-v56-bill-workspace/);
  for (const file of ["app-v56.js","style.css","ui-v53.js","ui-v53.css","cloud.js","cloud.css","workspace-v55.css","bill-workspace-v56.css","bill-views-v56.js","manifest.json","index.html"]) {
    assert.ok(fs.existsSync(path.join(root,file)),file);
    assert.ok(sw.includes(`"./${file}"`),file);
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size);
  assert.equal([...html.matchAll(/<select\b/g)].length,9);
  assert.match(app,/const STORAGE_KEY = "credit-card-reminder-v5"/);
  assert.match(app,/const DB_NAME = "payment-manager-db"/);
  assert.match(app,/const DB_VERSION = 1/);
  assert.match(app,/const SNAPSHOT_ID = "payment-manager-versions-v1"/);
  assert.match(css,/\.v53-native-picker\s*\{/);
  assert.match(css,/input\[type="checkbox"\]:checked::after/);
});
const appCtx = vm.createContext({document:{querySelector:()=>null,querySelectorAll:()=>[]},window:{},console,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob,assert});
vm.runInContext(fs.readFileSync(path.join(root,"bill-views-v56.js"),"utf8"),appCtx);
vm.runInContext(app.replace(/\binitializeApp\(\);\s*$/,""),appCtx);
test("original month-end, leap-year and credit-card weekend calculations",()=>vm.runInContext(`
  assert.equal(addMonthsToDate('2027-01-31',1,31),'2027-02-28');
  assert.equal(addMonthsToDate('2028-01-31',1,31),'2028-02-29');
  assert.equal(moveWeekendToNextBusinessDay('2027-01-02'),'2027-01-04');
`,appCtx));
test("original installment, variable amount, history and forecast logic",()=>vm.runInContext(`
  history=[];
  const bill=normalizeCard({billType:'loan',bankName:'測試',dueDate:'2027-01-31',billingMode:'recurring',amountMode:'fixed',amount:1000,planType:'installment',currentPeriod:1,totalPeriods:2});
  moveToNextBillingCycle(bill);
  assert.equal(bill.dueDate,'2027-02-28');assert.equal(bill.currentPeriod,2);assert.equal(bill.amount,1000);
  moveToNextBillingCycle(bill);
  assert.equal(bill.isPaid,true);assert.equal(bill.cycleCompleted,true);assert.equal(history.length,2);
  const floating=normalizeCard({billType:'utilities',bankName:'測試',dueDate:'2027-01-15',billingMode:'recurring',amountMode:'variable',amount:500});
  moveToNextBillingCycle(floating);assert.equal(floating.amount,0);assert.equal(floating.amountPending,true);
  const tracking=normalizeCard({billType:'shopping-installment',bankName:'測試',dueDate:'2027-01-15',billingMode:'recurring',amountMode:'fixed',trackingOnly:true,amount:500,planType:'installment',currentPeriod:1,totalPeriods:3});
  assert.equal(forecastExpenses(new Date(2026,11,27),[tracking]).reduce((a,b)=>a+b.known,0),0);
`,appCtx));
test("conditional invisible fields are excluded from validation without losing values",()=>vm.runInContext(`
  fields.billType={value:"shopping-installment"}; fields.planType={value:"none"};
  fields.currentPeriod={value:"2"}; fields.totalPeriods={value:"24"}; fields.subscriptionEndDate={value:"2027-02-28"};
  const plan={dataset:{planFields:"installment"},querySelectorAll:()=>[fields.currentPeriod,fields.totalPeriods]};
  const end={dataset:{planFields:"subscription"},querySelectorAll:()=>[fields.subscriptionEndDate]};
  document.querySelectorAll=(selector)=>selector==="[data-plan-fields]"?[plan,end]:[];
  updatePlanFields();assert.equal(plan.hidden,true);assert.equal(fields.totalPeriods.disabled,true);assert.equal(fields.totalPeriods.value,"24");
  fields.planType.value="installment";updatePlanFields();assert.equal(plan.hidden,false);assert.equal(fields.totalPeriods.disabled,false);assert.equal(fields.totalPeriods.required,true);
`,appCtx));
test("Neon writes precede cache; failed cloud writes never update local state",()=>vm.runInContext(`(async()=>{
  const order=[];
  showAppToast=()=>{};
  window.PaymentCloud={save:async()=>{order.push("cloud");},notifyCacheError:()=>order.push("cache-warning"),scopeId:id=>"user:"+id};
  idbSet=async()=>{order.push("cache");};
  assert.equal(await persistPayload({cards:[],history:[],settings:{}}),true);
  assert.equal(order.join(","),"cloud,cache");
  assert.equal(storageId("main"),"user:main");
  assert.equal(storageId("main",true),"main");
  order.length=0;
  window.PaymentCloud.save=async()=>{order.push("cloud-failed");throw new Error("conflict");};
  assert.equal(await persistPayload({cards:[],history:[],settings:{}}),false);
  assert.equal(order.join(","),"cloud-failed");
  order.length=0;
  window.PaymentCloud.save=async()=>order.push("cloud");
  idbSet=async()=>{throw new Error("quota");};
  assert.equal(await persistPayload({cards:[],history:[],settings:{}}),true);
  assert.equal(order.join(","),"cloud,cache-warning");
})()`,appCtx));
test("original encrypted account data round trip",()=>vm.runInContext(`(async()=>{
  const encrypted=await encryptAccountsData([{id:'1',service:'測試',username:'user',password:'sample'}],'sample-master');
  const decoded=await decryptAccountsData(encrypted,'sample-master');
  assert.equal(decoded[0].password,'sample');
  assert.equal(encrypted.algorithm,'AES-GCM');
})()`,appCtx));

class NodeDouble {
  constructor(tag="div") {
    this.tagName=tag.toUpperCase(); this.children=[]; this.attrs={}; this.events={}; this._class=new Set();
    this.classList={add:(...names)=>names.forEach(n=>this._class.add(n)),remove:(...names)=>names.forEach(n=>this._class.delete(n)),contains:n=>this._class.has(n),toggle:(n,on)=>{on?this._class.add(n):this._class.delete(n);}};
    this.dataset={};this.disabled=false;this.hidden=false;this.isConnected=true;this.value="";this.tabIndex=0;this._text="";
  }
  set className(value){this._class=new Set(value.split(/\s+/).filter(Boolean));}
  get className(){return [...this._class].join(" ");}
  set textContent(value){this._text=String(value);this.children=[];}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join("");}
  append(...nodes){nodes.forEach(node=>{node.parentElement=this;this.children.push(node);});}
  prepend(...nodes){nodes.forEach(node=>node.parentElement=this);this.children.unshift(...nodes);}
  replaceChildren(...nodes){this.children=[];this.append(...nodes);}
  get lastElementChild(){return this.children.at(-1);}
  setAttribute(k,v){this.attrs[k]=String(v);}
  getAttribute(k){return this.attrs[k]??null;}
  removeAttribute(k){delete this.attrs[k];}
  addEventListener(type,handler){(this.events[type]??=[]).push(handler);}
  emit(type,event={}){for(const fn of this.events[type]||[])fn({target:this,preventDefault(){},stopPropagation(){},...event});}
  dispatchEvent(event){this.emit(event.type,event);}
  focus(){this.focused=true;}
  scrollIntoView(){}
  closest(){return null;}
  getClientRects(){return [1];}
  findAll(pred){return this.children.flatMap(c=>[...(pred(c)?[c]:[]),...c.findAll(pred)]);}
  querySelector(selector){
    return this.findAll(c=>{
      if(selector==="button:not([disabled])")return c.tagName==="BUTTON"&&!c.disabled;
      if(selector===".is-selected:not([disabled])")return c.classList.contains("is-selected")&&!c.disabled;
      if(selector===".is-today:not([disabled])")return c.classList.contains("is-today")&&!c.disabled;
      return false;
    })[0]||null;
  }
  querySelectorAll(selector){return selector==="button"?this.findAll(c=>c.tagName==="BUTTON"):[];}
}
const docDouble={createElement:tag=>new NodeDouble(tag),addEventListener(){},activeElement:null};
let rafId=0;
const uiCtx=vm.createContext({window:{},document:docDouble,MutationObserver:class{},requestAnimationFrame:fn=>{fn();return ++rafId;},Event,console});
const instrumented = ui.replace("  enhance(document);\n  observer.observe", "  window.__test={openCalendar,openSelect,parseKey,displayValue,commit,setFactory:fn=>{makePicker=fn}}; return;\n  enhance(document);\n  observer.observe");
assert.notEqual(instrumented,ui);
vm.runInContext(instrumented,uiCtx);
const u=uiCtx.window.__test;
let captured;
u.setFactory((control,entry,className)=>{
  const body=new NodeDouble(),actions=new NodeDouble(),close=new NodeDouble("button");
  captured={body,actions,close,className,finish:(value,apply)=>{if(apply)u.commit(control,value);}};
  return captured;
});
function input(type,value,extra={}) {
  const el=new NodeDouble("input");el.type=type;el.setAttribute("type",type);el.value=value;el.required=true;el.min="";el.max="";
  return Object.assign(el,extra);
}
const find=(node,pred)=>node.findAll(pred)[0];

test("date picker parses real dates and displays month values in browsers without month input",()=>{
  assert.equal(u.parseKey("2027-02-30"),null);
  assert.equal(u.parseKey("2028-02-29").day,29);
  const fallback=input("month","2027-01");fallback.type="text";
  assert.equal(u.displayValue(fallback),"2027 年 01 月");
});
test("date panel generates leap days, obeys min/max and commits input/change once",()=>{
  const date=input("date","2028-02-15",{min:"2028-02-02",max:"2028-02-29"});
  let changed=0,entered=0;date.addEventListener("change",()=>changed++);date.addEventListener("input",()=>entered++);
  u.openCalendar(date,{});
  assert.equal(find(captured.body,n=>n.dataset.key==="2028-02-01").disabled,true);
  assert.equal(find(captured.body,n=>n.dataset.key==="2028-02-29").disabled,false);
  assert.equal(find(captured.body,n=>n.dataset.key==="2028-02-30"),undefined);
  find(captured.body,n=>n.dataset.key==="2028-02-29").emit("click");
  assert.equal(date.value,"2028-02-29");assert.equal(changed,1);assert.equal(entered,1);
  u.commit(date,"2028-02-29");assert.equal(changed,1);
});
test("date panel allows month switching, year change and optional clear",()=>{
  const date=input("date","2027-01-20",{required:false});
  u.openCalendar(date,{});
  const year=find(captured.body,n=>n.classList.contains("v53-year-input"));
  year.value="2028"; year.emit("change");
  find(captured.body,n=>n.classList.contains("v53-month-switch")).emit("click");
  find(captured.body,n=>n.dataset.key==="2028-02").emit("click");
  find(captured.body,n=>n.dataset.key==="2028-02-29").emit("click");
  assert.equal(date.value,"2028-02-29");
  find(captured.actions,n=>n.classList.contains("v53-picker-clear")).emit("click");
  assert.equal(date.value,"");
});
test("month picker uses month-only values and honors constraints",()=>{
  const month=input("month","2027-03",{min:"2027-02",max:"2027-11"});month.type="text";
  u.openCalendar(month,{});
  assert.equal(find(captured.body,n=>n.dataset.key==="2027-01").disabled,true);
  assert.equal(find(captured.body,n=>n.dataset.key==="2027-12").disabled,true);
  find(captured.body,n=>n.dataset.key==="2027-05").emit("click");
  assert.equal(month.value,"2027-05");
});
test("custom option list commits underlying select and filters searchable lists",()=>{
  const select=new NodeDouble("select");
  select.options=Array.from({length:10},(_,i)=>({value:String(i),label:`項目 ${i}`,selected:i===0,disabled:i===8}));
  select.selectedOptions=[select.options[0]];select.value="0";
  let changed=0;select.addEventListener("change",()=>changed++);
  u.openSelect(select,{});
  const search=find(captured.body,n=>n.classList.contains("v53-option-search"));
  search.value="項目 3";search.emit("input");
  const options=captured.body.findAll(n=>n.getAttribute("role")==="option");
  assert.equal(options.filter(n=>!n.hidden).length,1);
  assert.equal(options[8].disabled,true);
  options[3].emit("click");assert.equal(select.value,"3");assert.equal(changed,1);
});
test("v55 five primary tabs, relocated task and history panels, and private cloud scope preserved",()=>{
  assert.deepEqual([...html.matchAll(/data-tab="([^"]+)"/g)].map(x=>x[1]),["bills","todo","history","accounts","settings"]);
  assert.deepEqual([...html.matchAll(/data-tab-panel="([^"]+)"/g)].map(x=>x[1]),["bills","todo","accounts","history","settings"]);
  assert.ok(html.indexOf('id="tab-todo"') < html.indexOf('id="priorityDueList"'));
  assert.ok(html.indexOf('id="tab-history"') < html.indexOf('id="futureExpenseList"'));
  assert.ok(html.indexOf('id="tab-settings"') < html.indexOf('id="clearHistoryBtn"'));
  assert.match(html,/data-account-view="list" aria-selected="true"/);
  assert.match(html,/id="accountListPanel" class="account-view-panel active"/);
  assert.doesNotMatch(html,/class="mobile-quick-nav"/);
  assert.match(fs.readFileSync(path.join(root,"cloud.js"),"utf8"),/payment-manager-cloud-v54:/);
  assert.match(app,/payment-manager-v54-legacy-owner-v1/);
  const ws=fs.readFileSync(path.join(root,"workspace-v55.css"),"utf8");
  for(const bp of ["max-width:479px","max-width:767px","min-width:1000px","min-width:1200px"]) assert.ok(ws.includes(bp),bp);
  assert.match(ws,/\.v55-keyboard \.workspace-nav\.tab-nav/);
});
test("v55 exact local date groups, deterministic priority sorting and no input mutation",()=>vm.runInContext(`
  const now=new Date(2026,11,27,23,50);
  const fixtures=[
    {id:"paid",dueDate:"2026-12-20",bankName:"已繳",isPaid:true,amount:800},
    {id:"late",dueDate:"2026-12-25",bankName:"逾期",amount:10},
    {id:"today",dueDate:"2026-12-27",bankName:"今日",amount:20},
    {id:"soon",dueDate:"2026-12-28",bankName:"近日",amount:30},
    {id:"week",dueDate:"2027-01-03",bankName:"七日",amount:40},
    {id:"later",dueDate:"2027-01-04",bankName:"未來",amount:50}
  ];
  assert.equal(getDiffDays("2027-01-03",now),7);
  assert.equal(getDiffDays("2026-12-27",now),0);
  assert.equal(sortBillsForWorkspace(fixtures,"priority",now).map(x=>x.id).join(","),"late,today,soon,week,later,paid");
  assert.equal(fixtures[0].id,"paid");
  assert.equal(sortBillsForWorkspace(fixtures,"due",now)[0].id,"paid");
  assert.equal(sortBillsForWorkspace(fixtures,"amount-desc",now)[0].id,"paid");
  assert.equal(sortBillsForWorkspace(fixtures,"amount-asc",now)[0].id,"late");
  assert.equal(billGroup({dueDate:"2026-12-30"},now),2);
  assert.equal(billGroup({dueDate:"2026-12-31"},now),3);
  assert.equal(billGroup({dueDate:"2027-01-05",cycleCompleted:true},now),5);
`,appCtx));
test("v55 paid group is excluded from select-all until expanded",()=>vm.runInContext(`
  const sample=[{id:"a",dueDate:"2028-01-01",bankName:"A"},{id:"b",dueDate:"2026-12-01",bankName:"B",isPaid:true}];
  paidGroupOpen=false;assert.equal(getSelectableBills(sample).map(x=>x.id).join(","),"a");
  paidGroupOpen=true;assert.equal(getSelectableBills(sample).map(x=>x.id).join(","),"a,b");
  paidGroupOpen=false;
`,appCtx));
test("v55 independent navigation and preserved bill editor destination",()=>vm.runInContext(`
  const makeNode=(data={})=>({dataset:data,hidden:false,attrs:{},classList:{toggle(){}},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];}});
  const main=["bills","todo","history","accounts","settings"];
  const views=["detail","analysis","forecast"];
  for(const tab of main){tabButtons.push(makeNode({tab}));tabPanels.push(makeNode({tabPanel:tab}));}
  for(const view of ["list","form"])billSubtabPanels.push(makeNode({billViewPanel:view}));
  const historyViews=views.map(historyView=>makeNode({historyView}));const historyPanels=views.map(historyViewPanel=>makeNode({historyViewPanel}));
  const month=makeNode(),overview=makeNode(),head=makeNode(), scrolls=[];
  document.querySelectorAll=(q)=>q==="[data-history-view]"?historyViews:q==="[data-history-view-panel]"?historyPanels:q==="[data-bill-overview]"?[overview]:[];
  document.querySelector=(q)=>q==="#historyMonthPanel"?month:q==="#billPageHead"?head:null;
  document.body=makeNode();window.scrollTo=arg=>scrolls.push(arg.top);
  switchBillView("list",{scroll:false});assert.equal(activeMainTab,"bills");assert.equal(tabPanels[0].hidden,false);assert.equal(overview.hidden,false);
  switchBillView("todo",{scroll:false});assert.equal(activeMainTab,"todo");assert.equal(tabPanels[1].hidden,false);
  switchHistoryView("analysis",{scroll:false});assert.equal(activeMainTab,"history");assert.equal(historyPanels[1].hidden,false);assert.equal(historyPanels[0].hidden,true);assert.equal(month.hidden,false);
  switchBillView("forecast",{scroll:false});assert.equal(activeHistoryView,"forecast");assert.equal(month.hidden,true);assert.equal(historyPanels[2].hidden,false);
  switchBillView("form",{scroll:false});assert.equal(activeMainTab,"bills");assert.equal(billSubtabPanels[1].hidden,false);assert.equal(overview.hidden,true);assert.equal(head.hidden,true);
  // Returning from another tab does not close the draft.
  switchTab("todo",{scroll:false});switchTab("bills",{scroll:false});assert.equal(activeBillView,"form");
  billReturn={tab:"todo",scroll:250};returnFromBillForm();assert.equal(activeMainTab,"todo");assert.equal(activeBillView,"list");assert.equal(billReturn,null);assert.equal(scrolls.at(-1),250);
`,Object.assign(appCtx,{requestAnimationFrame:fn=>fn()})));
test("v56 advanced filters combine amount, due-date, payment, plan and tracking boundaries",()=>vm.runInContext(`{
  const candidate={billType:"loan",paymentMethod:"auto",billingMode:"recurring",amount:1200,dueDate:"2027-01-31",planType:"installment",trackingOnly:false};
  const range=V56.config({payment:"auto",billing:"recurring",amountState:"known",plan:"installment",tracking:"expense",dateFrom:"2027-01-01",dateTo:"2027-01-31",minAmount:1200,maxAmount:1200},true);
  assert.equal(V56.advancedCount(range),7);
  assert.equal(V56.matchesAdvanced(candidate,range,false),true);
  assert.equal(V56.matchesAdvanced(candidate,range,true),false);
  for(const changed of [{paymentMethod:"manual"},{billingMode:"manual"},{amount:1199},{amount:1201},{dueDate:"2027-02-01"},{dueDate:""},{planType:"none"},{trackingOnly:true}])assert.equal(V56.matchesAdvanced({...candidate,...changed},range,false),false);
  assert.equal(V56.matchesAdvanced({...candidate,amount:0},V56.config({amountState:"known",minAmount:0,maxAmount:0}),false),true);
  assert.throws(()=>V56.config({dateFrom:"2027-02-30"},true),/截止日/);
  assert.throws(()=>V56.config({dateFrom:"2027-03-01",dateTo:"2027-02-01"},true),/開始/);
  assert.throws(()=>V56.config({minAmount:2,maxAmount:1},true),/最低/);
  assert.throws(()=>V56.config({maxAmount:Infinity},true),/有效數字/);
  assert.throws(()=>V56.config({group:"random"},true),/選項/);
}`,appCtx));
test("v56 named views are canonical, validated, merged without overwriting current views",()=>vm.runInContext(`{
  const id1="aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",id2="bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",id3="cccccccc-cccc-cccc-cccc-cccccccccccc";
  const saved=V56.store({version:1,presets:[{id:id1,name:"  每月待繳  ",config:{quick:"unpaid-month",group:"month",sort:"due"}}],defaultId:id1},true);
  assert.equal(saved.presets[0].name,"每月待繳");assert.equal(saved.presets[0].config.maxAmount,null);
  const imported={version:1,presets:[{id:id2,name:"每月待繳",config:{}},{id:id3,name:"自動繳費",config:{payment:"auto"}}],defaultId:id3};
  const merged=V56.mergeStores(saved,imported);
  assert.equal(merged.presets.length,2);assert.equal(merged.defaultId,id1);assert.equal(merged.presets[0].config.quick,"unpaid-month");
  assert.throws(()=>V56.store({...saved,defaultId:id2},true),/預設/);
  assert.throws(()=>V56.store({...saved,presets:[...saved.presets,{id:id2,name:"每月待繳",config:{}}]},true),/重複/);
  assert.throws(()=>V56.store({...saved,presets:Array.from({length:13},()=>saved.presets[0])},true),/12/);
  assert.equal(V56.store(undefined).presets.length,0);
}`,appCtx));
test("v56 primary and secondary sorting, independent grouping, and deterministic amount pending placement",()=>vm.runInContext(`{
  const a={id:"a",bankName:"A",amount:500,dueDate:"2027-02-01",billType:"other",paymentMethod:"manual"};
  const b={id:"b",bankName:"B",amount:500,dueDate:"2027-01-10",billType:"other",paymentMethod:"auto"};
  const c={id:"c",bankName:"C",amount:100,dueDate:"2027-01-20",billType:"rent",paymentMethod:"auto",isPaid:true};
  const d={id:"d",bankName:"D",amount:0,amountPending:true,dueDate:"2027-01-01"};
  assert.equal(sortBillsForWorkspace([a,b,c,d],"amount-desc",new Date(),"name-desc").map(x=>x.id).join(","),"b,a,c,d");
  assert.equal(sortBillsForWorkspace([a,b,c,d],"amount-asc").map(x=>x.id).join(","),"c,b,a,d");
  assert.equal(sortBillsForWorkspace([a,b,c],"due-desc").map(x=>x.id).join(","),"a,c,b");
  assert.equal(groupSortedBills([a,c,b],V56.config({group:"month"})).map(x=>x.id).join(","),"c,b,a");
  assert.equal(groupSortedBills([b,c,a],V56.config({group:"status"})).map(x=>x.id).join(","),"b,a,c");
  assert.equal(effectiveGroup(V56.config({sort:"amount-desc"})),"none");
  assert.equal(effectiveGroup(V56.config({sort:"amount-desc",group:"priority"})),"priority");
  assert.equal(isPaidCollapsibleGroup(c,V56.config({group:"month"})),false);
  assert.equal(isPaidCollapsibleGroup(c,V56.config({group:"status"})),true);
}`,appCtx));
test("v56 CSV quotes and guards spreadsheet formulas, no vault fields in exported row schema",()=>{
  assert.equal(vm.runInContext('V56.csvCell("a,b")',appCtx),'"a,b"');
  assert.equal(vm.runInContext('V56.csvCell("a\\\"b")',appCtx),'"a""b"');
  for(const dangerous of ["=1+1"," +1","-2","@SUM(1)","\tA"])assert.equal(vm.runInContext("V56.csvCell("+JSON.stringify(dangerous)+")",appCtx),'"\''+dangerous+'"');
  const exportBody=app.slice(app.indexOf("async function exportFilteredBillCSV"),app.indexOf("function getDisplayName(card)"));
  assert.doesNotMatch(exportBody,/card\.(note|paymentAccount)|encryptedAccounts|legacyAccounts/);
});
test("v56 view edits use cloud write; canceled or unsuccessful edits cannot create phantom views",()=>vm.runInContext(`(async()=>{
  const before=settings,save=saveState,renderViews=renderSavedBillViews;
  try{
    settings={};let writes=0;
    saveState=async()=>{writes++;return false;};renderSavedBillViews=()=>{};
    const id="dddddddd-dddd-dddd-dddd-dddddddddddd",payload={version:1,presets:[{id,name:"測試",config:V56.defaults}],defaultId:id};
    assert.equal(await saveBillViews(payload),false);assert.equal(settings.billViews,undefined);
    saveState=async()=>{writes++;return true;};assert.equal(await saveBillViews(payload),true);assert.equal(settings.billViews.defaultId,id);assert.equal(writes,2);
    const previous=JSON.stringify(settings);
    applyBillConfig({group:"month",sort:"due-desc",payment:"auto"},{render:false,persist:false});
    assert.equal(workspaceFilters.payment,"auto");assert.equal(billGroupMode,"month");assert.equal(JSON.stringify(settings),previous);assert.equal(writes,2);
  }finally{settings=before;saveState=save;renderSavedBillViews=renderViews;workspaceFilters={...V56.defaults};billGroupMode="auto";billSecondarySort="default";}
})()`,appCtx));
test("v56 integrated list filtering, view application and device preference scope",()=>{
  const fields={"#filterSelect":{value:"all"},"#typeFilterSelect":{value:"all"},"#searchInput":{value:""},"#billSortSelect":{value:"priority"}};
  const prefs=new Map();
  const ctx=vm.createContext({document:{querySelector:q=>fields[q]||null,querySelectorAll:()=>[]},window:{PaymentCloud:{scopeId:id=>"owner-a:"+id}},localStorage:{getItem:k=>prefs.get(k)||null,setItem:(k,v)=>prefs.set(k,v)},assert,console,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob});
  vm.runInContext(fs.readFileSync(path.join(root,"bill-views-v56.js"),"utf8"),ctx);
  vm.runInContext(app.replace(/\binitializeApp\(\);\s*$/,""),ctx);
  vm.runInContext(`
    cards=[{id:"x",bankName:"平日電費",billType:"utilities",dueDate:"2027-01-10",amount:500,paymentMethod:"auto",billingMode:"recurring",note:"測試關鍵字"},{id:"y",bankName:"另一筆",billType:"utilities",dueDate:"2027-01-20",amount:900,paymentMethod:"manual",billingMode:"manual",note:"測試關鍵字"},{id:"z",bankName:"手機",billType:"telecom",dueDate:"2027-01-15",amount:800,paymentMethod:"auto",note:"測試關鍵字"}];
    applyBillConfig({type:"utilities",keyword:"測試關鍵字",payment:"auto",minAmount:400,maxAmount:600,sort:"amount-desc",group:"month"},{render:false,persist:false});
    assert.equal(getFilteredCards().map(c=>c.id).join(","),"x");
    setUiPreference("bill-density","compact");
    assert.equal(getUiPreference("bill-density","comfortable"),"compact");
    assert.equal(scopedUiKey("bill-density"),"owner-a:payment-manager-ui-v56:bill-density");
    window.PaymentCloud.scopeId=id=>"owner-b:"+id;
    assert.equal(getUiPreference("bill-density","comfortable"),"comfortable");
    assert.equal(scopedUiKey("bill-density"),"owner-b:payment-manager-ui-v56:bill-density");
  `,ctx);
});
(async()=>{let n=0;for(const [name,fn] of tests){await fn();console.log("PASS",name);n++;}console.log(`${n}/${tests.length} checks passed`);})().catch(error=>{console.error(error);process.exitCode=1;});
