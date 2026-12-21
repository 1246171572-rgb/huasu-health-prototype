import {requireFollowupTask,contactValues} from './pc-followup-model.mjs?v=20261028c';
import {validateCareFollowup,validCareDate} from './care-model.mjs?v=20261028c';

const text=v=>String(v??'').trim();
function sessionTasks(db,payload,actor){
 const p=db.patients.find(p=>p.id===payload.pid);if(!p)throw Error('未找到客户');
 const account=db.accounts.find(a=>a.name===actor&&a.enabled&&a.role==='健康管理师');
 if(!account)throw Error('此操作仅限启用的健管师');
 if(!account.scope.split(',').includes(p.id))throw Error('客户不在服务范围');
 let ids=payload.taskIds;if(typeof ids==='string'){try{ids=JSON.parse(ids);}catch{throw Error('请重新打开随访工作区');}}
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)throw Error('请核对随访任务');
 const tasks=ids.map(id=>requireFollowupTask(db,p,id));
 if(tasks.some(q=>q.due!==tasks[0].due))throw Error('不同日期的任务不能合并联系');
 if(new Set(tasks.filter(q=>q.direction).map(q=>q.direction)).size!==tasks.filter(q=>q.direction).length)throw Error('同一病种的重复任务请分别核对');
 return {p,tasks};
}
export function followupSessionValues(db,payload,actor,today){
 const {p,tasks}=sessionTasks(db,payload,actor),minutes=Number(payload.minutes);
 if(!payload.reviewed)throw Error('请确认本次随访记录');
 if(!Number.isFinite(minutes)||minutes<=0)throw Error('请填写实际联系耗时');
 if(!text(payload.source))throw Error('请填写实际联系来源');
 const common={pid:p.id,date:payload.date||today,source:text(payload.source),needs:text(payload.needs),concerns:text(payload.concerns),nextMethod:text(payload.nextMethod),agreed:!!payload.agreed};
 const records=tasks.map((q,i)=>{
  const value={...common,queueId:q.id,direction:q.direction||'',monitoring:text(payload['monitoring_'+i]),execution:text(payload['execution_'+i]),conclusion:text(payload['conclusion_'+i]),next:payload['next_'+i],disposition:payload['disposition_'+i]||'继续健康管理',minutes:minutes/tasks.length};
  if(q.direction)return {type:'care-followup',value:{...value,...validateCareFollowup(p,value,today)}};
  if(!validCareDate(value.next)||value.next<=today||!value.monitoring||!value.execution||!value.conclusion)throw Error('请填写综合随访内容及晚于今天的下次日期');
  return {type:'followup-staff',value:{...value,text:[value.monitoring,value.execution,value.conclusion].join('；')}};
 });
 return {p,tasks,common,minutes,records};
}
export function applyFollowupSession(db,payload,actor,today,runAction){
 const {p,tasks,common,minutes,records}=followupSessionValues(db,payload,actor,today);
 const sessionId='session-'+tasks[0].id+'-'+(p.pcFollowupSessions?.length||0);
 for(const record of records)runAction(record.type,record.value);
 const recordIds=tasks.map(q=>q.recordId);
 for(const q of tasks)q.sessionId=sessionId;
 for(const r of [...p.directionFollowups,...p.followups])if(recordIds.includes(r.id))r.sessionId=sessionId;
 const session={id:sessionId,cycleId:p.cycle.id,date:common.date,author:actor,minutes,source:common.source,needs:common.needs,concerns:common.concerns,nextMethod:common.nextMethod,agreed:common.agreed,taskIds:tasks.map(q=>q.id),recordIds,directions:tasks.map(q=>q.direction).filter(Boolean),summary:records.map(r=>({direction:r.value.direction,conclusion:r.value.conclusion,next:r.value.next,disposition:r.value.disposition}))};
 p.pcFollowupSessions??=[];p.pcFollowupSessions.unshift(session);return session;
}
export function applyFollowupContactSession(db,payload,actor,today,runAction){
 const {p,tasks}=sessionTasks(db,payload,actor);
 tasks.forEach(q=>contactValues(db,p,{...payload,qid:q.id},today));
 const sessionId='contact-session-'+tasks[0].id+'-'+(p.pcContactSessions?.length||0);
 for(const q of tasks){runAction('pc-followup-contact',{...payload,qid:q.id});const r=p.pcContactAttempts.find(r=>r.queueId===q.id);if(r)r.sessionId=sessionId;}
 const session={id:sessionId,cycleId:p.cycle.id,date:today,author:actor,result:payload.result,reason:text(payload.reason),source:text(payload.source),next:payload.next,taskIds:tasks.map(q=>q.id),directions:tasks.map(q=>q.direction).filter(Boolean)};
 p.pcContactSessions??=[];p.pcContactSessions.unshift(session);return session;
}
