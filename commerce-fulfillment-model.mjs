export function recordCommerceDelivery(shop,v,operator,date){
 const order=shop.orders.find(o=>o.id===v.orderId&&o.paymentStatus==='已付款'),item=order?.items.find(i=>i.id===v.itemId&&i.kind==='physical');if(!item)throw Error('未找到已付款实物明细');
 const quantity=Number(v.quantity),done=shop.fulfillments.filter(r=>r.orderId===order.id&&r.orderItemId===item.id&&['发货','自提核销'].includes(r.type)).reduce((n,r)=>n+Number(r.quantity||0),0);
 if(!Number.isSafeInteger(quantity)||quantity<1||done+quantity>item.quantity)throw Error('交付数量超过待交付数量');
 const pickup=order.deliveryMethod==='门店自提';if(!pickup&&(!v.carrier?.trim()||!v.trackingNo?.trim()))throw Error('请填写物流公司和单号');
 shop.fulfillments.push({id:'delivery-'+Date.now(),type:pickup?'自提核销':'发货',orderId:order.id,orderItemId:item.id,customerId:order.customerId,productName:item.productName,skuName:item.skuName,quantity,carrier:v.carrier||'',trackingNo:v.trackingNo||'',location:order.delivery?.store||'',status:pickup?'已核销':'已发货',operator,date});
 order.delivery={...order.delivery,carrier:v.carrier||'',trackingNo:v.trackingNo||''};
 const all=order.items.filter(i=>i.kind==='physical').every(i=>shop.fulfillments.filter(r=>r.orderId===order.id&&r.orderItemId===i.id&&['发货','自提核销'].includes(r.type)).reduce((n,r)=>n+Number(r.quantity||0),0)>=i.quantity);
 order.fulfillmentStatus=all?(pickup?'已提货':'已发货'):'部分发货';return order;
}
export function handleCommerceAftersale(shop,v,operator,date){
 const a=shop.aftersales.find(a=>a.id===v.id);if(!a)throw Error('售后不存在');if(['已完成','已驳回','已取消'].includes(a.status))throw Error('售后已经结束');
 if(!['待处理','待退货','已完成','已驳回','已取消'].includes(v.status)||!v.handlingResult?.trim())throw Error('请填写处理状态与说明');
 Object.assign(a,{status:v.status,handlingResult:v.handlingResult.trim(),handledBy:operator,handledAt:date});
 const itemIds=a.componentIds||[a.orderItemId];for(const voucher of shop.vouchers.filter(x=>x.orderId===a.orderId&&itemIds.includes(x.orderItemId))){if(v.status==='已完成')voucher.status='已终止';else if(['已驳回','已取消'].includes(v.status))voucher.status=voucher.beforeAftersaleStatus||'待使用';}
 return a;
}
