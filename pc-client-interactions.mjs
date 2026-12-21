import {e,modal,closeModal} from './ui.mjs?v=20261028c';
import {pcDisplayNumber} from './pc-display-labels.mjs';

const mountedRoots=new WeakMap();
const examples=[
 {id:'interaction-1',customerId:'mobile-diabetes-preview',project:'看一看',content:'阅读《规律作息的小习惯》',date:'2026-11-07 09:10'},
 {id:'interaction-2',customerId:'p1',project:'玩一玩',content:'参加记忆翻牌小游戏',date:'2026-11-07 08:50'},
 {id:'interaction-3',customerId:'p2',project:'测一测',content:'完成日常生活习惯小问答',date:'2026-11-06 16:20'},
 {id:'interaction-4',customerId:'p3',project:'看一看',content:'观看《日常活动与休息》',date:'2026-11-06 14:30'},
 {id:'interaction-5',customerId:'mobile-diabetes-preview',project:'玩一玩',content:'参加生活常识配对小游戏',date:'2026-11-05 10:15'},
 {id:'interaction-6',customerId:'p4',project:'测一测',content:'完成饮食与作息习惯小问答',date:'2026-11-05 09:40'}
];
const pathOf=route=>String(route||'').split('?')[0];
const rowsFor=context=>examples.flatMap(record=>{
 const patient=context.patients?.find(person=>String(person.id)===record.customerId);
 return patient?[{...record,patient}]:[];
});

export function renderClientInteractions(route,context={}){
 if(pathOf(route)!=='operations/interactions')return null;
 const records=rowsFor(context);
 const filters=[{key:'project',label:'互动项目',options:[['','全部'],['看一看','看一看'],['玩一玩','玩一玩'],['测一测','测一测']]}];
 return '<div data-client-interactions-page><div class="pc-title"><h1>客户互动</h1></div><section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>客户互动</h2><span class="pc-list-count">共'+records.length+'条</span></div></div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" style="min-width:1040px" data-ui-list="customer-interactions" data-ui-status-filter="off" data-ui-filters="'+e(JSON.stringify(filters))+'" aria-label="客户互动"><colgroup><col style="width:130px"><col style="width:120px"><col style="width:120px"><col style="width:300px"><col style="width:180px"><col style="width:110px"></colgroup><thead><tr><th>客户姓名</th><th>客户编号</th><th>互动项目</th><th>互动内容</th><th data-ui-date>互动时间</th><th data-ui-operation>操作</th></tr></thead><tbody>'+records.map(record=>'<tr data-row-key="'+e(record.id)+'" data-ui-customer-id="'+e(record.patient.id)+'" data-ui-filter-values="'+e(JSON.stringify({project:record.project}))+'"><td>'+e(record.patient.name||'未填写姓名')+'</td><td>'+e(pcDisplayNumber(record.patient.id))+'</td><td>'+e(record.project)+'</td><td title="'+e(record.content)+'">'+e(record.content)+'</td><td>'+e(record.date)+'</td><td data-ui-operation><button type="button" class="text-button" data-client-interaction-detail="'+e(record.id)+'">详细信息</button></td></tr>').join('')+'</tbody></table></div></section></div>';
}

function openDetails(record){
 const fields=[['客户姓名',record.patient.name||'未填写姓名'],['客户编号',pcDisplayNumber(record.patient.id)],['互动项目',record.project],['互动内容',record.content],['互动时间',record.date]];
 modal('客户互动详情','<div class="grid2">'+fields.map(([label,value])=>'<div class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(value)+'</div></div>').join('')+'</div><div class="form-actions"><button type="button" class="btn secondary" data-client-interaction-close>关闭</button></div>');
 document.querySelector('#modal-root [data-client-interaction-close]')?.addEventListener('click',closeModal);
}

export function mountClientInteractions(root,route,context={}){
 if(!root)return;
 const existing=mountedRoots.get(root);
 if(existing){existing.context=context;return;}
 const state={context};
 mountedRoots.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest?.('[data-client-interaction-detail]');
  if(!button||!root.contains(button))return;
  const record=rowsFor(state.context).find(row=>row.id===button.dataset.clientInteractionDetail);
  if(!record)return;
  event.preventDefault();
  openDetails(record);
 });
}
