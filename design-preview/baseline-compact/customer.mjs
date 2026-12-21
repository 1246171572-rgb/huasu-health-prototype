import source from './excel-fields.mjs';
import {layout,identityHtml,tagsHtml,relatedPage,recordDetail,dialogContent} from './customer-content.mjs';

const $=selector=>document.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const key=field=>field.id;
const blueprint=source.directions;
const draftKey=new URLSearchParams(location.search).get('state')==='empty'?'wenkang-baseline-empty-detail-20261123':'wenkang-baseline-excel-draft-20261123';
let state={selected:[],answers:{},classification:{},request:''};
try{const saved=JSON.parse(localStorage.getItem(draftKey)||'null');if(saved)state=saved;}catch{}
let hasBaseline=!!localStorage.getItem(draftKey),beforeEdit=null;
const focusFields=source.focus;
const bodyFields=source.common;
const controlFields=new Map();
let sequence=0;

function identity(field){const id='f'+(++sequence);controlFields.set(id,field);return id;}
function input(field){
  const id=identity(field),answer=state.answers[key(field)],value=answer?.value??'',options=field.options||[];
  const attr=`data-field="${id}" aria-label="${esc(field.label)}"`;
  let html;
  if(['select','multiselect'].includes(field.type)&&options.length){
    if(field.type==='select'&&options.length>4)html=`<select ${attr}><option value="">请选择</option>${options.map(option=>`<option ${option===value?'selected':''}>${esc(option)}</option>`).join('')}</select>`;
    else html=`<div class="options">${options.map(option=>`<label class="option"><input ${attr} type="${field.type==='multiselect'?'checkbox':'radio'}" name="${id}" value="${esc(option)}" ${(field.type==='multiselect'?(Array.isArray(value)&&value.includes(option)):value===option)?'checked':''}>${esc(option)}</label>`).join('')}</div>`;
  }else if(field.type==='textarea')html=`<textarea ${attr} rows="2">${esc(value)}</textarea>`;
  else html=`<input ${attr} type="${['number','date','time','datetime'].includes(field.type)?field.type==='datetime'?'datetime-local':field.type:field.type==='file'?'file':'text'}" ${field.type==='file'?'':`value="${esc(value)}"`} ${field.type==='number'?'step="any"':''} placeholder="${field.type==='file'?'':'填写'}">`;
  const unit=field.unit&&!/原.*单位/.test(field.unit)?`<span class="unit">${esc(field.unit)}</span>`:'';
  return `<div class="field ${['textarea','multiselect','file'].includes(field.type)?'wide':''}"><label class="field-label">${esc(field.label)}</label><div class="field-control">${html}${unit}</div></div>`;
}
function fieldsGrid(fields){return `<div class="field-grid">${fields.map(input).join('')}</div>`;}
function renderMenu(){
  $('#direction-menu').innerHTML=blueprint.map((item,index)=>`${index===5?'<div class="menu-label">健康管理需求</div>':''}<button type="button" data-add="${item.id}" ${state.selected.includes(item.id)?'disabled':''}><span>${item.name}</span><span>${state.selected.includes(item.id)?'已添加':'＋'}</span></button>`).join('');
}
function classification(direction){
  const value=state.classification[direction.id]||'';
  const options=direction.classification?.options||[],label=direction.classification?.label||'分型';
  return `<div class="classification"><label class="classification-label" for="classification-${direction.id}">${esc(label)}</label><select id="classification-${direction.id}" data-classification="${direction.id}" aria-label="${esc(label)}"><option value="">请选择</option>${options.map(option=>`<option ${value===option?'selected':''}>${esc(option)}</option>`).join('')}</select></div>`;
}
function renderMetrics(){
  const selected=state.selected.map(id=>blueprint.find(direction=>direction.id===id)).filter(Boolean);
  $('#selection-summary').textContent=selected.length?`已添加 ${selected.length} 项`:'';
  $('#body-fields').innerHTML=fieldsGrid(bodyFields);
  $('#direction-fields').innerHTML=selected.length?selected.map(direction=>{
    return `<article class="direction-card" data-card="${direction.id}"><header class="card-heading"><h3>${direction.name}</h3><button type="button" class="remove-card" data-remove="${direction.id}" aria-label="移除${direction.name}">移除</button></header><div class="card-body">${classification(direction)}${fieldsGrid(direction.fields)}</div></article>`;
  }).join(''):'<div class="empty">点击“添加病种”，添加对应的基线指标卡片</div>';
  renderMenu();
}
function render(){
  controlFields.clear();sequence=0;
  $('#request').value=state.request;
  $('#focus-fields').innerHTML=fieldsGrid(focusFields);
  renderMetrics();
}
function capture(control){
  const field=controlFields.get(control.dataset.field);if(!field)return;
  const id=key(field);
  const value=field.type==='multiselect'?[...document.querySelectorAll(`[data-field="${control.dataset.field}"]:checked`)].map(x=>x.value):field.type==='file'?[...control.files].map(file=>file.name).join('、'):control.value;
  state.answers[id]={label:field.label,unit:field.unit,value};
  $('#form-status').textContent='有未暂存修改';
}
$('#request').addEventListener('input',event=>{state.request=event.target.value;$('#form-status').textContent='有未暂存修改';});
$('#baseline').addEventListener('input',event=>{if(event.target.dataset.field)capture(event.target);});
$('#baseline').addEventListener('change',event=>{
  const target=event.target;
  if(target.dataset.classification){state.classification[target.dataset.classification]=target.value;$('#form-status').textContent='有未暂存修改';}
});
$('#baseline').addEventListener('click',event=>{
  const add=event.target.closest('[data-add]'),remove=event.target.closest('[data-remove]');
  if(add&&!state.selected.includes(add.dataset.add)){
    state.selected.push(add.dataset.add);renderMetrics();$('#direction-menu').hidden=true;$('#add-direction').setAttribute('aria-expanded','false');
    document.querySelector(`[data-card="${add.dataset.add}"]`).scrollIntoView({behavior:'smooth',block:'nearest'});$('#form-status').textContent='有未暂存修改';
  }
  if(remove){state.selected=state.selected.filter(id=>id!==remove.dataset.remove);renderMetrics();$('#form-status').textContent='有未暂存修改';}
});
$('#add-direction').addEventListener('click',()=>{const menu=$('#direction-menu');menu.hidden=!menu.hidden;$('#add-direction').setAttribute('aria-expanded',String(!menu.hidden));});
document.addEventListener('click',event=>{if(!event.target.closest('.add-wrap')){$('#direction-menu').hidden=true;$('#add-direction').setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){$('#direction-menu').hidden=true;$('#add-direction').setAttribute('aria-expanded','false');}});
$('#baseline').addEventListener('submit',event=>event.preventDefault());
$('#draft').addEventListener('click',()=>{try{localStorage.setItem(draftKey,JSON.stringify(state));hasBaseline=true;beforeEdit=null;$('#form-status').textContent='已暂存 · '+new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});showOverview();}catch{$('#form-status').textContent='暂存失败，请重试';}});
$('#preview').addEventListener('click',()=>{
  const selected=blueprint.filter(direction=>state.selected.includes(direction.id));
  const fieldKeys=new Set([...focusFields,...bodyFields,...selected.flatMap(direction=>direction.fields)].map(key));
  const rows=[...fieldKeys].map(id=>state.answers[id]).filter(answer=>answer&&answer.value!==''&&answer.value!=null&&(!Array.isArray(answer.value)||answer.value.length));
  $('#answer-content').innerHTML=`<table class="answers"><tbody><tr><th>本次健康管理诉求</th><td>${esc(state.request||'未填写')}</td></tr><tr><th>已有病种与管理需求</th><td>${esc(selected.map(direction=>direction.name).join('、')||'未选择')}</td></tr>${selected.filter(direction=>direction.classification).map(direction=>`<tr><th>${esc(direction.classification.label)}</th><td>${esc(state.classification[direction.id]||'未填写')}</td></tr>`).join('')}${rows.map(row=>`<tr><th>${esc(row.label)}</th><td>${esc(Array.isArray(row.value)?row.value.join('、'):row.value)}${row.unit&&!/原.*单位/.test(row.unit)?' '+esc(row.unit):''}</td></tr>`).join('')}</tbody></table>`;
  $('#answers-dialog').showModal();
});
for(const id of ['#close-preview','#back-edit'])$(id).addEventListener('click',()=>$('#answers-dialog').close());

function readonlyField(label,value,unit='',wide=false){
  const shown=Array.isArray(value)?value.join('、'):value;
  return `<div class="field ${wide?'wide':''}"><div class="field-label">${esc(label)}</div><div class="readonly-value">${shown!==undefined&&shown!==null&&shown!==''?esc(shown)+(unit?' '+esc(unit):''):'—'}</div></div>`;
}
function readonlyGrid(fields){return `<div class="field-grid">${fields.map(field=>readonlyField(field.label,state.answers[field.id]?.value,field.unit,field.type==='multiselect')).join('')}</div>`;}
function showOverview(){
  $('#baseline').hidden=true;$('#editor-heading').hidden=true;$('#baseline-overview').hidden=false;
  const selected=state.selected.map(id=>blueprint.find(direction=>direction.id===id)).filter(Boolean);
  $('#baseline-overview').innerHTML=hasBaseline?
    `<div class="library-toolbar baseline-overview-heading"><h2>病种基线档案</h2><span class="overview-status">已暂存</span><button type="button" id="edit-baseline">修改基线档案</button></div><div class="overview-section"><h3>本次健康管理诉求</h3><div class="field-grid">${readonlyField(source.request.label,state.request,'',true)}</div>${readonlyGrid(focusFields)}</div><div class="overview-section"><h3>共用基线指标</h3>${readonlyGrid(bodyFields)}</div>${selected.map(direction=>`<section class="overview-section"><h3>${esc(direction.name)}</h3><div class="field-grid">${readonlyField(direction.classification?.label||'分型',state.classification[direction.id],'',true)}</div>${readonlyGrid(direction.fields)}</section>`).join('')}`:
    `<div class="library-toolbar baseline-overview-heading"><h2>病种基线档案</h2><span class="overview-status">未填写</span></div><div class="baseline-empty"><div class="empty-sheet" aria-hidden="true">≡</div><h3>尚未建立基线档案</h3><button type="button" class="primary" id="new-baseline">新增基线建档</button></div>`;
  const entry=$('#edit-baseline')||$('#new-baseline');entry.addEventListener('click',()=>{beforeEdit=JSON.parse(JSON.stringify(state));$('#baseline-overview').hidden=true;$('#editor-heading').hidden=false;$('#baseline').hidden=false;$('#editor-title').textContent=hasBaseline?'修改基线档案':'新增基线建档';render();window.scrollTo(0,0);});
  const directions=$('#identity-directions');if(directions)directions.textContent='管理方向：'+(selected.map(direction=>direction.name).join('、')||'—');
  window.scrollTo(0,0);
}
$('#cancel-edit').addEventListener('click',()=>{if(beforeEdit)state=beforeEdit;beforeEdit=null;showOverview();});
showOverview();
if(localStorage.getItem(draftKey))$('#form-status').textContent='已恢复暂存内容';

$('#client-identity').innerHTML=identityHtml();
let activeTab='details',expandedTags=false;
function renderCustomerTab(){
  const requested=location.hash.startsWith('#tab/')?decodeURIComponent(location.hash.slice(5)):'details';
  activeTab=layout.tabs.some(tab=>tab.key===requested)?requested:'details';
  if(beforeEdit){state=beforeEdit;beforeEdit=null;showOverview();}
  $('#customer-tabs').innerHTML=layout.tabs.map(tab=>`<a href="#tab/${tab.key}" data-customer-tab="${tab.key}" ${tab.key===activeTab?'class="active" aria-current="page"':''}>${esc(tab.label)}</a>`).join('');
  $('#details-content').hidden=activeTab!=='details';$('#related-content').hidden=activeTab==='details';
  if(activeTab!=='details')$('#related-content').innerHTML=relatedPage(activeTab);
  $('#identity-directions').textContent='管理方向：'+(state.selected.map(id=>blueprint.find(direction=>direction.id===id)?.name).filter(Boolean).join('、')||'—');
  window.scrollTo(0,0);
}
function openDetail(content){if(!content)return;$('#detail-title').textContent=content.title;$('#detail-content').innerHTML=content.html;$('#detail-dialog').showModal();}
document.addEventListener('click',event=>{
  const close=event.target.closest('[data-detail-close]');if(close){$('#detail-dialog').close();return;}
  const action=event.target.closest('[data-dialog]');if(action){openDetail(dialogContent(action.dataset.dialog));return;}
  const record=event.target.closest('[data-record-detail]');if(record){openDetail(recordDetail(record.dataset.recordDetail,Number(record.dataset.recordIndex)));return;}
  const family=event.target.closest('[data-family-detail]');if(family){openDetail({title:family.dataset.familyDetail,html:`<p>${esc(family.closest('section').querySelector('p').textContent)}</p>`});}
});
$('#related-content').addEventListener('input',event=>{if(event.target.id!=='record-search')return;const query=event.target.value,position=event.target.selectionStart;$('#related-content').innerHTML=relatedPage(activeTab,query);const input=$('#record-search');input.focus();input.setSelectionRange(position,position);});
$('#more-tags').addEventListener('click',()=>{expandedTags=!expandedTags;$('#identity-tags').innerHTML=tagsHtml($('#customer-tag-search').value,expandedTags);$('#more-tags').textContent=expandedTags?'收起':'更多';});
$('#customer-tag-search').addEventListener('input',event=>{$('#identity-tags').innerHTML=tagsHtml(event.target.value,true);});
window.addEventListener('hashchange',renderCustomerTab);
renderCustomerTab();
