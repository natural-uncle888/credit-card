import {HttpError,requireConfig,json,handleError,methodNotAllowed,requestJSON,sessionUser,requireUser,verifyGoogleIDToken,signSession,sessionCookie,clearCookie} from "./security.mjs";
import {validateWrite} from "./state.mjs";
import {createRepository} from "./repository.mjs";
export function createSessionHandler({env=process.env,verifyGoogle=verifyGoogleIDToken}={}){
  return async request=>{
    try{
      const config=requireConfig(env);
      if(request.method==="GET"){
        const user=sessionUser(request,config);
        return json({clientId:config.clientId,user:user?{id:user.sub,email:user.email}:null});
      }
      if(request.method==="DELETE"){
        await requestJSON(request,1024);
        return json({ok:true},200,{"Set-Cookie":clearCookie()});
      }
      if(request.method!=="POST")return methodNotAllowed(["GET","POST","DELETE"]);
      const data=await requestJSON(request,24000);
      const identity=await verifyGoogle(data?.idToken,config);
      const token=signSession(identity,config);
      return json({ok:true,user:{id:identity.sub,email:identity.email}},200,{"Set-Cookie":sessionCookie(token)});
    }catch(error){return handleError(error);}
  };
}
export function createStateHandler({env=process.env,repository=createRepository}={}){
  return async request=>{
    try{
      const config=requireConfig(env);
      const user=requireUser(request,config);
      // A tab opened under another account must never read/write using a replaced session cookie.
      if(request.headers.get("x-payment-account")!==user.sub) throw new HttpError(401,"ACCOUNT_CHANGED","Google 登入帳號已切換，請重新載入。");
      if(!["GET","PUT"].includes(request.method))return methodNotAllowed(["GET","PUT"]);
      const repo=await repository(config.databaseUrl);
      if(request.method==="GET")return json(await repo.get(user.sub,new URL(request.url).searchParams.get("meta")==="1"));
      const input=validateWrite(await requestJSON(request));
      const result=await repo.write(user.sub,input);
      if(!result.ok)return json({error:"REVISION_CONFLICT",message:"其他裝置已更新資料，請重新載入最新版本。",revision:result.revision,updatedAt:result.updatedAt},409);
      return json(result);
    }catch(error){return handleError(error);}
  };
}
