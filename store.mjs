import {overlayPcCoreView,stripPcLocalHealthView} from './pc-core-api.mjs';
import {captureEnrollmentBaseline} from './pc-client-baseline-model.mjs';
import {browserIntakeMode,localIntakePreview} from './intake-browser-mode.mjs';
import {ensurePcGuidanceTemplates} from './pc-guidance-bridge.mjs?v=20261028c';
import {ensurePcPrototypeCase} from './pc-prototype-case.mjs?v=20261028c';
import {initialAssessmentValues} from './management-journey.mjs?v=20261028c';
import {applyFollowupSession,applyFollowupContactSession} from './pc-followup-session.mjs?v=20261028c';
import {requireFollowupTask,contactValues,ensureFollowupMock} from './pc-followup-model.mjs?v=20261028c';
import {uricProfileValues,uricMeasurementValues,uricFollowupValues,ensurePcUricExamples} from './pc-uric-model.mjs?v=20261028c';
import {conditionValues,templateValues,templateCallable} from './configuration-model.mjs?v=20261028c';
import {upgradeMeeting,applyMeeting,afterMeetingAction,DOMAINS} from './meeting-model.mjs?v=20261028c';
import {MANAGEMENT_DIRECTIONS,directionCatalog,upgradeFocus,normalizeDirection,validateDirectionRecord} from './focus-model.mjs?v=20261028c';
import {validateCarePlan,validateCareFollowup,validCareDate,careDefinition as careDefinitionForTemplate} from './care-model.mjs?v=20261028c';
import {PC_MOCK_KEY,buildPcMock,ensurePcScope,emptyClient,validatePcReport} from './pc-model.mjs?v=20261028c';
import {ensureMobileShowcase,MOBILE_DATE,MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs?v=20261130-care-mock';
import {ensureMobileCareExamples} from './patient-vue-care-model.mjs?v=20261028c';
import {ensureMobileCommerceExamples} from './patient-vue-commerce-model.mjs?v=20261028c';
import {ensureStores} from './pc-store-model.mjs?v=20261028c';
import {createPcDiseaseDemoPatients} from './pc-disease-demo-patients.mjs';
export const PC_MOCK=!browserIntakeMode()&&typeof location!=='undefined'&&new URLSearchParams(location.search).get('mock')==='pc';
export const STORE_KEY=PC_MOCK?PC_MOCK_KEY:'huasuo-health-demo-v1';
// 演示当天只有一个来源：患者端展示数据的日期。三端共用，避免各端"今天"错位。
export const TODAY=MOBILE_DATE;
export const now=()=>new Date().toLocaleString('zh-CN',{hour12:false});
let seq=0;
const id=prefix=>`${prefix}-${Date.now()}-${++seq}`;
export function seed(scenario='active') {
  const metric=(key,value,unit)=>({key,value,unit,date:'2026-09-25',source:'手工记录',verified:true});
  const patient={id:'p1',name:'刘秀兰',age:67,phone:'13800000001',address:'深圳市南山区',focus:'体重管理',manager:'陈晓敏',infoVerified:true,
    familyHistory:'家族健康情况待补充',allergies:'本人尚未提供完整资料',family:{enabled:false,name:'李女士',scope:'报告与记录'},consent:false,logged:scenario!=='new',sharing:false,
    baseline:[metric('体重',72.5,'kg'),metric('睡眠时长',6,'小时')],
    metrics:[{id:'metric-1',key:'体重',value:72.5,unit:'kg',date:'2026-09-25',source:'手工记录'},{id:'metric-2',key:'体重',value:72.1,unit:'kg',date:'2026-10-02',source:'手工记录'},{id:'metric-3',key:'体重',value:71.8,unit:'kg',date:TODAY,source:'手工记录'}],
    reports:[{id:'r1',name:'健康检测报告（演示）',type:'检验报告',date:'2026-09-25',source:'示例报告，第1页',status:'已核对',values:[{key:'体重',value:72.5,unit:'kg'}],fileName:'demo-report.svg',sample:true}],
    cycle:{id:'C-20260925-01',state:scenario==='new'?'待建档':scenario==='exit'?'已出组':'管理中',start:'2026-09-25',end:'2026-10-23',version:1,template:'体重管理',goal:'规律记录体重，观察个人变化',frequency:'每周1次随访',review:'2026-10-23',owner:'陈晓敏',scope:'指标记录、每周随访、阶段复评',baseline:[metric('体重',72.5,'kg'),metric('睡眠时长',6,'小时')]},
    history:[],assessment:scenario==='exit'?{outcome:'建议出组',reason:'本阶段管理任务已完成，安排按约复评。',date:'2026-10-08',author:'陈晓敏',exitEligible:true}:null,
    tasks:[{id:'t1',name:'记录今天的体重',kind:'体重',time:'早晨',status:'待完成',reason:''},{id:'t2',name:'按个人安排进行轻量活动',kind:'活动',time:'下午',status:'待完成',reason:''},{id:'t3',name:'记录昨晚睡眠',kind:'睡眠时长',time:'今晚',status:'待完成',reason:''}],
    reminders:[{id:'med1',name:'既有用药安排 A',detail:'按本人已确认的既有用药安排执行',time:'08:00',frequency:'每天',enabled:false,done:false}],
    followups:[{id:'f1',date:'2026-10-02',text:'本周按计划记录。活动任务按个人感受执行。',author:'陈晓敏',minutes:8,next:TODAY,status:'已确认'}],
    chat:[],services:[],stratum:'常规管理',};
  const other=(key,name,age,focus,stratum)=>({...structuredClone(patient),id:key,name,age,focus,stratum,sharing:false,services:[],chat:[],reports:[{...structuredClone(patient.reports[0]),id:`r-${key}`,status:'待核对'}]});
  const patients=[patient,other('p2','王建国',71,'血压记录','待人工核对'),other('p3','张桂兰',65,'睡眠管理','常规管理'),other('p4','赵德明',73,'体重管理','需院方判断')];
  patients[3].sharing=true;
  const queue=[{id:'q1',patientId:'p1',title:'本周随访与执行核对',kind:'随访',status:'待接手',owner:'陈晓敏',due:TODAY,minutes:0,feedback:'',created:TODAY},
    {id:'q2',patientId:'p2',title:'检测报告待人工核对',kind:'资料核对',status:'待接手',owner:'陈晓敏',due:TODAY,minutes:0,feedback:'',created:TODAY},
    {id:'q3',patientId:'p4',title:'用户主动申请院方咨询',kind:'医生交接',status:'待接手',owner:'周医生',due:TODAY,minutes:0,feedback:'',created:TODAY,authorized:true,acknowledged:false,scope:'基本信息、本轮基线、报告、本轮方案与执行摘要',reason:'用户主动提出需向院方咨询，已确认资料授权。'}];
  if(scenario==='new'){patient.reports=[];patient.baseline=[];patient.metrics=[];patient.tasks=[];patient.followups=[];patient.cycle={...patient.cycle,id:'C-20261009-01',start:TODAY,end:'2026-11-06',review:'2026-11-06',version:0,baseline:[]};patients.slice(1).forEach(p=>{p.logged=true;p.cycle.state='管理中';});queue.splice(0,1);}
  if(scenario==='exit') patient.tasks.forEach(t=>t.status='已完成');
  return upgradeMeeting({version:1,scenario,patients,queue,logs:[],accounts:[{id:'a1',name:'陈晓敏',role:'健康管理师',enabled:true,scope:'p1,p2,p3,p4'},{id:'a2',name:'周医生',role:'合作院方医生',enabled:true,scope:'已授权交接客户'},{id:'a3',name:'林管理员',role:'管理员',enabled:true,scope:'系统配置'}],
    templates:[{id:'tpl1',name:'体重管理',goal:'规律记录体重，观察个人变化',frequency:'每周1次随访',period:28,metrics:'体重,睡眠时长',status:'已审核'},{id:'tpl2',name:'睡眠管理',goal:'记录个人睡眠与执行感受',frequency:'每周1次随访',period:28,metrics:'睡眠时长',status:'已审核'},{id:'tpl3',name:'血压记录',goal:'按已有方案记录指标，向管理师反馈',frequency:'每周1次随访',period:28,metrics:'收缩压,舒张压',status:'已审核'}],
    fields:[{name:'体重',unit:'kg'},{name:'睡眠时长',unit:'小时'},{name:'收缩压',unit:'mmHg'},{name:'舒张压',unit:'mmHg'},{name:'空腹血糖',unit:'mmol/L'}],
    knowledge:[{id:'k1',title:'记录和随访操作指引',source:'本Demo服务操作指引',scope:'日常健康记录',version:'1.0',status:'已审核',date:TODAY,text:'按照已确认计划记录指标；有困难可找健康管理师。'},{id:'k2',title:'报告核对规范',source:'本Demo资料核对指引',scope:'报告整理',version:'1.0',status:'已审核',date:TODAY,text:'核对原件、数值、单位与日期，不清楚的内容交给工作人员。'}],
    rules:{hours:'09:00–18:00',handoff:'用户主动求医或需要院方判断时，征得授权后交接；紧急求助不进入等待队列。',reviewer:'合作院方医生（演示）'},
    products:[{id:'s1',name:'日常记录支持服务',type:'非医疗服务',provider:'华溯健康（演示）',price:99,rights:'4次记录协助',reason:'帮助持续完成本轮指标记录',limit:'按需选择，不影响已有管理计划',refund:'取消和退款由服务提供方按订单规则处理',url:''},{id:'s2',name:'线下陪诊服务',type:'陪诊',provider:'华溯健康（演示）',price:199,rights:'1次线下陪诊',reason:'按需选择指定医院的陪同服务',limit:'按指定医院及时间确认可提供服务',refund:'需联系服务方确认取消与退款',url:''},{id:'s3',name:'院方咨询入口',type:'医疗服务',provider:'合作互联网医院（演示）',price:null,rights:'院方核验服务项目',reason:'需要由院方判断的咨询需求',limit:'诊疗、处方、收费由院方承接',refund:'按院方实际服务规则办理',url:''}]});
}
function requirePatient(db,pid){const p=db.patients.find(p=>p.id===pid);if(!p)throw Error('未找到客户');return p;}
function staffGuard(db,actor,role){const a=db.accounts.find(a=>a.name===actor&&a.enabled);if(!a||a.role!==role)throw Error('当前账号无此操作权限');return a;}
function managerGuard(db,actor,pid){const a=staffGuard(db,actor,'健康管理师');if(!a.scope.split(',').includes(pid))throw Error('不在授权客户范围');}
export function doctorCanView(db,pid,actor='周医生'){const account=db.accounts.find(a=>a.name===actor&&a.role==='合作院方医生'&&a.enabled);return !!account&&(account.scope==='已授权交接客户'||account.scope.split(',').includes(pid))&&requirePatient(db,pid).sharing&&db.queue.some(q=>q.patientId===pid&&q.kind==='医生交接'&&q.authorized&&q.owner===actor);}
function log(db,actor,pid,action){db.logs.unshift({id:id('log'),date:now(),actor,patientId:pid,action});}
function scheduleCare(db,p,direction,actor){
 const plan=p.cycle.directionPlans[direction];
 for(const [kind,label,date] of [['病种随访','跟踪随访',plan.nextFollowup],['病种复评','阶段复评',plan.nextReview]]){
  if(!date){db.queue.filter(q=>q.patientId===p.id&&q.cycleId===p.cycle.id&&q.direction===direction&&q.kind===kind&&q.status!=='已反馈').forEach(q=>{q.status='已反馈';q.feedback='人工取消此日期安排，保留历史';q.source=actor;});continue;}
  const q=addQueue(db,p.id,kind,`${direction}${label} · ${p.cycle.id}`,{direction,cycleId:p.cycle.id,due:date,owner:actor});q.due=date;q.owner=actor;
 }
}
export function addQueue(db,pid,kind,title,extras={}) {
  const existing=db.queue.find(q=>q.patientId===pid&&q.kind===kind&&q.title===title&&q.status!=='已反馈');
  if(existing){if(kind==='医生交接')Object.assign(existing,extras);return existing;}
  const q={id:id('q'),patientId:pid,kind,title,status:'待接手',owner:kind==='医生交接'?'周医生':'陈晓敏',due:TODAY,minutes:0,feedback:'',created:now(),...extras};db.queue.unshift(q);return q;
}
export function action(db,type,payload={},actor='李淑芬') {
  upgradeMeeting(db);
  const {pid='p1'}=payload,p=type==='pc-client-create'?null:requirePatient(db,pid),ctx={id,now,TODAY,addQueue};
  if(type==='pc-client-create'){const client=emptyClient(db,payload,actor,id('client'),TODAY);upgradeMeeting(db);log(db,actor,client.id,type);return db;}
  if(actor===p.family.name&&actor!==p.name){if(!p.family.enabled)throw Error('家属授权已撤销');if(p.family.scope==='仅查看报告')throw Error('当前家属授权仅限查看报告');if(['confirm-plan','confirm-exit','family','share','service-jump','accompany','login','logout','meeting-renewal','meeting-contact','meeting-booking','meeting-device-consent'].includes(type))throw Error('此操作需由用户本人确认');}
  if(actor===p.family.name&&actor!==p.name&&p.family.readOnlyMvp)throw Error('本期家属仅限查看，不能修改父母资料');
  const managerTypes=['initial-assessment','pc-uric-profile','pc-uric-measurements','pc-uric-followup','verify-report','save-profile','save-baseline','publish-plan','followup-staff','assess','handoff','ack-feedback','fulfillment','focus-directions','focus-record','focus-verify','focus-referral','care-plan','care-followup','care-assess','care-verify-metric','pc-report-add','pc-service-add','pc-mock-party'];
  if(managerTypes.includes(type))managerGuard(db,actor,pid);
  // Lifecycle decisions belong to the real manager; patient intent is recorded separately.
  if(['confirm-plan','confirm-exit'].includes(type)){
    managerGuard(db,actor,pid);
    if(!payload.customerConfirmed||!payload.contactSource?.trim())throw Error('请记录已与本人沟通确认的意愿和来源');
    if(type==='confirm-plan'&&(!payload.packageVerified||!payload.planConfirmed))throw Error('请核对对应套餐和已确认的个人方案');
  }
  if(type==='task'&&p.experience?.paused)throw Error('本轮任务已暂停，请先与真人管理师沟通');
  switch(type){
    case 'pc-followup-session':managerGuard(db,actor,pid);applyFollowupSession(db,payload,actor,TODAY,(kind,value)=>action(db,kind,value,actor));break;
    case 'pc-followup-contact-session':managerGuard(db,actor,pid);applyFollowupContactSession(db,payload,actor,TODAY,(kind,value)=>action(db,kind,value,actor));break;
    case 'pc-followup-start':{managerGuard(db,actor,pid);const q=requireFollowupTask(db,p,payload.qid);if(q.direction&&!p.cycle.directionPlans[q.direction])throw Error('请先配置本病种方案');q.status='处理中';q.owner=actor;q.startedAt=now();break;}
    case 'pc-followup-contact':{managerGuard(db,actor,pid);const v=contactValues(db,p,payload,TODAY),q=v.q;p.pcContactAttempts??=[];p.pcContactAttempts.unshift({id:id('contact'),queueId:q.id,direction:q.direction||'',cycleId:p.cycle.id,date:TODAY,author:actor,result:v.result,reason:v.reason,source:v.source,previousDue:q.due,next:v.next});q.originalDue??=q.due;q.due=v.next;q.status='待接手';if(q.direction&&p.cycle.directionPlans[q.direction])p.cycle.directionPlans[q.direction].nextFollowup=v.next;break;}
    case 'pc-uric-profile':{const values=uricProfileValues(p,payload,TODAY);p.pcUric??={};p.pcUric.profile={...values,author:actor};break;}
    case 'pc-uric-measurements':{const values=uricMeasurementValues(p,payload,TODAY);for(const v of values.values){const m={...v,id:id('uric-metric'),date:values.date,source:values.source,reportId:values.reportId,verified:true,verifiedBy:actor,verifiedAt:now(),author:actor,cycleId:p.cycle.id};p.metrics.push(m);if(payload.asBaseline){const b={...structuredClone(m),verified:true};p.cycle.baseline=p.cycle.baseline.filter(r=>r.key!==v.key);p.cycle.baseline.push(b);p.baseline=p.baseline.filter(r=>r.key!==v.key);p.baseline.push(structuredClone(b));}}break;}
    case 'pc-uric-followup':{const {core,detail}=uricFollowupValues(p,payload,TODAY);action(db,'care-followup',{...core,pid,queueId:payload.queueId},actor);p.directionFollowups[0].pcUric=detail;break;}
    case 'pc-report-add':{const values=validatePcReport(p,payload,TODAY);if(values.values.some(v=>!db.fields.some(f=>f.name===v.key&&f.unit===v.unit)||!Number.isFinite(Number(v.value))||Number(v.value)<0))throw Error('请核对报告指标及单位');p.reports.unshift({...values,id:id('report'),enteredBy:actor});addQueue(db,pid,'资料核对','报告待核对：'+values.name);break;}
    case 'pc-service-add':{const s=db.products.find(s=>s.id===payload.productId);if(!s||!payload.source?.trim())throw Error('请选择服务并填写实际来源');if(s.type==='医疗服务'&&!p.sharing)throw Error('院方衔接需先由本人确认共享范围');p.services.unshift({id:id('svc'),productId:s.id,name:s.name,provider:s.provider,type:s.type,status:'待确认',date:now(),source:payload.source.trim(),reason:payload.reason||'',hospital:payload.hospital||'',appointment:payload.appointment||''});break;}
    case 'pc-mock-party':{
      if(!db.isPcMock||!p.mockCase)throw Error('此操作仅限独立Mock联调场景');
      if(['入组','出组'].includes(payload.kind))throw Error('入组出组须由真人健康管理师记录沟通依据后确认');
      const allowed={'授权':'share','登录授权':'login'};if(!allowed[payload.kind])throw Error('未支持的Mock确认');
      if(payload.kind==='登录授权'){action(db,'login',{pid},p.name);action(db,'consent',{pid,value:true},p.name);}else action(db,allowed[payload.kind],{pid,value:true},p.name);
      p.simulationLog??=[];p.simulationLog.unshift({kind:payload.kind,date:now(),source:'PC联调模拟本人操作，非真实客户确认'});break;
    }
    case 'care-verify-metric':{
      const m=p.metrics.find(m=>m.id===payload.recordId);if(!m)throw Error('指标记录不属于当前客户');
      if(!m.source?.trim()||!m.unit||!/^\d{4}-\d{2}-\d{2}$/.test(m.date||''))throw Error('指标来源、单位或日期缺失，请先补充带来源的记录');
      m.verified=true;m.verifiedBy=actor;m.verifiedAt=now();
      if(payload.asBaseline){const b={...structuredClone(m),verified:true};p.baseline=p.baseline.filter(v=>v.key!==m.key);p.baseline.push(b);p.cycle.baseline=p.cycle.baseline.filter(v=>v.key!==m.key);p.cycle.baseline.push(structuredClone(b));}break;
    }
    case 'initial-assessment':{const a=initialAssessmentValues(p,payload,TODAY);p.initialAssessments??=[];p.initialAssessments.unshift({...a,id:id('initial-assessment'),author:actor});if(a.outcome==='需院方判断')addQueue(db,pid,'院方衔接','入组评估需核对本人院方需求',{owner:actor,reason:a.needs});break;}
    case 'care-plan':{
      if(p.cycle.state==='已出组')throw Error('旧周期已出组，请先复评并建立新周期');
      const values=validateCarePlan(p,payload,TODAY),old=p.cycle.directionPlans[values.direction];
      if(values.templateId){const t=db.templates.find(t=>t.id===values.templateId&&templateCallable(t)&&t.direction===values.direction);if(!t)throw Error('模板未审核、已撤回或病症不匹配');values.templateSnapshot={id:t.id,name:t.name,version:t.version,source:t.source,demo:!!t.demo,professionalReview:t.professionalReview||'',knowledge:(t.knowledgeIds||[]).flatMap(id=>{const k=db.knowledge.find(k=>k.id===id&&k.status==='已审核');return k?[{id:k.id,version:k.version,source:k.source}]:[]})};}
      p.cycle.directionPlans[values.direction]={...values,version:(old?.version||0)+1,author:actor,updated:now(),cycleId:p.cycle.id};
      p.cycle.directionGoals[values.direction]=values.goal;scheduleCare(db,p,values.direction,actor);break;
    }
    case 'care-followup':{
      if(!['管理中','待确认出组'].includes(p.cycle.state))throw Error('请先完成本人入组确认，已出组周期仅可复评');
      if(payload.queueId){const q=requireFollowupTask(db,p,payload.queueId);if(q.direction!==payload.direction)throw Error('任务与随访病种不一致');}
      const values=validateCareFollowup(p,payload,TODAY),record={...values,id:id('care-followup'),author:actor,status:'已确认',cycleId:p.cycle.id,queueId:payload.queueId||''};
      p.directionFollowups.unshift(record);p.followups.unshift({id:record.id,date:record.date,text:`${record.direction}：${record.conclusion}`,author:actor,status:'已确认',minutes:record.minutes,next:record.next,direction:record.direction,cycleId:p.cycle.id});
      db.queue.filter(q=>q.patientId===pid&&q.kind==='病种随访'&&q.direction===record.direction&&q.cycleId===p.cycle.id&&q.status!=='已反馈'&&(!payload.queueId||q.id===payload.queueId)).forEach(q=>{q.status='已反馈';q.recordId=record.id;q.completedDate=record.date;q.feedback=record.conclusion;q.minutes=record.minutes;q.source=actor;q.feedbackAt=now();});
      p.cycle.directionPlans[record.direction].nextFollowup=record.next;scheduleCare(db,p,record.direction,actor);
      if(record.disposition==='联系合作院方')addQueue(db,pid,'院方衔接',record.direction+'需核对本人院方需求',{reason:record.concerns||record.conclusion,owner:actor});break;
    }
    case 'care-assess':{
      if(!['管理中','待确认出组'].includes(p.cycle.state))throw Error('请先完成本人入组确认，已出组周期仅可整体复评');
      if(!p.managementDirections.includes(payload.direction)||!p.cycle.directionPlans[payload.direction])throw Error('请先配置当前管理方向的监测与随访');
      if(!payload.reason?.trim()||!payload.source?.trim())throw Error('请填写评估依据与来源');
      if(!['继续本方向管理','建议调整安排','建议整体出组评估','需院方判断'].includes(payload.outcome))throw Error('请选择有效的跟进意见');
      if(payload.review&&(!validCareDate(payload.review)||payload.review<TODAY))throw Error('请核对复评日期');
      p.directionAssessments.unshift({id:id('care-assess'),direction:payload.direction,outcome:payload.outcome,reason:payload.reason.trim(),source:payload.source.trim(),review:payload.review||'',date:TODAY,author:actor,cycleId:p.cycle.id});
      db.queue.filter(q=>q.patientId===pid&&q.kind==='病种复评'&&q.direction===payload.direction&&q.cycleId===p.cycle.id&&q.status!=='已反馈').forEach(q=>{q.status='已反馈';q.feedback=payload.reason;q.source=actor;q.feedbackAt=now();});
      p.cycle.directionPlans[payload.direction].nextReview=payload.review||'';scheduleCare(db,p,payload.direction,actor);
      if(payload.outcome==='需院方判断'){p.stratum='需院方判断';addQueue(db,pid,'院方衔接',payload.direction+'需核对本人院方需求',{reason:payload.reason,owner:actor});}break;
    }
    case 'focus-directions':{
      if(!payload.directions?.length||payload.directions.some(n=>!directionCatalog(db).some(d=>d.name===n&&(d.enabled!==false||p.managementDirections.includes(n)))))throw Error('请至少选择一个管理方向');
      p.managementDirections=[...new Set(payload.directions)];p.focus=p.managementDirections.join('、');
      db.queue.filter(q=>q.patientId===pid&&q.direction&&!p.managementDirections.includes(q.direction)&&q.status!=='已反馈').forEach(q=>{q.status='已反馈';q.feedback='本方向已移出当前管理范围，取消原随访安排；保留历史';q.source=actor;});break;
    }
    case 'focus-record':case 'focus-user-feedback':{
      if(type==='focus-user-feedback'&&(!p.logged||actor!==p.name||!['睡眠管理','疼痛管理'].includes(payload.direction)))throw Error('请由本人登录后保存睡眠或疼痛反馈');
      const fields=validateDirectionRecord(p,payload);
      const record={id:id('direction'),direction:payload.direction,date:payload.date,source:payload.source,reportId:payload.reportId||'',fields,author:actor,status:'待核对',cycleId:p.cycle.id};
      p.directionRecords.unshift(record);
      if(type==='focus-user-feedback'){
        p.tasks.filter(t=>t.status==='待完成'&&t.kind===(payload.direction==='睡眠管理'?'睡眠时长':'疼痛反馈')).forEach(t=>t.status='已完成');
        addQueue(db,pid,'日常反馈',payload.direction+'本人反馈待核对');
      }break;
    }
    case 'focus-verify':{
      const r=p.directionRecords.find(r=>r.id===payload.recordId);if(!r)throw Error('未找到分项记录');
      r.status='已核对';r.verifiedBy=actor;r.verifiedAt=now();
      if(payload.asBaseline){p.directionBaseline[r.direction]=structuredClone(r);p.cycle.directionBaseline[r.direction]=structuredClone(r);}
      if(!p.baseline.length&&['待建档','待制定方案'].includes(p.cycle.state))p.cycle.state='待制定方案';
      db.queue.filter(q=>q.patientId===pid&&q.kind==='日常反馈'&&q.title===r.direction+'本人反馈待核对').forEach(q=>{q.status='已反馈';q.feedback='已核对本人反馈';q.source=actor;});break;
    }
    case 'focus-referral':{
      if(!p.sharing)throw Error('需用户本人先确认院方资料共享');
      if(!payload.institution?.trim()||!payload.reason?.trim()||!payload.source?.trim())throw Error('请补齐机构、需求和进度来源');
      const r=p.referrals.find(r=>r.id===payload.id),values={institution:payload.institution.trim(),reason:payload.reason.trim(),status:payload.status||'待用户进入院方',source:payload.source.trim(),result:payload.result||'',reportId:payload.reportId||'',date:now(),author:actor};
      if(!['待用户进入院方','已转介','用户反馈已就诊','已收到院方结果'].includes(values.status))throw Error('请选择有效转介进度');
      if(values.reportId&&!p.reports.some(r=>r.id===values.reportId))throw Error('请核对结果报告');
      if(r)Object.assign(r,values);else p.referrals.unshift({id:id('referral'),...values});break;
    }
    case 'consent':p.consent=!!payload.value;break;
    case 'logout':p.logged=false;break;
    case 'login':p.logged=true;p.phone=payload.phone||p.phone;break;
    case 'save-report':{
      if(!p.consent||!p.logged)throw Error('请先同意资料用途并模拟登录保存');
      const report={id:id('r'),status:'待核对',date:TODAY,source:'用户上传',...payload.report};p.reports.unshift(report);addQueue(db,pid,'资料核对',`报告待核对：${report.name}`);break;
    }
    case 'verify-report':{
      const r=p.reports.find(r=>r.id===payload.reportId);if(!r)throw Error('未找到报告');
      if(payload.values?.some(v=>v.value===''||!Number.isFinite(Number(v.value))))throw Error('请核对有效的数值');
      r.values=payload.values||r.values;r.status='已核对';r.verifiedBy=actor;r.verifiedAt=now();
      if(p.cycle.state==='待建档')p.cycle.state='待制定方案';
      db.queue.filter(q=>q.patientId===pid&&q.kind==='资料核对'&&q.title.includes(r.name)).forEach(q=>{q.status='已反馈';q.feedback='已对照原件核对';});break;
    }
    case 'save-profile':if(payload.age!==undefined&&(!Number.isInteger(Number(payload.age))||Number(payload.age)<18||Number(payload.age)>120))throw Error('请核对年龄');if(payload.age!==undefined)p.age=Number(payload.age);p.name=payload.name||p.name;p.phone=payload.phone||p.phone;p.address=payload.address??p.address;p.familyHistory=payload.familyHistory??p.familyHistory;p.allergies=payload.allergies??p.allergies;p.stratum=payload.stratum||p.stratum;p.infoVerified=true;break;
    case 'save-baseline':if(!payload.values?.length||payload.values.some(b=>b.value===''||!Number.isFinite(Number(b.value))||Number(b.value)<0||!db.fields.some(f=>f.name===b.key&&f.unit===b.unit)||!b.source?.trim()||!validCareDate(b.date||TODAY)||(b.date||TODAY)>TODAY))throw Error('请补齐基线数值、单位和来源');p.baseline=payload.values.map(b=>({...b,verified:true,date:b.date||TODAY}));p.cycle.baseline=structuredClone(p.baseline);break;
    case 'save-basic':p.phone=payload.phone||p.phone;p.address=payload.address??p.address;p.familyHistory=payload.familyHistory??p.familyHistory;p.allergies=payload.allergies??p.allergies;break;
    case 'record-metric':{
      if(!p.logged)throw Error('请先模拟登录保存');
      const v=Number(payload.value);if(!Number.isFinite(v)||(payload.key==='步数'?v<0||!Number.isInteger(v):(payload.key==='疼痛强度NRS'?v<0||v>10:v<=0)))throw Error(payload.key==='步数'?'请输入大于或等于零的有效整数步数':payload.key==='疼痛强度NRS'?'请输入0至10的本人疼痛反馈分数':'请输入大于零的有效数值');
      p.metrics.push({id:id('metric'),key:payload.key,value:v,unit:payload.unit,date:payload.date||TODAY,source:payload.source||'手工记录'});
      if(p.cycle.state==='管理中'&&!p.experience?.paused)p.tasks.filter(t=>t.kind===payload.key&&t.status==='待完成').forEach(t=>t.status='已完成');break;
    }
    case 'task':{
      if(p.cycle.state!=='管理中')throw Error('当前未处于管理周期');
      const t=p.tasks.find(t=>t.id===payload.taskId);if(!t)throw Error('未找到任务');
      if(payload.status==='做不到'&&!payload.reason?.trim())throw Error('请填写原因，便于管理师跟进');
      t.status=payload.status;t.reason=payload.reason||'';
      if(t.status==='做不到')addQueue(db,pid,'执行困难',`任务需要帮助：${t.name}`,{reason:t.reason});break;
    }
    case 'reminder':{
      const r=p.reminders.find(r=>r.id===payload.reminderId);if(!r)throw Error('未找到提醒');
      if(payload.done!==undefined)r.done=payload.done;if(payload.enabled!==undefined)r.enabled=payload.enabled;
      if(payload.time){if(payload.time.split(/[,，、]/).map(x=>x.trim()).some(x=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(x)))throw Error('请核对提醒时间');r.time=payload.time;}if(payload.frequency)r.frequency=payload.frequency;break;
    }
    case 'publish-plan':{
      if(!p.infoVerified)throw Error('请先核对客户基本资料');
      const initial=p.initialAssessments?.find(a=>a.cycleId===p.cycle.id);
      if((p.requiresInitialAssessment||initial)&&initial?.outcome!=='建议入组')throw Error('请先完成入组评估并确认适合本轮健康管理');
      if(payload.template&&payload.template!=='自定义本轮计划'&&!db.templates.some(t=>t.name===payload.template&&templateCallable(t)))throw Error('模板尚未审核，请选择已审核模板或自定义本轮计划');
      let domains=p.cycle.domains,activityTarget=p.cycle.activityTarget;
      if(payload.domains!==undefined){domains=payload.domains.split(/[,，]/).map(x=>x.trim()).filter(Boolean);if(domains.some(x=>!DOMAINS.includes(x)))throw Error('请使用列出的管理分项名称');}
      if(payload.minSteps!==undefined||payload.maxSteps!==undefined){const min=payload.minSteps===''?null:Number(payload.minSteps),max=payload.maxSteps===''?null:Number(payload.maxSteps);if([min,max].some(x=>x!==null&&(!Number.isFinite(x)||x<0))||(min!==null&&max!==null&&min>max))throw Error('请核对个人活动范围');activityTarget={min,max,source:actor+'人工确认的本轮安排'};}

      if(!p.baseline.some(b=>b.verified)&&!Object.keys(p.cycle.directionBaseline).length)throw Error('请先完成基线核对');
      if(!payload.goal?.trim()||!payload.frequency?.trim())throw Error('请补齐目标与随访频次');
      if(payload.newCycle){
        if(!p.assessment||p.assessment.outcome!=='建议再入组')throw Error('请先复评并确认再入组建议');
        p.history.push({cycle:structuredClone(p.cycle),assessment:structuredClone(p.cycle.exitAssessment||p.assessment),reentryAssessment:structuredClone(p.assessment),tasks:structuredClone(p.tasks),followups:structuredClone(p.followups),directionFollowups:structuredClone(p.directionFollowups.filter(r=>r.cycleId===p.cycle.id)),directionAssessments:structuredClone(p.directionAssessments.filter(r=>r.cycleId===p.cycle.id))});
        p.tasks=[];p.followups=[];
        const latest=p.baseline.map(b=>{const m=p.metrics.filter(m=>m.key===b.key&&m.verified).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);return m?structuredClone(m):b;});
        db.queue.filter(q=>q.patientId===pid&&q.cycleId===p.cycle.id&&q.status!=='已反馈').forEach(q=>{q.status='已反馈';q.feedback='旧周期结束，后续安排在新周期确认';q.source=actor;});
        p.cycle={...p.cycle,id:id('C'),start:TODAY,exit:null,exitAssessment:null,enrollmentBaseline:null,enrollmentConfirmation:null,exitConfirmation:null,baseline:structuredClone(latest),version:0,directionPlans:{}};p.baseline=latest;p.assessment=null;
      }
      const directions=payload.directions||p.managementDirections;
      if(directions.some(n=>!directionCatalog(db).some(d=>d.name===n)))throw Error('请选择有效管理方向');
      p.cycle={...p.cycle,goal:payload.goal,frequency:payload.frequency,scope:payload.scope||p.cycle.scope,end:payload.end||p.cycle.end,review:payload.review||p.cycle.review,template:payload.template||p.cycle.template,version:p.cycle.version+1,state:'待用户确认',owner:actor,baseline:structuredClone(p.baseline),domains,activityTarget,directions,directionGoals:payload.directionGoals||p.cycle.directionGoals};break;
    }
    case 'confirm-plan':if(p.cycle.state==='管理中')return db;if(p.cycle.state!=='待用户确认')throw Error('方案尚未由管理师发布');captureEnrollmentBaseline(p,{at:now(),actor});p.cycle.state='管理中';if(!p.tasks.length){const keys=(db.templates.find(t=>t.name===p.cycle.template)?.metrics||p.baseline.map(b=>b.key).join(',')).split(',').filter(Boolean);p.tasks=[...keys.map(key=>({id:id('t'),name:`按个人安排记录${key}`,kind:key,time:'按个人安排',status:'待完成',reason:''})),{id:id('t'),name:'反馈本周执行情况',kind:'随访',time:'本周',status:'待完成',reason:''}];}break;
    case 'help':if(!p.logged)throw Error('请先模拟登录，以便工作人员联系');addQueue(db,pid,'人工求助',payload.title||'用户请求帮助',{reason:payload.reason||'预约回电',due:payload.due||TODAY});break;
    case 'followup-user':p.followups.unshift({id:id('f'),date:TODAY,text:payload.text,author:p.name,status:'待人工核对',minutes:0});addQueue(db,pid,'随访','用户已提交随访问答');break;
    case 'followup-staff':{if(!payload.text?.trim())throw Error('请填写随访内容');if(!(Number(payload.minutes)>0))throw Error('请填写实际服务分钟数');let q;if(payload.queueId){q=requireFollowupTask(db,p,payload.queueId);if(q.kind!=='随访')throw Error('请使用病种随访记录');if(!validCareDate(payload.next)||payload.next<=TODAY||!payload.source?.trim())throw Error('请填写实际来源和晚于今天的下次随访日期');}const r={id:id('f'),date:TODAY,text:payload.text,author:actor,status:'已确认',minutes:Number(payload.minutes),next:payload.next,source:payload.source||'',nextMethod:payload.nextMethod||'',cycleId:p.cycle.id,queueId:payload.queueId||''};p.followups.unshift(r);p.followups.filter(f=>f.status==='待人工核对').forEach(f=>f.status='已核对');if(q){q.status='已反馈';q.recordId=r.id;q.completedDate=TODAY;q.feedback=r.text;q.source=actor;q.feedbackAt=now();addQueue(db,pid,'随访',q.title,{due:payload.next,owner:actor,cycleId:p.cycle.id});}break;}
    case 'assess':if(!['管理中','待确认出组','已出组'].includes(p.cycle.state))throw Error('需先完成计划发布及本人入组确认');if(!(p.cycle.state==='已出组'?['建议再入组','保持日常观察']:['继续并调整','建议出组']).includes(payload.outcome))throw Error('请选择当前周期状态允许的评估意见');if(!payload.reason?.trim())throw Error('请填写评估依据');if(payload.outcome==='建议再入组'&&p.cycle.state!=='已出组')throw Error('当前周期未出组，请先调整现有方案');if(payload.review)p.cycle.review=payload.review;if(p.cycle.state==='已出组'){db.queue.filter(q=>q.patientId===pid&&['复评','出组后复评'].includes(q.kind)&&q.status!=='已反馈').forEach(q=>{q.status='已反馈';q.feedback=payload.reason;q.source=actor;});if(payload.outcome==='保持日常观察')addQueue(db,pid,'出组后复评','出组后复评 · '+p.cycle.id,{cycleId:p.cycle.id,due:p.cycle.review,owner:actor});}p.assessment={date:TODAY,author:actor,reason:payload.reason,outcome:payload.outcome,exitEligible:payload.outcome==='建议出组'};if(payload.outcome==='建议出组')p.cycle.state='待确认出组';if(payload.outcome==='继续并调整')p.cycle.state='管理中';break;
    case 'confirm-exit':{
      if(p.cycle.state==='已出组')return db;
      const report=p.cycle.exitAssessment;
      const browserPlanCustomer=p.id.startsWith('browser-client-')&&p.browserIntake;
      const reviewedBrowserPeriod=browserPlanCustomer&&report?.patientId===pid&&report.cycleId===p.cycle.id&&
        ['管理中','待确认出组'].includes(p.cycle.state)&&report.confirmationStatus==='已审核';
      if(browserPlanCustomer&&!reviewedBrowserPeriod)throw Error('请先完成本周期的期末报告审核');
      if(!browserPlanCustomer&&(!p.assessment?.exitEligible||p.cycle.state!=='待确认出组'))throw Error('请先完成评估并获得出组建议');
      p.cycle.state='已出组';
      p.cycle.exit=reviewedBrowserPeriod?new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'}):TODAY;
      if(!reviewedBrowserPeriod)p.cycle.exitAssessment=structuredClone(p.assessment);
      const queuedKinds=reviewedBrowserPeriod?['随访','病种随访','病种复评']:['病种随访','病种复评'];
      const closedQueueStatuses=reviewedBrowserPeriod?['已反馈','已完成','已取消']:['已反馈'];
      db.queue.filter(q=>q.patientId===pid&&q.cycleId===p.cycle.id&&queuedKinds.includes(q.kind)&&!closedQueueStatuses.includes(q.status)).forEach(q=>{
        q.status=reviewedBrowserPeriod?'已取消':'已反馈';q.feedback=reviewedBrowserPeriod?'本轮已出组':'本轮已出组，转入出组后复评安排';q.source=actor;
      });
      if(!reviewedBrowserPeriod)addQueue(db,pid,'出组后复评','出组后复评 · '+p.cycle.id,{cycleId:p.cycle.id,due:p.cycle.review,owner:p.manager});
      break;
    }
    case 'request-review':addQueue(db,pid,'复评',payload.reason==='按约'?'按约复评申请':'用户主动申请再次评估',{reason:payload.reason});break;
    case 'family':p.family={...p.family,...payload.family};break;
    case 'share':p.sharing=!!payload.value;if(!p.sharing)db.queue.filter(q=>q.patientId===pid&&q.kind==='医生交接').forEach(q=>q.authorized=false);break;
    case 'handoff':if(!p.sharing)throw Error('用户尚未授权院方共享资料');if(!payload.reason?.trim())throw Error('请填写交接原因');staffGuard(db,payload.owner||'周医生','合作院方医生');addQueue(db,pid,'医生交接','需要院方协作确认',{authorized:true,owner:payload.owner||'周医生',reason:payload.reason,scope:'基本信息、本轮基线、报告、本轮方案与执行摘要',acknowledged:false});break;
    case 'queue-start':{
      const q=db.queue.find(q=>q.id===payload.qid);if(!q)throw Error('未找到待办');
      if(q.kind==='医生交接'){if(q.owner!==actor||!doctorCanView(db,q.patientId,actor))throw Error('客户未授权或授权已撤回');}else managerGuard(db,actor,q.patientId);
      if(q.status==='已反馈')throw Error('该待办已处理');q.status='处理中';q.owner=actor;break;
    }
    case 'queue-feedback':{
      const q=db.queue.find(q=>q.id===payload.qid);if(!q)throw Error('未找到待办');
      if(q.kind==='医生交接'){if(q.owner!==actor||!doctorCanView(db,q.patientId,actor))throw Error('客户未授权或授权已撤回');}else managerGuard(db,actor,q.patientId);
      if(!payload.feedback?.trim()||!(Number(payload.minutes)>0))throw Error('请填写反馈及实际服务分钟数');
      q.status='已反馈';q.feedback=payload.feedback;q.minutes=Number(payload.minutes);q.feedbackAt=now();q.source=actor;q.destination=payload.destination||'继续健康管理';break;
    }
    case 'ack-feedback':{const q=db.queue.find(q=>q.id===payload.qid);if(!q||q.status!=='已反馈')throw Error('尚未收到反馈');q.acknowledged=true;q.ackAt=now();break;}
    case 'service-jump':{const s=db.products.find(s=>s.id===payload.serviceId);if(!s)throw Error('服务未配置');if(s.type==='医疗服务'&&!p.sharing)throw Error('请先确认院方共享授权');p.services.unshift({id:id('svc'),productId:s.id,name:s.name,provider:s.provider,type:s.type,status:'已跳转',date:now(),source:'用户确认跳转',reason:'',hospital:'',appointment:''});break;}
    case 'accompany':if(!payload.hospital?.trim()||!payload.appointment)throw Error('请填写指定医院及时间');p.services.unshift({id:id('svc'),productId:'s2',name:'线下陪诊服务',provider:'华溯健康（演示）',type:'陪诊',status:'待确认',date:now(),source:'用户申请',hospital:payload.hospital,appointment:payload.appointment,reason:payload.reason||''});break;
    case 'fulfillment':{const s=p.services.find(s=>s.id===payload.sid);if(!s)throw Error('服务记录不存在');if(!payload.source?.trim())throw Error('请填写核实来源');s.status=payload.status;s.source=payload.source;s.updatedAt=now();break;}
    case 'chat':p.chat.push({id:id('chat'),question:payload.question,answer:payload.answer,source:payload.source,date:now()});break;
    default:if(!applyMeeting(db,type,payload,p,actor,ctx))throw Error('未支持的操作');
  }
  if(['confirm-plan','confirm-exit'].includes(type))p.cycle[type==='confirm-plan'?'enrollmentConfirmation':'exitConfirmation']={actor,date:now(),customerConfirmed:true,contactSource:payload.contactSource,packageVerified:!!payload.packageVerified,planConfirmed:!!payload.planConfirmed};
  afterMeetingAction(db,type,payload,p,actor,ctx);
  log(db,actor,pid,type);return db;
}
export function adminAction(db,type,payload,actor='林管理员'){
  staffGuard(db,actor,'管理员');upgradeFocus(db);
  switch(type){
    case 'condition':{const values=conditionValues(db,payload),old=db.conditions.find(d=>d.id===payload.id);if(MANAGEMENT_DIRECTIONS.some(d=>d.name===values.name))throw Error('预置病症已存在');if(old)Object.assign(old,values);else db.conditions.push({...values,id:id('condition')});for(const f of values.fields.filter(f=>f.type==='number'))if(!db.fields.some(v=>v.name===f.label))db.fields.push({name:f.label,unit:f.unit});upgradeFocus(db);break;}
    case 'care-template':{const values=templateValues(db,payload),def=directionCatalog(db).find(d=>d.name===values.direction);if(!def||def.enabled===false)throw Error('请先配置启用的病症');const d=careDefinitionForTemplate(values.direction,db);if(values.monitorItems.some(n=>!d.items.includes(n)))throw Error('模板监测项目须来自已配置病症');const old=db.templates.find(t=>t.id===values.id);if(old)Object.assign(old,values);else db.templates.push({...values,id:id('tpl')});break;}
    case 'account':{const old=db.accounts.find(a=>a.id===payload.id),merged={...old,...payload};if(!merged.name?.trim()||!merged.role||!merged.scope?.trim())throw Error('请补齐账号姓名、角色和范围');if(db.accounts.some(a=>a.name===merged.name&&a.id!==payload.id))throw Error('账号姓名已存在');if(old)Object.assign(old,payload);else db.accounts.push({...payload,id:id('a')});break;}
    case 'template':{const old=db.templates.find(t=>t.id===payload.id);if(!payload.name||!payload.frequency||!(Number(payload.period)>0))throw Error('请完整填写模板');if(old)Object.assign(old,payload);else db.templates.push({...payload,id:id('tpl')});break;}
    case 'field':if(!payload.name||!payload.unit)throw Error('请输入指标和单位');if(db.fields.some(f=>f.name===payload.name))throw Error('指标已存在');db.fields.push(payload);break;
    case 'knowledge':{const old=db.knowledge.find(k=>k.id===payload.id);if(old)Object.assign(old,payload);else db.knowledge.push({...payload,id:id('k'),date:TODAY});break;}
    case 'rules':Object.assign(db.rules,payload);break;
    case 'product':{if(payload.url&&!/^https?:\/\//i.test(payload.url))throw Error('外部地址需以 http 或 https 开头');const s=db.products.find(s=>s.id===payload.id);if(s)Object.assign(s,payload);else db.products.push({...payload,id:id('s')});break;}
    default:throw Error('未支持的配置');
  }
  log(db,actor,'system',type);return db;
}
export function aiReply(db,pid,text){
 const p=requirePatient(db,pid),knowledge=db.knowledge.filter(k=>k.status==='已审核');
 if(/急|胸痛|喘不过|晕倒/.test(text))return {answer:'如果您觉得情况紧急，请及时寻求线下医疗帮助。您可以直接打开紧急求助，不必等待消息回复。',route:'emergency',source:'平台求助出口（演示规则）'};
 if(/药|处方|诊断|治疗/.test(text))return {answer:'我可以帮您查看已确认的记录和提醒。需要判断或调整时，请联系真人及合作院方。',route:'hospital',source:'平台角色边界（演示规则）'};
 if(/报告|检查/.test(text))return {answer:'可以的。点击下方按钮上传报告，或者查看已保存的资料。不清楚的数值可以交给管理师核对。',route:'reports',source:knowledge.find(k=>k.id==='k2')?.status==='已审核'?'报告核对规范 v1.0':'固定资料入口'};
 if(/做不到|难|帮|联系|人工/.test(text))return {answer:'我们先记录您遇到的困难，让健康管理师帮您跟进。可以填写原因，也可以预约回电。',route:'help',source:'人工求助流程'};
 if(!knowledge.length)return {answer:'相关知识暂未开放。我仍可以帮您打开记录和真人求助入口。',route:'help',source:'固定服务入口'};
 return {answer:`${p.name}，您当前${p.cycle.state==='管理中'?'正在管理这一阶段':'可以先上传资料'}。${knowledge[0].text} 您想先记录指标，还是看看今天的任务？`,route:'today',source:`${knowledge[0].source} v${knowledge[0].version}`};
}
export function recommendations(db,pid){const p=requirePatient(db,pid),hasVerified=p.reports.some(r=>r.status==='已核对'),needsClinic=p.stratum==='需院方判断'||db.queue.some(q=>q.patientId===pid&&q.kind==='医生交接'&&q.authorized&&q.status==='已反馈'&&/院方|线下/.test(q.destination));return db.products.filter(s=>s.type!=='医疗服务'||needsClinic).map(s=>({...s,reason:s.type==='陪诊'?'如需去指定医院并希望有人陪同，可主动申请':s.type==='医疗服务'?'已有需院方判断的人工记录，请先核验院方服务范围':hasVerified?`本轮关注${p.focus}，已有${p.reports.filter(r=>r.status==='已核对').length}份核对资料；${s.reason}`:`目前尚无已核对报告，可按需了解记录支持；${s.reason}`}));}
const initial=()=>PC_MOCK?ensurePcGuidanceTemplates(ensurePcPrototypeCase(ensureFollowupMock(ensurePcUricExamples(buildPcMock(seed('new'),TODAY)),TODAY),TODAY)):seed();
function keepCurrentAssessments(db){
 let changed=false;
 for(const patient of db.patients){
  if(patient.initialAssessments){
   const current=patient.initialAssessments.filter(row=>row.id!=='mobile-initial')
    .sort((a,b)=>String(b.submittedAt||b.date||'').localeCompare(String(a.submittedAt||a.date||''))).slice(0,1);
   if(current.length!==patient.initialAssessments.length){patient.initialAssessments=current;changed=true;}
  }
  if('healthScorePublication' in patient){delete patient.healthScorePublication;changed=true;}
 }
 return changed;
}
// 三端共用同一份演示数据：注入不再区分入口，先打开哪一端都不会少数据。
const withSharedDemo=db=>{
 if(PC_MOCK)return db;
 ensureMobileShowcase(db,()=>seed().patients[0]);
 const secondClient=db.patients.find(p=>p.id==='p1'&&p.name==='李淑芬');
 if(secondClient)secondClient.name='刘秀兰';
 ensureMobileCareExamples(db);
 ensureMobileCommerceExamples(db);
 ensureStores(db);
 if(keepCurrentAssessments(db))localStorage.setItem(STORE_KEY,JSON.stringify(db));
 return db;
};
// 工作人员端的客户排序：移动端样例客户置顶，PC 与专业端默认打开的客户和患者端是同一人。
export const showcaseFirst=ps=>[...ps].sort((x,y)=>Number(y.id===MOBILE_SHOWCASE_ID)-Number(x.id===MOBILE_SHOWCASE_ID));
function loadBrowserDemo(){try{const data=JSON.parse(localStorage.getItem(STORE_KEY));return withSharedDemo(data?.version===1?ensurePcGuidanceTemplates(ensurePcPrototypeCase(ensureFollowupMock(ensurePcUricExamples(ensurePcScope(upgradeMeeting(data),TODAY)),TODAY),TODAY)):initial());}catch{return withSharedDemo(initial());}}
const isBrowserPc=()=>browserIntakeMode()&&globalThis.document?.body?.dataset.app==='pc';
const isBrowserPatientDemo=()=>browserIntakeMode()&&globalThis.document?.body?.dataset.app==='patient'&&localIntakePreview();
const retiredPcCustomers=new Set([
 'p1','p2','p3','p4',
 'browser-client-1bc76a67-d0fd-4dd3-9a7e-eac9f881186b',
 'browser-client-58881790-0855-4105-9fce-a3c676e36320',
 'browser-client-986d32c1-303d-472d-b2eb-10f3593bef29',
 'browser-client-e791ef53-ecf4-499d-96d4-8594d69bf004',
 'browser-client-b4337ddc-6621-471e-8768-0a852f1d193d',
 'browser-client-aa640ea3-b9a5-4ffb-b838-000d939e49b7',
 'browser-client-6ebbddf1-2142-4b9c-9655-6d0ea234be45',
 'browser-client-15ba6075-7ad4-4f59-9542-7b75580a7d00',
 'browser-client-945a1692-9ab8-4203-b8ca-a67478a57257',
 'browser-client-a7bd71ca-4c3b-43bf-a320-5de41708c950',
]);
const isRetiredPcCustomer=p=>retiredPcCustomers.has(p.id)||p.browserIntake?.profileRequest==='patient-ui-no-plan';
let pcDiseaseDemoSeeds;
const diseaseDemoSeeds=()=>pcDiseaseDemoSeeds??=createPcDiseaseDemoPatients();
const mergeDemoRows=(seed=[],saved=[])=>[...new Map([...seed,...saved].map(row=>[row.id,row])).values()];
function completeSavedDiseaseDemo(saved,seed){
 const {cycle,demoFiling}=seed;
 const previousCycle=saved.cycle?.id===cycle.id?saved.cycle:{};
 const confirmed=(report,previous)=>previous?.content?{
  ...report,...previous,status:'已审核',confirmationStatus:'已审核',
  confirmedBy:previous.confirmedBy||report.confirmedBy,confirmedAt:previous.confirmedAt||report.confirmedAt,
  healthScore:previous.healthScore??report.healthScore,deliveryStatus:'已推送',
 }:report;
 const publication=saved.staffPublications?.filter(row=>row.kind!=='plan'||row.planId&&row.planId!==cycle.planId)||[];
 const history=new Map((saved.history||[]).map(item=>[item.cycle?.id,item]));
 for(const item of seed.history){
  const previous=history.get(item.cycle.id),initial=item.cycle;
  history.set(initial.id,{...item,...previous,cycle:{...initial,...previous?.cycle,
   exitAssessment:confirmed(initial.exitAssessment,previous?.cycle?.exitAssessment)}});
 }
 return {...seed,...saved,demoFiling,infoVerified:true,demoBaseline:seed.demoBaseline,
  history:[...history.values()],
  cycle:{...cycle,...previousCycle,state:cycle.state,enrollmentBaseline:previousCycle.enrollmentBaseline||cycle.enrollmentBaseline,
   exitAssessment:confirmed(cycle.exitAssessment,previousCycle.exitAssessment)},
  staffPublications:[...seed.staffPublications,...publication],
  reports:mergeDemoRows(seed.reports,saved.reports),
  initialAssessments:[confirmed(seed.initialAssessments[0],saved.initialAssessments?.[0])],
  assessment:confirmed(seed.assessment,saved.assessment),
  clientSelfAssessment:saved.clientSelfAssessment?.status==='已生成'&&saved.clientSelfAssessment.content
   ?saved.clientSelfAssessment:seed.clientSelfAssessment,
  tasks:mergeDemoRows(seed.tasks,saved.tasks),followups:mergeDemoRows(seed.followups,saved.followups),
  pcIndicatorRecords:mergeDemoRows(seed.pcIndicatorRecords,saved.pcIndicatorRecords),
 };
}
function diseaseDemoPatients(db){
 const demoIds=new Set(diseaseDemoSeeds().map(p=>p.id));
 const saved=new Map([
  ...db.patients.filter(p=>demoIds.has(p.id)),
  ...(db.pcDiseaseDemoPatients||[]),
 ].map(p=>[p.id,p]));
 let updated=false;
 const patients=diseaseDemoSeeds().map(seed=>{
  const row=saved.get(seed.id);
  if(!row)return structuredClone(seed);
  if(row.demoFiling?.version===seed.demoFiling.version)return row;
  updated=true;
  return completeSavedDiseaseDemo(row,structuredClone(seed));
 });
 if(updated){
  db.pcDiseaseDemoPatients=patients;
  localStorage.setItem(STORE_KEY,JSON.stringify(db));
 }
 return patients;
}
function pcDiseaseDemoView(db){
 const examples=diseaseDemoPatients(db);
 const demoIds=new Set(examples.map(p=>p.id));
 const active=db.patients.filter(p=>!isRetiredPcCustomer(p)&&!demoIds.has(p.id));
 const retiredIds=new Set(db.patients.filter(isRetiredPcCustomer).map(p=>p.id));
 const accounts=db.accounts.map(account=>{
  if(account.role!=='健康管理师')return account;
  const ids=(account.scope||'').split(',').filter(id=>id&&!retiredIds.has(id));
  return {...account,scope:[...new Set([...ids,...examples.filter(p=>p.manager===account.name).map(p=>p.id)])].join(',')};
 });
 return {...db,patients:[...active,...examples],accounts};
}
export function load(){
 const db=loadBrowserDemo();
 if(isBrowserPc())return overlayPcCoreView(pcDiseaseDemoView(db));
 if(isBrowserPatientDemo())return {...db,patients:[...db.patients,...diseaseDemoPatients(db)]};
 return browserIntakeMode()?db:overlayPcCoreView(db);
}
export function save(db){
 if(isBrowserPc()&&(db.patients.some(p=>p._localHealthFields)||db.queue.some(row=>row._localHealthQueue))){
  db=stripPcLocalHealthView(db,pcDiseaseDemoView(loadBrowserDemo()));
 }
 keepCurrentAssessments(db);
 const intake=db.patients.filter(p=>p._guidedIntake);
 if(intake.length&&typeof document!=='undefined'&&document.body?.dataset.app==='pc'){
  const previous=loadBrowserDemo(),original=new Map(previous.patients.map(p=>[p.id,p]));
  const patients=db.patients.flatMap(p=>{
   if(!p._guidedIntake)return [p];
   const prior=original.get(p.id);if(!prior)return [];
   const {patientFiling,pcIndicatorRecords,name,gender,age,phone,pcIndicatorTemplateIds,pcIndicatorPrimaryTemplateId}=prior;
   const {_guidedIntake,...rest}=p;
   return [{...rest,patientFiling,pcIndicatorRecords,name,gender,age,phone,pcIndicatorTemplateIds,pcIndicatorPrimaryTemplateId}];
  });
  const ids=new Set(intake.map(p=>p.id));
  const accounts=db.accounts.map(account=>{
   const prior=previous.accounts.find(a=>a.id===account.id),existing=new Set((prior?.scope||'').split(','));
   return {...account,scope:(account.scope||'').split(',').filter(id=>!ids.has(id)||existing.has(id)).join(',')};
  });
  db={...db,patients,accounts};
 }
 if(isBrowserPc()){
  const previous=loadBrowserDemo();
  const demoIds=new Set(diseaseDemoSeeds().map(p=>p.id));
  const pcDiseaseDemoPatients=db.patients.filter(p=>demoIds.has(p.id));
  const retired=previous.patients.filter(isRetiredPcCustomer);
  const retiredIds=new Set(retired.map(p=>p.id));
  const patients=[...retired,...db.patients.filter(p=>!demoIds.has(p.id)&&!isRetiredPcCustomer(p))];
  const accounts=db.accounts.map(account=>{
   if(account.role!=='健康管理师')return account;
   const shared=previous.accounts.find(a=>a.id===account.id)?.scope?.split(',').filter(id=>retiredIds.has(id))||[];
   const ids=(account.scope||'').split(',').filter(id=>id&&!demoIds.has(id));
   return {...account,scope:[...new Set([...shared,...ids])].join(',')};
  });
  db={...db,patients,accounts,pcDiseaseDemoPatients};
 }else if(isBrowserPatientDemo()){
  const demoIds=new Set(diseaseDemoSeeds().map(p=>p.id));
  db={...db,patients:db.patients.filter(p=>!demoIds.has(p.id)),pcDiseaseDemoPatients:db.patients.filter(p=>demoIds.has(p.id))};
 }
 localStorage.setItem(STORE_KEY,JSON.stringify(db));window.dispatchEvent(new Event('demo-change'));
}
export function reset(scenario='active'){const db=PC_MOCK?buildPcMock(seed('new'),TODAY):seed(scenario);save(db);return db;}
