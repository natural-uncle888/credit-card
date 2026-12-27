import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID,webcrypto} from "node:crypto";
import fs from "node:fs";
import vm from "node:vm";
import {createSessionHandler,createStateHandler} from "../server/handlers.mjs";
import {requireConfig,signSession,verifySession,sessionCookie} from "../server/security.mjs";
import {validateWrite} from "../server/state.mjs";

const env={DATABASE_URL:"postgresql://sample:pass@invalid.example/db?sslmode=require",GOOGLE_CLIENT_ID:"example.apps.googleusercontent.com",SESSION_SECRET:"z".repeat(64)};
const config=requireConfig(env),origin="https://payment.example";
const A={sub:"google-user-a",email:"a@example.test"},B={sub:"google-user-b",email:"b@example.test"};
const cookie=id=>sessionCookie(signSession(id,config)).split(";")[0];
function req(path,{method="GET",user,account=user?.sub,body,requestOrigin=origin,rawCookie}={}){
  return new Request(origin+path,{method,headers:{...(user||rawCookie?{cookie:rawCookie||cookie(user)}:{}),...(account?{"X-Payment-Account":account}:{}),...(body===undefined?{}:{"Content-Type":"application/json",Origin:requestOrigin}),...(requestOrigin!==origin?{"Origin":requestOrigin}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
}
const baseState=()=>({cards:[{id:"bill-1",bankName:"測試銀行",dueDate:"2027-01-10",amount:123}],history:[],encryptedAccounts:null,settings:{googleClientId:"example.apps.googleusercontent.com"}});
const write=(rev,state=baseState(),mutationId=randomUUID())=>({expectedRevision:rev,mutationId,state});
function mockRepo(){
  const db=new Map();
  const repo={
    async get(owner,meta){
      const row=db.get(owner);if(!row)return{exists:false,revision:0};
      return {exists:true,revision:row.revision,updatedAt:"test",...(meta?{}:{state:row.payload})};
    },
    async write(owner,data){
      const old=db.get(owner);
      if(old&&old.mutation===data.mutationId&&old.hash===data.hash&&old.revision===data.expectedRevision+1)return{ok:true,exists:true,revision:old.revision};
      if((old?.revision||0)!==data.expectedRevision)return{ok:false,revision:old?.revision||0};
      const revision=data.expectedRevision+1;
      db.set(owner,{revision,payload:data.payload,mutation:data.mutationId,hash:data.hash});
      return{ok:true,exists:true,revision,updatedAt:"test"};
    }
  };
  return {db,handler:createStateHandler({env,repository:async()=>repo})};
}
test("session config/client ID only; secret never returned",async()=>{
  const handler=createSessionHandler({env});
  const res=await handler(req("/api/session"));
  assert.equal(res.status,200);
  assert.deepEqual(await res.json(),{clientId:env.GOOGLE_CLIENT_ID,user:null});
  assert.match(res.headers.get("cache-control"),/no-store/);
  assert.equal((await createSessionHandler({env:{}})(req("/api/session"))).status,503);
});
test("verified login, HttpOnly session, expiration, tamper and same-origin protection",async()=>{
  const handler=createSessionHandler({env,verifyGoogle:async token=>{assert.equal(token,"fake-valid");return A;}});
  let res=await handler(req("/api/session",{method:"POST",body:{idToken:"fake-valid"}}));
  assert.equal(res.status,200);
  assert.match(res.headers.get("set-cookie"),/__Host-pm_session=.+HttpOnly; Secure; SameSite=Strict/);
  assert.deepEqual((await res.json()).user,{id:A.sub,email:A.email});
  assert.deepEqual(verifySession(signSession(A,config),config),A);
  assert.equal(verifySession(signSession(A,config,Date.now()-25*3600000),config),null);
  assert.equal(verifySession(signSession(A,config)+"a",config),null);
  res=await handler(req("/api/session",{method:"POST",body:{idToken:"fake-valid"},requestOrigin:"https://evil.example"}));
  assert.equal(res.status,403);
  res=await handler(req("/api/session",{method:"DELETE",body:{},user:A}));
  assert.match(res.headers.get("set-cookie"),/Max-Age=0/);
});
test("optional Google email allowlist blocks other valid identities",async()=>{
  const handler=createSessionHandler({env:{...env,PAYMENT_ALLOWED_EMAILS:A.email},verifyGoogle:async()=>B});
  assert.equal((await handler(req("/api/session",{method:"POST",body:{idToken:"valid-but-other"}}))).status,403);
});
test("Neon state requires login and matching current browser identity",async()=>{
  const {handler}=mockRepo();
  assert.equal((await handler(req("/api/state"))).status,401);
  assert.equal((await handler(req("/api/state",{user:A,account:B.sub}))).status,401);
  assert.equal((await handler(req("/api/state",{user:A,rawCookie:cookie(B)}))).status,401);
  assert.equal((await handler(req("/api/state",{user:A,method:"PUT",body:write(0),requestOrigin:"https://evil.example"}))).status,403);
});
test("owner isolation, metadata polling, and rejecting owner supplied in a request",async()=>{
  const {handler,db}=mockRepo();
  assert.deepEqual(await(await handler(req("/api/state",{user:A}))).json(),{exists:false,revision:0});
  const payload={...write(0),owner_id:B.sub};
  assert.equal((await handler(req("/api/state",{user:A,method:"PUT",body:payload}))).status,200);
  assert.equal(db.has(B.sub),false);
  assert.equal((await(await handler(req("/api/state",{user:A}))).json()).state.cards[0].amount,123);
  assert.deepEqual(await(await handler(req("/api/state",{user:B}))).json(),{exists:false,revision:0});
  const meta=await(await handler(req("/api/state?meta=1",{user:A}))).json();
  assert.equal(meta.revision,1);assert.equal("state" in meta,false);
});
test("atomic revision guard; retries do not duplicate or overwrite newer data",async()=>{
  const {handler}=mockRepo();
  const put=(body)=>handler(req("/api/state",{user:A,method:"PUT",body}));
  const first=write(0);assert.equal((await(await put(first)).json()).revision,1);
  assert.equal((await(await put(first)).json()).revision,1);
  const different=baseState();different.cards[0].amount=999;
  assert.equal((await put(write(0,different))).status,409);
  const second=write(1,different);assert.equal((await(await put(second)).json()).revision,2);
  assert.equal((await put(first)).status,409);
  assert.equal((await(await handler(req("/api/state",{user:A}))).json()).state.cards[0].amount,999);
});
test("plaintext vault and invalid records rejected; only encrypted envelope fields retained",async()=>{
  const plain=baseState();plain.accounts=[{password:"not-for-server"}];
  assert.throws(()=>validateWrite(write(0,plain)),/未加密/);
  const duplicate=baseState();duplicate.cards.push(duplicate.cards[0]);
  assert.throws(()=>validateWrite(write(0,duplicate)),/重複/);
  const secure=baseState();secure.encryptedAccounts={version:1,algorithm:"AES-GCM",kdf:"PBKDF2",iterations:250000,salt:Buffer.alloc(16).toString("base64"),iv:Buffer.alloc(12).toString("base64"),data:Buffer.alloc(32).toString("base64"),plaintext:"discard"};
  const validated=validateWrite(write(0,secure));
  assert.equal(validated.payload.encryptedAccounts.plaintext,undefined);
  assert.equal(validated.payload.encryptedAccounts.algorithm,"AES-GCM");
  secure.encryptedAccounts.algorithm="bad";assert.throws(()=>validateWrite(write(0,secure)),/加密格式/);
});
test("SQL repository uses owner-scoped compare-and-set and parameterized tagged templates",()=>{
  const sql=fs.readFileSync(new URL("../server/repository.mjs",import.meta.url),"utf8");
  assert.match(sql,/WHERE owner_id=\$\{owner\} AND revision=\$\{expectedRevision\}/);
  assert.match(sql,/ON CONFLICT\(owner_id\) DO NOTHING/);
  assert.match(sql,/last_mutation_hash/);
  const schema=fs.readFileSync(new URL("../sql/001-neon-schema.sql",import.meta.url),"utf8");
  assert.match(schema,/owner_id text PRIMARY KEY/);
  assert.doesNotMatch(schema,/DROP TABLE|TRUNCATE/i);
});

function frontend({initial=true,legacy=null}={}){
  const nodes=new Map(),calls=[],savedLocal=new Map();
  function node(id){
    if(!nodes.has(id))nodes.set(id,{id,hidden:false,disabled:false,value:"",textContent:"",dataset:{},on:{},addEventListener(t,f){this.on[t]=f;},replaceChildren(){}});
    return nodes.get(id);
  }
  const doc={getElementById:node,body:{classList:{add(){},remove(){}}},addEventListener(){},visibilityState:"visible"};
  let exists=initial,rev=initial?1:0,current=baseState(),conflict=false;
  const window={addEventListener(){}};
  const fetch=async(path,opts)=>{
    calls.push([path,opts]);
    if(path==="/api/session")return Response.json({clientId:env.GOOGLE_CLIENT_ID,user:{id:A.sub,email:A.email}});
    assert.equal(opts.headers["X-Payment-Account"],A.sub);
    if(opts.method==="GET")return Response.json(exists?{exists:true,revision:rev,state:current}:{exists:false,revision:0});
    const body=JSON.parse(opts.body);
    if(conflict)return Response.json({error:"REVISION_CONFLICT",message:"衝突",revision:rev+1},{status:409});
    assert.equal(body.expectedRevision,rev);
    exists=true;rev++;current=body.state;
    return Response.json({ok:true,revision:rev,updatedAt:"now"});
  };
  const ctx=vm.createContext({window,document:doc,fetch,crypto:webcrypto,AbortController,setTimeout,clearTimeout,setInterval:()=>0,Date,JSON,console,Response,URL,Blob,location:{reload(){}},google:{}});
  vm.runInContext(fs.readFileSync(new URL("../public/cloud.js",import.meta.url),"utf8"),ctx);
  const hooks={
    readLegacy:async()=>legacy,claimLegacy:async owner=>calls.push(["claim",owner]),defaultSettings:()=>({}),
    encrypt:async(legacy,password)=>{assert.equal(password,"password123");return {version:1,algorithm:"AES-GCM",data:"ciphertext"};},
    cache:async payload=>calls.push(["cache",payload]),getLocal:async id=>savedLocal.get(id),putLocal:async(id,payload)=>savedLocal.set(id,payload),confirm:async()=>true,toast(){}
  };
  return{nodes,node,calls,window,hooks,setConflict:()=>conflict=true,savedLocal};
}
test("client loads Neon first, scopes cache by identity, sends same-user headers and freezes on conflict",async()=>{
  const f=frontend();const cloud=f.window.PaymentCloud;
  const initial=await cloud.bootstrap(f.hooks);assert.equal(initial.cards[0].id,"bill-1");
  assert.match(cloud.scopeId("state"),/google-user-a:state/);
  const next=baseState();next.cards[0].amount=456;await cloud.save(next);
  assert.equal(f.calls.filter(c=>c[0]==="/api/state"&&c[1].method==="PUT").length,1);
  const plain=baseState();plain.accounts=[{password:"plain"}];await assert.rejects(cloud.save(plain));
  assert.equal(f.calls.filter(c=>c[0]==="/api/state"&&c[1].method==="PUT").length,1);
  f.setConflict();const other=baseState();other.cards[0].amount=789;await assert.rejects(cloud.save(other));
  assert.equal(f.node("cloudGate").hidden,false);
  assert.equal(f.node("cloudPendingDownload").hidden,false);
  await assert.rejects(cloud.save(baseState()));
});
test("first-device migration encrypts legacy accounts before sending data",async()=>{
  const old={...baseState(),legacyAccounts:[{id:"legacy",password:"plaintext"}]};
  const f=frontend({initial:false,legacy:old});const cloud=f.window.PaymentCloud;
  const boot=cloud.bootstrap(f.hooks);
  for(let i=0;i<20&&f.node("cloudMigrationArea").hidden!==false;i++)await new Promise(r=>setTimeout(r,5));
  await new Promise(r=>setTimeout(r,10));
  f.node("cloudMasterPassword").value="password123";f.node("cloudMasterConfirm").value="password123";
  f.node("cloudMigrate").on.click();
  const loaded=await boot;
  assert.equal(loaded.encryptedAccounts.data,"ciphertext");
  const writes=f.calls.filter(c=>c[0]==="/api/state"&&c[1].method==="PUT");assert.equal(writes.length,1);
  assert.doesNotMatch(writes[0][1].body,/plaintext|password123|legacyAccounts/);
  assert.ok(f.calls.some(c=>c[0]==="claim"&&c[1]===A.sub));
});
test("v56 saved views are persisted in existing settings JSONB and isolated by Google subject",async()=>{
  const {handler}=mockRepo(), state=baseState(), id=randomUUID();
  state.settings.billViews={version:1,presets:[{id,name:"本月管理",config:{quick:"unpaid-month",group:"month",sort:"due",minAmount:0,payment:"auto",unexpected:"discard"}}],defaultId:id};
  assert.equal((await handler(req("/api/state",{user:A,method:"PUT",body:write(0,state)}))).status,200);
  const result=(await(await handler(req("/api/state",{user:A}))).json()).state;
  assert.equal(result.settings.billViews.defaultId,id);
  assert.equal(result.settings.billViews.presets[0].config.quick,"unpaid-month");
  assert.equal(result.settings.billViews.presets[0].config.unexpected,undefined);
  assert.equal(result.cards[0].amount,123);
  assert.deepEqual(await(await handler(req("/api/state",{user:B}))).json(),{exists:false,revision:0});
  state.settings.billViews.presets[0].config.minAmount=200;
  state.settings.billViews.presets[0].config.maxAmount=100;
  assert.equal((await handler(req("/api/state",{user:A,method:"PUT",body:write(1,state)}))).status,400);
  const unchanged=(await(await handler(req("/api/state",{user:A}))).json());
  assert.equal(unchanged.revision,1);assert.equal(unchanged.state.settings.billViews.presets[0].config.minAmount,0);
});
