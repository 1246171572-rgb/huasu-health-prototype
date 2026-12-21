import {PatientCheckinLottery} from './patient-checkin-lottery.mjs?v=20261111-ui-only1';
import {SHOP_REDEEM_ITEMS} from './patient-shop-order-routing.mjs?v=20261105-purchase4';
import {ensureCheckinMock,addMockPoints,mockStamp,loadCheckinUiStyles} from './patient-checkin-mock.mjs';
import {createPointsRedemptionCode,readPointsRedemption} from './points-redemption-voucher.mjs';
export const CHECKIN_REWARD_ROUTES=['points-mall','redeem-detail','redeem-confirm','redeem-result','redemption-records','redemption-record'];
export const PatientCheckinRewards={
 name:'PatientCheckinRewards',components:{PatientCheckinLottery},props:{route:String},
 setup(props){
  const {inject,computed,ref,watch,onMounted,onUnmounted,unref}=window.Vue,ctx=inject('previewContext'),state=ensureCheckinMock(ctx);loadCheckinUiStyles();
  const page=computed(()=>props.route.split('/')[0]),arg=computed(()=>decodeURIComponent(props.route.split('/')[1]||''));
  const settings=ctx.ui.rewardSettings,gifts=computed(()=>SHOP_REDEEM_ITEMS.map(item=>({...item,cost:settings.redemptionCosts[item.id]??item.cost})));
  const customerId=unref(ctx.patient)?.id;
  const gift=computed(()=>gifts.value.find(item=>item.id===arg.value));
  const tab=ref(arg.value==='lottery'?'lottery':'gifts'),busy=ref(false),savedRecord=ref(null);
  const record=computed(()=>savedRecord.value?.id===arg.value?savedRecord.value:state.redemptions.find(item=>item.id===arg.value));
  const refreshRecord=()=>{savedRecord.value=['redeem-result','redemption-record'].includes(page.value)?readPointsRedemption(customerId,arg.value):null;};
  const onStorage=event=>{if(event.key==='patient-checkin-business-v1:'+customerId)refreshRecord();};
  watch(()=>props.route,()=>{tab.value=arg.value==='lottery'?'lottery':'gifts';refreshRecord();},{immediate:true});
  onMounted(()=>{window.addEventListener('storage',onStorage);window.addEventListener('focus',refreshRecord);});
  onUnmounted(()=>{window.removeEventListener('storage',onStorage);window.removeEventListener('focus',refreshRecord);});
  const go=ctx.go,points=computed(()=>ctx.ui.points),openGift=item=>go('redeem-detail/'+item.id);
  const confirmGift=()=>{if(!gift.value||points.value<gift.value.cost)return;state.redemptionDraft={itemId:gift.value.id,requestId:'redemption-request-'+crypto.randomUUID()};go('redeem-confirm/'+gift.value.id);};
  const redeem=()=>{
   if(busy.value||!gift.value||points.value<gift.value.cost)return;
   const draft=state.redemptionDraft;if(!draft||draft.itemId!==gift.value.id){confirmGift();return;}
   const existing=state.redemptions.find(row=>row.requestId===draft.requestId);if(existing){go('redeem-result/'+existing.id);return;}
   busy.value=true;
   try{
    const row={id:'redemption-'+crypto.randomUUID(),customerId,requestId:draft.requestId,itemId:gift.value.id,
     name:gift.value.name,spec:gift.value.spec.replace(/ · 示例$/,''),image:gift.value.image,cost:gift.value.cost,
     date:mockStamp(),status:'换购成功',delivery:'A门店自提',receiptStatus:'待领取'};
    addMockPoints(ctx,-row.cost,'积分换购：'+row.name,row.requestId,'换购演示',entry=>{
     state.redemptions.unshift({...row,pointsEntryId:entry.id,balance:entry.balance,code:createPointsRedemptionCode()});
    });
    const saved=state.redemptions.find(item=>item.requestId===draft.requestId);
    if(saved)go('redeem-result/'+saved.id);
   }finally{busy.value=false;}
  };
  return {page,arg,gift,record,gifts,settings,state,tab,busy,points,go,openGift,confirmGift,redeem,returnPoints:()=>go(ctx.ui.pointsReturn||'education')};
 },
 template:`<div class="pcx-flow">
  <template v-if="page==='points-mall'">
   <section class="pp-card pcx-balance"><div><span>我的积分</span><strong>{{points}}</strong></div><van-button data-ui-action="pi-patient-checkin-rewards-001" plain type="primary" @click="go('points-history')">积分明细</van-button></section>
   <van-tabs data-ui-action="pi-patient-checkin-rewards-002" data-ui-field-id="pf-patient-checkin-rewards-001" data-field-source="tab" v-model:active="tab"><van-tab title="积分换购" name="gifts"><p class="pp-muted">积分可用于换购以下生活用品。</p><div class="pcx-gift-grid"><button data-ui-action="pi-patient-checkin-rewards-003" :data-ui-record-id="item.id" v-for="item in gifts" :key="item.id" class="pp-card pcx-gift" @click="openGift(item)"><img :src="item.image" :alt="item.name"/><h2>{{item.name}}</h2><p>{{item.spec.replace(/ · 示例$/,'')}}</p><strong>{{item.cost}}积分</strong><span>查看详情 <van-icon name="arrow"/></span></button></div></van-tab><van-tab title="幸运抽奖" name="lottery"><section class="pp-card"><patient-checkin-lottery/></section></van-tab></van-tabs>
   <van-button data-ui-action="pi-patient-checkin-rewards-005" block plain @click="go('redemption-records')">查看换购记录</van-button><van-button data-ui-action="pi-patient-checkin-rewards-006" block plain @click="returnPoints">返回原入口</van-button>
  </template>
  <template v-else-if="['redeem-detail','redeem-confirm'].includes(page)&&gift">
   <section class="pp-card"><img class="pcx-gift-large" :src="gift.image" :alt="gift.name"/><van-tag plain type="primary">生活用品</van-tag><h1>{{page==='redeem-confirm'?'确认积分换购':gift.name}}</h1><van-cell data-ui-field-id="pf-patient-checkin-rewards-004" data-field-source="gift.name" data-field-key="gift.name" title="物品" :value="gift.name"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-005" data-field-source="gift.spec" data-field-key="gift.spec" title="规格" :value="$productCopy(gift.spec)"/><van-cell title="数量" value="1份"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-006" data-field-source="gift.cost+&#x27;积分&#x27;" title="所需积分" :value="gift.cost+'积分'"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-007" data-field-source="points+&#x27;积分&#x27;" title="当前积分" :value="points+'积分'"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-008" data-field-source="Math.max(0,points-gift.cost)+&#x27;积分&#x27;" title="换购后积分" :value="Math.max(0,points-gift.cost)+'积分'"/><p class="pp-muted">请核对物品、规格与所需积分。领取方式：A门店自提。换购后可查看待领取记录。</p></section>
   <van-button data-ui-action="pi-patient-checkin-rewards-007" v-if="page==='redeem-detail'" block type="primary" :disabled="points<gift.cost" @click="confirmGift">{{points<gift.cost?'积分不足':'核对换购'}}</van-button><van-button data-ui-action="pi-patient-checkin-rewards-008" v-else block type="primary" :loading="busy" :disabled="points<gift.cost" @click="redeem">{{points<gift.cost?'积分不足':'确认换购'}}</van-button><van-button data-ui-action="pi-patient-checkin-rewards-009" block plain @click="go(page==='redeem-confirm'?'redeem-detail/'+gift.id:'points-mall/gifts')">返回修改</van-button>
  </template>
  <template v-else-if="['redeem-result','redemption-record'].includes(page)&&record">
   <section class="pp-card pcx-result"><van-icon name="passed"/><h1>{{record.status}}</h1><img class="pcx-gift-large" :src="record.image" :alt="record.name"/><h2>{{record.name}}</h2><p>{{record.spec}} · 1份</p><van-cell data-ui-field-id="pf-patient-checkin-rewards-009" data-field-source="record.cost+&#x27;积分&#x27;" title="消耗积分" :value="record.cost+'积分'"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-010" data-field-source="record.balance+&#x27;积分&#x27;" title="变动后余额" :value="record.balance+'积分'"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-011" data-field-source="record.date" data-field-key="record.date" title="记录时间" :label="record.date"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-012" data-field-source="record.delivery" data-field-key="record.delivery" title="领取方式" :label="record.delivery"/><van-cell data-ui-field-id="pf-patient-checkin-rewards-013" data-field-source="record.receiptStatus||&#x27;待领取&#x27;" title="领取状态" :value="record.receiptStatus||'待领取'"/><van-cell v-if="record.code" title="权益码" :value="record.code"/><p class="pp-muted">换购记录已保留，重复查看不会再次消耗积分。</p></section><van-button data-ui-action="pi-patient-checkin-rewards-010" block type="primary" @click="go('redemption-records')">查看换购记录</van-button><van-button data-ui-action="pi-patient-checkin-rewards-011" block plain @click="go('points-history')">查看积分明细</van-button><van-button data-ui-action="pi-patient-checkin-rewards-012" block plain @click="go('points-mall/gifts')">继续换购</van-button>
  </template>
  <template v-else-if="page==='redemption-records'"><h1>我的换购记录</h1><van-cell-group inset><van-cell data-ui-action="pi-patient-checkin-rewards-013" data-ui-field-id="pf-patient-checkin-rewards-014" data-field-source="row.date+&#x27; · &#x27;+row.status" :data-ui-record-id="row.id" v-for="row in state.redemptions" :key="row.id" :title="row.name+' · '+row.cost+'积分'" :label="row.date+' · '+row.status" is-link @click="go('redemption-record/'+row.id)"/></van-cell-group><van-empty v-if="!state.redemptions.length" description="暂无换购记录"/><van-button data-ui-action="pi-patient-checkin-rewards-014" block type="primary" @click="go('points-mall/gifts')">去积分换购</van-button></template>
  <van-empty v-else description="暂未找到这条换购资料"><van-button data-ui-action="pi-patient-checkin-rewards-015" type="primary" @click="go('points-mall/gifts')">返回积分换购</van-button></van-empty>
 </div>`
};
