import {ensureCommerce} from './pc-commerce-model.mjs?v=20261028c';
import {ensureStores} from './pc-store-model.mjs?v=20261028c';
import {entitlementButton} from './pc-entitlements.mjs?v=20261028c';
import {customerCommerce,belongsToCustomer} from './customer-commerce-view.mjs?v=20261028c';
import {isMedicalEntitlement,isFreeEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {e,badge,btn} from './ui.mjs?v=20261028c';

const rows=value=>Array.isArray(value)?value:[];
const text=value=>value===undefined||value===null||value===''?'—':e(value);
const number=value=>value!==''&&value!==null&&value!==undefined&&Number.isFinite(Number(value))?Number(value):null;
const money=value=>number(value)===null?'—':'¥'+Number(value).toFixed(2);
const medical=isMedicalEntitlement;
const free=isFreeEntitlement;
const kind=value=>value==='physical'?'实物商品':value==='virtual'?'虚拟服务':'原订单类型';
const orderButton=id=>btn('订单详情','pc-commerce-order','text-button','data-id="'+e(id)+'"');
function table(headings,records,id,{operation=false}={}){
 return '<div class="table-wrap"><table class="pc-standard-list" data-ui-customer-scoped data-ui-list="'+e(id)+'"><thead><tr>'+headings.map((h,i)=>'<th'+(/金额|数量|总次数|已使用|剩余/.test(h)?' data-ui-number':'')+(/时间|日期/.test(h)?' data-ui-date':'')+(/状态/.test(h)?' data-ui-status':'')+(operation&&i===headings.length-1?' data-ui-operation':'')+'>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+(records.length?records.map(record=>'<tr data-row-key="'+e(record.id)+'"'+(record.customerId?' data-ui-customer-id="'+e(record.customerId)+'"':'')+'>'+record.cells.map((cell,i)=>'<td'+(operation&&i===headings.length-1?' data-ui-operation':'')+'>'+cell+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headings.length+'" class="pca-empty">暂无记录</td></tr>')+'</tbody></table></div>';
}
function panel(title,headings,records,id,options){
 return '<section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(title)+'</h2><span class="pc-list-count">共'+records.length+'条</span></div></div>'+table(headings,records,id,options)+'</section>';
}
function matchingVouchers(shop,p,order,item){
 return rows(shop.vouchers).filter(v=>v.customerId===p.id&&v.orderId===order.id&&v.orderItemId===item.id&&(!v.kind||v.kind===item.kind)&&!medical(v));
}
function orderItems(shop,p,orders,itemKind,entitlements=[]){
 return orders.flatMap(order=>rows(order.items).filter(item=>item.kind===itemKind).map(item=>{
  const vouchers=matchingVouchers(shop,p,order,item),missing=order.paymentStatus==='待付款'?'付款确认后生成':'暂无权益记录';
  const rights=vouchers.map(v=>entitlements.find(right=>right.sourceKind==='voucher'&&right.sourceId===v.id));
  return {id:p.id+'-'+order.id+'-'+item.id,customerId:p.id,cells:[text(order.id),text(item.productName),text(item.skuName),text(item.quantity),vouchers.length?vouchers.map(v=>text(v.code)).join('<br>'):'—',vouchers.length?vouchers.map(v=>text(v.quantity)).join('<br>'):'—',...(itemKind==='virtual'?[rights.length?rights.map(right=>text(right?.used)).join('<br>'):'—',rights.length?rights.map(right=>text(right?.remaining)).join('<br>'):'—',rights.length?rights.map(entitlementButton).join('<br>'):'—']:[]),vouchers.length?vouchers.map(v=>badge(v.status)).join('<br>'):text(missing),orderButton(order.id)]};
 }));
}
function legacyOrderRows(p,orders){
 return orders.map((order,index)=>({id:p.id+'-legacy-order-'+(order.id||index),customerId:p.id,cells:[text(order.id),text(order.name||order.productName),text(order.date||order.createdAt),money(order.price),text(order.quantity),order.paid===true?'已付款':order.paid===false?'待付款':'—',badge(order.status),text(order.source),rows(order.logistics).length?'<details data-ui-detail><summary>物流记录</summary>'+rows(order.logistics).map(entry=>rows(entry).map(e).join(' · ')).join('<br>')+'</details>':'—']}));
}
export function renderCustomerOrders(p,db){
 const shop=ensureCommerce(db),view=customerCommerce(db,p.id),orders=view.orders;
 const orderRows=orders.map(order=>({id:p.id+'-'+order.id,customerId:p.id,cells:[text(order.id),text(order.createdAt),[...new Set(rows(order.items).map(item=>kind(item.kind)))].map(e).join('、')||'—',money(order.totalAmount),badge(order.paymentStatus),text(order.deliveryMethod),badge(order.fulfillmentStatus||'待确认'),orderButton(order.id)]}));
 const entitlements=[...view.entitlements,...view.externalServices],membership=p.membership||{},ownedRights=(belongsToCustomer(membership,p.id)?rows(membership.rights):[]).map((right,index)=>({...right,_sourceId:right.id||String(index)})).filter(right=>belongsToCustomer(right,p.id)),allRights=[...ownedRights,...rows(p.freeServices).filter(service=>belongsToCustomer(service,p.id)&&!ownedRights.some(right=>right.name===service.name)).map(service=>({...service,free:true}))],rights=allRights.map((right,index)=>{
  const isFree=free(right),isMedical=medical(right),total=number(right.total),used=number(right.used),scope=isMedical?'医疗级 · 互联网医院':isFree?'免费服务 · 不扣次':'非医疗级';
  const view=entitlements.find(value=>value.sourceKind==='membership'&&value.sourceId===right._sourceId);
  return {id:p.id+'-membership-'+(right.id||index),customerId:p.id,cells:[text(right.name),text(scope),isFree?'不扣次':text(right.total),isFree?'不扣次':text(right.used),isFree?'不扣次':view?text(view.remaining):total!==null&&used!==null?text(Math.max(0,total-used)):'—',text(right.provider||membership.source),isMedical?'前往互联网医院使用':isFree?'免费，不核销':'按已有权益安排',isFree?'—':entitlementButton(view)]};
 });
 const physical=orderItems(shop,p,orders,'physical',entitlements),virtual=orderItems(shop,p,orders,'virtual',entitlements),legacy=legacyOrderRows(p,view.legacyOrders);
 return '<div class="pc-customer-commerce">'+(orderRows.length||!legacy.length?panel('客户订单',['订单号','下单时间','商品类型','订单金额','支付状态','交付方式','履约状态','操作'],orderRows,'customer-orders-'+p.id,{operation:true}):'')+(physical.length?panel('实物商品与对应权益',['订单号','商品名称','规格','购买数量','权益券码','权益数量','权益状态','操作'],physical,'customer-physical-rights-'+p.id,{operation:true}):'')+(virtual.length?panel('虚拟服务与对应权益',['订单号','服务项目','规格','购买数量','权益券码','总次数','已使用','剩余','权益二维码','权益状态','操作'],virtual,'customer-virtual-rights-'+p.id,{operation:true}):'')+(legacy.length?panel('已有订单记录',['订单号','购买商品','下单日期','订单金额','数量','支付状态','订单状态','记录来源','物流记录'],legacy,'customer-legacy-orders-'+p.id):'')+(rights.length?'<div class="pc-list-context">'+text(membership.name)+(membership.start||membership.end?' · '+text(membership.start)+' 至 '+text(membership.end):'')+'</div>':'')+panel('已有服务权益',['服务内容','服务性质','总次数','已使用','剩余','提供方 / 确认来源','使用方式','权益二维码'],rights,'customer-membership-rights-'+p.id,{operation:true})+'</div>';
}
function legacyBookingRows(p,appointments){
 return appointments.map((booking,index)=>({id:p.id+'-booking-'+(booking.id||index),customerId:p.id,cells:[text(booking.name||booking.productName),text(booking.appointment||booking.appointmentAt),text(booking.location),text(booking.provider),badge(booking.status),text(booking.date),text(booking.source),medical(booking)?'医疗级 · 互联网医院':'已有预约记录']}));
}
export function renderCustomerAppointments(p,db){
 const shop=ensureStores(db),view=customerCommerce(db,p.id),appointments=view.appointments,stores=rows(shop.stores);
 const records=appointments.map(a=>({id:p.id+'-'+a.id,customerId:p.id,cells:[text(a.id),text(stores.find(store=>store.id===a.storeId)?.name||a.storeId),text(a.productName),text(a.appointmentAt),text(a.quantity),text(a.arrivedAt),text(a.leftAt),badge(a.status),text(a.orderId),text(a.remark)]}));
 const old=legacyBookingRows(p,view.legacyAppointments);
 return '<div class="pc-customer-commerce">'+panel('门店预约记录',['预约编号','预约门店','预约项目','预约时间','预约数量','到店时间','离店时间','预约状态','关联订单','预约备注'],records,'customer-appointments-'+p.id)+(old.length?panel('其他已有预约记录',['预约项目','预约时间','地点','服务方','状态','记录日期','记录来源','预约性质'],old,'customer-legacy-bookings-'+p.id):'')+'</div>';
}
