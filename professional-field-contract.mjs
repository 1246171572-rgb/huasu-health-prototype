import {catalogue} from './archive-indicator-config-model.mjs';
import {pcIndicatorSnapshotForms} from './pc-indicator-fields.mjs';
import {healthFieldAttributes} from './health-field-contract.mjs';

const forms=new Map(catalogue.forms.map(form=>[form.id,form]));
// Read the current PC fields. Old publication snapshots retain their original values.
export function professionalCurrentForms(customer){
 return pcIndicatorSnapshotForms(customer).map(form=>({...form,fields:form.fields.map(field=>({...field,value:field.value??'',options:field.options||[]}))}));
}
export function professionalRecordHistory(customer,forms){
 const ids=new Set(forms.map(form=>form.id));
 return [...(customer?.pcIndicatorRecords||[]).filter(row=>row.patientId===customer.id).map(row=>({...row,
  values:Object.fromEntries(Object.entries(row.fields||{}).map(([id,entry])=>[id,entry.value])),
 })),...(customer?.archiveHistory||[]).filter(row=>!row.patientId||row.patientId===customer.id)]
  .filter(row=>ids.has(row.formId)).sort((a,b)=>String(b.createdAt||b.date).localeCompare(String(a.createdAt||a.date)));
}
export function professionalHealthAttrs(field,formId,source){
 const id=field.fieldRefId||field.id,form=forms.get(formId||field.formId);
 const exact=form?.fields.find(item=>item.id===id);
 if(exact)return healthFieldAttributes({...exact,...field,fieldRefId:exact.id},'actual',source);
 const targets=(form?.fields||[]).filter(item=>item.sourceFieldIds?.includes(id));
 // A compound legacy cell is not treated as several independently observed values.
 return {'data-legacy-field-id':id,'data-archive-form':form?.id||formId,
  'data-canonical-field-refs':JSON.stringify(targets.map(item=>item.id)),
  'data-field-key':'legacy-health.'+(form?.id||formId)+'.'+id,
  'data-field-value-source':source,'data-field-storage-kind':'original-snapshot',
  'data-field-label':field.label,'data-field-unit':field.unit||''};
}
