import {e,modal,closeModal,toast} from './ui.mjs';

const key=id=>'wenkang:execution-evaluation:'+id;
export const executionRating=score=>score>=95?{label:'特别优秀',level:4}:score>=85?{label:'执行良好',level:3}:score>=70?{label:'基本达标',level:2}:{label:'待加强',level:1};
export function readExecutionEvaluation(id,storage=globalThis.localStorage){return JSON.parse(storage?.getItem(key(id))||'{}');}
export function evaluateExecutionDay(items,weights={},bonus=0){
 const total=items.reduce((sum,row)=>sum+Math.max(0,Number(weights[row.taskId||row.id]??1)),0);
 const rows=items.map(row=>{
  const weight=total?Math.max(0,Number(weights[row.taskId||row.id]??1))/total*100:0;
  return {...row,weight,complete:row.status==='已完成',points:row.status==='已完成'?weight:0};
 });
 const score=Math.min(100,Math.round(rows.reduce((sum,row)=>sum+row.points,0)+Math.min(10,Math.max(0,Number(bonus)||0))));
 return {rows,score,...executionRating(score)};
}
export function openExecutionEvaluation(patient,items,date=new Date().toLocaleDateString('sv-SE')){
 const state=readExecutionEvaluation(patient.id),saved=state.days?.[date],bonus=saved?.bonus||0;
 const evaluation=evaluateExecutionDay(items,state.weights,bonus),today=new Date().toLocaleDateString('sv-SE'),readonly=date<today;
 const body='<form data-execution-evaluation><h3>'+e(patient.name)+' · '+e(date)+'</h3><div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr><th>执行事项</th><th>权重</th><th>完成情况</th><th>折算得分</th></tr></thead><tbody>'+evaluation.rows.map(row=>'<tr><td>'+e(row.title||row.name)+'</td><td><input type="number" min="0" step="1" aria-label="'+e(row.title||row.name)+'权重" name="weight:'+e(row.taskId||row.id)+'" value="'+e(state.weights?.[row.taskId||row.id]??1)+'" '+(readonly?'disabled':'')+'></td><td>'+(row.complete?'完成':'未完成')+'</td><td>'+row.points.toFixed(1)+'</td></tr>').join('')+'</tbody></table></div><label class="field"><span>健管师奖励分</span><input name="bonus" type="number" min="0" max="10" value="'+bonus+'" '+(readonly?'disabled':'')+'></label><p>执行得分 '+evaluation.score+' / 100 · '+evaluation.label+'</p><div class="form-actions"><button class="btn secondary" type="button" data-rating-close>关闭</button>'+(!readonly&&items.length?'<button class="btn primary" type="submit">保存评分</button>':'')+'</div></form>';
 modal('今日方案执行评估',body);
 const form=document.querySelector('[data-execution-evaluation]');
 form.querySelector('[data-rating-close]').onclick=closeModal;
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(new Date().toLocaleDateString('sv-SE')!==date){toast('当日已结束，不能补加奖励分');return;}
  const data=new FormData(form),weights=Object.fromEntries([...data].filter(([name])=>name.startsWith('weight:')).map(([name,value])=>[name.slice(7),Number(value)]));
  const bonus=Number(data.get('bonus')),result=evaluateExecutionDay(items,weights,bonus);
  state.weights=weights;state.days??={};state.days[date]={...result,bonus,date,updatedAt:new Date().toISOString()};
  localStorage.setItem(key(patient.id),JSON.stringify(state));window.dispatchEvent(new Event('demo-change'));toast('已保存评分');openExecutionEvaluation(patient,items,date);
 });
}
