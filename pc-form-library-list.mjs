import {catalogue,getDirection} from './archive-indicator-config-model.mjs';
import {getLibraryForms} from './pc-form-library-model.mjs';
import {e} from './ui.mjs?v=20261028c';
import {renderFieldRequirement} from './pc-field-requirement.mjs?v=20261028c';

const state={category:'02',direction:'',variant:'',query:'',page:1,size:20};
let appliedQuery=null;
const categoryName=id=>catalogue.categories.find(category=>category.id===id)?.name.replace('（通用基本档案）','')||'';
const refresh=()=>window.dispatchEvent(new Event('demo-change'));
const option=(value,label,selected)=>`<option value="${e(value)}" ${value===selected?'selected':''}>${e(label)}</option>`;
const categoryId=params=>catalogue.categories.some(item=>item.id!=='01'&&item.id===params.get('category'))?params.get('category'):'02';
const typeName=field=>({number:'数值',date:'日期',time:'时间',datetime:'日期时间',select:'单选',multiselect:'多选',textarea:'长文本',text:'文本',file:'附件'}[field.type]||'文本');
const fieldLabels=forms=>[...new Set(forms.flatMap(form=>form.fields.map(field=>field.label)))];
const fieldCount=forms=>new Set(forms.flatMap(form=>form.fields.map(field=>field.indicatorId||field.id))).size;
const formsFor=(direction,category,variant='',source=getLibraryForms())=>source.filter(form=>
 form.categoryId===category&&(form.directionId===direction||form.directionId==='common')&&
 (!variant||!form.applicableVariants?.length||form.applicableVariants.includes(variant))
);

function rows(){
 const source=getLibraryForms();
 return catalogue.directions.map(direction=>({direction,forms:formsFor(direction.id,state.category,state.variant,source)}));
}
const needsVariant=(direction,forms)=>direction.variants?.length>1&&forms.some(form=>form.applicableVariants?.length&&form.applicableVariants.length<direction.variants.length);
function variantOptions(){
 const directions=state.direction?catalogue.directions.filter(direction=>direction.id===state.direction):catalogue.directions;
 return [...new Set(directions.flatMap(direction=>direction.variants||[]))];
}
function applyQuery(query){
 if(query===appliedQuery)return;
 appliedQuery=query;
 const params=new URLSearchParams(query),direction=params.get('direction');
 const next=categoryId(params);
 if(state.category!==next){state.category=next;state.direction='';state.variant='';state.query='';}
 if(catalogue.directions.some(item=>item.id===direction))state.direction=direction;
 if(!variantOptions().includes(state.variant))state.variant='';
 state.page=1;
}
function matches(){
 const query=state.query.trim().toLocaleLowerCase();
 return rows().filter(row=>
  (!state.direction||row.direction.id===state.direction)&&
  (!state.variant||row.direction.variants?.includes(state.variant))&&
  (!query||[row.direction.name,...row.forms.map(form=>form.name),...fieldLabels(row.forms)].join(' ').toLocaleLowerCase().includes(query))
 );
}
function results(){
 const all=matches(),pages=Math.max(1,Math.ceil(all.length/state.size));
 state.page=Math.max(1,Math.min(state.page,pages));
 const visible=all.slice((state.page-1)*state.size,state.page*state.size);
 const body=visible.map((row,index)=>{
  const params=new URLSearchParams({category:state.category,direction:row.direction.id,view:'detail'});
  if(state.variant)params.set('variant',state.variant);
  const href='#archive-config/forms?'+params,variants=state.variant||row.direction.variants?.join('、')||'不分型';
  const split=needsVariant(row.direction,row.forms)&&!state.variant;
  const counts=split?row.direction.variants.map(variant=>fieldCount(formsFor(row.direction.id,state.category,variant,row.forms))):[fieldCount(row.forms)];
  const max=Math.max(...counts),min=Math.min(...counts),count=min===max?String(max):min+'–'+max;
  return `<tr data-row-key="${e(state.category+'-'+row.direction.id)}" data-form-category="${state.category}" data-form-direction="${e(row.direction.id)}" data-indicator-count="${max}"><td>${(state.page-1)*state.size+index+1}</td><td><a class="arc-text-button" href="${e(href)}">${e(row.direction.name)}</a></td><td><span class="arc-ellipsis" title="${e(variants)}">${e(variants)}</span></td><td class="arc-number">${max?count+' 项'+(split?'／分型':''):'—'}</td><td class="arc-fixed-right"><a class="arc-text-button" href="${e(href)}">查看详情</a></td></tr>`;
 }).join('');
 return `<div class="arc-table-toolbar"><strong>病种列表</strong><span class="arc-muted">共 ${all.length} 个病种／管理方向</span></div><div class="arc-table-scroll"><table class="arc-table arc-disease-table" data-ui-no-sequence aria-label="${e(categoryName(state.category))}列表"><colgroup><col style="width:56px"><col style="width:180px"><col><col style="width:132px"><col style="width:100px"></colgroup><thead><tr><th>序号</th><th>病种／管理方向</th><th>适用分型</th><th class="arc-number">指标数量</th><th class="arc-fixed-right">操作</th></tr></thead><tbody>${body||'<tr><td colspan="5" class="arc-no-form">暂无符合条件的内容</td></tr>'}</tbody></table></div><footer class="arc-pagination"><span>共 ${all.length} 个病种／管理方向</span><div class="inline-actions"><button type="button" class="btn secondary" data-act="pc-archive-form-list-page" data-page="${state.page-1}" ${state.page<=1?'disabled':''}>上一页</button><span>${state.page} / ${pages}</span><button type="button" class="btn secondary" data-act="pc-archive-form-list-page" data-page="${state.page+1}" ${state.page>=pages?'disabled':''}>下一页</button></div></footer>`;
}
function updateResults(){
 const root=document.querySelector('#unified-form-library-results');
 if(root)root.innerHTML=results();
}
function renderDiseaseDetail(params){
 const category=categoryId(params),direction=getDirection(params.get('direction'));
 if(!direction)return `<div class="arc-page-heading"><h1>${e(categoryName(category))}</h1></div>`;
 const variant=params.get('variant')||'',allForms=formsFor(direction.id,category),split=needsVariant(direction,allForms);
 const forms=split&&!variant?[]:formsFor(direction.id,category,variant,allForms);
 const fields=forms.flatMap(form=>form.fields.map(field=>({form,field})));
 const select=category!=='02'&&direction.variants?.length?`<div class="pc-list-filters"><label class="pc-filter-field"><span>适用分型</span><select aria-label="适用分型" data-archive-control="form-detail-variant" data-category="${category}" data-direction="${e(direction.id)}">${option('',split?'请选择分型':'全部',variant)}${(direction.variants||[]).map(value=>option(value,value,variant)).join('')}</select></label></div>`:'';
 let index=0;
 const body=forms.map(form=>{
  const group=forms.length>1||category==='03'?`<tr class="arc-disease-group"><th colspan="5" scope="rowgroup">${e(form.name.replace(/^表\d+(?:\.\d+)?\s*/,''))}</th></tr>`:'';
  const rules=(form.rules||[]).filter(rule=>{
   const label=rule.match(/^（([^）]+)）/)?.[1];
   return !variant||!label||label.split(/[、，,]/).includes(variant);
  });
  const arrangement=category==='03'&&(form.scope||rules.length)?`<tr class="arc-disease-arrangement" data-library-form="${e(form.id)}"><td colspan="5">${[form.scope,...rules].filter(Boolean).map(text=>`<div>${e(text)}</div>`).join('')}</td></tr>`:'';
  const rows=form.fields.map(field=>{
  index++;
  const requirement=field.requirement?.kind&&field.requirement.kind!=='pending'?renderFieldRequirement(field):'';
  const choices=field.options?.length?`<div>${e(field.options.join('、'))}</div>`:'';
  const supplements=field.supplements?.map(item=>`<div>${e(item.label)}${item.unit?'（'+e(item.unit)+'）':''}${item.options?.length?'：'+e(item.options.join('、')):''}</div>`).join('')||'';
  return `<tr data-row-key="${e(field.id)}" data-library-form="${e(form.id)}" data-archive-field="${e(field.id)}"><td>${index}</td><td>${e(field.label)}</td><td>${e(typeName(field))}</td><td>${e(field.unit||'—')}</td><td>${requirement+choices+supplements||'—'}</td></tr>`;
  }).join('');
  return group+rows+arrangement;
 }).join('');
 return `<div class="arc-library-page"><div class="arc-page-heading"><h1>${e(direction.name)} · ${e(categoryName(category))}</h1><a class="btn secondary" href="#archive-config/forms?category=${category}">返回${e(categoryName(category))}</a></div><section class="arc-panel arc-library-detail">${select}<div class="arc-table-toolbar"><strong>指标列表</strong>${fields.length?`<span class="arc-muted">共 ${fieldCount(forms)} 项指标</span>`:''}</div><div class="arc-table-scroll"><table class="arc-table arc-bordered arc-disease-fields" data-ui-no-sequence aria-label="${e(direction.name+' '+categoryName(category))}指标"><colgroup><col style="width:56px"><col style="width:240px"><col style="width:100px"><col style="width:110px"><col></colgroup><thead><tr><th>序号</th><th>指标名称</th><th>填写类型</th><th>单位</th><th>选项与填写要求</th></tr></thead><tbody>${body||`<tr><td colspan="5" class="arc-no-form">${split&&!variant?'请选择适用分型':'暂无指标'}</td></tr>`}</tbody></table></div></section></div>`;
}
export function renderCategorizedFormLibrary(query=''){
 const params=new URLSearchParams(query);
 if(params.get('view')==='detail')return renderDiseaseDetail(params);
 applyQuery(query);
 return `<div class="arc-library-page"><div class="arc-page-heading"><h1>${e(categoryName(state.category))}</h1></div><section class="arc-panel"><div class="pc-list-filters">
  <label class="pc-filter-field"><span>病种／管理方向</span><select aria-label="病种／管理方向" data-archive-control="form-list-direction">${option('','全部',state.direction)}${catalogue.directions.map(direction=>option(direction.id,direction.name,state.direction)).join('')}</select></label>
  <label class="pc-filter-field"><span>适用分型</span><select aria-label="适用分型" data-archive-control="form-list-variant">${option('','全部',state.variant)}${variantOptions().map(variant=>option(variant,variant,state.variant)).join('')}</select></label>
  <label class="pc-filter-field"><span>病种／指标名称</span><input type="search" aria-label="病种／指标名称" placeholder="搜索病种或指标名称" data-archive-control="form-list-query" value="${e(state.query)}"></label>
  <button type="button" class="btn secondary" data-act="pc-archive-form-list-reset">重置</button>
  </div><div id="unified-form-library-results">${results()}</div></section></div>`;
}
export function handleCategorizedFormLibraryAction(act,button){
 if(act==='pc-archive-form-list-reset'){
  Object.assign(state,{direction:'',variant:'',query:'',page:1});refresh();return true;
 }
 if(act==='pc-archive-form-list-page'){
  state.page=Number(button.dataset.page)||1;updateResults();return true;
 }
 return false;
}
export function handleCategorizedFormLibraryInput(event){
 if(event.target.dataset.archiveControl!=='form-list-query')return false;
 state.query=event.target.value;state.page=1;updateResults();return true;
}
export function handleCategorizedFormLibraryChange(event){
 if(event.target.dataset.archiveControl==='form-detail-variant'){
  const {category,direction}=event.target.dataset;
  const params=new URLSearchParams({category,direction,view:'detail'});
  if(event.target.value)params.set('variant',event.target.value);
  location.hash='archive-config/forms?'+params;return true;
 }
 const key=({'form-list-direction':'direction','form-list-variant':'variant'})[event.target.dataset.archiveControl];
 if(!key)return false;
 state[key]=event.target.value;
 if(key==='direction'&&!variantOptions().includes(state.variant))state.variant='';
 state.page=1;refresh();return true;
}
