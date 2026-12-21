// PC presentation drafts. Source commerce data and patient views stay unchanged.
import {PC_PATIENT_SHOP_COLUMNS,PC_PATIENT_SHOP_ENTRIES} from './pc-patient-shop-display-data.mjs?v=20261110-shop-display2';
export const PC_COMMERCE_ADMIN_KEY='huasuo-pc-commerce-prototype-v1';
const list=value=>Array.isArray(value)?value:[];
const copy=value=>structuredClone(value);
const text=value=>value===undefined||value===null?'':String(value);
const present=value=>value!==''&&value!==undefined&&value!==null;
const active=value=>value!==false&&!['停用','隐藏','false'].includes(value);
export const commerceMockName=(name,productId)=>productId==='excel-product-4'&&['三氧血','三氧血疗法','三氧自体血疗法'].includes(name)?'血管养护':name;
export function parseCommerceRecords(value,label='记录明细'){if(Array.isArray(value))return copy(value);if(value===''||value==null)return [];try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return parsed;}catch{}throw Error(label+'格式无效');}
const recordList=value=>{try{return parseCommerceRecords(value);}catch{return [];}};
export const isMedicalCommerce=row=>row?.medicalGrade===true||row?.externalOnly===true||row?.requiresHospital===true||(/医疗级/.test(text(row?.grade))&&!/非医疗级/.test(text(row?.grade)))||recordList(row?.items).some(isMedicalCommerce);
const skuFields={skuName:'name',skuUnit:'unit',serviceTimes:'serviceCount',oldPoints:'pointsPrice'};
function normalizeSku(source){return {...copy(source),skuId:source.skuId||source.id||'',skuName:source.skuName??source.name??'',skuUnit:source.skuUnit??source.unit??'',price:source.price??'',stock:source.stock??'',serviceTimes:source.serviceTimes??source.serviceCount??source.times??'',validDays:source.validDays??'',oldPoints:source.oldPoints??source.pointsPrice??source.points??''};}
function normalizeProduct(source){
 const productId=source.productId||source.id;
 source={...source,externalUrl:source.externalUrl??source.hospitalUrl??'',externalEntryId:source.externalEntryId??(source.externalUrl||source.hospitalUrl?productId:'')};
 return {...copy(source),id:'catalog:'+productId,productId,saleType:source.saleType==='package'?'package':'single',name:source.name||'',mallName:source.mallName??source.mallPackageName??source.shopName??'',categoryId:source.categoryId||'',kind:['physical','实物商品'].includes(source.kind)?'实物商品':'虚拟服务',grade:source.grade||(isMedicalCommerce(source)?'医疗级（仅外部院方）':'非医疗级'),image:source.adminProduct?source.image??'':source.coverImage||source.image||source.imageUrl||'',unit:source.unit||'',status:source.status||'下架',defaultSkuId:source.defaultSkuId??source.skus?.[0]?.id??source.skus?.[0]?.skuId??'',composition:recordList(source.composition??source.packageItems??source.components??source.items??[]),skus:list(source.skus).map(normalizeSku)};
}
export function adminProducts(shop={},drafts={}){
 const products=new Map(list(shop.products).map(p=>[p.id,normalizeProduct(p)]));
 for(const kind of ['product','package'])for(const legacy of list(drafts[kind]).filter(r=>!r.adminProduct)){
  const pid=legacy.productId;if(!pid)continue;
  let p=products.get(pid);if(!p){p=normalizeProduct({...legacy,id:pid,saleType:kind==='package'?'package':'single',skus:[]});products.set(pid,p);}
  const skuId=legacy.skuId||legacy.id?.split(':').at(-1),index=p.skus.findIndex(s=>s.skuId===skuId);
  if(legacy.deleted){if(index>=0)p.skus.splice(index,1);continue;}
  const sku=normalizeSku({...p.skus[index],...Object.fromEntries(['skuId','skuName','skuUnit','price','stock','serviceTimes','validDays','oldPoints'].filter(k=>k in legacy).map(k=>[k,legacy[k]]))});
  if(sku.skuId){if(index>=0)p.skus[index]=sku;else p.skus.push(sku);}
  for(const [key,value]of Object.entries(legacy))if(!['id','skuId','skuName','skuUnit','price','stock','serviceTimes','validDays','oldPoints','deleted'].includes(key))p[key]=copy(value);
 }
 for(const kind of ['product','package'])for(const saved of list(drafts[kind]).filter(r=>r.adminProduct)){
  if(saved.deleted)products.delete(saved.productId);else products.set(saved.productId,normalizeProduct(saved));
 }
 return [...products.values()].map(p=>({...p,name:commerceMockName(p.name,p.productId)}));
}
export function adminCategories(shop={},drafts={},products=adminProducts(shop,drafts)){
 const result=new Map(list(shop.categories).map(c=>[c.id,{...copy(c),id:c.id,categoryId:c.id,enabled:active(c.enabled)?'启用':'停用'}]));
 for(const row of list(drafts.category)){if(row.deleted)result.delete(row.id);else result.set(row.id,{...result.get(row.id),...copy(row),categoryId:row.categoryId||row.id,enabled:active(row.enabled)?'启用':'停用'});}
 return [...result.values()].map(c=>({...c,productIds:products.filter(p=>p.categoryId===c.categoryId).map(p=>p.productId),singleCount:products.filter(p=>p.categoryId===c.categoryId&&p.saleType!=='package').length,packageCount:products.filter(p=>p.categoryId===c.categoryId&&p.saleType==='package').length}));
}
export function adminColumns(shop={},drafts={},products=adminProducts(shop,drafts),options={}){
 const result=new Map((options.patientDefaults?PC_PATIENT_SHOP_COLUMNS:[]).map(row=>[row.id,copy(row)]));
 for(const c of [...list(shop.categories),...list(drafts.category)]){
  if(!c.patientColumnId&&!c.patientColumnName)continue;
  const columnId=c.patientColumnId||'category-column:'+c.id,id='column:'+columnId,old=result.get(id);
  const ids=list(shop.products).filter(p=>p.categoryId===(c.categoryId||c.id)).map(p=>p.id);
  result.set(id,{...old,id,columnId,name:c.patientColumnName||old?.name||'',order:c.order??old?.order??'',enabled:old?.enabled||'显示',productIds:[...new Set([...list(old?.productIds),...ids])],productOrders:old?.productOrders||{}});
 }
 for(const row of list(drafts.column)){if(row.deleted)result.delete(row.id);else result.set(row.id,{...copy(row),enabled:active(row.enabled)?'显示':'隐藏',productIds:[...new Set(list(row.productIds))],productOrders:{...row.productOrders}});}
 return [...result.values()].sort((a,b)=>Number(a.order||0)-Number(b.order||0));
}
export function columnProducts(shop={},drafts={}){
 const presentation=new Map(PC_PATIENT_SHOP_ENTRIES.map(row=>[row.productId,row]));
 const result=new Map(adminProducts(shop,drafts).map(product=>{
  const entry=presentation.get(product.productId);
  return [product.productId,entry?{...product,name:entry.name,image:entry.image,patientSourceId:entry.patientSourceId,sourceType:entry.sourceType}:product];
 }));
 for(const entry of PC_PATIENT_SHOP_ENTRIES)if(!result.has(entry.productId))result.set(entry.productId,{...copy(entry),id:'column-entry:'+entry.productId,categoryId:'',kind:entry.saleType==='package'?'虚拟服务':'',grade:entry.medicalGrade?'医疗级（仅外部院方）':'非医疗级',status:'',skus:[],composition:[],columnSourceOnly:true});
 return [...result.values()];
}
export function adminPrice(product){
 const prices=list(product.skus).map(s=>s.price).filter(present).map(Number).filter(Number.isFinite);
 if(!prices.length)return '—';const low=Math.min(...prices),high=Math.max(...prices),format=n=>'¥'+n.toFixed(2);
 return low===high?format(low):format(low)+'～'+format(high);
}
export function saveAdminRecord(drafts,kind,row){
 const next=copy(drafts),records=list(next[kind]),index=records.findIndex(r=>r.id===row.id);
 if(index<0)records.push(copy(row));else records[index]={...records[index],...copy(row)};next[kind]=records;return next;
}
export function saveAdminProduct(drafts,old,patch,availableProducts=[]){
 const record={...copy(old||{}),...copy(patch),adminProduct:true};
 if(isMedicalCommerce(old))record.grade='医疗级（仅外部院方）';
 if(record.grade==='医疗级（仅外部院方）'){record.medicalGrade=true;record.externalOnly=true;record.requiresHospital=true;}
 if(!text(record.name).trim())throw Error('请填写商品名称');
 record.name=record.name.trim();record.productId=old?.productId||record.productId;record.id='catalog:'+record.productId;
 record.skus=list(record.skus).map(s=>{const sku=normalizeSku(s);if(!text(sku.skuName).trim())throw Error('请填写规格名称');for(const key of ['price','stock','serviceTimes','validDays','oldPoints'])if(present(sku[key])&&(!Number.isFinite(Number(sku[key]))||Number(sku[key])<0))throw Error('规格数值须大于或等于0');for(const [key,alias]of Object.entries(skuFields))sku[alias]=sku[key];sku.id=sku.skuId;return sku;});
 if(new Set(record.skus.map(s=>s.skuId)).size!==record.skus.length)throw Error('规格编号重复');
 if(record.defaultSkuId&&!record.skus.some(s=>s.skuId===record.defaultSkuId))throw Error('请选择当前商品的默认规格');
 for(const part of list(record.composition))if(!part.productId||!part.skuId||!Number.isFinite(Number(part.quantity))||Number(part.quantity)<=0)throw Error('请选择包内单品规格并填写每套数量');
 if(!isMedicalCommerce(record))for(const part of list(record.composition)){const item=availableProducts.find(p=>p.productId===part.productId),sku=item?.skus.find(s=>s.skuId===part.skuId);if(item&&(isMedicalCommerce(item)||isMedicalCommerce(sku)))throw Error('非医疗套餐不能包含医疗级项目');}
 return saveAdminRecord(drafts,record.saleType==='package'?'package':'product',record);
}
export function saveAdminCategory(drafts,row,products){
 if(!text(row.name).trim())throw Error('请填写分类名称');
 let next=saveAdminRecord(drafts,'category',{...row,name:row.name.trim()}),selected=new Set(list(row.productIds));
 for(const product of products)if(selected.has(product.productId)||product.categoryId===row.categoryId){const categoryId=selected.has(product.productId)?row.categoryId:'';if(categoryId!==product.categoryId)next=saveAdminProduct(next,product,{categoryId});}
 return next;
}
export function saveAdminColumn(drafts,row){
 if(!text(row.name).trim())throw Error('请填写栏目名称');
 if(present(row.order)&&(!Number.isInteger(Number(row.order))||Number(row.order)<0))throw Error('展示顺序须为非负整数');
 for(const order of Object.values(row.productOrders||{}))if(present(order)&&(!Number.isInteger(Number(order))||Number(order)<0))throw Error('商品顺序须为非负整数');
 return saveAdminRecord(drafts,'column',{...row,name:row.name.trim(),productIds:[...new Set(list(row.productIds))]});
}
export function scopedCommerceRows(records,patients){const permitted=new Set(list(patients).map(p=>p.id));return list(records).filter(r=>permitted.has(r.customerId)&&!isMedicalCommerce(r));}
export const PC_COMMERCE_ADMIN_FIELDS={
 product:['productId','name','categoryId','kind','grade','image','source','description','unit','status','defaultSkuId','skus','externalEntryId','externalUrl','provider','version','recommendationType','purchasedExclusion','kairuisiContent','kairuisiProductId'],
 package:['productId','name','mallName','categoryId','kind','grade','image','description','unit','status','defaultSkuId','skus','composition','standardRefs','purchaseSnapshot','personalServiceRefs','externalEntryId','externalUrl','provider','version'],
 sku:['skuId','skuName','skuUnit','price','stock','serviceTimes','validDays','oldPoints'],
 category:['categoryId','name','enabled','productIds'],column:['columnId','name','order','enabled','productIds','productOrders'],aftersale:['skuName']
};
