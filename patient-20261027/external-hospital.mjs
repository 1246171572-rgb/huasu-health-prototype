import {e,icon,btn,badge,modal} from './ui.mjs?v=20261028c';
import {usableExternalUrl} from './patient-experience-model.mjs?v=20261028c';
export function requiresHospital(product){
 if(!product)return false;
 if(product.medicalGrade===true||product.requiresHospital===true||product.serviceNature==='medical')return true;
 const declared=[product.type,product.serviceNature,product.category,product.name,product.tag,product.grade,product.level,product.description].filter(Boolean).join(' ').replaceAll('非医疗','');
 return /医疗级|医疗服务|医疗套餐|医疗项目|诊疗|医生问诊|在线问诊|医疗康复|处方|针灸/.test(declared);
}
export const isDoctorRequest=text=>/联系.{0,8}(医生|医师)|找.{0,8}(医生|医师)|和.{0,8}(医生|医师)|咨询.{0,8}(医生|医师)|需要.{0,8}(医生|医师)|医生.{0,8}(沟通|咨询|接诊)|问诊|诊疗|开药|调药|处方|治疗方案/.test(text||'');
export function hospitalDestination(db,purpose){const c=db.integrations?.internetHospital||{};return usableExternalUrl((purpose==='purchase'?c.purchaseUrl:purpose==='entitlement'?c.entitlementUrl:c.doctorUrl)||c.url);}
export function serviceGrade(product){return requiresHospital(product)?'医疗级':'非医疗级';}
export function transferPrompt(product,db,purpose='purchase'){
 if(purpose==='entitlement'){
  const url=hospitalDestination(db,purpose);
  return `<h3>${e(product?.name||'院方服务权益')}</h3>${badge('医疗级 · 院方提供','orange')}<p class="mt">请前往互联网医院核对并使用已有服务权益，由院方核销。本平台仅展示剩余次数。</p><p class="small mt">无需在这里重新下单；跳转不会自动发送健康资料。</p>${url?`<a class="btn primary full mt" href="${e(url)}" target="_blank" rel="noopener noreferrer">前往互联网医院使用权益</a>`:'<div class="hospital-unavailable"><strong>暂未配置可用的互联网医院权益入口</strong><p>请联系健康管理师确认院方使用方式。</p></div>'}${btn('知道了','close-modal','secondary full mt')}`;
 }

 const purchase=purpose==='purchase',url=hospitalDestination(db,purpose);
 return `${purchase?`<h3>${e(product?.name||'院方服务')}</h3>${badge('医疗级 · 院方提供','orange')}`:''}<p class="mt">${purchase?'此服务由互联网医院提供，请跳转至互联网医院下单、购买和支付。':'将前往互联网医院自己的系统，由院方真人医生与您继续沟通。'}</p><p class="small mt">跳转不会自动发送您的健康资料。</p>${url?`<a class="btn primary full mt" href="${e(url)}" target="_blank" rel="noopener noreferrer">${purchase?'前往互联网医院下单':'前往互联网医院联系医生'}</a>`:'<div class="hospital-unavailable"><strong>暂未配置可用的互联网医院入口</strong><p>入口配置完成后才能跳转。</p></div>'}${btn('知道了','close-modal','secondary full mt')}`;
}
export function showTransferPrompt(product,db,purpose='purchase'){modal(purpose==='entitlement'?'前往互联网医院使用权益':purpose==='purchase'?'医疗服务需到互联网医院购买':'前往互联网医院联系医生',transferPrompt(product,db,purpose));}
export function hospitalPage(p,db,purpose='doctor'){
 const purchase=purpose==='purchase',url=hospitalDestination(db,purpose),heading=purchase?'前往互联网医院购买':'联系互联网医院真人医生';
 return `${btn('‹ 返回','p-nav','text-button',`data-route="${purchase?'services':'service-team'}"`)}<div class="px-title"><h1>${heading}</h1></div><section class="px-card hospital-transfer-card"><span class="leader-row-icon">${icon('hospital',30)}</span><h2 class="mt">${purchase?'医疗服务由互联网医院提供':'请到互联网医院继续沟通'}</h2><p>${purchase?'医疗服务的详情确认、下单、购买及售后，均在互联网医院自己的系统完成。':'联系医生时，将前往互联网医院自己的系统，由院方真人医生接手沟通。'}</p><p class="px-muted">跳转不会自动发送您的健康资料。</p>${url?`<a class="btn primary full mt" href="${e(url)}" target="_blank" rel="noopener noreferrer">${purchase?'前往互联网医院下单购买':'前往互联网医院联系真人医生'}</a>`:`<div class="hospital-unavailable"><strong>暂未配置可用的互联网医院入口</strong><p>请联系健康管理师确认外部入口；需要就医时，可前往正规医疗机构寻求真人医生帮助。</p></div>`}</section><div class="px-two-actions mt">${btn('联系健康管理师','p-nav','secondary','data-route="platform-chat"')}${btn(purchase?'联系院方医生':'查看院方服务','p-nav','secondary',`data-route="${purchase?'hospital':'hospital-services'}"`)}</div>`;
}
export const hospitalPages={hospital:(p,db)=>hospitalPage(p,db,'doctor'),'hospital-services':(p,db)=>hospitalPage(p,db,'purchase')};
