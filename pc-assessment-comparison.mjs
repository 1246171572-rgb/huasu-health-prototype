import {healthFieldDefinition} from './health-field-contract.mjs';
import {isPatientAssessmentVisible} from './mobile-assessment-report.mjs';
import {e} from './ui.mjs?v=20261028c';

const items=value=>Array.isArray(value)?value:[];
const numeric=value=>{
 const input=typeof value==='string'?value.trim():value;
 if(input===''||!['number','string'].includes(typeof input))return null;
 return Number.isFinite(Number(input))?Number(input):null;
};
const time=value=>String(value||'').replace(' ','T');
const dateOf=row=>time(row.generatedAt||row.submittedAt||row.date);
const display=value=>value==null||value===''?'—':e(value);

export function newestPcAssessmentPair(reports,patientId,group){
 const latest=new Map();
 const candidates=reports.filter(row=>row.patientId===patientId&&row.group===group&&row.id&&dateOf(row)&&isPatientAssessmentVisible(row))
  .sort((a,b)=>dateOf(b).localeCompare(dateOf(a))||time(b.submittedAt).localeCompare(time(a.submittedAt))||
   (numeric(b.version)??0)-(numeric(a.version)??0));
 for(const row of candidates)if(!latest.has(row.id))latest.set(row.id,row);
 return [...latest.values()].slice(0,2).reverse();
}

export function pcAssessmentRecordedMetrics(row){
 const recorded=items(row.indicators).concat(items(row.paperReport?.metrics),items(row.comparisons).flatMap(record=>record.current?
  [{...record.current,fieldRefId:record.fieldRefId||record.fieldId}]:[]));
 const baseline=row.baselineSnapshot,answers=items(baseline?.answers);
 for(const field of items(baseline?.definition?.fields)){
  if(field.type!=='number')continue;
  const answer=answers.find(item=>item.field_id===field.id);
  if(answer)recorded.push({label:field.label,value:answer.value,unit:field.unit});
 }
 return recorded.flatMap(metric=>{
  if(metric.patientId&&metric.patientId!==row.patientId||metric.cycleId&&metric.cycleId!==row.cycleId)return [];
  const label=String(metric.label||metric.key||healthFieldDefinition(metric.fieldRefId||metric.fieldId)?.label||'').trim();
  const unit=String(metric.unit??'').trim(),value=numeric(metric.value);
  return label&&value!==null?[{label,unit,value}]:[];
 });
}

function reportTable(label,headers,rows){
 return '<div class="table-wrap"><table class="pc-form-detail" data-ui-detail aria-label="'+e(label)+'"><thead><tr>'+
  headers.map(value=>'<th scope="col">'+e(value)+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(cells=>'<tr>'+cells.map(value=>'<td>'+display(value)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const section=(name,body)=>'<section class="pc-form-section"><header class="pc-form-section-heading"><h2>'+
 e(name)+'</h2></header>'+body+'</section>';
const change=(a,b)=>{
 if(a===null||b===null)return null;
 const difference=Number((b-a).toFixed(6));
 return difference>0?'+'+difference:String(difference);
};
function reportAdvice(row){
 if(typeof row.advice==='string'&&row.advice.trim())return row.advice;
 const advice=items(row.paperReport?.advice).filter(value=>Array.isArray(value)&&value[1]&&value[1]!=='未提供');
 if(advice.length)return advice.map(([label,value])=>label+'：'+value).join('\n');
 return String(row.content||'').match(/(?:^|\n)\s*(?:#{1,6}\s*)?(?:\d+[.、]\s*)?(?:后续管理重点|养护方案|健康管理建议|养护建议)\s*[：:]?\s*([^\n]*(?:\n(?!\s*(?:#|\d+[.、]|[^\n]{2,16}[：:]))[^\n]*)*)/u)?.[1]?.trim()||'';
}

export function renderPcAssessmentComparison(pair){
 if(pair.length<2)return '<p>已有两份报告后即可对比</p>';
 const [previous,current]=pair;
 const previousScore=numeric(previous.score),currentScore=numeric(current.score);
 const dates=pair.map(row=>String(row.date||dateOf(row)).slice(0,10));
 const health=reportTable('健康评分',['项目','单位','上次 '+dates[0],'本次 '+dates[1],'变化'],[
  ['健康评分','分',previousScore,currentScore,change(previousScore,currentScore)]
 ]);
 const key=metric=>JSON.stringify([metric.label,metric.unit]);
 const values=new Map();
 for(const metric of pcAssessmentRecordedMetrics(current))if(!values.has(key(metric)))values.set(key(metric),metric.value);
 const compared=new Set();
 const metrics=pcAssessmentRecordedMetrics(previous).flatMap(metric=>{
  const id=key(metric);
  if(compared.has(id)||!values.has(id))return [];
  compared.add(id);
  const value=values.get(id);
  return [[metric.label,metric.unit,metric.value,value,change(metric.value,value)]];
 });
 const advice=pair.map(reportAdvice);
 return '<article class="pc-form-sheet pc-assessment-report" data-current-wide>'+section('健康评分',health)+
  (metrics.length?section('指标变化',reportTable('指标变化',['指标项','单位','上次','本次','变化'],metrics)):'')+
  (advice.some(Boolean)?section('养护建议',advice.map((value,index)=>value?'<h3>'+e(dates[index])+'</h3><div class="pc-assessment-report-text">'+e(value)+'</div>':'').join('')):'')+
  '</article>';
}
