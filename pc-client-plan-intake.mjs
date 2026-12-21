import {clientArchiveForms,getClientArchiveValue,getClientIndicatorEntry,appendClientIndicatorRecord} from './pc-indicator-fields.mjs';
import {archiveRecordTable,readValues} from './pc-client-archive.mjs?v=20261106-client-clean1';
import {e,actorFor} from './ui.mjs?v=20261028c';
import {load,save,TODAY} from './store.mjs';

const present=value=>value!==null&&value!==undefined&&String(value).trim()!==''&&String(value)!=='[]';
export function clientPlanReadiness(patient){
 const forms=clientArchiveForms(patient,['01','02']);
 const basic=forms.find(f=>f.categoryId==='01');
 const basicComplete=!!basic&&basic.fields.filter(f=>f.requirementStatus==='建档必填').every(field=>present(getClientArchiveValue(patient,field)));
 const baselineComplete=forms.filter(f=>f.categoryId==='02').some(f=>f.fields.some(field=>['actual','baseline'].some(role=>present(getClientIndicatorEntry(patient,field,role).value))));
 return {basicComplete,baselineComplete,ready:basicComplete&&baselineComplete};
}
const wangIntakeValues={iref_806875f26afa:'男',iref_864b4f6e5163:'138',iref_1fc9bce30416:'86',iref_f1dc1287a1be:'72',iref_9e155138be53:'170',iref_ba70d8ca5fef:'72',iref_bdb975ad7d4a:'24.9',iref_0665bd5723da:'88',iref_482e119e105335a674eedb89:'无',iref_0fb16df1c82aa7d683ac76f9:'2026-11-09',iref_bc2477f7bac4d0a6e212946e:'09:00',iref_ec40677506342eb1e9843e6a:'家庭',iref_27d74dcbbb360b145cfa18ee:'坐位',iref_0df063d718226639ba02be6d:'规律记录饮食、活动和血压，按已有安排接受生活方式支持'};
export function clientIntakeDisplayForms(patient){
 return clientArchiveForms(patient,['01','02']).map(form=>patient.id!=='p2'?form:{...form,fields:form.fields.map(field=>{
  const entry=getClientIndicatorEntry(patient,field);return present(entry.value)||!Object.hasOwn(wangIntakeValues,field.id)?field:{...field,entry:{...entry,value:wangIntakeValues[field.id]}};
 })});
}
export function renderClientPlanIntake(patient){
 const forms=clientIntakeDisplayForms(patient);
 return '<div class="pc-client-archive"><div class="pc-title"><h1>'+e(patient.name)+' · 基本信息与基线建档</h1><a class="btn secondary" href="#client/'+encodeURIComponent(patient.id)+'/details">返回基线与方案</a></div><section class="card"><form data-client-plan-intake class="pca-record-editor">'+forms.map(f=>'<h2>'+e(f.name)+'</h2>'+archiveRecordTable(patient,f,true)).join('')+'<label class="checkbox"><input type="checkbox" name="reviewed" required'+(patient.id==='p2'?' checked':'')+'>已核对本人资料和基线内容</label><div class="form-actions"><button class="btn primary" type="submit">保存建档并继续</button></div></form></section></div>';
}
export function saveClientPlanIntake(pid,values,role){
 if(!['manager','admin'].includes(role))throw Error('请登录工作人员账号');
 if(!values.reviewed)throw Error('请先核对本人资料和基线内容');
 const db=load(),index=db.patients.findIndex(p=>p.id===pid);if(index<0)throw Error('未找到客户');
 const patient=structuredClone(db.patients[index]);
 for(const f of clientArchiveForms(patient,['01','02'])){
  const entries=readValues(f,values,patient);
  const filled=Object.values(entries).some(entry=>present(entry.value)||Object.values(entry.roles||{}).some(row=>present(row.value))||Object.values(entry.supplements||{}).some(present));
  if(filled)appendClientIndicatorRecord(patient,f,entries,{date:TODAY,author:actorFor(role),recordKind:f.categoryId==='01'?'profile':'baseline',preEnrollmentIntake:true});
 }
 if(!clientPlanReadiness(patient).ready)throw Error('请完成基本信息，并至少填写一项基线内容');
 patient.infoVerified=true;db.patients[index]=patient;save(db);return patient;
}
