// PC navigation only. Existing business routes and authorization stay in use.
import {pcOperationRequirementParent} from './pc-operation-requirements.mjs';
import {pcEnrollmentPageInfo} from './pc-enrollment-pages.mjs';
export const PC_ARCHIVE_FORM_GROUPS=[
 {label:'',categories:['02']},
 {label:'管理子任务',categories:['04','05','06','07','08','09']},
 {label:'管理安排与评价',categories:['03','10','11']}
];
export const PC_ARCHIVE_FORM_MENUS=[
 ['02','病种基线档案'],['03','风险等级与管理安排'],['04','生活干预'],['05','运动干预'],
 ['06','心理支持'],['07','调理支持和服务组合'],['08','用药提醒'],['09','健康教育'],
 ['10','持续监测和本档随访'],['11','阶段评估']
].map(([category,label])=>['archive-config/forms?category='+category,label]);
export const PC_SERVICE_CONFIGURATION_ROUTES=[
 ['archive-config/services/tiers','服务档位'],
 ['archive-config/services/stages','管理阶段'],
 ['archive-config/services/plans','执行与随访安排'],
 ['archive-config/services/flows','服务流程'],
 ['archive-config/services/team','服务团队'],
 ['archive-config/services/reports','报告交付规则'],
 ['archive-config/services/external','外部健康服务入口']
];
export const PC_OPERATION_CONTENT_ROUTES=[
 ['operations/content/watch','看一看','视频'],
 ['operations/content/read','读一读','图文'],
 ['operations/content/play','玩一玩','小游戏'],
 ['operations/content/quiz','答一答','互动问答小游戏'],
 ['operations/content/measure','测一测','身体指标测量']
];
export const PC_MERGED_POINT_ROUTES=['operations/signins','operations/redemption','operations/lottery-records','operations/interactions'];

export const PC_BASE_DATA_PERMISSION_ROUTES={
 'base-data/disease-categories':'archive-config/forms',
 'base-data/diseases':'archive-config/forms',
 'base-data/disease-grades':'archive-config/forms',
 'base-data/indicators':'system/dictionary',
 'base-data/customer-levels':'archive-config/forms',
 'base-data/customer-tags':'clients/tags'
};

export const PC_ENROLLMENT_STAGES=[['care/intake','检测建档'],['care/analysis','阶段评估'],['care/plan','方案列表'],['care/execution','干预执行'],['care/exit','评估出组']];
export const PC_ENROLLMENT_MENUS=PC_ENROLLMENT_STAGES.map(([route,label])=>[route==='care/analysis'?'assessments?nav=intake&reportCategory=stage':route,label]);
export const PC_PENDING_PLAN_MENUS=[['assessments?nav=intake&reportCategory=health','健康预评'],['clients/plan-candidates','待选标案']];

export const PC_EXECUTION_MENUS=[['execution/patients','客户执行跟进'],['followups/today','健管师跟踪随访'],['execution/evaluation','执行评价']];
export const PC_DETECTION_ROUTE='execution/detections';
export const PC_DETECTION_MENUS=[['execution/detections/robots','机器人检测'],['execution/detections/tongue','体质检测'],['execution/detections/watches','智能手表采集'],['execution/detections/rings','智能戒指采集']];
export const PC_ASSESSMENT_MENUS=[['assessments/stage','阶段性评估办理'],['assessments/end','期末评估办理']];
export const PC_EXIT_MENUS=[['assessments/stage?nav=enrollment','评估办理'],['care/exit/handling','出组办理']];
export const PC_REPORT_MENUS={id:'report-monitoring',label:'报告与监测',icon:'file',children:[
 ['report-monitoring/indicators','设备监测采集'],['report-monitoring/detections','检测与上传报告'],
 ['assessments?nav=reports','综合评估报告']
],subgroups:{
 'report-monitoring/indicators':[['execution/detections/watches?nav=reports','智能手表采集'],['execution/detections/rings?nav=reports','智能戒指采集']],
 'report-monitoring/detections':[['report-monitoring/uploads','客户上传报告'],['execution/detections/robots?nav=reports','机器人检测'],['execution/detections/tongue?nav=reports','体质检测']]
}};

export const PC_MENU_GROUPS = [
 {id:'work',label:'工作台',icon:'home',children:[['work/today','今日工作'],['work/messages','消息提醒'],['work/contacts','真人联系请求'],['reports','报告资料处理']]},
 {id:'clients',label:'客户管理',icon:'users',children:[['clients','客户列表'],['clients/appointments','客户预约列表'],['customer-rights','客户权益列表'],['clients/redemptions','权益核销'],['clients/tags','客户标签管理']]},
 {id:'pending-plans',label:'待选方案',icon:'file',children:PC_PENDING_PLAN_MENUS},
 {id:'care',label:'方案入组',icon:'calendar',children:PC_ENROLLMENT_MENUS,subgroups:{'care/execution':PC_EXECUTION_MENUS,'care/exit':PC_EXIT_MENUS}},
 PC_REPORT_MENUS,
 {id:'operations',label:'客户运营',icon:'bell',children:[['operations/records','运营记录'],['operations/content','内容管理'],['operations/configuration','运营规则配置']],subgroups:{'operations/records':[['operations/education-push','教育内容推送'],['customer-points','客户积分']],'operations/content':[...PC_OPERATION_CONTENT_ROUTES.map(([route,label])=>[route,label]),['operations/content/education-review','教育推送审核']],'operations/configuration':[['operations/education-config','个性化教育配置'],['operations/content-types','内容类型配置'],['operations/content-columns','活动配置'],['operations/point-rules','积分规则'],['operations/redemption-config','积分换购配置'],['operations/lottery','抽奖配置']]}},
 {id:'commerce/orders',label:'商城管理',icon:'bag',children:[['commerce/orders','订单列表'],['commerce/products','单品管理'],['commerce/packages','套餐管理'],['commerce/categories','商品分类'],['commerce/display','商城展示配置'],['commerce/inventory','库存'],['commerce/aftersales','售后列表'],['commerce/coupons','权益券管理']]},
 {id:'stores/store-a/appointments',label:'门店管理',icon:'home',children:['a','b','c','d'].map(code=>['stores/store-'+code+'/appointments',code.toUpperCase()+'门店'])},
 {id:'device-management',label:'设备管理',icon:'scale',children:[['device-management/config','设备配置'],['device-management/list','设备列表']],subgroups:{'device-management/list':[['device-management/rings','戒指'],['device-management/watches','手表'],['device-management/robots','检测机器人'],['device-management/biochemical','生化检测仪']]}},
 {id:'archive-config/forms',label:'健管档案配置',icon:'file',children:[['archive-config/forms','分类表单库'],['archive-config/templates','标准模板'],['archive-config/execution-rules','方案执行机制']],subgroups:{'archive-config/forms':PC_ARCHIVE_FORM_MENUS}},
 {id:'system/accounts',label:'系统配置',icon:'settings',adminOnly:true,children:[['system/roles','角色配置'],['system/accounts','账号配置'],['system/agents','AI智能体配置']]}
];

export function pcGroupRoutes(group){
 const leaves=items=>items.flatMap(([route])=>group.subgroups?.[route]?leaves(group.subgroups[route]):[route]);
 return group.children?leaves(group.children):[group.route];
}
export function pcNavigationGroup(route){
 if(pcEnrollmentPageInfo(route))return 'care';
 const parent=pcOperationRequirementParent(route);if(parent)return pcNavigationGroup(parent);
 const path=String(route||'').split('?')[0];
 const navigation=new URLSearchParams(String(route||'').split('?')[1]||'').get('nav');
 if(navigation==='intake')return new URLSearchParams(String(route||'').split('?')[1]||'').get('reportCategory')==='health'?'pending-plans':'care';
 if(navigation==='reports'||path.startsWith('report-monitoring/')||path.startsWith('execution/detections'))return 'report-monitoring';
 if(path==='archive-config/services'||path.startsWith('archive-config/services/'))return 'clients';
 if(PC_MERGED_POINT_ROUTES.includes(path))return 'operations';
 if(path.startsWith('system/dictionary'))return 'archive-config/forms';
 if(path.startsWith('system/devices')||path.startsWith('device-management'))return 'device-management';
 if(path==='stores'||path.startsWith('stores/'))return 'stores/store-a/appointments';
 if(/^system\/(design|rules)(?:\/|$)/.test(path))return 'archive-config/forms';
 if(path.startsWith('archive-config/'))return 'archive-config/forms';
 if(path==='customer-points')return 'operations';
 if(path==='customer-rights')return 'clients';
 if(path==='clients/plan-candidates'||path.startsWith('clients/plan-candidates/'))return 'pending-plans';
 if(path.startsWith('client/')||path.startsWith('clients/')||path.startsWith('client-admin/')||path.startsWith('entitlement/')||path.startsWith('conditions'))return 'clients';
 if(path.startsWith('followups')||path.startsWith('execution')||path==='assessments'||path.startsWith('assessments/'))return 'care';
 const candidates=PC_MENU_GROUPS.flatMap(group=>[...pcGroupRoutes(group),...(group.children||[]).map(([route])=>route)].map(route=>({id:group.id,route}))).sort((a,b)=>b.route.length-a.route.length);
 return candidates.find(item=>path===item.route||path.startsWith(item.route+'/'))?.id || (path.startsWith('care')?'care':'work');
}
export function pcNavigationChild(group,route){
 const enrollmentPage=pcEnrollmentPageInfo(route);if(group.id==='care'&&enrollmentPage)return enrollmentPage.entry.menu||enrollmentPage.entry.route;
 const parent=pcOperationRequirementParent(route);if(parent)return pcNavigationChild(group,parent);
 const [path,query='']=String(route||'').split('?');
 if(group.id==='report-monitoring')return pcGroupRoutes(group).find(key=>key.split('?')[0]===path)||pcGroupRoutes(group)[0];
 if(group.id==='operations'&&PC_MERGED_POINT_ROUTES.includes(path))return 'customer-points';
 if(group.id==='operations'&&['operations/records','operations/content','operations/configuration'].includes(path))return group.subgroups[path][0][0];
 if(group.id==='pending-plans')return path==='clients/plan-candidates'||path.startsWith('clients/plan-candidates/')?'clients/plan-candidates':PC_PENDING_PLAN_MENUS[0][0];
 if(group.id==='care'){
  if(path==='care/plan')return 'care/plan';
  if(path==='care/plan-selection')return 'care/plan';
  if(path==='assessments'&&new URLSearchParams(query).get('nav')==='intake')return 'assessments?nav=intake&reportCategory=stage';
  if(['assessments/stage','assessments/end','assessments/record'].includes(path)||path.startsWith('assessments/record/'))return 'assessments/stage?nav=enrollment';
  if(path.startsWith('followups'))return 'followups/today';
 }
 if(group.id==='clients'&&path.startsWith('archive-config/services/')){const aliases={scenes:'flows',tools:'flows',roles:'team',content:'plans'};const key=path.split('/')[2];return 'archive-config/services/'+(aliases[key]||key);}
 if(group.id==='operations'&&/^operations\/(games|sharing|participation)(?:\/|$)/.test(path))return path==='operations/games'?'operations/content/play':'operations/content/read';
 if(group.id==='clients')return group.children.some(([route])=>route===path)?path:'clients';
 if(group.id==='device-management')return path==='device-management/list'?'device-management/rings':['rings','watches','robots','biochemical'].some(type=>path.startsWith('device-management/'+type))?path.split('/').slice(0,2).join('/'):'device-management/config';
 if(group.id==='archive-config/forms'&&(path.startsWith('archive-config/forms')||path.startsWith('system/dictionary'))){
  const category=new URLSearchParams(query).get('category');
  return PC_ARCHIVE_FORM_MENUS.find(([route])=>new URLSearchParams(route.split('?')[1]).get('category')===category)?.[0]||PC_ARCHIVE_FORM_MENUS[0][0];
 }
 if(group.id==='archive-config/forms'&&path.startsWith('archive-config/templates'))return 'archive-config/templates';
 if(group.id==='stores/store-a/appointments')return path.replace(/\/inventory$/,'/appointments');
 return [...pcGroupRoutes(group)].sort((a,b)=>b.length-a.length).find(key=>path===key||path.startsWith(key+'/'))||pcGroupRoutes(group)[0];
}

// A secondary entry stays in the vertical rail. Its children are content tabs.
export function pcNavigationTrail(group,route){
 if(!group?.children)return [];
 const selected=pcNavigationChild(group,route);
 const walk=(items,trail=[])=>{
  for(const item of items){
   const next=[...trail,item];if(item[0]===selected)return next;
   const found=group.subgroups?.[item[0]]&&walk(group.subgroups[item[0]],next);if(found)return found;
  }
  return null;
 };
 return walk(group.children)||[];
}
export function pcNavigationParent(group,route){return pcNavigationTrail(group,route)[0]?.[0]||group?.children?.[0]?.[0]||'';}
export function pcNavigationTabs(group,route,allow=()=>true){
 if(/^system\/dictionary(?:\/|\?|$)/.test(String(route||'')))return [];
 const parent=pcNavigationParent(group,route),selected=pcNavigationChild(group,route);
 return (group?.subgroups?.[parent]||[]).filter(([path])=>allow(path)).map(([path,label])=>({route:path,label,active:path===selected}));
}
export function pcNavigationTabRoute(target,current){
 if(!target.startsWith('archive-config/services/'))return target;
 const [path,query='']=target.split('?'),next=new URLSearchParams(query),scope=new URLSearchParams(String(pcOperationRequirementParent(current)||current||'').split('?')[1]||'');
 for(const key of ['template','version','scene','stage','tier'])if(scope.has(key)&&!next.has(key))next.set(key,scope.get(key));
 return path+(next.size?'?'+next:'');
}

// Container links open their first existing page; no empty menu page is added.
export function pcNavigationRoute(route){
 const [path,query='']=String(route||'').split('?'),params=new URLSearchParams(query);
 if(path==='page-requirements/client-family'){
  const customer=params.get('customer');
  return customer?'client/'+encodeURIComponent(customer)+'/framework/family':'clients';
 }
 if(path==='work')return 'work/messages';
 if(path==='report-monitoring/today')return 'execution/patients'+(query?'?'+query:'');
 if(params.get('nav')==='reports'&&['assessments/stage','assessments/end'].includes(path)){params.set('stage',path.split('/')[1]);return 'assessments?'+params;}
 if(path==='assessments/reports')return 'assessments'+(query?'?'+query:'');
 if(path==='assessments'&&['score','cycle'].includes(params.get('tab'))){const target=params.get('tab')==='score'?'scores':'cycles';params.delete('tab');return 'assessments/'+target+(params.size?'?'+params:'');}
 if(path==='operations/signins'&&params.get('pcMenu')==='signins')return route;
 if(PC_MERGED_POINT_ROUTES.includes(path))return 'customer-points'+(query?'?'+query:'');
 if(path==='operations/points')return 'customer-points'+(query?'?'+query:'');
 if(path==='pending-plans')return PC_PENDING_PLAN_MENUS[0][0]+(query?'&'+query:'');
 if(path==='care/plan-selection')return 'care/plan'+(query?'?'+query:'');
 if(path==='care/execution')return PC_EXECUTION_MENUS[0][0]+(query?'?'+query:'');
 if(path==='care/exit'){params.set('nav','enrollment');return 'assessments/stage?'+params;}
 if(path==='care/intake')return 'care/intake/baseline'+(query?'?'+query:'');
 if(path==='reports'&&params.get('nav')==='intake')return 'care/intake/baseline';
 if(path==='care/analysis'){params.set('nav','intake');params.set('reportCategory','stage');return pcNavigationRoute('assessments?'+params);}
 if(path==='report-monitoring/adopted'||path==='assessment-management'){params.set('nav','intake');return pcNavigationRoute('assessments?'+params);}
 if(path==='assessments'&&params.get('nav')==='intake'){
  const category=params.get('reportCategory');
  if(category==='cycle')return 'execution/evaluation';
  if(category==='detection')return 'care/intake/baseline';
  if(!['health','stage'].includes(category))params.set('reportCategory','stage');
 }
 if(PC_REPORT_MENUS.subgroups[path]){const target=PC_REPORT_MENUS.subgroups[path][0][0];return pcNavigationRoute(target+(query?(target.includes('?')?'&':'?')+query:''));}
 if(path==='menu/detections')return PC_DETECTION_ROUTE+(query?'?'+query:'');
 if(PC_DETECTION_MENUS.some(([route])=>route===path)||path==='reports'&&params.get('view')==='original'&&['robot','tongue'].includes(params.get('reportType'))){
  const category=path==='reports'?(params.get('reportType')==='robot'?'robots':'tongue'):path.split('/').at(-1);
  params.delete('nav');
  params.delete('view');
  params.delete('reportType');
  params.set('category',category);
  return PC_DETECTION_ROUTE+'?'+params;
 }
 if(path==='operations/content')return params.has('panel')?'operations/content/read?'+query:PC_OPERATION_CONTENT_ROUTES[0][0]+(query?'?'+query:'');
 if(path==='operations/records'||path==='operations/configuration')return PC_MENU_GROUPS.find(group=>group.id==='operations').subgroups[path][0][0]+(query?'?'+query:'');
 if(path==='archive-config/services')return 'archive-config/services/flows'+(query?'?'+query:'');
 if(path==='archive-config/forms'&&!PC_ARCHIVE_FORM_MENUS.some(([route])=>new URLSearchParams(route.split('?')[1]).get('category')===params.get('category')))params.set('category','02');
 return path+(params.size?'?'+params:'');
}

export const PC_ADMIN_ONLY_ROUTES=new Set(['system/design','system/rules','device-management/rings','device-management/watches','device-management/robots','device-management/biochemical','system/roles','system/accounts','system/agents']);
export const PC_NEW_OPTIONAL_ROUTES=new Set(['commerce/coupons']);
