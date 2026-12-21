import {ensureCommerce} from './pc-commerce-model.mjs?v=20261028c';
import {ensureStores,updateAppointment} from './pc-store-model.mjs?v=20261028c';
import {isMedicalEntitlement,isFreeEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {requiresHospital} from './external-hospital.mjs?v=20261028c';
import {customerCommerce} from './customer-commerce-view.mjs?v=20261028c';

// Uses existing PC business records. Cart choices are UI state, not health fields.
const rows=value=>Array.isArray(value)?value:[];
const clone=value=>structuredClone(value);
const round=value=>Math.round(Number(value)*100)/100;
const clean=value=>typeof value==='string'?value.trim():'';
const integer=value=>value!==''&&Number.isSafeInteger(Number(value))&&Number(value)>0;
function customer(db,id){const p=rows(db.patients).find(row=>row.id===id);if(!p)throw Error('请先登录本人账号');return p;}
function nextId(shop,prefix){return prefix+String(shop.sequence++).padStart(6,'0');}
const medical=value=>isMedicalEntitlement(value)||requiresHospital(value);
export const mobilePurchasable=product=>product&&!medical(product)&&['physical','virtual'].includes(product.kind)&&product.status==='上架';
export function resolveMobileCart(db,lines){
 const shop=ensureCommerce(db),merged=new Map();
 for(const line of rows(lines)){
  if(!integer(line.quantity))throw Error('请选择有效数量');
  const key=line.productId+'|'+line.skuId,old=merged.get(key);
  if(old)old.quantity+=Number(line.quantity);else merged.set(key,{...line,quantity:Number(line.quantity)});
 }
 return [...merged.values()].map(line=>{
  const product=shop.products.find(row=>row.id===line.productId),sku=rows(product?.skus).find(row=>row.id===line.skuId);
  if(!mobilePurchasable(product)||!sku||medical(sku))throw Error('商品已下架或无法在本平台购买');
  if(!Number.isFinite(Number(sku.price))||Number(sku.price)<0)throw Error('商品价格需要确认');
  if(product.kind==='physical'&&(!Number.isSafeInteger(sku.stock)||sku.stock<line.quantity))throw Error(product.name+'库存不足');
  return {...line,productName:product.name,skuName:sku.name,kind:product.kind,unitPrice:Number(sku.price),amount:round(sku.price*line.quantity),stock:sku.stock};
 });
}
export function suggestedMobileItems(db){
 const products=ensureCommerce(db).products.filter(mobilePurchasable);
 const preferred=['pcm-happiness','pcm-oil'];
 const ordered=[...preferred.map(id=>products.find(product=>product.id===id)).filter(Boolean),...products.filter(product=>!preferred.includes(product.id))];
 const result=[];
 for(const product of ordered){
  for(const sku of rows(product.skus)){
   const line={productId:product.id,skuId:sku.id,quantity:1};
   try{resolveMobileCart(db,[line]);result.push(line);break;}catch{/* Skip unavailable or medical SKU; never substitute a local medical item. */}
  }
  if(result.length===2)break;
 }
 return result;
}
export function createMobileOrder(db,customerId,lines,delivery={},date='2026-10-22'){
 const p=customer(db,customerId),shop=ensureCommerce(db),resolved=resolveMobileCart(db,lines);
 if(!resolved.length)throw Error('请先选择商品');
 const physical=resolved.some(item=>item.kind==='physical');
 if(physical&&(!clean(delivery.recipient)||!clean(delivery.phone)||!clean(delivery.address)))throw Error('请填写收货人、联系电话和收货地址');
 const id=nextId(shop,'PMO'),items=resolved.map((line,index)=>({id:id+'-item-'+(index+1),productId:line.productId,skuId:line.skuId,productName:line.productName,skuName:line.skuName,kind:line.kind,quantity:line.quantity,unitPrice:line.unitPrice,amount:line.amount}));
 const order={id,customerId:p.id,customerName:p.name||'',createdAt:date,paymentStatus:'已付款',totalAmount:round(items.reduce((sum,item)=>sum+item.amount,0)),items,deliveryMethod:physical?'快递发货':'服务使用',fulfillmentStatus:physical?'待发货':'待使用',delivery:physical?{recipient:clean(delivery.recipient),phone:clean(delivery.phone),address:clean(delivery.address),carrier:'',trackingNo:'',store:''}:{recipient:'',phone:'',address:'',carrier:'',trackingNo:'',store:''},source:'移动端原型'};
 for(const item of items){
  if(item.kind==='physical'){
   const sku=shop.products.find(product=>product.id===item.productId).skus.find(sku=>sku.id===item.skuId),before=sku.stock;
   sku.stock-=item.quantity;
   shop.inventoryMovements.unshift({id:nextId(shop,'PMS'),productId:item.productId,skuId:item.skuId,productName:item.productName,skuName:item.skuName,before,delta:-item.quantity,after:sku.stock,reason:'订单 '+id,operator:p.name||'客户',date,source:'移动端原型'});
  }
  shop.vouchers.push({id:nextId(shop,'PMV'),orderId:id,orderItemId:item.id,customerId:p.id,customerName:p.name||'',productId:item.productId,skuId:item.skuId,productName:item.productName,skuName:item.skuName,kind:item.kind,quantity:item.quantity,code:'86'+String(shop.sequence).padStart(8,'0'),status:item.kind==='virtual'?'待使用':'待履约',fulfillmentOptions:item.kind==='virtual'?['使用']:['发货'],source:'移动端原型'});
 }
 shop.orders.unshift(order);return clone(order);
}
export function ensureMobileCommerceExamples(db){
 const p=rows(db.patients).find(row=>row.id==='mobile-diabetes-preview');if(!p)return db;
 const shop=ensureCommerce(db);
 if(shop.orders.some(order=>order.customerId===p.id))return db;
 const products=shop.products.filter(product=>mobilePurchasable(product)&&product.kind==='virtual'&&product.skus?.length).slice(0,2);
 if(products.length)createMobileOrder(db,p.id,products.map((product,index)=>({productId:product.id,skuId:product.skus[0].id,quantity:index===0?2:1})),{},'2026-10-22');
 return db;
}
export function mobileOrders(db,customerId){
 const p=customer(db,customerId),view=customerCommerce(db,p.id),current=view.orders.map(order=>({...order,legacy:false}));
 // Old orders are kept as their own read-only history; names never join accounts or orders.
 const history=view.legacyOrders.map(order=>({id:order.id,customerId:p.id,customerName:p.name,createdAt:order.date||order.createdAt||'',paymentStatus:order.paid===true?'已付款':order.paid===false?'待付款':'',totalAmount:order.price??null,fulfillmentStatus:order.status||'',deliveryMethod:order.deliveryMethod||'',delivery:order.delivery||{},items:[{id:order.id,productId:order.productId||'',productName:order.name||order.productName||'',skuName:order.skuName||'',quantity:order.quantity??null,unitPrice:null,amount:order.price??null,kind:order.kind||''}],logistics:order.logistics||[],legacy:true,source:order.source}));
 return [...current,...history].sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
}
export function patientEntitlements(db,customerId,base='http://localhost:8788/patient.html'){
 const p=customer(db,customerId);
 const view=customerCommerce(db,p.id,{baseUrl:base});
 return [...view.entitlements,...view.externalServices].map(right=>{const url=new URL('patient.html',base);url.search='';url.hash='entitlement/'+right.reference;const medicalGrade=medical(right);return {...right,medicalGrade,qrUrl:medicalGrade?'':url.href};});
}
export function mobileAppointments(db,customerId){
 customer(db,customerId);const {appointments,legacyAppointments}=customerCommerce(db,customerId);
 return {appointments:appointments.sort((a,b)=>String(b.appointmentAt).localeCompare(String(a.appointmentAt))),legacyAppointments};
}
export function createMobileAppointment(db,customerId,draft,date='2026-10-22'){
 const p=customer(db,customerId),shop=ensureStores(db),right=patientEntitlements(db,p.id).find(row=>row.reference===draft.reference);
 if(!right||right.medicalGrade||isFreeEntitlement(right))throw Error('此服务请联系相应服务提供方预约');
 const store=shop.stores.find(row=>row.id===draft.storeId);if(!store)throw Error('请选择预约门店');
 const appointmentAt=clean(draft.appointmentAt).replace('T',' ').slice(0,16),day=appointmentAt.slice(0,10);
 if(!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(appointmentAt)||!Number.isFinite(Date.parse(appointmentAt.replace(' ','T')))||day<date)throw Error('请选择有效的预约日期和时间');
 if(right.validUntil&&day>right.validUntil.slice(0,10))throw Error('预约时间超出已有权益有效期');
 if(right.validFrom&&day<right.validFrom.slice(0,10))throw Error('预约时间早于已有权益有效期');
 if(!integer(draft.quantity)||right.remaining===null||Number(draft.quantity)>right.remaining)throw Error('请核对剩余权益和预约数量');
 const voucher=right.sourceKind==='voucher'?shop.vouchers.find(row=>row.id===right.sourceId):null;
 const reserved=shop.appointments.filter(row=>row.customerId===p.id&&['待到店','服务中'].includes(row.status)&&(row.entitlementReference===right.reference||(!row.entitlementReference&&voucher&&row.orderId===voucher.orderId&&row.orderItemId===voucher.orderItemId))).reduce((sum,row)=>sum+Number(row.quantity||0),0);
 if(Number(draft.quantity)+reserved>right.remaining)throw Error('已有预约占用了该项权益，请先查看预约记录');
 const record={id:nextId(shop,'PMA'),customerId:p.id,storeId:store.id,orderId:voucher?.orderId||'',...(voucher?{orderItemId:voucher.orderItemId}:{}),entitlementReference:right.reference,productName:right.name,appointmentAt,quantity:Number(draft.quantity),status:'待到店',arrivedAt:'',leftAt:'',remark:clean(draft.remark),source:'移动端原型'};
 shop.appointments.unshift(record);return clone(record);
}
export function cancelMobileAppointment(db,customerId,id){
 customer(db,customerId);const record=ensureStores(db).appointments.find(row=>row.id===id&&row.customerId===customerId);
 if(!record)throw Error('未找到本人的预约');if(record.status!=='待到店')throw Error('当前预约不能取消');
 return updateAppointment(db,{id,status:'已取消'});
}
export function createMobileAftersale(db,customerId,draft,date='2026-10-22'){
 const p=customer(db,customerId),shop=ensureCommerce(db),order=shop.orders.find(row=>row.id===draft.orderId&&row.customerId===p.id);
 if(!order||order.paymentStatus!=='已付款'||medical(order))throw Error('未找到可申请售后的本人订单');
 const item=rows(order.items).find(row=>row.id===draft.itemId&&row.kind==='physical'&&!medical({...row,name:row.productName}));
 if(!item)throw Error('请选择实物商品');
 const quantity=Number(draft.quantity),requestedAmount=Number(draft.requestedAmount),reason=clean(draft.reason);
 const same=order.items.filter(row=>row.kind==='physical'&&row.productName===item.productName),ordered=same.reduce((sum,row)=>sum+Number(row.quantity),0),maximum=same.reduce((sum,row)=>sum+Number(row.amount),0);
 const cases=rows(shop.aftersales).filter(row=>row.customerId===p.id&&row.orderId===order.id&&row.productName===item.productName),claimed=cases.reduce((sum,row)=>sum+Number(row.quantity||0),0),claimedAmount=cases.reduce((sum,row)=>sum+Number(row.requestedAmount||0),0);
 if(!integer(draft.quantity)||quantity>item.quantity||quantity+claimed>ordered)throw Error('申请数量超过可售后数量');
 if(!reason)throw Error('请填写申请原因');
 if(draft.requestedAmount===''||!Number.isFinite(requestedAmount)||requestedAmount<0||Math.abs(requestedAmount*100-Math.round(requestedAmount*100))>1e-7||requestedAmount>round(item.unitPrice*quantity)||requestedAmount+claimedAmount>round(maximum))throw Error('请核对申请退款金额');
 const record={id:nextId(shop,'PMAS'),orderId:order.id,customerId:p.id,customerName:p.name||'',productName:item.productName,quantity,reason,requestedAmount:round(requestedAmount),status:'待处理',createdAt:date,handlingResult:'',source:'移动端原型'};
 shop.aftersales.unshift(record);return clone(record);
}
