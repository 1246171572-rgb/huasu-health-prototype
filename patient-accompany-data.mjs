import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {readExperience,saveExperience} from './service-experience-data.mjs';
import {ACCOMPANY_ROLE,readPrototypeArchiveRows,prototypeArchiveGlobalContext} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';

export {ACCOMPANY_HOSPITALS,ACCOMPANY_PEOPLE} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';

export function accompanyPersonnelForHospital(hospital,storage=globalThis.localStorage){
 const team=readPrototypeArchiveRows('team',prototypeArchiveGlobalContext(),storage)
  .filter(row=>row.role===ACCOMPANY_ROLE&&row.status!=='停用'&&row.name?.trim());
 return {
  affiliated:team.filter(row=>row.hospital&&row.hospital===hospital),
  independent:team.filter(row=>!row.hospital)
 };
}

export function submitAccompanyAppointment(patientId,booking){
 const state=readExperience();
 const row={
  id:'accompany-'+crypto.randomUUID(),patientId,kind:'accompany',service:'陪诊服务',
  ...booking,status:'待确认',submittedAt:new Date().toLocaleString('sv-SE'),
  arrivedAt:'',leftAt:'',
 };
 state.appointments.unshift(row);
 saveExperience(state);
 return row;
}

// Existing patient preview fixture, shared with the customer's PC record view.
export function patientAccompanyRights(patientId){
 const purchases=JSON.parse(globalThis.localStorage?.getItem('patient-accompany-purchases-v1:'+patientId)||'[]');
 const orders=JSON.parse(globalThis.localStorage?.getItem('patient-shop-business-v1:'+patientId)||'{}').orders||[];
 const paidTimes=orders.filter(row=>row.paidAt&&!['已取消','已退款','退款完成'].includes(row.status)).flatMap(row=>row.items||[])
  .filter(item=>item.id.startsWith('accompany-service-')).reduce((sum,item)=>sum+Number(item.spec.match(/(\d+)次/)?.[1]||1)*Number(item.quantity),0);
 const grants=orders.filter(row=>row.paidAt&&!['已取消','已退款','退款完成'].includes(row.status)).flatMap(order=>(order.items||[]).filter(item=>item.id.startsWith('accompany-service-')).map(item=>({id:order.id+':'+item.id,date:order.paidAt,name:item.name,count:Number(item.spec.match(/(\d+)次/)?.[1]||1)*Number(item.quantity)}))).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const added=purchases.reduce((total,row)=>total+Number(row.count),0)+paidTimes;
 if(patientId!==PATIENT_FULL_CASE.patientId)return added?{name:'非医疗陪诊协助',total:added,used:0,remaining:added,provider:'华溯健康陪诊服务团队',grants,records:[]}:null;
 return {name:'非医疗陪诊协助',purchasedAt:'2026-10-01 09:30',grants:[...grants,{id:'existing-accompany',date:'2026-10-01 09:30',name:'非医疗陪诊协助',count:6}],total:6+added,used:1,remaining:5+added,validFrom:'2026-10-01',validUntil:'2026-12-31',provider:'华溯健康陪诊服务团队',records:[{id:'accompany-use-1',date:'2026-10-15',start:'09:00',end:'11:00',location:'上海示例医院门诊大厅',owner:'周安宁',quantity:1,status:'已完成',content:'到院路线、候诊及现场陪同协助'}]};
}

export const ACCOMPANY_STAGES=['待确认','已确认','服务中','已完成'];
export function patientAccompanyAppointments(patientId,state=readExperience()){
 const saved=state.appointments.filter(row=>row.patientId===patientId&&row.kind==='accompany');
 const rights=patientAccompanyRights(patientId);
 const history=rights?[
  ...rights.records.map(row=>({id:row.id,patientId,kind:'accompany',service:'陪诊服务',name:'李淑芬',date:row.date,time:row.start+'—'+row.end,place:row.location.replace('上海示例医院门诊大厅','中心医院'),owner:row.owner,status:row.status,note:row.content})),
  {id:'accompany-cancelled-20260928',patientId,kind:'accompany',service:'陪诊服务',name:'李淑芬',date:'2026-09-28',time:'上午',place:'人民医院',owner:'刘文静',status:'已取消',note:''},
 ]:[];
 return [...saved,...history.filter(row=>!saved.some(item=>item.id===row.id))].sort((a,b)=>(b.date+' '+b.time).localeCompare(a.date+' '+a.time));
}
