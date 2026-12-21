import {localHealthEnabled} from './local-health-client.mjs';

const marker='wenkang-packaged-defaults-20261204';
export async function initializePackagedBrowserDefaults(){
  if(typeof localStorage==='undefined'||localHealthEnabled()||localStorage.getItem(marker))return;
  try{
    const response=await fetch('./demo-data/browser-defaults.json');
    if(!response.ok)return;
    const data=await response.json();
    for(const [key,value] of Object.entries(data.storage)){
      if(localStorage.getItem(key)===null)localStorage.setItem(key,JSON.stringify(value));
    }
    localStorage.setItem(marker,'1');
  }catch{
    // 数据包不可用时，继续使用页面原有默认数据。
  }
}
