import {catalogue,getForm,eligibleForms} from './archive-indicator-config-model.mjs';
import baselineDefinition from './baseline-form-definition.mjs';
import {MANAGEMENT_TASK_CATEGORIES,managementTaskFields} from './pc-management-task-fields.mjs';

// The library and standard templates read the same current field definitions.
export function getLibraryForms(){
 const forms=catalogue.forms.filter(form=>form.categoryId!=='02').map(source=>{
  const form=getForm(source.id);
  return {...form,fields:managementTaskFields(form)};
 }).filter(form=>!MANAGEMENT_TASK_CATEGORIES.includes(form.categoryId)||form.fields.length);
 const baselines=baselineDefinition.directions.map(direction=>({
  id:'excel-baseline-'+direction.id,name:direction.name+'基线表单',categoryId:'02',directionId:direction.id,
  applicableVariants:[],fields:[...(direction.classification?[direction.classification]:[]),...direction.fields]
   .map(field=>({...field,indicatorId:field.indicatorId||field.id}))
 }));
 return [...forms,...baselines].sort((a,b)=>a.categoryId.localeCompare(b.categoryId));
}

export const getLibraryForm=id=>getLibraryForms().find(form=>form.id===id);

export function eligibleLibraryForms(directionId,variant=''){
 return getLibraryForms().filter(form=>
  (form.directionId==='common'||form.directionId===directionId)&&
  (!form.applicableVariants?.length||form.applicableVariants.includes(variant))
 );
}

export function getTemplateLibraryForms(template){
 const selected=new Set(template?.formIds||[]);
 const baselineId='excel-baseline-'+template?.directionId;
 const hasBaseline=selected.has(baselineId)||catalogue.forms.some(form=>form.categoryId==='02'&&selected.has(form.id));
 return eligibleLibraryForms(template?.directionId,template?.variant||'')
  .filter(form=>selected.has(form.id)||(form.id===baselineId&&hasBaseline));
}

// Keep the existing storage references while the UI uses the current baseline.
export function templateLibraryFormIds(template,selectedIds){
 const eligible=eligibleForms(template.directionId,template.variant||'');
 const oldBaselineIds=new Set(eligible.filter(form=>form.categoryId==='02').map(form=>form.id));
 const existingBaseline=(template.formIds||[]).filter(id=>oldBaselineIds.has(id));
 const libraryIds=new Set(eligibleLibraryForms(template.directionId,template.variant||'').map(form=>form.id));
 return [...new Set(selectedIds)].filter(id=>libraryIds.has(id)).flatMap(id=>
  id==='excel-baseline-'+template.directionId
   ?existingBaseline.length?existingBaseline:[...oldBaselineIds]
   :[id]
 );
}
