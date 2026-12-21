import {ownContactRequests} from '../patient-support-model.mjs';
import {EXPERIENCE_KEY,readExperience,patientAppointmentMatches} from '../service-experience-data.mjs';
import {NV1_CASES} from '../nv1-prototype.mjs';
import {PLAN_DISPLAY_KEY,packagesFor,usedCount,remainingCount} from '../plan-service-packages.mjs';
import {customerCommerce} from '../customer-commerce-view.mjs';
import {isMedicalEntitlement} from '../pc-entitlements.mjs';

const own=(row,id)=>(!row.customerId||row.customerId===id)&&(!row.patientId||row.patientId===id);
const nonMedical=row=>!isMedicalEntitlement({...row,name:row?.name??row?.service??row?.productName});
const source=(kind,row)=>({kind,resource_ref:row.id??null,recorded_source:row.source});
// Let storage access and JSON failures reach the caller instead of display fallbacks.
const readSaved=key=>JSON.parse(globalThis.localStorage?.getItem(key)||'null');
const service=(row,kind)=>({id:row.id??row.route??null,name:row.name??null,provider:row.provider??null,status:row.status??null,
 type:row.type,date:row.date,route:row.route,total:row.total,used:row.used,remaining:row.remaining,unit:row.unit,
 validFrom:row.validFrom,validUntil:row.validUntil,packageId:row.packageId,packageName:row.packageName,
 availability:'unknown',source:source(kind,row)});
function appointment(row,kind){
 const at=row.appointmentAt??row.appointment,[date,time]=typeof at==='string'?at.replace('T',' ').split(/\s+/,2):[];
 return {id:row.id,status:row.status,date:date??row.date,time:time??row.time,appointmentAt:at,
  place:row.place??row.location??row.storeName,service:row.service??row.productName??row.name,
  owner:row.owner,provider:row.provider,note:row.note??row.remark,quantity:row.quantity,
  arrivedAt:row.arrivedAt,leftAt:row.leftAt,submittedAt:row.submittedAt,source:source(kind,row)};
}

export function clientServiceData(patient,db){
 const id=patient?.id;
 if(!id)return {customer_ref:null,availability:'unknown',services:[],appointments:[],contacts:[]};
 const p=db?.patients?.find(row=>row.id===id)||patient,ownDb={...db,patients:[p]};
 for(const list of [p.services,p.freeServices,p.bookings,p.serviceMessages,db?.pcCommerce?.appointments,db?.contactRequests])
  if(list!=null&&!Array.isArray(list))throw Error('服务资料读取失败');
 const services=[['patient_services',p.services??[]],['patient_free_services',p.freeServices??[]]]
  .flatMap(([kind,list])=>list.filter(row=>own(row,id)&&nonMedical(row)).map(row=>service(row,kind)));
 readSaved(PLAN_DISPLAY_KEY);
 for(const pack of packagesFor(id).filter(row=>row.customerId===id&&row.grade==='非医疗级'&&nonMedical(row)))
  services.push(...pack.items.filter(row=>own(row,id)&&nonMedical(row)).map(item=>service({...item,
   status:item.status??pack.status,packageName:pack.name,used:usedCount(item),remaining:remainingCount(item)},'service_package')));
 readSaved(EXPERIENCE_KEY);
 const caseId=NV1_CASES.find(row=>row.patientId===id)?.id;
 const appointments=(readExperience().appointments??[])
  .filter(row=>patientAppointmentMatches(row,id,caseId)&&(!row.customerId||row.customerId===id)&&nonMedical(row))
  .map(row=>appointment(row,'service_experience'));
 const commerce=customerCommerce(ownDb,id);
 for(const [kind,list] of [['commerce_appointment',commerce.appointments],['patient_booking',commerce.legacyAppointments]])
  appointments.push(...list.filter(row=>own(row,id)&&nonMedical(row)).map(row=>appointment(row,kind)));
 const contacts=[...ownContactRequests(ownDb,{patientId:id}),
  ...(db?.contactRequests??[]).filter(row=>row.patientId===id||row.customerId===id)]
  .filter(row=>own(row,id)).map(row=>({id:row.id,status:row.status??null,accepted:row.accepted??null,
   owner:row.owner??null,date:row.date,text:row.text,acceptedBy:row.acceptedBy,acceptedAt:row.acceptedAt,
   contactResult:row.contactResult,contactedAt:row.contactedAt,channel:row.channel,nextAgreement:row.nextAgreement,support:row.support,
   source:source(p.serviceMessages?.includes(row)?'patient_service_message':'contact_request',row)}));
 return {customer_ref:id,availability:'unknown',services,appointments,contacts};
}
