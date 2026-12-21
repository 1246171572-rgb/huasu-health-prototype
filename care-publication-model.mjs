import {getTemplates as commerceTemplateDefinitions} from './archive-indicator-config-model.mjs';
// Confirmed customer deliveries are immutable snapshots, separate from editable
// archive values, template definitions and AI drafts. All three clients use this.
import {clientArchiveForms,getClientArchiveValue,archiveFieldOptions} from './pc-archive-fields.mjs?v=20261028c';

const copy=value=>JSON.parse(JSON.stringify(value));
const legacyArchiveAdapter={clientArchiveForms,getClientArchiveValue,archiveFieldOptions};
export function careArchiveAdapter(adapter){
 if(adapter===undefined||adapter===null)return legacyArchiveAdapter;
 if(!['clientArchiveForms','getClientArchiveValue','archiveFieldOptions'].every(key=>typeof adapter[key]==='function'))throw Error('档案适配器配置不完整');
 return adapter;
}
const filled=value=>value!==''&&value!==undefined&&value!==null;
const confirmed=row=>!!row&&row.author&&row.date&&(!row.status||row.status==='已确认');
// Registry metadata only: these paths describe workflow storage, never a second
// dictionary of health indicators or copies of real customer records in SQLite.
export const CARE_PUBLICATION_WORKFLOW_FIELDS=[
 ['drafts','staffDrafts','AI健管师待确认草稿','object','draft'],
 ['draft_content','staffDrafts[kind].content','待核对的既有方案或评估内容','string','draft'],
 ['draft_domains','staffDrafts[kind].domains','待核对的既有六项安排','object','draft'],
 ['draft_status','staffDrafts[kind].status','草稿核对状态','string','draft'],
 ['draft_cycle','staffDrafts[kind].cycleId','草稿所属管理周期','string','draft'],
 ['draft_fingerprint','staffDrafts[kind].fingerprint','资料和配置变更校验','string','draft'],
 ['draft_date','staffDrafts[kind].date','草稿整理日期','date','draft'],
 ['draft_author','staffDrafts[kind].confirmedBy','草稿确认健管师','string','draft'],
 ['draft_confirmed','staffDrafts[kind].confirmedAt','草稿确认日期','date','draft'],
 ['draft_version','staffDrafts[kind].version','确认后关联版本','number|string','draft'],
 ['publications','staffPublications','已确认对客版本','array','publication'],
 ['publication_id','staffPublications[].id','发布记录ID','string','publication'],
 ['publication_patient','staffPublications[].patientId','发布客户关联','string','publication'],
 ['publication_cycle','staffPublications[].cycleId','发布管理周期','string','publication'],
 ['publication_kind','staffPublications[].kind','发布内容类型','string','publication'],
 ['publication_version','staffPublications[].version','发布版本','number|string','publication'],
 ['publication_content','staffPublications[].content','人工确认内容','string','publication'],
 ['publication_author','staffPublications[].author','确认健管师','string','publication'],
 ['publication_date','staffPublications[].date','确认日期','date','publication'],
 ['publication_status','staffPublications[].status','确认状态','string','publication'],
 ['publication_source','staffPublications[].source','确认来源','string','publication'],
 ['plan_snapshot','staffPublications[].planSnapshot','已确认个人方案快照','object','plan'],
 ['plan_start','staffPublications[].planSnapshot.start','方案起始日期快照','date','plan'],
 ['plan_end','staffPublications[].planSnapshot.end','方案结束日期快照','date','plan'],
 ['plan_review','staffPublications[].planSnapshot.review','阶段回顾日期快照','date','plan'],
 ['plan_frequency','staffPublications[].planSnapshot.frequency','随访安排快照','string','plan'],
 ['plan_domains','staffPublications[].planSnapshot.domainContent','既有六项管理安排快照','object','plan'],
 ['plan_templates','staffPublications[].planSnapshot.archiveTemplateIds','适用模板ID快照','array','plan'],
 ['plan_template_versions','staffPublications[].planSnapshot.templateVersions','方案绑定模板版本快照','array','plan'],
 ['plan_forms','staffPublications[].planSnapshot.forms','同源表定义及记录值快照','array','plan'],
 ['assessment_snapshot','staffPublications[].assessmentSnapshot','已确认阶段评估快照','object','assessment'],
 ['archive_deliveries','mobileArchiveDeliveries','已确认档案推送版本','array','archive'],
 ['archive_id','mobileArchiveDeliveries[].id','档案推送记录ID','string','archive'],
 ['archive_title','mobileArchiveDeliveries[].title','档案展示标题','string','archive'],
 ['archive_date','mobileArchiveDeliveries[].date','档案推送日期','date','archive'],
 ['archive_summary','mobileArchiveDeliveries[].summary','人工确认摘要','string','archive'],
 ['archive_source','mobileArchiveDeliveries[].source','档案推送来源','string','archive'],
 ['archive_patient','mobileArchiveDeliveries[].patientId','档案本人账号关联','string','archive'],
 ['archive_cycle','mobileArchiveDeliveries[].cycleId','档案管理周期','string','archive'],
 ['archive_version','mobileArchiveDeliveries[].version','档案推送版本','string','archive'],
 ['archive_author','mobileArchiveDeliveries[].confirmedBy','档案确认健管师','string','archive'],
 ['archive_confirmed','mobileArchiveDeliveries[].confirmedAt','档案确认日期','date','archive'],
 ['archive_status','mobileArchiveDeliveries[].status','档案确认状态','string','archive'],
 ['archive_forms','mobileArchiveDeliveries[].forms','同源表定义及记录值快照','array','archive'],
 ['archive_rows','mobileArchiveDeliveries[].rows','同源字段记录快照','array','archive'],
 ['archive_field','mobileArchiveDeliveries[].rows[].id','快照字段ID关联','string','archive'],
 ['archive_form','mobileArchiveDeliveries[].rows[].formId','快照所属表单','string','archive'],
 ['archive_form_name','mobileArchiveDeliveries[].rows[].formName','当次所属表单名称','string','archive'],
 ['archive_template','mobileArchiveDeliveries[].rows[].templateId','快照模板关联','string','archive'],
 ['archive_category','mobileArchiveDeliveries[].rows[].categoryId','快照业务分类','string','archive'],
 ['archive_label','mobileArchiveDeliveries[].rows[].label','当次字段名称','string','archive'],
 ['archive_unit','mobileArchiveDeliveries[].rows[].unit','当次单位','string','archive'],
 ['archive_type','mobileArchiveDeliveries[].rows[].type','当次控件类型','string','archive'],
 ['archive_raw','mobileArchiveDeliveries[].rows[].raw','当次填写说明','string','archive'],
 ['archive_record_date','mobileArchiveDeliveries[].rows[].date','当次记录日期','date','archive'],
 ['archive_options','mobileArchiveDeliveries[].rows[].options','当次配置选项','array','archive'],
 ['archive_rules','mobileArchiveDeliveries[].rows[].rules','当次填写规则','array','archive'],
 ['archive_value','mobileArchiveDeliveries[].rows[].value','当次已确认记录值','string','archive']
].map(([id,path,label,type,kind])=>({id:'care-workflow-'+id,key:path,label,path:'patient.'+path,type,kind,source:'care-publication-model.mjs',
 ...(/forms$/.test(path)?{note:'schemaReference: clientArchiveForms current confirmed template snapshot; form.id/templateId/categoryId; fields.id,label,unit,type,options,rules,raw,value reuse stable archive field IDs; historical definitions never re-resolve against current configuration.'}:{})}));
export function confirmedCarePublications(patient,kind){
 return copy((patient?.staffPublications||[]).filter(row=>row.kind===kind&&row.cycleId===patient?.cycle?.id&&
  (!row.patientId||row.patientId===patient.id)&&confirmed(row)));
}
export function confirmedCareView(patient,kind){
 const row=confirmedCarePublications(patient,kind)[0];if(!row)return null;
 // Old text-only confirmations stay text-only. Never infer a historic snapshot
 // from today's mutable plan or assessment, even when version/date happens to match.
 const snapshot=kind==='plan'?row.planSnapshot:row.assessmentSnapshot;
 return {...copy(snapshot||{}),...row,[kind==='plan'?'goal':'reason']:row.content};
}
export function currentArchiveDelivery(patient){
 const row=(patient?.mobileArchiveDeliveries||[]).find(row=>row.patientId===patient.id&&row.confirmedBy&&row.confirmedAt&&row.version&&
  (!row.status||row.status==='已确认')&&(!row.cycleId||row.cycleId===patient.cycle?.id));
 return row?copy(row):null;
}
export function archiveSnapshotForms(patient,categories,storage=globalThis.localStorage,archiveAdapter){
 const adapter=careArchiveAdapter(archiveAdapter);
 return adapter.clientArchiveForms(patient,categories,undefined,storage).filter(form=>form.categoryId==='01'||form.selectionStatus!=='待确认').map(form=>({
  ...copy(form),fields:form.fields.map(field=>({...copy(field),options:adapter.archiveFieldOptions(field),value:adapter.getClientArchiveValue(patient,field)}))
 }));
}
function indicatorSnapshotMetadata(field){
 if(!field.indicatorId)return {};
 const keys=['indicatorId','fieldRefId','usageId','recordRoles','valueRoles','supplements','supplementValues','sourceFieldIds','pcIndicatorSnapshot','recordId','recordDate'];
 return Object.fromEntries(keys.filter(key=>field[key]!==undefined).map(key=>[key,copy(field[key])]));
}
export function archiveSnapshotRows(patient,forms){
 return forms.flatMap(form=>form.fields.filter(field=>filled(field.value)||field.indicatorId&&(Object.values(field.supplementValues||{}).some(filled)||Object.values(field.valueRoles||{}).some(entry=>filled(entry.value)||Object.values(entry.supplements||{}).some(filled)))).map(field=>({id:field.id,formId:form.id,formName:form.name,
  templateId:form.templateId,categoryId:form.categoryId,label:field.label,unit:field.unit||'',type:field.type,...indicatorSnapshotMetadata(field),
  options:copy(field.options||[]),rules:copy(field.rules||[]),raw:field.raw||'',value:copy(field.value),
  date:field.indicatorId&&field.recordDate||patient.archiveHistory?.find(row=>(!row.patientId||row.patientId===patient.id)&&(!row.cycleId||row.cycleId===patient.cycle?.id)&&Object.hasOwn(row.values||{},field.id))?.date||''})));
}
export function appendCarePublication(patient,kind,{content,author,date,source='健康管理师确认',now=Date.now(),archiveAdapter}={},storage=globalThis.localStorage){
 if(!['plan','assessment'].includes(kind)||!patient?.id||!patient.cycle?.id||!String(content||'').trim()||!author||!date)throw Error('请核对当前客户与确认内容');
 const row={id:'care-publication-'+kind+'-'+now,patientId:patient.id,kind,cycleId:patient.cycle.id,
  version:patient.cycle.version,content:String(content).trim(),author,date,status:'已确认',source};
 if(kind==='plan'){row.planSnapshot={start:patient.cycle.start,end:patient.cycle.end,review:patient.cycle.review,frequency:patient.cycle.frequency,
  domainContent:copy(patient.cycle.domainContent||{}),archiveTemplateIds:copy(archiveAdapter&&typeof archiveAdapter.clientArchiveTemplates==='function'?archiveAdapter.clientArchiveTemplates(patient,storage).map(template=>template.id):archiveAdapter&&Array.isArray(patient.pcIndicatorTemplateIds)?patient.pcIndicatorTemplateIds:patient.archiveTemplateIds||[]),forms:archiveSnapshotForms(patient,['03','04','05','06','07','08','09'],storage,archiveAdapter)};row.planSnapshot.templateVersions=row.planSnapshot.archiveTemplateIds.map(id=>({id,version:commerceTemplateDefinitions(storage).find(t=>t.id===id)?.version||''}));}
 else row.assessmentSnapshot=copy({...patient.assessment,reason:row.content,author,date});
 patient.staffPublications??=[];patient.staffPublications.unshift(row);return copy(row);
}
export function confirmArchiveDelivery(patient,{reviewed,author,date,summary='',now=Date.now(),source='健康管理师确认',archiveAdapter}={},storage=globalThis.localStorage){
 if(!reviewed)throw Error('请核对档案并勾选人工确认');
 if(!patient?.id||!author||!/^\d{4}-\d{2}-\d{2}$/.test(date||''))throw Error('请核对当前客户与确认人');
 const forms=archiveSnapshotForms(patient,undefined,storage,archiveAdapter),rows=archiveSnapshotRows(patient,forms);
 if(!rows.length)throw Error('暂无可确认推送的档案记录');
 const previous=(patient.mobileArchiveDeliveries||[]).filter(row=>row.patientId===patient.id).length;
 const row={id:'archive-delivery-'+now,patientId:patient.id,cycleId:patient.cycle?.id,title:'我的健康档案',
  version:String(previous+1)+'.0',date,confirmedAt:date,confirmedBy:author,status:'已确认',summary:String(summary||'').trim(),rows,forms,source};
 patient.mobileArchiveDeliveries??=[];patient.mobileArchiveDeliveries.unshift(row);return copy(row);
}
