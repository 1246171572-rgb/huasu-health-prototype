import {followupSessionForTask,followupHistory} from './pc-followup-model.mjs?v=20261028c';
import {careDefinition,observations,baselineObservation,compareObservation} from './care-model.mjs?v=20261028c';
import {productText,patientName} from './pc-followup-presentation.mjs?v=20261028c';
import {e,badge,field,select,check,form,empty} from './ui.mjs?v=20261028c';
import {TODAY} from './store.mjs';
const copy=v=>e(productText(v));
const hidden=(n,v)=>'<input type="hidden" name="'+n+'" value="'+e(v)+'">';
const display=r=>r?'<strong>'+copy(r.value)+' '+copy(r.unit)+'</strong><small>'+e(r.date)+' · '+copy(r.status)+'<br>'+copy(r.source)+'</small>':'<span class="small">暂无记录</span>';
const pending=status=>['待随访','进行中'].includes(status);
function monitoring(p,q){
 const d=careDefinition(q.direction,p),plan=p.cycle.directionPlans[q.direction];if(!d)return '';
 const rows=(plan?.items||d.items).map(item=>{const last=observations(p,q.direction,item)[0],base=baselineObservation(p,q.direction,item);return '<tr><td>'+copy(item)+'</td><td>'+display(last)+'</td><td>'+display(base)+'</td><td>'+copy(compareObservation(q.direction,item,base,last))+'</td></tr>';}).join('');
 return '<section class="card"><div class="card-heading"><h3>'+copy(q.direction)+' · 近期指标</h3><a class="text-button" href="#client/'+e(p.id)+'/conditions/'+e(d.id)+'">完整记录</a></div><div class="table-wrap"><table class="pc-followup-table"><thead><tr><th>项目</th><th>最新记录</th><th>本轮基线</th><th>变化</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';
}
function goals(p,tasks){
 return '<section class="card"><h3>当前目标与上次约定</h3>'+tasks.map(({q})=>{const plan=p.cycle.directionPlans[q.direction],last=followupHistory(p).find(r=>r.type==='随访记录'&&r.id!==q.recordId&&(!q.direction||r.direction===q.direction));return '<div class="followup-context-block"><strong>'+copy(q.direction||'综合随访')+'</strong><p class="mt">'+copy(plan?.goal||p.cycle.goal)+'</p>'+(plan?'<p class="small mt">'+copy(plan.interventions||plan.questions)+'<br>安排依据：'+copy(plan.source)+'</p>':'')+'<div class="followup-agreement"><small>上次约定 '+e(last?.date||'')+'</small><p>'+copy(last?.conclusion||last?.text||'首次随访')+'</p>'+(last?'<small>执行反馈：'+copy(last.execution||last.text||'未记录')+'<br>下次安排：'+e(last.next||'未记录')+' · '+copy(last.nextMethod||'方式未记录')+'</small>':'')+'</div></div>';}).join('')+'</section>';
}
function editor(group){
 const {p,tasks,taskIds}=group;
 let body=hidden('pid',p.id)+hidden('taskIds',JSON.stringify(taskIds))+hidden('date',TODAY)+'<div class="followup-form-grid">'+field('本次需求','needs','','textarea',{placeholder:'本次希望解决什么问题'})+field('身体感受与执行困难','concerns','','textarea',{placeholder:'记录患者本人的反馈'})+'</div>';
 tasks.forEach(({q},i)=>{const plan=p.cycle.directionPlans[q.direction],next=plan?.nextFollowup>TODAY?plan.nextFollowup:'';body+='<fieldset class="followup-direction-form"><legend>'+copy(q.direction||'综合随访')+'</legend>'+field('监测核对','monitoring_'+i,'','textarea',{required:true,placeholder:'数据是否齐全、测量条件和来源是否核对'})+field('计划执行','execution_'+i,'','textarea',{required:true,placeholder:'已完成内容及尚未完成的原因'})+field('本次结论与下一步约定','conclusion_'+i,'','textarea',{required:true,placeholder:'记录实际达成的安排'})+'<div class="followup-form-grid">'+field('下次随访日期','next_'+i,next,'date',{required:true})+select('跟进去向','disposition_'+i,['继续健康管理','调整健康管理安排','联系合作院方','阶段复评'],'继续健康管理')+'</div></fieldset>';});
 body+='<div class="followup-form-grid">'+field('实际联系来源','source','','text',{required:true,placeholder:'如本人电话访谈'})+select('下次联系方式','nextMethod',['电话','线上沟通','面访','待与本人确认'],'电话')+field('本次总耗时（分钟）','minutes','','number',{required:true})+'</div>'+check('已与本人确认下一步安排','agreed',false)+check('已核对本次随访记录','reviewed',false);
 return '<section class="card followup-editor"><div class="card-heading"><h3>本次随访记录</h3><span class="small">'+tasks.length+' 项跟进</span></div>'+form('w-pc-followup-session',body,'保存随访及下次安排','class="followup-session-form"')+'</section>';
}
function contact(group){
 const body=hidden('pid',group.p.id)+hidden('taskIds',JSON.stringify(group.taskIds))+select('联系结果','result',['未接通','客户改期'],'未接通')+field('实际情况与原因','reason','','textarea',{required:true})+field('实际联系来源','source','','text',{required:true})+field('重新联系日期','next',group.q.due<TODAY?TODAY:group.q.due,'date',{required:true});
 return '<details class="card followup-contact"><summary>未接通／客户改期</summary>'+form('w-pc-followup-contact-session',body,'保存联系结果')+'<p class="small">'+(group.tasks.length>1?'本次全部跟进一起改期。':'')+'未接通不计为完成随访。</p></details>';
}
function completed(group){
 return '<section class="card"><h3>本次随访记录</h3>'+group.tasks.map(({q,record:r})=>r?'<div class="followup-context-block"><strong>'+copy(q.direction||'综合随访')+'</strong><p class="mt">'+copy(r.conclusion||r.text)+'</p><p class="small mt">监测核对：'+copy(r.monitoring||'未单独记录')+'<br>计划执行：'+copy(r.execution||r.text)+'<br>下次 '+e(r.next||'未记录')+' · '+copy(r.nextMethod)+'<br>'+copy(r.author)+' · '+copy(r.source)+'</p><button type="button" class="btn secondary" data-act="w-pc-followup-record" data-pid="'+e(group.p.id)+'" data-id="'+e(r.id)+'">完整记录</button></div>':'').join('')+'</section>';
}
export function followupWorkspace(id,params,ps,db){
 const group=followupSessionForTask(ps,db,decodeURIComponent(id||''),TODAY);
 if(!group)return '<a class="text-button" href="#followups/today">← 返回随访列表</a>'+empty('任务已取消或不在服务范围');
 const {p,q,status,overdue,tasks,directions}=group,value=params.get('back'),back=/^followups\/(today|week|month)$/.test(value||'')?value:'followups/today';
 const attempts=(p.pcContactAttempts||[]).filter(r=>group.taskIds.includes(r.queueId));
 const history=attempts.length?'<details class="card"><summary>联系记录（'+attempts.length+'）</summary>'+attempts.map(r=>'<div class="focus-record"><strong>'+e(r.date)+' · '+copy(r.direction||'综合')+' · '+copy(r.result)+'</strong><p class="small mt">'+copy(r.reason)+'<br>'+e(r.previousDue)+' → '+e(r.next)+'<br>'+copy(r.source)+' · '+copy(r.author)+'</p></div>').join('')+'</details>':'';
 return '<div class="followup-page followup-workspace"><a class="text-button mb" href="#'+e(back)+'">← 返回联系安排</a><div class="pc-title"><div><h1>'+e(patientName(p))+' · 随访工作区</h1><p>'+e(p.phone)+' · 计划 '+e(q.due)+' · '+copy(q.owner)+'</p></div>'+badge(overdue?'逾期 · '+status:status,overdue?'orange':'')+'</div><div class="followup-workspace-toolbar">'+directions.map(d=>badge(productText(d),'blue')).join(' ')+'<span class="small">'+(tasks.length>1?'一次联系 · '+tasks.length+' 项跟进':'')+'</span><a class="text-button" href="#followups/history/'+e(p.id)+'?back='+encodeURIComponent('followups/task/'+q.id)+'">历次随访</a><a class="text-button" href="#client/'+e(p.id)+'/overview">完整档案</a></div><div class="followup-workspace-grid"><div class="stack followup-context">'+tasks.map(({q})=>monitoring(p,q)).join('')+goals(p,tasks)+history+'</div><div class="stack">'+(pending(status)?editor(group)+contact(group):completed(group))+'</div></div></div>';
}
