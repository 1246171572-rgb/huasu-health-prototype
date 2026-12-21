import {PATIENT_SUPPORT_ENTRIES} from './patient-support-model.mjs?v=20261028c';
import {defaultSkuPrice} from './product-default-sku.mjs';
import {ensurePatientReviewStyles} from './patient-review-ui.mjs';
import {PatientPreviewNurture} from './patient-preview-nurture.mjs';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';
import {plan,tasks} from './patient-preview-care.mjs';
import {categories} from './patient-preview-shop.mjs';
import {getHealthBeans,getPurchaseChannel,PURCHASE_CHANNEL_LABELS} from './patient-shop-order-routing.mjs?v=20261105-purchase4';
import {PATIENT_PC_SHOP_PRODUCTS} from './patient-shop-pc-catalogue.mjs?v=20261030-price-points';
import {PATIENT_STANDARD_DIRECTIONS} from './patient-standard-plans-data.mjs?v=20261029-care1';
import {PatientStandardCards} from './patient-management-intro.mjs?v=20261110-standard1';
import {LIFESTYLE_SCENES,PACKAGE_SCENE_IMAGES} from './patient-scene-images.mjs';
import {PatientPreviewIndicators,indicatorsForPatient,confirmedAssessmentScore,HEALTH_SCORE_BANDS} from './patient-preview-indicators.mjs';
import {PatientPreviewHealthOverview} from './patient-preview-health-overview.mjs?v=20261126-score-gauge';
import {WENKANG_DETECTION_DIRECTIONS} from './patient-preview-wenkang.mjs';
import {PATIENT_CHECKIN_CONTENT_CATEGORIES} from './patient-checkin-categories.mjs';

// Five root screens only. Existing detail components retain their templates and behavior.
// These samples are presentation data, never a business-store initializer or scoring rule.
export const PRIMARY_UI_SAMPLE=Object.freeze({beans:320,accompanyRemaining:5,day:26,days:30,date:'2026-10-26'});
export const PRIMARY_LAYOUT=Object.freeze({
 home:['manager','detection','tools','standard-plans'],
 management:['personal-plan','plan-progress','core-indicators','interventions','followup'],
 education:['reminder-reward','dates','daily-tasks','rewards','activities'],
 services:['assets-shortcuts','catalogue-heading','catalogue','accompany-service'],
 mine:['account','progress-share','health-overview','indicators','accompany-service','health-services','orders','settings'],
});
const tools=PATIENT_SUPPORT_ENTRIES;
const detections=WENKANG_DETECTION_DIRECTIONS.map(item=>({...item,label:item.name}));
const activities=PATIENT_CHECKIN_CONTENT_CATEGORIES.map(item=>({...item,label:item.name}));
const calendar=[
 {day:23,week:'周五',kind:'past'},{day:24,week:'周六',kind:'past'},{day:25,week:'周日',kind:'past'},
 {day:26,week:'周一',kind:'current'},{day:27,week:'周二',kind:'future'},
 {day:28,week:'周三',kind:'future'},{day:29,week:'周四',kind:'future'},
];
const healthServices=[
 {label:'我的家庭',route:'family-center',icon:'friends-o'},
 {label:'绑定设备',route:'my-devices',icon:'desktop-o'},
 {label:'我的档案',route:'archive',icon:'records-o'},
 {label:'我的报告',route:'reports',icon:'description-o'},
 {label:'我的积分',route:'points-history',icon:'points'},
 {label:'学习与收藏',route:'learning-records',icon:'star-o'},
];
const orderEntries=[{label:'我的订单',route:'shop-orders',icon:'orders-o'},{label:'服务权益',route:'membership',icon:'gift-o'},{label:'我的预约',route:'appointments',icon:'calendar-o'},{label:'售后帮助',route:'aftersales',icon:'after-sale'}];
const sectionTask={'04':'food','05':'activity','06':'feeling','08':'medication','09':'education'};
const goodNews={ind_283e09f8cbc9:'下降了0.9个百分点！',ind_16022e0c64b6:'下降了1.2 mmol/L！',ind_898f9e3ecb1a:'下降了2.3 mmol/L！'};
const prices={pressure:1800,sugar:2200,lipid:1800,uric:1800,heart:1200};
const money=value=>value!==null&&value!==undefined&&value!==''&&Number.isFinite(Number(value))?'¥'+Number(value).toFixed(2):'';

export const PatientPreviewPrimary={
 name:'PatientPreviewPrimary',components:{PatientPreviewIndicators,PatientPreviewHealthOverview,PatientPreviewNurture,PatientStandardCards},
 props:{route:{type:String,required:true},packages:{type:Array,default:()=>[]},chatActions:Boolean},
 setup(){
  const {inject,computed,unref,ref,toRef}=window.Vue;
  const ctx=inject('previewContext');
  ensurePatientReviewStyles();
  const patient=computed(()=>unref(ctx.patient)||{}),loggedIn=computed(()=>Boolean(unref(ctx.loggedIn)));
  const points=toRef(ctx.ui,'points'),completed=toRef(ctx.ui,'completed');
  const taskRewardTotal=computed(()=>Object.values(ctx.ui.taskRewards||{}).reduce((sum,amount)=>sum+amount,0)+(ctx.ui.checkinDaily?.signed?ctx.ui.checkinDaily.signInReward:0)+Object.values(ctx.ui.checkinDaily?.welfareRewards||{}).reduce((sum,amount)=>sum+amount,0)+(ctx.ui.videoClaimed?5:0)+(ctx.ui.sharedLearning?.length||0)*5);
  const go=target=>ctx.go(target),goPoints=origin=>ctx.goPoints(origin,'gifts');
  const planVisible=computed(()=>patient.value.id===plan.patientId);
  const ownIndicators=computed(()=>indicatorsForPatient(patient.value));
  const score=computed(()=>confirmedAssessmentScore(patient.value));
  const band=computed(()=>HEALTH_SCORE_BANDS.find(item=>item.id===score.value?.band));
  const selectedIndicatorId=ref('');
  const selectedIndicator=computed(()=>ownIndicators.value.find(item=>item.id===selectedIndicatorId.value)||ownIndicators.value[0]);
  const interventions=plan.sections.filter(section=>['04','05','06','07','08','09'].includes(section.id));
  const sectionFields=section=>section.forms[0]?.fields.slice(0,2)||[];
  const pending=computed(()=>tasks.filter(task=>!completed.value.includes(task.id)));
  const sectionTaskRecord=section=>tasks.find(task=>task.id===sectionTask[section.id]);
  const sectionTarget=section=>sectionTask[section.id]?'checkin-detail/'+sectionTask[section.id]:'plan';
  const categoryIndex=computed({get:()=>Math.max(0,categories.findIndex(item=>item.id===ctx.ui.shopCategory)),set:index=>{ctx.ui.shopCategory=categories[index].id;}});
  const shownProducts=computed(()=>PATIENT_PC_SHOP_PRODUCTS.filter(item=>item.category===categories[categoryIndex.value].id));
  const openProduct=item=>{ctx.ui.shopProduct=item.id;go('shop-product/'+item.id);};
  const openPackage=item=>openProduct(item);
  const profileAge=computed(()=>patient.value.age!==undefined&&patient.value.age!==null&&patient.value.age!==''?patient.value.age+'岁':'年龄未记录');
  const openHealthService=item=>go(item.route);
  const openDetection=item=>go('detection/'+item.id);
  const beanInfo=()=>window.vant.showDialog({title:'健康豆',message:'健康豆与积分分开使用。积分只用于生活用品换购；健康豆的可用范围以承接平台为准。当前数值为演示，不进行余额扣减。',confirmButtonText:'知道了'});
  const settingsVisible=ref(false);
  const selectSettings=route=>{settingsVisible.value=false;go(route);};
  const openDate=day=>{if(day.kind==='past')go('record-history');};
  return {portraitSource:APPROVED_BLUE_PORTRAIT_SRC,ctx,patient,loggedIn,points,taskRewardTotal,completed,score,band,plan,planVisible,ownIndicators,selectedIndicatorId,selectedIndicator,
   planReview:plan.executionReview,interventions,sectionFields,sectionTaskRecord,sectionTarget,pending,tasks,tools,detections,activities,calendar,
   categories,categoryIndex,shownProducts,money,defaultSkuPrice,prices,getHealthBeans,getPurchaseChannel,channelLabels:PURCHASE_CHANNEL_LABELS,scenes:PACKAGE_SCENE_IMAGES,lifestyle:LIFESTYLE_SCENES,
   directions:PATIENT_STANDARD_DIRECTIONS,healthServices,orderEntries,sample:PRIMARY_UI_SAMPLE,goodNews,
   go,goPoints,openProduct,openPackage,openDetection,openHealthService,profileAge,beanInfo,settingsVisible,selectSettings,openDate,
   logout:ctx.logout,selectIndicator:item=>{selectedIndicatorId.value=item?.id||'';},
   lottery:()=>ctx.go('education/lottery'),
  };
 },
 template:`
 <div class="pp-first-level" :data-primary-page="route">
  <template v-if="route==='home'">
   <section class="pp-card pl-manager" data-layout-section="manager">
    <span class="pl-manager-photo"><img :src="portraitSource" class="review-manager-photo-hd" alt="健康管理师服务形象"/></span>
    <div><span class="pl-eyebrow">您的真人健管师</span><strong>{{loggedIn?patient.manager:'健康管理师'}}</strong><span class="pp-muted">健康管理师</span></div>
    <van-button data-ui-action="pi-patient-preview-primary-001" type="primary" size="small" @click="loggedIn?ctx.openHumanChat():go('login')">联系</van-button>
   </section>
   <section class="pp-card" data-layout-section="detection">
    <div class="pp-heading"><h2>凯瑞斯检测</h2><span class="pp-muted">了解检测项目</span></div>
    <div class="pl-grid pl-grid-three pl-detection-grid"><button data-ui-action="pi-patient-preview-primary-002" :data-ui-record-id="item.label" v-for="item in detections" :key="item.label" @click="openDetection(item)"><span class="pl-icon"><van-icon :name="item.icon"/></span><strong>{{item.label}}</strong><span class="pl-mini-link">了解项目 <van-icon name="arrow"/></span></button></div>
   </section>
   <section class="pp-card" data-layout-section="tools">
    <div class="pp-heading"><h2>健康工具</h2></div>
    <div class="pl-grid pl-grid-three pl-tool-grid"><button data-ui-action="pi-patient-preview-primary-003" :data-ui-record-id="item.route" v-for="item in tools" :key="item.route" @click="go(item.route)"><span class="pl-icon review-tool-vant"><van-icon :name="item.icon"/></span><strong>{{item.label}}</strong></button></div>
   </section>
   <section data-layout-section="standard-plans">
    <div class="pp-heading"><h2>标准方案</h2></div>
    <patient-standard-cards/>
   </section>
  </template>

  <template v-else-if="route==='management'"><patient-preview-nurture route="management" :chat-actions="chatActions"/></template>

  <template v-else-if="route==='education'">
   <section class="pp-card pl-checkin-summary" data-layout-section="reminder-reward"><div><span class="pl-eyebrow">今天还有</span><strong>{{pending.length}}<small>项待完成</small></strong><button data-ui-action="pi-patient-preview-primary-006" class="pl-inline-link" @click="go('reminders')">去打卡 <van-icon name="arrow"/></button></div><button data-ui-action="pi-patient-preview-primary-007" class="pl-reward-message" @click="goPoints('education')"><van-icon name="gift-o"/><strong>打卡有奖励</strong><span>当前积分 {{points}}</span><span>攒积分，换礼品和服务</span></button></section>
   <section class="pp-card pl-calendar" data-layout-section="dates"><div class="pp-heading"><h2>10月 · 每日记录</h2><span class="pp-muted">26日 周一</span></div><div><button data-ui-action="pi-patient-preview-primary-008" :data-ui-record-id="item.day" v-for="item in calendar" :key="item.day" :class="{'is-current':item.kind==='current'}" :disabled="item.kind==='future'" :aria-label="'10月'+item.day+'日'+(item.kind==='past'?'查看历史记录':item.kind==='future'?'尚未开始':'当前任务')" :aria-current="item.kind==='current'?'date':undefined" @click="openDate(item)"><span>{{item.week}}</span><strong>{{item.day}}</strong><i>{{item.kind==='current'?'今天':item.kind==='future'?'未到':'记录'}}</i></button></div></section>
   <section class="pp-card pl-daily-tasks" data-layout-section="daily-tasks"><div class="pp-heading"><h2>当日计划任务</h2><span class="pp-muted">{{completed.length}} / {{tasks.length}}项已完成</span></div><button data-ui-action="pi-patient-preview-primary-009" :data-ui-record-id="task.id" v-for="task in tasks" :key="task.id" @click="go('checkin-detail/'+task.id)"><van-icon :name="completed.includes(task.id)?'checked':task.icon"/><span><strong>{{task.short}}</strong><small>{{task.time}} · {{task.frequency==='每天'?'每天执行':'本次到期 · '+task.frequency}}</small></span><b :class="{'is-done':completed.includes(task.id)}">{{completed.includes(task.id)?'已完成':'去记录'}}</b></button></section>
   <section class="pl-grid pl-grid-two pl-rewards" data-layout-section="rewards"><button data-ui-action="pi-patient-preview-primary-010" @click="lottery" aria-label="幸运抽奖"><img src="assets/education/checkin-lottery.svg" width="448" height="510" alt="幸运抽奖"/><strong>幸运抽奖 <van-icon name="arrow"/></strong></button><button data-ui-action="pi-patient-preview-primary-011" @click="goPoints('education')" aria-label="积分换礼"><img src="assets/education/checkin-reward.svg" width="448" height="460" alt="打卡有奖励"/><strong>积分换礼 <van-icon name="arrow"/></strong><span>礼品 · 服务权益</span></button></section>
   <section data-layout-section="activities"><div class="pp-heading"><h2>学知识，攒积分</h2></div><div class="pl-grid pl-grid-two pl-activities"><button data-ui-action="pi-patient-preview-primary-012" :data-ui-record-id="item.label" v-for="item in activities" :key="item.label" @click="go(item.route)" :aria-label="item.label+'，'+item.description"><img :src="'assets/education/checkin-'+item.image+'-card.svg?v=20261030-vector'" width="288" height="304" :alt="item.label+'：'+item.description"/></button></div></section>
  </template>

  <template v-else-if="route==='services'">
   <section class="pp-card pl-shop-assets pl-shop-shortcuts" data-layout-section="assets-shortcuts"><button data-ui-action="pi-patient-preview-primary-013" @click="loggedIn?goPoints('services'):go('login')" aria-label="积分换购"><van-icon name="gift-o"/><span>积分换购</span></button><button data-ui-action="pi-patient-preview-primary-014" @click="go('shop-cart')"><van-icon name="shopping-cart-o"/><span>购物车</span></button><button data-ui-action="pi-patient-preview-primary-015" @click="go('shop-orders')"><van-icon name="orders-o"/><span>订单</span></button></section>
   <div class="pl-shop-heading" data-layout-section="catalogue-heading"><h2>商品与服务</h2></div>
   <section class="pl-catalogue" data-layout-section="catalogue"><van-sidebar data-ui-action="pi-patient-preview-primary-016" data-ui-field-id="pf-patient-preview-primary-003" data-field-source="categoryIndex" v-model="categoryIndex" aria-label="商城商品分类"><van-sidebar-item data-ui-field-id="pf-patient-preview-primary-004" data-field-source="item.name" data-field-key="item.name" :data-ui-record-id="item.id" v-for="item in categories" :key="item.id" :title="item.name"/></van-sidebar><div class="pl-catalogue-products"><h2>{{categories[categoryIndex].name}}</h2><template v-if="categories[categoryIndex].id==='packages'"><button data-ui-action="pi-patient-preview-primary-017" :data-ui-record-id="item.id" v-for="item in packages" :key="item.id" :data-shop-product="item.id" class="pl-product pl-package" @click="openPackage(item)"><img :src="scenes[item.id]" :alt="item.name" width="1456" height="1088"/><span><strong>{{item.name}}</strong><van-tag plain :type="item.medicalGrade===false?'primary':'warning'">{{item.medicalGrade===false?'非医疗级':'医疗级'}}</van-tag><b v-if="money(defaultSkuPrice(item))">{{money(defaultSkuPrice(item))}}</b><small>查看子订单·分别购买</small></span></button></template><template v-else><button data-ui-action="pi-patient-preview-primary-018" :data-ui-record-id="item.id" v-for="item in shownProducts" :key="item.id" :data-shop-product="item.id" class="pl-product" @click="openProduct(item)"><img :src="item.image" :alt="item.name" width="160" height="160"/><span><strong>{{item.name}}</strong><small>{{item.specs[0]}}</small><b v-if="money(defaultSkuPrice(item))">{{money(defaultSkuPrice(item))}}</b><small>{{channelLabels[getPurchaseChannel(item)]}}下单</small></span></button><van-empty v-if="!shownProducts.length" description="暂无商品"/></template></div></section>
   <button data-ui-action="pi-patient-preview-primary-019" class="pp-card pl-accompany" data-layout-section="accompany-service" @click="go('accompany')"><van-icon name="friends-o"/><span><strong>陪诊服务</strong><small>非医疗陪诊协助，了解服务安排</small></span><van-icon name="arrow"/></button>
  </template>

  <template v-else-if="route==='mine'">
   <template v-if="loggedIn">
    <section class="pp-card pl-member-card" data-layout-section="account"><button data-ui-action="pi-patient-preview-primary-020" class="pl-member-profile" @click="go('profile')" aria-label="查看个人资料"><span class="pl-avatar"><van-icon name="user-o"/></span><span><strong>{{patient.name}}</strong><small>{{patient.sex||patient.gender||'性别未记录'}} · {{profileAge}}</small></span><van-icon name="arrow"/></button><div class="pl-member-assets"><button data-ui-action="pi-patient-preview-primary-021" @click="go('points-history')" aria-label="查看积分明细"><strong>{{points}}</strong><span>积分 <van-icon name="arrow"/></span></button><div class="pl-member-beans" aria-label="外部健康豆余额未获取"><strong>未获取</strong><span>健康豆</span></div></div></section>
    <section class="pp-card pl-progress-share" data-layout-section="progress-share"><template v-if="selectedIndicator&&goodNews[selectedIndicator.id]"><strong><van-icon name="smile-o"/>恭喜你！</strong><p>{{selectedIndicator.label}}{{goodNews[selectedIndicator.id]}}</p><p class="pp-muted">{{selectedIndicator.records[0][1]}} → {{selectedIndicator.records.at(-1)[1]}} {{selectedIndicator.unit}}</p></template><van-button data-ui-action="pi-patient-preview-primary-022" block plain type="primary" icon="share-o" @click="go('progress-share/'+(selectedIndicator?'indicator/'+selectedIndicator.id:'score'))">晒晒我的进步</van-button></section>
    <div data-layout-section="health-overview"><patient-preview-health-overview :score="score" :band="band"/></div>
    <div data-layout-section="indicators"><patient-preview-indicators data-ui-action="pi-patient-preview-primary-023" approved-blue @active-indicator="selectIndicator"/></div>
    <section class="pp-section pp-mine-services pl-mine-accompany" data-layout-section="accompany-service"><div class="pp-heading"><h2>有需要，有人陪</h2></div><button data-ui-action="pi-patient-preview-primary-024" class="pp-mine-service-card" @click="go('accompany')"><img src="assets/patient-preview/accompany-doctor-blue.svg" width="640" height="300" alt="陪诊与院方真人医生服务入口示意"/><span class="pp-mine-service-caption"><span><strong>陪诊 · 真人医生</strong><small>直接联系院方医生，或安排陪诊</small><small class="pl-accompany-remaining">剩余{{sample.accompanyRemaining}}次</small></span><van-icon name="arrow"/></span></button></section>
    <section class="pp-card" data-layout-section="health-services"><div class="pp-heading"><h2>我的健康服务</h2></div><div class="pl-grid pl-grid-three pl-mine-services"><button data-ui-action="pi-patient-preview-primary-025" :data-ui-record-id="item.label" v-for="item in healthServices" :key="item.label" @click="openHealthService(item)"><span class="pl-icon"><van-icon :name="item.icon"/></span><strong>{{item.label}}</strong><small v-if="item.note">{{item.note}}</small></button></div></section>
    
    <section class="pp-card" data-layout-section="orders"><div class="pp-heading"><h2>订单与服务</h2></div><div class="pl-grid pl-grid-four pl-order-grid"><button data-ui-action="pi-patient-preview-primary-026" :data-ui-record-id="item.label" v-for="item in orderEntries" :key="item.label" @click="go(item.route)"><van-icon :name="item.icon"/><strong>{{item.label}}</strong></button></div></section>
   </template>
   <section v-else class="pp-card pl-guest" data-layout-section="account"><span class="pl-avatar"><van-icon name="user-o"/></span><h1>欢迎使用华溯健康</h1><p class="pp-muted">登录后，查看本人的记录与服务</p><van-button data-ui-action="pi-patient-preview-primary-027" block type="primary" @click="go('login')">登录</van-button><van-button data-ui-action="pi-patient-preview-primary-028" block plain @click="go('register')">注册账号</van-button></section>
   <section class="pp-card pl-settings" data-layout-section="settings"><van-cell v-if="loggedIn" title="我的消息" icon="bell" is-link @click="go('message-center')"/><van-cell data-ui-action="pi-patient-preview-primary-029" title="服务团队" icon="friends-o" is-link @click="go('team')"/><van-cell data-ui-action="pi-patient-preview-primary-030" title="隐私与授权" icon="shield-o" is-link @click="go('privacy')"/></section>
   <van-button data-ui-action="pi-patient-preview-primary-031" v-if="loggedIn" block plain @click="logout">退出登录</van-button>
   
  </template>
 </div>`,
};
