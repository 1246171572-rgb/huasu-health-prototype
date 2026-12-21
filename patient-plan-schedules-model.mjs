import {load} from './store.mjs';
import {clientExecutionRecords} from './pc-prototype-clients.mjs';
import {executionPreviewView} from './pc-client-execution-plan.mjs';
import {clientFollowupPlanView} from './pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {readClientSchedulePreviewTemplate} from './pc-client-plan-prototype.mjs';
import {readTemplateArchiveSchedule} from './pc-archive-schedules.mjs';
import {CLIENT_SCHEDULE_PREVIEW_MODULES,CLIENT_SCHEDULE_PREVIEW_PERIOD,clientSchedulePreviewRows} from './pc-client-execution-preview.mjs';

// Read the exact customer projections used by the two PC tabs. No patient-side fixtures or writes.
export function readPatientPcSchedules(customerId,{db=load(),role='patient'}={}){
 const customer=db.patients?.find(row=>String(row.id)===String(customerId));
 if(!customer)return {customer:null,config:null,execution:[],followup:[]};
 const execution=executionPreviewView(customer,clientExecutionRecords(customer,db));
 const followup=clientFollowupPlanView(customer,{db,patients:[customer],role});
 return {customer,config:execution.config,execution:execution.rows,followup:followup.rows};
}
export function readPatientSchedulePreview(customer,type){
 const template=customer&&readClientSchedulePreviewTemplate(customer);
 if(!template)return null;
 const rows=CLIENT_SCHEDULE_PREVIEW_MODULES.flatMap(module=>{
  const schedule=readTemplateArchiveSchedule(template,module.id,type);
  return clientSchedulePreviewRows(type,module,schedule).map((row,index)=>({
   ...row,id:`plan-preview:${module.id}:${row.date}:${row.time}:${index}`,
   kind:'plan',categoryId:module.id,categoryName:module.name,sourceType:'plan-preview',
  }));
 });
 return {period:CLIENT_SCHEDULE_PREVIEW_PERIOD,rows};
}
export function patientScheduleText(value){
 if(value===undefined||value===null)return '';
 if(Array.isArray(value))return value.map(patientScheduleText).filter(Boolean).join('、');
 if(typeof value==='object')return Object.hasOwn(value,'value')?patientScheduleText(value.value):Object.entries(value).filter(([key])=>!/(?:^id$|Id$|Ref|version)/i.test(key)).map(([,item])=>patientScheduleText(item)).filter(Boolean).join('、');
 const text=String(value).replace(/[（(]\s*Mock(?:示例)?\s*[）)]/gi,'').trim();
 return /^(?:虚构原型样例|Mock(?:示例)?|Demo|示例|演示|测试|原型)$/i.test(text)?'':text;
}
export const followupActualTime=record=>record.actualStart||[record.date,record.time].filter(Boolean).join('T');
export function patientFollowupRecords(row,customerId,now=new Date()){
 return (row.records||[]).filter(record=>{
  if(String(record.patientId||record.customerId)!==String(customerId)||record.visibility==='内部记录')return false;
  if(record.result?record.result!=='已联系':!['已完成','已确认'].includes(record.status))return false;
  const time=new Date(followupActualTime(record)).getTime();
  if(!Number.isFinite(time)||time>new Date(now).getTime())return false;
  if(record.publishedAt&&new Date(record.publishedAt).getTime()>new Date(now).getTime())return false;
  return true;
 }).sort((a,b)=>followupActualTime(a).localeCompare(followupActualTime(b)));
}
export function patientFollowupContent(record){
 if(record.publicContent)return patientScheduleText(record.publicContent);
 const content=patientScheduleText(record.text||record.issues);
 const items=(record.formFollowupItems||[]).map(item=>{
  const value=patientScheduleText(record.formFollowupValues?.[item.id]);
  return value?item.label+'：'+value:'';
 }).filter(Boolean);
 return [content,...items].filter(Boolean).join('\n');
}
