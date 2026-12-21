import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';
import {readExperience} from './service-experience-data.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';

const openings={
 management:'方案哪里不明白，我们可以慢慢聊。',
 education:'任务哪里不明白，我们可以慢慢聊。',
 services:'商品、购物车和订单，都可以在这里问。',
 mine:'资料、报告和服务，都可以在这里问。',
};
const questions={
 management:['我的方案有哪些安排？','今天按方案要做什么？','下次随访是什么时候？'],
 education:['今天还有哪些待办？','日常福利有哪些？','看看我的打卡记录'],
 services:['有哪些健康管理包？','帮我看看购物车','查看我的订单'],
 mine:['看看我的健康报告','我的方案有哪些安排？','查看我的健康病史'],
};
export const MINE_CHAT_ENTRIES=Object.freeze([
 {label:'基本资料',route:'profile',icon:'contact-o',intro:'查看您的基本资料。'},
 {label:'我的评分',route:'assessment-reports/latest',icon:'bar-chart-o',intro:'查看您的最新健康评分。'},
 {label:'我的方案',route:'plan/contents',icon:'description-o',intro:'查看您当前的个人方案。'},
 {label:'我的报告',route:'assessment-reports',icon:'records-o',intro:'查看您已有的健康报告。'},
 {label:'我的权益',route:'membership',icon:'vip-card-o',intro:'查看您的服务权益。'},
 {label:'我的预约',route:'appointments',icon:'calendar-o',intro:'查看您的预约和进度。'},
 {label:'我的订单',route:'shop-orders',icon:'orders-o',intro:'查看您的订单和状态。'},
]);

export const PatientChatIntroCards={
 name:'PatientChatIntroCards',props:{items:Array,busy:Boolean},emits:['open'],
 setup(props){return {active:window.Vue.ref(props.items[0]?.route||'')};},
 template:`<section class="care-feature-cards" aria-label="产品介绍卡片">
  <van-tabs v-model:active="active" swipeable animated :swipe-threshold="4">
   <van-tab v-for="(item,index) in items" :key="item.route" :name="item.route" :title="item.label">
    <h3>{{item.label}}</h3><p class="care-feature-description">{{item.intro}}</p>
    <div class="care-feature-preview"><van-icon :name="item.icon"/></div>
    <van-button block round type="primary" :disabled="busy" @click="$emit('open',item)">{{item.label}}<van-icon name="arrow"/></van-button>
    <p class="care-feature-count">{{index+1}} / {{items.length}}</p>
   </van-tab>
  </van-tabs>
 </section>`,
};

export const PatientModuleChatWelcome={
 name:'PatientModuleChatWelcome',props:{scene:String,busy:Boolean},emits:['send','open'],
 setup(props){
  const {inject,computed,unref}=window.Vue,ctx=inject('previewContext');
  const message=computed(()=>{
   const patient=unref(ctx.patient);
   if(!unref(ctx.loggedIn))return null;
   return readExperience().messages.filter(item=>item.patientId?item.patientId===patient?.id:patient?.id===MOBILE_SHOWCASE_ID)
    .sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0]||null;
  });
  return {portrait:APPROVED_BLUE_PORTRAIT_SRC,message,opening:computed(()=>openings[props.scene]),questions:computed(()=>questions[props.scene]||[])};
 },
 template:`<section class="mc-home" aria-label="AI对话开场">
  <van-button class="mc-outreach wk-outreach-card" plain :disabled="busy" @click="message?$emit('open',message.route||'message-center'):$emit('open','message-center')">
   <span class="wk-outreach-icon"><van-icon name="bulb-o"/></span><span class="wk-outreach-copy"><span class="wk-outreach-meta">消息与推送<time v-if="message?.date">{{message.date}}</time></span><strong v-if="message">{{message.title}}</strong><small v-if="message?.text">{{message.text}}</small></span><van-icon name="arrow" class="wk-outreach-arrow"/>
  </van-button>
  <section class="mc-identity"><span class="mc-portrait"><img :src="portrait" alt="AI健康管家"/></span><h2>AI健康管家</h2><p>随时陪你聊聊健康</p></section>
  <section class="mc-opening" aria-label="管家开场白"><p>{{opening}}</p></section>
  <section class="mc-questions wk-question-list" aria-label="引导问题"><van-button v-for="question in questions" :key="question" class="wk-question-chip" :disabled="busy" @click="$emit('send',question)">{{question}}</van-button></section>
 </section>`,
};

export const PatientModuleChatShortcuts={
 name:'PatientModuleChatShortcuts',props:{items:Array,busy:Boolean},emits:['open'],
 setup(props){
  const {ref,onMounted,onBeforeUnmount,nextTick,watch}=window.Vue,rail=ref(null),hasMore=ref(false);
  const update=()=>{const area=rail.value;hasMore.value=!!area&&area.scrollLeft+area.clientWidth<area.scrollWidth-2;};
  const next=()=>rail.value?.scrollBy({left:rail.value.clientWidth*.75,behavior:'smooth'});
  let observer;
  onMounted(()=>{observer=new ResizeObserver(update);observer.observe(rail.value);update();});
  watch(()=>props.items,()=>nextTick(update));
  onBeforeUnmount(()=>observer?.disconnect());
  return {rail,hasMore,update,next};
 },
 template:`<nav class="mc-shortcuts wk-shortcut-bar" aria-label="本页功能"><div ref="rail" class="wk-shortcut-rail" @scroll.passive="update"><van-button v-for="item in items" :key="item.route" round :disabled="busy" :aria-expanded="item.expanded" @click="$emit('open',item.route)">{{item.label}}</van-button></div><van-button v-if="hasMore" class="wk-shortcut-next" icon="arrow" round aria-label="向右查看更多功能" @click="next"/></nav>`,
};
