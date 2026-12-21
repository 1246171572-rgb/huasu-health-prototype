import {completeCatalogueDisplay,completeCommerceRecords} from './commerce-display-fixtures.mjs';
import {syncInventory} from './commerce-inventory-model.mjs?v=20261028c';
import {syncExcelPrototypeCatalog,refreshProductConfiguration} from './commerce-excel-prototype.mjs?v=20261028c';
export {visibleCatalogProducts,isExternalSourceProduct} from './commerce-excel-prototype.mjs?v=20261028c';
import {COMMERCE_SOURCE_PRODUCTS} from './commerce-source-data.mjs?v=20261028c';
import {getTemplates} from './archive-indicator-config-model.mjs';
import {confirmedCareView} from './care-publication-model.mjs?v=20261028c';
export const SOURCE_FIELDS=[['sourceProductName','产品名'],['sourceClassification','分类'],['coreDescription','核心功效描述'],['indications','使用指征'],['conditions','适用病症'],['contraindications','使用禁忌'],['productClassification','产品分类'],['usageScenario','使用场景'],['purchaseUrl','购买链接'],['recommendationPriority','推荐优先级'],['notes','备注']];
export function ensureCatalog(s){
 s.categories??=[{id:'cat-physical',name:'日常用品',enabled:true},{id:'cat-service',name:'非医疗服务',enabled:true},{id:'cat-source',name:'原始资料待核对',enabled:true}];
 for(const p of s.products){p.saleType??='single';p.categoryId??=p.kind==='physical'?'cat-physical':'cat-service';p.components??=[];p.sourceFields??={};}
 s.planCommerce??=[];s.combinationRules??=[];s.sourceProducts??=structuredClone(COMMERCE_SOURCE_PRODUCTS);
 syncExcelPrototypeCatalog(s);
 completeCatalogueDisplay(s);
 completeCommerceRecords(s);
 syncInventory(s);return s;
}
export const commerceTemplates=()=>getTemplates();
export function componentRows(shop,product){
 if(product.saleType!=='package')return [];
 return (product.components||[]).map(c=>{const p=shop.products.find(p=>c.productId&&p.id===c.productId)||shop.products.find(p=>(p.skus||[]).some(s=>s.id===c.skuId));const sku=p?.skus?.find(s=>s.id===c.skuId);return {...c,product:p,sku};});
}
export function expandCommerceLines(shop,lines){
 const result=[];
 for(const line of lines){const p=shop.products.find(p=>p.id===line.productId),sku=p?.skus.find(s=>s.id===line.skuId);
  if(!p||!sku||p.status!=='上架'||p.medicalGrade||p.externalOnly||p.requiresHospital)throw Error('商品已下架或仅限外部院方购买');
  const parts=p.saleType==='package'?componentRows(shop,p):[{product:p,sku,quantity:1}];if(!parts.length)throw Error('套餐没有有效组成');
  for(const c of parts){if(!c.product||!c.sku||c.product.saleType==='package'||c.product.medicalGrade||c.product.externalOnly||c.product.requiresHospital||c.sku.medicalGrade||c.sku.externalOnly||c.sku.requiresHospital||c.product.status!=='上架')throw Error('套餐组成不可购买');result.push({parentProductId:p.id,parentSkuId:sku.id,productId:c.product.id,skuId:c.sku.id,productName:c.product.name,skuName:c.sku.name,kind:c.product.kind,quantity:Number(line.quantity)*Number(c.quantity),stock:c.sku.stock,serviceCount:c.sku.serviceCount||1,validDays:c.sku.validDays||null});}
 }
 return result;
}
export function saveCatalogProduct(shop,v){
 const old=shop.products.find(p=>p.id===v.id),name=String(v.name||'').trim();if(!name)throw Error('请填写商品名称');
 const saleType=v.saleType==='package'?'package':'single',medical=v.medicalGrade===true||v.medicalGrade==='true';
 if(!shop.categories.some(c=>c.id===v.categoryId&&c.enabled&&c.saleType===saleType))throw Error('请选择对应的单品类型或套餐类型');
 const sourceFields=Object.fromEntries(SOURCE_FIELDS.map(([k])=>[k,String(v[k]??old?.sourceFields?.[k]??'')]));
 const product={...old,id:old?.id||'catalog-'+Date.now(),name,mallPackageName:saleType==='package'?String(v.mallPackageName??old?.mallPackageName??'').trim():'',unit:String(v.unit??old?.unit??'').trim(),saleType,categoryId:v.categoryId,kind:v.kind==='physical'?'physical':'virtual',status:v.status||'下架',medicalGrade:medical,externalOnly:medical,requiresHospital:medical,description:String(v.description||''),coverImage:String(v.coverImage||''),externalUrl:String(v.externalUrl||''),sourceFields,components:[],skus:[]};
 if(medical&&saleType!=='package'){product.kind='virtual';if(v.status==='上架'&&!v.description?.trim())throw Error('外部医疗项目上架前请填写经确认的展示说明');}
 else {
  const skus=v.skus||[{id:old?.skus?.[0]?.id||product.id+'-sku',name:v.skuName,price:v.price,stock:old?.skus?.[0]?.stock??0,serviceCount:v.serviceCount,validDays:v.validDays}];
  // Source rows can be saved before staff configure a commercial specification/price.
  const pendingSource=(saleType==='package'||!!old?.sourceProductId)&&skus.every(s=>s.price===''||s.price===null||s.price===undefined);
  product.pendingSkuName=pendingSource?String(skus[0]?.name||'').trim():'';
  product.skus=pendingSource?[]:skus.map((s,i)=>{if(!String(s.name||'').trim()||s.price===''||s.price===null||s.price===undefined||!Number.isFinite(Number(s.price))||Number(s.price)<0||Math.abs(Number(s.price)*100-Math.round(Number(s.price)*100))>1e-7)throw Error('请填写有效规格名称和售价（最多两位小数）');return {...s,id:s.id||product.id+'-sku-'+i,name:String(s.name).trim(),price:Number(s.price),stock:product.kind==='physical'?Number(s.stock||0):null,serviceCount:Number(s.serviceCount||1),validDays:s.validDays?Number(s.validDays):null};});
  if(new Set(product.skus.map(s=>s.name)).size!==product.skus.length)throw Error('规格名称不能重复');
  if(product.skus.some(s=>!Number.isSafeInteger(s.serviceCount)||s.serviceCount<1||(s.validDays!==null&&(!Number.isSafeInteger(s.validDays)||s.validDays<1))))throw Error('服务次数、有效天数须为正整数');
  if(saleType==='package'){
   if(product.skus.length>1||(!pendingSource&&product.skus.length!==1))throw Error('本轮套餐只支持一条标准套餐规格');
   product.components=(v.components||[]).map(c=>{const quantityPending=c.quantityPending||c.quantity===null||c.quantity===undefined||c.quantity==='';return {...c,quantity:quantityPending?null:Number(c.quantity),quantityPending};});
   if(!product.components.length||product.components.some(c=>!c.quantityPending&&(!Number.isSafeInteger(c.quantity)||c.quantity<1))||new Set(product.components.map(c=>c.skuId||'product:'+c.productId)).size!==product.components.length)throw Error('请选择不重复的单品；已填写的数量须为正整数');
   for(const c of componentRows(shop,product))if(!c.product||c.product.id===product.id||c.product.saleType==='package'||(c.product.medicalGrade&&!medical))throw Error('含医疗项目的套餐须按医疗级配置');
   product.kind=componentRows(shop,product).some(c=>c.product.kind==='physical')?'physical':'virtual';if(product.skus[0])product.skus[0].stock=null;
  }
 }
 if(old&&shop.orders.some(o=>o.items.some(i=>i.productId===old.id)||o.salesItems?.some(i=>i.productId===old.id))&&(old.kind!==product.kind||!!old.medicalGrade!==medical||old.saleType!==saleType))throw Error('已有成交记录的商品不可切换销售形态、实物服务性质或医疗级别');
 refreshProductConfiguration(product);
 if(old)shop.products[shop.products.indexOf(old)]=product;else shop.products.push(product);return product;
}
export function savePlanCommerce(shop,v){
 const template=commerceTemplates().find(t=>t.id===v.templateId);if(!template)throw Error('标准模板不存在');
 const product=shop.products.find(p=>p.id===v.productId);if(!product)throw Error('请选择商品或套餐');
 if(!['package','optional','discourage','block'].includes(v.relation))throw Error('请选择绑定关系');
 if(v.relation==='package'&&product.saleType!=='package')throw Error('绑定服务包须选择套餐');
 if(v.relation==='optional'&&product.saleType==='package')throw Error('可选单品请选择单品，套餐使用绑定套餐');
 if(['discourage','block'].includes(v.relation)&&!String(v.reason||'').trim())throw Error('请填写限制原因');
 const row={id:template.id+'|'+product.id,templateId:template.id,templateVersion:template.version||'1.0',productId:product.id,relation:v.relation,reason:String(v.reason||''),confirmed:v.confirmed===true||v.confirmed==='true'};
 shop.planCommerce=shop.planCommerce.filter(r=>r.id!==row.id);shop.planCommerce.push(row);return row;
}
export function saveCombinationRule(shop,v){
 const a=shop.products.find(p=>p.id===v.productId),b=shop.products.find(p=>p.id===v.otherProductId);if(!a||!b||a.id===b.id)throw Error('请选择两个不同商品');
 if(!['discourage','block'].includes(v.relation)||!String(v.reason||'').trim())throw Error('请填写同购限制及原因');
 if(v.templateId&&!commerceTemplates().some(t=>t.id===v.templateId))throw Error('模板不存在');
 const pair=[a.id,b.id].sort(),id=[v.templateId||'global',...pair].join('|');
 const row={id,templateId:v.templateId||'',templateVersion:v.templateId?commerceTemplates().find(t=>t.id===v.templateId).version||'1.0':'',productId:pair[0],otherProductId:pair[1],relation:v.relation,reason:String(v.reason),confirmed:v.confirmed===true||v.confirmed==='true'};
 shop.combinationRules=shop.combinationRules.filter(r=>r.id!==id);shop.combinationRules.push(row);return row;
}
export function patientCommerceRules(shop,patient,lines=[]){
 const plan=patient?confirmedCareView(patient,'plan'):null,ids=new Set(plan?.archiveTemplateIds||[]),templates=commerceTemplates();
 const applicable=r=>r.confirmed&&(!r.templateId||(ids.has(r.templateId)&&String(plan?.templateVersions?.find(t=>t.id===r.templateId)?.version||'')===String(r.templateVersion)&&String(templates.find(t=>t.id===r.templateId)?.version||'')===String(r.templateVersion)));
 const selected=new Set(lines.map(l=>l.productId));for(const c of expandCommerceLines(shop,lines))selected.add(c.productId);
 const bindings=shop.planCommerce.filter(r=>ids.has(r.templateId)&&applicable(r));
 const issues=bindings.filter(r=>selected.has(r.productId)&&['block','discourage'].includes(r.relation)).map(r=>({...r,message:(shop.products.find(p=>p.id===r.productId)?.name||'商品')+'：'+r.reason}));
 for(const r of shop.combinationRules.filter(applicable))if(selected.has(r.productId)&&selected.has(r.otherProductId))issues.push({...r,message:'同购提示：'+r.reason});
 return {bindings,issues,hasConfirmedPlan:!!plan};
}
