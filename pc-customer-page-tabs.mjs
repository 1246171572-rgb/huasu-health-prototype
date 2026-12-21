import {getTemplate} from './archive-indicator-config-model.mjs';
import {getPcOperationRequirement} from './pc-operation-requirements.mjs';
import {roleLabel} from './ui.mjs?v=20261028c';

// All PC modules share one tab order and visit history for the signed-in account.
const tabs=[];
let account='',active='',visit=0;

export function resetPcCustomerPageTabs(){
 tabs.length=0;
 account='';
 active='';
 visit=0;
}

function entryFor(route,menu,people,scoped){
 const [path,query='']=route.split('?'),parts=path.split('/'),params=new URLSearchParams(query);
 const label=menu.trail.at(-1)?.[1];
 if(!label)return null;
 const record=(title,encodedId)=>{
  let id;
  try{id=decodeURIComponent(encodedId);}catch{return null;}
  const customer=people.get(id);
  if(!customer)return null;
  return {key:path,label:title+' · '+(customer.name||customer.displayName||id),customerId:id};
 };
 if(parts[0]==='client'&&parts[1]){
  const page=parts.slice(2).join('/');
  if(parts[2]==='plan')return record(page==='plan/preview'?'方案预览':'养护方案',parts[1]);
  const section=scoped&&menu.group?.id==='checkins'&&({'framework/execution':'方案执行计划','framework/checkins':'打卡记录','framework/followups':'跟踪随访'})[page];
  if(section)return record(section,parts[1]);
  const detail=record('客户详情',parts[1]);
  if(detail)detail.key='client/'+detail.customerId;
  return detail;
 }
 if(path.startsWith('clients/plan-candidates/'))return record(parts[4]==='baseline'?'基线资料':'方案详情',parts[2]);
 if(path.startsWith('care/record/'))return record('周期记录',parts[2]);
 if(path.startsWith('assessments/record/'))return record('评估档案',parts[2]);
 if(path.startsWith('followups/history/'))return record('随访历史',parts[2]);
 if(path.startsWith('followups/task/'))return {key:path,label:'随访详情'};
 if(path==='followups/week')return {key:path,label:'本周随访'};
 if(path.startsWith('archive-config/templates/')){
  const title=parts[3]==='preview'?'方案预览':parts[2]==='new'?'新增标案':'标案详情';
  const name=parts[2]!=='new'&&getTemplate(parts[2])?.name;
  return {key:path,label:name?title+' · '+name:title};
 }
 if(path.startsWith('device-management/')&&parts[2])return {key:path,label:label+'详情 · '+parts[2]};
 if(path.startsWith('system/roles/'))return {key:path,label:'菜单权限 · '+roleLabel(parts[2])};
 if(path==='work/contacts'&&params.get('view')==='history')return {key:'work/contacts?view=history',label:'沟通与投诉记录'};
 if(path.startsWith('page-requirements/'))return {key:path,label:getPcOperationRequirement(route)?.title||label};
 if(path==='clients')return {key:path,label:'客户列表'};
 if(path==='clients/tags')return {key:path,label:'标签分组管理'};
 if(path==='clients/new'||path==='client-admin/create')return {key:'clients/new',label:'新增客户'};
 const view=params.get('view');
 if(['execution/detections','reports','care/intake/baseline'].includes(path)&&params.has('reportId')){
  const id=params.get('customerId'),customer=people.get(id);if(!customer)return null;
  const kind=params.get('reportKind')||params.get('reportType')||params.get('category');
  return {key:JSON.stringify([path,id,kind,params.get('reportId')]),label:'报告详情 · '+(customer.name||customer.displayName||id),customerId:id};
 }
 if(path==='reports'&&view==='all')return {key:'reports?view=all',label:'全部原始报告'};
 if(path==='care/intake/baseline'){
  if(view==='baseline'||view==='reports'){
   const id=params.get('customerId'),customer=people.get(id);if(!customer)return null;
   const label=view==='baseline'?'基线详情':'检测报告';
   return {key:JSON.stringify([path,view,id,params.get('rowId')]),label:label+' · '+(customer.name||customer.displayName||id),customerId:id};
  }
 }
 if(path==='assessments/scores'||path==='assessments/cycles'){
  const title=path.endsWith('scores')?'评分历史':'管理周期';
  const id=params.get('customer');
  if(!id)return {key:path,label:title};
  const detail=record(title,encodeURIComponent(id));
  if(detail)detail.key=JSON.stringify([path,id]);
  return detail;
 }
 if(path==='system/dictionary')return {key:path,label:'字段字典'};
 if(path.startsWith('system/dictionary/forms/'))return {key:path,label:'字段详情'};
 return {key:menu.target||path,label};
}

function removeTab(key){
 const index=tabs.findIndex(tab=>tab.key===key);
 if(index!==-1)tabs.splice(index,1);
}

// pc-ui already retains the list filters, sort and pagination for each route.
function rememberPosition(tab){
 if(!tab||typeof window==='undefined')return;
 const tables=Array.from(document.querySelectorAll?.('.pc-content .pc-ui-table-scroll')||[],node=>[node.scrollLeft,node.scrollTop]);
 tab.position={x:window.scrollX,y:window.scrollY,tables};
}

export function renderPcCustomerPageTabs({route,menu,patients,identity,allow,enrollmentPage,escape}){
 if(account!==identity){resetPcCustomerPageTabs();account=identity;}
 const people=new Map(patients.map(patient=>[String(patient.id),patient]));
 for(let i=tabs.length-1;i>=0;i--){
  const tab=tabs[i];
  if(!allow(tab.route)||(tab.customerId&&!people.has(tab.customerId)))tabs.splice(i,1);
 }
 const previous=tabs.findIndex(tab=>tab.key===active);
 rememberPosition(tabs[previous]);
 const entry=allow(route)?entryFor(enrollmentPage?.source||route,menu,people,!!enrollmentPage):null;
 if(entry&&enrollmentPage)entry.key=JSON.stringify([menu.target,entry.key]);
 active=entry?.key||'';
 if(!entry)return '';
 let current=tabs.find(tab=>tab.key===active);
 if(!current){
  current={};
  tabs.splice(previous<0?tabs.length:previous+1,0,current);
 }
 if(current.route!==route)delete current.position;
 Object.assign(current,entry,{route,lastVisit:++visit});
 return '<nav class="pc-customer-page-tabs" aria-label="页面标签">'+tabs.map(tab=>
  '<div class="pc-customer-page-tab'+(tab.key===active?' active':'')+'">'+
  '<a href="#'+escape(tab.route)+'"'+(tab.key===active?' aria-current="page"':'')+'>'+escape(tab.label)+'</a>'+
  '<button type="button" data-pc-customer-close="'+escape(tab.key)+'" aria-label="关闭页签 '+escape(tab.label)+'" title="关闭页签">×</button></div>'
 ).join('')+'</nav>';
}

function hasUnsavedContent(root){
 if(root.querySelector('.pc-content [data-baseline-dirty="true"]'))return true;
 if(root.querySelector('.pc-content #archive-dirty-status:not([hidden])'))return true;
 const form=root.querySelector('.pc-content form:is([data-form="w-pc-archive-create"],[data-form="a-role-access"])');
 return !!form&&[...form.elements].some(control=>{
  if(control.disabled||control.readOnly)return false;
  if(control.type==='checkbox'||control.type==='radio')return control.checked!==control.defaultChecked;
  if(control.type==='file')return control.files.length>0;
  if(control.tagName==='SELECT'){
   const options=[...control.options],defaults=options.filter(option=>option.defaultSelected);
   const initial=defaults.length||control.multiple?defaults:[options.find(option=>!option.disabled)];
   return options.some(option=>option.selected!==initial.includes(option));
  }
  return (control.tagName==='INPUT'||control.tagName==='TEXTAREA')&&control.type!=='hidden'&&control.value!==control.defaultValue;
 });
}

export function mountPcCustomerPageTabs(root,{fallback,render,modal,closeModal,discardTemplate}){
 const bar=root.querySelector('.pc-customer-page-tabs');
 if(!bar)return;
 const go=route=>{if(location.hash==='#'+route)render();else location.hash=route;};
 const current=tabs.find(tab=>tab.key===active);
 if(current?.key==='clients'){
  root.querySelector('.pc-content')?.addEventListener('click',event=>{
   const link=event.target.closest('[data-pc-customer-detail]');
   if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const opened=tabs.find(tab=>tab.key==='client/'+link.dataset.pcCustomerDetail);
   if(opened){event.preventDefault();go(opened.route);}
  });
 }
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{
  if(!bar.isConnected||active!==current?.key)return;
  const selected=bar.querySelector('.pc-customer-page-tab.active');
  if(selected&&bar.scrollWidth>bar.clientWidth){
   const bounds=bar.getBoundingClientRect(),item=selected.getBoundingClientRect();
   if(item.left<bounds.left)bar.scrollLeft+=item.left-bounds.left-8;
   else if(item.right>bounds.right)bar.scrollLeft+=item.right-bounds.right+8;
  }
  const position=current.position;
  if(!position)return;
  root.querySelectorAll('.pc-content .pc-ui-table-scroll').forEach((node,index)=>{
   const offset=position.tables[index];
   if(offset)[node.scrollLeft,node.scrollTop]=offset;
  });
  window.scrollTo(position.x,position.y);
 });
 function discardOrContinue(action){
  if(!hasUnsavedContent(root)){action();return;}
  modal('有未保存的修改','<div class="form-actions"><button type="button" class="btn secondary" data-customer-draft-keep>继续编辑</button><button type="button" class="btn primary" data-customer-draft-discard>放弃修改并关闭</button></div>');
  const dialog=document.querySelector('#modal-root');
  dialog.querySelector('[data-customer-draft-keep]').addEventListener('click',closeModal);
  dialog.querySelector('[data-customer-draft-discard]').addEventListener('click',()=>{
   if(root.querySelector('.pc-content #archive-template-editor'))discardTemplate?.();
   closeModal();action();
  });
 }
 bar.addEventListener('click',event=>{
  const button=event.target.closest('[data-pc-customer-close]');
  if(button){
   const key=button.dataset.pcCustomerClose;
   if(key!==active){removeTab(key);button.closest('.pc-customer-page-tab').remove();return;}
   discardOrContinue(()=>{
    removeTab(key);
    const next=tabs.reduce((latest,tab)=>!latest||tab.lastVisit>latest.lastVisit?tab:latest,null);
    go(next?.route||fallback);
   });
   return;
  }
  navigate(event);
 });
 // Use the same draft guard for the tab bar and both sidebar columns.
 function navigate(event){
  const link=event.target.closest('a[href^="#"]');
  if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const route=link.getAttribute('href').slice(1);
  const opened=tabs.find(tab=>tab.key===route);
  const target=opened?.route||route;
  if(target===location.hash.slice(1)&&route===target)return;
  if(!hasUnsavedContent(root)){
   if(target!==route){event.preventDefault();go(target);}
   return;
  }
  event.preventDefault();
  const key=active;
  discardOrContinue(()=>{removeTab(key);go(target);});
 }
 for(const area of [root.querySelector('.pc-primary-sidebar'),root.querySelector('.pc-secondary-sidebar')]){
  area?.addEventListener('click',navigate);
 }
}
