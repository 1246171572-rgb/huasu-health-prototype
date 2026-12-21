import {patientDirections} from './focus-model.mjs?v=20261028c';
import {e,btn,badge,modal,form,field,select} from './ui.mjs?v=20261028c';
export function initialAssessmentValues(p,v,today){
 if(!p.infoVerified)throw Error('请先核对基本资料');
 if(!p.cycle.baseline?.some(b=>b.verified)&&!Object.keys(p.cycle.directionBaseline||{}).length)throw Error('请先核对并确认本轮基线');
 if(!patientDirections(p).length)throw Error('请先确认管理方向');
 if(!['建议入组','需补充资料','需院方判断'].includes(v.outcome)||!v.needs?.trim()||!v.source?.trim())throw Error('请填写本人需求、评估意见和依据');
 return {date:today,cycleId:p.cycle.id,outcome:v.outcome,needs:v.needs.trim(),limitations:v.limitations?.trim()||'',source:v.source.trim(),directions:[...patientDirections(p)],baseline:structuredClone(p.cycle.baseline),directionBaseline:structuredClone(p.cycle.directionBaseline)};
}
export function openInitialAssessment(p){const a=p.initialAssessments?.find(a=>a.cycleId===p.cycle.id)||{};modal('入组评估',form('w-initial-assessment',`<input type="hidden" name="pid" value="${e(p.id)}">`+field('本人希望改善或管理的事项','needs',a.needs||'','textarea',{required:true})+field('日常活动、饮食及已有安排限制','limitations',a.limitations||'','textarea')+select('健康管理评估意见','outcome',['建议入组','需补充资料','需院方判断'],a.outcome||'建议入组')+field('资料与意见依据','source',a.source||'','textarea',{required:true}),'保存评估意见'));}
export function initialAssessmentCard(p){const a=p.initialAssessments?.find(a=>a.cycleId===p.cycle.id);return `<section class="card"><div class="card-heading"><h3>入组评估</h3>${btn(a?'查看／更新评估':'记录入组评估','w-initial-assessment','secondary',`data-pid="${e(p.id)}"`)}</div>${a?`<p class="mt">${badge(a.outcome)} · ${e(a.date)}</p><p class="small mt">本人需求：${e(a.needs)}<br>已有安排与限制：${e(a.limitations||'未另行填写')}<br>依据：${e(a.source)} · ${e(a.author)}</p>`:'<p class="small mt">核对资料与基线后，记录本人需求、已有安排及是否适合进入本轮健康管理。</p>'}</section>`;}
export function managementJourney(p){const a=p.initialAssessments?.find(a=>a.cycleId===p.cycle.id),steps=[
 ['检测与资料','overview',p.reports.length>0],['基本信息','overview',p.infoVerified],['本轮基线','overview',p.cycle.baseline.some(b=>b.verified)||Object.keys(p.cycle.directionBaseline||{}).length>0],['入组评估','overview',!!a],['方案与入组','plan',['管理中','待确认出组','已出组'].includes(p.cycle.state)],['执行与随访','plan',p.followups.length>0],['阶段评估','plan',!!p.assessment],['出组与复评','plan',p.cycle.state==='已出组']
 ];return `<section class="card"><div class="card-heading"><h3>本轮管理进度</h3>${badge(p.cycle.state)}</div><nav class="management-journey mt" aria-label="健康管理流程">${steps.map(([label,tab,done],i)=>`<a href="#client/${e(p.id)}/${tab}" class="journey-step ${done?'complete':''}"><span>${done?'✓':i+1}</span><strong>${label}</strong></a>`).join('')}</nav></section>`;}
