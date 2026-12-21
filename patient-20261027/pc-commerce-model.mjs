// Independent, local PC catalogue Mock. No patient records, enrolment or payment integration.
const DEMO_DATE='2026-10-22';
const text=value=>typeof value==='string'?value.trim():'';
const copy=value=>structuredClone(value);
const amount=value=>Math.round(value*100)/100;
const nonmedical=value=>!value?.medicalGrade&&!value?.requiresHospital&&!value?.externalOnly&&value?.serviceGrade!=='医疗级'&&value?.type!=='医疗服务';
function product(id,name,kind,price,stock,skuName){return {id,name,kind,status:'上架',medicalGrade:false,description:'',skus:[{id:id+'-sku',name:skuName,price,stock}],source:'PC独立Mock'};}
function mockOrder(id,customer,paymentStatus,items,date=DEMO_DATE){
 return {id,customerId:customer.id,customerName:customer.name||'客户',createdAt:date,paymentStatus,totalAmount:amount(items.reduce((sum,item)=>sum+item.amount,0)),items,source:'PC独立Mock'};
}
function orderItem(id,p,quantity){const sku=p.skus[0];return {id,productId:p.id,skuId:sku.id,productName:p.name,skuName:sku.name,kind:p.kind,quantity,unitPrice:sku.price,amount:amount(sku.price*quantity)};}
function mockVoucher(id,order,item,code,status){return {id,orderId:order.id,orderItemId:item.id,customerId:order.customerId,customerName:order.customerName,productId:item.productId,skuId:item.skuId,productName:item.productName,skuName:item.skuName,kind:item.kind,quantity:item.quantity,code,status,fulfillmentOptions:item.kind==='physical'?['发货','自提']:['使用'],source:'PC独立Mock'};}

// Add only missing display examples; existing edits, inventory and order snapshots stay intact.
function includeCommerceViewExamples(db,commerce){
 const samples={
  PCM20261022001:{deliveryMethod:'快递发货',fulfillmentStatus:'部分发货',delivery:{address:'深圳市南山区示例收货地址',carrier:'顺丰速运',trackingNo:'SFMOCK20261022001',store:''}},
  PCM20261022002:{deliveryMethod:'服务使用',fulfillmentStatus:'待使用',delivery:{address:'',carrier:'',trackingNo:'',store:'健康服务中心'}},
  PCM20261022003:{deliveryMethod:'快递发货',fulfillmentStatus:'待付款',delivery:{address:'深圳市南山区示例收货地址',carrier:'',trackingNo:'',store:''}},
  PCM20261022004:{deliveryMethod:'门店自提',fulfillmentStatus:'已提货',delivery:{address:'',carrier:'',trackingNo:'',store:'健康服务中心'}}
 };
 for(const order of commerce.orders){
  const sample=samples[order.id];if(!sample)continue;
  const customer=(db.patients||[]).find(row=>row.id===order.customerId);
  for(const key of ['deliveryMethod','fulfillmentStatus'])if(!Object.hasOwn(order,key))order[key]=sample[key];
  order.delivery??={};
  const delivery={recipient:order.customerName||customer?.name||'演示客户',phone:customer?.phone||'13900000001',...sample.delivery};
  for(const [key,value] of Object.entries(delivery))if(!Object.hasOwn(order.delivery,key))order.delivery[key]=value;
 }
 if(!Array.isArray(commerce.aftersales)){
  commerce.aftersales=[];
  const cases=[
   {id:'pcma-001',orderId:'PCM20261022001',itemId:'pcmi-002',quantity:2,reason:'未发货商品不再需要，申请退款',status:'待处理',createdAt:DEMO_DATE,handlingResult:'待客服核对未发货商品及申请金额'},
   {id:'pcma-002',orderId:'PCM20261022001',itemId:'pcmi-001',quantity:1,reason:'收到商品后发现壶盖破损，申请退货退款',status:'待退货',createdAt:DEMO_DATE,handlingResult:'已登记退货申请，待客户寄回商品'},
   {id:'pcma-003',orderId:'PCM20261022004',itemId:'pcmi-006',quantity:1,reason:'自提后发现商品包装破损，申请退货退款',status:'已完成',createdAt:DEMO_DATE,handlingResult:'退货退款完成结果已登记（模拟记录，未执行真实退款）'}
  ];
  for(const entry of cases){
   const order=commerce.orders.find(row=>row.id===entry.orderId),item=order?.items?.find(row=>row.id===entry.itemId&&row.kind==='physical');
   if(!item||order.paymentStatus!=='已付款'||entry.quantity>item.quantity)continue;
   const {itemId,...data}=entry;
   commerce.aftersales.push({...data,customerId:order.customerId,customerName:order.customerName,productName:item.productName,requestedAmount:amount(item.unitPrice*entry.quantity),source:'PC独立Mock'});
  }
 }
 return commerce;
}

export function ensureCommerce(db){
 if(!db||typeof db!=='object')throw Error('未找到商城展示数据');
 if(db.pcCommerce&&typeof db.pcCommerce==='object'){
  for(const key of ['products','orders','vouchers','fulfillments','inventoryMovements'])if(!Array.isArray(db.pcCommerce[key]))db.pcCommerce[key]=[];
  db.pcCommerce.sequence??=1;return includeCommerceViewExamples(db,db.pcCommerce);
 }
 const products=[product('pcm-happiness','幸福舱','virtual',129,null,'30分钟／次'),product('pcm-nutrition','饮食咨询','virtual',99,null,'30分钟／次'),product('pcm-oil','控油计量壶','physical',39,32,'500mL／只'),product('pcm-grain','杂粮组合','physical',69,25,'1.5kg／组')];
 const commerce={version:1,source:'PC独立Mock',sequence:1,products,orders:[],vouchers:[],fulfillments:[],inventoryMovements:[]};
 const customers=(db.patients||[]).filter(row=>row?.id);
 if(customers.length){
  const a=customers[0],b=customers[1]||a;
  const first=mockOrder('PCM20261022001',a,'已付款',[orderItem('pcmi-001',products[2],1),orderItem('pcmi-002',products[3],2)]);
  const second=mockOrder('PCM20261022002',b,'已付款',[orderItem('pcmi-003',products[0],2),orderItem('pcmi-004',products[1],1)]);
  const third=mockOrder('PCM20261022003',a,'待付款',[orderItem('pcmi-005',products[2],2)]);
  const fourth=mockOrder('PCM20261022004',b,'已付款',[orderItem('pcmi-006',products[3],1)],'2026-10-21');
  commerce.orders.push(first,second,third,fourth);
  commerce.vouchers.push(mockVoucher('pcmv-001',first,first.items[0],'82001001','已发货'),mockVoucher('pcmv-002',first,first.items[1],'82001002','待履约'),mockVoucher('pcmv-003',second,second.items[0],'82002001','待使用'),mockVoucher('pcmv-004',second,second.items[1],'82002002','待使用'),mockVoucher('pcmv-006',fourth,fourth.items[0],'82004001','已核销'));
  commerce.fulfillments.push({id:'pcmf-001',type:'发货',orderId:first.id,orderItemId:first.items[0].id,voucherId:'pcmv-001',customerId:a.id,productName:first.items[0].productName,skuName:first.items[0].skuName,quantity:1,carrier:'顺丰速运',trackingNo:'SFMOCK20261022001',status:'已发货',date:DEMO_DATE,operator:'陈晓敏',source:'PC独立Mock'},{id:'pcmf-002',type:'自提核销',orderId:fourth.id,orderItemId:fourth.items[0].id,voucherId:'pcmv-006',customerId:b.id,productName:fourth.items[0].productName,skuName:fourth.items[0].skuName,quantity:1,pickupCode:'82004001',location:'健康服务中心',status:'已核销',date:'2026-10-21',operator:'陈晓敏',source:'PC独立Mock'});
 }
 db.pcCommerce=commerce;return includeCommerceViewExamples(db,commerce);
}

export function saveCommerceProduct(db,draft){
 if(!draft||!nonmedical(draft))throw Error('医疗级项目仅衔接互联网医院，不纳入本地商品配置');
 const name=text(draft.name),kind=draft.kind,status=draft.status||'下架';
 if(!name||!['physical','virtual'].includes(kind)||!['上架','下架'].includes(status))throw Error('请核对商品名称、类型和上下架状态');
 if(!Array.isArray(draft.skus)||!draft.skus.length)throw Error('请至少填写一项SKU规格');
 const cleaned=draft.skus.map(sku=>{
  if(!nonmedical(sku))throw Error('医疗级项目不纳入本地SKU');
  const skuName=text(sku.name),price=Number(sku.price),stock=kind==='physical'?Number(sku.stock):null;
  if(!skuName||sku.price===''||!Number.isFinite(price)||price<0||!Number.isSafeInteger(Math.round(price*100))||Math.abs(price*100-Math.round(price*100))>1e-7)throw Error('请填写规格和有效售价，金额最多两位小数');
  if(kind==='physical'&&(sku.stock===''||!Number.isSafeInteger(stock)||stock<0))throw Error('实物库存须为非负整数');
  return {...(text(sku.id)?{id:text(sku.id)}:{}),name:skuName,price:amount(price),stock};
 });
 const names=cleaned.map(sku=>sku.name),ids=cleaned.map(sku=>sku.id).filter(Boolean);
 if(new Set(names).size!==names.length||new Set(ids).size!==ids.length)throw Error('同一商品的SKU规格和编号不能重复');
 const commerce=ensureCommerce(db),id=text(draft.id),existing=id?commerce.products.find(row=>row.id===id):null;
 if(id&&!existing)throw Error('未找到当前商品');
 if(existing&&existing.kind!==kind&&commerce.orders.some(order=>order.items.some(item=>item.productId===id)))throw Error('已有订单的商品不可切换实物／虚拟类型');
 const assigned=id||'pcm-product-'+commerce.sequence;
 const value={id:assigned,name,kind,status,medicalGrade:false,description:text(draft.description),skus:cleaned.map((sku,index)=>({...sku,id:sku.id||assigned+'-sku-'+(index+1)})),source:'PC独立Mock'};
 if(new Set(value.skus.map(sku=>sku.id)).size!==value.skus.length)throw Error('SKU编号不能重复');
 if(existing)commerce.products[commerce.products.indexOf(existing)]=value;else{commerce.products.push(value);commerce.sequence++;}
 return copy(value);
}

export function adjustCommerceStock(db,change){
 const commerce=ensureCommerce(db),product=commerce.products.find(row=>row.id===change?.productId),sku=product?.skus.find(row=>row.id===change?.skuId);
 if(!product||!sku)throw Error('未找到当前商品规格');
 if(!nonmedical(product)||product.kind!=='physical')throw Error('仅实物商品可调整本地库存');
 const absolute=Object.hasOwn(change,'stock'),input=absolute?change.stock:change.delta;
 if(input===''||input===null||input===undefined||!Number.isSafeInteger(Number(input)))throw Error('库存须为整数');
 const next=absolute?Number(input):sku.stock+Number(input);
 if(!Number.isSafeInteger(next)||next<0)throw Error('库存不能小于零');
 const before=sku.stock,record={id:'pcms-'+commerce.sequence++,productId:product.id,skuId:sku.id,productName:product.name,skuName:sku.name,before,delta:next-before,after:next,reason:text(change.reason)||'库存调整',operator:text(change.operator)||'陈晓敏',date:text(change.date)||DEMO_DATE,source:'PC独立Mock'};
 sku.stock=next;commerce.inventoryMovements.unshift(record);return copy(record);
}
