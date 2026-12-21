import {productCopy} from './product-presentation.mjs';
import {getForm,getTemplates} from './archive-config-model.mjs?v=20261028c';
import {pcArchiveDirections,pcArchiveDirection,clientArchiveTemplates,clientArchiveForms,getClientArchiveValue} from './pc-indicator-fields.mjs';
import {e,badge,btn,empty} from './ui.mjs?v=20261028c';
import {TODAY} from './store.mjs';

const values=value=>Array.isArray(value)?value:[];
const directionIds=p=>new Set([
 ...(p.managementDirections?.length?p.managementDirections:p.survey?.focus?.length?p.survey.focus:[p.focus]),
 ...values(p.archiveTemplateIds).map(id=>getTemplates().find(template=>template.id===id)?.directionId)
].map(value=>pcArchiveDirection(value)?.id).filter(Boolean));
const planFor=(p,id)=>Object.entries(p.cycle?.directionPlans||{}).find(([name])=>pcArchiveDirection(name)?.id===id);
const text=(value,cls='')=>`<span class="arc-ellipsis ${cls}" title="${e(value)}">${e(value)}</span>`;
const templateHref=template=>`#archive-config/templates/${encodeURIComponent(template.id)}`;
const templateForms=template=>values(template.formIds).map(getForm).filter(Boolean);

// Assigned clients only; catalogue classifications never classify a client automatically.
export function diseaseGroups(ps,db,today=TODAY){
 const templates=getTemplates();
 return pcArchiveDirections().map(direction=>{
  const clients=ps.filter(p=>directionIds(p).has(direction.id));
  const pending=values(db.queue).filter(q=>{
   const p=clients.find(client=>client.id===q.patientId);
   return p&&q.kind!=='医生交接'&&q.status!=='已反馈'&&q.due<=today&&(
    q.direction?pcArchiveDirection(q.direction)?.id===direction.id:directionIds(p).size===1
   );
  });
  return {...direction,enabled:true,clients,managing:clients.filter(p=>['管理中','待确认出组'].includes(p.cycle?.state)).length,pending,templates:templates.filter(template=>template.directionId===direction.id)};
 });
}
export function diseaseSummary(ps,db,today=TODAY){const groups=diseaseGroups(ps,db,today);return {configured:groups.length,withClients:groups.filter(direction=>direction.clients.length).length,clients:new Set(groups.flatMap(direction=>direction.clients.map(p=>p.id))).size};}

function directionCategory(direction){
 return ['bp','t2dm','dyslipidemia','hyperuricemia','hcy'].includes(direction.id)?'五高管理':['pain','weight','sleep','constitution'].includes(direction.id)?'专项管理':'通用健康管理';
}
function directionTable(directions){
 return `<section class="arc-panel pc-list-section"><div class="pc-list-toolbar"><h3>管理方向 <span class="arc-count">${directions.length}</span></h3></div><div class="arc-table-scroll"><table id="disease-direction-list" class="arc-table pc-standard-list" data-ui-list><colgroup><col style="width:24%"><col style="width:18%"><col style="width:12%"><col style="width:12%"><col style="width:12%"><col style="width:12%"><col style="width:130px"></colgroup><thead><tr><th>管理方向</th><th>分类</th><th class="arc-number" data-align="number">客户</th><th class="arc-number" data-align="number">在管</th><th class="arc-number" data-align="number">标准模板</th><th class="arc-number" data-align="number">到期事项</th><th class="arc-fixed-right" data-ui-operation>操作</th></tr></thead><tbody>${directions.map(direction=>`<tr data-row-key="${e(direction.id)}" data-direction-id="${e(direction.id)}"><td><a class="arc-text-button" href="#conditions/${e(direction.id)}">${e(direction.name)}</a></td><td>${directionCategory(direction)}</td><td class="arc-number" data-align="number">${direction.clients.length}人</td><td class="arc-number" data-align="number">${direction.managing}人</td><td class="arc-number" data-align="number">${direction.templates.length}份</td><td class="arc-number" data-align="number">${direction.pending.length}项</td><td class="arc-fixed-right" data-ui-operation><a class="arc-text-button" href="#conditions/${e(direction.id)}">查看管理</a></td></tr>`).join('')}</tbody></table></div></section>`;
}
function standardTemplates(direction){
 return `<section class="arc-panel mt pc-list-section"><div class="pc-list-toolbar"><strong>标准方案<span class="arc-count">${direction.templates.length}份</span></strong><a class="arc-text-button" href="#archive-config/templates">标准模板</a></div><div class="arc-table-scroll"><table id="disease-standard-template-list" class="arc-table pc-standard-list" data-ui-list style="min-width:760px"><colgroup><col style="width:26%"><col style="width:27%"><col style="width:85px"><col style="width:85px"><col style="width:80px"><col style="width:170px"></colgroup><thead><tr><th>管理类别</th><th>标准档案</th><th>版本</th><th class="arc-number" data-align="number">表单</th><th>状态</th><th class="arc-fixed-right" data-ui-operation>操作</th></tr></thead><tbody>${direction.templates.map(template=>`<tr data-row-key="${e(template.id)}" data-template-id="${e(template.id)}"><td>${text(template.variant||'通用管理')}</td><td>${text(template.name)}</td><td>${e(template.version)}</td><td class="arc-number" data-align="number">${templateForms(template).length}张</td><td>${badge(template.status,'gray')}</td><td class="arc-fixed-right" data-ui-operation><div class="arc-row-actions"><a class="arc-text-button" href="${templateHref(template)}">打开全案</a><a class="arc-text-button" href="${templateHref(template)}/preview">方案预览</a></div></td></tr>`).join('')}</tbody></table></div></section>`;
}
function customerTable(direction){
 const n=direction.name;
 return `<section class="arc-panel mt pc-list-section"><div class="pc-list-filters"><label class="pc-filter-field"><span>客户</span><input id="disease-client-search" class="search-input" aria-label="查找本病种客户" placeholder="输入客户姓名"></label></div><div class="pc-list-toolbar"><strong>本病种客户<span class="arc-count">${direction.clients.length}人</span></strong></div>${direction.clients.length?`<div class="arc-table-scroll"><table id="disease-customer-list" class="arc-table pc-standard-list" data-ui-list style="min-width:1010px"><colgroup><col style="width:140px"><col style="width:100px"><col style="width:180px"><col style="width:210px"><col style="width:85px"><col style="width:295px"></colgroup><thead><tr><th>客户</th><th>周期状态</th><th>管理类别</th><th>档案记录</th><th class="arc-number" data-align="number">到期事项</th><th class="arc-fixed-right" data-ui-operation>操作</th></tr></thead><tbody id="disease-client-rows">${direction.clients.map(p=>{
  const [planName,plan]=planFor(p,direction.id)||[n,null];
  const pending=direction.pending.filter(q=>q.patientId===p.id),recordForms=clientArchiveForms(p,['10'],direction.id),clientName=getClientArchiveValue(p,'acfld_1594f07940ca');
  const selected=clientArchiveTemplates(p).find(template=>template.directionId===direction.id);
  const category=selected?.selectionStatus==='待确认'?'待确认':selected?.variant|| (selected?'通用管理':'待确认');
  const attrs=`data-pid="${e(p.id)}" data-direction="${e(planName)}"`;
  return `<tr data-row-key="${e(p.id)}" data-name="${e(clientName)}"><td><strong>${text(clientName)}</strong><small>${e(p.manager||'')}</small></td><td>${badge(p.cycle?.state||'待建档')}</td><td>${text(category)}</td><td>${recordForms.length}张表单<small>${text(recordForms.map(form=>form.name).join('、')||'待选择标准模板')}</small></td><td class="arc-number" data-align="number">${pending.length}项</td><td class="arc-fixed-right" data-ui-operation><div class="arc-row-actions"><a class="arc-text-button" href="#client/${e(p.id)}/conditions/${e(direction.id)}">监测记录</a>${p.cycle?.state!=='已出组'?btn(plan?'调整方案':'配置方案','w-care-plan','arc-text-button',attrs):''}${plan&&['管理中','待确认出组'].includes(p.cycle?.state)?btn('记录随访','w-care-followup','arc-text-button',attrs):''}<a class="arc-text-button" href="#client/${e(p.id)}/details">客户档案</a></div></td></tr>`;
 }).join('')}</tbody></table></div><p id="disease-search-empty" class="arc-empty" hidden>没有符合条件的客户。</p>`:empty('本病种暂无服务客户')}</section>`;
}
export function diseasePage(route,ps,db){
 const groups=diseaseGroups(ps,db),summary=diseaseSummary(ps,db),selectedId=route.split('/')[1];
 const selectedDirection=selectedId?pcArchiveDirection(selectedId):null;
 const selected=groups.find(direction=>direction.id===selectedDirection?.id);
 const heading=`<div class="arc-page-heading"><h1>病种管理</h1><a class="btn secondary" href="#archive-config/templates">标准模板</a></div>`;
 if(selectedId&&!selected)return `<div class="archive-config">${heading}${empty('该管理方向未配置','请返回病种列表选择')}<a class="btn secondary" href="#conditions">返回病种列表</a></div>`;
 if(!selected){
  return `<div class="archive-config pc-list-page">${heading}<div class="pc-list-filters"><label class="pc-filter-field"><span>管理方向</span><input id="disease-direction-search" aria-label="搜索管理方向" placeholder="搜索管理方向、分类" data-ui-search-target="disease-direction-list"></label><div class="pc-list-context">管理方向 ${summary.configured} · 有客户的方向 ${summary.withClients} · 服务客户（去重）${summary.clients}</div></div>${directionTable(groups)}</div>`;
 }
 return `<div class="archive-config pc-list-page">${heading}<a class="text-button mb" href="#conditions">← 返回全部管理方向</a><div class="pc-list-context pc-direction-summary"><h2>${e(selected.name)}</h2>${badge(selected.clients.length+'位客户')}<span>管理中 ${selected.managing}人 · 到期事项 ${selected.pending.length}项 · 标准模板 ${selected.templates.length}份</span></div>${standardTemplates(selected)}${customerTable(selected)}</div>`;
}
export function diseaseFilter(){const value=document.querySelector('#disease-client-search')?.value.trim()||'';let count=0;document.querySelectorAll('#disease-client-rows tr').forEach(row=>{row.hidden=!(row.dataset.name.includes(value)||productCopy(row.dataset.name).includes(value));if(!row.hidden)count++;});const message=document.querySelector('#disease-search-empty');if(message)message.hidden=count!==0;}
