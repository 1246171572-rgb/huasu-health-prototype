import {readExecutionEvaluation} from './plan-execution-evaluation.mjs';
import {useMineData} from './patient-mine-data.mjs';
import {CARE_RECOMMENDATION_ROUTE} from './patient-care-recommendation.mjs';
import {careExecutionProgress,careProgressImage} from './patient-care-progress-image.mjs?v=20261201-execution-rating2';

export const PatientCareProgress={
 name:'PatientCareProgress',props:{plan:Object,recommendation:Object},
 setup(props){
  const {computed}=window.Vue;
  const {loggedIn,ownSample,ctx}=useMineData();
  const revision=window.Vue.ref(0),refresh=()=>revision.value++;
  window.Vue.onMounted(()=>['demo-change','storage','focus'].forEach(event=>window.addEventListener(event,refresh)));
  window.Vue.onBeforeUnmount(()=>['demo-change','storage','focus'].forEach(event=>window.removeEventListener(event,refresh)));
  const progress=computed(()=>{revision.value;const result=careExecutionProgress(props.plan);const patient=window.Vue.unref(ctx.patient);const today=new Date().toLocaleDateString('sv-SE');const rating=readExecutionEvaluation(patient?.id).days?.[today];if(!rating?.rows?.length)return result;const day=result.period?.currentDay;return {...result,current:rating,assessments:[...result.assessments.filter(row=>row.day!==day),{...rating,day}]};});
  const period=computed(()=>progress.value.period),current=computed(()=>progress.value.current);
  const chart=computed(()=>period.value&&careProgressImage({...period.value,assessments:progress.value.assessments}));
  return {loggedIn,ownSample,period,current,chart,go:ctx.go,recommendationRoute:CARE_RECOMMENDATION_ROUTE};
 },
 template:`<section v-if="loggedIn" class="care-card care-progress-card" aria-label="方案进展">
  <div class="care-progress-body">
   <h2>方案进展</h2>
   <div class="care-progress-summary">
    <div v-if="current" class="care-progress-evaluation"><span>今日执行评价</span><strong><van-icon :name="['执行欠佳','待加强'].includes(current.label)?'warning':'checked'" :class="{'is-low':['执行欠佳','待加强'].includes(current.label)}"/>{{current.label}}</strong></div>
    <div v-if="period" class="care-progress-period"><strong>当前第{{period.currentDay}}天</strong><span>共{{period.duration}}天 · 还剩{{period.remaining}}天</span></div>
   </div>
   <img v-if="chart" class="care-progress-image" :src="chart.src" :alt="chart.alt"/>
  </div>
  <van-cell v-if="recommendation&&!ownSample" class="care-recommendation-link" :title="recommendation.title" icon="bag-o" is-link @click="go(recommendationRoute)"/>
 </section>`,
};
