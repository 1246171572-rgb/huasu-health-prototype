import {syncInventory} from './commerce-inventory-model.mjs?v=20261028c';
import {ensureCommerce} from './pc-commerce-model.mjs?v=20261028c';

const TODAY='2026-10-22';
const defaults=[{id:'store-a',name:'A门店'},{id:'store-b',name:'B门店'},{id:'store-c',name:'C门店'},{id:'store-d',name:'D门店'}];
const text=value=>typeof value==='string'?value.trim():'';
const nonmedical=product=>!product.medicalGrade&&!product.requiresHospital&&!product.externalOnly&&product.type!=='医疗服务';
const stamp=value=>text(value).replace('T',' ').slice(0,16);
function validTime(value){return /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}$/.test(value)&&Number.isFinite(Date.parse(value.replace(' ','T')));}
function later(value,minutes){const [date,time]=value.split(' '),[h,m]=time.split(':').map(Number),count=h*60+m+minutes;return date+' '+String(Math.floor(count/60)).padStart(2,'0')+':'+String(count%60).padStart(2,'0');}

export function ensureStores(db){
 const commerce=ensureCommerce(db);
 commerce.stores??=[];
 for(const store of defaults)if(!commerce.stores.some(row=>row.id===store.id))commerce.stores.push({...store});
 if(!Array.isArray(commerce.appointments)){
  commerce.appointments=[];
  const clients=(db.patients||[]).filter(row=>row?.id),showcase=clients.find(row=>row.id==='mobile-diabetes-preview');
  const customers=showcase?[showcase,...clients.filter(row=>row!==showcase)]:clients;
  const services=commerce.products.filter(product=>product.kind==='virtual'&&nonmedical(product));
  const usedItems=new Map();
  if(customers.length&&services.length)for(const [storeIndex,store] of defaults.entries())for(let slot=0;slot<2;slot++){
   const index=storeIndex*2+slot,customer=customers[index%customers.length],product=services[index%services.length];
   // Fixtures may link PC sample orders, never turn a customer's new mobile purchase into an appointment.
   const order=commerce.orders.find(order=>order.source!=='移动端原型'&&order.customerId===customer.id&&order.paymentStatus==='已付款'&&order.items.some(item=>item.productId===product.id&&item.kind==='virtual'&&(usedItems.get(item.id)||0)<item.quantity));
   const item=order?.items.find(item=>item.productId===product.id&&item.kind==='virtual'&&(usedItems.get(item.id)||0)<item.quantity);
   if(item)usedItems.set(item.id,(usedItems.get(item.id)||0)+1);
   const status=['待到店','服务中','已完成','已取消'][index%4],appointmentAt=TODAY+' '+String((slot?14:10)+storeIndex).padStart(2,'0')+':00';
   commerce.appointments.push({id:'pc-appointment-'+(index+1),customerId:customer.id,storeId:store.id,orderId:order?.id||'',...(item?{orderItemId:item.id}:{}),productName:item?.productName||product.name,appointmentAt,quantity:1,status,arrivedAt:['服务中','已完成'].includes(status)?appointmentAt:'',leftAt:status==='已完成'?later(appointmentAt,30):'',remark:order?'已购单品预约':'线下预约',source:'PC门店独立Mock'});
  }
 }
 if(!Array.isArray(commerce.storeInventory)){
  const products=commerce.products.filter(product=>product.kind==='physical'&&product.saleType!=='package'&&nonmedical(product));
  commerce.storeInventory=defaults.flatMap((store,storeIndex)=>products.flatMap(product=>product.skus.map(sku=>({id:'pc-store-stock-'+store.id+'-'+sku.id,storeId:store.id,productId:product.id,skuId:sku.id,quantity:Math.floor(sku.stock/defaults.length)+(storeIndex<sku.stock%defaults.length?1:0),source:'PC门店独立Mock'}))));
 }
 syncInventory(commerce);return commerce;
}

export function renameStore(db,id,name){
 const value=text(name);if(!value)throw Error('请填写门店名称');
 const commerce=ensureStores(db),store=commerce.stores.find(row=>row.id===id);if(!store)throw Error('未找到门店');
 if(commerce.stores.some(row=>row.id!==id&&row.name===value))throw Error('门店名称已存在');
 store.name=value;return structuredClone(store);
}

export function updateAppointment(db,change){
 const commerce=ensureStores(db),row=commerce.appointments.find(row=>row.id===change?.id);if(!row)throw Error('未找到预约记录');
 const status=change.status,allowed={'待到店':['服务中','已取消'],'服务中':['已完成'],'已完成':[],'已取消':[]};
 if(status===row.status)return structuredClone(row);
 if(!allowed[row.status]?.includes(status))throw Error('当前预约不能执行该操作');
 let arrivedAt=row.arrivedAt,leftAt=row.leftAt;
 if(status==='服务中'){arrivedAt=stamp(change.arrivedAt||row.appointmentAt);if(!validTime(arrivedAt))throw Error('请核对到店时间');}
 if(status==='已完成'){
  arrivedAt=stamp(change.arrivedAt||row.arrivedAt);leftAt=stamp(change.leftAt||(arrivedAt?later(arrivedAt,30):''));
  if(!validTime(arrivedAt)||!validTime(leftAt)||Date.parse(leftAt.replace(' ','T'))<Date.parse(arrivedAt.replace(' ','T')))throw Error('离店时间不能早于到店时间');
 }
 Object.assign(row,{status,arrivedAt,leftAt});return structuredClone(row);
}
