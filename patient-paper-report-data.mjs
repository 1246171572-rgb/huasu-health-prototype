const missing='未提供';
const text=value=>Array.isArray(value)?value.join('、'):value==null||value===''?missing:String(value);
const metricKey=label=>String(label||'').replace(/餐后(?:两|2)小时血糖|餐后血糖/g,'餐后2小时血糖').replace(/糖化血红蛋白(?:\(HbA1c\)|（HbA1c）)?|HbA1c/gi,'糖化血红蛋白').replace(/体质指数/,'BMI').trim();
const priorities=[
 [/糖尿病|血糖/,['空腹血糖','餐后2小时血糖','糖化血红蛋白','BMI','腰围']],
 [/高血压|血压/,['收缩压','舒张压','心率','BMI','腰围']],
 [/血脂/,['总胆固醇','甘油三酯','低密度脂蛋白胆固醇','高密度脂蛋白胆固醇','BMI']],
 [/尿酸/,['血尿酸','尿尿酸','BMI','腰围','体重']],
 [/体重|肥胖/,['BMI','体重','腰围','体脂率','内脏脂肪等级']],
];
const adviceLabels=['生活干预','饮食养护','运动养护','睡眠与心理','复查随访','就医提示'];
const adviceWords=[/生活|作息|习惯/,/饮食|餐食|进餐|主食|蔬菜/,/运动|活动|步行/,/睡眠|情绪|心理|压力/,/复查|随访|复评/,/就医|医院|医生|不适/];

export function createPaperAssessment(patient,report){
 if(report.paperReport)return report.paperReport;
 const day=(report.generatedAt||report.submittedAt||report.date||'').slice(0,10);
 const baseline=report.baselineSnapshot;
 const baselineFields=baseline?.definition?.fields||[];
 const baselineAnswers=baseline?.answers||[];
 const numericFields=baselineFields.flatMap(field=>{
  const answer=baselineAnswers.find(row=>row.field_id===field.id);
  return field.type==='number'&&answer?.value!==''&&answer?.value!=null
   ?[{label:metricKey(field.label),value:answer.value,unit:field.unit||'',date:baseline.savedAt?.slice(0,10)||day}]:[];
 });
 const records=[...(patient.metrics||[]).filter(row=>day&&String(row.date||'').slice(0,10)<=day)
  .map(row=>({...row,label:metricKey(row.key||row.label)})),...numericFields];
 const measurements=new Map();
 for(const row of records.sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')))){
  if(row.value!==''&&row.value!=null)measurements.set(row.label,row);
 }
 for(const row of numericFields)measurements.set(row.label,row);
 for(const evidence of report.evidence||[]){
  const label=metricKey(evidence.label),match=String(evidence.value).match(/^(-?\d+(?:\.\d+)?)\s*(?:·\s*)?([^·]*)/);
  if(match)measurements.set(label,{label,value:Number(match[1]),unit:match[2].trim()});
 }
 const direction=patient.focus||report.direction||'健康管理';
 const preferred=priorities.find(([pattern])=>pattern.test(direction))?.[1]||[];
 const keys=[...preferred.filter(label=>measurements.has(label)),...measurements.keys()];
 const metrics=[...new Set(keys)].slice(0,5).map(label=>{
  const row=measurements.get(label);
  return {key:label,label,value:row.value,unit:row.unit,status:row.status||'待结合目标核对',interpretation:row.interpretation||'结合本人连续记录回顾变化'};
 });
 const content=String(report.content||'').replace(/[#*]/g,'').trim();
 const paragraphs=content.split(/\n+/).map(row=>row.trim()).filter(Boolean);
 const sections=Object.fromEntries(paragraphs.flatMap(row=>{
  const match=row.match(/^(.{2,16}?)[：:]\s*(.+)$/);
  return match?[[match[1].replace(/^[\d、.\s]+/,''),match[2]]]:[];
 }));
 const find=pattern=>paragraphs.find(row=>pattern.test(row))||missing;
 const section=(label,pattern)=>sections[label]||find(pattern);
 const score=report.score??report.healthScore?.value;
 const baselineValue=pattern=>{
  const field=baselineFields.find(field=>pattern.test(field.label));
  return field?baselineAnswers.find(row=>row.field_id===field.id)?.value:undefined;
 };
 return {
  id:report.id,customerId:patient.id,date:day,generatedAt:report.generatedAt||report.submittedAt||report.date,
  version:report.version||1,title:'健康管理评分报告',type:report.type||(report.assessmentType==='self'?'客户自评':'综合评估'),name:patient.name,sex:patient.sex||patient.gender,age:patient.age,direction,
  score:typeof score==='number'&&Number.isFinite(score)?score:null,
  grade:report.scoreGrade||report.healthScore?.grade||'见评分解读',
  scoreBasis:sections['评分解读']||String(report.healthScore?.source||paragraphs[0]||missing).split(/[；。]/)[0],
  health:[
   ['健康诉求',text(baselineValue(/最想解决|健康诉求/)||patient.goal||sections['健康诉求'])],
   ['既往异常／慢病情况',text(baselineValue(/既往史|明确诊断/)||patient.diseases||patient.focus)],
   ['用药／过敏史',[text(patient.longTermMedication),text(patient.allergies)].join('；')],
   ['家族史',text(patient.familyHistory)],
   ['生活方式',section('生活方式',/生活|饮食|活动|睡眠|作息/)],
  ],
  metrics,
  interpretations:[['总体健康水平',sections['总体健康水平']||paragraphs[0]||missing],['主要风险项',section('主要风险项',/风险|不足|不规律/)],['改善项',section('改善项',/改善|进步|已开始/)],['需关注项',section('需关注项',/关注|重点|建议/)]],
  risks:sections['健康风险提示']?[['需关注',sections['健康风险提示'],'结合原有健康管理安排回顾']]
   :paragraphs.filter(row=>/风险|注意|警惕|不适|需关注/.test(row)).map(row=>['需关注',row,'结合原有健康管理安排回顾']),
  conclusion:sections['评估结论']||content||missing,
  advice:adviceLabels.map((label,index)=>[label,section(label,adviceWords[index])]),
  actions:[['下一步优先行动',section('下一步优先行动',/优先|下一步|建议|重点/)],['需尽快处理',section('需尽快处理',/尽快|及时|就医/)],['需长期坚持',section('需长期坚持',/坚持|持续|长期|继续/)]],
 };
}

export function comparablePaperMetrics(a,b){
 return a.metrics.flatMap(first=>{
  const second=b.metrics.find(row=>row.key===first.key&&row.unit===first.unit);
  if(!second)return [];
  const x=Number(first.value),y=Number(second.value),numeric=Number.isFinite(x)&&Number.isFinite(y);
  const difference=numeric?Math.round((y-x)*1000)/1000:null;
  return [{label:first.label,a:text(first.value),b:text(second.value),unit:first.unit,
   change:difference===null?'仅展示原结果':difference===0?'持平':(difference>0?'↑ +':'↓ ')+difference}];
 }).slice(0,5);
}

export function comparisonRequest(){
 return '请读取本轮业务上下文 mine.report_comparison 中的报告a和报告b，对同一客户的两份非医疗健康管理评分报告进行对比，只依据提供的资料。'+
  '保持中文三大部分：健康资料、评估报告、养护方案。说明评分变化、共同核心指标变化、风险与改善、六类养护建议变化及优先行动。'+
  '指标最多5个，仅比对名称与单位相同的指标，缺失资料写未提供，不补造分数、数值或诊断，不开药调药。'+
  '正文简洁，每段不超过120字。直接输出完整比对内容。';
}
