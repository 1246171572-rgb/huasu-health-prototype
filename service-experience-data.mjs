import {readCompletion,VOICE_DURATIONS} from './service-completion-data.mjs';
import {NV1_CASES,nv1Disease,nv1Family} from './nv1-prototype.mjs';
import {DIABETES_INDICATORS} from './patient-preview-indicators.mjs';

// Display records only. No report generation, scoring, scheduling or messaging service.
export const EXPERIENCE_KEY='huasuo-service-experience-20261103';
export const PATIENT_CASE_ID='nv1-glucose';
export const REPORT_TYPES=[['weekly','健康周报'],['monthly','月度回顾'],['quarterly','季度回顾']];
export const DELIVERY_REPORT_TYPES=[['robot','机器人检测报告'],['tongue','舌诊报告'],['uploaded','其他检测报告'],...REPORT_TYPES,...[30,60,90].map(day=>['stage-'+day,day+'天健康管理报告'])];
export function reportDeliveryRules(config={}){
 const timing={robot:'报告收录并核对后',tongue:'报告收录并核对后',uploaded:'客户上传并核对后',weekly:'每周一 09:00',monthly:'每月1日 09:00',quarterly:'每季度首月1日 09:00','stage-30':'入组满30天 09:00','stage-60':'入组满60天 09:00','stage-90':'入组满90天 09:00'};
 return DELIVERY_REPORT_TYPES.map(([id,name])=>{
  const original=['robot','tongue','uploaded'].includes(id);
  const row={id,name,deliveryTiming:timing[id],channel:'本人报告页',voiceTiers:original?[]:['A'],content:original?'原始报告、来源与记录日期':'执行记录、已有指标、健康管家点评、下一步约定',status:'启用'};
  if(id==='weekly'&&!Array.isArray(config.types)&&config.weeklyDay){row.deliveryTiming='每'+config.weeklyDay+' '+(config.time||'09:00');row.voiceTiers=config.voiceTiers||row.voiceTiers;row.content=(config.dimensions||[]).join('、')||row.content;}
  const saved=config.types?.find(r=>r.id===id);
  for(const key of ['deliveryTiming','channel','voiceTiers','content','status'])if(saved?.[key]!==undefined)row[key]=saved[key];
  return row;
 });
}
const clone=value=>JSON.parse(JSON.stringify(value));
const observations={bp:'三餐少盐记录持续进行，外出用餐时会主动记录调味情况。',lipid:'已记录三餐与日常活动，希望继续获得食物搭配方面的支持。',glucose:'三餐与已有血糖资料分开记录，遇到不清楚的内容会主动询问。',uric:'持续记录饮水与饮食情况，保留已有就医安排。',weight:'三餐记录较完整，工作忙时需要提醒记录加餐。',menopause:'已记录作息和日常感受，希望家人多了解自己的需要。',sleep:'睡前习惯和夜间感受已有连续记录，愿意继续保持规律作息。',migraine:'已整理作息、工作环境与本人感受，准备在下次沟通时一起回看。',pain:'已记录日常姿势、休息和生活协助需求，家人参与日常支持。',bone:'家人陪同日常出行，已整理居家活动空间。',digestive:'三餐时间与餐后感受记录较完整，希望继续规律用餐。',immune:'已记录生活环境和本人已知过敏资料，家人知晓生活约定。'};
const focusRows=c=>[
 {label:'饮食记录',value:'三餐与加餐',completed:6,total:7,note:'按本人已有饮食安排记录'},
 {label:'日常活动',value:'已有适宜活动',completed:4,total:5,note:'记录实际完成情况与本人感受'},
 {label:'睡眠作息',value:'入睡与起床记录',completed:6,total:7,note:'回看规律作息的执行情况'},
 {label:'情绪与支持',value:'困难与支持需要',completed:2,total:2,note:'与健康管理师交流本人需要'}
];
function reportsFor(c){
 const weekly=c.stageId==='m1'?[['w1',c.start,'2026-11-03','2026-11-03']]:[['w1','2026-10-26','2026-11-01','2026-11-02'],['w2','2026-10-19','2026-10-25','2026-10-26'],['w3','2026-10-12','2026-10-18','2026-10-19']];
 const periods=weekly.map(([key,start,end,date])=>({key,type:'weekly',start,end,date}));
 if(c.stageId!=='m1')periods.push({key:'month',type:'monthly',start:'2026-10-01',end:'2026-10-31',date:'2026-11-01'});
 if(c.id===PATIENT_CASE_ID)periods.push({key:'quarter',type:'quarterly',start:'2026-07-01',end:'2026-09-30',date:'2026-10-01'});
 if(c.stageId==='m3')periods.push({key:'quarter',type:'quarterly',start:c.start,end:'2026-11-03',date:'2026-11-03'});
 return periods.map((period,index)=>({id:c.id+'-'+period.key,caseId:c.id,patientId:c.patientId,type:period.type,title:REPORT_TYPES.find(t=>t[0]===period.type)[1],start:period.start,end:period.end,date:period.date,version:'1',status:'已确认',confirmedBy:c.owner,confirmedAt:period.date+' 09:00',visibility:'仅本人',summary:observations[c.diseaseId],highlights:['按个人安排持续记录','主动表达执行困难','与服务团队保持联系'],participation:c.stageId==='m1'?focusRows(c).map(x=>({...x,completed:1,total:2})):focusRows(c),indicators:c.diseaseId==='glucose'?DIABETES_INDICATORS.map(x=>({...x,records:x.records.filter(([date])=>date<=period.end)})).filter(x=>x.records.length):[],comment:'这段时间您认真记录，也把遇到的困难告诉了我们。'+observations[c.diseaseId]+'下一步继续按已确认的个人方案执行，有问题及时联系我们。',audio:'assets/service-completion/voices/'+c.id+'-weekly.wav',audioDuration:VOICE_DURATIONS[c.id+'-weekly']||'00:35',nextActions:['继续记录三餐、作息与本人感受','按已有适宜安排开展日常活动','下次沟通一起回顾遇到的困难'],nextContact:c.id===PATIENT_CASE_ID?'2026-11-04 15:00':c.nextDate+' '+c.nextTime,readAt:index===0?'':period.date+' 10:20',feedback:''}));
}
export const SERVICE_STORIES=NV1_CASES.map((c,i)=>({id:c.diseaseId,familyId:nv1Disease(c.diseaseId).familyId,family:nv1Family(nv1Disease(c.diseaseId).familyId).name,disease:nv1Disease(c.diseaseId).name,title:['把记录变成日常习惯','有人一起坚持，更容易'][i%2],name:c.name.slice(0,1)+(c.sex==='男'?'先生':'女士'),period:'日常健康管理',summary:observations[c.diseaseId],actions:['和健管师说清楚日常需要','选择适合本人的提醒时间','记录执行情况，定期一起回顾'],takeaway:'服务安排结合本人生活习惯调整。'}));
export function initialExperience(){return {version:1,reports:NV1_CASES.flatMap(reportsFor),feedback:[{id:'feedback-time',caseId:PATIENT_CASE_ID,type:'联系安排',title:'希望调整下次联系时间',text:'周三上午要外出，希望下午联系。',date:'2026-11-02 15:20',status:'已回复',reply:'已记录您的时间偏好，下次联系安排在周三15:00。',owner:'陈晓敏',updatedAt:'2026-11-02 16:10'},{id:'feedback-diet',caseId:PATIENT_CASE_ID,type:'执行困难',title:'外出吃饭如何记录',text:'这周有两次外出用餐，想了解怎样记录更方便。',date:'2026-11-03 09:10',status:'待跟进',reply:'',owner:'陈晓敏',updatedAt:'2026-11-03 09:10'}],
 events:[{id:'ev-weekly',date:'2026-11-02',time:'09:00',name:'查看本周健康周报',type:'报告',status:'已完成',owner:'陈晓敏',location:'线上',content:'回看本周记录，听取健康管理师的点评。',route:'weekly-report/'+PATIENT_CASE_ID+'-w1'}, {id:'ev-followup',date:'2026-11-04',time:'15:00',name:'本周随访沟通',type:'随访',status:'已约定',owner:'陈晓敏',location:'企业微信',content:'回顾饮食、日常活动和休息情况，交流执行困难。',route:'feedback-center'}, {id:'ev-nutrition',date:'2026-11-06',time:'10:00',name:'日常营养沟通',type:'到店服务',status:'已约定',owner:'林悦',location:'A门店 · 健康咨询室',content:'携带近期饮食记录，交流日常食物搭配与记录方式。',route:'appointment-detail/appt-next'},{id:'ev-review',date:'2026-11-09',time:'09:00',name:'下一份健康周报',type:'报告',status:'已安排',owner:'陈晓敏',location:'线上',content:'回顾新一周执行记录与本人反馈。',route:'health-reports'}],
 appointments:[{id:'appt-next',caseId:PATIENT_CASE_ID,service:'日常营养沟通',date:'2026-11-06',time:'10:00—10:30',place:'A门店 · 健康咨询室',owner:'林悦',status:'待到店',note:'携带近期饮食记录',arrivedAt:'',leftAt:''},{id:'appt-done',caseId:PATIENT_CASE_ID,service:'日常生活方式沟通',date:'2026-11-01',time:'09:30—10:00',place:'A门店 · 健康咨询室',owner:'陈晓敏',status:'已完成',note:'一起回顾近期饮食与作息记录',arrivedAt:'2026-11-01 09:25',leftAt:'2026-11-01 10:05'}],
 planHistory:[{id:'plan-initial',title:'首次生活方式安排',date:'2026-10-15',version:'1',status:'历史记录',content:['按已有饮食安排记录三餐。','记录已有适宜活动与睡眠作息。','每周与健康管理师回顾执行困难。']}],serviceRecords:[{id:'record-weekly',date:'2026-11-02',title:'周报回顾',owner:'陈晓敏',content:'本周记录整理与点评',route:'weekly-report/nv1-glucose-w1'},{id:'record-visit',date:'2026-11-01',title:'生活方式沟通',owner:'陈晓敏',content:'A门店 · 已完成',route:'appointment-detail/appt-done'},{id:'record-followup',date:'2026-10-28',title:'随访沟通',owner:'陈晓敏',content:'饮食记录与作息回顾',route:'followup'}],messages:[{id:'msg-weekly',category:'报告',title:'您的健康周报已送达',text:'10月26日至11月1日的记录已整理，陈晓敏已确认。',date:'2026-11-02 09:00',read:false,route:'weekly-report/'+PATIENT_CASE_ID+'-w1'},{id:'msg-plan',category:'服务',title:'下次随访时间已确认',text:'11月4日15:00，陈晓敏将通过企业微信与您联系。',date:'2026-11-02 16:10',read:false,route:'service-calendar'},{id:'msg-reply',category:'反馈',title:'健康管理师回复了您的反馈',text:'已回复您调整联系时间的需求。',date:'2026-11-02 16:10',read:true,route:'feedback-detail/feedback-time'},{id:'msg-appt',category:'预约',title:'日常营养沟通预约成功',text:'11月6日10:00，A门店 · 健康咨询室。',date:'2026-11-01 11:30',read:true,route:'appointment-detail/appt-next'},{id:'msg-learn',category:'学习',title:'本周健康小课堂',text:'三餐记录与规律作息，抽空看一看。',date:'2026-11-02 08:00',read:true,route:'learning-list'}],
 family:{recipient:'女儿',scope:['日常提醒'],enabled:false},familyActivities:[{id:'family-meal',name:'一起记录规律三餐',date:'2026-11-04',time:'晚餐后',content:'各自记录三餐，交流准备食物的小经验。',joined:true},{id:'family-walk',name:'一起关心日常活动',date:'2026-11-06',time:'17:00',content:'各自按已有适宜安排活动，相互提醒和鼓励。',joined:false}],learning:[{id:'learning-food',name:'三餐怎么记更方便',type:'图文',date:'2026-11-02',status:'已阅读',route:'learning-content/food',favorite:true},{id:'learning-sleep',name:'规律作息，从今晚开始',type:'图文',date:'2026-11-01',status:'已阅读',route:'learning-content/sleep',favorite:false}],points:[{id:'point1',date:'2026-11-02 09:10',name:'日常打卡',amount:5},{id:'point2',date:'2026-11-01 18:20',name:'健康学习',amount:5}],reportConfig:{types:reportDeliveryRules()}};}
export function readExperience(storage=globalThis.localStorage){
 const base=initialExperience();let result=base;
 try{const saved=JSON.parse(storage?.getItem(EXPERIENCE_KEY)||'null');if(saved?.version===1)result={...base,...saved};}catch{}
 const reports=Array.isArray(result.reports)?result.reports:base.reports;
 const savedIds=new Set(reports.map(row=>row.id));
 result.reports=[...reports,...base.reports.filter(row=>row.caseId===PATIENT_CASE_ID&&row.status==='已确认'&&!savedIds.has(row.id))];
 for(const row of result.learning||[])if(row.id==='learning-sleep'&&row.route==='learn')row.route='learning-content/sleep';
 result.reportConfig={types:reportDeliveryRules(result.reportConfig)};
 const voices=readCompletion(storage).voices;
 for(const r of result.reports){const voice=voices.find(v=>v.caseId===r.caseId&&v.kind==='weekly'&&v.status==='已交付');if(voice&&(r.id===r.caseId+'-w1'||r.audio==='assets/service-reports/weekly-comment.wav')){r.audio=voice.audio;r.audioDuration=voice.duration;}}
 return result;
}
export function saveExperience(value,storage=globalThis.localStorage){storage?.setItem(EXPERIENCE_KEY,JSON.stringify(value));return value;}
const submittedTime=()=>new Date().toLocaleString('sv-SE').slice(0,19);
export function readFilingQuestionnaire(patientId){
 return readExperience().filingQuestionnaires?.find(row=>row.patientId===patientId)?.snapshot||null;
}
export function saveFilingQuestionnaire(patientId,snapshot){
 const state=readExperience();
 state.filingQuestionnaires=[{patientId,snapshot},...(state.filingQuestionnaires||[]).filter(row=>row.patientId!==patientId)];
 saveExperience(state);
}
export const LIFE_APPOINTMENT='生活近况交流';
export function submitPatientAppointment(patientId,booking){
 const c=NV1_CASES.find(row=>row.patientId===patientId);
 if(!c||!booking.date||!booking.time||!booking.place)throw Error('请核对预约资料');
 const state=readExperience();
 const row={...booking,id:'appointment-'+crypto.randomUUID(),patientId,caseId:c.id,submittedAt:submittedTime(),status:'待到店',arrivedAt:'',leftAt:''};
 state.appointments.unshift(row);
 saveExperience(state);
 return row;
}
export function patientAppointmentMatches(row,patientId,caseId){
 return row.patientId?row.patientId===patientId:!!caseId&&row.caseId===caseId;
}
export function patientPlanIntents(patientId,state=readExperience()){
 return (state.planIntents||[]).filter(row=>row.patientId===patientId);
}
export function submitPatientPlanIntent(patientId,{support,note}){
 const state=readExperience(),row={id:'plan-intent-'+crypto.randomUUID(),patientId,support,note,submittedAt:submittedTime()};
 (state.planIntents??=[]).unshift(row);
 saveExperience(state);
 return row;
}
export function publishPatientPlanApproval(patientId,planName){
 const state=readExperience(),pending=patientPlanIntents(patientId,state).filter(row=>!row.approvedAt);
 if(!pending.length)return;
 const date=submittedTime();
 for(const row of pending)row.approvedAt=date;
 state.messages.unshift({id:'plan-approved:'+pending[0].id,patientId,category:'服务',title:'方案已审核',text:planName,date,read:false,route:''});
 saveExperience(state);
}
export function clientReports(state,caseId){return state.reports.filter(r=>r.caseId===caseId&&r.status==='已确认');}
export const EXPERIENCE_FIELDS={reports:{id:'报告编号',caseId:'客户编号',patientId:'本人账号',type:'报告类型',title:'报告名称',start:'起始日期',end:'结束日期',date:'报告日期',version:'版本',status:'确认状态',confirmedBy:'确认人',confirmedAt:'确认时间',visibility:'可见范围',summary:'回顾摘要',highlights:'本期回顾',participation:'各项参与记录',indicators:'既有指标引用',comment:'健管师点评',audio:'点评音频',audioDuration:'音频时长',nextActions:'下一步约定',nextContact:'下次联系时间',readAt:'阅读时间',feedback:'本人报告反馈'},feedback:{id:'反馈编号',caseId:'客户编号',type:'反馈类型',title:'反馈标题',text:'反馈内容',date:'提交时间',status:'跟进状态',reply:'回复内容',owner:'负责人',updatedAt:'回复时间'},events:{id:'安排编号',date:'安排日期',time:'安排时间',name:'安排名称',type:'安排类型',status:'安排状态',owner:'负责人员',location:'服务地点',content:'安排内容',route:'查看入口'},appointments:{id:'预约编号',caseId:'客户编号',service:'服务名称',date:'预约日期',time:'预约时段',place:'服务地点',owner:'服务人员',status:'预约状态',note:'预约说明',arrivedAt:'到店时间',leftAt:'离店时间'},messages:{id:'消息编号',category:'消息分类',title:'消息标题',text:'消息内容',date:'消息时间',read:'阅读状态',route:'关联页面'},family:{recipient:'接收对象',scope:'分享范围',enabled:'分享授权'},familyActivities:{id:'活动编号',name:'活动名称',date:'活动日期',time:'活动时间',content:'活动内容',joined:'本人参与状态'},learning:{id:'学习记录编号',name:'内容名称',type:'内容形式',date:'学习日期',status:'学习状态',route:'内容入口',favorite:'收藏状态'},points:{id:'积分记录编号',date:'记录时间',name:'记录事项',amount:'积分变化'},reportDeliveryRules:{id:'报告类型编号',name:'报告类型',deliveryTiming:'交付安排',channel:'交付渠道',voiceTiers:'语音点评档位',content:'报告内容',status:'启停状态'}};

Object.assign(EXPERIENCE_FIELDS,{reportParticipation:{label:'记录事项',value:'记录内容',completed:'完成次数',total:'计划次数',note:'记录说明'},reportIndicators:{id:'已有指标ID',fieldRefId:'已有字段ID',formId:'已有表单ID',label:'指标名称',unit:'原有单位',records:'原有日期与数值'},serviceStories:{id:'内容编号',familyId:'所属族群ID',family:'所属族群',disease:'管理病种',title:'故事标题',name:'显示称呼',period:'管理主题',summary:'日常记录',actions:'服务过程',takeaway:'服务说明'}});

Object.assign(EXPERIENCE_FIELDS,{planHistory:{id:'历史方案编号',title:'方案名称',date:'确认日期',version:'方案版本',status:'版本状态',content:'当时确认内容'},serviceRecords:{id:'服务记录编号',date:'服务日期',title:'服务名称',owner:'服务人员',content:'服务内容',route:'关联入口'}});
