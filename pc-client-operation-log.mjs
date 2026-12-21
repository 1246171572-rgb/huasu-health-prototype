import {clientCycleTermination} from './pc-client-cycle-state.mjs';
import {e} from './ui.mjs?v=20261028c';
import {load} from './store.mjs';

export const CLIENT_OPERATION_LOG_PREFIX='huasuo-pc-client-operation-log-20261109:';
const key=pid=>CLIENT_OPERATION_LOG_PREFIX+encodeURIComponent(pid);
const parse=(storage,name,fallback={})=>{try{return JSON.parse(storage?.getItem(name)||'null')||fallback;}catch{return fallback;}};
const array=value=>Array.isArray(value)?value:[];
const ownCustomer=(row,pid)=>row?.patientId===pid||row?.customerId===pid||row?.pid===pid||row?.['客户ID']===pid||row?.caseId===(pid==='mobile-diabetes-preview'?'nv1-glucose':pid)||row?.caseId==='pc-family:'+pid;

export function appendClientOperation(pid,record,storage=globalThis.localStorage){
 if(!pid)return;
 const rows=array(parse(storage,key(pid),[]));
 rows.push({id:globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),patientId:pid,date:new Date().toISOString(),...record});
 storage?.setItem(key(pid),JSON.stringify(rows));
}

export function clientOperationRows(patient,db={},storage=globalThis.localStorage){
 const recorded=array(parse(storage,key(patient.id),[])).filter(row=>row.patientId===patient.id);
 const recordedIds=new Set(recorded.flatMap(row=>row.recordIds||[]));
 const legacy=array(db.logs).filter(row=>ownCustomer(row,patient.id)).map(row=>({...row,module:row.module||'客户业务',action:row.description||({'pc-client-create':'新增客户','pc-plan':'保存方案','pc-followup-record':'保存随访记录'}[row.action])||'客户业务操作',result:row.result||'已记录',source:'已有操作记录'}));
 const archive=array(patient.pcIndicatorRecords).filter(row=>row.patientId===patient.id&&!recordedIds.has(row.id)).map(row=>({id:'archive:'+row.id,date:row.createdAt||row.date,actor:row.author,module:row.categoryId==='01'?'基本信息建档':row.categoryId==='02'?'基线建档':'档案记录',action:'保存'+(row.formSnapshot?.name||'档案记录'),result:'已保存',source:'已有档案记录'}));
 return [...recorded,...legacy,...archive].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
}

const time=value=>{const date=new Date(value);return Number.isNaN(date.getTime())?String(value||'—'):new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(date);};
export function renderClientOperationLog(route,context,{dialog=false}={}){
 const match=String(route).split('?')[0].match(/^client\/([^/]+)\/operation-log$/);if(!match)return null;
 const patient=context.patients.find(p=>p.id===decodeURIComponent(match[1]));if(!patient)return '<section class="card empty">客户不在当前服务范围</section>';
 const rows=clientOperationRows(patient,context.db);
 const heading=dialog?'':'<div class="pc-title"><h1>'+e(patient.name)+' · 操作日志</h1><a class="btn secondary" href="#clients">返回客户列表</a></div>';
 return '<div class="pc-client-archive pc-client-operation-log">'+heading+'<section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>操作日志</h2><span>共 '+rows.length+' 条</span></div></div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" data-ui-list data-ui-customer-scoped data-ui-list-id="client-operation-log"><thead><tr>'+['操作时间','操作人','操作模块','操作内容','操作结果','记录来源'].map(label=>'<th>'+label+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr data-row-key="'+e(row.id)+'"><td>'+e(time(row.date))+'</td><td>'+e(row.actor||'未记录')+'</td><td>'+e(row.module||'客户业务')+'</td><td>'+e(row.action)+(row.detail?'<small class="block-muted">'+e(row.detail)+'</small>':'')+'</td><td>'+e(row.result||'已保存')+'</td><td>'+e(row.source||'PC操作记录')+'</td></tr>').join('')+'</tbody></table></div></section></div>'+(dialog?'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>':'');
}

export function clientOperationSnapshot(context){
 const db=load(),account=db.accounts?.find(a=>a.id===sessionStorage.getItem('demo-account-pc'));
 const allowed=new Set(context.patients.map(p=>p.id));
 if(account?.role==='健康管理师')for(const id of String(account.scope||'').split(','))allowed.add(id);
 const patients=context.role==='admin'?db.patients:db.patients.filter(p=>allowed.has(p.id));
 const generic=parse(localStorage,'pc-prototype-clients-20261107'),plans=parse(localStorage,'huasuo-pc-client-plan-ui-20261107'),schedule=parse(localStorage,'huasuo-pc-client-execution-plan-ui-20261109');
 const execution=parse(localStorage,'huasuo-pc-execution-prototype-v1'),commerce=parse(localStorage,'huasuo-pc-commerce-prototype-v1'),completion=parse(localStorage,'huasuo-service-completion-20261103'),experience=parse(localStorage,'huasuo-service-experience-20261103'),care=parse(localStorage,'huasuo-pc-plan-prototype-v1'),scheduleDetails=parse(localStorage,'huasuo-pc-archive-prototype-nv1-v2');
 const pick=(value,pid)=>Object.fromEntries(Object.entries(value).filter(([,rows])=>Array.isArray(rows)).map(([part,rows])=>[part,rows.filter(row=>ownCustomer(row,pid))]).filter(([,rows])=>rows.length));
 return new Map(patients.map(p=>[p.id,{
  '周期状态':JSON.stringify(clientCycleTermination(p)),'客户档案':JSON.stringify(p),'待办事项':JSON.stringify(array(db.queue).filter(row=>ownCustomer(row,p.id))),
  '业务记录':JSON.stringify(Object.fromEntries(Object.entries(generic).filter(([id])=>id.startsWith(p.id+'::')))),
  '个人方案':JSON.stringify(plans[p.id]||null),'执行与随访计划':JSON.stringify([schedule[p.id]||null,Object.fromEntries(Object.entries(scheduleDetails).filter(([id])=>id.startsWith('client-plan-'+p.id+'@')))]),
  '健康管家':JSON.stringify(parse(localStorage,'huasuo-pc-client-manager-ui-20261107:'+encodeURIComponent(p.id),null)),
  '客户标签':JSON.stringify(parse(localStorage,'huasuo-pc-client-service-tags-ui-20261107:'+encodeURIComponent(p.id),null)),
  '执行与跟进':JSON.stringify(pick(execution,p.id)),'订单与权益':JSON.stringify([pick(db.pcCommerce||{},p.id),pick(commerce,p.id)]),
  '家庭与服务':JSON.stringify([pick(completion,p.id),pick(experience,p.id),p.id==='mobile-diabetes-preview'?experience.family:null]),'方案管理':JSON.stringify(pick(care,p.id))
 }]));
}

let currentContext,installed=false;
export function mountClientOperationLog(context){
 currentContext=context;if(installed)return;installed=true;
 const capture=event=>{
  if(!currentContext)return;
  const node=event.target.closest?.('button,a,select,form');if(!node)return;
  if(event.type==='click'&&node.matches('button[type=submit],button:not([type])')&&node.form)return;
  const context=currentContext,db=context.db,account=db.accounts?.find(a=>a.id===sessionStorage.getItem('demo-account-pc'));
  const actor=account?.name||'未记录',path=location.hash;
  const link=event.type==='click'?node.closest('a[href]'):null,match=link?.getAttribute('href')?.match(/^#client\/([^/]+)\/(archive|details|operation-log|plan\/preview)$/);
  if(match&&context.patients.some(p=>p.id===decodeURIComponent(match[1]))){
   try{appendClientOperation(decodeURIComponent(match[1]),{actor,module:'客户档案',action:link.textContent.trim(),result:'已打开'});}catch{}
  }
  const toastBefore=document.querySelector('#toast')?.textContent||'';
  const form=node.closest('form'),targetPid=path.match(/^#client\/([^/?]+)/)?.[1]||node.dataset.pid||node.dataset.customer||form?.querySelector('[name=pid],[name=patientId],[name=customerId],[name="客户ID"]')?.value;
  const action=String(event.submitter?.textContent||node.textContent||'保存记录').trim().slice(0,60);
  if(event.type==='click'&&!node.matches('button,input[type=submit]'))return;
  let before;try{before=clientOperationSnapshot(context);}catch{return;}
  const module=document.querySelector('.pc-client-workspace-tabs a.active')?.textContent?.trim()||(/\/plan\//.test(path)?'个人方案':'客户业务');
  setTimeout(()=>{
   let after;try{after=clientOperationSnapshot(context);}catch{return;}
   let changedAny=false;
   for(const [pid,values] of after){
    if(targetPid&&pid!==decodeURIComponent(targetPid))continue;
    const old=before.get(pid),changed=old?Object.keys(values).filter(part=>values[part]!==old[part]):['新增客户'];
    if(changed.length)try{changedAny=true;const oldRecords=new Set(array(old?JSON.parse(old['客户档案'])?.pcIndicatorRecords:[]).map(row=>row.id)),recordIds=array(JSON.parse(values['客户档案'])?.pcIndicatorRecords).filter(row=>!oldRecords.has(row.id)).map(row=>row.id);appendClientOperation(pid,{actor,module,recordIds,action:event.type==='change'?'更新记录':action||'保存记录',detail:changed.join('、'),result:'已保存'});}catch{}
   }
   const message=document.querySelector('#toast')?.textContent||'',pid=path.match(/^#client\/([^/?]+)/)?.[1]||event.target.querySelector?.('[name=pid]')?.value;
   if(!changedAny&&pid&&message!==toastBefore&&context.patients.some(p=>p.id===decodeURIComponent(pid))){
    const success=/已保存|成功|已审核|已创建|已删除|已新增|已更新|已完成/.test(message),failure=/必须|不能|请|无法|失败|未保存/.test(message);
    if(success||failure)try{appendClientOperation(decodeURIComponent(pid),{actor,module,action,result:success?'已保存':'未完成',detail:message});}catch{}
   }
  },0);
 };
 document.addEventListener('click',capture,true);
 document.addEventListener('submit',capture,true);
 document.addEventListener('change',capture,true);
}
