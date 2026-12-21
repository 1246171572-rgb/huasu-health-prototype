// Structured patient records stay separate from AI/group conversation text.
import {MOBILE_DATE} from './patient-showcase-data.mjs?v=20261028c';
export const CORE_TODAY=MOBILE_DATE;
export const CORE_DIRECTIONS=[
 {name:'通用健康管理',group:'日常健康',metrics:'体重、BMI、腰围、已有体检结果',focus:'饮食、活动、睡眠与情绪'},
 {name:'高血压',group:'五高管理',metrics:'血压、心率、体重',focus:'饮食、活动、作息与已有用药执行'},
 {name:'2型糖尿病',group:'五高管理',metrics:'空腹及餐后血糖、已有糖化报告',focus:'进餐、活动与已有安排执行'},
 {name:'血脂异常',group:'五高管理',metrics:'已有血脂四项、体重、腰围',focus:'膳食结构、活动与烟酒习惯'},
 {name:'高尿酸与痛风',group:'五高管理',metrics:'已有尿酸报告、身体感受',focus:'饮食、饮水与日常活动'},
 {name:'同型半胱氨酸升高',group:'五高管理',metrics:'已有相关报告、膳食记录',focus:'食物多样性与已有安排执行'},
 {name:'体重管理',group:'专项管理',metrics:'体重、BMI、腰围',focus:'饮食份量、身体活动与作息'},
 {name:'睡眠管理',group:'专项管理',metrics:'睡眠时长、夜醒、日间感受',focus:'作息、睡眠环境与情绪支持'},
 {name:'疼痛管理',group:'专项管理',metrics:'同部位疼痛自评、活动影响',focus:'日常姿势、睡眠与生活协助'},
 {name:'体质管理',group:'专项管理',metrics:'已有体质结果、日常感受',focus:'饮食、作息与非医疗养生'}
];
export const CONSTITUTIONS=['未提供','平和质','气虚质','阳虚质','阴虚质','痰湿质','湿热质','血瘀质','气郁质','特禀质'];
const validDate=(s,today)=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!Number.isNaN(Date.parse(s))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s&&s<=today;
const fields={
 baseline:{height:['身高',0,300],weight:['体重',0,700],waist:['腰围',0,400],sbp:['收缩压',0,350],dbp:['舒张压',0,250],pulse:['心率或脉搏',0,300]},
 daily:{weight:['体重',0,700],activityMinutes:['今日活动分钟数',0,1440],sleepHours:['昨晚睡眠时长',0,24],vegetables:['蔬菜量',0,5000],fruit:['水果量',0,5000],water:['饮水量',0,15000]},
 followup:{sleepHours:['平均睡眠时长',0,24],activityMinutes:['一周活动总分钟数',0,10080],emotionDays:['情绪困扰天数',0,7],fatigueDays:['疲劳影响天数',0,7]},
 constitution:{fatigueDays:['疲劳影响天数',0,7]}
};
const enums={mood:['比较轻松','一般','有些困扰','希望找人聊聊'],energy:['精力不错','一般','容易疲劳'],completion:['基本完成','部分完成','暂时做不到'],support:['暂不需要','健康管理师','营养师','心理咨询师']};
export function validateCoreRecord(kind,v,{today=CORE_TODAY}={}){
 if(!fields[kind])throw Error('未找到记录表');
 if(!validDate(v.date,today))throw Error('请填写有效且不晚于今天的记录日期');
 const values={};
 for(const [key,[label,min,max]] of Object.entries(fields[kind])){
  if(v[key]===undefined||v[key]===null||String(v[key]).trim()==='')continue;
  const value=Number(v[key]);
  if(!Number.isFinite(value)||value<min||value>max||(['height','weight','waist','sbp','dbp','pulse'].includes(key)&&value===0))throw Error('请核对'+label+'的数值与单位');
  if(['emotionDays','fatigueDays'].includes(key)&&!Number.isInteger(value))throw Error('天数请填写0至7的整数');
  values[key]=value;
 }
 if(kind==='baseline'){
  if(('sbp' in values)!==('dbp' in values))throw Error('血压请同时填写收缩压和舒张压');
  if(!['本人实际测量','设备读数手动记录','已有报告'].includes(v.source))throw Error('请选择本次测量来源');
  if(Object.keys(values).length===0)throw Error('请至少填写一项已有测量结果');
 }
 for(const [key,options] of Object.entries(enums))if(v[key]){
  if(!options.includes(v[key]))throw Error('请核对'+key+'的选项');
  if(kind==='daily'&&['mood','energy'].includes(key)||kind==='followup'&&['completion','support'].includes(key))values[key]=v[key];
 }
 if(kind==='followup'&&!values.completion)throw Error('请选择本周执行情况');
 if(kind==='constitution'){
  if(!CONSTITUTIONS.includes(v.constitutionResult||'未提供'))throw Error('请按已有资料填写体质结果');
  values.constitutionResult=v.constitutionResult||'未提供';
  if(values.constitutionResult!=='未提供'){
   if(!v.resultSource?.trim())throw Error('请填写已有体质结果的出处');
   values.resultSource=v.resultSource.trim().slice(0,200);
  }
 }
 if(!Object.keys(values).length)throw Error('请至少记录一项实际情况');
 if(v.note?.trim())values.note=v.note.trim().slice(0,500);
 return {kind,date:v.date,source:kind==='baseline'?v.source:'本人在系统填写',values};
}
export function latestCore(p,kind){return (p.coreRecords||[]).filter(r=>r.kind===kind).slice().sort((a,b)=>b.date.localeCompare(a.date)||String(b.createdAt).localeCompare(String(a.createdAt)))[0];}
export function latestPhysical(p,key){return (p.metrics||[]).filter(m=>m.key===key).slice().reverse().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).at(0);}
export function recordSummary(r){
 const labels={height:['身高','cm'],weight:['体重','kg'],waist:['腰围','cm'],sbp:['收缩压','mmHg'],dbp:['舒张压','mmHg'],pulse:['心率或脉搏','次/分'],activityMinutes:['活动',r.kind==='followup'?'分钟/周':'分钟/日'],sleepHours:['睡眠','小时/晚'],vegetables:['蔬菜','g/日'],fruit:['水果','g/日'],water:['饮水','mL/日'],emotionDays:['情绪困扰','天/周'],fatigueDays:['疲劳影响','天/周'],mood:['心情',''],energy:['精力',''],completion:['执行情况',''],support:['希望协助',''],constitutionResult:['已有体质结果',''],resultSource:['结果出处',''],note:['补充','']};
 return Object.entries(r.values).filter(([k])=>labels[k]).map(([k,v])=>`${labels[k][0]}：${v}${labels[k][1]}`).join('；');
}
export function applyCoreRecord(db,pid,kind,v,{today=CORE_TODAY,actor,createdAt=new Date().toISOString(),id=()=>`core-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}={}){
 const p=db.patients.find(p=>p.id===pid);if(!p)throw Error('未找到当前客户');
 if(actor!==p.name||!p.logged)throw Error('请由本人登录后填写');
 if(!v.confirmed)throw Error('请核对后确认保存本次记录');
 const checked=validateCoreRecord(kind,v,{today});
 const record={...checked,id:id(),createdAt,author:actor,cycleId:p.cycle.id,status:'待人工核对'};
 const metrics=[]; const values=record.values;
 const map={height:['身高','cm'],weight:['体重','kg'],waist:['腰围','cm'],sbp:['收缩压','mmHg'],dbp:['舒张压','mmHg'],pulse:['心率或脉搏','次/分'],sleepHours:['睡眠时长','小时']};
 for(const [key,[name,unit]]of Object.entries(map))if(values[key]!==undefined)metrics.push({id:id(),key:key==='sleepHours'&&kind==='followup'?'近7日平均睡眠':name,value:values[key],unit,date:record.date,source:record.source,verified:false,coreRecordId:record.id,cycleId:p.cycle.id,...(['sbp','dbp'].includes(key)?{measurementGroupId:record.id,measuredAt:record.date,scene:'',period:'',validForTrend:false,qualityReason:'尚未记录测量时间与场景'}:{})});
 const priorHeight=(p.metrics||[]).filter(m=>m.key==='身高'&&m.unit==='cm'&&m.date<=record.date).slice().reverse().sort((a,b)=>b.date.localeCompare(a.date))[0];
 const height=values.height??Number(priorHeight?.value||p.height);
 if(values.weight!==undefined&&height>0&&height<=300)metrics.push({id:id(),key:'BMI',value:Math.round(values.weight/((height/100)**2)*10)/10,unit:'kg/m²',date:record.date,source:'按身高体重计算',verified:false,coreRecordId:record.id});
 // A retry of the same confirmed payload is idempotent; corrections remain new records.
 const existing=(p.coreRecords||[]).find(r=>r.kind===kind&&r.date===record.date&&r.cycleId===record.cycleId&&r.source===record.source&&JSON.stringify(r.values)===JSON.stringify(record.values));
 if(existing)return existing;
 p.coreRecords??=[];p.coreRecords.unshift(record);p.metrics??=[];p.metrics.push(...metrics);
 if(kind==='daily'){
  p.diary??=[];p.diary.unshift({id:record.id,date:record.date,domain:'生活记录',text:recordSummary(record),fields:{...values},source:record.source,cycleId:p.cycle.id});
  // Only actual metric/task matches can finish current, active tasks.
  if(record.date===today&&p.cycle.state==='管理中'&&!p.experience?.paused)for(const t of p.tasks||[])if(t.status==='待完成'&&(!t.cycleId||t.cycleId===p.cycle.id)&&(!t.date||t.date===record.date)&&metrics.some(m=>m.key===t.kind))t.status='已完成';
 }
 if(kind==='followup'){
  p.followups??=[];p.followups.unshift({id:record.id,date:record.date,text:recordSummary(record),fields:{...values},source:record.source,author:actor,status:record.status,cycleId:p.cycle.id,minutes:0});
  db.queue??=[];
  if(!db.queue.some(q=>q.patientId===pid&&q.coreRecordId===record.id))db.queue.unshift({id:id(),patientId:pid,title:'本人已提交结构化随访记录',kind:'随访',status:'待接手',owner:p.manager,due:today,created:createdAt,cycleId:p.cycle.id,coreRecordId:record.id,feedback:'',minutes:0});
 }
 db.logs??=[];db.logs.unshift({id:id(),date:createdAt,actor,patientId:pid,action:'patient-core-'+kind,coreRecordId:record.id});
 return record;
}
export function wecomInvitation(p){const w=p.serviceChannels?.wecom;return w?.status==='已邀请'&&/^https:\/\/(work\.weixin\.qq\.com|u\.wechat\.com)\//.test(w.url||'')?w:null;}
