import {PatientCheckinLottery} from './patient-checkin-lottery.mjs?v=20261111-ui-only1';
// Fixed UI samples for the approved check-in concept. No scheduler or persistent records.
export const CHECKIN_REWARD_POINTS=10;
export const CHECKIN_VIEW_TASK_IDS=['medication','education'];
export const CHECKIN_DATE='2026-10-26';
export const CHECKIN_DATES=[23,24,25,26,27,28,29].map(day=>({date:'2026-10-'+day,day,kind:day<26?'past':day===26?'today':'future'}));
// Historical examples contain their own dated events, never today's values.
export const CHECKIN_HISTORY_SAMPLES={
 '2026-10-23':{signed:true,records:[{id:'sign-in',name:'每日签到',time:'08:10',note:'当日签到已完成'},{id:'food',time:'12:30',note:'当日饮食打卡已完成'}]},
 '2026-10-24':{signed:true,records:[{id:'sign-in',name:'每日签到',time:'08:05',note:'当日签到已完成'},{id:'medication',time:'08:15',note:'已查看当日提醒'}]},
 '2026-10-25':{signed:true,records:[{id:'sign-in',name:'每日签到',time:'08:00',note:'当日签到已完成'},{id:'food',time:'12:20',note:'当日饮食打卡已完成'},{id:'medication',time:'08:10',note:'已查看当日提醒'}]},
};
const GiftArtwork={template:`<span class="pp-checkin-gift-art review-vant-gift" aria-hidden="true"><van-icon name="gift-o"/></span>`};

export const PatientPreviewCheckin={
 name:'PatientPreviewCheckin',components:{GiftArtwork,PatientCheckinLottery},
 props:{tasks:{type:Array,default:()=>[]},completed:{type:Array,default:()=>[]},daily:{type:Object,required:true},points:{type:Number,default:0},rewardPoints:{type:Number,default:10},welfare:{type:Array,default:()=>[]}},
 emits:['open','welfare','select-date','close-signin','points-history','redemption','history','history-day'],
 setup(props,{emit}){
  const {ref,computed,nextTick,onMounted,onBeforeUnmount,watch}=window.Vue;
  const checkinPage=ref(null),welfareSection=ref(null),lotterySection=ref(null),lotteryTop=ref(610);
  let layoutObserver;
  const positionLottery=()=>{if(checkinPage.value&&welfareSection.value)lotteryTop.value=Math.max(0,welfareSection.value.offsetTop-10);};
  onMounted(()=>{nextTick(positionLottery);nextTick(followLotteryLink);window.addEventListener('hashchange',followLotteryLink);layoutObserver=new ResizeObserver(positionLottery);if(checkinPage.value)layoutObserver.observe(checkinPage.value);});
  onBeforeUnmount(()=>{layoutObserver?.disconnect();window.removeEventListener('hashchange',followLotteryLink);});
  watch(()=>props.daily.selectedDate,()=>nextTick(positionLottery));
  const taskTrack=ref(null),activeTask=ref(0);
  const isDone=task=>props.completed.includes(task.id);
  const isView=task=>CHECKIN_VIEW_TASK_IDS.includes(task.id);
  const doneCount=computed(()=>props.tasks.filter(isDone).length);
  const isToday=computed(()=>props.daily.selectedDate===props.daily.date);
  const history=computed(()=>CHECKIN_HISTORY_SAMPLES[props.daily.selectedDate]||{signed:false,records:[]});
  const historyRows=computed(()=>history.value.records.map(row=>({...row,name:row.name||props.tasks.find(task=>task.id===row.id)?.short||'打卡记录'})));
  const dateTitle=computed(()=>{const parts=props.daily.selectedDate.split('-');return Number(parts[1])+'月'+Number(parts[2])+'日';});
  const dateSigned=day=>day.kind==='today'?props.daily.signed:CHECKIN_HISTORY_SAMPLES[day.date]?.signed;
  const selectDate=day=>{if(day.kind==='future')return;emit('select-date',day.date);activeTask.value=0;nextTick(()=>taskTrack.value?.scrollTo({left:0,behavior:'auto'}));};
  const trackScroll=event=>{const track=event.target,first=track.firstElementChild;if(first)activeTask.value=Math.min(props.tasks.length-1,Math.round(track.scrollLeft/(first.getBoundingClientRect().width+12)));};
  const continueTasks=()=>{emit('close-signin');emit('select-date',props.daily.date);nextTick(()=>taskTrack.value?.scrollIntoView({block:'center',behavior:'smooth'}));};
  const scrollToLottery=()=>{if(!isToday.value)emit('select-date',props.daily.date);nextTick(()=>{const target=lotterySection.value;if(!target)return;const top=target.getBoundingClientRect().top+window.scrollY-(document.querySelector('.pp-header')?.getBoundingClientRect().height||54)-12;window.scrollTo({top:Math.max(0,top),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});};
  const followLotteryLink=()=>{if(location.hash==='#education/lottery')scrollToLottery();};
  watch(()=>props.daily.rewardDialog,value=>{if(!value)nextTick(followLotteryLink);});
  return {checkinPage,welfareSection,lotterySection,lotteryTop,dates:CHECKIN_DATES,taskTrack,activeTask,isDone,isView,doneCount,isToday,historyRows,dateTitle,dateSigned,selectDate,trackScroll,continueTasks,scrollToLottery};
 },
 template:`
 <div ref="checkinPage" class="pp-checkin-design"><section class="pp-card pcx-balance pcx-checkin-assets"><button class="pcx-plain" @click="$emit('points-history')"><span>我的总积分</span><strong>{{points}}<small> 积分</small></strong></button><div class="pcx-checkin-actions"><van-button plain type="primary" class="pcx-jump-lottery" @click="scrollToLottery">抽奖</van-button><van-button plain type="primary" @click="$emit('redemption')">积分换购</van-button></div></section>
  <section class="pp-checkin-card" aria-label="打卡有奖励">
   <div class="pp-checkin-card-hero"><div><h2>打卡有奖励</h2><p>每天来打卡，健康小事有奖励</p></div><gift-artwork/></div>
   <div class="pcx-month-toolbar"><strong>{{daily.date.slice(0,7).replace('-','年')}}月</strong><van-button plain size="small" @click="$emit('history')">按年／月查记录</van-button></div><div class="pp-checkin-date-strip" aria-label="每天的打卡日期"><button v-for="day in dates" :key="day.date" :data-checkin-date="day.date" :disabled="day.kind==='future'" :aria-label="day.day+'日'+(day.kind==='future'?'未开始':day.kind==='today'?'今天':'查看当天打卡记录')" :aria-pressed="daily.selectedDate===day.date" :class="{'is-today':day.kind==='today','is-selected':daily.selectedDate===day.date,'is-future':day.kind==='future'}" @click="selectDate(day)"><strong>{{day.day}}日</strong><span class="pp-checkin-date-marker"><small v-if="day.kind==='today'">今天</small><van-icon v-else-if="dateSigned(day)" name="checked"/></span><span>{{day.kind==='future'?'未开始':dateSigned(day)?'已打卡':'待打卡'}}</span></button></div>
   <p class="pp-checkin-signin-status"><van-icon v-if="isToday&&daily.signed" name="success"/>{{isToday?(daily.signed?'今日签到已完成':'今日签到待领取'):dateTitle+' · 打卡记录'}}</p>
   <div v-if="isToday" class="pp-checkin-card-body">
    <div class="pp-checkin-todo-heading"><h2>今日待办 <span>{{doneCount}}/{{tasks.length}}</span></h2><p>按个人方案完成</p></div>
    <div ref="taskTrack" class="pp-checkin-task-track" aria-label="横向滑动查看今日待办" @scroll.passive="trackScroll"><article v-for="task in tasks" :key="task.id" class="pp-checkin-task-tile" :class="{'is-completed':isDone(task)}" :data-checkin-task="task.id" :data-reward-kind="isView(task)?'view':'record'"><span class="pp-checkin-task-art" :class="'tone-'+task.color"><van-icon :name="isDone(task)?'checked':task.icon"/></span><div><h3>{{task.short}}</h3><p>{{isDone(task)?'已领取本次积分':isView(task)?'打开查看得'+rewardPoints+'积分':'填写确认得'+rewardPoints+'积分'}}</p><van-button :plain="isDone(task)" type="primary" @click="$emit('open',task)">{{isDone(task)?'查看记录':isView(task)?'去查看':'去填写'}}</van-button></div></article></div>
    <div class="pp-checkin-task-dots" aria-hidden="true"><i v-for="(task,index) in tasks" :key="task.id" :class="{'is-active':activeTask===index}"></i></div>
   </div>
   <div v-else class="pp-checkin-history"><div class="pp-checkin-todo-heading"><h2>当天打卡记录</h2><van-tag plain>示例</van-tag></div><button v-for="row in historyRows" :key="row.id" class="pp-checkin-history-row pcx-plain" @click="$emit('history-day',daily.selectedDate)"><van-icon name="checked"/><div><strong>{{row.name}}</strong><p>{{row.time}} · {{row.note}}</p></div><span>查看详情 <van-icon name="arrow"/></span></button><van-empty v-if="!historyRows.length" description="当天暂无打卡记录"/><van-button block plain type="primary" @click="$emit('select-date',daily.date)">回到今天的待办</van-button></div>
  </section>
  <button v-if="isToday" class="pp-checkin-lottery" :style="{top:lotteryTop+'px'}" aria-label="打开幸运抽奖" @click="scrollToLottery"><van-icon name="gift-o" class="review-lottery-float-icon"/><strong>抽奖</strong></button>
  <section v-if="isToday" ref="welfareSection" class="pp-checkin-welfare" aria-label="日常福利"><h2>日常福利</h2><div v-for="item in welfare" :key="item.id" class="pp-checkin-welfare-row" :data-welfare-id="item.id"><span class="pp-checkin-welfare-icon" :class="'tone-'+item.tone"><van-icon :name="item.icon"/></span><div><strong>{{item.name}}</strong><p>{{item.description}}</p><span v-if="!item.done" class="pp-checkin-welfare-reward">{{item.reward}}</span></div><van-button :disabled="item.done" :plain="item.done" type="primary" @click="$emit('welfare',item)"><van-icon v-if="item.done" name="success"/>{{item.done?'已领取':item.action}}</van-button></div></section>
  <section v-if="isToday" ref="lotterySection" class="pp-checkin-lottery-bottom" aria-label="打卡页底部幸运抽奖"><div class="pp-checkin-todo-heading"><h2>幸运抽奖</h2><span class="pp-muted">试试今天的手气</span></div><div class="pp-checkin-lottery-picture"><patient-checkin-lottery/></div></section>
  <van-popup :show="daily.rewardDialog" @update:show="!$event&&$emit('close-signin')" round closeable class="pp-checkin-signin-popup" aria-label="今日签到成功"><gift-artwork/><h2>今日签到成功</h2><strong class="pp-checkin-signin-amount">+{{daily.signInReward}}积分</strong><p>今天的签到积分已领取</p><div class="pp-checkin-signin-next">还有今日待办，记得按计划完成</div><van-button block type="primary" @click="continueTasks">去完成今日待办</van-button><van-button block text @click="$emit('close-signin')">知道了</van-button></van-popup>
 </div>`,
};
