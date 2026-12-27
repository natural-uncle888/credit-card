/* Optional real-browser checks. Run with Playwright/Chromium installed:
   npm install --no-save playwright && npx playwright install chromium
   node tests/browser-smoke.cjs
   Uses ONLY local synthetic fixtures and intercepted APIs, not production. */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const root = path.resolve(__dirname,"../public");
const type = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json",".png":"image/png"};
const date = (offset) => {
  const d=new Date();d.setDate(d.getDate()+offset);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
};
const fixture = () => ({cards:[
  {id:"overdue",billType:"other",bankName:"測試逾期",dueDate:date(-2),billingMode:"manual",amountMode:"fixed",amount:850},
  {id:"today",billType:"other",bankName:"測試今日",dueDate:date(0),billingMode:"manual",amountMode:"fixed",amount:1200},
  {id:"upcoming",billType:"telecom",bankName:"測試近期",dueDate:date(3),billingMode:"recurring",amountMode:"fixed",amount:500},
  {id:"paid",billType:"other",bankName:"測試已繳",dueDate:date(-3),billingMode:"manual",amountMode:"fixed",amount:100,isPaid:true}
],history:[],encryptedAccounts:null,settings:{}});
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://127.0.0.1");
  const target=path.resolve(root,"."+ (u.pathname==="/"?"/index.html":u.pathname));
  if(!target.startsWith(root+path.sep)||!fs.existsSync(target)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{"Content-Type":type[path.extname(target)]||"application/octet-stream"});
  fs.createReadStream(target).pipe(res);
});
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const address="http://127.0.0.1:"+server.address().port;
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
    for(const width of [360,390,600,768,1024,1280,1920]){
      let revision=1,state=fixture();
      const context=await browser.newContext({viewport:{width,height:850},serviceWorkers:"block",permissions:[]});
      const page=await context.newPage();const errors=[];
      page.on("pageerror",error=>errors.push(error.message));
      await page.route("https://accounts.google.com/**",route=>route.abort());
      await page.route("**/api/session",route=>route.fulfill({json:{clientId:"sample.apps.googleusercontent.com",user:{id:"synthetic-user",email:"sample@example.test"}}}));
      await page.route("**/api/state**",async route=>{
        if(route.request().method()==="PUT"){const body=route.request().postDataJSON();assert.equal(body.expectedRevision,revision);state=body.state;revision++;await route.fulfill({json:{ok:true,revision,exists:true}});}
        else await route.fulfill({json:{exists:true,revision,state,updatedAt:new Date().toISOString()}});
      });
      await page.goto(address);await page.locator("#cardList .bill-card").first().waitFor();
      assert.equal(await page.locator("#cardList .group-5").getAttribute("open"),null);
      assert.equal(await page.locator("#billBulkToolbar").isVisible(),false);
      await page.locator("#billSelectionMode").click();assert.equal(await page.locator("#billBulkToolbar").isVisible(),true);
      await page.locator("#selectAllBills").check();assert.match(await page.locator("#selectedBillsCount").innerText(),/已選 3 筆/);
      await page.locator("#billSelectionMode").click();
      await page.locator("#openBillFilters").click();await page.locator(".v56-filter-dialog").waitFor();
      assert.ok(await page.locator(".v56-filter-dialog .v53-picker-trigger").count()>=9);
      await page.locator(".v56-filter-dialog summary").click();
      await page.locator(".v56-filter-dialog input[name=minAmount]").fill("900");
      await page.locator(".v56-filter-dialog input[name=maxAmount]").fill("100");
      await page.locator(".v56-filter-dialog").getByRole("button",{name:"套用",exact:true}).click();
      assert.match(await page.locator(".v56-dialog-error").innerText(),/最低金額/);
      await page.locator(".v56-filter-dialog input[name=maxAmount]").fill("1300");
      await page.locator(".v56-filter-dialog").getByRole("button",{name:"套用",exact:true}).click();
      await page.locator(".v56-filter-dialog").waitFor({state:"hidden"});assert.equal(await page.locator("#cardList .bill-card").count(),1);
      await page.locator("#saveBillView").click();await page.locator(".v56-name-dialog input").fill("測試清單");
      await page.locator(".v56-name-dialog").getByRole("button",{name:"儲存檢視",exact:true}).click();
      await page.locator("#savedBillViews [data-view-id]").waitFor();assert.equal(state.settings.billViews.presets[0].name,"測試清單");
      await page.locator("#resetBillFilters").click();assert.equal(await page.locator("#cardList .bill-card").count(),4);
      await page.locator("#savedBillViews [data-view-id]").click();assert.equal(await page.locator("#cardList .bill-card").count(),1);
      await page.locator("#resetBillFilters").click();
      await page.locator("#displayBillPrefs").click();await page.locator(".v56-workspace-dialog").getByRole("button",{name:"套用",exact:true}).click();
      await page.locator(".v56-workspace-dialog").waitFor({state:"hidden"});
      if(width>=768){
        await page.locator('[data-bill-layout="cards"]').click();assert.equal(await page.locator("#cardList").getAttribute("data-layout"),"cards");
        await page.locator('[data-bill-layout="list"]').click();
      }
      await page.locator('[data-tab="todo"]').click();assert.equal(await page.locator("#priorityDueList").isVisible(),true);
      await page.locator('[data-home-detail-id="overdue"]').click();await page.locator(".bill-detail-dialog").waitFor();
      await page.locator('.bill-detail-dialog [data-dialog-action="close"]').click();await page.locator(".bill-detail-dialog").waitFor({state:"hidden"});
      await page.locator('[data-tab="history"]').click();assert.equal(await page.locator("#historyList").isVisible(),true);
      await page.locator('[data-history-view="analysis"]').click();assert.equal(await page.locator("#historyCategoryList").isVisible(),true);
      await page.locator('[data-history-view="forecast"]').click();assert.equal(await page.locator("#futureExpenseList").isVisible(),true);
      await page.locator('[data-tab="accounts"]').click();await page.locator("#accountVaultPassword").fill("fake-password-123");
      await page.locator("#unlockAccountBtn").click();await page.locator("#accountListPanel").waitFor();
      assert.equal(await page.locator("#accountFormDetails").isVisible(),false);assert.ok(state.encryptedAccounts);
      await page.locator('[data-tab="settings"]').click();assert.equal(await page.locator("#exportBtn").isVisible(),true);
      await page.locator('[data-tab="bills"]').click();await page.locator("[data-new-bill]").click();assert.equal(await page.locator("#cardForm").isVisible(),true);
      await page.locator("[data-bill-back]").click();await page.locator("#cardList").waitFor();
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(overflow<=2,"Horizontal overflow at "+width+": "+overflow);assert.deepEqual(errors,[]);
      console.log("PASS browser workspace at "+width+"px");await context.close();
    }
  }finally{await browser?.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
