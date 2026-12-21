import {templateForms} from './archive-indicator-config-model.mjs';
import {clientArchiveTemplates,clientArchiveForms,getClientArchiveValue,getClientIndicatorEntry} from './pc-indicator-fields.mjs';
import {nextClientEnrollmentNumber} from './pc-client-enrollment.mjs';
import {CLIENT_PLAN_MOCKS} from './pc-client-plan-mocks.mjs';
import {recordFieldSlots} from './pc-record-sheet.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';

export function existingClientPlanTemplate(p){
 const templates=clientArchiveTemplates(p),primary=p.pcIndicatorPrimaryTemplateId||p.archivePrimaryTemplateId;
 return templates.find(t=>t.id===primary)||templates.find(t=>t.selectionStatus!=='待确认')||((CLIENT_PLAN_MOCKS[p.id]||p.name==='李淑芬')?templates[0]:null);
}
const personalCaseTargets=new Map(PATIENT_FULL_CASE.chapters.flatMap(chapter=>chapter.groups.flatMap(group=>
 group.fields.filter(field=>field.roles?.target).map(field=>[field.fieldRefId,field]))));
const originalUnit=unit=>/^原.*单位$/.test(unit);
export function approvedPlanTargets(p,record){
 if(record?.status!=='已审核')return [];
 const {draft,sourceTemplateId}=record;
 const version=p.cycle?.planVersion??p.cycle?.version;
 const useSnapshot=p.id===PATIENT_FULL_CASE.patientId&&p.cycle?.id==='C-MOBILE-DIABETES-20261001'&&
  String(version)===String(PATIENT_FULL_CASE.version)&&PATIENT_FULL_CASE.templateIds.includes(sourceTemplateId);
 const supplemental=useSnapshot?clientArchiveTemplates(p).filter(template=>template.id!==sourceTemplateId&&
  template.selectionStatus!=='待确认'&&PATIENT_FULL_CASE.templateIds.includes(template.id)):[];
 const sources=[{template:draft,templateId:sourceTemplateId,values:draft.recordValues||{}},
  ...supplemental.map(template=>({template,templateId:template.id,values:{}}))];
 return sources.flatMap(({template,templateId,values})=>templateForms(template).flatMap(form=>form.fields.flatMap(field=>{
  if(!field.recordRoles?.includes('target'))return [];
  const snapshot=useSnapshot?personalCaseTargets.get(field.id):null;
  const target=snapshot?.templateId===templateId?snapshot.roles.target:null;
  const unit=originalUnit(field.unit)?target?.unit||'':field.unit||'';
  const key=field.id+'::slot:target';
  const saved=getClientIndicatorEntry(p,{...field,formId:form.id,templateId},'target').value;
  const value=Object.hasOwn(values,key)?values[key]:saved!==''?saved:target?.unit===unit?target.value:undefined;
  if(value===undefined||value===null||value===''||(Array.isArray(value)&&!value.length))return [];
  return [{field:{...field,categoryId:form.categoryId},value,unit}];
 })));
}
export function clientPlanTargetValues(patient,record){
 return Object.fromEntries(approvedPlanTargets(patient,record).map(({field,value,unit})=>
  [field.id,originalUnit(field.unit)&&unit?`${value} ${unit}`:value]));
}
export function diseaseDemoArrangementValues(patient,templateId){
 return Object.fromEntries(clientArchiveForms(patient,['03']).filter(form=>form.templateId===templateId).flatMap(form=>
  form.fields.flatMap(field=>{
   const value=getClientArchiveValue(patient,field);
   if(value==='')return [];
   const slot=recordFieldSlots(field).find(item=>item.id==='actual');
   return [[slot?field.id+'::slot:actual':field.id,value]];
  })));
}
function recordValues(p){const values={};for(const form of clientArchiveForms(p))for(const field of form.fields){const value=getClientArchiveValue(p,field);if(value!==''&&value!==undefined&&value!==null&&!Object.hasOwn(values,field.id))values[field.id]=value;}return values;}
export const personalPlanName=p=>p.demoExecutionPlan&&p.cycle?.template||((p.name||'客户')+'个人健康管理方案');
export function initializeClientPlanRecord(p,template){
 const draft=structuredClone(template);draft.id='client-plan-'+p.id;draft.name=personalPlanName(p);draft.recordValues=recordValues(p);
 return {customerId:p.id,sourceTemplateId:template.id,status:'待审核',enrollmentNumber:nextClientEnrollmentNumber(p),draft};
}
