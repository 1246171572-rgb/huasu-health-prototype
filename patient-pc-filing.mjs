import {load,save} from './store.mjs';
import {clientArchiveForms,getClientArchiveValue,appendClientIndicatorRecord} from './pc-indicator-fields.mjs';

const basicIds={acfld_1594f07940ca:'name',acfld_56dda16ec3a6:'sex',acfld_c588af8f4a90:'phone'};
const hasValue=value=>Array.isArray(value)?value.length>0:!['',null,undefined,'[]'].includes(value);
const unit=value=>String(value||'').replace(/\s/g,'');

export const readPatientFiling=patientId=>load().patients.find(row=>row.id===patientId)?.patientFiling||null;

export function completePatientFiling(patientId,snapshot){
 const db=load(),patient=db.patients.find(row=>row.id===patientId);
 if(!patient)throw Error('未找到本人档案');
 if(patient.patientFiling)return patient.patientFiling;
 const row={...structuredClone(snapshot),id:'patient-filing:'+patient.id,submittedAt:new Date().toLocaleString('sv-SE').slice(0,19)};
 const submitted=[...(row.questionnaire?.groups||[]).flatMap(group=>group.fields),...row.fields];
 for(const form of clientArchiveForms(patient,['01','02','10'])){
  if(form.selectionStatus==='待确认'&&form.categoryId!=='01')continue;
  const values={};
  for(const field of form.fields){
   if(hasValue(getClientArchiveValue(patient,field)))continue;
   const identity=field.sourceFieldIds?.map(id=>basicIds[id]).find(Boolean);
   const candidate=submitted.find(item=>item.formId===form.id&&item.fieldRefId===field.id&&item.type===field.type&&unit(item.unit)===unit(field.unit)&&!item.supplementId&&hasValue(item.value));
   const value=identity?row.basic[identity]:candidate?.value;
   if(!hasValue(value))continue;
   if(field.options?.length&&!(Array.isArray(value)?value:[value]).every(item=>field.options.includes(item)))continue;
   if(field.type==='number'&&!/^-?\d+(?:\.\d+)?$/.test(String(value)))continue;
   values[field.id]={value};
  }
  if(Object.keys(values).length){
   appendClientIndicatorRecord(patient,form,values,{date:row.submittedAt.slice(0,10),author:row.basic.name||patient.name,source:'患者自助建档'});
  }
 }
 patient.patientFiling=row;
 save(db);
 return row;
}
