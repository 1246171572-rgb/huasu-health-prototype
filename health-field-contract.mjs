import {catalogue} from './archive-indicator-config-model.mjs';

const fields=new Map(catalogue.forms.flatMap(form=>form.fields.map(field=>[field.id,{...field,formId:form.id,categoryId:form.categoryId,directionId:form.directionId}])));
export const healthFieldDefinitions=()=>[...fields.values()];
export function healthFieldDefinition(field){
 const ref=typeof field==='string'?field:field?.fieldRefId||field?.id;
 return fields.get(ref);
}
export function healthFieldAttributes(field,role='actual',source=''){
 const base=healthFieldDefinition(field);if(!base)return {};
 const supplied=typeof field==='object'?field:{};
 const child=supplied.supplementId?base.supplements?.find(item=>item.id===supplied.supplementId):null;
 const definition=child||{...base,...supplied};
 const parentId=base.id,supplementId=child?.id||'';
 return {
  'data-field-key':['health',base.formId,parentId,role,supplementId].filter(Boolean).join('.'),
  'data-archive-field':parentId,'data-indicator-id':base.indicatorId,
  'data-archive-form':base.formId,'data-supplement-id':supplementId||undefined,
  'data-field-label':supplied.contractLabel||definition.label,'data-field-display-label':supplied.label||definition.label,'data-field-type':definition.type,
  'data-field-unit':child?child.unit||'':supplied.definitionUnit??definition.unit??'',
  'data-record-unit':supplied.unit??definition.unit??'',
  'data-field-options':JSON.stringify(definition.options||[]),'data-value-role':role,
  'data-field-value-source':source||undefined,'data-archive-use':supplied.templateUseId||undefined,'data-archive-template':supplied.templateId||undefined,'data-record-date':supplied.date||undefined
 };
}
export function healthFieldHtmlAttributes(field,role='actual',source=''){
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 return Object.entries(healthFieldAttributes(field,role,source)).filter(([,value])=>value!==undefined).map(([key,value])=>key+'="'+escape(value)+'"').join(' ');
}
