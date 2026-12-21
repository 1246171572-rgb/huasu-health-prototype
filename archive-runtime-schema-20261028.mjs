import {prototypeRequirements} from './archive-prototype-requirements.mjs?v=20261028c';
import {browserIntakeMode} from './intake-browser-mode.mjs';
// PC field definitions come from the current SQLite registry.
// In the browser we first ask the local read API; when the page is served as a
// static site (no read API), we fall back to the published schema snapshot, and
// finally to the registered export used by Node checks and file previews.
const browserPc=!browserIntakeMode()&&typeof window!=='undefined'&&window===globalThis&&typeof document!=='undefined'&&document.body?.dataset?.app==='pc';

function assertSchema(candidate){
 if(!candidate||!candidate.batchId||!Array.isArray(candidate.indicators)||!Array.isArray(candidate.forms)||!Array.isArray(candidate.templates))throw Error('字段配置不完整，请重新加载');
 if(new Set(candidate.indicators.map(f=>f.id)).size!==candidate.indicators.length)throw Error('字段配置存在重复标识');
 return candidate;
}

function showFailure(error){
 const host=document.querySelector('#app');
 if(host){host.replaceChildren();const card=document.createElement('div');card.className='pc-login';const title=document.createElement('h1');title.textContent='暂时无法读取档案字段';const message=document.createElement('p');message.textContent=error.message;card.append(title,message);host.append(card);}
}

let schema=null;
if(typeof process!=='undefined'&&process.versions?.node){
 const {readFile}=await import('node:fs/promises');
 schema=assertSchema(JSON.parse(await readFile(new URL('./archive-schema.json',import.meta.url),'utf8')));
}else if(browserPc){
 if(/^https?:$/.test(location.protocol)){
  try{const response=await fetch('/api/demo/core/schema',{cache:'no-store'});if(response.ok){const payload=await response.json();schema=assertSchema(payload.data);}else if(response.status!==404)throw Error('字段API暂时不可用');}catch(error){showFailure(error);throw error;}
 }
 if(!schema&&/^https?:$/.test(location.protocol)){
  try{
   const response=await fetch('/api/archive/schema',{cache:'no-store'});
   if(response.ok)schema=assertSchema(await response.json());
  }catch(error){schema=null;}
 }
 if(!schema&&/^https?:$/.test(location.protocol)){
  try{
   const response=await fetch('./archive-schema.json',{cache:'no-store'});
   if(response.ok)schema=assertSchema(await response.json());
  }catch(error){schema=null;}
 }
 if(!schema){
  try{
   schema=assertSchema((await import('./archive-indicator-data.mjs?v=20261028c')).default);
   console.info('[档案字段] 未连接本地读接口，已使用内置字段登记快照。');
  }catch(error){
   showFailure(error);
   throw error;
  }
 }
}else{
 if(typeof location!=='undefined'&&/^https?:$/.test(location.protocol)){
  try{
   const response=await fetch('./archive-schema.json',{cache:'no-store'});
   if(response.ok)schema=assertSchema(await response.json());
  }catch(error){schema=null;}
 }
 if(!schema)schema=assertSchema((await import('./archive-indicator-data.mjs?v=20261028c')).default);
}
export default prototypeRequirements(schema);
