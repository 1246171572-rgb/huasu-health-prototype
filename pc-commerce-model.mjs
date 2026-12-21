import {setInventoryTotal} from './commerce-inventory-model.mjs?v=20261028c';
import {ensureCatalog} from './commerce-catalog-model.mjs?v=20261028c';
// Independent, local PC catalogue Mock. No patient records, enrolment or payment integration.
const DEMO_DATE='2026-10-22';
const text=value=>typeof value==='string'?value.trim():'';
const copy=value=>structuredClone(value);
const amount=value=>Math.round(value*100)/100;
const nonmedical=value=>!value?.medicalGrade&&!value?.requiresHospital&&!value?.externalOnly&&value?.serviceGrade!=='医疗级'&&value?.type!=='医疗服务';
export function ensureCommerce(db){
 if(!db||typeof db!=='object')throw Error('未找到商城展示数据');
 if(db.pcCommerce&&typeof db.pcCommerce==='object'){
  for(const key of ['products','orders','vouchers','fulfillments','inventoryMovements'])if(!Array.isArray(db.pcCommerce[key]))db.pcCommerce[key]=[];
  db.pcCommerce.sequence??=1;return ensureCatalog(db.pcCommerce);
 }
 const commerce={version:1,source:'华溯技术部产品库表0806.xlsx',sequence:1,products:[],orders:[],vouchers:[],fulfillments:[],inventoryMovements:[],aftersales:[]};
 db.pcCommerce=commerce;return ensureCatalog(commerce);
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
 const value={...existing,id:assigned,name,kind,status,medicalGrade:false,description:text(draft.description),skus:cleaned.map((sku,index)=>({...sku,id:sku.id||assigned+'-sku-'+(index+1)})),source:'PC独立Mock'};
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
 setInventoryTotal(commerce,sku.id,next);commerce.inventoryMovements.unshift(record);return copy(record);
}
