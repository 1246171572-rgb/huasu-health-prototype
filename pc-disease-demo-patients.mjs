import baselineDefinition from './baseline-form-definition.mjs';
import {catalogue,getTemplates} from './archive-indicator-config-model.mjs';
import {appendClientIndicatorRecord,clientArchiveForms,pcIndicatorSnapshotForms} from './pc-indicator-fields.mjs';
import {expandExecutionPlan,normalizeExecutionPlan} from './pc-client-execution-plan-model.mjs';
import {readLibraryTemplateSchedule} from './pc-archive-schedules.mjs';
import {getTemplateLibraryForms} from './pc-form-library-model.mjs';
import {MOBILE_PRODUCTS} from './patient-showcase-data.mjs';

const manager='陈晓敏';
const filed='2026-10-21',start='2026-11-01',review='2026-11-16',duration=30;
const exitedOn='2026-11-23',periodReportDate='2026-11-26';
const servicePackage=MOBILE_PRODUCTS.find(item=>item.id==='mobile-package');
const records={
 bp:{name:'周惠芳',gender:'女',age:66,height:158,weight:60,variant:'低风险',classification:'1级',
  request:'希望把早晚家庭血压记录在一起，随访时方便核对。',concern:'偶尔漏记晚间测量',
  answers:{'家庭血压 高压':142,'家庭血压 低压':86,'心率':73,'腰围':82,'食盐':6,'活动':95},
  indicators:[['收缩压',142,'mmHg',138],['舒张压',86,'mmHg',84],['心率',73,'次/分',72]],source:'家庭血压记录'},
 dyslipidemia:{name:'沈国安',gender:'男',age:64,height:171,weight:73,variant:'低危',classification:'低危',
  request:'希望整理既有化验单，也能回顾一周外出就餐的情况。',concern:'外出就餐记录不连续',
  answers:{'总胆固醇':5.4,'甘油三酯':1.9,'LDL-C':3.3,'HDL-C':1.2,'ASCVD已确诊':'否'},
  indicators:[['总胆固醇（TC）',5.4,'mmol/L'],['甘油三酯（TG）',1.9,'mmol/L'],['低密度脂蛋白胆固醇（LDL-C）',3.3,'mmol/L'],['高密度脂蛋白胆固醇（HDL-C）',1.2,'mmol/L']],source:'既有血脂检验资料',tracking:'外出就餐记录'},
 hyperuricemia:{name:'方明远',gender:'男',age:57,height:174,weight:76,variant:'痛风间歇期',classification:'痛风间歇期',
  request:'希望整理以往尿酸报告，方便下次沟通时一起核对。',concern:'已有化验单分散保管',
  answers:{'非同日空腹血尿酸':'2026-10-14：472 μmol/L；2026-10-21：458 μmol/L','部位':'右足大脚趾关节','发作日期':'2026-10-05','症状':['红','痛'],'已有痛风诊断':'是','痛风石':'否'},
  indicators:[['血尿酸（SUA）',458,'μmol/L']],source:'既有血尿酸检验资料',tracking:'饮水与日常感受记录'},
 hcy:{name:'梁静仪',gender:'女',age:62,height:161,weight:59,variant:'轻度',classification:'轻度',
  request:'希望汇总以往化验日期，把整理好的资料带到下次随访。',concern:'旧结果尚未按日期归档',
  answers:{'成人 tHcy':17.6},indicators:[['总同型半胱氨酸（tHcy）',17.6,'μmol/L']],source:'既有同型半胱氨酸检验资料',tracking:'已有检验资料整理'},
 pain:{name:'邵丽霞',gender:'女',age:69,height:157,weight:61,
  request:'希望弄清哪些日常活动更容易影响膝部感受。',concern:'上下楼时右膝不适',
  answers:{'最想改善的部位':'右膝','近7日最痛':5,'最受影响的活动':'上下楼梯','疼痛':3,'间歇发作':2,'每次':12,'活动受影响':3,'睡眠受影响':1},
  indicators:[['疼痛程度',5,'分',4]],source:'本人活动与感受记录'},
 weight:{name:'许家宁',gender:'男',age:54,height:169,weight:81,variant:'常规管理',
  request:'希望把体重和腰围的变化记录下来，了解平时饮食和活动习惯。',concern:'工作日久坐较多',
  answers:{'腰围':95,'已有共病或生活限制':'工作日较少有连续活动时间'},
  indicators:[['体重',81,'kg',80.6],['腰围',95,'cm',94.5]],source:'本人身体测量记录'},
 sleep:{name:'罗雪琴',gender:'女',age:61,height:160,weight:57,
  request:'希望记录每天入睡、起床和夜醒次数，回顾工作日与周末的作息差异。',concern:'一周有三天白天容易困倦',
  answers:{'睡眠':6.2,'入睡':35,'夜醒':2,'日间困倦':3,'规律作息':4},
  indicators:[['夜间睡眠时长',6.2,'小时/晚',6.5],['入睡耗时',35,'分钟',30]],source:'本人睡眠日记'},
 constitution:{name:'顾春梅',gender:'女',age:59,height:162,weight:58,variant:'平和质',classification:'平和质',
  request:'希望汇总已有体质问卷结果，持续记录一周的精力和生活习惯。',concern:'忙碌时漏记当日情况',
  answers:{'评估报告ID':'TZ20261021001','评估时间':filed+'T09:00','报告审核人':manager,'审核时间':filed+'T10:00'},
  indicators:[['已有体质类别','平和质',''],['精力状态',5,'天/周',6]],source:'既有体质问卷记录',tracking:'日常精力记录'},
 general:{name:'陆志诚',gender:'男',age:52,height:172,weight:68,
  request:'希望把工作日晚睡的情况和次日感受记录下来。',concern:'工作日就寝时间不固定',
  answers:{'优先事项':'睡眠','约定量':30,'实际量':1,'腰围':84,'血压':'128/80'},
  indicators:[['夜间睡眠时长',6.1,'小时/晚',6.5],['腰围',84,'cm']],source:'本人日常健康记录',tracking:'就寝与日间感受记录'},
};

function frozenBaseline(directionId,info,bmi){
 const direction=baselineDefinition.directions.find(item=>item.id===directionId);
 const values={...info.answers,'诉求影响日常天数':3,'近期不适':info.concern,'身高':info.height,'体重':info.weight,'BMI':bmi};
 const fields=[...baselineDefinition.focus,...baselineDefinition.common,...direction.fields];
 const answers=Object.fromEntries(fields.filter(field=>Object.hasOwn(values,field.label)).map(field=>[field.id,values[field.label]]));
 return {
  definition:structuredClone({...baselineDefinition,directions:[direction]}),
  state:{selected:[directionId],request:info.request,answers,classification:info.classification?{[directionId]:info.classification}:{},exists:true,status:'submitted'},
 };
}

function addArchiveRecords(patient,directionId,info,bmi,storage){
 const values=new Map(info.indicators.map(([key,value])=>[key,value]));
 const profile={姓名:patient.name,性别:patient.gender,年龄:patient.age,本人电话:patient.phone,现住址:patient.address,建档日期:filed};
 const baseline={身高:info.height,体重:info.weight,BMI:bmi,本人最希望改善的内容:info.request,诉求影响日常天数:3,近期不适:'有'};
 // Sample classifications are recorded explicitly in the applicable plan fields.
 const arrangement={
  bp:{已有高血压外部风险等级:info.variant,已有高血压血压分级:info.classification},
  dyslipidemia:{已有ASCVD风险档位:info.classification},
  hyperuricemia:{高尿酸与痛风已有病程阶段:info.classification},
  hcy:{已有HCY升高程度:info.classification},
  weight:{体重管理类别:info.variant},
  general:{自我记录能力:'可自行记录'},
 }[directionId]||{};
 const sections={'01':profile,'02':baseline,'03':arrangement};
 for(const form of clientArchiveForms(patient,Object.keys(sections),undefined,storage)){
  const entries=sections[form.categoryId];
  const input=Object.fromEntries(form.fields.flatMap(field=>{
   const value=entries[field.label]??(form.categoryId!=='01'?values.get(field.label):undefined);
   if(value===undefined||field.type==='select'&&field.options?.length&&!field.options.includes(value))return [];
   const detail=field.label==='近期不适'&&field.supplements?.find(item=>item.label==='不适内容');
   return [[field.id,detail?{value,supplements:{[detail.id]:info.concern}}:{value}]];
  }));
  if(Object.keys(input).length)appendClientIndicatorRecord(patient,form,input,{date:filed,author:manager,id:patient.id+'-'+form.id,source:'健康管理记录'});
 }
}

function planTasks(template,kind,forms){
 return catalogue.categories.flatMap(category=>readLibraryTemplateSchedule(template,category.id,kind,forms).flatMap(row=>{
  const interval=Number(row.intervalDays),window=Math.min(duration,row.recordWindowDays||duration);
  if(!Number.isInteger(interval)||interval<1)return [];
  const task={category:category.id,type:category.name,title:row.label+(kind==='execution'?'记录':'随访'),content:row.content,requiredRecord:row.label,unit:row.unit,method:row.method,time:row.time};
  const id=category.id+':'+row.id;
  const recurring=window===duration&&({1:'daily',7:'weekly',30:'monthly'})[interval];
  if(recurring)return [{...task,id,day:1,frequency:recurring}];
  return Array.from({length:Math.floor((window-1)/interval)+1},(_,index)=>{
   const day=1+index*interval;
   return {...task,id:id+':'+day,day,frequency:'once'};
  });
 }));
}

export function createPcDiseaseDemoPatients(storage=globalThis.localStorage){
 const templates=getTemplates(storage);
 return catalogue.directions.filter(direction=>records[direction.id]).map((direction,index)=>{
  const info=records[direction.id],id='pc-demo-'+direction.id;
  const selected=templates.filter(template=>template.directionId===direction.id);
  const template=selected.find(item=>item.variant===info.variant)||selected[0];
  const cycleId='cycle-'+id,planId='client-plan-'+id,planName=info.name+direction.name+duration+'天管理方案';
  const bmi=Math.round(info.weight/(info.height/100)**2*10)/10;
  const baseline=info.indicators.map(([key,value,unit])=>({key,value,unit,date:filed,source:info.source,verified:true}));
  const recordFields=info.indicators.map(([label,value,unit,latest=value])=>({label,value:latest,unit}));
  const tracking=info.tracking||info.indicators.slice(0,2).map(([key])=>key).join('、');
  const closing={id:'followup-end',category:'10',type:'持续监测和本档随访',title:'本期回顾',content:'核对本人记录和后续意愿。',requiredRecord:tracking+'、后续约定',method:'电话随访',frequency:'end',day:duration,time:'15:00'};
  const forms=getTemplateLibraryForms(template);
  const demoExecutionPlan=normalizeExecutionPlan({customerId:id,cycleId,planId,version:1,duration,start,packageName:servicePackage.name,rights:servicePackage.rights,
   tasks:planTasks(template,'execution',forms),followupTasks:[...planTasks(template,'followup',forms),closing]});
  const {end}=demoExecutionPlan;
  const exited=direction.id==='hyperuricemia',reentered=direction.id==='weight';
  const reportDate=exited?exitedOn:periodReportDate;
  const enrollmentBaseline={id:id+'::'+cycleId,customerId:id,cycleId,enrolledAt:start+'T09:00',enrollmentNumber:reentered?2:1,
   confirmedBy:manager,planName,...frozenBaseline(direction.id,info,bmi)};
  const report={id:'report-'+id,patientId:id,cycleId,name:info.source,type:'健康记录',date:filed,source:info.source,status:'已核对',verifiedBy:manager,values:baseline,
   mockText:baseline.map(({key,value,unit})=>key+' '+value+(unit?' '+unit:'')).join('\n')};
  const assessment={patientId:id,cycleId,planId,planVersion:1,planName,version:'V1.0',direction:direction.name,status:'已审核',confirmedBy:manager,author:manager,
   deliveryStatus:'已推送',deliveryChannel:'患者端'};
  const exitAssessment={...assessment,id:'end-'+id,date:reportDate,plannedDate:end,confirmedAt:reportDate+'T16:00',start,end:reportDate,
   healthScore:{value:76+index,total:100},content:'已汇总本周期的'+tracking+'，核对本人记录、执行进展与随访反馈。'};
  const matchingExecution=expandExecutionPlan(demoExecutionPlan).filter(row=>recordFields.some(field=>field.label===row.requiredRecord));
  const execution=matchingExecution.find(row=>row.category==='10')||matchingExecution[0];
  const followup=expandExecutionPlan({...demoExecutionPlan,tasks:demoExecutionPlan.followupTasks}).find(row=>row.category==='10');
  const submittedFields=recordFields.filter(field=>field.label===execution?.requiredRecord);
  const patient={id,name:info.name,age:info.age,gender:info.gender,phone:'139000090'+String(index+1).padStart(2,'0'),address:'深圳市南山区',height:info.height,
   manager,infoVerified:true,focus:direction.name,managementDirections:[direction.name],stratum:'常规管理',logged:true,consent:true,chat:[],reminders:[],history:[],
   demoFiling:{basic:'已填写',baseline:'已提交',version:3},
   family:{enabled:false,readOnlyMvp:true},
   services:[{id:'service-'+id,customerId:id,productId:servicePackage.id,name:servicePackage.name,type:servicePackage.type,status:'已确认',provider:servicePackage.provider,date:start}],
   membership:{customerId:id,status:'已开通',name:servicePackage.name,source:'服务包',start,end,serviceId:'service-'+id,
    rights:[{name:'随访',total:4,used:1},{name:'阶段评估',total:1,used:1}]},
   orders:[{id:'order-'+id,customerId:id,productId:servicePackage.id,name:servicePackage.name,status:'服务中',date:start,price:servicePackage.price,quantity:1,paid:true,source:'患者端商城'}],
   bookings:[{id:'booking-'+id,customerId:id,name:'线下健康管理咨询',plannedStart:review+'T10:00',date:review,location:'华溯健康服务门店',staff:manager,status:'已完成',actualStart:review+'T10:00'}],
   pcIndicatorTemplateIds:[template.id],pcIndicatorPrimaryTemplateId:template.id,archiveVariants:info.variant?{[direction.id]:info.variant}:{},
   demoExecutionPlan,baseline,metrics:baseline.flatMap((row,i)=>typeof row.value==='number'?[{...row,id:id+'-baseline-'+i},
    ...(info.indicators[i][3]===undefined?[]:[{...row,id:id+'-current-'+i,value:recordFields[i].value,date:start}])]:[]),
   reports:[report],detections:baseline.map((row,i)=>({...row,id:'detection-'+id+'-'+i,name:row.key,sourceId:report.id,status:'已核对'})),
   cycle:{id:cycleId,planId,version:1,planVersion:1,versionStatus:'已确认',state:exited?'已出组':'管理中',template:planName,start,end,review,owner:manager,goal:info.request,
    frequency:'每周随访一次',directions:[direction.name],baseline,enrollmentBaseline,exitAssessment,
    ...(exited?{actualEnd:exitedOn,exitConfirmedBy:manager}:{})},
   ...(exited?{demoBaseline:enrollmentBaseline.state}:{}),
   staffPublications:[{id:'plan-publication-'+id,kind:'plan',status:'已确认',author:manager,date:start,version:1,patientId:id,cycleId,planId,content:info.request,
    planSnapshot:{title:planName,start,end,variant:template.variant}}],
   initialAssessments:[{...assessment,id:'initial-'+id,reportIds:[report.id],date:filed,confirmedAt:filed+'T15:00',submittedAt:filed+'T10:00',healthScore:{value:72+index,total:100},content:info.request+'已核对'+info.source+'，本期跟进'+tracking+'。'}],
   assessment:{...assessment,id:'stage-'+id,date:review,confirmedAt:review+'T16:00',start,end:review,healthScore:{value:74+index,total:100},content:'已回顾'+tracking+'与本人感受，下一次随访继续核对实际记录。'},
   clientSelfAssessment:{id:'self-'+id,patientId:id,version:1,date:filed,submittedAt:filed+'T11:00',generatedAt:filed+'T11:00',direction:direction.name,
    assessmentType:'self',status:'已生成',source:'基线资料综合分析',deliveryStatus:'已推送',deliveryChannel:'患者端',
    healthScore:{value:72+index,total:100},content:'结合'+info.source+'和本人记录，已整理'+tracking+'。'+info.request},
   tasks:[{id:'execution-'+id,patientId:id,cycleId,planId,planItemId:execution?.id,taskId:execution?.taskId,title:execution?.title||tracking,status:'已完成',
    date:start,occurredAt:start+'T07:30',submittedAt:start+'T07:30',behaviorCategory:'生活记录',recordFields:execution?submittedFields:recordFields,
    value:(execution?submittedFields:recordFields).map(({label,value,unit})=>[label,value,unit].filter(item=>item!=='').join(' ')).join('；')}],
   followups:[{id:'followup-'+id,patientId:id,cycleId,planId,nodeId:followup.id,date:followup.date,actualStart:followup.date+'T15:00',actualEnd:followup.date+'T15:08',minutes:8,method:'电话随访',
    result:'已联系',status:'已确认',author:manager,text:'已与本人核对'+tracking+'，约定下周继续整理。'}],
  };
  if(reentered){
   const previousCycleId=cycleId+'-first',previousPlanId=planId+'-first',previousStart='2026-09-20',previousEnd='2026-10-19';
   patient.history.push({cycle:{id:previousCycleId,planId:previousPlanId,state:'已出组',start:previousStart,end:previousEnd,owner:manager,
    template:planName,version:1,baseline:[],exitAssessment:{...exitAssessment,id:'end-'+id+'-first',cycleId:previousCycleId,planId:previousPlanId,
     date:previousEnd,plannedDate:previousEnd,confirmedAt:previousEnd+'T16:00',start:previousStart,end:previousEnd}}});
  }
  addArchiveRecords(patient,direction.id,info,bmi,storage);
  patient.staffPublications[0].planSnapshot.forms=pcIndicatorSnapshotForms(patient,['03'],storage);
  return patient;
 });
}
