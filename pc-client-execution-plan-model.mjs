// Display-only plan fixtures. No API calls, health-field writes or entitlement deductions.
export const EXECUTION_PLAN_KEY='huasuo-pc-client-execution-plan-ui-20261109';
export const EXECUTION_PLAN_COLUMNS=Object.freeze(['计划天数','计划日期','计划时间','当天要做什么','需提交的指标或资料','提交方式','执行情况']);
export const EXECUTION_PLAN_PACKAGE={name:'健康管理服务包',grade:'非医疗级',duration:30,rights:'日常记录指导1次；每周生活回顾；健康教育讲解；周期回顾'};
export const EXECUTION_PLAN_TASKS=[
 {id:'orientation',title:'核对个人资料与本期安排',content:'核对已有资料，了解本期任务及联系方法。',requiredRecord:'本人已有资料、关注事项及需要协助的问题',frequency:'once',day:1,time:'18:00',source:'个人·健康守护群!A5:I5'},
 {id:'daily',title:'日常生活记录',content:'按个人方案记录三餐、日常活动、睡眠及本人感受。',requiredRecord:'当日适用表单及本人反馈，可附餐照',frequency:'daily',day:1,time:'21:00',source:'已有个人方案日常记录；SOP首月节点的可编辑Mock展开'},
 {id:'feeling',title:'反馈执行感受',content:'回顾开始执行后的实际感受，说明遇到的困难。',requiredRecord:'近期感受、执行困难及希望沟通的问题',frequency:'once',day:3,time:'18:00',source:'个人·健康守护群!A6:I6'},
 {id:'weekly',title:'提交本周记录与问题',content:'回顾本周记录，准备与健管师沟通。',requiredRecord:'本周已有记录、未完成原因及需要的支持',frequency:'weekly',day:7,time:'20:00',source:'个人·健康守护群!A8:I8；可编辑周计划示例'},
 {id:'midpoint',title:'半周期自查反馈',content:'回顾近期执行情况，反馈安排是否方便。',requiredRecord:'执行情况及需要调整的日常安排',frequency:'once',day:14,time:'20:00',source:'个人·健康守护群!A10:I10'},
 {id:'monthly',title:'月度记录回顾',content:'整理本月实际记录和本人反馈，供健管师阶段回顾。',requiredRecord:'本月已有记录、本人感受与后续意愿',frequency:'monthly',day:30,time:'18:00',source:'个人·健康守护群!A16:I16；可编辑月度示例'},
 {id:'final',title:'本期结束前资料整理',content:'整理本轮资料与待沟通问题；完成本项不自动出组。',requiredRecord:'本轮实际记录、未完成事项及后续意愿',frequency:'end',day:30,time:'20:00',source:'个人·健康守护群!A16:I16'}
];
const copy=value=>JSON.parse(JSON.stringify(value));
export const localPlanDate=value=>{const d=value instanceof Date?value:new Date(value);return Number.isNaN(d.getTime())?'':[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const parseDate=value=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return null;const d=new Date(value+'T12:00:00');return localPlanDate(d)===value?d:null;};
export function addPlanDays(value,days){const d=parseDate(value);if(!d)return '';d.setDate(d.getDate()+days);return localPlanDate(d);}
function monthDate(value,months){const d=parseDate(value),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+months);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return localPlanDate(d);}
const dayNumber=(start,date)=>Math.round((Date.UTC(...date.split('-').map((n,i)=>Number(n)-(i===1?1:0)))-Date.UTC(...start.split('-').map((n,i)=>Number(n)-(i===1?1:0))))/86400000)+1;
export function normalizeExecutionPlan(value){
 const duration=Number(value.duration);
 if(!Number.isInteger(duration)||duration<1||duration>3660)throw Error('请填写有效的服务周期天数');
 if(!parseDate(value.start))throw Error('请选择有效的计划开始日期');
 const tasks=(value.tasks||[]).map(task=>{
  const day=Number(task.day);
  if(!task.id||!task.title?.trim()||!Number.isInteger(day)||day<1||day>3660)throw Error('请核对事项标题和首次执行天数');
  if(!['once','daily','weekly','monthly','end'].includes(task.frequency)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(task.time||''))throw Error('请核对事项频次和截止时间');
  return {...task,day};
 });
 if(new Set(tasks.map(t=>t.id)).size!==tasks.length)throw Error('计划事项编号重复');
 return {...copy(value),duration,tasks,end:addPlanDays(value.start,duration-1)};
}
export function executionPlanExample(customerId,now=new Date()){
 const today=localPlanDate(now),start=today.slice(0,8)+'01';
 return normalizeExecutionPlan({customerId,cycleId:'mock-plan-cycle-'+customerId,planId:'mock-execution-plan-'+customerId,version:1,displayMock:true,packageName:EXECUTION_PLAN_PACKAGE.name,rights:EXECUTION_PLAN_PACKAGE.rights,duration:30,start,tasks:copy(EXECUTION_PLAN_TASKS)});
}
export function expandExecutionPlan(value){
 const config=normalizeExecutionPlan(value),result=[];
 for(const task of config.tasks){
  const first=addPlanDays(config.start,task.day-1),dates=[];
  if(task.frequency==='end')dates.push(config.end);
  else if(task.frequency==='monthly'){
   for(let month=0;month<121;month++){const date=monthDate(first,month);if(date>config.end)break;dates.push(date);}
  }else{
   const step=task.frequency==='daily'?1:task.frequency==='weekly'?7:config.duration+1;
   for(let day=task.day;day<=config.duration;day+=step)dates.push(addPlanDays(config.start,day-1));
  }
  for(const date of dates){const day=dayNumber(config.start,date);result.push({...task,day,date,dueAt:date+'T'+task.time,id:config.planId+':'+task.id+':'+date,taskId:task.id,customerId:config.customerId,planId:config.planId,cycleId:config.cycleId,version:config.version});}
 }
 return result.sort((a,b)=>a.dueAt.localeCompare(b.dueAt)||a.id.localeCompare(b.id));
}
export function exampleExecutionRecords(config,items,now=new Date()){
 const today=localPlanDate(now);
 return items.filter(item=>item.date<today&&((item.taskId==='daily'&&[1,2,4,5,6,8].includes(item.day))||item.taskId==='orientation')).map(item=>({id:'mock-record:'+item.id,planItemId:item.id,planId:config.planId,cycleId:config.cycleId,patientId:config.customerId,submittedAt:(item.taskId==='daily'&&item.day===5?addPlanDays(item.date,1):item.date)+'T'+(item.taskId==='daily'&&item.day===5?'09:00':'17:30'),status:'已完成',value:'已提交对应记录（Mock示例）',displayMock:true}));
}
export function buildExecutionPlan(config,records=[],now=new Date()){
 const normalized=normalizeExecutionPlan(config),items=expandExecutionPlan(normalized),today=localPlanDate(now),nowMs=new Date(now).getTime();
 return items.map((item,index)=>{
  const linked=records.filter(record=>record.planItemId===item.id&&(record.patientId||record.customerId)===config.customerId&&record.planId===config.planId&&record.cycleId===config.cycleId);
  const completed=linked.filter(record=>{const submitted=new Date(record.submittedAt||record.completedAt||'').getTime();return record.status==='已完成'&&Number.isFinite(submitted)&&submitted<=nowMs;}).sort((a,b)=>(b.submittedAt||b.completedAt).localeCompare(a.submittedAt||a.completedAt))[0];
  const submittedAt=completed?.submittedAt||completed?.completedAt||'',dueMs=new Date(item.dueAt).getTime();
  const status=completed?(submittedAt.slice(0,10)>item.date?'逾期已补交':'已完成'):nowMs>dueMs?'逾期未完成':item.date>today?'未来待执行':'今日待完成';
  return {...item,index:index+1,submittedAt,record:completed||null,status,period:item.date<today?'past':item.date>today?'future':'today',week:Math.ceil(item.day/7)};
 });
}
