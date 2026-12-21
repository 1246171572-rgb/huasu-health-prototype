import {EXPERIENCE_KEY} from './service-experience-data.mjs';
import {STORE_KEY} from './store.mjs';
import {renderBusinessSummaryUi,enhanceBusinessSummaryEntrypoints,mountBusinessSummaryUi} from './pc-business-summary-ui.mjs';
import {INDICATOR_TEMPLATE_KEY} from './archive-indicator-config-model.mjs';
import {CLIENT_CYCLE_STATE_KEY} from './pc-client-cycle-state.mjs';
if(typeof window!=='undefined')window.addEventListener('storage',event=>{if(event.key===CLIENT_CYCLE_STATE_KEY||event.key===INDICATOR_TEMPLATE_KEY||(event.key===STORE_KEY&&location.hash.split('?')[0]==='#clients')||(event.key===EXPERIENCE_KEY&&/^#client\/[^/]+\/(?:framework\/offline|plan\/(?:preview|create))/.test(location.hash)))window.dispatchEvent(new Event('demo-change'));});
import {mountStatusDictionary} from './pc-status-dictionary-ui.mjs';
import {mountClientOperationLog} from './pc-client-operation-log.mjs';
import {markBusinessFields,businessFieldAttrs} from './pc-business-field-contract.mjs';
import {renderOperationsPrototype,mountOperationsPrototype} from './pc-prototype-operations.mjs?v=20261107-display-fill';
import {renderCommercePrototype,mountCommercePrototype} from './pc-prototype-commerce.mjs?v=20261110-shop-display2';
import {renderAdminPrototype,mountAdminPrototype} from './pc-prototype-admin.mjs?v=20261107-display-fill';
import {renderWorkPrototype,mountWorkPrototype} from './pc-prototype-work.mjs';
import {renderArchivePrototype,mountArchivePrototype} from './pc-prototype-archive.mjs?v=20261110-service-list-columns';
import {renderClientsPrototype,mountClientsPrototype,clientReportRecords} from './pc-prototype-clients.mjs?v=20261107-display-fill';
import {renderCarePrototype,mountCarePrototype} from './pc-prototype-care.mjs?v=20261107-display-fill';
import {renderExecutionPrototype,mountExecutionPrototype} from './pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {renderPcAssessmentManagement,mountPcAssessmentManagement} from './pc-assessment-management.mjs';
import {renderSmartDetections,mountSmartDetections} from './pc-smart-detections.mjs';
import {pcReportForm} from './pc-report-integration.mjs';
import {clearPcCoreView,refreshPcIntake} from './pc-core-api.mjs';
import {mountPcProfileData} from './pc-profile-data.mjs';
import {closeDemoSession} from './demo-data-client.mjs';
import {renderPcRoles,pcRoleAction,pcRoleForm} from './pc-role-config.mjs?v=20261028c';
import {renderPcScoreDesign,pcScoreDesignAction,pcScoreDesignForm} from './pc-score-design.mjs?v=20261029';
import {canAccessPcRoute,allowedPcMenuRoutes,ensurePcRoles} from './pc-role-config-model.mjs?v=20261110-commerce-final1';
import {renderPcSystemConfig,pcSystemAction,pcSystemForm} from './pc-system-config.mjs?v=20261028c';
import {renderPcStores,pcStoreAction,pcStoreForm} from './pc-stores.mjs?v=20261028c';
import {renderEntitlementLookup,pcEntitlementAction} from './pc-entitlements.mjs?v=20261028c';
import {renderPcCommerce,pcCommerceAction,pcCommerceForm} from './pc-commerce.mjs?v=20261028c';
import {renderPcClientArchive,pcClientArchiveAction,pcClientArchiveForm} from './pc-client-archive.mjs?v=20261106-client-clean1';
import {renderArchiveConfiguration,discardPcTemplateDraft,renderArchiveDictionary,archiveAction,archiveForm} from './pc-archive-config.mjs?v=20261110-form-followup-items';
import {productCopy,presentProduct} from './product-presentation.mjs';
import {enhancePcUi,setPcUiCustomers} from './pc-ui.mjs?v=20261028c';
import {renderWorkDashboard,filterWorkDashboard} from './pc-workbench-model.mjs?v=20261028c';
import {selectFollowupRows,followupTaskRows,FOLLOWUP_KINDS} from './pc-followup-model.mjs?v=20261028c';
import {diseasePage} from './disease-pages.mjs?v=20261028c';
import {pcNavigationRoute} from './pc-navigation.mjs';
import {mountPcBaseData,renderPcBaseData} from './pc-base-data.mjs';
import {PC_WORKBENCH_MENUS,pcWorkbenchMenuRoutes,pcWorkbenchMenuSelection,pcWorkbenchPageRoute} from './pc-workbench-navigation.mjs';
import {renderPcBusinessList} from './pc-business-list-pages.mjs';
import {pcEnrollmentPageInfo,pcEnrollmentPageRoute,mountPcEnrollmentNavigation,resolvePcEnrollmentNavigation} from './pc-enrollment-pages.mjs';
import {renderPcCustomerPageTabs,mountPcCustomerPageTabs,resetPcCustomerPageTabs} from './pc-customer-page-tabs.mjs';
import {renderPcFrameworkPage,enhancePcFrameworkModules} from './pc-framework-pages.mjs';
import {renderPcDevicePage} from './pc-device-pages.mjs';
import {renderPcRequirementPage,appendPcRequirementNotes,observePcRequirementModals} from './pc-requirement-notes.mjs';
import {canonicalPcConfigurationRoute,canonicalPcManagerRoute} from './pc-pages.mjs?v=20261028c';
import {mockWorkspaceBanner} from './pc-tools.mjs?v=20261028c';
import {load,TODAY,save,reset,action} from './store.mjs';
import {e,icon,logo,badge,btn,link,field,select,check,form,empty,modal,closeModal,toast,configure,professionalIdentity,actorFor,roleCode,roleLabel,stats} from './ui.mjs?v=20261028c';
import {authorizedPatients,roleActive} from './workflows.mjs?v=20261028c';
export const pcRole=()=>professionalIdentity('pc');
export function handlePcClientAction(act,b){
 const role=pcRole();if(!['manager','admin'].includes(role)||!roleActive(role))return false;
 if(!canAccessPcRoute(load(),role,route()))throw Error('当前角色未开放此菜单');
 return pcClientArchiveAction(act,b,authorizedPatients(role),load(),{role});
}
export function handlePcClientForm(name,v){
 if(!['w-pc-archive-create','w-pc-archive-record','w-pc-archive-select','w-pc-archive-deliver','w-pc-care-confirm'].includes(name))return false;
 const role=pcRole();if(!['manager','admin'].includes(role)||!roleActive(role))throw Error('请登录工作人员账号');
 if(!canAccessPcRoute(load(),role,route()))throw Error('当前角色未开放此菜单');
 return pcClientArchiveForm(name,v,authorizedPatients(role),load(),{role});
}
const route=()=>location.hash.replace(/^#/,'')||'work';
const customerIntakeRoute=path=>path.split('?')[0]==='care/intake/baseline';
function workbenchSidebar(groups,selected,trail,allowed,stores){
 const panels=new Map();
 const current=trail[0]?.[0];
 function leaf([path,label],level){
  if(path&&!allowed(path))return '';
  const active=path&&path===trail[level-2]?.[0];
  const storeName=path.startsWith('stores/')?stores?.find(store=>store.id===path.split('/')[1])?.name:'';
  return '<a class="pc-secondary-item'+(active?' active':'')+'" data-menu-level="'+level+'"'+
   (path?' href="#'+e(path)+'"':' aria-disabled="true"')+(active?' aria-current="page"':'')+'>'+e(storeName||label)+'</a>';
 }
 const items=groups.map(group=>{
  const title=icon(group.icon,20)+'<span>'+e(group.label)+'</span>';
  if(!group.children.length)return '<div class="pc-primary-item" aria-disabled="true">'+title+'</div>';
  const children=group.children.map(([path,label])=>{
   const pages=group.subgroups?.[path];
   if(!pages)return leaf([path,label],2);
   const links=pages.map(item=>leaf(item,3)).join('');
   if(!links)return '';
   panels.set(path,'<div class="pc-secondary-heading">'+e(label)+'</div><nav aria-label="'+e(label)+'三级菜单">'+links+'</nav>');
   return '<button type="button" class="pc-secondary-item'+(current===path?' active':'')+'" data-menu-level="2" data-menu-group="'+e(path)+'" aria-controls="pc-tertiary-menu" aria-expanded="'+(current===path)+'">'+e(label)+icon('chevron',16)+'</button>';
  }).join('');
  return '<details class="pc-primary-group"'+(selected===group?' open':'')+'><summary class="pc-primary-item'+(selected===group?' active':'')+'">'+title+icon('chevron',16)+'</summary>'+
   '<div role="group" aria-label="'+e(group.label)+'二级菜单">'+children+'</div></details>';
 }).join('');
 const html='<nav class="pc-primary-sidebar" aria-label="一级菜单"><a class="logo pc-brand-mark" href="#work" aria-label="华溯健康工作台">'+logo()+'</a><div class="pc-primary-links">'+items+'</div></nav>'+
  '<aside id="pc-tertiary-menu" class="pc-secondary-sidebar"'+(panels.has(current)?'':' hidden')+'>'+(panels.get(current)||'')+'</aside>';
 function mount(root){
  const layout=root.querySelector('.pc-dual-navigation');
  if(!layout)return;
  const tree=layout.querySelector('.pc-primary-links'),column=layout.querySelector('#pc-tertiary-menu');
  const page=tree.querySelector('.pc-primary-group[open]'),entry=tree.querySelector('.pc-secondary-item.active');
  const buttons=tree.querySelectorAll('[data-menu-group]');
  let expanded=page;
  // Browse a submenu without changing the current route, page tab or form.
  function showBranch(button,group=button?.closest('details')||page){
   const panel=panels.get(button?.dataset.menuGroup);
   layout.classList.toggle('pc-navigation-direct',!panel);
   column.hidden=!panel;
   column.innerHTML=panel||'';
   buttons.forEach(item=>item.setAttribute('aria-expanded',String(item===button)));
   const focused=button||(group===page?entry:null);
   tree.querySelectorAll('.active').forEach(item=>item.classList.remove('active'));
   focused?.classList.add('active');
   group?.querySelector('summary').classList.add('active');
  }
  tree.addEventListener('click',event=>{
   const button=event.target.closest('[data-menu-group]');
   if(button)showBranch(button);
  });
  tree.addEventListener('toggle',event=>{
   const group=event.target;
   if(group.open){
    if(group===expanded)return;
    if(expanded)expanded.open=false;
    expanded=group;
   }else{
    // Ignore the previous group's delayed close event.
    if(group!==expanded)return;
    expanded=null;
   }
   showBranch(expanded===page&&panels.has(current)?entry:null,expanded);
  },true);
  layout.addEventListener('click',event=>{
   const link=event.target.closest('.pc-primary-links a[href],.pc-secondary-sidebar a[href],.pc-customer-page-tabs a[href]');
   if(!link||link.getAttribute('href')!==location.hash||!page)return;
   page.open=true;
   showBranch(panels.has(current)?entry:null);
  });
  if(entry&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{
   if(!entry.isConnected)return;
   const box=tree.getBoundingClientRect(),row=entry.getBoundingClientRect();
   if(row.bottom>box.bottom)tree.scrollTop+=row.bottom-box.bottom+8;
  });
 }
 return {html,direct:!panels.has(current),mount};
}
export function pcRender(){
 const role=pcRole();if(role==='doctor'){resetPcCustomerPageTabs();document.querySelector('#app').innerHTML=externalDoctor();return;}
 if(!role||!roleActive(role)){resetPcCustomerPageTabs();document.querySelector('#app').innerHTML=login();return;}
 const db=load();ensurePcRoles(db);const raw=route();
 let navigationRoute=pcNavigationRoute(canonicalPcConfigurationRoute(canonicalPcManagerRoute(resolvePcEnrollmentNavigation(raw))));
 const enrollmentPage=pcEnrollmentPageInfo(navigationRoute);
 const resolvedRoute=pcNavigationRoute(canonicalPcConfigurationRoute(canonicalPcManagerRoute(enrollmentPage?.source||navigationRoute)));
 if(enrollmentPage&&resolvedRoute!==enrollmentPage.source)navigationRoute=pcEnrollmentPageRoute(resolvedRoute,enrollmentPage);
 const r=pcWorkbenchPageRoute(resolvedRoute);
 if(navigationRoute!==raw)location.hash=navigationRoute;
 const allow=path=>canAccessPcRoute(db,role,path)&&(!enrollmentPage||path!==r||canAccessPcRoute(db,role,navigationRoute));
 const prototypeContext={patients:authorizedPatients(role),db,role,allowPcRoute:allow,reportRecordsForPatient:patient=>clientReportRecords(patient,db)};
 mountClientOperationLog(prototypeContext);
 setPcUiCustomers(prototypeContext.patients);
 const prototypeRoute=/^(?:work(?:\/|$)|reports(?:\/|$)|report-monitoring(?:\/|$)|clients(?:\/|$)|client\/|customer-points|customer-rights|archive-config(?:\/|$)|base-data\/|care(?:\/|$)|execution(?:\/|$)|followups(?:\/|$)|assessments(?:\/|$)|operations(?:\/|$)|device-management(?:\/|$)|commerce(?:\/|$)|stores(?:\/|$)|system(?:\/|$)|page-requirements\/)/.test(r.split('?')[0]);
 const menu=pcWorkbenchMenuSelection(enrollmentPage?.origin||navigationRoute,db.pcCommerce?.stores);
 const menuAllowed=path=>allow(pcWorkbenchPageRoute(path));
 const hasAccessiblePage=group=>pcWorkbenchMenuRoutes(group).some(menuAllowed);
 const visibleGroups=PC_WORKBENCH_MENUS.filter(group=>!group.children.length||hasAccessiblePage(group));
 const selected=visibleGroups.find(group=>group===menu.group)||visibleGroups[0];
 const trail=selected===menu.group?menu.trail:[];
 const parentName=selected?.label||'工作台';
 const name=[parentName,...trail.map(([,label])=>label)].join(' / ');
 let content;
 if(!allow(r)){
  const first=visibleGroups.flatMap(pcWorkbenchMenuRoutes).find(menuAllowed);
  content='<div class="pc-title"><h1>此菜单未开放</h1></div><section class="card"><p>当前角色没有此菜单的访问权限。</p>'+(first?'<a class="btn primary mt" href="#'+e(first)+'">返回可访问菜单</a>':'')+'</section>';
 }else if(r==='work/messages'&&menu.target==='work/messages?pcMenu=dashboard'){
  content=renderWorkDashboard(prototypeContext.patients,db,TODAY);
 }else if(r.startsWith('base-data/')){
  content=renderPcBaseData(r);
 }else{
  const businessView=renderPcBusinessList(r,prototypeContext.patients,db,prototypeContext);
  const frameworkView=renderPcFrameworkPage(r,role,db,authorizedPatients(role)),deviceView=renderPcDevicePage(r,role,db,authorizedPatients(role));
  const scoreDesignView=renderPcScoreDesign(r),commerceView=renderPcCommerce(r,role,db),storeView=renderPcStores(r,role,db),roleView=renderPcRoles(r,role,db),systemView=role==='admin'?renderPcSystemConfig(r.startsWith('device-management/config')?'system/devices':r,role,db):null;
  const prototypeView=renderPcAssessmentManagement(r,prototypeContext,allow)??renderBusinessSummaryUi(r,prototypeContext)??renderOperationsPrototype(r,prototypeContext)??renderCommercePrototype(r,prototypeContext)??renderWorkPrototype(r,prototypeContext)??renderAdminPrototype(r,prototypeContext)??renderArchivePrototype(r,prototypeContext)??renderClientsPrototype(r,prototypeContext)??renderCarePrototype(r,prototypeContext)??renderSmartDetections(r,prototypeContext)??renderExecutionPrototype(r,prototypeContext);
  const requirementView=prototypeView??renderPcRequirementPage(r);
  content=requirementView!==null?requirementView:businessView!==null?businessView:frameworkView!==null?frameworkView:deviceView!==null?deviceView:r.startsWith('system/dictionary')?renderArchiveDictionary(r,role):scoreDesignView!==null?scoreDesignView:commerceView!==null?commerceView:storeView!==null?storeView:roleView!==null?roleView:systemView!==null?systemView:r.startsWith('archive-config')?renderArchiveConfiguration(r,role):r.startsWith('system/')?adminPage(r,db):staffPage(r,role,db);
 }
 const sidebar=workbenchSidebar(visibleGroups,selected,trail,menuAllowed,db.pcCommerce?.stores);
 const tabs=renderPcCustomerPageTabs({route:navigationRoute,menu,patients:prototypeContext.patients,identity:role+':'+sessionStorage.getItem('demo-account-pc'),allow:menuAllowed,enrollmentPage,escape:e});
 const header='<header class="pc-header"><nav class="breadcrumb" aria-label="面包屑">工作空间 / <span aria-current="page">'+e(name)+'</span></nav><div class="flex pc-login-identity"><span>'+e(actorFor(role))+'</span>'+badge(roleLabel(role))+btn('退出','pc-logout','secondary')+'</div></header>';
 document.querySelector('#app').innerHTML='<div class="pc-layout pc-dual-navigation '+(sidebar.direct?'pc-navigation-direct ':'')+'followup-product">'+sidebar.html+'<section>'+(tabs?'<div class="pc-customer-page-header">'+header+tabs+'</div>':header)+'<div class="pc-content" data-pc-route="'+e(navigationRoute)+'">'+content+'</div></section></div>';
 const root=document.querySelector('#app');
 sidebar.mount(root);
 if(tabs){
  const fallback=pcWorkbenchMenuRoutes(menu.group).find(menuAllowed)||'work/messages';
  mountPcCustomerPageTabs(root,{fallback,render:pcRender,modal,closeModal,discardTemplate:discardPcTemplateDraft});
 }
 mountPcBaseData(root,allow(r)?r:'',pcRender);
 const intakeDetailClose=root.querySelector('[data-close-plan-intake-detail]');
 intakeDetailClose?.addEventListener('click',()=>{
  const closeTab=root.querySelector('.pc-customer-page-tab.active [data-pc-customer-close]');
  if(closeTab){closeTab.click();return;}
  location.hash='care/intake/baseline';
 });
 if(allow(r))mountStatusDictionary(root,r,prototypeContext);
 if(allow(r)&&!prototypeRoute)void mountPcProfileData(root,r,{accountCode:sessionStorage.getItem('demo-account-pc'),role});
 if(allow(r))enhancePcFrameworkModules(root,r,authorizedPatients(role));
 if(role==='admin'&&r.split('?')[0]==='archive-config/forms')root.querySelector?.('.arc-page-heading, .pc-title')?.insertAdjacentHTML('beforeend','<a class="btn secondary" href="#system/dictionary">字段字典</a>');

 if(allow(r)){mountOperationsPrototype(root,r,prototypeContext);mountCommercePrototype(root,r,prototypeContext);mountWorkPrototype(root,r,prototypeContext);mountAdminPrototype(root,r,prototypeContext);mountArchivePrototype(root,r,prototypeContext);mountClientsPrototype(root,r,prototypeContext);mountCarePrototype(root,r,prototypeContext);mountExecutionPrototype(root,r,prototypeContext);mountSmartDetections(root,r,prototypeContext);mountPcAssessmentManagement(root,r,prototypeContext,allow);}
 if(prototypeRoute)root.querySelectorAll('.pc-framework-notice,[data-framework-cycle]').forEach(node=>node.remove());
 if(allow(r)){enhanceBusinessSummaryEntrypoints(root,r);mountBusinessSummaryUi(root,prototypeContext);}
 presentProduct(root);enhancePcUi(root);
 if(allow(r)&&!prototypeRoute)appendPcRequirementNotes(root,r);
 if(!prototypeRoute)observePcRequirementModals();
 mountPcEnrollmentNavigation(root,customerIntakeRoute(r)?'':navigationRoute);
}
function externalDoctor(){return `<div class="pc-login"><a href="index.html" class="logo">${logo()}</a><h1>医生在合作院方工作</h1><p>本平台PC供健管师及管理员使用。医生接诊、诊疗、处方及收费由合作互联网医院或线下医院承接。</p><div class="stack mt">${link('查看院方承接入口','partner.html?type=hospital','btn primary')}${btn('返回本平台工作人员登录','pc-logout','secondary')}</div></div>`;}
function login(){const db=load(),preferred=new URLSearchParams(location.search).get('role')||'manager';return `<div class="pc-login"><a href="#work" class="logo">${logo()}</a><h1>登录工作台</h1><div class="grid3">${db.accounts.filter(a=>a.role!=='合作院方医生').sort((a,b)=>roleCode(a.role)===preferred?-1:1).map(a=>{const role=roleCode(a.role);return `<section class="card"><span class="entry-icon">${icon(role==='admin'?'settings':'users',28)}</span><h2>${e(a.name)}</h2><span class="small">${e(a.role)}</span>${btn('进入工作台','pc-login','primary',`data-role="${role}" data-account="${a.id}" ${a.enabled?'':'disabled'}`)}</section>`;}).join('')}</div></div>`;}
const followupCountFor=(ps,db)=>selectFollowupRows(ps,db,{period:'today'},TODAY).counts.pending;
function queueFor(role){const db=load(),ps=authorizedPatients(role),followupIds=new Set(followupTaskRows(ps,db,TODAY).map(r=>r.q.id));return db.queue.filter(q=>ps.some(p=>p.id===q.patientId)&&(role==='doctor'?q.kind==='医生交接'&&q.authorized&&q.owner===actorFor(role):q.kind!=='医生交接'&&(!FOLLOWUP_KINDS.includes(q.kind)||followupIds.has(q.id))));}
function title(h,p,action=''){return `<div class="pc-title"><div><p class="eyebrow">HUASUO HEALTH / ${TODAY}</p><h1>${h}</h1><p>${p}</p></div>${action}</div>`;}
function queueRow(q,role){const p=load().patients.find(p=>p.id===q.patientId);return `<div class="queue-row"><div class="avatar ${role==='doctor'?'blue':''}">${e(productCopy(p.name).slice(0,1))}</div><div class="queue-main"><h4>${e(p.name)} <span class="small">· ${e(q.kind)}</span></h4><p>${e(q.title)} · ${e(q.due)}前跟进</p></div>${badge(q.status,q.status==='已反馈'?'':'orange')}${btn('处理','w-queue','secondary',`data-pid="${p.id}" data-id="${q.id}"`)}</div>`;}
function staffPage(r,role,db){
 const ps=authorizedPatients(role),entitlement=renderEntitlementLookup(r,ps,db);
 if(entitlement!==null)return entitlement;
 const aligned=renderPcClientArchive(r,ps,db,{role});
 if(aligned!==null)return aligned;
 const path=r.split('?')[0];
 if(path==='conditions'||path.startsWith('conditions/'))return diseasePage(r,ps,db);
 if(path.startsWith('clients/'))return diseasePage(r.replace('clients/','conditions/'),ps,db);
 if(path==='work')return renderWorkDashboard(ps,db,TODAY);
 return `${title('请选择工作事项','此账号仅开放当前角色的工作范围。')}<a class="btn primary" href="#work">回到工作台</a>`;
}

function adminPage(r,db){const section=r.split('?')[0].split('/')[1]||'accounts'; if(pcRole()!=='admin')return '';
 if(section==='accounts')return `${title('账号配置','',btn(`${icon('plus',18)}新建账号`,'a-account-new','primary'))}<section class="card"><div class="card-heading"><h3>工作人员账号</h3><span class="small">共 ${db.accounts.filter(a=>a.role!=='合作院方医生').length} 个账号</span></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="admin-accounts" data-ui-filters="${e(JSON.stringify([{key:'role',label:'角色',options:[['','全部'],['管理员','管理员'],['健康管理师','健康管理师']]},{key:'terminal',label:'允许终端',options:[['','全部'],['pc','PC'],['mobile','专业移动端']]}]))}"><thead><tr><th>账号</th><th>角色</th><th>允许终端</th><th>服务客户</th><th data-ui-status>状态</th><th data-ui-operation>操作</th></tr></thead><tbody>${db.accounts.filter(a=>a.role!=='合作院方医生').map(a=>`<tr data-row-key="${e(a.id)}" data-ui-filter-values="${e(JSON.stringify({role:a.role,terminal:a.role==='管理员'?'pc':['pc','mobile']}))}"><td><strong>${e(a.name)}</strong></td><td>${e(a.role)}</td><td>${a.role==='管理员'?'PC':'专业移动端、PC'}</td><td>${e(a.role==='管理员'?'全部客户':a.scope.split(',').map(id=>db.patients.find(p=>p.id===id)?.name||id).join('、'))}</td><td data-ui-status>${badge(a.enabled?'启用':'停用',a.enabled?'':'gray')}</td><td data-ui-operation>${btn('编辑账号','a-account','secondary',`data-id="${a.id}"`)}</td></tr>`).join('')}</tbody></table></div><div class="note mt">本平台仅配置健管师和管理员。医生使用合作院方系统，客户资料共享由本人单独确认。</div></section>`;
 if(section==='rules')return `${title('服务与交接规则','配置后供健康管理流程调用。')}<nav class="tabs"><a href="#system/rules" class="active">交接规则</a></nav><section class="card" data-ui-detail><h3>固定交接规则与服务时段</h3><div class="mt">${form('a-rules',markBusinessFields(field('真人服务时段','hours',db.rules.hours,'text',{required:true})+field('交接处理说明','handoff',db.rules.handoff,'textarea',{required:true})+field('审核责任方','reviewer',db.rules.reviewer,'text',{required:true}),'workRules',[['hours','真人服务时段'],['handoff','交接处理说明','textarea'],['reviewer','审核责任方']],key=>({actualStore:'db.rules',sourceKind:'system-work-rules',valuePath:'db.rules.'+key})),'保存固定规则')}</div><div class="note">涉及医学判断时，衔接外部院方真人医生；本页只维护非医疗服务时段和交接安排。</div></section>`;

 return `${title('系统配置','请通过左侧菜单选择管理事项.')}<a class="btn primary" href="#accounts">账号权限</a>`;
}
export function pcAction(act,b){if(!['pc-login','pc-logout'].includes(act)&&(!roleActive(pcRole())||!canAccessPcRoute(load(),pcRole(),route())))throw Error('当前角色未开放此菜单');if(act.startsWith('pc-score-'))return pcScoreDesignAction(act);if(act.startsWith('pc-role-'))return pcRoleAction(act,b,pcRole());if(act.startsWith('pc-system-'))return pcSystemAction(act,b,pcRole());if(act.startsWith('pc-entitlement-')){if(!['manager','admin'].includes(pcRole())||!roleActive(pcRole()))throw Error('请登录工作人员账号');return pcEntitlementAction(act,b,authorizedPatients(pcRole()),load());}if(act.startsWith('pc-store-'))return pcStoreAction(act,b,pcRole());if(act.startsWith('pc-commerce-'))return pcCommerceAction(act,b,pcRole());if(act.startsWith('pc-client-')){if(!handlePcClientAction(act,b))throw Error('请登录健康管理师工作台');return;}if(act.startsWith('pc-archive-')){if(!roleActive(pcRole()))throw Error('请登录工作人员账号');return archiveAction(act,b,pcRole());}const db=load();
 switch(act){
  case 'pc-work-filter':filterWorkDashboard(b.dataset.filter);break;
  case 'pc-mock-reset':if(!db.isPcMock)throw Error('仅限独立联调场景');modal('恢复独立Mock联调样例',`<p>只恢复本场景的虚构记录，普通展示资料保留。</p>${btn('确认恢复联调样例','pc-mock-reset-confirm','primary')}`);break;
  case 'pc-mock-reset-confirm':if(!db.isPcMock)throw Error('仅限独立联调场景');reset();closeModal();pcRender();toast('独立联调样例已恢复');break;
  case 'pc-mock-party':if(pcRole()!=='manager')throw Error('仅健管师联调入口可用');action(db,'pc-mock-party',{pid:b.dataset.pid,kind:b.dataset.kind},actorFor('manager'));save(db);toast('Mock本人操作已记录');break;
  case 'pc-login':{
   const account=db.accounts.find(a=>a.id===b.dataset.account);
   if(!account||!['健康管理师','管理员'].includes(account.role)||roleCode(account.role)!==b.dataset.role)throw Error('请使用本平台工作人员账号');
   if(!account.enabled)throw Error('当前账号已停用');
   sessionStorage.setItem('demo-account-pc',account.id);sessionStorage.setItem('demo-role-pc',b.dataset.role);
   const target=canonicalPcConfigurationRoute(canonicalPcManagerRoute(route()));
   location.hash=canAccessPcRoute(db,b.dataset.role,target)?target:allowedPcMenuRoutes(db,b.dataset.role)[0]||'work';
   void refreshPcIntake(account.id);pcRender();toast('已进入工作人员PC');break;
  }
  case 'pc-logout':clearPcCoreView();void closeDemoSession('pc');sessionStorage.removeItem('demo-role-pc');sessionStorage.removeItem('demo-account-pc');pcRender();break;
  case 'a-field':case 'a-field-new':case 'a-condition':case 'a-condition-new':
  case 'a-template':case 'a-template-new':case 'a-care-template':case 'a-care-template-new':{
   if(pcRole()!=='admin'||!roleActive('admin'))throw Error('仅管理员可配置');
   closeModal();location.hash=act.includes('template')?'archive-config/templates':'archive-config/forms';break;
  }
  case 'a-account':case 'a-account-new':{if(pcRole()!=='admin')throw Error('仅管理员可配置');const a=db.accounts.find(a=>a.id===b.dataset.id)||{id:'',name:'',role:'健康管理师',scope:'',enabled:true};modal('账号配置',form('a-account',markBusinessFields(`<input type="hidden" name="id" value="${a.id}">`+field('工作人员姓名','name',a.name,'text',{required:true,readonly:!!a.id})+select('所属角色','role',['健康管理师','管理员'],a.role)+`<details class="mt" ${a.role==='管理员'?'':'open'}><summary>健管师服务客户（管理员无需选择）</summary>${db.patients.map(p=>check(e(p.name),'client-'+p.id,a.scope.split(',').includes(p.id)).replace('<input ','<input'+businessFieldAttrs('system.systemAccount','scope','服务客户','checkbox',{actualStore:'db.accounts[].scope',sourceKind:'system-account-customer-membership',valuePath:'account.scope.split(,).includes('+p.id+')'})+' data-field-option-value="'+e(p.id)+'" ')).join('')}</details>`+'<div class="note">按姓名选择服务客户。医生账号属于外部院方，不在本平台配置。</div>'+check('启用此账号','enabled',a.enabled),'system.systemAccount',[['id','账号编号'],['name','工作人员姓名'],['role','所属角色',['健康管理师','管理员']],['enabled','启用此账号','boolean']],key=>({actualStore:'db.accounts',sourceKind:'system-account-projection',valuePath:'db.accounts[].'+key})),'保存账号'));break;}
  case 'a-product':{if(!roleActive(pcRole()))throw Error('请登录工作人员账号');closeModal();location.hash='commerce/products';break;}
 }
}
export function pcForm(name,v,submittedForm){if(!roleActive(pcRole())||!canAccessPcRoute(load(),pcRole(),route()))throw Error('当前角色未开放此菜单');if(name==='a-report-filter')return pcReportForm(name,v);if(name==='a-score-design')return pcScoreDesignForm(name,v);if(name.startsWith('a-role-'))return pcRoleForm(name,v,pcRole());if(name.startsWith('a-system-'))return pcSystemForm(name,v,pcRole());if(name.startsWith('a-store-'))return pcStoreForm(name,v,pcRole(),submittedForm);if(name.startsWith('a-commerce-'))return pcCommerceForm(name,v,pcRole(),submittedForm);if(name==='a-product')throw Error('商品配置已统一到商城管理，请进入商品配置操作');if(name.startsWith('a-archive-')){if(!roleActive(pcRole()))throw Error('请登录工作人员账号');return archiveForm(name,v,pcRole(),submittedForm);}if(pcRole()!=='admin'||!roleActive('admin'))throw Error('仅管理员可提交配置');if(['a-field','a-condition','a-template','a-care-template'].includes(name))throw Error('客户健康字段与标准模板统一在健管档案配置维护，旧配置表单已停用');switch(name){case'a-account':if(!['健康管理师','管理员'].includes(v.role))throw Error('医生账号在院方配置');v.scope=v.role==='管理员'?'全部客户':load().patients.filter(p=>v['client-'+p.id]).map(p=>p.id).join(',');configure('account',v);break;case'a-rules':configure('rules',v);break;}closeModal();}
export function pcFilter(){if(document.querySelector('#work-filter')){filterWorkDashboard();return;}const name=document.querySelector('#client-search')?.value?.trim()||'',stratum=document.querySelector('#client-filter')?.value||'';let visible=0;document.querySelectorAll('#client-rows tr').forEach(tr=>{const show=(tr.dataset.name.includes(name)||productCopy(tr.dataset.name).includes(name))&&(!stratum||tr.dataset.stratum===stratum);tr.hidden=!show;if(show)visible++;});if(!visible)toast('没有符合筛选条件的客户');}

if(typeof window!=='undefined')window.addEventListener('pc-prototype-updated',()=>{const root=document.querySelector('#app');if(root){presentProduct(root);enhancePcUi(root);mountPcEnrollmentNavigation(root,customerIntakeRoute(route())?'':route());}});
