import {WENKANG_ENTRIES,resolveWenkangEntry} from '../patient-wenkang-entries.mjs';
import {WENKANG_DEVICE_SAMPLES,WENKANG_DETECTION_DIRECTIONS} from '../patient-wenkang-catalogue.mjs';
import {PATIENT_PC_SHOP_PRODUCTS} from '../patient-shop-pc-catalogue.mjs';
import {shopEntry} from '../patient-shop-entries.mjs';
import {standardCareCases} from '../patient-care-approved-details.mjs';
import {CHECKIN_ACTIONS} from '../patient-checkin-entries.mjs';

const detectionCardReply='先用一句自然的话说明入口用途，再展示对应的卡片。';
const foodShopEntry=shopEntry('shop-category/food');

// Host-owned page capabilities. The agent selects intent; the adapter resolves existing routes.
export const WENKANG_DIALOGUE_ENTRIES=Object.freeze([
 ...WENKANG_ENTRIES.filter(item=>item.route!=='catalog'),
 ...CHECKIN_ACTIONS.filter(item=>['checkin-today','checkin-history','checkin-questionnaire','learning-list','learn','game-list'].includes(item.route)||item.route.startsWith('checkin-detail/')).map(item=>({...item,requiresProfile:true})),
 {route:'followup',label:'随访记录',icon:'chat-o',requiresProfile:true,description:'查看本人已有的随访计划与真人沟通记录，不将计划当作已执行。'},
 {route:'plan/contents',label:'个人方案',icon:'description-o',requiresProfile:true,description:'查看本人已确认的个人方案。'},
 {route:'plan/execution',label:'执行计划',icon:'todo-list-o',requiresProfile:true,description:'查看本人的执行安排。'},
 {route:'plan/followup',label:'随访计划',icon:'calendar-o',requiresProfile:true,description:'只读查看本人已有随访安排。'},
 {route:'help',label:'联系健康管家',icon:'service-o',requiresProfile:true,description:'打开现有联系需求表单，用户确认后上报后台待处理，不代表真人已接手。'},
 {route:'team',label:'服务团队',icon:'friends-o',requiresProfile:true,description:'查看本人已有服务团队。'},
 {route:'shop-orders',label:'我的订单',icon:'orders-o',requiresProfile:true,description:'查看本人商城订单和实际状态，不代表新下单或已付款。'},
 {route:'membership',label:'服务权益',icon:'gift-o',requiresProfile:true,presentation:'page',description:'查看本人已购服务、已用和剩余次数及有效期，查询不扣次。'},
 {route:'aftersales',label:'售后帮助',icon:'after-sale',requiresProfile:true,presentation:'page',description:'查看已有售后帮助入口，不把页面打开说成申请已提交。'},
 {route:'constitution',label:'体质资料',icon:'flower-o',requiresProfile:true,description:'查看或补充本人的已有体质资料，不进行体质判定。'+detectionCardReply},
 {route:'tongue',label:'舌象资料',icon:'photograph',requiresProfile:true,description:'记录照片或已有第三方舌象资料，不进行舌诊。'+detectionCardReply},
 {route:'report/robot',label:'线下检测机器人',icon:'shop-o',requiresProfile:true,aliases:['机器人检测','门店机器人','机器人检测报告'],
  description:'客户提到机器人检测、门店机器人或机器人报告时，打开本人已有的门店检测记录。该入口只查看记录，不启动现场检测。'+detectionCardReply},
 {route:'report/device',label:'已有设备资料',icon:'records-o',requiresProfile:true,
  description:'客户想看已有设备检测记录或设备报告时，打开本人设备资料记录。'+detectionCardReply},
 {route:'report/constitution',label:'已有体质资料',icon:'records-o',requiresProfile:true,
  description:'客户想看已保存的体质资料时，打开本人已有体质资料记录。'+detectionCardReply},
 {route:'report/tongue',label:'已有舌象报告',icon:'records-o',requiresProfile:true,
  description:'客户想看已保存的第三方舌象报告时，打开本人已有报告。'+detectionCardReply},
 ...WENKANG_DEVICE_SAMPLES.map(item=>({route:'devices/'+item.id,label:item.name+'介绍',icon:item.icon,aliases:item.aliases,
  description:'客户明确提到'+item.name+'时，选择这台设备的详情入口。仅展示本人绑定状态和已有记录，不代表已连接设备。购买入口未配置时如实说明。'+detectionCardReply})),
 ...WENKANG_DETECTION_DIRECTIONS.map(item=>({route:'detection/'+item.id,label:item.name,icon:item.icon,
  description:'查看已有项目介绍，医疗级项目由外部机构承接。'+detectionCardReply})),
 {route:foodShopEntry.route,label:foodShopEntry.label,icon:foodShopEntry.icon,
  description:'浏览该商城分类时委派商城专员查询商品，先用一句自然的话回应，再给出此分类卡片。'+foodShopEntry.description},
 ...PATIENT_PC_SHOP_PRODUCTS.map(item=>({route:'shop-product/'+item.id,label:item.name,icon:'shopping-cart-o',
  description:'查看'+item.name+'的现有商品详情、规格和购买渠道。不编造功效，不表示已经下单。'})),
 ...standardCareCases.map(item=>({route:'management-intro/'+item.id,label:item.name+'标准方案',icon:'description-o',
  description:'了解'+item.name+'的已有非医疗管理案例，不是本人已启用方案，不进行诊断或自动入组。'})),
]);

export function resolveDialogueEntry(route,state={}){
 const item=WENKANG_DIALOGUE_ENTRIES.find(item=>item.route===route);
 if(!item)throw Error('当前功能入口不存在。');
 // Public introductions do not depend on a successful personal-record query.
 if(state.status==='unavailable'&&(item.requiresProfile||['health-report','intake'].includes(route)))return {...item,available:false};
 const resolved=item.requiresProfile&&!state.profile?resolveWenkangEntry('intake',state)
  :WENKANG_ENTRIES.some(entry=>entry.route===route)?resolveWenkangEntry(route,state):{...item,available:true};
 return {...item,...resolved,icon:item.icon};
}
