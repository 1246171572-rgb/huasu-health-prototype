import {PatientPreviewCare} from './patient-preview-care.mjs';
import {CHECKIN_DATES,CHECKIN_HISTORY_SAMPLES,CHECKIN_VIEW_TASK_IDS} from './patient-preview-checkin.mjs?v=20261111-lottery-entry2';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {HEART_RATE_CHECKIN,heartRateCheckinDone,patientPlanCheckins,latestTaskRecords} from './patient-checkin-mock.mjs';
import {addPlanDays,localPlanDate} from './pc-client-execution-plan-model.mjs';

export const PatientCheckinHome={
 name:'PatientCheckinHome',emits:['open','request','chat'],
 setup(){
  const {inject,computed,ref,unref,watch}=window.Vue,ctx=inject('previewContext');
  const loggedIn=computed(()=>Boolean(unref(ctx.loggedIn)));
  const data=PatientPreviewCare.setup({route:loggedIn.value?'education':'checkin-empty'}),active=ref(0),track=ref(null),recordsVisible=ref(false);
  const patient=computed(()=>unref(ctx.patient)),showcase=computed(()=>patient.value?.id===PATIENT_FULL_CASE.patientId&&!patient.value.sourcePatientId);
  watch(()=>patient.value?.sourcePatientId,id=>{
   if(!id)return;
   const today=localPlanDate(new Date());
   if(data.daily.date!==today)Object.assign(data.daily,{date:today,selectedDate:today,signed:false});
  },{immediate:true});
  const ownTasks=computed(()=>{
   if(patient.value?.sourcePatientId)return (patient.value.tasks||[]).filter(item=>item.date===data.daily.date)
    .map(item=>({...item,short:item.title,icon:'notes-o',frequency:'按计划',planned:true}));
   if(showcase.value)return patientPlanCheckins(patient.value.id,{patient:patient.value}).filter(item=>item.date===data.daily.date).map(item=>({...item,short:item.title,icon:'notes-o',frequency:'按计划',planned:true}));
   if(!patient.value?.demoFiling)return [];
   return patientPlanCheckins(patient.value.id,{patient:patient.value}).filter(item=>item.date===data.daily.date)
    .map(item=>({...item,short:item.title,icon:'notes-o',frequency:'按计划',planned:true}));
  });
  const dates=computed(()=>[-3,-2,-1,0,1,2,3].map(offset=>{
   const date=addPlanDays(data.daily.date,offset);
   return {date,day:Number(date.slice(-2)),kind:offset===0?'today':offset>0?'future':'past'};
  }));
  const isDone=task=>{
   if(patient.value?.sourcePatientId)return task.status==='已完成';
   if(task.id===HEART_RATE_CHECKIN.id)return heartRateCheckinDone(ctx.ui);
   return task.planned?data.mock.records.some(row=>row.planItemId===task.id&&row.status==='已完成'):data.isDone(task);
  };
  const doneLabel=()=> '再次提交';
  const today=computed(()=>data.daily.selectedDate===data.daily.date),signed=date=>data.mock.signins.some(row=>row.date===date);
  const historyRows=computed(()=>{
   const date=data.daily.selectedDate,records=latestTaskRecords(data.mock.records.filter(row=>row.date===date));
   if(patient.value?.sourcePatientId)return (patient.value.tasks||[]).filter(row=>row.date===date&&row.status==='已完成')
    .map(row=>({...row,name:row.title,time:row.submittedAt?.slice(11)||row.time,note:row.status}));
   const samples=showcase.value?(CHECKIN_HISTORY_SAMPLES[date]?.records||[]).filter(row=>row.id!=='sign-in'&&!records.some(saved=>saved.taskId===row.id)):[];
   return [...records.map(row=>({...row,time:row.submittedAt.slice(11),note:row.status})),...samples].map(row=>({...row,name:row.name||ownTasks.value.find(task=>task.id===row.id)?.short||'打卡记录'}));
  });
  const selectDate=day=>{if(day.kind==='future')return;data.daily.selectedDate=day.date;active.value=0;track.value?.scrollTo({left:0});};
  const scroll=event=>{const first=event.target.firstElementChild;if(first)active.value=Math.round(event.target.scrollLeft/(first.getBoundingClientRect().width+10));};
  return {...data,loggedIn,goLogin:()=>ctx.goLogin('education'),ownTasks,today,signed,historyRows,recordsVisible,dates,isDone,doneLabel,active,track,selectDate,scroll,isView:task=>CHECKIN_VIEW_TASK_IDS.includes(task.id)};
 },
 template:`<div class="ck-home" aria-label="打卡首页">
  <section v-if="!loggedIn" class="ck-card"><van-empty description="登录后，查看本人的资料与安排"><van-button round type="primary" @click="goLogin">去登录</van-button></van-empty></section>
  <template v-else>
  <section class="ck-card ck-daily">
   <div class="ck-rewards-balance"><button @click="$emit('open','points-history')"><strong>{{points}}<small>积分</small></strong><span>打卡有奖励</span></button><div><van-button round plain @click="$emit('open','checkin-lottery')">抽奖</van-button><van-button round plain @click="$emit('open','points-mall/gifts')">积分换购</van-button></div></div>
  </section>
  <section class="ck-card ck-today"><div class="ck-row ck-tasks-heading"><h2>今日待办 <span>{{ownTasks.filter(isDone).length}} / {{ownTasks.length}}</span></h2><small class="ck-muted">按个人方案完成</small></div>
   <div ref="track" class="ck-task-track" aria-label="横向滑动查看今日待办" @scroll.passive="scroll">
    <article v-for="task in ownTasks" :key="task.id" class="ck-task" :data-checkin-task="task.id">
     <van-icon :name="isDone(task)?'checked':task.icon"/>
     <div class="ck-task-copy"><h3>{{task.short}}</h3><p>{{task.route?'智能戒指':task.frequency+' · '+task.time}}</p></div>
     <van-button v-if="isDone(task)" round plain type="primary" @click="$emit('open',task.route||(task.planned?'checkin-plan/'+encodeURIComponent(task.id):'checkin-detail/'+task.id))">{{doneLabel(task)}}</van-button>
     <van-button v-else-if="task.route" round type="primary" @click="$emit('open',task.route)">去采集</van-button>
     <van-button v-else-if="task.planned" round plain type="primary" @click="$emit('open','checkin-plan/'+encodeURIComponent(task.id))">去填写</van-button>
     <van-button v-else round type="primary" @click="$emit('request','checkin-detail/'+task.id,task.short)">{{isView(task)?'去查看':'去填写'}}</van-button>
    </article>
   </div>
   <div v-if="ownTasks.length>1" class="ck-dots" aria-hidden="true"><i v-for="(task,index) in ownTasks" :key="task.id" :class="{active:active===index}"/></div><van-empty v-if="!ownTasks.length" description="暂无本人待办安排"/>
  </section>
  <section class="ck-card ck-calendar">
   <div class="ck-month"><strong>{{daily.date.slice(0,7).replace('-','年')}}月</strong><button @click="$emit('open','checkin-history')">按年／月查记录<van-icon name="arrow"/></button></div>
   <div class="ck-dates"><button v-for="day in dates" :key="day.date" :disabled="day.kind==='future'" :aria-label="day.day+'日'" :aria-pressed="daily.selectedDate===day.date" :class="{selected:daily.selectedDate===day.date}" @click="selectDate(day)"><strong>{{day.day}}日</strong><small>{{day.kind==='today'?'今天':day.kind==='future'?'未开始':signed(day.date)?'已打卡':'无记录'}}</small></button></div>
   <p class="ck-signin"><van-icon v-if="signed(daily.selectedDate)" name="success"/>{{today?(daily.signed?'今日签到已完成':'今日签到待领取'):daily.selectedDate+' · 打卡记录'}}</p>
   <div class="ck-row ck-record-summary"><h2>{{today?'今日记录':'当天打卡记录'}} <small>{{historyRows.length}}项</small></h2><van-button plain round type="primary" @click="$emit('open',today?'checkin-today':'checkin-day/'+daily.selectedDate)">更多<van-icon name="arrow"/></van-button></div>
   <van-cell v-for="row in historyRows.slice(0,2)" :key="row.id" :title="row.name" :value="row.note" :label="row.time"/>
   <van-empty v-if="!historyRows.length" description="当天暂无打卡记录" :image-size="40"/>
  </section>
  <h2 class="ck-section-title">日常福利</h2><section class="ck-card ck-welfare"><button v-for="item in welfareActivities" :key="item.id" @click="$emit('open',item.route)"><van-icon :name="item.icon"/><span><strong>{{item.name}}</strong><small>{{item.description}}</small></span><span>{{item.done?'已领取':item.action}}<van-icon name="arrow"/></span></button></section>


  <van-popup :show="daily.rewardDialog" @update:show="daily.rewardDialog=$event" round closeable class="ck-signin-popup" aria-label="今日签到成功"><van-icon name="gift-o"/><h2>今日签到成功</h2><strong>+{{daily.signInReward}}积分</strong><p>签到积分已领取</p><van-button block round type="primary" @click="daily.rewardDialog=false">去完成今日待办</van-button><van-button block text @click="daily.rewardDialog=false">知道了</van-button></van-popup>
  </template>
 </div>`,
};
