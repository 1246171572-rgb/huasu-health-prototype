import {readDemoPlanReview,applyDemoPlanReview} from './plan-review-demo.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {badge,closeModal,e,field,modal,toast} from './ui.mjs?v=20261028c';

const path='#work/messages';
const queueNames={market:'市场待办',doctor:'医生待办'};
const statusNames={recommended:'待购买',doctor_pending:'待审核',reviewing:'审核中',approved:'已审核',enabled:'已启用',adjusting:'方案调整期'};
const actionsByStatus={doctor_pending:['start'],reviewing:['draft','publish','reject'],approved:['enable'],enabled:['adjust','end'],adjusting:['resume','end']};
const actionNames={draft:'修改方案内容',start:'开始审核',publish:'审核通过并推送',reject:'审核不通过',adjust:'调整方案',resume:'推送新安排',enable:'启用方案',end:'结束方案'};
const completedMessages={draft:'已保存方案修改',start:'已开始审核',publish:'已推送审核结果',reject:'方案未通过审核',adjust:'已进入方案调整期',resume:'已推送新安排',enable:'方案已启用',end:'方案已结束'};

export function workPlanQueue(route){
 const queue=new URLSearchParams(String(route||'').split('?')[1]).get('queue');
 return Object.hasOwn(queueNames,queue)?queue:'';
}

export function renderWorkPlanQueueTabs(queue){
 const views=[['','今日待办'],...Object.entries(queueNames)];
 return '<nav class="tabs" aria-label="工作台待办">'+views.map(([value,title])=>
  '<a href="'+path+(value?'?queue='+value:'')+'"'+(value===queue?' class="active" aria-current="page"':'')+'>'+title+'</a>').join('')+'</nav>';
}

function queueRows(queue,patients){
 return patients.flatMap(patient=>{
  const {recommendations,active,locked}=readDemoPlanReview(patient.id);
  const records=queue==='market'?recommendations.filter(row=>row.status==='recommended'):
   locked?(active&&actionsByStatus[active.status]?[active]:[]):recommendations.filter(row=>row.status==='doctor_pending');
  return records.map(record=>({patient,record}));
 });
}

const displayTitle=record=>record.approvedTitle||record.title;
function buttons(record,patientId){
 return (actionsByStatus[record.status]||[]).map(action=>
  '<button class="text-button" type="button" data-plan-review-action="'+action+'" data-plan-review-customer="'+e(patientId)+
  '" data-plan-review-record="'+e(record.id)+'">'+actionNames[action]+'</button>').join(' ');
}
export function renderWorkPlanQueue(queue,{patients=[]}){
 const doctor=queue==='doctor',title=queueNames[queue];
 const rows=queueRows(queue,patients).map(({patient,record})=>({
  id:record.id,patientId:patient.id,
  cells:[e(patient.name),e(pcDisplayNumber(patient.id)),e(displayTitle(record)),badge(statusNames[record.status]),
   ...(doctor?['<span>'+e(record.paidOrderId||'—')+'</span>','<div class="inline-actions">'+buttons(record,patient.id)+'</div>']:[])],
 }));
 return businessTable(title,['客户姓名','客户编号','方案名称','方案状态',...(doctor?['订单编号','操作']:[])],
  rows,'pc-work-plan-'+queue,'暂无'+title,[],{statusFilter:false});
}

const roots=new WeakMap();
export function mountWorkPlanReview(root,context){
 const mounted=roots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};roots.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-plan-review-action]');
  if(!button)return;
  const {planReviewAction:action,planReviewCustomer:customerId,planReviewRecord:id}=button.dataset;
  const selected=queueRows('doctor',state.context.patients||[]).find(item=>item.patient.id===customerId&&item.record.id===id);
  if(!selected||!actionsByStatus[selected.record.status].includes(action))return;
  function apply(details){
   try{applyDemoPlanReview(customerId,id,action,details);if(action!=='start')closeModal();toast(completedMessages[action]);}
   catch(error){toast(error.message);}
  }
  if(action==='start'||action==='adjust'){apply();return;}
  const title=actionNames[action];
  const draft=selected.record.reviewDraft;
  const editable=['draft','publish','resume'].includes(action);
  const itemFields=item=>'<fieldset class="card" data-review-item><div class="grid2">'+field('执行事项','itemTitle',item.title,'text')+field('执行频次','itemFrequency',item.frequency||'','text')+field('随访频次','itemFollowupFrequency',item.followupFrequency||'','text')+'</div>'+field('执行内容','itemContent',item.content||'','textarea')+'<button type="button" class="text-button" data-review-remove>删除事项</button></fieldset>';
  const content=editable
   ?field('方案名称','approvedTitle',draft?.title||displayTitle(selected.record),'text',{required:true})+'<div data-review-items>'+(draft?.executionItems||selected.record.executionItems||[]).map(itemFields).join('')+'</div><button type="button" class="btn secondary" data-review-add>增加执行事项</button>'
   :'<p>'+e(displayTitle(selected.record))+'</p>'+(['end'].includes(action)?'<div class="grid2"><label class="field"><span>结束方式</span><select name="endMethod"><option>正常出组</option><option>到期未达标出组</option><option>异常终止</option></select></label><label class="field"><span>本期健康结局</span><select name="healthOutcome"><option>改善</option><option>稳定</option><option>变差</option><option>无法判断</option></select></label><label class="field"><span>结局评价</span><select name="outcomeEvaluation"><option>达到预期健康结局</option><option>部分达到</option><option>未达到</option><option>无法评价</option></select></label></div>'+field('出组说明','exitNote','','textarea',{required:true}):'');
  modal(title,'<form data-plan-review-confirm>'+content+'<div class="form-actions"><button class="btn secondary" type="button" data-act="close-modal">取消</button><button class="btn primary" type="submit">'+title+'</button></div></form>');
  const form=document.querySelector('[data-plan-review-confirm]');
  form.addEventListener('click',event=>{
   if(event.target.closest('[data-review-remove]'))event.target.closest('[data-review-item]').remove();
   if(event.target.closest('[data-review-add]'))form.querySelector('[data-review-items]').insertAdjacentHTML('beforeend',itemFields({title:''}));
  });
  form.addEventListener('submit',event=>{
   event.preventDefault();
   const approvedTitle=new FormData(event.target).get('approvedTitle');
   const executionItems=[...form.querySelectorAll('[data-review-item]')].map((row,index)=>({id:'item-'+index,title:row.querySelector('[name=itemTitle]').value.trim(),frequency:row.querySelector('[name=itemFrequency]').value.trim(),followupFrequency:row.querySelector('[name=itemFollowupFrequency]').value.trim(),content:row.querySelector('[name=itemContent]').value.trim()})).filter(row=>row.title);
   const data=new FormData(form);apply(approvedTitle===null?Object.fromEntries(data):{...Object.fromEntries(data),approvedTitle:String(approvedTitle).trim(),executionItems});
  });
 });
}
