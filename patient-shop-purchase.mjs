import {defaultSkuId,defaultSku} from './product-default-sku.mjs';
import {PATIENT_PC_SHOP_PRODUCTS} from './patient-shop-pc-catalogue.mjs?v=20261030-price-points';
import {LIFESTYLE_SCENES,PACKAGE_SCENE_IMAGES} from './patient-scene-images.mjs';
import {getHealthBeans,getPurchaseChannel,PURCHASE_CHANNEL_LABELS} from './patient-shop-order-routing.mjs?v=20261105-purchase4';
import {PACKAGE_PURCHASE_PARTS,SHOP_EXTERNAL_LINKS,MOCK_BEAN_BALANCE,resolvePurchaseRow,validateRecipient,createLocalChildren,completeMockPayment} from './patient-shop-purchase-model.mjs?v=20261105-purchase4';
import {MOBILE_PRODUCTS} from './patient-showcase-data.mjs';
import {DEMO_RECOMMENDATION_PACKAGE_ID,readDemoPlanReview,registerDemoPlanPayment} from './plan-review-demo.mjs';

const planPackage=MOBILE_PRODUCTS.find(row=>row.id===DEMO_RECOMMENDATION_PACKAGE_ID);
const planPackageSku={id:planPackage.id+'-standard',name:planPackage.specs[0],price:planPackage.price,unit:'份'};
const products=[...PATIENT_PC_SHOP_PRODUCTS,{...planPackage,category:'packages',image:LIFESTYLE_SCENES.health,
 saleType:'package',kind:'virtual',defaultSkuId:planPackageSku.id,skus:[planPackageSku]}];
const money=value=>'¥'+Number(value||0).toFixed(2);
const methodLabels={wechat:'微信支付',alipay:'支付宝',beans:'健康豆'};
const initialOrders=()=>[['excel-product-23','已完成','delivery'],['excel-product-25','待发货','delivery'],['excel-product-21','待自提','pickup']].map(([id,status,delivery],i)=>{
 const p=products.find(item=>item.id===id),sku=defaultSku(p)||p.skus[0],quantity=i===1?2:1;
 return {id:'HS20261103000'+(i+1),status,date:'2026-11-0'+(i+1)+' 09:30',total:sku.price*quantity,delivery,pickupStore:'A门店',contact:{name:'李淑芬',phone:'13800000008',address:'上海市徐汇区健康路88号2栋301室'},items:[{id,name:p.name,image:p.image,price:sku.price,spec:sku.name,quantity}]};
});
export function patientOwnedShopOrders(patient){
 if(!patient?.demoFiling||!patient.id.startsWith('pc-demo-'))return [];
 return (patient.orders||[]).filter(order=>order.customerId===patient.id).map(order=>({
  ...order,total:order.price*order.quantity,
  items:[{id:order.productId,name:order.name,image:LIFESTYLE_SCENES.health,price:order.price,quantity:order.quantity}],
 }));
}
export function readPatientShopState(patient,storage=globalThis.localStorage){
 const owner=patient?.id||'browser-visitor',ownSample=owner==='mobile-diabetes-preview';
 const stored=JSON.parse(storage?.getItem('patient-shop-business-v1:'+owner)||'null');
 return stored||{cart:[],checkout:[],checkoutOrigin:'product',orders:ownSample?initialOrders():[],contact:ownSample?{name:'李淑芬',phone:'13800000008',address:'上海市徐汇区健康路88号2栋301室'}:{name:patient?.name||'',phone:patient?.phone||'',address:''},delivery:'delivery',pickupStore:'A门店',lastOrderId:''};
}
export function ensureShopState(ctx){
 const patient=window.Vue.unref(ctx.patient),owner=patient?.id||'browser-visitor';
 if(ctx.ui.shopMock&&ctx.ui.shopOwner===owner)return ctx.ui.shopMock;
 ctx.ui.shopOwner=owner;ctx.ui.shopMock=readPatientShopState(patient);
 return ctx.ui.shopMock;
}
export const PatientShopPurchase={
 name:'PatientShopPurchase',props:{route:String,packages:Array},
 setup(props){
  const {inject,ref,computed,watch}=window.Vue,ctx=inject('previewContext'),go=ctx.go;
  const state=ensureShopState(ctx);
  const owner=ctx.ui.shopOwner;
  watch(()=>ctx.ui.shopMock,value=>{if(ctx.ui.shopOwner===owner)localStorage.setItem('patient-shop-business-v1:'+owner,JSON.stringify(value));},{deep:true,flush:'sync'});
  state.beanBalance??=MOCK_BEAN_BALANCE;state.orderSequence??=0;state.paymentOrderIds??=[];state.paymentMethod??='wechat';if(!['wechat','alipay'].includes(state.paymentMethod))state.paymentMethod='wechat';
  const page=computed(()=>props.route.split('/')[0]),arg=computed(()=>decodeURIComponent(props.route.split('/')[1]||''));
  const packages=computed(()=>(props.packages||[]).map(p=>({...p,image:PACKAGE_SCENE_IMAGES[p.id],medicalGrade:true})));
  const aliases={'food-demo':'excel-product-23','life-demo':'excel-product-20','hardware-demo':'excel-product-10'};
  const getProduct=id=>products.concat(packages.value).find(p=>p.id===(aliases[id]||id));
  const product=computed(()=>page.value==='shop-product'?getProduct(arg.value):null),isPackage=computed(()=>!!product.value?.medicalGrade);
  const recommendationFor=(id,packageId)=>id&&readDemoPlanReview(owner).recommendations.find(row=>row.id===id&&row.packageId===packageId&&row.status==='recommended');
  const rowKey=row=>JSON.stringify([row.id,row.spec,row.recommendationId||'']);
  const skuIndex=ref(0),quantity=ref(1),specVisible=ref(false),specAction=ref('buy');
  const sku=computed(()=>product.value?.skus?.[skuIndex.value]);
  const channel=computed(()=>getPurchaseChannel(product.value));
  const beans=computed(()=>getHealthBeans(product.value,sku.value));
  const channelLabel=value=>PURCHASE_CHANNEL_LABELS[value]||'';
  const packageRows=computed(()=>isPackage.value?PACKAGE_PURCHASE_PARTS.map((row,index)=>{const item=row.productId?getProduct(row.productId):product.value;return {...row,index:index+1,product:{...item,name:row.displayName||item.name}};}):[]);
  const packageOrder=()=>state.orders.find(o=>o.packageId===product.value?.id&&o.status!=='已取消');
  const openProduct=p=>{ctx.ui.shopProduct=p.id;go('shop-product/'+p.id);};
  const rowFor=(p,index=p.skus.findIndex(s=>s.id===defaultSkuId(p)),count=1)=>({id:p.id,spec:p.skus[index].name,quantity:count,checked:true});
  const startCheckout=(rows,origin,packageSource=null)=>{
   state.checkout=rows;state.checkoutOrigin=origin;state.packageId=packageSource?.id||'';state.packageName=packageSource?.name||'';
   state.checkoutReturn=packageSource?'shop-product/'+packageSource.id:origin==='cart'?'shop-cart':page.value==='shop-product'?props.route:'shop-product/'+rows[0].id;
   ctx.ui.shopProduct=rows[0].id;go('shop-checkout');
  };
  const startLocalChild=row=>{
   const existing=packageOrder();
   if(existing){go('shop-order/'+existing.id);return;}
   startCheckout([rowFor(row.product)],'package',product.value);
  };
  const external=(p,source=props.route)=>{
   const target=getPurchaseChannel(p);
   if(target==='local')return;
   state.externalDraft={channel:target,productId:p.id,returnRoute:source};go('shop-external/'+p.id);
  };
  const openPackageExternal=async row=>{
   if(row.channel==='hospital'){
    try{await window.vant.showConfirmDialog({title:'前往互联网医院下单',message:product.value.name+'中的医疗服务需前往互联网医院自己的系统下单，并与院方真人医生继续沟通。',confirmButtonText:'查看院方入口',cancelButtonText:'留在服务包'});}catch{return;}
   }
   external(row.product);
  };
  const externalProduct=computed(()=>{const item=getProduct(arg.value);return item?.medicalGrade?{...item,name:PACKAGE_PURCHASE_PARTS.find(row=>row.channel==='hospital').displayName}:item;});
  const externalChannel=computed(()=>getPurchaseChannel(externalProduct.value));
  const externalReturn=()=>go(state.externalDraft?.returnRoute||'services');
  const proceedExternal=async()=>{
   const url=SHOP_EXTERNAL_LINKS[externalChannel.value];
   if(!url){await window.vant.showDialog({title:'入口暂未接入',message:channelLabel(externalChannel.value)+'购买入口暂不可用，请联系健康管家获取购买指引。',confirmButtonText:'知道了'});return;}
   try{await window.vant.showConfirmDialog({title:'前往'+channelLabel(externalChannel.value),message:'将在对应平台选择商品并下单。不会自动传送您的联系人或健康资料。',confirmButtonText:'继续前往',cancelButtonText:'留在这里'});window.location.assign(url);}catch{}
  };
  const openSpec=action=>{if(!sku.value||isPackage.value)return;specAction.value=action;specVisible.value=true;};
  const confirmSpec=()=>{
   if(!sku.value)return;
   const row=rowFor(product.value,skuIndex.value,Number(quantity.value));specVisible.value=false;
   const [, , section, id]=props.route.split('/');
   if(section==='recommendation'&&id&&product.value.saleType==='package'){
    const recommendation=recommendationFor(decodeURIComponent(id),row.id);
    if(recommendation)row.recommendationId=recommendation.id;
   }
   if(specAction.value==='cart'){
    const existing=state.cart.find(item=>rowKey(item)===rowKey(row));
    if(existing)existing.quantity=Math.min(9,Number(existing.quantity)+row.quantity);else state.cart.push(row);
    ctx.notice('已加入购物车');return;
   }
   if(channel.value!=='local'){external(product.value);return;}
   startCheckout([row],'product');
  };
  const cartRows=computed(()=>state.cart.map((row,index)=>{const resolved=resolvePurchaseRow(row,products);return resolved?{...resolved,index}:null;}).filter(Boolean));
  const selectedRows=computed(()=>cartRows.value.filter(row=>row.checked));
  const allChecked=computed({get:()=>cartRows.value.length>0&&cartRows.value.every(row=>row.checked),set:value=>state.cart.forEach(row=>row.checked=value)});
  const cartTotal=computed(()=>selectedRows.value.filter(row=>row.channel==='local').reduce((n,row)=>n+row.price*row.quantity,0));
  const removeRow=async row=>{try{await window.vant.showConfirmDialog({title:'移出购物车',message:'移除'+row.product.name+'？',confirmButtonText:'移除',cancelButtonText:'保留'});state.cart.splice(row.index,1);}catch{}};
  const checkoutCart=()=>{if(selectedRows.value.length)startCheckout(selectedRows.value.map(({id,spec,quantity,recommendationId})=>({id,spec,quantity,recommendationId})),'cart');};
  const checkoutRows=computed(()=>state.checkout.map((row,index)=>{const item=resolvePurchaseRow(row,products);return item?{...item,index}:null;}).filter(Boolean));
  const localRows=computed(()=>checkoutRows.value.filter(row=>row.channel==='local'&&!row.product.medicalGrade));
  const checkoutDelivery=computed(()=>localRows.value.length&&localRows.value.every(row=>row.product.kind==='virtual')?'service':state.delivery);
  const externalRows=computed(()=>checkoutRows.value.filter(row=>row.channel!=='local'));
  const childCount=computed(()=>localRows.value.reduce((n,row)=>n+row.quantity,0));
  const total=computed(()=>localRows.value.reduce((n,row)=>n+row.price*row.quantity,0));
  const totalBeans=computed(()=>localRows.value.reduce((n,row)=>n+row.healthBeans*row.quantity,0));
  const checkoutBack=()=>go(state.checkoutReturn||'services');
  const addressDraft=ref({...state.contact}),formError=ref(''),submitting=ref(false),paymentVisible=ref(false),payError=ref('');
  const editAddress=()=>{addressDraft.value={...state.contact};formError.value='';go('shop-address');};
  const saveAddress=()=>{formError.value=validateRecipient(addressDraft.value,checkoutDelivery.value);if(formError.value)return;state.contact={...addressDraft.value};go('shop-checkout');};
  const submit=()=>{
   if(submitting.value)return;
   formError.value=validateRecipient(state.contact,checkoutDelivery.value);if(formError.value){editAddress();return;}
   submitting.value=true;
   try{
    const rows=localRows.value.map(row=>({...row,recommendationId:recommendationFor(row.recommendationId,row.id)?.id}));
    const orders=createLocalChildren(rows,products,{contact:state.contact,delivery:checkoutDelivery.value,pickupStore:state.pickupStore,packageId:state.packageId,packageName:state.packageName,sequence:++state.orderSequence});
    state.orders.unshift(...orders);state.lastLocalOrderIds=orders.map(o=>o.id);state.paymentOrderIds=[...state.lastLocalOrderIds];state.lastOrderId=orders[0].id;
    if(state.checkoutOrigin==='cart'){const keys=new Set(localRows.value.map(rowKey));state.cart=state.cart.filter(row=>!keys.has(rowKey(row)));}
    state.checkout=externalRows.value.map(({id,spec,quantity})=>({id,spec,quantity}));
    go('shop-pay/'+orders[0].id);
   }catch(error){formError.value=error.message;ctx.notice(error.message);}finally{submitting.value=false;}
  };
  const orders=computed(()=>[
   ...state.orders,
   ...patientOwnedShopOrders(ctx.patient.value).filter(row=>!state.orders.some(order=>order.id===row.id)),
  ]);
  const currentOrder=computed(()=>orders.value.find(o=>o.id===arg.value));
  const paymentOrders=computed(()=>{
   const ids=state.paymentOrderIds.includes(arg.value)?state.paymentOrderIds:[arg.value];
   return state.orders.filter(o=>ids.includes(o.id)&&o.status==='待支付'&&o.isUiSample);
  });
  const payTotal=computed(()=>paymentOrders.value.reduce((n,o)=>n+o.total,0));
  const payBeans=computed(()=>paymentOrders.value.reduce((n,o)=>n+o.healthBeansTotal,0));
  const beansEnough=computed(()=>state.beanBalance>=payBeans.value);
  const payAmount=computed(()=>money(payTotal.value));
  const resumePayment=order=>{state.paymentOrderIds=[order.id];payError.value='';go('shop-pay/'+order.id);};
  const showPayment=()=>{payError.value='';paymentVisible.value=true;};
  const pay=()=>{
   if(submitting.value)return;
   submitting.value=true;
   try{
    const paidOrders=paymentOrders.value;
    state.beanBalance=completeMockPayment(state.orders,paidOrders.map(order=>order.id),state.paymentMethod,state.beanBalance);
    const recommendationOrders=paidOrders.filter(order=>order.recommendationId&&order.paidAt);
    if(recommendationOrders.length)localStorage.setItem('patient-shop-business-v1:'+owner,JSON.stringify(state));
    for(const order of recommendationOrders){
     registerDemoPlanPayment(owner,{recommendationId:order.recommendationId,packageId:order.packageId,orderId:order.id});
    }
    paymentVisible.value=false;go('shop-order/'+arg.value);
   }
   catch(error){payError.value=error.message;paymentVisible.value=false;}
   finally{submitting.value=false;}
  };
  const failPayment=()=>{paymentVisible.value=false;payError.value='支付未完成，订单仍为待支付。您可以重试或稍后付款。';};
  const cancelOrder=async order=>{
   if(!order?.isUiSample||order.status!=='待支付')return;
   try{await window.vant.showConfirmDialog({title:'取消订单',message:'取消后不会扣款，您可重新选购。',confirmButtonText:'取消订单',cancelButtonText:'继续付款'});if(order.status==='待支付'){order.status='已取消';order.cancelledAt=new Date().toLocaleString('zh-CN');}}catch{}
  };
  const buyAgain=order=>{const rows=order.items.map(({id,spec,quantity})=>({id,spec,quantity}));startCheckout(rows,'product',packages.value.find(p=>p.id===order.packageId));};
  const orderTab=ref('all'),visibleOrders=computed(()=>orders.value.filter(o=>orderTab.value==='all'||o.status===orderTab.value));
  const orderAmount=order=>order.paymentKind==='beans'?order.healthBeansTotal+'健康豆':money(order.total);
  const paid=computed(()=>!!currentOrder.value?.paidAt);
  const resultOrders=computed(()=>state.paymentOrderIds.includes(arg.value)?state.orders.filter(o=>state.paymentOrderIds.includes(o.id)&&o.paidAt):(currentOrder.value?[currentOrder.value]:[]));
  const resultAmount=computed(()=>currentOrder.value?.paymentKind==='beans'?resultOrders.value.reduce((n,o)=>n+o.healthBeansTotal,0)+'健康豆':money(resultOrders.value.reduce((n,o)=>n+o.total,0)));
  watch(()=>props.route,()=>{specVisible.value=false;paymentVisible.value=false;skuIndex.value=product.value?.skus?.findIndex(s=>s.id===defaultSkuId(product.value))??-1;quantity.value=1;payError.value='';formError.value='';if(page.value==='shop-address')addressDraft.value={...state.contact};if(page.value==='shop-split')go('shop-product/sugar');},{immediate:true});
  return {page,arg,product,isPackage,sku,quantity,rowKey,skuIndex,specVisible,specAction,channel,beans,state,go,money,channelLabel,getHealthBeans,methodLabels,packageRows,packageOrder,openProduct,startLocalChild,openPackageExternal,external,externalProduct,externalChannel,externalReturn,proceedExternal,openSpec,confirmSpec,cartRows,selectedRows,allChecked,cartTotal,removeRow,checkoutCart,checkoutRows,localRows,checkoutDelivery,externalRows,childCount,total,totalBeans,checkoutBack,addressDraft,formError,editAddress,saveAddress,submit,submitting,currentOrder,paymentOrders,payTotal,payBeans,payAmount,beansEnough,paymentVisible,payError,showPayment,pay,failPayment,resumePayment,cancelOrder,buyAgain,orderTab,visibleOrders,orderAmount,paid,resultOrders,resultAmount};
 },
 template:`<div class="sp-flow">
 <template v-if="page==='shop-product'">
  <van-empty v-if="!product" description="商品暂不可用"><van-button data-ui-action="pi-patient-shop-purchase-001" type="primary" @click="go('services')">返回商城</van-button></van-empty>
  <template v-else-if="isPackage">
   <section class="sp-package-head"><img :src="product.image" :alt="product.name"/><div><van-tag plain type="warning">医疗级服务包</van-tag><h1>{{product.name}}</h1></div></section>
   <div class="sp-section-heading"><h2>服务包子订单</h2></div>
   <article v-for="row in packageRows" :key="row.key" class="sp-card sp-child" :data-child-channel="row.channel">
    <header><span class="sp-child-number">{{row.index}}</span><h2>{{channelLabel(row.channel)}}</h2><van-tag plain :type="row.channel==='hospital'?'warning':'primary'">{{row.channel==='hospital'?'医疗级':'非医疗级'}}</van-tag></header>
    <div class="sp-item"><img :src="row.product.image" :alt="row.product.name"/><div><strong>{{row.product.name}}</strong><p>{{row.product.specs?.[0]||'医疗级服务'}}</p><span v-if="row.product.price!=null" class="sp-price">{{money(row.product.price)}}</span></div></div>
    <div class="sp-child-foot"><van-button v-if="row.channel==='local'" block type="primary" @click="startLocalChild(row)">{{packageOrder()?'查看子订单':'立即购买'}}</van-button><van-button v-else block plain type="primary" @click="openPackageExternal(row)">去{{channelLabel(row.channel)}}下单</van-button></div>
   </article>
   <van-button data-ui-action="pi-patient-shop-purchase-003" block plain @click="go('services')">返回商城</van-button>
  </template>
  <template v-else>
   <section class="sp-card sp-product"><div class="sp-product-photo"><img :src="product.image" :alt="product.name"/></div><div class="sp-product-copy"><van-tag plain type="primary">{{channelLabel(channel)}}</van-tag><h1>{{product.name}}</h1><p class="sp-price">{{money(sku?.price)}}</p><p v-if="product.description" class="sp-muted">{{product.description}}</p></div></section>
   <section class="sp-card sp-cells"><van-cell data-ui-action="pi-patient-shop-purchase-004" data-ui-field-id="pf-patient-shop-purchase-001" data-field-source="sku?.name" :title="product.category==='accompany'?'陪诊次数':'规格'" :value="sku?.name" is-link @click="openSpec('buy')"/><van-cell data-ui-action="pi-patient-shop-purchase-005" data-ui-field-id="pf-patient-shop-purchase-002" data-field-source="quantity+&#x27;件&#x27;" :title="product.category==='accompany'?'套餐数量':'数量'" :value="quantity+(product.category==='accompany'||product.kind==='virtual'?'份':'件')" is-link @click="openSpec('buy')"/><van-cell data-ui-field-id="pf-patient-shop-purchase-003" data-field-source="channelLabel(channel)" title="下单渠道" :value="channelLabel(channel)"/></section>
   <p class="sp-footnote">积分仅用于生活用品换购，不参与商城支付。</p>
   <div class="sp-buy-bar"><van-button data-ui-action="pi-patient-shop-purchase-006" plain icon="shopping-cart-o" @click="go('shop-cart')" aria-label="购物车"/><van-button data-ui-action="pi-patient-shop-purchase-007" plain type="primary" @click="openSpec('cart')">加入购物车</van-button><van-button data-ui-action="pi-patient-shop-purchase-008" type="primary" @click="openSpec('buy')">{{channel==='local'?'立即购买':'去华溯商城'}}</van-button></div>
  </template>
 </template>
 <template v-else-if="page==='shop-checkout'">
  <van-empty v-if="!checkoutRows.length" description="请先选择商品"><van-button data-ui-action="pi-patient-shop-purchase-009" type="primary" @click="go('services')">返回商城</van-button></van-empty>
  <template v-else>
   <section v-if="state.packageName" class="sp-origin"><van-icon name="bag-o"/><span>来自服务包<br/><strong>{{state.packageName}}</strong></span></section>
   <template v-if="localRows.length">
    <section v-if="checkoutDelivery==='service'||localRows.every(row=>row.product.category==='accompany')" class="sp-card"><h2>服务信息</h2><van-cell title="服务方式" :value="checkoutDelivery==='service'?'健康管理服务':'线下陪诊'"/><van-cell title="联系人" :value="state.contact.name"/><van-cell title="联系电话" :value="state.contact.phone"/></section><section v-else class="sp-card"><h2>收货方式</h2><van-radio-group data-ui-action="pi-patient-shop-purchase-010" data-ui-field-id="pf-patient-shop-purchase-004" data-field-source="state.delivery" data-field-key="state.delivery" v-model="state.delivery" direction="horizontal" class="sp-delivery"><van-radio name="delivery">快递发货</van-radio><van-radio name="pickup">到店自提</van-radio></van-radio-group><button data-ui-action="pi-patient-shop-purchase-011" class="sp-address" @click="editAddress"><van-icon name="location-o"/><span><strong>{{state.contact.name}} {{state.contact.phone}}</strong><small>{{state.delivery==='pickup'?'到店自提联系人':state.contact.address||'请填写收货地址'}}</small></span><van-icon name="arrow"/></button><van-field data-ui-action="pi-patient-shop-purchase-012" data-ui-field-id="pf-patient-shop-purchase-005" data-field-source="state.pickupStore" data-field-key="state.pickupStore" v-if="state.delivery==='pickup'" v-model="state.pickupStore" label="自提门店" readonly/><p v-if="state.delivery==='pickup'" class="sp-muted">支付后，可在订单中查看自提信息。</p></section>
    <section class="sp-card"><div class="sp-section-heading"><h2>本商城商品</h2><van-tag type="primary" plain>{{childCount}}个子订单</van-tag></div><article :data-ui-record-id="row.id+&#x27;|&#x27;+row.spec" v-for="row in localRows" :key="rowKey(row)" class="sp-item sp-item-bordered"><img :src="row.product.image" :alt="row.product.name"/><div><strong>{{row.product.name}}</strong><p>{{row.spec}}</p><span class="sp-price">{{money(row.price)}}</span><van-stepper data-ui-action="pi-patient-shop-purchase-013" data-ui-field-id="pf-patient-shop-purchase-006" data-field-source="state.checkout[row.index].quantity" v-model="state.checkout[row.index].quantity" :min="1" :max="9" integer :aria-label="row.product.name+'数量'"/></div></article><p v-if="childCount>1" class="sp-muted">每件生成独立子订单，本次可一起支付。</p></section>
    <section class="sp-card sp-cells"><van-cell data-ui-field-id="pf-patient-shop-purchase-007" data-field-source="money(total)" title="商品金额" :value="money(total)"/><van-cell v-if="checkoutDelivery!=='service'" title="运费" value="免运费"/><van-cell data-ui-field-id="pf-patient-shop-purchase-008" data-field-source="money(total)" title="应付金额" :value="money(total)" class="sp-total-cell"/></section>
    <div class="sp-submit"><div><span>应付金额</span><strong>{{money(total)}}</strong></div><van-button data-ui-action="pi-patient-shop-purchase-014" type="primary" :loading="submitting" @click="submit">提交订单并支付</van-button></div>
   </template>
   <section v-if="externalRows.length" class="sp-card"><h2>前往其他平台购买</h2><article :data-ui-record-id="row.id" v-for="row in externalRows" :key="row.id" class="sp-external-row"><div class="sp-item"><img :src="row.product.image" :alt="row.product.name"/><div><strong>{{row.product.name}}</strong><p>{{row.spec}} × {{row.quantity}}</p><van-tag plain type="primary">{{channelLabel(row.channel)}}</van-tag></div></div><van-button data-ui-action="pi-patient-shop-purchase-015" block plain type="primary" @click="external(row.product)">去{{channelLabel(row.channel)}}下单</van-button></article><p class="sp-footnote">外部商品不计入本商城付款金额。</p></section>
   <van-button data-ui-action="pi-patient-shop-purchase-016" block plain @click="checkoutBack">返回修改商品</van-button>
  </template>
 </template>
 <template v-else-if="page==='shop-address'">
  <section class="sp-card sp-address-form"><h2>{{checkoutDelivery==='service'?'联系人信息':state.delivery==='pickup'?'自提联系人':'收货信息'}}</h2><van-field data-ui-action="pi-patient-shop-purchase-017" data-ui-field-id="pf-patient-shop-purchase-009" data-field-source="addressDraft.name" data-field-key="addressDraft.name" v-model="addressDraft.name" label="联系人" placeholder="请输入姓名" maxlength="30" required/><van-field data-ui-action="pi-patient-shop-purchase-018" data-ui-field-id="pf-patient-shop-purchase-010" data-field-source="addressDraft.phone" data-field-key="addressDraft.phone" v-model="addressDraft.phone" label="联系电话" type="tel" placeholder="请输入11位手机号" maxlength="11" required/><van-field data-ui-action="pi-patient-shop-purchase-019" data-ui-field-id="pf-patient-shop-purchase-011" data-field-source="addressDraft.address" data-field-key="addressDraft.address" v-if="checkoutDelivery==='delivery'" v-model="addressDraft.address" label="收货地址" placeholder="省、市、区及详细地址" type="textarea" rows="3" maxlength="200" required/><p v-if="formError" class="sp-error" role="alert">{{formError}}</p></section><van-button data-ui-action="pi-patient-shop-purchase-020" block type="primary" @click="saveAddress">保存并返回</van-button><van-button data-ui-action="pi-patient-shop-purchase-021" block plain @click="go('shop-checkout')">取消修改</van-button>
 </template>
 <template v-else-if="page==='shop-pay'">
  <template v-if="paymentOrders.length">
   <section class="sp-payment-head"><h1>订单待支付</h1><div class="sp-pay-amount">{{payAmount}}</div><p>本商城 · {{paymentOrders.length}}个子订单</p></section>
   <section class="sp-card sp-payment-methods"><h2>选择支付方式</h2><van-radio-group data-ui-action="pi-patient-shop-purchase-022" data-ui-field-id="pf-patient-shop-purchase-012" data-field-source="state.paymentMethod" data-field-key="state.paymentMethod" v-model="state.paymentMethod"><van-cell data-ui-action="pi-patient-shop-purchase-023" clickable @click="state.paymentMethod='wechat'"><template #icon><van-icon name="wechat-pay"/></template><template #title>微信支付</template><template #right-icon><van-radio name="wechat"/></template></van-cell><van-cell data-ui-action="pi-patient-shop-purchase-024" clickable @click="state.paymentMethod='alipay'"><template #icon><van-icon name="alipay"/></template><template #title>支付宝</template><template #right-icon><van-radio name="alipay"/></template></van-cell></van-radio-group></section>
   <section class="sp-card sp-cells"><van-cell data-ui-field-id="pf-patient-shop-purchase-013" data-field-source="paymentOrders[0].items[0].name+(paymentOrders.length&gt;1?&#x27;等&#x27;:&#x27;&#x27;)" title="本次商品" :value="paymentOrders[0].items[0].name+(paymentOrders.length>1?'等':'')"/><van-cell data-ui-field-id="pf-patient-shop-purchase-014" data-field-source="payAmount" title="支付金额" :value="payAmount"/><van-cell data-ui-field-id="pf-patient-shop-purchase-015" data-field-source="paymentOrders.length+&#x27;个&#x27;" title="订单数量" :value="paymentOrders.length+'个'"/></section>
   <p v-if="payError" class="sp-error" role="alert">{{payError}}</p><p class="sp-footnote">积分不参与商城支付。</p><van-button data-ui-action="pi-patient-shop-purchase-025" block type="primary" @click="showPayment">{{'确认支付 '+payAmount}}</van-button><van-button data-ui-action="pi-patient-shop-purchase-026" block plain @click="go('shop-order/'+arg)">稍后支付</van-button>
  </template><van-empty v-else :description="currentOrder?'订单状态：'+currentOrder.status:'暂未找到待支付订单'"><van-button data-ui-action="pi-patient-shop-purchase-027" type="primary" @click="go(currentOrder?'shop-order/'+arg:'shop-orders')">查看订单</van-button></van-empty>
 </template>
 <template v-else-if="page==='shop-result'">
  <section v-if="currentOrder" class="sp-card sp-result"><span class="sp-result-icon"><van-icon :name="paid?'passed':'clock-o'"/></span><h1>{{paid?'支付成功':currentOrder.status}}</h1><p>{{paid?(currentOrder.delivery==='service'?'订单已付款':currentOrder.delivery==='pickup'?'订单已更新为待自提':'订单已更新为待发货'):'订单尚未支付'}}</p><strong class="sp-pay-amount">{{paid?resultAmount:orderAmount(currentOrder)}}</strong><p v-if="paid&&resultOrders.length>1">共{{resultOrders.length}}个子订单已完成支付</p><p v-if="!paid" class="sp-footnote">您可在订单详情中继续付款。</p><van-button data-ui-action="pi-patient-shop-purchase-028" block type="primary" @click="go('shop-order/'+arg)">查看订单</van-button><van-button data-ui-action="pi-patient-shop-purchase-029" v-if="state.lastLocalOrderIds.length>1" block plain @click="go('shop-orders')">查看全部子订单</van-button><van-button data-ui-action="pi-patient-shop-purchase-030" v-if="currentOrder.packageId" block plain type="primary" @click="go('shop-product/'+currentOrder.packageId)">返回服务包</van-button><van-button data-ui-action="pi-patient-shop-purchase-031" block plain @click="go('services')">继续逛逛</van-button></section><van-empty v-else description="暂未找到订单"><van-button data-ui-action="pi-patient-shop-purchase-032" @click="go('shop-orders')">查看订单</van-button></van-empty>
 </template>
 <template v-else-if="page==='shop-external'">
  <template v-if="externalProduct&&externalChannel!=='local'"><section class="sp-external-head"><span class="sp-result-icon"><van-icon :name="externalChannel==='hospital'?'cross':'shop-o'"/></span><h1>前往{{channelLabel(externalChannel)}}</h1><p>在对应平台完成下单与支付</p></section><section class="sp-card"><div class="sp-item"><img :src="externalProduct.image" :alt="externalProduct.name"/><div><strong>{{externalProduct.name}}</strong><p>{{externalProduct.specs?.[0]||'医疗级服务'}}</p></div></div></section><section class="sp-card sp-external-guide"><h2>购买须知</h2><p><van-icon name="shop-o"/> 订单、付款及售后由{{channelLabel(externalChannel)}}办理。</p><p v-if="externalChannel==='hospital'"><van-icon name="friends-o"/> 医疗服务由院方真人医生接手。</p><p><van-icon name="shield-o"/> 不会自动传送联系人或健康资料。</p></section><van-button data-ui-action="pi-patient-shop-purchase-033" block type="primary" @click="proceedExternal">前往{{channelLabel(externalChannel)}}</van-button><van-button data-ui-action="pi-patient-shop-purchase-034" block plain @click="go('help')">联系健康管家</van-button><van-button data-ui-action="pi-patient-shop-purchase-035" block plain @click="externalReturn">返回服务包或商品</van-button><p class="sp-footnote">当前购买入口待接入，未生成外部订单。</p></template><van-empty v-else description="该商品没有外部购买入口"><van-button data-ui-action="pi-patient-shop-purchase-036" @click="go('services')">返回商城</van-button></van-empty>
 </template>
 <template v-else-if="page==='shop-cart'">
  <van-empty v-if="!cartRows.length" description="购物车还是空的"><van-button data-ui-action="pi-patient-shop-purchase-037" type="primary" @click="go('services')">去逛逛</van-button></van-empty>
  <template v-else><article :data-ui-record-id="row.id+&#x27;|&#x27;+row.spec" v-for="row in cartRows" :key="rowKey(row)" class="sp-card sp-cart-row"><van-checkbox data-ui-action="pi-patient-shop-purchase-038" data-ui-field-id="pf-patient-shop-purchase-016" data-field-source="state.cart[row.index].checked" v-model="state.cart[row.index].checked" :aria-label="'选择'+row.product.name"/><div><div class="sp-item"><button data-ui-action="pi-patient-shop-purchase-039" class="sp-image-button" @click="openProduct(row.product)"><img :src="row.product.image" :alt="row.product.name"/></button><div><button data-ui-action="pi-patient-shop-purchase-040" class="sp-name-button" @click="openProduct(row.product)">{{row.product.name}}</button><p>{{row.spec}}</p><van-tag type="primary" plain>{{channelLabel(row.channel)}}</van-tag><span class="sp-price">{{money(row.price)}}</span></div></div><div class="sp-cart-controls"><van-stepper data-ui-action="pi-patient-shop-purchase-041" data-ui-field-id="pf-patient-shop-purchase-017" data-field-source="state.cart[row.index].quantity" v-model="state.cart[row.index].quantity" :min="1" :max="9" integer/><van-button data-ui-action="pi-patient-shop-purchase-042" plain size="small" icon="delete-o" @click="removeRow(row)" :aria-label="'删除'+row.product.name"/></div></div></article><div class="sp-cart-footer"><van-checkbox data-ui-action="pi-patient-shop-purchase-043" data-ui-field-id="pf-patient-shop-purchase-018" data-field-source="allChecked" v-model="allChecked">全选</van-checkbox><span>本商城合计<strong>{{money(cartTotal)}}</strong></span><van-button data-ui-action="pi-patient-shop-purchase-044" type="primary" :disabled="!selectedRows.length" @click="checkoutCart">去结算</van-button></div><p class="sp-footnote">外部商品将在对应平台下单，不计入本商城合计。</p><van-button data-ui-action="pi-patient-shop-purchase-045" block plain @click="go('services')">继续逛逛</van-button></template>
 </template>
 <template v-else-if="page==='shop-orders'">
  <van-tabs data-ui-action="pi-patient-shop-purchase-046" data-ui-field-id="pf-patient-shop-purchase-019" data-field-source="orderTab" v-model:active="orderTab" class="sp-order-tabs"><van-tab title="全部" name="all"/><van-tab title="待支付" name="待支付"/><van-tab title="待发货" name="待发货"/><van-tab title="待自提" name="待自提"/><van-tab title="已取消" name="已取消"/></van-tabs><van-empty v-if="!visibleOrders.length" description="暂无订单"/>
  <article :data-ui-record-id="order.id" v-for="order in visibleOrders" :key="order.id" class="sp-card sp-order"><header><span>本商城{{order.packageId?' · 服务包子订单':''}}</span><strong>{{order.status}}</strong></header><van-cell data-ui-field-id="pf-patient-shop-purchase-020" data-field-source="order.id" data-field-key="order.id" title="订单编号" :value="order.id"/><van-cell data-ui-field-id="pf-patient-shop-purchase-021" data-field-source="order.date" data-field-key="order.date" title="下单时间" :value="order.date"/><button data-ui-action="pi-patient-shop-purchase-047" class="sp-order-open" @click="go('shop-order/'+order.id)"><div :data-ui-record-id="item.id" v-for="item in order.items" :key="item.id" class="sp-item"><img :src="item.image" :alt="item.name"/><div><strong>{{item.name}}</strong><p>{{item.spec}} × {{item.quantity}}</p><span class="sp-price">{{orderAmount(order)}}</span></div><van-icon name="arrow"/></div></button><footer><small>{{order.isUiSample?'演示订单':'已有订单'}}</small><van-button data-ui-action="pi-patient-shop-purchase-048" v-if="order.status==='待支付'&&order.isUiSample" size="small" plain @click="cancelOrder(order)">取消订单</van-button><van-button data-ui-action="pi-patient-shop-purchase-049" v-if="order.status==='待支付'&&order.isUiSample" size="small" type="primary" @click="resumePayment(order)">去支付</van-button><van-button data-ui-action="pi-patient-shop-purchase-050" v-else size="small" plain type="primary" @click="go('shop-order/'+order.id)">查看详情</van-button></footer></article><van-button data-ui-action="pi-patient-shop-purchase-051" block plain @click="go('services')">返回商城</van-button>
 </template>
 <template v-else-if="page==='shop-order'">
  <template v-if="currentOrder"><section class="sp-status-head"><van-icon :name="currentOrder.status==='待支付'?'clock-o':currentOrder.status==='已取消'?'close':'passed'"/><div><h1>{{currentOrder.status}}</h1><p>{{currentOrder.status==='待支付'?'订单已保留，请继续付款':currentOrder.status==='已取消'?'订单已取消，未发生扣款':currentOrder.delivery==='pickup'?'到店后请向工作人员出示订单':'您可在此查看订单信息'}}</p></div></section><section v-if="currentOrder.packageName" class="sp-origin"><van-icon name="bag-o"/><span>服务包子订单 · {{currentOrder.packageName}}</span></section><section v-if="currentOrder.delivery&&currentOrder.delivery!=='service'" class="sp-card"><div class="sp-address sp-address-static"><van-icon name="location-o"/><span><strong>{{currentOrder.contact.name}} {{currentOrder.contact.phone}}</strong><small>{{currentOrder.delivery==='pickup'?currentOrder.pickupStore:currentOrder.contact.address}}</small></span></div><van-cell data-ui-field-id="pf-patient-shop-purchase-022" data-field-source="currentOrder.delivery===&#x27;pickup&#x27;?&#x27;到店自提&#x27;:&#x27;快递发货&#x27;" title="收货方式" :value="currentOrder.delivery==='pickup'?'到店自提':'快递发货'"/></section><section class="sp-card"><div :data-ui-record-id="item.id" v-for="item in currentOrder.items" :key="item.id" class="sp-item"><img :src="item.image" :alt="item.name"/><div><strong>{{item.name}}</strong><p>{{item.spec}} × {{item.quantity}}</p><span class="sp-price">{{money(item.price)}}</span><span v-if="item.healthBeans!=null" class="sp-beans">{{item.healthBeans}}健康豆 / 件</span></div></div><van-cell data-ui-field-id="pf-patient-shop-purchase-023" data-field-source="orderAmount(currentOrder)" title="订单金额" :value="orderAmount(currentOrder)"/><van-cell v-if="currentOrder.delivery&&currentOrder.delivery!=='service'" title="运费" value="免运费"/><van-cell data-ui-field-id="pf-patient-shop-purchase-024" data-field-source="methodLabels[currentOrder.paymentMethod]" v-if="currentOrder.paymentMethod" title="支付方式" :value="methodLabels[currentOrder.paymentMethod]"/></section><section class="sp-card sp-cells sp-order-meta"><van-cell data-ui-field-id="pf-patient-shop-purchase-025" data-field-source="currentOrder.id" data-field-key="currentOrder.id" title="订单编号" :value="currentOrder.id"/><van-cell data-ui-field-id="pf-patient-shop-purchase-026" data-field-source="currentOrder.date" data-field-key="currentOrder.date" title="下单时间" :value="currentOrder.date"/><van-cell data-ui-field-id="pf-patient-shop-purchase-027" data-field-source="currentOrder.paidAt" data-field-key="currentOrder.paidAt" v-if="currentOrder.paidAt" title="支付时间" :value="currentOrder.paidAt"/></section><div v-if="currentOrder.status==='待支付'&&currentOrder.isUiSample" class="sp-order-actions"><van-button data-ui-action="pi-patient-shop-purchase-052" plain @click="cancelOrder(currentOrder)">取消订单</van-button><van-button data-ui-action="pi-patient-shop-purchase-053" type="primary" @click="resumePayment(currentOrder)">继续支付</van-button></div><van-button data-ui-action="pi-patient-shop-purchase-054" v-else-if="currentOrder.delivery" block type="primary" @click="buyAgain(currentOrder)">再次购买</van-button><van-button data-ui-action="pi-patient-shop-purchase-055" v-if="currentOrder.packageId" block plain type="primary" @click="go('shop-product/'+currentOrder.packageId)">返回服务包</van-button><van-button data-ui-action="pi-patient-shop-purchase-056" block plain @click="go('shop-orders')">查看全部订单</van-button></template><van-empty v-else description="暂未找到订单"><van-button data-ui-action="pi-patient-shop-purchase-057" @click="go('shop-orders')">查看订单列表</van-button></van-empty>
 </template>
 <van-popup data-ui-dialog-id="pd-patient-shop-purchase-001" v-model:show="specVisible" position="bottom" round closeable class="sp-popup" safe-area-inset-bottom><template v-if="product&&sku"><h2>{{specAction==='cart'?'加入购物车':'选择规格'}}</h2><div class="sp-item"><img :src="product.image" :alt="product.name"/><div><strong>{{product.name}}</strong><span class="sp-price">{{money(sku.price)}}</span></div></div><h3>规格</h3><van-radio-group data-ui-action="pi-patient-shop-purchase-058" data-ui-field-id="pf-patient-shop-purchase-028" data-field-source="skuIndex" v-model="skuIndex" class="sp-sku-list"><van-radio :data-ui-record-id="item.id" v-for="(item,index) in product.skus" :key="item.id" :name="index">{{item.name}}</van-radio></van-radio-group><van-cell title="数量"><template #value><van-stepper data-ui-action="pi-patient-shop-purchase-059" data-ui-field-id="pf-patient-shop-purchase-029" data-field-source="quantity" v-model="quantity" :min="1" :max="9" integer/></template></van-cell><van-button data-ui-action="pi-patient-shop-purchase-060" block type="primary" @click="confirmSpec">{{specAction==='cart'?'加入购物车':channel==='local'?'确认购买':'前往华溯商城'}}</van-button></template></van-popup>
 <van-popup data-ui-dialog-id="pd-patient-shop-purchase-002" v-if="page==='shop-pay'" v-model:show="paymentVisible" position="bottom" round closeable class="sp-popup sp-payment-confirm" safe-area-inset-bottom><van-icon name="shield-o"/><h2>确认支付</h2><p>{{methodLabels[state.paymentMethod]}} · {{paymentOrders.length}}个子订单</p><strong class="sp-pay-amount">{{payAmount}}</strong><van-button data-ui-action="pi-patient-shop-purchase-061" block type="primary" :loading="submitting" @click="pay">确认支付</van-button><van-button data-ui-action="pi-patient-shop-purchase-062" block plain @click="failPayment">暂不支付</van-button><button data-ui-action="pi-patient-shop-purchase-063" class="sp-text-button" @click="paymentVisible=false">返回选择支付方式</button></van-popup>
 </div>`
};
