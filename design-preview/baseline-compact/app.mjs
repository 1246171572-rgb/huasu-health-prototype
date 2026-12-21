import source from './excel-fields.mjs';
const $=selector=>document.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const blueprint=source.directions;
const formName=direction=>direction.name+'基线表单';
const directionFor=id=>blueprint.find(direction=>direction.id===id);
const typeName=field=>({number:'数值',text:'文本',textarea:'长文本',select:'单选',multiselect:'多选',date:'日期',datetime:'日期时间'}[field.type]||'文本');
function definitionTable(direction){
  const fields=[...(direction.classification?[direction.classification]:[]),...direction.fields];
  return `<div class="table-scroll"><table class="definition-table"><thead><tr><th>序号</th><th>字段名称</th><th>填写类型</th><th>单位</th><th>选项</th></tr></thead><tbody>${fields.map((field,index)=>`<tr><td>${index+1}</td><td>${esc(field.label)}</td><td>${typeName(field)}</td><td>${esc(field.unit||'—')}</td><td>${esc(field.options?.join('、')||'—')}</td></tr>`).join('')}</tbody></table></div>`;
}
function renderLibrary(){
  const query=$('#library-search').value.trim();
  const rows=blueprint.filter(direction=>[direction.name,formName(direction)].some(value=>value.includes(query)));
  $('#library-count').textContent=`共 ${rows.length} 张表单`;
  $('#library-rows').innerHTML=rows.map((direction,index)=>`<tr data-library-form="${direction.id}"><td>${index+1}</td><td>${direction.name}</td><td><a href="#form/${direction.id}" class="text-link">${formName(direction)}</a></td><td>${direction.fields.length} 项</td><td>${direction.classification?.options?.length?direction.classification.options.length+' 项':'—'}</td><td><a href="#form/${direction.id}" class="text-link">查看表单</a></td></tr>`).join('')||'<tr><td colspan="6" class="table-empty">没有符合条件的表单</td></tr>';
}
function renderTemplate(){
  const direction=directionFor($('#template-picker').value)||blueprint[0];
  $('#template-reference').innerHTML=`<div class="section-heading"><h2>${direction.name}标准模板</h2></div><div class="reference-row"><span>引用基线表单</span><a class="text-link" href="#form/${direction.id}">${formName(direction)}</a></div>${definitionTable(direction)}`;
}
function renderPage(){
  const hash=location.hash.slice(1)||'library';
  const detail=hash.startsWith('form/')?directionFor(hash.slice(5)):null;
  const view=detail?'definition':hash==='templates'?'template':'library';
  for(const [id,name]of [['#library-view','library'],['#definition-view','definition'],['#template-view','template']])$(id).hidden=view!==name;
  const titles={library:'分类表单库 · 病种基线档案',definition:detail?formName(detail):'',template:'标准模板 · 基线表单'};
  $('#page-title').textContent=titles[view];
  $('#breadcrumb').textContent=view==='template'?'健管档案配置 / 标准模板 / 基线表单':'健管档案配置 / 分类表单库 / 病种基线档案';
  document.querySelectorAll('[data-page]').forEach(link=>{const active=link.dataset.page===(view==='definition'?'library':view==='template'?'templates':view);link.classList.toggle('active',active);active?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current');});
  if(detail)$('#definition-view').innerHTML=`<div class="library-toolbar"><h2>${formName(detail)}</h2><a class="text-link" href="#library">返回表单库</a></div>${definitionTable(detail)}`;
  if(view==='library')renderLibrary();
  if(view==='template')renderTemplate();
  window.scrollTo(0,0);
}
$('#library-search').addEventListener('input',renderLibrary);
$('#clear-search').addEventListener('click',()=>{$('#library-search').value='';renderLibrary();});
$('#template-picker').innerHTML=blueprint.map(direction=>`<option value="${direction.id}">${direction.name}标准模板</option>`).join('');
$('#template-picker').addEventListener('change',renderTemplate);
window.addEventListener('hashchange',renderPage);
renderPage();
