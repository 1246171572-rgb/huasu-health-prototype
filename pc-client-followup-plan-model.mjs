import {expandExecutionPlan,localPlanDate} from './pc-client-execution-plan-model.mjs';

export const FOLLOWUP_PLAN_COLUMNS=Object.freeze(['计划天数','计划日期','计划时间','随访内容','核对指标或资料','随访方式','随访状态']);

// Editable example arrangements, tied to the same personal-plan period.
export const CLIENT_FOLLOWUP_TASKS=[
 {id:'followup-feeling',title:'执行感受回访',content:'了解近期饮食、活动、睡眠感受及执行困难，解释已有安排。',requiredRecord:'实际联系情况、本人反馈及后续约定',frequency:'once',day:3,time:'15:00',source:'个人·健康守护群!A6:I6'},
 {id:'followup-week',title:'每周记录回顾',content:'回顾本周实际记录和未完成事项，沟通需要的非医疗支持。',requiredRecord:'本周执行情况、本人困难及下次约定',frequency:'weekly',day:7,time:'15:00',source:'个人·健康守护群!A8:I8；可编辑周随访示例'},
 {id:'followup-month',title:'月度阶段回顾',content:'回顾本月已有记录和本人感受，核对后续安排。',requiredRecord:'阶段回顾与本人意愿',frequency:'monthly',day:30,time:'15:00',source:'个人·健康守护群!A16:I16；可编辑月度示例'},
 {id:'followup-end',title:'本期回顾与后续安排',content:'核对本轮实际情况和后续意愿；继续、调整或出组由真人另行确认。',requiredRecord:'本轮回顾、本人意愿及后续约定',frequency:'end',day:30,time:'15:00',source:'个人·健康守护群!A16:I16'}
];
const actualDate=row=>row.actualStart||row.date||'';
export function buildClientFollowupRows(config,contacts=[],now=new Date()){
 const own=contacts.filter(row=>String(row.patientId||row.customerId)===String(config?.customerId)&&/^\d{4}-\d{2}-\d{2}/.test(actualDate(row)));
 const nodes=config?.start&&config?.duration?expandExecutionPlan({...config,tasks:config.followupTasks||CLIENT_FOLLOWUP_TASKS}).filter(row=>row.taskId!=='followup-month'||row.date!==config.end):[];
 const today=localPlanDate(now),used=new Set();
 const plans=nodes.map((node,index)=>{
  const records=own.filter(row=>row.nodeId===node.id&&row.planId===config.planId&&row.cycleId===config.cycleId);
  records.forEach(row=>used.add(row.id));
  const completed=records.some(row=>row.result==='已联系'||!row.result&&['已完成','已确认'].includes(row.status));
  return {...node,index:index+1,kind:'plan',records,status:completed?'已随访':new Date(node.dueAt)<now?'逾期未随访':node.date>today?'未来待随访':'今日待随访'};
 });
 const additional=own.filter(row=>!used.has(row.id)).sort((a,b)=>actualDate(b).localeCompare(actualDate(a))).map((row,index)=>({id:'contact-row:'+row.id,index:plans.length+index+1,kind:'contact',day:null,title:row.name||'补充随访记录',date:actualDate(row).slice(0,10),time:row.time||actualDate(row).slice(11,16),content:row.text||row.issues||row.support||'',owner:row.owner||row.author||'',status:row.result||row.status||'已记录',records:[row]}));
 return [...plans,...additional];
}
