import catalogue from './archive-catalogue-data.mjs';

export {catalogue};

const TEMPLATE_KEY='huasuo-archive-config-templates-v1';
const PREVIEW_KEY='huasuo-archive-config-preview-v1';
const DEMO_DATE='2026-10-22';
const formsById=new Map(catalogue.forms.map(form=>[form.id,form]));
const directionsById=new Map(catalogue.directions.map(direction=>[direction.id,direction]));
const formsByField=new Map();
for(const form of catalogue.forms)for(const field of form.fields){
  if(!formsByField.has(field.id))formsByField.set(field.id,new Set());
  formsByField.get(field.id).add(form.id);
}
const parsedStorage=new WeakMap(),templateSnapshots=new WeakMap();
const emptyTemplates={templates:[]};
let defaultTemplates;
const clone=value=>JSON.parse(JSON.stringify(value));
const trimmed=value=>typeof value==='string'?value.trim():'';
const unique=value=>[...new Set(value)];
const nameKey=value=>trimmed(value).normalize('NFKC').toLocaleLowerCase();
const overrideProperties=['label','unit','raw'];
const objectRecord=value=>!!value&&typeof value==='object'&&!Array.isArray(value);

export const getForm=id=>formsById.get(id);
export const getDirection=id=>directionsById.get(id);

function validVariant(direction,variant){
  return !!direction&&(direction.variants.length?direction.variants.includes(variant):variant==='');
}

export function eligibleForms(directionId,variant=''){
  const direction=getDirection(directionId);
  if(!validVariant(direction,variant))return [];
  return catalogue.forms.filter(form=>
    (form.directionId==='common'||form.directionId===directionId)&&
    (!form.applicableVariants?.length||form.applicableVariants.includes(variant))
  );
}

// Only existing catalogue classifications are expanded; an unclassified direction has one template.
export function getDefaultTemplates(){
  if(defaultTemplates)return clone(defaultTemplates);
  const categoryOrder=new Map(catalogue.categories.map(category=>[category.id,category.order]));
  defaultTemplates=catalogue.directions.flatMap(direction=>(direction.variants.length?direction.variants:['']).map(variant=>{
    const seed=catalogue.templates.find(template=>template.directionId===direction.id&&template.variant===variant);
    if(!seed)throw Error('标准模板定义缺失，请重新载入页面');
    const forms=eligibleForms(direction.id,variant).sort((left,right)=>
      (categoryOrder.get(left.categoryId)??Infinity)-(categoryOrder.get(right.categoryId)??Infinity)
    );
    return normalizedTemplate({
      ...seed,
      id:seed.id,
      name:seed?.name||direction.name+variant+'标准档案',
      directionId:direction.id,variant,formIds:forms.map(form=>form.id),
      recordFrequency:seed?.recordFrequency||'',followupFrequency:seed?.followupFrequency||'',
      status:'草稿',version:'V1.0',updatedAt:DEMO_DATE,fieldOverrides:{}
    });
  }));
  return clone(defaultTemplates);
}

function read(storage,key,fallback){
  try{
    const value=storage?.getItem(key);
    if(!value)return fallback;
    let entries=parsedStorage.get(storage);
    if(!entries){entries=new Map();parsedStorage.set(storage,entries);}
    const previous=entries.get(key);
    if(previous?.raw===value)return previous.value;
    const parsed=JSON.parse(value);
    entries.set(key,{raw:value,value:parsed});
    return parsed;
  }catch{return fallback;}
}

function write(storage,key,value){
  try{
    if(typeof storage?.setItem!=='function')throw Error('Storage unavailable');
    storage.setItem(key,JSON.stringify(value));
  }catch{throw Error('浏览器暂时无法保存，请检查本地存储后重试');}
}

function normalizedTemplate(draft){
  const fieldOverrides=Object.fromEntries(Object.entries(objectRecord(draft?.fieldOverrides)?draft.fieldOverrides:{}).map(([id,override])=>[
    id,Object.fromEntries(overrideProperties.filter(key=>objectRecord(override)&&typeof override[key]==='string').map(key=>[key,override[key].trim()]))
  ]).filter(([,override])=>Object.keys(override).length));
  return {
    ...(trimmed(draft?.id)?{id:trimmed(draft.id)}:{}),
    name:trimmed(draft?.name),
    directionId:trimmed(draft?.directionId),
    variant:trimmed(draft?.variant),
    formIds:Array.isArray(draft?.formIds)?unique(draft.formIds):[],
    fieldOverrides,
    recordFrequency:trimmed(draft?.recordFrequency),
    followupFrequency:trimmed(draft?.followupFrequency),
    status:'草稿',
    version:/^V1\.\d+$/.test(draft?.version)?draft.version:'V1.0',
    ...(trimmed(draft?.updatedAt)?{updatedAt:trimmed(draft.updatedAt)}:{})
  };
}

function templateErrors(draft,templates=[]){
  const value=normalizedTemplate(draft),errors=[];
  const direction=getDirection(value.directionId);
  if(!value.name)errors.push('请填写模板名称');
  if(!direction)errors.push('请选择有效的病种或管理方向');
  else if(!validVariant(direction,value.variant))errors.push(direction.variants.length?'请选择该病种已有的管理分档':'该管理方向不分档，请清空管理分档');
  if(!Array.isArray(draft?.formIds)||!value.formIds.length)errors.push('请至少选择一张表单');
  const allowed=new Set(eligibleForms(value.directionId,value.variant).map(form=>form.id));
  if(value.formIds.some(id=>typeof id!=='string'||!allowed.has(id)))errors.push('所选表单包含其他病种、不适用分档或不存在的表单');
  if(draft?.fieldOverrides!==undefined&&!objectRecord(draft.fieldOverrides))errors.push('字段调整必须为有效的字段配置');
  const selectedFields=new Set(value.formIds.flatMap(id=>getForm(id)?.fields.map(field=>field.id)||[]));
  for(const [id,override] of Object.entries(objectRecord(draft?.fieldOverrides)?draft.fieldOverrides:{})){
    if(!selectedFields.has(id)){errors.push('字段调整包含未选表单或不存在的字段');continue;}
    if(!objectRecord(override)){errors.push('字段调整必须为有效的字段配置');continue;}
    if(overrideProperties.some(key=>Object.hasOwn(override,key)&&typeof override[key]!=='string'))errors.push('字段名称、单位和填写规则必须为文字');
    if(Object.hasOwn(override,'label')&&!trimmed(override.label))errors.push('字段名称不能为空');
  }
  if(value.name&&templates.some(template=>template.id!==value.id&&nameKey(template.name)===nameKey(value.name)))errors.push('模板名称已存在，请使用其他名称');
  return errors;
}

function templatesForStorage(storage){
  const saved=read(storage,TEMPLATE_KEY,emptyTemplates);
  const cached=templateSnapshots.get(storage);
  if(cached?.source===saved)return cached.templates;
  const merged=new Map(getDefaultTemplates().map(template=>[template.id,template]));
  const rows=Array.isArray(saved)?saved:Array.isArray(saved?.templates)?saved.templates:[];
  for(const row of rows){
    if(!row||typeof row!=='object'||!trimmed(row.id)||templateErrors(row).length)continue;
    const value=normalizedTemplate(row);
    if([...merged.values()].some(template=>template.id!==value.id&&nameKey(template.name)===nameKey(value.name)))continue;
    merged.set(value.id,value);
  }
  const templates=[...merged.values()];
  if(storage)templateSnapshots.set(storage,{source:saved,templates});
  return templates;
}

export function getTemplates(storage=globalThis.localStorage){
  return clone(templatesForStorage(storage));
}

export function getTemplate(id,storage=globalThis.localStorage){
  const template=templatesForStorage(storage).find(template=>template.id===id);
  return template?clone(template):undefined;
}

export function makeDraft(template){
  return template?clone(template):{
    name:'',directionId:'bp',variant:'低风险',formIds:[],
    recordFrequency:'',followupFrequency:'',status:'草稿',version:'V1.0',fieldOverrides:{}
  };
}

// A template changes field definitions, never the catalogue field or another template.
export function resolveTemplateField(template,field){
  if(!field)return field;
  const selected=Array.isArray(template?.formIds)&&template.formIds.some(id=>formsByField.get(field.id)?.has(id));
  const override=selected&&objectRecord(template?.fieldOverrides?.[field.id])?template.fieldOverrides[field.id]:{};
  return {
    ...clone(field),
    ...Object.fromEntries(overrideProperties.filter(key=>typeof override[key]==='string'&&(key!=='label'||trimmed(override[key]))).map(key=>[key,override[key].trim()]))
  };
}

export function validateTemplate(draft){
  const errors=templateErrors(draft,getTemplates());
  return {valid:errors.length===0,errors};
}

function newId(templates){
  let id;
  do{id='act_'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'_'+Math.random().toString(36).slice(2));}
  while(templates.some(template=>template.id===id));
  return id;
}

export function saveTemplate(draft,storage=globalThis.localStorage){
  const templates=getTemplates(storage),errors=templateErrors(draft,templates);
  const value=normalizedTemplate(draft),existing=templates.find(template=>template.id===value.id);
  if(value.id&&!existing)errors.push('该模板不存在，请重新创建');
  if(errors.length)throw Error(errors.join('；'));
  const next={
    ...value,
    id:existing?.id||newId(templates),
    status:'草稿',
    version:existing?'V1.'+(Number(existing.version.split('.')[1])+1):'V1.0',
    updatedAt:DEMO_DATE
  };
  const index=templates.findIndex(template=>template.id===next.id);
  if(index<0)templates.push(next);else templates[index]=next;
  write(storage,TEMPLATE_KEY,{version:1,templates});
  return clone(next);
}

export function copyTemplate(id,storage=globalThis.localStorage){
  const templates=getTemplates(storage),source=templates.find(template=>template.id===id);
  if(!source)throw Error('未找到要复制的模板');
  const base=source.name+' 副本';
  let name=base,suffix=2;
  while(templates.some(template=>nameKey(template.name)===nameKey(name)))name=base+' '+suffix++;
  const draft=makeDraft(source);
  delete draft.id;
  delete draft.updatedAt;
  draft.name=name;
  draft.version='V1.0';
  return saveTemplate(draft,storage);
}

function previewValues(formId,values){
  const form=getForm(formId);
  if(!form)return {};
  const allowed=new Set(form.fields.map(field=>field.id));
  const scalar=value=>value===null||['string','boolean'].includes(typeof value)||(typeof value==='number'&&Number.isFinite(value));
  return Object.fromEntries(Object.entries(values&&typeof values==='object'&&!Array.isArray(values)?values:{}).filter(([id,value])=>
    allowed.has(id)&&(scalar(value)||(Array.isArray(value)&&value.every(scalar)))
  ));
}

export function getPreviewValues(formId,storage=globalThis.localStorage){
  const saved=read(storage,PREVIEW_KEY,{});
  return clone(previewValues(formId,saved?.[formId]));
}

export function savePreviewValues(formId,values,storage=globalThis.localStorage){
  if(!getForm(formId))throw Error('未找到该表单');
  const saved=read(storage,PREVIEW_KEY,{});
  const next=previewValues(formId,values);
  write(storage,PREVIEW_KEY,{...(saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{}),[formId]:next});
  return clone(next);
}
