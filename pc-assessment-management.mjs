import {readExperience,clientReports,PATIENT_CASE_ID} from './service-experience-data.mjs';
import {readCompletion} from './service-completion-data.mjs';
import {integrationReportRows,reportDocumentHtml} from './report-integration-data.mjs';
import {showcaseHealthReportHistory} from './patient-paper-report-showcase.mjs';
import {actorFor,badge,closeModal,e,modal,professionalIdentity,toast} from './ui.mjs?v=20261028c';
import {authorizedPatients,roleActive} from './workflows.mjs?v=20261028c';
import {businessTable,existingAssessmentRows,existingPatientCycles} from './pc-business-list-pages.mjs';
import {pcDisplayCycle,pcDisplayNumber} from './pc-display-labels.mjs';
import {clientEnrollmentInfo,PC_PLAN_ENROLLMENT_FILTER,pcPlanEnrollmentState,pcPlanEnrollmentValues} from './pc-client-enrollment.mjs';
import {clientPlanMockState} from './pc-client-plan-mocks.mjs';
import {clientPlanPreviewName,readApprovedClientPlanTargets} from './pc-client-plan-prototype.mjs';
import {packagesFor,planReviewFor} from './plan-service-packages.mjs';
import {clientArchiveForms,clientArchiveTemplates,getClientArchiveValue} from './pc-indicator-fields.mjs';
import {healthFieldDefinition,healthFieldHtmlAttributes} from './health-field-contract.mjs';
import {PC_ASSESSMENT_REPORT_TITLE,assessmentScoreValue,renderPcAssessmentBodyField,renderPcAssessmentReport} from './pc-assessment-report.mjs';
import {newestPcAssessmentPair,renderPcAssessmentComparison} from './pc-assessment-comparison.mjs';
import {isPatientAssessmentVisible} from './mobile-assessment-report.mjs';
import {action as saveBusinessAction,load,save} from './store.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs';
import {careExecutionProgress} from './patient-care-progress-image.mjs?v=20261201-execution-rating2';
import {addPlanDays} from './pc-client-execution-plan-model.mjs';
import {readExecutionEvaluation} from './plan-execution-evaluation.mjs';
import {pcEnrollmentSourceRoute} from './pc-enrollment-pages.mjs';

const pages={
 'assessments':{kind:'initial',title:'首次评估',headers:['客户姓名','最近提交时间','资料核对状态','管理方向','负责健管师','评估日期','报告状态','交付状态','操作']},
 'assessments/stage':{kind:'stage',title:'阶段性评估',headers:['客户姓名','第几次入组／管理周期','个人方案','已购服务包及项目','评估节点','评估期间','计划评估日','负责健管师','评估日期','报告状态','交付状态','操作']},
 'assessments/end':{kind:'end',title:'期末评估',headers:['客户姓名','管理周期','计划结束日','计划评估日','负责健管师','评估日期','报告状态','交付状态','操作']}
};
const rows=value=>Array.isArray(value)?value:[];
const filled=value=>value!==undefined&&value!==null&&value!=='';
const str=value=>Array.isArray(value)?value.map(str).filter(Boolean).join('、'):typeof value==='object'&&value!==null?String(value.label||value.name||value.text||''):String(value??'');
const text=value=>e(str(value));
const show=value=>text(value)||'—';
const date=value=>str(value).slice(0,10);
const displayTime=value=>str(value).replace('T',' ');
const period=(start,end)=>[start,end].filter(Boolean).join(' 至 ');
const same=(a,b)=>filled(a)&&filled(b)&&String(a)===String(b);
const clientRoute=(p,section)=>'client/'+encodeURIComponent(p.id)+'/'+section;
const own=(p,record)=>!record?.patientId||same(record.patientId,p.id);
const link=(label,route,allow)=>route&&allow(route)?'<a class="text-button" href="#'+e(route)+'">'+text(label)+'</a>':text(label);
const sub=(value)=>value?'<small class="block-muted">'+text(value)+'</small>':'';
const approved=new Set(['已审核','已确认','审核通过']);
const admitted=new Set(['管理中','待确认出组','已出组','已结束','已终止']);
const pendingReview=item=>item.reportStatus==='待审核';
const CLIENT_SELF_REPORT_TITLE='客户自测报告';
const exitRoute='care/exit/handling';
const executionEvaluationRoute='execution/evaluation';
const isReportHubNav=navigation=>navigation==='reports'||navigation==='intake';
const exitHealthOutcomes=['改善','稳定','变差','无法判断'];
const browserPlanCustomer=patient=>patient.id.startsWith('browser-client-')&&patient.browserIntake;
export const ASSESSMENT_ADVICE_OPTIONS=['建议出组','建议延期','建议终止','建议暂停'];
export const ASSESSMENT_ADVICE_KEY='huasuo-pc-assessment-advice-v1';
const adviceKey=item=>JSON.stringify([item.p?.id||item.patientId,item.cycle?.id||item.cycleId||'',item.id]);
function adviceRecords(storage=globalThis.localStorage){try{return JSON.parse(storage?.getItem(ASSESSMENT_ADVICE_KEY)||'{}')||{};}catch{return {};}}
export function readAssessmentAdvice(item,storage=globalThis.localStorage){
 const value=adviceRecords(storage)[adviceKey(item)]?.value||item.row?.assessmentAdvice||item.assessmentAdvice;
 return ASSESSMENT_ADVICE_OPTIONS.includes(value)?value:'';
}
export function saveAssessmentAdvice(item,value,actor,{storage=globalThis.localStorage,now=new Date()}={}){
 const patientId=item.p?.id||item.patientId;
 if(!patientId||!item.id||item.kind==='initial'||!actor||!ASSESSMENT_ADVICE_OPTIONS.includes(value))throw Error('请选择有效的评估建议');
 const records=adviceRecords(storage);
 records[adviceKey(item)]={patientId,cycleId:item.cycle?.id||item.cycleId||'',reportId:item.id,value,actor,updatedAt:now.toISOString()};
 storage.setItem(ASSESSMENT_ADVICE_KEY,JSON.stringify(records));
 return records[adviceKey(item)];
}
function adviceSelect(item){
 const value=readAssessmentAdvice(item);
 return '<select aria-label="评估建议" data-assessment-advice="'+e(adviceKey(item))+'"><option value=""'+(!value?' selected':'')+'>请选择评估建议</option>'+ASSESSMENT_ADVICE_OPTIONS.map(option=>'<option value="'+option+'"'+(option===value?' selected':'')+'>'+option+'</option>').join('')+'</select>';
}
function cycleExitAdvice(item){
 const records=adviceRecords();
 const candidates=[...assessedRows([item.p],'stage'),...assessedRows([item.p],'end'),...extraReportRows([item.p],'stage')]
  .filter(row=>same(row.cycle?.id||row.cycleId,item.cycle.id)&&(!row.row?.planId||!item.cycle.planId||same(row.row.planId,item.cycle.planId)))
  .map(row=>({value:readAssessmentAdvice(row),at:records[adviceKey(row)]?.updatedAt||row.row?.generatedAt||row.date||''}))
  .filter(row=>row.value).sort((a,b)=>str(b.at).localeCompare(str(a.at)));
 return candidates[0]?.value||'';
}

function enrollmentNumber(p,entry){
 if(!entry?.cycle?.id)return '';
 if(entry.current){const current=clientEnrollmentInfo(p);return current.state!=='pending'&&current.count?current.count:'';}
 const history=existingPatientCycles(p).filter(item=>item.cycle.start&&admitted.has(item.cycle.state))
  .sort((a,b)=>a.cycle.start.localeCompare(b.cycle.start));
 const index=history.findIndex(item=>same(item.cycle.id,entry.cycle.id));
 if(index<0||history.some((item,i)=>i!==index&&item.cycle.start===entry.cycle.start))return '';
 if(clientEnrollmentInfo(p).count>history.length)return '';
 return index+1;
}

function reportsForInitial(p,source){
 const ids=new Set(rows(source?.reportIds).concat(source?.reportId||[]));
 const reports=rows(p.reports).filter(report=>own(p,report));
 if(!source)return reports.filter(report=>!report.cycleId);
 return reports.filter(report=>ids.has(report.id)||(!report.cycleId||same(report.cycleId,source.cycleId))&&date(report.date)===date(source.date)&&!!date(source.date));
}

function assessedRows(patients,kind,{readReview=true}={}){
 if(kind==='initial')return patients.flatMap(p=>{
  const initial=rows(p.initialAssessments).filter(item=>own(p,item)).slice().sort((a,b)=>str(b.submittedAt||b.date).localeCompare(str(a.submittedAt||a.date)))[0];
  const materials=reportsForInitial(p,initial);
  if(!initial&&(admitted.has(p.cycle?.state)||!materials.length))return [];
  const entry=initial?.cycleId?existingPatientCycles(p).find(item=>same(item.cycle.id,initial.cycleId)):null;
  return [assessment(p,entry,initial,kind,{materials,readReview})];
 });
 return patients.flatMap(p=>{
  const records=existingAssessmentRows([p]);
  return existingPatientCycles(p).flatMap(entry=>{
   const existing=records.find(item=>same(item.cycle.id,entry.cycle.id))?.records||[];
   const cycle=entry.cycle,ownStage=entry.current?p.assessment:entry.history?.assessment;
   if(kind==='end'){
    const completed=existing.find(item=>item.stage==='出组评估')?.row;
    const review=p.id==='mobile-diabetes-preview'&&entry.current&&cycle.id==='C-MOBILE-DIABETES-20261001'?planReviewFor(p.id):null;
    // Keep one pending period-end form available in the existing shared prototype case.
    const prototypeDate=review&&same(review.planVersion,cycle.version)&&same(review.planEnd,cycle.end)?review.planEnd:'';
    const scheduled=cycle.endAssessmentDate||cycle.plannedEndAssessment?.date||prototypeDate||(admitted.has(cycle.state)?cycle.end:'');
    return completed||scheduled?[assessment(p,entry,completed,kind,{plannedDate:scheduled})]:[];
   }
   const stages=existing.filter(item=>['阶段综合评估','方向阶段评估'].includes(item.stage)).map(item=>item.row);
   const matchesCycle=ownStage?.cycleId?same(ownStage.cycleId,cycle.id):date(ownStage?.date)&&date(cycle.start)&&date(ownStage.date)>=date(cycle.start);
   if(ownStage&&own(p,ownStage)&&matchesCycle&&!stages.includes(ownStage))stages.push(ownStage);
   if(stages.length)return stages.map(source=>{
    const published=existing.find(item=>item.stage==='对客评估'&&(same(item.row.assessmentId,source.id)||same(item.row.date,source.date)&&same(item.row.content,source.content||source.reason)))?.row;
    return assessment(p,entry,source,kind,{published});
   });
   const approvedPlan=clientPlanMockState(p).planStatus==='已审核'||browserPlanCustomer(p)&&cycle.planId&&cycle.enrollmentBaseline;
   if(entry.current&&cycle.review&&admitted.has(cycle.state)&&approvedPlan)return [assessment(p,entry,null,kind,{plannedDate:cycle.review})];
   return [];
  });
 });
}

function assessment(p,entry,source,kind,{materials=[],plannedDate='',published,readReview=true}={}){
 const cycle=entry?.cycle||{},row=source||{},version=published?.version??row.confirmedVersion??row.version??'';
 const self=row.assessmentType==='self';
 const baseReportStatus=self?row.status:published||approved.has(row.confirmationStatus||row.status)?'已审核':source?'待审核':'待生成';
 const dateList=materials.map(item=>item.submittedAt||item.createdAt||'').concat(row.submittedAt||[]).filter(Boolean).sort();
 const direction=row.direction||cycle.directions?.join('、')||(entry&&!entry.current?'':p.focus)||'';
 const node=kind==='stage'?row.nodeName||row.stageName||row.direction||'阶段复评':'';
 const id=JSON.stringify([p.id,cycle.id||'',kind,row.nodeId||row.id||row.assessmentCode||[row.date||plannedDate,node]]);
 const reportStatus=baseReportStatus;
 const delivery=self||baseReportStatus==='已审核'?({'已送达':'已推送','已交付':'已推送','已发送':'已推送','推送失败':'推送失败','已推送':'已推送','待推送':'待推送'})[row.deliveryResult||row.deliveryStatus]||'':'';
 return {id,p,entry,cycle,row,kind,direction,node,source,published,materials,reportStatus,delivery,version,
  confirmedBy:published?.author||row.confirmedBy,confirmedAt:published?.date||row.confirmedAt,
  recordId:row.assessmentCode||row.id||'',firstSubmission:dateList[0]||'',lastSubmission:dateList.at(-1)||'',
  plannedDate:row.plannedDate||row.planDate||plannedDate,date:row.date||row.assessedOn||'',
  period:row.period||period(row.start||row.periodStart,row.end||row.periodEnd),
  manager:row.manager||cycle.owner||(entry&&!entry.current?'':p.manager)||'',
  enrollment:kind==='initial'?'':enrollmentNumber(p,entry)};
}

function clientSelfAssessmentRow(patient,row=patient.clientSelfAssessment){
 return row?.assessmentType==='self'&&row.status==='已生成'&&same(row.patientId,patient.id)?assessment(patient,null,row,'initial'):null;
}
function clientSelfAssessmentRows(patient){
 const reports=[patient.clientSelfAssessment,...rows(patient.clientSelfAssessmentHistory)];
 if(patient.id==='mobile-diabetes-preview'&&patient.clientSelfAssessment)reports.push(...showcaseHealthReportHistory(patient.clientSelfAssessment).map(edition=>({...patient.clientSelfAssessment,...edition,healthScore:{value:edition.score},paperReport:edition})));
 const seen=new Set();
 return reports.map(row=>clientSelfAssessmentRow(patient,row)).filter(item=>{
  if(!item||seen.has(item.id))return false;
  seen.add(item.id);
  return true;
 });
}

function planFor(item){
 const {p,entry,cycle,row}=item;
 const current=entry?.current===true;
 const planId=row.planId||cycle.planId||'',version=row.planVersion??cycle.planVersion??cycle.version??'';
 const recordedName=row.planName||row.planTitle;
 const matchesCurrent=current&&(!row.planId||same(row.planId,cycle.planId))&&(!filled(row.planVersion)||same(row.planVersion,cycle.planVersion??cycle.version));
 const previewName=matchesCurrent?clientPlanPreviewName(p):'';
 const canLink=matchesCurrent&&(!recordedName||same(recordedName,previewName)||same(recordedName,cycle.planName||cycle.template));
 const name=recordedName||(matchesCurrent&&previewName)||(!row.planId||same(row.planId,cycle.planId)?cycle.planName||cycle.template:'');
 const review=canLink?planReviewFor(p.id):null;
 // The existing case review refers to paid package items by entitlement ID.
 const useCase=review&&same(review.customerId,p.id)&&same(review.planVersion,version)&&same(review.planEnd,cycle.end)&&(!planId||same(planId,review.planId));
 const packageId=row.servicePackageId||cycle.servicePackageId;
 const pack=packagesFor(p.id).find(item=>item.paymentStatus==='已付款'&&(packageId?same(item.id,packageId):useCase&&same(item.caseId,review.caseId)&&item.items.some(service=>review.schedule.some(record=>same(record.entitlementId,service.id)))));
 const nodes={execution:row.executionItemId,followups:row.followupItemId};
 const scoped=section=>{
  if(!canLink||!cycle.id)return '';
  const params=new URLSearchParams({assessmentCycle:cycle.id});
  if(planId)params.set('assessmentPlan',planId);
  if(filled(version))params.set('assessmentVersion',version);
  if(nodes[section])params.set('item',nodes[section]);
  return clientRoute(p,'framework/'+section)+'?'+params;
 };
 return {name,version,pack,preview:canLink&&previewName?clientRoute(p,'plan/preview'):'',execution:scoped('execution'),followups:scoped('followups')};
}

const reportButton=(item,label='查看报告',action='preview',className='text-button')=>'<button type="button" class="'+className+'" data-assessment-action="'+action+'" data-assessment-key="'+e(item.id)+'">'+e(label)+'</button>';
const initialApprovalButton=item=>reportButton(item,'审核通过','approve','btn primary');
const comparisonButton=item=>eligibleComparisonRecord(item)?reportButton(item,'对比报告','comparison'):'';
const status=(value)=>value?badge(value,approved.has(value)||value==='已生成'||value==='已推送'?'green':value==='推送失败'?'red':'orange'):'—';
function planCell(plan,allow){return (link(plan.name,plan.preview,allow)||'—')+sub(filled(plan.version)?'版本 '+plan.version:'');}
function packageCell(item,plan,allow){
 if(!plan.pack)return '—';
 const route=clientRoute(item.p,'orders');
 return link(plan.pack.name,route,allow)+sub(plan.pack.items.map(service=>service.name).filter(Boolean).join('、'));
}
const recordLinks=(plan,allow)=>[plan.execution&&allow(plan.execution)?link('查看执行',plan.execution,allow):'',plan.followups&&allow(plan.followups)?link('查看随访',plan.followups,allow):''].filter(Boolean).join(' ');

function listRow(item,allow){
 const {p,kind,cycle,recordId,reportStatus,delivery}=item,plan=kind==='stage'?planFor(item):null;
 const client=show(p.name)+`<span hidden>${text(recordId)} ${text(pcDisplayNumber(recordId))}</span>`;
 const cycleLabel=cycle.name||pcDisplayCycle(cycle),materials=item.materials.map(report=>report.status).filter(Boolean);
 const ops='<div class="inline-actions">'+reportButton(item,'详情','details')+comparisonButton(item)+(pendingReview(item)?' '+reportButton(item,'待审核','review','btn primary pc-assessment-row-primary'):'')+(plan?' '+recordLinks(plan,allow):'')+'</div>';
 const common=[show(item.manager),show(item.date),status(reportStatus),status(delivery),ops];
 const cells=kind==='initial'?[client,show(displayTime(item.lastSubmission)),show([...new Set(materials)]),show(item.direction),...common]:kind==='stage'?
  [client,(item.enrollment?'第'+item.enrollment+'次入组':'—')+sub(cycleLabel+(cycle.id?' · '+pcDisplayNumber(cycle.id):'')),planCell(plan,allow),packageCell(item,plan,allow),show(item.node),show(item.period),show(item.plannedDate),...common]:
  [client,show(cycleLabel),show(cycle.end),show(item.plannedDate),...common];
 return {id:item.id,patientId:p.id,cells,filters:{cycle:cycle.id||'',node:item.node,submission:date(item.lastSubmission),planned:item.plannedDate,end:cycle.end||'',manager:item.manager,reportStatus,delivery:delivery||'unpublished',pending:delivery==='已推送'?'complete':'pending'}};
}

function listFilters(entries,kind){
 const opts=(key,label)=>({key,label,options:[['','全部'],...[...new Set(entries.map(item=>item.filters[key]).filter(v=>v&&v!=='unpublished'))].map(v=>[v,key==='cycle'?pcDisplayNumber(v):v])]});
 const common=[opts('manager','负责健管师'),opts('reportStatus','报告状态'),opts('delivery','交付状态')];
 if(kind==='initial')return [opts('submission','提交日期'),...common];
 return [opts('cycle','管理周期'),...(kind==='stage'?[opts('node','评估节点'),opts('planned','计划评估日')]:[opts('end','计划结束日')]),...common,{key:'pending',label:'交付范围',options:[['','全部'],['pending','未完成交付'],['complete','已推送']],selected:'pending'}];
}

const field=(label,value)=>'<div class="pc-form-field"><div class="pc-form-label">'+e(label)+'</div><div class="pc-form-content">'+show(value)+'</div></div>';
const section=(title,content)=>'<section class="pc-form-section"><header class="pc-form-section-heading"><h2>'+e(title)+'</h2></header>'+content+'</section>';
const grid=pairs=>'<div class="pc-form-grid">'+pairs.map(([label,value])=>field(label,value)).join('')+'</div>';
function detailTable(title,headers,entries){
 return '<div class="table-wrap"><table class="pc-form-detail" data-ui-detail aria-label="'+e(title)+'"><thead><tr>'+headers.map(label=>'<th scope="col">'+e(label)+'</th>').join('')+'</tr></thead><tbody>'+(entries.length?entries.map(({attrs='',cells})=>'<tr '+attrs+'>'+cells.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headers.length+'" class="empty">暂无记录</td></tr>')+'</tbody></table></div>';
}

const baselineKeys={
 iref_dae7e238015d:['身高'],iref_47e841651565:['体重'],iref_b1e0b9ceffff:['BMI'],iref_cfc14224795e:['腰围'],iref_f80980e561dc:['收缩压'],iref_7b0fcce92fa9:['舒张压'],
 iref_a0ecd40af5f9:['体重'],iref_df9f787350cf:['BMI'],iref_2e6f8afa9240:['腰围'],iref_48415f2999a6:['体脂率'],iref_afefe303d0ce:['肌肉量'],
 iref_d466f741df2f:['空腹血糖'],iref_b19b286fc75f:['餐后2小时血糖','餐后血糖'],iref_0cae72d56f20:['糖化血红蛋白','糖化血红蛋白（HbA1c）']
};
function selectedForms(item){
 if(item.entry&&!item.entry.current)return [];
 const selected=new Set(clientArchiveTemplates(item.p).filter(template=>template.selectionStatus!=='待确认').map(template=>template.id));
 return clientArchiveForms(item.p,['02','11']).filter(form=>selected.has(form.templateId));
}
const observation=(item,v)=>v&&own(item.p,v)&&(!v.cycleId||same(v.cycleId,item.cycle.id))&&filled(v.value)?v:null;
const acceptsUnit=(field,unit)=>!field.unit||/^原.*单位$/.test(field.unit)||field.unit===unit;
function comparisons(item){
 const selected=selectedForms(item),fields=new Map(selected.flatMap(form=>form.fields.map(field=>[field.id,field]))),result=new Map();
 for(const row of rows(item.row.comparisons)){
  const id=row.fieldRefId||row.fieldId,field=fields.get(id)||(!item.entry?.current&&healthFieldDefinition(id));
  if(!field||!['02','11'].includes(field.categoryId)||!own(item.p,row)||row.cycleId&&!same(row.cycleId,item.cycle.id))continue;
  result.set(field.indicatorId,{field,baseline:observation(item,row.baseline),previous:observation(item,row.previous),current:observation(item,row.current),target:observation(item,row.target)});
 }
 const baseline=rows(item.cycle.baseline);
 for(const field of fields.values()){
  if(field.categoryId!=='02'||!baselineKeys[field.id]||result.has(field.indicatorId))continue;
  const value=baseline.find(row=>baselineKeys[field.id].includes(row.key)&&row.verified!==false&&observation(item,row)&&acceptsUnit(field,row.unit));
  if(value)result.set(field.indicatorId,{field,baseline:value});
 }
 if(item.kind!=='initial'&&item.entry?.current){
  const targets=readApprovedClientPlanTargets(item.p,item.row);
  for(const record of result.values()){
   if(record.target)continue;
   const unit=record.baseline?.unit??record.previous?.unit??record.current?.unit;
   const candidates=targets.filter(target=>target.field.indicatorId===record.field.indicatorId&&
    acceptsUnit(record.field,target.unit)&&(unit===undefined||target.unit===unit));
   const exact=candidates.find(target=>target.field.id===record.field.id);
   if(exact||candidates.length===1)record.target=exact||candidates[0];
  }
  for(const target of targets){
   const field=fields.get(target.field.id);
   if(field?.categoryId==='11'&&!result.has(field.indicatorId)&&acceptsUnit(field,target.unit)){
    result.set(field.indicatorId,{field,target});
   }
  }
 }
 return [...result.values()];
}

function comparisonTable(item,inReport=false){
 const end=item.kind==='end',title=end?inReport?'基线与期末变化':'基线与期末对照':inReport?'记录变化':'核心记录对照';
 const measure=value=>value?text(value.value)+sub([value.date,value.source].filter(Boolean).join(' · ')):'—';
 const entries=comparisons(item).map(({field,baseline,previous,current,target})=>{
  const unit=baseline?.unit||previous?.unit||current?.unit||target?.unit||'';
  const comparable=value=>value&&value.unit===unit&&acceptsUnit(field,value.unit)?value:null;
  return {attrs:healthFieldHtmlAttributes(field,'baseline','assessmentReport.comparisons'),cells:[text(field.label),show(unit),measure(comparable(baseline)),...(end?[]:[measure(comparable(previous))]),measure(comparable(current)),measure(comparable(target))]};
 });
 return section(title,detailTable(title,['指标／记录项','单位','建档基线',...(end?[]:['上期记录']),end?'期末记录':'本期记录','方案约定目标'],entries));
}

function initialAssessmentOutput({p,row,review}){
 const content=str(review?.content??(row.content||row.reason));
 const healthScore=row.healthScore;
 return {content,healthScore};
}

function initialReportData(item){
 const indicators=rows(item.row.indicators).concat(comparisons(item).filter(row=>row.baseline).map(({field,baseline})=>({...baseline,fieldRefId:field.id,label:field.label})));
 const allowed=new Set(selectedForms(item).filter(form=>form.categoryId==='02').flatMap(form=>form.fields.map(field=>field.id)));
 return {recordId:item.recordId,cycleId:item.cycle.id,type:'首次评估',date:item.date,direction:item.direction,period:item.period,version:item.version,
  confirmationStatus:item.reportStatus==='已审核'?'已审核':'待审核',confirmedBy:item.confirmedBy,confirmedAt:item.confirmedAt,
  ...initialAssessmentOutput(item),
  indicators:indicators.filter((row,index)=>allowed.has(row.fieldRefId||row.fieldId)&&observation(item,row)&&indicators.findIndex(v=>(v.fieldRefId||v.fieldId)===(row.fieldRefId||row.fieldId))===index)};
}

const reportTitle=item=>item.row.assessmentType==='self'?CLIENT_SELF_REPORT_TITLE:item.kind==='initial'?PC_ASSESSMENT_REPORT_TITLE:item.kind==='stage'?'阶段性健康管理评估报告':'期末健康管理评估报告';
const stageReportContent=item=>str(item.published?.content||item.row.content||item.row.reason||item.row.summary);
function comparisonRecord(item){
 const {p,row,published,kind}=item;
 const self=row.assessmentType==='self',snapshot=published?{...row,...published}:row;
 return {...snapshot,id:item.recordId||item.id,patientId:p.id,cycleId:item.cycle.id||row.cycleId,group:self?'self':kind,
  date:item.date,version:item.version,score:snapshot.score??assessmentScoreValue(snapshot.healthScore),status:item.reportStatus,
  content:self?str(row.content):stageReportContent(item)};
}
function eligibleComparisonRecord(item){
 return item.kind==='initial'&&item.source&&isPatientAssessmentVisible(comparisonRecord(item));
}
function comparisonPair(item,allowedPages){
 if(!eligibleComparisonRecord(item)||!allowedPages.some(page=>page.kind===item.kind))return [];
 const {p,kind}=item,group=comparisonRecord(item).group;
 let source;
 if(group==='self'){
  source=clientSelfAssessmentRows(p);
 }else if(group==='initial'){
  const cycles=existingPatientCycles(p);
  source=rows(p.initialAssessments).filter(row=>own(p,row)&&row.assessmentType!=='self').map(row=>{
   const entry=cycles.find(cycle=>same(cycle.cycle.id,row.cycleId));
   return assessment(p,entry,row,kind,{readReview:false});
  });
 }else{
  source=assessedRows([p],kind,{readReview:false});
 }
 const selected=comparisonRecord(item);
 const records=[...new Map([item,...source].filter(eligibleComparisonRecord).map(row=>{const report=comparisonRecord(row);return [report.id,report];})).values()]
  .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const index=records.findIndex(row=>row.id===selected.id);
 return index>=0?records.slice(index,index+2).reverse():[];
}
function report(item,editable){
 if(item.row.assessmentType==='self'){
  const {p,row}=item;
  const identity=[['姓名',p.name],['客户编号',pcDisplayNumber(p.id)],['评估编号',item.recordId],['评估类型','客户自评'],['评估日期',item.date],['报告版本',item.version],['健康评分',assessmentScoreValue(row.healthScore)],['报告状态',item.reportStatus],['交付状态',item.delivery]];
  return '<article class="pc-form-sheet pc-assessment-report" data-current-wide>'+section('评估信息',grid(identity))+(row.paperReport?.health?section('健康资料',grid(row.paperReport.health))+section('评估报告',grid([['健康评分',row.paperReport.score],['评估说明',row.paperReport.scoreBasis]]))+section('养护方案',grid(row.paperReport.advice||[])):section('评估正文','<div class="pc-assessment-report-body"><div class="pc-assessment-report-text">'+text(row.content)+'</div></div>'))+'</article>';
 }
 if(item.kind==='initial')return renderPcAssessmentReport(item.p,initialReportData(item),editable);
 const {p,row}=item,plan=planFor(item),body=stageReportContent(item);
 const identity=[['姓名',p.name],['性别',getClientArchiveValue(p,'acfld_56dda16ec3a6')],['年龄（岁）',getClientArchiveValue(p,'acfld_f7df74d4626e')],['评估编号',item.recordId],['评估类型',item.kind==='stage'?'阶段性评估':'期末评估'],['报告版本',item.version],['健康评分',assessmentScoreValue(row.healthScore)],['评估日期',item.date],['管理周期',pcDisplayCycle(item.cycle)],['管理方向',item.direction],['评估期间',item.period]];
 if(item.kind==='stage')identity.push(['第几次入组',item.enrollment],['个人方案名称',plan.name],['方案版本',plan.version],['已购服务包',plan.pack?.name]);
 return '<article class="pc-form-sheet pc-assessment-report" data-current-wide>'+section('报告信息与范围',grid(identity))+comparisonTable(item,true)+section('评估正文','<div class="pc-assessment-report-body">'+(editable?'<textarea name="assessment_content" aria-label="评估正文">'+text(body)+'</textarea>':'<div class="pc-assessment-report-text">'+text(body)+'</div>')+'</div>')+section('审核信息',grid([['审核状态',item.reportStatus==='已审核'?'已审核':'待审核'],['审核人',item.published?.author||row.confirmedBy],['审核时间',item.published?.date||row.confirmedAt]]))+'</article>';
}

function details(item,allow,readOnly=false){
 const {p,row,cycle,kind}=item,plan=planFor(item);
 const identity=[['评估编号',item.recordId],['客户编号',pcDisplayNumber(p.id)],['姓名',p.name],['负责健管师',item.manager]];
 let content;
 if(kind==='initial'){
  const output=initialAssessmentOutput(item),score=assessmentScoreValue(output.healthScore);
  identity.push(['首次提交时间',displayTime(item.firstSubmission)],['最近提交时间',displayTime(item.lastSubmission)],['健康评分',filled(score)?score+' 分':'']);
  const basic=clientArchiveForms(p,['01'])[0]?.fields.find(field=>field.label==='已有疾病');
  const goal=selectedForms(item).flatMap(form=>form.fields).find(field=>field.label==='本人最希望改善的内容');
  content=section(item.review?.content?'评估正文':'智能体评估正文','<div class="pc-assessment-report-body">'+renderPcAssessmentBodyField(output.content)+'</div>');
  content+=section('已有健康资料',grid([['管理方向',item.direction],['已有疾病',basic&&getClientArchiveValue(p,basic)],['本人最希望改善的内容',goal&&getClientArchiveValue(p,goal)]]));
  const headers=['资料名称／类型','资料来源','资料日期或覆盖期','提交时间','核对／采用状态','操作'];
  content+=section('提交资料',detailTable('提交资料',headers,item.materials.map(r=>({cells:[show(r.name||r.type),show(r.source),show(r.date),show(displayTime(r.submittedAt||r.createdAt)),show(r.status),r.id?link('查看原件',clientRoute(p,'framework/reports?record='+encodeURIComponent(r.id)),allow):'—']}))));
 }else{
  identity.push(['管理周期',pcDisplayCycle(cycle)],['管理方向',item.direction],['计划评估日',item.plannedDate],['实际评估日期',item.date],['评估期间',item.period]);
  if(kind==='stage')identity.push(['第几次入组',item.enrollment],['评估节点',item.node]);
  else identity.push(['周期开始日',cycle.start],['计划结束日',cycle.end]);
  content=section('个人方案与原记录',grid([['个人方案名称',plan.name],['方案版本',plan.version],['已购服务包',plan.pack?.name],['服务项目',plan.pack?.items.map(service=>service.name)]])+'<div class="inline-actions mt">'+(plan.preview?link('方案预览',plan.preview,allow)+' ':'')+recordLinks(plan,allow)+'</div>')+comparisonTable(item);
  if(kind==='end'&&allow('assessments/stage')){
   const stages=assessedRows([p],'stage').filter(record=>same(record.cycle.id,cycle.id)&&record.reportStatus==='已审核');
   content+=section('历次阶段评估',detailTable('历次阶段评估',['评估节点','评估期间','评估日期','报告版本','操作'],stages.map(record=>({cells:[show(record.node),show(record.period),show(record.date),show(record.version),reportButton(record,'查看报告','stage-preview')]}))));
  }
  const feedback=row.feedbackRecord,definition=healthFieldDefinition(feedback?.fieldRefId);
  if(definition?.label==='本人阶段感受'&&observation(item,feedback))content+=section('本人反馈',grid([['本人阶段感受',feedback.value],['记录日期',feedback.date],['来源',feedback.source]]));
 }
 const audit=section('报告版本与审核',detailTable('报告版本与审核',['报告版本','生成时间','审核状态','审核人','审核时间','审核意见','操作'],item.source?[{cells:[show(item.version),show(row.preparedAt||row.generatedAt),status(item.reportStatus),show(item.confirmedBy),show(item.confirmedAt),show(row.reviewNote||row.auditOpinion),reportButton(item)]}]:[]));
 const delivery=section('交付记录',detailTable('交付记录',['报告版本','交付渠道','交付状态','交付时间','失败原因'],item.delivery?[{cells:[show(item.version),show(row.deliveryChannel),status(item.delivery),show(row.deliveryTime),show(row.deliveryFailure)]}]:[]));
 const pending=item.reportStatus!=='已审核';
 const unavailable=label=>'<button type="button" class="btn secondary" disabled>'+e(label)+'</button>';
 const approve=pendingReview(item)?initialApprovalButton(item):unavailable('审核通过');
 const actions=readOnly?'':item.reportStatus==='待生成'?reportButton(item,'生成报告','generate','btn primary'):pending?reportButton(item,'退回修订','revise','btn secondary')+approve:item.delivery==='推送失败'?unavailable('重试推送'):'';
 const toolbar='<div class="inline-actions form-actions">'+reportButton(item)+comparisonButton(item)+(!readOnly&&pending&&item.source?' '+reportButton(item,'编辑正文','edit'):'')+actions+'</div>';
 return '<div class="pc-form-sheet" data-current-wide>'+section('评估信息',grid(identity))+content+audit+delivery+toolbar+'</div>';
}

export function renderPcAssessmentManagement(route,context,allow=()=>true){
 const [path,query='']=route.split('?');
 if(path===exitRoute)return renderExitHandling(context);
 if(path===executionEvaluationRoute)return renderExecutionEvaluation(context.patients);
 const definition=pages[path];if(!definition)return null;
 const params=new URLSearchParams(query),reportView=params.get('nav')==='reports';
 if(path==='assessments'&&params.get('nav')==='intake')return analysisReportHub(context.patients,allow,params);
 if(path==='assessments'&&reportView)return reportHub(context.patients,allow);
 if(path==='assessments/stage'&&params.get('nav')==='enrollment')return comprehensiveReportList(context.patients,allow,params);
 const label=definition.kind==='initial'?'综合评估':definition.title;
 const reportLabel={initial:'客户自评报告',stage:'阶段性综合评估报告',end:'期末综合评估报告'}[definition.kind];
 const page={...definition,title:reportView?reportLabel:label+'办理'};
 const customer=new URLSearchParams(query).get('customer'),patients=context.patients.filter(p=>!customer||same(customer,p.id));
 const items=assessedRows(patients,page.kind),due=item=>item.plannedDate||item.cycle.end||'9999-12-31';
 items.sort(page.kind==='initial'?(a,b)=>str(b.lastSubmission).localeCompare(str(a.lastSubmission)):(a,b)=>due(a).localeCompare(due(b)));
 const entries=items.map(item=>listRow(item,allow));
 return '<div class="pc-title"><h1>'+page.title+'</h1></div>'+businessTable(page.title+'列表',page.headers,entries,'pc-assessment-'+page.kind,'暂无'+page.title+'记录',listFilters(entries,page.kind),{tableClass:'pc-assessment-list pc-assessment-list-'+page.kind,statusFilter:false});
}

function exitItems(patients){
 return assessedRows(patients.filter(browserPlanCustomer),'end').filter(item=>item.entry?.current&&
  cycleExitAdvice(item)==='建议出组'&&
  ['管理中','待确认出组','已出组'].includes(item.cycle.state)&&item.row.confirmationStatus==='已审核'&&
  pcPlanEnrollmentState(item.p,item.cycle)!=='已终止'&&
  same(item.row.patientId,item.p.id)&&same(item.row.cycleId,item.cycle.id));
}

function renderExitHandling({patients,role}){
 const records=exitItems(patients).map(item=>{
  const exited=item.cycle.state==='已出组';
  const operation=role==='manager'&&!exited?reportButton(item,'确认出组','confirm-exit'):'—';
  return {id:item.id,patientId:item.p.id,cycleId:item.cycle.id,cycle:item.cycle,cells:[show(item.p.name),
   show(pcDisplayCycle(item.cycle)),show(item.manager),reportButton(item,'查看报告','preview'),
   status(exited?'已出组':'已入组'),show(item.cycle.actualEnd||item.cycle.exit),show(item.cycle.healthOutcome),operation]};
 });
 return '<div class="pc-title"><h1>出组办理</h1></div>'+businessTable('出组办理列表',
  ['客户姓名','管理周期','负责健管师','期末报告','出入组状态','实际出组日期','本期健康结局','操作'],records,'pc-exit-handling','暂无出组记录',[],{statusFilter:false});
}

function mountExitHandling(root,context,allow){
 root.querySelector('.pc-content')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-assessment-action]');if(!button)return;
  const item=exitItems(context.patients).find(row=>row.id===button.dataset.assessmentKey);if(!item)return;
  if(button.dataset.assessmentAction==='preview'){modal(reportTitle(item),report(item,false));return;}
  if(button.dataset.assessmentAction!=='confirm-exit'||context.role!=='manager'||item.cycle.state==='已出组')return;
  modal('确认出组','<form data-cycle-exit><label class="field"><span>本人沟通来源</span><input name="contactSource" required></label>'+
   '<label class="field"><span>本期健康结局</span><select name="healthOutcome" required><option value="">请选择</option>'+
   exitHealthOutcomes.map(outcome=>'<option>'+outcome+'</option>').join('')+'</select></label>'+
   '<label class="field"><span>结束方式</span><select name="endMethod"><option>正常出组</option><option>到期未达标出组</option><option>异常终止</option></select></label><label class="field"><span>结局评价</span><select name="outcomeEvaluation"><option>达到预期健康结局</option><option>部分达到</option><option>未达到</option><option>无法评价</option></select></label><label class="field"><span>出组说明</span><textarea name="exitNote" required></textarea></label>'+
   '<label class="checkbox"><input name="confirmed" type="checkbox" required>已与本人确认出组</label>'+
   '<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="submit" class="btn primary">确认出组</button></div></form>');
  document.querySelector('[data-cycle-exit]')?.addEventListener('submit',event=>{
   event.preventDefault();
   try{
    if(professionalIdentity('pc')!=='manager'||!roleActive('manager')||!allow(exitRoute)||pcEnrollmentSourceRoute(location.hash).split('?')[0]!==exitRoute)throw Error('当前账号无此操作权限');
    const form=new FormData(event.currentTarget),db=load();
    const current=exitItems(db.patients).find(row=>row.id===item.id);
    if(!current||current.cycle.state==='已出组')throw Error('当前出组记录已更新，请刷新');
    const healthOutcome=form.get('healthOutcome');
    if(!exitHealthOutcomes.includes(healthOutcome))throw Error('请选择本期健康结局');
    saveBusinessAction(db,'confirm-exit',{pid:current.p.id,customerConfirmed:form.has('confirmed'),contactSource:String(form.get('contactSource')||'').trim()},actorFor('manager'));
    current.cycle.healthOutcome=healthOutcome;current.cycle.endMethod=form.get('endMethod');current.cycle.outcomeEvaluation=form.get('outcomeEvaluation');current.cycle.exitNote=form.get('exitNote');
    save(db);closeModal();toast('已出组');
   }catch(error){toast(error.message);}
  });
 });
}

const availablePages=allow=>Object.entries(pages).filter(([route])=>allow(route)).map(([,page])=>page);
const historyRows=(p,allowedPages)=>allowedPages.flatMap(page=>assessedRows([p],page.kind).map(item=>({...item,typeLabel:page.title})));
function comprehensiveItems(patients,allow){
 const allowed=availablePages(allow),canReadSelf=allowed.some(page=>page.kind==='initial');
 return patients.flatMap(p=>[...(canReadSelf?clientSelfAssessmentRows(p):[]),...historyRows(p,allowed)])
  .sort((a,b)=>str(b.row.generatedAt||b.lastSubmission||b.date||b.plannedDate).localeCompare(str(a.row.generatedAt||a.lastSubmission||a.date||a.plannedDate)));
}
const closedCycle=item=>!item.entry?.current||['已出组','已终止'].includes(pcPlanEnrollmentState(item.p,item.cycle));

const storedReportTypes=new Map([['1','健康月报'],['2','阶段性评估报告'],['3','健康评分报告']]);
const publicationStatuses=['草稿','已生成','已发布'];
function extraReportRows(patients,category){
 if(!['cycle','stage','detection'].includes(category))return [];
 if(category==='detection')return integrationReportRows(patients).filter(row=>['robot','tongue','constitution'].includes(row.kind)).map(row=>({...row,patientId:row.customerId,title:row.kind==='robot'?'机器人检测报告':'体质检测报告',category}));
 const state=readExperience(),completion=readCompletion();
 return patients.flatMap(patient=>{
  const own=row=>row.patientId===patient.id||patient.id==='mobile-diabetes-preview'&&row.caseId===PATIENT_CASE_ID;
  const reports=category==='stage'?completion.stageReports.filter(own):patient.id==='mobile-diabetes-preview'?clientReports(state,PATIENT_CASE_ID).filter(row=>['weekly','monthly'].includes(row.type)):state.reports.filter(row=>own(row)&&['weekly','monthly'].includes(row.type));
  return reports.map(row=>({...row,patientId:patient.id,category,sourceDate:row.date||row.confirmedAt||'',
   date:row.date||row.confirmedAt||row.end,title:category==='cycle'?(row.type==='monthly'?'健康月报':'健康周报'):row.title||'阶段性评估'}));
 });
}

function reportMetadata(row,{name,type,evaluationDate,reportPeriod}){
 const sourceStatus=row.publicationStatus||(row.assessmentType==='self'&&row.status==='已生成'?'已生成':'');
 const status=filled(row.report_status)
  ? (/^[012]$/.test(String(row.report_status))?publicationStatuses[Number(row.report_status)]:'')
  : publicationStatuses.includes(sourceStatus)?sourceStatus:'';
 const level=row.score_level||row.scoreLevel||row.scoreGrade||row.healthScore?.grade||row.paperReport?.grade;
 return {
  name:row.report_name||row.reportName||name,
  type:storedReportTypes.get(String(row.report_type))||type,
  evaluationDate:date(row.evaluation_date||row.evaluationDate||evaluationDate),
  reportPeriod:period(row.period_start,row.period_end)||reportPeriod,
  publicationStatus:status,
  score:row.score??assessmentScoreValue(row.healthScore??row.paperReport?.score),
  scoreLevel:level==='见评分解读'?'':level
 };
}

function assessmentMetadata(item){
 const type=item.row.assessmentType==='self'?CLIENT_SELF_REPORT_TITLE:
  {initial:'首次评估',stage:'阶段性评估报告',end:'期末评估'}[item.kind];
 return reportMetadata(item.row,{name:item.row.name||item.row.title||reportTitle(item),type,evaluationDate:item.date,reportPeriod:item.period});
}

function extraMetadata(row){
 const type=row.category==='cycle'?row.title:row.category==='stage'?'阶段性评估报告':
  row.category==='detection'?row.title:storedReportTypes.get(String(row.report_type));
 return reportMetadata(row,{name:row.name||row.title,type,evaluationDate:row.sourceDate??row.date,reportPeriod:period(row.start,row.end)});
}

const extraReportKey=row=>JSON.stringify([row.patientId,row.category,row.id]);
function storedHealthReports(patients){
 return patients.flatMap(patient=>rows(patient.reports)
  .filter(row=>filled(row.id)&&storedReportTypes.has(String(row.report_type))&&
   (!filled(row.patient_id)||same(row.patient_id,patient.id))&&own(patient,row))
  .map(row=>({...row,patientId:patient.id,category:'health-report'})));
}

function reportHubExtraRows(patients){
 return [...storedHealthReports(patients),...['cycle','stage','detection'].flatMap(category=>extraReportRows(patients,category))];
}

function reportHub(patients,allow){
 const customers=new Map(patients.map(patient=>[patient.id,patient]));
 const reportRow=(id,patient,metadata,actions)=>({
  id,patientId:patient.id,date:metadata.evaluationDate,
  filters:{customerKeyword:[patient.name,pcDisplayNumber(patient.id)],type:metadata.type,
   evaluationDate:metadata.evaluationDate,publicationStatus:metadata.publicationStatus},
  cells:[show(patient.name),show(metadata.type),show(metadata.name),show(metadata.evaluationDate),show(metadata.reportPeriod),
   show(metadata.publicationStatus),show(metadata.score),show(metadata.scoreLevel),actions]
 });
 const entries=comprehensiveItems(patients,allow).map(item=>
  reportRow(item.id,item.p,assessmentMetadata(item),reportButton(item,'查看报告','details')+comparisonButton(item)));
 for(const row of reportHubExtraRows(patients)){
  const patient=customers.get(row.patientId);if(!patient)continue;
  const id=extraReportKey(row);
  entries.push(reportRow(id,patient,extraMetadata(row),'<button type="button" class="text-button" data-pc-report-preview="'+e(id)+'">查看报告</button>'));
 }
 entries.sort((a,b)=>b.date.localeCompare(a.date));
 const types=new Set([...storedReportTypes.values(),...entries.map(item=>item.filters.type).filter(Boolean)]);
 const filters=[
  {key:'customerKeyword',label:'客户关键词',type:'search'},
  {key:'type',label:'报告类型',options:[['','全部'],...[...types].map(type=>[type,type])]},
  {key:'evaluationDate',label:'评估日期',type:'dateRange'},
  {key:'publicationStatus',label:'发布状态',options:[['','全部'],...publicationStatuses.map(status=>[status,status])]}
 ];
 return '<div class="pc-title"><h1>综合评估报告</h1></div>'+businessTable('报告列表',
  ['客户姓名','报告类型','报告名称','评估日期','统计周期','发布状态','健康评分','评分等级','操作'],
  entries,'pc-report-hub','暂无报告',filters,{statusFilter:false});
}

function analysisReportHub(patients,allow,params){
 const categories=[['health','健康评估报告'],['stage','阶段性评估报告']];
 const labels=new Map(categories),requested=params.get('reportCategory'),selected=labels.has(requested)?requested:'';
 const nav='<nav class="tabs" aria-label="报告分类">'+categories.map(([id,label])=>{
  const active=id===selected;
  return '<a href="#assessments?nav=intake'+(active?'':'&reportCategory='+id)+'"'+(active?' class="active" aria-current="page"':'')+'>'+label+'</a>';
 }).join('')+'</nav>';
 const entries=comprehensiveItems(patients,allow).map(item=>{
  const health=item.kind==='initial',category=health?'health':'stage';
  return {id:item.id,date:item.date,patientId:item.p.id,category,cells:[
   show(item.p.name),show(labels.get(category)),show(health?labels.get(category):reportTitle(item)),show(item.date),show(item.reportStatus),
   health?show(assessmentScoreValue(item.row.healthScore??item.row.paperReport?.score)):'—',health?'—':show(readAssessmentAdvice(item)),reportButton(item,'查看报告','details')+comparisonButton(item)+(health?'':adviceSelect(item)),
  ]};
 });
 const names=new Map(patients.map(patient=>[patient.id,patient.name]));
 entries.push(...extraReportRows(patients,'stage').map(row=>({id:row.id,date:row.date,patientId:row.patientId,category:'stage',cells:[
  show(names.get(row.patientId)),show(labels.get('stage')),show(row.title),show(row.date),show(row.status||'已生成'),'—',show(readAssessmentAdvice(row)),
  '<button type="button" class="text-button" data-pc-report-preview="'+e(row.id)+'">查看报告</button>'+adviceSelect(row),
 ]})));
 entries.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
 const visible=selected?entries.filter(row=>row.category===selected):entries;
 return '<div class="pc-title"><h1>综合评估报告</h1></div>'+nav+businessTable('报告列表',
  ['客户姓名','报告类别','报告名称','报告日期','报告状态','健康评分','评估建议','操作'],visible,'pc-analysis-reports','待生成',[],{statusFilter:false});
}

const evaluationDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'});
const evaluationTypes=[['daily','日报'],['weekly','周报'],['monthly','月报']];
function executionDailyReports(patient,now,today){
 const plan=patientCarePlanFor(patient.id,patient);
 const {period,assessments}=careExecutionProgress(plan,now);
 if(!period)return [];
 const schedule=plan.plans?.find(item=>item.title==='执行计划')?.schedule||[];
 const scheduledDates=new Set(schedule.map(item=>item.date||addPlanDays(plan.start,item.day-1)).filter(Boolean));
 const ratings=new Map(assessments.map(item=>[addPlanDays(plan.start,item.day-1),item]));
 let saved={};
 try{saved=readExecutionEvaluation(patient.id)?.days||{};}catch{}
 for(const [day,entry] of Object.entries(saved)){
  if(day<=today&&scheduledDates.has(day)&&entry?.rows?.length)ratings.set(day,entry);
 }
 if(scheduledDates.has(today)&&!ratings.has(today))ratings.set(today,{});
 return [...ratings].map(([date,item])=>({
  id:date,patientId:patient.id,type:'daily',title:'执行日报',date,
  status:item.label?'已评价':'待评价',score:Number.isFinite(item.score)?item.score:null,label:item.label,
 }));
}
const evaluationReportKey=row=>JSON.stringify([row.patientId,row.type,row.id]);
function executionEvaluationRows(patients,now=new Date()){
 const today=evaluationDate.format(now);
 return [...patients.flatMap(patient=>executionDailyReports(patient,now,today)),...extraReportRows(patients,'cycle')]
  .sort((left,right)=>str(right.date).localeCompare(str(left.date)));
}
function renderExecutionEvaluation(patients){
 const now=new Date(),today=evaluationDate.format(now);
 const names=new Map(patients.map(patient=>[patient.id,patient.name]));
 const records=executionEvaluationRows(patients,now).map(row=>{
  const id=evaluationReportKey(row),day=date(row.date),daily=row.type==='daily';
  return {id,patientId:row.patientId,filters:{type:row.type,day},cells:[
   show(names.get(row.patientId)),show(row.title),show(day),status(row.status||'已生成'),daily?show(row.score):'—',daily?show(row.label):'—',
   '<div class="inline-actions"><button type="button" class="text-button" data-execution-report="'+e(id)+'">查看报告</button>'+
   (daily&&day===today?'<button type="button" class="text-button" disabled data-daily-report-edit>编辑</button>':'')+'</div>',
  ]};
 });
 const dates=[...new Set(records.map(row=>row.filters.day).filter(Boolean))];
 return '<div class="pc-title"><h1>执行评价</h1></div>'+businessTable('执行评价报告列表',
  ['客户姓名','报告名称','报告日期','报告状态','执行评分','执行评价','操作'],records,'pc-execution-evaluation-reports','暂无执行评价报告',
  [{key:'type',label:'报告类型',options:[['','全部'],...evaluationTypes]},
   {key:'day',label:'报告日期',options:[['','全部'],...dates.map(day=>[day,day])]}],{minWidth:1060});
}

function reportHeader(metadata){
 const fields=[['报告名称',metadata.name],['统计周期',metadata.reportPeriod],
  ['评估日期',metadata.evaluationDate],['发布状态',metadata.publicationStatus]];
 if(filled(metadata.score))fields.push(['健康评分',metadata.score],['评分等级',metadata.scoreLevel]);
 return grid(fields);
}

function storedHealthReportBody(row){
 const groups=new Map();
 const items=rows(row.items).filter(item=>item.topic_code)
  .sort((a,b)=>(Number(a.topic_sort)||0)-(Number(b.topic_sort)||0)||(Number(a.sort)||0)-(Number(b.sort)||0));
 for(const item of items){
  if(!groups.has(item.topic_code))groups.set(item.topic_code,[]);
  groups.get(item.topic_code).push(item);
 }
 return [...groups.values()].map(topic=>section(topic[0].topic_name||'',topic.map(item=>
  (item.item_name?'<h4>'+text(item.item_name)+'</h4>':'')+'<div class="pc-assessment-report-text">'+text(item.item_content)+'</div>').join(''))).join('');
}

function openExtraReportPreview(row,category,metadata){
 const title=metadata?.name||row.title;
 const header=metadata?'<section class="pc-form-sheet">'+reportHeader(metadata)+'</section>':'';
 if(category==='detection'){modal(title,header+reportDocumentHtml(row));return;}
 if(category==='health-report'){modal(title,header+'<article class="pc-form-sheet">'+storedHealthReportBody(row)+'</article>');return;}
 const summary=[['本期回顾',row.summary],['健康管家点评',row.comment],['后续安排',row.nextActions]];
 if(!metadata)summary.unshift(['报告日期',row.date],['报告周期',period(row.start,row.end)]);
 modal(title,header+'<article class="pc-form-sheet">'+(!metadata?'<h2>'+text(title)+'</h2>':'')+grid(summary)+'</article>');
}

function comprehensiveReportList(patients,allow,params){
 const management=params.get('nav')==='enrollment',title=management?'评估办理':'综合评估报告';
 const cycleReportRoute='page-requirements/cycle-report?from='+encodeURIComponent('assessments?nav=reports');
 const cycleReportLink=!management&&allow(cycleReportRoute)?link('周期报告与交付',cycleReportRoute,allow):'';
 const items=comprehensiveItems(patients,allow).filter(item=>!management||item.kind!=='initial'&&readAssessmentAdvice(item)==='建议出组');
 if(management)items.sort((a,b)=>str(b.cycle.start).localeCompare(str(a.cycle.start))||str(b.date||b.plannedDate).localeCompare(str(a.date||a.plannedDate)));
 const entries=items.map(item=>{
  const self=item.kind==='initial',type=self?'self':'management',stage=self?'self':item.kind;
  const plan=self?null:planFor(item);
  const cycle=item.cycle.id?show(item.cycle.name||pcDisplayCycle(item.cycle)):'—',schemeState=pcPlanEnrollmentState(item.p,item.cycle);
  return {id:item.id,patientId:item.p.id,filters:{type,stage,enrollmentStatus:pcPlanEnrollmentValues(schemeState),manager:item.manager,reportStatus:item.reportStatus,delivery:item.delivery||'unpublished'},cells:[
   show(item.p.name),...(management?[item.enrollment?'第'+item.enrollment+'次':'—',cycle,show(schemeState),text(item.kind==='stage'?'阶段性评估':'期末评估')]:[text(self?'客户自评':'入组管理评估'),text(self?'不适用':item.kind==='stage'?'阶段性':'期末'),cycle]),
   plan?planCell(plan,allow):'—',show(item.date),show(item.manager),status(item.reportStatus),status(item.delivery),
   management&&closedCycle(item)?reportButton(item,'详情','details')+comparisonButton(item):listRow(item,allow).cells.at(-1)
  ]};
 });
 if(management)entries.push(...extraReportRows(patients,'stage').filter(row=>readAssessmentAdvice(row)==='建议出组').map(row=>({
  id:row.id,patientId:row.patientId,filters:{stage:'stage',manager:row.reviewer||'',reportStatus:row.status||'已生成',delivery:'unpublished'},cells:[
   show(patients.find(patient=>patient.id===row.patientId)?.name),'—',row.cycleId?show(pcDisplayCycle(row.cycleId)):'—','—','阶段性评估','—',show(row.date),show(row.reviewer),show(row.status||'已生成'),'—',
   '<button type="button" class="text-button" data-pc-report-preview="'+e(row.id)+'">查看报告</button>'
  ]
 })));
 const filters=[
  ...(management?[{...PC_PLAN_ENROLLMENT_FILTER,selected:''}]:[{key:'type',label:'类型',options:[['','全部'],['self','客户自评'],['management','入组管理评估']]}]),
  {key:'stage',label:management?'评估类型':'阶段',options:[['','全部'],...(management?[]:[['initial','入组首次']]),['stage','阶段性'],['end','期末'],...(management?[]:[['self','不适用']])],selected:params.get('stage')||''},
  ...listFilters(entries,'initial').filter(filter=>filter.key!=='submission')
 ];
 return '<div class="pc-title"><h1>'+title+'</h1>'+cycleReportLink+'</div>'+businessTable(title+'列表',
  ['客户姓名',...(management?['第几次入组','管理周期','出入组状态','评估类型']:['类型','阶段','管理周期']),'个人方案','评估日期','负责健管师','报告状态','交付状态','操作'],
  entries,management?'pc-management-assessments':'pc-comprehensive-reports','暂无'+title+'记录',filters,{tableClass:'pc-assessment-list',statusFilter:false,minWidth:1280});
}

function browserPeriodSummary(item,title,day){
 const {p,cycle}=item;
 const sameCycle=row=>!row.deleted&&own(p,row)&&same(row.cycleId,cycle.id);
 const count=(records,filter)=>new Set(records.filter(row=>row.id&&sameCycle(row)&&filter(row)).map(row=>row.id)).size;
 const inPeriod=value=>date(value)>=cycle.start&&date(value)<=day;
 const checkin=JSON.parse(globalThis.localStorage?.getItem('patient-checkin-business-v1:'+p.id)||'{}');
 const contact=JSON.parse(globalThis.localStorage?.getItem('huasuo-pc-execution-prototype-v1')||'{}');
 const execution=count(rows(checkin.checkinMock?.records),row=>same(row.customerId,p.id)&&inPeriod(row.date));
 const followup=count([...rows(p.followups),...rows(p.directionFollowups),...rows(contact.contact).filter(row=>same(row.patientId||row.customerId,p.id))],
  row=>inPeriod(row.actualStart||row.date)&&(row.result?row.result==='已联系':['已完成','已确认'].includes(row.status)));
 return title+'\n\n截至'+day+'，本周期已记录打卡'+execution+'次，已完成随访'+followup+'次。';
}

export function applyAssessmentOperation(db,{patientId,kind,key,operation,content,actor,now=new Date()}){
 const patient=db.patients.find(p=>p.id===patientId);
 const item=patient&&assessedRows([patient],kind).find(row=>row.id===key);
 if(!item||!actor)throw Error('未找到本次评估记录');
 const time=now.toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'}),day=time.slice(0,10);
 let record=item.source;
 if(operation==='generate'){
  if(record)throw Error('报告已生成，请重新打开');
  const title=kind==='end'?'期末健康管理评估':kind==='stage'?'阶段性健康管理评估':'首次健康管理评估';
  const browserPeriod=browserPlanCustomer(patient)&&kind!=='initial';
  record={id:'assessment-'+crypto.randomUUID(),patientId,cycleId:item.cycle.id||'',version:1,date:day,
   nodeName:item.node,plannedDate:item.plannedDate,start:item.cycle.start||'',end:item.cycle.end||'',
   generatedAt:time,source:'健康管理资料汇总',status:'待审核',
   ...(browserPeriod?{planId:item.cycle.planId,planVersion:item.cycle.planVersion,content:browserPeriodSummary(item,title,day)}:
    {healthScore:{value:82},content:title+'\n根据本人的方案、执行和随访记录整理本次回顾。\n\n评分结果\n本次健康管理评估为82分。\n\n后续管理重点\n由健康管理师与本人核对执行困难、生活感受及后续服务安排。'})};
  if(kind==='end')item.cycle.exitAssessment=record;
  else if(kind==='stage'){patient.directionAssessments??=[];patient.directionAssessments.push(record);}
  else {patient.initialAssessments??=[];patient.initialAssessments.unshift(record);}
  return record;
 }
 if(!record||!pendingReview(item))throw Error('当前报告不可编辑或审核');
 if(operation==='save'){
  if(!content?.trim())throw Error('请填写评估正文');record.content=content.trim();
 }else if(operation==='approve'){
  if(!str(record.content||record.reason).trim())throw Error('请先填写评估正文');
  Object.assign(record,{status:'已审核',confirmationStatus:'已审核',confirmedBy:actor,confirmedAt:time,
   deliveryStatus:'已推送',deliveryChannel:'患者端',deliveryTime:time});
 }else if(operation==='revise'){
  record.reviewNote='请修订正文后重新审核';record.status='待审核';
 }else throw Error('未找到评估操作');
 return record;
}

// Patient and staff reports read the same customer records, independently of draft edits.
export function readPcAssessmentReportPreviews(patientId,{includeSelf=false}={}){
 return readClientAssessmentReports(load().patients.find(row=>row.id===patientId),{readReview:false,includeSelf});
}

export function readClientAssessmentReports(patient,{readReview=true,includeSelf=false}={}){
 if(!patient)return [];
 const groups=Object.values(pages).map(page=>({kind:page.kind,title:page.title,reports:assessedRows([patient],page.kind,{readReview}).map(item=>{
  const initial=page.kind==='initial'?initialReportData(item):null;
  const evidence=(initial?.indicators||[]).map(row=>({id:row.fieldRefId||row.fieldId,
   label:row.label||healthFieldDefinition(row.fieldRefId||row.fieldId)?.label,
   value:[str(row.value),row.unit,row.date].filter(Boolean).join(' · ')}));
  const content=initial?.content??stageReportContent(item);
  const comparison=initial||!content?[]:comparisons(item).map(({field,baseline,previous,current,target})=>{
   const unit=baseline?.unit||previous?.unit||current?.unit||target?.unit||'';
   const values=[['建档基线',baseline],['上期记录',previous],['本期记录',current],['方案约定目标',target]]
    .filter(([,record])=>record&&record.unit===unit&&acceptsUnit(field,unit))
    .map(([label,record])=>[label,str(record.value),unit,record.date].filter(Boolean).join(' '));
   return {id:field.id,label:field.label,value:values.join(' · ')};
  }).filter(row=>row.value);
  return {id:item.recordId||item.id,title:reportTitle(item),type:page.title,name:patient.name,number:item.recordId,
   date:item.date,generatedAt:item.row.generatedAt||item.published?.date,submittedAt:item.row.submittedAt,
   plannedDate:item.plannedDate,period:item.period,direction:item.direction,version:item.version,
   status:item.reportStatus,reviewer:item.confirmedBy,reviewedAt:item.confirmedAt,score:assessmentScoreValue(initial?.healthScore??item.row.healthScore),content,evidence,comparison};
 }).sort((a,b)=>str(b.date||b.plannedDate).localeCompare(str(a.date||a.plannedDate)))}));
 const self=includeSelf&&clientSelfAssessmentRow(patient);
 if(self)groups.find(group=>group.kind==='initial').reports.unshift({
  id:self.recordId,title:CLIENT_SELF_REPORT_TITLE,type:'客户自评',assessmentType:'self',name:patient.name,number:self.recordId,
  date:self.date,plannedDate:self.plannedDate,period:self.period,direction:self.direction,version:self.version,
  status:self.reportStatus,score:assessmentScoreValue(self.row.healthScore),content:str(self.row.content),evidence:[],comparison:[]
 });
 return groups;
}

const clientAssessmentItems=(patient,allow)=>comprehensiveItems([patient],allow).filter(item=>item.source);
function clientExtraAssessmentRows(patient,allow){
 return [
  ...storedHealthReports([patient]).filter(row=>String(row.report_type)==='2'?allow('assessments/stage'):
   String(row.report_type)==='3'&&allow('assessments')),
  ...(allow('assessments/stage')?extraReportRows([patient],'stage').filter(row=>row.status!=='已安排'):[])
 ];
}

export function renderPcClientAssessmentHistory(p,allow=()=>true){
 const records=clientAssessmentItems(p,allow).map(item=>{
  const metadata=assessmentMetadata(item);
  return {id:item.id,date:metadata.evaluationDate,filters:{kind:metadata.type,reportStatus:item.reportStatus},cells:[
   show(metadata.type),item.cycle.id?show(item.cycle.name||pcDisplayCycle(item.cycle)):'—',show(item.period||metadata.reportPeriod),
   show(metadata.evaluationDate),status(item.reportStatus),status(item.delivery),reportButton(item,'详情','details')+comparisonButton(item)
  ]};
 });
 for(const row of clientExtraAssessmentRows(p,allow)){
  const metadata=extraMetadata(row),id=extraReportKey(row);
  records.push({id,date:metadata.evaluationDate,filters:{kind:metadata.type,reportStatus:row.status},cells:[
   show(metadata.type),row.cycleId?show(pcDisplayCycle(row.cycleId)):'—',show(metadata.reportPeriod),show(metadata.evaluationDate),
   status(row.status),status(row.deliveryStatus),'<button type="button" class="text-button" data-pc-report-preview="'+e(id)+'">详情</button>'
  ]});
 }
 records.sort((a,b)=>b.date.localeCompare(a.date));
 const options=key=>[['','全部'],...[...new Set(records.map(row=>row.filters[key]).filter(Boolean))].map(value=>[value,value])];
 const filters=[{key:'kind',label:'评估类型',options:options('kind')},
  {key:'reportStatus',label:'报告状态',options:options('reportStatus')}];
 return businessTable('评估记录',['评估类型','管理周期','评估期间','评估日期','报告状态','交付状态','操作'],records,'pc-client-assessments-'+p.id,'暂无评估记录',filters,{customerScoped:true,statusFilter:false});
}

export function mountPcAssessmentManagement(root,route,context,allow=()=>true){
 const [path,query='']=route.split('?'),page=pages[path];
 if(path===exitRoute){mountExitHandling(root,context,allow);return;}
 const content=root.querySelector('.pc-content');
 if(path===executionEvaluationRoute){
  content?.addEventListener('click',event=>{
   const button=event.target.closest('[data-execution-report]');if(!button)return;
   const row=executionEvaluationRows(context.patients).find(item=>evaluationReportKey(item)===button.dataset.executionReport);if(!row)return;
   if(row.type!=='daily'){openExtraReportPreview(row,'cycle');return;}
   modal(row.title,'<article class="pc-form-sheet">'+grid([['客户姓名',context.patients.find(patient=>patient.id===row.patientId)?.name],['报告日期',row.date],['报告状态',row.status],['执行评分',row.score],['执行评价',row.label]])+'</article>');
  });
  return;
 }
 const params=new URLSearchParams(query),navigation=params.get('nav');
 const managementView=path==='assessments/stage'&&navigation==='enrollment';
 const reportView=path==='assessments'&&navigation==='reports';
 const unifiedReports=path==='assessments'&&isReportHubNav(navigation)||managementView;
 const client=!page&&context.patients.find(p=>clientRoute(p,'assessment')===path);
 if(!page&&!client)return;
 content?.addEventListener('click',event=>{
  const button=event.target.closest('[data-pc-report-preview]');if(!button)return;
  if(reportView||client){
   const entries=client?clientExtraAssessmentRows(client,allow):reportHubExtraRows(context.patients);
   const row=entries.find(item=>extraReportKey(item)===button.dataset.pcReportPreview);
   if(row)openExtraReportPreview(row,row.category,extraMetadata(row));
   return;
  }
  const category=navigation==='intake'||managementView?'stage':params.get('reportCategory')||'health';
  const row=extraReportRows(context.patients,category).find(item=>item.id===button.dataset.pcReportPreview);
  if(row)openExtraReportPreview(row,category);
 });
 content?.addEventListener('change',event=>{
  const select=event.target.closest('select[data-assessment-advice]');if(!select||!select.value)return;
  try{
   const role=professionalIdentity('pc');
   if(role!==context.role||!['admin','manager'].includes(role)||!roleActive(role)||!allow(route)||pcEnrollmentSourceRoute(location.hash)!==route)throw Error('当前账号无此操作权限');
   const candidates=[...comprehensiveItems(context.patients,allow).filter(item=>item.kind!=='initial'),...extraReportRows(context.patients,'stage')];
   const item=candidates.find(item=>adviceKey(item)===select.dataset.assessmentAdvice);
   if(!item||!authorizedPatients(role).some(patient=>patient.id===(item.p?.id||item.patientId)))throw Error('未找到本次评估记录');
   saveAssessmentAdvice(item,select.value,actorFor(role));
   window.dispatchEvent(new Event('demo-change'));toast('评估建议已保存');
  }catch(error){toast(error.message);}
 });
 const showDialog=(title,body)=>{
  modal(title,body);
  document.querySelector('#modal-root .modal-content')?.addEventListener('click',open);
 };
 const reviewDialog=item=>{
  showDialog((unifiedReports?'综合评估报告':pages[path]?.title||'评估')+'审核',report(item,false)+'<div class="form-actions">'+
   initialApprovalButton(item)+'</div>');
 };
 const open=event=>{
  const button=event.target.closest('[data-assessment-action]');if(!button)return;
  const action=button.dataset.assessmentAction;
  const candidates=client?clientAssessmentItems(client,allow):unifiedReports?comprehensiveItems(context.patients,allow).filter(item=>!managementView||item.kind!=='initial'):assessedRows(context.patients,action==='stage-preview'?'stage':page.kind);
  const item=candidates.find(record=>record.id===button.dataset.assessmentKey);if(!item)return;
  if(action==='comparison'){
   if(!eligibleComparisonRecord(item)||!allow(route))return;
   const pair=comparisonPair(item,availablePages(allow));
   showDialog('对比报告',renderPcAssessmentComparison(pair));
   return;
  }
  const header=reportView||client?'<section class="pc-form-sheet">'+reportHeader(assessmentMetadata(item))+'</section>':'';
  if(item.row.assessmentType==='self'){
   if(action==='details'||action==='preview')showDialog(CLIENT_SELF_REPORT_TITLE,header+report(item,false));
   return;
  }
  if(action==='details'){
   const itemRoute=Object.keys(pages).find(key=>pages[key].kind===item.kind);
   const canHandleReport=['admin','manager'].includes(context.role)&&allow(route)&&allow(itemRoute);
   const readOnly=!!client||managementView&&closedCycle(item)||reportView&&!canHandleReport;
   showDialog((unifiedReports?'综合评估报告':item.typeLabel||page?.title||'评估报告')+'详情',header+details(item,allow,readOnly));
   return;
  }
  if(['generate','save','approve','revise'].includes(action)){
   const role=professionalIdentity('pc');
   const itemRoute=Object.keys(pages).find(key=>pages[key].kind===item.kind);
   if(!page||role!==context.role||!['admin','manager'].includes(role)||
      !roleActive(role)||!allow(route)||!allow(itemRoute)||managementView&&closedCycle(item)||
      pcEnrollmentSourceRoute(location.hash).split('?')[0]!==path||!authorizedPatients(role).some(patient=>patient.id===item.p.id)){
    toast('当前账号无此评估的办理权限');
    return;
   }
   if(action!=='generate'&&!pendingReview(item)){toast('该报告已审核');return;}
   const content=action==='save'?button.closest('[role="dialog"]')?.querySelector('[name="assessment_content"]')?.value:undefined;
   try{
    const db=load();
    const record=applyAssessmentOperation(db,{patientId:item.p.id,kind:item.kind,key:item.id,operation:action,content,actor:actorFor(role)});
    save(db);
    if(action==='save'||action==='revise'){
     Object.assign(item.row,record);reviewDialog(item);toast(action==='save'?'正文已保存':'已退回修订');
    }else {closeModal();window.dispatchEvent(new Event('demo-change'));toast(action==='generate'?'报告已生成':'审核通过');}
   }catch(error){toast(error.message);}
   return;
  }
  if(action==='review'&&pendingReview(item)){reviewDialog(item);return;}
  if(action==='edit'&&!client&&pendingReview(item)){
   showDialog('编辑正文',report(item,true)+'<div class="form-actions">'+
    reportButton(item,'取消','review','btn secondary')+reportButton(item,'保存','save','btn primary')+'</div>');
   return;
  }
  showDialog(reportTitle(item),report(item,!client&&action==='edit'&&item.reportStatus!=='已审核'));
 };
 content?.addEventListener('click',open);
}
