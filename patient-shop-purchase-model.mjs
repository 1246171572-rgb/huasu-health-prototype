// Browser-only purchase prototype. Never submits orders or payment requests.
import {getHealthBeans,getPurchaseChannel} from './patient-shop-order-routing.mjs?v=20261105-purchase4';

export const SHOP_PURCHASE_ROUTES=['shop-product','shop-checkout','shop-address','shop-pay','shop-external','shop-cart','shop-orders','shop-order','shop-result','shop-split'];
// Fixed composition for reviewing the interaction, not a confirmed package bill of materials.
export const PACKAGE_PURCHASE_PARTS=[
 {key:'local',productId:'excel-product-18',channel:'local'},
 {key:'mall',productId:'excel-product-20',channel:'mall'},
 {key:'hospital',productId:null,channel:'hospital',displayName:'生命养护'},
];
export const SHOP_EXTERNAL_LINKS={mall:'',hospital:''};
export const MOCK_BEAN_BALANCE=320;

export function validateRecipient(contact,delivery){
 if(!contact?.name?.trim())return '请填写联系人';
 if(!/^1[3-9]\d{9}$/.test(contact.phone?.trim()||''))return '请填写正确的11位手机号';
 if(delivery==='delivery'&&!contact.address?.trim())return '请填写收货地址';
 return '';
}
export function resolvePurchaseRow(row,catalogue){
 const product=catalogue.find(item=>item.id===row.id);
 const sku=product?.skus?.find(item=>item.name===row.spec);
 const quantity=Number(row.quantity);
 if(!product||!sku||!Number.isInteger(quantity)||quantity<1||quantity>9||!Number.isFinite(sku.price)||sku.price<0)return null;
 return {...row,quantity,product,sku,price:sku.price,healthBeans:getHealthBeans(product,sku),channel:getPurchaseChannel(product)};
}
export function createLocalChildren(rows,catalogue,{contact,delivery,pickupStore,packageId='',packageName='',now=Date.now(),sequence=0}){
 const error=validateRecipient(contact,delivery);
 if(error)throw new Error(error);
 const resolved=rows.map(row=>resolvePurchaseRow(row,catalogue));
 if(!resolved.length||resolved.some(row=>!row||row.product.medicalGrade||row.channel!=='local'))throw new Error('仅本商城非医疗商品可在这里下单');
 const batchId='HB'+now+'-'+sequence;
 let index=0;
 return resolved.flatMap(row=>Array.from({length:row.quantity},()=>{
  const item={id:row.product.id,name:row.product.name,image:row.product.image,price:row.price,healthBeans:row.healthBeans,spec:row.spec,quantity:1};
  const isPlanPackage=row.product.saleType==='package';
  const recommendationId=isPlanPackage?row.recommendationId:'';
  const orderDelivery=row.product.kind==='virtual'?'service':delivery;
  return {id:'HS'+now+'-'+sequence+'-'+(++index),batchId,status:'待支付',date:new Date(now).toLocaleString('zh-CN',{hour12:false}),total:row.price,healthBeansTotal:row.healthBeans,delivery:orderDelivery,pickupStore,contact:{name:contact.name.trim(),phone:contact.phone.trim(),address:orderDelivery==='service'?'':contact.address.trim()},items:[item],packageId:isPlanPackage?row.product.id:packageId,packageName:isPlanPackage?row.product.name:packageName,...(recommendationId?{recommendationId}:{}),paymentKind:'cash',paymentMethod:'',isUiSample:true};
 }));
}
export function completeMockPayment(orders,ids,method,balance,now=Date.now()){
 if(!['wechat','alipay','beans'].includes(method))throw new Error('请选择支付方式');
 const selected=ids.map(id=>orders.find(order=>order.id===id));
 if(!selected.length||new Set(ids).size!==ids.length||selected.some(order=>!order?.isUiSample||order.status!=='待支付'))throw new Error('订单状态已变化，请返回订单列表查看');
 if(selected.some(order=>order.items.some(item=>getPurchaseChannel(item)!=='local'||item.medicalGrade)))throw new Error('外部商品不能在本商城支付');
 const beans=selected.reduce((sum,order)=>sum+Number(order.healthBeansTotal),0);
 if(method==='beans'&&(!Number.isFinite(beans)||beans<=0||balance<beans))throw new Error('健康豆不足，请选择其他支付方式');
 selected.forEach(order=>{
  order.status=order.delivery==='service'?'已付款':order.delivery==='pickup'?'待自提':'待发货';
  order.paymentKind=method==='beans'?'beans':'cash';order.paymentMethod=method;
  order.paidAt=new Date(now).toLocaleString('zh-CN',{hour12:false});
 });
 return method==='beans'?balance-beans:balance;
}
