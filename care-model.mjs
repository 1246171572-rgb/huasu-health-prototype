import {customConditions} from './configuration-model.mjs?v=20261028c';
import {MANAGEMENT_DIRECTIONS,LEGACY_DIRECTIONS,NUMERIC_FIELD_KEYS,DIRECTION_FIELDS,METRIC_UNITS,patientDirections,plaqueComparison,schemaFor,metricUnit,numericKeys} from './focus-model.mjs?v=20261028c';
const sources={
 chronic:{title:'卫健委：加强基层慢性病健康管理服务（2025）',url:'https://www.nhc.gov.cn/jws/c100073/202510/3974d142eb1c4dd385b6e880f8617dcc.shtml'},
 metabolic:{title:'卫健委：四类慢病营养和运动指导原则（2024）',url:'https://www.nhc.gov.cn/ylyjs/gzdt/202407/256b4eb8398440a8811344c7be50a333.shtml'},
 uric:{title:'卫健委：成人高尿酸血症与痛风食养指南（2024）',url:'https://www.nhc.gov.cn/sps/c100088/202402/9ba512ba8e314a47a181db11d2fa188d.shtml'},
 lipid:{title:'卫健委：成人高脂血症食养指南',url:'https://www.nhc.gov.cn/cms-search/downFiles/252e7bd69d064fc5a00f02fbc64b5e23.pdf'},
 weight:{title:'卫健委：肥胖症诊疗指南（2024）',url:'https://www.nhc.gov.cn/wjw/c100378/202410/bcf804e19e0c4246b5aea6cd338b55e1.shtml'},
 liver:{title:'北京卫健委转载清华长庚：脂肪性肝病体检关注项目',url:'https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jksh/202408/t20240820_3777463.html'},
 plaque:{title:'卫健委：脑卒中防治指导规范（2021）',url:'https://www.nhc.gov.cn/wjw/c100175/202108/df1789a9ba174678b1979bc14117b58f/files/1645425839055_46009.pdf'},
 elder:{title:'卫健委：医疗机构老年综合评估技术操作标准 WS/T 888—2026',url:'https://www.nhc.gov.cn/wjw/c100310/202603/33c0253d16864df88f36215f186ec13f/files/WST%20888%E2%80%942026-20260318100233155.pdf'}
};
const extra={
 '高同型半胱氨酸血症':{watch:['已有报告说明与个人安排'],questions:['同型半胱氨酸报告日期、数值、单位及来源是否清楚','已有饮食、活动与提醒安排执行得如何','本人反馈、执行困难及既有复查安排是否需要协助'],source:[]},
 '高尿酸':{watch:['关节不适或发作反馈'],questions:['近期关节不适或发作情况','饮食、饮酒和饮水安排的执行困难','已有复查及用药提醒是否按安排完成'],source:['uric','metabolic']},
 '高血脂':{watch:['报告原文结论'],questions:['最近血脂报告及来源是否齐全','饮食和活动安排是否可执行','既有用药提醒、复查安排及困难'],source:['lipid','metabolic']},
 '高血压':{watch:['测量条件及不适反馈'],questions:['血压测量时间、姿势、设备与记录是否一致','近期身体感受及已有用药提醒','生活方式安排与执行困难'],source:['chronic','metabolic']},
 '高血糖':{watch:['测量时点及不适反馈'],questions:['空腹、餐后测量时点和报告是否清楚','饮食、活动与已有用药提醒的执行情况','近期不适反馈及院方已有复查安排'],source:['chronic','metabolic']},
 '脂肪肝':{watch:['肝脏影像报告结论'],questions:['肝功能及肝脏影像报告是否齐全','体重变化、饮食、饮酒与活动反馈','院方既有复查安排和执行困难'],source:['liver','weight']},
 '颈动脉斑块':{watch:['斑块长度','斑块厚度','狭窄情况原文','超声原文结论'],questions:['超声侧别、血管部位、病灶与测量口径是否一致','院方已有复查安排及相关报告是否到位','身体新变化、既有提醒及是否希望联系院方'],source:['plaque']},
 '体重管理':{watch:['活动与饮食反馈'],questions:['体重、腰围及测量条件是否可对照','饮食与活动是否按个人上下限安排执行','身体感受、执行困难及下一阶段安排'],source:['weight']},
 '睡眠管理':{watch:['入睡用时','夜醒次数','醒后感受','日间影响'],questions:['作息、睡眠时长、入睡和夜醒变化','醒后及日间感受、影响活动的情况','作息安排执行困难及是否需要真人协助'],source:['elder']},
 '疼痛管理':{watch:['疼痛部位','持续情况','活动或睡眠影响'],questions:['相同部位、同一评分口径的疼痛及变化','活动和睡眠受到的影响','已有康复活动限制、执行反馈与真人协助需求'],source:['elder']}
};
export const CARE_CATALOG=MANAGEMENT_DIRECTIONS.map(d=>({...d,...extra[d.name],items:[...d.metrics,...extra[d.name].watch],sources:extra[d.name].source.map(k=>sources[k])}));
const LEGACY_CARE=LEGACY_DIRECTIONS.map(d=>({...d,...extra[d.name],items:[...d.metrics,...extra[d.name].watch],sources:extra[d.name].source.map(k=>sources[k])}));
export const careCatalog=ctx=>[...CARE_CATALOG,...LEGACY_CARE,...customConditions(ctx).map(d=>({...d,sources:[]}))];
export const careDefinition=(name,ctx)=>careCatalog(ctx).find(d=>d.name===name);
const extraKeys={'高同型半胱氨酸血症':{'已有报告说明与个人安排':'context'},'高尿酸':{'关节不适或发作反馈':'context'},'高血脂':{'报告原文结论':'context'},'高血压':{'测量条件及不适反馈':'context'},'高血糖':{'测量时点及不适反馈':'context'},'脂肪肝':{'肝脏影像报告结论':'conclusion'},'颈动脉斑块':{'斑块长度':'length','斑块厚度':'thickness','狭窄情况原文':'stenosis','超声原文结论':'conclusion'},'体重管理':{'活动与饮食反馈':'context'},'睡眠管理':{'入睡用时':'latency','夜醒次数':'awakenings','醒后感受':'feeling','日间影响':'impact'},'疼痛管理':{'疼痛部位':'part','持续情况':'duration','活动或睡眠影响':'impact'}};
export const fieldKey=(direction,item,ctx)=>numericKeys(direction,ctx)?.[item]||extraKeys[direction]?.[item]||schemaFor(direction,ctx).find(f=>f.label===item)?.key;
export function observations(p,direction,item){
 const rows=[];const append=(r,value,unit,status,kind)=>{if(value!==undefined&&value!==null&&value!==''&&value!=='未填写')rows.push({id:r.id,value,unit:unit||'',date:r.date||'',source:r.source||'来源待补充',status,kind,record:r});};
 if(careDefinition(direction,p)?.metrics.includes(item)){
  p.metrics.filter(m=>m.key===item).forEach(m=>append(m,m.value,m.unit,m.verified?'已核对':'待核对','指标'));
  p.reports.forEach(r=>r.values.filter(v=>v.key===item).forEach(v=>append(r,v.value,v.unit,r.status,'报告')));
 }
 const key=fieldKey(direction,item,p),schema=schemaFor(direction,p).find(f=>f.key===key);
 p.directionRecords.filter(r=>r.direction===direction).forEach(r=>append(r,r.fields[key],schema?.unit||metricUnit(item,p),r.status,'专项'));
 return rows.sort((a,b)=>(b.record.measuredAt||b.date).localeCompare(a.record.measuredAt||a.date));
}
export function baselineObservation(p,direction,item){
 const record=p.cycle.directionBaseline?.[direction],key=fieldKey(direction,item,p);
 const shared=p.cycle.baseline?.find(b=>b.key===item&&b.verified);
 if(shared&&direction!=='颈动脉斑块'&&direction!=='疼痛管理'&&(!record||shared.date>=record.date))return {...shared,status:'已核对',record:shared};
 if(record&&record.fields[key]!==undefined&&record.fields[key]!=='')return {value:record.fields[key],unit:schemaFor(direction,p).find(f=>f.key===key)?.unit||metricUnit(item,p)||'',date:record.date,source:record.source,status:record.status,record};
 const b=p.cycle.baseline?.find(b=>b.key===item);return b?{...b,status:b.verified?'已核对':'待核对',record:b}:null;
}
export function compareObservation(direction,item,baseline,latest){
 if(!baseline||!latest)return '等待基线或记录';
 if(latest.record?.validForTrend===false||['无效','已排除','invalid'].includes(latest.record?.qualityStatus))return '测量质量待复核，原值保留';
 if(baseline.status!=='已核对'||latest.status!=='已核对')return '待核对后对照';
 if(latest.date<baseline.date)return '早于本轮基线，不比较';
 if(direction==='颈动脉斑块')return plaqueComparison(latest.record,baseline.record);
 if(direction==='疼痛管理'&&item==='疼痛强度NRS'&&(!baseline.record?.fields?.part||baseline.record.fields.part!==latest.record?.fields?.part))return '疼痛部位或口径不明／不同，需人工对照';
 if(typeof baseline.value!=='number'||typeof latest.value!=='number')return '查看原文与本人反馈';
 if(!baseline.unit||baseline.unit!==latest.unit)return '单位或口径不同，不比较';
 const delta=Math.round((latest.value-baseline.value)*100)/100;
 return (delta===0?'记录值相同':`${delta>0?'增加':'减少'} ${Math.abs(delta)} ${latest.unit}`)+'；不自动判断达标';
}
export function careStatus(p,direction,today){
 const plan=p.cycle.directionPlans?.[direction];
 if(!plan)return '选择监测与随访安排';
 if(plan.nextReview&&plan.nextReview<=today)return '复评待跟进';
 const records=plan.items.map(item=>observations(p,direction,item)[0]);
 if(plan.nextFollowup<=today)return p.cycle.state==='已出组'?'复评待跟进':'随访待跟进';
 if(records.some(r=>r&&r.status!=='已核对'))return '资料待核对';
 if(records.some(r=>!r))return '监测资料待补充';
 return '按计划跟踪';
}
export const validCareDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;const date=new Date(s+'T00:00:00Z');return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===s;};
const validDate=validCareDate;
export function validateCarePlan(p,v,today){
 const d=careDefinition(v.direction,p);if(!d||!patientDirections(p).includes(d.name))throw Error('请先为客户选择此管理方向');
 if(!v.items?.length||v.items.some(n=>!d.items.includes(n)))throw Error('请选择该方向的监测项目');
 if(!v.recordFrequency?.trim()||!v.followupFrequency?.trim()||!v.goal?.trim()||!v.source?.trim())throw Error('请补齐频次、目标及安排依据');
 if(!validDate(v.nextFollowup)||v.nextFollowup<today)throw Error('下次随访日期不能早于今天');
 if(v.nextReview&&(!validDate(v.nextReview)||v.nextReview<today))throw Error('请核对复评日期');
 const values={direction:d.name,items:[...new Set(v.items)],recordFrequency:v.recordFrequency.trim(),followupFrequency:v.followupFrequency.trim(),nextFollowup:v.nextFollowup,nextReview:v.nextReview||'',goal:v.goal.trim(),source:v.source.trim(),questions:v.questions?.trim()||d.questions.join('\n'),trackingNotes:v.trackingNotes?.trim()||'',interventions:v.interventions?.trim()||'',assessmentCriteria:v.assessmentCriteria?.trim()||'',templateId:v['care-template']||v.templateId||''};
 const existing=p.cycle.directionPlans?.[d.name],schedule=v.monitoringSchedule??existing?.monitoringSchedule;
 if(schedule){
  const start=schedule.start||schedule.date,end=schedule.end;
  if(!validDate(start)||(end&&(!validDate(end)||end<start))||!Array.isArray(schedule.slots)||!schedule.slots.length||schedule.slots.some(s=>!['晨间','晚间'].includes(s)))throw Error('请核对监测日期和晨晚安排');
  values.monitoringSchedule={...structuredClone(schedule),start,slots:[...new Set(schedule.slots)],confirmed:schedule.confirmed===true&&(!existing||v.monitoringSchedule!==undefined||values.recordFrequency===existing.recordFrequency)};
 }
 return values;
}
export function validateCareFollowup(p,v,today){
 if(!patientDirections(p).includes(v.direction))throw Error('此方向已不在当前管理范围');
 const plan=p.cycle.directionPlans?.[v.direction];if(!plan)throw Error('请先配置该方向的监测随访安排');
 if(!validDate(v.date)||v.date>today||v.date<p.cycle.start)throw Error('请核对本轮随访日期');
 if(!v.monitoring?.trim()||!v.execution?.trim()||!v.conclusion?.trim()||!v.source?.trim()||!(Number(v.minutes)>0))throw Error('请填写监测核对、执行反馈、跟进安排、来源及耗时');
 if(!validDate(v.next)||v.next<=v.date||v.next<today)throw Error('下次随访须晚于本次，且不能早于今天');
 if(!['继续健康管理','调整健康管理安排','联系合作院方','阶段复评'].includes(v.disposition))throw Error('请选择跟进去向');
 return {needs:v.needs?.trim()||'',nextMethod:v.nextMethod?.trim()||'',agreed:!!v.agreed,direction:v.direction,date:v.date,monitoring:v.monitoring.trim(),execution:v.execution.trim(),concerns:v.concerns?.trim()||'',conclusion:v.conclusion.trim(),source:v.source.trim(),minutes:Number(v.minutes),next:v.next,disposition:v.disposition};
}
