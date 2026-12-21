import {useMineData} from './patient-mine-data.mjs';
import {ownDeviceDirectory} from './patient-device-ownership.mjs';
import {WENKANG_DEVICE_SAMPLES} from './patient-wenkang-catalogue.mjs';
import {ensureCheckinMock} from './patient-checkin-mock.mjs';
import {PatientFamilyReports} from './patient-family-reports.mjs?v=20261130-family-reports2';
import {PatientPreviewHealthOverview} from './patient-preview-health-overview.mjs?v=20261130-report-dedup';

const pageEntries={
 profile:{label:'个人资料',route:'profile',icon:'user-o'},
 plan:{label:'我的方案',route:'plan/contents',icon:'notes-o'},
 reports:{label:'我的报告',route:'assessment-reports',icon:'description-o'},
 history:{label:'健康病史',route:'member/archive/history',icon:'records-o'},
 indicators:{label:'身体指征记录',route:'trends',icon:'chart-trending-o'},
 accompany:{label:'专业陪诊.尊享服务',route:'accompany',icon:'service-o'},
 orders:{label:'我的订单',route:'shop-orders',icon:'orders-o'},
 benefits:{label:'服务权益',route:'membership',icon:'gift-o'},
 appointments:{label:'我的预约',route:'appointments',icon:'calendar-o'},
 afterSales:{label:'售后帮助',route:'aftersales',icon:'after-sale'},
 points:{label:'我的积分',route:'points-history',icon:'points'},
 learning:{label:'学习与收藏',route:'learning-records',icon:'star-o'},
 devices:{label:'我的设备',route:'my-devices',icon:'desktop-o'},
};
const services=[pageEntries.orders,pageEntries.benefits,pageEntries.appointments,pageEntries.afterSales];
export const MINE_HOME_FUNCTIONS=Object.freeze(Object.values(pageEntries));
const goodNews={ind_283e09f8cbc9:'下降了0.9个百分点！',ind_16022e0c64b6:'下降了1.2 mmol/L！',ind_898f9e3ecb1a:'下降了2.3 mmol/L！'};
export const PatientMineHome={
 name:'PatientMineHome',components:{PatientPreviewHealthOverview,PatientFamilyReports},emits:['open','chat','wenkang'],
 setup(){
  const {computed,inject,ref,unref,watch}=window.Vue,data=inject('mineData')||useMineData(),indicatorIndex=ref(0),extrasExpanded=ref(false);
  const accountState=computed(()=>unref(data.ctx.accountState)||(data.loggedIn.value?'signed-in':'visitor'));
  const pointsBalance=computed(()=>data.ownSample.value?1370:data.ctx.ui.points);
  const healthBeansBalance=computed(()=>data.ownSample.value?2300:data.ctx.ui.shopOwner===data.patient.value.id?data.ctx.ui.shopMock?.beanBalance||0:0);
  const ringDevice=computed(()=>ownDeviceDirectory(data.patient.value,WENKANG_DEVICE_SAMPLES).find(device=>device.id==='ring'&&device.associated));
  watch([data.loggedIn,()=>data.patient.value.id],([loggedIn])=>{
   if(loggedIn)ensureCheckinMock(data.ctx);
  },{immediate:true});
  let drag=null,suppressClick=false;
  const startSwipe=event=>{if(event.pointerType!=='mouse'||event.button!==0||!event.target.closest('.van-swipe'))return;drag={x:event.clientX,y:event.clientY};suppressClick=false;};
  const moveSwipe=event=>{if(!drag)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){suppressClick=true;event.currentTarget.setPointerCapture(event.pointerId);event.preventDefault();}};
  const finishSwipe=event=>{if(!drag)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;drag=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){suppressClick=true;indicatorIndex.value=Math.max(0,Math.min(data.indicators.value.length-1,indicatorIndex.value+(dx<0?1:-1)));}};
  const cancelSwipe=()=>{drag=null;};
  const guardSwipeClick=event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}};
  const chartPoints=item=>{const values=item.records.map(r=>Number(r[1])),lo=Math.min(...values),span=Math.max(...values)-lo||1;return values.map((v,i)=>(10+i*270/Math.max(1,values.length-1))+','+(55-(v-lo)*43/span)).join(' ');};
  return {...data,pageEntries,accountState,pointsBalance,healthBeansBalance,ringDevice,indicatorIndex,extrasExpanded,services,goodNews,chartPoints,startSwipe,moveSwipe,finishSwipe,cancelSwipe,guardSwipeClick};
 },
 template:`<div class="mi-home" :data-account-state="accountState">
  <template v-if="loggedIn"><section class="mi-card mi-account-card">
   <div class="mi-account-heading">
    <button class="mi-personal" @click="$emit('open',pageEntries.profile.route)" aria-label="查看个人基本信息"><span class="mi-person-icon"><van-icon :name="pageEntries.profile.icon"/></span><span><strong>{{patient.name}}</strong><small v-if="patient.sex||patient.age">{{patient.sex}}<template v-if="patient.age">{{patient.sex?' · ':''}}{{patient.age}}岁</template></small></span></button>
    <div class="mi-account-balances"><span class="mi-beans-entry">健康豆 <strong>{{healthBeansBalance}}</strong></span><van-button class="mi-points-entry" type="primary" plain @click="$emit('open',pageEntries.points.route)">积分 <strong>{{pointsBalance}}</strong></van-button></div>
    <button class="mi-profile-entry" @click="$emit('open',pageEntries.profile.route)" aria-label="查看个人详细信息"><van-icon name="arrow"/></button>
   </div>
   <div class="care-plan-actions" aria-label="方案与报告快捷入口">
    <van-button class="care-plan-view" plain type="primary" @click="$emit('open',pageEntries.history.route)">健康资料</van-button>
    <van-button class="care-plan-view" plain type="primary" @click="$emit('open',pageEntries.reports.route)">评估报告</van-button>
    <van-button class="care-plan-view" plain type="primary" @click="$emit('open',pageEntries.plan.route)">养护方案</van-button>
   </div>
  </section>
   <button v-if="ringDevice" class="mi-card mi-ring-shortcut" @click="$emit('open','my-devices/ring')"><strong>智能戒指</strong><span>{{ringDevice.number}}</span><small>已连接</small></button>
   <patient-preview-health-overview :score="score" :band="band"/>
   <section class="mi-card mi-indicators"><div class="mi-row"><h2>身体指征变化</h2><button class="mi-link" @click="$emit('open',pageEntries.indicators.route)">查看记录 ›</button></div><van-tabs v-if="indicators.length" v-model:active="indicatorIndex" :ellipsis="false" swipeable animated @pointerdown="startSwipe" @pointermove="moveSwipe" @pointerup="finishSwipe" @pointercancel="cancelSwipe" @click.capture="guardSwipeClick"><van-tab v-for="(item,index) in indicators" :key="item.id" :title="item.label" :name="index"><button class="mi-indicator-body" @click="$emit('open',pageEntries.indicators.route+'/'+item.id)"><small>{{item.date||'暂无记录'}}</small><strong>{{item.value}}<small>{{item.unit}}</small></strong><svg v-if="item.records.length" viewBox="0 0 290 65" aria-hidden="true"><polyline :points="chartPoints(item)"/></svg></button><div v-if="ownSample&&item.records.length>1&&goodNews[item.id]" class="mi-good-news"><van-icon name="smile-o"/>恭喜你！{{item.label}}{{goodNews[item.id]}}</div><div class="mi-row mi-indicator-footer"><small v-if="item.records.length">{{item.records[0][1]}} → {{item.value}} {{item.unit}}</small><van-button plain round size="small" @click="$emit('open','progress-share/indicator/'+item.id)">炫耀一下</van-button></div></van-tab></van-tabs><van-empty v-else description="暂无本人指标记录"/><button class="mi-section-link mi-share" @click="$emit('open','progress-share/score')"><span><van-icon name="share-o"/>晒晒我的进步</span><van-icon name="arrow"/></button></section>
  </template>
  <section v-else class="mi-card mi-guest patient-account-card">
   <van-icon name="user-o"/>
   <h2>{{accountState==='signed-out'?'欢迎回来':'欢迎使用华溯健康'}}</h2>
   <p>登录后，查看本人的记录与服务</p>
   <van-button block round type="primary" :plain="accountState==='visitor'" @click="$emit('open','login')">登录</van-button>
   <van-button block round type="primary" :plain="accountState==='signed-out'" @click="$emit('open','register')">注册账号</van-button>
  </section>
  <section class="mi-card mi-accompany-card">
   <button class="mi-hospital-entry" aria-label="华溯互联网医院" @click="$emit('open','hospital-entry')"><img src="assets/patient-preview/internet-hospital-logo.svg" alt=""/><span>华溯互联网医院</span><van-icon name="arrow"/></button>
   <button class="mi-accompany" @click="$emit('open',pageEntries.accompany.route)"><img src="assets/patient-preview/accompany-doctor.svg" alt="陪诊服务"/><span><strong>{{pageEntries.accompany.label}}</strong><small>专属就医通道，专家1V1服务，健康管家全程陪伴</small></span><van-icon name="arrow"/></button>
  </section>
  <patient-family-reports v-if="loggedIn"/>
  <section v-if="loggedIn" class="mi-card mi-order-services"><div class="mi-row"><h2>订单与服务</h2><button class="mi-link mi-order-more" :aria-expanded="extrasExpanded" aria-controls="mi-order-extras" @click="extrasExpanded=!extrasExpanded">{{extrasExpanded?'收起':'更多'}}<van-icon :name="extrasExpanded?'arrow-up':'arrow-down'"/></button></div><div class="mi-four-grid"><button v-for="item in services" :key="item.route" @click="$emit('open',item.route)"><van-icon :name="item.icon"/>{{item.label}}</button></div><div v-if="extrasExpanded" id="mi-order-extras" class="mi-four-grid mi-order-extras"><button @click="$emit('open',pageEntries.points.route)"><van-icon :name="pageEntries.points.icon"/>{{pageEntries.points.label}}</button><button @click="$emit('open',pageEntries.learning.route)"><van-icon :name="pageEntries.learning.icon"/>学习收藏</button><button @click="$emit('open',pageEntries.devices.route)"><van-icon :name="pageEntries.devices.icon"/>{{pageEntries.devices.label}}</button></div></section>

 </div>`,
};
