import {automaticPlanRemindersAllowed,clientCycleTermination,isClientCycleTerminated} from './pc-client-cycle-state.mjs';
import {markBusinessFields} from './pc-business-field-contract.mjs';
import {e,badge,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable,existingAssessmentRows,existingPatientCycles,renderPcBusinessList} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {pcDisplayNumber,pcDisplayCycle,pcDisplayText} from './pc-display-labels.mjs';
import {TODAY} from './store.mjs';
import {followupWindow} from './pc-followup-model.mjs?v=20261028c';
import {readExperience} from './service-experience-data.mjs';
import {planReviewFor} from './plan-service-packages.mjs';
import {getServicePrototypeSettings} from './pc-prototype-archive.mjs';
import {originalExecutionRows,executionRecordDetails} from './pc-execution-record-details.mjs';
import {clientExecutionPlanConfiguration} from './pc-client-execution-plan.mjs';
import {buildClientFollowupRows} from './pc-client-followup-plan-model.mjs';
import {buildClientFollowupTableRows} from './pc-client-followup-table-model.mjs';
import {readClientFormFollowupPlan,buildFormFollowupNodes,readFormFollowup} from './pc-form-followup-model.mjs';
import {renderContactFollowupItems,collectContactFollowupItems} from './pc-form-followup-sheet.mjs';
import {catalogue} from './archive-indicator-config-model.mjs';
import {localPlanDate} from './pc-client-execution-plan-model.mjs';
import {PC_ASSESSMENT_REPORT_ROUTE,PC_ASSESSMENT_REPORT_TITLE,renderPcAssessmentReport} from './pc-assessment-report.mjs';
import {inAssessmentSourceScope} from './pc-assessment-source-scope.mjs';

const STORAGE='huasuo-pc-execution-prototype-v1';
// Explicit display fixture, shared by the existing patient report and score samples.
const SAMPLE_CYCLE_BY_CUSTOMER={'mobile-diabetes-preview':'C-MOBILE-DIABETES-20261001'};
const array=v=>Array.isArray(v)?v:[];
const value=v=>v===undefined||v===null?'':typeof v==='object'?JSON.stringify(v):String(v);
const display=v=>value(v)?e(pcDisplayText(value(v))):'—';
const button=(label,kind,id='',pid='',action='edit')=>'<button type="button" class="text-button" data-proto-execution="'+action+'" data-kind="'+e(kind)+'" data-record="'+e(id)+'" data-pid="'+e(pid)+'">'+e(label)+'</button>';
const reportTypes=['周报','月报','阶段报告','入组评估','出组评估'];
const reportTypeName=type=>({weekly:'周报',monthly:'月报',quarterly:'季度回顾','健康周报':'周报','月度回顾':'月报'})[type]||type||'';
const reportTypeFilter=rows=>({key:'reportType',label:'报告类型',options:[['','全部'],...[...new Set([...reportTypes,...rows.map(row=>row.type).filter(Boolean)])].map(type=>[type,type])]});
const schemas={
 execution:{title:'执行事项与实际记录',groups:[['来源与确认安排',[['patientId','客户编号'],['cycleId','管理周期编号'],['planId','个人方案编号'],['planVersion','对客确认方案版本'],['standardVersion','标准来源及版本'],['stage','阶段'],['planItemId','执行计划事项编号'],['name','执行事项'],['content','执行内容','textarea'],['requiredRecord','应提交记录与字段引用','textarea'],['date','安排日期','date'],['time','安排时间'],['frequency','频次'],['method','执行方式'],['owner','负责人'],['rules','已有填写规则及适用限制','textarea']]],['实际情况',[['recordId','实际记录编号'],['occurredAt','实际发生时间','datetime-local'],['submittedAt','打卡时间','datetime-local'],['actualValue','原填写值','textarea'],['unit','原单位'],['status','实际完成情况'],['result','已有结果与反馈','textarea'],['feeling','本人感受','textarea'],['difficulty','执行困难','textarea'],['handling','困难处理及跟进安排','textarea']]]]},
 followupPlan:{title:'主动随访计划节点',groups:[['所属方案与节点',[['patientId','客户编号'],['cycleId','管理周期编号'],['planId','个人方案编号'],['planVersion','对客确认方案版本'],['stage','阶段'],['nodeId','随访计划节点编号'],['name','随访事项'],['direction','管理方向'],['previousRecordId','上次实际联系编号'],['previousAgreement','上次约定','textarea']]],['应联系安排',[['date','计划联系日期','date'],['time','计划联系时间'],['relativePeriod','相对周期'],['owner','真人负责人'],['target','联系对象'],['method','联系方式'],['issues','要了解的情况','textarea'],['support','计划支持内容','textarea'],['requiredRecord','应留记录及填写要求','textarea'],['nextRequirement','下次约定要求','textarea'],['status','计划任务状态']]]]},
 contact:{title:'实际联系与随访记录',groups:[['来源',[['patientId','客户编号'],['cycleId','管理周期编号'],['planId','个人方案编号'],['planVersion','对客确认方案版本'],['stage','阶段'],['nodeId','随访计划节点编号'],['recordId','实际联系编号'],['previousRecordId','上次实际联系编号'],['previousAgreement','上次约定','textarea']]],['实际联系',[['date','实际联系日期','date'],['time','实际联系时间'],['actualStart','实际开始','datetime-local'],['actualEnd','实际结束','datetime-local'],['owner','实际联系人／记录人'],['target','联系对象'],['method','实际联系方式'],['minutes','联系分钟','number'],['issues','了解到的情况','textarea'],['execution','同次多项执行跟进','textarea'],['difficulty','执行困难','textarea'],['feeling','本人感受','textarea'],['support','实际支持内容','textarea'],['text','原联系内容及本次结论','textarea'],['nextAgreement','下次约定','textarea'],['next','下次联系日期','date'],['nextMethod','下次联系方式']]],['未接通与改期',[['result','联系结果',['','已联系','未接通','客户改期']],['reason','实际情况与原因','textarea'],['rescheduledDate','重新联系日期','date'],['rescheduledMethod','重新联系方式']]],['对客内容',[['visibility','公开范围',['','内部记录','本人可见']],['publicContent','对客记录内容','textarea'],['confirmedVersion','真人确认版本'],['confirmedBy','真人确认人'],['confirmedAt','真人确认时间','datetime-local'],['publishedAt','发布时间','datetime-local'],['status','原记录状态']]]]},
 coordination:{title:'非医疗服务需求协调',groups:[['客户与来源',[['patientId','客户编号'],['cycleId','管理周期编号'],['planId','个人方案编号'],['planVersion','个人方案版本'],['nodeId','来源计划事项／随访节点'],['recordId','协调记录编号']]],['服务协调',[['name','非医疗服务事项'],['needs','本人实际需求','textarea'],['owner','负责人员'],['date','约定日期','date'],['method','沟通方式'],['progress','处理进展'],['result','实际结果','textarea'],['next','下一步约定','textarea']]]]},
 report:{title:'周期报告与交付',groups:[['报告归属与版本',[['patientId','客户编号'],['cycleId','管理周期编号'],['recordId','报告编号'],['name','报告名称'],['type','报告类型',['',...reportTypes]],['stage','评估阶段'],['date','评估／记录日期','date'],['period','报告周期'],['planId','采用个人方案编号'],['planVersion','采用的确认方案版本'],['standardVersion','标准来源及版本'],['version','报告草稿版本']]],['计划与实际依据',[['formRefs','适用记录表及字段引用','textarea'],['planItemRefs','执行计划事项引用','textarea'],['executionRefs','实际执行记录引用','textarea'],['followupNodeRefs','主动随访节点引用','textarea'],['contactRefs','实际联系记录引用','textarea'],['serviceRefs','实际服务记录引用','textarea'],['rightsRefs','权益实际使用引用','textarea'],['goals','本期目标与应做安排','textarea'],['basis','原始依据与来源','textarea']]],['评估内容与点评',[['outcome','已有评估结论','textarea'],['content','原评估内容','textarea'],['comment','真人健管师点评','textarea'],['start','回顾开始日期','date'],['end','回顾结束日期','date'],['summary','回顾摘要','textarea'],['highlights','本期回顾','textarea'],['participation','各项参与记录','textarea'],['indicators','已有指标记录','textarea'],['audio','点评音频'],['audioDuration','音频时长'],['nextActions','下一步约定','textarea'],['nextContact','下次联系时间'],['readAt','本人阅读时间'],['feedback','本人报告反馈','textarea'],['author','记录人'],['confirmationStatus','真人确认状态',['','待审核稿','已确认']],['confirmedVersion','真人确认版本'],['confirmedBy','真人确认人'],['confirmedAt','确认日期','date']]],['交付与讲解',[['deliveryTime','交付时间','datetime-local'],['deliveryChannel','交付渠道'],['deliveryResult','交付结果'],['explanationType','讲解方式',['','文字','语音']],['explanationContent','文字讲解／语音记录引用','textarea'],['explanationResult','讲解结果','textarea']]]]},
 score:{title:'本人评分历史与状态',groups:[['已有评分记录',[['patientId','客户编号'],['cycleId','管理周期编号'],['recordId','评分记录编号'],['date','评估日期','date'],['period','回顾周期'],['score','既有执行评分','number'],['total','评分满分','number'],['onTime','按时记录'],['completeness','记录核对'],['result','评估结果'],['summary','评估小结','textarea'],['next','下一步安排','textarea'],['dimensions','已有分项内容与原值','textarea'],['planVersion','方案版本'],['source','评分原始来源'],['version','记录版本'],['status','原记录状态'],['author','记录人'],['confirmedAt','确认时间','datetime-local']]]]},
 cycle:{title:'本轮管理周期',groups:[['参与与方案',[['patientId','客户编号'],['cycleId','管理周期编号'],['willingness','本人参与意愿'],['planId','个人方案编号'],['planVersion','对客确认方案版本'],['direction','管理方向与已有类别'],['start','入组日期','date'],['end','计划结束日期','date'],['state','周期状态'],['confirmedBy','实际入组确认人'],['confirmedAt','实际入组确认时间','datetime-local']]],['评估后安排',[['assessmentRef','评估记录引用'],['disposition','后续安排',['','继续管理','调整安排','结束本轮管理']],['reason','调整／结束依据','textarea'],['actualEnd','实际出组日期','date'],['exitConfirmedBy','实际出组确认人'],['exitConfirmedAt','实际出组确认时间','datetime-local']]]]}
};
const flat=kind=>schemas[kind].groups.flatMap(([,fields])=>fields);
let context={},currentRoute='',refresh=()=>{};
const inClientWorkspace=()=>currentRoute.startsWith('client/');
function state(){try{return JSON.parse(localStorage.getItem(STORAGE)||'{}');}catch{return {};}}
function patient(pid){return array(context.patients).find(p=>String(p.id)===String(pid));}
const cycleFor=row=>existingPatientCycles(patient(row.patientId)||{}).find(entry=>entry.cycle.id===row.cycleId)?.cycle||(row.cycleId?{id:row.cycleId,start:row.start,end:row.end}:null);
const technicalField=key=>/Version$|Refs?$|^version$/.test(key)||['planId','planItemId','nodeId','recordId','previousRecordId'].includes(key);
const hiddenField=(name,v)=>'<input type="hidden" name="'+e(name)+'" value="'+e(v)+'">';
const fixedField=(label,name,raw,shown)=>hiddenField(name,raw)+'<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(shown||'—')+'</div></label>';
function stored(kind){return array(state()[kind]);}
function executionRows(){
 const rows=array(context.patients).flatMap(p=>[...array(p.tasks).map((t,i)=>({id:'task:'+p.id+':'+(t.id||i),taskId:t.id||'',patientId:p.id,cycleId:t.cycleId||'',planId:t.planId||'',planVersion:t.planVersion||'',standardVersion:t.standardVersion||'',stage:t.stage||'',planItemId:t.planItemId||'',name:t.name,content:t.content||'',requiredRecord:t.requiredRecord||'',date:t.date||t.due||'',time:t.time||'',frequency:t.frequency||'',method:t.method||'',owner:t.owner||'',rules:t.rules||'',recordId:t.recordId||'',sourceRecordId:t.sourceRecordId||t.recordId||'',occurredAt:t.occurredAt||'',submittedAt:t.submittedAt||t.completedAt||'',actualValue:t.value??t.actualValue??'',recordFields:t.recordFields||t.values||{},attachments:t.attachments||[],unit:t.unit||'',status:t.status||'',result:t.result||t.feedback||t.reason||'',feeling:t.feeling||'',difficulty:t.difficulty||''})),...originalExecutionRows(p)]);
 const p=array(context.patients).find(item=>item.id==='mobile-diabetes-preview'),source=p?.tasks?.find(task=>task.id==='mobile-t2');
 if(p&&source){const date=context.db?.today||TODAY,settings=getServicePrototypeSettings(),shift=n=>new Date(Date.parse(date+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);rows.push({id:'execution-sample-overdue',patientId:p.id,cycleId:source.cycleId||'',name:'补记昨日饮食情况',stage:settings.stages[0]?.name||'',tier:settings.tiers[0]?.name||'',date:shift(-1),time:'20:00',status:'已过期',requiredRecord:'食盐、烹调油、蔬菜、水果及本人感受',recordFields:{},result:''},{id:'execution-sample-future',patientId:p.id,cycleId:source.cycleId||'',name:'记录下一次饮食情况',stage:settings.stages[1]?.name||settings.stages[0]?.name||'',tier:settings.tiers[1]?.name||settings.tiers[0]?.name||'',date:shift(1),time:'12:30',status:'待完成',requiredRecord:'按已有安排记录本餐内容',recordFields:{},result:''});}
 return rows;
}
function followupPlans(){const by=new Map(array(context.patients).map(p=>[p.id,p]));return array(context.db?.queue).filter(q=>by.has(q.patientId)&&['随访','病种随访'].includes(q.kind)&&(['已反馈','已完成','已取消'].includes(q.status)||automaticPlanRemindersAllowed(by.get(q.patientId),q))).map(q=>({id:'node:'+q.patientId+':'+q.id,patientId:q.patientId,cycleId:q.cycleId||'',planId:q.planId||'',planVersion:q.planVersion||'',stage:q.stage||'',nodeId:q.nodeId||q.id,name:q.title||q.kind,direction:q.direction||'',previousRecordId:q.previousRecordId||'',previousAgreement:q.previousAgreement||'',date:q.due||'',time:q.time||'',relativePeriod:q.relativePeriod||'',owner:q.owner||'',target:q.target||'',method:q.method||'',issues:q.issues||'',support:q.support||'',requiredRecord:q.requiredRecord||'',nextRequirement:q.nextRequirement||'',status:q.status||''}));}
function contactRows(){return array(context.patients).flatMap(p=>[...array(p.followups).map(f=>({f,sourceType:'followup'})),...array(p.directionFollowups).map(f=>({f,sourceType:'direction-followup'})),...array(p.pcContactAttempts).map(f=>({f,sourceType:'contact-attempt'}))].map(({f,sourceType},i)=>({id:'contact:'+p.id+':'+sourceType+':'+(f.id||i),patientId:p.id,cycleId:f.cycleId||'',planId:f.planId||'',planVersion:f.planVersion||'',stage:f.stage||'',nodeId:f.nodeId||f.queueId||'',recordId:f.id||'',previousRecordId:f.previousRecordId||'',previousAgreement:f.previousAgreement||'',date:f.date||'',time:f.time||'',actualStart:f.actualStart||f.start||f.startedAt||(p.id==='mobile-diabetes-preview'&&f.date?f.date.slice(0,10)+'T09:00':''),actualEnd:f.actualEnd||f.end||f.finishedAt||(p.id==='mobile-diabetes-preview'&&f.date?f.date.slice(0,10)+'T09:20':''),owner:f.author||'',target:f.target||'',method:f.method||f.source||'',minutes:f.minutes??'',issues:f.needs||f.issues||'',execution:f.execution||'',difficulty:f.difficulty||f.concerns||'',feeling:f.feeling||'',support:f.support||'',text:f.text||f.conclusion||'',nextAgreement:f.nextAgreement||f.next||'',next:f.next||'',nextMethod:f.nextMethod||'',result:f.result||'',reason:f.reason||'',rescheduledDate:f.rescheduledDate||'',rescheduledMethod:f.rescheduledMethod||'',visibility:f.visibility||'',publicContent:f.publicContent||'',confirmedVersion:f.confirmedVersion||'',confirmedBy:f.confirmedBy||'',confirmedAt:f.confirmedAt||'',publishedAt:f.publishedAt||'',status:f.status||''})));}
function reportRows(){return existingAssessmentRows(array(context.patients)).flatMap(entry=>entry.records.map(({stage,row:r},i)=>({
 id:'report:'+entry.p.id+':'+entry.cycleId+':'+stage+':'+(r.id||i),patientId:entry.p.id,cycleId:entry.cycleId,recordId:r.id||'',
 name:r.name||stage,type:stage,stage,date:r.date||'',period:r.period||'',start:r.start||'',end:r.end||'',direction:r.direction||'',
 planId:r.planId||'',planVersion:r.planVersion||'',standardVersion:r.standardVersion||'',version:r.version||'',
 outcome:r.outcome||r.assessmentSnapshot?.outcome||'',content:r.reason||r.content||r.needs||'',author:r.author||'',source:r.source||'',
 confirmationStatus:r.status||'',confirmedVersion:r.confirmedVersion||'',confirmedBy:r.confirmedBy||'',confirmedAt:r.confirmedAt||'',
 indicators:r.indicators,healthScore:r.healthScore,
 ...Object.fromEntries(['formRefs','planItemRefs','executionRefs','followupNodeRefs','contactRefs','serviceRefs','rightsRefs','goals','basis','comment','deliveryTime','deliveryChannel','deliveryResult','explanationType','explanationContent','explanationResult'].map(k=>[k,r[k]||'']))
})));}
function patientReportRows(){return array(context.patients).flatMap(p=>array(readExperience().reports).filter(r=>r.patientId===p.id).map(r=>({...r,id:'patient-report:'+p.id+':'+r.id,sourceRecordId:r.id,patientId:p.id,cycleId:r.cycleId||SAMPLE_CYCLE_BY_CUSTOMER[p.id]||'',name:r.title,type:reportTypeName(r.type),stage:r.stage||'',period:r.start+' 至 '+r.end,content:r.summary,confirmationStatus:r.status,author:r.confirmedBy,deliveryChannel:'本人报告页',deliveryTime:r.confirmedAt||''})));}
function scoreRows(){return array(context.patients).flatMap(p=>{const review=planReviewFor(p.id);if(!review)return [];const r=review.execution;return [{...r,id:'score:'+p.id+':'+review.id,patientId:p.id,cycleId:review.cycleId||SAMPLE_CYCLE_BY_CUSTOMER[p.id]||'',date:r.reviewDate,author:r.owner,source:'已有方案执行回顾',status:'已确认',confirmedAt:review.confirmedAt,planVersion:review.planVersion}];});}
function baseRows(kind){if(kind==='execution')return executionRows();if(kind==='followupPlan')return followupPlans();if(kind==='contact')return contactRows();if(kind==='report')return [...reportRows(),...patientReportRows()];if(kind==='score')return scoreRows();if(kind==='cycle')return array(context.patients).flatMap(p=>existingPatientCycles(p).map(({cycle:c,current})=>({...c,id:'cycle:'+p.id+':'+c.id,patientId:p.id,cycleId:c.id,planId:c.planId||'',planVersion:c.confirmedVersion||'',direction:array(c.directions).join('、'),start:c.start||'',end:c.end||'',state:c.state||'',confirmedBy:c.confirmedBy||'',confirmedAt:c.confirmedAt||'',willingness:c.willingness||'',disposition:c.disposition||'',reason:c.reason||'',actualEnd:c.actualEnd||'',exitConfirmedBy:c.exitConfirmedBy||'',exitConfirmedAt:c.exitConfirmedAt||'',historical:!current})));return [];}
function records(kind,pid='',cid=''){
 const items=new Map(baseRows(kind).map(r=>[r.id,r]));
 for(const r of stored(kind)){if(r.deleted)items.delete(r.id);else items.set(r.id,{...items.get(r.id),...r});}
 const rows=[...items.values()].filter(r=>(!r.patientId||patient(r.patientId))&&(!pid||String(r.patientId)===String(pid))&&(!cid||String(r.cycleId)===String(cid)));
 return kind==='report'?rows.map(r=>({...r,type:reportTypeName(r.type)})):rows;
}
function saveRecord(kind,r){const s=state(),list=array(s[kind]);const i=list.findIndex(v=>v.id===r.id);if(i<0)list.push(r);else list[i]=r;s[kind]=list;localStorage.setItem(STORAGE,JSON.stringify(s));}
function contextRow(pid){const p=patient(pid);return p?{patientId:p.id,cycleId:'',planId:'',planVersion:''}:{};}
function rawControls(kind,row,readonly=false){return schemas[kind].groups.map(([title,fields])=>{
 const hidden=[],visible=[];
 for(const [key,originalLabel,type] of fields){
  const name='proto_'+key,v=typeof row[key]==='object'?readable(row[key]):value(row[key]),label=originalLabel.replace('与字段引用','');
  if(technicalField(key)||key==='audio'||key==='patientId'&&inClientWorkspace()){hidden.push(hiddenField(name,v));continue;}
  if(key==='cycleId'){visible.push(fixedField('管理周期',name,v,pcDisplayCycle(cycleFor(row))));continue;}
  if(key==='patientId'){
   if(readonly)visible.push(fixedField('客户',name,v,patient(v)?.name||pcDisplayNumber(v)));
   else visible.push(select('客户',name,[['','请选择客户'],...array(context.patients).map(p=>[p.id,(p.name||'客户')+' · '+pcDisplayNumber(p.id)])],v));
   continue;
  }
  if(Array.isArray(type)){visible.push('<label class="field"><span>'+e(label)+'</span><select name="'+name+'" '+(readonly?'disabled':'')+'>'+[...new Set([...type,...(v?[v]:[])])].map(o=>'<option value="'+e(o)+'" '+(o===v?'selected':'')+'>'+e(pcDisplayText(o)||'未填写')+'</option>').join('')+'</select></label>');continue;}
  visible.push(field(label,name,v,type||'text',{readonly}).replace('class="field"','class="field"'+(type==='textarea'?' style="grid-column:1/-1"':'')));
 }
 const heading=({'来源与确认安排':'执行安排','所属方案与节点':'随访安排','来源':'记录信息','客户与来源':'记录信息','报告归属与版本':'报告信息'})[title]||title;
 return hidden.join('')+(visible.length?'<fieldset class="card mb"><legend>'+e(heading)+'</legend><div class="grid2">'+visible.join('')+'</div></fieldset>':'');
 }).join('');}

function controls(kind,row,readonly=false){const saved=stored(kind).some(item=>item.id===row.id),fields=schemas[kind].groups.flatMap(([,items])=>items.map(([key,label,type])=>[key,key==='patientId'?'客户':key==='cycleId'?'管理周期':label.replace('与字段引用',''),type]));return (kind==='contact'?renderContactFollowupItems(row.formFollowupItems,{values:row.formFollowupValues,readonly}):'')+markBusinessFields(rawControls(kind,row,readonly),'execution.'+kind,fields,key=>({actualStore:saved?'localStorage:'+STORAGE+'['+kind+']':'baseRows('+kind+'): context.patients / context.db.queue / patient report read-model',sourceKind:saved?'ui-override':'execution-read-projection',valuePath:'records('+kind+').row.'+key}));}
export const PC_EXECUTION_BUSINESS_FIELDS=schemas;
function timePeriods(date){const today=context.db?.today||TODAY,day=String(date||'').slice(0,10);if(!day)return [];return [...(day>today?['future']:[]),...['today','week','month'].filter(period=>{const range=followupWindow(period,today);return day>=range.from&&day<=range.to;})];}
function readable(raw){if(raw===undefined||raw===null)return '';if(Array.isArray(raw))return raw.map(item=>typeof item==='object'?readable(item):String(item)).join('\n');if(typeof raw==='object')return Object.entries(raw).filter(([key])=>!/(?:^id$|Id$|Ref|version)/i.test(key)).map(([key,item])=>( {label:'项目',value:'记录内容',completed:'已完成',total:'安排次数',note:'说明',unit:'单位',records:'日期与数值'}[key]||key)+'：'+readable(item)).join('；');return String(raw);}
function reportDetails(row,full=false){
 const section=(label,content)=>'<section class="card mb"><h3>'+e(label)+'</h3>'+content+'</section>';
 const text=(label,key)=>section(label,'<p style="white-space:pre-wrap">'+e(readable(row[key])||'未记录')+'</p>');
 const audio=String(row.audio||''),player=section('点评音频',(/^(?:assets\/|https?:\/\/|\/)/.test(audio)?'<audio controls preload="metadata" src="'+e(audio)+'" style="width:100%"></audio>':'<p>暂无点评音频</p>')+'<p>时长：'+e(row.audioDuration||'未记录')+'</p>');
 if(!full)return player;
 return '<div class="grid2 mb">'+[['客户',patient(row.patientId)?.name],['回顾日期',(row.start||'—')+' 至 '+(row.end||'—')],['报告日期',row.date],['确认人',row.confirmedBy||row.author],['确认时间',row.confirmedAt],['报告版本',row.confirmedVersion||row.version]].map(([label,v])=>'<p>'+label+'：'+e(v||'—')+'</p>').join('')+'</div>'+text('回顾摘要','summary')+text('这段时间，我做到了','highlights')+text('我的执行记录','participation')+text('已有指标记录','indicators')+text('评估内容','content')+text('已有结论','outcome')+text('健康管理师的点评','comment')+player+text('下一步，我们这样做','nextActions')+text('下次联系','nextContact')+text('本人阅读时间','readAt')+text('我给管理师的反馈','feedback')+text('交付与讲解','explanationContent');
}

function editor(kind,row={},readonly=false){const p=patient(row.patientId),links=p&&!inClientWorkspace()?'<a class="text-button" href="#client/'+e(p.id)+'/overview">客户档案</a> <a class="text-button" href="#client/'+e(p.id)+'/plan">完整个人方案</a>':'';return '<div class="inline-actions mb">'+links+'</div><form '+(kind==='contact'&&row.formFollowupItems?.length?'data-current-wide ':'')+'data-proto-execution-form="'+kind+'" data-id="'+e(row.id||'')+'">'+controls(kind,row,readonly)+(kind==='execution'?executionRecordDetails(p,row):kind==='report'?reportDetails(row):'')+'<div class="form-actions">'+(kind==='report'?'<button class="btn secondary" type="button" data-proto-execution="preview-report" data-kind="report" data-record="'+e(row.id||'')+'">预览报告</button>':'')+(readonly?'':'<button class="btn primary" type="submit">保存</button>')+'<button type="button" class="btn secondary" data-proto-execution="close">'+(readonly?'关闭':'取消')+'</button></div></form>';}
function openEditor(kind,id,pid,read=false){
 const row=records(kind).find(r=>r.id===id)||{...contextRow(pid),id:''};
 if(read&&kind==='report'&&row.id.startsWith('report:')){
  modal('报告预览',renderPcAssessmentReport(patient(row.patientId),row));return;
 }
 modal((read?'查看':'编辑')+' · '+schemas[kind].title,editor(kind,row,read));bind(document.querySelector('#modal-root'));
}
function editLink(kind,row){return button('详情',kind,row.id,row.patientId,'view')+' '+button('编辑',kind,row.id,row.patientId)+' '+button('删除',kind,row.id,row.patientId,'delete');}
const columns={
 execution:[['patientId','客户／编号'],['cycleId','管理周期'],['planVersion','确认方案版本'],['planItemId','计划事项编号'],['stage','阶段'],['name','执行事项'],['date','安排日期'],['time','安排时间'],['requiredRecord','应提交记录'],['submittedAt','打卡时间'],['status','实际完成情况'],['difficulty','执行困难']],
 followupPlan:[['patientId','客户／编号'],['cycleId','管理周期'],['planVersion','确认方案版本'],['nodeId','计划节点'],['stage','阶段'],['name','随访事项'],['date','计划联系日期'],['time','联系时间'],['owner','真人负责人'],['target','联系对象'],['method','联系方法'],['issues','了解事项'],['support','支持内容'],['requiredRecord','记录要求'],['status','任务状态']],
 contact:[['patientId','客户／编号'],['cycleId','管理周期'],['nodeId','计划节点'],['recordId','实际联系编号'],['date','实际联系日期'],['actualStart','实际开始'],['actualEnd','实际结束'],['owner','记录人'],['method','联系方法'],['minutes','联系分钟'],['result','联系结果'],['text','联系内容与约定'],['next','下次联系日期'],['rescheduledDate','重新联系日期'],['visibility','公开范围'],['confirmedVersion','确认版本'],['publishedAt','发布时间']],
 coordination:[['patientId','客户／编号'],['cycleId','管理周期'],['name','服务事项'],['needs','本人需求'],['owner','负责人员'],['date','约定日期'],['progress','处理进展'],['result','实际结果']],
 report:[['patientId','客户／编号'],['cycleId','管理周期'],['name','报告名称'],['type','报告类型'],['stage','阶段'],['date','评估日期'],['planVersion','采用方案版本'],['outcome','已有结论'],['comment','真人点评'],['version','草稿版本'],['confirmedVersion','确认版本'],['confirmationStatus','确认状态'],['author','记录人'],['deliveryTime','交付时间'],['deliveryChannel','交付渠道'],['explanationResult','讲解结果']],
 score:[['patientId','客户／编号'],['cycleId','管理周期'],['date','评估日期'],['period','回顾周期'],['score','既有执行评分'],['total','评分满分'],['onTime','按时记录'],['completeness','记录核对'],['result','评估结果'],['planVersion','方案版本'],['source','原始来源'],['version','记录版本'],['status','原记录状态']],
 cycle:[['patientId','客户／编号'],['cycleId','管理周期'],['willingness','参与意愿'],['planVersion','确认方案版本'],['start','入组日期'],['end','计划结束日期'],['state','周期状态'],['confirmedBy','入组确认人'],['disposition','评估后安排'],['actualEnd','实际出组日期'],['exitConfirmedBy','出组确认人']]
};
function table(kind,pid='',cid=''){
 const cols=columns[kind].filter(([key])=>!technicalField(key)&&!(inClientWorkspace()&&key==='patientId')),rs=records(kind,pid,cid),caption=schemas[kind].title;
 const cell=(r,key)=>key==='patientId'?'<a class="text-button" href="#client/'+e(r.patientId)+'/overview">'+e(patient(r.patientId)?.name||'客户')+'</a>':key==='cycleId'?display(pcDisplayCycle(cycleFor(r))):display(r[key]);
 const assessmentReport=kind==='report'&&routeInfo(currentRoute).path===PC_ASSESSMENT_REPORT_ROUTE
  ?button(PC_ASSESSMENT_REPORT_TITLE,kind,'',pid,'assessment-report'):'';
 return '<div'+(inClientWorkspace()?' data-ui-customer-scoped':'')+' data-proto-execution-block="'+kind+'" data-pid="'+e(pid)+'" data-cycle="'+e(cid)+'"><div class="inline-actions mb">'+assessmentReport+button('新增'+caption,kind,'',pid)+'</div>'+businessTable(caption,[...cols.map(([,label])=>label),'操作'],rs.map(r=>({id:r.id,patientId:r.patientId,cycleId:r.cycleId,cycle:cycleFor(r),filters:kind==='report'?{reportType:r.type}:{},cells:[...cols.map(([key])=>cell(r,key)),editLink(kind,r)]})),'proto-'+kind+'-'+pid+'-'+cid,'暂无记录',kind==='report'?[reportTypeFilter(rs)]:[])+'</div>';
}

const recordLabels={execution:'患者执行',followupPlan:'主动随访计划',contact:'实际联系',coordination:'服务协调',report:'报告与交付',score:'评分记录',cycle:'管理周期'};
function unifiedTable(kinds,pid='',cid='',caption='业务记录',selected='',focus=''){ 
 const all=kinds.flatMap(kind=>records(kind,pid,cid).map(r=>({kind,r}))).filter(({r})=>!focus||[r.id,r.taskId,r.nodeId,r.recordId,r.sourceRecordId].includes(focus)),inside=inClientWorkspace(),timed=kinds.some(kind=>['execution','followupPlan','contact'].includes(kind)),settings=getServicePrototypeSettings(),reportOnly=kinds.length===1&&kinds[0]==='report';
 const filters=[...(reportOnly?[reportTypeFilter(all.map(({r})=>r))]:[]),...(timed?[{key:'period',label:'时间范围',options:[['','全部日期'],['today','今天'],['week','本周'],['month','本月'],['future','未来']]}]:[]),{key:'kind',label:'记录类型',options:[['','全部'],...kinds.map(k=>[k,recordLabels[k]])],selected},...(!pid?[{key:'customer',label:'客户',options:[['','全部'],...array(context.patients).map(p=>[p.id,p.name+' · '+pcDisplayNumber(p.id)])]}]:[]),{key:'tier',label:'服务档位',options:[['','全部'],...[...new Set([...array(settings.tiers).map(item=>item.name),...all.map(({r})=>r.tier)].filter(Boolean))].map(v=>[v,v])]},{key:'stage',label:'阶段',options:[['','全部'],...[...new Set([...array(settings.stages).map(item=>item.name),...all.map(({r})=>r.stage)].filter(Boolean))].map(v=>[v,v])]},{key:'recordState',label:'状态',options:[['','全部'],...[...new Set([...(kinds.includes('execution')?['待完成','已完成','已过期']:[]),...all.map(({r})=>r.status||r.confirmationStatus||r.state).filter(Boolean)])].map(v=>[v,v])]}];
 const rows=all.map(({kind,r})=>({id:JSON.stringify([r.patientId,r.cycleId,kind,r.id]),patientId:r.patientId,cycleId:r.cycleId,cycle:cycleFor(r),filters:{kind,reportType:kind==='report'?r.type:'',period:timePeriods(r.date),customer:r.patientId,tier:r.tier||'',stage:r.stage||'',recordState:r.status||r.confirmationStatus||r.state||''},cells:[display(recordLabels[kind]),...(!inside?['<a class="text-button" href="#client/'+e(r.patientId)+'/overview">'+e(patient(r.patientId)?.name||'客户')+'</a>']:[]),display(pcDisplayCycle(cycleFor(r))),...(reportOnly?[display(r.type)]:[]),display(r.name||r.type||schemas[kind].title),display(r.stage)+(r.tier?'<small class="block-muted">'+display(r.tier)+'</small>':''),display(kind==='contact'||kind==='report'||kind==='score'?'':r.date)+'<small class="block-muted">'+display(r.time)+'</small>',display(r.submittedAt||(['contact','report','score'].includes(kind)?r.date:'')),display(r.owner||r.author||r.confirmedBy),display(r.status||r.confirmationStatus||r.state),display(r.result||r.text||r.content||r.outcome||r.issues||r.needs),editLink(kind,r)]}));
 const add='<div class="inline-actions"><button type="button" class="btn primary" data-proto-execution="choose-kind" data-kinds="'+e(kinds.join(','))+'" data-pid="'+e(pid)+'">新增记录</button></div>';
 const list=businessTable(caption,['记录类型',...(!inside?['客户']:[]),'管理周期',...(reportOnly?['报告类型']:[]),'事项／标题','阶段／档位','计划日期／时间','实际记录日期','负责人／记录人','状态','内容摘要／反馈','操作'],rows,'proto-unified-'+kinds.join('-')+'-'+pid+'-'+cid,'暂无记录',filters).replace('data-ui-list=','data-ui-status-filter="off" data-ui-list=').replace('</div></div><div class="table-wrap">','</div>'+add+'</div><div class="table-wrap">');
 return '<div'+(inside?' data-ui-customer-scoped':'')+' data-proto-execution-block="unified" data-kinds="'+e(kinds.join(','))+'" data-caption="'+e(caption)+'" data-focus="'+e(focus)+'" data-pid="'+e(pid)+'" data-cycle="'+e(cid)+'">'+list+'</div>';
}

export const CLIENT_FOLLOWUP_HEADERS=['序号','第几天','随访事项','随访时间','随访内容','负责人','状态','操作'];
export const CLIENT_FOLLOWUP_TABLE_HEADERS=['序号','随访时间','随访事项','计划来源','表单分类','随访内容','负责人','随访状态','操作'];
export function clientFollowupPlanView(p,ctx){context=ctx;return {config:clientExecutionPlanConfiguration(p),rows:clientFollowupRows(p)};}
function clientFollowupRows(p,scope){
 const contacts=records('contact',p.id).filter(record=>inAssessmentSourceScope(record,scope)),sourceFormPlan=readClientFormFollowupPlan(p),termination=clientCycleTermination(p);
 const formPlan=inAssessmentSourceScope(sourceFormPlan,scope,{plan:true})?sourceFormPlan:null;
 const sourceConfig=clientExecutionPlanConfiguration(p),config=inAssessmentSourceScope(sourceConfig,scope,{plan:true})?sourceConfig:null;
 const formRows=formPlan?buildFormFollowupNodes(formPlan,{contacts,terminated:isClientCycleTerminated(p),terminatedAt:termination?.terminatedAt||''}):[];
 const formContacts=new Set(formRows.flatMap(row=>row.records.map(record=>record.id)));
 const periodicRows=buildClientFollowupRows(config||{customerId:p.id},contacts.filter(record=>!formContacts.has(record.id)));
 return buildClientFollowupTableRows(periodicRows,formRows);
}
function clientFollowupButton(label,action,pid,node=''){return '<button type="button" class="'+(action==='new'?'btn primary':'text-button')+'" data-client-followup="'+action+'" data-pid="'+e(pid)+'" data-node="'+e(node)+'">'+e(label)+'</button>';}
export function renderPcClientFollowupRecords(p,ctx,itemId='',scope=null){
 context=ctx;currentRoute='client/'+encodeURIComponent(p.id)+'/framework/followups';
 const rows=clientFollowupRows(p,scope).filter(row=>!itemId||row.id===itemId),writable=!scope&&['manager','admin'].includes(ctx.role);
 const filters=[{key:'source',label:'事项来源',options:[['','全部'],['periodic','周期安排'],['form','表单随访'],['contact','补充记录']]},{key:'category',label:'表单分类',options:[['','全部'],...catalogue.categories.map(category=>[category.id,category.name.replace('（通用基本档案）','')])]},{key:'state',label:'随访状态',options:[['','全部'],...[...new Set(rows.map(row=>row.status))].map(v=>[v,v])]},{key:'date',label:'随访日期',options:[['','全部'],...[...new Set(rows.map(row=>row.date).filter(Boolean))].sort().map(date=>[date,date])]}];
 const data=rows.map(row=>({id:row.id,patientId:p.id,filters:{source:row.sourceType,category:row.categoryId,state:row.status,date:row.date},cells:[row.index,e([row.date,row.time].filter(Boolean).join(' ')||'—'),e(row.title),badge(row.sourceLabel,row.sourceType==='form'?'blue':row.sourceType==='contact'?'gray':''),e(row.categoryName||'—'),e(row.content),e(row.owner||p.manager||'—'),badge(row.status,row.status==='逾期未随访'?'red':row.status==='未来待随访'?'gray':row.status==='已随访'?'':'orange'),'<div class="inline-actions">'+(writable?clientFollowupButton('登记随访','add',p.id,row.kind==='plan'?row.id:''):'')+clientFollowupButton('记录','view',p.id,row.id)+'</div>']}));
 const widths=[64,180,180,128,180,320,112,128,180],columns='<colgroup>'+widths.map(width=>'<col style="width:'+width+'px">').join('')+'</colgroup>';
 const table=businessTable('客户随访计划',CLIENT_FOLLOWUP_TABLE_HEADERS,data,'client-followup-table-categories-'+p.id,'暂无已配置的随访计划或实际记录',filters,{actions:writable?'<button type="button" class="btn secondary" data-execution-plan="configure" data-plan-mode="followup" data-pid="'+e(p.id)+'">调整随访计划</button>'+clientFollowupButton('新增随访记录','new',p.id):'',tableClass:'pc-client-followup-table',statusFilter:false,customerScoped:true});
 const back=itemId?'<div class="inline-actions mb"><a class="btn secondary" href="#work/messages">返回消息提醒</a></div>':'';
 return '<div data-client-followup-plan="'+e(p.id)+'">'+back+table.replace(/style="min-width:\d+px"/,'style="min-width:'+widths.reduce((sum,width)=>sum+width,0)+'px"').replace('<thead>',columns+'<thead>').replace('<th>随访时间</th>','<th data-ui-date>随访时间</th>')+'</div>';
}
const contactFollowupSheets=new WeakMap();
function updateClientFollowupSheet(form,p,nodeId){
 const previous=contactFollowupSheets.get(form),drafts=previous?.drafts||new Map();
 if(previous?.nodeId)drafts.set(previous.nodeId,collectContactFollowupItems(form,previous.items));
 const node=clientFollowupRows(p).find(row=>row.kind==='plan'&&row.id===nodeId),formId=node?.sourceType==='form'?node.formId:'',definition=formId?readFormFollowup(formId):null;
 const sourceItems=formId?(Array.isArray(node.items)&&node.items.length?node.items:definition?.items||[]):[];
 const requirements=node?.itemRequirements||{},items=sourceItems.map(item=>Object.hasOwn(requirements,item.sourceFieldId)?{...item,standard:readable(requirements[item.sourceFieldId])}:item);
 const host=form.querySelector('[data-client-followup-sheet]');
 if(host)host.innerHTML=renderContactFollowupItems(items,{values:drafts.get(nodeId)||{}});
 const text=form.elements.namedItem('text');if(text)text.required=!items.length;
 form.toggleAttribute('data-current-wide',!!items.length);
 contactFollowupSheets.set(form,{nodeId,formId,items,drafts});
}
function openClientFollowupEditor(p,nodeId=''){
 const nodes=clientFollowupRows(p).filter(row=>row.kind==='plan'),now=new Date(),actual=localPlanDate(now)+'T'+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 modal('新增随访记录','<form data-client-followup-form="'+e(p.id)+'"><div class="grid2">'+field('实际随访时间','actualStart',actual,'datetime-local',{required:true})+select('联系结果','result',['已联系','未接通','客户改期'],'已联系')+field('记录人','owner',p.manager||'','text',{required:true})+field('联系方式','method','企业微信')+'</div>'+select('关联方案节点','nodeId',[['','不关联，作为补充随访'],...nodes.map(node=>[node.id,'第'+node.day+'天 · '+node.title])],nodeId)+'<div data-client-followup-sheet></div>'+field('随访内容','text','','textarea',{required:true})+field('后续约定','nextAgreement','','textarea')+'<div class="form-actions"><button type="button" class="btn secondary" data-client-followup="close">取消</button><button type="submit" class="btn primary">保存随访记录</button></div></form>');
 const form=document.querySelector('[data-client-followup-form]');if(form)updateClientFollowupSheet(form,p,nodeId);
}
const followupRoots=new WeakSet();
function mountClientFollowupActions(root){
 for(const host of [root,document.querySelector('#modal-root')])if(host&&!followupRoots.has(host)){
  followupRoots.add(host);
  host.addEventListener('change',event=>{const control=event.target.closest('[name="nodeId"]'),form=control?.closest('[data-client-followup-form]'),p=form&&patient(form.dataset.clientFollowupForm);if(p)updateClientFollowupSheet(form,p,control.value);});
  host.addEventListener('click',event=>{
   const b=event.target.closest('[data-client-followup]');if(!b)return;event.preventDefault();
   if(b.dataset.clientFollowup==='close'){closeModal();return;}
   const p=patient(b.dataset.pid);if(!p)return;
   if(['new','add'].includes(b.dataset.clientFollowup)){if(['manager','admin'].includes(context.role))openClientFollowupEditor(p,b.dataset.node);return;}
   const row=clientFollowupRows(p).find(row=>row.id===b.dataset.node);if(!row)return;
   modal('实际随访记录',businessTable(row.title,['实际随访时间','联系结果','随访内容','记录人','后续约定','操作'],row.records.map(record=>({id:record.id,cells:[e((record.actualStart||[record.date,record.time].filter(Boolean).join(' ')).replace('T',' ')),e(record.result||record.status||'已记录'),e(record.text||record.issues||''),e(record.owner||record.author||'—'),e(record.nextAgreement||record.next||'—'),editLink('contact',record)]})),'client-followup-history-'+p.id,'暂无实际随访记录'));bind(document.querySelector('#modal-root'));
  });
  host.addEventListener('submit',event=>{
   const form=event.target.closest('[data-client-followup-form]');if(!form)return;event.preventDefault();
   const p=patient(form.dataset.clientFollowupForm);if(!p||!['manager','admin'].includes(context.role))return;
   const data=Object.fromEntries(new FormData(form).entries()),config=clientExecutionPlanConfiguration(p),sheet=contactFollowupSheets.get(form);
   if(sheet?.nodeId!==(data.nodeId||'')){toast('随访表单已变化，请重新选择');return;}
   const values=sheet?.items?.length?collectContactFollowupItems(form,sheet.items):null;
   if(values&&data.result==='已联系'&&!Object.values(values).some(value=>value.trim())){toast('请填写本次随访记录');return;}
   if(values&&!data.text?.trim())data.text=sheet.items.filter(item=>values[item.id]).map(item=>item.label+'：'+values[item.id]).join('；')||(data.result||'');
   if(!data.text?.trim()||!data.owner?.trim()||!Number.isFinite(new Date(data.actualStart).getTime())){toast('请填写实际时间、记录人和随访内容');return;}
   if(new Date(data.actualStart)>new Date()){toast('实际随访时间不能晚于当前时间');return;}
   const node=data.nodeId?clientFollowupRows(p).find(row=>row.kind==='plan'&&row.id===data.nodeId):null;
   if(data.nodeId&&!node){toast('方案节点已更新，请重新选择');return;}
   const identity=node?.sourceType==='form'?{cycleId:node.cycleId,planId:node.planId,planVersion:node.planVersion}:{cycleId:config?.cycleId||p.cycle?.id||'',planId:config?.planId||'',planVersion:config?.version||''};
   const record={...Object.fromEntries(Object.entries(data).filter(([key])=>!key.startsWith('followup-record:'))),...(values?{formId:sheet.formId,formFollowupItems:JSON.parse(JSON.stringify(sheet.items)),formFollowupValues:values}:{}),id:'contact-manual-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),patientId:p.id,...identity,date:data.actualStart.slice(0,10),time:data.actualStart.slice(11,16),nodeId:node?.id||'',status:data.result==='已联系'?'已完成':'待跟进'};
   try{saveRecord('contact',record);}catch{toast('未保存，请保留当前输入并重试');return;}
   closeModal();window.dispatchEvent(new Event('demo-change'));toast('随访记录已保存');
  });
 }
}
export function renderPcClientAssessmentRecords(p,ctx){context=ctx;currentRoute='client/'+encodeURIComponent(p.id)+'/assessment';return unifiedTable(['report','score','cycle'],p.id,'','评估记录');}
const operationKinds={'execution-record':'execution','followup-handle':'contact','service-coordination':'coordination','cycle-report':'report','cycle-handle':'cycle'};
function routeInfo(route){const [path,query='']=String(route).split('?');return {path,params:new URLSearchParams(query),parts:path.split('/')};}
const ASSESSMENT_TABS=[['overview','周期评估'],['report','周期报告与交付'],['score','评分历史'],['cycle','管理周期']];
const ASSESSMENT_ROUTES={overview:'assessments',report:PC_ASSESSMENT_REPORT_ROUTE,score:'assessments/scores',cycle:'assessments/cycles'};
function assessmentPage(route,ctx){
 const {path,params,parts}=routeInfo(route),routeKind=Object.entries(ASSESSMENT_ROUTES).find(([,target])=>target===path)?.[0],selected=routeKind&&routeKind!=='overview'?routeKind:ASSESSMENT_TABS.some(([id])=>id===params.get('tab'))?params.get('tab'):'overview';
 const scoped=path.startsWith('assessments/record/'),pid=scoped?decodeURIComponent(parts[2]||''):params.get('customer')||'',cid=scoped?decodeURIComponent(parts[3]||''):params.get('cycle')||'';
 const patients=pid?array(ctx.patients).filter(p=>p.id===pid):array(ctx.patients);
 if(scoped&&!existingAssessmentRows(patients).some(row=>row.cycleId===cid))return '<div class="pc-title"><h1>周期评估</h1><a class="btn secondary" href="#assessments">返回评估列表</a></div><section class="card empty">当前客户范围内无此周期评估</section>';
 const nav='';if(scoped)return '<div class="pc-title"><h1>'+e(patient(pid)?.name||pid)+' · 周期评估记录</h1><a class="btn secondary" href="#assessments">返回评估列表</a></div>'+unifiedTable(['report','score','cycle'],pid,cid,'周期评估记录');
 if(selected==='overview'){const html=renderPcBusinessList(scoped?path:'assessments',patients,ctx.db);return scoped?html.replace(/(<div class="pca-heading">[\s\S]*?<\/div>)/,'$1'+nav):html.replace('<h1>评估管理</h1>','<h1>周期评估</h1>');}
 return '<div class="pc-title"><h1>'+e(scoped?(patient(pid)?.name||pid)+' · 评估档案':ASSESSMENT_TABS.find(([id])=>id===selected)?.[1]||'评估管理')+'</h1>'+(scoped?'<a class="btn secondary" href="#assessments">返回评估列表</a>':'')+'</div>'+nav+table(selected,pid,cid);
}
function executionPage(route,ctx){const {path,params}=routeInfo(route),execution=path==='execution/patients',pid=params.get('customer')||'',cid=params.get('cycle')||'';return '<div class="pc-title"><h1>'+(execution?'客户执行跟进':'健管师跟踪随访')+'</h1>'+((params.get('task')||params.get('record'))?'<a class="btn secondary" href="#'+(execution?'execution/patients':'followups/today')+'">查看全部事项</a>':'')+'</div>'+unifiedTable(execution?['execution','coordination']:['followupPlan','contact','coordination'],pid,cid,execution?'患者执行与服务跟进':'随访与实际联系','',params.get('task')||params.get('record')||'');}
export function renderExecutionPrototype(route,ctx){context=ctx;currentRoute=route;const {path,params}=routeInfo(route),key=path.replace('page-requirements/',''),kind=operationKinds[key];
 if(Object.values(ASSESSMENT_ROUTES).includes(path)||path.startsWith('assessments/record/'))return assessmentPage(route,ctx);
 if(path==='execution/patients'||/^followups\/(today|week|month)$/.test(path))return executionPage(route,ctx);
 if(/^followups\/(task|history)\//.test(path)){const parts=path.split('/'),taskId=parts[1]==='task'?decodeURIComponent(parts[2]||''):'',q=array(ctx.db?.queue).find(q=>q.id===taskId),pid=parts[1]==='history'?decodeURIComponent(parts[2]||''):q?.patientId||'';if(!patient(pid))return '<section class="card empty">未找到可查看的随访事项</section>';return '<div class="pc-title"><h1>'+e(patient(pid)?.name||'')+' · '+(taskId?'本次随访事项':'随访记录')+'</h1><a class="btn secondary" href="#followups/today">返回随访列表</a></div>'+unifiedTable(['followupPlan','contact','coordination'],pid,q?.cycleId||'',taskId?'本次随访事项':'本人随访记录','',taskId);}
 if(!kind||!path.startsWith('page-requirements/'))return null;
 const pid=params.get('pid')||'',from=params.get('from')||({execution:'execution/patients',contact:'followups/today',coordination:'execution/patients',report:'assessments',cycle:'care/plan'}[kind]);
 return '<div class="pc-title"><h1>'+e(schemas[kind].title)+'</h1><a class="btn secondary" href="#'+e(from)+'">返回业务列表</a></div><div data-proto-execution-page>'+unifiedTable(kind==='contact'?['followupPlan','contact','coordination']:[kind],pid,'',schemas[kind].title)+'</div>';
}
function refreshBlocks(root){root.querySelectorAll('[data-proto-execution-block]').forEach(block=>{block.outerHTML=block.dataset.protoExecutionBlock==='unified'?unifiedTable(block.dataset.kinds.split(','),block.dataset.pid,block.dataset.cycle,block.dataset.caption,'',block.dataset.focus||''):table(block.dataset.protoExecutionBlock,block.dataset.pid,block.dataset.cycle);});bind(root);enhancePcUi(root);}
function bind(root){if(!root)return;root.querySelectorAll('[data-proto-execution]').forEach(b=>{if(b.dataset.protoBound)return;b.dataset.protoBound='1';b.addEventListener('click',()=>{
 const action=b.dataset.protoExecution,kind=b.dataset.kind,id=b.dataset.record,pid=b.dataset.pid;
 if(action==='close'){closeModal();return;}
 if(action==='assessment-report'){modal('报告预览',renderPcAssessmentReport(patient(pid),{},true));return;}
 if(action==='preview-report'){const original=records('report').find(v=>v.id===id)||{},form=b.closest('form'),row={...original};for(const [key]of flat('report')){const control=form?.elements.namedItem('proto_'+key);if(control&&typeof original[key]!=='object')row[key]=control.value;}modal('报告预览',original.id?.startsWith('report:')?renderPcAssessmentReport(patient(row.patientId),row):'<article class="original-text"><h2>'+e(row.name||'健康管理报告')+'</h2>'+reportDetails(row,true)+'</article>');return;}
 if(action==='choose-kind'){const kinds=(b.dataset.kinds||'execution').split(',');modal('新增记录',select('记录类型','prototype-record-kind',kinds.map(k=>[k,recordLabels[k]]),kinds[0])+'<div class="form-actions"><button type="button" class="btn primary" data-proto-execution="confirm-kind" data-pid="'+e(pid)+'">继续</button></div>');bind(document.querySelector('#modal-root'));return;}
 if(action==='confirm-kind'){const chosen=document.querySelector('[name=prototype-record-kind]')?.value;if(chosen)openEditor(chosen,'',pid);return;}
 if(action==='delete'){const row=records(kind).find(r=>r.id===id);if(row){modal('删除记录','<p>确认删除？</p><div class="form-actions"><button type="button" class="btn primary" data-proto-execution="delete-confirm" data-kind="'+e(kind)+'" data-record="'+e(id)+'">确认删除</button><button class="btn secondary" type="button" data-proto-execution="close">取消</button></div>');bind(document.querySelector('#modal-root'));}return;}
 if(action==='delete-confirm'){saveRecord(kind,{id,deleted:true});closeModal();refresh();toast('已删除');return;}
 openEditor(kind,id,pid,action==='view');
 });});root.querySelectorAll('form[data-proto-execution-form]').forEach(f=>{if(f.dataset.protoBound)return;f.dataset.protoBound='1';f.addEventListener('submit',ev=>{ev.preventDefault();const kind=f.dataset.protoExecutionForm,id=f.dataset.id||'prototype-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6),old=records(kind).find(r=>r.id===id)||{},data=new FormData(f),record={...old,id};for(const [key]of flat(kind))record[key]=value(data.get('proto_'+key));if(kind==='contact'&&Array.isArray(old.formFollowupItems))record.formFollowupValues=collectContactFollowupItems(f,old.formFollowupItems);saveRecord(kind,record);closeModal();refresh();toast('已保存');});});}
function addCellLinks(root,tableId,kind){const tableNode=root.querySelector('table[data-ui-list="'+tableId+'"]');if(!tableNode)return;tableNode.querySelectorAll('tbody tr[data-row-key]').forEach((tr,i)=>{let ids=[];try{ids=JSON.parse(tr.dataset.rowKey);}catch{}const pid=tr.dataset.patientId||ids[0]||'',r=kind==='execution'?records(kind,pid).find(x=>x.id==='task:'+pid+':'+ids[1])||records(kind,pid)[i]:records(kind,pid,tr.dataset.cycleId)[0];const op=tr.querySelector('td[data-ui-operation]')||tr.lastElementChild;if(op&&r&&!op.querySelector('[data-proto-execution]'))op.insertAdjacentHTML('beforeend',' '+button('完整字段',kind,r.id,pid,'view')+' '+button('编辑',kind,r.id,pid));});}
export function mountExecutionPrototype(root,route,ctx){context=ctx;currentRoute=route;const {path,parts}=routeInfo(route),host=root.querySelector('.pc-content');if(!host)return;
 mountClientFollowupActions(root);
 refresh=()=>refreshBlocks(root);
 const client=parts[0]==='client'?parts[1]:'',pid=parts[0]==='assessments'&&parts[1]==='record'?parts[2]:client,cid=parts[0]==='assessments'&&parts[1]==='record'?parts[3]:'';
 if(path==='execution/patients'){addCellLinks(root,'pc-patient-execution','execution');const th=root.querySelector('th[data-framework-gap="daily_link"]');if(th){th.textContent='方案每日要求关联';th.removeAttribute('data-framework-gap');const idx=[...th.parentElement.children].indexOf(th);th.closest('table').querySelectorAll('tbody tr[data-row-key]').forEach(tr=>{tr.children[idx].innerHTML='<a class="text-button" href="#client/'+e(tr.dataset.patientId)+'/plan?section=execution">查看执行计划</a>';});}}
 if(Object.values(ASSESSMENT_ROUTES).includes(path)||parts[0]==='assessments'&&parts[1]==='record'){
  addCellLinks(root,'pc-cycle-assessments','report');
  root.querySelectorAll('th[data-framework-gap="score_history"]').forEach(th=>{th.textContent='本人评分历史与状态';th.removeAttribute('data-framework-gap');const idx=[...th.parentElement.children].indexOf(th);th.closest('table').querySelectorAll('tbody tr[data-row-key]').forEach(tr=>{tr.children[idx].innerHTML='<a class="text-button" href="#assessments/scores?customer='+encodeURIComponent(tr.dataset.patientId||'')+'&cycle='+encodeURIComponent(tr.dataset.cycleId||'')+'">查看评分历史</a>';});});
 }
 if(client&&parts[2]==='framework'&&parts[3]==='execution'&&!host.querySelector('[data-client-prototype]'))host.insertAdjacentHTML('beforeend','<div data-proto-execution-supplement>'+table('execution',client)+'</div>');
 bind(root);
}
