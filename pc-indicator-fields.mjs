// PC-only browser Mock projection. Never rewrites the shared archive dictionary or old values.
import {catalogue,getTemplates,getForm,resolveTemplateField} from './archive-indicator-config-model.mjs';
import {catalogue as sourceCatalogue} from './archive-config-model.mjs?v=20261028c';
import {pcArchiveDirections,pcArchiveDirection,getClientArchiveValue as legacyValue} from './pc-archive-fields.mjs?v=20261028c';
export {pcArchiveDirections,pcArchiveDirection};
const copy=value=>JSON.parse(JSON.stringify(value));
const own=(value,key)=>!!value&&Object.hasOwn(value,key);
const object=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const scalar=value=>value===null||value===undefined?'':Array.isArray(value)?JSON.stringify(value):typeof value==='object'?JSON.stringify(value):String(value);
const present=value=>value!==''&&value!==null&&value!==undefined;
const unit=value=>String(value||'').replace(/\s/g,'');
const commonId='acf_8557226989d1';
const rawForms=new Map(sourceCatalogue.forms.map(form=>[form.id,form]));
const rawFields=new Map(sourceCatalogue.forms.flatMap(form=>form.fields.map(field=>[field.id,{...field,formId:form.id,categoryId:form.categoryId}])));
const canonicalRefs=new Map(catalogue.forms.flatMap(form=>form.fields.map(field=>[field.id,{field,form}])));
const sourceIndicators=new Map();
for(const form of catalogue.forms)for(const field of form.fields)for(const id of field.sourceFieldIds||[]){if(!sourceIndicators.has(id))sourceIndicators.set(id,new Set());sourceIndicators.get(id).add(field.indicatorId);}
const identityKeys={acfld_1594f07940ca:'name',acfld_56dda16ec3a6:'gender',acfld_c588af8f4a90:'phone',acfld_f7df74d4626e:'age',acfld_7b5a417b0ea3:'address',acfld_59ffe9a27554:'birthDate',acfld_7718934ac3ff:'idCard',acfld_a7abda4d16e4:'contactName',acfld_bacbdf9d841c:'contactPhone',acfld_1c7dd2a2c783:'residenceType'};
const mockProfileKeys={
 acfld_59ffe9a27554:'birthDate',acfld_7718934ac3ff:'idCard',
 acfld_a7abda4d16e4:'contactName',acfld_bacbdf9d841c:'contactPhone',acfld_56dda16ec3a6:'gender',
};
const mockProfiles=new Map([
 ['mobile-diabetes-preview','1959-05-18','4403**********0028','李女士','13800000009','女'],
 ['pc-demo-bp','1960-06-19','4403**********0101','周海宁','13900009101'],
 ['pc-demo-dyslipidemia','1962-03-15','4403**********0102','沈家铭','13900009102'],
 ['pc-demo-hyperuricemia','1969-09-09','4403**********0103','方婧怡','13900009103'],
 ['pc-demo-hcy','1964-04-12','4403**********0104','梁思雅','13900009104'],
 ['pc-demo-pain','1957-07-28','4403**********0105','邵景宁','13900009105'],
 ['pc-demo-weight','1972-02-21','4403**********0106','许嘉文','13900009106'],
 ['pc-demo-sleep','1965-05-17','4403**********0107','罗乐宁','13900009107'],
 ['pc-demo-constitution','1967-06-25','4403**********0108','顾子欣','13900009108'],
 ['pc-demo-general','1974-04-11','4403**********0109','陆清妍','13900009109'],
].map(([id,birthDate,idCard,contactName,contactPhone,gender])=>[id,{birthDate,idCard,contactName,contactPhone,gender}]));
const validRoles=new Set(['actual','baseline','target','previous']);
const kinds=new Set(['profile','baseline','measurement','execution','followup','stage_assessment']);
const EMPTY=()=>({value:'',supplements:{}});
function variants(patient,direction){const declared=patient.archiveVariants?.[direction.id]??patient.archiveVariants?.[direction.name];return direction.variants.includes(declared)?declared:direction.variants.includes(patient.stratum)?patient.stratum:undefined;}
export function clientArchiveTemplates(patient={},storage=globalThis.localStorage){
 const templates=getTemplates(storage),ids=Array.isArray(patient.pcIndicatorTemplateIds)?patient.pcIndicatorTemplateIds:patient.archiveTemplateIds;
 if(Array.isArray(ids))return [...new Set(ids)].flatMap(id=>{const value=templates.find(template=>template.id===id);return value?[{...value,selectionStatus:'已选择',selectionSource:patient.pcIndicatorTemplateIds?'PC指标模板选择':'已有适用标准模板'}]:[];});
 const inputs=patient.managementDirections?.length?patient.managementDirections:patient.focus?[patient.focus]:[];
 return [...new Set(inputs.map(value=>pcArchiveDirection(value)?.id).filter(Boolean))].flatMap(id=>{
  const direction=pcArchiveDirection(id),variant=variants(patient,direction),options=templates.filter(template=>template.directionId===id),selected=options.find(template=>template.variant===(variant??''))||options[0];
  return selected?[{...selected,selectionStatus:direction.variants.length&&variant===undefined?'待确认':'已有分类',selectionSource:direction.variants.length&&variant===undefined?'待人工选择标准模板':'已有管理分类'}]:[];
 });
}
export function selectClientIndicatorTemplates(patient,ids,storage=globalThis.localStorage){
 if(!patient?.id||!Array.isArray(ids)||!ids.length)throw Error('请至少选择一套适用标准模板');
 const all=getTemplates(storage),unique=[...new Set(ids)],templates=unique.map(id=>all.find(template=>template.id===id));
 if(templates.some(template=>!template))throw Error('所选标准模板不存在');
 if(new Set(templates.map(template=>template.directionId)).size!==templates.length)throw Error('同一管理方向请选择一套适用模板');
 patient.pcIndicatorTemplateIds=unique;
 if(!unique.includes(patient.pcIndicatorPrimaryTemplateId))patient.pcIndicatorPrimaryTemplateId=[...unique].sort()[0];
 return clientArchiveTemplates(patient,storage);
}
export function commonArchiveForm(){return getForm(commonId);}
export const commonArchiveFields=()=>commonArchiveForm().fields;
function resolvedForm(form,template,patient){
 return {...copy(form),templateId:template?.id||'',templateIds:template?[template.id]:[],variant:template?.variant||'',selectionStatus:template?.selectionStatus||'共用基本档案',cycleId:patient.cycle?.id||'',fields:form.fields.map(field=>{
  const resolved=template?resolveTemplateField(template,field):copy(field);
  return {...resolved,formId:form.id,templateId:template?.id||'',categoryId:form.categoryId,directionId:form.directionId,cycleId:patient.cycle?.id||'',sourceFieldOverrides:Object.fromEntries((resolved.sourceFieldIds||[]).filter(id=>template?.sourceFieldOverrides?.[id]).map(id=>[id,copy(template.sourceFieldOverrides[id])]))};
 })};
}
export function clientArchiveForms(patient={},categoryIds,directionId,storage=globalThis.localStorage){
 const selected=categoryIds===undefined||categoryIds===null?null:new Set((Array.isArray(categoryIds)?categoryIds:[categoryIds]).map(id=>String(id).padStart(2,'0'))),direction=directionId?pcArchiveDirection(directionId):null;
 if(directionId&&!direction)return [];
 const all=clientArchiveTemplates(patient,storage),primary=all.find(template=>template.id===(patient.pcIndicatorPrimaryTemplateId||patient.archivePrimaryTemplateId))||[...all].sort((a,b)=>a.id.localeCompare(b.id))[0],rows=new Map();
 if(!selected||selected.has('01'))rows.set(commonId,resolvedForm(getForm(commonId),primary?.formIds.includes(commonId)?primary:null,patient));
 for(const template of all.filter(template=>!direction||template.directionId===direction.id))for(const id of template.formIds){
  const form=getForm(id);if(!form||form.directionId==='common'||selected&&!selected.has(form.categoryId))continue;
  // A common physical form may occur in several same-direction templates only through malformed legacy selection.
  // Preserve the template context instead of overwriting another use's options or values.
  const key=template.id+'\0'+id;rows.set(key,resolvedForm(form,template,patient));
 }
 const order=new Map(catalogue.categories.map(category=>[category.id,category.order]));
 return [...rows.values()].sort((a,b)=>order.get(a.categoryId)-order.get(b.categoryId));
}
export function archiveFieldOptions(field){return Array.isArray(field?.options)?copy(field.options):[];}
function fieldObject(fieldOrId){
 if(object(fieldOrId))return fieldOrId;
 const field=canonicalRefs.get(fieldOrId);return field?{...copy(field.field),formId:field.form.id,categoryId:field.form.categoryId}:undefined;
}
function roleEntry(entry,role){
 if(!object(entry))return EMPTY();
 const value=role==='actual'?entry:entry.roles?.[role];
 return object(value)?{value:scalar(value.value),supplements:object(value.supplements)?Object.fromEntries(Object.entries(value.supplements).map(([id,v])=>[id,scalar(v)])):{}}:EMPTY();
}
function selfEntry(field,role){
 if(own(field,'entry'))return roleEntry(field.entry,role);
 if(own(field,'value')||own(field,'valueRoles')||field.pcIndicatorSnapshot){
  return roleEntry({value:field.value,supplements:object(field.supplementValues)?field.supplementValues:object(field.supplements)?field.supplements:{},roles:field.valueRoles||{}},role);
 }
 return null;
}
function contextMatches(patient,record,field){
 const expectedCycle=field.cycleId??patient.cycle?.id??'';
 return record.patientId===patient.id&&(record.cycleId||'')===expectedCycle&&record.formId===field.formId&&(record.templateId||'')===(field.templateId||'');
}
function savedRole(patient,field,role){
 const rows=(patient.pcIndicatorRecords||[]).filter(record=>contextMatches(patient,record,field)&&own(record.fields,field.id)).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
 for(const record of rows){
  const entry=record.fields[field.id],roles=entry.recordedRoles||['actual',...Object.keys(entry.roles||{})];
  if(!roles.includes(role))continue;
  const definition=record.formSnapshot?.fields?.find(candidate=>candidate.id===field.id);
  return {entry:roleEntry(entry,role),definition,record};
 }
 return null;
}
function sourceDefinition(field,id){const original=rawFields.get(id);return original?{...copy(original),...(field.sourceFieldOverrides?.[id]||{})}:undefined;}
function safeSource(patient,field){
 if(!['01','02'].includes(field.categoryId)||field.sourceFieldIds?.length!==1||(field.recordRoles||['actual']).some(role=>role!=='actual'))return null;
 const id=field.sourceFieldIds[0],original=sourceDefinition(field,id);
 if(!original||sourceIndicators.get(id)?.size!==1||original.formId!==field.formId)return null;
 const identity=field.categoryId==='01'&&identityKeys[id];
 if(unit(original.unit)!==unit(field.unit))return null;
 if(!identity&&(original.label!==field.label||original.type!==field.type))return null;
 if(!identity&&original.type!=='number')return null;
 // A single old number can be shown unchanged. Source combinations and option fragments are never split.
 const value=legacyValue(patient,original);
 if(!present(value))return null;
 if(!identity&&(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(value).trim())||!Number.isFinite(Number(value))))return null;
 if(identity&&original.label!==field.label)return null;
 return {value:String(value),sourceFieldId:id};
}
export function getClientIndicatorEntry(patient={},fieldOrId,role='actual'){
 const field=fieldObject(fieldOrId);if(!field||!validRoles.has(role))return EMPTY();
 const snapshot=selfEntry(field,role);if(snapshot)return snapshot;
 const saved=savedRole(patient,field,role);
 if(saved){if(unit(saved.definition?.unit)!==unit(field.unit))return EMPTY();return copy(saved.entry);}
 const source=role==='actual'?safeSource(patient,field):null;
 return source?{value:source.value,supplements:{}}:EMPTY();
}
export function getPcArchiveDisplayEntry(patient,field,role='actual'){
 const entry=getClientIndicatorEntry(patient,field,role);
 if(globalThis.document?.body?.dataset.app!=='pc'||role!=='actual'||field?.categoryId!=='01'||present(entry.value))return entry;
 const sourceId=field.sourceFieldIds?.[0],mockValue=mockProfiles.get(patient.id)?.[mockProfileKeys[sourceId]];
 if(!mockValue||selfEntry(field,role)||savedRole(patient,field,role))return entry;
 const legacy=legacyValue(patient,sourceId);
 if(own(patient.archiveValues,sourceId)||own(patient.baseInfo,sourceId)||present(legacy))return {...entry,value:legacy};
 return {...entry,value:mockValue};
}
export function getClientArchiveValue(patient={},fieldOrId){
 // The existing PC list's explicit identity lookups remain compatible without exposing old health combinations.
 if(typeof fieldOrId==='string'&&identityKeys[fieldOrId]){const form=clientArchiveForms(patient,['01'])[0],field=form?.fields.find(field=>field.sourceFieldIds?.includes(fieldOrId));return field?getClientIndicatorEntry(patient,field).value:legacyValue(patient,fieldOrId);}
 return getClientIndicatorEntry(patient,fieldOrId).value;
}
export function archiveValueUnitMismatch(patient={},fieldOrId){
 const field=fieldObject(fieldOrId);if(!field||selfEntry(field,'actual'))return null;
 const saved=savedRole(patient,field,'actual');
 return saved&&unit(saved.definition?.unit)!==unit(field.unit)?{value:saved.entry.value,unit:saved.definition?.unit||''}:null;
}
export function legacyIndicatorValues(patient={},form){
 const rows=[];
 for(const original of rawForms.get(form?.id)?.fields||[]){
  const resolved={...copy(original),...(form.sourceFieldOverrides?.[original.id]||{})},explicit=own(patient.archiveValues,original.id),value=explicit?scalar(patient.archiveValues[original.id]):legacyValue(patient,resolved);
  if(!present(value))continue;
  const schema=patient.archiveValueSchemas?.[original.id],history=(patient.archiveHistory||[]).find(row=>row.formId===form.id&&own(row.values,original.id));
  rows.push({fieldId:original.id,label:schema?.label||resolved.label,value,unit:schema?.unit??resolved.unit??'',date:history?.date||'',source:'旧档案记录',reason:'原记录保留；组合内容与值角色不自动拆分或改写。'});
 }
 return rows;
}
function checkedDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(new Date(value+'T00:00:00Z').getTime())||new Date(value+'T00:00:00Z').toISOString().slice(0,10)!==value)throw Error('请核对记录日期');return value;}
function inputValue(value,definition,previous=''){
 if(value!==null&&value!==undefined&&!['string','number','boolean'].includes(typeof value)&&!(definition.type==='multiselect'&&Array.isArray(value)))throw Error('请核对'+definition.label+'的记录格式');
 let result=scalar(value).trim();
 if(definition.type==='number'&&result!==''&&!Number.isFinite(Number(result)))throw Error('请核对'+definition.label+'的数值');
 if(definition.type==='date'&&result)checkedDate(result);
 if(definition.type==='time'&&result&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(result))throw Error('请核对'+definition.label+'的时间');
 const options=archiveFieldOptions(definition);
 if(definition.type==='multiselect'&&options.length){
  let values,prior=[];try{values=Array.isArray(value)?value:JSON.parse(result||'[]');}catch{throw Error('请核对'+definition.label+'的选项');}
  try{prior=JSON.parse(previous||'[]');}catch{}if(!Array.isArray(prior))prior=[];
  if(!Array.isArray(values)||values.some(item=>typeof item!=='string'||!options.includes(item)&&!prior.includes(item)))throw Error('请核对'+definition.label+'的选项');
  result=JSON.stringify([...new Set(values)]);
 }else if(definition.type==='select'&&options.length&&result&&!options.includes(result)&&result!==previous)throw Error('请核对'+definition.label+'的选项');
 return result;
}
function validatedEntry(patient,field,input,role){
 if(!object(input)||Object.keys(input).some(key=>!['value','supplements','roles'].includes(key)))throw Error('请核对指标及附属内容');
 const previous=getClientIndicatorEntry(patient,field,role),supplements={},definitions=new Map((field.supplements||[]).map(item=>[item.id,item]));
 if(input.supplements!==undefined&&!object(input.supplements))throw Error('请核对补充描述');
 for(const [id,value] of Object.entries(input.supplements||{})){
  const definition=definitions.get(id);
  if(!definition){if(own(previous.supplements,id)&&scalar(value)===previous.supplements[id]){supplements[id]=previous.supplements[id];continue;}throw Error('补充描述包含未配置项目');}
  supplements[id]=inputValue(value,definition,previous.supplements[id]||'');
 }
 return {value:inputValue(input.value,field,previous.value),supplements};
}
const meaningful=entry=>present(entry.value)&&entry.value!=='[]'||Object.values(entry.supplements||{}).some(present);
function snapshotField(field,entry){const value=entry||{value:'',supplements:{},roles:{},recordedRoles:[]};return {...copy(field),entry:copy(value),value:value.value||'',valueRoles:copy(value.roles||{}),supplementValues:copy(value.supplements||{}),pcIndicatorSnapshot:true};}
export function appendClientIndicatorRecord(patient,form,values,{date,author,recordKind,id,preEnrollmentIntake=false,source='PC健管师'}={}){
 if(!patient?.id||!object(values))throw Error('请核对当前客户和记录内容');
 checkedDate(date);if(typeof author!=='string'||!author.trim())throw Error('请确认当前记录人');
 const current=clientArchiveForms(patient).find(candidate=>candidate.id===form?.id&&candidate.templateId===(form.templateId||''));
 if(!current||form.cycleId!==undefined&&form.cycleId!==(patient.cycle?.id||''))throw Error('当前适用表单或管理周期已变化，请重新打开');
 if(current.selectionStatus==='待确认'&&current.categoryId!=='01'&&!(preEnrollmentIntake&&current.categoryId==='02'))throw Error('请先选择适用标准模板');
 const allowed=new Map(current.fields.map(field=>[field.id,field]));
 if(Object.keys(values).some(key=>!allowed.has(key)))throw Error('记录包含当前表单之外的字段');
 const fields={};
 for(const [fieldId,input] of Object.entries(values)){
  const field=allowed.get(fieldId);if(!object(input))throw Error('请核对指标记录格式');
  const actual=validatedEntry(patient,field,input,'actual'),roles={},recordedRoles=[];
  const explicitActual=own(input,'value')||own(input,'supplements');
  if(meaningful(actual)||explicitActual&&meaningful(getClientIndicatorEntry(patient,field,'actual')))recordedRoles.push('actual');
  if(input.roles!==undefined&&!object(input.roles))throw Error('请核对指标值角色');
  for(const [role,entry] of Object.entries(input.roles||{})){
   if(role==='actual'||!validRoles.has(role)||!(field.recordRoles||['actual']).includes(role))throw Error('记录包含当前指标未配置的值角色');
   if(!object(entry)||own(entry,'roles'))throw Error('请核对指标值角色内容');
   const checked=validatedEntry(patient,field,entry,role);if(meaningful(checked)||meaningful(getClientIndicatorEntry(patient,field,role))){roles[role]=checked;recordedRoles.push(role);}
  }
  if(recordedRoles.length)fields[fieldId]={...actual,roles,recordedRoles};
 }
 if(!Object.keys(fields).length)throw Error('请至少填写一项实际记录');
 const kind=recordKind||(current.categoryId==='01'?'profile':current.categoryId==='02'?'baseline':current.categoryId==='11'?'stage_assessment':current.categoryId==='10'&&/随访/.test(current.name)?'followup':'execution');
 if(!kinds.has(kind))throw Error('请核对记录类别');
 const recordId=typeof id==='function'?id():id||'pc-indicator-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
 if(typeof recordId!=='string'||!recordId||(patient.pcIndicatorRecords||[]).some(record=>record.id===recordId))throw Error('记录标识已存在，请重新保存');
 const createdAt=new Date().toISOString(),formSnapshot={...copy(current),fields:current.fields.map(field=>({...snapshotField(field,fields[field.id]),recordId:fields[field.id]?.recordedRoles.includes('actual')?recordId:'',recordDate:fields[field.id]?.recordedRoles.includes('actual')?date:''}))};
 const saved={id:recordId,patientId:patient.id,cycleId:patient.cycle?.id||'',templateId:current.templateId||'',formId:current.id,categoryId:current.categoryId,kind,date,author:author.trim(),createdAt,source,fields,formSnapshot};
 // All validation completes before any live state changes. Source arrays/old archive values remain unchanged.
 const identityUpdates={};
 if(current.categoryId==='01')for(const field of current.fields){const entry=fields[field.id];if(!entry?.recordedRoles.includes('actual')||!present(entry.value))continue;for(const sourceId of field.sourceFieldIds||[]){const key=identityKeys[sourceId];if(key)identityUpdates[key]=key==='age'&&Number.isFinite(Number(entry.value))?Number(entry.value):entry.value;}}
 patient.pcIndicatorRecords??=[];patient.pcIndicatorRecords.unshift(copy(saved));Object.assign(patient,identityUpdates);return copy(saved);
}
export function pcIndicatorSnapshotForms(patient,categories,storage=globalThis.localStorage){
 return clientArchiveForms(patient,categories,undefined,storage).map(form=>({...copy(form),fields:form.fields.map(field=>{
  const actual=getClientIndicatorEntry(patient,field),roles={};for(const role of field.recordRoles||[])if(role!=='actual')roles[role]=getClientIndicatorEntry(patient,field,role);
  const saved=savedRole(patient,field,'actual');return {...snapshotField(field,{...actual,roles,recordedRoles:field.recordRoles||['actual']}),recordId:saved?.record.id||'',recordDate:saved?.record.date||''};
 })}));
}
export function pcIndicatorFingerprint(patient,storage=globalThis.localStorage){return JSON.stringify([patient?.id,patient?.cycle?.id,patient?.pcIndicatorRecords||[],patient?.pcIndicatorTemplateIds??patient?.archiveTemplateIds,patient?.pcIndicatorPrimaryTemplateId??patient?.archivePrimaryTemplateId,patient?.name,patient?.phone,patient?.gender,patient?.age,patient?.address,getTemplates(storage)]);}
