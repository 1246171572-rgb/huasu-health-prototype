import {clientArchiveForms, commonArchiveForm, getClientIndicatorEntry} from './pc-indicator-fields.mjs';
import {getTemplates} from './archive-indicator-config-model.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';
import {getClientArchiveValue} from './pc-archive-fields.mjs';
import {pcBasicInfoLabel} from './pc-display-labels.mjs';

const copy = value => JSON.parse(JSON.stringify(value));
// Identity translation belongs to the host adapter, not to the agents.
export const PROFILE_BINDINGS = Object.freeze({acfld_1594f07940ca:'name', acfld_56dda16ec3a6:'sex_code',
  acfld_59ffe9a27554:'birth_date', acfld_7718934ac3ff:'id_card', acfld_c588af8f4a90:'self_phone',
  acfld_a7abda4d16e4:'contact_name', acfld_bacbdf9d841c:'contact_phone', acfld_7b5a417b0ea3:'address'});
const profileRequired = new Set(['name','sex_code','birth_date','self_phone']);
const baselineCore = new Set(['ind_adb053a2c98beccafff79c6c','ind_51b10a63a60b']);
const supported = new Set(['text','textarea','number','select','multiselect','date','time','datetime']);
export const emptyValue = value => value == null || value === '' || typeof value === 'string' && !value.trim() || Array.isArray(value) && !value.length;
export function browserSupplementVisible(part,value){
  if(emptyValue(value))return false;
  if(part.id==='other_detail')return Array.isArray(value)?value.includes('其他'):String(value).includes('其他');
  if(!part.when||part.when==='answered')return true;
  return Array.isArray(value)?value.includes(part.when):String(value)===part.when;
}
export function definitionVersion(value) {
  let hash=2166136261;for(const ch of JSON.stringify(value)){hash^=ch.charCodeAt(0);hash=Math.imul(hash,16777619);}
  return 'browser-'+(hash>>>0).toString(16);
}
export function intakePatientTemplates(patient={}, storage=globalThis.localStorage) {
  if(patient.pcIndicatorTemplateIds?.length || patient.archiveTemplateIds?.length)return patient;
  const template=getTemplates(storage).find(row=>row.directionId==='general');
  if(!template)throw Error('当前通用基线表不可用。');
  return {...patient,pcIndicatorTemplateIds:[template.id],pcIndicatorPrimaryTemplateId:template.id};
}
export function browserFormDefinition(formId, patient={}, storage=globalThis.localStorage) {
  if(!['basic_profile','disease_baseline'].includes(formId))throw Error('当前表单不存在。');
  const resolved=intakePatientTemplates(patient,storage);
  const forms=clientArchiveForms(resolved,formId==='basic_profile'?['01']:['02'],undefined,storage);
  if(formId==='disease_baseline'){
    const common=commonArchiveForm();
    const disease=common.fields.filter(field=>baselineCore.has(field.indicatorId));
    if(disease.length)forms.unshift({...common,templateId:'',fields:disease});
  }
  const basicProfile=formId==='basic_profile';
  const fields=forms.flatMap(form=>form.fields.filter(field=>supported.has(field.type)).flatMap(field=>{
    const parameter=(field.sourceFieldIds||[]).map(id=>PROFILE_BINDINGS[id]).find(Boolean);
    if(basicProfile&&!parameter)return [];
    const key=[form.templateId||'',form.id,field.id].join('/');
    const explicitlyOptional=/选填|可选/.test(field.requirementStatus||'');
    return {...copy(field),id:key,field_ref:field.id,form_ref:form.id,template_ref:form.templateId||'',
      label:basicProfile?pcBasicInfoLabel(field.label):field.label,
      group:form.name,required:basicProfile?profileRequired.has(parameter):field.requirementStatus==='基线必填'||
        !explicitlyOptional&&baselineCore.has(field.indicatorId),parameter:basicProfile?parameter:undefined,
      supplements:copy(field.supplements||[])};
  }));
  const definition={form_id:formId,name:formId==='basic_profile'?'基本信息建档':'病种基线档案',fields,
    supported_modes:['page'],action:{type:formId==='basic_profile'?'open_profile':'open_baseline',
      label:formId==='basic_profile'?'开始建档':'填写基线'},source:'browser_prototype'};
  return {...definition,version:definitionVersion(definition)};
}
export function storedBrowserAnswers(definition,patient) {
  return definition.fields.map(field=>{
    const entry=getClientIndicatorEntry(patient,{...field,id:field.field_ref,formId:field.form_ref,templateId:field.template_ref});
    let value=entry.value;
    if(field.type==='multiselect'){try{value=JSON.parse(value||'[]');}catch{value=[];}}
    return {field_id:field.id,value,supplements:Object.entries(entry.supplements||{}).map(([id,value])=>({id,value})),unit:field.unit||''};
  });
}
export function readProfileField(patient, sourceId) {
  const field=clientArchiveForms(patient,['01'])[0]?.fields.find(field=>field.sourceFieldIds?.includes(sourceId));
  return (field?getClientIndicatorEntry(patient,field).value:'') || getClientArchiveValue(patient,sourceId);
}
export function browserBaselineStatus(patient,storage=globalThis.localStorage,definition){
  const meta=patient?.browserIntake?.baseline||{};
  const submitted=meta.submitted,draft=meta.draft;
  const def=submitted?.definition||definition||browserFormDefinition('disease_baseline',patient,storage);
  const complete=!!submitted&&submitted.version===def.version&&validateBrowserForm(def,submitted.answers).valid;
  return {status:draft?'draft':complete?'completed':submitted?'needs_update':'not_submitted',revision:meta.revision||0,
    receipt:draft?.receipt||submitted?.receipt||null,submitted_receipt:submitted?.receipt||null,
    has_draft:!!draft,current_complete:complete&&!draft,locked:false};
}
export function validateBrowserForm(definition,answers,{draft=false}={}) {
  const errors=[],byId=new Map(definition.fields.map(field=>[field.id,field])),seen=new Set();
  if(!Array.isArray(answers))throw Error('表单内容格式不正确。');
  const add=(field,message)=>errors.push({field_id:field.id,label:field.label,message});
  for(const answer of answers){
    const field=byId.get(answer?.field_id);
    if(!field||seen.has(answer.field_id))throw Error('表单含有未知或重复字段。');seen.add(field.id);
    if(emptyValue(answer.value))continue;
    const value=answer.value,text=String(value);
    if(field.type==='number'&&(!/^-?\d+(?:\.\d+)?$/.test(text)||!Number.isFinite(Number(value))))add(field,'请填写有效数值。');
    if(field.type==='select'&&!field.options.includes(value))add(field,'请选择当前表单提供的选项。');
    if(field.type==='multiselect'&&(!Array.isArray(value)||value.some(x=>!field.options.includes(x))||new Set(value).size!==value.length||value.includes('无')&&value.length>1))add(field,'请核对当前选项。');
    if(field.type==='date'&&(!/^\d{4}-\d{2}-\d{2}$/.test(text)||Number.isNaN(Date.parse(text))))add(field,'请填写有效日期。');
    if(field.type==='time'&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(text))add(field,'请填写有效时间。');
    if(field.type==='datetime'&&!/^\d{4}-\d{2}-\d{2}T/.test(text))add(field,'请填写有效日期和时间。');
    if(['text','textarea'].includes(field.type)&&(typeof value!=='string'||value.length>2000))add(field,'请核对填写内容。');
    if(field.parameter==='self_phone'&&!/^1\d{10}$/.test(text))add(field,'请核对本人手机。');
    if(field.parameter==='birth_date'&&(ageFromBirthDate(text)??0)<18)add(field,'请核对出生日期。');
    if(answer.unit!==undefined&&answer.unit!==(field.unit||''))add(field,'字段单位已变化，请重新核对。');
    const childIds=new Set();
    for(const part of answer.supplements||[]){
      const child=field.supplements.find(x=>x.id===part.id);
      if(!child||childIds.has(part.id)){add(field,'表单补充项已变化，请重新核对。');continue;}childIds.add(part.id);
      if(!browserSupplementVisible(child,value)||emptyValue(part.value))continue;
      const checked=validateBrowserForm({fields:[{...child,id:child.id,supplements:[]}]},[{field_id:child.id,value:part.value}],{draft});
      for(const error of checked.errors)add(field,child.label+'：'+error.message);
    }
    if(!draft)for(const child of field.supplements||[])if(child.required&&browserSupplementVisible(child,value)&&emptyValue(answer.supplements?.find(p=>p.id===child.id)?.value))add(field,'请填写'+child.label+'。');
  }
  if(!draft)for(const field of definition.fields){
    const answer=answers.find(row=>row.field_id===field.id);
    if(field.required&&emptyValue(answer?.value))add(field,'请填写'+field.label+'。');
  }
  return {valid:!errors.length,errors,missing_fields:errors.filter(x=>x.message.startsWith('请填写')).map(x=>x.field_id),validation_scope:'browser_prototype'};
}
