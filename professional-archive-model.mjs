// Professional H5 consumes the existing PC catalogue; it owns no health dictionary.
import {catalogue,getTemplates} from './archive-config-model.mjs?v=20261028c';
import {scopeTemplateText,templateRulesFor} from './archive-config-presentation.mjs?v=20261028c';
import {clientArchiveForms,clientArchiveTemplates,pcArchiveDirection,pcArchiveDirections,getClientArchiveValue,setClientArchiveValue,archiveFieldOptions,archiveValueUnitMismatch} from './pc-archive-fields.mjs?v=20261028c';

// Browser Mock is JSON data; this also accepts Vue's reactive patient proxies.
const clone=value=>JSON.parse(JSON.stringify(value));
const record=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const AGE_ID='acfld_f7df74d4626e',BIRTH_ID='acfld_59ffe9a27554';
const ids=catalogue.categories.map(category=>category.id);

export const STAFF_ARCHIVE_PAGE_SCOPES=[
 {route:'client/:pid/archive/09',categories:['09'],mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/overview',categories:['01','02'],mode:'summary_applicable_field_pool'},
 {route:'client/:pid/archive',categories:ids,mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/baseline',categories:['01','02'],mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/plan',categories:['03','04','05','06','07','08','09'],mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/execution',categories:['04','05','06','07','08','09','10'],mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/followup',categories:['10'],mode:'readonly_applicable_form_pool'},
 {route:'client/:pid/assessment',categories:['11'],mode:'readonly_applicable_form_pool'}
];

function patientRecord(patient){
 if(!record(patient)||typeof patient.id!=='string'||!patient.id)throw Error('未找到当前客户');
 return patient;
}
function multiple(value){
 if(Array.isArray(value))return value.map(String);
 if(!value)return [];
 try{const result=JSON.parse(value);if(Array.isArray(result))return result.map(String);}catch{}
 return String(value).split('、').filter(Boolean);
}

// Explicit parenthetical scopes are selected by the same presentation helper as PC.
// Filling conditions remain human-readable source rules, never new clinical logic.
export function staffArchiveForms(patient,categoryIds,storage=globalThis.localStorage){
 patientRecord(patient);
 return clientArchiveForms(patient,categoryIds,undefined,storage).map(form=>{
  const needsTemplateSelection=form.categoryId!=='01'&&form.selectionStatus==='待确认';
  const direction=pcArchiveDirection(form.directionId),rules=templateRulesFor(form,form.variant);
  return {...clone(form),needsTemplateSelection,rules,
   frequency:scopeTemplateText(form.frequency||'',form.variant,direction?.variants||[]),
   fields:needsTemplateSelection?[]:form.fields.map(field=>{
    const options=archiveFieldOptions(field),value=getClientArchiveValue(patient,field);
    const raw=scopeTemplateText(field.raw||'',form.variant,direction?.variants||[]);
    return {...clone(field),options,raw,value:field.type==='multiselect'&&options.length?multiple(value):value,
     readonly:field.id===AGE_ID,multiple:field.type==='multiselect'&&options.length>0,
     mismatch:archiveValueUnitMismatch(patient,field),
     previousOptions:field.type==='multiselect'?multiple(value).filter(option=>!options.includes(option)):[],
     conditionText:raw,rules:(field.rules||[]).map(rule=>scopeTemplateText(rule,form.variant,direction?.variants||[])),
     columnLabels:clone(field.columnLabels||[])};
   })};
 });
}

export function staffArchiveTemplateOptions(patient,storage=globalThis.localStorage){
 patientRecord(patient);
 const selected=new Set(clientArchiveTemplates(patient,storage).filter(template=>template.selectionStatus!=='待确认').map(template=>template.id));
 return getTemplates(storage).map(template=>({...clone(template),selected:selected.has(template.id),
  directionName:pcArchiveDirection(template.directionId)?.name||template.directionId,
  label:(pcArchiveDirection(template.directionId)?.name||template.directionId)+' · '+(template.variant||'标准管理')}));
}

export function staffSelectArchiveTemplates(patient,templateIds,storage=globalThis.localStorage){
 patientRecord(patient);
 if(!Array.isArray(templateIds)||!templateIds.length||templateIds.some(id=>typeof id!=='string'))throw Error('请至少选择一套适用模板');
 const all=getTemplates(storage),unique=[...new Set(templateIds)],templates=unique.map(id=>all.find(template=>template.id===id));
 if(templates.some(template=>!template))throw Error('所选标准模板不存在，请重新选择');
 if(new Set(templates.map(template=>template.directionId)).size!==templates.length)throw Error('同一管理方向请选择一套适用模板');
 patient.archiveTemplateIds=unique;
 if(!unique.includes(patient.archivePrimaryTemplateId))patient.archivePrimaryTemplateId=[...unique].sort()[0];
 patient.managementDirections=templates.map(template=>{
  const direction=pcArchiveDirection(template.directionId);
  return direction.aliases.find(alias=>['高血压','高血糖','高血脂','高尿酸','高同型半胱氨酸血症','疼痛管理','睡眠管理','体重管理'].includes(alias))||direction.name;
 });
 return staffArchiveTemplateOptions(patient,storage).filter(template=>template.selected);
}

function checkedDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('请核对记录日期');
 const date=new Date(value+'T00:00:00Z');
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==value)throw Error('请核对记录日期');
 return value;
}
function scalar(value,label){
 if(value===null||value===undefined)return '';
 if(!['string','number','boolean'].includes(typeof value))throw Error('请核对'+label+'的记录格式');
 return String(value);
}

export function staffSaveArchiveRecord(patient,payload,storage=globalThis.localStorage){
 patientRecord(patient);
 if(!record(payload)||!payload.reviewed)throw Error('请核对本次记录');
 const allowed=new Set(['formId','templateId','values','reviewed','date','author']);
 if(Object.keys(payload).some(key=>!allowed.has(key)))throw Error('记录包含未定义的提交项目');
 if(!record(payload.values))throw Error('请核对记录内容');
 const date=checkedDate(payload.date);
 if(typeof payload.author!=='string'||!payload.author.trim())throw Error('请确认当前记录人');
 const form=clientArchiveForms(patient,undefined,undefined,storage).find(form=>form.id===payload.formId&&
  (payload.templateId===undefined||payload.templateId===''&&!form.templateId||form.templateId===payload.templateId));
 if(!form)throw Error('当前适用表单已变化，请重新打开');
 if(form.selectionStatus==='待确认'&&form.categoryId!=='01')throw Error('请先人工选择适用标准模板');
 const fields=new Map(form.fields.map(field=>[field.id,field]));
 if(Object.keys(payload.values).some(id=>!fields.has(id)))throw Error('记录包含当前表单之外的字段');
 const values=Object.fromEntries(form.fields.map(field=>[field.id,getClientArchiveValue(patient,field)]));
 for(const [id,input] of Object.entries(payload.values)){
  const field=fields.get(id),options=archiveFieldOptions(field),old=getClientArchiveValue(patient,field);
  if(id===AGE_ID)continue; // The existing age item is derived from the birth date.
  let value;
  if(field.type==='multiselect'&&options.length){
   const selected=Array.isArray(input)?input:multiple(scalar(input,field.label)),previous=multiple(old).filter(option=>!options.includes(option));
   if(selected.some(option=>typeof option!=='string'||!options.includes(option)&&!previous.includes(option)))throw Error('请核对'+field.label+'的选项');
   value=JSON.stringify([...new Set([...selected,...previous])]);
  }else{
   value=scalar(input,field.label);
   if(field.type==='select'&&options.length){
    if(value&&!options.includes(value)&&value!==old)throw Error('请核对'+field.label+'的选项');
    if(!value&&old&&!options.includes(old))value=old;
   }
   if(field.type==='number'&&value!==''&&!Number.isFinite(Number(value)))throw Error('请核对'+field.label+'的数值');
   if(field.type==='date'&&value)checkedDate(value);
  }
  values[id]=value;
 }
 if(form.categoryId==='01'&&values[BIRTH_ID]){
  checkedDate(values[BIRTH_ID]);
  const birth=new Date(values[BIRTH_ID]+'T00:00:00Z'),end=new Date(date+'T00:00:00Z');
  let age=end.getUTCFullYear()-birth.getUTCFullYear();
  if(end.getUTCMonth()<birth.getUTCMonth()||end.getUTCMonth()===birth.getUTCMonth()&&end.getUTCDate()<birth.getUTCDate())age--;
  if(age<0||age>120)throw Error('请核对出生日期');
  values[AGE_ID]=String(age);
 }
 // Validate all inputs before touching the live patient. Same storage and snapshot
 // shape as pcClientArchiveForm; no scores, classifications or publication occur.
 const copy=clone(patient);
 for(const field of form.fields){
  if(archiveValueUnitMismatch(patient,field)&&values[field.id]==='')continue;
  setClientArchiveValue(copy,field,values[field.id]);
 }
 const saved={id:'arc-record-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),
  formId:form.id,templateId:form.templateId,categoryId:form.categoryId,values:clone(values),
  formSnapshot:clone(form),date,author:payload.author.trim(),patientId:patient.id,cycleId:patient.cycle?.id,source:'健管师H5'};
 copy.archiveHistory??=[];copy.archiveHistory.unshift(saved);
 if(form.categoryId==='01')copy.infoVerified=true;
 Object.assign(patient,copy);
 return clone(saved);
}

export const staffArchiveCategories=()=>clone(catalogue.categories);
export const staffArchiveDirections=()=>pcArchiveDirections();
