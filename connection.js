// Direct Supabase HTTP API; no external authentication library.
export async function connect(cfg){
 const url=new URL(cfg.supabaseUrl).origin, key=String(cfg.supabaseKey||'').trim();
 if(!key || key==='YOUR-PUBLISHABLE-KEY' || key.startsWith('sb_secret_')) throw Error('Missing valid publishable key in config.js');
 const slot='swissdom-session-'+url; let session; try{session=JSON.parse(localStorage.getItem(slot)||'null')}catch{}
 function save(s){session=s; if(s)localStorage.setItem(slot,JSON.stringify(s));else localStorage.removeItem(slot)}
 async function request(path,body,token,method='POST',extra={}){const r=await fetch(url+path,{method,headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',...extra},...(method==='GET'?{}:{body:body instanceof Blob?body:JSON.stringify(body)})});const raw=await r.text();let data;try{data=JSON.parse(raw)}catch{data=raw}if(!r.ok)throw Error(data?.msg||data?.message||data?.error_description||data?.error||raw||String(r.status));return data;}
 async function signIn(){const s=await request('/auth/v1/signup',{},null);if(!s.access_token)throw Error('Anonymous sign-in did not return a session');save(s);return s;}
 let inflight; async function ready(){if(inflight)return inflight;inflight=(async()=>{if(!session)return signIn();if(session.expires_at && session.expires_at>Date.now()/1000+60)return session;const s=await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token},null);save(s);return s;})();try{return await inflight}finally{inflight=null}}
 async function call(fn){try{return {data:await fn(),error:null}}catch(error){return {data:null,error}}}
 return {auth:{getSession:()=>call(async()=>({session:await ready()})),getUser:()=>call(async()=>({user:(await ready()).user})),signInAnonymously:()=>call(signIn),signOut:async()=>{save(null);return {error:null}}},storage:{from:bucket=>({upload:(path,file)=>call(async()=>request('/storage/v1/object/'+bucket+'/'+path,file,(await ready()).access_token,'POST',{'Content-Type':'application/pdf','x-upsert':'false'}))})},from:table=>({insert:row=>call(async()=>request('/rest/v1/'+table,row,(await ready()).access_token,'POST',{Prefer:'return=minimal'}))}),rpc:(name,args={})=>call(async()=>request('/rest/v1/rpc/'+name,args,(await ready()).access_token))};
}
