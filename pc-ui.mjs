import {applyBusinessStatus} from './pc-status-dictionary.mjs';
// PC-only display state. No field definitions, record values or business actions are changed here.
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {enhancePcSelects,syncPcSelects} from './pc-select.mjs';
import {enhancePcFormSheets} from './pc-form-sheet.mjs';
const controllers=new WeakMap();
const active=new Set();
const preferences=new Map();
const columnLayouts=new WeakMap();
let customerRegistry=new Map();
export function setPcUiCustomers(patients=[]){customerRegistry=new Map(patients.map(patient=>[String(patient.id),patient]));}
let installed=false,tooltip;
const sizes=[10,20,50];
const collator=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
const clean=value=>String(value??'').replace(/\s+/g,' ').trim();
const storageKey=key=>'huasuo-pc-ui:'+key;
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function listPage(rows,state={}){
 const query=clean(state.query).toLocaleLowerCase(),status=state.status||'';
 const filtered=rows.filter(row=>(!query||clean(row.text).toLocaleLowerCase().includes(query))&&(!status||row.status===status)&&row.allowed!==false);
 const column=Number.isInteger(state.sortColumn)?state.sortColumn:-1;
 if(column>=0&&state.sortDirection)filtered.sort((left,right)=>{
  const a=left.cells?.[column]??'',b=right.cells?.[column]??'';
  return collator.compare(clean(a),clean(b))*(state.sortDirection==='descending'?-1:1)||left.index-right.index;
 });
 const size=sizes.includes(Number(state.size))?Number(state.size):20;
 const pages=Math.max(1,Math.ceil(filtered.length/size)),page=Math.max(1,Math.min(Number(state.page)||1,pages));
 return {rows:filtered.slice((page-1)*size,page*size),filtered,total:filtered.length,page,pages,size};
}
function readState(key){
 if(preferences.has(key))return preferences.get(key);
 let saved={};try{saved=JSON.parse(sessionStorage.getItem(storageKey(key))||'{}');}catch{}
 const state={page:1,size:20,query:'',status:'',sortColumn:-1,sortDirection:'',...saved};preferences.set(key,state);return state;
}
function remember(key,state){try{sessionStorage.setItem(storageKey(key),JSON.stringify(state));}catch{}}
function element(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
function rowCustomerId(row){
 const explicit=row.dataset.uiCustomerId||row.dataset.patientId||row.dataset.customerId;
 if(explicit)return explicit;
 let filters={};try{filters=JSON.parse(row.dataset.uiFilterValues||'{}');}catch{}
 for(const key of ['customer','customerId','patientId'])if(filters[key]&&customerRegistry.has(String(filters[key])))return String(filters[key]);
 const raw=row.dataset.rowKey||'';if(customerRegistry.has(raw))return raw;
 try{const parts=JSON.parse(raw);if(Array.isArray(parts)&&customerRegistry.has(String(parts[0])))return String(parts[0]);}catch{}
 for(const link of row.querySelectorAll('a[href]')){const match=link.getAttribute('href').match(/^#client\/([^/?#]+)/);if(match){try{return decodeURIComponent(match[1]);}catch{}}}
 return '';
}
function prepareListSequence(table){
 if(columnLayouts.has(table)||table.hasAttribute('data-ui-no-sequence')||table.closest('.arc-plan-preview'))return;
 const header=table.tHead?.rows[0],body=table.tBodies[0];if(!header||!body||table.tHead.rows.length!==1)return;
 const headings=[...header.cells];if(!headings.length)return;
 headings.forEach(cell=>cell.dataset.uiOriginalLabel=clean(cell.textContent));
 const sequence=headings.find(cell=>cell.hasAttribute('data-ui-sequence')||/^序号$/.test(clean(cell.textContent)));
 const customerScoped=table.hasAttribute('data-ui-customer-scoped')||!!table.closest('.pc-client-workspace')||/^#client\//.test(location.hash);
 const dataRows=[...body.rows].filter(row=>row.cells.length===headings.length&&!([...row.cells].some(cell=>cell.colSpan>1)));
 const rowIds=new Map(dataRows.map(row=>[row,rowCustomerId(row)]));
 const hasCustomers=[...rowIds.values()].some(Boolean);
 const nameHeader=headings.find(cell=>/^(?:客户|客户姓名|客户名称|客户／编号|客户\/编号|患者|患者姓名|绑定客户|绑定演示客户)$/.test(clean(cell.textContent)))||((hasCustomers||table.hasAttribute('data-ui-customer-columns'))?headings.find(cell=>/^姓名$/.test(clean(cell.textContent))):null);
 const numberHeader=headings.find(cell=>/^(?:客户编号|客户ID|客户标识|患者编号|患者ID)$/.test(clean(cell.textContent)));
 const configOnly=!hasCustomers&&!table.hasAttribute('data-ui-customer-columns')&&/^#operations\/(?:content|games|sharing|point-rules|redemption-config|lottery)(?:[/?#]|$)/.test(location.hash);
 const keepRights=/^#customer-rights(?:[/?#]|$)/.test(location.hash);
 const withCustomers=!customerScoped&&!keepRights&&!configOnly&&(hasCustomers||!!nameHeader||!!numberHeader||table.hasAttribute('data-ui-customer-columns'));
 const additions=[];
 const sequenceHeader=sequence||element('th','','序号');if(!sequence)additions.push(sequenceHeader);
 const customerName=withCustomers?(nameHeader||element('th','','客户姓名')):null;
 const customerNumber=withCustomers?(numberHeader||element('th','','客户编号')):null;
 if(customerName&&!nameHeader)additions.push(customerName);
 if(customerNumber&&!numberHeader)additions.push(customerNumber);
 const removed=configOnly&&nameHeader?new Set([nameHeader,...(numberHeader?[numberHeader]:[])]):new Set();
 const front=[sequenceHeader,...(withCustomers?[customerName,customerNumber]:[])];
 const finalHeaders=[...front,...headings.filter(cell=>!front.includes(cell)&&!removed.has(cell))];
 finalHeaders.forEach(cell=>header.appendChild(cell));removed.forEach(cell=>cell.remove());
 if(withCustomers){customerName.textContent='客户姓名';customerName.dataset.uiCustomerName='';customerNumber.textContent='客户编号';customerNumber.dataset.uiCustomerNumber='';table.dataset.uiCustomerColumns='';}
 for(const row of dataRows){
  const cells=[...row.cells],id=rowIds.get(row),patient=customerRegistry.get(id);
  const byHeader=new Map(headings.map((cell,index)=>[cell,cells[index]]));
  additions.forEach(cell=>byHeader.set(cell,element('td')));
  if(withCustomers){
   const nameCell=byHeader.get(customerName),numberCell=byHeader.get(customerNumber),oldName=clean(nameCell.textContent);
   const label=clean(patient?.name||patient?.displayName)||(!id&&oldName&&!/^(?:—|-|未填写姓名|未记录|暂无|p\d+|mobile[-\w]+)$/.test(oldName)?oldName:'未关联客户');
   const link=[...nameCell.querySelectorAll('a[href]')].find(node=>node.getAttribute('href').startsWith('#client/'+encodeURIComponent(id)+'/'));
   if(link){link.textContent=label;nameCell.replaceChildren(link);}else{const bound=nameCell.querySelector('[data-archive-field]');if(bound){bound.textContent=label;nameCell.replaceChildren(bound);}else nameCell.textContent=label;}
   nameCell.dataset.uiCustomerName='';numberCell.dataset.uiCustomerNumber='';numberCell.textContent=id?pcDisplayNumber(id):'—';
   if(id)row.dataset.uiCustomerId=id;
  }
  finalHeaders.forEach(cell=>row.appendChild(byHeader.get(cell)));removed.forEach(cell=>byHeader.get(cell)?.remove());
 }
 const group=[...table.children].find(node=>node.tagName==='COLGROUP');
 if(group&&group.children.length===headings.length){
  const cols=[...group.children],byHeader=new Map(headings.map((cell,index)=>[cell,cols[index]]));
  additions.forEach(cell=>byHeader.set(cell,element('col')));finalHeaders.forEach(cell=>group.appendChild(byHeader.get(cell)));removed.forEach(cell=>byHeader.get(cell)?.remove());
 }
 for(const row of [...body.rows].filter(row=>!dataRows.includes(row)))if(row.cells.length===1)row.cells[0].colSpan=finalHeaders.length;
 sequenceHeader.classList.add('pc-ui-sequence');sequenceHeader.dataset.uiSequence='';sequenceHeader.dataset.align='center';
 if(group?.firstElementChild)group.firstElementChild.style.width='64px';
 if(group&&withCustomers){group.children[1].style.width='128px';group.children[2].style.width='128px';}
 dataRows.forEach((row,index)=>{const cell=row.cells[0];cell.classList.add('pc-ui-sequence');cell.dataset.uiSequence='';cell.dataset.align='center';cell.textContent=String(index+1);});
 columnLayouts.set(table,{oldToNew:headings.map(cell=>finalHeaders.indexOf(cell))});
}
function listIdentity(table,index){return table.dataset.uiListId||table.dataset.uiList||table.id||'list-'+index;}
function externalSearch(table,root){
 const id=table.id;
 if(id){const controls=[...root.querySelectorAll('[data-ui-search-target]')];const match=controls.find(node=>node.dataset.uiSearchTarget===id);if(match)return match;}
 if(table.id==='work-client-list')return root.querySelector('#work-search');
 if(table.dataset.uiListId==='clients')return root.querySelector('#pca-client-search');
 if(table.id==='disease-customer-list')return root.querySelector('#disease-client-search');
 return null;
}
function getColumnKind(th){
 const align=th.dataset.align;
 if(th.hasAttribute('data-ui-number')||['number','right'].includes(align)||th.classList.contains('arc-number'))return 'number';
 if(th.hasAttribute('data-ui-date')||align==='date'||/日期/.test(clean(th.textContent)))return 'date';
 if(th.hasAttribute('data-ui-status')||align==='status'||/状态$/.test(clean(th.textContent)))return 'status';
 return align==='center'?'center':'text';
}
function allowRow(controller,row){
 const values=row.filterValues||{};
 for(const control of controller.extraFilters||[]){
  const selected=control.value;if(!selected)continue;
  const actual=values[control.dataset.uiFilterValueKey||control.dataset.uiFilterKey];
  if(control.dataset.uiFilterMatch==='contains'){
   const query=clean(selected).toLocaleLowerCase(),items=Array.isArray(actual)?actual:[actual];
   if(!items.some(value=>clean(value).toLocaleLowerCase().includes(query)))return false;
  }else if(['from','to'].includes(control.dataset.uiFilterMatch)){
   const day=clean(actual).slice(0,10);
   if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
   if(control.dataset.uiFilterMatch==='from'?day<selected:day>selected)return false;
  }else if(Array.isArray(actual)?!actual.includes(selected):String(actual??'')!==selected)return false;
 }
 if(controller.table.id==='work-client-list'){
  const filter=document.querySelector('#work-filter')?.value||'all';
  return filter==='all'||(row.node.dataset.kinds||'').split(' ').includes(filter);
 }
 return true;
}
function apply(controller){
 const {state,table,rows,pager,key}=controller;
 if(controller.search)state.query=controller.search.value;
 if(controller.status)state.status=controller.status.value;
 if(table.id==='work-client-list')state.externalFilter=document.querySelector('#work-filter')?.value||'all';
 const result=listPage(rows.map(row=>({...row,allowed:allowRow(controller,row)})),state);
 result.filtered.forEach((row,index)=>{const cell=row.node.querySelector('[data-ui-sequence]');if(cell)cell.textContent=String(index+1);});
 Object.assign(state,{page:result.page,size:result.size});
 const show=new Set(result.rows.map(row=>row.node));
 rows.forEach(row=>{row.node.hidden=!show.has(row.node);});
 // Move the original row nodes in sorted order; ID, fields, values and links stay paired.
 const order=[...result.filtered,...rows.filter(row=>!result.filtered.some(r=>r.node===row.node))];
 order.forEach(row=>table.tBodies[0].appendChild(row.node));
 controller.empty.hidden=result.total!==0;
 controller.empty.firstElementChild.textContent=rows.length?'暂无符合条件的记录':(table.dataset.uiEmptyText||'暂无记录');
 pager.querySelector('[data-ui-total]').textContent='共 '+result.total+' 条';
 pager.querySelector('[data-ui-page]').textContent=result.page+' / '+result.pages;
 pager.querySelector('[data-ui-prev]').disabled=result.page<=1;
 pager.querySelector('[data-ui-next]').disabled=result.page>=result.pages;
 pager.querySelector('select').value=String(result.size);
 syncPcSelects();
 table.querySelectorAll('thead th[data-ui-sort-column]').forEach(th=>{
  const selected=Number(th.dataset.uiSortColumn)===state.sortColumn;
  th.setAttribute('aria-sort',selected&&state.sortDirection?state.sortDirection:'none');
 });
 remember(key,state);
}
function enableHeaderScroll(header,scroller){
 let drag=null,dragged=false;
 header.addEventListener('pointerdown',ev=>{
  dragged=false;
  if(ev.pointerType!=='mouse'||ev.button!==0||ev.target.closest('[data-ui-operation]')||scroller.scrollWidth<=scroller.clientWidth)return;
  drag={id:ev.pointerId,x:ev.clientX,left:scroller.scrollLeft};
  ev.target.setPointerCapture(ev.pointerId);
 });
 header.addEventListener('pointermove',ev=>{
  if(drag?.id!==ev.pointerId)return;
  const distance=drag.x-ev.clientX;
  if(!dragged&&Math.abs(distance)<5)return;
  dragged=true;
  scroller.scrollLeft=drag.left+distance;
 });
 header.addEventListener('lostpointercapture',()=>{drag=null;});
 header.addEventListener('click',ev=>{
  if(!dragged||!ev.detail)return;
  dragged=false;
  ev.preventDefault();
  ev.stopPropagation();
 },true);
}
function enhanceTable(table,root,index){
 if(controllers.has(table)||table.matches('[data-ui-detail]')||table.closest('.arc-plan-preview'))return;
 const id=listIdentity(table,index),key=location.pathname+location.hash+'|'+id;
 const state=readState(key),tbody=table.tBodies[0];if(!tbody)return;
 const layout=table.hasAttribute('data-ui-no-sequence')?'no-sequence-v1':'sequence-customer-number-v2';
 if(state.columnLayout!==layout){
  state.sortColumn=-1;state.sortDirection='';state.columnLayout=layout;
 }
 const headings=[...table.tHead?.rows[0]?.cells||[]],operation=headings.findIndex(th=>th.hasAttribute('data-ui-operation'));
 const rows=[...tbody.rows].filter(row=>row.hasAttribute('data-row-key')).map((node,index)=>({
  node,filterValues:(()=>{try{return JSON.parse(node.dataset.uiFilterValues||'{}');}catch{return {};}})(),id:node.dataset.rowKey,index,text:clean([...node.cells].filter(cell=>!cell.hasAttribute('data-ui-sequence')).map(cell=>cell.textContent).join(' ')),cells:[...node.cells].map(cell=>cell.hasAttribute('data-ui-sequence')?'':clean(cell.textContent)),status:''
 }));
 const statusIndex=headings.findIndex(th=>getColumnKind(th)==='status');
 rows.forEach(row=>{row.status=row.cells[statusIndex]||'';});
 [...tbody.rows].filter(row=>!row.hasAttribute('data-row-key')).forEach(row=>{row.hidden=true;row.dataset.uiOriginalEmpty='';});
 table.classList.add('pc-standard-list');table.dataset.uiEnhanced='';
 const panel=table.closest('.pc-list-panel,.pc-list-section,.card,.arc-panel')||table.parentElement;
 panel.classList.add('pc-ui-list-host');
 const scroller=table.parentElement;scroller.classList.add('pc-ui-table-scroll');
 if(id==='clients'&&table.tHead)enableHeaderScroll(table.tHead,scroller);
 let search=externalSearch(table,root);const hasExternalSearch=!!search;
 const hostCandidate=table.dataset.uiFilterHost?document.getElementById(table.dataset.uiFilterHost):null;
 const filterHost=hostCandidate&&root.contains(hostCandidate)?hostCandidate:null;
 const filters=element('div','pc-ui-filters');
 let definitions=[];try{definitions=JSON.parse(table.dataset.uiFilters||'[]');}catch{}
 const searchFilter=definitions.find(definition=>definition.type==='search');
 if(searchFilter)for(const row of rows){
  const value=row.filterValues[searchFilter.key];
  row.text=clean(Array.isArray(value)?value.join(' '):value);
 }
 if(!search){
  const label=element('label','pc-filter-field');label.append(element('span','',searchFilter?.label||'搜索'));
  search=element('input');search.type='search';search.placeholder='输入关键词';search.setAttribute('aria-label',searchFilter?.label||(clean(table.getAttribute('aria-label'))||'列表')+'关键词');
  label.append(search);filters.append(label);
 }
 search.dataset.uiControl='search';
 search.value=state.query||search.value||(state.extraFilters===undefined?searchFilter?.selected:'')||'';
 const extraFilters=[];
 for(const definition of definitions){
  if(definition.type==='search')continue;
  if(definition.type==='dateRange'){
   for(const [bound,suffix] of [['from','起'],['to','止']]){
    const key=definition.key+'.'+bound,caption=definition[bound+'Label']||definition.label+suffix;
    const label=element('label','pc-filter-field');
    const control=element('input');control.type='date';
    control.value=state.extraFilters?.[key]??(state.extraFilters===undefined?definition[bound]:'')??'';
    control.dataset.uiFilterKey=key;control.dataset.uiFilterValueKey=definition.key;control.dataset.uiFilterMatch=bound;
    control.setAttribute('aria-label',caption);
    label.append(element('span','',caption),control);filters.append(label);extraFilters.push(control);
   }
   continue;
  }
  const label=element('label','pc-filter-field');label.append(element('span','',definition.label));
  const control=element('select');control.dataset.uiFilterKey=definition.key;control.setAttribute('aria-label',definition.label);
  control.innerHTML=definition.options.map(([value,label])=>'<option value="'+escape(value)+'">'+escape(label)+'</option>').join('');
  const selected=state.extraFilters?.[definition.key]??definition.selected;
  if(selected!==undefined&&definition.options.some(([value])=>value===selected))control.value=selected;
  label.append(control);filters.append(label);extraFilters.push(control);
 }
 for(const control of root.querySelectorAll('input[data-ui-text-filter]')){
  if(control.dataset.uiTextFilter!==id)continue;
  control.value=state.extraFilters?.[control.dataset.uiFilterKey]||'';extraFilters.push(control);
 }
 let status;
 const statuses=[...new Set(rows.map(row=>row.status).filter(value=>value&&value.length<=28))];
 if(table.dataset.uiStatusFilter!=='off'&&statusIndex>=0&&statuses.length>1&&statuses.length<=12){
  const label=element('label','pc-filter-field');label.append(element('span','',clean(headings[statusIndex].textContent)));
  status=element('select');status.dataset.uiControl='status';status.setAttribute('aria-label','按'+clean(headings[statusIndex].textContent)+'筛选');
  status.innerHTML='<option value="">全部</option>'+statuses.map(value=>'<option value="'+escape(value)+'">'+escape(value)+'</option>').join('');status.value=state.status||'';
  label.append(status);filters.append(label);
 }
 const queryButton=element('button','btn primary','查询');queryButton.type='button';queryButton.dataset.uiControl='query';
 const reset=element('button','btn secondary','重置');reset.type='button';reset.dataset.uiControl='reset';
 const filterActions=element('div','pc-filter-actions');filterActions.append(queryButton,reset);filters.append(filterActions);
 const existingFilterRow=hasExternalSearch?search.closest('.pc-list-filters'):null;
 if(filterHost){while(filters.firstChild)filterHost.append(filters.firstChild);}
 else if(existingFilterRow){while(filters.firstChild)existingFilterRow.append(filters.firstChild);}
 else if(filters.children.length>1&&panel.closest('.pc-client-workspace')){
  panel.before(filters);
 }else if(filters.children.length>1){
  const toolbar=[...panel.children].find(node=>node.matches('.pc-list-toolbar,.card-heading'));
  panel.insertBefore(filters,toolbar||scroller);
 }else if(search.closest('.pc-list-filters'))search.closest('.pc-list-filters').append(reset);
 else {filters.classList.add('pc-ui-compact-filter');scroller.before(filters);}
 const pager=element('footer','pc-ui-pagination');pager.setAttribute('aria-label','列表分页');
 pager.innerHTML='<span data-ui-total></span><div><label>每页 <select aria-label="每页条数" data-ui-control="page-size">'+sizes.map(n=>'<option value="'+n+'">'+n+' 条</option>').join('')+'</select></label><button type="button" class="btn secondary" data-ui-prev aria-label="上一页">‹</button><span data-ui-page></span><button type="button" class="btn secondary" data-ui-next aria-label="下一页">›</button></div>';
 scroller.after(pager);
 const empty=element('tr');empty.dataset.uiEmpty='';const emptyCell=element('td','pc-ui-empty');emptyCell.colSpan=headings.length;empty.append(emptyCell);tbody.append(empty);
 const controller={table,rows,state,key,pager,empty,search,status,extraFilters};controllers.set(table,controller);active.add(controller);
 if(table.id==='work-client-list'&&existingFilterRow){const context=existingFilterRow.querySelector('.pc-list-context'),toolbar=panel.querySelector('.pc-list-toolbar');if(context&&toolbar)toolbar.append(context);}
 if(table.id==='work-client-list'&&state.externalFilter){const filter=root.querySelector('#work-filter');if(filter)filter.value=state.externalFilter;}
 const refresh=()=>{state.page=1;state.extraFilters=Object.fromEntries(extraFilters.map(control=>[control.dataset.uiFilterKey,control.value]));apply(controller);};extraFilters.forEach(control=>control.addEventListener(control.matches('input')?'input':'change',refresh));search.addEventListener('input',refresh);status?.addEventListener('change',refresh);
 queryButton.addEventListener('click',refresh);
 if(table.id==='work-client-list')root.querySelector('#work-filter')?.addEventListener('change',refresh);
 reset.addEventListener('click',()=>{state.page=1;state.query='';state.status='';search.value='';if(status)status.value='';for(const control of extraFilters){if(control.matches('input'))control.value='';else control.selectedIndex=0;}state.extraFilters={};if(table.id==='work-client-list'){const filter=root.querySelector('#work-filter');if(filter)filter.value='all';}apply(controller);});
 pager.querySelector('select').addEventListener('change',ev=>{state.size=Number(ev.target.value);state.page=1;apply(controller);});
 pager.querySelector('[data-ui-prev]').addEventListener('click',()=>{state.page--;apply(controller);});
 pager.querySelector('[data-ui-next]').addEventListener('click',()=>{state.page++;apply(controller);});
 headings.forEach((th,column)=>{
  const kind=getColumnKind(th);th.dataset.uiColumnKind=kind;
  rows.forEach(row=>{const cell=row.node.cells[column];if(cell)cell.dataset.uiColumnKind=kind;});
  if(th.hasAttribute('data-ui-sequence'))return;
  if(column===operation){th.classList.add('pc-ui-operation');rows.forEach(row=>row.node.cells[column]?.classList.add('pc-ui-operation'));return;}
  if(th.querySelector('input')||!clean(th.textContent))return;
  th.dataset.uiSortColumn=String(column);th.setAttribute('tabindex','0');th.setAttribute('aria-sort','none');
  const indicator=element('span','pc-ui-sort-indicator','↕');indicator.setAttribute('aria-hidden','true');th.append(indicator);
  const sort=()=>{state.sortDirection=state.sortColumn!==column?'ascending':state.sortDirection==='ascending'?'descending':state.sortDirection==='descending'?'':'ascending';state.sortColumn=column;state.page=1;apply(controller);};
  th.addEventListener('click',sort);th.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();sort();}});
 });
 rows.forEach(row=>[...row.node.cells].forEach((cell,column)=>{
  if(column===operation||cell.hasAttribute('data-ui-sequence')||cell.querySelector('input,textarea,select'))return;
  const wrapper=element('div','pc-ui-cell-content');while(cell.firstChild)wrapper.append(cell.firstChild);cell.append(wrapper);cell.classList.add('pc-ui-tooltip-cell');
  if(!cell.querySelector('a,button,summary'))cell.setAttribute('tabindex','0');
 }));
 // Existing document-level business filters run after control listeners. Reapply display state last.
 apply(controller);
}
function hideTooltip(){if(tooltip)tooltip.hidden=true;}
function showTooltip(target){
 const cell=target?.closest?.('.pc-ui-tooltip-cell,.arc-ellipsis[title],.arc-rule-excerpt[title],.arc-field-context[title]');if(!cell||!cell.closest('[data-app=pc]'))return hideTooltip();
 const content=cell.querySelector('.pc-ui-cell-content')||cell;
 const text=clean(cell.getAttribute('title')||content.textContent);
 const overflow=content.scrollWidth>content.clientWidth+1||content.scrollHeight>content.clientHeight+1||[...content.querySelectorAll('*')].some(node=>node.scrollWidth>node.clientWidth+1);
 if(!text||(!overflow&&text.length<65))return hideTooltip();
 if(!tooltip){tooltip=element('div','pc-ui-tooltip');tooltip.id='pc-ui-tooltip';tooltip.setAttribute('role','tooltip');document.body.append(tooltip);}
 tooltip.textContent=text;tooltip.hidden=false;
 const bounds=cell.getBoundingClientRect(),maxWidth=Math.min(420,window.innerWidth-32);tooltip.style.maxWidth=maxWidth+'px';
 const height=tooltip.offsetHeight,left=Math.max(12,Math.min(bounds.left,window.innerWidth-tooltip.offsetWidth-16));
 tooltip.style.left=left+'px';tooltip.style.top=(bounds.bottom+height+16<window.innerHeight?bounds.bottom+7:Math.max(12,bounds.top-height-7))+'px';
}
function install(){
 if(installed)return;installed=true;
 document.addEventListener('pointerover',ev=>showTooltip(ev.target));document.addEventListener('focusin',ev=>showTooltip(ev.target));
 document.addEventListener('pointerout',hideTooltip);document.addEventListener('focusout',hideTooltip);window.addEventListener('scroll',hideTooltip,true);window.addEventListener('resize',hideTooltip);
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hideTooltip();});
 // Business quick filters are unchanged; only synchronize their resulting UI pagination.
 document.addEventListener('click',ev=>{if(ev.target.closest('[data-act="pc-work-filter"]'))for(const controller of active)if(controller.table.isConnected&&controller.table.id==='work-client-list'){controller.state.page=1;apply(controller);}});
 document.addEventListener('input',ev=>{for(const controller of active)if(controller.table.isConnected&&ev.target===controller.search)apply(controller);});
 document.addEventListener('change',ev=>{if(ev.target.id==='work-filter')for(const controller of active)if(controller.table.isConnected&&controller.table.id==='work-client-list')apply(controller);});
}
export function enhancePcUi(root){
 if(!root||document.body?.dataset.app!=='pc')return;
 enhancePcFormSheets(root);
 install();hideTooltip();for(const controller of active)if(!controller.table.isConnected)active.delete(controller);
 root.querySelectorAll('.badge,[data-business-state-group]').forEach(node=>{if(applyBusinessStatus(node))return;const text=clean(node.textContent);let tone='';if(/终止/.test(text))tone='terminated';else if(/待生成/.test(text))tone='ungenerated';else if(/已出组|已结束/.test(text))tone='exited';else if(/待审核/.test(text))tone='review';else if(/逾期|失败/.test(text))tone='danger';else if(/停用|取消|不适用|撤回|草稿/.test(text))tone='neutral';else if(/待核对|待审核|待处理|待随访|待接手|待反馈|等待|进行中/.test(text))tone='warning';else if(/已完成|已确认|已核对|已审核|已反馈|已选择/.test(text))tone='success';if(tone)node.dataset.uiTone=tone;else delete node.dataset.uiTone;});
 root.querySelectorAll('table[data-ui-list],table.pc-standard-list,table.arc-library-table,table.arc-variant-table').forEach(prepareListSequence);
 root.querySelectorAll('table[data-ui-list]').forEach((table,index)=>enhanceTable(table,root,index));
 root.querySelectorAll('.arc-filters').forEach(filters=>{if(filters.querySelector('[data-ui-archive-query]'))return;const search=filters.querySelector('[data-archive-control="form-search"]');if(!search)return;const button=element('button','btn primary','查询');button.type='button';button.dataset.uiArchiveQuery='';button.addEventListener('click',()=>search.dispatchEvent(new Event('input',{bubbles:true})));const reset=filters.querySelector('[data-act="pc-archive-reset-filters"]');filters.insertBefore(button,reset);});
 enhancePcSelects(root);
}
