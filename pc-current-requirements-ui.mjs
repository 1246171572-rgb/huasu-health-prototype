import {DEVICE_BINDING_TYPES} from './device-binding-ui-fields.mjs';
import {WENKANG_DEVICE_SAMPLES} from './patient-wenkang-catalogue.mjs';
import {readExperience} from './service-experience-data.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';
import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {packagesFor} from './plan-service-packages.mjs';
import {readPrototypeArchiveRows,prototypeArchiveGlobalContext} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';
import {customerOpinions} from './customer-opinion-mock.mjs';
import {patientCheckinContentCategory} from './patient-checkin-categories.mjs';
import {pcDataSyncStatus} from './pc-device-pages.mjs';

// Page-session display state only. No API, health record, entitlement or notification writes.
export const temporaryNotifications=[];
const bindings=new Map(),planSelections=new Map(),reportReviews=new Map(),followups=new Map();
const rows=value=>Array.isArray(value)?value:[];
const button=(label,action,pid='',extra='')=>`<button type="button" class="text-button" data-current-ui="${action}" data-pid="${e(pid)}" ${extra}>${e(label)}</button>`;
const footer=(label='关闭',action='close')=>`<div class="form-actions"><button type="button" class="btn secondary" data-current-ui="${action}">${label}</button></div>`;
const detail=pairs=>'<table class="pc-detail-table" data-ui-detail><tbody>'+pairs.map(([label,value])=>`<tr><th>${e(label)}</th><td>${e(value||'—')}</td></tr>`).join('')+'</tbody></table>';
const show=(title,body)=>{modal(title,'<div data-current-dialog'+(body.includes('data-ui-list=')||body.includes('name="products"')?' data-current-wide':'')+'>'+body+'</div>');enhancePcUi(document.querySelector('#modal-root'));};
function staff(context){let id='';try{id=sessionStorage.getItem('demo-account-pc');}catch{}return context.db?.accounts?.find(a=>a.id===id&&a.enabled);}
export const canViewClientFavorites=context=>context?.role==='manager'&&['健康管理师','健康管家'].includes(staff(context)?.role);
export function renderClientFavorites(patient,reading,context){
 if(!canViewClientFavorites(context))return '<section class="card empty">无权查看收藏记录</section>';
 const list=reading.filter(r=>r.favorite===true||r.favorite==='已收藏');
 return businessTable('收藏记录',['收藏时间','内容分类','事项名称','操作'],list.map((r,i)=>({id:r.id||'favorite-'+i,cells:[e(r.favoritedAt||r.date||'—'),e(patientCheckinContentCategory(r)||r.contentCategory||'—'),e(r.content||r.name||'—'),button('详情','favorite',patient.id,`data-index="${i}"`)]})),'client-favorites-'+patient.id,'暂无收藏记录',[],{customerScoped:true,statusFilter:false});
}
export function currentClientAction(label,action,pid){return button(label,action,pid);}
function bindingRows(p){
 if(!bindings.has(p.id))bindings.set(p.id,rows(p.devices).map((r,i)=>({...r,id:r.id||'binding-'+i,serial:r.serial||r.number||r.deviceId||'',name:r.name||r.model||r.type||'设备',state:r.state||r.status||'已绑定'})));
 return bindings.get(p.id);
}
function bindingType(record){
 const type=record.deviceType||record.type||record.category;
 return WENKANG_DEVICE_SAMPLES.find(item=>item.id===type||item.name===type||item.name===record.name||item.aliases?.includes(record.name))?.name||type;
}
function openBindings(p,context){
 const edit=canViewClientFavorites(context),list=bindingRows(p);
 show('绑定设备',businessTable('设备绑定记录',['设备名称','设备编号','设备型号','绑定时间','解绑时间','状态','数据同步状态','更换授权','操作'],list.map((r,i)=>({id:r.id,cells:[e(r.name),e(r.serial||'—'),e(r.model||'—'),e(r.boundAt||'—'),e(r.unboundAt||'—'),e(r.state),e(pcDataSyncStatus(r)),e(r.replacementAuthorized?'已授权':'未授权'),'<div class="inline-actions">'+button('详情','binding-detail',p.id,`data-index="${i}"`)+(edit&&r.state!=='已解绑'?button('授权更换','binding-authorize',p.id,`data-index="${i}"`)+button('解绑','binding-unbind',p.id,`data-index="${i}"`):'')+'</div>']})),'client-bindings-'+p.id,'暂无绑定设备',[],{statusFilter:false,customerScoped:true,actions:edit?button('新增绑定设备','binding-add',p.id):''})+footer());
}
export function reportRuleRows(source,scope){return source.map((r,i)=>({...r,reviewStatus:reportReviews.get(scope+'::'+r.id)||(i===0?'已审核':'待审核')}));}
export function reportReviewAction(row,scope){return row.reviewStatus==='已审核'?'':button('审核','report-review','',`data-scope="${e(scope)}" data-id="${e(row.id)}" data-name="${e(row.name)}"`);}
export function resetReportReview(scope,id){reportReviews.set(scope+'::'+id,'待审核');}
export function planAssociationButton(p){return button('服务包与产品','plan-association',p.id)+button('报告安排','plan-reports',p.id);}
export function renderPlanAssociations(p){
 const value=planSelections.get(p.id),pack=packagesFor(p.id)[0];
 return '<section class="arc-plan-section" data-client-plan-services><div class="arc-plan-section-heading"><div><h2>服务包与产品</h2></div></div>'+detail([['服务包',value?.packageName||pack?.name||(p.demoExecutionPlan?p.membership?.name:'')],['单项产品',value?.productNames?.join('、')],['报告安排',value?.reportNames?.join('、')]])+'</section>';
}
export function communicationRows(p,context){
 const caseId=NV1_CASES.find(row=>row.patientId===p.id)?.id;
 const feedback=caseId?rows(readExperience().feedback).filter(row=>row.caseId===caseId).map(row=>({...row,kind:row.type==='投诉'?'患者投诉':'服务留言',source:'患者反馈',summary:row.title})):[];
 const list=rows(p.communicationSummaries).map(r=>({...r,kind:r.kind||'沟通汇总'}));
 if(!list.length&&['p1','p2','p3','p4','mobile-diabetes-preview'].includes(p.id))list.push({id:'summary-'+p.id,kind:'沟通汇总',date:'2026-11-09 09:20',text:'客户询问外出用餐时如何填写饮食记录，希望健康管家协助说明记录入口。',source:'AI健康管家',status:'待跟进'});
 if(p.id==='mobile-diabetes-preview')list.push({id:'complaint-'+p.id,kind:'患者投诉',date:'2026-11-09 10:20',text:'预约后没有收到确认，希望健康管家核对预约安排。',summary:'客户反馈预约确认未收到，需管家核对安排。',source:'患者反馈',status:'待跟进'});
 return list.concat(feedback,customerOpinions().filter(r=>r.customerId===p.id&&[r.type,r.kind,r.category].includes('投诉')).map(r=>({...r,kind:'患者投诉',text:r.text,summary:r.summary||r.title,source:'患者反馈'})));
}
export function openCommunications(p,context){
 const list=communicationRows(p,context);
 show('沟通汇总与投诉',businessTable('沟通汇总与投诉',['记录类型','记录时间','内容','来源','处理状态','操作'],list.map((r,i)=>({id:r.id,cells:[e(r.kind),e(r.date||'—'),e(r.summary||r.text),e(r.source||'—'),e(followups.has(r.id)?'已跟进':r.status||'待跟进'),button('详情','communication-detail',p.id,`data-index="${i}"`)]})),'client-communications-'+p.id,'暂无沟通记录',[],{customerScoped:true,statusFilter:false})+footer());
}
const mounts=new WeakMap();
export function mountCurrentRequirementsUi(root,context,readingFor=()=>[],reportsFor=()=>[]){
 if(mounts.has(root)){Object.assign(mounts.get(root),{context,readingFor,reportsFor});return;}
 const state={context,readingFor,reportsFor};mounts.set(root,state);
 document.addEventListener('click',event=>{
  const b=event.target.closest('[data-current-ui]');if(!b)return;
  const action=b.dataset.currentUi,p=state.context.patients.find(p=>p.id===b.dataset.pid),index=Number(b.dataset.index);
  event.preventDefault();
  if(action==='close'){closeModal();return;}
  if(action==='report-review'){
   show('审核报告交付规则',detail([['规则名称',b.dataset.name],['审核状态','待审核']])+`<div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button>${button('通过审核','report-approve','',`data-scope="${e(b.dataset.scope)}" data-id="${e(b.dataset.id)}"`)}</div>`);return;
  }
  if(action==='report-approve'){reportReviews.set(b.dataset.scope+'::'+b.dataset.id,'已审核');closeModal();window.dispatchEvent(new Event('demo-change'));return;}
  if(action==='communication-picker'||action==='temporary-notice'){
   const notice=action==='temporary-notice';
   show(notice?'临时通知':'沟通汇总与投诉',`<form data-current-form="${notice?'temporary-notice':'communication-picker'}"><div class="grid2">${select('客户','customerId',[['','请选择客户'],...state.context.patients.map(r=>[r.id,r.name])],'')}${notice?field('通知内容','content','','textarea'):''}</div><div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button><button class="btn primary" type="submit">${notice?'保存':'查看'}</button></div></form>`);return;
  }
  if(!p)return;
  if(action.startsWith('plan-')&&!root.querySelector('[data-client-plan-editor][data-client-plan-owner="'+p.id+'"]'))return;
  if(action==='favorite'){
   if(!canViewClientFavorites(state.context))return;
   const r=state.readingFor(p).filter(r=>r.favorite===true||r.favorite==='已收藏')[index];if(r)show('收藏详情',detail([['收藏时间',r.favoritedAt||r.date],['内容分类',patientCheckinContentCategory(r)||r.contentCategory],['事项名称',r.content||r.name],['内容',r.text||r.description||r.feedback]])+footer());return;
  }
  if(action==='bindings'){openBindings(p,state.context);return;}
  if(action==='binding-detail'){const r=bindingRows(p)[index];if(r)show('绑定详情',detail([['设备类型',bindingType(r)],['设备名称',r.name],['设备编号',r.serial],['设备型号',r.model],['厂商',r.manufacturer],['绑定账号',p.name],['绑定时间',r.boundAt],['解绑时间',r.unboundAt],['状态',r.state],['数据同步状态',pcDataSyncStatus(r)],['更换授权',r.replacementAuthorized?'已授权':'未授权'],['经办人',r.operator],['更换关系',r.replacement]])+footer());return;}
  if(action.startsWith('binding-')){
   if(!canViewClientFavorites(state.context))return;
   if(action==='binding-add'){
    show('新增绑定设备',`<form data-current-form="binding" data-pid="${e(p.id)}"><div class="grid2">${select('设备类型','type',DEVICE_BINDING_TYPES.map(value=>[value,value]), DEVICE_BINDING_TYPES[0])}${field('设备名称','name','')}${field('设备编号','serial','')}${field('设备型号','model','')}</div><div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button><button type="submit" class="btn primary">保存</button></div></form>`);return;
   }
   const r=bindingRows(p)[index];if(!r)return;
   if(action==='binding-authorize'||action==='binding-unbind'){
    const authorize=action==='binding-authorize';show(authorize?'授权更换设备':'解绑设备',`<p>${authorize?'是否授权更换此设备？':'是否解绑此设备？历史绑定和检测记录保留。'}</p><div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button>${button('确认',authorize?'binding-authorize-confirm':'binding-unbind-confirm',p.id,`data-index="${index}"`)}</div>`);return;
   }
   if(action==='binding-authorize-confirm')r.replacementAuthorized=true;
   if(action==='binding-unbind-confirm'){r.state='已解绑';r.unboundAt=new Date().toLocaleString('sv-SE').slice(0,16);}
   r.operator=staff(state.context)?.name||'';openBindings(p,state.context);return;
  }
  if(action==='communications'){openCommunications(p,state.context);return;}
  if(action==='communication-detail'){
   const r=communicationRows(p,state.context)[index];if(!r)return;
   show(r.kind+'详情',detail([['记录时间',r.date],['沟通摘要',r.summary||r.text],...(['患者投诉','服务留言'].includes(r.kind)?[[r.kind==='患者投诉'?'投诉原文':'留言原文',r.text],['已有回复',r.reply],['回复时间',r.updatedAt]]:[]),['来源',r.source]])+`<form data-current-form="communication" data-id="${e(r.id)}" data-pid="${e(p.id)}"><div class="grid2">${field('跟进结果','result',followups.get(r.id)||'','textarea')}</div><div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">关闭</button><button type="submit" class="btn primary">保存跟进</button></div></form>`);return;
  }
  if(action==='plan-association'){
   const packs=[...packagesFor(p.id),...readPrototypeArchiveRows('packages',prototypeArchiveGlobalContext())].filter(r=>!String(r.grade||'').startsWith('医疗级')),selected=planSelections.get(p.id)||{},products=rows(state.context.db?.pcCommerce?.products).filter(r=>r.saleType==='single'&&!r.medicalGrade&&!r.externalOnly&&!r.requiresHospital);
   show('服务包与单项产品',`<form data-current-form="plan" data-pid="${e(p.id)}"><div class="grid2">${select('服务包','packageId',[['','请选择服务包'],...packs.map(r=>[r.id,r.name])],selected.packageId||packs[0]?.id||'')}<div class="field pc-form-field pc-form-wide"><span class="pc-form-label">单项产品</span><div class="pc-form-content"><div class="rs-options rs-options-many">${products.map(r=>`<label class="checkbox"><input type="checkbox" name="products" value="${e(r.id)}" data-name="${e(r.name)}" ${selected.productIds?.includes(r.id)?'checked':''}><span>${e(r.name)}</span></label>`).join('')}</div></div></div></div><div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button><button type="submit" class="btn primary">保存</button></div></form>`);return;
  }
  if(action==='plan-reports'){
   const selected=planSelections.get(p.id)||{},reports=state.reportsFor(p).filter(r=>r.reviewStatus==='已审核');
   show('报告安排',`<form data-current-form="plan-reports" data-pid="${e(p.id)}">${reports.length?reports.map(r=>`<label class="checkbox"><input type="checkbox" name="reports" value="${e(r.id)}" data-name="${e(r.kind+' · '+r.name)}" ${selected.reportIds?.includes(r.id)?'checked':''}><span>${e(r.kind+' · '+r.name+' · '+(r.relativeTime||'按方案节点'))}</span></label>`).join(''):'<div class="empty">暂无已审核的报告交付规则</div>'}<div class="form-actions"><button type="button" class="btn secondary" data-current-ui="close">取消</button><button type="submit" class="btn primary">保存</button></div></form>`);return;
  }
 });
 document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-current-form]');if(!form)return;event.preventDefault();
  const data=new FormData(form),kind=form.dataset.currentForm;
  const p=state.context.patients.find(p=>p.id===(form.dataset.pid||data.get('customerId')));if(!p){toast('请选择客户');return;}
  if(kind==='communication-picker'){openCommunications(p,state.context);return;}
  if(kind==='temporary-notice'){
   if(!String(data.get('content')||'').trim()){toast('请填写通知内容');return;}
   temporaryNotifications.push({id:'temporary-'+Date.now(),patientId:p.id,content:String(data.get('content')),deadline:new Date().toLocaleString('sv-SE').slice(0,16),status:'待发送',topic:'临时通知',kind:'temporary'});closeModal();window.dispatchEvent(new Event('demo-change'));toast('已保存');return;
  }
  if(kind==='binding'){
   if(!canViewClientFavorites(state.context))return;
   if(!data.get('serial')||!data.get('name')){toast('请填写设备名称和编号');return;}
   bindingRows(p).push({...Object.fromEntries(data),id:'binding-'+Date.now(),state:'已绑定',boundAt:new Date().toLocaleString('sv-SE').slice(0,16),operator:staff(state.context)?.name});openBindings(p,state.context);return;
  }
  if(kind==='communication'){followups.set(form.dataset.id,String(data.get('result')||''));openCommunications(p,state.context);return;}
  if(kind==='plan'||kind==='plan-reports'){
   const value=planSelections.get(p.id)||{};
   if(kind==='plan'){value.packageId=data.get('packageId');value.packageName=form.querySelector('[name=packageId]')?.selectedOptions[0]?.textContent;value.productIds=data.getAll('products');value.productNames=[...form.querySelectorAll('[name=products]:checked')].map(n=>n.dataset.name);}
   else{value.reportIds=data.getAll('reports');value.reportNames=[...form.querySelectorAll('[name=reports]:checked')].map(n=>n.dataset.name);}
   planSelections.set(p.id,value);closeModal();window.dispatchEvent(new Event('demo-change'));toast('已保存');
  }
 });
}
