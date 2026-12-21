import {PLAN_DISPLAY_KEY,planReviewFor} from '../plan-service-packages.mjs';
import {FORM_FOLLOWUP_KEY,readClientFormFollowupPlan,readFormFollowup} from '../pc-form-followup-model.mjs';
import {CLIENT_PLAN_UI_KEY} from '../pc-client-plan-mocks.mjs';
import {readClientAssessmentReports} from '../pc-assessment-management.mjs';

const CONTACT_KEY='huasuo-pc-execution-prototype-v1';
const source=(kind,id,key)=>({kind,resource_ref:id,storage_key:key,
 ...(kind==='plan_followup_review'?{module:'plan-service-packages.mjs'}:{})});
const own=(row,id)=>(!row.patientId||row.patientId===id)&&(!row.customerId||row.customerId===id);

export function clientFollowupData(patient){
 const id=patient?.id;
 if(!id)return {customer_ref:null,plan:null,forms:[],records:[],assessments:[]};
 // Existing display readers catch storage errors. Read saved JSON first so failures remain visible.
 const saved=JSON.parse(globalThis.localStorage?.getItem(CONTACT_KEY)||'{}');
 for(const key of [PLAN_DISPLAY_KEY,CLIENT_PLAN_UI_KEY,FORM_FOLLOWUP_KEY])
  JSON.parse(globalThis.localStorage?.getItem(key)||'null');
 const review=planReviewFor(id),formPlan=readClientFormFollowupPlan(patient),records=new Map();
 for(const row of review?.followups??[])
  records.set(row.id,{...row,source:source('plan_followup_review',row.id)});
 for(const [kind,list] of [['followup',patient.followups],['direction-followup',patient.directionFollowups],['contact-attempt',patient.pcContactAttempts]]){
  for(const [index,row] of (list??[]).entries())if(own(row,id)){
   const key='contact:'+id+':'+kind+':'+(row.id||index);
   records.set(key,{...row,id:key,recordId:row.id,source:source('patient_'+kind,row.id)});
  }
 }
 for(const row of saved.contact??[]){
  if(row.deleted){records.delete(row.id);continue;}
  if(own(row,id)&&(row.patientId===id||row.customerId===id||records.has(row.id)))
   records.set(row.id,{...records.get(row.id),...row,source:source('pc_followup_contact',row.id,CONTACT_KEY)});
 }
 const list=[...records.values()].filter(row=>row.visibility!=='内部记录')
  .sort((a,b)=>String(b.actualStart||b.date||b.plannedAt||'').localeCompare(String(a.actualStart||a.date||a.plannedAt||'')));
 const formIds=new Set([...(formPlan?.rows??[]).map(row=>row.formId),...list.map(row=>row.formId)].filter(Boolean));
 const forms=[...formIds].map(formId=>readFormFollowup(formId)).filter(Boolean).map(form=>({
  id:form.formId,name:form.formName,version:form.version,enabled:form.enabled,fields:form.items,
  source:source('form_followup',form.formId,FORM_FOLLOWUP_KEY)
 }));
 const plan=formPlan?{id:formPlan.planId,version:formPlan.version,start:formPlan.start,end:formPlan.end,
  owner:formPlan.owner,activatedAt:formPlan.activatedAt,
  forms:formPlan.rows.map(({formId,intervalDays,firstDay,enabled})=>({formId,intervalDays,firstDay,enabled})),
  source:source('client_form_followup_plan',formPlan.planId,CLIENT_PLAN_UI_KEY)}
  :review?{id:review.caseId,name:review.planName,version:review.planVersion,start:review.planStart,end:review.planEnd,
   owner:review.owner,confirmedAt:review.confirmedAt,
   nodes:review.followups.map(({id,plannedAt,method})=>({id,plannedAt,method})),
   source:source('plan_followup_review',review.caseId)}:null;
 const assessments=readClientAssessmentReports(patient,{readReview:false}).flatMap(group=>group.reports)
  .filter(row=>row.status==='已审核'&&row.version&&String(row.content??'').trim())
  .map(row=>({...row,source:source('client_assessment',row.id)}));
 return {customer_ref:id,plan,forms,records:list,assessments};
}
