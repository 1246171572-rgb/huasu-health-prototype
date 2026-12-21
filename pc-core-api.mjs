import {demoRequest} from './demo-data-client.mjs';
import {browserIntakeMode} from './intake-browser-mode.mjs';
import {localHealthEnabled} from './local-health-client.mjs';
import {clientArchiveForms} from './pc-indicator-fields.mjs';
let state=null,pending=null,accountCode='';
let intakePatients=[],intakeGeneration=0,intakeAccount='';
let localView=null,localRequest=null;
export const isPcCoreRoute=route=>/^(?:clients|client|care|execution|followups|assessments|reports|report-monitoring)(?:\/|$)/.test(String(route).replace(/^#/,'').split('?')[0]);
export function pcCoreView(){return state;}
export function clearPcCoreView(){state=null;pending=null;accountCode='';intakePatients=[];intakeAccount='';intakeGeneration++;localView=null;localRequest=null;}
export async function loadPcCoreView(code,{refresh=false}={}){
 if(browserIntakeMode())return null;
 if(!code)return null;if(accountCode!==code){state=null;pending=null;accountCode=code;}
 if(state&&!refresh)return state;if(pending)return pending;
 pending=demoRequest('core/view',{terminal:'pc',accountCode:code}).then(data=>{state=data;return data;}).finally(()=>{pending=null;});return pending;
}
export function coreFieldApi(path,options={}){return demoRequest('core/'+path,{terminal:'pc',accountCode:sessionStorage.getItem('demo-account-pc'),...options});}
export async function refreshPcIntake(code){
 if(!code)return;
 if(browserIntakeMode()){
  if(!isPcCoreRoute(location.hash)||!localHealthEnabled())return;
  return refreshLocalHealth(code);
 }
 if(code!==intakeAccount){intakePatients=[];intakeAccount=code;}
 const generation=++intakeGeneration;
 try{
  const data=await demoRequest('core/intake-view',{terminal:'pc',accountCode:code});
  if(generation!==intakeGeneration||sessionStorage.getItem('demo-account-pc')!==code)return;
  if(JSON.stringify(intakePatients)===JSON.stringify(data.patients))return;
  intakePatients=data.patients;
  window.dispatchEvent(new Event('demo-change'));
 }catch{
  // Standalone prototype deployments can continue to use their browser records.
 }
}

function refreshLocalHealth(code){
 if(localRequest?.code===code)return localRequest.promise;
 const request={code};
 localRequest=request;
 request.promise=fetch('/api/local-health/pc',{
  credentials:'same-origin',cache:'no-store',headers:{'X-Demo-Account':code}
 }).then(async response=>{
  if(!response.ok)return null;
  const {data}=await response.json();
  return Array.isArray(data?.patients)?data:null;
 }).catch(()=>null).then(data=>{
  if(localRequest!==request||sessionStorage.getItem('demo-account-pc')!==code)return;
  if(localView?.code===code&&JSON.stringify(localView.data)===JSON.stringify(data))return;
  if(!data&&!localView)return;
  localView=data?{code,data}:null;
  window.dispatchEvent(new Event('demo-change'));
 }).finally(()=>{if(localRequest===request)localRequest=null;});
 return request.promise;
}

function patientFor(row,patients){
 const matches=patients.filter(p=>row.sourcePatientId&&String(p.id)===String(row.sourcePatientId));
 if(matches.length===1)return matches[0];
 const exact=patients.find(p=>String(p.id)===String(row.id));
 if(exact)return exact;
 const phone=String(row.phone??'').trim();
 if(!phone)return null;
 const byPhone=patients.filter(p=>String(p.phone??'').trim()===phone);
 return byPhone.length===1?byPhone[0]:null;
}

const profileFields={
 acfld_1594f07940ca:'name',acfld_56dda16ec3a6:'gender',acfld_59ffe9a27554:'birthDate',
 acfld_f7df74d4626e:'age',acfld_7718934ac3ff:'idCard',acfld_c588af8f4a90:'phone',
 acfld_a7abda4d16e4:'contactName',acfld_bacbdf9d841c:'contactPhone',
 acfld_7b5a417b0ea3:'address',acfld_659b5e58b064:'address',
};

function projectProfile(patient,dbFields){
 const form=clientArchiveForms(patient,['01'])[0];
 if(!form)return null;
 const fields={};
 for(const field of form.fields){
  const key=field.sourceFieldIds?.map(id=>profileFields[id]).find(id=>id&&Object.hasOwn(dbFields,id));
  if(key)fields[field.id]={value:dbFields[key]??'',supplements:{},recordedRoles:['actual']};
 }
 if(!Object.keys(fields).length)return null;
 return {id:'local-health-profile-'+patient.id,patientId:patient.id,cycleId:form.cycleId,
  templateId:form.templateId,formId:form.id,categoryId:'01',kind:'profile',
  fields,formSnapshot:form};
}

function projectPatient(row,original,id){
 const {id:_id,sourcePatientId,...fields}=structuredClone(row);
 if(Object.hasOwn(fields,'healthDemand')||Object.hasOwn(fields,'diseases')){
  fields.pcFilingExtras={...original?.pcFilingExtras};
  if(Object.hasOwn(fields,'healthDemand'))fields.pcFilingExtras.healthRequest=fields.healthDemand??'';
  if(Object.hasOwn(fields,'diseases'))fields.pcFilingExtras.existingDiseases=Array.isArray(fields.diseases)
   ?fields.diseases.join('、'):fields.diseases??'';
  for(const key of ['familyHistory','allergies','surgeryHospitalHistory','longTermMedication']){
   if(Object.hasOwn(fields,key))fields.pcFilingExtras[key]=fields[key]??'';
  }
 }
 if(Object.hasOwn(fields,'cycle')){
  fields.cycle={id:'',state:'',directionPlans:{},baseline:[],...fields.cycle};
 }
 const emptyPatient={family:{enabled:false},cycle:{id:'',state:'',directionPlans:{},baseline:[]},
  reports:[],baseline:[],history:[],tasks:[],metrics:[],followups:[],reminders:[],
  orders:[],services:[],directionRecords:[],directionFollowups:[],directionAssessments:[],
  staffPublications:[],serviceMessages:[]};
 const patient={...(original??emptyPatient),...fields,id};
 const profile=projectProfile(patient,fields);
 if(profile){
  fields.pcIndicatorRecords=[profile,...(patient.pcIndicatorRecords||[]).map(record=>{
   if(record.formId!==profile.formId||record.templateId!==profile.templateId||record.cycleId!==profile.cycleId)return record;
   return {...record,fields:Object.fromEntries(Object.entries(record.fields||{}).filter(([key])=>!Object.hasOwn(profile.fields,key)))};
  })];
 }
 return {...patient,...fields,_localHealthFields:Object.keys(fields)};
}

function overlayLocalHealth(db){
 if(!localView||sessionStorage.getItem('demo-account-pc')!==localView.code)return db;
 const account=db.accounts.find(row=>row.enabled&&row.id===localView.code);
 if(!account)return db;
 const scope=new Set((account.scope||'').split(','));
 const admin=account.role==='管理员'&&sessionStorage.getItem('demo-role-pc')==='admin';
 const matched=new Map(),inserted=[],visibleIds=new Map();
 for(const row of localView.data.patients){
  if(!row?.id)continue;
  const original=patientFor(row,db.patients);
  if(!admin&&(!original||!scope.has(original.id)))continue;
  const id=original?.id??String(row.id);
  visibleIds.set(String(row.id),id);
  const patient=projectPatient(row,original,id);
  if(original)matched.set(id,patient);
  else inserted.push(patient);
 }
 const queue=(localView.data.queue||[]).flatMap(row=>{
  const patientId=visibleIds.get(String(row.patientId));
  return patientId?[{...structuredClone(row),patientId,_localHealthQueue:true}]:[];
 });
 const queueIds=new Set(queue.map(row=>row.id));
 return {...db,patients:[...db.patients.map(p=>matched.get(p.id)||p),...inserted],
  queue:[...queue,...db.queue.filter(row=>!queueIds.has(row.id))]};
}

export function stripPcLocalHealthView(db,previous){
 if(!db.patients.some(p=>p._localHealthFields)&&!db.queue.some(row=>row._localHealthQueue))return db;
 const patients=db.patients.flatMap(p=>{
  if(!p._localHealthFields)return [p];
  const source=previous.patients.find(row=>row.id===p.id);
  if(!source)return [];
  const {_localHealthFields,...rest}=p;
  for(const key of _localHealthFields){
   if(Object.hasOwn(source,key))rest[key]=source[key];
   else delete rest[key];
  }
  return [rest];
 });
 const queue=db.queue.flatMap(row=>{
  if(!row._localHealthQueue)return [row];
  const source=previous.queue.find(old=>old.id===row.id);
  return source?[source]:[];
 });
 return {...db,patients,queue};
}

export function overlayPcCoreView(db){
 if(typeof document==='undefined'||document.body?.dataset.app!=='pc')return db;
 if(browserIntakeMode())return overlayLocalHealth(db);
 if(state)return {...db,patients:state.patients,queue:state.queue??db.queue};
 if(!intakePatients.length||sessionStorage.getItem('demo-account-pc')!==intakeAccount)return db;
 const incoming=new Map(intakePatients.map(p=>[p.id,p]));
 const patients=db.patients.map(p=>{
  const saved=incoming.get(p.id);if(!saved)return p;
  incoming.delete(p.id);
  const records=saved.pcIndicatorRecords.filter(r=>r.rawRecord?.source_kind==='guided_intake');
  return {...p,name:saved.name,gender:saved.gender,age:saved.age,phone:saved.phone,
   _guidedIntake:true,patientFiling:saved.patientFiling,
   pcIndicatorTemplateIds:saved.pcIndicatorTemplateIds??p.pcIndicatorTemplateIds,
   pcIndicatorPrimaryTemplateId:saved.pcIndicatorPrimaryTemplateId??p.pcIndicatorPrimaryTemplateId,
   pcIndicatorRecords:[...records,...(p.pcIndicatorRecords||[]).filter(r=>r.rawRecord?.source_kind!=='guided_intake')]};
 });
 const accountId=sessionStorage.getItem('demo-account-pc');
 const accounts=db.accounts.map(account=>account.id===accountId?{
  ...account,scope:[...new Set([...(account.scope||'').split(','),...intakePatients.map(p=>p.id)])].filter(Boolean).join(',')
 }:account);
 return {...db,accounts,patients:[...patients,...incoming.values()]};
}
