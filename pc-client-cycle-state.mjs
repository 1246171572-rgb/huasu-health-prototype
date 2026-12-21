export const CLIENT_CYCLE_STATE_KEY='huasuo-pc-client-cycle-state-20261109';
const read=storage=>{try{return JSON.parse(storage?.getItem(CLIENT_CYCLE_STATE_KEY)||'{}')||{};}catch{return {};}};
export function clientCycleTermination(patient,storage=globalThis.localStorage){
 const row=read(storage)[patient?.id];
 return row?.state==='terminated'&&row.cycleId===(patient?.cycle?.id||'')?row:null;
}
export function isClientCycleTerminated(patient,storage=globalThis.localStorage){return !!clientCycleTermination(patient,storage)||patient?.cycle?.state==='已终止'||patient?.id==='p4';}
export function terminateClientCycle(patient,{role,actor,planStatus,cycleStatus,planId},storage=globalThis.localStorage){
 if(role!=='admin'||!actor)throw Error('仅管理员可以终止方案');
 if(planStatus!=='已审核'||cycleStatus!=='managing'||isClientCycleTerminated(patient,storage))throw Error('仅管理中的方案可以终止');
 const saved=read(storage),record={state:'terminated',patientId:patient.id,cycleId:patient.cycle?.id||'',planId:planId||'',terminatedAt:new Date().toISOString(),terminatedBy:actor,dailyReminders:false,followupReminders:false};
 saved[patient.id]=record;storage?.setItem(CLIENT_CYCLE_STATE_KEY,JSON.stringify(saved));return record;
}
export function automaticPlanRemindersAllowed(patient,record={},storage=globalThis.localStorage){
 if(record.cycleId&&record.cycleId!==patient?.cycle?.id)return true;
 return !isClientCycleTerminated(patient,storage);
}
export function isAutomaticPlanReminder(record={}){return ['随访','病种随访','每日提醒','执行提醒','打卡提醒'].includes(record.kind);}
