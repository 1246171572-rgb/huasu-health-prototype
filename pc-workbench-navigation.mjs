import {PC_DETECTION_ROUTE,PC_OPERATION_CONTENT_ROUTES} from './pc-navigation.mjs';
import {pcOperationRequirementParent} from './pc-operation-requirements.mjs';

const stores=['a','b','c','d'].map(code=>['stores/store-'+code+'/appointments',code.toUpperCase()+'门店']);
const plans='care/plan';
const review='work/messages?queue=doctor';

export const PC_WORKBENCH_MENUS=[
 {id:'work',label:'工作台',icon:'home',children:[
  ['work/messages','今日待办'],['work/contacts','联系请求'],
  ['work/messages?pcMenu=alerts','消息预警'],['work/messages?pcMenu=dashboard','数据看板']
 ]},
 {id:'records',label:'基础资料',icon:'file',children:[
  ['base-data/disease-categories','病种分类'],['base-data/diseases','病种定义'],
  ['base-data/disease-grades','病种分级'],['base-data/indicators','指标定义'],
  ['base-data/customer-levels','客户等级'],['menu/customer-tags','客户标签']
 ],subgroups:{
  'menu/customer-tags':[['base-data/customer-tags','标签分类'],['base-data/customer-tags?tab=tag-definitions','标签定义']]
 }},
 {id:'clients',label:'客户管理',icon:'users',children:[
  ['clients','客户档案'],[PC_DETECTION_ROUTE,'健康检测'],['menu/reports','报告管理'],
  ['','体质问卷'],['care/intake/baseline','基线录入'],['assessments?nav=reports','评估报告'],['','服务人员']
 ],subgroups:{
  'menu/reports':[['report-monitoring/uploads','客户上传报告'],['reports','报告资料处理']]
 }},
 {id:'care',label:'健康管理',icon:'calendar',children:[
  ['archive-config/templates','标案配置'],['menu/admission','客户入组'],['menu/drafting','方案定制'],
  [review+'\x26pcMenu=review','方案审核'],[review+'\x26pcMenu=publish','方案下发'],
  [plans+'?pcMenu=adjust','计划调整'],['menu/exit','客户出组']
 ],subgroups:{
  'menu/admission':[[plans,'方案列表'],['assessments?nav=intake&reportCategory=stage','阶段评估']],
  'menu/drafting':[['clients/plan-candidates','待选标案'],['assessments?nav=intake&reportCategory=health','健康预评']],
  'menu/exit':[['assessments/stage?nav=enrollment','评估办理'],['care/exit/handling','出组办理']]
 }},
 {id:'checkins',label:'打卡管理',icon:'calendar',children:[
  ['operations/signins?pcMenu=signins','签到记录'],['execution/patients','干预执行'],
  ['followups/today','随访执行'],['execution/evaluation','总结复盘']
 ]},
 {id:'education',label:'教育管理',icon:'bell',children:[
  ...PC_OPERATION_CONTENT_ROUTES.map(([route,label])=>[route,label]),['','依从性评估']
 ]},
 {id:'commerce',label:'商城管理',icon:'bag',children:[
  ['commerce/categories','商品分类'],['menu/products','商品管理'],['commerce/orders','订单管理'],
  ['','发货管理'],['commerce/aftersales','售后管理'],['menu/lottery','抽奖管理'],
  ['menu/appointments','预约管理'],['menu/redemption','核销管理'],['menu/points','积分管理'],
  ['','余额管理'],['','支付管理']
 ],subgroups:{
  'menu/products':[['commerce/products','单品管理'],['commerce/packages','套餐管理'],['commerce/inventory','库存'],['commerce/display','商城展示配置']],
  'menu/lottery':[['operations/lottery','抽奖配置']],
  'menu/appointments':[['clients/appointments','客户预约列表'],...stores],
  'menu/redemption':[['clients/redemptions','权益核销'],['customer-rights','客户权益列表'],['commerce/coupons','权益券管理']],
  'menu/points':[['customer-points','客户积分'],['operations/point-rules','积分规则'],['operations/redemption-config','积分换购配置']]
 }},
 {id:'knowledge',label:'知识库',icon:'file',children:[]},
 {id:'system',label:'系统管理',icon:'settings',children:[
  ['menu/devices','设备管理'],['system/dictionary/statuses','数据字典'],['','组织架构'],
  ['system/accounts','用户设置'],['','专业人员'],['system/roles','角色权限'],['system/agents','系统配置'],['','系统日志']
 ],subgroups:{
  'menu/devices':[['device-management/config','设备配置'],['device-management/rings','戒指'],
   ['device-management/watches','手表'],['device-management/robots','检测机器人'],['device-management/biochemical','生化检测仪']]
 }},
 {id:'analytics',label:'报表分析',icon:'chart',children:[]}
];

export function pcWorkbenchPageRoute(route){
 const [path,query='']=route.split('?'),params=new URLSearchParams(query);
 if(!params.has('pcMenu'))return route;
 params.delete('pcMenu');
 return path+(params.size?'?'+params:'');
}

export function pcWorkbenchMenuRoutes(group){
 return group.children.flatMap(([route])=>group.subgroups?.[route]?.map(([target])=>target)??(route?[route]:[]));
}

const menuPages=PC_WORKBENCH_MENUS.flatMap(group=>group.children.flatMap(item=>{
 const children=group.subgroups?.[item[0]];
 return children?children.map(child=>({group,trail:[item,child],target:child[0]})):
  item[0]?[{group,trail:[item],target:item[0]}]:[];
}));

function matchMenu(route){
 const [path,query='']=route.split('?'),params=new URLSearchParams(query);
 let match,rank=0;
 for(const page of menuPages){
  const [targetPath,targetQuery='']=page.target.split('?'),required=[...new URLSearchParams(targetQuery)];
  const exact=path===targetPath;
  if(!exact&&!path.startsWith(targetPath+'/'))continue;
  if(required.some(([key,value])=>params.get(key)!==value))continue;
  const score=(exact?1000:0)+targetPath.length+required.length;
  if(score>rank){match=page;rank=score;}
 }
 return match;
}

const detailRoots=[
 ['followups/','followups/today'],['entitlement/','clients'],['care/service','care/plan'],
 ['client/','clients'],['clients/','clients'],['client-admin/','clients'],['conditions','clients'],
 ['reports/','reports'],['report-monitoring/','report-monitoring/uploads'],
 ['archive-config/forms/','base-data/diseases'],['archive-config/services/','archive-config/templates'],
 ['care/intake/','care/intake/baseline'],['care/record/','care/plan'],
 ['assessments/','assessments/stage?nav=enrollment'],['assessments','assessments?nav=reports'],
 ['operations/','operations/content/read'],
 ['device-management/','device-management/config'],['system/','system/accounts']
];

export function pcWorkbenchMenuSelection(route,stores){
 const page=selectMenu(pcOperationRequirementParent(route)||route);
 if(!page?.target.startsWith('stores/'))return page;
 const store=stores?.find(item=>item.id===page.target.split('/')[1]);
 if(!store?.name)return page;
 return {...page,trail:[page.trail[0],[page.target,store.name]]};
}

function selectMenu(route){
 const [path,query='']=route.split('?'),params=new URLSearchParams(query);
 if(path==='work/messages'&&params.get('queue')==='doctor'&&!params.has('pcMenu'))return matchMenu(review+'&pcMenu=review');
 if(path==='clients/tags')return matchMenu('base-data/customer-tags');
 if(path==='system/dictionary'||path.startsWith('system/dictionary/forms/'))return matchMenu('system/dictionary/statuses');
 if(path==='archive-config/forms'){
  const key=params.get('pcMenu')==='disease-categories'?'disease-categories':params.get('category')==='03'?'disease-grades':'diseases';
  return matchMenu('base-data/'+key);
 }
 if(path.startsWith('stores/')&&path.endsWith('/inventory'))route=path.replace(/\/inventory$/,'/appointments');
 const match=matchMenu(route);
 if(match)return match;
 const fallbacks=detailRoots.find(([prefix])=>route.startsWith(prefix));
 return matchMenu(fallbacks?.[1]||'work/messages');
}
