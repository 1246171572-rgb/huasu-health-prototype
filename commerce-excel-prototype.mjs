import {COMMERCE_SOURCE_PRODUCTS} from './commerce-source-data.mjs?v=20261028c';
import {separateCatalogCategoryScopes} from './commerce-category-model.mjs';

export const CATALOGUE_SOURCE_FILE='华溯技术部产品库表0806.xlsx';
const SOURCE_VERSION='20261028-0806-only-a-packages-v1';
const SOURCE_KEYS=['sourceProductName','sourceClassification','coreDescription','indications','conditions','contraindications','productClassification','usageScenario','purchaseUrl','recommendationPriority','notes'];
const sourceFields=row=>Object.fromEntries(SOURCE_KEYS.map(key=>[key,String(row[key]??'')]));
const sourceGroups=()=>{
 const groups=new Map();
 for(const row of COMMERCE_SOURCE_PRODUCTS){const group=groups.get(row.sourceProductName)||[];group.push(row);groups.set(row.sourceProductName,group);}
 // The user explicitly confirmed merged A groups as packages and B entries as singles.
 return [...groups.entries()].filter(([,rows])=>rows.length>1);
};
export function isExternalSourceProduct(row){
 return /医生诊断|正规处方|指定医院|医嘱/.test(row?.usageScenario||'')||/医疗器械|医疗服务/.test(row?.productClassification||'');
}
export function visibleCatalogProducts(shop,saleType){
 return (shop.products||[]).filter(product=>!product.prototypeHidden&&(!saleType||(product.saleType||'single')===saleType));
}
export function refreshProductConfiguration(product){
 const skus=product.skus||[];
 product.pricePending=!skus.some(sku=>sku.price!==''&&sku.price!==null&&sku.price!==undefined&&Number.isFinite(Number(sku.price))&&Number(sku.price)>=0);
 product.specificationPending=!skus.some(sku=>String(sku.name||'').trim())&&!String(product.pendingSkuName||'').trim();
 return product;
}
function categories(){
 return [...new Set(COMMERCE_SOURCE_PRODUCTS.map(row=>row.productClassification))].map((name,index)=>({id:'cat-excel-class-'+(index+1),name,enabled:true})).concat({id:'cat-source',name:'待分类',enabled:true});
}
function singleFromSource(row,classificationIds){
 const external=isExternalSourceProduct(row),original=sourceFields(row);
 return refreshProductConfiguration({id:'excel-product-'+row.sourceRow,name:row.name,saleType:'single',kind:external?'virtual':'physical',categoryId:classificationIds.get(row.productClassification),status:'下架',medicalGrade:external,externalOnly:external,requiresHospital:external,description:'',externalUrl:row.purchaseUrl||'',coverImage:'',components:[],skus:[],sourceFields:structuredClone(original),sourceOriginalFields:structuredClone(original),sourceProductId:row.id,sourceRow:row.sourceRow,sourceWorkbook:CATALOGUE_SOURCE_FILE,source:'Excel商品资料'});
}
function packageFromSource(name,rows,classificationIds){
 const common=Object.fromEntries(SOURCE_KEYS.map(key=>[key,rows.every(row=>row[key]===rows[0][key])?String(rows[0][key]??''):'']));
 const external=rows.some(isExternalSourceProduct),classification=common.productClassification;
 return refreshProductConfiguration({id:'excel0806-package-'+rows[0].sourceRow,name,saleType:'package',kind:external?'virtual':'physical',categoryId:classificationIds.get(classification)||'cat-source',status:'下架',medicalGrade:external,externalOnly:external,requiresHospital:external,description:'',externalUrl:'',coverImage:'',skus:[],components:rows.map(row=>({productId:'excel-product-'+row.sourceRow,sourceRow:row.sourceRow,quantity:null,quantityPending:true})),sourceFields:common,sourceWorkbook:CATALOGUE_SOURCE_FILE,sourceRows:rows.map(row=>row.sourceRow),sourceRange:'Sheet1!A'+rows[0].sourceRow+':B'+rows.at(-1).sourceRow,sourcePackageGroup:true,source:'Excel A列套餐分组（用户确认）'});
}
export function syncExcelPrototypeCatalog(shop){
 shop.products??=[];
 const originalCategories=categories(),classificationIds=new Map(originalCategories.map(category=>[category.name,category.id]));
 if(shop.catalogueSourceVersion!==SOURCE_VERSION){
  // Replace mixed prototype fixtures once; never consult a second workbook.
  shop.products=COMMERCE_SOURCE_PRODUCTS.map(row=>singleFromSource(row,classificationIds)).concat(sourceGroups().map(([name,rows])=>packageFromSource(name,rows,classificationIds)));
  shop.categories=originalCategories;
  const allowed=new Set(shop.products.map(product=>product.id));
  shop.planCommerce=(shop.planCommerce||[]).filter(row=>allowed.has(row.productId));
  shop.combinationRules=(shop.combinationRules||[]).filter(row=>allowed.has(row.productId)&&allowed.has(row.otherProductId));
  const exampleOrders=new Set(['PCM20261022001','PCM20261022002','PCM20261022003','PCM20261022004']);
  shop.orders=(shop.orders||[]).filter(row=>!exampleOrders.has(row.id));
  for(const key of ['vouchers','fulfillments','aftersales'])shop[key]=(shop[key]||[]).filter(row=>!exampleOrders.has(row.orderId));
  shop.inventory=[];
  shop.storeInventory=[];
  shop.inventoryMovements=(shop.inventoryMovements||[]).filter(row=>allowed.has(row.productId));
  delete shop.completeExcelCatalogueVersion;
  shop.catalogueSourceVersion=SOURCE_VERSION;
 }
 for(const category of originalCategories)if(!shop.categories.some(value=>value.id===category.id))shop.categories.push(category);
 for(const row of COMMERCE_SOURCE_PRODUCTS)if(!shop.products.some(product=>product.id==='excel-product-'+row.sourceRow))shop.products.push(singleFromSource(row,classificationIds));
 for(const [name,rows] of sourceGroups())if(!shop.products.some(product=>product.id==='excel0806-package-'+rows[0].sourceRow))shop.products.push(packageFromSource(name,rows,classificationIds));
 shop.sourceProducts=structuredClone(COMMERCE_SOURCE_PRODUCTS);
 shop.sourceWorkbook=CATALOGUE_SOURCE_FILE;
 shop.excelCatalogueVersion=SOURCE_VERSION;
 for(const product of shop.products)refreshProductConfiguration(product);
 return separateCatalogCategoryScopes(shop);
}
