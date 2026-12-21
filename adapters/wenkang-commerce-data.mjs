import {readPatientShopState} from '../patient-shop-purchase.mjs';
import {packagesFor,usedCount,remainingCount} from '../plan-service-packages.mjs';

export function clientCommerceData(patient,db,{storage=globalThis.localStorage}={}){
 const id=patient?.id;
 if(!id)return {customer_ref:null,last_order_ref:null,orders:[],entitlements:[],aftersales:[]};
 const shop=readPatientShopState(patient,storage);
 const orders=(shop.orders||[]).map(({id,status,date,total,items=[]})=>({
  id,status,date,total,items:items.map(({id,name,spec,price,quantity})=>({id,name,spec,price,quantity}))
 }));
 const entitlements=packagesFor(id).filter(pack=>pack.customerId===id&&pack.grade==='非医疗级').flatMap(pack=>
  pack.items.map(item=>({id:item.id,packageId:pack.id,packageName:pack.name,name:item.name,total:item.total,
   used:usedCount(item),remaining:remainingCount(item),unit:item.unit,validFrom:item.validFrom,validUntil:item.validUntil,
   source:{kind:'service_package',resource_ref:pack.id,order_ref:pack.orderId}})));
 const aftersales=(db?.pcCommerce?.aftersales||[]).filter(row=>row.customerId===id)
  .map(({id,orderId,productName,requestedAmount,status,createdAt,reason})=>({id,orderId,productName,requestedAmount,status,createdAt,reason}));
 return {customer_ref:id,last_order_ref:shop.lastOrderId||null,orders,entitlements,aftersales};
}
