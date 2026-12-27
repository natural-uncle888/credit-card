import "../public/bill-views-v56.js";
import {createHash} from "node:crypto";
import {HttpError} from "./security.mjs";
const record=value=>value&&typeof value==="object"&&!Array.isArray(value);
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fail=message=>{throw new HttpError(400,"INVALID_STATE",message);};
function validDate(value){
  if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const d=new Date(value+"T00:00:00Z");
  return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;
}
function validateRows(rows,label){
  if(!Array.isArray(rows)||rows.length>30000)fail(`${label}資料格式或筆數不正確。`);
  const ids=new Set();
  for(const row of rows){
    if(!record(row)||typeof row.id!=="string"||!row.id||row.id.length>255||ids.has(row.id))fail(`${label}包含重複或無效的識別碼。`);
    if(typeof row.bankName!=="string"||!row.bankName.trim()||!validDate(row.dueDate))fail(`${label}包含無效的名稱或截止日。`);
    if(label==="帳單"&&row.billType==="credit-card"&&!validDate(row.statementDate))fail("信用卡帳單包含無效的帳單日期。");
    ids.add(row.id);
  }
  return rows;
}
function base64Bytes(value){
  if(typeof value!=="string"||!value||!/^[A-Za-z0-9+/]+={0,2}$/.test(value)||value.length%4!==0)return -1;
  return Buffer.from(value,"base64").length;
}
function validateVault(vault){
  if(vault==null)return null;
  if(!record(vault)||vault.version!==1||vault.algorithm!=="AES-GCM"||vault.kdf!=="PBKDF2"||vault.iterations!==250000||
    base64Bytes(vault.salt)!==16||base64Bytes(vault.iv)!==12||base64Bytes(vault.data)<16)fail("帳號密碼庫必須是支援的 AES-GCM 加密格式。");
  // Store only encryption envelope fields, never arbitrary plaintext properties.
  return {version:1,algorithm:"AES-GCM",kdf:"PBKDF2",iterations:250000,salt:vault.salt,iv:vault.iv,data:vault.data};
}
function validateSettings(settings){
  if(!record(settings))fail("設定資料格式不正確。");
  const out={};
  for(const key of ["lastExportedAt","lastGoogleDriveBackupAt","googleDriveBackupFileId","googleClientId"]){
    if(settings[key]!==undefined){
      if(typeof settings[key]!=="string"||settings[key].length>1024)fail("設定欄位格式不正確。");
      out[key]=settings[key];
    }
  }
  if(settings.billViews!==undefined){
    try { out.billViews=globalThis.PaymentViewModel.store(settings.billViews,true); }
    catch(error){ fail(error.message); }
  }
  const security=settings.accountVaultSecurity;
  if(security!==undefined&&security!==null){
    if(!record(security)||!Number.isSafeInteger(Number(security.failedAttempts||0))||!Number.isSafeInteger(Number(security.lockedUntil||0)))fail("帳號安全設定格式不正確。");
    out.accountVaultSecurity={failedAttempts:Math.max(0,Math.min(5,Number(security.failedAttempts||0))),lockedUntil:Math.max(0,Number(security.lockedUntil||0))};
  }
  return out;
}
export function validateWrite(input){
  if(!record(input)||!Number.isSafeInteger(input.expectedRevision)||input.expectedRevision<0||input.expectedRevision>=Number.MAX_SAFE_INTEGER||typeof input.mutationId!=="string"||!uuid.test(input.mutationId)||!record(input.state))fail("缺少有效的儲存版本或資料。");
  const state=input.state;
  if(("accounts" in state&&(!Array.isArray(state.accounts)||state.accounts.length))||("legacyAccounts" in state&&(!Array.isArray(state.legacyAccounts)||state.legacyAccounts.length)))fail("舊版未加密帳號不得上傳；請先使用主密碼加密。");
  const payload={cards:validateRows(state.cards,"帳單"),history:validateRows(state.history,"繳費紀錄"),encryptedAccounts:validateVault(state.encryptedAccounts),settings:validateSettings(state.settings)};
  return {expectedRevision:input.expectedRevision,mutationId:input.mutationId.toLowerCase(),payload,hash:createHash("sha256").update(JSON.stringify(payload)).digest("hex")};
}
export function responseState(row,meta=false){
  if(!row)return {exists:false,revision:0};
  const revision=Number(row.revision);
  if(!Number.isSafeInteger(revision)||revision<1)throw new Error("invalid revision");
  const result={exists:true,revision,updatedAt:row.updated_at};
  if(!meta)result.state={cards:row.cards,history:row.history,encryptedAccounts:row.encrypted_accounts,settings:row.settings};
  return result;
}
