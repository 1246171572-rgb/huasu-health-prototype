// Shared PC projection of the active SQLite field registry. Legacy customer values stay intact.
import indicatorData from './archive-runtime-schema-20261028.mjs?v=20261028c';
import {
 catalogue as sourceCatalogue,getTemplates as sourceTemplates,
 getDefaultTemplates as sourceDefaultTemplates,getDirection
} from './archive-config-model.mjs?v=20261028c';

export {getDirection};
export const INDICATOR_TEMPLATE_KEY='huasuo-archive-indicator-config-templates-v1';
const clone=value=>JSON.parse(JSON.stringify(value));
const record=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const text=value=>typeof value==='string'?value.trim():'';
const unique=values=>[...new Set(values)];
const nameKey=value=>text(value).normalize('NFKC').toLocaleLowerCase();
const formsById=new Map(indicatorData.forms.map(form=>[form.id,form]));
const refsById=new Map(indicatorData.forms.flatMap(form=>form.fields.map(field=>[field.id,{form,field}])));
const usagesByKey=new Map((indicatorData.templateUsages||[]).map(usage=>[usage.templateId+'\0'+usage.formId+'\0'+usage.fieldRefId,usage]));
const editable=['label','unit','raw','options','supplements'];
const supplementTypes=new Set(['text','textarea','number','select','multiselect','date','datetime','time']);

export const catalogue={...sourceCatalogue,version:indicatorData.version,categories:indicatorData.categories||sourceCatalogue.categories,directions:indicatorData.directions||sourceCatalogue.directions,forms:indicatorData.forms,indicators:indicatorData.indicators};
export const getForm=id=>{const form=formsById.get(id);return form?clone(form):undefined;};
export const getIndicator=id=>{const value=indicatorData.indicators.find(item=>item.id===id);return value?clone(value):undefined;};

export function eligibleForms(directionId,variant=''){
 const direction=getDirection(directionId);
 if(!direction||direction.variants.length&&!direction.variants.includes(variant)||!direction.variants.length&&variant!=='')return [];
 return indicatorData.forms.filter(form=>(form.directionId==='common'||form.directionId===directionId)&&(!form.applicableVariants?.length||form.applicableVariants.includes(variant))).map(clone);
}
function read(storage){
 try{const raw=JSON.parse(storage?.getItem(INDICATOR_TEMPLATE_KEY)||'null');return Array.isArray(raw?.templates)?raw.templates:[];}catch{return [];}
}
function write(storage,templates){
 try{if(typeof storage?.setItem!=='function')throw Error();storage.setItem(INDICATOR_TEMPLATE_KEY,JSON.stringify({version:1,indicatorVersion:indicatorData.version,templates}));}
 catch{throw Error('浏览器暂时无法保存，请检查本地存储后重试');}
}
function cleanOptions(value){return unique(value.map(text).filter(Boolean));}
function cleanSupplements(value){
 return value.map(supplement=>({...clone(supplement),id:text(supplement.id),label:text(supplement.label),type:text(supplement.type)||'text',unit:text(supplement.unit),raw:text(supplement.raw),options:cleanOptions(supplement.options||[])}));
}
function cleanOverride(value){
 return Object.fromEntries(editable.filter(key=>Object.hasOwn(value,key)).map(key=>[key,key==='options'?cleanOptions(value[key]):key==='supplements'?cleanSupplements(value[key]):text(value[key])]));
}
function normalize(value){
 return {
  ...(text(value?.id)?{id:text(value.id)}:{}),name:text(value?.name),directionId:text(value?.directionId),variant:text(value?.variant),
  formIds:Array.isArray(value?.formIds)?unique(value.formIds):[],
  fieldOverrides:Object.fromEntries(Object.entries(record(value?.fieldOverrides)?value.fieldOverrides:{}).filter(([,v])=>record(v)).map(([id,v])=>[id,cleanOverride(v)])),
  sourceFieldOverrides:clone(record(value?.sourceFieldOverrides)?value.sourceFieldOverrides:{}),
  ...(record(value?.archiveScheduleOverrides)?{archiveScheduleOverrides:clone(value.archiveScheduleOverrides)}:{}),
  recordFrequency:text(value?.recordFrequency),followupFrequency:text(value?.followupFrequency),
  status:value?.status==='正式发布'&&value.publishedVersion===value.version&&text(value.publishedBy)&&text(value.publishedAt)?'正式发布':'草稿',version:/^V1\.\d+$/.test(value?.version)?value.version:'V1.0',
  ...Object.fromEntries(['publishedBy','publishedAt','publishedVersion'].filter(key=>text(value?.[key])).map(key=>[key,text(value[key])])),
  ...(text(value?.updatedAt)?{updatedAt:text(value.updatedAt)}:{}),indicatorConfigurationVersion:indicatorData.version
 };
}
function fromSource(template){return normalize({...template,sourceFieldOverrides:template.fieldOverrides||{},fieldOverrides:{}});}
function errors(draft,templates=[]){
 const issues=[],direction=getDirection(draft?.directionId),formIds=Array.isArray(draft?.formIds)?draft.formIds:[];
 if(!text(draft?.name))issues.push('请填写模板名称');
 if(!direction)issues.push('请选择有效的病种或管理方向');
 else if(direction.variants.length?!direction.variants.includes(draft.variant):draft.variant!=='')issues.push('请选择该病种已有的分型');
 if(!Array.isArray(draft?.formIds)||!draft.formIds.length)issues.push('请至少选择一张表单');
 const allowed=new Set(eligibleForms(draft?.directionId,draft?.variant).map(form=>form.id));
 if(formIds.some(id=>typeof id!=='string'||!allowed.has(id)))issues.push('所选表单包含其他病种、不适用分型或不存在的表单');
 if(draft?.fieldOverrides!==undefined&&!record(draft.fieldOverrides))issues.push('指标调整必须为有效配置');
 const selected=new Set(formIds.flatMap(id=>getForm(id)?.fields.map(field=>field.id)||[]));
 for(const [id,override] of Object.entries(record(draft?.fieldOverrides)?draft.fieldOverrides:{})){
  if(!selected.has(id)){issues.push('指标调整包含未选表单或不存在的指标引用');continue;}
  if(!record(override)){issues.push('指标调整必须为有效配置');continue;}
  if(Object.keys(override).some(key=>!editable.includes(key)))issues.push('指标调整包含不支持的配置');
  for(const key of ['label','unit','raw'])if(Object.hasOwn(override,key)&&typeof override[key]!=='string')issues.push('指标名称、单位和填写说明必须为文字');
  if(Object.hasOwn(override,'label')&&!text(override.label))issues.push('指标名称不能为空');
  if(Object.hasOwn(override,'options')&&(!Array.isArray(override.options)||override.options.some(option=>typeof option!=='string')))issues.push('预设选项必须逐项填写');
  if(Object.hasOwn(override,'supplements')){
   if(!Array.isArray(override.supplements)){issues.push('补充描述必须为列表');continue;}
   const seen=new Set();
   for(const supplement of override.supplements){
    if(!record(supplement)||!text(supplement.id)||!text(supplement.label)||seen.has(supplement.id)){issues.push('请核对补充描述名称及标识');continue;}
    seen.add(supplement.id);
    if(!supplementTypes.has(supplement.type||'text')||['label','unit','raw'].some(key=>Object.hasOwn(supplement,key)&&typeof supplement[key]!=='string')||supplement.options!==undefined&&(!Array.isArray(supplement.options)||supplement.options.some(option=>typeof option!=='string')))issues.push('请核对补充描述的类型、单位和选项');
   }
  }
 }
 if(text(draft?.name)&&templates.some(template=>template.id!==draft.id&&nameKey(template.name)===nameKey(draft.name)))issues.push('模板名称已存在，请使用其他名称');
 return unique(issues);
}
export function getDefaultTemplates(){return (indicatorData.templates||sourceDefaultTemplates()).map(fromSource);}
export function getTemplates(storage=globalThis.localStorage){
 const templates=new Map((indicatorData.templates||sourceTemplates(storage)).map(template=>[template.id,fromSource(template)]));
 for(const row of read(storage)){
  if(!record(row)||!text(row.id)||errors(row).length)continue;
  if([...templates.values()].some(template=>template.id!==row.id&&nameKey(template.name)===nameKey(row.name)))continue;
  templates.set(row.id,normalize(row));
 }
 return clone([...templates.values()]);
}
export const getTemplate=(id,storage=globalThis.localStorage)=>getTemplates(storage).find(template=>template.id===id);
export const getPublishedTemplates=(storage=globalThis.localStorage)=>getTemplates(storage).filter(template=>template.status==='正式发布');
export function publishTemplate(id,{role,actor,expectedVersion}={},storage=globalThis.localStorage){
 if(!['manager','admin'].includes(role)||!text(actor))throw Error('请登录工作人员账号');
 const template=getTemplate(id,storage);if(!template)throw Error('标准模板不存在');
 if(!expectedVersion||template.version!==expectedVersion)throw Error('模板已更新，请重新审核');
 if(template.status==='正式发布')throw Error('该模板已正式发布');
 const issues=errors(template,getTemplates(storage));if(issues.length)throw Error(issues.join('；'));
 const next={...template,status:'正式发布',publishedBy:text(actor),publishedAt:new Date().toISOString(),publishedVersion:template.version};
 const saved=read(storage).filter(row=>row?.id!==id);saved.push(next);write(storage,saved);return clone(next);
}
export function invalidateTemplatePublication(id,storage=globalThis.localStorage){
 const template=getTemplate(id,storage);if(!template||template.status!=='正式发布')return;
 const next={...template,status:'草稿'};for(const key of ['publishedBy','publishedAt','publishedVersion'])delete next[key];
 const saved=read(storage).filter(row=>row?.id!==id);saved.push(next);write(storage,saved);
}
export function makeDraft(template){return template?clone(template):normalize({name:'',directionId:'bp',variant:'低风险',formIds:[],fieldOverrides:{},sourceFieldOverrides:{},recordFrequency:'',followupFrequency:'',status:'草稿',version:'V1.0'});}
export function validateTemplate(draft,storage=globalThis.localStorage){const issues=errors(draft,getTemplates(storage));return {valid:!issues.length,errors:issues};}
export function saveTemplate(draft,storage=globalThis.localStorage){
 const templates=getTemplates(storage),issues=errors(draft,templates),existing=templates.find(template=>template.id===draft?.id);
 if(text(draft?.id)&&!existing)issues.push('该模板不存在，请重新创建');
 if(issues.length)throw Error(unique(issues).join('；'));
 const next=normalize({...draft,status:'草稿',publishedBy:'',publishedAt:'',publishedVersion:''});
 next.id=existing?.id||'acit_'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'_'+Math.random().toString(36).slice(2));
 next.version=existing?'V1.'+(Number(existing.version.split('.')[1])+1):'V1.0';next.updatedAt='2026-10-27';
 const saved=read(storage).filter(row=>row?.id!==next.id);saved.push(next);write(storage,saved);return clone(next);
}
export function copyTemplate(id,storage=globalThis.localStorage){
 const source=getTemplate(id,storage);if(!source)throw Error('未找到要复制的模板');
 const templates=getTemplates(storage),base=source.name+' 副本';let name=base,index=2;
 while(templates.some(template=>nameKey(template.name)===nameKey(name)))name=base+' '+index++;
 const draft={...source,name,version:'V1.0'};delete draft.id;return saveTemplate(draft,storage);
}
function usageFor(template,field){
 const formId=refsById.get(field.id)?.form.id;if(!formId)return undefined;
 const direct=usagesByKey.get(template?.id+'\0'+formId+'\0'+field.id);if(direct)return direct;
 const seed=(indicatorData.templates||sourceCatalogue.templates).find(row=>row.directionId===template?.directionId&&row.variant===template?.variant);
 return seed?usagesByKey.get(seed.id+'\0'+formId+'\0'+field.id):undefined;
}
export function resolveTemplateField(template,field){
 if(!field)return field;
 const owner=refsById.get(field.id),selected=!!owner&&template?.formIds?.includes(owner.form.id);
 const usage=selected?usageFor(template,field):undefined;
 const scoped=usage?{...clone(field),...Object.fromEntries(['label','unit','type','options','raw','supplements','recordRoles','rules','sourceFieldIds','columnLabels','requirementStatus','requirement','scoringStatus','presentation'].filter(key=>usage[key]!==undefined).map(key=>[key,clone(usage[key])]))}:clone(field);
 const override=selected&&record(template?.fieldOverrides?.[field.id])?template.fieldOverrides[field.id]:{};
 return {...scoped,...cleanOverride(override),id:field.id,indicatorId:field.indicatorId,templateUseId:usage?.useId||usage?.id||'',schemaVersion:indicatorData.version};
}
export function templateForms(template){return (template?.formIds||[]).map(getForm).filter(Boolean).map(form=>({...form,fields:form.fields.map(field=>resolveTemplateField(template,field))}));}
export function indicatorLibrary(){
 const grouped=new Map();
 for(const indicator of indicatorData.indicators){
  const key=nameKey(indicator.label);if(!key)continue;
  let row=grouped.get(key);if(!row){row={...clone(indicator),indicatorIds:[],forms:[],categoryIds:[],directionIds:[],templateIds:[]};grouped.set(key,row);}
  row.indicatorIds.push(indicator.id);
  for(const form of indicatorData.forms)if(form.fields.some(field=>field.indicatorId===indicator.id)){
   if(!row.forms.some(existing=>existing.id===form.id))row.forms.push({id:form.id,name:form.name,categoryId:form.categoryId,directionId:form.directionId});
   row.categoryIds.push(form.categoryId);row.directionIds.push(form.directionId);
  }
  row.templateIds.push(...(indicatorData.templateUsages||[]).filter(usage=>usage.indicatorId===indicator.id).map(usage=>usage.templateId));
 }
 return [...grouped.values()].map(row=>({...row,categoryIds:unique(row.categoryIds),directionIds:unique(row.directionIds),templateIds:unique(row.templateIds)}));
}
