import {hospitalDestination,requiresHospital} from './external-hospital.mjs?v=20261028c';
import {qrCodeSvg} from './qr-code.mjs?v=20261028c';
import {e,badge,btn,modal,closeModal} from './ui.mjs?v=20261028c';

// Display contract only. Values remain in the existing browser Mock sources.
const membership='db.patients[].membership';
const resolved='customerEntitlements(authorizedCustomer,db)[]';
export const PC_ENTITLEMENT_FIELDS=[
 {entity:'entitlementView',key:'reference',label:'权益查看码',type:'text',browserPath:resolved+'.reference',rule:'由客户ID、来源及原权益ID生成的演示引用；不是访问凭证'},
 {entity:'entitlementView',key:'name',label:'服务内容',type:'text',browserPath:membership+'.rights[].name | db.pcCommerce.orders[].items[].productName'},
 {entity:'entitlementView',key:'total',label:'总次数',type:'number',unit:'次',browserPath:membership+'.rights[].total | db.pcCommerce.vouchers[].quantity'},
 {entity:'entitlementView',key:'used',label:'已使用',type:'number',unit:'次',browserPath:membership+'.rights[].used | matched voucher fulfillment quantities',rule:'只读取已有次数或已关联履约记录；未知留空'},
 {entity:'entitlementView',key:'remaining',label:'剩余',type:'number',unit:'次',browserPath:resolved+'.remaining',rule:'总次数与已使用均有效时相减；不补造缺失次数'},
 {entity:'entitlementView',key:'validFrom',label:'有效期开始',type:'text',browserPath:membership+'.rights[].validFrom | '+membership+'.start | db.pcCommerce.vouchers[].validFrom'},
 {entity:'entitlementView',key:'validUntil',label:'有效期结束',type:'text',browserPath:membership+'.rights[].validUntil | '+membership+'.end | db.pcCommerce.vouchers[].validUntil'},
 {entity:'entitlementView',key:'provider',label:'提供方',type:'text',browserPath:membership+'.rights[].provider | db.pcCommerce.vouchers[].provider'},
 {entity:'entitlementView',key:'medicalGrade',label:'服务性质',type:'boolean',browserPath:resolved+'.medicalGrade',rule:'医疗级权益不生成我方本地二维码、不提供本地核销'},
 {entity:'entitlementView',key:'source',label:'权益来源',type:'text',browserPath:membership+'.rights[].source | db.pcCommerce.vouchers[].source'},
 {entity:'entitlementView',key:'qrUrl',label:'权益二维码地址',type:'text',browserPath:resolved+'.qrUrl',rule:'仅非医疗收费服务生成本地演示查询地址；扫码查询仍需登录及客户权限，二维码不含姓名、健康数据或次数快照'}
];
const rows=value=>Array.isArray(value)?value:[];
const count=value=>value!==null&&value!==undefined&&value!==''&&Number.isSafeInteger(Number(value))&&Number(value)>=0?Number(value):null;
export const isMedicalEntitlement=value=>value?.medicalGrade===true||value?.requiresHospital===true||value?.externalOnly===true||value?.serviceGrade==='医疗级'||value?.type==='医疗服务'||requiresHospital(value);
export const isFreeEntitlement=value=>value?.free===true||['随访','随访跟进','阶段评估','日常记录','健康教育'].includes(value?.name);
const text=value=>value===null||value===undefined||value===''?'—':e(value);
// Stable opaque-looking DEMO reference. It is intentionally not a security token.
function reference(customerId,source,id){
 let a=2166136261,b=2246822507;
 for(const char of JSON.stringify([customerId,source,id])){a=Math.imul(a^char.charCodeAt(0),16777619);b=Math.imul(b^char.charCodeAt(0),3266489909);}
 return 'QY-'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
function entitlement(p,source,id,value){
 const total=count(value.total),used=count(value.used);
 return {...value,reference:reference(p.id,source,id),customerId:p.id,sourceKind:source,sourceId:id,total,used,remaining:total!==null&&used!==null&&used<=total?total-used:null,medicalGrade:isMedicalEntitlement(value)};
}
export function customerEntitlements(p,db,base=typeof location==='undefined'?'http://localhost:8788/workbench.html':location.href){
 const m=p.membership||{},shop=db?.pcCommerce||{},belongs=value=>!value?.customerId||value.customerId===p.id;
 const membershipRights=rows(m.rights).flatMap((r,index)=>!belongs(m)||!belongs(r)||isFreeEntitlement(r)?[]:[entitlement(p,'membership',r.id||String(index),{...r,total:r.total,used:r.used,validFrom:r.validFrom??m.start,validUntil:r.validUntil??m.end,provider:r.provider,source:r.source||m.source})]);
 const voucherRights=rows(shop.orders).filter(o=>o.customerId===p.id&&o.paymentStatus==='已付款'&&!isMedicalEntitlement(o)&&!rows(o.items).some(isMedicalEntitlement)).flatMap(order=>rows(order.items).filter(item=>item.kind==='virtual'&&!isMedicalEntitlement(item)&&!isMedicalEntitlement(rows(shop.products).find(product=>product.id===item.productId))).flatMap(item=>rows(shop.vouchers).filter(v=>v.customerId===p.id&&v.orderId===order.id&&v.orderItemId===item.id&&(!v.kind||v.kind==='virtual')&&!isMedicalEntitlement(v)).map(v=>{
  const records=rows(shop.fulfillments).filter(record=>record.customerId===p.id&&record.voucherId===v.id&&record.orderId===order.id&&record.orderItemId===item.id&&['服务使用','服务核销'].includes(record.type)&&record.status==='已核销');
  const used=records.length?(records.every(record=>count(record.quantity)!==null)?records.reduce((sum,record)=>sum+count(record.quantity),0):null):v.status==='待使用'?0:null;
  return entitlement(p,'voucher',v.id,{name:v.productName||item.productName,total:v.quantity,used,provider:v.provider,validFrom:v.validFrom,validUntil:v.validUntil,source:v.source,orderId:order.id,code:v.code,status:v.status,medicalGrade:false});
 })));
 return [...membershipRights,...voucherRights].map(right=>({...right,qrUrl:entitlementUrl(right,base)}));
}
export function entitlementUrl(right,base='http://localhost:8788/workbench.html'){
 if(!right||right.medicalGrade)return '';
 const url=new URL('workbench.html',base);url.search='';url.hash='entitlement/'+right.reference;return url.href;
}
export function entitlementButton(right){
 return right?btn(right.medicalGrade?'院方权益码':'权益二维码','pc-entitlement-code','text-button',`data-reference="${e(right.reference)}" data-pid="${e(right.customerId)}" aria-label="${e(right.name)}${right.medicalGrade?'院方权益码':'权益二维码'}"`):'—';
}
function counts(right){return '<div class="pc-entitlement-counts">'+[['总次数',right.total],['已使用',right.used],['剩余',right.remaining]].map(([label,value])=>'<div><span>'+label+'</span><strong>'+text(value)+(value===null?'':'<small>次</small>')+'</strong></div>').join('')+'</div>';}
function meta(right){return '<dl class="pc-entitlement-meta"><div><dt>提供方</dt><dd>'+text(right.provider)+'</dd></div><div><dt>有效期</dt><dd>'+text(right.validFrom)+' 至 '+text(right.validUntil)+'</dd></div><div><dt>权益来源</dt><dd>'+text(right.source)+'</dd></div></dl>';}
function hospitalContent(right,db){
 const url=hospitalDestination(db,'entitlement');
 return '<div class="pc-entitlement-external"><h3>院方权益码</h3><p>此服务的二维码、使用次数与核销由互联网医院管理。</p><p>暂未接入院方权益码，以下为已有权益记录。</p>'+(url?'<a class="btn primary" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">前往互联网医院查看权益</a>':'<p class="pc-entitlement-muted">暂无可用的院方权益入口，请联系服务提供方确认。</p>')+'</div>';
}
export function entitlementCodeContent(right,db,base){
 return '<div class="pc-entitlement"><div class="pc-entitlement-title"><h2>'+e(right.name)+'</h2>'+badge(right.medicalGrade?'医疗级 · 院方提供':'非医疗级')+'</div>'+counts(right)+(right.medicalGrade?hospitalContent(right,db):'<div class="pc-entitlement-code">'+qrCodeSvg(entitlementUrl(right,base),{size:224,label:right.name+'权益二维码'})+'<strong>'+e(right.reference)+'</strong><p>扫码查看权益 · 查看不扣次</p><span class="pc-entitlement-muted">原型样例二维码 · 需登录并具有该客户查看权限</span></div>')+meta(right)+(right.medicalGrade?'':'<div class="form-actions">'+btn('扫码详情预览','pc-entitlement-preview','primary',`data-reference="${e(right.reference)}" data-pid="${e(right.customerId)}"`)+'</div>')+'</div>';
}
function findRight(ps,db,ref,pid){
 for(const p of ps){if(pid&&p.id!==pid)continue;const right=customerEntitlements(p,db).find(row=>row.reference===ref);if(right)return {p,right};}
 return null;
}
export function renderEntitlementLookup(route,ps,db){
 if(!route.startsWith('entitlement/'))return null;
 const ref=route.slice('entitlement/'.length).split('?')[0],found=findRight(ps,db,ref);
 if(!found)return '<section class="card pc-entitlement-lookup"><h1>无法查看该权益</h1><p>权益不存在，或当前账号无权查看此客户。</p><a class="btn secondary" href="#clients">返回客户档案</a></section>';
 const {p,right}=found;
 return '<section class="card pc-entitlement-lookup"><a class="text-button" href="#client/'+e(p.id)+'/orders">← 返回订单与权益</a><div class="pc-entitlement-title"><h1>'+e(right.name)+'</h1>'+badge(right.medicalGrade?'医疗级 · 院方提供':'非医疗级')+'</div><p class="pc-entitlement-customer">客户：'+e(p.name)+'</p>'+counts(right)+meta(right)+(right.medicalGrade?hospitalContent(right,db):'<p class="pc-entitlement-muted">权益查询 · 查看不扣次</p>')+'</section>';
}
export function pcEntitlementAction(act,b,ps,db){
 if(!['pc-entitlement-code','pc-entitlement-preview'].includes(act))return false;
 const found=findRight(ps,db,b.dataset.reference,b.dataset.pid);
 if(!found)throw Error('权益不存在，或当前账号无权查看此客户');
 const {right}=found;
 if(act==='pc-entitlement-preview'){if(right.medicalGrade)throw Error('医疗服务权益请前往互联网医院查看');closeModal();location.hash='entitlement/'+right.reference;return true;}
 modal(right.medicalGrade?'院方服务权益':'服务权益二维码',entitlementCodeContent(right,db,location.href));return true;
}
