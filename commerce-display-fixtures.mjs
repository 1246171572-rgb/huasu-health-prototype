import {SHOP_REFERENCE_PRODUCTS} from './commerce-shop-snapshot.mjs';

// Local catalogue display values. Original supplier records and images are retained.
export function completeCatalogueDisplay(shop){
 for(const product of shop.products)if(product.id==='excel-product-4'&&['三氧血','三氧血疗法','三氧自体血疗法'].includes(product.name))product.name='血管养护';
 if(shop.displayFixtureVersion===1)return shop;
 for(const product of shop.products){
  const reference=SHOP_REFERENCE_PRODUCTS.find(row=>row.localProductId===product.id);
  if(!reference)continue;
  product.unit ||= reference.unit;
  product.coverImage ||= reference.coverImage;
  product.description ||= reference.externalMedical?'院方服务项目，由院方确认服务详情。':'查看商品规格、包装与使用说明。';
  // Keep medical services out of local checkout and inventory.
  product.medicalGrade=reference.externalMedical;
  product.externalOnly=reference.externalMedical;
  product.requiresHospital=reference.externalMedical;
  product.kind=reference.externalMedical?'virtual':'physical';
  if(!product.skus?.length){
   product.skus=reference.skus.map((sku,i)=>({...sku,stock:reference.externalMedical?null:36+i*12}));
   if(!reference.externalMedical){
    shop.inventory??=[];
    for(const sku of product.skus)if(!shop.inventory.some(row=>row.skuId===sku.id)){
     const quantities=[sku.stock-12,3,3,3,3];
     ['central','store-a','store-b','store-c','store-d'].forEach((locationId,i)=>shop.inventory.push({id:locationId+'-'+sku.id,skuId:sku.id,productId:product.id,locationId,quantity:quantities[i]}));
    }
   }
  }
  if(!product.catalogPresentation)product.status='上架';
 }
 for(const product of shop.products.filter(p=>p.saleType==='package')){
  const parts=(product.components||[]).map(part=>{
   const p=shop.products.find(row=>row.id===part.productId),sku=p?.skus?.find(row=>row.id===part.skuId)||p?.skus?.[0];
   return {...part,skuId:sku?.id,quantity:part.quantity??1,quantityPending:false};
  });
  product.components=parts;
  product.mallPackageName ||= ({'excel0806-package-4':'院方综合养护服务','excel0806-package-10':'家庭健康设备组合','excel0806-package-21':'日常健康用品组合','excel0806-package-24':'日常营养补给组合'})[product.id]||product.name;
  product.unit ||= '套';
  const children=parts.map(part=>shop.products.find(row=>row.id===part.productId));
  product.coverImage ||= children.find(row=>row?.coverImage)?.coverImage||'';
  product.medicalGrade=children.some(row=>row?.medicalGrade);
  product.externalOnly=product.medicalGrade;product.requiresHospital=product.medicalGrade;
  product.kind=product.medicalGrade?'virtual':'physical';
  if(!product.skus?.length)product.skus=[{id:product.id+'-standard',name:'标准组合',unit:'套',price:parts.reduce((sum,part)=>{const p=shop.products.find(row=>row.id===part.productId);return sum+Number(p?.skus?.find(s=>s.id===part.skuId)?.price||0)*part.quantity;},0),stock:product.medicalGrade?null:12,serviceCount:1}];
  product.description ||= product.medicalGrade?'服务详情与费用以院方确认内容为准。':'组合包含所列单品，各一份。';
  product.status='上架';
 }
 shop.displayFixtureVersion=1;
 return shop;
}

export function completeCommerceRecords(shop){
 if(shop.recordFixtureVersion===1)return shop;
 shop.orders??=[];
 for(const [index,productId,status] of [[0,'excel-product-23','已完成'],[1,'excel-product-25','待发货'],[2,'excel-product-21','待提货']]){
  const product=shop.products.find(p=>p.id===productId),sku=product?.skus?.[0];
  if(!sku||product.medicalGrade)continue;
  const reference=SHOP_REFERENCE_PRODUCTS.find(p=>p.localProductId===productId);
  const id='HS20261103000'+(index+1),quantity=index===1?2:1;
  if(shop.orders.some(order=>order.id===id))continue;
  const item={id:id+'-item-1',productId,skuId:sku.id,productName:reference.name,skuName:sku.name,kind:'physical',quantity,unitPrice:sku.price,amount:sku.price*quantity};
  shop.orders.push({id,customerId:'mobile-diabetes-preview',customerName:'李淑芬',createdAt:'2026-11-0'+(index+1)+' 09:30',paymentStatus:'已付款',deliveryMethod:index===2?'门店自提':'快递发货',fulfillmentStatus:status,totalAmount:item.amount,items:[item],delivery:{recipient:'李淑芬',phone:'13800000008',address:'上海市徐汇区健康路88号2栋301室',storeId:'store-a',storeName:'A门店',carrier:index===0?'顺丰速运':'',trackingNo:index===0?'SF103011030001':''},source:'商城'});
 }
 shop.recordFixtureVersion=1;return shop;
}
