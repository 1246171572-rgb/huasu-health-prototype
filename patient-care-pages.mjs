import {PatientFullCase,fullCaseTitle} from './patient-full-case.mjs?v=20261111-module-layout';
import {PatientPreviewNurture} from './patient-preview-nurture.mjs';
import {PatientPreviewCare} from './patient-preview-care.mjs';
import {PatientServiceExperience,SERVICE_EXPERIENCE_ROUTES,SERVICE_EXPERIENCE_TITLES} from './patient-service-experience.mjs?v=20261201-accompany-step-order';
import {PlanExecutionReview,packagesFor} from './plan-service-packages.mjs';
import {PatientCareMetrics} from './patient-care-metrics.mjs';
import {PatientCareReports,patientReportPageTitle} from './patient-care-reports.mjs?v=20261201-monthly-reviews';
import {PatientCarePlanHistory} from './patient-care-plan-history.mjs';
import {CARE_ASSESSMENT_ENTRY,isCarePage} from './patient-care-entries.mjs?v=20261130-report-hub';
import {PatientPaperReport} from './patient-paper-report.mjs?v=20261201-paper-report';
import {PatientMemberPages,memberPageTitle} from './patient-member-pages.mjs';
import {SevenDimensions,hasSevenDimensions} from './design-preview/patient-mine-member/seven-dimensions.mjs?v=20261126';
import {PatientCareApprovedDetails,careApprovedDetail} from './patient-care-approved-details.mjs';
import {patientCarePlanFor,patientCarePackageFor} from './patient-care-current-plan.mjs';
import {PatientCareRecommendation,CARE_RECOMMENDATION_ROUTE} from './patient-care-recommendation.mjs';
import {PatientCarePlanStatus,patientDemoPlanPresentation} from './patient-care-plan-status.mjs';
import {DEMO_PLAN_REVIEW_CHANGE,readDemoPlanReview} from './plan-review-demo.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';
import {PatientPlanSchedules} from './patient-plan-schedules.mjs';

// Keep original pages and their data bindings; only manage the detail view and its return path.
export const PatientCarePages={
 name:'PatientCarePages',components:{PatientCareApprovedDetails,PatientCareRecommendation,PatientCarePlanStatus,PatientMemberPages,SevenDimensions,PatientFullCase,PatientPreviewNurture,PatientPreviewCare,PatientServiceExperience,PatientPlanSchedules,PlanExecutionReview,PatientCareMetrics,PatientCareReports,PatientCarePlanHistory,PatientPaperReport},
 props:{sourceMode:String},emits:['navigate','chat','ask','return'],
 setup(props,{emit}){
  const {ref,computed,inject,provide,unref,onMounted,onBeforeUnmount}=window.Vue,ctx=inject('previewContext');
  const member=inject('patientMemberData',null);
  const data=PatientPreviewNurture.setup({route:'management'}),body=ref(null);
  const trail=usePatientPageTrail(body,()=>{if(props.sourceMode==='chat')emit('return');});
  const {visible,route,depth,back}=trail;
  const assessing=computed(()=>route.value===CARE_ASSESSMENT_ENTRY);
  const returnAfterAssessment=()=>{if(visible.value&&assessing.value)trail.leave();};
  provide('careDetailOverlay',true);
  const primary=computed(()=>route.value.split('/')[0]),patient=computed(()=>unref(ctx.patient)||{});
  const planRevision=ref(0),refreshPlan=()=>planRevision.value++;
  const planEvents=[DEMO_PLAN_REVIEW_CHANGE,'storage'];
  onMounted(()=>planEvents.forEach(event=>window.addEventListener(event,refreshPlan)));
  onBeforeUnmount(()=>planEvents.forEach(event=>window.removeEventListener(event,refreshPlan)));
  const reviewedPlan=computed(()=>{
   planRevision.value;
   return unref(ctx.loggedIn)?patientDemoPlanPresentation(readDemoPlanReview(patient.value.id)):null;
  });
  const reviewedPlanView=computed(()=>route.value==='plan/contents'?reviewedPlan.value:null);
  const packages=computed(()=>{
   const pack=patientCarePackageFor(patient.value.id,patient.value);
   return unref(ctx.loggedIn)&&pack?[pack]:packagesFor(patient.value.id);
  });
  const memberPath=computed(()=>primary.value==='member'?route.value.slice('member/'.length):'');
  const recommendation=computed(()=>unref(ctx.loggedIn)&&unref(member?.enrollmentStatus)==='已入组'
   ?patientCarePlanFor(patient.value.id,patient.value)?.recommendation:null);
  const showRecommendation=computed(()=>route.value===CARE_RECOMMENDATION_ROUTE);
  const approvedDetail=computed(()=>{
   const id=unref(ctx.loggedIn)?patient.value.id:undefined;
   return careApprovedDetail(route.value,data.currentPlan.value,patientCarePackageFor(id,patient.value));
  });
  const showPlanDimensions=computed(()=>visible.value&&route.value==='plan/contents'&&!depth.value
   &&hasSevenDimensions(unref(member?.patient),unref(member?.enrollmentStatus)));
  const open=target=>{
   if(target==='plan/contents'&&reviewedPlan.value){trail.go(target);return;}
   const historical=/^plan(?:\/|$)/.test(target)&&unref(ctx.loggedIn)&&
    patientCarePlanFor(patient.value.id,patient.value,{history:true});
   trail.go(historical?target.replace(/^plan/,'plan-versions'):target);
  };
  const go=target=>{
   if(target==='management'){trail.leave();return;}
   if(isCarePage(target))open(target);
   else {
    const origin=trail.snapshot();
    trail.leave(()=>emit('navigate',target,origin));
   }
  };
  const ask=()=>trail.leave(()=>emit('chat'));
  provide('previewContext',{...ctx,go,openChat:ask,askAi:(text,options)=>trail.leave(()=>emit('ask',text,options))});
  const title=computed(()=>primary.value==='assessment-reports'?patientReportPageTitle(route.value):approvedDetail.value?.title||(primary.value==='plan'?fullCaseTitle(route.value,data.plan.value?.sections):({'care-interventions':'我的干预安排','care-review':'随访与阶段回顾','care-rights':'已购服务包','care-progress':'我的方案进度','care-package':'我的服务包','care-service-records':'服务使用记录',trends:'核心指标与目标',followup:'随访记录',assessment:'阶段回顾','assessment-reports':'评估报告','plan-versions':'方案历史','stage-reports':'阶段报告','stage-report':'阶段报告详情','checkin-history':'实际执行记录','checkin-day':'当日记录','checkin-record':'记录详情'})[primary.value]||SERVICE_EXPERIENCE_TITLES[primary.value]||'养护详情'));
  return {...data,visible,route,assessing,returnAfterAssessment,memberPath,memberPageTitle,approvedDetail,reviewedPlanView,showPlanDimensions,recommendation,showRecommendation,depth,body,primary,patient,packages,open,openTrail:trail.openTrail,go,back,ask,title,openHospital:()=>ctx.openExternal('hospital'),experienceRoutes:SERVICE_EXPERIENCE_ROUTES};
 },
 template:`<van-popup :show="visible" @update:show="value=>{if(!value)back()}" position="right" class="care-detail-popup" aria-label="养护详情" :duration="0.2">
  <van-nav-bar :title="assessing?'健康评估':(showRecommendation&&recommendation?.title)||memberPageTitle(memberPath)||title" left-arrow :left-text="memberPath==='archive/history'||depth?'返回':sourceMode==='chat'?'返回对话':'返回养护'" :right-text="memberPath==='archive/history'?'联系医生':''" @click-left="back" @click-right="memberPath==='archive/history'&&openHospital()">
   <template v-if="memberPath!=='archive/history'" #right><van-button plain icon="chat-o" aria-label="问健康管家" @click="ask">健康管家</van-button></template>
  </van-nav-bar>
  <main ref="body" class="care-detail-body">
   <patient-paper-report v-if="visible&&assessing" allow-generate auto-generate standalone @saved="returnAfterAssessment"/>
   <patient-member-pages v-else-if="memberPath&&visible" :path="memberPath" :navigate="go" :return-to-parent="back">
    <template v-if="recommendation&&memberPath.startsWith('assessment/preview/')" #assessment-footer>
     <patient-care-recommendation :recommendation="recommendation" report-footer/>
    </template>
   </patient-member-pages>
   <template v-else-if="showRecommendation">
    <patient-care-recommendation v-if="recommendation" :recommendation="recommendation"/>
    <van-empty v-else description="暂无服务包记录"/>
   </template>
   <section v-else-if="reviewedPlanView" class="pp-card care-approved-overview">
    <patient-care-plan-status :status="reviewedPlanView.status"/>
    <h1>{{reviewedPlanView.title}}</h1><template v-if="reviewedPlanView.exit"><van-cell title="实际出组日期" :value="reviewedPlanView.exit.date"/><van-cell title="本期健康结局" :value="reviewedPlanView.exit.outcome"/></template>
    <section v-for="item in reviewedPlanView.executionItems" :key="item.id" class="pp-card"><h2>{{item.title}}</h2><p>{{item.content}}</p><van-cell title="执行频次" :value="item.frequency"/><van-cell title="随访频次" :value="item.followupFrequency"/></section>
    <p v-if="reviewedPlanView.startDate">{{reviewedPlanView.startDate}}<template v-if="reviewedPlanView.currentDay"> · 第{{reviewedPlanView.currentDay}}天</template></p>
    <van-button v-if="['recommended','doctor_pending','reviewing'].includes(reviewedPlanView.status)" plain block type="primary" @click="go('care-standard/'+encodeURIComponent(reviewedPlanView.planId))">查看标准方案</van-button>
   </section>
   <patient-care-approved-details v-else-if="approvedDetail" :key="route" :detail="approvedDetail" @navigate="go" @chat="ask"/>
   <div v-else-if="showPlanDimensions" class="patient-member-pages"><seven-dimensions /></div>
   <patient-full-case v-else-if="primary==='plan'" :route="route"/>
   <patient-preview-nurture v-else-if="['care-package','care-service-records'].includes(primary)" :route="route"/>
   <patient-care-metrics v-else-if="primary==='trends'" :route="route"/>
   <patient-care-reports v-else-if="primary==='assessment-reports'" :route="route"/>
   <patient-care-plan-history v-else-if="primary==='plan-versions'" :route="route"/>
   <template v-else-if="primary==='care-rights'"><section v-for="pack in packages" :key="pack.id" class="pp-card"><van-tag plain type="primary">{{pack.status}}</van-tag><h2>{{pack.name}}</h2><p>{{dotDate(pack.validFrom)}} — {{dotDate(pack.validUntil)}}</p><van-cell v-for="item in pack.items" :key="item.id" :title="item.name" :label="'共'+item.total+'次 · 已用'+usedCount(item)+'次'" :value="'剩余'+remainingCount(item)+'次'" is-link @click="go('care-service-records/'+encodeURIComponent(pack.id)+'/'+encodeURIComponent(item.id))"/><van-button block round type="primary" @click="go('care-package/'+encodeURIComponent(pack.id))">查看服务包</van-button></section><van-empty v-if="!packages.length" description="暂无服务包记录"/></template>
   <section v-else-if="primary==='care-interventions'" class="pp-card"><van-cell v-for="section in sections" :key="section.id" :title="section.label" is-link @click="go('plan/section/'+section.id)"/></section>
   <template v-else-if="primary==='care-review'"><section class="pp-card"><van-cell title="随访记录" icon="chat-o" is-link @click="go('followup')"/><van-cell title="阶段报告" icon="records-o" is-link @click="go('assessment-reports')"/></section></template>
   <template v-else-if="primary==='care-progress'"><section class="pp-card"><h2>我的方案进度</h2><van-cell title="开始日期" :value="ownPlan?dotDate(plan.start):'—'"/><van-cell title="结束日期" :value="ownPlan?dotDate(plan.end):'—'"/><van-progress :percentage="ownPlan&&progress?progress.percentage:0" :show-pivot="false"/><van-cell title="查看执行计划与记录" is-link @click="go('plan/execution')"/><van-cell title="上次实际随访" is-link @click="go('followup')"/><van-cell title="下次随访" is-link @click="go('plan/followup')"/><van-cell title="阶段回顾" is-link @click="go('care-review')"/></section></template>
   <van-empty v-else-if="!ownPlan" description="暂无本人记录"/>
   <template v-else-if="primary==='followup'&&plan?.cycleId"><patient-plan-schedules v-if="previousFollowup" :route="'plan/followup/'+encodeURIComponent(previousFollowup.routeId)" :customer-id="patient.id" :navigate="go"/><van-empty v-else description="暂无本人记录"/></template>
   <plan-execution-review v-else-if="primary==='followup'" :customer-id="patient.id" followup-only/>
   <patient-service-experience v-else-if="experienceRoutes.includes(primary)" :route="route"/>
   <patient-preview-care v-else :route="route"/>
  </main>
 </van-popup>`,
};
