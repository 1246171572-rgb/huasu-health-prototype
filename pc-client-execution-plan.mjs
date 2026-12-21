import {openExecutionEvaluation} from './plan-execution-evaluation.mjs';
import {e,badge,field,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {CLIENT_FOLLOWUP_TASKS} from './pc-client-followup-plan-model.mjs';
import {isClientArchiveReadonly} from './pc-client-edit-policy.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {readPrototypeArchiveRows,prototypeArchiveGlobalContext} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';
import {EXECUTION_PLAN_KEY,EXECUTION_PLAN_COLUMNS,localPlanDate,executionPlanExample,normalizeExecutionPlan,expandExecutionPlan,exampleExecutionRecords,buildExecutionPlan} from './pc-client-execution-plan-model.mjs';
import {INTERVENTION_EXECUTION_ROWS,interventionPreviewToday,isInterventionPreviewCase} from './intervention-execution-preview.mjs';
import {clientCycleStatus} from './pc-client-enrollment.mjs';
import {submittedCheckinRows} from './pc-client-checkin-model.mjs';
import {executionRecordContent,executionRecordDetails} from './pc-execution-record-details.mjs';
import {assessmentSourceScope,inAssessmentSourceScope} from './pc-assessment-source-scope.mjs';

// Columns for the separate multi-customer execution list.
export const CLIENT_EXECUTION_PLAN_HEADERS=['序号','第几天','干预类型','执行事项','应做事项与提交内容','计划日期／截止','状态','打卡时间','操作'];
const executionColumns=[EXECUTION_PLAN_COLUMNS[0],'日期','时间',...EXECUTION_PLAN_COLUMNS.slice(3),'类型'];
const sampleIds=new Set(['p1','mobile-diabetes-preview']);
const frequencies={once:'仅一次',daily:'每天',weekly:'每周',monthly:'每月',end:'周期末'};
const bound=new WeakSet();
let current=null;
function read(){try{return JSON.parse(globalThis.localStorage?.getItem(EXECUTION_PLAN_KEY)||'{}');}catch{return {};}}
function configuration(p){
 const saved=read()[p.id];if(saved){try{return normalizeExecutionPlan(saved);}catch{return null;}}
 if(p.demoExecutionPlan&&p.demoExecutionPlan.cycleId===p.cycle?.id)return normalizeExecutionPlan(p.demoExecutionPlan);
 if(!sampleIds.has(p.id))return null;
 const config=executionPlanExample(p.id),pack=readPrototypeArchiveRows('packages',prototypeArchiveGlobalContext()).find(row=>row.grade==='非医疗级'&&row.status!=='停用');
 if(pack){config.packageName=pack.name;config.rights=pack.snapshot||pack.projects;const days=String(pack.validity||'').match(/^(\d+)\s*天$/);if(days&&Number(days[1])>0&&Number(days[1])<=3660)config.duration=Number(days[1]);}
 return normalizeExecutionPlan(config);
}
export function clientPlanSubmittedExamples(p){
 try{const saved=JSON.parse(globalThis.localStorage?.getItem('pc-prototype-clients-20261107')||'{}');if(Object.hasOwn(saved,p.id+'::execution'))return [];}catch{}
 const config=configuration(p);if(!config?.displayMock)return [];
 const items=expandExecutionPlan(config),byId=new Map(items.map(item=>[item.id,item]));
 return exampleExecutionRecords(config,items).filter(record=>new Date(record.submittedAt).getTime()<=Date.now()).map(record=>({...record,title:byId.get(record.planItemId)?.title||'健康打卡',taskId:byId.get(record.planItemId)?.taskId}));
}
export function clientExecutionPlanConfiguration(p){return configuration(p);}
const patientCheckins=p=>JSON.parse(globalThis.localStorage?.getItem('patient-checkin-business-v1:'+p.id)||'{}').checkinMock?.records||[];
export function clientExecutionPlanView(p,records){const config=configuration(p);if(!config)return {config:null,rows:[]};return {config,rows:buildExecutionPlan(config,[...(records||[]),...patientCheckins(p),...clientPlanSubmittedExamples(p)])};}
export function executionPreviewView(patient,records,includeIntervention=true){
 const view=clientExecutionPlanView(patient,records);
 if(!includeIntervention||!isInterventionPreviewCase(patient)||!view.config?.displayMock||clientCycleStatus(patient)!=='managing')return view;
 const tasks=INTERVENTION_EXECUTION_ROWS.map(row=>({...row,id:'intervention-'+row.id}));
 const today=interventionPreviewToday();
 const actual=patientCheckins(patient);
 const interventionRows=expandExecutionPlan({...view.config,tasks}).map(row=>{
  const period=row.date<today?'past':row.date===today?'today':'future';
  const record=actual.filter(item=>item.planItemId===row.id&&item.date===row.date).sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)))[0];
  const status=record?'已完成':period==='future'?'未来待执行':period==='today'?'今日待完成':'逾期未完成';
  return {...row,period,status,week:Math.ceil(row.day/7),submittedAt:record?.submittedAt||'',record:record||null};
 });
 const rows=[...view.rows,...interventionRows].sort((a,b)=>a.dueAt.localeCompare(b.dueAt));
 return {...view,rows:rows.map((row,index)=>({...row,index:index+1}))};
}
function statusClass(status){return status==='逾期未完成'?'red':status==='逾期已补交'||status==='今日待完成'?'orange':status==='未来待执行'?'gray':'';}
const button=(text,action,pid,extra='')=>'<button type="button" class="'+(action==='configure'?'btn secondary':'text-button')+'" data-execution-plan="'+action+'" data-pid="'+e(pid)+'" '+extra+'>'+e(text)+'</button>';
const uploadLabel='临时上传';
function temporaryUploads(patient,records){
 return submittedCheckinRows(records.filter(record=>!record.planItemId&&[record.patientId,record.customerId].every(id=>!id||id===patient.id)))
  .map(record=>({...record,id:record.id||record.recordId||record.sourceRecordId,title:record.title||record.name||uploadLabel}));
}
export function renderClientExecutionPlan(p,records=[],itemId='',planName=''){
 const {config,rows}=executionPreviewView(p,records,Boolean(planName));
 const uploads=itemId?[]:temporaryUploads(p,records);
 if(!config&&!uploads.length)return '<section class="card"><div class="pc-list-toolbar"><h2>健康管理执行计划</h2>'+button('配置执行计划','configure',p.id)+button('今日方案执行评估','evaluation',p.id)+'</div><div class="empty">暂无已配置的执行计划</div></section>';
 const counts={complete:rows.filter(r=>['已完成','逾期已补交'].includes(r.status)).length,overdue:rows.filter(r=>r.status==='逾期未完成').length,today:rows.filter(r=>r.status==='今日待完成').length,future:rows.filter(r=>r.status==='未来待执行').length};
 const statuses=[...new Set([...rows.map(row=>row.status),...(uploads.length?[uploadLabel]:[])])];
 const filters=[{key:'period',label:'时间范围',options:[['','全部'],['past','今天以前'],['today','今天'],['future','未来']]},{key:'planStatus',label:'执行情况',options:[['','全部'],...statuses.map(status=>[status,status===uploadLabel?'已上传':status])]}];
 if(config)filters.splice(1,0,{key:'week',label:'计划周次',options:[['','全部'],...Array.from({length:Math.ceil(config.duration/7)},(_,i)=>[String(i+1),'第'+(i+1)+'周'])]});
 const interventionTypes=[...new Map(rows.filter(row=>row.category).map(row=>[row.category,row.type]))];
 if(interventionTypes.length)filters.unshift({key:'intervention',label:'干预类型',options:[['','全部'],...interventionTypes]});
 const planLink=planName?'<span>当前方案：<a class="text-button" href="#client/'+encodeURIComponent(p.id)+'/plan/preview">'+e(planName)+'</a></span>':'';
 const summary=config?'<div class="cep-plan-summary"><div>'+planLink+'<span>服务包：'+e(config.packageName)+'</span><span>计划周期：'+e(config.start)+' 至 '+e(config.end)+'（'+config.duration+'天）</span></div><div class="pc-list-context"><span>已完成 '+counts.complete+'</span><span>逾期未完成 '+counts.overdue+'</span><span>今日待完成 '+counts.today+'</span><span>未来待执行 '+counts.future+'</span></div></div>':'';
 const entries=rows.filter(row=>!itemId||row.id===itemId).map(r=>{
  const title=r.category==='08'?'<a class="text-button" href="#client/'+encodeURIComponent(p.id)+'/framework/medication">'+e(r.title)+'</a>':button(r.title,'detail',p.id,'data-item="'+e(r.id)+'"');
  return {id:r.id,patientId:p.id,sortAt:r.dueAt,filters:{period:r.period,week:String(r.week),planStatus:r.status,intervention:r.category||''},cells:[
   '第'+r.day+'天',e(r.date),e(r.time),title,e(r.requiredRecord||'—'),e(r.submissionMethod||r.method||(r.category==='08'?'打卡':'—')),badge(r.status,statusClass(r.status)),'计划'
  ]};
 });
 const today=localPlanDate(new Date());
 for(const upload of uploads){
  const date=upload.submittedAt.slice(0,10),time=upload.submittedAt.slice(11,16);
  entries.push({id:'upload:'+upload.id,patientId:p.id,sortAt:upload.submittedAt.replace(' ','T'),filters:{period:date<today?'past':date===today?'today':'future',planStatus:uploadLabel},cells:[
   '—',e(date),e(time||'—'),button(upload.title,'upload-detail',p.id,'data-item="'+e(upload.id)+'"'),'—',e(upload.submissionMethod||upload.method||'—'),badge('已上传','blue'),'临时'
  ]});
 }
 entries.sort((left,right)=>left.sortAt.localeCompare(right.sortAt));
 const actions=(itemId?'<a class="btn secondary" href="#work/messages">返回消息提醒</a>':'')+button(config?'调整计划':'配置执行计划','configure',p.id)+button('今日方案执行评估','evaluation',p.id);
 const title=(config?config.duration+'天':'')+'健康管理执行计划';
 return '<div data-client-execution-plan="'+e(p.id)+'">'+businessTable(title,executionColumns,entries,'client-execution-plan-'+p.id,itemId?'暂无对应执行事项':'暂无已配置事项',filters,{actions,beforeTable:summary,tableClass:'pca-table cep-table',statusFilter:false,customerScoped:true,sequence:false,minWidth:750})+'</div>';
}
function taskRow(task,i){return '<tr data-plan-task-row data-task-id="'+e(task.id)+'" data-task-index="'+i+'"><td><input aria-label="事项标题" name="title_'+i+'" required value="'+e(task.title)+'"></td><td><textarea aria-label="应做事项" name="content_'+i+'" rows="2">'+e(task.content||'')+'</textarea></td><td><input aria-label="应提交记录" name="required_'+i+'" value="'+e(task.requiredRecord||'')+'"></td><td><select aria-label="频次" name="frequency_'+i+'">'+Object.entries(frequencies).map(([key,label])=>'<option value="'+key+'"'+(key===task.frequency?' selected':'')+'>'+label+'</option>').join('')+'</select></td><td><input aria-label="首次天数" name="day_'+i+'" type="number" min="1" required value="'+task.day+'"></td><td><input aria-label="截止时间" name="time_'+i+'" type="time" required value="'+e(task.time)+'"></td><td><button type="button" class="text-button" data-execution-plan="remove-task">删除</button></td></tr>';}
function editor(p,mode='execution'){
 const config=configuration(p)||executionPlanExample(p.id),tasks=mode==='followup'?config.followupTasks||CLIENT_FOLLOWUP_TASKS:config.tasks;
 modal(mode==='followup'?'随访计划配置':'执行计划配置','<form data-execution-plan-config="'+e(p.id)+'" data-plan-mode="'+mode+'"><div class="grid3">'+field('服务包名称','packageName',config.packageName,'text',{required:true})+field('计划开始日期','start',config.start,'date',{required:true})+field('服务周期（天）','duration',config.duration,'number',{required:true})+'</div>'+field('服务权益说明','rights',config.rights,'textarea')+'<div class="inline-actions mb"><button type="button" class="btn secondary" data-execution-plan="add-task">新增事项</button></div><div class="cep-config-scroll"><table class="pc-standard-list" data-ui-detail><thead><tr><th>事项标题</th><th>应做事项</th><th>应提交记录</th><th>频次</th><th>首次第几天</th><th>截止时间</th><th>操作</th></tr></thead><tbody>'+tasks.map(taskRow).join('')+'</tbody></table></div><div class="form-actions"><button class="btn secondary" type="button" data-execution-plan="close">取消</button><button class="btn primary" type="submit">保存计划</button></div></form>');
}
function handleClick(event){
 const b=event.target.closest('[data-execution-plan]');if(!b||!current)return;
 if(isClientArchiveReadonly(current.route))return;
 const form=b.closest('[data-execution-plan-config]');
 if(b.dataset.executionPlan==='remove-task'){b.closest('[data-plan-task-row]')?.remove();return;}
 if(b.dataset.executionPlan==='add-task'&&form){const i=Date.now(),task={id:'manual-'+i,title:'新增事项',content:'',requiredRecord:'',frequency:'once',day:1,time:'18:00'};form.querySelector('tbody').insertAdjacentHTML('beforeend',taskRow(task,i));enhancePcUi(document.querySelector('#modal-root'));return;}
 const p=current.context.patients.find(p=>p.id===b.dataset.pid);
 if(b.dataset.executionPlan==='close'){closeModal();return;}
 if(!p)return;event.preventDefault();
 if(b.dataset.executionPlan==='evaluation'){const date=localPlanDate(new Date());const {rows}=executionPreviewView(p,current.records(p),true);openExecutionEvaluation(p,rows.filter(row=>row.date===date),date);return;}
 if(b.dataset.executionPlan==='configure'){editor(p,b.dataset.planMode||'execution');return;}
 if(b.dataset.executionPlan==='upload-detail'){
  const scope=assessmentSourceScope(new URLSearchParams(current.route.split('?')[1]||''));
  const upload=temporaryUploads(p,current.records(p).filter(row=>inAssessmentSourceScope(row,scope))).find(row=>row.id===b.dataset.item);
  if(!upload)return;
  modal(upload.title,'<div class="pc-commerce cep-detail-content"><table class="pc-detail-table" data-ui-detail><tbody><tr><th>提交时间</th><td>'+e(upload.submittedAt.replace('T',' '))+'</td></tr><tr><th>已提交内容</th><td>'+e(executionRecordContent(p,upload))+'</td></tr></tbody></table>'+executionRecordDetails(p,upload)+'</div><div class="form-actions"><button type="button" class="btn secondary" data-execution-plan="close">关闭</button></div>');
  return;
 }
 if(b.dataset.executionPlan==='detail'){
  const records=current.records(p),{config,rows}=executionPreviewView(p,records),r=rows.find(item=>item.id===b.dataset.item);if(!r)return;
  modal(r.title,'<div class="pc-commerce cep-detail-content"><table class="pc-detail-table" data-ui-detail aria-label="执行事项详情"><tbody>'+[['计划周期',config.start+' 至 '+config.end],['执行节点','第'+r.day+'天 · 第'+r.week+'周'],['计划截止',r.date+' '+r.time],['执行频次',frequencies[r.frequency]],['干预类型',r.type||'—'],['应做事项',r.content],['应提交内容',r.requiredRecord],['完成状态',r.status],['实际提交时间',r.submittedAt?.replace('T',' ')||'—'],['已提交内容',r.record?.value||r.record?.actualValue||'暂无对应提交记录']].map(([label,value])=>'<tr><th>'+e(label)+'</th><td>'+e(value)+'</td></tr>').join('')+'</tbody></table></div><div class="form-actions"><button type="button" class="btn secondary" data-execution-plan="close">关闭</button></div>');
 }
}
function handleSubmit(event){
 const form=event.target.closest('form[data-execution-plan-config]');if(!form||!current)return;event.preventDefault();if(isClientArchiveReadonly(current.route))return;
 const p=current.context.patients.find(p=>p.id===form.dataset.executionPlanConfig);if(!p)return;
 const old=configuration(p)||executionPlanExample(p.id),data=new FormData(form),duration=Number(data.get('duration'));
 try{
  const mode=form.dataset.planMode,original=mode==='followup'?old.followupTasks||CLIENT_FOLLOWUP_TASKS:old.tasks;
  const tasks=[...form.querySelectorAll('[data-plan-task-row]')].map(row=>{const i=row.dataset.taskIndex,task=original.find(task=>task.id===row.dataset.taskId)||{id:row.dataset.taskId};return {...task,title:String(data.get('title_'+i)),content:String(data.get('content_'+i)||''),requiredRecord:String(data.get('required_'+i)||''),frequency:String(data.get('frequency_'+i)),day:data.get('frequency_'+i)==='end'?duration:Number(data.get('day_'+i)),time:String(data.get('time_'+i))};});
  const validated=normalizeExecutionPlan({...old,packageName:String(data.get('packageName')).trim(),rights:String(data.get('rights')||''),duration,start:String(data.get('start')),tasks});
  const config=mode==='followup'?{...validated,tasks:old.tasks,followupTasks:validated.tasks}:validated;
  const saved=read();saved[p.id]=config;localStorage.setItem(EXECUTION_PLAN_KEY,JSON.stringify(saved));closeModal();window.dispatchEvent(new Event('demo-change'));toast('计划已保存');
 }catch(error){toast(error.message||'计划未保存，请核对输入');}
}
export function mountClientExecutionPlan(root,route,context,records){
 current={route,context,records};
 for(const host of [root,document.querySelector('#modal-root')])if(host&&!bound.has(host)){host.addEventListener('click',handleClick);host.addEventListener('submit',handleSubmit);bound.add(host);}
 if(root?.querySelector('[data-client-execution-plan]'))enhancePcUi(root);
}
