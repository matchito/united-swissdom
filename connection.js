export function projectSettings(cfg){
 const url=new URL(String(cfg.supabaseUrl).trim());
 if(url.protocol!=='https:' || !/^[a-z0-9-]+\.supabase\.co$/i.test(url.hostname)) throw Error('Use the project URL https://YOUR-PROJECT.supabase.co, not the dashboard URL.');
 const key=String(cfg.supabaseKey||'').trim();
 if(!key || key.includes('YOUR-') || key.startsWith('sb_secret_')) throw Error('Set the Supabase publishable key in config.js.');
 return [url.origin,key];
}
export async function connect(cfg,storageKey){const args=projectSettings(cfg);const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');return createClient(...args,{auth:{storageKey}});}
