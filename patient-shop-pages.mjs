import {PatientShopPurchase} from './patient-shop-purchase.mjs?v=20261111-suborders';
import {PatientCheckinRewards,CHECKIN_REWARD_ROUTES} from './patient-checkin-rewards.mjs?v=20261111-lottery-entry2';
import {PatientShopHome} from './patient-shop-home.mjs';
import {isShopPage,SHOP_ENTRIES} from './patient-shop-entries.mjs';
import {PACKAGE_SCENE_IMAGES} from './patient-scene-images.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';

export const PatientShopPages={
 name:'PatientShopPages',components:{PatientShopPurchase,PatientCheckinRewards,PatientShopHome},props:{mode:String,packages:Array},emits:['return','navigate'],
 setup(props,{emit}){
  const {inject,provide,ref,computed,unref}=window.Vue,ctx=inject('previewContext');
  const content=ref(null);
  let contactBefore='',initialRoute='',initialOrders='';
  const trail=usePatientPageTrail(content,()=>finish());
  const {visible,route,depth,back}=trail;
  const primary=computed(()=>route.value.split('/')[0]);
  const ordersRequireLogin=computed(()=>!unref(ctx.loggedIn)&&['shop-orders','shop-order'].includes(primary.value));
  const finish=(status=JSON.stringify(ctx.ui.shopMock?.orders)!==initialOrders?'saved':'exited',resume=status==='saved'?'shop-orders':initialRoute)=>{
   const before=JSON.parse(initialOrders||'[]');
   const record=status==='saved'?(ctx.ui.shopMock?.orders||[]).find(row=>JSON.stringify(row)!==JSON.stringify(before.find(old=>old.id===row.id))):null;
   emit('return',{status,route:resume,record:record?{id:record.id,status:record.status}:null});
  };
  const close=()=>trail.leave();
  const loginForOrders=()=>trail.leave(()=>{ctx.ui.shopResumeAfterLogin='shop-orders';ctx.goLogin();});
  const go=target=>{
   if(target==='services'){trail.leave(()=>emit('navigate',target));return;}
   if(props.mode==='chat'&&!depth.value&&primary.value==='shop-address'&&target==='shop-checkout'){trail.leave(()=>finish(JSON.stringify(ctx.ui.shopMock.contact)!==contactBefore?'saved':'exited','shop-checkout'));return;}
   if(isShopPage(target))trail.go(target);
   else trail.leave(()=>emit('navigate',target));
  };
  provide('previewContext',{...ctx,go,openChat:()=>close(),askAi:()=>close()});
  const open=target=>{if(visible.value){go(target);return;}initialRoute=target;contactBefore=JSON.stringify(ctx.ui.shopMock?.contact);initialOrders=JSON.stringify(ctx.ui.shopMock?.orders);if(target.startsWith('shop-category/'))ctx.ui.shopCategory=target.split('/')[1];trail.go(target);};
  const showProduct=target=>visible.value?go(target):open(target);
  const openProduct=async item=>{
   if(item.medicalGrade!==false&&props.packages.some(pack=>pack.id===item.id)){
    try{await window.vant.showConfirmDialog({title:'前往互联网医院下单',message:item.name+'为医疗级服务包，需前往互联网医院自己的系统下单，并与院方真人医生沟通。',confirmButtonText:'查看服务包',cancelButtonText:'暂不查看'});showProduct('shop-package/'+item.id);}catch{}
   }else showProduct('shop-product/'+item.id);
  };
  // Medical packages have a separate external handoff page, without local purchase actions.
  const pack=computed(()=>props.packages.find(item=>item.id===route.value.split('/')[1]));
  const title=computed(()=>primary.value==='shop-category'?SHOP_ENTRIES.find(item=>item.id===route.value.split('/')[1])?.label:({'shop-product':'商品详情','shop-package':'服务包详情','shop-cart':'购物车','shop-orders':'我的订单','shop-checkout':'确认订单','shop-address':'收货信息','shop-pay':'支付订单','shop-result':'支付结果','shop-order':'订单详情','shop-external':'购买指引','points-mall':'积分换购','redeem-detail':'换购详情','redeem-confirm':'确认积分换购','redeem-result':'换购结果','redemption-records':'换购记录','redemption-record':'换购记录详情'})[primary.value]||'商城');
  return {visible,route,depth,primary,content,open,go,back,close,loginForOrders,ordersRequireLogin,openProduct,title,pack,images:PACKAGE_SCENE_IMAGES,rewardRoutes:CHECKIN_REWARD_ROUTES,ctx};
 },
 template:`<van-popup :show="visible" @update:show="value=>{if(!value)back()}" position="right" class="sh-detail" aria-label="商城详情" :duration="0.2"><van-nav-bar :title="title" left-arrow :left-text="mode==='chat'&&!depth?'返回对话':'返回'" right-text="联系医生" @click-left="back" @click-right="ctx.openHospital"/>
  <main ref="content" class="sh-detail-body"><van-empty v-if="ordersRequireLogin" description="登录后，查看本人的资料与安排"><van-button round type="primary" @click="loginForOrders">去登录</van-button></van-empty><patient-shop-home v-else-if="primary==='shop-category'" :packages="packages" category-only @open="go" @product="openProduct"/>
   <section v-else-if="primary==='shop-package'" class="sh-card sh-package"><img :src="images[pack?.id]" :alt="pack?.name"/><van-tag plain type="primary">医疗级服务包</van-tag><h2>{{pack?.name}}</h2><p>医疗级服务需前往互联网医院自己的系统下单，并与院方真人医生沟通。</p><van-button block round type="primary" @click="ctx.openHospital">查看院方入口</van-button></section>
   <patient-checkin-rewards v-else-if="rewardRoutes.includes(primary)" :route="route"/>
   <patient-shop-purchase v-else :route="route" :packages="packages"/>
  </main></van-popup>`,
};
