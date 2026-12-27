/* Optional real Chromium acceptance test: node tests/browser-smoke.cjs
   Requires playwright with Chromium available. TEST_CHROMIUM may set its executable path. */
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path"),fs=require("node:fs"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const mime={".html":"text/html;charset=utf-8",".css":"text/css",".js":"text/javascript",".json":"application/json",".png":"image/png"};
const server=http.createServer((request,response)=>{
  const file=path.resolve(root,"."+new URL(request.url,"http://localhost").pathname.replace(/\/$/,"/index.html"));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){response.writeHead(404).end();return;}
  response.setHeader("Content-Type",mime[path.extname(file)]||"application/octet-stream");
  fs.createReadStream(file).pipe(response);
});
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let browser;
  try {
    browser=await chromium.launch({headless:true,...(process.env.TEST_CHROMIUM?{executablePath:process.env.TEST_CHROMIUM}:{})});
    for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
      const page=await browser.newPage({viewport,hasTouch:viewport.width<600});
      const errors=[];page.on("pageerror",e=>errors.push(e.message));
      await page.route("https://accounts.google.com/**",route=>route.abort());
      await page.goto("http://127.0.0.1:"+server.address().port+"/",{waitUntil:"networkidle"});
      await page.waitForFunction(()=>window.PaymentUI && document.querySelector("#billType").closest(".v53-field-shell"));
      await page.locator('[data-bill-view="form"]').click();
      const select=async(id,label)=>{
        await page.locator("#"+id).locator("..").locator(".v53-picker-trigger").click();
        await page.locator(".v53-option-label").filter({hasText:label}).first().click();
        await page.waitForTimeout(190);
      };
      const date=async(id,day)=>{
        await page.locator("#"+id).locator("..").locator(".v53-picker-trigger").click();
        const picker=page.locator(".v53-calendar-dialog");
        await picker.locator(".v53-year-input").fill("2027");
        await picker.locator(".v53-year-input").press("Enter");
        await picker.locator(".v53-month-switch").click();
        await picker.locator('[data-key="2027-01"]').click();
        await picker.locator('[data-key="2027-01-'+day+'"]').click();
        await page.waitForTimeout(200);
      };
      await select("billType","水電、瓦斯與天然氣");
      assert.equal(await page.locator("#billType").inputValue(),"utilities");
      await select("billType","信用卡");
      await page.locator("#bankName").fill("測試銀行");
      await page.locator("#cardName").fill("v53 測試");
      const section=page.locator("#cardForm .bill-form-details").nth(1);
      if(!(await section.getAttribute("open")) && !(await section.evaluate(el=>el.open))) await section.locator("summary").click();
      await date("statementDate","15");await date("dueDate","28");
      await page.locator("#amount").fill("1200");
      await page.locator("#cardForm button[type=submit]").click();
      await page.locator("#cardList").getByText("v53 測試",{exact:false}).filter({visible:true}).first().waitFor();
      await page.locator("#cardList [data-action=next-cycle]").first().click();
      await page.locator(".app-dialog [data-dialog-action=confirm]").click();
      await page.waitForTimeout(300);
      assert.ok((await page.locator("#cardList").innerText()).includes("2027-02-"));
      await page.locator('[data-tab="history"]').click();
      assert.equal(await page.locator("#historyCount").innerText(),"1");
      const month=page.locator("#historyMonthInput").locator("..").locator(".v53-picker-trigger");
      await month.click();await page.locator(".v53-year-input").fill("2027");await page.locator(".v53-year-input").press("Enter");
      await page.locator('[data-key="2027-01"]').click();await page.waitForTimeout(200);
      await page.locator("[data-history-edit]").first().click();
      const editor=page.locator(".history-edit-dialog");
      await editor.locator('input[name=paidDate]').locator("..").locator(".v53-picker-trigger").click();
      await page.keyboard.press("Escape");
      assert.equal(await editor.isVisible(),true);
      await editor.locator("[data-history-cancel]").click();
      await page.reload({waitUntil:"networkidle"});
      assert.ok((await page.locator("#cardList").innerText()).includes("2027-02-"));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      assert.deepEqual(errors,[]);
      console.log("PASS real browser viewport",viewport.width);
      await page.close();
    }
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
