/* Run: node tests/test-regressions.cjs
   No dependencies. Core functions and UI picker logic tested with small DOM doubles. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const {webcrypto} = require("node:crypto");
const root = path.resolve(__dirname,"../public");
const app = fs.readFileSync(path.join(root,"app-v55.js"),"utf8");
const html = fs.readFileSync(path.join(root,"index.html"),"utf8");
const ui = fs.readFileSync(path.join(root,"ui-v53.js"),"utf8");
const css = fs.readFileSync(path.join(root,"ui-v53.css"),"utf8");
const sw = fs.readFileSync(path.join(root,"service-worker.js"),"utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));
const tests = [];
function test(name,fn) {tests.push([name,fn]);}

test("v55 HTML asset order, cache entries, and unique static IDs",()=>{
  assert.match(html,/ui-v53\.css\?v=55/);
  assert.ok(html.indexOf("ui-v53.js?v=55") < html.indexOf("app-v55.js?v=55"));
  assert.match(html,/目前版本 v55/);
  assert.match(manifest.description,/v55/);
  assert.match(sw,/payment-manager-v55-workspace/);
  for (const file of ["app-v55.js","style.css","ui-v53.js","ui-v53.css","cloud.js","cloud.css","workspace-v55.css","manifest.json","index.html"]) {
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
(async()=>{let n=0;for(const [name,fn] of tests){await fn();console.log("PASS",name);n++;}console.log(`${n}/${tests.length} checks passed`);})().catch(error=>{console.error(error);process.exitCode=1;});
