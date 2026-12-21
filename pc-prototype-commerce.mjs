import {defaultSkuId,setDefaultSku} from './product-default-sku.mjs';
import {markBusinessFields,businessFieldAttrs} from './pc-business-field-contract.mjs';
import {e,field,select,modal,closeModal,toast,badge} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {renderCommerceAdmin,mountCommerceAdmin,PC_ORDER_DELIVERY_LABEL,pcOrderDeliveryLabel,pcOrderDeliveryValue} from './pc-commerce-admin-ui.mjs?v=20261110-shop-display2';
import {scopedCommerceRows,adminProducts,parseCommerceRecords,commerceMockName} from './pc-commerce-admin-model.mjs?v=20261110-shop-display2';
import {readPatientShopState} from './patient-shop-purchase.mjs?v=20261111-suborders';
import {getPurchaseChannel} from './patient-shop-order-routing.mjs?v=20261105-purchase4';

const KEY='huasuo-pc-commerce-prototype-v1';
const a=v=>Array.isArray(v)?v:[];
const v=x=>x===undefined||x===null?'':typeof x==='object'?JSON.stringify(x):String(x);
const d=x=>v(x)?e(v(x)):'—';
const f=(key,label,type='text')=>({key,label,type});
const customer=[f('customerId','客户编号')];
const sources=[f('cycleId','管理周期编号'),f('planId','个人方案编号'),f('planVersion','确认个人方案版本'),f('planItemId','执行计划事项编号'),f('serviceScheduleId','逐次服务排期编号')];
const defs={
 product:{title:'单品规格与展示资料',fields:[f('productId','商品编号'),f('name','商品名称'),f('saleType','单品／套餐'),f('categoryId','商品类型编号'),f('kind','商品类型',['','实物商品','虚拟服务']),f('status','上架状态',['','上架','下架']),f('grade','服务性质',['','非医疗级','医疗级（仅外部院方）']),f('image','商品原图地址'),f('source','原始资料来源'),f('description','商品说明','textarea'),f('unit','默认销售单位'),f('skuId','规格编号'),f('skuName','规格名称'),f('defaultSkuId','默认规格'),f('skuUnit','SKU单位'),f('price','现金销售单价（元）','number'),f('stock','库存数量','number'),f('serviceTimes','服务次数','number'),f('validDays','有效天数','number'),f('oldPoints','旧兑换积分配置','number'),f('provider','服务提供方'),f('version','内容版本'),f('externalUrl','院方外部入口'),f('recommendationType','适用推荐类别',['','无健康资料通用','有资料未购相关','已有购买排除']),f('purchasedExclusion','已有购买排除引用'),f('kairuisiContent','凯瑞斯图文介绍引用'),f('kairuisiProductId','凯瑞斯试剂盒商品引用')]},
 package:{title:'服务包组成与版本',fields:[f('productId','服务包编号'),f('name','服务包名称'),f('mallName','商城套餐名'),f('kind','商品类型',['','实物商品','虚拟服务']),f('version','服务包版本'),f('categoryId','套餐类型编号'),f('grade','服务性质',['','非医疗级','医疗级（仅外部院方）']),f('provider','服务提供方'),f('unit','销售单位'),f('price','现金售价（元）','number'),f('status','上架状态',['','上架','下架']),f('image','商品原图地址'),f('description','商品说明','textarea'),f('skuId','套餐规格编号'),f('skuName','套餐规格名称'),f('defaultSkuId','默认规格'),f('skuUnit','SKU单位'),f('stock','库存数量','number'),f('serviceTimes','服务次数','number'),f('validDays','有效天数','number'),f('oldPoints','旧兑换积分配置','number'),f('composition','包内单品／规格／每套数量／待配置状态','textarea'),f('standardRefs','适用标准方案与版本引用','textarea'),f('purchaseSnapshot','购买时组成及权益快照引用','textarea'),f('personalServiceRefs','确认个人方案与逐次服务引用','textarea'),f('externalUrl','院方外部入口')]},
 category:{title:'商品类型与患者商城栏目',fields:[f('categoryId','类型编号'),f('name','类型名称'),f('saleType','适用对象',['','单品','套餐']),f('enabled','启用状态',['','启用','停用']),f('productIds','类型内商品选择','textarea'),f('patientColumnId','患者商城栏目编号'),f('patientColumnName','患者商城栏目名称'),f('order','展示顺序','number'),f('version','对应关系版本')]},
 external:{title:'外部商城及院方入口',fields:[f('entryId','入口编号'),f('name','入口名称'),f('provider','实际提供方'),f('url','外部入口地址'),f('productIds','关联商品／服务包编号','textarea'),f('enabled','启停状态',['','启用','停用']),f('description','使用说明','textarea'),f('scope','适用范围'),f('availability','已有可用性记录'),f('checkedAt','原检查日期'),f('grade','服务性质',['','非医疗级','医疗级（仅外部院方）'])]},
 coupon:{title:'非医疗权益券配置',fields:[f('couponId','券配置编号'),f('name','券名称'),f('productId','非医疗商品／服务编号'),f('skuId','适用规格编号'),f('serviceContent','服务内容','textarea'),f('times','已有次数','number'),f('validFrom','有效期开始','date'),f('validUntil','有效期结束','date'),f('source','配置来源'),f('provider','非医疗提供方'),f('customerScope','适用客户范围'),f('status','配置状态'),f('version','配置版本')]},
 claim:{title:'券领用与权益归属',fields:[f('claimId','领用记录编号'),f('couponId','券配置编号'),f('voucherId','权益记录号'),f('code','权益券码'),...customer,f('productName','商品／服务名称'),f('orderId','关联订单'),f('orderItemId','关联订单商品'),f('source','权益来源'),f('lotteryId','中奖记录编号'),f('claimedAt','领用时间','datetime-local'),f('quantity','权益数量','number'),f('total','总次数','number'),f('used','已使用','number'),f('remaining','剩余','number'),f('validFrom','有效期开始','date'),f('validUntil','有效期结束','date'),f('provider','提供方'),f('status','已有状态'),f('reference','权益查看码'),f('queryUrl','权益查询地址')]},
 usage:{title:'权益逐次实际使用',fields:[f('usageId','权益使用记录编号'),...customer,f('reference','权益查看码'),f('voucherId','权益记录号'),f('source','权益来源'),f('lotteryId','中奖记录编号'),f('orderId','关联订单'),...sources,f('appointmentId','关联预约编号'),f('serviceRecordId','实际服务记录编号'),f('serviceName','非医疗服务项目'),f('usedAt','逐次实际使用时间','datetime-local'),f('quantity','实际使用数量','number'),f('owner','实际服务人员'),f('storeId','实际门店编号'),f('recordSource','原记录来源'),f('content','实际服务内容','textarea')]},
 service:{title:'预约与实际服务记录',fields:[f('appointmentId','预约编号'),...customer,f('storeId','预约门店编号'),f('storeName','门店名称'),f('orderId','关联订单'),f('orderItemId','关联订单商品'),f('reference','关联权益查看码'),f('productName','预约项目'),f('appointmentAt','预约时间','datetime-local'),f('quantity','预约数量','number'),f('status','预约状态',['','待到店','服务中','已完成','已取消']),f('arrivedAt','到店时间','datetime-local'),f('leftAt','离店时间','datetime-local'),f('remark','预约备注','textarea'),...sources,f('serviceRecordId','实际服务记录编号'),f('actualStart','实际服务开始时间','datetime-local'),f('actualEnd','实际服务结束时间','datetime-local'),f('owner','实际执行人员'),f('content','实际完成内容','textarea'),f('usageId','权益实际使用记录引用'),f('usedAt','权益实际使用时间','datetime-local'),f('usedQuantity','实际使用次数','number')]},
 stock:{title:'统一位置库存资料',fields:[f('inventoryId','库存记录号'),f('locationId','库存位置'),f('storeId','所属门店'),f('productId','商品编号'),f('productName','商品名称'),f('skuId','规格编号'),f('skuName','规格名称'),f('defaultSkuId','默认规格'),f('price','销售单价（元）','number'),f('quantity','库存数量','number'),f('unit','单位'),f('status','库存状态',['','正常','待补充','暂停供货']),f('reason','原调整说明','textarea')]},
 order:{title:'订单组成与权益快照',fields:[f('orderId','订单编号'),...customer,f('createdAt','下单时间'),f('totalAmount','订单金额','number'),f('paymentStatus','支付状态',['','已付款','待付款']),f('paymentMethod','支付方式'),f('paidAt','支付时间'),f('deliveryMethod',PC_ORDER_DELIVERY_LABEL,['','快递发货','门店自提','服务使用']),f('fulfillmentStatus','履约状态'),f('items','订单商品记录号／商品／规格／购买数量／购买单价／商品金额','textarea'),f('salesItems','购买时服务包组成及版本快照','textarea'),f('vouchers','权益记录号／所属客户／关联订单商品／项目／券码／数量／状态','textarea'),f('carrier','物流公司'),f('trackingNo','物流单号'),f('recipient','收货人'),f('phone','联系电话'),f('address','收货地址'),f('store','自提门店'),f('deliveries','已有逐次交付记录','textarea'),f('deliveryItemId','本次交付商品记录号'),f('deliveryQuantity','本次交付数量','number')]},
 aftersale:{title:'售后申请与处理记录',fields:[f('aftersaleId','售后单号'),f('orderId','关联订单'),...customer,f('productName','售后商品'),f('skuName','规格名称'),f('quantity','售后数量','number'),f('reason','申请原因','textarea'),f('requestedAmount','申请退款金额（元）','number'),f('status','售后状态',['','待处理','待退货','已完成','已驳回','已取消']),f('createdAt','申请时间'),f('handlingResult','处理记录','textarea'),f('handledBy','处理人'),f('handledAt','处理时间'),f('rightsRefs','关联权益处理记录引用')]}
};
let context={},routeNow='',refresh=()=>{};
function state(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return {};}}
function save(kind,row){const s=state(),rs=a(s[kind]),idx=rs.findIndex(r=>r.id===row.id);if(idx<0)rs.push(row);else rs[idx]=row;s[kind]=rs;localStorage.setItem(KEY,JSON.stringify(s));}
const allowed=()=>new Set(a(context.patients).map(p=>p.id));
const commerce=()=>context.db?.pcCommerce||{};
const medical=row=>row?.medicalGrade===true||String(row?.grade||'').includes('医疗级')&&!String(row?.grade||'').includes('非医疗级')||a(row?.items).some(item=>item.medicalGrade===true);
const paymentLabels={wechat:'微信支付',alipay:'支付宝',beans:'健康豆'};
function patientOrderRows(patients,existing){
 const registered=new Set(existing.map(row=>JSON.stringify([row.customerId,row.orderId])));
 return patients.flatMap(patient=>a(readPatientShopState(patient).orders).filter(row=>
  row.id&&(!row.customerId||row.customerId===patient.id)&&
  !registered.has(JSON.stringify([patient.id,row.id]))&&!medical(row)&&
  a(row.items).length&&row.items.every(item=>getPurchaseChannel(item)==='local')
 ).map(row=>({
  id:'patient-order:'+encodeURIComponent(patient.id)+':'+row.id,orderId:row.id,customerId:patient.id,patientCheckout:true,
  createdAt:row.date,totalAmount:row.total,paymentStatus:row.paidAt?'已付款':row.status==='待支付'?'待支付':row.status==='已取消'?'已取消':'',
  paymentMethod:paymentLabels[row.paymentMethod]||row.paymentMethod,paidAt:row.paidAt,
  healthBeansPaid:row.paymentKind==='beans'?row.healthBeansTotal:null,fulfillmentStatus:row.status,
  deliveryMethod:pcOrderDeliveryValue(row.delivery),recipient:row.contact?.name,phone:row.contact?.phone,
  address:row.delivery==='delivery'?row.contact?.address:'',store:row.delivery==='pickup'?row.pickupStore:'',
  items:row.items.map((item,index)=>({...item,id:row.id+'-'+(index+1),productId:item.id,skuName:item.spec,amount:item.price*item.quantity}))
 })));
}
function base(kind){const shop=commerce(),permitted=allowed();
 if(kind==='product'||kind==='package')return a(shop.products).filter(p=>(p.saleType==='package')===(kind==='package')).flatMap(p=>a(p.skus).length?a(p.skus).map((s,i)=>({id:'product:'+p.id+':'+s.id,productId:p.id,name:p.name,mallName:p.mallPackageName||p.mallName||p.shopName||'',saleType:p.saleType,categoryId:p.categoryId||'',kind:p.kind==='virtual'?'虚拟服务':'实物商品',grade:p.medicalGrade?'医疗级（仅外部院方）':'非医疗级',status:p.status,image:p.coverImage||p.image||p.imageUrl||'',source:p.source||'',description:p.description||'',unit:p.unit||'',skuId:s.id,defaultSkuId:defaultSkuId({...p,defaultSkuId:p.defaultSkuId??p.skus[0]?.id}),skuName:s.name,skuUnit:s.unit||'',price:s.price??'',stock:s.stock??'',serviceTimes:s.serviceCount??s.serviceTimes??s.times??'',validDays:s.validDays??'',oldPoints:s.pointsPrice??s.points??'',provider:p.provider||'',version:p.version||'',externalUrl:p.externalUrl||p.hospitalUrl||'',composition:p.packageItems||p.components||p.items||'',standardRefs:p.standardRefs||'',purchaseSnapshot:p.purchaseSnapshot||'',personalServiceRefs:p.personalServiceRefs||''})):[{id:'product:'+p.id,productId:p.id,name:p.name,status:p.status,description:p.description,grade:p.medicalGrade?'医疗级（仅外部院方）':'非医疗级'}]);
 if(kind==='category')return a(shop.categories).map(c=>({id:c.id,categoryId:c.id,name:c.name,saleType:c.saleType==='package'?'套餐':'单品',enabled:c.enabled===false?'停用':'启用',productIds:c.productIds||'',patientColumnId:c.patientColumnId||'',patientColumnName:c.patientColumnName||'',order:c.order??''}));
 if(kind==='external')return a(shop.products).filter(p=>p.externalUrl||p.hospitalUrl).map(p=>({id:'external:'+p.id,entryId:p.id,name:p.name,provider:p.provider||'',url:p.externalUrl||p.hospitalUrl,productIds:p.id,enabled:p.status==='上架'?'启用':'停用',grade:p.medicalGrade?'医疗级（仅外部院方）':'非医疗级'}));
 if(kind==='usage')return a(shop.entitlementUsages||shop.voucherUsages||shop.usageRecords).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({...r,id:'usage:'+r.id,usageId:r.id,reference:r.reference||r.entitlementReference||'',serviceName:r.serviceName||r.productName||'',usedAt:r.usedAt||r.date||'',quantity:r.quantity??r.usedQuantity??''}));
 if(kind==='coupon')return a(shop.vouchers).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({id:'coupon:'+r.id,couponId:r.id,customerId:r.customerId,name:r.productName||'非医疗服务券',productId:r.productId||'',times:r.total??r.quantity??'',validFrom:r.validFrom||'',validUntil:r.validUntil||'',source:r.source||'已有券资料',provider:r.provider||'',status:r.status||'',version:r.version||''}));
 if(kind==='claim')return a(shop.vouchers).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({...r,id:'claim:'+r.id,voucherId:r.id,productName:r.productName||'',total:r.total??r.quantity??'',used:r.used??'',remaining:r.remaining??''}));
 if(kind==='service')return a(shop.appointments).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({...r,id:'service:'+r.id,appointmentId:r.id,reference:r.entitlementReference||'',storeName:a(shop.stores).find(s=>s.id===r.storeId)?.name||''}));
 if(kind==='stock'){
  const physical=a(shop.products).filter(p=>p.kind==='physical'&&p.saleType!=='package'&&!medical(p));
  const source=Array.isArray(shop.inventory)?shop.inventory:a(shop.storeInventory);
  const entries=source.length||Array.isArray(shop.inventory)?source:physical.flatMap(p=>a(p.skus).map(s=>({id:'aggregate-'+s.id,productId:p.id,skuId:s.id,locationId:'aggregate',quantity:s.stock??''})));
  return entries.flatMap(r=>{const product=physical.find(p=>p.id===r.productId||a(p.skus).some(s=>s.id===r.skuId)),sku=product?.skus?.find(s=>s.id===r.skuId);if(!product||!sku)return [];const locationId=r.locationId||r.storeId||'',storeId=locationId.startsWith('store-')?locationId:r.storeId||'',store=a(shop.stores).find(s=>s.id===storeId);return [{id:'stock:'+r.id,inventoryId:r.id,locationId,locationName:locationId==='central'?'总仓':locationId==='aggregate'?'库存合计（位置未登记）':store?.name||locationId||'位置未登记',storeId,storeName:store?.name||'',productId:product.id,productName:product.name,skuId:sku.id,skuName:sku.name,price:sku.price??'',quantity:r.quantity??'',unit:r.unit||sku.unit||product.unit||'',status:r.inventoryStatus||r.status||'正常'}];});
 }
 if(kind==='order'){
  const orders=a(shop.orders).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({...r,...r.delivery,id:'order:'+r.id,orderId:r.id,vouchers:a(shop.vouchers).filter(q=>q.orderId===r.id),deliveries:a(shop.fulfillments).filter(q=>q.orderId===r.id)}));
  return [...orders,...patientOrderRows(a(context.patients),orders)];
 }
 if(kind==='aftersale')return a(shop.aftersales).filter(r=>permitted.has(r.customerId)&&!medical(r)).map(r=>({...r,id:'aftersale:'+r.id,aftersaleId:r.id}));
 return [];
}
function rows(kind,store=''){const map=new Map(base(kind).map(r=>[r.id,r]));for(const r of a(state()[kind]))r.deleted?map.delete(r.id):map.set(r.id,{...map.get(r.id),...r});let result=[...map.values()].filter(r=>!store||r.storeId===store);if(kind==='external')result=result.map(r=>({...r,name:commerceMockName(r.name,r.entryId)}));if(kind==='order')result=result.map(r=>({...r,items:detailRecords(r.items),salesItems:detailRecords(r.salesItems),vouchers:detailRecords(r.vouchers),deliveries:detailRecords(r.deliveries)}));if(['order','aftersale','claim','usage','service'].includes(kind))result=scopedCommerceRows(result,context.patients);if(kind==='coupon')result=result.filter(r=>(!r.customerId||allowed().has(r.customerId))&&!medical(r));return result;}
const btn=(label,kind,id='',action='edit',store='')=>'<button type="button" class="text-button" data-proto-commerce="'+action+'" data-kind="'+kind+'" data-record="'+e(id)+'" data-store="'+e(store)+'">'+e(label)+'</button>';
const sceneDefinitions={
 'commerce/orders':{title:'订单列表',types:['order']},
 'commerce/products':{title:'单品管理',types:['product','external']},
 'commerce/packages':{title:'套餐管理',types:['package','external']},
 'commerce/categories':{title:'商品类型',types:['category']},
 'commerce/inventory':{title:'库存',types:['stock']},
 'commerce/aftersales':{title:'售后列表',types:['aftersale']},
 'commerce/coupons':{title:'权益券管理',types:['coupon','claim','usage']}
};
const kindNames={product:'单品规格',package:'套餐组成',category:'商品类型',external:'外部入口',coupon:'券配置',claim:'券领用',usage:'逐次使用',service:'预约与服务',stock:'库存',order:'订单',aftersale:'售后'};
function pageInfo(route){const [path,query='']=String(route).split('?'),params=new URLSearchParams(query),storeMatch=path.match(/^stores\/(store-[a-d])(?:\/(appointments|inventory))?$/),base=path.startsWith('commerce/categories')?'commerce/categories':path;
 if(storeMatch){const store=storeMatch[1],name=a(commerce().stores).find(s=>s.id===store)?.name||store;return {path,params,store,title:name,types:['service','stock'],initial:params.get('type')||(storeMatch[2]==='inventory'?'stock':'')};}
 const definition=sceneDefinitions[base];if(!definition)return null;
 return {...definition,path,params,base,store:'',initial:params.get('type')||(['list',null].includes(params.get('panel'))?'':params.get('panel'))||''};
}
const sourceKinds={
 product:{name:r=>r.name,id:r=>r.productId,property:r=>[r.kind,r.skuName,r.skuUnit].filter(Boolean).join(' / '),date:r=>'',quantity:r=>r.price===''?'—':'¥'+v(r.price),state:r=>r.status,summary:r=>[r.provider,r.serviceTimes&&r.serviceTimes+'次',r.validDays&&r.validDays+'天'].filter(Boolean).join(' / ')},
 package:{name:r=>r.name,id:r=>r.productId,property:r=>[r.kind,r.mallName,r.version,r.skuName].filter(Boolean).join(' / '),date:r=>'',quantity:r=>r.price===''?'—':'¥'+v(r.price),state:r=>r.status,summary:r=>[r.provider,r.serviceTimes&&r.serviceTimes+'次',r.validDays&&r.validDays+'天'].filter(Boolean).join(' / ')},
 external:{name:r=>r.name,id:r=>r.entryId,property:r=>r.provider,date:r=>r.checkedAt,quantity:r=>'',state:r=>r.enabled,summary:r=>r.url},
 category:{name:r=>r.name,id:r=>r.categoryId,property:r=>r.saleType,date:r=>'',quantity:r=>r.order,state:r=>r.enabled,summary:r=>r.patientColumnName},
 coupon:{name:r=>r.name,id:r=>r.couponId,property:r=>r.productId,date:r=>[r.validFrom,r.validUntil].filter(Boolean).join(' — '),quantity:r=>r.times,state:r=>r.status,summary:r=>r.serviceContent||r.provider},
 claim:{name:r=>r.productName,id:r=>r.voucherId||r.claimId,property:r=>r.orderId||r.reference,date:r=>r.claimedAt||r.validUntil,quantity:r=>[['总',r.total],['已用',r.used],['剩余',r.remaining]].filter(([,n])=>n!==''&&n!==undefined).map(([label,n])=>label+n).join(' / '),state:r=>r.status,summary:r=>r.source},
 usage:{name:r=>r.serviceName,id:r=>r.usageId,property:r=>r.reference||r.voucherId,date:r=>r.usedAt,quantity:r=>r.quantity,state:r=>r.status||'',summary:r=>r.content||r.recordSource},
 service:{name:r=>r.productName,id:r=>r.appointmentId,property:r=>r.reference||r.orderId,date:r=>r.appointmentAt,quantity:r=>r.quantity,state:r=>r.status,summary:r=>r.content||r.remark},
 stock:{name:r=>r.productName,id:r=>r.inventoryId,property:r=>r.skuName||r.skuId,date:r=>'',quantity:r=>r.quantity,state:r=>r.status||'正常',summary:r=>r.locationName||(r.locationId==='central'?'总仓':r.storeId||r.locationId)},
 order:{name:r=>r.orderId,id:r=>r.orderId,property:r=>r.deliveryMethod,date:r=>r.createdAt,quantity:r=>r.totalAmount,state:r=>r.fulfillmentStatus||r.paymentStatus,summary:r=>r.items},
 aftersale:{name:r=>r.productName,id:r=>r.aftersaleId,property:r=>r.orderId,date:r=>r.createdAt,quantity:r=>r.requestedAmount,state:r=>r.status,summary:r=>r.reason}
};
function customerName(id){const patient=a(context.patients).find(p=>p.id===id);return patient?String(patient.name||'').trim()||'姓名待补充':'未关联客户';}
function projection(info){return info.types.flatMap(kind=>rows(kind,info.store).map(row=>({kind,row,model:sourceKinds[kind]})));}
function linked(row){const links=[];const external=row.url||row.externalUrl;if(external&&/^https?:\/\//.test(external))links.push('<a class="text-button" target="_blank" rel="noopener" href="'+e(external)+'">前往外部入口</a>');if(row.standardRefs)links.push('<a class="text-button" data-proto-commerce="navigate" href="#archive-config/templates">适用标准方案</a>');if(row.personalServiceRefs)links.push('<a class="text-button" data-proto-commerce="navigate" href="#care/plan">个人服务安排</a>');if(row.customerId)links.push('<a class="text-button" data-proto-commerce="navigate" href="#client/'+encodeURIComponent(row.customerId)+'/overview">客户档案</a>');if(row.orderId)links.push('<a class="text-button" data-proto-commerce="navigate" href="#commerce/orders">关联订单</a>');if(row.customerId&&row.planId)links.push('<a class="text-button" data-proto-commerce="navigate" href="#client/'+encodeURIComponent(row.customerId)+'/plan">个人方案</a>');return links.join('');}
function mainCells(entry,info){const {kind,row:r,model:m}=entry;
 const actions=btn('详情',kind,r.id,'view',info.store)+(info.store&&kind==='stock'?'':' '+btn('编辑',kind,r.id,'edit',info.store))+' '+btn('更多',kind,r.id,'more',info.store);
 if(info.base==='commerce/orders')return [d(r.orderId),d(customerName(r.customerId)),d(a(r.items).map(i=>(i.productName||i.name||i.productId)+' × '+v(i.quantity)).join('；')),d(r.totalAmount),d(r.paymentStatus),d(r.deliveryMethod),d(r.fulfillmentStatus),d(r.createdAt),actions];
 if(info.base==='commerce/aftersales')return [d(r.aftersaleId),d(r.orderId),d(customerName(r.customerId)),d(r.productName),d(r.quantity),d(r.requestedAmount),d(r.status),d(r.createdAt),actions];
 const image=info.base==='commerce/products'||info.base==='commerce/packages';
 return [...(image?[r.image?'<button type="button" class="text-button" data-proto-commerce="image" data-kind="'+kind+'" data-record="'+e(r.id)+'"><img class="commerce-product-thumbnail" src="'+e(r.image)+'" alt="'+e(r.name||'商品')+'"></button>':'—']:[]),d(kindNames[kind]),'<strong>'+d(m.name(r))+'</strong><small class="block-muted">'+d(m.id(r))+'</small>',d(r.storeName||r.provider||''),d(m.property(r)),d(m.date(r)),d(m.quantity(r)),d(m.state(r)),d(typeof m.summary(r)==='object'?v(m.summary(r)):m.summary(r)),actions];
}
function unifiedList(info){const list=projection(info),image=info.base==='commerce/products'||info.base==='commerce/packages';
 const headings=info.base==='commerce/orders'?['订单编号','客户','购买商品','订单金额（元）','支付状态',PC_ORDER_DELIVERY_LABEL,'履约状态','下单时间','操作']:info.base==='commerce/aftersales'?['售后单号','关联订单','客户','商品项目','数量','申请退款金额（元）','售后状态','申请时间','操作']:[...(image?['商品图片']:[]),'记录分类','名称／编号','提供方／门店','规格／关联记录','日期／期限','数量／金额','状态','内容摘要','操作'];
 const states=[...new Set(list.map(({row,model})=>v(model.state(row))).filter(Boolean))];
 const filters=[...(info.types.length>1?[{key:'recordType',label:'记录类型',options:[['','全部'],...info.types.map(kind=>[kind,kindNames[kind]])],selected:info.initial}]:[]),{key:'state',label:'状态',options:[['','全部'],...states.map(state=>[state,state])]}];
 if(info.base==='commerce/categories')filters.push({key:'saleType',label:'适用对象',options:[['','全部'],['单品','单品'],['套餐','套餐']],selected:info.path.endsWith('/package')?'套餐':info.path.endsWith('/single')?'单品':''});
 if(list.some(({row})=>row.customerId))filters.push({key:'customer',label:'客户',options:[['','全部'],...a(context.patients).map(p=>[p.id,(String(p.name||'').trim()||'姓名待补充')+' · '+pcDisplayNumber(p.id)])]});
 const records=list.map(entry=>({id:entry.kind+':'+entry.row.id,patientId:entry.row.customerId,filters:{recordType:entry.kind,state:v(entry.model.state(entry.row)),saleType:entry.row.saleType||'',customer:entry.row.customerId||''},cells:mainCells(entry,info)}));
 let html=businessTable(info.title,headings,records,'unified-commerce-'+(info.base||info.store),'暂无记录',filters);
 if(info.types.some(kind=>['order','aftersale','service','claim','usage'].includes(kind)))html=html.replace('<table ','<table data-ui-customer-columns ');
 const add=info.store?btn('新增预约','service','','edit',info.store):btn('新增','','','choose-kind');
 html=html.replace('</span></div></div><div class="table-wrap">','</span></div><div class="inline-actions">'+add+'</div></div><div class="table-wrap">');
 return '<div data-proto-commerce-unified>'+html+'</div>';
}
function componentFields(row){let list=row.composition;try{if(typeof list==='string')list=JSON.parse(list);}catch{list=[];}return '<fieldset class="card mb"><legend>包内单品与规格</legend><div data-commerce-components>'+((a(list).length?a(list):[{}]).map(componentRow).join(''))+'</div>'+btn('添加单品','package','','add-component')+'</fieldset>';}
function componentRow(row={}){const options=[['','请选择已有单品规格'],...a(commerce().products).filter(p=>p.saleType!=='package').flatMap(p=>a(p.skus).map(s=>[p.id+'|'+s.id,p.name+' / '+s.name]))];return '<div class="grid3 mb" data-commerce-component>'+markBusinessFields(select('单品规格','componentProduct',options,(row.productId||'')+'|'+(row.skuId||''))+field('每套数量','componentQuantity',row.quantity??'','number'),'packageComposition',[['componentProduct','单品规格','reference'],['componentQuantity','每套数量','number']],key=>({actualStore:'commerce().products[].composition',sourceKind:'package-composition-projection',valuePath:key==='componentProduct'?"row.productId+'|'+row.skuId":'row.quantity',unitRef:key==='componentQuantity'?'product.sku.unit':''}))+'<div class="field"><span>操作</span>'+btn('移除','package','','remove-component')+'</div></div>';}
const detailRecords=value=>{if(Array.isArray(value))return value;if(typeof value==='string'){try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed:[];}catch{}}return [];};
function readonlyDetailTable(title,headings,records){return '<section class="field" style="grid-column:1/-1"><h3>'+e(title)+'</h3><div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr>'+headings.map(h=>'<th>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+(records.length?records.map(cells=>'<tr>'+cells.map(value=>'<td>'+d(value)+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headings.length+'" class="empty">暂无已有记录</td></tr>')+'</tbody></table></div></section>';}
function orderItemsDetail(value){return readonlyDetailTable('购买商品明细',['商品记录号','商品名称','规格','购买数量','购买单价（元）','商品金额（元）'],detailRecords(value).map(r=>[r.id,r.productName||r.name||r.productId,r.skuName||r.spec||r.skuId,r.quantity,r.unitPrice??r.price,r.amount]));}
function orderItemControl(item={}){
 const choices=adminProducts(commerce(),state()).filter(p=>!medical(p)).flatMap(p=>p.skus.map(s=>[p.productId+'|'+s.skuId,p.name+' / '+s.skuName])),current=(item.productId||'')+'|'+(item.skuId||'');
 if(item.productId&&!choices.some(([id])=>id===current))choices.push([current,(item.productName||item.name||'')+' / '+(item.skuName||item.skuId||'')]);
 return '<tr data-order-item="'+e(item.id||'')+'"><td>'+select('商品及规格','orderItemSku',[['','请选择商品规格'],...choices],current)+'</td><td>'+field('购买数量','orderItemQuantity',item.quantity??'','number')+'</td><td>'+field('购买单价（元）','orderItemPrice',item.unitPrice??item.price??'','number')+'</td><td>'+field('商品金额（元）','orderItemAmount',item.amount??'','number')+'</td></tr>';
}
function orderItemsEditor(value,readonly){if(readonly)return orderItemsDetail(value);return '<section class="field" style="grid-column:1/-1"><h3>购买商品明细</h3><div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr><th>商品及规格</th><th>购买数量</th><th>购买单价（元）</th><th>商品金额（元）</th></tr></thead><tbody data-order-items>'+detailRecords(value).map(orderItemControl).join('')+'</tbody></table></div>'+btn('添加商品','order','','add-order-item')+'</section>';}
function orderVouchersDetail(value){return readonlyDetailTable('订单权益明细',['权益记录号','权益项目','所属客户','关联商品记录号','权益券码','数量／总次数','状态'],detailRecords(value).map(r=>[r.id,r.productName||r.name,r.customerId,r.orderItemId,r.code,r.quantity??r.total,r.status]));}
function rawControls(kind,row,readonly){return '<div class="grid2">'+defs[kind].fields.filter(f=>!(kind==='package'&&f.key==='composition'&&!readonly)).map(({key,label:baseLabel,type})=>{
 const name='proto_'+key;
 const label=kind==='order'&&key==='deliveryMethod'&&readonly?pcOrderDeliveryLabel(row.deliveryMethod):baseLabel;
 if(kind==='order'&&['paymentMethod','paidAt'].includes(key))return readonly?field(label,name,row[key]??'','text',{readonly:true}):'';
 if(kind==='order'&&readonly&&key==='deliveryMethod')return field(label,name,pcOrderDeliveryValue(row[key]),'text',{readonly:true});
 if(kind==='order'&&readonly&&key==='totalAmount'&&row.healthBeansPaid!=null)return field('订单金额',name,row.healthBeansPaid+'健康豆','text',{readonly:true});
 if(kind==='order'&&key==='items')return orderItemsEditor(row[key],readonly);
 if(kind==='order'&&key==='vouchers')return orderVouchersDetail(row[key]);
 if(kind==='order'&&key==='salesItems')return readonlyDetailTable('购买时组成快照',['商品／服务包','规格','数量','购买单价（元）','商品金额（元）'],detailRecords(row[key]).map(r=>[r.productName||r.name,r.skuName||r.spec,r.quantity,r.unitPrice??r.price,r.amount]));
 if(kind==='order'&&key==='deliveries')return readonlyDetailTable('已有逐次交付记录',['交付商品','交付数量','时间','物流公司','物流单号'],detailRecords(row[key]).map(r=>[r.productName||r.orderItemId,r.quantity,r.createdAt||r.date,r.carrier,r.trackingNo]));
 if(key==='defaultSkuId'){const p=a(commerce().products).find(p=>p.id===row.productId),skus=a(p?.skus),id=defaultSkuId({...p,defaultSkuId:p?.defaultSkuId??skus[0]?.id});return readonly?field(label,name,skus.find(s=>s.id===id)?.name||'待设置','text',{readonly:true}):select(label,name,[['','请选择默认规格'],...skus.map(s=>[s.id,s.name])],id||'');}
 if(key==='deliveryItemId'&&kind==='order'&&!readonly)return select(label,name,[['','请选择本订单商品'],...a(row.items).map(i=>[i.id,(i.productName||i.name||i.productId)+' / '+(i.skuName||i.skuId||'')])],row[key]||'');
 if(!readonly&&key==='productId'&&['coupon','stock'].includes(kind))return select(label,name,[['','请选择商品'],...adminProducts(commerce(),state()).filter(p=>kind==='stock'?p.kind==='实物商品':!medical(p)).map(p=>[p.productId,p.name])],row[key]||'');
 if(!readonly&&key==='skuId'&&['coupon','stock'].includes(kind))return select(label,name,[['','请选择规格'],...a(adminProducts(commerce(),state()).find(p=>p.productId===row.productId)?.skus).map(s=>[s.skuId,s.skuName])],row[key]||'');
 if(!readonly&&['locationId','storeId'].includes(key))return select(label,name,[['','请选择位置'],...(key==='locationId'?[['central','总仓']]:[]),...a(commerce().stores).map(s=>[s.id,s.name])],row[key]||'');
 if(!readonly&&key==='productIds'&&kind==='external'){const selected=Array.isArray(row[key])?row[key]:String(row[key]||'').split(/[,，、\s]+/);return '<fieldset class="field" style="grid-column:1/-1"><legend>关联商品</legend><div class="grid2">'+adminProducts(commerce(),state()).map(p=>'<label class="checkbox"><input type="checkbox" name="proto_productIds" value="'+e(p.productId)+'" '+(selected.includes(p.productId)?'checked':'')+'><span>'+e(p.name)+'</span></label>').join('')+'</div></fieldset>';}
 if(key==='productIds'&&kind==='category'&&!readonly){const selected=Array.isArray(row[key])?row[key]:v(row[key]).split(/[,，、\s]+/);return '<fieldset class="field" style="grid-column:1/-1"><legend>'+e(label)+'</legend><div class="grid2">'+a(commerce().products).filter(p=>!row.saleType||(p.saleType==='package'?'套餐':'单品')===row.saleType).map(p=>'<label class="checkbox"><input type="checkbox" name="'+name+'" value="'+e(p.id)+'" '+(selected.includes(p.id)?'checked':'')+'><span>'+e(p.name)+'</span></label>').join('')+'</div></fieldset>';}
 if(Array.isArray(type))return '<label class="field"><span>'+e(label)+'</span><select name="'+name+'" '+(readonly?'disabled':'')+'>'+[...new Set([...type,...(row[key]?[v(row[key])]:[])])].map(o=>'<option value="'+e(o)+'" '+(o===v(row[key])?'selected':'')+'>'+e((kind==='order'&&key==='deliveryMethod'?pcOrderDeliveryValue(o):o)||'未填写')+'</option>').join('')+'</select></label>';
 if(key==='kairuisiProductId'&&!readonly)return select(label,name,[['','请选择已有商品'],...a(commerce().products).map(p=>[p.id,p.name])],row[key]||'');
 if(key==='customerId'&&!readonly)return select(label,name,[['','请选择客户'],...a(context.patients).map(p=>[p.id,(String(p.name||'').trim()||'姓名待补充')+' · '+pcDisplayNumber(p.id)])],row[key]||'');
 return field(label,name,v(row[key]),type,{readonly}).replace('class="field"','class="field"'+(type==='textarea'?' style="grid-column:1/-1"':''));
 }).join('')+'</div>'+(kind==='package'&&!readonly?componentFields(row):'');}
function controls(kind,row,readonly){const saved=a(state()[kind]).some(r=>r.id===row.id),array=({product:'products[].skus[]',package:'products[].skus[]',category:'categories',coupon:'vouchers',claim:'vouchers',usage:'entitlementUsages|voucherUsages|usageRecords',service:'appointments',stock:'inventory|storeInventory|products[].skus',order:'orders',aftersale:'aftersales',external:'products'})[kind]||kind;return markBusinessFields(rawControls(kind,row,readonly),'commerce.'+kind,defs[kind].fields,key=>({actualStore:saved?'localStorage:'+KEY+'['+kind+']':'context.db.pcCommerce.'+array,sourceKind:saved?'ui-override':'commerce-projection',valuePath:'rows('+kind+').row.'+key}));}
export const PC_COMMERCE_BUSINESS_FIELDS=defs;
function open(kind,id,store,readonly=false,focus=''){
 const row=rows(kind).find(r=>r.id===id)||{storeId:store||''};
 if(row.patientCheckout)readonly=true;
 const image=row.image&&/^(https?:|assets\/|\/)/.test(row.image)?'<img class="commerce-product-thumbnail" src="'+e(row.image)+'" alt="'+e(row.name||'商品')+'">':'';
 const couponCustomer=kind==='coupon'&&['coupon:PMV000002','coupon:PMV000003'].includes(row.id)?'<div class="grid2 mb"><div class="field"><span>客户姓名</span><div class="pca-value">'+e(customerName(row.customerId))+'</div></div><div class="field"><span>客户编号</span><div class="pca-value">'+e(pcDisplayNumber(row.customerId))+'</div></div></div>':'';
 modal((readonly?'查看':'编辑')+' · '+defs[kind].title,'<div class="inline-actions mb">'+image+linked(row)+'</div>'+couponCustomer+'<form data-proto-commerce-form="'+kind+'" data-id="'+e(row.id||'')+'">'+controls(kind,row,readonly)+'<div class="form-actions">'+(readonly?'':'<button class="btn primary" type="submit">保存</button>')+'<button class="btn secondary" type="button" data-proto-commerce="close">'+(readonly?'关闭':'取消')+'</button></div></form>');bind(document.querySelector('#modal-root'));if(focus)document.querySelector('[name="proto_'+focus+'"]')?.focus();
}
function related(kind,row,filter){const rs=rows(kind).filter(filter);modal(kindNames[kind],'<div data-proto-commerce-related>'+businessTable(kindNames[kind],['编号','项目','时间','数量','操作'],rs.map(r=>({id:r.id,cells:[d(sourceKinds[kind].id(r)),d(sourceKinds[kind].name(r)),d(sourceKinds[kind].date(r)),d(sourceKinds[kind].quantity(r)),btn('详情',kind,r.id,'view')]})),'related-'+kind,'暂无已关联记录')+'</div>');bind(document.querySelector('#modal-root'));enhancePcUi(document.querySelector('#modal-root'));}
function refreshBlocks(root){const host=root.querySelector('.pc-content'),replacement=renderCommercePrototype(routeNow,context);if(host&&replacement!==null){host.innerHTML=replacement;mountCommercePrototype(root,routeNow,context);enhancePcUi(root);}}
function submitLegacyForm(form){
 const kind=form.dataset.protoCommerceForm,id=form.dataset.id||'prototype-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,5),old=rows(kind).find(r=>r.id===id)||{},record={...old,id},values=new FormData(form);
 for(const f of defs[kind].fields)if(f.key==='productIds'&&['category','external'].includes(kind))record[f.key]=values.getAll('proto_'+f.key);else if(values.has('proto_'+f.key))record[f.key]=v(values.get('proto_'+f.key));
 if(kind==='order'){
  record.items=[...form.querySelectorAll('[data-order-item]')].map((node,index)=>{const [productId,skuId]=node.querySelector('[name="orderItemSku"]').value.split('|'),previous=detailRecords(old.items).find(i=>i.id===node.dataset.orderItem)||{},p=adminProducts(commerce(),state()).find(p=>p.productId===productId),s=p?.skus.find(s=>s.skuId===skuId),same=previous.productId===productId&&previous.skuId===skuId;if(!productId||!skuId||medical(p)||medical(s))throw Error('请选择有效的非医疗商品规格');return {...previous,id:previous.id||id+'-item-'+index,productId,skuId,productName:same?previous.productName||previous.name:p?.name,skuName:same?previous.skuName||previous.spec:s?.skuName,kind:same?previous.kind:p?.kind==='虚拟服务'?'virtual':'physical',quantity:node.querySelector('[name="orderItemQuantity"]').value,unitPrice:node.querySelector('[name="orderItemPrice"]').value,amount:node.querySelector('[name="orderItemAmount"]').value};});
  for(const key of ['salesItems','vouchers','deliveries'])if(key in record)record[key]=parseCommerceRecords(record[key],defs.order.fields.find(f=>f.key===key)?.label);
 }
 if(kind==='package')record.composition=[...form.querySelectorAll('[data-commerce-component]')].map(node=>{const [productId,skuId]=node.querySelector('[name="componentProduct"]').value.split('|');return {productId,skuId,quantity:node.querySelector('[name="componentQuantity"]').value};});
 if(kind==='stock'||kind==='coupon'){const p=adminProducts(commerce(),state()).find(p=>p.productId===record.productId),sku=p?.skus.find(s=>s.skuId===record.skuId);if(!p||!sku||medical(p))throw Error('请选择有效的非医疗商品和规格');if(kind==='stock'&&p.kind!=='实物商品')throw Error('库存仅适用于实物商品');record.productName=p.name;record.skuName=sku.skuName;if(kind==='stock')record.storeId=record.locationId?.startsWith('store-')?record.locationId:'';}
 if(['order','aftersale','claim','usage','service'].includes(kind)&&!allowed().has(record.customerId))throw Error('请选择当前服务范围内的客户');
 save(kind,record);closeModal();refresh();toast('已保存');
}
function bind(root){if(!root)return;
 root.querySelectorAll('[data-proto-commerce]').forEach(b=>{if(b.dataset.protoBound)return;b.dataset.protoBound='1';b.addEventListener('click',()=>{const act=b.dataset.protoCommerce,kind=b.dataset.kind,id=b.dataset.record,store=b.dataset.store||'';
  if(act==='close'||act==='navigate'){closeModal();return;}
  if(act==='choose-kind'){const info=pageInfo(routeNow);modal('新增记录',select('记录类型','commerce-new-kind',info.types.map(k=>[k,kindNames[k]]),info.types[0])+btn('继续','','','new-kind'));bind(document.querySelector('#modal-root'));return;}
  if(act==='new-kind'){const kind=document.querySelector('[name="commerce-new-kind"]').value;open(kind,'','');return;}
  if(act==='add-component'){document.querySelector('[data-commerce-components]')?.insertAdjacentHTML('beforeend',componentRow());bind(document.querySelector('#modal-root'));return;}
  if(act==='remove-component'){b.closest('[data-commerce-component]')?.remove();return;}
  if(act==='add-order-item'){document.querySelector('[data-order-items]')?.insertAdjacentHTML('beforeend',orderItemControl());enhancePcUi(document.querySelector('#modal-root'));return;}
  const row=rows(kind).find(r=>r.id===id)||{};
  if(act==='image'){modal(row.name||'商品原图','<img class="report-original" src="'+e(row.image)+'" alt="'+e(row.name||'商品')+'">');return;}
  if(act==='more'){const extra=kind==='order'?btn('登记交付',kind,id,'delivery')+btn('查看订单权益',kind,id,'order-claims'):kind==='service'?btn('登记到店',kind,id,'arrive',store)+btn('登记离店',kind,id,'leave',store)+btn('记录实际服务',kind,id,'service-record',store)+btn('本次权益使用',kind,id,'related-usage',store):kind==='claim'?btn('逐次使用记录',kind,id,'claim-usages'):'';modal('更多操作','<div class="inline-actions">'+extra+btn('查看详情',kind,id,'view',store)+(!(store&&kind==='stock')?btn('编辑资料',kind,id,'edit',store)+btn('删除',kind,id,'delete',store):'')+'</div>');bind(document.querySelector('#modal-root'));return;}
  if(act==='delivery'){open(kind,id,store,false,'deliveryQuantity');return;}
  if(['arrive','leave','service-record'].includes(act)){open(kind,id,store,false,act==='arrive'?'arrivedAt':act==='leave'?'leftAt':'actualStart');return;}
  if(act==='order-claims'){related('claim',row,r=>r.orderId===row.orderId);return;}
  if(act==='related-usage'){related('usage',row,r=>r.appointmentId===row.appointmentId);return;}
  if(act==='claim-usages'){related('usage',row,r=>r.voucherId===row.voucherId||!!row.reference&&r.reference===row.reference);return;}
  if(act==='delete'){modal('删除记录','<p>确认删除？</p><div class="form-actions">'+btn('删除',kind,id,'delete-confirm')+'<button class="btn secondary" type="button" data-proto-commerce="close">取消</button></div>');bind(document.querySelector('#modal-root'));return;}
  if(act==='delete-confirm'){save(kind,{id,deleted:true});closeModal();refresh();toast('已删除');return;}
  open(kind,id,store,act==='view');
 });});
 root.querySelectorAll('form[data-proto-commerce-form]').forEach(form=>{
  if(form.dataset.protoBound)return;form.dataset.protoBound='1';
  const productSelect=form.querySelector('[name="proto_productId"]'),skuSelect=form.querySelector('[name="proto_skuId"]');
  if(productSelect&&skuSelect)productSelect.addEventListener('change',()=>{skuSelect.innerHTML='<option value="">请选择规格</option>'+a(adminProducts(commerce(),state()).find(p=>p.productId===productSelect.value)?.skus).map(s=>'<option value="'+e(s.skuId)+'">'+e(s.skuName)+'</option>').join('');enhancePcUi(root);});
  form.addEventListener('submit',ev=>{ev.preventDefault();try{submitLegacyForm(form);}catch(error){toast(error.message);}});
 });
}
const ops={'shop-column':['category','commerce/display'],'external-shop':['external','commerce/products'],'coupon-edit':['coupon','commerce/coupons'],'store-service':['service','stores/store-a/appointments']};
const adminBridge=()=>({rows,open,more:(kind,id)=>{const control=document.createElement('button');control.dataset.protoCommerce='more';control.dataset.kind=kind;control.dataset.record=id;const host=document.createElement('div');host.append(control);bind(host);control.click();}});
export function renderCommercePrototype(route,ctx){context=ctx;routeNow=route;const [path,query='']=String(route).split('?'),params=new URLSearchParams(query),op=ops[path.replace('page-requirements/','')];
 const admin=renderCommerceAdmin(route,ctx,adminBridge());if(admin!==null)return admin;
 if(path==='page-requirements/shop-column')return renderCommerceAdmin('commerce/display',ctx,adminBridge());
 if(path.startsWith('page-requirements/')&&op){const from=params.get('from')||op[1],store=from.startsWith('stores/')?from.split('/')[1]:'';return '<div class="pc-title"><h1>'+e(defs[op[0]].title)+'</h1><a class="btn secondary" href="#'+e(from)+'">返回列表</a></div>'+unifiedList({title:defs[op[0]].title,types:[op[0]],store,initial:''});}
 const info=pageInfo(route);if(!info)return null;
 const rename=info.store?'<button type="button" class="btn secondary" data-act="pc-store-rename" data-id="'+e(info.store)+'">修改门店名称</button>':'';
 return '<div class="'+(info.store?'pc-store':'pc-commerce')+'" data-proto-commerce-page><div class="pc-title"><h1>'+e(info.title)+'</h1>'+rename+'</div>'+unifiedList(info)+'</div>';
}
export function mountCommercePrototype(root,route,ctx){context=ctx;routeNow=route;refresh=()=>refreshBlocks(root);if(root.querySelector('[data-pc-commerce-admin]')){enhancePcUi(root);mountCommerceAdmin(root,route,ctx,adminBridge(),refresh);return;}if(!root.querySelector('[data-proto-commerce-page],[data-proto-commerce-unified]'))return;bind(root);}
