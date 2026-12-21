import {PatientMemberPages} from './patient-member-pages.mjs';
import {PatientPreviewCare,tasks} from './patient-preview-care.mjs';
import {PatientCheckinRewards,CHECKIN_REWARD_ROUTES} from './patient-checkin-rewards.mjs?v=20261111-lottery-entry2';
import {PatientCheckinLottery} from './patient-checkin-lottery.mjs?v=20261111-ui-only1';
import {PatientFullCase} from './patient-full-case.mjs?v=20261111-module-layout';
import {PatientServiceExperience} from './patient-service-experience.mjs?v=20261107-display-fill';
import {CHECKIN_ENTRIES,isCheckinPage} from './patient-checkin-entries.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {activeFeelingCheckin,ensureCheckinMock,HEART_RATE_CHECKIN,heartRateCheckinDone,patientPlanCheckins,saveMockTask} from './patient-checkin-mock.mjs';
import {PatientPreviewWenkang} from './patient-preview-wenkang.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';

const CheckinRecordConfirm={
 props:{show:Boolean,rows:Array,date:String},emits:['update:show','confirm'],
 template:`<van-dialog :show="show" @update:show="$emit('update:show',$event)" title="核对本次记录" show-cancel-button confirm-button-text="确认打卡" class="ck-confirm" @confirm="$emit('confirm')"><div class="ck-confirm-body"><p class="ck-muted">{{date}}</p><p v-for="row in rows" :key="row.id"><span>{{row.label}}</span><strong>{{Array.isArray(row.value)?row.value.join('、'):row.value}} {{row.unit}}</strong></p></div></van-dialog>`,
};
const CheckinBusinessPage={...PatientPreviewCare,name:'CheckinBusinessPage',components:{...PatientPreviewCare.components,PatientPreviewRecordConfirm:CheckinRecordConfirm}};

export const PatientCheckinPages={
 name:'PatientCheckinPages',components:{PatientMemberPages,CheckinBusinessPage,PatientCheckinRewards,PatientCheckinLottery,PatientFullCase,PatientServiceExperience,PatientPreviewWenkang},
 props:{mode:String},emits:['return','navigate','chat','home'],
 setup(props,{emit}){
  const {inject,provide,ref,computed,unref,nextTick}=window.Vue,ctx=inject('previewContext');
  const plannedValue=ref('');
  const content=ref(null),business=ref(null),scheduled=ref(null);
  let openingRecords=new Set(),openingRoute='',pendingFile,openingPoints=0;
  const trail=usePatientPageTrail(content,()=>finish());
  const {visible,route,depth,back}=trail;
  const samplePlan=computed(()=>unref(ctx.patient)?.id===PATIENT_FULL_CASE.patientId),primary=computed(()=>route.value.split('/')[0]);
  const heartRatePage=computed(()=>samplePlan.value&&route.value===HEART_RATE_CHECKIN.route);
  const availableTasks=computed(()=>patientPlanCheckins(unref(ctx.patient)?.id,{patient:unref(ctx.patient)}).filter(item=>item.date===ctx.ui.checkinDaily.date).map(item=>({...item,short:item.title,frequency:'按计划',planned:true})));
  const selectedPlanTask=computed(()=>availableTasks.value.find(item=>item.id===decodeURIComponent(route.value.split('/')[1]||'')));
  const savePlanned=()=>{
   const task=selectedPlanTask.value;if(!task||!plannedValue.value.trim())return;
   saveMockTask(ctx,{id:task.taskId,short:task.title,date:task.date,planItemId:task.id},[{id:task.taskId,label:task.requiredRecord||'执行记录',value:plannedValue.value,unit:''}]);
   ctx.ui.completed=[...new Set([...ctx.ui.completed,task.taskId])];plannedValue.value='';back();
  };

  const isTaskDone=task=>ctx.ui.checkinMock.records.some(row=>row.date===ctx.ui.checkinDaily.date&&(row.planItemId===task.id||row.taskId===task.taskId));
  const saveHeartRate=values=>{
   if(!heartRatePage.value||!Number.isFinite(values.heartRate))return;
   saveMockTask(ctx,HEART_RATE_CHECKIN,[{id:'heartRate',label:'心率',value:values.heartRate,unit:'次/分'}]);
  };
  const mayView=computed(()=>samplePlan.value||(
   primary.value==='checkin-detail'&&availableTasks.value.some(task=>task.id===route.value.split('/')[1])
   ||primary.value==='checkin-record'&&ctx.ui.checkinMock?.records.some(record=>record.id===route.value.split('/')[1])
   ||primary.value==='checkin-day'&&[...ctx.ui.checkinMock.records,...ctx.ui.checkinMock.signins].some(record=>record.date===route.value.split('/')[1])));
  const isForm=computed(()=>['checkin-detail','checkin-questionnaire','checkin-plan'].includes(primary.value));
  const formTask=()=>openingRoute==='checkin-questionnaire'?'feeling':openingRoute.split('/')[1];
  const finish=()=>{
   const row=ctx.ui.checkinMock.records.find(row=>!openingRecords.has(row.id)&&(row.taskId===formTask()||row.planItemId===decodeURIComponent(openingRoute.split('/')[1]||'')));
   emit('return',{status:row?'saved':'exited',record:row,reward:ctx.ui.points-openingPoints,route:openingRoute,form:isForm.value});
  };
  const close=()=>trail.leave();
  const go=target=>{
   const saved=target.startsWith('checkin-record/')&&ctx.ui.checkinMock.records.find(row=>row.id===target.split('/')[1]&&!openingRecords.has(row.id));
   if(saved&&isForm.value){back();return;}
   if(isForm.value&&['education','reminders'].includes(target)){
    if(trail.snapshot().routes.includes('checkin-today'))trail.go('checkin-today');
    else trail.leave(()=>emit('home'));
    return;
   }
   if(['education','reminders'].includes(target)){trail.leave(()=>emit('home'));return;}
   if(target==='help'){trail.leave(()=>ctx.openHumanChat());return;}
   if(isCheckinPage(target))trail.go(target);
   else trail.leave(()=>emit('navigate',target));
  };
  provide('previewContext',{...ctx,go,goPoints:()=>go('points-mall/gifts'),openChat:()=>trail.leave(()=>emit('chat')),askAi:()=>trail.leave(()=>emit('chat'))});
  const open=(target,file)=>{
   if(visible.value){go(target);return;}
   ensureCheckinMock(ctx);
   scheduled.value=activeFeelingCheckin(unref(ctx.patient)?.id);
   ctx.ui.pointsReturn='education';
   openingRecords=new Set(ctx.ui.checkinMock.records.map(row=>row.id));openingRoute=target;
   openingPoints=ctx.ui.points;pendingFile=file;
   trail.go(target);
   nextTick(()=>{if(pendingFile&&business.value){business.value.selectTaskFiles({target:{files:[pendingFile],value:''}});pendingFile=null;}});
  };
  const title=computed(()=>({member:'体质问卷','checkin-plan':selectedPlanTask.value?.title||'执行事项','checkin-answer':'答一答','checkin-today':'今日待办','checkin-welfare':'日常福利','checkin-lottery':'幸运抽奖','checkin-detail':tasks.find(task=>task.id===route.value.split('/')[1])?.short||'本次记录','checkin-questionnaire':'说说最近的情况','checkin-history':'打卡记录','checkin-day':'当日记录','checkin-record':'本次记录','points-history':'积分明细','points-mall':'积分换购','redeem-detail':'换购详情','redeem-confirm':'确认积分换购','redeem-result':'换购结果','redemption-records':'换购记录','redemption-record':'换购记录详情','learning-list':'看一看',learn:'读一读','learning-content':'健康内容',lesson:'健康小课堂','game-list':'玩一玩',game:'健康小游戏',plan:'个人安排'})[primary.value]||'打卡详情');
  return {plannedValue,selectedPlanTask,savePlanned,visible,route,depth,content,business,primary,isForm,mayView,availableTasks,heartRatePage,isTaskDone,saveHeartRate,open,back,close,go,title,entries:CHECKIN_ENTRIES,rewardRoutes:CHECKIN_REWARD_ROUTES,ctx};
 },
 template:`<van-popup :show="visible" @update:show="value=>{if(!value)back()}" position="right" class="ck-detail" aria-label="打卡详情" :duration="0.2">
  <van-nav-bar :class="{'device-return-nav':heartRatePage}" :title="heartRatePage?'智能戒指':title" left-arrow :left-text="heartRatePage?'返回今日待办':mode==='chat'&&!depth?'返回对话':'返回'" @click-left="back"/><main ref="content" class="ck-detail-body">
   <patient-member-pages v-if="primary==='member'" :path="route.slice(7)" :navigate="go" :return-to-parent="back"/>
   <patient-preview-wenkang v-else-if="heartRatePage" route="my-devices/ring" auto-collect :device-return="back" @metrics-saved="saveHeartRate"/>
   <section v-else-if="primary==='checkin-plan'&&selectedPlanTask" class="pp-card"><h2>{{selectedPlanTask.title}}</h2><van-cell title="执行日期" :value="selectedPlanTask.date"/><p>{{selectedPlanTask.content}}</p><van-field v-model="plannedValue" :label="selectedPlanTask.requiredRecord||'执行记录'" label-align="top" type="textarea"/><van-button block round type="primary" @click="savePlanned">确认打卡</van-button></section>
   <section v-else-if="primary==='checkin-today'" class="pp-card"><h2>今日待办</h2><van-cell v-for="task in availableTasks" :key="task.id" :title="task.short" :label="task.route?'智能戒指':task.frequency+' · '+task.time" :value="isTaskDone(task)?'已完成':'待完成'" is-link @click="go('checkin-plan/'+encodeURIComponent(task.id))"/><van-empty v-if="!availableTasks.length" description="暂无本人待办安排"/></section>
   <section v-else-if="primary==='checkin-answer'" class="pp-card"><van-cell title="近况问卷" is-link @click="go('checkin-questionnaire')"/><van-cell title="体质问卷" is-link @click="go('member/constitution/capture')"/></section>
   <section v-else-if="primary==='checkin-welfare'" class="pp-card"><van-cell v-for="item in [['看一看','learning-list'],['读一读','learn'],['玩一玩','game-list'],['答一答','checkin-questionnaire']]" :key="item[1]" :title="item[0]" is-link @click="go(item[1])"/><van-cell v-for="entry in entries.filter(item=>item.id==='measure')" :key="entry.id" :title="entry.label" :icon="entry.icon" is-link @click="go(entry.route)"/></section>
   <patient-service-experience v-else-if="primary==='points-history'" :route="route"/>
   <section v-else-if="primary==='checkin-lottery'" class="pp-card"><patient-checkin-lottery/></section>
   <patient-checkin-rewards v-else-if="rewardRoutes.includes(primary)" :route="route"/>
   <van-empty v-else-if="!mayView&&['checkin-detail','checkin-questionnaire','checkin-day','checkin-record','plan'].includes(primary)" description="暂无本人安排或记录"/>
   <patient-full-case v-else-if="primary==='plan'" :route="route"/>
   <checkin-business-page v-else ref="business" :route="route"/>
   <van-button v-if="isForm&&mode==='chat'" block plain round class="ck-return-button" @click="close">返回原对话</van-button>
  </main>
 </van-popup>`,
};
