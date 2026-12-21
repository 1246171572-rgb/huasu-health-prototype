import {readApprovedBrowserPlan} from './browser-personal-plan.mjs';
import {confirmedCareView} from './care-publication-model.mjs';
import {healthFieldAttributes} from './health-field-contract.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';
import {patientCarePackageFor,patientCarePlanFor} from './patient-care-current-plan.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {PatientFullCase} from './patient-full-case.mjs?v=20261106-fullcase3';
import {CarePlanCalendar,careApprovedDetail} from './patient-care-approved-details.mjs';
import {clientPlanStage,clientPlanWorkflowStage} from './pc-client-enrollment.mjs';
import {getClientServiceTags} from './pc-client-service-tags.mjs';
import {isMedicalEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {professionalCommerce} from './professional-commerce-model.mjs?v=20261028c';
import {professionalHealthAttrs} from './professional-field-contract.mjs?v=20261107-mapping';
import {readExperience} from './service-experience-data.mjs';

export function professionalClientState(customer,{storage}={}) {
 const managementCycle=customer?clientPlanStage(customer,storage):'';
 const tags=getClientServiceTags(customer);
 const profile=managementCycle==='已入组'?patientCarePlanFor(customer?.id)?.serviceProfile:null;
 const serviceTier=profile&&tags.tierId!=='nv1-tier-'+profile.tierId?profile.tierId+'类':tags.tierName;
 return {
  serviceTier,
  serviceStage:profile?.stageName||tags.stageName,
  planStage:clientPlanWorkflowStage(customer),
  managementCycle,
 };
}

export function professionalConfirmedPlan(customer,{storage}={}) {
 if (!customer?.id) return null;
 const patientPlan=patientCarePlanFor(customer.id);
 if (patientPlan&&clientPlanStage(customer,storage)==='已入组') return {
  ...patientPlan,goal:patientPlan.summary,servicePackage:patientCarePackageFor(customer.id)
 };
 const approved=readApprovedBrowserPlan(customer.id,{patient:customer,storage});
 if (approved&&(!customer.cycle?.id||approved.cycleId===customer.cycle.id)) return approved;
 return confirmedCareView(customer,'plan');
}

const appointmentReferences=row=>[row.id,row.appointmentId,row.sourceAppointmentId,row.sourceBookingId,row.bookingId].filter(Boolean);

export function professionalServiceView(db,customerId,{baseUrl,storage}={}) {
 const service=professionalCommerce(db,customerId,{baseUrl});
 const commerce=db?.pcCommerce;
 const references=new Set([
  ...service.legacyAppointments,
  ...(commerce?.appointments||[]).filter(row=>row.customerId===customerId)
 ].flatMap(appointmentReferences));
 const caseId=NV1_CASES.find(row=>row.patientId===customerId)?.id;
 const appointments=[...service.appointments];
 for (const row of readExperience(storage).appointments) {
  const belongs=row.patientId?row.patientId===customerId&&row.submittedAt:caseId&&row.caseId===caseId;
  if (!belongs||!row.id) continue;
  if (appointmentReferences(row).some(id=>references.has(id))) continue;
  const product=commerce?.products?.find(item=>item.id===row.productId);
  const order=commerce?.orders?.find(item=>item.id===row.orderId&&item.customerId===customerId);
  if (isMedicalEntitlement({...row,name:row.service})||isMedicalEntitlement(product)||
      isMedicalEntitlement(product?.skus?.find(sku=>sku.id===row.skuId))||
      isMedicalEntitlement(order)||order?.items?.some(isMedicalEntitlement)) continue;
  appointmentReferences(row).forEach(id=>references.add(id));
  appointments.push({...row,customerId,productName:row.service,storeName:row.place,
   appointmentAt:[row.date,row.time].filter(Boolean).join(' ')});
 }
 return {...service,appointments};
}

const present=value=>value!==null&&value!==undefined&&value!==''&&(!Array.isArray(value)||value.length>0);
const displayVersion=value=>present(value)?'V'+String(value).replace(/^v/i,''):'';

function planFields(field,formId,source) {
 const formField={...field,formId};
 const roles=[
  {id:'actual',value:field.value,unit:field.unit,supplements:field.supplementValues},
  {id:'target',value:field.target??field.valueRoles?.target?.value,unit:field.valueRoles?.target?.unit??field.unit,supplements:field.valueRoles?.target?.supplements}
 ];
 return roles.flatMap(role=>{
  const attrs=role.id==='actual'?professionalHealthAttrs(formField,formId,source):healthFieldAttributes({...formField,unit:role.unit},role.id,source);
  const key=(field.fieldRefId||field.id)+':'+role.id;
  const rows=present(role.value)?[{...role,key,label:field.label,attrs}]:[];
  for (const item of field.supplements||[]) {
   const value=role.supplements?.[item.id];
   if (present(value)) rows.push({id:role.id,key:key+':'+item.id,label:field.label+' · '+item.label,value,unit:item.unit,
    attrs:healthFieldAttributes({...formField,supplementId:item.id,unit:item.unit},role.id,source)});
  }
  return rows;
 });
}

function planGroups(plan) {
 if (!plan) return [];
 if (plan.sections) return plan.sections.flatMap(section=>section.groups.map(group=>({
  id:group.id,title:group.title,fields:group.fields.flatMap(field=>planFields(field,group.id,'approvedPlan.sections'))
 })));
 return (plan.forms||[]).map(form=>({
  id:form.id,title:form.name,fields:(form.fields||[]).flatMap(field=>planFields(field,form.id,'care.plan.forms.fields'))
 })).filter(group=>group.fields.length);
}

export const ProfessionalPlan={
 name:'ProfessionalPlan',
 components:{PatientFullCase,CarePlanCalendar},
 props:{customer:Object,plan:Object,route:{type:String,default:'plan/contents'},navigate:Function},
 setup(props) {
  const {computed,ref,watch}=window.Vue;
  const current=computed(()=>props.plan?.patientId&&props.plan.patientId!==props.customer?.id?null:props.plan);
  const originalCase=computed(()=>!!current.value&&typeof props.navigate==='function'&&
   props.customer?.id===PATIENT_FULL_CASE.patientId&&current.value.cycleId==='C-MOBILE-DIABETES-20261001'&&
   current.value.source==='虚构原型确认样例'&&String(current.value.version)===String(PATIENT_FULL_CASE.version));
  const calendarLinks=computed(()=>current.value?.start&&current.value.end&&current.value.modules
   ?['plan/execution','plan/followup'].map(route=>({route,entry:careApprovedDetail(route,current.value)?.entry}))
    .filter(({entry})=>entry?.schedule?.length):[]);
  const activeCalendar=computed(()=>calendarLinks.value.find(link=>link.route===props.route)?.entry);
  const otherPlans=computed(()=>(current.value?.plans||[]).filter(entry=>!calendarLinks.value.some(link=>link.entry===entry)));
  const groups=computed(()=>planGroups(current.value));
  const opened=ref([]);
  watch(()=>props.customer?.id,()=>{opened.value=[];});
  const displayValue=field=>[Array.isArray(field.value)?field.value.join('、'):field.value,field.unit].filter(present).join(' ');
  return {current,originalCase,calendarLinks,activeCalendar,otherPlans,groups,opened,displayValue,displayVersion};
 },
 template:`
  <div v-if="originalCase" class="hv-shared-content"><patient-full-case :route="route" :customer-id="customer.id" :navigate="navigate"/></div>
  <div v-else-if="activeCalendar" class="hv-shared-content hv-plan-calendar">
   <care-plan-calendar :key="route" :entry="activeCalendar" :plan="current"/>
  </div>
  <template v-else-if="current">
   <section class="hv-card">
    <div class="hv-between"><h2>{{current.title || '客户当前可见版本'}}</h2><van-tag type="primary">{{current.modules?'已生效':'已确认'}}</van-tag></div>
    <p v-if="current.goal && !current.modules">{{current.goal}}</p>
    <p v-if="current.author || current.date || current.confirmedAt || current.version" class="hv-muted">{{[current.author,current.confirmedAt || current.date,displayVersion(current.version)].filter(Boolean).join(' · ')}}</p>
    <van-cell v-if="current.start || current.end" title="方案周期" :value="[current.start,current.end].filter(Boolean).join(' 至 ')"/>
    <van-cell v-if="current.review" title="下次阶段回顾" :value="current.review"/>
    <van-cell v-if="current.frequency" title="随访安排" :label="current.frequency"/>
    <van-cell v-for="(value,label) in current.domainContent" :key="label" :title="label" :label="value"/>
   </section>
   <section v-if="calendarLinks.length" class="hv-plan-actions" aria-label="计划查看">
    <van-button v-for="{ route: target, entry } in calendarLinks" :key="target" plain type="primary" :icon="entry.icon" @click="navigate(target)">{{entry.title}}</van-button>
   </section>
   <section v-if="current.servicePackage?.name" class="hv-card">
    <h2>服务包</h2>
    <van-cell :title="current.servicePackage.name" :value="current.servicePackage.status"/>
    <van-cell v-if="current.servicePackage.validFrom || current.servicePackage.validUntil" title="服务周期" :value="[current.servicePackage.validFrom,current.servicePackage.validUntil].filter(Boolean).join(' 至 ')"/>
    <van-cell v-if="current.servicePackage.orderId" title="关联订单" :value="current.servicePackage.orderId"/>
    <van-cell v-if="current.servicePackage.paymentStatus" title="付款状态" :value="current.servicePackage.paymentStatus"/>
   </section>
   <section v-if="current.modules?.length" class="hv-card"><h2>方案内容</h2>
    <van-collapse v-model="opened" :border="false">
     <van-collapse-item v-for="entry in [...current.modules,...otherPlans]" :key="entry.title" :name="entry.title" :title="entry.title">
      <van-cell v-for="[label,value] in entry.details" :key="label" :title="label" :label="value"/>
      <template v-if="entry.meals?.length">
       <van-cell title="每日食谱"/>
       <van-cell v-for="meal in entry.meals" :key="meal.date" :title="meal.date">
        <template #label><div>早餐 {{meal.breakfast}}</div><div>午餐 {{meal.lunch}}</div><div>晚餐 {{meal.dinner}}</div></template>
       </van-cell>
      </template>
      <template v-if="entry.sleepPlan?.length">
       <van-cell title="睡眠干预"/>
       <van-cell v-for="night in entry.sleepPlan" :key="night.date" :title="night.date" :label="['夜间睡眠 1 次 · 每次 7 小时',night.audio].filter(Boolean).join(' · ')"/>
      </template>
     </van-collapse-item>
    </van-collapse>
   </section>
   <section v-if="groups.length" class="hv-card"><h2>方案内容</h2>
    <van-collapse v-model="opened" :border="false">
     <van-collapse-item v-for="group in groups" :key="group.id" :name="group.id" :title="group.title">
      <van-cell v-for="field in group.fields" :key="field.key" :title="field.label" :label="field.id==='target'?'已有目标':undefined" :value="displayValue(field)" v-bind="field.attrs"/>
     </van-collapse-item>
    </van-collapse>
   </section>
  </template>
  <van-empty v-else description="暂无已确认版本"/>`
};
