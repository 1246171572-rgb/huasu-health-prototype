import {PC_MENU_GROUPS,PC_ENROLLMENT_STAGES,PC_ASSESSMENT_MENUS,PC_DETECTION_MENUS,PC_ADMIN_ONLY_ROUTES,PC_NEW_OPTIONAL_ROUTES,PC_SERVICE_CONFIGURATION_ROUTES,PC_OPERATION_CONTENT_ROUTES,PC_MERGED_POINT_ROUTES,PC_BASE_DATA_PERMISSION_ROUTES} from './pc-navigation.mjs';
import {pcOperationRequirementParent} from './pc-operation-requirements.mjs';
import {pcEnrollmentPageInfo} from './pc-enrollment-pages.mjs';

const copy=value=>JSON.parse(JSON.stringify(value));
const reusedMenuPermissions={'care/plan-selection':'care','execution/evaluation':'execution/patients','archive-config/execution-rules':'archive-config/templates'};
const permissionKey=route=>{
 const path=route.split('?')[0];
 if(path==='clients/plan-candidates'||path.startsWith('clients/plan-candidates/'))return 'clients';
 if(PC_ENROLLMENT_STAGES.some(([stage])=>stage===path)||path.startsWith('care/intake/')||path==='care/exit/handling')return 'care';
 return reusedMenuPermissions[path]||({'work/today':'work/messages','report-monitoring/uploads':'reports','report-monitoring/adopted':'assessments','followups/today':'followups','assessment-management':'assessments'}[path]||path);
};
const menuNode=(group,[route,label])=>{
 const children=route==='assessments/stage?nav=enrollment'?PC_ASSESSMENT_MENUS:!['archive-config/templates','archive-config/forms'].includes(route)&&group.subgroups?.[route];
 return {id:route,route:permissionKey(route),label:route==='archive-config/templates'?'标准模板（含全部病种／专项）':label,adminOnly:!!group.adminOnly||PC_ADMIN_ONLY_ROUTES.has(route),...(children?{children:children.map(item=>menuNode(group,item))}:{})};
};
export const PC_ROLE_MENU_TREE=PC_MENU_GROUPS.map(group=>({id:group.id,route:group.children?group.id:permissionKey(group.route),label:group.label,icon:group.icon,adminOnly:!!group.adminOnly,...(group.children?{children:group.children.filter(([route])=>!['clients/appointments','clients/redemptions'].includes(route)).map(item=>menuNode(group,item))}:{})}));
PC_ROLE_MENU_TREE.find(node=>node.id==='clients').children.push({id:'conditions',route:'conditions',label:'监测与评估详情（原有访问权限）'});
const leaves=tree=>tree.flatMap(node=>node.children?.length?leaves(node.children):[node]);
const ALL_MENU_LEAVES=leaves(PC_ROLE_MENU_TREE);
// The former condition page remains available through existing detail links.
const ALL_ROUTES=[...new Set(ALL_MENU_LEAVES.map(node=>node.route))];
const BUSINESS_ROUTES=ALL_MENU_LEAVES.filter(node=>!node.adminOnly&&!node.route.startsWith('system/')).map(node=>node.route);
const DEFAULT_BUSINESS_ROUTES=BUSINESS_ROUTES.filter(route=>!PC_NEW_OPTIONAL_ROUTES.has(route));
const LAYOUT_VERSION='20261107-operations-points-interactions';
const MANAGER_MENU_ADDITIONS=['device-management/config',...Object.values(PC_MENU_GROUPS.find(group=>group.id==='operations')?.subgroups||{}).flat().map(([route])=>route)];
function migrateMenuRoutes(row){
 if(row.assessmentMenuVersion!=='20261111-three-assessments'){
  if(row.menuRoutes.includes('assessments'))row.menuRoutes=[...new Set([...row.menuRoutes,'assessments/stage','assessments/end'])];
  row.assessmentMenuVersion='20261111-three-assessments';
 }
 if(row.commerceDisplayMenuVersion!=='20261110-commerce-display'){if(row.menuRoutes.some(route=>route.startsWith('commerce/')))row.menuRoutes=[...new Set([...row.menuRoutes,'commerce/display'])];row.commerceDisplayMenuVersion='20261110-commerce-display';}
 if(row.clientTagMenuVersion!=='20261110-client-tags'){if(row.menuRoutes.includes('clients'))row.menuRoutes=[...new Set([...row.menuRoutes,'clients/tags'])];row.clientTagMenuVersion='20261110-client-tags';}
 if(row.educationMenuVersion!=='20261110-education-review'){if(row.menuRoutes.some(r=>r==='operations/education-push'||r.startsWith('operations/content')))row.menuRoutes=[...new Set([...row.menuRoutes,'operations/content/education-review'])];if(row.menuRoutes.some(r=>['operations/point-rules','operations/content-types'].includes(r)))row.menuRoutes=[...new Set([...row.menuRoutes,'operations/education-config'])];row.educationMenuVersion='20261110-education-review';}
 if(PC_MERGED_POINT_ROUTES.some(route=>row.menuRoutes.includes(route))&&!row.menuRoutes.includes('customer-points'))row.menuRoutes.push('customer-points');
 if(row.contentMenuVersion!=='20261110-content-columns'){
  if(row.menuRoutes.includes('operations/content'))row.menuRoutes=[...new Set([...row.menuRoutes,...PC_OPERATION_CONTENT_ROUTES.map(([route])=>route),'operations/content-types','operations/content-columns'])];
  row.contentMenuVersion='20261110-content-columns';
 }
 if(row.smartDetectionMenuVersion!=='20261107-smart-detections'){if(row.id==='manager'&&row.menuRoutes.some(route=>['execution/patients','followups','followups/today'].includes(route))){for(const [route] of PC_DETECTION_MENUS)if(!row.menuRoutes.includes(route))row.menuRoutes.push(route);}row.smartDetectionMenuVersion='20261107-smart-detections';}
 if(row.id==='manager'&&row.workMessagesMenuVersion!=='20261107-work-messages'){
  if(row.menuRoutes.includes('work')&&BUSINESS_ROUTES.includes('work/messages'))row.menuRoutes=[...new Set([...row.menuRoutes,'work/messages'])];
  row.workMessagesMenuVersion='20261107-work-messages';
 }
 if(row.menuLayoutVersion===LAYOUT_VERSION)return;
 const old=new Set(row.menuRoutes);
 const inherit={work:['work/contacts'],clients:['customer-points','customer-rights'],followups:['execution/patients'],'commerce/products':['commerce/packages'],'operations/redemption':['operations/redemption-config'],'archive-config/templates':PC_SERVICE_CONFIGURATION_ROUTES.map(([route])=>route),'operations/content':['operations/games','operations/sharing','operations/participation']};
 for(const [source,targets] of Object.entries(inherit))if(old.has(source))for(const target of targets)old.add(target);
 if(row.id==='manager')for(const route of MANAGER_MENU_ADDITIONS)if(BUSINESS_ROUTES.includes(route))old.add(route);
 row.menuRoutes=[...old];row.menuLayoutVersion=LAYOUT_VERSION;
}
const BUILTIN_ROLES=[{id:'manager',name:'健康管理师'},{id:'admin',name:'管理员'}];
export const PC_ROLE_FIELDS=[
 {entity:'systemRole',key:'id',label:'角色标识',type:'text',browserPath:'db.pcSystemRoles[].id',readOnly:true},
 {entity:'systemRole',key:'name',label:'角色名称',type:'text',browserPath:'db.pcSystemRoles[].name',readOnly:true},
 {entity:'systemRole',key:'menuRoutes',label:'可见菜单',type:'multiselect',options:ALL_MENU_LEAVES.map(node=>[node.route,node.label]),browserPath:'db.pcSystemRoles[].menuRoutes'},
 {entity:'systemRole',key:'updatedAt',label:'更新时间',type:'text',browserPath:'db.pcSystemRoles[].updatedAt',readOnly:true},
 {entity:'systemRole',key:'updatedBy',label:'配置人',type:'text',browserPath:'db.pcSystemRoles[].updatedBy',readOnly:true}
];
export const PC_ROLE_FIELD_SCOPES=[{route:'system/roles',entity:'systemRole',mode:'list'},{route:'system/roles/:roleId',entity:'systemRole',mode:'permission-editor'}];
export function ensurePcRoles(db){
 if(!Array.isArray(db.pcSystemRoles))db.pcSystemRoles=[];
 for(const builtin of BUILTIN_ROLES){
  let row=db.pcSystemRoles.find(role=>role.id===builtin.id);
  if(!row){row={...builtin,menuRoutes:[...(builtin.id==='admin'?ALL_ROUTES:DEFAULT_BUSINESS_ROUTES)],menuLayoutVersion:LAYOUT_VERSION};db.pcSystemRoles.push(row);}
  row.name=builtin.name;
  if(builtin.id==='admin')row.menuRoutes=[...ALL_ROUTES];
  else if(!Array.isArray(row.menuRoutes)){row.menuRoutes=[...DEFAULT_BUSINESS_ROUTES];row.menuLayoutVersion=LAYOUT_VERSION;}
  else {migrateMenuRoutes(row);row.menuRoutes=[...new Set(row.menuRoutes.filter(route=>BUSINESS_ROUTES.includes(route)))];}
 }
 return db.pcSystemRoles;
}
export function roleDefinitionFor(db,role){if(!BUILTIN_ROLES.some(row=>row.id===role))return null;return ensurePcRoles(db).find(row=>row.id===role);}
export function allowedPcMenuRoutes(db,role){return [...(roleDefinitionFor(db,role)?.menuRoutes||[])];}
export function pcRoleRouteKey(route){
 const enrollmentPage=pcEnrollmentPageInfo(route);if(enrollmentPage)return pcRoleRouteKey(enrollmentPage.entry.route);
 const parent=pcOperationRequirementParent(route);if(parent)return pcRoleRouteKey(parent);
 let path=String(route||'').replace(/^#/,'').split('?')[0].replace(/^\/+|\/+$/g,'');
 if(Object.hasOwn(PC_BASE_DATA_PERMISSION_ROUTES,path))path=PC_BASE_DATA_PERMISSION_ROUTES[path];
 if(path==='work')return 'work/messages';
 if(path==='work/today')return 'work/messages';
 if(path==='report-monitoring/uploads')return 'reports';
 if(path==='report-monitoring/adopted')return 'assessments';
 if(reusedMenuPermissions[path])return reusedMenuPermissions[path];
 if(PC_MERGED_POINT_ROUTES.includes(path))return 'customer-points';
 const aliases={'operations/content':'operations/content/watch','operations/points':'customer-points','operations/games':'operations/content/play','operations/sharing':'operations/content/read','operations/participation':'operations/content/read','assessments/reports':'assessments','assessments/scores':'assessments','assessments/cycles':'assessments','archive-config/services/scenes':'archive-config/services/flows','archive-config/services/tools':'archive-config/services/flows','archive-config/services/content':'archive-config/services/plans','archive-config/services/roles':'archive-config/services/team',accounts:'system/accounts',config:'archive-config/templates','config/knowledge':'system/rules','system/knowledge':'system/rules','config/rules':'system/rules','config/devices':'device-management/config','system/devices':'device-management/config','device-management':'device-management/config','config/agents':'system/agents',products:'commerce/products',plan:'care',execution:'followups','care/followup':'followups',services:'care','care/plan':'care','care/service':'care'};
 if(Object.hasOwn(aliases,path))path=aliases[path];
 if(path==='archive-config/services'||path.startsWith('archive-config/services/'))return 'archive-config/templates';
 if(/^config\/fields(?:\/|$)/.test(path)||/^care-config(?:\/|$)/.test(path)&&!path.includes('/templates'))path='archive-config/forms';
 if(/^system\/dictionary(?:\/|$)/.test(path))path='archive-config/forms';
 if(/^config\/templates(?:\/|$)/.test(path)||/^care\/templates(?:\/|$)/.test(path)||/^care-config\/templates(?:\/|$)/.test(path))path='archive-config/templates';
 if(path==='commerce/categories'||path.startsWith('commerce/categories/'))path='commerce/categories';
 if(path==='commerce/packages'||path.startsWith('commerce/packages/'))path='commerce/packages';
 if(path==='commerce')path='commerce/orders';
 if(path==='stores')path='stores/store-a/appointments';
 if(path==='device-management/list')path='device-management/rings';
 if(path==='system')path='system/roles';
 if(path==='assessment-management')return 'assessments';
 if(path==='clients/appointments')return 'clients';
 if(path==='clients/redemptions')return 'customer-rights';
 if(path==='clients/tags')return path;
 if(path==='clients/plan-candidates'||path.startsWith('clients/plan-candidates/'))return 'clients';
 if(path==='clients/new'||path.startsWith('client-admin/'))return 'clients';
 if(path.startsWith('clients/'))return 'conditions';
 if(path.startsWith('client/')){const tab=path.split('/')[2]||'overview';return ({conditions:'conditions',plan:'care',assessment:'assessments'})[tab]||'clients';}
 if(path.startsWith('entitlement/'))return 'clients';
 const store=path.match(/^stores\/(store-[a-d])(?:\/(appointments|inventory))?$/);if(store)return 'stores/'+store[1]+'/appointments';
 const direct=[...ALL_ROUTES].sort((a,b)=>b.length-a.length).find(route=>path===route||path.startsWith(route+'/'));
 if(direct)return direct;
 if(/^care(?:\/|$)/.test(path))return 'care';
 return null;
}
export function canAccessPcRoute(db,role,route){
 const enrollmentPage=pcEnrollmentPageInfo(route);
 if(enrollmentPage)return canAccessPcRoute(db,role,enrollmentPage.entry.route)&&canAccessPcRoute(db,role,enrollmentPage.source);
 const [path,query='']=String(route).replace(/^#/,'').split('?');
 if(Object.hasOwn(PC_BASE_DATA_PERMISSION_ROUTES,path))return canAccessPcRoute(db,role,PC_BASE_DATA_PERMISSION_ROUTES[path]);
 if(/^system\/dictionary(?:\/|$)/.test(path)&&role!=='admin')return false;
 const allowed=allowedPcMenuRoutes(db,role);
 if(path==='execution/detections'){
  const category=new URLSearchParams(query).get('category');
  return PC_DETECTION_MENUS.some(([entry])=>(!category||entry.endsWith('/'+category))&&allowed.includes(entry));
 }
 if(path==='assessments/stage'&&new URLSearchParams(query).get('nav')==='enrollment')return PC_ASSESSMENT_MENUS.some(([route])=>allowed.includes(route));
 const key=pcRoleRouteKey(route);return !!key&&allowed.includes(key);
}
export function savePcRoleAccess(db,payload={}){
 const id=payload.roleId||payload.id||payload.role;
 const current=roleDefinitionFor(db,id);if(!current)throw Error('请选择已有角色');
 if(id==='admin')throw Error('管理员固定拥有全部界面权限');
 if(payload.name!==undefined&&payload.name!==current.name)throw Error('角色名称固定');
 if(!Array.isArray(payload.menuRoutes))throw Error('请提交菜单权限清单');
 if(payload.menuRoutes.some(route=>!BUSINESS_ROUTES.includes(route)))throw Error('菜单权限包含未开放的配置或未知菜单');
 current.menuRoutes=BUSINESS_ROUTES.filter(route=>payload.menuRoutes.includes(route));
 current.updatedAt=String(payload.updatedAt||'2026-10-22');current.updatedBy=String(payload.updatedBy||'');
 return copy(current);
}
