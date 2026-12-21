import {getForm,resolveTemplateField} from './archive-indicator-config-model.mjs';
import {recordFieldSlots} from './pc-record-sheet.mjs?v=20261106-plan-preview3';

const hasValue=value=>Array.isArray(value)?value.some(hasValue):String(value??'').trim()!=='';
const lifestyleCategories=new Set(['04','05','06','07']);
const medicationFeedback=new Set(['本人不适','用药实际执行状态','用药执行困难原因','用药执行规律性']);

function isPatientRecord(form,field){
 if(field.rsReferenceCategory||field.requirement?.inputMode==='automatic'||field.type==='file')return false;
 if(form.categoryId==='08')return medicationFeedback.has(field.label);
 if(form.categoryId==='09')return field.label==='本人健康教育参与次数';
 return lifestyleCategories.has(form.categoryId)&&!/目标|建议|计划|安排|限制/.test(field.label);
}

function emptyRecordKey(draft,form,field,slotId='',occurrence=''){
 if(!isPatientRecord(form,field))return '';
 const slots=recordFieldSlots(field),occurrences=field.presentation?.occurrences||[];
 if(occurrences.length){
  if(slotId||!occurrences.includes(occurrence)||!slots.some(slot=>!slot.id||slot.id==='actual'))return '';
 }else if(occurrence||!slots.some(slot=>slot.id===slotId)||slotId&&slotId.split(':')[0]!=='actual')return '';
 const key=field.id+(slotId?'::slot:'+slotId:'')+(occurrence?'::occurrence:'+occurrence:'');
 const values=draft.recordValues||{};
 // Older drafts stored an actual value under the field ID even for a field with multiple slots.
 if(hasValue(values[key])||hasValue(values[field.id]))return '';
 return key;
}

export function canFillApprovedRecordCell(draft,form,{field,slotId,occurrence}){
 return Boolean(emptyRecordKey(draft,form,field,slotId,occurrence));
}

function approvedRecordCell(draft,{formId,fieldId,slotId,occurrence}){
 const form=draft.formIds.includes(formId)?getForm(formId):null;
 const original=form?.fields.find(field=>field.id===fieldId);
 if(!original)return null;
 const field=resolveTemplateField(draft,original),key=emptyRecordKey(draft,form,field,slotId,occurrence);
 return key?{form,field,key}:null;
}

export function collectApprovedRecordValues(form,draft){
 const groups=new Map();
 for(const control of form.querySelectorAll('[data-rs-key]')){
  const formId=control.closest('[data-preview-form]')?.dataset.previewForm;
  const groupId=formId+'::'+control.dataset.rsKey;
  if(!groups.has(groupId))groups.set(groupId,{formId,controls:[]});
  groups.get(groupId).controls.push(control);
 }
 const entries=[];
 for(const {formId,controls} of groups.values()){
  const first=controls[0];
  const value=first.type==='checkbox'?controls.filter(control=>control.checked).map(control=>control.value)
   :(controls.find(control=>control.type!=='radio'||control.checked)?.value||'').trim();
  if(!hasValue(value))continue;
  const fieldId=first.closest('[data-rs-field]')?.dataset.rsField;
  const cell=approvedRecordCell(draft,{formId,fieldId,slotId:first.dataset.fieldSlot,occurrence:first.dataset.fieldOccurrence});
  if(!cell||cell.key!==first.dataset.rsKey)throw Error('部分记录已填写或不可补填，请重新打开方案');
  if(cell.field.options?.length&&['select','multiselect'].includes(cell.field.type)&&![value].flat().every(item=>cell.field.options.includes(item)))throw Error('请选择有效选项');
  entries.push([cell.key,value]);
 }
 return entries;
}
