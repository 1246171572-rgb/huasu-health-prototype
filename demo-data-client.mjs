const activeSessions=new Map();
export class DemoDataError extends Error{constructor(message,code,status){super(message);this.code=code;this.status=status;}}
export async function demoRequest(path,{terminal,accountCode,method='GET',body,retry=true}={}){
 const sessionKey=terminal+':'+accountCode;
 async function send(target,verb,data){
  const response=await fetch('/api/demo/'+target,{method:verb,credentials:'same-origin',headers:{'X-Demo-Terminal':terminal,...(data===undefined?{}:{'Content-Type':'application/json'})},...(data===undefined?{}:{body:JSON.stringify(data)})});
  const result=await response.json();if(!response.ok)throw new DemoDataError(result.error?.message||'资料读取失败',result.error?.code,response.status);return result.data;
 }
 async function signIn(){await send('session','POST',{accountCode});activeSessions.set(sessionKey,true);}
 if(!activeSessions.has(sessionKey))await signIn();
 try{return await send(path,method,body);}catch(error){if(error.status===401&&retry){await signIn();return send(path,method,body);}throw error;}
}
export async function closeDemoSession(terminal){for(const key of activeSessions.keys())if(key.startsWith(terminal+':'))activeSessions.delete(key);try{await fetch('/api/demo/session',{method:'DELETE',credentials:'same-origin',headers:{'X-Demo-Terminal':terminal}});}catch{}}
export function readDemoProfile(customerCode,identity){return demoRequest('profiles/'+encodeURIComponent(customerCode),identity);}
export function saveDemoProfile(customerCode,values,identity){return demoRequest('profiles/'+encodeURIComponent(customerCode),{...identity,method:'PATCH',body:values});}
