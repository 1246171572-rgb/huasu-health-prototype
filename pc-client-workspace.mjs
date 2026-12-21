import {renderClientDetailTags} from './pc-client-tag-list.mjs';
import {canViewClientFavorites} from './pc-current-requirements-ui.mjs';
import {statusMarkup} from './pc-status-dictionary.mjs';
import {clientCycleStatus} from './pc-client-enrollment.mjs';
import {e,icon} from './ui.mjs?v=20261028c';
import {pcDisplayNumber,pcDisplayCycle,pcBasicInfoLabel} from './pc-display-labels.mjs';
import {getClientServiceTags} from './pc-client-service-tags.mjs';
import {getClientManager,canAssignClientManager} from './pc-client-manager.mjs';
import {clientArchiveForms,getPcArchiveDisplayEntry} from './pc-indicator-fields.mjs';
import {healthFieldHtmlAttributes} from './health-field-contract.mjs';

const groups=[
 ['健康资料',[['details','基线档案'],['framework/reports','报告附件'],['assessment','评估记录'],['framework/devices','设备与检测']]],
 ['方案执行',[['framework/execution','方案执行计划'],['framework/medication','用药提醒'],['framework/checkins','打卡记录'],['framework/followups','跟踪随访']]],
 ['服务履约',[['framework/offline','预约核销'],['orders','订单'],['framework/rights','权益'],['framework/points','积分'],['framework/favorites','收藏记录']]],
 ['家庭与团队',[['framework/family','家庭'],['framework/team','服务团队']]],
];
export const PC_CLIENT_WORKSPACE_TABS=groups.flatMap(([,tabs])=>tabs);

const tabKey=tab=>({overview:'details',conditions:'framework/devices',plan:'details',appointments:'framework/offline',followups:'framework/followups'}[tab]||tab);
export const pcClientWorkspaceHref=(id,tab='details')=>'#client/'+encodeURIComponent(id)+'/'+tabKey(tab);
export function renderPcClientWorkspaceTabs(id,activeTab='details',context={}){
 const selected=tabKey(activeTab);
 const allowed=([key])=>{
  if(key==='framework/favorites')return canViewClientFavorites(context);
  if(key==='assessment')return context.allowPcRoute?.('client/'+encodeURIComponent(id)+'/assessment')??true;
  return true;
 };
 const visible=groups.map(([label,tabs])=>[label,tabs.filter(allowed)]).filter(([,tabs])=>tabs.length);
 const current=visible.find(([,tabs])=>tabs.some(([key])=>key===selected))||visible[0];
 const link=(key,label,active)=>'<a '+(active?'class="active" aria-current="page" ':'')+'href="'+pcClientWorkspaceHref(id,key)+'">'+e(label)+'</a>';
 return '<nav class="tabs pc-client-workspace-tabs pc-customer-tab-groups" aria-label="客户详情业务分类" data-client-workspace-tabs>'+visible.map(group=>link(group[1][0][0],group[0],current===group)).join('')+'</nav>'+
  '<nav class="tabs pc-client-workspace-tabs pc-customer-tab-pages" aria-label="'+e(current[0])+'">'+current[1].map(([key,label])=>link(key,label,key===selected)).join('')+'</nav>';
}
function maskId(value){
 const text=String(value??'').replace(/[\s-]+/g,'');
 if(!/^\d{4}[\d*]{7,10}[\d*]{3}[\dXx*]$/.test(text))return '—';
 return text.slice(0,4)+'*'.repeat(text.length-8)+text.slice(-4);
}
export function renderPcClientWorkspaceHeader(p,activeTab='details',context={}){
 const summaryOnly=activeTab==='basic-info';
 const readonly=summaryOnly||['details','overview','archive'].includes(activeTab);
 const actionState=readonly?' disabled':'';
 const fields=clientArchiveForms(p,['01'])[0]?.fields||[],fieldFor=label=>fields.find(field=>field.label===label);
 const valueFor=(label,fallback='')=>{const field=fieldFor(label);return field?getPcArchiveDisplayEntry(p,field).value:fallback;};
 const name=p.full_name||valueFor('姓名',p.name)||'客户';
 const cycle=p.cycle||{},directions=Array.isArray(cycle.directions)?cycle.directions:[],tags=getClientServiceTags(p);
 const item=(label,provided,attributes='')=>{
  const field=fieldFor(label),value=provided??valueFor(label),shown=value===null||value===undefined||value===''?'—':label==='身份证号'?maskId(value):String(value)+(label==='年龄'&&!String(value).endsWith('岁')?'岁':'');
  return '<div class="pc-client-identity-item'+(label==='现住址'?' pc-client-identity-wide':'')+'"'+attributes+(field?' '+healthFieldHtmlAttributes(field,'actual','getClientArchiveValue(patient,field)'):'')+'><dt>'+e(pcBasicInfoLabel(label))+'</dt><dd>'+e(shown)+'</dd></div>';
 };
 const personalFields=[['性别',({'1':'男','2':'女','3':'未知'})[p.gender]],['出生日期',p.birthday],['年龄'],['身份证号',p.card_no],['本人电话',p.mobile],['联系人姓名',p.emergency_contact],['联系人电话',p.emergency_contact_tel],['常住类型']];
 const profileDetails='<dl class="pc-client-identity-grid" aria-label="本人信息与联系方式">'+personalFields.map(([label,value])=>item(label,value)).join('')+
  item('现住址',p.family_address??p.familyAddress)+item('服务档位',tags.tierName,' data-client-fixed-service-tier')+item('服务阶段',tags.stageName,' data-client-fixed-management-stage')+'</dl>'+
  renderClientDetailTags(p,'<button type="button" class="text-button" data-client-service-tags="edit" data-pid="'+e(p.id)+'"'+actionState+'>编辑服务标记</button>')+
  '<div class="pc-client-workspace-context"><span>管理周期：'+e(pcDisplayCycle(cycle))+'</span><span>当前管理方向：'+e(directions.join('、')||'—')+'</span></div>';
 return '<section class="pc-client-workspace-pinned" data-client-pinned aria-label="客户常驻信息"><header class="pc-client-workspace-header" data-client-workspace-header>'+
  '<div class="pca-client-heading"><span class="avatar">'+e(String(name).slice(0,1))+'</span><div class="pc-client-workspace-identity"><h1>'+e(name)+'</h1>'+
  '<p><span>客户编号：'+e(pcDisplayNumber(p.id))+'</span><span>健康管理师：<b>'+e(getClientManager(p,context))+'</b></span>'+
  (!summaryOnly&&canAssignClientManager(context)?'<button type="button" class="text-button" data-client-manager="assign" data-pid="'+e(p.id)+'"'+actionState+'>指定健康管家</button>':'')+'</p></div>'+
  '<div class="pc-client-workspace-actions">'+statusMarkup('cycle',clientCycleStatus(p),{badge:true})+'<a class="btn secondary pc-client-workspace-back" href="#clients">'+icon('chevron',14)+'客户列表</a></div></div>'+
  profileDetails+'</header>'+renderPcClientWorkspaceTabs(p.id,activeTab,context)+'</section>';
}
