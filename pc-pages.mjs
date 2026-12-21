import {getTemplate} from './archive-indicator-config-model.mjs';
import {renderCommonPlanLibrary} from './pc-common-plans.mjs?v=20261028c';
import {followupPage} from './pc-followup-ui.mjs?v=20261028c';
import {e,icon,badge,btn,empty} from './ui.mjs?v=20261028c';
import {patientDirections} from './focus-model.mjs?v=20261028c';
import {careDefinition} from './care-model.mjs?v=20261028c';
import {TODAY} from './store.mjs';
import {PC_MENU_GROUPS,PC_ENROLLMENT_STAGES,pcNavigationGroup} from './pc-navigation.mjs';
import {pcEnrollmentPageInfo} from './pc-enrollment-pages.mjs';
export const MANAGER_NAV=PC_MENU_GROUPS.filter(group=>!group.adminOnly).map(group=>[group.id,group.label,group.icon]);
export const ADMIN_NAV=PC_MENU_GROUPS.map(group=>[group.id,group.label,group.icon]);
export const SYSTEM_NAV=[['roles','角色配置'],['accounts','账号配置'],['agents','AI智能体配置']];
export function canonicalPcConfigurationRoute(route){
 const value=String(route||''),queryAt=value.indexOf('?'),path=queryAt<0?value:value.slice(0,queryAt),query=queryAt<0?'':value.slice(queryAt);
 if(path==='service-config/arrangements')return 'archive-config/services/plans'+query;
 if(path==='accounts'||path==='system'||path==='system/')return 'system/accounts'+query;
 if(path==='system/devices'||path==='config/devices'||path==='device-management')return 'device-management/config'+query;
 if(path==='device-management/list')return 'device-management/rings'+query;
 if(['config/knowledge','system/knowledge','config/rules'].includes(path))return 'system/rules'+query;
 if(/^products(?:\/|$)/.test(path))return 'commerce/products'+query;
 if(/^care-config(?:\/|$)/.test(path))return /(?:^|\/)templates(?:\/|$)/.test(path)?'archive-config/templates':'archive-config/forms';
 if(/^config(?:\/)*$/.test(path))return 'archive-config/templates';
 if(/^config\/fields(?:\/|$)/.test(path))return 'archive-config/forms';
 if(/^config\/templates(?:\/|$)/.test(path))return 'archive-config/templates';
 return route;
}
export function canonicalPcManagerRoute(route){
 if(pcEnrollmentPageInfo(route))return route;
 const value=String(route||''),queryAt=value.indexOf('?'),path=(queryAt<0?value:value.slice(0,queryAt)).replace(/\/+$/,''),query=queryAt<0?'':value.slice(queryAt);
 if(/^products(?:\/|$)/.test(path))return 'commerce/products'+query;
 if(path.startsWith('client-admin/'))return 'clients';
 const aliases={plan:'care/plan',execution:'followups/today','care/followup':'followups/today',services:'care/service'};
 if(Object.hasOwn(aliases,path))return aliases[path]+query;
 if(/^care\/templates(?:\/|$)/.test(path)){
  const [, ,id,mode]=path.split('/');
  return (id&&getTemplate(id)?'archive-config/templates/'+id+(mode==='preview'?'/preview':''):'archive-config/templates')+query;
 }
 if(path==='care')return 'care/plan'+query;
 if(path.startsWith('care/')&&!path.startsWith('care/record/')&&!path.startsWith('care/intake/')&&!['care/service','care/exit/handling',...PC_ENROLLMENT_STAGES.map(([route])=>route)].includes(path))return 'care/plan'+query;
 return path+query;
}
export function activePcMenu(role,r){return pcNavigationGroup(canonicalPcConfigurationRoute(canonicalPcManagerRoute(r)));}
export function archiveNavigation(route,allow=()=>true){
 const active=route.startsWith('archive-config'),part=route.startsWith('archive-config/forms')?'forms':'templates';
 const stored=globalThis.sessionStorage?.getItem('huasuo-archive-menu-open');
 const open=stored===null||stored===undefined?active:stored==='true';
 return `<details class="pc-nav-group ${active?'is-active':''}" data-archive-navigation ${open?'open':''}><summary>${icon('settings',21)}<span>健管档案配置</span>${icon('chevron',15)}</summary><div class="pc-nav-children">${[['forms','分类表单库'],['templates','标准模板']].filter(([id])=>allow('archive-config/'+id)).map(([id,label])=>`<a href="#archive-config/${id}" class="${active&&part===id?'active':''}" ${active&&part===id?'aria-current="page"':''}><span class="pc-nav-child-dot"></span>${e(label)}</a>`).join('')}</div></details>`;
}
export function commerceNavigation(route,allow=()=>true){
 const path=route.split('?')[0],active=path==='commerce'||path.startsWith('commerce/'),part=path.split('/')[1]||'orders';
 return `<details class="pc-nav-group ${active?'is-active':''}" data-commerce-navigation ${active?'open':''}><summary>${icon('bag',21)}<span>商城管理</span>${icon('chevron',15)}</summary><div class="pc-nav-children">${[['orders','订单列表'],['products','单品管理'],['packages','套餐管理'],['categories','商品类型'],['inventory','库存'],['aftersales','售后列表']].filter(([id])=>allow('commerce/'+id)).map(([id,label])=>`<a href="#commerce/${id}" class="${active&&part===id?'active':''}" ${active&&part===id?'aria-current="page"':''}><span class="pc-nav-child-dot"></span>${e(label)}</a>`).join('')}</div></details>`;
}
export function systemNavigation(route){
 const path=route.split('?')[0],active=path==='system'||path.startsWith('system/'),part=path.split('/')[1]||'accounts';
 return `<details class="pc-nav-group ${active?'is-active':''}" data-system-navigation ${active?'open':''}><summary>${icon('settings',21)}<span>系统配置</span>${icon('chevron',15)}</summary><div class="pc-nav-children">${SYSTEM_NAV.map(([id,label])=>`<a href="#system/${id}" class="${active&&part===id?'active':''}" ${active&&part===id?'aria-current="page"':''}><span class="pc-nav-child-dot"></span>${e(label)}</a>`).join('')}</div></details>`;
}
const attrs=p=>`data-pid="${e(p.id)}"`;
const client=p=>`<strong>${e(p.name)}</strong><br><small>${e(patientDirections(p).join('、')||'待确认方向')}</small>`;
const table=(cols,rows)=>`<div class="table-wrap"><table><thead><tr>${cols.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(c=>`<tr>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${cols.length}" style="text-align:center;padding:32px;color:#8a978e">暂无记录</td></tr>`}</tbody></table></div>`;
const card=(name,body)=>`<section class="card"><h3>${name}</h3><div class="mt">${body}</div></section>`;
const detail=(p,tab='overview',label='查看客户')=>`<a class="btn secondary" href="#client/${p.id}/${tab}">${label}</a>`;
const hasBaseline=p=>p.cycle.baseline.some(b=>b.verified)||Object.keys(p.cycle.directionBaseline||{}).length>0;
const planFilter=(p,s)=>!s||s==='active'&&['管理中','待确认出组'].includes(p.cycle.state)||s==='waiting'&&p.cycle.state==='待用户确认'||s==='maintenance'&&(p.maintenancePlan||p.cycle.state==='已出组');
export function planDirections(p){const c=p.cycle||{},configured=Object.keys(c.directionPlans||{});return [...new Set(c.directions?.length?c.directions:configured.length?configured:c.version>0?patientDirections(p):[])];}
export const planManagementType=p=>planDirections(p).length>1?'multi':planDirections(p).length===1?'single':'none';
const managementFilter=(p,type)=>!type||planManagementType(p)===type;
const managementLabel=p=>planManagementType(p)==='multi'?'多病共管':planManagementType(p)==='single'?'单病种':'待制定';
function planManagementFilter(type,status){return `<div class="plan-list-filter"><label for="pc-plan-kind-filter">管理方式</label><select id="pc-plan-kind-filter" aria-label="按单病种或多病共管筛选方案" data-status="${e(status)}"><option value="" ${!type?'selected':''}>全部方案</option><option value="single" ${type==='single'?'selected':''}>单病种</option><option value="multi" ${type==='multi'?'selected':''}>多病共管</option></select></div>`;}
const assessmentFilter=(p,s)=>!s||s==='due'&&!!(p.maintenancePlan?.nextReview||p.cycle.review)&&(p.maintenancePlan?.nextReview||p.cycle.review)<=TODAY||s==='initial'&&!['管理中','待确认出组','已出组'].includes(p.cycle.state)||s==='maintenance'&&(p.maintenancePlan||p.cycle.state==='已出组');
const waitingReferral=r=>r.status!=='已收到院方结果'||!r.source||(!r.result&&!r.reportId);
const serviceFilter=(p,s)=>!s||s==='referral'&&p.referrals.some(waitingReferral)||s==='service'&&p.services.some(v=>!['已履约','已完成','已取消'].includes(v.status));
function sectionSummary(route,ps,db,status,management=''){
 const allReports=ps.flatMap(p=>p.reports),pending=allReports.filter(r=>r.status!=='已核对').length;
 const base=route==='plan'?'care/plan':route==='services'?'care/service':route;
 const choices=route==='reports'?[['','全部报告',allReports.length],['pending','待核对',pending],['verified','已核对',allReports.length-pending],['baseline','基线待确认',ps.filter(p=>!hasBaseline(p)).length]]:
 route==='assessments'?[['','全部客户',ps.length],['due','复评到期',ps.filter(p=>assessmentFilter(p,'due')).length],['initial','入组评估',ps.filter(p=>assessmentFilter(p,'initial')).length],['maintenance','维持与出组复评',ps.filter(p=>assessmentFilter(p,'maintenance')).length]]:
 route==='plan'?[['','全部方案',ps.length],['active','管理中',ps.filter(p=>planFilter(p,'active')).length],['waiting','待本人确认',ps.filter(p=>planFilter(p,'waiting')).length],['maintenance','维持管理',ps.filter(p=>planFilter(p,'maintenance')).length]]:
 [['','全部客户',ps.length],['referral','院方待回执',ps.flatMap(p=>p.referrals).filter(waitingReferral).length],['service','服务待核实',ps.flatMap(p=>p.services).filter(s=>!['已履约','已完成','已取消'].includes(s.status)).length]];
 const link=id=>{const q=new URLSearchParams();if(id)q.set('status',id);if(route==='plan'&&management)q.set('management',management);return '#'+base+(q.size?'?'+q:'');};
 return `<div class="mvp-stats">${choices.slice(1).map(([id,label,count])=>`<a href="${link(id)}" style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px;background:#fff;border:1px solid #e2e9e5;border-radius:12px"><strong style="font-size:30px;color:#2c6856">${count}</strong><span class="small">${label}</span></a>`).join('')}</div><nav class="tabs">${choices.map(([id,label,count])=>`<a href="${link(id)}" class="${id===status?'active':''}">${label} <span class="small">${count}</span></a>`).join('')}</nav>`;
}
export function pcSection(route,ps,db){
 if(route==='followups'||route.startsWith('followups/'))return followupPage(route,ps,db);
 const [page,query='']=route.split('?'),params=new URLSearchParams(query),status=params.get('status')||'',management=['single','multi'].includes(params.get('management'))?params.get('management'):'';route=page;
 if(route==='care/templates'||route.startsWith('care/templates/'))return renderCommonPlanLibrary(db,route+(query?'?'+query:''));
 if(route==='care'||route.startsWith('care/')){const tab=route.split('/')[1]||'plan',target={plan:'plan',followup:'execution',service:'services'}[tab]||'plan';let body=pcSection(target+(query?'?'+query:''),ps,db).replace(/^<div class="pc-title">[\s\S]*?<\/span><\/div>/,'');return `<div class="pc-title"><div><h1>健管方案</h1></div><span class="pc-date">${TODAY}</span></div><nav class="tabs">${[['templates','通用方案'],['plan','个人方案'],['service','院方与服务']].map(([id,label])=>`<a href="#care/${id}" class="${tab===id?'active':''}">${label}</a>`).join('')}</nav>${body}`;}

 if(route==='reports')return `<div class="pc-title"><div><h1>报告与基线</h1></div><span class="pc-date">${TODAY}</span></div>${sectionSummary(route,ps,db,status)}<div class="stack">${status==='baseline'?'':card('报告核对',table(['客户','报告与来源','状态','操作'],ps.flatMap(p=>p.reports.filter(r=>!status||status==='pending'&&r.status!=='已核对'||status==='verified'&&r.status==='已核对').map(r=>[client(p),`${e(r.name)}<br><small>${e(r.date)} · ${e(r.source)}</small>`,badge(r.status,r.status==='已核对'?'':'orange'),btn(r.status==='已核对'?'查看原件':'核对原件','w-report',r.status==='已核对'?'secondary':'primary',attrs(p)+` data-id="${e(r.id)}"`)])))||empty('暂无报告'))}${card('本轮基线',table(['客户','已核对起始资料','周期','操作'],ps.filter(p=>status!=='baseline'||!hasBaseline(p)).map(p=>[client(p),`${p.cycle.baseline.filter(b=>b.verified).length}项指标 · ${Object.keys(p.cycle.directionBaseline||{}).length}项专项基线<br><small>${p.infoVerified?'基本资料已核对':'基本资料待核对'}</small>`,e(p.cycle.id),`<div class="inline-actions">${btn('录入已有报告','w-pc-report-add','secondary',attrs(p))}${detail(p,'details','查看与核对基线')}</div>`])))}</div>`;
 if(route==='assessments')return `<div class="pc-title"><div><h1>评估管理</h1></div><span class="pc-date">${TODAY}</span></div>${sectionSummary(route,ps,db,status)}<div class="stack mt">${card('整体评估与出入组',table(['客户','周期状态','最新意见','下次复评','操作'],ps.filter(p=>assessmentFilter(p,status)).map(p=>[client(p),badge(p.maintenancePlan?.status||p.cycle.state),e(p.assessment?.outcome||p.initialAssessments?.find(a=>a.cycleId===p.cycle.id)?.outcome||'待评估'),e(p.maintenancePlan?.nextReview||p.cycle.review||'待安排'),['管理中','待确认出组'].includes(p.cycle.state)?detail(p,'assessment','综合阶段评估'):p.cycle.state==='已出组'?btn('出组后复评','w-assess','primary',attrs(p)):btn('入组评估','w-initial-assessment','primary',attrs(p))])))}${card('各方向阶段评估',table(['客户','管理方向','最近意见','复评安排','操作'],ps.filter(p=>assessmentFilter(p,status)).flatMap(p=>patientDirections(p).map(n=>{const plan=p.cycle.directionPlans[n],a=p.directionAssessments.find(x=>x.direction===n&&x.cycleId===p.cycle.id);return [e(p.name),e(n),e(a?.outcome||'未评估'),e(plan?.nextReview||'待配置'),plan&&['管理中','待确认出组'].includes(p.cycle.state)?btn('分项评估','w-care-assess','secondary',attrs(p)+` data-direction="${e(n)}"`):detail(p,'conditions/'+careDefinition(n,p).id,'查看监测安排')]}))))}</div>`;
 if(route==='plan'){const scoped=ps.filter(p=>managementFilter(p,management));return `<div class="pc-title"><div><h1>管理方案</h1></div><span class="pc-date">${TODAY}</span></div>${sectionSummary(route,scoped,db,status,management)}${planManagementFilter(management,status)}${card('客户管理方案',table(['客户','方案类型','涉及方向','模板与目标','状态 / 版本','管理周期','操作'],scoped.filter(p=>planFilter(p,status)).map(p=>[`<strong>${e(p.name)}</strong><br><small>${p.age}岁</small>`,badge(managementLabel(p),planManagementType(p)==='multi'?'blue':''),`<div class="plan-direction-tags">${planDirections(p).map(n=>badge(n)).join('')||'—'}</div>`,`${e(p.cycle.template)}<br><small>${e(p.maintenancePlan?.goal||p.cycle.goal)}</small>`,`${badge(p.maintenancePlan?.status||p.cycle.state)}<br><small>v${e(p.cycle.version)}</small>`,`${e(p.cycle.start)} 至 ${e(p.cycle.end)}<br><small>${e(p.cycle.frequency)}</small>`,`<div class="inline-actions">${btn('编辑方案','w-plan','primary',attrs(p))}${detail(p,'plan','方案详情')}</div>`])))}`;}
 if(route==='execution'){
  const queue=db.queue.filter(q=>ps.some(p=>p.id===q.patientId)&&['病种随访','病种复评','复评','出组后复评'].includes(q.kind)&&q.status!=='已反馈').sort((a,b)=>a.due.localeCompare(b.due));
  return `<div class="pc-title"><div><h1>执行与随访</h1></div><span class="pc-date">${TODAY}</span></div><div class="stack">${card('随访与复评待办',queue.length?table(['客户','事项','管理方向','到期日','操作'],queue.map(q=>{const p=ps.find(p=>p.id===q.patientId);return [e(p.name),e(q.kind),e(q.direction||'整体复评'),`${e(q.due)} ${q.due<=TODAY?badge('已到期','orange'):''}`,btn('处理待办','w-queue','primary',attrs(p)+` data-id="${e(q.id)}"`)]})):empty('暂无随访待办'))}${card('方向监测与执行',table(['客户','管理方向与关注项目','频次 / 下次随访','执行记录','操作'],ps.flatMap(p=>patientDirections(p).map(n=>{const d=careDefinition(n,p),plan=p.cycle.directionPlans[n],fs=p.directionFollowups.filter(x=>x.direction===n&&x.cycleId===p.cycle.id);return [e(p.name),`<strong>${e(n)}</strong><br><small>${e((plan?.items||d.items).join('、'))}${plan?'':'（候选，待确认）'}</small>`,plan?`${e(plan.recordFrequency)}<br><small>${e(plan.followupFrequency)} · ${e(plan.nextFollowup)}</small>`:'尚未配置',`${fs.length}次随访<br><small>本人任务 ${p.tasks.filter(t=>t.status==='已完成').length}/${p.tasks.length} 已反馈</small>`,`<div class="inline-actions">${btn(plan?'调整监测':'配置监测','w-care-plan','secondary',attrs(p)+` data-direction="${e(n)}"`+(p.cycle.state==='已出组'?' disabled':''))}${plan&&p.cycle.state==='管理中'?btn('记录随访','w-care-followup','primary',attrs(p)+` data-direction="${e(n)}"`):''}${detail(p,'conditions/'+d.id,'指标与历史')}</div>`]}))))}${card('最近随访记录',ps.flatMap(p=>p.directionFollowups.filter(f=>f.cycleId===p.cycle.id).map(f=>`<div class="focus-record"><strong>${e(p.name)} · ${e(f.direction)} · ${e(f.date)}</strong><p class="small mt">监测核对：${e(f.monitoring)}<br>执行反馈：${e(f.execution)}<br>后续安排：${e(f.conclusion)}<br>下次 ${e(f.next)} · 来源 ${e(f.source)}</p></div>`)).join('')||empty('尚无分项随访记录'))}</div>`;
 }
 if(route==='services')return `<div class="pc-title"><div><h1>院方与服务</h1></div><span class="pc-date">${TODAY}</span></div>${sectionSummary(route,ps,db,status)}<div class="stack">${card('外部服务入口',`<div class="inline-actions"><a class="btn secondary" href="${e(db.products.find(s=>s.type==='医疗服务')?.url||'partner.html?type=hospital')}" target="_blank" rel="noopener">合作互联网医院入口</a><a class="btn secondary" href="${e(db.products.find(s=>s.type==='非医疗服务')?.url||'partner.html?type=mall')}" target="_blank" rel="noopener">华溯健康商城入口</a></div>`)}${card('客户院方衔接',table(['客户','共享授权','已有进度','操作'],ps.filter(p=>serviceFilter(p,status)).map(p=>[client(p),badge(p.sharing?'已确认共享':'未共享',p.sharing?'':'orange'),p.referrals.map(r=>`${e(r.institution)} · ${e(waitingReferral(r)?'待回执':r.status)}<br><small>${e(r.source)}</small>`).join('<br>')||'暂无转介',`<div class="inline-actions">${btn('记录院方衔接','w-focus-referral','secondary',attrs(p))}${detail(p,'plan','授权与已有结果')}</div>`])))}${card('服务购买与履约',table(['客户','商品 / 服务','当前状态及来源','操作'],ps.filter(p=>serviceFilter(p,status)).flatMap(p=>p.services.length?p.services.map(s=>[e(p.name),`${e(s.name)}<br><small>${e(s.provider)}</small>`,`${badge(s.status)}<br><small>${e(s.source||'待核实')}</small>`,btn('核实进展','w-fulfill','secondary',attrs(p)+` data-id="${e(s.id)}"`)]):[[e(p.name),'尚无服务记录','待本人确认',btn('记录服务跟进','w-pc-service-new','secondary',attrs(p))]])))}${card('可选服务入口',ps.filter(p=>serviceFilter(p,status)).map(p=>`<div class="queue-row"><div class="queue-main"><strong>${e(p.name)}</strong></div>${btn('核对推荐','w-products','secondary',attrs(p))}${btn('记录新服务','w-pc-service-new','secondary',attrs(p))}</div>`).join(''))}</div>`;
 return null;
}
