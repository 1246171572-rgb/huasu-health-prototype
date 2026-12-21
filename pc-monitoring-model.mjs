import {observations,careDefinition} from './care-model.mjs?v=20261028c';
import {bloodPressureGroups,measurementTime} from './measurement-records.mjs?v=20261028c';
const shift=(date,days)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);};
const mean=values=>values.length?Math.round(values.reduce((a,b)=>a+b,0)/values.length*10)/10:null;
const contextKey=r=>[r.source||'',r.scene||'',r.deviceId||''].join('|');
const excluded=r=>r.validForTrend===false||['无效','已排除','invalid'].includes(r.qualityStatus);
const inCycle=(r,p,end)=>!(r.cycleId&&r.cycleId!==p.cycle.id)&&measurementTime(r).slice(0,10)>=p.cycle.start&&measurementTime(r).slice(0,10)<=end;
export function pressureRecords(p){
 const metrics=[...(p.metrics||[])];
 for(const r of p.directionRecords||[]){if(r.direction!=='高血压')continue;for(const [key,field] of [['收缩压','sbp'],['舒张压','dbp']])if(r.fields?.[field]!=null&&r.fields[field]!=='')metrics.push({...r,id:r.id+'-'+field,key,value:Number(r.fields[field]),unit:'mmHg',measurementGroupId:'direction-'+r.id,verified:r.status==='已核对'});}
 for(const r of p.reports||[]){for(const v of r.values||[])if(['收缩压','舒张压'].includes(v.key)&&v.unit==='mmHg')metrics.push({...r,...v,id:r.id+'-'+v.key,measurementGroupId:'report-'+r.id,verified:r.status==='已核对'});}
 return bloodPressureGroups(metrics);
}
export function monitoringStage(p,direction,today){
 const plan=p.cycle.directionPlans?.[direction],end=[today,p.cycle.end||today].sort()[0],start=[shift(end,-6),p.cycle.start].sort().at(-1);
 const numericItems=(plan?.items||careDefinition(direction,p)?.items||[]).filter(item=>careDefinition(direction,p)?.metrics.includes(item));
 const rows=numericItems.map(item=>{
  const all=observations(p,direction,item).filter(r=>inCycle(r.record,p,end)),recent=all.filter(r=>measurementTime(r.record).slice(0,10)>=start),valid=recent.filter(r=>r.status==='已核对'&&!excluded(r.record)&&typeof r.value==='number'&&Number.isFinite(r.value));
  const grouped=new Map();for(const r of valid){const key=[r.unit,contextKey(r.record)].join('|');if(!grouped.has(key))grouped.set(key,{unit:r.unit,source:r.source,scene:r.record.scene||'',records:[]});grouped.get(key).records.push({...r,date:measurementTime(r.record)});}
  return {item,total:recent.length,valid:valid.length,pending:recent.filter(r=>r.status!=='已核对'&&!excluded(r.record)).length,excluded:recent.filter(r=>excluded(r.record)).length,series:[...grouped.values()].map(s=>({...s,mean:mean(s.records.map(r=>r.value)),records:s.records.sort((a,b)=>a.date.localeCompare(b.date))})),all};
 });
 let bp=null;
 if(direction==='高血压'){
  const all=pressureRecords(p).filter(r=>inCycle(r,p,end)),recent=all.filter(r=>r.date.slice(0,10)>=start),valid=recent.filter(r=>r.valid&&r.verified),strata=new Map();
  for(const r of valid){const key=contextKey(r);if(!strata.has(key))strata.set(key,{source:r.source,scene:r.scene,deviceId:r.deviceId,records:[]});strata.get(key).records.push(r);}
  const summaries=[...strata.values()].map(s=>({...s,sbp:mean(s.records.map(r=>r.values.sbp)),dbp:mean(s.records.map(r=>r.values.dbp)),periods:['晨间','晚间','未分时段'].map(period=>{const values=s.records.filter(r=>r.period===period);return {period,count:values.length,sbp:mean(values.map(r=>r.values.sbp)),dbp:mean(values.map(r=>r.values.dbp))};})}));
  const history=new Map();for(const r of all.filter(r=>r.valid&&r.verified)){const key=contextKey(r);if(!history.has(key))history.set(key,{source:r.source,scene:r.scene,records:[]});history.get(key).records.push(r);}
  const schedule=plan?.monitoringSchedule;let coverage=null;
  if(schedule?.confirmed===true&&Array.isArray(schedule.slots)&&schedule.slots.length&&schedule.slots.every(s=>['晨间','晚间'].includes(s))){
   const coverageStart=[start,schedule.start||schedule.date||start].sort().at(-1),coverageEnd=[end,schedule.end||end].sort()[0],slots=[...new Set(schedule.slots)],expected=[];
   if(coverageStart<=coverageEnd)for(let date=coverageStart;date<=coverageEnd;date=shift(date,1))for(const slot of slots)expected.push(date+'|'+slot);
   const matchesSchedule=r=>(!schedule.source||r.source===schedule.source)&&(!schedule.scene||r.scene===schedule.scene);
   const submitted=new Set(recent.filter(r=>r.complete&&matchesSchedule(r)).map(r=>r.date.slice(0,10)+'|'+r.period)),effective=new Set(valid.filter(matchesSchedule).map(r=>r.date.slice(0,10)+'|'+r.period));
   coverage={expected:expected.length,submitted:expected.filter(s=>submitted.has(s)).length,valid:expected.filter(s=>effective.has(s)).length,missing:expected.filter(s=>!submitted.has(s)).length,start:coverageStart,end:coverageEnd};
  }
  bp={all,recent,total:recent.length,valid:valid.length,pending:recent.filter(r=>r.complete&&r.valid&&!r.verified).length,excluded:recent.filter(r=>r.complete&&!r.valid).length,unpaired:recent.filter(r=>!r.complete).length,strata:summaries,historyStrata:[...history.values()],coverage};
 }
 return {start,end,plan,rows,bp};
}
export function continuationSummary(p,queue=[]){
 const maintenance=p.maintenancePlan||p.cycle.maintenancePlan||null,ended=p.cycle.state==='已出组'||p.cycle.phase==='维持管理'||p.cycle.stage==='维持管理';
 const tasks=queue.filter(q=>q.patientId===p.id&&!['已反馈','已完成','已取消'].includes(q.status)),referrals=(p.referrals||[]).filter(r=>!['已完成','已关闭','已收到院方结果'].includes(r.status));
 return {visible:ended||!!maintenance,ended,maintenance,tasks,referrals};
}
