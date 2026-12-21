// Complete, fictional presentation data for the existing Li Shufen prototype only.
export function showcasePaperReport(report){
 const score=Number.isFinite(report.score)?report.score:86;
 const valueFor=(key,unit,fallback)=>report.metrics?.find(row=>row.key===key&&row.unit===unit)?.value??fallback;
 const fasting=valueFor('空腹血糖','mmol/L',7.2),afterMeal=valueFor('餐后2小时血糖','mmol/L',9.5),hba=valueFor('糖化血红蛋白','%',7.8),bmi=valueFor('BMI','kg/m²',27.9),waist=valueFor('腰围','cm',88);
 const weight=(Number(bmi)*1.6*1.6).toFixed(1);
 const rows=[
  ['空腹血糖',fasting,'mmol/L','早餐前采集',`07:10空腹测量，读数${fasting} mmol/L；前一晚19:00用餐，晨起未进食。`],
  ['餐后2小时血糖',afterMeal,'mmol/L','餐后按时采集',`早餐07:30开始，09:30测量，读数${afterMeal} mmol/L；当餐主食约50克。`],
  ['糖化血红蛋白',hba,'%','本期检验已完成',`本次检验结果${hba}%，已与本期空腹及餐后血糖记录一并归档。`],
  ['BMI',bmi,'kg/m²',`体重${weight} kg`,`身高160.0 cm，晨起体重${weight} kg，BMI为${bmi} kg/m²。`],
  ['腰围',waist,'cm','晨间同部位测量',`晨起站立、自然呼气后测量，腰围${waist} cm；本次使用同一软尺。`],
 ];
 return {...report,name:'李淑芬',age:67,sex:'女',direction:'2型糖尿病',score,
  grade:score>=80?'良好':'需改善',scoreBasis:`本期综合评估${score}分。近7天完成健康记录6天，规律三餐5天，步行4天；结合本期5项检测记录形成养护回顾。`,
  health:[['健康诉求','改善饮食与活动习惯，了解近期血糖变化。'],['既往异常／慢病情况','已明确诊断2型糖尿病，持续接受健康管理。'],['用药／过敏史','按照既有处方用药；无已知食物或药物过敏史。'],['家族史','母亲有2型糖尿病史。'],['生活方式','早餐07:30、午餐12:00、晚餐19:00；近7天有2次晚餐推迟至20:00后。每周步行4天，每次25分钟；通常22:30入睡、06:30起床。']],
  metrics:rows.map(([key,value,unit,status,interpretation])=>({key,label:key,value,unit,status,interpretation})),
  interpretations:[['总体健康水平',`近7天健康记录完成6天，记录完成率86%；本期综合评分${score}分。`],['主要风险项','近7天有2次晚餐晚于20:00，外食2次；两次外食均未记录主食份量。'],['改善项','本周完成4次步行，每次约25分钟；6天按时记录晨间健康数据。'],['需关注项','周末有1次睡前加餐，2晚入睡晚于23:30；下周重点回顾这3次作息偏离。']],
  risks:[['重点关注','外食与晚餐时间不规律','提前安排晚餐，记录主食与加餐份量。'],['持续关注','每周活动天数不稳定','将可完成的步行安排写入每日计划。'],['日常关注','睡眠时间偶有推迟','固定休息时间，睡前减少屏幕使用。']],
  conclusion:`本期已完成5项核心指标记录。空腹血糖${fasting} mmol/L、餐后2小时血糖${afterMeal} mmol/L、糖化血红蛋白${hba}%；体重${weight} kg、腰围${waist} cm。近7天已记录6天，下一周重点解决晚餐推迟和外食份量漏记。`,
  advice:[['生活干预','三餐尽量定时，记录外食与加餐，提前准备次日安排。'],['饮食养护','三餐按个人既有餐单搭配；外食当天记录主食份量、加餐和用餐时间，饮料选择白水或无糖茶。'],['运动养护','沿用现有每周4次步行安排，每次约25分钟；每次结束后记录时长及疲劳感。'],['睡眠与心理','22:00开始睡前放松，22:30休息、06:30起床；每晚记录入睡时间和夜间醒来次数。'],['复查随访','每周与健管师回顾一次记录，复查沿用现有就医安排。'],['就医提示','按既有医嘱用药和复查；出现持续不适及时联系真人医生，紧急不适立即就医。']],
  actions:[['下一步优先行动','连续记录7天进餐、活动与血糖，找出最容易中断的环节。'],['需尽快处理','下次随访核对2次晚餐推迟及2次外食记录，提前确定外出当天的用餐安排。'],['需长期坚持','规律三餐、适量活动、稳定睡眠，持续保留健康记录。']],
 };
}

export function showcasePaperComparison(a,b){
 return `两次总体评分由${a.score}分变为${b.score}分。共同指标按两份报告的原有数值并排回顾。改善重点为记录连续性和餐后活动；下一阶段重点为规律进餐与外食份量。养护安排继续围绕饮食、活动、睡眠与随访展开，优先完成连续7天记录，并与健管师回顾执行困难。`;
}

// Fixed report editions for the existing Li Shufen presentation account.
export function showcaseHealthReportHistory(current){
 return [
  {id:'mobile-health-20261107',date:'2026-11-07',score:82,fasting:7.8,afterMeal:10.0,hba:8.0},
  {id:'mobile-health-20261101',date:'2026-11-01',score:78,fasting:8.4,afterMeal:10.5,hba:8.3},
  {id:'mobile-health-20261005',date:'2026-10-05',score:76,fasting:8.5,afterMeal:10.6,hba:8.3},
  {id:'mobile-health-20260810',date:'2026-08-10',score:74,fasting:8.6,afterMeal:10.7,hba:8.4},
  {id:'mobile-health-20260515',date:'2026-05-15',score:72,fasting:8.7,afterMeal:10.8,hba:8.4},
  {id:'mobile-health-20251215',date:'2025-12-15',score:70,fasting:8.8,afterMeal:10.9,hba:8.5},
  {id:'mobile-health-20250710',date:'2025-07-10',score:68,fasting:8.9,afterMeal:11.0,hba:8.5},
 ].map(({fasting,afterMeal,hba,...edition})=>showcasePaperReport({
  ...current,...edition,generatedAt:edition.date,type:'客户自评',
  metrics:[
   {key:'空腹血糖',value:fasting,unit:'mmol/L'},
   {key:'餐后2小时血糖',value:afterMeal,unit:'mmol/L'},
   {key:'糖化血红蛋白',value:hba,unit:'%'},
  ],
 }));
}
