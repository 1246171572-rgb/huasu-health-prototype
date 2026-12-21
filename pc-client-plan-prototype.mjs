import {patientPlanIntents,publishPatientPlanApproval} from './service-experience-data.mjs';
import {planAssociationButton,renderPlanAssociations} from './pc-current-requirements-ui.mjs';
import {clientCycleStatus,clientEnrollmentStatus} from './pc-client-enrollment.mjs';

import {statusMarkup} from './pc-status-dictionary.mjs';
import {terminateClientCycle} from './pc-client-cycle-state.mjs';
import {getClientManager,canAssignClientManager,validateClientPlanApprovalManager} from './pc-client-manager.mjs';
import {clientPlanReadiness,renderClientPlanIntake,saveClientPlanIntake} from './pc-client-plan-intake.mjs';
import {getPublishedTemplates,getDirection,getTemplate} from './archive-indicator-config-model.mjs';

import {businessTable} from './pc-business-list-pages.mjs';
import {load,save} from './store.mjs';
import {activateApprovedBrowserPlan,isBrowserPlanCustomer} from './browser-personal-plan.mjs';
import {e,toast,badge,formValues,modal,closeModal,actorFor} from './ui.mjs?v=20261028c';
import {existingClientPlanTemplate,initializeClientPlanRecord,approvedPlanTargets,clientPlanTargetValues,diseaseDemoArrangementValues,personalPlanName} from './pc-client-plan-preview-data.mjs';
import {renderPcCustomerPlanDocument} from './pc-archive-config.mjs?v=20261110-form-followup-items';
import {archivePlanSections,renderArchivePlanPreview,renderArchivePlanSections} from './archive-plan-preview.mjs';
import {PC_PLAN_PREVIEW_SECTIONS,renderPcPlanPreviewPaper} from './pc-plan-preview-layout.mjs';
import {pcPlanRiskFromForms,pcPlanRiskFromBaseline,pcTemplateRisk} from './pc-plan-preview-risk.mjs';
import {renderPcPlanBaselineContent} from './pc-client-baseline.mjs';
import {readClientBaseline} from './pc-client-baseline-model.mjs';
import {readSavedPcCustomerSchedule,mountPcCustomerPlanDetails} from './pc-prototype-archive.mjs';
import {CLIENT_PLAN_UI_KEY,CLIENT_PLAN_MOCKS,initializeClientPlanMock,publishedDemoPlanRecord,isCompletedDiseaseDemo} from './pc-client-plan-mocks.mjs';
import {PROTOTYPE_ARCHIVE_KEY,LEGACY_PROTOTYPE_ARCHIVE_KEY,readSharedServicePlanDetails} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';
import {EXECUTION_PLAN_KEY,localPlanDate} from './pc-client-execution-plan-model.mjs';
import {clientSchedulePreviewModule,renderClientSchedulePreviewNav,renderPatientCalendarExecutionPreview,renderPatientCalendarFollowupPreview,renderPcDiseaseDemoSchedulePreview,renderSchedulePreviewTable,supportsClientSchedulePreview,toggleSchedulePreviewNav} from './pc-client-execution-preview.mjs';
import {clientExecutionPlanConfiguration} from './pc-client-execution-plan.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs';
import {renderLiShufenPlanArrangement} from './pc-li-shufen-plan-content.mjs';
import {canFillApprovedRecordCell,collectApprovedRecordValues} from './pc-approved-plan-records.mjs';

const KEY=CLIENT_PLAN_UI_KEY;
let cache=null,cacheStorage=null,cacheSignatures=new Map(),active=null,pendingSwitch=null;
const bound=new WeakSet();
function records(){
 let latest={};try{latest=JSON.parse(globalThis.localStorage?.getItem(KEY)||'{}');}catch{}
 if(!latest||typeof latest!=='object'||Array.isArray(latest))latest={};
 if(!cache||cacheStorage!==globalThis.localStorage){cache=latest;cacheStorage=globalThis.localStorage;cacheSignatures=new Map(Object.entries(latest).map(([id,value])=>[id,JSON.stringify(value)]));return cache;}
 for(const id of new Set([...Object.keys(cache),...Object.keys(latest)])){
  const signature=JSON.stringify(latest[id]);if(signature===cacheSignatures.get(id))continue;
  if(Object.hasOwn(latest,id))cache[id]=latest[id];else delete cache[id];cacheSignatures.set(id,signature);
 }
 return cache;
}
function persistRecord(pid,record){
 let latest={};try{latest=JSON.parse(globalThis.localStorage?.getItem(KEY)||'{}');}catch{}
 if(!latest||typeof latest!=='object'||Array.isArray(latest))latest={};
 latest[pid]=record;globalThis.localStorage?.setItem(KEY,JSON.stringify(latest));cache=records();cache[pid]=record;cacheSignatures.set(pid,JSON.stringify(record));
}
function routeInfo(route){const [path,query='']=String(route||'').split('?'),match=path.match(/^client\/([^/]+)\/(archive|plan)(?:\/(preview|edit|create|switch))?$/);return match?{pid:decodeURIComponent(match[1]),kind:match[2],preview:match[3]!=='edit',edit:match[3]==='edit',switching:match[3]==='switch',query,path}:null;}
export function readApprovedClientPlanTargets(p,{planId,planVersion}={}){
 const cycle=p.cycle;
 if(!cycle?.id||(planVersion!==undefined&&planVersion!==null&&planVersion!==''&&
   String(planVersion)!==String(cycle.planVersion??cycle.version)))return [];
 const saved=records()[p.id];
 if(saved?.draft?.formIds){
  if(planId&&planId!==(cycle.planId||saved.draft.id))return [];
  return approvedPlanTargets(p,initializeClientPlanMock(p,saved));
 }
 if(CLIENT_PLAN_MOCKS[p.id]?.planStatus!=='已审核')return [];
 const template=existingClientPlanTemplate(p);
 if(!template||(planId&&planId!==(cycle.planId||'client-plan-'+p.id)))return [];
 return approvedPlanTargets(p,{draft:template,sourceTemplateId:template.id,status:'已审核'});
}
export function readClientSchedulePreviewTemplate(p){
 const saved=records()[p.id];
 if(saved?.draft?.formIds){
  const record=initializeClientPlanMock(p,saved);
  return record.status==='已审核'&&supportsClientSchedulePreview(p.id,record.sourceTemplateId)?getTemplate(record.sourceTemplateId):null;
 }
 if(CLIENT_PLAN_MOCKS[p.id]?.planStatus!=='已审核')return null;
 const template=existingClientPlanTemplate(p);
 return supportsClientSchedulePreview(p.id,template?.id)?getTemplate(template.id):null;
}
export function readClientStaffPlanDetails(p){
 const saved=records()[p.id];
 if(saved?.draft?.formIds){
  const record=initializeClientPlanMock(p,saved);
  if(record.status!=='已审核')return null;
  return readSharedServicePlanDetails();
 }
 if(CLIENT_PLAN_MOCKS[p.id]?.planStatus!=='已审核')return null;
 return existingClientPlanTemplate(p)?readSharedServicePlanDetails():null;
}
export function clientPlanPreviewName(p){
 const saved=records()[p.id];
 if(CLIENT_PLAN_MOCKS[p.id]?.hasPlan===false&&!saved?.createdAfterIntake)return '';
 if(saved?.draft?.formIds)return saved.draft.name||'';
 return existingClientPlanTemplate(p)?personalPlanName(p):'';
}
function current(p){
 // An ungenerated mock must not silently initialize a personal plan from a standard template.
 if(CLIENT_PLAN_MOCKS[p.id]?.hasPlan===false&&!records()[p.id]?.createdAfterIntake)return null;
 const all=records(),stored=all[p.id],saved=publishedDemoPlanRecord(p,stored);
 if(saved?.draft?.formIds){const record=initializeClientPlanMock(p,saved);all[p.id]=record;if(record.status!==stored.status||record.mockScenarioRevision!==stored.mockScenarioRevision)try{persistRecord(p.id,record);}catch{}return record;}
 const source=existingClientPlanTemplate(p);if(!source)return null;
 const record=initializeClientPlanRecord(p,source);
 if((p.staffPublications||[]).some(row=>row.kind==='plan'&&row.author&&row.date))record.status='已审核';
 all[p.id]=initializeClientPlanMock(p,record);if(CLIENT_PLAN_MOCKS[p.id])try{persistRecord(p.id,all[p.id]);}catch{}return all[p.id];
}
export function hasClientPrototypePlan(p){return !!(p?.id&&current(p));}
const baseFor=(p,kind)=>'client/'+encodeURIComponent(p.id)+'/'+kind;
function emptyPage(p,kind){
 const title=(p.name||'客户')+'的'+(kind==='archive'?'档案':'方案');
 const pending=CLIENT_PLAN_MOCKS[p.id]?.hasPlan===false;
 return '<div class="archive-config" data-client-independent-document data-client-document-readonly><div class="pc-title"><h1>'+e(title)+'</h1><div class="inline-actions">'+(pending?badge('方案：待生成'):'')+'<a class="btn secondary" href="#client/'+encodeURIComponent(p.id)+'/details">返回客户详情</a></div></div><section class="card empty">'+(pending?'<h2>方案待生成</h2><a class="btn primary" data-client-plan-create-entry href="#client/'+encodeURIComponent(p.id)+'/plan/create">创建方案</a>':'暂无已建立的'+(kind==='archive'?'档案':'个人方案'))+'</section></div>';
}
function createPage(patient,{switching=false,record=null,from='preview'}={}){
 if(!switching&&!clientPlanReadiness(patient).ready)return renderClientPlanIntake(patient);
 const templates=getPublishedTemplates(),directions=[...new Set(templates.map(t=>t.directionId))];
 const data=templates.map(t=>({id:t.id,filters:{direction:t.directionId},cells:[e(t.name),e(getDirection(t.directionId)?.name||'—'),e(t.variant||'不分型'),e(t.formIds.length),switching&&record?.sourceTemplateId===t.id?'当前方案':'<button type="button" class="text-button" data-client-plan-template="'+e(t.id)+'">选择此方案</button>']}));
 const back=switching?'plan/'+(from==='edit'?'edit':'preview'):'details',backLabel=switching?'返回当前方案':'返回基线与方案';
 return '<div class="archive-config" data-client-plan-selection><div class="pc-title"><h1>'+e(patient.name)+' · '+(switching?'切换标准方案':'选择标准方案')+'</h1><a class="btn secondary" href="#client/'+encodeURIComponent(patient.id)+'/'+back+'">'+backLabel+'</a></div>'+businessTable('标准方案总表',['方案名称','管理方向','分型','表单数','操作'],data,'client-plan-selection-'+patient.id,'暂无正式发布的标准方案',[{key:'direction',label:'管理方向',options:[['','全部'],...directions.map(id=>[id,getDirection(id)?.name||id])]}],{statusFilter:false,customerScoped:true})+'</div>';
}
export const clientPlanCanEditStatus=status=>['待审核','草稿','保存中','未审核','已保存'].includes(status);
export function canEditClientPrototypePlan(p){const record=current(p);return !!record&&clientPlanCanEditStatus(record.status);}
function storedPlan(pid){try{return JSON.parse(localStorage.getItem(KEY)||'{}')[pid]||null;}catch{throw Error('方案读取失败，请重试');}}
export function replacePendingClientPrototypePlan(patient,templateId,{expectedStoredRecord,expectedTemplateVersion}={}){
 const previous=current(patient),stored=storedPlan(patient.id),latest=stored?initializeClientPlanMock(patient,stored):previous;
 if(!previous||!latest||!clientPlanCanEditStatus(latest.status))throw Error('只有待审核方案可以切换');
 if(expectedStoredRecord!==undefined&&JSON.stringify(stored)!==expectedStoredRecord)throw Error('方案已变化，请重新选择');
 const template=getPublishedTemplates().find(row=>row.id===templateId);
 if(!template||expectedTemplateVersion&&template.version!==expectedTemplateVersion)throw Error('标准方案已变化，请重新选择已正式发布的方案');
 if(template.id===previous.sourceTemplateId)throw Error('请选择其他标准方案');
 const next=initializeClientPlanMock(patient,{...initializeClientPlanRecord(patient,template),createdAfterIntake:true});next.status='待审核';next.draft.status='待审核';next.enrollmentNumber=previous.enrollmentNumber||next.enrollmentNumber;
 const changes=new Map(),snapshots=new Map();
 for(const key of [PROTOTYPE_ARCHIVE_KEY,LEGACY_PROTOTYPE_ARCHIVE_KEY]){
  const raw=localStorage.getItem(key);if(raw===null)continue;
  const value=JSON.parse(raw),prefix=previous.draft.id+'@';let changed=false;
  for(const name of Object.keys(value))if(name.startsWith(prefix)){delete value[name];changed=true;}
  if(changed){snapshots.set(key,raw);changes.set(key,JSON.stringify(value));}
 }
 const executionRaw=localStorage.getItem(EXECUTION_PLAN_KEY);
 if(executionRaw!==null){const value=JSON.parse(executionRaw);if(Object.hasOwn(value,patient.id)){delete value[patient.id];snapshots.set(EXECUTION_PLAN_KEY,executionRaw);changes.set(EXECUTION_PLAN_KEY,JSON.stringify(value));}}
 try{for(const [key,value] of changes)localStorage.setItem(key,value);persistRecord(patient.id,next);}
 catch(error){for(const [key,value] of snapshots)localStorage.setItem(key,value);throw error;}
 return next;
}
const switchLink=(p,from)=>'<a class="btn secondary" data-client-plan-switch-entry href="#client/'+encodeURIComponent(p.id)+'/plan/switch?from='+from+'">切换方案</a>';
function enrollmentMarkup(patient){const info=clientEnrollmentStatus(patient);return '<span data-client-plan-enrollment>入组情况：'+statusMarkup('enrollment',info.code,{count:info.count})+'</span>';}
function planIntentPanel(patient){
 const intents=patientPlanIntents(patient.id);
 if(!intents.length)return '';
 const data=intents.map(row=>({id:row.id,cells:[e(row.submittedAt),e(row.support||'—'),e(row.note||'—')]}));
 return businessTable('方案定制意向',['提交时间','希望获得的支持','补充说明'],data,'client-plan-intents-'+patient.id,'',[],{customerScoped:true,statusFilter:false});
}
const canFillApprovedRecord=(record,info,context)=>record?.status==='已审核'&&info?.kind==='plan'&&['manager','admin'].includes(context.role);
function customerPreviewContent(p,record,kind,module,plan,config,base){
 const cycle=p.cycle||{},sameCycle=cycle.planId===record.draft.id;
 const period= config||plan||(sameCycle?cycle:{});
 const name=plan?.title||record.draft.name;
 const meta=period.start&&period.end?[period.start+' 至 '+period.end]:[];
 const demo=sameCycle&&isCompletedDiseaseDemo(p),variant=record.draft.variant;
 const current=demo?{...diseaseDemoArrangementValues(p,record.sourceTemplateId),...record.draft.recordValues}:record.draft.recordValues||{};
 if(demo&&variant&&!pcTemplateRisk(variant))meta.push(variant);
 const savedBaseline=cycle.enrollmentBaseline;
 const snapshot=record.status==='已审核'&&sameCycle
  ?savedBaseline?.customerId===p.id&&savedBaseline.cycleId===cycle.id?savedBaseline:null
  :undefined;
 const riskForms=archivePlanSections(record.draft).find(section=>section.category.id==='03')?.forms||[];
 const storedRisk=plan?.modules[0]?.details?.find(([label])=>label==='风险等级')?.[1]||
  pcPlanRiskFromForms(riskForms,field=>current[field.id]);
 const baseline=storedRisk||snapshot===null?null:snapshot?.state||readClientBaseline(p);
 const baselineRisk=pcPlanRiskFromBaseline(baseline,snapshot?.definition||baseline?.formDefinition);
 const risk=storedRisk||(baselineRisk?baselineRisk+'（基线）':demo&&!pcTemplateRisk(variant)?null:'');
 const baselineHref=kind!=='plan'&&!storedRisk&&risk!==null?'#'+base+'/preview?preview=plan':'';
 if(kind==='plan'){
  return renderPcPlanPreviewPaper({name,title:'基线调研表',meta,risk,body:renderPcPlanBaselineContent(p,snapshot)});
 }
 const execution=kind==='execution';
 const presentation={title:execution?'执行计划':'随访计划',showPeriod:false};
 const schedule=config
  ? renderPcDiseaseDemoSchedulePreview(kind,module,config,(execution?config.tasks:config.followupTasks)||[],presentation)
  : plan
   ? (execution?renderPatientCalendarExecutionPreview:renderPatientCalendarFollowupPreview)(module,plan,presentation)
   : renderSchedulePreviewTable(kind,module,readSavedPcCustomerSchedule(record.draft,kind,module,record.sourceTemplateId),period,presentation);
 const arrangement=execution?(plan?renderLiShufenPlanArrangement(plan,module.id):renderArchivePlanSections(record.draft,{
  blankPreview:false,current,targetValues:clientPlanTargetValues(p,record)
 },[module.id])):'';
 const associations=execution&&!plan&&module.id==='03'?renderPlanAssociations(p):'';
 return renderPcPlanPreviewPaper({name,title:module.name,meta,risk,baselineHref,body:schedule+
  (arrangement||associations?'<section class="pc-plan-preview-arrangement">'+(plan?'':'<h2>方案安排</h2>')+associations+arrangement+'</section>':'')});
}
function previewPage(p,record,info,context){
 const filling=info.edit&&canFillApprovedRecord(record,info,context);
 const query=new URLSearchParams(info.query),selected=filling?'plan':query.get('preview')||'plan',kind=['plan','execution','followup'].includes(selected)?selected:'plan';
 const title=filling?'方案编辑':'方案预览',base=baseFor(p,info.kind);
 const patientPlan=!filling&&supportsClientSchedulePreview(p.id,record.sourceTemplateId)?patientCarePlanFor(p.id):null;
 const configuredPlan=!filling?clientExecutionPlanConfiguration(p):null;
 const config=configuredPlan&&configuredPlan.planId===record.draft.id&&configuredPlan.cycleId===p.cycle?.id?configuredPlan:null;
 const tasks=kind==='followup'?config?.followupTasks:config?.tasks;
 const scheduleModule=kind!=='plan'?clientSchedulePreviewModule(query.get('module')||tasks?.[0]?.category||'10'):null;
 const navigation=PC_PLAN_PREVIEW_SECTIONS.map(([key,label])=>{
  const href='#'+base+'/preview?preview='+key;
  const expandedEntry=key!=='plan';
  const menuLabel=key==='plan'&&filling?'方案预览':label;
  const link='<a href="'+e(href)+'" class="'+(kind===key?'active':'')+'" '+(kind===key&&!expandedEntry?'aria-current="page"':'')+'>'+e(menuLabel)+'</a>';
  return expandedEntry?renderClientSchedulePreviewNav(key,href,link,kind===key?scheduleModule:null):link;
 }).join('');
 const content=filling?renderArchivePlanPreview(record.draft,{
  blankPreview:false,current:record.draft.recordValues||{},targetValues:clientPlanTargetValues(p,record),
  editableRecordCell:(form,cell)=>canFillApprovedRecordCell(record.draft,form,cell)
 }).replace('<div class="arc-plan-sections">','<div class="arc-plan-sections">'+renderPlanAssociations(p))
  :customerPreviewContent(p,record,kind,scheduleModule,patientPlan,config,base);
 const cycle=clientCycleStatus(p),cycleActions=cycle==='managing'&&record.status==='已审核'?'<button type="button" class="btn pc-cycle-terminate" data-client-cycle-action="terminate" '+(context.role==='admin'?'':'disabled aria-disabled="true" title="仅管理员可终止方案"')+'>方案终止</button>':'';
 const enrollment=info.kind==='plan'&&record.status==='已审核'&&isBrowserPlanCustomer(p)&&p.browserIntake.baseline?.submitted&&!p.browserIntake.baseline.draft&&!p.cycle?.id&&['manager','admin'].includes(context.role)
  ?'<button type="button" class="btn primary" data-client-cycle-action="enroll">确认入组</button>':'';
 const editLink=label=>'<a class="btn primary" data-client-plan-edit-entry href="#client/'+encodeURIComponent(p.id)+'/plan/edit">'+label+'</a>';
 const edit=filling?'<button type="submit" form="approved-plan-records" class="btn primary">保存</button>'
  :clientPlanCanEditStatus(record.status)?switchLink(p,'preview')+editLink('方案编辑'):canFillApprovedRecord(record,info,context)?editLink('编辑'):'';
 const back=filling?'<a class="btn secondary" href="#'+e(base)+'/preview">返回方案预览</a>':'<a class="btn secondary" href="#client/'+encodeURIComponent(p.id)+'/details">返回客户详情</a>';
 const body=filling?'<form id="approved-plan-records" data-approved-plan-record-form data-patient-id="'+e(p.id)+'" data-plan-id="'+e(record.draft.id)+'" data-version="'+e(record.draft.version)+'">'+content+'</form>':content;
 return '<div class="archive-config" data-client-independent-document data-client-document-readonly data-client-plan-owner="'+e(p.id)+'"><div class="arc-page-heading pc-title"><h1>'+e(title)+'</h1><div class="inline-actions">'+badge('方案：'+record.status)+enrollmentMarkup(p)+(filling?'':cycleActions+enrollment)+edit+back+'</div></div><div class="arc-standard-preview-layout" data-standard-preview="'+kind+'"><nav class="arc-standard-preview-nav" aria-label="客户方案预览切换">'+navigation+'</nav><div class="arc-standard-preview-content" data-client-preview-content="'+kind+'">'+body+'</div></div></div>';
}
export function renderClientPlanPrototype(route,context){
 const info=routeInfo(route);if(!info)return null;
 const p=context.patients.find(item=>item.id===info.pid);if(!p)return '<section class="card empty">客户不在当前服务范围</section>';
 const intent=info.kind==='plan'?planIntentPanel(p):'';
 const showIntent=!new URLSearchParams(info.query).has('preview')||new URLSearchParams(info.query).get('preview')==='plan';
 const record=current(p);if(!record&&info.path.endsWith('/create'))return createPage(p)+intent;if(!record)return emptyPage(p,info.kind)+intent;
 if(info.kind==='plan'&&info.switching&&clientPlanCanEditStatus(record.status))return createPage(p,{switching:true,record,from:new URLSearchParams(info.query).get('from')});
 if(info.kind==='archive'||!info.edit||!clientPlanCanEditStatus(record.status))return previewPage(p,record,info,context)+(showIntent?intent:'');
 const title=(p.name||'客户')+'的方案',base=baseFor(p,'plan')+'/edit';
 const manager='<span>负责健康管家：'+e(getClientManager(p,context))+'</span>'+(canAssignClientManager(context)?'<button type="button" class="btn secondary" data-client-manager="assign" data-pid="'+e(p.id)+'">指定健康管家</button>':'');
 const actions=enrollmentMarkup(p)+manager+planAssociationButton(p)+switchLink(p,'edit')+'<a class="btn secondary" href="#client/'+encodeURIComponent(p.id)+'/plan/preview">方案预览</a><button type="button" class="btn secondary" data-client-plan-operation="save">保存</button><button type="button" class="btn primary" data-client-plan-operation="approve">通过审核采用此方案</button>';
 return '<div data-client-independent-document data-client-plan-editor data-client-plan-owner="'+e(p.id)+'">'+renderPcCustomerPlanDocument(record.draft,{baseRoute:base,returnRoute:'client/'+encodeURIComponent(p.id)+'/plan/preview',returnLabel:'返回方案预览',title,status:record.status,query:info.query,preview:false,actions,sourceTemplateId:record.sourceTemplateId})+intent+'</div>';
}
export function mountClientPlanPrototype(root,route,context){
 const info=routeInfo(route);active=info?{route,context}:null;if(!info)return false;
const p=context.patients.find(item=>item.id===info.pid),record=p&&current(p);
 if(record&&info.kind==='plan'&&info.edit&&clientPlanCanEditStatus(record.status))mountPcCustomerPlanDetails(root,route.replace('/plan/edit','/plan'),context,{draft:record.draft,sourceTemplateId:record.sourceTemplateId});
 for(const host of [root,document.querySelector('#modal-root')])if(host&&!bound.has(host)){
  bound.add(host);
  host.addEventListener('submit',event=>{
   if(event.target.matches('[data-approved-plan-record-form]')){
    event.preventDefault();event.stopPropagation();
    const form=event.target;
    if(!active||!form.reportValidity())return;
    try{
     const info=routeInfo(active.route),context=active.context;
     const patient=context.patients.find(item=>item.id===info?.pid&&item.id===form.dataset.patientId);
     const latest=patient&&storedPlan(patient.id),record=latest?initializeClientPlanMock(patient,latest):patient&&current(patient);
     if(!info?.edit||!canFillApprovedRecord(record,info,context)||record.draft.id!==form.dataset.planId||String(record.draft.version??'')!==form.dataset.version)throw Error('方案已变化，请重新打开');
     const actor=actorFor(context.role);
     if(!actor)throw Error('请登录工作人员账号');
     const entries=collectApprovedRecordValues(form,record.draft);
     if(entries.length){
      const metadata={date:localPlanDate(new Date()),actor,source:'PC端补填'};
      const draft={...record.draft,recordValues:{...record.draft.recordValues,...Object.fromEntries(entries)},recordSupplements:{...record.draft.recordSupplements,...Object.fromEntries(entries.map(([key])=>[key,metadata]))}};
      persistRecord(patient.id,{...record,draft});toast('已保存');
     }
     location.hash=baseFor(patient,'plan')+'/preview';
    }catch(error){toast(error.message);}
    return;
   }
   if(event.target.matches('[data-client-document-form]'))event.preventDefault();
   if(!event.target.matches('[data-client-plan-intake]')||!active)return;
   event.preventDefault();event.stopPropagation();
   try{const info=routeInfo(active.route),patient=active.context.patients.find(p=>p.id===info?.pid);if(!patient||current(patient))throw Error('当前方案状态已变化，请刷新');saveClientPlanIntake(patient.id,formValues(event.target),active.context.role);location.hash='client/'+encodeURIComponent(patient.id)+'/plan/create?step=template';toast('建档已保存，请选择标准方案');}catch(error){toast(error.message);}
  });
  host.addEventListener('click',event=>{
   const scheduleToggle=event.target.closest('[data-client-schedule-toggle]');
   if(scheduleToggle){
    toggleSchedulePreviewNav(scheduleToggle);
    return;
   }
   const confirmSwitch=event.target.closest('[data-client-plan-switch-confirm]');
   if(confirmSwitch&&active&&pendingSwitch){
    event.preventDefault();
    try{
     const info=routeInfo(active.route),patient=load().patients.find(p=>p.id===info?.pid),choice=pendingSwitch;
     if(!info?.switching||!patient||patient.id!==choice.pid||!active.context.patients.some(p=>p.id===patient.id)||!['manager','admin'].includes(active.context.role))throw Error('当前不可切换方案');
     replacePendingClientPrototypePlan(patient,choice.templateId,{expectedStoredRecord:choice.storedRecord,expectedTemplateVersion:choice.version});
     pendingSwitch=null;closeModal();location.hash='client/'+encodeURIComponent(patient.id)+'/plan/edit';toast('方案已切换，待审核');
    }catch(error){toast(error.message);}return;
   }
   const cycleButton=event.target.closest('[data-client-cycle-action]');
   if(cycleButton&&active){
    event.preventDefault();
    const info=routeInfo(active.route),patient=active.context.patients.find(p=>p.id===info?.pid),record=patient&&current(patient);if(!patient||!record)return;
    const cycle=clientCycleStatus(patient),operation=cycleButton.dataset.clientCycleAction;
    if(operation==='enroll'){
     try{
      const role=active.context.role,actor=actorFor(role);
      if(!['manager','admin'].includes(role)||!actor)throw Error('请登录工作人员账号');
      const db=load(),currentPatient=db.patients.find(p=>p.id===patient.id);
      const next=activateApprovedBrowserPlan(currentPatient,record,actor);
      const oldExecutionPlans=localStorage.getItem(EXECUTION_PLAN_KEY);
      persistRecord(patient.id,next.record);
      try{
       localStorage.setItem(EXECUTION_PLAN_KEY,JSON.stringify(next.executionPlans));
       save(db);
      }catch(error){
       persistRecord(patient.id,record);
       if(oldExecutionPlans===null)localStorage.removeItem(EXECUTION_PLAN_KEY);
       else localStorage.setItem(EXECUTION_PLAN_KEY,oldExecutionPlans);
       throw error;
      }
      toast('已确认入组');
     }catch(error){toast(error.message);}return;
    }
    if(active.context.role!=='admin'){toast('仅管理员可以终止方案');return;}
    if(cycle!=='managing'||record.status!=='已审核'){toast('仅管理中的方案可以终止');return;}
    if(operation==='terminate'){
     modal('确认终止方案','<p>终止后，后续每日提醒和随访提醒将停止，仍可手动新增内容。是否终止？</p><div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="button" class="btn pc-cycle-terminate" data-client-cycle-action="confirm-terminate">确认终止</button></div>');return;
    }
    if(operation==='confirm-terminate'){
     try{const actor=actorFor('admin'),db=load();if(!db.accounts.some(a=>a.name===actor&&a.role==='管理员'&&a.enabled))throw Error('仅管理员可以终止方案');terminateClientCycle(patient,{role:active.context.role,actor,planStatus:record.status,cycleStatus:cycle,planId:record.draft.id});closeModal();window.dispatchEvent(new Event('demo-change'));toast('方案已终止');}catch(error){toast(error.message);}return;
    }
   }
   const templateButton=event.target.closest('[data-client-plan-template]');
   if(templateButton&&active){
    event.preventDefault();
    try{
     const info=routeInfo(active.route),patient=load().patients.find(p=>p.id===info?.pid);
     if(!patient||!active.context.patients.some(p=>p.id===patient.id))throw Error('客户不在当前服务范围');
     const previous=current(patient);
     if(previous&&!info.switching)throw Error('方案已生成，请刷新');
     if(info.switching&&(!previous||!clientPlanCanEditStatus(previous.status)))throw Error('只有待审核方案可以切换');
     if(!info.switching&&!clientPlanReadiness(patient).ready){location.hash='client/'+encodeURIComponent(patient.id)+'/plan/create';throw Error('请先完成基本信息与基线建档');}
     const template=getPublishedTemplates().find(t=>t.id===templateButton.dataset.clientPlanTemplate);
     if(!template)throw Error('请选择已正式发布的标准方案');
     if(!['manager','admin'].includes(active.context.role))throw Error('请登录工作人员账号');
     if(info.switching){
      if(template.id===previous.sourceTemplateId)throw Error('请选择其他标准方案');
      pendingSwitch={pid:patient.id,templateId:template.id,version:template.version,storedRecord:JSON.stringify(storedPlan(patient.id))};
      modal('切换方案','<p>切换后，当前待审核方案及已修改内容将被清空，不再保留。是否切换为“'+e(template.name)+'”？</p><div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="button" class="btn primary" data-client-plan-switch-confirm>确认切换</button></div>');return;
     }
     const record=initializeClientPlanMock(patient,{...initializeClientPlanRecord(patient,template),createdAfterIntake:true});record.status='待审核';persistRecord(patient.id,record);
     location.hash='client/'+encodeURIComponent(patient.id)+'/plan/edit';toast('方案草稿已创建，待审核');
    }catch(error){toast(error.message);}return;
   }
   const button=event.target.closest('[data-client-plan-operation]');if(!button||!active)return;
   const info=routeInfo(active.route),p=active.context.patients.find(item=>item.id===info?.pid),record=p&&current(p);
   if(!info?.edit||info.kind!=='plan'||!record||!clientPlanCanEditStatus(record.status))return;
   event.preventDefault();const approved=button.dataset.clientPlanOperation==='approve';
   const next={...record,status:approved?'已审核':'待审核'};
   if(approved){
    try{
     const db=load(),patient=db.patients.find(row=>row.id===p.id)||p;
     const actor=isBrowserPlanCustomer(patient)?actorFor(active.context.role):validateClientPlanApprovalManager(patient,{...active.context,db});
     if(!['manager','admin'].includes(active.context.role)||!actor)throw Error('请登录工作人员账号');
     next.approvedBy=actor;next.approvedAt=new Date().toISOString();
    }
    catch(error){toast(error.message);root.querySelector('[data-client-manager="assign"]')?.focus();return;}
   }
   try{persistRecord(p.id,next);}catch{toast('暂时无法保存，请保留当前页面');return;}
   if(approved)publishPatientPlanApproval(p.id,record.draft.name);
   location.hash='client/'+encodeURIComponent(p.id)+'/plan/preview';toast(approved?'已审核，方案已锁定':'已保存，待审核');
  });
 }
 return true;
}
