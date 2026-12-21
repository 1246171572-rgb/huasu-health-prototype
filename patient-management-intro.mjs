import {PATIENT_STANDARD_DIRECTIONS} from './patient-standard-plans-data.mjs?v=20261029-care1';
import {CORE_DIRECTIONS} from './patient-core-model.mjs?v=20261028c';

// Public presentation only. Reuses existing directions without selecting a personal plan.
const introductions={
 bp:'围绕已有血压资料与日常生活安排，提供记录、提醒和随访支持。',
 t2dm:'结合已有血糖资料，回顾进餐、身体活动与日常安排的执行情况。',
 dyslipidemia:'结合已有血脂报告，关注膳食结构、身体活动与日常生活习惯。',
 hyperuricemia:'结合已有尿酸资料和身体感受，支持饮食、饮水与日常活动记录。',
 hcy:'整理已有相关报告，关注食物多样性与日常安排的执行情况。',
 pain:'记录日常疼痛感受及对活动的影响，提供生活协助与随访支持。',
 weight:'围绕体重变化，回顾饮食份量、身体活动与作息习惯。',
 sleep:'回顾作息、睡眠环境和日间感受，支持睡眠习惯记录与情绪沟通。',
 constitution:'结合已有体质资料与日常感受，了解饮食、作息与非医疗养生内容。',
 general:'从饮食、活动、睡眠与情绪开始，整理健康资料并持续记录日常生活。',
};
export const PATIENT_MANAGEMENT_INTROS=PATIENT_STANDARD_DIRECTIONS.map(direction=>{
 const source=CORE_DIRECTIONS.find(item=>item.name===direction.name);
 return {
  id:direction.id,name:direction.name,
  title:direction.name.endsWith('管理')?direction.name:direction.name+'管理',
  image:'assets/patient-preview/standard-plans/'+direction.id+'.svg?v=20261030',
  introduction:introductions[direction.id],
  sections:[
   {title:'日常记录',icon:'records-o',content:source.metrics},
   {title:'生活方式支持',icon:'flower-o',content:source.focus},
   {title:'随访与回顾',icon:'chat-o',content:'与健康管理师回顾记录和执行情况，沟通生活中遇到的困难。'},
  ],
 };
});

export const PatientStandardCards={
 name:'PatientStandardCards',
 props:{
  directions:{type:Array,default:()=>PATIENT_MANAGEMENT_INTROS},
  routePrefix:{type:String,default:'management-intro'},
 },
 setup(props){
  const ctx=window.Vue.inject('previewContext');
  return {open:direction=>ctx.go(props.routePrefix+'/'+direction.id)};
 },
 template:`<div class="pp-standard-cards">
  <van-button v-for="direction in directions" :key="direction.id" class="pp-standard-card" :data-direction-id="direction.id" :aria-label="direction.title+'介绍'" @click="open(direction)">
   <img :src="direction.image" :alt="direction.name+'标准方案插图'" width="360" height="180"/>
   <span class="pp-standard-card-name">{{direction.name}}<van-icon name="arrow"/></span>
  </van-button>
 </div>`,
};

export const PatientManagementIntro={
 name:'PatientManagementIntro',props:{route:{type:String,required:true}},
 setup(props){
  const {inject,computed}=window.Vue,ctx=inject('previewContext');
  const direction=computed(()=>PATIENT_MANAGEMENT_INTROS.find(item=>item.id===props.route.split('/')[1]));
  const openPackages=()=>{ctx.ui.shopCategory='packages';ctx.go('services');};
  return {direction,openPackages};
 },
 template:`<div class="pp-management-intro">
  <template v-if="direction">
   <section class="pp-card pp-management-hero">
    <img :src="direction.image" :alt="direction.name+'标准方案插图'" width="360" height="180"/>
    <div><h1>{{direction.title}}</h1><p>{{direction.introduction}}</p></div>
   </section>
   <section class="pp-card pp-management-content">
    <h2>管理内容</h2>
    <van-cell v-for="section in direction.sections" :key="section.title" :title="section.title" :label="section.content" :icon="section.icon"/>
   </section>
   <van-button type="primary" block class="pp-management-packages" @click="openPackages">查看服务包</van-button>
  </template>
  <van-empty v-else description="未找到该管理介绍"/>
 </div>`,
};
