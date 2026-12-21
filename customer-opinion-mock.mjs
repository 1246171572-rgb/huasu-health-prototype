import {readExperience,saveExperience} from './service-experience-data.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';
export function opinionCustomerId(row){return row.customerId||NV1_CASES.find(c=>c.id===row.caseId)?.patientId||'';}
export function opinionManager(customerId,fallback='',storage=globalThis.localStorage){try{const a=JSON.parse(storage?.getItem('huasuo-pc-client-manager-ui-20261107:'+encodeURIComponent(customerId))||'null');if(a&&typeof a==='object')return a.name||'待指定';}catch{}return fallback||'待指定';}
export function customerOpinions(storage=globalThis.localStorage){return readExperience(storage).feedback.map(row=>({...row,customerId:opinionCustomerId(row)}));}
export function replyCustomerOpinion(id,text,staff,storage=globalThis.localStorage){
 if(!text.trim())throw Error('请填写回复内容');
 const state=readExperience(storage),row=state.feedback.find(r=>r.id===id);if(!row)throw Error('未找到客户意见');
 const manager=opinionManager(opinionCustomerId(row),row.owner,storage);if(staff?.name!==manager)throw Error('由该客户的健康管家回复');
 row.reply=text.trim();row.status='已回复';row.repliedBy=staff.name;row.repliedById=staff.id||'';row.repliedAt=new Date().toISOString();row.updatedAt=row.repliedAt;
 saveExperience(state,storage);globalThis.window?.dispatchEvent(new Event('customer-opinion-change'));return row;
}
