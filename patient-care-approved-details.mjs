import {PATIENT_MANAGEMENT_INTROS} from './patient-management-intro.mjs?v=20261110-standard1';
import {PATIENT_STANDARD_DIRECTIONS} from './patient-standard-plans-data.mjs';
import {templateServicePackages} from './commerce-catalog-ui.mjs?v=20261028c';
import {PatientLearningContent,learningContentFor} from './patient-learning-content.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';

export const standardCareCases=PATIENT_MANAGEMENT_INTROS.filter(item=>item.id!=='general');

const standardModules=[
 {title:'风险等级',icon:'shield-o',summary:'了解这套方案重点关注哪些情况。',details:[
  ['体质类型','平和质'],['关注指标','作息规律、醒后恢复感、精力状态'],['管理安排','规律三餐，记录日常感受'],
 ]},
 {title:'生活干预',icon:'flower-o',summary:'查看饮食、睡眠和作息方面的安排。',details:[
  ['饮食干预','看营养配餐图和营养师视频，了解家常三餐怎么搭配。',{
   image:'assets/lifestyle-scenes/scene-food.png',alt:'两位老人一起准备家常餐食',
   copy:'每天吃什么，提前帮您想好。我们会结合您的口味、饮食习惯和实际情况，安排管理期内每天的早餐、午餐和晚餐。每餐吃什么、怎么搭配，都给您写清楚。',
  }],
  ['睡眠干预','跟着晚安电台，给自己留一段睡前放松时间。',{
   image:'assets/lifestyle-scenes/scene-read.png',alt:'一位老人在家安静阅读',
   copy:'忙了一天，睡前留一点时间给自己。管理期内，您可以听一段放松音乐，或跟着音频做一次简短冥想，按自己的节奏做好休息准备。',
  }],
 ]},
 {title:'运动干预',icon:'guide-o',summary:'查看日常活动和运动打卡的安排。',details:[
  ['舒筋活络','微运动视频'],['活动记录','户外活动天数、日常活动时长'],
 ]},
 {title:'心理支持',icon:'like-o',summary:'了解情绪支持和日常关怀的内容。',details:[
  ['心理课程','知心栏目、共情语音和正念音频'],['情感支持','家庭关怀'],
 ]},
 {title:'非医疗调理',icon:'hot-o',summary:'查看日常养生活动和服务安排。',details:[
  ['非医疗养生活动','记录参与次数与活动时长'],['服务组合'],
 ]},
 {title:'用药提醒',icon:'clock-o',summary:'按照已有用药安排提供提醒。',details:[['已有用药安排'],['提醒时间']]},
 {title:'健康教育',icon:'newspaper-o',summary:'查看日常健康知识和学习内容。',details:[
  ['健康教育主题'],['健康教育形式'],['健康知识或技能掌握情况'],
 ]},
 {title:'持续监测',icon:'chart-trending-o',summary:'了解哪些指标需要定期记录。',details:[
  ['指标采集','作息规律、夜间睡眠时长、精力状态'],
 ]},
 {title:'阶段评估',icon:'records-o',summary:'了解每个阶段会回顾哪些方面。',details:[
  ['饮食'],['运动'],['睡眠'],['情绪'],['情感'],
 ]},
];
const standardPlans=[
 {title:'执行计划',icon:'todo-list-o',summary:'查看每日与周期安排',details:[
  ['生活干预','查看营养配餐和饮食课程，按安排收听晚安电台'],
  ['运动干预','观看舒筋活络视频，记录日常活动'],
  ['心理支持','查看知心栏目和放松音频'],['指标记录','记录作息规律、醒后恢复感和精力状态'],
 ]},
 {title:'随访计划',icon:'calendar-o',summary:'查看随访安排',details:[
  ['生活方式随访','回顾饮食、睡眠和活动记录'],['心理随访','沟通近况和需要的支持'],['随访安排','随访日期由双方约定'],
 ]},
];
const standardMetrics=[
 ['空腹血糖','7.2','7.0','mmol/L','notes-o'],
 ['体重','71.4','71.0','kg','balance-o'],
 ['糖化血红蛋白（HbA1c）','7.4','7.0','%','chart-trending-o'],
];
const standardAssessment={title:'健康评估',details:[['健康评分'],['评估报告']]};
const standardIndicators={title:'全部指标',details:standardMetrics.map(([title,value,target,unit])=>[
 title,`${value} ${unit} · 本阶段目标 ${target} ${unit}`,
])};

export function careApprovedDetail(route,plan,purchased){
 const [kind,view,arg]=route.split('/');
 if(kind==='care-standard'){
  const standard=standardCareCases.find(item=>item.id===view);
  if(!standard)return null;
  if(!arg)return {title:'标准方案',standard};
  const entry=arg==='assessment'?standardAssessment:arg==='indicators'?standardIndicators:
   arg==='execution'?standardPlans[0]:arg==='followup'?standardPlans[1]:standardModules[Number(arg)];
  if(!entry)return null;
  const showAll=standard.id==='constitution'||!entry.summary;
  return {title:entry.title,entry:showAll?entry:{...entry,details:[[entry.summary]]}};
 }
 if(!plan)return null;
 if(kind==='care-rights'||kind==='care-package'){
  if(!purchased||view&&view!==purchased.id)return null;
  return {title:'服务包',pack:purchased};
 }
 if(kind!=='plan'&&kind!=='care-interventions')return null;
 if(view==='section'&&['01','02'].includes(arg)){
  const entry=plan.sections?.find(section=>section.id===arg);
  if(entry)return {title:entry.title,entry,plan};
 }
 const moduleIndex=view==='care-module'?Number(arg):view==='section'&&Number(arg)>=3?Number(arg)-3:undefined;
 const entry=view==='execution'?plan.plans[0]:view==='followup'?plan.plans[1]:plan.modules[moduleIndex];
 if(entry)return {title:entry.title,entry,plan};
 return {title:'方案内容',plan};
}

const mealLabels=[['breakfast','早餐'],['lunch','午餐'],['dinner','晚餐']];
const planDayLabel=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric'});
const serviceDateLabel=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric'});
const calendarDate=date=>new Date(date+'T00:00:00');

const CareCalendarContentLink={
 props:{content:{type:Object,required:true}},
 emits:['open'],
 setup(){
  return {icons:{video:'play-circle-o',audio:'volume-o',article:'description-o'}};
 },
 template:`<van-cell class="care-calendar-content-link" :title="content.title" :icon="icons[content.kind]" is-link clickable
  role="button" tabindex="0" @click="$emit('open',content.id)" @keydown.enter.prevent="$emit('open',content.id)" @keydown.space.prevent="$emit('open',content.id)"/>`,
};

export const CarePlanCalendar={
 components:{CareCalendarContentLink,PatientLearningContent},
 props:{entry:{type:Object,required:true},plan:{type:Object,required:true}},
 setup(props){
  const {computed,inject,ref,watch}=window.Vue;
  const calendar=ref(null),expanded=ref('day');
  const learningBody=ref(null);
  const learningTrail=usePatientPageTrail(learningBody);
  const activeLearning=computed(()=>learningContentFor(learningTrail.route.value));
  const learningOverlay=inject('careDetailOverlay',false)?{background:'transparent'}:undefined;
  const firstDate=computed(()=>calendarDate(props.plan.start));
  const lastDate=computed(()=>calendarDate(props.plan.end));
  const dates=computed(()=>{
   const byDate=new Map();
   const date=new Date(firstDate.value);
   for(let day=1;date<=lastDate.value;day++,date.setDate(date.getDate()+1)){
    byDate.set(date.getTime(),{day,date:new Date(date),items:[]});
   }
   for(const meal of props.entry.meals||[]){
    const day=byDate.get(calendarDate(meal.date).getTime());
    if(day)day.meal=meal;
   }
   for(const sleep of props.entry.sleepPlan||[]){
    const day=byDate.get(calendarDate(sleep.date).getTime());
    if(day)day.sleep={...sleep,content:learningContentFor(sleep.contentId)};
   }
   for(const item of props.entry.schedule||[]){
    byDate.get(calendarDate(item.date).getTime())?.items.push({...item,content:learningContentFor(item.contentId)});
   }
   return byDate;
  });
  const today=computed(()=>[...dates.value.values()].find(day=>day.day===props.plan.currentDay));
  const defaultDate=computed(()=>today.value?.date||firstDate.value);
  const selectedDate=ref(defaultDate.value);
  const selectedDay=computed(()=>dates.value.get(selectedDate.value.getTime()));
  const multipleMonths=computed(()=>props.plan.start.slice(0,7)!==props.plan.end.slice(0,7));
  const dayLabel=date=>planDayLabel.format(date);
  const isToday=date=>today.value&&dates.value.get(date.getTime())===today.value;
  const startLabel=computed(()=>serviceDateLabel.format(firstDate.value));
  const isServiceStart=date=>date.getTime()===firstDate.value.getTime();
  const showUploadDays=computed(()=>props.entry.schedule?.some(item=>item.indicators?.length));
  const formatDay=day=>{
   const schedule=dates.value.get(day.date.getTime());
   const hasUpload=Boolean(schedule?.items.some(item=>item.indicators?.length));
   return {...day,hasUpload,hasSchedule:Boolean(schedule?.items.length||schedule?.sleep?.content)};
  };
  function selectDay(date){selectedDate.value=date;expanded.value='day';}
  function showToday(){const {date}=today.value;selectDay(date);calendar.value?.reset(date);}
  watch(defaultDate,selectDay);
  return {calendar,expanded,firstDate,lastDate,today,defaultDate,selectedDate,selectedDay,multipleMonths,dayLabel,isToday,startLabel,isServiceStart,showUploadDays,formatDay,selectDay,showToday,mealLabels,
   learningBody,activeLearning,learningOverlay,learningVisible:learningTrail.visible,openLearning:learningTrail.go,backToCalendar:learningTrail.back};
 },
 template:`<section class="pp-card care-plan-calendar" :aria-label="entry.title+'日历'">
  <div class="care-approved-heading">
   <h2>{{entry.title}}日历</h2>
   <van-button v-if="today" size="small" plain type="primary" @click="showToday">今天 · 第{{today.day}}天</van-button>
  </div>
  <p v-if="entry.cadence" class="care-muted care-calendar-cadence">{{entry.cadence}}</p>
  <p class="care-calendar-start"><van-icon name="calendar-o" aria-hidden="true"/><span>服务起始日期</span><time :datetime="plan.start">{{startLabel}}</time></p>
  <van-calendar ref="calendar" :poppable="false" :show-title="false" :show-mark="false" :show-confirm="false" :lazy-render="false"
   :min-date="firstDate" :max-date="lastDate" :default-date="defaultDate" :switch-mode="multipleMonths?'month':'none'" :formatter="formatDay" @select="selectDay">
   <template #text="day">
    <button v-if="day.type!=='disabled'" type="button" class="care-calendar-date" :class="{'is-service-start':isServiceStart(day.date)}" :aria-label="dayLabel(day.date)+entry.title+(isServiceStart(day.date)?'，服务起始日':'')+(day.hasUpload?'，有指标需上传':day.hasSchedule?'，有安排':'')" :aria-current="isToday(day.date)?'date':undefined" :aria-expanded="day.type==='selected'&&expanded==='day'">
     <span>{{day.text}}</span><small v-if="isServiceStart(day.date)">起始</small><small v-else-if="isToday(day.date)">今天</small><span v-else-if="day.hasSchedule&&!showUploadDays" class="care-calendar-mark" aria-hidden="true"/>
     <span v-if="day.hasUpload" class="care-calendar-mark care-calendar-upload-mark" aria-hidden="true"/>
    </button>
    <span v-else>{{day.text}}</span>
   </template>
  </van-calendar>
  <p v-if="showUploadDays" class="care-calendar-legend"><span class="care-calendar-mark" aria-hidden="true"/>有指标需上传</p>
  <van-collapse v-if="selectedDay" v-model="expanded" accordion :border="false" class="care-calendar-detail">
   <van-collapse-item name="day" :title="dayLabel(selectedDate)+' · 第'+selectedDay.day+'天'">
    <section v-if="selectedDay.meal" class="care-lifestyle-group care-lifestyle-meal" aria-label="食谱">
     <h3>食谱</h3>
     <dl>
      <div v-for="[key,label] in mealLabels" :key="key"><dt>{{label}}</dt><dd>{{selectedDay.meal[key]}}</dd></div>
     </dl>
    </section>
    <section v-if="selectedDay.sleep" class="care-lifestyle-group care-lifestyle-sleep" aria-label="睡眠">
     <h3>睡眠</h3>
     <p>夜间睡眠 1 次 · 每次 7 小时</p>
     <p v-if="selectedDay.sleep.audio">睡前推送 · 晚安电台<template v-if="!selectedDay.sleep.content"> · {{selectedDay.sleep.audio}}</template></p>
     <care-calendar-content-link v-if="selectedDay.sleep.content" :content="selectedDay.sleep.content" @open="openLearning"/>
    </section>
    <div v-for="(item,index) in selectedDay.items" :key="index" class="care-calendar-item">
     <header v-if="item.title||item.time" class="care-calendar-item-heading">
      <h3 v-if="item.title">{{item.title}}</h3>
      <time v-if="item.time" :datetime="item.time">{{item.time}}</time>
     </header>
     <p v-if="item.description">{{item.description}}</p>
     <ul v-if="item.indicators?.length" class="care-calendar-indicators">
      <li v-for="name in item.indicators" :key="name">{{name}}</li>
     </ul>
     <dl v-if="item.topics?.length" class="care-calendar-topics">
      <div v-for="[title,description] in item.topics" :key="title">
       <dt>{{title}}</dt><dd>{{description}}</dd>
      </div>
     </dl>
     <care-calendar-content-link v-if="item.content" :content="item.content" @open="openLearning"/>
    </div>
    <p v-if="!selectedDay.items.length&&!selectedDay.meal&&!selectedDay.sleep" class="care-calendar-empty">当天暂无安排</p>
   </van-collapse-item>
  </van-collapse>
 </section>
 <van-popup :show="learningVisible" @update:show="value=>{if(!value)backToCalendar()}" position="right" teleport="body" class="care-detail-popup care-learning-popup" aria-label="推送内容" :overlay-style="learningOverlay" :duration="0.2">
  <van-nav-bar :title="activeLearning?.typeName" left-arrow left-text="返回日历" @click-left="backToCalendar"/>
  <main ref="learningBody" class="care-detail-body" v-if="learningVisible&&activeLearning">
   <h1>{{activeLearning.title}}</h1>
   <patient-learning-content :item="activeLearning"/>
  </main>
 </van-popup>`,
};

export const PatientCareApprovedDetails={
 name:'PatientCareApprovedDetails',components:{CarePlanCalendar},
 props:{detail:{type:Object,required:true}},
 emits:['navigate','chat'],
 setup(props){
  const {computed,ref}=window.Vue;
  const openForms=ref([]);
  const showCalendar=computed(()=>{
   const {entry,plan}=props.detail;
   return plan?.start&&plan.end&&(entry?.schedule||entry?.meals?.length||entry?.sleepPlan?.length);
  });
  const baseSections=computed(()=>props.detail.plan?.sections?.filter(section=>['01','02'].includes(section.id))||[]);
  const suggestedPackages=computed(()=>{
   const standard=props.detail.standard;
   if(!standard)return [];
   const templates=PATIENT_STANDARD_DIRECTIONS.find(direction=>direction.id===standard.id)?.templates||[];
   const shown=standard.id==='constitution'?templates.filter(template=>template.variant==='平和质'):templates;
   return shown.flatMap(template=>templateServicePackages(template.id).map(pack=>({
    ...pack,key:template.id+':'+pack.id,variant:templates.length>1?template.variant:'',
   })));
  });
  const rowValue=row=>[row.value,row.unit].filter(Boolean).join(' ');
  return {standardModules,standardPlans,standardMetrics,showCalendar,baseSections,suggestedPackages,openForms,rowValue};
 },
 template:`<div class="care-approved">
  <template v-if="detail.standard">
   <section class="pp-card care-approved-overview">
    <h1>{{detail.standard.id==='constitution'?'体质管理30天':detail.standard.name}}</h1>
    <p>{{detail.standard.id==='constitution'?'平和质标准方案，关注饮食、作息和日常活动。':detail.standard.introduction}}</p>
    <van-button type="primary" block @click="$emit('navigate','care-standard/'+detail.standard.id+'/assessment')">健康评估</van-button>
    <van-button type="primary" block @click="$emit('chat')">获取你的专属方案</van-button>
   </section>
   <section v-if="detail.standard.id==='constitution'" class="pp-card">
    <div class="care-approved-heading"><h2>核心指标与目标</h2><button type="button" @click="$emit('navigate','care-standard/constitution/indicators')">全部指标<van-icon name="arrow"/></button></div>
    <div class="care-approved-metrics" tabindex="0" role="group" aria-label="核心指标">
     <article v-for="[label,value,target,unit,icon] in standardMetrics" :key="label">
      <span><van-icon :name="icon"/> {{label}}</span>
      <p><strong>{{value}}</strong> {{unit}}</p>
      <small>本阶段目标 {{target}} {{unit}}</small>
     </article>
    </div>
   </section>
   <section class="pp-card">
    <van-cell title="建议服务包" icon="bag-o" :value="suggestedPackages.length?'':'—'"/>
    <van-cell v-for="pack in suggestedPackages" :key="pack.key" :title="pack.name" :label="pack.variant" is-link @click="$emit('navigate','shop-product/'+encodeURIComponent(pack.id))"/>
   </section>
  </template>
  <section v-else-if="detail.plan&&!detail.entry" class="pp-card care-approved-overview">
   <h1>{{detail.plan.title}}</h1>
   <p>{{detail.plan.summary}}</p>
   <p>{{detail.plan.period}}<template v-if="detail.plan.currentDay"> · 第{{detail.plan.currentDay}}天</template></p>
   <template v-if="detail.historical">
    <van-cell title="实际出组日期" :value="detail.plan.actualEnd||'—'"/>
    <van-cell title="本期健康结局" :value="detail.plan.healthOutcome||'—'"/>
   </template>
  </section>
  <template v-if="detail.standard||(detail.plan&&!detail.entry)">
   <section class="care-approved-modules" aria-label="方案内容">
    <h2>方案内容</h2>
    <van-cell v-for="section in baseSections" :key="section.id" class="pp-card" :title="section.title" icon="description-o" is-link @click="$emit('navigate','plan/section/'+section.id)"/>
    <van-cell v-for="(item,index) in detail.standard?standardModules:detail.plan.modules" :key="item.title" class="pp-card" :title="item.title" :label="item.summary" :icon="item.icon" is-link @click="$emit('navigate',detail.standard?'care-standard/'+detail.standard.id+'/'+index:'plan/care-module/'+index)"/>
   </section>
   <section class="care-approved-paired" aria-label="计划入口">
    <van-button v-for="(item,index) in detail.standard?standardPlans:detail.plan.plans" :key="item.title" class="pp-card" @click="$emit('navigate',(detail.standard?'care-standard/'+detail.standard.id:'plan')+(index===0?'/execution':'/followup'))">
     <span><strong><van-icon :name="item.icon"/> {{item.title}}</strong><small>{{item.summary}}</small></span>
    </van-button>
   </section>
   <van-button block plain type="primary" icon="chat-o" @click="$emit('chat')">问健康管家</van-button>
  </template>
  <section v-else-if="detail.pack" class="pp-card">
   <h2>{{detail.pack.name}}</h2>
   <van-tag plain type="primary">{{detail.pack.status}}</van-tag>
   <van-cell title="服务周期" :value="detail.pack.validFrom+' 至 '+detail.pack.validUntil"/>
   <van-cell title="关联订单" :value="detail.pack.orderId"/>
   <van-cell title="付款状态" :value="detail.pack.paymentStatus"/>
  </section>
  <template v-else-if="detail.entry">
   <section v-if="detail.entry.details?.length&&(!showCalendar||!detail.entry.schedule)" class="pp-card care-approved-rows">
    <van-cell v-for="[title,description,feature] in detail.entry.details" :key="title" :title="title" :label="description">
     <template v-if="feature" #label>
      <p>{{description}}</p>
      <img :src="feature.image" :alt="feature.alt">
      <p>{{feature.copy}}</p>
     </template>
    </van-cell>
   </section>
   <section v-if="detail.entry.forms?.length" class="pp-card">
    <van-collapse v-model="openForms" :border="false">
     <van-collapse-item v-for="form in detail.entry.forms" :key="form.id" :name="form.id" :title="form.title" :data-preview-form="form.id">
      <van-cell-group v-for="group in form.groups" :key="group.id" :title="group.label">
       <van-cell v-for="field in group.fields" :key="field.id" :title="field.label" :data-archive-field="field.id">
        <template v-if="field.rows.length===1&&!field.rows[0].slot&&!field.rows[0].occurrence" #value>{{rowValue(field.rows[0])}}</template>
        <template v-else #label>
         <div v-for="row in field.rows" :key="row.key" :data-record-slot="row.key">
          {{[row.occurrence,row.label!==field.label?row.label:'',row.slot,rowValue(row)].filter(Boolean).join(' · ')}}
         </div>
        </template>
       </van-cell>
      </van-cell-group>
     </van-collapse-item>
    </van-collapse>
   </section>
   <care-plan-calendar v-if="showCalendar" :entry="detail.entry" :plan="detail.plan"/>
  </template>
 </div>`,
};
