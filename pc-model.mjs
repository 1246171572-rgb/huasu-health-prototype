import {CARE_CATALOG,validCareDate} from './care-model.mjs?v=20261028c';
import {DIRECTION_FIELDS,NUMERIC_FIELD_KEYS,METRIC_UNITS} from './focus-model.mjs?v=20261028c';
export const PC_MOCK_KEY='huasuo-health-pc-test-v1';
export const PC_FIXTURES={
 '高尿酸':{uric:480,context:'Mock：关节感受与日常习惯待本人反馈'},
 '高同型半胱氨酸血症':{hcy:18.2,context:'Mock：来自已有检验报告，个人安排待人工核对'},
 '高血脂':{tc:5.6,tg:1.8,ldl:3.2,hdl:1.1,context:'Mock：仅展示虚构血脂记录，不作诊断'},
 '高血压':{sbp:140,dbp:86,context:'Mock：坐位、同一演示设备；用于流程验证'},
 '高血糖':{fasting:7.2,postmeal:9.5,hba1c:7,context:'Mock：空腹及餐后2小时记录，均为虚构'},
 '脂肪肝':{weight:75,waist:98,alt:50,ast:42,method:'Mock超声',conclusion:'Mock影像原文示例，供报告核对流程测试'},
 '颈动脉斑块':{side:'左侧',vessel:'颈总动脉',lesion:'演示病灶A',method:'Mock同一超声测量口径',length:12,thickness:2,echo:'Mock回声描述原文',stenosis:'Mock狭窄情况原文，未提供具体百分比',conclusion:'Mock超声资料仅供原型联调，不作医学判断',review:'',reviewSource:''},
 '体重管理':{weight:75,height:168,bmi:26.6,waist:98,steps:5000,context:'Mock：活动上下限需按个人安排核对'},
 '睡眠管理':{hours:6,latency:40,awakenings:2,feeling:'一般',bedtime:'23:00',waketime:'06:30',impact:'Mock：记录日间感受及执行困难'},
 '疼痛管理':{part:'左膝（Mock）',intensity:4,feeling:'与平时差不多',duration:'Mock持续情况示例',impact:'Mock活动及睡眠影响反馈'}
};
export function emptyClient(db,v,actor,id,today,{managerName=actor,allowAdmin=false}={}){
 if(!v.name?.trim()||!/^1\d{10}$/.test(v.phone||'')||!v.source?.trim()||!v.authorized)throw Error('请填写姓名、电话、建档来源并确认已有本人资料授权记录');
 const age=Number(v.age);if(!Number.isInteger(age)||age<18||age>120)throw Error('请核对年龄');
 const account=db.accounts.find(a=>a.name===actor&&a.enabled&&(a.role==='健康管理师'||allowAdmin&&a.role==='管理员'));if(!account)throw Error('请登录可建档的工作人员账号');
 const assigned=String(managerName||'').trim(),manager=assigned?db.accounts.find(a=>a.name===assigned&&a.enabled&&a.role==='健康管理师'):null;
 if(assigned&&!manager)throw Error('请选择已启用的健康管家');
 if(db.patients.some(p=>p.phone===v.phone))throw Error('此联系电话已建档，请先查找现有客户');
 const p=structuredClone(db.patients[0]);
 Object.assign(p,{id,name:v.name.trim(),age,phone:v.phone,address:v.address?.trim()||'',manager:assigned,focus:'待确认方向',managementDirections:[],infoVerified:false,familyHistory:'未提供',allergies:'未提供',consent:false,logged:false,sharing:false,offlineConsent:{source:v.source.trim(),date:today,recordedBy:actor},mockCase:!!db.isPcMock,reports:[],baseline:[],metrics:[],tasks:[],followups:[],history:[],assessment:null,chat:[],services:[],directionRecords:[],directionBaseline:{},directionFollowups:[],directionAssessments:[],referrals:[],devices:[],diary:[],notifications:[],bookings:[],survey:null,reminders:[],referencePersonal:{calibrations:[],periods:[]},membership:{status:'未开通',name:'',source:'',start:'',end:'',rights:[]},stratum:'待人工核对',family:{enabled:false,name:'未绑定家属',scope:'仅查看报告',readOnlyMvp:true}});
 delete p.pcUric;delete p.pcFilingExtras;p.initialAssessments=[];p.requiresInitialAssessment=true;
 delete p.browserIntake;delete p.patientFiling;delete p.demoFiling;delete p.demoBaseline;delete p._guidedIntake;
 delete p.baseInfo;delete p.existingDiseases;delete p.surgeryHospitalHistory;delete p.longTermMedication;
 delete p.pcContactAttempts;delete p.pcFollowupExamples;
 delete p.pcFollowupSessions;delete p.pcContactSessions;
 p.cycle={id:'C-'+id,state:'待建档',start:today,end:'2026-11-09',review:'2026-10-26',version:0,template:'自定义本轮计划',goal:'待健管师制定',frequency:'待制定',owner:assigned,scope:'待确认',baseline:[],directions:[],directionGoals:{},directionPlans:{},directionBaseline:{},domains:[],activityTarget:{min:null,max:null,source:'未设定'},renewal:null};
 for(const owner of new Set([...(account.role==='健康管理师'?[account]:[]),...(manager?[manager]:[])]))owner.scope=[...new Set([...(owner.scope||'').split(',').filter(Boolean),id])].join(',');db.patients.push(p);return p;
}
export function reportValues(direction,fields){return Object.entries(NUMERIC_FIELD_KEYS[direction]||{}).filter(([name,key])=>fields[key]!==''&&fields[key]!==undefined).map(([key,f])=>({key,value:Number(fields[f]),unit:METRIC_UNITS[key]}));}
export function mockOriginal(direction,fields,date){return '原型联调虚构资料 · 不是真实医疗报告\n方向：'+direction+'\n资料日期：'+date+'\n'+DIRECTION_FIELDS[direction].filter(f=>fields[f.key]!==undefined&&fields[f.key]!=='').map(f=>f.label+'：'+fields[f.key]+(f.unit?' '+f.unit:'')).join('\n');}
export function buildPcMock(db,today){
 db.isPcMock=true;db.scenario='pc-test';db.queue=[];db.logs=[];const prototype=structuredClone(db.patients[0]);db.patients=[];
 for(const [i,d] of CARE_CATALOG.entries()){
  const p=structuredClone(prototype),pid=i===0?'p1':'pc-'+d.id,fields=structuredClone(PC_FIXTURES[d.name]);
  Object.assign(p,{id:pid,name:d.id==='hcy'?'郑文芳':(i+1)+'号示例客户（Mock）',phone:'139000000'+String(i+1).padStart(2,'0'),age:65+i,focus:d.name,managementDirections:[d.name],mockCase:true,address:'Mock示例地址',manager:'陈晓敏',infoVerified:true,logged:true,consent:true,sharing:false,offlineConsent:{source:'预置Mock授权示例，非真实授权',date:today},reports:[],baseline:[],metrics:[],tasks:[],followups:[],history:[],assessment:null,chat:[],services:[],reminders:[],directionRecords:[],directionBaseline:{},directionFollowups:[],directionAssessments:[],referrals:[],devices:[],diary:[],notifications:[],bookings:[],survey:null,referencePersonal:{calibrations:[],periods:[]},membership:{status:'未开通',name:'',source:'',start:'',end:'',rights:[]},family:{enabled:false,name:'Mock家属',scope:'仅查看报告',readOnlyMvp:true},stratum:'常规管理'});
  const record={id:'record-'+d.id,direction:d.name,fields,date:'2026-10-05',source:'预置Mock样本，非真实检测或访谈',author:'预置Mock样例',status:'已核对',verifiedBy:'预置Mock核对样例',cycleId:'C-PC-'+d.id};p.directionRecords=[record];
  p.reports=[{id:'report-'+d.id,name:d.name+'资料（Mock）',date:'2026-10-05',type:d.name==='颈动脉斑块'||d.name==='脂肪肝'?'影像资料':'监测资料',source:record.source,status:'已核对',values:reportValues(d.name,fields),mockText:mockOriginal(d.name,fields,'2026-10-05'),direction:d.name,directionFields:fields}];
  p.baseline=reportValues(d.name,fields).map(v=>({...v,date:'2026-10-05',source:record.source,verified:true}));
  p.cycle={id:'C-PC-'+d.id,state:'管理中',start:'2026-10-05',end:'2026-11-02',review:'2026-10-26',version:1,template:d.name,goal:'Mock：核对记录与执行反馈，观察本轮变化',frequency:'Mock：每周联系一次',owner:'陈晓敏',scope:'Mock健康记录、跟进与阶段评估',baseline:structuredClone(p.baseline),directions:[d.name],directionGoals:{[d.name]:'Mock：按个人已有安排跟进'},directionBaseline:{[d.name]:structuredClone(record)},directionPlans:{[d.name]:{direction:d.name,items:d.items,recordFrequency:'Mock：日常反馈按个人安排，报告按已有复查安排回收',followupFrequency:'Mock：每周联系一次',nextFollowup:today,nextReview:'2026-10-26',goal:'Mock：核对监测记录及执行困难',source:'预置Mock计划，仅展示业务流程',questions:d.questions.join('\n'),trackingNotes:'不设置统一临床阈值；个人安排另行确认',version:1,author:'预置Mock样例',updated:today,cycleId:'C-PC-'+d.id}},domains:['饮食记录','活动管理'],activityTarget:{min:null,max:null,source:'未设定'},renewal:null};
  db.patients.push(p);db.queue.push({id:'queue-'+d.id,patientId:pid,kind:'病种随访',direction:d.name,cycleId:p.cycle.id,title:d.name+'跟踪随访 · '+p.cycle.id,status:'待接手',owner:'陈晓敏',due:today,minutes:0,feedback:'',created:today});
 }
 db.accounts=db.accounts.filter(a=>a.role!=='合作院方医生');db.accounts.find(a=>a.role==='健康管理师').scope=db.patients.map(p=>p.id).join(',');
 db.templates.filter(t=>!t.demo).forEach(t=>{t.status='已审核';t.goal='Mock：供计划发布流程测试';});return db;
}
export function validatePcReport(p,v,today){
 if(!p.consent&&!p.offlineConsent?.source)throw Error('需先确认资料用途或记录已有本人资料授权来源');
 if(!v.name?.trim()||!v.source?.trim()||!v.original?.trim()||!validCareDate(v.date)||v.date>today)throw Error('请补齐报告名称、日期、来源及原文记录');
 if(!p.managementDirections.includes(v.direction))throw Error('请先选择客户管理方向');
 return {name:v.name.trim(),date:v.date,source:v.source.trim(),type:v.type||'已有报告',status:'待核对',mockText:v.original.trim(),values:v.values||[],direction:v.direction};
}

export function ensurePcScope(db,today){
 if(!db.isPcMock||db.pcScopeVersion===2)return db;
 if(!db.patients.some(p=>p.managementDirections?.includes('高同型半胱氨酸血症'))){
  const sample=buildPcMock(structuredClone(db),today),p=sample.patients.find(p=>p.id==='pc-hcy');
  if(p&&!db.patients.some(v=>v.id===p.id)){
   db.patients.push(p);db.queue.push(...sample.queue.filter(q=>q.patientId===p.id));
   const a=db.accounts.find(a=>a.name===p.manager);if(a)a.scope=[...new Set([...a.scope.split(','),p.id])].join(',');
  }
 }
 db.pcScopeVersion=2;return db;
}
