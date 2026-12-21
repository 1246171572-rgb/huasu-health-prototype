import {e} from './ui.mjs?v=20261028c';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {readDemoPlanReview} from './plan-review-demo.mjs';

const base='clients/plan-candidates';
const rows=value=>Array.isArray(value)?value:[];
const text=value=>e(value===undefined||value===null||value===''?'—':Array.isArray(value)?value.join('、'):value);
const time=value=>value?text(new Date(value).toLocaleString('zh-CN',{hour12:false})): '—';
const link=(label,route)=>'<a class="text-button" href="#'+e(route)+'">'+e(label)+'</a>';
const heading=title=>'<div class="pca-heading"><h1>'+e(title)+'</h1></div>';
const paragraph=value=>'<p style="white-space:pre-wrap">'+text(value)+'</p>';
const card=(title,content)=>'<section class="card"><h2>'+e(title)+'</h2>'+content+'</section>';
const assessmentFor=(patient,plan)=>[patient.clientSelfAssessment,...rows(patient.clientSelfAssessmentHistory),...rows(patient.initialAssessments)]
 .find(report=>report&&plan.assessmentId&&report.id===plan.assessmentId&&report.patientId===patient.id);
const address=(patient,plan,view)=>base+'/'+encodeURIComponent(patient.id)+'/'+encodeURIComponent(plan.id)+'/'+view;

// Read-only examples for the existing fictional customer; no stored records change.
function candidateSamples(patient){
 return [
  ['生活习惯养护方案','2026-12-09T09:30:00+08:00','规律三餐，记录饮食与夜间睡眠情况。'],
  ['日常活动养护方案','2026-12-09T10:15:00+08:00','按照自身习惯安排日常活动，记录活动时长与感受。'],
  ['综合健康养护方案','2026-12-09T11:00:00+08:00','结合饮食、活动、睡眠记录开展健康教育与阶段回顾。']
 ].map(([title,createdAt,content],index)=>({
  patient,
  plan:{id:'pc-candidate-preview-'+(index+1),customerId:patient.id,title,createdAt,status:'recommended',managementDirection:'2型糖尿病',executionItems:[{title:'养护安排',content},{title:'执行记录',content:'记录饮食、日常活动、睡眠及个人感受。'},{title:'随访安排',content:'每周回顾执行情况，记录需要的非医疗支持。'}]},
  report:{id:'pc-candidate-assessment-'+(index+1),patientId:patient.id,generatedAt:createdAt,direction:'2型糖尿病',content:'本次健康评估围绕饮食规律、日常活动和睡眠记录展开。'+content,baselineSnapshot:{definition:{fields:[{id:'height',label:'身高',unit:'cm'},{id:'weight',label:'体重',unit:'kg'},{id:'sleep',label:'夜间睡眠时长',unit:'小时'},{id:'activity',label:'日常活动时长',unit:'分钟'}]},answers:[{field_id:'height',value:158},{field_id:'weight',value:64},{field_id:'sleep',value:7},{field_id:'activity',value:20}]}}
 }));
}

export function clientPlanCandidateRows(patients,storage=globalThis.localStorage){
 const candidates=patients.flatMap(patient=>rows(readDemoPlanReview(patient.id,storage).recommendations)
  .filter(plan=>plan.customerId===patient.id&&['recommended','doctor_pending','待锁定'].includes(plan.status))
  .map(plan=>({patient,plan,report:assessmentFor(patient,plan)})));
 const samplePatient=patients.find(patient=>patient.id==='mobile-diabetes-preview');
 if(samplePatient)candidates.push(...candidateSamples(samplePatient));
 return candidates.sort((a,b)=>String(b.plan.createdAt||'').localeCompare(String(a.plan.createdAt||'')));
}

function baselineContent(snapshot){
 if(!snapshot)return paragraph('暂无该方案生成时的基线归档');
 const fields=rows(snapshot.definition?.fields),answers=rows(snapshot.answers);
 const body=fields.map(field=>{
  const answer=answers.find(row=>row.field_id===field.id);
  const value=answer?.value;
  const supplements=rows(answer?.supplements).map(item=>text(item.label||item.name||'')+'：'+text(item.value)).join('；');
  return '<tr><th scope="row">'+text(field.label)+'</th><td>'+text(value)+(value!==undefined&&value!==null&&value!==''&&field.unit?' '+text(field.unit):'')+(supplements?'<br>'+supplements:'')+'</td></tr>';
 }).join('');
 return body?'<div class="table-wrap"><table class="pc-standard-list" data-ui-no-sequence aria-label="基线归档"><tbody>'+body+'</tbody></table></div>':paragraph('暂无该方案生成时的基线归档');
}

export function renderClientPlanCandidates(route,patients,businessTable,storage=globalThis.localStorage){
 const candidates=clientPlanCandidateRows(patients,storage),path=route.split('?')[0];
 if(path===base){
  const records=candidates.map(({patient,plan,report},index)=>({id:patient.id+':'+plan.id,patientId:patient.id,cells:[String(index+1),text(patient.name),text(pcDisplayNumber(patient.id)),text(plan.managementDirection||plan.direction||report?.direction),text(plan.title),time(plan.createdAt),'<div class="inline-actions">'+link('方案详情',address(patient,plan,'details'))+link('基线资料',address(patient,plan,'baseline'))+'</div>']}));
  return heading('客户方案待选')+businessTable('客户方案待选',['序号','客户姓名','客户编号','管理方向','方案名称','方案生成时间','操作'],records,'pc-client-plan-candidates','暂无待选方案',[],{statusFilter:false,minWidth:1100});
 }
 const parts=path.split('/');
 const current=candidates.find(({patient,plan})=>encodeURIComponent(patient.id)===parts[2]&&encodeURIComponent(plan.id)===parts[3]);
 const back='<div class="inline-actions mb">'+link('返回客户方案待选',base)+'</div>';
 if(!current)return heading('客户方案待选')+back+card('方案记录',paragraph('该方案已不在待选列表'));
 const {patient,plan,report}=current;
 const meta=card(plan.title,'<p>'+text(patient.name)+' · '+text(pcDisplayNumber(patient.id))+'</p><p>方案生成时间：'+time(plan.createdAt)+'</p>');
 if(parts[4]==='baseline'){
  const reportContent=report?'<p>报告时间：'+time(report.generatedAt||report.submittedAt||report.date)+'</p>'+(report.healthScore?.value!==undefined?'<p>健康评分：'+text(report.healthScore.value)+'</p>':'')+paragraph(report.content):paragraph('暂无该方案对应的健康评估报告');
  return '<div data-client-document-readonly>'+heading('基线资料')+back+meta+card('基线归档',baselineContent(report?.baselineSnapshot))+card('健康评估报告',reportContent)+'</div>';
 }
 return '<div data-client-document-readonly>'+heading('方案详情')+back+meta+(rows(plan.executionItems).map(item=>card(item.title||item.name||'方案内容',paragraph(item.content||item.description||item.value))).join('')||card('方案内容',paragraph('暂无方案内容')))+'<div class="inline-actions mt">'+link('基线资料',address(patient,plan,'baseline'))+'</div></div>';
}
