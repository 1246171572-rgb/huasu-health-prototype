import {catalogue,getForm,getDirection,resolveTemplateField} from './archive-indicator-config-model.mjs';
import {scopeTemplateText,templateRulesFor} from './archive-config-presentation.mjs?v=20261028c';
import {renderRecordSheet} from './pc-record-sheet.mjs?v=20261106-plan-preview3';
import {templateTargetValues} from './pc-template-target-values.mjs';

const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const formTitle=form=>String(form.name||'').replace(/^表\d+(?:\.\d+)?\s*/u,'');
const categoryTitle=category=>category.name.replace('（通用基本档案）','');
const unique=items=>[...new Set(items.filter(Boolean))];
function contextFor(template){
 const direction=getDirection(template?.directionId);
 const variants=direction?.variants||[];
 const scope=value=>scopeTemplateText(value,template?.variant||'',variants);
 return {direction,scope};
}

function detailedForm(form,template,index,presentation={}){
 const sheet={...form,id:'preview-'+(template.id||'new')+'-'+form.id};
 const blankPreview=presentation.blankPreview!==false;
 const arrangement=blankPreview&&Array.isArray(presentation.forms)&&form.categoryId==='03'&&!form.fields.length;
 const content=arrangement?`<dl class="arc-plan-schedule">${form.scope?`<div><dt>适用范围</dt><dd>${escape(form.scope)}</dd></div>`:''}${templateRulesFor(form,template.variant).map(rule=>`<div><dt>管理安排</dt><dd>${escape(rule)}</dd></div>`).join('')}</dl>`:renderRecordSheet(sheet,{readonly:true,blankPreview,current:presentation.current||{},showHeader:false,showFooter:false,showNavigation:false,shareSourceValues:false,
  targetValues:blankPreview?templateTargetValues(template):presentation.targetValues,
  editableRecordCell:presentation.editableRecordCell?cell=>presentation.editableRecordCell(form,cell):undefined});
 return `<section class="arc-plan-form" data-preview-form="${escape(form.id)}"><h3><span>${index}</span>${escape(formTitle(form))}</h3>${content}</section>`;
}

export function archivePlanSections(template,forms){
 const allowedForms=new Set(catalogue.forms.filter(form=>(form.directionId==='common'||form.directionId===template.directionId)&&(!form.applicableVariants?.length||form.applicableVariants.includes(template.variant))).map(form=>form.id));
 const selected=Array.isArray(forms)?forms:unique(Array.isArray(template.formIds)?template.formIds:[]).flatMap(id=>{
  if(!allowedForms.has(id))return [];
  const form=getForm(id);
  return [{...form,fields:form.fields.map(field=>resolveTemplateField(template,field))}];
 });
 return catalogue.categories.map(category=>({category,forms:selected.filter(form=>form.categoryId===category.id)})).filter(section=>section.forms.length);
}

export function renderArchivePlanSections(template,presentation={},categoryIds){
 return archivePlanSections(template,presentation.forms).filter(({category})=>!categoryIds||categoryIds.includes(category.id))
  .map(({category,forms})=>`<section class="arc-plan-section" data-preview-category="${escape(category.id)}"><div class="arc-plan-section-heading"><span class="arc-plan-section-number">${escape(category.id)}</span><div><h2>${escape(categoryTitle(category))}</h2></div></div><div class="arc-plan-detail-body">${forms.map((form,index)=>detailedForm(form,template,index+1,presentation)).join('')}</div></section>`).join('');
}

// A read-only view of the selected standard template; no customer record is loaded.
export function renderArchivePlanPreview(template,presentation={}){
 if(!template)return '<div class="arc-plan-preview"><div class="arc-plan-paper"><p>未找到该方案。</p></div></div>';
 const context=contextFor(template);
 const sections=renderArchivePlanSections(template,presentation);
 const schedule=[template.recordFrequency&&['记录安排',context.scope(template.recordFrequency)],template.followupFrequency&&['随访安排',context.scope(template.followupFrequency)]].filter(Boolean);
 return `<div class="arc-plan-preview" data-preview-template="${escape(template.id)}"><article class="arc-plan-paper" aria-label="健康管理方案预览"><header class="arc-plan-cover"><h1>${escape(template.name||'健康管理方案')}</h1><div class="arc-plan-subtitle"><span>${escape(context.direction?.name||'')}</span>${template.variant?`<span>${escape(template.variant)}</span>`:''}${template.version?`<span>${escape(template.version)}</span>`:''}</div>${schedule.length?`<dl class="arc-plan-schedule">${schedule.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`:''}</header><div class="arc-plan-sections">${sections}</div><footer class="arc-plan-document-footer"><span>健康管理全案</span><span>${escape(context.direction?.name||'')}${template.variant?' · '+escape(template.variant):''}</span></footer></article></div>`;
}
