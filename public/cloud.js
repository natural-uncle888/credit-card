/* v54 Neon primary-storage adapter. No database secrets are present in this file. */
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const gate=$("cloudGate"), gateTitle=$("cloudGateTitle"), gateText=$("cloudGateText"),
    gateActions=$("cloudGateActions"), loginArea=$("cloudLoginArea"), migrationArea=$("cloudMigrationArea"),
    migrationText=$("cloudMigrationText"), migrationPassword=$("cloudMigrationPassword"), pendingButton=$("cloudPendingDownload"),
    retryButton=$("cloudRetry"), status=$("cloudStatus"), statusText=$("cloudStatusText"), statusWho=$("cloudStatusWho");
  let hooks, identity=null, revision=0, ready=false, busy=false, stopped=false, stale=false, lastCheck=0, lastUpdatedAt="", lastSerialized="";
  let pending=null, legacy=null, legacyLoadError=false, bootstrapResolve, clientId="", loginBusy=false;
  const pendingId="payment-manager-cloud-pending-v1";
  class ApiError extends Error{constructor(message,status=0,code="NETWORK"){super(message);this.status=status;this.code=code;}}
  function asMessage(error){return error instanceof ApiError?error.message:"目前無法連線 Neon，請稍後重試。";}
  async function api(path,{method="GET",body,timeout=18000}={}){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),timeout);
    try{
      let response;
      try{
        response=await fetch(path,{method,credentials:"same-origin",cache:"no-store",headers:{"Accept":"application/json",...(body===undefined?{}:{"Content-Type":"application/json"}),...(path.startsWith("/api/state")&&identity?{"X-Payment-Account":identity.id}:{})},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:controller.signal});
      }catch{throw new ApiError("雲端連線逾時或中斷，請確認網路。");}
      let result;
      try{result=await response.json();}catch{throw new ApiError("無法讀取後端回應，請確認 Netlify Functions 已部署。",response.status,"BAD_RESPONSE");}
      if(!response.ok)throw new ApiError(String(result.message||"雲端操作失敗。"),response.status,String(result.error||"SERVER_ERROR"));
      return result;
    }finally{clearTimeout(timer);}
  }
  function validResponse(result){
    if(!result||!Number.isSafeInteger(result.revision)||result.revision<0||typeof result.exists!=="boolean")throw new ApiError("雲端版本回應不正確。",503,"BAD_RESPONSE");
    if(result.exists&&(!result.state||!Array.isArray(result.state.cards)||!Array.isArray(result.state.history)||!result.state.settings))throw new ApiError("雲端資料格式不正確，未載入空白資料。",503,"BAD_RESPONSE");
    return result;
  }
  function scopeId(id){
    return ready&&identity?`payment-manager-cloud-v54:${encodeURIComponent(identity.id)}:${id}`:id;
  }
  function displayStatus(message,kind="ok"){
    status.hidden=false;
    status.dataset.state=kind;
    statusText.textContent=message;
    statusWho.textContent=identity?.email||"";
  }
  function syncedStatus(){
    if(stopped)return;
    if(stale){displayStatus("其他裝置有新版本，請重新載入再編輯。","warning");return;}
    displayStatus("Neon 已同步 · 版本 "+revision,"ok");
  }
  function showGate(title,message,{retry=false,signin=false,migration=false,download=false}={}){
    document.body.classList.add("cloud-gated");
    gate.hidden=false;
    gateTitle.textContent=title;gateText.textContent=message;
    retryButton.hidden=!retry;loginArea.hidden=!signin;migrationArea.hidden=!migration;
    pendingButton.hidden=!download;gateActions.hidden=!(retry||download);
  }
  function hideGate(){
    gate.hidden=true;document.body.classList.remove("cloud-gated");
    migrationPassword.hidden=true;
    $("cloudMasterPassword").value="";$("cloudMasterConfirm").value="";
  }
  const copy=value=>JSON.parse(JSON.stringify(value));
  function extractState(legacyState){
    return {cards:legacyState?.cards||[],history:legacyState?.history||[],encryptedAccounts:legacyState?.encryptedAccounts||null,settings:legacyState?.settings||hooks.defaultSettings()};
  }
  function legacyBackup(legacyState){
    const data=extractState(legacyState);
    if(legacyState?.legacyAccounts?.length)data.accounts=legacyState.legacyAccounts;
    return {app:"payment-manager",version:9,exportedAt:new Date().toISOString(),...data};
  }
  function downloadJSON(data,name){
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
    const link=document.createElement("a");link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function storePending(state){
    pending={createdAt:new Date().toISOString(),state:copy(state)};
    if(ready)try{await hooks.putLocal(pendingId,pending);}catch{}
    $("cloudPendingExport").hidden=false;
  }
  function exportPending(){
    if(!pending)return;
    downloadJSON({app:"payment-manager",version:9,exportedAt:pending.createdAt,...pending.state},`payment-manager-unsaved-${new Date().toISOString().slice(0,10)}.json`);
  }
  function terminalError(error,attempted){
    stopped=true;
    if(attempted)void storePending(attempted);
    displayStatus("尚未確認雲端儲存，請重新載入。","error");
    showGate(error.status===409?"偵測到資料版本衝突":"雲端操作尚未確認",asMessage(error)+"。為避免覆蓋其他裝置或顯示錯誤成功狀態，已暫停編輯。請先匯出本次資料（如有），再重新載入。",{retry:true,download:!!(attempted||pending)});
  }
  async function write(state,expected){
    const body={expectedRevision:expected,mutationId:crypto.randomUUID(),state};
    // Retry only an ambiguous network error; keep the same mutation ID.
    let response;
    try{response=await api("/api/state",{method:"PUT",body});}
    catch(error){
      if(error instanceof ApiError&&error.status===0)response=await api("/api/state",{method:"PUT",body});
      else throw error;
    }
    if(!response.ok||!Number.isSafeInteger(response.revision)||response.revision!==expected+1)throw new ApiError("雲端儲存回應不完整。",503,"BAD_RESPONSE");
    revision=response.revision;lastUpdatedAt=response.updatedAt||"";
    lastSerialized=JSON.stringify(state);
    return response;
  }
  function ensureEncrypted(payload){
    if((Array.isArray(payload.accounts)&&payload.accounts.length)||(Array.isArray(payload.legacyAccounts)&&payload.legacyAccounts.length))
      throw new ApiError("未加密的舊版帳號資料無法儲存在 Neon，請先完成加密後再匯入。",400,"PLAINTEXT_VAULT");
  }
  async function save(payload){
    if(!ready||stopped)throw new ApiError("目前未連線或已暫停儲存，請重新載入。",401,"NOT_READY");
    // Prevent incompatible legacy plaintext data from leaving the browser.
    ensureEncrypted(payload);
    if(JSON.stringify(payload)===lastSerialized&&!stale)return {unchanged:true,revision};
    busy=true;displayStatus("正在儲存至 Neon…","busy");
    try{
      const response=await write(payload,revision);
      stale=false;lastCheck=Date.now();syncedStatus();
      return response;
    }catch(error){
      // Stop after a failed authoritative write: some original operations have already changed memory.
      terminalError(error,payload);
      throw error;
    }finally{busy=false;}
  }
  async function poll({force=false}={}){
    if(!ready||stopped||busy||document.visibilityState!=="visible"||(!force&&Date.now()-lastCheck<85000))return;
    lastCheck=Date.now();
    const expected=revision;
    try{
      const response=await api("/api/state?meta=1",{timeout:10000});
      if(busy||revision!==expected||stopped)return;
      if(!response.exists||!Number.isSafeInteger(response.revision)||response.revision!==expected){
        stale=true;displayStatus("其他裝置有新版本，請重新載入再編輯。","warning");
      }else{stale=false;syncedStatus();}
    }catch(error){
      if(error.status===401)terminalError(error);
      else if(!busy&&!stopped)displayStatus("暫時無法檢查雲端版本；不會自動覆蓋資料。","warning");
    }
  }
  async function finish(state,rev,updatedAt){
    try{hooks.validateCloud?.(state);}
    catch{throw new ApiError("雲端資料包含無法辨識的紀錄，已停止載入以避免遺失。請先核對備份。",503,"INVALID_CLOUD_STATE");}
    revision=rev;lastUpdatedAt=updatedAt||"";lastCheck=Date.now();
    lastSerialized=JSON.stringify(state);
    ready=true;stopped=false;stale=false;
    let cacheFailed=false;
    try{await hooks.cache(state,"雲端載入前");}catch{cacheFailed=true;}
    try{pending=await hooks.getLocal(pendingId);$("cloudPendingExport").hidden=!pending;}catch{cacheFailed=true;}
    hideGate();
    if(cacheFailed)displayStatus("Neon 讀取成功，本機備份暫時無法更新。","warning");else syncedStatus();
    bootstrapResolve(state);
    setInterval(()=>void poll(),90000);
    document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")void poll();});
    window.addEventListener("online",()=>void poll({force:true}));
  }
  function hasLocalData(value){
    const settings=value?.settings||{};
    return !!(value?.cards?.length||value?.history?.length||value?.encryptedAccounts||value?.legacyAccounts?.length||settings.googleClientId||settings.lastExportedAt||settings.lastGoogleDriveBackupAt);
  }
  async function prepareMigration(){
    legacy=null;legacyLoadError=false;
    try{legacy=await hooks.readLegacy(identity.id);}catch{legacyLoadError=true;}
    const hasLegacy=hasLocalData(legacy);
    showGate("建立你的 Neon 雲端資料","此 Google 帳號尚未有雲端資料。請選擇舊資料移轉方式；原有本機資料不會被刪除。",{migration:true});
    migrationText.textContent=legacyLoadError?"無法讀取本機舊版資料；可以先回到原本裝置確認備份，或建立空白雲端資料。":hasLegacy?`偵測到本機 ${legacy.cards?.length||0} 筆帳單、${legacy.history?.length||0} 筆繳費紀錄。`:"此裝置沒有可移轉的舊版資料。";
    $("cloudMigrate").hidden=!hasLegacy;
    migrationPassword.hidden=!(legacy?.legacyAccounts?.length&&!legacy?.encryptedAccounts);
  }
  async function activateUser(user){
    if(!user||typeof user.id!=="string"||!user.id||typeof user.email!=="string")throw new ApiError("登入回應不完整。",401,"INVALID_IDENTITY");
    identity=user;
    showGate("正在載入雲端資料","已登入 Google，正在從 Neon 讀取你的帳單資料…");
    const cloud=validResponse(await api("/api/state"));
    if(cloud.exists)await finish(cloud.state,cloud.revision,cloud.updatedAt);
    else await prepareMigration();
  }
  async function newCloud(useLegacy){
    if(loginBusy||ready)return;
    loginBusy=true;
    $("cloudMigrate").disabled=true;$("cloudCreateEmpty").disabled=true;
    let payload;
    try{
      if(useLegacy){
        if(!hasLocalData(legacy))throw new ApiError("沒有可移轉的舊版資料。",400);
        payload=extractState(legacy);
        if(legacy.legacyAccounts?.length){
          if(payload.encryptedAccounts)throw new ApiError("舊版同時包含加密與未加密帳號，請先在 v53 整理並備份，再移轉。",400);
          const master=$("cloudMasterPassword").value,confirm=$("cloudMasterConfirm").value;
          if(master.length<8||master!==confirm)throw new ApiError("請輸入至少 8 碼且兩次相同的主密碼，先在瀏覽器加密舊帳號。",400);
          payload.encryptedAccounts=await hooks.encrypt(legacy.legacyAccounts,master);
          $("cloudMasterPassword").value="";$("cloudMasterConfirm").value="";
        }
      }else{
        if(hasLocalData(legacy)&&!await hooks.confirm("目前裝置已有舊版帳單。建立空白 Neon 資料不會刪除舊版，但不會自動移轉；仍要繼續嗎？",{title:"建立空白雲端資料",type:"warning",confirmText:"建立空白資料"}))return;
        payload={cards:[],history:[],encryptedAccounts:null,settings:hooks.defaultSettings()};
      }
      ensureEncrypted(payload);
      if(useLegacy)await hooks.claimLegacy(identity.id);
      showGate("正在建立雲端資料庫","正在將資料安全寫入 Neon，請勿關閉頁面。");
      const result=await write(payload,0);
      await finish(payload,result.revision,result.updatedAt);
      legacy=null;
    }catch(error){
      if(error.status===400||error.status===413){
        showGate("移轉尚未完成",asMessage(error),{migration:true});
        $("cloudMigrate").hidden=!hasLocalData(legacy);
        migrationPassword.hidden=!(legacy?.legacyAccounts?.length&&!legacy?.encryptedAccounts);
      }else{
        // A concurrent first writer may have won; never overwrite it.
        showGate("無法建立雲端資料",asMessage(error)+"。本機舊版資料仍保留，請重新載入確認 Neon 最新狀態。",{retry:true});
      }
    }finally{
      loginBusy=false;$("cloudMigrate").disabled=false;$("cloudCreateEmpty").disabled=false;
    }
  }
  async function mountLogin(){
    showGate("登入繳費管理","使用 Google 帳號登入，從 Neon 安全讀取你的帳單。不同 Google 帳號的資料各自獨立。",{signin:true});
    const start=Date.now();
    while(!window.google?.accounts?.id){
      if(Date.now()-start>12000)throw new ApiError("Google 登入服務載入失敗，請確認網路後重試。",503);
      await new Promise(resolve=>setTimeout(resolve,200));
    }
    google.accounts.id.initialize({client_id:clientId,ux_mode:"popup",auto_select:false,callback:async result=>{
      if(loginBusy)return;
      loginBusy=true;
      try{
        showGate("正在驗證 Google 帳號","正在確認登入身份…");
        const response=await api("/api/session",{method:"POST",body:{idToken:result.credential}});
        await activateUser(response.user);
      }catch(error){
        showGate("登入未完成",asMessage(error),{retry:true});
      }finally{loginBusy=false;}
    }});
    $("cloudGoogleButton").replaceChildren();
    google.accounts.id.renderButton($("cloudGoogleButton"),{theme:"outline",size:"large",text:"signin_with",shape:"pill",locale:"zh_TW"});
  }
  function bootstrap(options){
    hooks=options;
    return new Promise(resolve=>{
      bootstrapResolve=resolve;
      (async()=>{
        try{
          showGate("正在連線 Neon","正在檢查登入狀態及雲端服務…");
          const session=await api("/api/session");
          clientId=session.clientId;
          if(session.user)await activateUser(session.user);
          else await mountLogin();
        }catch(error){showGate("無法連線雲端服務",asMessage(error),{retry:true});}
      })();
    });
  }
  async function reload(){
    if(busy)return;
    if(ready&&!stopped&&!await hooks.confirm("重新載入 Neon 最新資料。尚未儲存的表單輸入可能會消失，是否繼續？",{title:"重新載入雲端資料",confirmText:"重新載入"}))return;
    if(ready&&!stopped)await hooks.drainWrites?.();
    if(stopped)return;
    location.reload();
  }
  async function logout(){
    if(busy||!ready)return;
    if(!await hooks.confirm("登出後須重新 Google 登入。Neon 與本機備份資料都會保留。",{title:"登出繳費管理",confirmText:"登出"}))return;
    try{await hooks.drainWrites?.();if(stopped)return;await api("/api/session",{method:"DELETE",body:{}});window.google?.accounts?.id?.disableAutoSelect?.();location.reload();}
    catch(error){displayStatus(asMessage(error),"error");}
  }
  async function exportLegacy(){
    try{
      const old=await hooks.readLegacy(identity.id);
      if(!hasLocalData(old)){hooks.toast("此裝置沒有舊版資料。","info");return;}
      if(!await hooks.confirm("舊版 v53 資料原本沒有 Google 帳號歸屬。請確認這是你的資料；匯出時將在本機標記歸屬目前登入帳號，其他登入帳號不會在此介面取得這份舊資料。",{title:"確認舊版資料歸屬",type:"warning",confirmText:"確認為我的資料"}))return;
      if(old?.legacyAccounts?.length&&!await hooks.confirm("舊版含未加密帳號資料，匯出檔案可能含明文密碼。請妥善保存。",{title:"匯出舊版資料",type:"warning",confirmText:"確認匯出"}))return;
      await hooks.claimLegacy(identity.id);
      downloadJSON(legacyBackup(old),`payment-manager-v53-legacy-${new Date().toISOString().slice(0,10)}.json`);
    }catch(error){hooks.toast("讀取舊版資料失敗。","error");}
  }
  retryButton.addEventListener("click",()=>location.reload());
  pendingButton.addEventListener("click",exportPending);
  $("cloudMigrate").addEventListener("click",()=>void newCloud(true));
  $("cloudCreateEmpty").addEventListener("click",()=>void newCloud(false));
  $("cloudRefresh").addEventListener("click",()=>void reload());
  $("cloudLogout").addEventListener("click",()=>void logout());
  $("cloudLegacyExport").addEventListener("click",()=>void exportLegacy());
  $("cloudPendingExport").addEventListener("click",exportPending);
  window.PaymentCloud={bootstrap,save,scopeId,configuredClientId:()=>clientId,isReady:()=>ready,confirmedState:()=>lastSerialized?JSON.parse(lastSerialized):null,notifyCacheError:()=>displayStatus("Neon 已完成儲存，但本機備份更新失敗。","warning")};
})();
