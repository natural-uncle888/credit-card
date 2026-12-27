import {createHmac, timingSafeEqual} from "node:crypto";

const COOKIE="__Host-pm_session";
const SESSION_SECONDS=24*60*60;
const STRING_LIMIT=500;
export class HttpError extends Error {
  constructor(status,code,message) {super(message);this.status=status;this.code=code;}
}
export function requireConfig(env=process.env) {
  const missing=["DATABASE_URL","GOOGLE_CLIENT_ID","SESSION_SECRET"].filter(k=>!String(env[k]||"").trim());
  if (missing.length || String(env.SESSION_SECRET||"").length<32) throw new HttpError(503,"NOT_CONFIGURED","請設定 DATABASE_URL、GOOGLE_CLIENT_ID、SESSION_SECRET（至少 32 字元）。");
  if (!/^postgres(?:ql)?:\/\//i.test(env.DATABASE_URL)) throw new HttpError(503,"NOT_CONFIGURED","DATABASE_URL 格式不正確。");
  return {databaseUrl:env.DATABASE_URL.trim(),clientId:env.GOOGLE_CLIENT_ID.trim(),secret:env.SESSION_SECRET,allowedEmails:String(env.PAYMENT_ALLOWED_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean)};
}
export function json(data,status=200,extra={}) {
  return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, private","Pragma":"no-cache","X-Content-Type-Options":"nosniff",...extra}});
}
export function handleError(error) {
  if(error instanceof HttpError) return json({error:error.code,message:error.message},error.status);
  // Do not expose credentials, queries, row contents or raw provider errors.
  return json({error:"SERVER_ERROR",message:"雲端服務暫時無法完成操作，請確認資料庫與後端配置。"},503);
}
export function methodNotAllowed(methods) {return json({error:"METHOD_NOT_ALLOWED",message:"不支援此操作。"},405,{Allow:methods.join(", ")});}
export function assertSameOrigin(request) {
  const origin=request.headers.get("origin");
  if (request.headers.get("sec-fetch-site")==="cross-site" || !origin || origin!==new URL(request.url).origin)
    throw new HttpError(403,"ORIGIN_FORBIDDEN","請從本網站操作。");
}
export async function requestJSON(request, maxBytes=4*1024*1024) {
  assertSameOrigin(request);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||""))
    throw new HttpError(415,"CONTENT_TYPE","請使用 JSON 格式。");
  const contentLength=Number(request.headers.get("content-length"));
  if(contentLength>maxBytes) throw new HttpError(413,"TOO_LARGE","資料超過單次儲存上限。");
  const reader=request.body?.getReader();
  if(!reader) throw new HttpError(400,"BAD_JSON","缺少資料。");
  const chunks=[];let length=0;
  try{
    while(true){
      const {done,value}=await reader.read();if(done)break;
      length+=value.byteLength;
      if(length>maxBytes){await reader.cancel();throw new HttpError(413,"TOO_LARGE","資料超過單次儲存上限。");}
      chunks.push(value);
    }
  }finally{reader.releaseLock();}
  try {return JSON.parse(Buffer.concat(chunks.map(c=>Buffer.from(c))).toString("utf8"));}
  catch{throw new HttpError(400,"BAD_JSON","資料格式不正確。");}
}
function cleanIdentity(identity,config) {
  const sub=identity?.sub,email=identity?.email;
  if(typeof sub!=="string"||!sub||sub.length>255||typeof email!=="string"||!email||email.length>STRING_LIMIT)
    throw new HttpError(401,"INVALID_IDENTITY","Google 登入資訊無效。");
  if(config.allowedEmails.length&&!config.allowedEmails.includes(email.toLowerCase()))
    throw new HttpError(403,"ACCOUNT_NOT_ALLOWED","此 Google 帳號未獲准使用本網站。");
  return {sub,email};
}
const signature=(encoded,secret)=>createHmac("sha256",secret).update(encoded).digest("base64url");
export function signSession(identity,config,now=Date.now()) {
  const user=cleanIdentity(identity,config);
  const encoded=Buffer.from(JSON.stringify({...user,exp:Math.floor(now/1000)+SESSION_SECONDS})).toString("base64url");
  return encoded+"."+signature(encoded,config.secret);
}
export function verifySession(token,config,now=Date.now()) {
  if(typeof token!=="string"||token.length>4096) return null;
  const parts=token.split(".");
  if(parts.length!==2||!/^[\w-]+$/.test(parts[0])||!/^[\w-]+$/.test(parts[1]))return null;
  const expected=Buffer.from(signature(parts[0],config.secret)), actual=Buffer.from(parts[1]);
  if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return null;
  try {
    const identity=JSON.parse(Buffer.from(parts[0],"base64url").toString("utf8"));
    if(!Number.isSafeInteger(identity.exp)||identity.exp<=Math.floor(now/1000))return null;
    return cleanIdentity(identity,config);
  }catch{return null;}
}
export const sessionCookie=(token)=>`${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`;
export const clearCookie=()=>`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
export function sessionUser(request,config) {
  const raw=request.headers.get("cookie")||"";
  const value=raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
  return verifySession(value,config);
}
export function requireUser(request,config) {
  const user=sessionUser(request,config);
  if(!user)throw new HttpError(401,"LOGIN_REQUIRED","登入已失效，請重新登入。");
  return user;
}
export async function verifyGoogleIDToken(idToken,config) {
  if(typeof idToken!=="string"||idToken.length>12000||!idToken)throw new HttpError(400,"INVALID_TOKEN","缺少 Google 登入憑證。");
  try {
    const {OAuth2Client}=await import("google-auth-library");
    const client=new OAuth2Client(config.clientId);
    const ticket=await client.verifyIdToken({idToken,audience:config.clientId});
    const payload=ticket.getPayload();
    if(payload?.email_verified!==true)throw new Error("unverified");
    return cleanIdentity({sub:payload.sub,email:payload.email},config);
  }catch(error){
    if(error instanceof HttpError)throw error;
    throw new HttpError(401,"INVALID_TOKEN","Google 登入憑證無效或已過期，請重新登入。");
  }
}
