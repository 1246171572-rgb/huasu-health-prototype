import {mobileShowcaseBaseline,mobileShowcaseHistory} from './patient-li-shufen-mock.mjs';
import {showcaseCoreReports} from './report-integration-data.mjs';

// Fictional, additive prototype data. Existing clients and configuration are never reset.
export const MOBILE_SHOWCASE_ID='mobile-diabetes-preview';
// User-approved wireframe values for Li Shufen only; not a score calculation or report history.
export const MOBILE_CARE_PROGRESS=Object.freeze({
 currentDay:12,duration:30,date:'2026-11-12',
 assessments:Object.freeze([{day:1,score:78},{day:7,score:82},{day:12,score:86}].map(Object.freeze)),
});
// 三端共用的演示当天。store.mjs 的 TODAY 直接取这个值，避免各端"今天"不同。
export const MOBILE_DATE='2026-10-22';
export const MOBILE_PRODUCTS=[
 {id:'mobile-oil',name:'控油计量壶',category:'商品',type:'实物商品',price:39,tag:'厨房好帮手',art:'oil',rights:'500mL玻璃壶 · 清晰刻度',description:'用可见的刻度记录烹饪用油，方便了解全家日常使用量。',specs:['500mL','食品接触用玻璃','1只装'],sold:236},
 {id:'mobile-grain',name:'全谷物早餐组合',category:'商品',type:'实物商品',price:69,tag:'日常膳食',art:'grain',rights:'燕麦、糙米、杂粮 · 3袋装',description:'日常主食的多样化选择。购买前请查看配料和过敏原信息。',specs:['净含量1.5kg','谷物组合','以包装配料为准'],sold:182},
 {id:'mobile-scale',name:'厨房电子秤',category:'商品',type:'实物商品',price:59,tag:'记录更轻松',art:'scale',rights:'食材称量 · 去皮归零',description:'称量日常食材，帮助理解份量；不提供健康检测或诊断。',specs:['称量上限5kg','1g分度值','附使用说明'],sold:128},
 {id:'mobile-band',name:'日常活动弹力带',category:'商品',type:'实物商品',price:29,tag:'按已有安排使用',art:'band',rights:'轻阻力款 · 1条装',description:'配合个人已有活动安排使用。具体活动与强度先与服务人员确认。',specs:['轻阻力','1条装','使用前检查完好'],sold:96},
 {id:'mobile-nutrition',name:'一对一饮食咨询',category:'服务',type:'非医疗服务',price:99,tag:'真人营养师',art:'nutrition',rights:'30分钟饮食沟通 · 1次',description:'和营养师回顾饮食习惯、食物偏好、过敏和已有饮食限制，讨论日常膳食安排。',specs:['30分钟/次','预约后提供','线上沟通'],sold:158},
 {id:'mobile-mood',name:'情绪与压力支持',category:'服务',type:'非医疗服务',price:129,tag:'真人心理咨询师',art:'mood',rights:'30分钟支持性访谈 · 1次',description:'围绕日常情绪、压力和社会支持开展非医疗沟通。',specs:['30分钟/次','预约后提供','独立私密沟通'],sold:67},
 {id:'mobile-package',name:'30天生活方式管理',category:'套餐',type:'非医疗服务',price:399,tag:'专属健管师',art:'package',rights:'4次随访 · 1次阶段回顾 · 日常记录支持',description:'围绕饮食、活动、睡眠和情绪进行日常健康管理；购买后由健康管理师联系并确认个人安排。',specs:['30天服务期','4次随访','1次阶段回顾'],sold:204},
 {id:'mobile-sleep',name:'睡眠作息支持',category:'套餐',type:'非医疗服务',price:199,tag:'养成作息习惯',art:'sleep',rights:'14天记录支持 · 2次作息回顾',description:'记录入睡、起床、夜醒和日间感受，与管理师回顾作息习惯和睡眠环境。',specs:['14天服务期','2次作息回顾','含日常睡眠记录'],sold:83}
].map(p=>({...p,patientPublished:true,showcase:true,provider:'华溯健康',limit:p.category==='商品'?'按商品说明使用':'服务前与专业人员确认具体安排',refund:'未使用服务可申请售后，具体以订单约定及适用规则为准',url:''}));
export const EXTERNAL_HOSPITAL_PACKAGES=[
 {id:'mobile-hospital-package',name:'院方医疗服务包',category:'套餐',rights:'服务内容与适用条件由院方确认',art:'package'}
].map(p=>({...p,type:'医疗服务',medicalGrade:true,requiresHospital:true,externalOnly:true,patientPublished:true,showcase:true,provider:'互联网医院（原型样例）',price:null,tag:'院方提供',description:'请前往互联网医院确认服务内容、价格和适用条件后下单购买。',url:''}));
function includeFollowupHistory(p){p.coreRecords??=[];for(const f of p.followups||[])if(f.id.startsWith('mobile-followup-')&&!p.coreRecords.some(r=>r.id===f.id))p.coreRecords.push({id:f.id,kind:'followup',date:f.date,source:f.source,values:structuredClone(f.fields),status:'已核对',author:f.author,cycleId:f.cycleId,createdAt:f.date+'T09:00:00Z'});}
function includeLeaderExamples(p){
 p.devices??=[];
 if(!p.deviceCardsVersion){
 for(const device of p.devices)if(['日常活动手环','智能手环'].includes(device.name))Object.assign(device,{id:'ring',deviceType:'ring',name:'智能戒指',number:'RING-0001',model:'R-01'});
 for(const device of [
  {id:'biochemical',name:'多功能生化检测仪',number:'BIO-0001',model:'BIO-01',boundAt:'2026-11-01'},
  {id:'scale',name:'体脂秤',number:'SCALE-0001',model:'S-01',boundAt:'2026-11-01'},
 ])if(!p.devices.some(row=>row.id===device.id||row.deviceType===device.id||row.name===device.name))p.devices.push({...device});
 p.deviceCardsVersion=1;
 }
 if(p.leaderExamplesVersion)return;
 const examples=[{id:'mobile-intake-tongue',name:'第三方舌象资料',intakeKind:'tongue',summary:'舌象图片已归档',mockText:'第三方舌象资料（虚构样例）\n采集日期：2026年10月1日\n保存内容：原始图片记录、采集日期与来源。'}, {id:'mobile-intake-constitution',name:'第三方体质检测资料',intakeKind:'constitution',summary:'平和质',mockText:'第三方体质资料（虚构样例）\n资料日期：2026年10月1日\n已有体质结果：平和质\n本人补充：作息偶有不规律，日间精力一般。'}];
 for(const r of examples)if(!p.reports.some(x=>x.id===r.id))p.reports.push({...r,type:'健康记录',date:'2026-09-21',source:'第三方资料 · 原型样例',status:'已核对',verifiedBy:p.manager,values:[]});
 p.deviceSamples??=[{deviceId:'wear1',date:`${MOBILE_DATE} 07:40`,source:'日常活动手环 · 原型样例',values:[{key:'昨日步数',value:5620,unit:'步'},{key:'昨晚睡眠',value:6.8,unit:'小时'}]}];
 p.leaderExamplesVersion=1;
}
function includeServiceEntitlements(p){
 if(p.showcaseScenario!=='type2-diabetes'||p.serviceEntitlementsVersion)return;
 const m=p.membership;
 m.previousPrototypeRights=structuredClone(m.rights||[]);
 m.rights=[
  {id:'vascular-care',name:'血管保养',total:10,used:2,medicalGrade:true,requiresHospital:true,provider:'互联网医院',source:'虚构原型样例'},
  {id:'happiness-cabin',name:'幸福舱',total:8,used:1,medicalGrade:false,provider:'健康管理机构',source:'虚构原型样例'},
  ...(m.rights||[]).filter(r=>!['随访','阶段评估','营养沟通'].includes(r.name))
 ];
 p.freeServices=[{name:'随访跟进',route:'followup'},{name:'日常记录',route:'daily-record'},{name:'阶段评估',route:'assessment'},{name:'健康教育',route:'education'}];
 for(const code of p.entitlementCodes||[])if(code.status==='待核销'){code.status='已失效';code.reason='免费服务不核销，原样例权益调整';}
 p.serviceEntitlementsVersion=1;
}
function includeMobileBaseline(p){
 if(p.id!==MOBILE_SHOWCASE_ID)return;
 p.browserIntake??={};
 p.browserIntake.profileReceipt??={status:'archived',registered:true,customerId:p.id,record_ref:'mobile-showcase-profile',source:'browser_prototype'};
 for(const [key,value] of Object.entries(mobileShowcaseHistory))p[key]??=value;
 if(!p.pcIndicatorTemplateIds?.length&&!p.archiveTemplateIds?.length){
  p.pcIndicatorTemplateIds=['ast_0f3c96fd5804','ast_0cd06a801400','sleep_standard'];
  p.pcIndicatorPrimaryTemplateId=p.pcIndicatorTemplateIds[0];
 }
 const intake=p.browserIntake.baseline??={revision:mobileShowcaseBaseline.receipt.revision};
 if(!intake.personalUpdated&&(intake.submitted?.receipt?.record_ref!==mobileShowcaseBaseline.receipt.record_ref||
    intake.submitted?.version!==mobileShowcaseBaseline.version||
    intake.submitted?.answers?.length!==mobileShowcaseBaseline.answers.length)){
  intake.submitted=structuredClone(mobileShowcaseBaseline);
 }
}
function includeMobileAssessments(p){
 p.clientSelfAssessment??={
  id:'mobile-showcase-self-assessment',patientId:p.id,assessmentType:'self',status:'已生成',version:1,
  baselineReceipt:mobileShowcaseBaseline.receipt.record_ref,
  date:MOBILE_CARE_PROGRESS.date,direction:'2型糖尿病、体重管理、睡眠管理',healthScore:{value:86,total:100},
  content:'本次评估汇总了已填写的基线档案和日常记录。已有资料覆盖血糖、体重、饮食和睡眠。\n\n管理重点：按个人方案继续记录饮食、活动和睡眠，随访时和健康管理师一起回顾执行情况。',
 };
 if(p.careProgressWireframeVersion!==1){
  if(p.clientSelfAssessment.id==='mobile-showcase-self-assessment'){
   p.clientSelfAssessment.date=MOBILE_CARE_PROGRESS.date;
   p.clientSelfAssessment.healthScore={value:MOBILE_CARE_PROGRESS.assessments.at(-1).score,total:100};
  }
  p.careProgressWireframeVersion=1;
 }
 const cycleId='C-MOBILE-DIABETES-20260918',start='2026-07-01',end='2026-09-18';
 p.history??=[];
 if(p.cycle?.id===cycleId||p.history.some(row=>row.cycle?.id===cycleId))return;
 const owner=p.manager||'陈晓敏';
 const exitAssessment={
  id:'mobile-showcase-period-end',patientId:p.id,cycleId,version:1,date:end,start,end,
  status:'已审核',confirmedBy:owner,confirmedAt:end+' 16:00',deliveryStatus:'已推送',
  direction:'2型糖尿病、体重管理、睡眠管理',
  content:'本周期已回顾三餐、日常活动及睡眠记录。本人已能按个人安排记录，并在随访时提出执行困难。\n\n后续按本人已确认的生活方式安排继续记录。',
 };
 p.history.push({cycle:{id:cycleId,start,end,state:'已出组',owner,exitAssessment}});
}
export function ensureMobileShowcase(db,makeBase){
 for(const product of [...MOBILE_PRODUCTS,...EXTERNAL_HOSPITAL_PACKAGES])if(!db.products.some(x=>x.id===product.id))db.products.push(structuredClone(product));
 const existing=db.patients.find(p=>p.id===MOBILE_SHOWCASE_ID);
 if(existing){if(existing.showcase){includeFollowupHistory(existing);includeLeaderExamples(existing);includeServiceEntitlements(existing);if(existing.showcaseScenario==='type2-diabetes'&&!existing.managementDirections?.length)existing.managementDirections=['高血糖','体重管理','睡眠管理'];includeMobileBaseline(existing);includeMobileAssessments(existing);}const a=db.accounts.find(a=>existing.showcase&&a.role==='健康管理师'&&a.name===existing.manager);if(a&&!a.scope.split(',').includes(existing.id))a.scope+=','+existing.id;return db;}
 const p=structuredClone(makeBase()),cid='C-MOBILE-DIABETES-20261001',source='虚构原型样例';
 Object.assign(p,{id:MOBILE_SHOWCASE_ID,name:'李淑芬',phone:'13800000008',height:160,age:67,logged:true,consent:true,infoVerified:true,sharing:false,focus:'2型糖尿病',managementDirections:['高血糖','体重管理','睡眠管理'],showcaseScenario:'type2-diabetes',showcaseSummary:'血糖记录 · 饮食 · 活动',manager:'陈晓敏',familyHistory:'母亲有2型糖尿病病史',allergies:'本人已提供：无已知食物过敏',family:{enabled:false,name:'李女士',scope:'仅查看报告'},history:[],services:[],chat:[],directionRecords:[],directionFollowups:[],directionAssessments:[],coreRecords:[],diary:[],serviceMessages:[],notifications:[],bookings:[],devices:[],orders:[],referencePersonal:{calibrations:[],periods:[]}});
 const metric=(key,value,unit,date,id)=>({id:'mobile-'+id,key,value,unit,date,source,verified:true,verifiedBy:p.manager,cycleId:cid});
 p.metrics=[];
 const days=[['2026-09-21',72.5,91,6],['2026-09-28',72.1,90,6.3],['2026-10-05',71.7,89,6.6],[MOBILE_DATE,71.4,88,6.8]];
 for(const [date,weight,waist,sleep]of days){p.metrics.push(metric('体重',weight,'kg',date,date+'weight'),metric('腰围',waist,'cm',date,date+'waist'),metric('睡眠时长',sleep,'小时',date,date+'sleep'),metric('BMI',Math.round(weight/2.56*10)/10,'kg/m²',date,date+'bmi'));}
 p.metrics.push(metric('身高',160,'cm','2026-09-21','height'));
 for(const [date,high,low] of [['2026-09-21',138,86],['2026-09-28',136,84],['2026-10-05',133,82],[MOBILE_DATE,132,81]])for(const [key,value] of [['收缩压',high],['舒张压',low]])p.metrics.push({...metric(key,value,'mmHg',date,date+key),measurementGroupId:'mobile-bp-'+date,measuredAt:date+'T07:30',period:'晨间',scene:'家庭静息',validForTrend:true});
 p.metrics.push(metric('心率或脉搏',72,'次/分',MOBILE_DATE,'pulse'));
 for(const [date,fasting,post] of [['2026-09-21',8.4,11.8],['2026-09-28',8.0,10.9],['2026-10-05',7.6,10.3],['2026-10-07',7.8,10.6],['2026-10-09',7.3,9.8],['2026-10-10',7.5,10.1],[MOBILE_DATE,7.2,9.5]]){
  p.metrics.push({...metric('空腹血糖',fasting,'mmol/L',date,date+'fasting'),measuredAt:date+'T07:00',period:'空腹',scene:'家庭自测'}, {...metric('餐后血糖',post,'mmol/L',date,date+'postmeal'),measuredAt:date+'T14:30',period:'餐后2小时',scene:'家庭自测'});
 }
 p.metrics.push({...metric('糖化血红蛋白',7.8,'%','2026-09-21','hba1c'),source:'已有检验报告 · 虚构原型样例'});
 p.baseline=p.metrics.filter(m=>m.date==='2026-09-21').map(m=>({...m}));
 p.cycle={...p.cycle,id:cid,state:'管理中',start:'2026-09-21',end:'2026-10-30',review:'2026-10-28',version:2,template:'2型糖尿病生活方式管理',goal:'按已有安排记录血糖，规律进餐，持续记录活动、睡眠与感受',frequency:'每周三随访一次，下次10月28日',owner:p.manager,scope:'饮食、活动、作息、心理支持、非医疗养生、已有用药提醒与健康教育',baseline:structuredClone(p.baseline),directions:['高血糖','体重管理','睡眠管理'],domains:['饮食记录','活动管理','睡眠记录','情绪记录','生活习惯','既有用药提醒'],directionPlans:{},directionGoals:{},directionBaseline:{},activityTarget:{min:null,max:null,source:'个人活动安排'},renewal:null};
 p.initialAssessments=[];
 p.assessment={outcome:'继续并调整',reason:'已记录空腹与餐后2小时血糖，10月15日分别为7.6和10.3 mmol/L；体重71.7kg，较起始减少0.8kg。晚餐主食份量记录不稳定，由营养师继续协助。',date:'2026-10-05',author:p.manager,exitEligible:false};
 p.tasks=[{id:'mobile-t1',name:'记录空腹与餐后2小时血糖',kind:'空腹血糖',time:'已记录7.2 / 9.5 mmol/L',status:'已完成',reason:'',cycleId:cid,date:MOBILE_DATE},{id:'mobile-t2',name:'记录午餐的蔬菜与主食',kind:'饮食记录',time:'12:30 · 拍照或简记份量',status:'待完成',reason:'',cycleId:cid,date:MOBILE_DATE},{id:'mobile-t3',name:'按已有安排完成日常活动',kind:'活动',time:'17:00 · 按个人感受反馈',status:'待完成',reason:'',cycleId:cid,date:MOBILE_DATE},{id:'mobile-t4',name:'记录昨晚睡眠和今天的感受',kind:'睡眠时长',time:'已记录6.8小时 · 白天精力一般',status:'已完成',reason:'',cycleId:cid,date:MOBILE_DATE}];
 p.reports=showcaseCoreReports(p.manager,MOBILE_DATE);
 p.followups=[{id:'mobile-followup-2',date:'2026-10-05',cycleId:cid,status:'已确认',author:p.manager,minutes:15,next:'2026-10-18',source,text:'本次空腹7.6、餐后2小时10.3 mmol/L；一周活动120分钟，平均睡眠6.6小时，情绪困扰1天。晚餐主食记录由营养师跟进。',fields:{completion:'部分完成',activityMinutes:120,sleepHours:6.6,emotionDays:1,fatigueDays:1}}, {id:'mobile-followup-1',date:'2026-09-28',cycleId:cid,status:'已确认',author:p.manager,minutes:15,next:'2026-10-05',source,text:'本次空腹8.0、餐后2小时10.9 mmol/L；平均睡眠6.3小时。按已有安排记录进餐、活动及用药提醒执行情况。',fields:{completion:'部分完成',activityMinutes:90,sleepHours:6.3,emotionDays:2,fatigueDays:2}}];
 for(const [date,activity,sleep,veg]of [['2026-10-09',20,6.5,300],['2026-10-10',25,7,350],[MOBILE_DATE,0,6.8,150]])p.coreRecords.unshift({id:'mobile-daily-'+date,kind:'daily',date,source,values:{activityMinutes:activity,sleepHours:sleep,vegetables:veg,fruit:150,water:1200,mood:'一般',energy:'一般'},status:date===MOBILE_DATE?'待人工核对':'已核对',author:p.name,cycleId:cid,createdAt:date+'T08:00:00Z'});
 p.reminders=[{id:'mobile-med',name:'已有用药安排',detail:'按本人已有处方安排执行，提醒不改变原安排',time:'08:00',frequency:'每天',enabled:true,done:true,source}];
 p.membership={status:'已开通',name:'30天生活方式管理',source,start:'2026-09-21',end:'2026-10-30',serviceId:'mobile-service-plan',rights:[{name:'随访',total:4,used:2},{name:'阶段评估',total:1,used:0},{name:'营养沟通',total:1,used:0}]};
 p.orders=[{id:'mobile-order-1',productId:'mobile-package',name:'30天生活方式管理',status:'服务中',date:'2026-09-21',price:399,quantity:1,paid:true,source}, {id:'mobile-order-2',productId:'mobile-oil',name:'控油计量壶',status:'运输中',date:'2026-10-09',price:39,quantity:1,paid:true,source,logistics:[['2026-10-10 15:20','已到达深圳分拨中心'],['2026-10-09 18:30','商家已发货']]}, {id:'mobile-order-3',productId:'mobile-nutrition',name:'一对一饮食咨询',status:'待预约',date:'2026-10-10',price:99,quantity:1,paid:true,source}];
 p.bookings=[{id:'mobile-booking',name:'一对一饮食咨询',date:'2026-10-10',appointment:'2026-10-13 10:00',location:'平台内视频沟通',status:'已预约',provider:'真人营养师 · 刘敏',source}];
 p.services=[{id:'mobile-service-plan',name:'30天生活方式管理',productId:'mobile-package',provider:'华溯健康',type:'非医疗服务',status:'已确认',source,date:'2026-09-21'}];
 p.devices=[{id:'wear1',name:'日常活动手环',connected:true,lastSync:`${MOBILE_DATE} 07:40`,source}];p.deviceConsent=true;
 p.experience={paused:false,learning:{record:{understood:true,date:'2026-10-08'},food:{understood:true,date:'2026-10-10'}}};
 p.serviceMessages=[{id:'mobile-message-1',author:p.name,text:'这周晚餐主食有时吃得多，想请营养师结合我的血糖记录帮我看看。',date:'2026-10-10 09:10',support:'营养师'}];
 p.chat=[{question:'今天需要做什么？',answer:'今天已记录空腹血糖7.2、午餐后2小时血糖9.5 mmol/L和昨晚睡眠。接下来可以补记午餐主食份量，按已有安排活动，有困难随时告诉我。',date:MOBILE_DATE,route:'today',label:'查看今天的安排'}];
 includeFollowupHistory(p);includeLeaderExamples(p);p.showcase=true;includeServiceEntitlements(p);includeMobileBaseline(p);includeMobileAssessments(p);db.patients.push(p);
 const manager=db.accounts.find(a=>a.role==='健康管理师'&&a.name===p.manager);
 if(manager&&!manager.scope.split(',').includes(p.id))manager.scope+=','+p.id;
 db.queue.push({id:'mobile-diabetes-team-reply',patientId:p.id,kind:'人工求助',title:'饮食沟通安排',owner:p.manager,status:'已反馈',due:'2026-10-10',created:'2026-10-10',feedback:'已为您安排10月23日10:00的营养沟通，届时在平台内继续，现有饮食记录会一并带入。',feedbackAt:'2026-10-10 09:20',cycleId:cid});
 db.mobileShowcaseVersion=2;return db;
}
