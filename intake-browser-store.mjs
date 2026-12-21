import {browserFormDefinition,intakePatientTemplates,storedBrowserAnswers,validateBrowserForm,emptyValue,browserBaselineStatus} from './intake-browser-contract.mjs';
import {clientArchiveForms,appendClientIndicatorRecord} from './pc-indicator-fields.mjs';
import {clientPlanStage} from './pc-client-enrollment.mjs';
import {isCompletedDiseaseDemo} from './pc-client-plan-mocks.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';
import {mobileShowcaseBaseline} from './patient-li-shufen-mock.mjs';
import {readClientBaseline} from './pc-client-baseline-model.mjs';
import compactBaselineDefinition,{baselineRequestIndicator} from './baseline-form-definition.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';

export const INTAKE_PATIENT_KEY='huasuo-browser-intake-patient-v1';
export const INTAKE_OWNER_KEY='huasuo-browser-intake-owner-v1';
const copy=value=>JSON.parse(JSON.stringify(value));
const uuid=()=>globalThis.crypto.randomUUID();

function readDemoBaseline(patient,storage){
  const meta=patient.browserIntake?.baseline;
  if(!patient.id.startsWith('pc-demo-')||!patient.demoFiling)return null;
  if(meta?.draft||meta?.personalUpdated)return null;
  const state=readClientBaseline(patient,storage);
  const complete=state.exists&&(state.status==='submitted'||patient.demoFiling.baseline==='已填写');
  const status=state.status==='draft'?'draft':complete?'completed':patient.demoFiling.baseline==='需补充'?'needs_update':'not_submitted';
  return {state,view:{status,revision:meta?.revision||0,receipt:null,submitted_receipt:null,
    current_complete:status==='completed',has_submission:complete,has_draft:status==='draft',locked:state.locked}};
}

function demoBaselineOverview(patient,baseline){
  const {definition,state}=patient.cycle?.enrollmentBaseline||{};
  const schema=baseline.formDefinition||definition||compactBaselineDefinition;
  const source=baseline.status==='submitted'||!state?baseline:state;
  const directions=schema.directions.filter(direction=>source.selected.includes(direction.id));
  return {fields:[{...schema.request,indicatorId:baselineRequestIndicator},
    ...[...schema.focus,...schema.common].map(field=>({...field,group:'补充健康情况'})),
    ...directions.flatMap(direction=>direction.fields.map(field=>({...field,group:direction.name,directionId:direction.id})))],
    values:{...source.answers,[schema.request.id]:source.request}};
}
export function createBrowserIntakeStore({read,write,storage=globalThis.localStorage,definitions=browserFormDefinition}) {
  const patient=id=>read().patients.find(row=>row.id===id)||null;
  const definition=(formId,id)=>definitions(formId,patient(id)||{},storage);
  const currentId=()=>storage?.getItem(INTAKE_PATIENT_KEY)||'';
  const owner=()=>{let id=storage.getItem(INTAKE_OWNER_KEY);if(!id){id=uuid();storage.setItem(INTAKE_OWNER_KEY,id);}return id;};
  function status(id=currentId()){
    const p=patient(id),meta=p?.browserIntake||{};
    if(!p)return {progress:'visitor',profile:null,form_statuses:{basic_profile:{status:'not_submitted'},disease_baseline:{status:'not_submitted'}},source:'browser_prototype'};
    const demoReceipt=mobileShowcaseBaseline.receipt;
    const demo=readDemoBaseline(p,storage);
    const baseline=id===MOBILE_SHOWCASE_ID&&!meta.baseline?.personalUpdated?{status:'completed',revision:demoReceipt.revision,receipt:demoReceipt,
      submitted_receipt:demoReceipt,has_draft:false,current_complete:true,locked:false}
      :demo?.view||browserBaselineStatus(p,storage,definition('disease_baseline',id));
    return {progress:baseline.current_complete?'completed':'baseline_pending',profile:{customerId:p.id,name:p.name,sex_code:p.gender,reported_age:p.age,self_phone:p.phone,archived:true},
      sexOptions:definition('basic_profile',id).fields.find(f=>f.parameter==='sex_code')?.options||[],
      form_statuses:{basic_profile:{status:'archived',receipt:meta.profileReceipt},disease_baseline:baseline},source:'browser_prototype'};
  }
  function saveProfile({answers,version,request_id,authorized,staffAccountId}){
    const db=read(),def=definitions('basic_profile',{},storage);
    const staff=staffAccountId!==undefined&&db.accounts?.find(account=>account.id===staffAccountId&&account.enabled&&account.role==='健康管理师');
    if(staffAccountId!==undefined&&!staff)throw Error('请使用已启用的健康管理师账号建档。');
    if(!authorized)throw Error(staff?'请先确认已获客户授权。':'请先核对本人资料和建档授权。');
    if(version!==def.version)throw Error('表单已更新，请重新读取。');
    const checked=validateBrowserForm(def,answers);if(!checked.valid)throw Error(checked.errors[0].message);
    const values=Object.fromEntries(def.fields.map(f=>[f.parameter,answers.find(a=>a.field_id===f.id)?.value]));
    const existing=db.patients.find(p=>String(p.phone??'').trim()===String(values.self_phone));
    if(existing){
      const meta=existing.browserIntake;
      if(request_id&&meta?.profileRequest===request_id&&meta.profileStaffAccountId===staffAccountId){
        if(!staff)storage.setItem(INTAKE_PATIENT_KEY,existing.id);
        return copy(meta.profileReceipt);
      }
      throw Error(staff?'该手机号已建档，请核对本人电话。':'此本人电话已有档案，请登录已有账号。');
    }
    const id='browser-client-'+uuid(),date=new Date().toISOString().slice(0,10),age=ageFromBirthDate(values.birth_date);
    const p=intakePatientTemplates({id,name:String(values.name).trim(),gender:values.sex_code,sex:values.sex_code,age,birthDate:values.birth_date,phone:String(values.self_phone),logged:true,
      manager:staff?.name||'',focus:'通用健康管理',managementDirections:[],archiveValues:{},archiveHistory:[],pcIndicatorRecords:[],reports:[],baseline:[],metrics:[],tasks:[],followups:[],history:[],chat:[],services:[],directionRecords:[],directionBaseline:{},directionFollowups:[],directionAssessments:[],referrals:[],devices:[],diary:[],notifications:[],bookings:[],orders:[],reminders:[],initialAssessments:[],staffPublications:[],staffDrafts:{},mobileArchiveDeliveries:[],assessment:null,family:{enabled:false},cycle:{id:'',state:'待建档',version:0,start:'',end:'',review:'',goal:'',frequency:'',domainContent:{}}},storage);
    const form=clientArchiveForms(p,['01'],undefined,storage)[0];
    const valuesById=Object.fromEntries(def.fields.filter(f=>!emptyValue(values[f.parameter])).map(f=>[f.field_ref,{value:values[f.parameter],supplements:{}}]));
    const ageField=form.fields.find(f=>f.sourceFieldIds?.includes('acfld_f7df74d4626e'));
    if(ageField)valuesById[ageField.id]={value:String(age),supplements:{}};
    appendClientIndicatorRecord(p,form,valuesById,{date,author:staff?.name||'本人',recordKind:'profile',source:staff?'H5健管师':undefined});
    const receipt={status:'archived',registered:true,customerId:id,record_ref:uuid(),version,request_id,source:'browser_prototype'};
    p.browserIntake={profileReceipt:receipt,profileRequest:request_id,baseline:{revision:0}};
    if(staff)p.browserIntake.profileStaffAccountId=staff.id;
    db.patients.push(p);
    for(const account of db.accounts||[]){
      const canView=account.role==='管理员'||account.role==='健康管理师'&&(!staff||account===staff);
      if(account.enabled&&canView)account.scope=[...new Set([...(account.scope||'').split(',').filter(Boolean),id])].join(',');
    }
    write(db);
    if(!staff)storage.setItem(INTAKE_PATIENT_KEY,id);
    return copy(receipt);
  }
  function readBaseline(id=currentId()){
    const p=patient(id);if(!p)throw Error('请先完成基本信息建档。');
    if(id===MOBILE_SHOWCASE_ID&&!p.browserIntake?.baseline?.personalUpdated){
      const snapshot=copy(mobileShowcaseBaseline);
      return {...snapshot,status:'completed',revision:p.browserIntake?.baseline?.revision||snapshot.receipt.revision,locked:false};
    }
    const def=definition('disease_baseline',id),meta=p.browserIntake?.baseline,locked=false;
    const demo=readDemoBaseline(p,storage);
    if(demo){
      const answers=storedBrowserAnswers(def,p).map((answer,index)=>def.fields[index].indicatorId===baselineRequestIndicator
        ? {...answer,value:demo.state.request||''}:answer);
      return {definition:def,revision:demo.view.revision,status:demo.view.status,locked:demo.view.locked,answers,receipt:null,
        ...(demo.view.current_complete?{overview:demoBaselineOverview(p,demo.state)}:{})};
    }
    const previous=meta?.draft||meta?.submitted;
    const shownDefinition=previous?.definition||def;
    return {definition:shownDefinition,revision:meta?.revision||0,status:status(id).form_statuses.disease_baseline.status,locked,
      answers:previous?.answers||storedBrowserAnswers(shownDefinition,p),receipt:previous?.receipt||null};
  }
  function saveBaseline({customerId=currentId(),answers,version,request_id,revision,draft=false,staffAccountId},healthHistory){
    const db=read(),p=db.patients.find(row=>row.id===customerId);if(!p)throw Error('请先完成基本信息建档。');
    const staff=staffAccountId!==undefined&&db.accounts?.find(account=>account.id===staffAccountId&&account.enabled&&account.role==='健康管理师');
    if(staffAccountId!==undefined&&!staff?.scope?.split(',').includes(customerId))throw Error('当前账号不在客户服务范围内');
    const meta=p.browserIntake?.baseline||{revision:0};
    const def=meta.draft?.definition||meta.submitted?.definition||definitions('disease_baseline',p,storage);
    if(request_id&&meta.lastRequest===request_id&&meta.lastStaffAccountId===staffAccountId)return copy(meta.lastReceipt);
    if(meta.revision!==revision)throw Error('资料已在另一页更新，请重新读取后再保存。');
    if(def.version!==version)throw Error('表单已更新，请重新读取。');
    const checked=validateBrowserForm(def,answers,{draft});if(!checked.valid)throw Error(checked.errors[0].message);
    const receipt={status:draft?'draft':'submitted',customerId,record_ref:uuid(),request_id,version,revision:revision+1,source:'browser_prototype'};
    const snapshot={answers:copy(answers),definition:copy(def),version,receipt,savedAt:new Date().toISOString()};
    if(draft)meta.draft=snapshot;
    else{
      for(const form of clientArchiveForms(p,['01','02'],undefined,storage)){
        const fields=def.fields.filter(f=>f.form_ref===form.id&&f.template_ref===(form.templateId||''));
        // The common disease field has no template binding in the tool contract.
        if(form.categoryId==='01')fields.push(...def.fields.filter(f=>f.form_ref===form.id&&!f.template_ref));
        const entries=Object.fromEntries(fields.map(f=>{const a=answers.find(x=>x.field_id===f.id);return [f.field_ref,a&&!emptyValue(a.value)?{value:a.value,supplements:Object.fromEntries((a.supplements||[]).map(s=>[s.id,s.value]))}:null];}).filter(([,value])=>value));
        if(Object.keys(entries).length)appendClientIndicatorRecord(p,form,entries,{date:snapshot.savedAt.slice(0,10),
          author:staff?.name||'本人',source:staff?'H5健管师':undefined,recordKind:'baseline',preEnrollmentIntake:true});
      }
      meta.submitted=snapshot;delete meta.draft;
    }
    Object.assign(meta,{personalUpdated:true,revision:revision+1,lastRequest:request_id,lastReceipt:receipt,lastStaffAccountId:staffAccountId});p.browserIntake??={};p.browserIntake.baseline=meta;
    if(healthHistory)for(const key of ['familyHistory','allergies','surgeryHospitalHistory','longTermMedication'])p[key]=healthHistory[key];
    const drafts=JSON.parse(storage.getItem('pc-prototype-clients-20261107')||'{}');
    delete drafts[customerId+'::baseline'];storage.setItem('pc-prototype-clients-20261107',JSON.stringify(drafts));
    write(db);return copy(receipt);
  }
  function saveHealthHistory(customerId, history) {
    if(customerId!==currentId())throw Error('当前账号已切换，请重新打开健康病史。');
    const current=readBaseline(customerId);
    if(current.locked||clientPlanStage(patient(customerId))==='已入组')throw Error('已入组档案仅供查阅。');
    const previous=new Map(current.answers.map(answer=>[answer.field_id,answer]));
    const diagnoses=String(history.diseases||'').trim();
    const goal=String(history.goal||'').trim();
    if(!diagnoses||!goal)throw Error('请填写既往史和本次最想解决的问题。');
    const answers=current.definition.fields.flatMap(field=>{
      const prior=previous.get(field.id);
      const answer={field_id:field.id,unit:field.unit||'',supplements:prior?.supplements||[]};
      if(field.indicatorId===baselineRequestIndicator)return [{...answer,value:goal}];
      if(field.indicatorId!=='ind_51b10a63a60b')return prior?[prior]:[];
      if(field.type!=='multiselect')return [{...answer,value:diagnoses}];
      const entries=[...new Set(diagnoses.split(/[、，,；;\n]+/).map(value=>value.trim()).filter(Boolean))];
      const known=entries.filter(value=>field.options.includes(value));
      const other=entries.filter(value=>!field.options.includes(value));
      answer.supplements=answer.supplements.filter(part=>part.id!=='other_detail');
      if(other.length){
        if(!field.options.includes('其他')||!field.supplements.some(part=>part.id==='other_detail'))throw Error('请核对既往史内容。');
        if(!known.includes('其他'))known.push('其他');
        answer.supplements.push({id:'other_detail',value:other.join('、')});
      }
      return [{...answer,value:known}];
    });
    return saveBaseline({customerId,answers,version:current.definition.version,revision:current.revision,request_id:uuid()},healthHistoryValues(history));
  }
  function healthHistoryValues(history){
    return Object.fromEntries(['familyHistory','allergies','surgeryHospitalHistory','longTermMedication'].map(key=>[key,String(history[key]||'').trim()]));
  }
  return {patient,currentId,owner,definition,status,saveProfile,readBaseline,saveBaseline,saveHealthHistory};
}
