// Read-only PC single-product presentation. No business-store initialization or transaction sync.
import {PATIENT_PC_PRODUCT_NAMES} from './patient-shop-pc-products.mjs';
import {SHOP_REFERENCE_PRODUCTS} from './commerce-shop-snapshot.mjs';

// Confirmed PC type -> patient category; package membership never replaces a single product.
const categoryBySource={
 '医疗器械、智能硬件':'hardware',
 '健康食品':'food',
 '健康食品、膳食补剂':'food',
 '健康食品与膳食补剂':'food',
 '健康家电':'life',
 '保健用品':'clean'
};
// Independent, user-authorized UI points; these values are not calculated from cash prices.
const mockSkuPoints={
 'excel-product-10':[9800,12800,16800],
 'excel-product-11':[3600,2200],
 'excel-product-12':[4200],
 'excel-product-13':[680,880,880,680],
 'excel-product-14':[480,680],
 'excel-product-15':[6800],
 'excel-product-16':[2600],
 'excel-product-17':[1200],
 'excel-product-18':[360],
 'excel-product-19':[360],
 'excel-product-20':[2800,5200]
};
export const PATIENT_PC_SHOP_PRODUCTS=PATIENT_PC_PRODUCT_NAMES.concat([{id:'excel-product-21',sourceCategory:'保健用品'},{id:'excel-product-22',sourceCategory:'保健用品'}]).map(source=>{
 const reference=SHOP_REFERENCE_PRODUCTS.find(row=>row.localProductId===source.id);
 const category=categoryBySource[source.sourceCategory];
 if(!reference||!category)throw new Error('PC单品展示资料或分类映射缺失：'+source.id);
 const skus=reference.skus.map(({id,name,unit,price,pointsPrice},index)=>({id,name,unit,price,pointsPrice:pointsPrice??mockSkuPoints[source.id]?.[index]??600}));
 return {
  id:source.id,category,saleType:'single',
  defaultSkuId:reference.defaultSkuId||skus[0]?.id||null,
  name:source.id==='excel-product-10'?'幸福舱':reference.name,
  mallNamePending:false,price:skus[0]?.price??null,pointsPrice:skus[0]?.pointsPrice??null,
  unit:reference.unit,image:reference.coverImage,skus,specs:skus.map(sku=>sku.name),
  description:category==='life'?'家用生活设备，按商品说明使用。':'',medicalGrade:false
 };
});

// Browser-only non-medical service products, using the existing single-product flow.
PATIENT_PC_SHOP_PRODUCTS.push(...[
 ['clinic','门诊陪诊服务',199,'到院引导、候诊陪同与就诊流程协助。'],
 ['check','检查陪同服务',169,'检查路线引导、现场陪同与取报告协助。'],
].map(([key,name,price,description])=>{
 const skus=[1,3,6].map(count=>({id:'accompany-'+key+'-'+count,name:count+'次陪诊',unit:'份',price:price*count,pointsPrice:0}));
 return {id:'accompany-service-'+key,category:'accompany',saleType:'single',defaultSkuId:skus[0].id,name,price,unit:'份',image:'assets/patient-preview/accompany-doctor.svg',skus,specs:skus.map(s=>s.name),description,medicalGrade:false};
}));
