import {catalogue} from './archive-indicator-config-model.mjs';
import {addPlanDays,EXECUTION_PLAN_COLUMNS,expandExecutionPlan} from './pc-client-execution-plan-model.mjs';
import {FOLLOWUP_PLAN_COLUMNS} from './pc-client-followup-plan-model.mjs';
import {learningContentFor} from './patient-learning-content.mjs';
import {badge,e} from './ui.mjs?v=20261028c';

// Fixed preview period and status snapshot.
const start='2026-11-01',duration=30,snapshot='2026-11-11T08:00';
export const CLIENT_SCHEDULE_PREVIEW_PERIOD=Object.freeze({start,end:addPlanDays(start,duration-1),duration});
export const supportsClientSchedulePreview=(customerId,templateId)=>customerId==='mobile-diabetes-preview'&&templateId==='ast_0f3c96fd5804';
const executionStates={
 done:{label:'已执行',tone:''},
 overdue:{label:'逾期未完成',tone:'orange'},
 upcoming:{label:'未到时间',tone:'blue'},
};
const followupStates={
 ...executionStates,
 done:{label:'已随访',tone:''},
 overdue:{label:'逾期未随访',tone:'orange'},
};
export const CLIENT_SCHEDULE_PREVIEW_MODULES=catalogue.categories.filter(category=>category.id>='03'&&category.id<='11');

export const clientSchedulePreviewModule=id=>CLIENT_SCHEDULE_PREVIEW_MODULES.find(module=>module.id===id)||CLIENT_SCHEDULE_PREVIEW_MODULES[0];

export function renderClientSchedulePreviewNav(type,href,link,selected,{moduleParam='module',toggleAction=''}={}){
 const modulesId=`client-${type}-preview-modules`;
 const moduleLabel=type==='followup'?'随访模块':'执行模块';
 const toggle=toggleAction?`data-act="${e(toggleAction)}"`:'data-client-schedule-toggle';
 return `<div class="arc-client-execution-nav">
  <div class="arc-client-execution-nav-head">${link}<button type="button" ${toggle} aria-label="${moduleLabel}" aria-controls="${modulesId}" aria-expanded="${!!selected}"><span aria-hidden="true"></span></button></div>
  <div id="${modulesId}" class="arc-client-execution-nav-items" ${selected?'':'hidden'}>
   ${CLIENT_SCHEDULE_PREVIEW_MODULES.map(module=>`<a href="${e(href)}&amp;${e(moduleParam)}=${module.id}" ${module===selected?'aria-current="page"':''}>${e(module.name)}</a>`).join('')}
  </div>
 </div>`;
}

export function toggleSchedulePreviewNav(button){
 const items=button.closest('.arc-client-execution-nav').querySelector('.arc-client-execution-nav-items');
 items.hidden=!items.hidden;
 button.setAttribute('aria-expanded',String(!items.hidden));
}

function previewState(type,module,{day,date,time}){
 const isFollowup=type==='followup',states=isFollowup?followupStates:executionStates;
 const dueAt=date+'T'+(time||'23:59');
 const missed=day===8||isFollowup&&['05','07'].includes(module.id);
 const state=states[dueAt>snapshot?'upcoming':missed?'overdue':'done'];
 return {status:state.label,tone:state.tone};
}

export function clientSchedulePreviewRows(type,module,schedule){
 const isFollowup=type==='followup';
 const records=[];
 for(const item of schedule){
  const interval=Number(item.intervalDays);
  if(!Number.isSafeInteger(interval)||interval<1)continue;
  const limit=Math.min(duration,item.recordWindowDays||duration);
  const days=[];
  for(let day=1;day<=limit;day+=interval)days.push(day);
  // The follow-up preview also shows the service package's closing check-in.
  if(isFollowup&&days.at(-1)!==duration)days.push(duration);
  for(const day of days){
   const date=addPlanDays(start,day-1);
   records.push({day,date,time:item.time,title:item.content,requiredRecord:item.label,unit:item.unit,
    method:item.method,...previewState(type,module,{day,date,time:item.time})});
  }
 }
 return records.sort((left,right)=>left.day-right.day||left.time.localeCompare(right.time));
}

export function renderClientSchedulePreview(type,module,schedule){
 return renderSchedulePreviewTable(type,module,clientSchedulePreviewRows(type,module,schedule),CLIENT_SCHEDULE_PREVIEW_PERIOD);
}

export function renderPatientCalendarExecutionPreview(module,plan,presentation){
 const calendar=plan.plans.find(entry=>entry.title==='执行计划').schedule;
 const rows=calendar.flatMap(item=>{
  const {day,date,time,title,description}=item;
  const common={day,date,time,title};
  if(module.id==='04'&&title==='每日配餐'){
   return [{...common,details:[description]}];
  }
  if(module.id==='11'&&item.reviewFields?.length){
   return [{...common,details:[description],requiredRecord:item.reviewFields.join('、')}];
  }
  return (item.fields||[]).filter(field=>field.moduleId===module.id).map(field=>({
   ...common,requiredRecord:field.label,method:'上传记录',
  }));
 });
 return renderSchedulePreviewTable('execution',module,rows,plan,presentation);
}

const followupModuleByTitle=new Map([
 ['计划推送 · 饮食干预','04'],['睡前推送 · 晚安电台','04'],
 ['计划推送 · 运动干预','05'],['计划推送 · 心理支持','06'],
 ['计划推送 · 健康教育','09'],
]);

export function renderPatientCalendarFollowupPreview(module,plan,presentation){
 const {schedule,cadence}=plan.plans.find(entry=>entry.title==='随访计划');
 const rows=schedule.filter(item=>(followupModuleByTitle.get(item.title)||'10')===module.id).map(item=>{
  const {day,date,time,title,topics,description,contentId}=item;
  if(topics?.length){
   return {day,date,time,title,requiredRecord:topics.map(([name,detail])=>name+' · '+detail),method:title};
  }
  if(title==='日常随访'){
   const [method,detail]=description.split(' · ');
   return {day,date,time,title,details:[detail],method};
  }
  const content=learningContentFor(contentId);
  const details=[description,content?.title].filter(Boolean);
  return {day,date,time,title,details,method:'推送'};
 });
 return renderSchedulePreviewTable('followup',module,rows,{...plan,cadence},presentation);
}

export function renderPcDiseaseDemoSchedulePreview(type,module,plan,tasks,presentation){
 const rows=expandExecutionPlan({...plan,tasks:tasks.filter(task=>(task.category||'10')===module.id)})
  .map(row=>({...row,details:row.content&&row.content!==row.title?[row.content]:[]}));
 return renderSchedulePreviewTable(type,module,rows,plan,presentation);
}

export function renderSchedulePreviewTable(type,module,records,period,{title=module.name,showPeriod=true}={}){
 const columns=type==='followup'?FOLLOWUP_PLAN_COLUMNS:EXECUTION_PLAN_COLUMNS;
 const headingId=`client-${type}-preview-heading`;
 const rows=records.map(row=>`<tr>
  <td>${row.day?'第'+e(row.day)+'天':'—'}</td><td>${row.date?`<time datetime="${e(row.date)}">${e(row.date)}</time>`:'—'}</td><td>${row.time?`<time datetime="${e(row.time)}">${e(row.time)}</time>`:'—'}</td>
  <td>${[row.title,...(row.details||[])].map(e).join('<br>')}</td><td>${[].concat(row.requiredRecord||'—').map(e).join('<br>')}${row.unit?'（'+e(row.unit)+'）':''}</td><td>${e(row.method||'—')}</td><td>${row.status?badge(row.status,row.tone):'—'}</td>
 </tr>`).join('')||`<tr><td colspan="${columns.length}">暂无安排</td></tr>`;
 const {start,end,duration,cadence}=period;
 const timeInfo=[showPeriod&&start&&end?`${start} 至 ${end}${duration?`（${duration}天）`:''}`:'',cadence].filter(Boolean);
 return `<section class="arc-client-execution-preview">
  <header><h2 id="${headingId}">${e(title)}</h2>${timeInfo.length?`<span>${timeInfo.map(e).join('<br>')}</span>`:''}</header>
  <div class="arc-client-execution-scroll" tabindex="0" role="region" aria-labelledby="${headingId}">
   <table class="pc-detail-table arc-client-execution-table" data-ui-detail aria-labelledby="${headingId}">
    <colgroup><col class="arc-execution-day"><col class="arc-execution-date"><col class="arc-execution-time"><col><col><col class="arc-execution-method"><col class="arc-execution-state"></colgroup>
    <thead><tr>${columns.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${rows}</tbody>
   </table>
  </div>
 </section>`;
}
