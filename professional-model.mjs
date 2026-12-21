import {openSupportItem,supportTaskTarget,pendingSupportRequests} from './patient-support-model.mjs?v=20261028c';
import {MOBILE_SHOWCASE_ID,MOBILE_DATE,ensureMobileShowcase} from './patient-showcase-data.mjs?v=20261028c';
import {clientArchiveForms,getClientArchiveValue} from './pc-archive-fields.mjs?v=20261028c';
import {appendCarePublication,confirmedCareView,careArchiveAdapter} from './care-publication-model.mjs?v=20261028c';

export const STAFF_DOMAINS=['生活方式','身体活动','心理与社会支持','非医疗养生','已有用药提醒','健康教育'];
export function staffPatient(db,pid,accountId){
 const a=db.accounts.find(a=>a.id===accountId&&a.enabled&&a.role==='健康管理师');
 if(!a||!a.scope.split(',').includes(pid))throw Error('当前账号不在客户服务范围内');
 const p=db.patients.find(p=>p.id===pid);if(!p)throw Error('未找到客户档案');return {p,a};
}
export function draftFingerprint(p,{archiveAdapter,storage=globalThis.localStorage}={}){
 const common=[p.cycle,p.assessment,p.metrics,p.coreRecords,p.followups,p.tasks,p.reports,p.archiveValues,p.archiveValueSchemas,p.archiveTemplateIds,p.archiveHistory];
 // Existing patients/H5 retain the original fingerprint contract unless PC opts in.
 if(!archiveAdapter)return JSON.stringify([...common,clientArchiveForms(p).map(form=>[form.id,form.templateId,form.variant,form.selectionStatus,form.fields.map(field=>[field.id,field.label,field.unit,field.type,field.raw])])]);
 const adapter=careArchiveAdapter(archiveAdapter);
 const forms=adapter.clientArchiveForms(p,undefined,undefined,storage).map(form=>({...form,fields:form.fields.map(field=>({...field,options:adapter.archiveFieldOptions(field),value:adapter.getClientArchiveValue(p,field)}))}));
 return JSON.stringify([...common,'pc-indicator-archive-adapter-v1',p.pcIndicatorTemplateIds,p.pcIndicatorRecords,typeof adapter.clientArchiveTemplates==='function'?adapter.clientArchiveTemplates(p,storage):null,forms]);
}
export function staffWorkItems(db,clients,{reportRows}={}){
 const result=[];
 for(const p of clients){
  for(const [kind,d]of Object.entries(p.staffDrafts||{}))if(d.status==='待确认')result.push({id:p.id+kind,p,stage:kind,title:kind==='plan'?'个人方案待确认':'健康评估待确认',sub:'AI健管师已整理，等待人工核对',status:'待确认',target:kind});
  const pendingReports=reportRows?reportRows(p).filter(r=>r.status==='待核对'):(p.reports||[]).filter(r=>r.status!=='已核对');
  if(reportRows){
   for(const report of pendingReports){
    result.push({id:p.id+':report:'+report.id,p,stage:'intake',title:report.name,sub:'查看原件，核对档案记录',status:report.status,target:'overview',recordRoute:'reports/'+encodeURIComponent(report.id)});
   }
  }else if(pendingReports.length){
   result.push({id:p.id+'reports',p,stage:'intake',title:pendingReports.length+'份资料待核对',sub:'查看原件，核对档案记录',status:'待核对',target:'overview'});
  }
  const messages=pendingSupportRequests(p,db);
  if(messages.length)result.push({id:p.id+'messages',p,stage:'execution',title:'客户留言待跟进',sub:messages[0].text,status:'待回复',target:'messages',...(messages[0].id?{recordRoute:'messages/'+encodeURIComponent(messages[0].id)}:{})});
 }
 for(const q of db.queue||[]){const p=clients.find(p=>p.id===q.patientId);if(!p||q.kind==='医生交接'||!openSupportItem(q))continue;if(q.kind==='客户沟通'&&(p.serviceMessages||[]).length)continue;const follow=/随访|复评/.test(q.kind);result.push({id:q.id,p,due:q.due,stage:q.kind==='资料核对'?'intake':follow?'followup':'execution',title:q.title,sub:[q.kind,q.due].filter(Boolean).join(' · '),status:q.status,target:supportTaskTarget(q)||(follow?'followup':'messages')});}
 return result;
}
function hasReviewedArchive(p,db,{archiveAdapter,storage=globalThis.localStorage}={}){
 const adapter=careArchiveAdapter(archiveAdapter);
 const forms=adapter.clientArchiveForms(p,['02','10','11'],undefined,storage);
 if(archiveAdapter)return (p.pcIndicatorRecords||[]).some(record=>record.patientId===p.id&&record.cycleId===p.cycle?.id&&record.source==='PC健管师'&&db.accounts.some(a=>a.role==='健康管理师'&&a.name===record.author)&&forms.some(form=>form.id===record.formId&&form.templateId===record.templateId&&form.fields.some(field=>{
  const value=record.fields?.[field.id]?.value;
  return value!==undefined&&value!==null&&value!==''&&value!=='[]'&&(record.formSnapshot?.fields||[]).some(saved=>saved.id===field.id&&saved.indicatorId===field.indicatorId&&saved.type===field.type&&(saved.unit||'')===(field.unit||''));
 })));

 return (p.archiveHistory||[]).some(record=>(!record.patientId||record.patientId===p.id)&&(!record.cycleId||record.cycleId===p.cycle?.id)&&record.source!=='患者移动端'&&db.accounts.some(a=>a.role==='健康管理师'&&a.name===record.author)&&forms.some(form=>form.id===record.formId&&form.fields.some(field=>{const value=record.values?.[field.id];return value!==undefined&&value!==null&&value!==''&&value!=='[]'&&(record.formSnapshot?.fields||[]).some(saved=>saved.id===field.id&&(saved.unit||'')===(field.unit||''));})));
}
export function makeStaffDraft(p,kind,{archiveAdapter,storage=globalThis.localStorage}={}){
 if(!['assessment','plan'].includes(kind))throw Error('未找到草稿类型');
 const adapter=careArchiveAdapter(archiveAdapter);
 const values=adapter.clientArchiveForms(p,['02'],undefined,storage).flatMap(form=>form.fields).map(field=>({field,value:adapter.getClientArchiveValue(p,field)})).filter(row=>row.value!==''&&row.value!==null&&row.value!==undefined).slice(0,6).map(({field,value})=>`${field.label} ${value}${field.unit||''}`).join('；');
 const done=(p.tasks||[]).filter(t=>t.status==='已完成').length;
 const reason=`已有档案记录：${values||'暂无，需先核对已有资料'}。当前安排已完成${done}/${(p.tasks||[]).length}项。继续跟进饮食、活动、睡眠与生活感受，未核对资料另行确认。`;
 return {kind,status:'待确认',cycleId:p.cycle.id,fingerprint:draftFingerprint(p,{archiveAdapter,storage}),date:MOBILE_DATE,content:kind==='plan'?p.cycle.goal:reason,domains:{...(confirmedCareView(p,'plan')?.domainContent||{}),...(p.cycle.domainContent||{})}};
}
export function ensureStaffPreview(db,makeBase){
 // 幂等：store.load() 已统一注入演示客户，这里保证本模块单独调用时同样完整。
 ensureMobileShowcase(db,makeBase);
 const p=db.patients.find(p=>p.id===MOBILE_SHOWCASE_ID);
 if(!p||p.staffPreviewVersion)return db;
 p.staffDrafts??={};for(const kind of ['assessment','plan'])p.staffDrafts[kind]??=makeStaffDraft(p,kind);
 p.staffPreviewVersion=1;return db;
}
export function staffMutate(db,accountId,type,v,{today=MOBILE_DATE,now=Date.now(),archiveAdapter,storage=globalThis.localStorage}={}){
 const {p,a}=staffPatient(db,v.pid,accountId),text=String(v.content||'').trim();
 if(type==='draft'){p.staffDrafts??={};p.staffDrafts[v.kind]=makeStaffDraft(p,v.kind,{archiveAdapter,storage});return;}
 if(type==='confirm'){
  const d=p.staffDrafts?.[v.kind];
  if(!d||d.status!=='待确认'||d.cycleId!==p.cycle.id||d.fingerprint!==draftFingerprint(p,{archiveAdapter,storage}))throw Error('资料或方案已更新，请重新整理草稿');
  if(!v.reviewed||!text)throw Error('请核对内容并勾选人工确认');
  const domains=Object.fromEntries(STAFF_DOMAINS.map((t,i)=>[t,v['domain'+i]===undefined?d.domains?.[t]||'':String(v['domain'+i]).trim()]));
  if(/调药|停药|加药|减药|开药|处方剂量|确诊为|诊断为|辨证开方|针灸处方|治疗方案/.test([text,...Object.values(domains)].join(' ')))throw Error('此内容需外部真人医生处理，请修改为非医疗管理内容');
  if(!p.metrics.some(m=>m.verified===true)&&!p.reports.some(r=>r.status==='已核对')&&!hasReviewedArchive(p,db,{archiveAdapter,storage}))throw Error('请先核对已有资料');
  if(v.kind==='plan'){
   if(!['管理中','待用户确认'].includes(p.cycle.state))throw Error('请先在完整工作台完成本轮方案与入组准备');
   p.cycle.goal=text;p.cycle.version++;p.cycle.owner=a.name;p.cycle.domainContent=domains;d.domains=domains;
  }else p.assessment={...p.assessment,reason:text,date:today,author:a.name,outcome:p.assessment?.outcome||'继续并调整',exitEligible:p.assessment?.exitEligible||false};
  d.status='已确认';d.content=text;d.confirmedBy=a.name;d.confirmedAt=today;d.version=p.cycle.version;
  appendCarePublication(p,v.kind,{content:text,date:today,author:a.name,source:'健管师工作台人工确认',now,archiveAdapter},storage);
  for(const [kind,other]of Object.entries(p.staffDrafts))if(kind!==v.kind&&other.status==='待确认'&&other.fingerprint!==draftFingerprint(p,{archiveAdapter,storage}))other.status='需重新整理';
 }else if(type==='message'){
  if(!text)throw Error('请填写给客户的回复');
  db.queue.push({id:'h5-reply-'+now,patientId:p.id,cycleId:p.cycle.id,kind:'人工求助',title:'健康管理师回复',status:'已反馈',feedback:text,owner:a.name,feedbackAt:today,created:today,due:today});
 }else if(type==='education'){
  if(!['健康记录','饮食记录','睡眠习惯','情绪支持'].includes(v.topic))throw Error('请选择教育内容');
  if(p.tasks.some(t=>t.h5Topic===v.topic&&t.cycleId===p.cycle.id&&t.status==='待完成'))throw Error('这项学习安排已存在');
  if(p.cycle.state!=='管理中'||p.experience?.paused)throw Error('当前未在持续管理中，不能安排执行任务');
  p.tasks.push({id:'h5-learning-'+now,name:'学习：'+v.topic,kind:'健康教育',h5Topic:v.topic,time:'按本周安排',status:'待完成',date:today,cycleId:p.cycle.id,author:a.name});
 }else if(type==='redeem'){
  const c=(p.entitlementCodes||[]).find(c=>c.code===String(v.code).trim()&&c.patientId===p.id);
  const r=c&&p.membership?.rights?.[c.rightIndex];
  if(!c||c.status!=='待核销'||c.expiresAt<=now)throw Error('核销码无效、已使用或已过期');
  if(!r||r.medicalGrade||r.requiresHospital||r.free||['随访','阶段评估'].includes(r.name))throw Error('该服务不能在本平台核销');
  const m=p.membership;if(!m.start||!m.end||today<m.start||today>m.end||c.serviceId!==m.serviceId||c.usedBefore!==r.used||r.used>=r.total)throw Error('服务权益已变化，请客户重新出示核销码');
  if(!v.reviewed)throw Error('请确认服务已实际完成');
  r.used++;c.status='已核销';c.redeemedBy=a.name;c.redeemedAt=today;
 }else throw Error('未找到工作操作');
 db.logs??=[];db.logs.unshift({action:'h5-'+type,patientId:p.id,actor:a.name,date:today});
}
