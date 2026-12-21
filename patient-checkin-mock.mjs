import {readApprovedBrowserPlan} from './browser-personal-plan.mjs';
import {EXECUTION_PLAN_KEY,expandExecutionPlan,localPlanDate} from './pc-client-execution-plan-model.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';
import {mobileShowcaseCheckin} from './patient-li-shufen-mock.mjs';
import {clientPlanStage} from './pc-client-enrollment.mjs';
import {executionPreviewView,clientExecutionPlanConfiguration} from './pc-client-execution-plan.mjs';
import {readClientPointDisplay} from './pc-core-display-fixtures.mjs';
import {projectPointLedger,pointNumber} from './pc-point-ledger-model.mjs';

// Browser records shared by check-in, points and redemption screens.
export const mockStamp=()=>new Date().toLocaleString('sv-SE').slice(0,19);
export const HEART_RATE_CHECKIN=Object.freeze({id:'heart-rate',short:'心率监测',icon:'like-o',route:'checkin-today/heart-rate'});
export const heartRateCheckinDone=ui=>Boolean(ui.checkinMock?.records.some(row=>row.taskId===HEART_RATE_CHECKIN.id&&row.date===ui.checkinDaily?.date));
const taskNames={medication:'用药提醒查看',food:'饮食记录',glucose:'血糖记录',activity:'活动记录',feeling:'近况记录',education:'本周学习'};
const ownerFor=ctx=>(ctx.patient?.value||ctx.patient)?.id||'browser-visitor';
export function patientPlanCheckins(patientId,{patient,storage=globalThis.localStorage}={}){
 if(!patientId||patientId==='browser-visitor')return [];
 if(patientId===MOBILE_SHOWCASE_ID&&patient){const {config,rows}=executionPreviewView(patient,[],true);return rows.map(item=>({...item,planId:item.planId||config?.planId,cycleId:item.cycleId||config?.cycleId,customerId:patientId,planTitle:config?.packageName||patient.cycle?.template,planVersion:config?.version}));}
 if(patient?.id===patientId&&patient.demoFiling){
  const config=clientExecutionPlanConfiguration(patient);
  if(!config||clientPlanStage(patient,storage)!=='已入组'||config.cycleId!==patient.cycle?.id)return [];
  return expandExecutionPlan(config).map(item=>({...item,planTitle:patient.cycle.template,planVersion:config.version}));
 }
 const plan=readApprovedBrowserPlan(patientId,{patient,storage,details:false});
 if(plan?.enrollmentStatus!=='已入组')return [];
 const config=JSON.parse(storage?.getItem(EXECUTION_PLAN_KEY)||'{}')[patientId];
 if(config?.customerId!==patientId||config.planId!==plan.id||config.cycleId!==plan.cycleId)return [];
 return expandExecutionPlan(config).map(item=>({...item,planTitle:plan.title,planVersion:plan.version}));
}
export function activeFeelingCheckin(patientId,{now=new Date(),...options}={}){
 const date=localPlanDate(now);
 return patientPlanCheckins(patientId,options).find(row=>row.taskId==='feeling'&&row.date===date)||null;
}
export function persistCheckin(ctx,customerId=ownerFor(ctx)){
 const key='patient-checkin-business-v1:'+customerId,ui=ctx.ui;
 const state=JSON.parse(globalThis.localStorage?.getItem(key)||'{}');
 const saved=state.checkinMock;
 const issued=(saved?.redemptions||[]).filter(row=>row.code&&row.customerId===customerId);
 for(const name of ['points','completed','taskRewards','lastTaskReward','checkinDaily','taskRecordDraft','checkinMock','rewardSettings','videoViewed','videoClaimed','sharedLearning','seniorAssist'])state[name]=ui[name];
 if(issued.length&&state.checkinMock){
  const redemptions=[...state.checkinMock.redemptions];
  const entries=[...state.checkinMock.entries];
  for(const row of issued){
   const index=redemptions.findIndex(item=>item.code===row.code);
   if(index<0)redemptions.push(row);else if(row.redeemedAt)redemptions[index]=row;
   if(entries.some(entry=>entry.reference===row.requestId))continue;
   const debit=saved.entries.find(entry=>entry.id===row.pointsEntryId&&entry.reference===row.requestId);
   if(debit){entries.push(debit);state.points=Number(state.points||0)+debit.amount;}
  }
  state.checkinMock={...state.checkinMock,redemptions,entries,next:Math.max(state.checkinMock.next,saved.next)};
 }
 state.completed=[...new Set([...(ui.completed||[]),...(ui.checkinMock?.records||[]).filter(row=>row.date===ui.checkinDaily?.date).map(row=>row.taskId)])];
 globalThis.localStorage?.setItem(key,JSON.stringify(state));
}
function mergeShowcaseCheckins(ui){
 const seed=mobileShowcaseCheckin,mock=ui.checkinMock;
 mock.records??=[];mock.signins??=[];
 for(const record of seed.records){
  if(!mock.records.some(row=>row.id===record.id||row.date===record.date&&row.taskId===record.taskId))mock.records.push(structuredClone(record));
 }
 for(const signin of seed.signins){
  if(!mock.signins.some(row=>row.date===signin.date))mock.signins.push({...signin});
 }
 ui.checkinDaily.signed=mock.signins.some(row=>row.date===ui.checkinDaily.date);
 const completed=mock.records.filter(row=>row.date===ui.checkinDaily.date).map(row=>row.taskId);
 ui.completed??=[];
 for(const id of completed)if(!ui.completed.includes(id))ui.completed.push(id);
}
function useClientPointAccount(ui,patient){
 if(!patient?.id)return;
 const account=readClientPointDisplay(patient),balance=pointNumber(account.total);
 const mock=ui.checkinMock;
 if(balance===null&&!account.entries.length&&!mock.entries.some(row=>row.clientLedger))return;
 const history=projectPointLedger(patient.id,account.entries).reverse().map(row=>({
  id:row.id,date:row.date,name:row.sourceName,clientLedger:true,
  amount:row.quantity===null||row.flow==='待核对'?null:Math.abs(row.quantity)*(row.flow==='消耗'?-1:1),
  balance:row.balance,
 }));
 const local=mock.entries.filter(row=>!row.clientLedger&&row.id!=='points-opening'&&!row.id.startsWith('points-task-'));
 mock.entries=[...history,...local];
 const sum=rows=>rows.reduce((total,row)=>total+Number(row.amount||0),0);
 ui.points=(balance??sum(history))+sum(local);
}
export function ensureCheckinMock(ctx){
 const ui=ctx.ui,owner=ownerFor(ctx),showcase=owner===MOBILE_SHOWCASE_ID;
 if(ui.checkinOwner!==owner){
  const stored=JSON.parse(globalThis.localStorage?.getItem('patient-checkin-business-v1:'+owner)||'null');
  if(stored)Object.assign(ui,stored);
  if(!stored?.checkinMock&&(!showcase||ui.checkinOwner))ui.checkinMock=undefined;
  if(!stored&&(!showcase||ui.checkinOwner))Object.assign(ui,{points:showcase?mobileShowcaseCheckin.points:0,completed:[],taskRewards:{},lastTaskReward:null,videoViewed:false,videoClaimed:false,sharedLearning:[],seniorAssist:{laterTaskIds:[]},taskAttachments:[],taskRecordDraft:{values:{},glucose:'',recordTime:'07:30'}});
  ui.checkinOwner=owner;
 }
 ui.rewardSettings??={signIn:10,task:10,video:5,game:5,share:5,lotteryCost:100,lotteryReward:20,lotteryLimit:1,redemptionCosts:{}};
 const today=localPlanDate(new Date());
 if(ui.checkinDaily?.date!==today){
  ui.checkinDaily={date:today,signed:ui.checkinMock?.signins.some(row=>row.date===today)||false,signInReward:10,rewardDialog:false,selectedDate:today,welfareRewards:{}};
  ui.completed=(ui.checkinMock?.records||[]).filter(row=>row.date===today).map(row=>row.taskId);
  ui.taskRewards={};ui.lastTaskReward=null;ui.taskRecordDraft={values:{},glucose:'',recordTime:'07:30'};
 }

 if(ui.checkinDaily)ui.checkinDaily.signInReward=ui.rewardSettings.signIn;
 if(!ui.checkinMock){
  const rewards=Object.entries(ui.taskRewards||{}),rewardSum=rewards.reduce((n,[,v])=>n+Number(v),0);
  const date=ui.checkinDaily?.date||'2026-10-26';
  const opening=Number(ui.points||0)-rewardSum;
  const entries=opening?[{id:'points-opening',date:date+' 07:00',amount:opening,name:'期初积分',source:'既有Mock',reference:'opening'}]:[];
  for(const [id,amount] of rewards)entries.push({id:'points-task-'+id,date:date+' 08:00',amount,name:taskNames[id]||'已有任务',source:'日常打卡',reference:'task-'+date+'-'+id});
  ui.checkinMock={entries,records:[],redemptions:[],draws:[],signins:[],next:1,redemptionDraft:null};
  if(ui.checkinDaily?.signed&&!showcase)ui.checkinMock.signins.push({date,time:'08:00',reward:ui.checkinDaily.signInReward,example:true});
 }
 if(showcase)mergeShowcaseCheckins(ui);
 else{
  const patient=ctx.patient?.value||ctx.patient;
  if(patient?.demoFiling){
   const records=ui.checkinMock.records;
   for(const task of patient.tasks||[]){
    if(task.patientId!==owner||!task.submittedAt||records.some(row=>row.id===task.id))continue;
    records.push({...task,customerId:owner,name:task.title||task.name,date:task.submittedAt.slice(0,10),rows:task.recordFields||[],attachments:[]});
   }
  }
 }
 useClientPointAccount(ui,ctx.patient?.value||ctx.patient);
 return ui.checkinMock;
}
export function addMockPoints(ctx,amount,name,reference,source='日常活动',beforeSave){
 const state=ensureCheckinMock(ctx),old=state.entries.find(row=>row.reference===reference);if(old)return old;
 const row={id:'points-'+state.next++,date:mockStamp(),amount:Number(amount),name,reference,source};
 row.balance=Number(ctx.ui.points||0)+row.amount;
 beforeSave?.(row);
 ctx.ui.points=row.balance;state.entries.push(row);persistCheckin(ctx);return row;
}
export function latestTaskRecords(records){
 const latest=new Map();
 for(const row of [...records].sort((a,b)=>String(a.submittedAt||'').localeCompare(String(b.submittedAt||''))))latest.set((row.planItemId||row.taskId)+'::'+row.date,row);
 return [...latest.values()];
}
export function saveMockTask(ctx,task,rows=[],attachments=[]){
 const state=ensureCheckinMock(ctx),customerId=ownerFor(ctx),date=ctx.ui.checkinDaily.date;
 const patient=ctx.patient?.value||ctx.patient;
 const item=task.planItemId?patientPlanCheckins(customerId,{patient}).find(row=>row.id===task.planItemId):task.id==='feeling'?activeFeelingCheckin(customerId,{patient}):null;
 if(task.id==='feeling'&&customerId!==MOBILE_SHOWCASE_ID&&!item)return null;
 if(task.date&&task.date!==date)throw Error('当日已结束，不能补签');
 const plan=item?{planItemId:item.id,planId:item.planId,cycleId:item.cycleId,planTitle:item.planTitle,planVersion:item.planVersion}
  :{planTitle:customerId===MOBILE_SHOWCASE_ID?'30天生活方式管理方案':'',planVersion:customerId===MOBILE_SHOWCASE_ID?'V2':''};
 const row={id:'execution-'+state.next++,customerId,taskId:task.id,name:task.short,date,submittedAt:mockStamp(),...plan,status:item?'已完成':['medication','education'].includes(task.id)?'已查看':'已记录',rows:rows.map(value=>({...value,value:Array.isArray(value.value)?[...value.value]:value.value})),attachments:attachments.map(value=>({id:value.id,name:value.name,url:value.url,type:value.type,size:value.size})),note:'本次填写内容与附件已记录。'};
 state.records.push(row);persistCheckin(ctx);return row;
}
export function loadCheckinUiStyles(){
 if(typeof document==='undefined'||document.querySelector('[data-checkin-complete-style]'))return;
 const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./patient-checkin-complete.css',import.meta.url).href;link.dataset.checkinCompleteStyle='';document.head.append(link);
}
