import {PatientPreviewNurture} from './patient-preview-nurture.mjs';
import {patientCarePackageFor,patientCarePlanFor} from './patient-care-current-plan.mjs?v=20261201-execution-rating3';
import {PatientCareProgress} from './patient-care-progress.mjs?v=20261201-execution-rating3';
import {standardCareCases} from './patient-care-approved-details.mjs';
import {CARE_ASSESSMENT_ENTRY} from './patient-care-entries.mjs?v=20261130-report-hub';
import {PatientCarePlanStatus,patientDemoPlanPresentation} from './patient-care-plan-status.mjs';
import {createDemoPlanRecommendation,DEMO_PLAN_REVIEW_CHANGE,DEMO_RECOMMENDATION_PACKAGE_ID,readDemoPlanReview} from './plan-review-demo.mjs';
import {load} from './store.mjs';

const moduleLinks=[
 ['04','生活','flower-o'],
 ['05','运动','guide-o'],
 ['08','用药','clock-o'],
 ['06','心理','like-o'],
 ['09','教育','newspaper-o'],
 ['07','调理','hot-o'],
];

// Presentation fixtures only. These do not calculate recommendations or change plans.
const recommendedPreviewIds={'pc-hypertension-jzg':['weight','sleep']};

export function useCareHomePlan(ctx,member){
  const {computed,unref}=window.Vue;
  const loggedIn=computed(()=>Boolean(unref(ctx.loggedIn)));
  const data=PatientPreviewNurture.setup({route:'management'});
  const currentPlan=computed(()=>{const patient=unref(ctx.patient);return patientCarePlanFor(patient?.id,patient)||data.currentPlan.value;});
  const plan=computed(()=>{
   if(!unref(ctx.loggedIn)||unref(member?.enrollmentStatus)!=='已入组')return null;
   if(currentPlan.value)return currentPlan.value;
   const existing=data.plan.value;
   if(!existing)return null;
   const period=existing.start&&existing.end?`${existing.start} 至 ${existing.end}`:'';
   return {...existing,summary:existing.goal,period};
  });
  const pack=computed(()=>{const patient=unref(ctx.patient);return patientCarePackageFor(patient?.id,patient)||data.activePackage.value;});
  const pastPlan=computed(()=>{
   const patient=unref(ctx.patient);
   return loggedIn.value&&patientCarePlanFor(patient?.id,patient,{history:true});
  });
  const serviceEntry=computed(()=>{
   if(!plan.value||plan.value.recommendation)return null;
   const item=pack.value;
   return item
    ? {label:'服务包',route:'care-package/'+encodeURIComponent(item.id),icon:'bag-o'}
    : {label:'服务权益',route:'membership',icon:'bag-o'};
  });
  return {loggedIn,data,currentPlan,plan,pack,pastPlan,serviceEntry};
}

export const PatientCareHome={
 name:'PatientCareHome',components:{PatientCareProgress,PatientCarePlanStatus},props:{careData:Object},emits:['chat'],
 setup(props){
  const {computed,inject,ref,unref,onMounted,onBeforeUnmount}=window.Vue;
  const ctx=inject('previewContext');
  const {loggedIn,data,currentPlan,plan,pack,pastPlan,serviceEntry}=props.careData;
  const modulesExpanded=computed({get:()=>Boolean(ctx.ui.careModulesExpanded),set:value=>{ctx.ui.careModulesExpanded=value;}});
  const revision=ref(0),refresh=()=>revision.value++;
  const events=['demo-change',DEMO_PLAN_REVIEW_CHANGE,'storage'];
  onMounted(()=>events.forEach(event=>window.addEventListener(event,refresh)));
  onBeforeUnmount(()=>events.forEach(event=>window.removeEventListener(event,refresh)));
  const patient=computed(()=>{
   revision.value;
   const current=unref(ctx.patient)||{};
   return current.id?(load().patients.find(row=>row.id===current.id)||current):current;
  });
  const review=computed(()=>{revision.value;return readDemoPlanReview(patient.value.id);});
  const reviewPlan=computed(()=>loggedIn.value?patientDemoPlanPresentation(review.value):null);
  const noPlan=computed(()=>loggedIn.value&&!reviewPlan.value&&!plan.value&&!pastPlan.value);
  const recommendationSample=()=>standardCareCases.find(item=>String(patient.value.focus||'').includes(item.name))||standardCareCases.find(item=>item.id==='constitution');
  const baseline=computed(()=>patient.value.browserIntake?.baseline?.submitted);
  const assessment=computed(()=>{
   const report=patient.value.clientSelfAssessment;
   return report?.id&&report.patientId===patient.value.id&&report.assessmentType==='self'&&report.status==='已生成'&&
    (!report.baselineReceipt||report.baselineReceipt===baseline.value?.receipt?.record_ref)?report:null;
  });
  const requiresAssessment=computed(()=>!assessment.value||review.value.recommendations.some(row=>row.assessmentId===assessment.value.id));
  const nextAction=computed(()=>{
   if(!loggedIn.value||review.value.locked)return '';
   if(noPlan.value)return !baseline.value?'请填写健康问卷':!assessment.value?'生成评估报告':'请生成标准方案';
   if(!baseline.value)return '填写基线问卷';
   if(requiresAssessment.value)return '前往问康';
   return review.value.latest?'重新生成推荐方案':'生成推荐方案';
  });
  const purchaseRoute=computed(()=>{
   const row=reviewPlan.value;
   return row?.status==='recommended'&&row.packageId?
    'shop-product/'+encodeURIComponent(row.packageId)+'/recommendation/'+encodeURIComponent(row.id):'';
  });
  const recommendedCases=computed(()=>(recommendedPreviewIds[unref(ctx.patient)?.id]||[])
   .map(id=>standardCareCases.find(item=>item.id===id)).filter(Boolean));
  const generateRecommendation=()=>{
   if(!loggedIn.value||readDemoPlanReview(patient.value.id).locked)return;
   if(!baseline.value){ctx.go('member/archive/history');return;}
   if(noPlan.value&&!assessment.value){ctx.go(CARE_ASSESSMENT_ENTRY);return;}
   if(requiresAssessment.value){ctx.go('home');return;}
   const sample=recommendationSample();
   try{
    createDemoPlanRecommendation(patient.value.id,{planId:sample.id,title:sample.title,packageId:DEMO_RECOMMENDATION_PACKAGE_ID,assessmentId:assessment.value.id,executionItems:sample.sections.map((section,index)=>({id:'item-'+index,title:section.title,content:section.content,frequency:'按原方案',followupFrequency:'按原方案'}))});
   }catch(error){ctx.notice(error.message);}
  };
  const moduleShortcuts=computed(()=>moduleLinks.flatMap(([id,label,icon])=>{
   if(currentPlan.value){
    const title=data.sections.find(section=>section.id===id)?.label;
    const index=currentPlan.value.modules.findIndex(entry=>entry.title===title);
    return index<0?[]:[{label,icon,route:'plan/care-module/'+index}];
   }
   return data.plan.value?.sections?.some(section=>section.id===id)?[{label,icon,route:'plan/section/'+id}]:[];
  }));
  const primaryModules=computed(()=>moduleShortcuts.value.filter(item=>['生活','运动','用药'].includes(item.label)));
  const moreModules=computed(()=>moduleShortcuts.value.filter(item=>!['生活','运动','用药'].includes(item.label)));
  const planShortcuts=computed(()=>(currentPlan.value?.plans||[
   {title:'执行计划',summary:'查看每日与周期安排',icon:'todo-list-o'},
   {title:'随访计划',summary:'查看随访安排',icon:'calendar-o'},
  ]).map((entry,index)=>({...entry,route:index===0?'plan/execution':'plan/followup'})));
  return {noPlan,plan,pack,pastPlan,serviceEntry,primaryModules,moreModules,modulesExpanded,publicStandards:standardCareCases,recommendedCases,reviewPlan,nextAction,purchaseRoute,generateRecommendation,planShortcuts,go:ctx.go};
 },
 template:`<div class="care-home care-card-surface" aria-label="养护方案">
  <section v-if="reviewPlan" class="care-card care-plan-heading">
   <patient-care-plan-status :status="reviewPlan.status"/>
   <h1>{{reviewPlan.title}}</h1>
   <van-button block round plain type="primary" @click="go('plan/contents')">{{['approved','started'].includes(reviewPlan.status)?'查看方案':'查看推荐方案'}}</van-button>
   <van-button v-if="purchaseRoute" block round type="primary" @click="go(purchaseRoute)">购买服务包</van-button>
   <van-button v-else-if="reviewPlan.paidOrderId" block round plain @click="go('shop-order/'+encodeURIComponent(reviewPlan.paidOrderId))">查看订单</van-button>
   <van-button v-if="nextAction" block round plain @click="generateRecommendation">{{nextAction}}</van-button>
   <van-button v-else-if="['reviewing','approved','started'].includes(reviewPlan.status)" block round plain disabled>重新生成推荐方案</van-button>
  </section>
  <template v-else-if="plan">
   <section class="care-card care-plan-heading" role="button" tabindex="0" aria-labelledby="care-plan-title" @click="go('plan/contents')" @keydown.enter.prevent="go('plan/contents')" @keydown.space.prevent="go('plan/contents')">
    <patient-care-plan-status status="started"/>
    <h1 id="care-plan-title">{{plan.title}}</h1>
    <van-icon class="care-plan-arrow" name="arrow" aria-hidden="true"/>
    <p v-if="plan.summary">{{plan.summary}}</p>
    <p v-if="plan.period">{{plan.period}}<template v-if="plan.currentDay&&!plan.progressAssessments"> · 第{{plan.currentDay}}天</template></p>
   </section>
   <patient-care-progress :plan="plan" :recommendation="plan.recommendation"/>
   <van-cell v-if="serviceEntry&&pack" class="care-card care-home-cell care-home-package" :value="pack.name" icon="bag-o" is-link @click="go(serviceEntry.route)">
    <template #title><span>服务包</span><van-tag v-if="pack.paymentStatus==='已付款'" plain round type="primary">已购</van-tag></template>
   </van-cell>
   <van-cell v-else-if="serviceEntry" class="care-card care-home-cell" :title="serviceEntry.label" icon="bag-o" is-link @click="go(serviceEntry.route)"/>
   <section v-if="primaryModules.length||moreModules.length" class="care-module-group" aria-label="养护快捷入口">
    <div class="care-module-shortcuts"><van-button v-for="entry in primaryModules" :key="entry.route" class="care-card" @click="go(entry.route)"><van-icon :name="entry.icon" aria-hidden="true"/><span>{{entry.label}}</span></van-button></div>
    <van-button v-if="moreModules.length" class="care-more-toggle" plain :aria-expanded="modulesExpanded" aria-controls="care-more-modules" @click="modulesExpanded=!modulesExpanded">{{modulesExpanded?'收起':'更多'}}<van-icon :name="modulesExpanded?'arrow-up':'arrow-down'"/></van-button>
    <div v-if="modulesExpanded" id="care-more-modules" class="care-module-shortcuts"><van-button v-for="entry in moreModules" :key="entry.route" class="care-card" @click="go(entry.route)"><van-icon :name="entry.icon" aria-hidden="true"/><span>{{entry.label}}</span></van-button></div>
   </section>
   <section class="care-home-pair" aria-label="计划入口">
    <van-button v-for="entry in planShortcuts" :key="entry.route" class="care-card care-plan-shortcut" block @click="go(entry.route)">
     <van-icon class="care-shortcut-icon" :name="entry.icon" aria-hidden="true"/>
     <strong>{{entry.title}}</strong>
     <small>{{entry.summary}}</small>
    </van-button>
   </section>
  </template>
  <template v-else-if="pastPlan">
   <van-cell class="care-card care-home-cell" title="方案历史" :label="pastPlan.title" icon="records-o" is-link @click="go('plan-versions')"/>
   <patient-care-progress :plan="pastPlan"/>
   <van-button v-if="nextAction" block round type="primary" @click="generateRecommendation">{{nextAction}}</van-button>
  </template>
  <section v-else-if="noPlan" class="care-card care-plan-heading care-generate">
   <p>您还未生成标准方案，请填写基线问卷完成评估获取标准方案</p>
   <van-button v-if="nextAction" block round type="primary" @click="generateRecommendation">{{nextAction}}</van-button>
  </section>
  <section v-if="noPlan" class="care-plan-modules" aria-labelledby="care-standards-title">
   <div class="care-cases-heading"><h2 id="care-standards-title">标准方案</h2></div>
   <div id="care-public-standards" class="care-home-pair">
    <van-cell v-for="item in publicStandards" :key="item.id" class="care-card care-home-cell care-case-card" :title="item.name" is-link @click="go('standard-plan/'+item.id)"/>
   </div>
  </section>
  <section v-if="plan&&!reviewPlan&&recommendedCases.length" class="care-plan-modules" aria-labelledby="care-cases-title">
   <div class="care-cases-heading"><h2 id="care-cases-title">其他推荐方案</h2></div>
   <div class="care-home-pair">
    <van-cell v-for="item in recommendedCases" :key="item.id" class="care-card care-home-cell care-case-card" :title="item.name" is-link @click="go('care-standard/'+item.id)"/>
   </div>
  </section>
 </div>`,
};
