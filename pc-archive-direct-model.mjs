// Compose controls from the active SQLite configuration, including shared references.
import {recordFieldSlots,CATEGORY_RECORD_GROUPS as sharedGroups} from './pc-record-sheet.mjs?v=20261105-t2dm9';
const clone=value=>JSON.parse(JSON.stringify(value));
const signature=field=>JSON.stringify([field.indicatorId,field.label,field.type,field.unit||'',field.options||[]]);
const childSignature=child=>JSON.stringify([child.label,child.type,child.unit||'',child.options||[]]);
const physical=/^(身高|体重|BMI|腰围|臀围|心率|脉率|体温|呼吸频率|收缩压|舒张压)$/;
const bodyForm=form=>/基线身体指标|基本身体指标/.test(form.name);
const labForm=form=>/已有检验|已有常规体检/.test(form.name);
const clinicalHistory=form=>/生活基线|病种基线/.test(form.name);

function addField(target,form,source){
 const sig=signature(source);
 let field=target.find(item=>signature(item)===sig);
 if(!field){field={...clone(source),rsOrigins:[],supplements:[]};target.push(field);}
 const origin={formId:form.id,fieldRefId:source.id,indicatorId:source.indicatorId,sourceFieldIds:source.sourceFieldIds||[],supplements:[]};
 for(const sourceChild of source.supplements||[]){
  let child=field.supplements.find(item=>childSignature(item)===childSignature(sourceChild));
  if(!child){child=clone(sourceChild);field.supplements.push(child);}
  origin.supplements.push({sourceId:sourceChild.id,controlId:child.id});
 }
 field.rsOrigins.push(origin);
}

export function buildBaselineCategorySheet(forms,directions){
 const baseline=forms.filter(form=>form.categoryId==='02');
 const focus=[],commonBody=[],commonLabs=[];
 const bodyDirections=new Map();
 for(const form of baseline.filter(bodyForm))for(const field of form.fields.filter(field=>physical.test(field.label))){
  const sig=signature(field);if(!bodyDirections.has(sig))bodyDirections.set(sig,new Set());bodyDirections.get(sig).add(form.directionId);
 }
 const sharedBody=new Set([...bodyDirections].filter(([,ids])=>ids.size>1).map(([sig])=>sig));
 const labDirections=new Map();
 for(const form of baseline.filter(labForm))for(const field of form.fields){
  const sig=signature(field);if(!labDirections.has(sig))labDirections.set(sig,new Set());labDirections.get(sig).add(form.directionId);
 }
 const sharedLabs=new Set([...labDirections].filter(([,ids])=>ids.size>1).map(([sig])=>sig));
 const byDirection=new Map(directions.map(direction=>[direction.id,[]]));
 for(const form of baseline)for(const field of form.fields){
  const sig=signature(field);
  if(field.presentation?.zone==='baseline-focus')addField(focus,form,field);
  else if(field.presentation?.zone==='baseline-body-context')addField(commonBody,form,field);
  else if(sharedBody.has(sig)&&physical.test(field.label)&&!clinicalHistory(form))addField(commonBody,form,field);
  else if(labForm(form)&&sharedLabs.has(sig))addField(commonLabs,form,field);
  else{
   if(!byDirection.has(form.directionId))byDirection.set(form.directionId,[]);
   addField(byDirection.get(form.directionId),form,field);
  }
 }
 const bodyOrder=['身高','体重','BMI','腰围','臀围','收缩压','舒张压','心率','脉率','体温','呼吸频率'];
 commonBody.sort((a,b)=>bodyOrder.indexOf(a.label)-bodyOrder.indexOf(b.label));
 const order=['bp','t2dm','dyslipidemia','hyperuricemia','hcy','weight','sleep','pain','constitution','general'];
 const references=[['04','生活基线'],['05','运动基线'],['06','心理基线']].map(([categoryId,label])=>{
  const fields=[];
  for(const form of forms.filter(form=>form.categoryId===categoryId&&form.directionId==='general'&&/生活方式与健康感受/.test(form.name)))
   for(const field of form.fields){addField(fields,form,field);fields.find(item=>signature(item)===signature(field)).rsReferenceCategory=categoryId;}
  return {id:'baseline-reference-'+categoryId,label,referenceCategory:categoryId,fields};
 });
 const groups=[{id:'baseline-focus',label:'本次健康关注',fields:focus},{id:'baseline-body',label:'基础身体信息',fields:commonBody},{id:'baseline-labs',label:'已有检验记录',fields:commonLabs},...references,...order.map(id=>({id:'baseline-'+id,label:directions.find(direction=>direction.id===id)?.name||id,fields:byDirection.get(id)||[]}))].filter(group=>group.fields.length);
 return {id:'baseline-category-sheet',categoryId:'02',name:'病种基线档案',scope:'',groups,fields:groups.flatMap(group=>group.fields)};
}

export function baselineCategoryBindings(sheet){
 return sheet.groups.flatMap((group,groupOrder)=>group.fields.flatMap((field,fieldOrder)=>field.rsOrigins.flatMap(origin=>[
  {formId:origin.formId,fieldRefId:origin.fieldRefId,indicatorId:origin.indicatorId,sourceFieldIds:origin.sourceFieldIds,controlKey:`recordSheet.${sheet.id}.${field.id}`,group:group.label,groupOrder,fieldOrder,label:field.label,type:field.type,unit:field.unit||'',options:field.options||[],valueSlots:recordFieldSlots(field),referenceCategory:field.rsReferenceCategory||'',occurrences:field.presentation?.occurrences||[],repeatBySelection:!!field.presentation?.repeatSupplementsBySelection},
  ...origin.supplements.map(child=>{
   const definition=field.supplements.find(item=>item.id===child.controlId);
   return {formId:origin.formId,fieldRefId:origin.fieldRefId,indicatorId:origin.indicatorId,supplementId:child.sourceId,sourceFieldIds:origin.sourceFieldIds,controlKey:`recordSheet.${sheet.id}.${field.id}.supplement.${child.controlId}`,group:group.label,groupOrder,fieldOrder,label:definition.label,type:definition.type,unit:definition.unit||'',options:definition.options||[],referenceCategory:field.rsReferenceCategory||''};
  })
 ])));
}
export const archiveCategoryBindings=baselineCategoryBindings;

const categorySignature=field=>JSON.stringify([signature(field),field.recordRoles||['actual'],field.columnLabels||[]]);


export function buildArchiveCategorySheet(forms,directions,category){
 if(category.id==='01')return forms.find(form=>form.categoryId==='01');
 if(category.id==='02')return buildBaselineCategorySheet(forms,directions);
 const sources=forms.filter(form=>form.categoryId===category.id),directionsByKey=new Map();
 for(const form of sources)for(const field of form.fields){
  const key=categorySignature(field);if(!directionsByKey.has(key))directionsByKey.set(key,new Set());directionsByKey.get(key).add(form.directionId);
 }
 const rules=sharedGroups[category.id]||[['公共记录',/.*/]],publicGroups=new Map(),specific=new Map();
 for(const form of sources)for(const field of form.fields){
  const shared=(directionsByKey.get(categorySignature(field))?.size||0)>1||form.directionId==='common';
  const label=shared?rules.find(([,match])=>match.test(field.label))[0]:form.directionId;
  const groups=shared?publicGroups:specific;
  if(!groups.has(label))groups.set(label,[]);
  // Keep different roles and recording columns separate even when the indicator is identical.
  let bucket=groups.get(label).find(row=>row.key===categorySignature(field));
  if(!bucket){bucket={key:categorySignature(field),fields:[]};groups.get(label).push(bucket);}
  addField(bucket.fields,form,field);
 }
 const groups=rules.filter(([label])=>publicGroups.has(label)).map(([label],index)=>({id:'common-'+index,label,fields:publicGroups.get(label).flatMap(row=>row.fields)}));
 const order=['bp','t2dm','dyslipidemia','hyperuricemia','hcy','weight','sleep','pain','constitution','general'];
 for(const id of order)if(specific.has(id))groups.push({id:'specific-'+id,label:directions.find(direction=>direction.id===id)?.name||id,fields:specific.get(id).flatMap(row=>row.fields)});
 return {id:'archive-category-'+category.id,categoryId:category.id,name:category.name,scope:'',groups,fields:groups.flatMap(group=>group.fields)};
}
