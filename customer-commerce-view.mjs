import {customerEntitlements,isMedicalEntitlement,isFreeEntitlement} from './pc-entitlements.mjs?v=20261028c';

const rows=value=>Array.isArray(value)?value:[];
// Plain snapshots also accept Vue reactive records without cloning a Proxy.
const copy=value=>Array.isArray(value)?value.map(copy):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).map(([key,item])=>[key,copy(item)])):value;
const links=(value,keys)=>keys.map(key=>value?.[key]).filter(value=>value!==undefined&&value!==null&&value!=='');
export const belongsToCustomer=(value,pid)=>value?.customerId===undefined||value?.customerId===null||value?.customerId===''||value.customerId===pid;

// One read-only customer projection for all three ends. No seeding or writeback.
export function customerCommerce(db,pid,{baseUrl}={}){
 const p=rows(db?.patients).find(value=>value?.id===pid);
 if(!p)throw Error('未找到客户档案');
 const shop=db?.pcCommerce&&typeof db.pcCommerce==='object'?db.pcCommerce:{};
 const products=rows(shop.products);
 const medicalProduct=value=>isMedicalEntitlement(value)||isMedicalEntitlement(products.find(product=>product.id===value?.productId))||isMedicalEntitlement(products.find(product=>product.id===value?.productId)?.skus?.find(sku=>sku.id===value?.skuId));
 const allOrders=rows(shop.orders).filter(value=>value?.customerId===pid);
 const orders=allOrders.filter(order=>!medicalProduct(order)&&!rows(order.items).some(medicalProduct));
 const orderIds=new Set(allOrders.flatMap(value=>links(value,['id','sourceOrderId','commerceOrderId'])));
 const allAppointments=rows(shop.appointments).filter(value=>value?.customerId===pid);
 const appointmentIds=new Set(allAppointments.flatMap(value=>links(value,['id','sourceBookingId','bookingId'])));
 const excludedOrderIds=new Set(allOrders.filter(order=>!orders.includes(order)).map(order=>order.id));
 const appointments=allAppointments.filter(value=>!medicalProduct(value)&&!excludedOrderIds.has(value.orderId)).map(value=>({
  ...value,storeName:rows(shop.stores).find(store=>store.id===value.storeId)?.name||value.storeId||''
 }));
 const legacyOrders=rows(p.orders).filter(value=>belongsToCustomer(value,pid)&&!medicalProduct(value)&&!links(value,['id','commerceOrderId','sourceOrderId']).some(id=>orderIds.has(id)));
 const legacyAppointments=rows(p.bookings).filter(value=>belongsToCustomer(value,pid)&&!medicalProduct(value)&&!links(value,['id','appointmentId','sourceAppointmentId']).some(id=>appointmentIds.has(id)));
 const shared=customerEntitlements(p,{pcCommerce:{...shop,orders}},baseUrl);
 const entitlements=shared.filter(value=>!value.medicalGrade);
 const externalServices=shared.filter(value=>value.medicalGrade).map(value=>({...value,qrUrl:''}));
 const membershipRights=(belongsToCustomer(p.membership,pid)?rows(p.membership?.rights):[]).filter(value=>belongsToCustomer(value,pid));
 const freeServices=[...membershipRights,...rows(p.freeServices).filter(value=>!membershipRights.some(right=>right.name===value.name))].filter(value=>belongsToCustomer(value,pid)&&isFreeEntitlement(value)&&!isMedicalEntitlement(value));
 return copy({orders,entitlements,appointments,legacyOrders,legacyAppointments,externalServices,freeServices});
}
