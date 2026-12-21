import {catalogue,templateForms,getTemplate} from './archive-indicator-config-model.mjs';
import {CLIENT_PLAN_UI_KEY} from './pc-client-plan-mocks.mjs';
import {EXECUTION_PLAN_KEY,EXECUTION_PLAN_PACKAGE,EXECUTION_PLAN_TASKS,localPlanDate,normalizeExecutionPlan} from './pc-client-execution-plan-model.mjs';
import {createClientFormFollowupPlan} from './pc-form-followup-model.mjs';
import {captureEnrollmentBaseline} from './pc-client-baseline-model.mjs';
import {isClientCycleTerminated} from './pc-client-cycle-state.mjs';
import {load} from './store.mjs';

const visibleCategories=new Set(['01','02','04','05','06','07','09','10','11']);
const hasValue=value=>value!==undefined&&value!==null&&value!==''&&(!Array.isArray(value)||value.length>0);
export const isBrowserPlanCustomer=patient=>!!(patient?.browserIntake&&patient.id?.startsWith('browser-client-'));

function planSections(draft){
 const values=draft.recordValues||{},groups=new Map();
 for(const form of templateForms(draft)){
  if(!visibleCategories.has(form.categoryId))continue;
  const fields=form.fields.flatMap(field=>{
   const value=values[field.id],target=values[field.id+'::slot:target'];
   return hasValue(value)||hasValue(target)?[{fieldRefId:field.id,indicatorId:field.indicatorId,formId:form.id,
    templateId:draft.id,label:field.label,unit:field.unit,value,target}]:[];
  });
  if(!fields.length)continue;
  if(!groups.has(form.categoryId))groups.set(form.categoryId,[]);
  groups.get(form.categoryId).push({id:form.id,title:form.name,fields});
 }
 return catalogue.categories.filter(category=>groups.has(category.id))
  .map(category=>({id:category.id,title:category.name,groups:groups.get(category.id)}));
}

export function readApprovedBrowserPlan(patientId,{patient,details=true,storage=globalThis.localStorage}={}){
 if(!patientId)return null;
 patient??=load().patients.find(row=>row.id===patientId);
 if(!isBrowserPlanCustomer(patient)||patient.id!==patientId)return null;
 const record=JSON.parse(storage?.getItem(CLIENT_PLAN_UI_KEY)||'{}')?.[patientId];
 const draft=record?.draft;
 if(record?.status!=='已审核'||!draft||record.customerId!==patientId)return null;
 const cycle=patient.cycle?.planId===draft.id?patient.cycle:null;
 const endState=['已出组','已结束'].includes(cycle?.state);
 const enrollmentStatus=endState?'已出组':cycle&&isClientCycleTerminated(patient,storage)?'已终止':cycle?.state==='管理中'?'已入组':cycle?.state==='待确认出组'?'待出组':'待入组';
 const plan={id:draft.id,patientId,cycleId:cycle?.id||'',patientName:patient.name,direction:patient.focus,title:draft.name,version:draft.version||'V1.0',
  author:record.approvedBy||cycle?.owner||patient.manager||'',confirmedAt:record.approvedAt||'',
  start:cycle?.start||'',end:cycle?.end||'',review:cycle?.review||'',frequency:cycle?.frequency||'',
  status:'已审核',enrollmentStatus};
 if(!details)return plan;
 return {...plan,sections:planSections(draft)};
}

export function activateApprovedBrowserPlan(patient,record,actor,{storage=globalThis.localStorage,now=new Date()}={}){
 const submitted=isBrowserPlanCustomer(patient)&&patient.browserIntake.baseline?.submitted;
 if(!submitted||patient.browserIntake.baseline.draft||record?.customerId!==patient.id||record.status!=='已审核')throw Error('请先提交本人基线并确认个人方案');
 if(patient.cycle?.id)throw Error('本期管理已有记录');
 const {draft,sourceTemplateId}=record,at=now.toISOString();
 const executionPlans=JSON.parse(storage?.getItem(EXECUTION_PLAN_KEY)||'{}');
 const previous=executionPlans[patient.id],cycleId='cycle-'+crypto.randomUUID(),planVersion=draft.version||'V1.0';
 const executionPlan=normalizeExecutionPlan({...previous,customerId:patient.id,cycleId,planId:draft.id,version:planVersion,
  packageName:previous?.packageName||draft.name,start:previous?.start||localPlanDate(now),
  duration:previous?.duration||EXECUTION_PLAN_PACKAGE.duration,
  displayMock:false,tasks:previous?.tasks||[{...EXECUTION_PLAN_TASKS.find(task=>task.id==='feeling'),day:1}]});
 const {start,end}=executionPlan;
 patient.cycle={...patient.cycle,id:cycleId,planId:draft.id,planVersion,start,end,review:end,confirmedVersion:planVersion,
  template:getTemplate(sourceTemplateId)?.name||draft.name,goal:draft.name,owner:actor,state:'管理中'};
 captureEnrollmentBaseline(patient,{at,actor,storage});
 const followupPlan=createClientFormFollowupPlan(patient,record,{activatedAt:at,owner:actor,storage});
 executionPlans[patient.id]=executionPlan;
 return {record:{...record,approvedBy:record.approvedBy||actor,followupPlan},executionPlans};
}
