import {tasks,getTaskRecordFields} from '../patient-preview-care.mjs';
import {PATIENT_FULL_CASE} from '../patient-full-case-data.mjs?v=20261106-fullcase3';
import {activeFeelingCheckin} from '../patient-checkin-mock.mjs';

export function clientTaskData(patient,{storage=globalThis.localStorage}={}){
 const id=patient?.id,key='patient-checkin-business-v1:'+id;
 const stored=JSON.parse(storage?.getItem(key)||'{}');
 const records=(stored.checkinMock?.records||[]).filter(row=>!row.customerId||row.customerId===id);
 const sample=id===PATIENT_FULL_CASE.patientId;
 const scheduled=sample?null:activeFeelingCheckin(id,{patient,storage});
 const own=sample?tasks:scheduled?[{...tasks.find(task=>task.id==='feeling'),title:scheduled.title,time:scheduled.time,frequency:'本次执行'}]:[];
 const forms=own.map(task=>({id:'checkin-detail/'+task.id,task_ref:task.id,title:task.short,
  read_only:['medication','education'].includes(task.id),
  fields:getTaskRecordFields(task.id).map(({id,fieldRefId,fieldKey,formId,indicatorId,label,type,unit,options})=>({
   id:fieldRefId||id,fieldRefId,fieldKey,formId,indicatorId,label,type,unit:unit||'',options:options||[]}))}));
 if(sample)forms.push({id:'checkin-questionnaire',task_ref:'feeling',title:'本次问卷',read_only:false,
  fields:getTaskRecordFields('feeling',{questionnaire:true}).map(({id,fieldRefId,formId,indicatorId,label,type,unit,options})=>({
   id:fieldRefId||id,fieldRefId,formId,indicatorId,label,type,unit:unit||'',options:options||[]}))});
 return {customer_ref:id||null,source:{system_id:'wenkang',resource_ref:key},
  tasks:own.map(task=>{const record=records.find(row=>scheduled?row.planItemId===scheduled.id:row.taskId===task.id&&row.date===stored.checkinDaily?.date);return {
   id:task.id,title:task.title,name:task.short,time:task.time,frequency:task.frequency,status:record?.status||'待完成',
   record_ref:record?.id||null,form_ref:'checkin-detail/'+task.id,route:'checkin-detail/'+task.id};}),forms,records};
}
