import {clientExecutionRecords} from './pc-prototype-clients.mjs';
import {clientExecutionPlanView} from './pc-client-execution-plan.mjs';
import {clientFollowupPlanView} from './pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {clientCycleStatus} from './pc-client-enrollment.mjs';
import {localPlanDate} from './pc-client-execution-plan-model.mjs';
import {getClientManager} from './pc-client-manager.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {e,badge} from './ui.mjs?v=20261028c';
import {readExperience} from './service-experience-data.mjs';
import {renderWorkPlanQueue,renderWorkPlanQueueTabs,workPlanQueue} from './pc-work-plan-review.mjs';

const executionPending = new Set(['今日待完成','逾期未完成']);
const followupPending = new Set(['今日待随访','逾期未随访']);
const inactiveCycles = new Set(['terminated','ended','pending_generation','pending_review','待入组']);
export const workMessageTypeLabels = {execution:'执行提醒',followup:'随访提醒',appointment:'预约'};

export function workMessageRows(context,{accountId=globalThis.sessionStorage?.getItem('demo-account-pc')}={}){
 const {db,role,patients=[]}=context;
 const account=db?.accounts?.find(item=>String(item.id)===String(accountId)&&item.enabled);
 if(!account||!['manager','admin'].includes(role))return [];

 const today=localPlanDate(new Date());
 const messages=[];
 const bookings=readExperience().appointments.filter(row=>row.patientId&&row.submittedAt);
 for(const patient of patients){
  const manager=getClientManager(patient,context);
  if(role==='admin'||manager===account.name){
   for(const row of bookings.filter(item=>item.patientId===patient.id)){
    messages.push({kind:'appointment',patient,task:{id:row.id,title:row.service,dueAt:row.submittedAt,status:row.status},owner:manager,content:[row.date,row.time,row.place].filter(Boolean).join(' · ')});
   }
  }
  if(inactiveCycles.has(clientCycleStatus(patient)))continue;
  const execution=clientExecutionPlanView(patient,clientExecutionRecords(patient,db)).rows;
  for(const task of execution){
   if(executionPending.has(task.status)&&(role==='admin'||manager===account.name)){
    messages.push({kind:'execution',patient,task,owner:manager,content:task.requiredRecord||task.content});
   }
  }
  const followups=clientFollowupPlanView(patient,context).rows;
  for(const task of followups){
   if(task.kind!=='plan'||task.date!==today||!followupPending.has(task.status))continue;
   const owner=task.owner||manager;
   if(role==='admin'||owner===account.name){
    messages.push({kind:'followup',patient,task,owner,content:task.content});
   }
  }
 }
 return messages.sort((a,b)=>a.task.dueAt.localeCompare(b.task.dueAt));
}

export function workMessageTaskLink({kind,patient,task}){
 if(kind==='appointment')return '#client/'+encodeURIComponent(patient.id)+'/framework/offline?record='+encodeURIComponent(task.id);
 const tab=kind==='execution'?'execution':'followups';
 return '#client/'+encodeURIComponent(patient.id)+'/framework/'+tab+'?item='+encodeURIComponent(task.id);
}

export function renderWorkMessages(route,context){
 if(!['work','work/messages'].includes(String(route||'').split('?')[0]))return null;
 const queue=workPlanQueue(route);
 const heading='<div data-work-messages-page><div class="pc-title"><h1>消息提醒</h1></div>'+renderWorkPlanQueueTabs(queue);
 if(queue)return heading+renderWorkPlanQueue(queue,context)+'</div>';
 const messages=workMessageRows(context);
 const filters=[
  {key:'type',label:'消息类型',options:[['','全部'],...Object.entries(workMessageTypeLabels)]},
  {key:'state',label:'状态',options:[['','全部'],...[...new Set(messages.map(row=>row.task.status))].map(value=>[value,value])]}
 ];
 const rows=messages.map(row=>{
  const {kind,patient,task,owner,content}=row;
  return {
   id:kind+':'+patient.id+':'+task.id,patientId:patient.id,cycleId:task.cycleId,
   filters:{type:kind,state:task.status},
   cells:[
    e(patient.name),e(patient.id),e(workMessageTypeLabels[kind]),e(task.title),
    e(task.dueAt.replace('T',' ')),e(content||'—'),badge(task.status),e(owner||'—'),
    '<a class="text-button" href="'+e(workMessageTaskLink(row))+'">'+(kind==='appointment'?'查看预约':'查看任务')+'</a>'
   ]
  };
 });
 return heading+
  businessTable('今日待办',['客户姓名','客户编号','消息类型','事项','时间','内容','状态','负责人','操作'],
   rows,'pc-work-messages','暂无需要处理的待办',filters,{statusFilter:false})+'</div>';
}

if(typeof window!=='undefined'){
 const refresh=()=>{
  if(location.hash.split('?')[0]==='#work/messages')window.dispatchEvent(new Event('demo-change'));
 };
 window.addEventListener('storage',refresh);
 window.addEventListener('focus',refresh);
}
