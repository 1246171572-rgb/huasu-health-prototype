import {catalogue,getTemplates,getDirection} from './archive-indicator-config-model.mjs';
import {e,badge,btn} from './ui.mjs?v=20261028c';
import {templateServicePackages,editTemplateServicePackages} from './commerce-catalog-ui.mjs?v=20261028c';
import {templateListScheduleSummary,editTemplateListSchedule} from './pc-archive-schedules.mjs';

const state={direction:'all',variant:'all',query:'',page:1,size:20};
let lastQuery='';
const directionName=id=>getDirection(id)?.name||'';
const refresh=()=>window.dispatchEvent(new Event('demo-change'));
const variants=()=>[...new Set(getTemplates().filter(row=>state.direction==='all'||row.directionId===state.direction).map(row=>row.variant||''))];
const variantValue=value=>value||'none';
const summary=value=>`<span class="arc-template-summary" title="${e(value)}">${e(value)}</span>`;
const matches=()=>getTemplates().filter(row=>(state.direction==='all'||row.directionId===state.direction)&&(state.variant==='all'||variantValue(row.variant)===state.variant)&&(!state.query.trim()||[row.name,directionName(row.directionId),row.variant].join(' ').toLowerCase().includes(state.query.trim().toLowerCase())));
function results(){
 const rows=matches(),pages=Math.max(1,Math.ceil(rows.length/state.size));
 state.page=Math.max(1,Math.min(state.page,pages));
 const visible=rows.slice((state.page-1)*state.size,state.page*state.size);
 const content=visible.map((row,index)=>{
  const href='#archive-config/templates/'+encodeURIComponent(row.id);
  const packages=templateServicePackages(row.id).map(item=>item.name).join('、')||'未关联服务包';
  return `<tr data-row-key="${e(row.id)}"><td>${(state.page-1)*state.size+index+1}</td><td><a class="arc-text-button" href="${href}" title="${e(row.name)}">${e(row.name)}</a></td><td><span class="arc-ellipsis" title="${e(directionName(row.directionId))}">${e(directionName(row.directionId))}</span></td><td><span class="arc-ellipsis" title="${e(row.variant||'不分型')}">${e(row.variant||'不分型')}</span></td><td data-template-summary="packages">${summary(packages)}</td><td data-template-summary="followup">${summary(templateListScheduleSummary(row,'followup'))}</td><td data-template-summary="execution">${summary(templateListScheduleSummary(row,'execution'))}</td><td>${e(row.version)}</td><td>${badge(row.status,row.status==='正式发布'?'':'orange')}</td><td class="arc-fixed-right"><div class="arc-template-actions"><div class="inline-actions">${btn('修改关联服务包','pc-archive-template-list-packages','arc-text-button',`data-id="${e(row.id)}"`)}${btn('修改随访计划','pc-archive-template-list-schedule','arc-text-button',`data-id="${e(row.id)}" data-kind="followup"`)}${btn('修改执行计划','pc-archive-template-list-schedule','arc-text-button',`data-id="${e(row.id)}" data-kind="execution"`)}</div><div class="inline-actions"><a class="arc-text-button" href="${href}">打开全案</a><a class="arc-text-button" href="${href}/preview">方案预览</a>${row.status!=='正式发布'?btn('审核','pc-archive-review-template','arc-text-button',`data-id="${e(row.id)}"`):''}</div></div></td></tr>`;
 }).join('');
 return `<div class="arc-table-toolbar"><strong>标准模板列表</strong><span class="arc-muted">共 ${rows.length} 套模板</span></div><div class="arc-table-scroll"><table class="arc-table arc-library-table arc-standard-template-list" aria-label="标准模板列表"><colgroup><col style="width:56px"><col><col style="width:140px"><col style="width:116px"><col style="width:200px"><col style="width:192px"><col style="width:192px"><col style="width:68px"><col style="width:88px"><col style="width:328px"></colgroup><thead><tr><th>序号</th><th>模板名称</th><th>病种／管理方向</th><th>适用分型</th><th>关联服务包</th><th>随访计划</th><th>执行计划</th><th>版本</th><th>状态</th><th class="arc-fixed-right">操作</th></tr></thead><tbody>${content||'<tr><td colspan="10" class="arc-no-form">暂无符合条件的标准模板</td></tr>'}</tbody></table></div><footer class="arc-pagination"><span>共 ${rows.length} 套模板</span><div class="inline-actions">${btn('上一页','pc-archive-template-list-page','secondary',`data-page="${state.page-1}" ${state.page<=1?'disabled':''}`)}<span>${state.page} / ${pages}</span>${btn('下一页','pc-archive-template-list-page','secondary',`data-page="${state.page+1}" ${state.page>=pages?'disabled':''}`)}</div></footer>`;
}
function updateResults(){const root=document.querySelector('#standard-template-list-results');if(root)root.innerHTML=results();}

export function renderStandardTemplateList(query=''){
 if(query!==lastQuery){
  const params=new URLSearchParams(query),direction=params.get('direction');
  if(direction&&catalogue.directions.some(row=>row.id===direction))Object.assign(state,{direction,variant:'all',page:1});
  lastQuery=query;
 }
 const options=variants();
 if(state.variant!=='all'&&!options.some(value=>variantValue(value)===state.variant))state.variant='all';
 return `<div class="arc-library-page"><div class="arc-page-heading"><h1>标准模板</h1></div><section class="arc-panel"><div class="pc-list-filters">
  <label class="pc-filter-field"><span>模板名称</span><input type="search" aria-label="模板名称" placeholder="搜索模板名称" data-template-list-control="search" value="${e(state.query)}"></label>
  <label class="pc-filter-field"><span>病种／管理方向</span><select aria-label="病种／管理方向" data-template-list-control="direction"><option value="all">全部</option>${catalogue.directions.map(row=>`<option value="${row.id}" ${row.id===state.direction?'selected':''}>${e(row.name)}</option>`).join('')}</select></label>
  <label class="pc-filter-field"><span>适用分型</span><select aria-label="适用分型" data-template-list-control="variant"><option value="all">全部</option>${options.map(value=>`<option value="${e(variantValue(value))}" ${variantValue(value)===state.variant?'selected':''}>${e(value||'不分型')}</option>`).join('')}</select></label>
  ${btn('重置','pc-archive-template-list-reset','secondary')}</div><div id="standard-template-list-results">${results()}</div></section></div>`;
}
export function handleStandardTemplateListAction(act,button){
 if(act==='pc-archive-template-list-packages'){editTemplateServicePackages(button.dataset.id);return true;}
 if(act==='pc-archive-template-list-schedule'){editTemplateListSchedule(button.dataset.id,button.dataset.kind);return true;}
 if(act==='pc-archive-template-list-reset'){Object.assign(state,{direction:'all',variant:'all',query:'',page:1});refresh();return true;}
 if(act==='pc-archive-template-list-page'){state.page=Number(button.dataset.page);updateResults();return true;}
 return false;
}
export function handleStandardTemplateListInput(event){
 if(event.target.dataset.templateListControl!=='search')return false;
 state.query=event.target.value;state.page=1;updateResults();return true;
}
export function handleStandardTemplateListChange(event){
 const control=event.target.dataset.templateListControl;
 if(control==='direction'){Object.assign(state,{direction:event.target.value,variant:'all',page:1});refresh();return true;}
 if(control==='variant'){state.variant=event.target.value;state.page=1;updateResults();return true;}
 return false;
}
