import {automaticPlanRemindersAllowed} from './pc-client-cycle-state.mjs';
import {patientName} from './pc-followup-presentation.mjs?v=20261028c';
import {validCareDate} from './care-model.mjs?v=20261028c';
import {patientDirections} from './focus-model.mjs?v=20261028c';
export const FOLLOWUP_KINDS=['病种随访','随访'];
export const pendingFollowup=q=>q.status!=='已反馈';
export function followupWindow(period,today){const d=new Date(today+'T12:00:00Z');let from=today,to=today;if(period==='week'){const day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day);from=d.toISOString().slice(0,10);d.setUTCDate(d.getUTCDate()+6);to=d.toISOString().slice(0,10);}if(period==='month'){from=today.slice(0,7)+'-01';to=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0,12)).toISOString().slice(0,10);}return {from,to};}
export function followupTaskRows(ps,db,today){const ids=new Set(ps.map(p=>p.id));return db.queue.filter(q=>ids.has(q.patientId)&&FOLLOWUP_KINDS.includes(q.kind)).map(q=>{
 const p=ps.find(p=>p.id===q.patientId),active=['管理中','待确认出组'].includes(p.cycle.state)&&automaticPlanRemindersAllowed(p,q),current=!q.cycleId||q.cycleId===p.cycle.id,managed=!q.direction||patientDirections(p).includes(q.direction),record=followupHistory(p).find(r=>r.id===q.recordId);
 const cancelled=q.status==='已反馈'&&!record&&/取消|移出|已出组|旧周期/.test(q.feedback||'');
 return {q,p,record,status:cancelled?'已取消':q.status==='已反馈'?'已完成':q.status==='处理中'?'进行中':'待随访',eligible:active&&current&&managed,overdue:pendingFollowup(q)&&active&&current&&managed&&q.due<today};
 }).filter(r=>r.q.status==='已反馈'||r.eligible).sort((a,b)=>a.q.due.localeCompare(b.q.due)||a.p.name.localeCompare(b.p.name));}
export function selectFollowupRows(ps,db,{period='today',status='pending',direction='',search=''}={},today){const range=followupWindow(period,today),base=followupTaskRows(ps,db,today).filter(r=>
 (r.q.due>=range.from&&r.q.due<=range.to)||(r.overdue)||(period==='today'&&r.q.completedDate===today));
 const counts={pending:base.filter(r=>['待随访','进行中'].includes(r.status)).length,completed:base.filter(r=>r.status==='已完成').length,overdue:base.filter(r=>r.overdue).length};
 const rows=base.filter(r=>(status==='all'||status==='pending'&&['待随访','进行中'].includes(r.status)||r.status===status)&&(!direction||r.q.direction===direction)&&(!search||r.p.name.includes(search)||patientName(r.p).includes(search)||r.p.phone.includes(search)));
 return {rows,counts,range};}
export function groupFollowupRows(rows){
 const groups=new Map();
 for(const row of rows){
  const phase=['待随访','进行中'].includes(row.status)?'pending':row.q.sessionId||row.q.id;
  const key=[row.p.id,row.q.cycleId||row.p.cycle.id,row.q.due,phase].join('|');
  if(!groups.has(key))groups.set(key,{...row,tasks:[],taskIds:[],directions:[]});
  const group=groups.get(key);group.tasks.push(row);group.taskIds.push(row.q.id);
  if(row.q.direction&&!group.directions.includes(row.q.direction))group.directions.push(row.q.direction);
  group.overdue||=row.overdue;if(row.status==='进行中')group.status='进行中';
 }
 return [...groups.values()];
}
export function selectFollowupSessions(ps,db,filters={},today){
 const {period='today',status='pending',direction='',search=''}=filters;
 const base=selectFollowupRows(ps,db,{period,status:'all'},today),groups=groupFollowupRows(base.rows);
 const matches=g=>(!direction||g.directions.includes(direction))&&(!search||g.p.name.includes(search)||patientName(g.p).includes(search)||g.p.phone.includes(search));
 const scoped=groups.filter(matches),counts={pending:scoped.filter(g=>['待随访','进行中'].includes(g.status)).length,completed:scoped.filter(g=>g.status==='已完成').length,overdue:scoped.filter(g=>g.overdue).length};
 const rows=scoped.filter(g=>status==='all'||status==='pending'&&['待随访','进行中'].includes(g.status)||g.status===status);
 return {rows,counts,range:base.range,taskCount:rows.reduce((n,g)=>n+g.tasks.length,0)};
}
export function followupSessionForTask(ps,db,id,today){return groupFollowupRows(followupTaskRows(ps,db,today)).find(g=>g.taskIds.includes(id));}
export function followupHistory(p){
 const records=new Map();const add=(r,type,cycleId)=>{if(!r?.id||records.has(r.id))return;records.set(r.id,{...r,type,cycleId:r.cycleId||cycleId});};
 for(const h of p.history||[]){for(const r of h.directionFollowups||[])add(r,'随访记录',h.cycle.id);for(const r of h.followups||[])add(r,'随访记录',h.cycle.id);}
 for(const r of p.directionFollowups||[])add(r,'随访记录',p.cycle.id);
 for(const r of p.followups||[])add(r,'随访记录',p.cycle.id);
 for(const r of p.pcUric?.examples||[])add(r,'随访记录',p.cycle.id);
 for(const r of p.pcFollowupExamples||[])add(r,'随访记录',p.cycle.id);
 for(const r of p.pcContactAttempts||[])add(r,'联系记录',r.cycleId);
 return [...records.values()].sort((a,b)=>b.date.localeCompare(a.date));
}
export function requireFollowupTask(db,p,qid){const q=db.queue.find(q=>q.id===qid&&q.patientId===p.id&&FOLLOWUP_KINDS.includes(q.kind));if(!q)throw Error('随访任务不属于当前客户');if(!pendingFollowup(q))throw Error('随访任务已完成或取消');if(!['管理中','待确认出组'].includes(p.cycle.state)||q.cycleId&&q.cycleId!==p.cycle.id)throw Error('旧周期或未入组客户不能开始随访');if(q.direction&&!patientDirections(p).includes(q.direction))throw Error('病种已移出管理范围');return q;}
export function contactValues(db,p,v,today){const q=requireFollowupTask(db,p,v.qid);if(!['未接通','客户改期'].includes(v.result)||!String(v.reason||'').trim()||!String(v.source||'').trim())throw Error('请填写联系结果、原因及来源');if(!validCareDate(v.next)||v.next<today)throw Error('下次联系日期不能早于今天');return {q,result:v.result,reason:v.reason.trim(),source:v.source.trim(),next:v.next};}
export function ensureFollowupMock(db,today){
 if(!db.isPcMock||db.pcFollowupExampleVersion)return db;
 const cases=[['overdue','高血压','逾期随访示例（Mock）','2026-10-10'],['week','高血脂','本周随访示例（Mock）',followupWindow('week',today).to],['month','睡眠管理','本月随访示例（Mock）','2026-10-28']];
 for(const [slug,direction,name,due] of cases){const original=db.patients.find(p=>p.managementDirections?.includes(direction));if(!original)continue;const pid='pc-followup-'+slug;if(db.patients.some(p=>p.id===pid))continue;
  const p=structuredClone(original),cid='C-FOLLOWUP-'+slug;Object.assign(p,{id:pid,name,phone:'1397777000'+(cases.findIndex(c=>c[0]===slug)+1),focus:direction,managementDirections:[direction],history:[],followups:[],directionFollowups:[],pcContactAttempts:[],pcFollowupExamples:[],services:[],assessment:null,chat:[]});delete p.pcUric;
  p.cycle={...p.cycle,id:cid,state:'管理中',start:'2026-10-01',directionPlans:{[direction]:{...p.cycle.directionPlans[direction],cycleId:cid,nextFollowup:due,source:'预置Mock随访计划，仅演示任务安排'}},directions:[direction]};
  const rec={id:'followup-example-'+slug,date:'2026-10-05',direction,cycleId:cid,status:'Demo示例',monitoring:'Mock：核对已有监测记录',execution:'Mock：记录个人安排执行情况',concerns:'Mock：暂无新增反馈',conclusion:'Mock：下一次按约联系并核对执行困难',source:'预置Mock访谈，非真实服务',author:'预置Mock样例',minutes:8,next:due,nextMethod:'电话',agreed:false};p.pcFollowupExamples=[rec];db.patients.push(p);
  db.queue.push({id:'followup-history-'+slug,patientId:pid,kind:'病种随访',direction,cycleId:cid,title:direction+'历史随访（Mock）',due:'2026-10-05',status:'已反馈',recordId:rec.id,completedDate:'2026-10-05',feedback:rec.conclusion,source:rec.source,owner:'陈晓敏',minutes:8,created:'2026-10-01'});
  db.queue.push({id:'followup-task-'+slug,patientId:pid,kind:'病种随访',direction,cycleId:cid,title:direction+'跟踪随访（Mock）',due,status:'待接手',owner:'陈晓敏',minutes:0,feedback:'',source:'预置Mock任务',created:today});
  const a=db.accounts.find(a=>a.name==='陈晓敏');if(a)a.scope=[...new Set([...a.scope.split(','),pid])].join(',');
 }
 db.pcFollowupExampleVersion=1;return db;
}
