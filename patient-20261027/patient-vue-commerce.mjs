import {ensureCommerce} from './pc-commerce-model.mjs?v=20261028c';
import {ensureStores} from './pc-store-model.mjs?v=20261028c';
import {qrCodeSvg} from './qr-code.mjs?v=20261028c';
import {EXTERNAL_HOSPITAL_PACKAGES} from './patient-showcase-data.mjs?v=20261028c';
import {mobilePurchasable,resolveMobileCart,suggestedMobileItems,createMobileOrder,mobileOrders,mobileAppointments,patientEntitlements,createMobileAppointment,cancelMobileAppointment,createMobileAftersale} from './patient-vue-commerce-model.mjs?v=20261028c';

const carts=new Map();
const money=value=>value===null||value===undefined?'—':Number(value).toFixed(2);
const display=value=>value===null||value===undefined||value===''?'—':value;
const localDate=value=>value?String(value).replace('T',' '):'—';

export function createCommerceView(Vue){
 const {ref,computed,inject,watch}=Vue;
 return {
  name:'PatientCommerceView',props:{route:{type:String,required:true}},
  setup(props){
   const ctx=inject('patientContext'),p=ctx.patient;
   const shop=computed(()=>ensureStores(ctx.db.value));
   const products=computed(()=>shop.value.products.filter(mobilePurchasable));
   const search=ref(''),category=ref('all'),cartRevision=ref(0),orderFilter=ref('all');
   const cart=computed(()=>{cartRevision.value;return carts.get(p.value?.id)||[];});
   const visibleProducts=computed(()=>products.value.filter(product=>(category.value==='all'||product.kind===category.value)&&(!search.value||[product.name,...product.skus.map(sku=>sku.name)].join(' ').includes(search.value))));
   const externalProducts=computed(()=>category.value!=='physical'?EXTERNAL_HOSPITAL_PACKAGES.filter(product=>!search.value||product.name.includes(search.value)):[]);
   const selectedProduct=computed(()=>products.value.find(product=>product.id===props.route.split('/')[1])||(props.route==='product-detail'?products.value[0]:null));
   const skuId=ref(''),quantity=ref(1);
   const selectedSku=computed(()=>selectedProduct.value?.skus.find(sku=>sku.id===skuId.value)||selectedProduct.value?.skus[0]);
   watch(selectedProduct,product=>{skuId.value=product?.skus[0]?.id||'';quantity.value=1;},{immediate:true});
   const cartRows=computed(()=>cart.value.map(line=>{const product=shop.value.products.find(product=>product.id===line.productId),sku=product?.skus?.find(sku=>sku.id===line.skuId);return {...line,key:line.productId+'|'+line.skuId,product,sku,available:mobilePurchasable(product)&&!!sku&&(!Number.isInteger(sku.stock)||line.quantity<=sku.stock)};}));
   const cartCount=computed(()=>cart.value.reduce((sum,line)=>sum+Number(line.quantity||0),0));
   const cartTotal=computed(()=>cartRows.value.reduce((sum,row)=>sum+Number(row.sku?.price||0)*row.quantity,0));
   const hasPhysical=computed(()=>cartRows.value.some(row=>row.product?.kind==='physical'));
   const delivery=ref({recipient:'',phone:'',address:''});
   watch(()=>props.route,route=>{if(route==='checkout')delivery.value={recipient:p.value?.name||'',phone:p.value?.phone||'',address:''};},{immediate:true});
   const orders=computed(()=>p.value?mobileOrders(ctx.db.value,p.value.id):[]);
   const visibleOrders=computed(()=>orders.value.filter(order=>orderFilter.value==='all'||order.paymentStatus===orderFilter.value));
   const activeOrder=computed(()=>orders.value.find(order=>order.id===props.route.split('/')[1]));
   const orderVouchers=computed(()=>activeOrder.value&&!activeOrder.value.legacy?shop.value.vouchers.filter(voucher=>voucher.customerId===p.value?.id&&voucher.orderId===activeOrder.value.id&&voucher.kind==='physical'):[]);
   const rights=computed(()=>p.value?patientEntitlements(ctx.db.value,p.value.id,location.href):[]);
   const viewedRight=computed(()=>rights.value.find(right=>right.reference===props.route.split('/')[1]));
   const qrReference=ref(''),qrVisible=ref(false);
   const qrRight=computed(()=>rights.value.find(right=>right.reference===qrReference.value&&!right.medicalGrade)||null);
   watch(qrRight,right=>{if(!right)qrVisible.value=false;});
   const qrSvg=computed(()=>qrRight.value&&!qrRight.value.medicalGrade?qrCodeSvg(qrRight.value.qrUrl,{size:232,label:qrRight.value.name+'权益二维码'}):'');
   const bookingRight=computed(()=>rights.value.find(right=>right.reference===props.route.split('/')[1]));
   const appointmentView=computed(()=>p.value?mobileAppointments(ctx.db.value,p.value.id):{appointments:[],legacyAppointments:[]});
   const appointments=computed(()=>appointmentView.value.appointments);
   const oldBookings=computed(()=>appointmentView.value.legacyAppointments);
   const booking=ref({storeId:'',date:'',time:'10:00',quantity:1,remark:''});
   const picker=ref(''),storeColumns=computed(()=>shop.value.stores.map(store=>({text:store.name,value:store.id})));
   const dateParts=ref(ctx.date.split('-')),timeParts=ref(['10','00']),storeParts=ref([]);
   const minDate=new Date(ctx.date+'T00:00:00'),maxDate=new Date(Number(ctx.date.slice(0,4))+2,11,31);
   watch(()=>props.route,route=>{if(route.startsWith('booking/')){booking.value={storeId:'',date:ctx.date,time:'10:00',quantity:1,remark:''};dateParts.value=ctx.date.split('-');timeParts.value=['10','00'];storeParts.value=[];}},{immediate:true});
   const storeName=id=>shop.value.stores.find(store=>store.id===id)?.name||'—';
   const bookingExpired=right=>!!right?.validUntil&&right.validUntil.slice(0,10)<ctx.date;
   const bookingAllowed=right=>!right.medicalGrade&&right.remaining!==null&&right.remaining>0&&!bookingExpired(right);
   const appointmentOptions=computed(()=>rights.value.filter(bookingAllowed));
   const aftersales=computed(()=>p.value?(shop.value.aftersales||[]).filter(row=>row.customerId===p.value.id):[]);
   const physicalItems=computed(()=>activeOrder.value&&!activeOrder.value.legacy?activeOrder.value.items.filter(item=>item.kind==='physical'):[]);
   const aftersale=ref({itemId:'',quantity:1,reason:'',requestedAmount:''}),aftersaleDone=ref(false);
   const aftersaleItem=computed(()=>physicalItems.value.find(item=>item.id===aftersale.value.itemId));
   watch(()=>props.route,()=>{aftersale.value={itemId:physicalItems.value[0]?.id||'',quantity:1,reason:'',requestedAmount:physicalItems.value[0]?money(physicalItems.value[0].unitPrice):''};aftersaleDone.value=false;},{immediate:true});
   watch(()=>[aftersale.value.itemId,aftersale.value.quantity],()=>{if(aftersaleItem.value)aftersale.value.requestedAmount=money(aftersaleItem.value.unitPrice*aftersale.value.quantity);});
   const paymentDialog=ref(false),cancelTarget=ref(null),cancelDialog=ref(false),busy=ref(false);
   function attempt(fn){try{return fn();}catch(error){ctx.toast(error.message||'请稍后再试');return null;}}
   function setCart(lines){if(!p.value)return;carts.set(p.value.id,lines);cartRevision.value++;}
   function helpSelect(){if(!ctx.requireLogin())return;ctx.askAbout('support');}

   function addToCart(buyNow=false){
    if(!ctx.requireLogin())return;
    attempt(()=>{const product=selectedProduct.value,sku=selectedSku.value;if(!product||!sku)throw Error('未找到商品');
     const current=cart.value.map(row=>({...row})),line=current.find(row=>row.productId===product.id&&row.skuId===sku.id);
     if(line)line.quantity+=Number(quantity.value);else current.push({productId:product.id,skuId:sku.id,quantity:Number(quantity.value)});
     resolveMobileCart(ctx.db.value,current);setCart(current);
     if(buyNow)ctx.go('cart');else ctx.toast('已加入选购清单');
    });
   }
   function changeQuantity(row,value){setCart(cart.value.map(line=>line.productId===row.productId&&line.skuId===row.skuId?{...line,quantity:Number(value)}:line));}
   function remove(row){setCart(cart.value.filter(line=>line.productId!==row.productId||line.skuId!==row.skuId));}
   function checkout(){if(!ctx.requireLogin())return;attempt(()=>{resolveMobileCart(ctx.db.value,cart.value);if(!cart.value.length)throw Error('请先选择商品');ctx.go('checkout');});}
   function confirmPayment(){
    if(!ctx.requireLogin())return;
    attempt(()=>{resolveMobileCart(ctx.db.value,cart.value);if(hasPhysical.value&&Object.values(delivery.value).some(value=>!String(value).trim()))throw Error('请填写完整收货信息');paymentDialog.value=true;});
   }
   function pay(){
    if(busy.value||!ctx.requireLogin())return;busy.value=true;
    try{const order=ctx.update((db,customer)=>createMobileOrder(db,customer.id,cart.value,delivery.value,ctx.date));setCart([]);paymentDialog.value=false;ctx.toast('模拟付款成功');ctx.go('order-detail/'+order.id);}catch(error){ctx.toast(error.message);}finally{busy.value=false;}
   }
   function showQr(right){if(right.medicalGrade){ctx.hospital('entitlement',right);return;}qrReference.value=right.reference;qrVisible.value=true;}
   function bookRight(right){if(!ctx.requireLogin())return;if(right.medicalGrade){ctx.hospital('entitlement',right);return;}if(!bookingAllowed(right)){ctx.toast(bookingExpired(right)?'该权益已到期，可查看历史记录':'请联系健管师核对可用权益');return;}ctx.go('booking/'+right.reference);}
   function pickerConfirm(event){const values=event.selectedValues;if(picker.value==='store'){booking.value.storeId=values[0]||'';storeParts.value=values;}if(picker.value==='date'){booking.value.date=values.join('-');dateParts.value=values;}if(picker.value==='time'){booking.value.time=values.join(':');timeParts.value=values;}picker.value='';}
   function submitBooking(){if(!ctx.requireLogin())return;attempt(()=>{const right=bookingRight.value;if(!right)throw Error('未找到本人的权益');ctx.update((db,customer)=>createMobileAppointment(db,customer.id,{reference:right.reference,storeId:booking.value.storeId,appointmentAt:booking.value.date+' '+booking.value.time,quantity:booking.value.quantity,remark:booking.value.remark},ctx.date));ctx.toast('预约已提交');ctx.go('appointments');});}
   function askCancel(row){cancelTarget.value=row;cancelDialog.value=true;}
   function cancelBooking(){if(!ctx.requireLogin())return;attempt(()=>ctx.update((db,customer)=>cancelMobileAppointment(db,customer.id,cancelTarget.value.id)));cancelDialog.value=false;}
   function submitAftersale(){if(!ctx.requireLogin())return;attempt(()=>{ctx.update((db,customer)=>createMobileAftersale(db,customer.id,{orderId:activeOrder.value.id,...aftersale.value},ctx.date));aftersaleDone.value=true;ctx.toast('售后申请已提交');});}
   function externalProduct(product){ctx.hospital('purchase',product);}
   const icon=product=>product?.kind==='physical'?'goods-collect-o':product?.medicalGrade?'hospital-o':/幸福/.test(product?.name||'')?'smile-o':'friends-o';
   return {ctx,p,shop,products,search,category,visibleProducts,selectedProduct,selectedSku,skuId,quantity,cartRows,cartCount,cartTotal,hasPhysical,delivery,orders,visibleOrders,orderFilter,activeOrder,orderVouchers,rights,viewedRight,qrRight,qrVisible,qrSvg,bookingRight,appointments,oldBookings,booking,picker,storeColumns,dateParts,timeParts,storeParts,minDate,maxDate,storeName,bookingAllowed,bookingExpired,appointmentOptions,aftersales,physicalItems,aftersale,aftersaleItem,aftersaleDone,paymentDialog,cancelDialog,busy,money,display,localDate,addToCart,helpSelect,changeQuantity,remove,checkout,confirmPayment,pay,showQr,bookRight,pickerConfirm,submitBooking,askCancel,cancelBooking,submitAftersale,externalProduct,externalProducts,icon};
  },
  template:`
  <div class="pv-commerce">
   <template v-if="route==='services'">
    <div class="pvc-heading"><h1 class="pv-page-title">商城</h1><van-button icon="shopping-cart-o" plain type="primary" @click="ctx.go('cart')">清单{{cartCount?' · '+cartCount:''}}</van-button></div>
    <van-search v-model="search" placeholder="搜索商品或服务" shape="round" aria-label="搜索商品或服务" />
    <van-button class="pvc-ai-select" block plain type="primary" icon="chat-o" @click="helpSelect">先和管家聊聊需要</van-button>
    <van-tabs v-model:active="category" shrink>
     <van-tab title="全部" name="all"/><van-tab title="服务" name="virtual"/><van-tab title="商品" name="physical"/>
    </van-tabs>
    <div class="pvc-product-list">
     <van-card v-for="product in visibleProducts" :key="product.id" class="pv-card" :title="product.name" :price="money(product.skus[0]?.price)" :desc="product.skus.map(sku=>sku.name).join(' / ')" @click="ctx.go('product-detail/'+product.id)">
      <template #thumb><div class="pvc-art" :class="product.kind"><van-icon :name="icon(product)" size="42"/></div></template>
      <template #tags><van-tag v-if="product.kind==='virtual'" plain type="primary">非医疗级</van-tag><van-tag v-else plain>实物商品</van-tag></template>
      <template #footer><van-button size="small" round type="primary" @click.stop="ctx.go('product-detail/'+product.id)">选规格</van-button></template>
     </van-card>
    </div>
    <van-empty v-if="!visibleProducts.length&&!externalProducts.length" description="暂无匹配的商品"/>
    <div v-if="externalProducts.length" class="pvc-product-list">
     <van-card v-for="product in externalProducts" :key="product.id" class="pv-card pvc-external" :title="product.name" desc="由互联网医院提供" @click="externalProduct(product)">
      <template #thumb><div class="pvc-art external"><van-icon name="hospital-o" size="42"/></div></template>
      <template #tags><van-tag plain type="warning">医疗级</van-tag></template>
      <template #footer><van-button size="small" plain @click.stop="externalProduct(product)">前往院方</van-button></template>
     </van-card>
    </div>
   </template>

   <template v-else-if="route.startsWith('product-detail')">
    <template v-if="selectedProduct">
     <div class="pv-card pvc-product-detail"><div class="pvc-art hero" :class="selectedProduct.kind"><van-icon :name="icon(selectedProduct)" size="68"/></div><van-tag plain :type="selectedProduct.kind==='virtual'?'primary':'default'">{{selectedProduct.kind==='virtual'?'非医疗级':'实物商品'}}</van-tag><h1 class="pv-page-title">{{selectedProduct.name}}</h1><p class="pvc-price">¥{{money(selectedSku?.price)}}</p><p v-if="selectedProduct.description" class="pv-muted">{{selectedProduct.description}}</p></div>
     <section class="pv-card"><h2 class="pv-section-title">先了解清楚</h2><p class="pv-muted">服务内容或使用方式有疑问，先请健康管家说明。</p><div class="pv-actions"><van-button block plain type="primary" @click="ctx.go('help')">联系健康管家了解</van-button><van-button v-if="selectedProduct.kind==='virtual'" block plain @click="ctx.go('membership')">查看我已有的服务</van-button></div></section><section class="pv-card"><h2 class="pv-section-title">选择规格</h2><van-radio-group v-model="skuId"><van-cell-group><van-cell v-for="sku in selectedProduct.skus" :key="sku.id" :title="sku.name" :label="'¥'+money(sku.price)" clickable @click="skuId=sku.id"><template #right-icon><van-radio :name="sku.id"/></template></van-cell></van-cell-group></van-radio-group><van-cell title="购买数量"><template #right-icon><van-stepper v-model="quantity" :min="1" :max="selectedProduct.kind==='physical'?Math.max(1,selectedSku?.stock||0):99" button-size="44" input-width="44"/></template></van-cell><van-cell v-if="selectedProduct.kind==='physical'" title="可购数量" :value="selectedSku?.stock+' 件'"/></section>
     <div class="pv-actions"><van-button block plain type="primary" :disabled="selectedProduct.kind==='physical'&&selectedSku?.stock===0" @click="addToCart(false)">加入清单</van-button><van-button block type="primary" :disabled="selectedProduct.kind==='physical'&&selectedSku?.stock===0" @click="addToCart(true)">去下单</van-button></div>
    </template><van-empty v-else description="商品已下架或不存在"/>
   </template>

   <template v-else-if="route==='cart'||route==='checkout'">
    <h1 class="pv-page-title">{{route==='cart'?'选购清单':'确认订单'}}</h1>
    <van-empty v-if="!p" description="登录后查看本人的选购清单"><van-button type="primary" @click="ctx.requireLogin()">登录</van-button></van-empty>
    <template v-else-if="cartRows.length">
     <van-cell-group v-if="route==='checkout'&&hasPhysical" inset class="pv-card"><van-field v-model="delivery.recipient" label="收货人" placeholder="请输入收货人" required/><van-field v-model="delivery.phone" label="联系电话" type="tel" placeholder="请输入联系电话" required/><van-field v-model="delivery.address" label="收货地址" type="textarea" rows="2" placeholder="请输入详细收货地址" required/><van-cell title="交付方式" value="快递发货"/></van-cell-group>
     <section v-for="row in cartRows" :key="row.key" class="pv-card pvc-cart-item"><div class="pvc-item-heading"><h2 class="pv-section-title">{{row.product?.name||'商品已下架'}}</h2><van-button v-if="route==='cart'" plain size="small" @click="remove(row)" :aria-label="'移除'+row.product?.name">移除</van-button></div><p class="pv-muted">{{row.sku?.name||'规格不可用'}}</p><div class="pvc-price-row"><strong>¥{{money(row.sku?.price)}}</strong><van-stepper v-if="route==='cart'" :model-value="row.quantity" @update:model-value="value=>changeQuantity(row,value)" :min="1" :max="row.product?.kind==='physical'?Math.max(1,row.sku?.stock||0):99" button-size="44" input-width="44"/><span v-else>× {{row.quantity}}</span></div><p v-if="!row.available" class="pvc-error">商品状态或库存已变化，请重新选择</p></section>
     <div class="pv-card pvc-total"><span>合计</span><strong>¥{{money(cartTotal)}}</strong></div>
     <van-button block round type="primary" @click="route==='cart'?checkout():confirmPayment()">{{route==='cart'?'确认下单':'模拟支付 ¥'+money(cartTotal)}}</van-button>
     <van-button v-if="route==='cart'" block plain class="pvc-secondary-action" @click="ctx.go('services')">继续选购</van-button>
    </template><van-empty v-else description="清单里还没有商品"><van-button type="primary" @click="ctx.go('services')">去商城看看</van-button></van-empty>
   </template>

   <template v-else-if="route==='orders'">
    <h1 class="pv-page-title">我的订单</h1><van-tabs v-model:active="orderFilter"><van-tab title="全部" name="all"/><van-tab title="已付款" name="已付款"/><van-tab title="待付款" name="待付款"/></van-tabs>
    <van-empty v-if="!p" description="请登录后查看本人订单"><van-button type="primary" @click="ctx.requireLogin()">登录</van-button></van-empty>
    <template v-else><section v-for="order in visibleOrders" :key="order.id" class="pv-card pvc-order"><div class="pvc-item-heading"><span class="pv-muted">{{order.createdAt}}</span><van-tag plain type="primary">{{order.fulfillmentStatus||order.paymentStatus||'—'}}</van-tag></div><div v-for="item in order.items" :key="item.id" class="pvc-order-line"><strong>{{item.productName}}</strong><span>× {{display(item.quantity)}}</span><small v-if="item.skuName" class="pv-muted">{{item.skuName}}</small></div><div class="pvc-total"><span>{{order.paymentStatus||'—'}}</span><strong>¥{{money(order.totalAmount)}}</strong></div><div class="pvc-order-actions"><van-button size="small" plain @click="ctx.go('order-detail/'+order.id)">订单详情</van-button></div></section><van-empty v-if="!visibleOrders.length" description="暂无订单"/></template>
   </template>

   <template v-else-if="route.startsWith('order-detail/')">
    <template v-if="activeOrder"><div class="pv-card pvc-status"><van-icon name="orders-o" size="32"/><h1 class="pv-page-title">{{activeOrder.fulfillmentStatus||activeOrder.paymentStatus||'订单详情'}}</h1><span class="pv-muted">{{activeOrder.createdAt}}</span></div><section class="pv-card"><h2 class="pv-section-title">购买商品</h2><div v-for="item in activeOrder.items" :key="item.id" class="pvc-order-line"><strong>{{item.productName}}</strong><span>× {{display(item.quantity)}}</span><small class="pv-muted">{{item.skuName||'—'}}</small><b>¥{{money(item.amount)}}</b></div><van-cell title="订单金额" :value="'¥'+money(activeOrder.totalAmount)"/><van-cell title="支付状态" :value="display(activeOrder.paymentStatus)"/><van-cell title="订单号" :value="activeOrder.id" class="pvc-wrap"/></section><van-cell-group v-if="activeOrder.deliveryMethod||activeOrder.delivery?.address||activeOrder.logistics?.length" inset class="pv-card"><van-cell title="交付方式" :value="display(activeOrder.deliveryMethod)"/><van-cell v-if="activeOrder.delivery?.recipient" title="收货人" :value="activeOrder.delivery.recipient"/><van-cell v-if="activeOrder.delivery?.phone" title="联系电话" :value="activeOrder.delivery.phone"/><van-cell v-if="activeOrder.delivery?.address" title="收货地址" :value="activeOrder.delivery.address" class="pvc-wrap"/><van-cell v-if="activeOrder.delivery?.store" title="自提门店" :value="activeOrder.delivery.store"/><van-cell v-if="activeOrder.delivery?.carrier" title="物流公司" :value="activeOrder.delivery.carrier"/><van-cell v-if="activeOrder.delivery?.trackingNo" title="物流单号" :value="activeOrder.delivery.trackingNo"/><van-cell v-for="(entry,index) in activeOrder.logistics" :key="index" :title="entry[1]" :label="entry[0]"/></van-cell-group><section v-if="orderVouchers.length" class="pv-card"><h2 class="pv-section-title">商品权益券</h2><van-cell v-for="voucher in orderVouchers" :key="voucher.id" :title="voucher.productName" :value="voucher.code" :label="'数量 '+voucher.quantity+' · '+voucher.status" class="pvc-wrap"/></section><div class="pv-actions"><van-button v-if="activeOrder.items.some(item=>item.kind==='virtual')" block type="primary" @click="ctx.go('membership')">查看服务权益</van-button><van-button v-if="physicalItems.length&&activeOrder.paymentStatus==='已付款'" block plain type="primary" @click="ctx.go('aftersale/'+activeOrder.id)">申请售后</van-button></div></template><van-empty v-else description="未找到本人的订单"/>
   </template>

   <template v-else-if="route==='membership'">
    <div class="pvc-heading"><h1 class="pv-page-title">我的服务权益</h1><van-button plain size="small" @click="ctx.go('appointments')">预约记录</van-button></div>
    <van-empty v-if="!p" description="登录后查看本人权益"><van-button type="primary" @click="ctx.requireLogin()">登录</van-button></van-empty>
    <template v-else><section v-for="right in rights" :key="right.reference" class="pv-card pvc-right"><div class="pvc-item-heading"><h2 class="pv-section-title">{{right.name}}</h2><van-tag plain :type="right.medicalGrade?'warning':'primary'">{{right.medicalGrade?'医疗级':'非医疗级'}}</van-tag></div><div class="pv-counts"><div><span>总次数</span><strong>{{display(right.total)}}</strong></div><div><span>已使用</span><strong>{{display(right.used)}}</strong></div><div><span>剩余</span><strong>{{display(right.remaining)}}</strong></div></div><p class="pv-muted">有效期：{{display(right.validFrom)}} 至 {{display(right.validUntil)}}<span v-if="bookingExpired(right)"> · 已到期</span></p><p v-if="right.provider" class="pv-muted">{{right.provider}}</p><div class="pv-actions"><van-button plain type="primary" @click="showQr(right)">{{right.medicalGrade?'院方权益码':'权益二维码'}}</van-button><van-button v-if="right.medicalGrade||bookingAllowed(right)" type="primary" @click="bookRight(right)">{{right.medicalGrade?'前往院方':'预约服务'}}</van-button></div></section><van-empty v-if="!rights.length" description="暂无收费服务权益"/><van-cell-group v-if="p.freeServices?.length" inset class="pv-card"><van-cell title="免费健康管理服务"/><van-cell v-for="service in p.freeServices" :key="service.name" :title="service.name" value="免费" is-link @click="ctx.go(service.route)"/></van-cell-group></template>
   </template>

   <template v-else-if="route.startsWith('entitlement/')">
    <section v-if="viewedRight" class="pv-card pvc-right"><h1 class="pv-page-title">{{viewedRight.name}}</h1><van-tag plain :type="viewedRight.medicalGrade?'warning':'primary'">{{viewedRight.medicalGrade?'医疗级':'非医疗级'}}</van-tag><div class="pv-counts"><div><span>总次数</span><strong>{{display(viewedRight.total)}}</strong></div><div><span>已使用</span><strong>{{display(viewedRight.used)}}</strong></div><div><span>剩余</span><strong>{{display(viewedRight.remaining)}}</strong></div></div><van-cell title="有效期开始" :value="display(viewedRight.validFrom)"/><van-cell title="有效期结束" :value="display(viewedRight.validUntil)"/><van-cell v-if="viewedRight.provider" title="提供方" :value="viewedRight.provider"/><p class="pv-muted">{{viewedRight.medicalGrade?'医疗级权益由院方查看和使用':'查看权益不扣次'}}</p><van-button block type="primary" @click="showQr(viewedRight)">{{viewedRight.medicalGrade?'院方权益码':'出示权益二维码'}}</van-button></section><van-empty v-else description="请登录本人账号后查看该权益"><van-button v-if="!p" type="primary" @click="ctx.requireLogin()">登录</van-button></van-empty>
   </template>

   <template v-else-if="route==='appointments'||route==='service-progress'">
    <h1 class="pv-page-title">预约记录</h1><van-empty v-if="!p" description="请登录后查看本人预约"><van-button type="primary" @click="ctx.requireLogin()">登录</van-button></van-empty>
    <template v-else><section v-for="row in appointments" :key="row.id" class="pv-card pvc-appointment"><div class="pvc-item-heading"><h2 class="pv-section-title">{{row.productName}}</h2><van-tag plain type="primary">{{row.status}}</van-tag></div><van-cell title="预约门店" :value="storeName(row.storeId)"/><van-cell title="预约时间" :value="localDate(row.appointmentAt)"/><van-cell title="预约数量" :value="row.quantity+' 次'"/><van-cell v-if="row.arrivedAt" title="到店时间" :value="localDate(row.arrivedAt)"/><van-cell v-if="row.leftAt" title="离店时间" :value="localDate(row.leftAt)"/><p v-if="row.remark" class="pv-muted">{{row.remark}}</p><van-button v-if="row.status==='待到店'" block plain @click="askCancel(row)">取消预约</van-button></section><section v-for="row in oldBookings" :key="'old-'+row.id" class="pv-card pvc-appointment"><div class="pvc-item-heading"><h2 class="pv-section-title">{{row.name}}</h2><span class="pv-muted">历史记录</span></div><van-cell title="原预约时间" :value="row.appointment||row.date||'—'"/><van-cell title="原服务地点" :value="row.location||'—'"/><van-cell title="原记录状态" :value="row.status||'—'"/></section><van-empty v-if="!appointments.length&&!oldBookings.length" description="暂无预约记录"/><van-button block type="primary" @click="ctx.go('membership')">选择服务预约</van-button></template>
   </template>

   <template v-else-if="route.startsWith('booking/')">
    <h1 class="pv-page-title">预约服务</h1><p class="pv-upload-note">选择已有权益的门店和时间，提交预约后再按约到店。</p><template v-if="bookingRight&&bookingAllowed(bookingRight)"><section class="pv-card"><h2 class="pv-section-title">{{bookingRight.name}}</h2><p class="pv-muted">剩余 {{display(bookingRight.remaining)}} 次</p></section><van-cell-group inset class="pv-card"><van-field :model-value="booking.storeId?storeName(booking.storeId):''" readonly is-link label="预约门店" placeholder="请选择门店" required @click="picker='store'"/><van-field :model-value="booking.date" readonly is-link label="预约日期" required @click="picker='date'"/><van-field :model-value="booking.time" readonly is-link label="预约时间" required @click="picker='time'"/><van-cell title="预约数量"><template #right-icon><van-stepper v-model="booking.quantity" :max="bookingRight.remaining" :min="1" button-size="44" input-width="44"/></template></van-cell><van-field v-model="booking.remark" label="预约备注" type="textarea" placeholder="选填" rows="2"/></van-cell-group><van-button block round type="primary" @click="submitBooking">提交预约</van-button></template><van-empty v-else description="该权益暂不可在此预约"><van-button type="primary" @click="ctx.go('membership')">查看服务权益</van-button></van-empty>
   </template>

   <template v-else-if="route==='aftersales'">
    <h1 class="pv-page-title">我的售后</h1><section v-for="row in aftersales" :key="row.id" class="pv-card"><div class="pvc-item-heading"><h2 class="pv-section-title">{{row.productName}}</h2><van-tag plain type="primary">{{row.status}}</van-tag></div><van-cell title="申请数量" :value="String(row.quantity)"/><van-cell title="申请退款金额" :value="'¥'+money(row.requestedAmount)"/><van-cell title="申请原因" :value="row.reason" class="pvc-wrap"/><van-cell title="申请时间" :value="row.createdAt"/><van-cell v-if="row.handlingResult" title="处理记录" :value="row.handlingResult" class="pvc-wrap"/><van-button block plain @click="ctx.go('order-detail/'+row.orderId)">查看订单</van-button></section><van-empty v-if="!aftersales.length" description="暂无售后申请"/>
   </template>

   <template v-else-if="route.startsWith('aftersale/')">
    <h1 class="pv-page-title">申请售后</h1><p class="pv-upload-note">提交后由工作人员处理，可在售后记录查看进展。</p><van-empty v-if="aftersaleDone" image="search" description="售后申请已提交"><van-button type="primary" @click="ctx.go('aftersales')">查看售后进度</van-button></van-empty><template v-else-if="activeOrder&&physicalItems.length&&activeOrder.paymentStatus==='已付款'"><section class="pv-card"><h2 class="pv-section-title">选择商品</h2><van-radio-group v-model="aftersale.itemId"><van-cell v-for="item in physicalItems" :key="item.id" :title="item.productName" :label="item.skuName" clickable @click="aftersale.itemId=item.id"><template #right-icon><van-radio :name="item.id"/></template></van-cell></van-radio-group></section><van-cell-group inset class="pv-card"><van-cell title="售后数量"><template #right-icon><van-stepper v-model="aftersale.quantity" :min="1" :max="aftersaleItem?.quantity||1" button-size="44" input-width="44"/></template></van-cell><van-field v-model="aftersale.requestedAmount" label="申请退款金额" type="number" required><template #extra>元</template></van-field><van-field v-model="aftersale.reason" label="申请原因" type="textarea" rows="3" placeholder="请描述需要售后的情况" required/></van-cell-group><van-button block round type="primary" @click="submitAftersale">提交申请</van-button></template><van-empty v-else description="此订单暂不可在此申请售后"/>
   </template>

   <van-popup v-model:show="qrVisible" round closeable class="pvc-qr-popup"><h2 class="pv-section-title">{{qrRight?.name}}</h2><div v-html="qrSvg" class="pvc-qr-image"></div><div v-if="qrRight" class="pv-counts"><div><span>总次数</span><strong>{{display(qrRight.total)}}</strong></div><div><span>已使用</span><strong>{{display(qrRight.used)}}</strong></div><div><span>剩余</span><strong>{{display(qrRight.remaining)}}</strong></div></div><p class="pv-muted">查看权益不扣次</p><van-button block plain type="primary" @click="qrVisible=false;ctx.go('entitlement/'+qrRight.reference)">查看权益详情</van-button></van-popup>
   <van-popup :show="!!picker" position="bottom" round safe-area-inset-bottom @update:show="value=>{if(!value)picker=''}"><van-picker v-if="picker==='store'" v-model="storeParts" title="预约门店" :columns="storeColumns" @confirm="pickerConfirm" @cancel="picker=''"/><van-date-picker v-if="picker==='date'" v-model="dateParts" title="预约日期" :min-date="minDate" :max-date="maxDate" @confirm="pickerConfirm" @cancel="picker=''"/><van-time-picker v-if="picker==='time'" v-model="timeParts" title="预约时间" @confirm="pickerConfirm" @cancel="picker=''"/></van-popup>
   <van-dialog v-model:show="paymentDialog" title="确认支付" :message="'合计 ¥'+money(cartTotal)" show-cancel-button confirm-button-text="确认支付" @confirm="pay"/>
   <van-dialog v-model:show="cancelDialog" title="取消本次预约？" message="权益不会因取消预约扣次。" show-cancel-button confirm-button-text="取消预约" @confirm="cancelBooking"/>
  </div>`
 };
}
