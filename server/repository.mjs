import {responseState} from "./state.mjs";
export async function createRepository(databaseUrl){
  const {neon}=await import("@neondatabase/serverless");
  const sql=neon(databaseUrl);
  return {
    async get(owner,meta=false){
      const rows=meta
        ? await sql`SELECT revision,updated_at FROM public.payment_manager_state WHERE owner_id=${owner}`
        : await sql`SELECT revision,cards,history,encrypted_accounts,settings,updated_at FROM public.payment_manager_state WHERE owner_id=${owner}`;
      return responseState(rows[0],meta);
    },
    async write(owner,{expectedRevision,mutationId,payload,hash}){
      const cards=JSON.stringify(payload.cards),history=JSON.stringify(payload.history),vault=payload.encryptedAccounts?JSON.stringify(payload.encryptedAccounts):null,settings=JSON.stringify(payload.settings);
      const rows=expectedRevision===0
        ? await sql`INSERT INTO public.payment_manager_state(owner_id,revision,cards,history,encrypted_accounts,settings,last_mutation,last_mutation_hash)
          VALUES(${owner},1,${cards}::jsonb,${history}::jsonb,${vault}::jsonb,${settings}::jsonb,${mutationId}::uuid,${hash})
          ON CONFLICT(owner_id) DO NOTHING RETURNING revision,updated_at`
        : await sql`UPDATE public.payment_manager_state SET revision=revision+1,cards=${cards}::jsonb,history=${history}::jsonb,encrypted_accounts=${vault}::jsonb,settings=${settings}::jsonb,last_mutation=${mutationId}::uuid,last_mutation_hash=${hash},updated_at=now()
          WHERE owner_id=${owner} AND revision=${expectedRevision} RETURNING revision,updated_at`;
      if(rows[0])return {ok:true,...responseState(rows[0],true)};
      const current=(await sql`SELECT revision,updated_at,last_mutation,last_mutation_hash FROM public.payment_manager_state WHERE owner_id=${owner}`)[0];
      // Retry the same request safely if its response was lost. Do not replay older writes.
      if(current&&current.last_mutation===mutationId&&current.last_mutation_hash===hash&&Number(current.revision)===expectedRevision+1)return {ok:true,...responseState(current,true)};
      return {ok:false,revision:current?Number(current.revision):0,updatedAt:current?.updated_at};
    }
  };
}
