import {PatientCareApprovedDetails,careApprovedDetail} from './patient-care-approved-details.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs';

export const PatientCarePlanHistory={
 name:'PatientCarePlanHistory',
 components:{PatientCareApprovedDetails},
 props:{route:{type:String,required:true}},
 setup(props){
  const {computed,inject,unref}=window.Vue;
  const ctx=inject('previewContext');
  const plan=computed(()=>{
   const patient=unref(ctx.patient);
   return unref(ctx.loggedIn)&&patientCarePlanFor(patient?.id,patient,{history:true});
  });
  const view=computed(()=>props.route.split('/').slice(1).join('/'));
  const detail=computed(()=>{
   if(!view.value)return null;
   const details=careApprovedDetail('plan/'+view.value,plan.value);
   return details&&{...details,historical:true};
  });
  const open=target=>ctx.go('plan-versions/'+target.slice('plan/'.length));
  return {plan,detail,open,chat:()=>ctx.openChat?.()};
 },
 template:`<patient-care-approved-details v-if="detail" :key="route" :detail="detail" @navigate="open" @chat="chat"/>
 <section v-else-if="plan" class="pp-card care-approved-overview">
  <van-tag plain type="primary">已出组</van-tag>
  <h2>{{plan.title}}</h2>
  <p>{{plan.period}}</p>
  <van-cell title="实际出组日期" :value="plan.actualEnd||'—'"/>
  <van-cell title="本期健康结局" :value="plan.healthOutcome||'—'"/>
  <van-cell title="方案内容" is-link @click="open('plan/contents')"/>
  <van-cell title="执行计划" is-link @click="open('plan/execution')"/>
  <van-cell title="随访计划" is-link @click="open('plan/followup')"/>
 </section>
 <van-empty v-else description="未找到这条记录"/>`,
};
