// Read-only PC views. Record identity always includes the customer and source record.
import {clientArchiveTemplates,getClientArchiveValue,pcArchiveDirection} from './pc-indicator-fields.mjs';
import {customerCommerce} from './customer-commerce-view.mjs?v=20261028c';
import {entitlementButton,isMedicalEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {followupTaskRows,followupWindow} from './pc-followup-model.mjs?v=20261028c';
import {openSupportItem} from './patient-support-model.mjs?v=20261028c';
import {e,badge,empty} from './ui.mjs?v=20261028c';
import {PC_ENROLLMENT_STAGES} from './pc-navigation.mjs';
import {TODAY} from './store.mjs';
import {pcDisplayNumber,pcDisplayCycle,pcDisplayText} from './pc-display-labels.mjs';
import {PC_PLAN_ENROLLMENT_FILTER,pcPlanEnrollmentState,pcPlanEnrollmentValues} from './pc-client-enrollment.mjs';
import {renderPcPlanBaselineContent} from './pc-client-baseline.mjs';
import {planBaselineRows} from './pc-plan-baseline-list.mjs';
import {integrationReportRows,reportDocumentHtml} from './report-integration-data.mjs';
import {PC_PLAN_PREVIEW_SECTIONS,renderPcPlanPreviewPaper} from './pc-plan-preview-layout.mjs';
import {pcPlanRiskFromForms,pcPlanRiskFromBaseline,pcTemplateRisk} from './pc-plan-preview-risk.mjs';
import {CLIENT_SCHEDULE_PREVIEW_MODULES} from './pc-client-execution-preview.mjs';
import {archiveRecordTable} from './pc-client-archive.mjs?v=20261106-client-clean1';
import {patientCarePlanFor} from './patient-care-current-plan.mjs';
import {carePeriod} from './patient-care-progress-image.mjs?v=20261201-execution-rating2';
import {renderClientPlanCandidates} from './pc-client-plan-candidates.mjs';
import {CLIENT_PLAN_UI_KEY,clientPlanMockState} from './pc-client-plan-mocks.mjs';
import {clientCycleTermination} from './pc-client-cycle-state.mjs';
import {UPLOADED_REPORT_TYPES,uploadedReportItems,uploadedReportOriginalButton} from './pc-uploaded-reports.mjs';

const rows=v=>Array.isArray(v)?v:[];
const filled=v=>v!==undefined&&v!==null&&v!=='';
const text=v=>filled(v)?e(pcDisplayText(v)):'—';
const missing=(label='待实现')=>'<span class="pc-pending">'+e(label)+'</span>';
const unknown=label=>'<span class="pc-unverified">'+e(label||'待核')+'</span>';
const name=p=>String(p?.name||'').trim()||String(getClientArchiveValue(p,'acfld_1594f07940ca')||'').trim()||'未填写姓名';
const href=(p,tab='overview')=>'#client/'+encodeURIComponent(p.id)+'/'+tab;
const link=(label,url)=>'<a class="text-button" href="'+e(url)+'">'+e(label)+'</a>';
const client=p=>link(name(p),href(p));
const title=t=>'<div class="pca-heading"><h1>'+e(t)+'</h1></div>';
const key=(...parts)=>JSON.stringify(parts);
const directions=c=>rows(c?.directions);
const periods=date=>['all',...['today','week','month'].filter(period=>{const {from,to}=followupWindow(period,TODAY);return date&&date.slice(0,10)>=from&&date.slice(0,10)<=to;})];
const timeLabel=date=>date?periods(date).slice(1).map(p=>({today:'今天',week:'本周',month:'本月'})[p]).join('／')||'其他日期':'日期未记录';
const timeFilter={key:'period',label:'时间范围',options:[['all','全部日期'],['today','今天'],['week','本周'],['month','本月']]};
const filter=(key,label,values)=>({key,label,options:[['','全部'],...[...new Set(values.filter(filled))].map(v=>[v,label==='管理周期'?pcDisplayCycle(v):pcDisplayText(v)])]});
const cycleFilter=records=>({key:'cycle',label:'管理周期',options:[['','全部'],...[...new Map(records.map(r=>[r.cycleId,pcDisplayCycle(r.cycle||r.cycleId)])).entries()]]});
const cycleLabel=(p,id)=>pcDisplayCycle(typeof id==='object'?id:existingPatientCycles(p).find(entry=>entry.cycle.id===id)?.cycle||id);
const column=(label,gap,unverified=false)=>({label,gap,unverified});

const technicalColumn=label=>/标准来源|版本|字段(?:引用|ID|编号)|原记录ID|个人方案(?:编号|／)|关联个人方案|事项／节点／记录编号|计划节点|计划事项编号|账户标识/.test(label);
const customerColumn=label=>/^(客户(?:／编号|编号|ID|姓名|名称)?|姓名)$/.test(label);
export function businessTable(caption,headers,records,id,empty='暂无已有业务记录',filters=[],presentation={}){
 const clientScope=presentation.customerScoped===true||(typeof location!=='undefined'&&/^#client\//.test(location.hash));
 const names=headers.map((h,index)=>({...((typeof h==='string')?{label:h}:h),index})).filter(h=>!technicalColumn(h.label)&&!(clientScope&&customerColumn(h.label)));
 const shownCell=(record,column)=>{
  const cell=record.cells[column.index]??'—';
  if(/周期/.test(column.label)&&!/(状态|日期)/.test(column.label)&&record.cycleId&&record.cycle)return e(pcDisplayCycle(record.cycle));
  if(filled(cell)&&cell!=='—'&&!String(cell).includes('<')&&/编号|标识|券码/.test(column.label))return e(pcDisplayNumber(cell));
  return cell;
 };
 const visibleFilters=filters.filter(f=>!technicalColumn(f.label)&&!(clientScope&&f.key==='customer'));
 return '<section class="card pc-list-section pc-business-list"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(caption.replace('与版本','记录'))+'</h2><span class="pc-list-count">共'+records.length+'条</span></div>'+(presentation.actions?'<div class="inline-actions">'+presentation.actions+'</div>':'')+'</div>'+(presentation.beforeTable||'')+'<div class="table-wrap"><table class="pc-standard-list'+(presentation.tableClass?' '+e(presentation.tableClass):'')+'" style="min-width:'+(presentation.minWidth??Math.max(720,names.length*152))+'px" data-ui-list="'+e(id)+'"'+(presentation.sequence===false?' data-ui-no-sequence':'')+(presentation.statusFilter===false?' data-ui-status-filter="off"':'')+(clientScope?' data-ui-customer-scoped':records.some(r=>r.patientId||r.customerId)?' data-ui-customer-columns':'')+' data-ui-filters="'+e(JSON.stringify(visibleFilters))+'" data-ui-empty-text="'+e(empty)+'" aria-label="'+e(caption.replace('与版本','记录'))+'"><thead><tr>'+names.map(h=>'<th'+(h.label==='操作'?' data-ui-operation':'')+(/状态$/.test(h.label)?' data-ui-status':'')+(/总次数|已用|剩余|数量|积分余额/.test(h.label)?' data-ui-number':'')+(h.gap?' data-framework-gap="'+e(h.gap)+'"':'')+'>'+e(h.label.replace(/(?:管理)?周期编号/g,'管理周期').replace('客户／编号','客户'))+(h.gap?'<small class="'+(h.unverified?'pc-unverified':'pc-pending')+'">'+(h.unverified?'待核':'待实现')+'</small>':'')+'</th>').join('')+'</tr></thead><tbody>'+(records.length?records.map(r=>'<tr data-row-key="'+e(r.id)+'" data-ui-filter-values="'+e(JSON.stringify(r.filters||{}))+'"'+(r.patientId||r.customerId?' data-patient-id="'+e(r.patientId||r.customerId)+'" data-ui-customer-id="'+e(r.patientId||r.customerId)+'"':'')+(r.cycleId?' data-cycle-id="'+e(r.cycleId)+'"':'')+'>'+names.map(h=>'<td'+(h.label==='操作'?' data-ui-operation':'')+'>'+shownCell(r,h)+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+names.length+'" class="empty">'+e(empty)+'</td></tr>')+'</tbody></table></div></section>';
}

const publicationStatus=r=>r?.author&&r?.date&&(!r.status||r.status==='已确认')?'已确认':r?.status||'待真人确认';
const publications=(p,kind,cid)=>rows(p.staffPublications).filter(r=>r.kind===kind&&r.cycleId===cid&&(!r.patientId||r.patientId===p.id)).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||Number(b.version||0)-Number(a.version||0));
export function existingPatientCycles(p){
 const all=new Map();
 if(p.cycle?.id)all.set(p.cycle.id,{cycle:p.cycle,current:true,history:null});
 for(const h of rows(p.history))if(h.cycle?.id&&!all.has(h.cycle.id))all.set(h.cycle.id,{cycle:h.cycle,current:false,history:h});
 for(const r of rows(p.staffPublications))if(r.cycleId&&(!r.patientId||r.patientId===p.id)&&!all.has(r.cycleId))all.set(r.cycleId,{cycle:{id:r.cycleId},current:false,history:null});
 return [...all.values()];
}
function management(p,entry){
 // Current configuration never supplies missing historic categories.
 if(!entry.current)return text(directions(entry.cycle).join('、'));
 return clientArchiveTemplates(p).map(t=>text(pcArchiveDirection(t.directionId)?.name||t.directionId)+(t.selectionStatus==='待确认'?'<small class="block-muted">类别待确认</small>':t.variant?'<small class="block-muted">'+text(t.variant)+'</small>':'')).join('<br>')||text(directions(entry.cycle).join('、'));
}
export function existingPlanRows(patients){
 return patients.flatMap(p=>existingPatientCycles(p).flatMap(entry=>{
  const versions=publications(p,'plan',entry.cycle.id);
  if(!entry.cycle.template&&!entry.cycle.goal&&!versions.length)return [];
  return [{...entry,id:key(p.id,entry.cycle.id,'personal-plan'),patientId:p.id,cycleId:entry.cycle.id,p,versions,latest:versions.find(r=>publicationStatus(r)==='已确认')}];
 }));
}
export function currentPlanProgress(patient,cycle,now=new Date()){
 if(!cycle?.id||cycle.id!==patient?.cycle?.id)return null;
 const active=patient.mySqlPlan?.cycleId===cycle.id?patient.mySqlPlan:null;
 if(active?Number(active.statusCode)!==2:pcPlanEnrollmentState(patient,cycle)!=='入组中')return null;
 const plan=active||patientCarePlanFor(patient.id,patient)||cycle,period=carePeriod(plan,now);
 return period?.currentDay?{...period,startDate:plan.start,endDate:plan.end}:null;
}
const PLAN_LIST_STATUSES=['待审核','已审核','已启动','暂停','已结束','已终止'];
function planListStatus({p,cycle,current,history,latest}){
 const termination=clientCycleTermination({...p,cycle});
 if(termination?.patientId===p.id&&(!termination.planId||termination.planId===cycle.planId))return '已终止';
 const stored=rows(p.managementPlans).find(plan=>plan.cycleId===cycle.id)||(p.mySqlPlan?.cycleId===cycle.id?p.mySqlPlan:null);
 if(stored?.statusCode!==undefined&&stored.statusCode!==null)return ({1:'待审核',2:'已启动',3:'暂停',4:'已结束',7:'已审核'})[stored.statusCode]||'';
 const explicit=[cycle.planStatus,history?.planStatus,history?.plan?.status,latest?.planSnapshot?.status].find(value=>PLAN_LIST_STATUSES.includes(value));
 if(explicit)return explicit;
 if(current){
  let record;try{record=JSON.parse(globalThis.localStorage?.getItem(CLIENT_PLAN_UI_KEY)||'{}')[p.id];}catch{}
  if(record?.customerId===p.id&&record.draft?.id===cycle.planId&&PLAN_LIST_STATUSES.includes(record.status))return record.status;
  const status=clientPlanMockState(p).planStatus;
  if(PLAN_LIST_STATUSES.includes(status))return status;
 }
 return latest?'已审核':'';
}
function planTable(patients){
 const records=existingPlanRows(patients).sort((a,b)=>String(b.cycle.start||'').localeCompare(String(a.cycle.start||''))).map(r=>{const {p,cycle:c,latest}=r,plans=Object.values(c.directionPlans||{}),snapshot=latest?.planSnapshot,schemeState=pcPlanEnrollmentState(p,c);
  const planned=field=>plans.map(v=>v[field]).filter(filled).join('；');
  const progress=currentPlanProgress(p,c);
  const planState=planListStatus(r);
  const progressLink=link(progress?'当前第'+progress.currentDay+'天 · 还剩'+progress.remaining+'天':'查看本期进度','#care/record/'+encodeURIComponent(p.id)+'/'+encodeURIComponent(c.id)+'?section=progress');
  return {...r,filters:{direction:directions(c),enrollmentStatus:pcPlanEnrollmentValues(schemeState),planStatus:planState,cycle:c.id},cells:[client(p),management(p,r),text(clientArchiveTemplates(p).map(t=>t.name+' · '+t.id).join('；')),text(clientArchiveTemplates(p).map(t=>t.version).join('；')),text(pcDisplayCycle(c)),text(c.start),text(c.end),text(schemeState),text(c.template||snapshot?.title),text(planState),text(c.version),latest?text(latest.version):'未确认',text(c.goal),text(planned('recordFrequency')),text(c.frequency||planned('followupFrequency')),text(planned('nextFollowup')),text(c.review||planned('nextReview')),text(snapshot?.domains||c.domains),progressLink,missing(),missing(),text(latest?.author)+'<small class="block-muted">'+text(latest?.date)+'</small>',link('周期记录','#care/record/'+encodeURIComponent(p.id)+'/'+encodeURIComponent(c.id))+(r.current?' '+link('完整方案',href(p,'plan')):'')]};
 });
 return title('方案确定')+businessTable('客户个人方案',['客户／编号','管理方向／已有类别','标准来源','标准版本','管理周期编号','入组日期','计划结束日期','出入组状态','方案名称','方案状态','草稿版本','对客确认版本','本轮目标与安排','记录频次','随访频次','下次随访日期','下次复评日期','已有干预安排','方案进度',column('每日执行关联','daily_link'),column('逐次服务安排','service_schedule'),'真人确认人／时间','操作'],records,'pc-personal-plans','暂无已有个人方案',[{...PC_PLAN_ENROLLMENT_FILTER,selected:''},{key:'planStatus',label:'方案状态',options:[['','全部'],...PLAN_LIST_STATUSES.map(state=>[state,state])]},filter('direction','管理方向',records.flatMap(r=>r.filters.direction)),cycleFilter(records)],{statusFilter:false});
}
function recordAddress(route){try{const parts=route.split('?')[0].split('/');return {pid:decodeURIComponent(parts[2]||''),cid:decodeURIComponent(parts[3]||'')};}catch{return {};}}
function historicalPlanPreview(r,route,section,query){
 const {p,cycle}=r;
 const confirmed=r.versions.find(row=>row.author&&row.date&&publicationStatus(row)==='已确认');
 const snapshot=confirmed?.planSnapshot;
 const address='#'+route.split('?')[0];
 const previewAddress=key=>address+'?preview='+key;
 const module=section!=='plan'?(CLIENT_SCHEDULE_PREVIEW_MODULES.find(item=>item.id===query.get('module'))||CLIENT_SCHEDULE_PREVIEW_MODULES.find(item=>item.id==='10')):null;
 const title=module?.name||PC_PLAN_PREVIEW_SECTIONS[0][1];
 const nav=PC_PLAN_PREVIEW_SECTIONS.map(([key,label])=>{
  const active=key===section,href=previewAddress(key);
  const tab='<a href="'+e(href)+'"'+(active?` class="active"${module?'':' aria-current="page"'}`:'')+'>'+e(label)+'</a>';
  if(!active||!module)return tab;
  const modules=CLIENT_SCHEDULE_PREVIEW_MODULES.map(item=>'<a href="'+e(href+'&module='+item.id)+'"'+(item===module?' aria-current="page"':'')+'>'+e(item.name)+'</a>').join('');
  return '<div class="arc-client-execution-nav"><div class="arc-client-execution-nav-head">'+tab+'</div><div class="arc-client-execution-nav-items">'+modules+'</div></div>';
 }).join('');
 const savedBaseline=cycle.enrollmentBaseline;
 const baseline=savedBaseline?.customerId===p.id&&savedBaseline.cycleId===cycle.id?savedBaseline:null;
 const directions=Object.values(cycle.directionPlans||{});
 const scheduled=field=>directions.map(plan=>plan[field]).filter(filled).join('；');
 const execution=section==='execution';
 const archivedDomains=snapshot?.domains||cycle.domains;
 const byModule=execution?{
  '03':[['本轮目标与安排',confirmed?.content||cycle.goal],['干预安排',Array.isArray(archivedDomains)?archivedDomains.join('、'):archivedDomains],...Object.entries(snapshot?.domainContent||cycle.domainContent||{})],
  '10':[['记录频次',scheduled('recordFrequency')]]
 }:{
  '10':[['随访频次',snapshot?.frequency||cycle.frequency||scheduled('followupFrequency')],['下次随访日期',scheduled('nextFollowup')]],
  '11':[['下次复评日期',snapshot?.review||cycle.review||scheduled('nextReview')]]
 };
 const details=rows(byModule[module?.id]).filter(([,value])=>filled(value));
 const arrangements=details.length?'<dl class="arc-plan-schedule">'+details.map(([label,value])=>'<div><dt>'+e(label)+'</dt><dd>'+text(value)+'</dd></div>').join('')+'</dl>':'';
 const savedForms=rows(snapshot?.forms).filter(form=>!form.cycleId||form.cycleId===cycle.id);
 const forms=execution?savedForms.filter(form=>form.categoryId===module.id).map(form=>
  '<section class="arc-plan-form pc-client-archive"><h3>'+e(form.name)+'</h3>'+archiveRecordTable({},form,false,{showLegacy:false})+'</section>').join(''):'';
 const body=section==='plan'?renderPcPlanBaselineContent(p,baseline):arrangements||forms?arrangements+forms:
  '<p class="arc-plan-pending">'+(section==='execution'?'暂无已保存的执行计划':'暂无已保存的随访计划')+'</p>';
 const period=[snapshot?.start||cycle.start,snapshot?.end||cycle.end].filter(Boolean).join(' — ');
 const storedRisk=pcPlanRiskFromForms(savedForms.filter(form=>form.categoryId==='03'),field=>field.value);
 const baselineRisk=storedRisk?'':pcPlanRiskFromBaseline(baseline?.state,baseline?.definition);
 const variant=snapshot?.variant,templateRisk=pcTemplateRisk(variant);
 const risk=storedRisk||(baselineRisk?baselineRisk+'（基线）':variant!==undefined&&!templateRisk?null:'');
 const baselineHref=section!=='plan'&&!storedRisk&&risk!==null?previewAddress('plan'):'';
 const document=renderPcPlanPreviewPaper({name:snapshot?.title||cycle.template||name(p),title,meta:[name(p),period,templateRisk?'':variant],risk,baselineHref,body});
 return '<div class="archive-config" data-client-independent-document data-client-document-readonly><div class="arc-page-heading pc-title"><h1>方案预览</h1><div class="inline-actions"><a class="btn secondary" href="'+e(address)+'">返回方案记录</a></div></div><div class="arc-standard-preview-layout" data-standard-preview="'+e(section)+'"><nav class="arc-standard-preview-nav" aria-label="客户方案预览切换">'+nav+'</nav><div class="arc-standard-preview-content">'+document+'</div></div></div>';
}
function planRecord(route,patients){
 const {pid,cid}=recordAddress(route),r=existingPlanRows(patients).find(v=>v.patientId===pid&&v.cycleId===cid);
 if(!r)return title('方案记录')+'<section class="card empty">当前客户范围内无此周期方案</section>';
 const query=new URLSearchParams(route.split('?')[1]),preview=query.get('preview');
 if(!r.current&&PC_PLAN_PREVIEW_SECTIONS.some(([key])=>key===preview))return historicalPlanPreview(r,route,preview,query);
 const records=[{id:key(pid,cid,'current'),patientId:pid,filters:{kind:'current',state:r.cycle.versionStatus||''},cells:[text('当前方案'),text(pcDisplayNumber(pid)),text(pcDisplayCycle(r.cycle)),text(r.cycle.template),text(r.cycle.version),text(r.cycle.start),text(r.cycle.end),text(r.cycle.goal),text(r.cycle.domains),text(r.cycle.versionStatus),'—','—','—']},...r.versions.map((v,i)=>({id:key(pid,cid,v.id||i,v.version),patientId:pid,filters:{kind:'version',state:publicationStatus(v)},cells:[text('确认与调整记录'),text(pcDisplayNumber(pid)),text(pcDisplayCycle(r.cycle)),text(v.planSnapshot?.title||r.cycle.template),text(v.version),text(v.planSnapshot?.start),text(v.planSnapshot?.end),text(v.content),text(v.planSnapshot?.domains),badge(publicationStatus(v)),text(v.author),text(v.date),text(v.source)]}))];
 const previewLink=r.current?link('当前完整方案',href(r.p,'plan')):link('方案预览','#'+route.split('?')[0]+'?preview=plan');
 const content=title(name(r.p)+' · 方案记录')+'<div class="inline-actions mb">'+link('返回方案池','#care/plan')+' '+previewLink+'</div>'+businessTable('本周期方案与版本',['记录类型','客户编号','周期编号','方案名称','版本','开始日期','结束日期','方案内容／目标','干预安排','确认状态','确认人','确认时间','来源'],records,'pc-plan-cycle-records','暂无方案记录',[{key:'kind',label:'记录类型',options:[['','全部'],['current','当前方案'],['version','确认与调整记录']]},filter('state','确认状态',records.map(r=>r.filters.state))]);
 return r.current?content:'<div data-client-independent-document data-client-document-readonly>'+content+'</div>';
}

function assessmentRecords(p,entry){
 const cid=entry.cycle.id,all=[];const add=(stage,v)=>{if(v&&(!v.patientId||v.patientId===p.id))all.push({stage,row:v});};
 for(const v of rows(p.initialAssessments))if(v.cycleId===cid)add('入组评估',v);
 for(const v of rows(entry.current?p.directionAssessments:entry.history?.directionAssessments))if(v.cycleId===cid)add('方向阶段评估',v);
 const overall=entry.current?p.assessment:entry.history?.assessment;
 // A parent-cycle assessment snapshot is usable; an explicitly different cycle is excluded.
 if(overall&&(overall.cycleId===cid||!entry.current&&!overall.cycleId))add('阶段综合评估',overall);
 if(entry.cycle.exitAssessment&&(!entry.cycle.exitAssessment.cycleId||entry.cycle.exitAssessment.cycleId===cid))add('出组评估',entry.cycle.exitAssessment);
 for(const v of publications(p,'assessment',cid))add('对客评估',v);
 return all;
}
export function existingAssessmentRows(patients){
 return patients.flatMap(p=>existingPatientCycles(p).flatMap(entry=>{const records=assessmentRecords(p,entry);return records.length?[{...entry,p,records,id:key(p.id,entry.cycle.id,'assessment'),patientId:p.id,cycleId:entry.cycle.id}]:[];}));
}
function assessmentTable(patients){
 const records=existingAssessmentRows(patients).map(r=>{const c=r.cycle,pubs=publications(r.p,'assessment',c.id),confirmed=pubs.find(v=>publicationStatus(v)==='已确认'),last=r.records.slice().sort((a,b)=>String(b.row.date||'').localeCompare(String(a.row.date||'')))[0]?.row;
  return {...r,filters:{direction:directions(c),cycle:c.id,state:c.state||''},cells:[client(r.p),text(pcDisplayCycle(c)),management(r.p,r),text(c.start),text(c.end),text(c.state),text([...new Set(r.records.map(v=>v.stage))].join('、')),text(r.records.length),text(last?.date),text(last?.outcome||last?.assessmentSnapshot?.outcome),text(last?.reason||last?.content),text(confirmed?.version),confirmed?badge('已确认'):text(last?.status||'未确认'),text(confirmed?.author||last?.author),text(confirmed?.date),missing(),link('本次评估档案','#assessments/record/'+encodeURIComponent(r.p.id)+'/'+encodeURIComponent(c.id))+(r.current?' '+link('阶段表单',href(r.p,'assessment')):'')]};
 });
 return title('评估管理')+businessTable('管理周期评估',['客户／编号','管理周期编号','管理方向／已有类别','入组日期','计划结束日期','周期状态','已有评估阶段','记录数量','最近记录日期','已有评估结论','原评估内容','对客版本','真人确认状态','记录人','确认日期',column('本人评分历史与状态','score_history'),'操作'],records,'pc-cycle-assessments','暂无已有评估记录；空白阶段表单不作为评估结果',[filter('direction','管理方向',records.flatMap(r=>r.filters.direction)),cycleFilter(records)]);
}
function assessmentRecord(route,patients){
 const {pid,cid}=recordAddress(route),entry=existingAssessmentRows(patients).find(r=>r.patientId===pid&&r.cycleId===cid);
 if(!entry)return title('周期评估')+'<section class="card empty">当前客户范围内无此周期评估</section>';
 return title(name(entry.p)+' · '+pcDisplayCycle(entry.cycle)+' 评估档案')+'<div class="inline-actions mb">'+link('返回评估列表','#assessments')+'</div>'+businessTable('本次周期已有评估',['阶段','原记录ID','管理方向','记录日期','版本','已有结论','原记录内容','确认状态','记录人','来源'],entry.records.map(({stage,row:v},i)=>({id:key(pid,cid,stage,v.id||i),patientId:pid,cells:[text(stage),text(v.id),text(v.direction),text(v.date),text(v.version),text(v.outcome||v.assessmentSnapshot?.outcome),text(v.reason||v.content||v.needs),text(v.status),text(v.author),text(v.source)]})),'pc-cycle-assessment-records');
}
export function executionTable(patients,showTitle=true){
 const records=patients.flatMap(p=>rows(p.tasks).map((t,i)=>{const date=t.date||t.due||'';return {id:key(p.id,t.id||i),patientId:p.id,cycleId:t.cycleId||'',filters:{period:periods(date),state:t.status||''},cells:[client(p),text(t.cycleId?cycleLabel(p,t.cycleId):'未关联周期'),text(t.planId),text(t.name),text(timeLabel(date)),text(date),text(t.time),text(t.status),text(t.submittedAt||t.completedAt),text(t.result||t.feedback||t.reason),missing(),link('本人执行记录',href(p,'framework/execution'))]};}));
 return (showTitle?title('客户执行跟进'):'')+businessTable('患者方案事项与实际提交',['客户／编号','所属管理周期','关联个人方案','执行事项','时间范围','安排日期','安排时间','任务状态','实际提交时间','已有结果／反馈',column('方案每日要求关联','daily_link'),'操作'],records,'pc-patient-execution','暂无已有执行项；未生成患者提交记录',[timeFilter,filter('state','任务状态',records.map(r=>r.filters.state))]);
}
export function followupRecordTable(patients){
 const records=patients.flatMap(p=>[...rows(p.followups).map(v=>({v,kind:'健管师随访'})),...rows(p.directionFollowups).map(v=>({v,kind:'方向随访'}))].map(({v,kind},i)=>({id:key(p.id,kind,v.id||i),patientId:p.id,cycleId:v.cycleId||'',filters:{period:periods(v.date)},cells:[client(p),text(v.cycleId?cycleLabel(p,v.cycleId):'未关联周期'),text(timeLabel(v.date)),text(v.date),text(v.direction||kind),text(v.text||v.conclusion||v.execution),text(v.minutes),text(v.author),text(v.next),text(v.status),link('本人历史','#followups/history/'+encodeURIComponent(p.id))]})));
 return businessTable('实际联系与随访记录',['客户／编号','所属管理周期','时间范围','实际联系日期','记录类型／方向','原联系内容与约定','联系分钟','记录人','下次联系日期','原记录状态','操作'],records,'pc-followup-records','暂无已有联系记录；待办未当作已联系',[timeFilter]);
}
function followupsPage(patients,db){
 const records=followupTaskRows(patients,db,TODAY).map(({q,p,status,record})=>({id:key(p.id,'plan',q.id),patientId:p.id,cycleId:q.cycleId||'',filters:{kind:'plan',period:periods(q.due),state:status},cells:[text('主动随访计划'),client(p),text(q.cycleId?cycleLabel(p,q.cycleId):'未关联周期'),text(q.title||q.kind),text(q.direction),text(q.due),text(record?.date),text(q.owner),badge(status),text(record?.text||record?.conclusion||q.feedback),link('打开随访','#followups/task/'+encodeURIComponent(q.id))]}));
 for(const p of patients)for(const [i,v]of [...rows(p.followups),...rows(p.directionFollowups)].entries())records.push({id:key(p.id,'contact',v.id||i),patientId:p.id,cycleId:v.cycleId||'',filters:{kind:'contact',period:periods(v.date),state:v.status||''},cells:[text('实际联系记录'),client(p),text(v.cycleId?cycleLabel(p,v.cycleId):'未关联周期'),text(v.direction||'健管师随访'),text(v.direction),'—',text(v.date),text(v.author),text(v.status),text(v.text||v.conclusion||v.execution),link('本人历史','#followups/history/'+encodeURIComponent(p.id))]});
 return title('健管师跟踪随访')+businessTable('随访与实际联系',['记录类型','客户／编号','所属管理周期','随访事项','管理方向','计划联系日期','实际记录日期','负责人／记录人','状态','联系内容与约定','操作'],records,'pc-followup-unified','暂无已有随访记录',[{key:'kind',label:'记录类型',options:[['','全部'],['plan','主动随访计划'],['contact','实际联系记录']]},timeFilter,filter('state','状态',records.map(r=>r.filters.state))]);
}

const needsReport=r=>['待核对','待审核','待处理','需补充'].includes(r.status)||r.needsAttention===true;
export function reportAttentionRows(patients,db){
 const by=new Map(patients.map(p=>[p.id,p]));
 const reminders=rows(db.queue).filter(q=>by.has(q.patientId)&&openSupportItem(q)&&q.kind==='资料核对').map(q=>({p:by.get(q.patientId),id:key(q.patientId,'queue',q.id),item:q.title,date:q.due,source:q.kind,status:q.status,owner:q.owner,url:href(by.get(q.patientId),'details')}));
 for(const p of patients)for(const r of rows(p.reports).filter(needsReport))reminders.push({p,id:key(p.id,'report',r.id),item:r.name,date:r.date,source:r.source,status:r.status,report:r});
 return reminders;
}
function reportPage(patients,db){
 const records=reportAttentionRows(patients,db).map(r=>({id:r.id,patientId:r.p.id,cells:['<span class="pc-attention" aria-label="需要处理或注意">！</span>',client(r.p),text(r.item),text(r.date),text(r.source),text(r.status),text(r.owner),r.report?'<button type="button" class="text-button" data-act="pc-client-original" data-pid="'+e(r.p.id)+'" data-id="'+e(r.report.id)+'">查看原件</button>':link('处理资料',r.url)]}));
 return title('报告资料处理')+businessTable('需处理／注意的资料提醒',['提醒','客户／编号','待处理事项','已有日期','来源','已有处理状态','负责人','操作'],records,'pc-report-attention','暂无需要处理或注意的报告资料');
}
function uploadedReports(patients,context){
 const items=patients.flatMap(patient=>uploadedReportItems(patient,context?.reportRecordsForPatient?.(patient)))
  .sort((a,b)=>String(b.uploadedAt).localeCompare(String(a.uploadedAt)));
 const hasKeywords=items.some(row=>row.keywords),hasUploader=items.some(row=>row.uploadedBy);
 const formatTime=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
 const records=items.map(({p,r,name:reportName,category,institution,reportDate,uploadedAt,uploadedBy,keywords})=>{
  const time=Date.parse(uploadedAt);
  return {id:key(p.id,r.id),patientId:p.id,filters:{category,keyword:[name(p),pcDisplayNumber(p.id),reportName,keywords]},cells:[
   client(p),text(pcDisplayNumber(p.id)),text(reportName),text(category),text(institution),text(reportDate),
   text(Number.isFinite(time)?formatTime.format(time):''),...(hasKeywords?[text(keywords)]:[]),...(hasUploader?[text(uploadedBy)]:[]),
   uploadedReportOriginalButton(p,r)||'—',
  ]};
 });
 return title('客户上传报告')+businessTable('客户上传报告',
  ['客户姓名','客户编号','报告名称','报告类别','检测机构','报告日期','上传时间',...(hasKeywords?['关键词']:[]),...(hasUploader?['上传人']:[]),'操作'],records,
  'pc-customer-uploads','暂无上传报告',[{key:'keyword',label:'关键词',type:'search'},filter('category','报告类别',UPLOADED_REPORT_TYPES)]);
}
const intakeRoute='#care/intake/baseline';
const intakeDetail=(view,patient,extra={})=>intakeRoute+'?'+new URLSearchParams({view,customerId:patient.id,...extra});
const detailTab=(label,url)=>'<a class="text-button" href="'+e(url)+'">'+e(label)+'</a>';
const intakeTitle=(label,actions='')=>'<div class="pc-title"><h1>'+e(label)+'</h1><div class="inline-actions">'+actions+'<button class="btn secondary" type="button" data-close-plan-intake-detail>关闭</button></div></div>';

function customerDetectionReports(patient,query){
 const uploads=uploadedReportItems(patient).map(({r,name:reportName,reportDate,uploadedAt})=>({
  ...r,name:reportName,date:reportDate,uploadedAt,source:'客户上传',kind:'upload',
 }));
 const detected=integrationReportRows([patient]).filter(report=>report.kind==='robot'||report.kind==='tongue');
 const reports=[...uploads,...detected].sort((a,b)=>String(b.date||b.uploadedAt||'').localeCompare(String(a.date||a.uploadedAt||'')));
 const categories={robot:'机器人检测',tongue:'体质检测',upload:'客户上传报告'};
 const reportList=intakeDetail('reports',patient);
 if(query.has('reportId')){
  const report=reports.find(row=>row.id===query.get('reportId')&&row.kind===query.get('reportKind'));
  return intakeTitle(name(patient)+' · 检测报告','<a class="btn secondary" href="'+e(reportList)+'">返回报告列表</a>')+
   '<section class="card">'+(report?reportDocumentHtml({...report,customerName:name(patient)}):empty('未找到可查看的检测报告'))+'</section>';
 }
 const records=reports.map(r=>{
  const category=categories[r.kind];
  const action=r.kind==='upload'?uploadedReportOriginalButton(patient,r)||'—':link('查看报告',intakeDetail('reports',patient,{reportKind:r.kind,reportId:r.id}));
  return {id:key(patient.id,r.kind,r.id),filters:{category},cells:[text(r.name),text(category),text(r.date),text(r.source),action]};
 });
 return intakeTitle(name(patient)+' · 检测报告')+businessTable('检测与上传报告',['报告名称','报告类别','报告日期','来源','操作'],records,
  'pc-intake-customer-reports','该客户暂无检测与上传报告',[filter('category','报告类别',records.map(row=>row.filters.category))],
  {customerScoped:true,sequence:false,statusFilter:false,minWidth:700});
}

function intakeBaselines(route,patients,db){
 const query=new URLSearchParams(route.split('?')[1]),view=query.get('view');
 if(view==='baseline'||view==='reports'){
  const patient=patients.find(p=>p.id===query.get('customerId'));
  if(!patient)return intakeTitle(view==='baseline'?'基线详情':'检测报告')+'<section class="card">'+empty('未找到可查看的客户')+'</section>';
  if(view==='reports')return customerDetectionReports(patient,query);
  const record=planBaselineRows([patient],db).find(r=>r.rowId===query.get('rowId'));
  return intakeTitle(name(patient)+' · 基线详情')+'<section class="card pcb-baseline"><div class="pcb-heading"><h2>个人基线</h2></div>'+
   (record?renderPcPlanBaselineContent(patient,record.snapshot):empty('未找到可查看的基线档案'))+'</section>';
 }
 const records=planBaselineRows(patients,db).map(r=>({id:r.rowId,cells:[
  text(name(r.patient)),text(r.gender),text(r.age),text(r.owner),text(r.disease),
  text(r.confirmedAt?.replace('T',' ').replace(/Z$/,'').slice(0,16)),r.planId?'<span>'+e(r.planId)+'</span>':'—',text(r.planName),
  '<div class="inline-actions">'+detailTab('基线详情',intakeDetail('baseline',r.patient,{rowId:r.rowId}))+' '+
   detailTab('检测报告',intakeDetail('reports',r.patient))+'</div>',
 ]}));
 return title('建档与基线')+businessTable('客户基线列表',
  ['客户姓名','性别','年龄','跟进人','病种分类','基线确定时间','基线绑定方案编号','方案名称','操作'],
  records,'pc-intake-baselines','暂无客户基线记录',[],{sequence:false,statusFilter:false,minWidth:1100});
}
function contacts(patients){
 const records=patients.flatMap(p=>rows(p.serviceMessages).map((m,i)=>({id:key(p.id,m.id||i),patientId:p.id,cells:[client(p),text(m.text),typeof m.accepted==='boolean'?text(m.accepted?'已答应':'未答应'):unknown('待核'),filled(m.acceptedBy)?text(m.acceptedBy):m.accepted===false?'—':unknown('待核')]})));
 return title('真人联系请求')+businessTable('真人联系请求',['客户姓名','请求什么事',column('是否答应','request_unknown',true),'答应者'],records,'pc-contact-requests','暂无已有真人联系请求；答应状态流转待核');
}
function work(patients,db){
 const by=new Map(patients.map(p=>[p.id,p]));
 const records=rows(db.queue).filter(q=>by.has(q.patientId)&&q.kind!=='医生交接'&&openSupportItem(q)&&q.due&&q.due<=TODAY).map(q=>({id:key(q.patientId,q.id),patientId:q.patientId,filters:{kind:q.kind},cells:[text(q.kind),client(by.get(q.patientId)),text(q.title),text(q.due),text(q.owner),text(q.status),link('处理事项',q.kind==='资料核对'?'#reports':['随访','病种随访'].includes(q.kind)?'#followups/task/'+encodeURIComponent(q.id):href(by.get(q.patientId)))]}));
 for(const p of patients)for(const m of rows(p.serviceMessages).filter(openSupportItem))records.push({id:key(p.id,'request',m.id||m.date),patientId:p.id,filters:{kind:'真人联系请求'},cells:[text('真人联系请求'),client(p),text(m.text),text(m.date),text(p.manager),text(m.status),link('查看请求','#work/contacts')]});
 return title('工作概览')+businessTable('本人需处理的待办消息',['事项类型','客户／编号','待处理消息','计划／记录日期','负责人','已有状态','操作'],records,'pc-work-messages','暂无需要本人处理的待办消息',[filter('kind','事项类型',records.map(r=>r.filters.kind))]);
}
function customerRights(patients,db){
 const records=patients.flatMap(p=>customerCommerce(db,p.id).entitlements.map(r=>({id:key(p.id,r.reference),patientId:p.id,filters:{source:r.sourceKind,state:r.status||''},cells:[client(p),text(r.reference),text(r.name),text(r.source||r.sourceKind),text(r.orderId),text(r.total),text(r.used),text(r.remaining),text(r.validFrom),text(r.validUntil),text(r.status),missing(),missing(),entitlementButton(r)+' '+link('本人权益',href(p,'orders'))]})));
 return title('客户权益列表')+businessTable('已有非医疗收费权益',['客户／编号','权益编号','服务项目','已有来源','订单编号','总次数','已用次数','剩余次数','有效期开始','有效期结束','权益状态',column('逐次使用时间','rights_time'),column('中奖权益归属','prize_rights'),'操作'],records,'pc-customer-rights','暂无已关联的非医疗收费权益',[filter('source','权益来源',records.map(r=>r.filters.source)),filter('state','权益状态',records.map(r=>r.filters.state))]);
}
const operationPages={
 'operations/content':['内容管理',['内容编号','名称','内容类型','福利／教育栏目','内容版本','发布状态','更新人','更新时间',column('内容配置','benefit_config'),column('阅读观看与收藏','reading_admin')],'暂无已接入的福利／教育内容配置'],
 'operations/education-push':['教育内容推送',['推送编号','客户／编号','内容编号／名称','方案／周期','内容版本','推送时间','已有状态','来源',column('推送与历史','push_config')],'暂无已关联的本人教育推送记录'],
 'operations/signins':['签到记录',['签到编号','客户／编号','签到日期','签到时间','签到来源','积分变动编号',column('签到历史查询','sign_admin')],'暂无已保存的签到记录'],
 'operations/points':['积分变动记录',['流水编号','客户／编号','变动时间','获得／消耗','变动积分','活动来源','关联记录编号','原记录状态',column('积分流水查询','points_admin')],'暂无已保存的积分变动流水'],
 'operations/point-rules':['积分规则',['规则编号','规则名称','活动名称','已有条件','奖励／消耗','积分数量','生效时间','规则版本','状态',column('奖励消耗配置','reward_rules')],'暂无已保存的积分规则配置'],
 'operations/redemption':['积分换购记录',['换购记录编号','客户／编号','换购时间','商品／规格','数量','消耗积分','关联流水编号','兑换状态','领取／交付记录',column('换购归属','redeem_owner')],'暂无已关联的实际积分换购记录'],
 'operations/redemption-config':['积分换购配置',['配置编号','已有商品／规格','换购数量','所需积分','有效期开始','有效期结束','已有状态','更新人','更新时间',column('已有项目配置','redeem_owner')],'暂无已保存的换购项目配置'],
 'operations/lottery':['抽奖配置',['配置编号','配置名称','消耗积分','次数条件','奖项','关联商城券／权益','已有数量','有效期','版本','状态',column('抽奖配置','lottery_config')],'暂无已保存的抽奖配置'],
 'operations/lottery-records':['抽奖记录',['记录编号','客户／编号','抽奖时间','抽奖配置／版本','消耗积分','逐次结果','奖项','券／权益编号','累计次数',column('累计与逐次结果','lottery_admin'),column('中奖权益归属','prize_rights')],'暂无已保存的逐次抽奖记录']
};
function operations(path){const [caption,headers,empty]=operationPages[path];return title(caption)+businessTable(caption,headers,[],path.replaceAll('/','-'),empty,[timeFilter]);}
function customerPoints(){return title('客户积分列表')+businessTable('客户积分汇总',['客户／编号','账户标识','积分余额','累计获得','累计消耗','最后变动时间',column('本人汇总与流水','points_admin'),'操作'],[],'pc-customer-points','暂无已关联的客户积分账户；患者页面内存积分未作为账户记录');}
function coupons(db){
 const shop=db.pcCommerce||{};
 const records=rows(shop.vouchers).filter(r=>{const order=rows(shop.orders).find(o=>o.id===r.orderId);return !isMedicalEntitlement(r)&&!isMedicalEntitlement(rows(shop.products).find(p=>p.id===r.productId))&&!isMedicalEntitlement(order)&&!rows(order?.items).some(isMedicalEntitlement);}).map(r=>({id:r.id,patientId:r.customerId||'',cells:[text(r.id),text(r.code),text(r.customerId),text(r.productName),text(r.quantity),text(r.validFrom),text(r.validUntil),text(r.orderId),text(r.status),missing()]}));
 return title('权益券管理')+businessTable('已有非医疗权益券',['券编号','券码','客户编号','商品／服务','已有次数','有效期开始','有效期结束','关联订单','已有状态',column('券配置与领用','coupon-configuration')],records,'pc-coupons','暂无已有非医疗权益券；券配置待实现');
}
export function renderPcBusinessList(route,patients,db,context){
 const path=route.split('?')[0];
 if(path==='clients/plan-candidates'||path.startsWith('clients/plan-candidates/'))return renderClientPlanCandidates(route,patients,businessTable);
 if(path==='report-monitoring/uploads')return uploadedReports(patients,context);
 if(path==='care/intake/baseline')return intakeBaselines(route,patients,db);
 if(path==='archive-config/execution-rules')return title('方案执行机制');
 if(path==='work/today')return title('今日工作')+'<section class="card">'+empty('待开发')+'</section>';
 const stage=PC_ENROLLMENT_STAGES.find(([route])=>route===path);
 if(stage&&path!=='care/plan')return title(stage[1])+'<section class="card">'+empty('待开发')+'</section>';
 if(path==='work')return work(patients,db);
 if(path==='work/contacts')return contacts(patients);
 if(path==='reports')return reportPage(patients,db);
 if(path==='customer-points')return customerPoints();
 if(path==='customer-rights')return customerRights(patients,db);
 if(operationPages[path])return operations(path);
 if(path==='commerce/coupons')return coupons(db);
 if(path==='care'||path==='care/plan')return planTable(patients);
 if(path.startsWith('care/record/'))return planRecord(route,patients);
 if(path==='assessments')return assessmentTable(patients);
 if(path.startsWith('assessments/record/'))return assessmentRecord(route,patients);
 if(path==='execution/patients')return executionTable(patients);
 if(/^followups(?:\/(?:today|week|month))?$/.test(path))return followupsPage(patients,db);
 return null;
}
