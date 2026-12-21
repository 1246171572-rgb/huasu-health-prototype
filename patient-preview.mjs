import {initializePackagedBrowserDefaults} from './packaged-browser-defaults.mjs';
await initializePackagedBrowserDefaults();
import {PatientAccompanyHome,PatientHospitalEntry} from './patient-accompany-pages.mjs?v=20261201-accompany-step-order';
import {PatientSceneShell} from './patient-scene-shell.mjs?v=20261201-execution-rating3';
import {PatientCheckinScene} from './patient-checkin-scene.mjs?v=20261201-chat-menu';
import {PatientShopScene} from './patient-shop-scene.mjs?v=20261201-chat-menu';
import {PatientMineScene} from './patient-mine-scene.mjs?v=20261201-accompany-step-order';
import {PatientAccountView} from './patient-account-view.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';
import {PatientArchiveServiceFields} from './patient-mine-pages.mjs?v=20261201-accompany-step-order';
import {createPatientMemberData} from './patient-member-data.mjs';
import {INTAKE_PATIENT_KEY} from './intake-browser-store.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs?v=20261130-care-mock';
import {mobileShowcaseRelease} from './patient-li-shufen-mock.mjs';
import {createBrowserReportStore} from './browser-report-store.mjs';
import {load as readBrowserDb,save as saveBrowserDb} from './store.mjs?v=20261130-care-mock';
import {PatientWenkangChat} from './patient-wenkang-chat.mjs?v=20261201-report-entry';
import {patientChatHistory} from './patient-chat-history.mjs';
import {submitContactRequest} from './patient-support-model.mjs?v=20261028c';
import {resolvePatientSharedEntry} from './professional-share-links.mjs';
import {confirmedCareView} from './care-publication-model.mjs';
import {readApprovedBrowserPlan} from './browser-personal-plan.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {isPatientAssessmentVisible,MobileAssessmentReport} from './mobile-assessment-report.mjs';
import {PatientPlanSchedules} from './patient-plan-schedules.mjs?v=20261111-module-layout';
import {PatientAccompanyWecom} from './patient-accompany-wecom.mjs?v=20261130-accompany-wecom';
import {PatientHumanChat} from './patient-human-chat.mjs?v=20261111-human-chat';
import {healthFieldAttributes} from './health-field-contract.mjs';
import {demoRequest,DemoDataError,readDemoProfile,saveDemoProfile,closeDemoSession} from './demo-data-client.mjs';
import {localHealthEnabled,localHealthRequest} from './local-health-client.mjs';
import {PatientCheckinRewards} from './patient-checkin-rewards.mjs?v=20261111-lottery-entry2';
import {PatientFullCase,fullCaseTitle,fullCaseBack} from './patient-full-case.mjs?v=20261111-module-layout';
import {PatientCareApprovedDetails,careApprovedDetail} from './patient-care-approved-details.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs?v=20261130-care-mock';
import {clientPlanStage} from './pc-client-enrollment.mjs';
import {PatientPreviewNurture,NURTURE_ROUTES,NURTURE_TITLES} from './patient-preview-nurture.mjs';
import {ApprovedBlueAsset} from './patient-approved-blue-l1.mjs';
import {PatientIntegratedReport} from './patient-integrated-report.mjs';
import {patientShowcaseReportRows,REPORT_CUSTOMER_ID} from './report-integration-data.mjs';
import {PatientRecordHistory} from './patient-record-history.mjs?v=20261107-display-fill';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {PlanServicePackages} from './plan-service-packages.mjs';
import {patientAccompanyRights} from './patient-accompany-data.mjs';
import {PatientAccompanyBooking} from './patient-accompany-booking.mjs?v=20261201-accompany-step-order';
import {PatientServiceExperience,SERVICE_EXPERIENCE_ROUTES,SERVICE_EXPERIENCE_TITLES} from './patient-service-experience.mjs?v=20261201-accompany-step-order';
import {productCopy} from './product-presentation.mjs';
import {PatientChatIntake,PatientPreviewIntake} from './patient-preview-intake.mjs?v=20261117-chat-entry';
import {PatientPreviewServiceTeam} from './patient-preview-service-team.mjs?v=20261103-complete2';
import {PatientPreviewHomeMine} from './patient-preview-home-mine.mjs?v=20261103-complete2';
import {PatientPreviewIndicators,confirmedAssessmentScore,scoreAge,displayDate} from './patient-preview-indicators.mjs';
import {PatientPreviewCare,PATIENT_PREVIEW_CARE_ROUTES} from './patient-preview-care.mjs';
import {PatientPreviewShop,PATIENT_PREVIEW_SHOP_ROUTES} from './patient-preview-shop.mjs';
import {PERSONAL_PLAN_PROTOTYPE} from './personal-plan-prototype.mjs';
import {PatientPreviewProgressShare,PROGRESS_SHARE_ROUTES} from './patient-preview-progress-share.mjs?v=20261107-display-fill';
import {PACKAGE_SCENE_IMAGES} from './patient-scene-images.mjs';
import {PatientPreviewRobotReports} from './patient-preview-robot-reports.mjs?v=20261030-robot-reports';
import {PatientPreviewPrimary} from './patient-preview-primary.mjs?v=20261118-module-actions';
import {PatientManagementIntro} from './patient-management-intro.mjs?v=20261110-standard1';
import {PatientPreviewWenkang,WENKANG_ROUTES} from './patient-preview-wenkang.mjs';

import {browserIntakeMode,localIntakePreview} from "./intake-browser-mode.mjs";
import {browserIntake,browserIntakeChat,profilePageState} from "./intake-browser-client.mjs";
import {saveClientAnalysis} from './browser-assessment-store.mjs';
import {PatientBrowserIntake} from "./intake-browser-form.mjs";
import {PatientMemberPages} from "./patient-member-pages.mjs";
import {createWenkangDialogueAdapter} from './adapters/wenkang-dialogue.mjs?v=20261201-report-entry';
const browserMode=browserIntakeMode();
const localHealth=browserMode&&localHealthEnabled();
const localHealthSessionKey='local-health-patient-session';
const localPreview=localIntakePreview();
const patientShowcaseDemo=browserMode&&(mobileShowcaseRelease||localPreview);
// Basic account profile uses the local Demo API. Other sections retain their current fixtures.
export const PREVIEW_EXTERNAL_LINKS={shop:'',hospital:''};
const {createApp,ref,reactive,computed,provide,onMounted,onUnmounted,watch,nextTick}=window.Vue;
const tabs=[['home','问康','chat-o'],['management','养护','like-o'],['education','打卡','todo-list-o'],['services','商城','shop-o'],['mine','我的','user-o']];
const moduleActionIcons={'我的个人方案':'description-o','执行计划':'todo-list-o','随访计划':'calendar-o','按年／月查记录':'records-o','积分换购':'gift-o','抽奖':'point-gift-o','购物车':'shopping-cart-o','订单':'orders-o','我的档案':'description-o','我的报告':'notes-o','我的订单':'orders-o','去登录':'user-o','登录':'user-o','注册账号':'edit','请健管师帮我定制':'chat-o'};
const experienceRoutes=new Set(SERVICE_EXPERIENCE_ROUTES);
const careRoutes=new Set(PATIENT_PREVIEW_CARE_ROUTES);
const shopRoutes=new Set(PATIENT_PREVIEW_SHOP_ROUTES);
const progressShareRoutes=new Set(PROGRESS_SHARE_ROUTES);
const wenkangRoutes=new Set(WENKANG_ROUTES);
const routeAliases={'service-renewal':'stage-reports',renewal:'assessment','weekly-reports':'health-reports','monthly-reports':'health-reports','notifications':'message-center',today:'education','daily-record':'education','indicator-records':'trends',baseline:'trends',evaluation:'assessment','cycle-status':'archive','service-progress':'appointments',cart:'shop-cart',checkout:'shop-checkout','product-detail':'shop-product',entitlement:'membership',emergency:'hospital','detection-report':'reports'};
routeAliases['hospital-doctor']='hospital';
routeAliases.orders='shop-orders';
routeAliases['order-detail']='shop-order';
routeAliases['plan-execution']='plan/execution';
routeAliases['followup-plan']='plan/followup';
routeAliases['health-score']='assessment-reports/latest';
routeAliases.reminders='education';
routeAliases['record-history']='checkin-history';
const canonicalPatientRoute=value=>{const raw=String(value||'home').replace(/^#/, '');if(raw==='points-mall/lottery')return 'education/lottery';const [head,...tail]=raw.split('/');return [routeAliases[head]||head,...tail].join('/');};
const currentRoute=()=>{const raw=location.hash.slice(1)||'home',canonical=canonicalPatientRoute(raw);if(raw!==canonical)history.replaceState(history.state,'','#'+canonical);return canonical;};
const originSensitiveRoutes=new Set(['management-intro','learning-content','lesson','checkin-detail','checkin-questionnaire','checkin-record','redemption-records','progress-share','profile-edit','report-share','assessment-reports','shop-product','appointment-book']);
const titles={home:'华溯健康',management:'养护',education:'健康打卡',services:'商城',mine:'我的',plan:'我的个人方案',today:'今日安排',learn:'健康小课堂',lesson:'每天学一点','checkin-detail':'今日打卡','standard-plan':'标准方案案例','record-history':'打卡记录','medication-reminders':'已有用药提醒',assessment:'阶段回顾',followup:'本周随访',reports:'我的报告',report:'报告详情',capture:'上传报告',questionnaire:'健康问卷',intake:'对话建档',devices:'智能检测','my-devices':'绑定设备',constitution:'体质检测',tongue:'中医舌诊',trends:'身体指征变化',accompany:'陪诊',booking:'预约陪诊','booking-review':'确认陪诊预约',hospital:'互联网医院','service-detail':'了解服务','external-shop':'前往商城',orders:'我的订单','order-detail':'订单详情',membership:'我的服务权益',appointments:'我的预约',aftersales:'售后帮助',archive:'我的档案',profile:'个人详细信息','profile-edit':'编辑个人资料',help:'联系健康管家',team:'服务团队',privacy:'隐私与授权',login:'登录',register:'注册账号',game:'健康小游戏',reminders:'今日提醒',chat:'AI健康管家','health-topic':'健康小知识','day-demo':'王阿姨的一天'};
Object.assign(titles,SERVICE_EXPERIENCE_TITLES,NURTURE_TITLES);
titles['learning-content']='健康科普';
titles['learning-list']='看一看';
titles['game-list']='玩一玩';
Object.assign(titles,{'checkin-history':'打卡历史','checkin-day':'当日打卡记录','checkin-record':'执行记录详情','redeem-detail':'换购详情','redeem-confirm':'确认换购','redeem-result':'换购结果','redemption-records':'换购记录','redemption-record':'换购记录详情'});
titles.detection='凯瑞斯检测';
titles['management-intro']='管理介绍';
titles['hospital-entry']='互联网医院';
titles['accompany-rights']='我的陪诊权益';
titles['accompany-history']='陪诊权益使用记录';
titles['service-referral']='分享码';
Object.assign(titles,{'progress-share':'晒晒我的进步','shared-progress':'朋友的分享','shared-experience':'AI健康管家'});
Object.assign(titles,{'plan-execution':'执行计划','followup-plan':'随访计划','plan-customization':'定制我的方案','checkin-questionnaire':'本次问卷','shop-product':'商品详情','shop-checkout':'确认订单','points-mall':'积分换购','shop-split':'分开下单','shop-cart':'购物车','shop-orders':'商城订单','shop-order':'订单详情','shop-result':'支付结果','shop-pay':'收银台','shop-address':'收货信息','shop-external':'购买指引'});
const topics={
 pressure:{tag:'血压高',title:'头晕就是血压高吗？',answer:'不能只凭头晕判断血压。',body:'把实际感受与已有的血压记录告诉医生，有助于进一步了解情况。身体不舒服时，不要只依赖一条记录。',action:'看看今天要记录什么',route:'education'},
 sugar:{tag:'血糖高',title:'血糖高能吃水果吗？',answer:'先看自己的饮食安排。',body:'水果的种类、份量和进食时间，需要结合本人已有安排。可以先记录吃了什么，再请健康管理师或营养师一起回顾。',action:'查看我的饮食安排',route:'plan'},
 uric:{tag:'尿酸高',title:'尿酸高能喝老火汤吗？',answer:'汤的做法和份量也要留意。',body:'把食材、份量和饮用习惯记录下来，按本人已有饮食限制选择。有拿不准的地方，可以请服务团队解释。',action:'问问健康管家',route:'help'},
 medicine:{tag:'已有用药',title:'降压药能自己停吗？',answer:'已有用药的调整，请与医生确认。',body:'本平台只帮助记录和提醒已有用药安排。如果有不舒服、漏服或想调整的情况，请向真人医生说明，不自行按本页内容停药或改量。',action:'查看已有提醒',route:'medication-reminders'},
};
const aiPageContexts={
 home:{description:'您在问康，可以一起整理健康资料。',route:'reports',label:'查看我的报告'},
 management:{description:'您在养护，可以一起看懂已经确认的个人安排。',route:'plan',label:'查看个人方案'},
 education:{description:'您在打卡，可以一起找出今天还没完成的事。',route:'education',label:'查看今日任务'},
 mine:{description:'您在我的，可以一起回顾身体记录与已确认的健康管理内容。',route:'trends',label:'查看指征变化'},
 trends:{description:'您在看身体记录，可以一起了解记录日期和资料来源。',route:'trends',label:'返回指征变化'},
 plan:{description:'您在看个人方案，我可以帮助找到已有安排。',route:'plan',label:'返回个人方案'},
 reports:{description:'您在看报告资料，我可以帮助查找原报告和来源。',route:'reports',label:'查看我的报告'},
 report:{description:'您在看一份报告，我可以帮助整理想问服务团队的问题。',route:'reports',label:'查看报告列表'},
 capture:{description:'您在添加报告，可以先选择已有的图片或PDF。',route:'capture',label:'返回添加报告'},
 accompany:{description:'您在了解陪诊，可以先说说时间、地点和需要的协助。',route:'booking',label:'填写陪诊需求'},
 booking:{description:'您在填写陪诊需求，具体安排还需真人沟通确认。',route:'booking',label:'继续填写需求'},
 services:{description:'您在了解健康管理服务，购买由独立商城承接。',route:'services',label:'查看健康服务'},
 hospital:{description:'需要医学判断时，请前往院方自己的系统联系真人医生。',route:'hospital',label:'查看院方入口'},
};
const packages=[{id:'pressure',name:'30天减重伴高血压服务包',icon:'like-o',medicalGrade:true,description:'把已有血压记录、生活安排与日常提醒放在一起。'},{id:'sugar',name:'30天稳糖管理服务包',icon:'notes-o',medicalGrade:true,description:'陪伴记录饮食、日常活动与已有血糖资料。'},{id:'lipid',name:'30天减重伴高血脂服务包',icon:'flower-o',medicalGrade:true,description:'回顾饮食习惯，按个人安排保持日常记录。'},{id:'uric',name:'30天减重伴高尿酸服务包',icon:'records-o',medicalGrade:true,description:'围绕已有资料，提供生活记录与日常支持。'},{id:'heart',name:'30天减重基础服务包',icon:'friends-o',medicalGrade:true,description:'有人提醒、有人解释，帮助坚持已有生活安排。'}];
const reportRows=[{id:'exam',title:'已有体检与检验报告',date:'2026-09-21',source:'本人上传',detail:'原始报告与已有检验记录'},{id:'robot',title:'线下门店检测报告',date:'2026-10-30',source:'门店资料',detail:'查看第三方原报告及来源'},{id:'tongue',title:'舌象资料报告',date:'2026-10-22',source:'第三方资料',detail:'查看舌象照片和已有描述'},{id:'constitution',title:'体质检测资料',date:'2026-10-22',source:'第三方资料',detail:'保留原报告，便于服务人员了解'},{id:'device',title:'健康设备记录',date:'2026-10-22',source:'历史记录',detail:'日常活动、心率和睡眠记录'}];
const planFields=PERSONAL_PLAN_PROTOTYPE.sections.flatMap(s=>s.forms.flatMap(f=>f.fields.map(x=>({...x,formId:f.id}))));
const questionFields=['夜间睡眠时长','活动费力感受','本人不适'].map(label=>planFields.find(f=>f.label===label)).filter(Boolean);
const chatProfileRoute='intake/chat';
const chatProfileForBaselineRoute='intake/chat/baseline';
const isChatProfileRoute=route=>route===chatProfileRoute||route===chatProfileForBaselineRoute;
const patientSessionKey='huasuo-patient-preview-login';
const knownAccountKey='huasuo-patient-preview-account-known';
const chatAccountKey='huasuo-patient-chat-account';
const accountRoutes=['login','register'];
const healthHistoryRoutes=['questionnaire','baseline-form','baseline-archive'];
const guestPatient=()=>({id:'browser-visitor',name:'',age:'',sex:'',phone:'',manager:'',managementDirections:[]});
const clearPreviewState=()=>{
 const url=new URL(location.href);
 if(url.searchParams.has('previewState')||url.searchParams.has('patient')){
  url.searchParams.delete('previewState');url.searchParams.delete('patient');history.replaceState(history.state,'',url);
 }
};
function previewPatientWithoutPlan(db){
 const phone='19900008876';
 const existing=db.patients.find(row=>row.phone===phone&&row.browserIntake?.profileRequest==='patient-ui-no-plan');
 if(existing)return existing;
 const definition=browserIntake.definition('basic_profile');
 const values={name:'沈知禾',sex_code:'女',birth_date:'1968-04-12',self_phone:phone};
 const receipt=browserIntake.saveProfile({version:definition.version,request_id:'patient-ui-no-plan',authorized:true,
  answers:definition.fields.map(field=>({field_id:field.id,value:values[field.parameter]}))});
 return browserIntake.patient(receipt.customerId);
}
const app=createApp({components:{PatientAccompanyHome,PatientHospitalEntry,PatientAccompanyBooking,PatientAccompanyWecom,PatientAccountView,PatientMemberPages,MobileAssessmentReport,PatientPlanSchedules,PatientCareApprovedDetails,PatientCheckinScene,PatientShopScene,PatientMineScene,PatientArchiveServiceFields,PatientSceneShell,PatientBrowserIntake,PatientWenkangChat,PatientHumanChat,PatientManagementIntro,PatientCheckinRewards,PatientFullCase,ApprovedBlueAsset,PatientPreviewNurture,PatientPreviewWenkang,PatientPreviewPrimary,PatientIntegratedReport,PatientRecordHistory,PlanServicePackages,PatientServiceExperience,PatientPreviewIntake,PatientChatIntake,PatientPreviewServiceTeam,PatientPreviewHomeMine,PatientPreviewCare,PatientPreviewIndicators,PatientPreviewShop,PatientPreviewRobotReports,PatientPreviewProgressShare},setup(){
 const sharedEntry=resolvePatientSharedEntry(location.search);
 const initialRoute=currentRoute();
 const route=ref(sharedEntry&&(!location.hash||initialRoute===sharedEntry.kind)?sharedEntry.route:initialRoute);
 if(route.value!==initialRoute)history.replaceState(history.state,'','#'+route.value);
 const primary=computed(()=>route.value.split('/')[0]),arg=computed(()=>decodeURIComponent(route.value.split('/')[1]||''));
 const contactChatOrigin=computed(()=>({'chat/care':'management','chat/mine':'mine','chat/shop':'services','chat/checkin':'education'})[route.value]||'');
 const sceneHome=computed(()=>route.value==='chat'||Boolean(contactChatOrigin.value)||tabs.some(([name])=>name===route.value));
 const moduleChatVisible=ref(false),moduleHistoryVisible=ref(false);
 const moduleActionsVisible=ref(false);
 const selectedHistory=ref(null);
 const isModuleHome=computed(()=>route.value!=='home'&&tabs.some(([name])=>name===route.value));
 const isModuleChat=computed(()=>isModuleHome.value&&moduleChatVisible.value);
 let modulePageScroll=0;
 const loginReturn=ref(sharedEntry?.route||'');
 const historyRoute=computed(()=>healthHistoryRoutes.includes(primary.value));
 const patient=ref({id:MOBILE_SHOWCASE_ID,name:'李淑芬',age:67,sex:'女',phone:'13800000008',manager:'陈晓敏',focus:'2型糖尿病',managementDirections:['高血糖','体重管理','睡眠管理']}),loggedIn=ref((sessionStorage.getItem(patientSessionKey)??(sharedEntry||isChatProfileRoute(route.value)?'0':'1'))==='1');
 let databaseSession=null;
 let databaseLookupPhone='';
 const currentHealthScore=computed(()=>confirmedAssessmentScore(patient.value));
 const knownAccount=ref(sessionStorage.getItem(knownAccountKey)==='1');
 const accountState=computed(()=>loggedIn.value?'signed-in':knownAccount.value?'signed-out':'visitor');
 if(browserMode){
  const params=new URLSearchParams(location.search);
  const scenario=localPreview&&!sharedEntry?params.get('previewState'):null;
  const signedOut=['visitor','signed-out'].includes(scenario);
  const requestedPatient=sharedEntry?null:scenario==='enrolled'?MOBILE_SHOWCASE_ID:params.get('patient');
  const currentId=browserIntake.currentId(),db=readBrowserDb();
  const sessionValue=sessionStorage.getItem(patientSessionKey);
  const sessionOff=sharedEntry?sessionValue!=='1':sessionValue==='0';
  const selected=db.patients.find(row=>row.id===(requestedPatient||(!sessionOff?currentId:'')));
  if(localHealth&&!sessionOff&&!signedOut&&!sharedEntry&&!scenario&&!requestedPatient){
   const saved=sessionStorage.getItem(localHealthSessionKey)?.split(':');
   if(saved?.[0]&&saved[1]===(selected?.id||''))databaseSession={id:saved[0],browserId:saved[1]};
  }
  const defaultEntry=patientShowcaseDemo&&!requestedPatient&&!sharedEntry&&!isChatProfileRoute(route.value)
   &&!databaseSession&&!['login','register','shared-progress','shared-experience'].includes(primary.value)&&!sessionOff;
  let p=signedOut?null:selected||(defaultEntry?db.patients.find(row=>row.id===MOBILE_SHOWCASE_ID):null);
  if(scenario==='no-plan')p=previewPatientWithoutPlan(db);
  if(patientShowcaseDemo&&p?.id===MOBILE_SHOWCASE_ID)saveBrowserDb(db);
  if(p)localStorage.setItem(INTAKE_PATIENT_KEY,p.id);
  if(signedOut||(p?.id||'')!==currentId){
   if(!p&&!sharedEntry)localStorage.removeItem(INTAKE_PATIENT_KEY);
   sessionStorage.removeItem('browser-intake-conversation');
   sessionStorage.removeItem('browser-intake-chat');
  }
  if(signedOut||p){
   knownAccount.value=Boolean(p)||scenario==='signed-out';
   sessionStorage.setItem(knownAccountKey,knownAccount.value?'1':'0');
   sessionStorage.setItem(patientSessionKey,p?'1':'0');
  }
  patient.value=p||guestPatient();loggedIn.value=Boolean(p);
 }
 const hasChatAccount=()=>sessionStorage.getItem(chatAccountKey)==='1';
 const sharedDestination=computed(()=>route.value===sharedEntry?.route?sharedEntry.kind:'');
 const sharedCurrentCareDetail=computed(()=>{
  if(!loggedIn.value||!['plan','followup','education'].includes(sharedDestination.value))return null;
  const plan=patientCarePlanFor(patient.value.id,patient.value);
  if(!plan||clientPlanStage(patient.value)!=='已入组')return null;
  const target=sharedDestination.value==='education'
   ?'plan/care-module/'+plan.modules.findIndex(item=>item.title==='健康教育')
   :route.value;
  const detail=careApprovedDetail(target,plan);
  return sharedDestination.value!=='education'||detail?.entry?detail:null;
 });
 const sharedAssessment=computed(()=>{
  if(!loggedIn.value||sharedDestination.value!=='assessment')return null;
  return readClientAssessmentReports(patient.value,{readReview:false})
   .filter(group=>!sharedEntry.reportKind||group.kind===sharedEntry.reportKind)
   .flatMap(group=>group.reports.filter(isPatientAssessmentVisible))
   .sort((a,b)=>String(b.date||b.reviewedAt||'').localeCompare(String(a.date||a.reviewedAt||'')))[0]||null;
 });
 const sharedPlan=computed(()=>loggedIn.value&&['plan','followup','education'].includes(sharedDestination.value)
  ?confirmedCareView(patient.value,'plan'):null);
 const sharedApprovedPlan=computed(()=>{
  if(!loggedIn.value||!['plan','education'].includes(sharedDestination.value))return null;
  const plan=readApprovedBrowserPlan(patient.value.id,{patient:patient.value});
  return plan&&(!patient.value.cycle?.id||plan.cycleId===patient.value.cycle.id)?plan:null;
 });
 const sharedEducation=computed(()=>{
  if(sharedDestination.value!=='education')return null;
  if(sharedApprovedPlan.value){
   const groups=sharedApprovedPlan.value.sections.find(section=>section.id==='09')?.groups||[];
   return groups.length?{groups}:null;
  }
  const text=sharedPlan.value?.domainContent?.['健康教育'];
  const groups=sharedPlan.value?.forms?.filter(form=>form.categoryId==='09')||[];
  return text||groups.length?{text,groups}:null;
 });
 const sharedFieldValue=field=>{
  const value=Array.isArray(field.value)?field.value.join('、'):field.value;
  return [value===''||value==null?'—':value,field.unit].filter(item=>item!=null&&item!=='').join(' ');
 };
 const canUploadOwnReport=computed(()=>loggedIn.value&&(browserMode?Boolean(patient.value.browserIntake):hasChatAccount()));
 const reportChatReturn=ref('');
 const chatFormTrail=usePatientPageTrail(ref(null),()=>finishBrowserFormReturn());
 const {route:chatFormRoute,visible:chatFormVisible}=chatFormTrail,chatFormReadOnly=ref(false);
 const chatForm=computed(()=>chatFormVisible.value?chatFormRoute.value:'');
 const chatWelcome=ref(null);
 let resumeChatAction=null;
 const dialogueAdapter=createWenkangDialogueAdapter({
  openForm:(form,{readOnly})=>{chatProfileOrigin=primary.value==='chat'?route.value:'home';chatFormReadOnly.value=readOnly||form==='disease_baseline'&&Boolean(patient.value.sourcePatientId&&!databaseSession?.browserId);chatFormTrail.go(form);},
  openPage:action=>{ui.sceneReturn??={};ui.sceneReturn[action.route]=primary.value;go(action.route);},
  loginFor:action=>{
   if(accountState.value!=='signed-out')return false;
   resumeChatAction=action;goLogin();return true;
  },
  ask:(text,options)=>sendChat(text,options),
  saveAnalysis:(draft,conversation)=>{
   const receipt=saveClientAnalysis(patient.value.id,draft,conversation);
   patient.value=browserIntake.patient(patient.value.id);
   return receipt;
  },
  reportContext:active=>setReportPageContext(active),
  operationResult:()=>{
   const receipt=reportPageContext&&reportReceiptId;
   setReportPageContext(false);
   return receipt?{type:'report_saved',receipt_ref:receipt}:undefined;
  },
 });
 const go=(target,remember=true)=>{
  if(browserMode&&isDialogue.value){
   if(healthHistoryRoutes.includes(target.split('/')[0])){openBrowserBaseline();return;}
   if(['register',chatProfileRoute,chatProfileForBaselineRoute].includes(target)){openChatProfile({action:'open_profile'});return;}
  }
  const canonical=canonicalPatientRoute(target),targetPrimary=canonical.split('/')[0],originPrimary=route.value.split('/')[0];
  if(remember&&accountRoutes.includes(targetPrimary)&&!accountRoutes.includes(originPrimary))loginReturn.value=route.value;
  if(remember&&originSensitiveRoutes.has(targetPrimary)&&originPrimary!==targetPrimary){ui.returnRoutes??={};ui.returnRoutes[canonical]=route.value;}
  if(remember&&targetPrimary==='questionnaire'&&originPrimary!=='questionnaire')ui.questionnaireReturn=['intake','chat'].includes(originPrimary)?route.value:'home';
  if(remember&&targetPrimary==='capture'&&originPrimary!=='capture'){
   reportChatReturn.value=['chat','intake'].includes(originPrimary)?route.value:'';
   setReportPageContext(true);
  }
  if(remember&&(canonical==='plan'||canonical.startsWith('plan/'))&&!(route.value==='plan'||route.value.startsWith('plan/')))ui.planReturn=route.value;
  location.hash=canonical;route.value=canonical;window.scrollTo({top:0,behavior:'instant'});
 };
 const notice=message=>window.vant.showToast({message:productCopy(message),duration:2300});
 // Small presentation state shared by the three edited views. Never loaded into a business store.
 const ui=reactive({contactDemand:'希望了解本期的执行安排',contactRequest:null,privacyOpen:[],points:680,completed:['medication'],taskRewards:{medication:10},lastTaskReward:null,checkinDaily:{date:'2026-10-26',signed:false,signInReward:10,rewardDialog:false,selectedDate:'2026-10-26',welfareRewards:{}},taskRecordDraft:{values:Object.fromEntries(planFields.map(field=>[field.fieldRefId,field.value])),glucose:'6.8',recordTime:'07:30'},videoViewed:false,videoClaimed:false,sharedLearning:[],pointsReturn:'services',shopProduct:'hardware-demo',shopCategory:'packages'});
 const previewPlan=localPreview&&new URLSearchParams(location.search).get('previewPlan');
 if(['contents','execution','followup'].includes(previewPlan)&&primary.value==='management'&&loggedIn.value)ui.previewPlanRoute='plan/'+previewPlan;
 const goPoints=(origin='services',tab='gifts')=>{ui.pointsReturn=origin;go('points-mall/'+tab);};
 const moduleQuickActions=computed(()=>{
  if(primary.value==='management'){
   if(!loggedIn.value)return [];
   if(patient.value.id!==PATIENT_FULL_CASE.patientId)return [['请健管师帮我定制',()=>go('plan-customization')]];
   return [['我的个人方案',()=>go('plan/contents')],['执行计划',()=>go('plan/execution')],['随访计划',()=>go('plan/followup')]];
  }
  if(primary.value==='education'){
   if(!loggedIn.value)return [['去登录',goLogin]];
   return [['按年／月查记录',()=>go('checkin-history')],['积分换购',()=>goPoints('education')],['抽奖',()=>go('education/lottery')]];
  }
  if(primary.value==='services')return [['购物车',()=>go('shop-cart')],['订单',()=>go('shop-orders')],['积分换购',()=>loggedIn.value?goPoints('services'):go('login')]];
  return loggedIn.value
   ?[['我的档案',()=>go('archive')],['我的报告',()=>go('reports')],['我的订单',()=>go('shop-orders')]]
   :[['登录',()=>go('login')],['注册账号',()=>go('register')]];
 });
 const isRoot=computed(()=>tabs.some(([name])=>name===primary.value));
 const isApprovedPrimary=computed(()=>isRoot.value&&(route.value===primary.value||route.value==='education/lottery'));
 const isNurture=computed(()=>primary.value==='management'||NURTURE_ROUTES.includes(primary.value));
 let chatProfileOrigin='home';
 const openChatProfile=message=>{
  if(message?.action!=='open_profile'||chatBusy.value)return;
  if(browserMode){
   const state=profilePageState();
   if(state.status==='unavailable'){notice('当前无法办理，请稍后再试。');return;}
   chatFormReadOnly.value=state.status==='found';chatFormTrail.go('basic_profile');return;
  }
  if(reportPageContext&&!canUploadOwnReport.value&&message.followUp!=='baseline'){startReportProfile();return;}
  chatProfileOrigin=primary.value==='chat'?route.value:'home';
  go(message.followUp==='baseline'?chatProfileForBaselineRoute:chatProfileRoute);
 };
 const returnToChat=()=>{go(chatProfileOrigin,false);scrollChatEnd();};
 const returnStandaloneReport=()=>{
  const original=reportChatReturn.value;
  if(!original)return;
  reportChatReturn.value='';
  go(original,false);
  scrollChatEnd();
 };
 const startReportProfile=()=>{
  if(browserMode){openChatProfile({action:'open_profile'});return;}
  if(chatBusy.value||canUploadOwnReport.value)return;
  chatProfileOrigin=primary.value==='capture'?reportChatReturn.value||'home':['chat','intake'].includes(primary.value)?route.value:'home';
  reportChatReturn.value='';
  if(loggedIn.value){
   sessionStorage.setItem(patientSessionKey,'0');
   chatGeneration++;
   conversationId='';
   chatTask='';
   preserveChatMessagesOnAccountChange=true;
   loggedIn.value=false;
  }
  go(chatProfileRoute);
 };
 const isDialogue=computed(()=>isModuleChat.value||['home','chat','intake'].includes(primary.value));
 const isGuestShare=computed(()=>['shared-progress','shared-experience'].includes(primary.value));
 const directCareDetail=computed(()=>loggedIn.value&&primary.value==='plan'
  ?careApprovedDetail(route.value,patientCarePlanFor(patient.value.id,patient.value))
  :null);
 const pageTitle=computed(()=>historyRoute.value||sharedDestination.value==='questionnaire'?'健康病史':sharedDestination.value==='education'?'健康教育':primary.value==='plan'?(directCareDetail.value?.title||fullCaseTitle(route.value)):primary.value==='shop-product'&&packages.some(p=>p.id===arg.value)?'服务包子订单':isRoot.value&&(route.value===primary.value||route.value==='education/lottery')?(primary.value==='home'?'华溯问康':tabs.find(([name])=>name===primary.value)[1]):primary.value==='report'&&arg.value==='robot'?(route.value.split('/')[2]?'检测报告':'线下门店检测报告'):titles[primary.value]||'华溯健康');
 const needsLogin=computed(()=>!loggedIn.value&&!['home','chat','intake','mine','services','management-intro','service-detail','external-shop','health-topic','day-demo','login','register','privacy','hospital','detection','accompany','help','team','shared-progress','shared-experience'].includes(primary.value));
 const activeTab=computed(()=>{
  if(!loggedIn.value)return 'mine';
  if(contactChatOrigin.value)return contactChatOrigin.value;
  if(isRoot.value)return primary.value;
  if(primary.value==='my-devices'||['redemption-records','redemption-record'].includes(primary.value))return 'mine';
  if(['points-mall','redeem-detail','redeem-confirm','redeem-result'].includes(primary.value))return ['education','mine','services'].includes(ui.pointsReturn)?ui.pointsReturn:'services';
  if(['checkin-history','checkin-day','checkin-record'].includes(primary.value))return 'education';
  if(primary.value==='management-intro')return 'home';
  if(NURTURE_ROUTES.includes(primary.value))return 'management';
  if(primary.value==='assessment-reports'&&arg.value==='latest')return 'mine';
  if(experienceRoutes.has(primary.value))return ['service-referral','family-center','family-members','family-invite','family-brief','family-arrangements','family-relay','family-album','care-center','care-preferences','message-center','message-detail','appointments','appointment-detail','appointment-book','points-history','learning-records'].includes(primary.value)?'mine':'management';
  if(primary.value==='progress-share')return arg.value==='checkin'?'education':'mine';
  if(['plan','standard-plan','assessment','plan-execution','followup-plan','plan-customization'].includes(primary.value))return 'management';
  if(['checkin-detail','checkin-questionnaire','learning-list','learning-content','learn','lesson','game-list','game','reminders','record-history','medication-reminders','followup'].includes(primary.value))return 'education';
  if(shopRoutes.has(primary.value)||['service-detail','external-shop'].includes(primary.value))return 'services';
  if(wenkangRoutes.has(primary.value)||['intake','reports','report','health-topic','day-demo','chat'].includes(primary.value))return 'home';
  return 'mine';
 });
 const back=()=>{
  if(historyRoute.value){browserFormReturn();return;}
  if(contactChatOrigin.value){go(contactChatOrigin.value,false);return;}
  if(primary.value==='plan-versions'&&arg.value){go('plan-versions');return;}
  if(accountRoutes.includes(primary.value)){const target=loginReturn.value||'mine';loginReturn.value='';ui.mineResumeAfterLogin=null;ui.shopResumeAfterLogin=null;resumeChatAction=null;go(target,false);return;}if(ui.sceneReturn?.[route.value]){const origin=ui.sceneReturn[route.value];delete ui.sceneReturn[route.value];go(origin,false);nextTick(()=>dialogueAdapter.returned());return;}if(isChatProfileRoute(route.value)){returnToChat();return;}const p=primary.value,returnRoute=ui.returnRoutes?.[route.value];if(p==='capture'&&reportChatReturn.value){returnStandaloneReport();return;}if(originSensitiveRoutes.has(p)&&returnRoute){go(returnRoute,false);return;}if(p==='management-intro'){go('home');return;}if(p==='questionnaire'&&ui.questionnaireReturn){go(ui.questionnaireReturn,false);return;}if(p==='plan'){const pieces=route.value.split('/'),rootPlan=pieces.length===1||pieces.length===2&&['contents','overview','execution','followup'].includes(pieces[1]);go(rootPlan?(ui.planReturn||'management'):pieces[1]==='care-module'?'plan/contents':fullCaseBack(route.value));return;}if(p==='checkin-history'){go('education');return;}if(p==='checkin-day'){go('checkin-history');return;}if(p==='checkin-record'){go('education');return;}if(p==='redemption-records'){go('mine');return;}if(p==='redemption-record'){go('redemption-records');return;}if(['redeem-detail','redeem-confirm','redeem-result'].includes(p)){go('points-mall/gifts');return;}if(p==='my-devices'){go(arg.value?'my-devices':'mine');return;}if(p==='shop-address'){go('shop-checkout');return;}if(p==='shop-pay'){go('shop-order/'+arg.value);return;}if(p==='shop-external'){go(ui.shopMock?.externalDraft?.returnRoute||'services');return;}if(p==='care-package'){go('management');return;}if(p==='care-service-records'){go('care-package/'+encodeURIComponent(arg.value));return;}if(p==='hospital'&&(['services','shop-split','shop-checkout'].includes(arg.value)||arg.value.startsWith('shop-product/'))){go(arg.value);return;}if(p==='detection'){go(route.value.split('/').length>2?'detection/'+arg.value:'home');return;}if(p==='report'&&['device','constitution'].includes(arg.value)&&route.value.split('/')[2]){go('report/'+arg.value);return;}if(p==='accompany-history'){go('accompany');return;}if(wenkangRoutes.has(p)){go(arg.value?p:'home');return;}if(experienceRoutes.has(p)){go(({'service-renewal':'mine','service-referral':'mine','family-center':'mine','care-center':'mine','weekly-report':'health-reports','phase-report':'health-reports','report-share':'health-reports','service-event':'service-calendar','feedback-detail':'feedback-center','feedback-new':'feedback-center','message-detail':'message-center','appointment-detail':'appointments','appointment-book':'appointments','appointments':'mine','learning-records':'mine','plan-versions':'service-records','message-center':'mine','points-history':'mine','service-material':'service-materials','service-voice':'service-voices','stage-report':'stage-reports','assessment-reports':arg.value==='latest'?'mine':arg.value?'assessment-reports':'management','family-invite':'family-members','family-members':'family-center','family-brief':'family-center','family-arrangements':'family-center','family-relay':'family-center','family-album':'family-center','care-preferences':'care-center','family-activity':'family-center','service-story':'service-stories'})[p]||'management');return;}if(p==='progress-share'){go(arg.value==='checkin'?'education':'mine');return;}if(p==='shared-experience'){go('shared-progress');return;}if(p==='report'&&arg.value==='robot'&&route.value.split('/')[2]){go('report/robot');return;}if(p==='points-mall'){go(ui.pointsReturn);return;}if(p==='shop-split'){go('services');return;}if(p==='shop-checkout'){go(ui.shopMock?.checkoutReturn||'shop-product/'+ui.shopProduct);return;}if(p==='shop-order'){go('shop-orders');return;}if(['shop-cart','shop-orders','shop-result'].includes(p)){go('services');return;}go(({'plan-execution':'management','followup-plan':'management','plan-customization':'management','checkin-questionnaire':'education','shop-product':'services','checkin-detail':'education','learning-list':'education','learning-content':'learning-list','game-list':'education',game:'game-list',reminders:'education',lesson:'learn',learn:'education',today:'education',plan:'management','standard-plan':'management',assessment:'management',followup:'education','record-history':'education','medication-reminders':'education',report:'reports',booking:'accompany','booking-review':'booking','service-detail':'services','external-shop':'services','order-detail':'orders',profile:'mine','profile-edit':'profile',archive:'mine',login:'mine',register:'mine',chat:(chatOrigin.value.origin||'home'),'health-topic':'home','day-demo':'home'})[p]||activeTab.value);};
 const openExternal=async kind=>{if(kind==='shop'){go('services');return;}const url=PREVIEW_EXTERNAL_LINKS[kind];if(!url){await window.vant.showDialog({title:kind==='hospital'?'就医指引':'健康商城',message:kind==='hospital'?'在线院方服务暂不可用。您可以前往正规医疗机构就医，或请健康管理师协助整理已有资料、安排陪诊。':'在健康商城查看商品、规格和订单。',confirmButtonText:'知道了'});return;}try{await window.vant.showConfirmDialog({title:kind==='hospital'?'前往互联网医院':'前往独立商城',message:'将打开外部平台，不会自动传送您的健康资料。',confirmButtonText:'继续前往',cancelButtonText:'留在这里'});window.location.assign(url);}catch{}};
 const logout=async()=>{
  try{
   await window.vant.showConfirmDialog({title:'退出登录',message:'退出当前账号？',confirmButtonText:'退出',cancelButtonText:'取消'});
   if(localHealth){
    const patientId=databaseSession?.id;
    clearDatabaseSession();
    if(patientId)void localHealthRequest('patient-session',{method:'DELETE',patientId}).catch(()=>{});
   }
   sessionStorage.setItem(patientSessionKey,'0');sessionStorage.setItem(knownAccountKey,'1');knownAccount.value=true;
   if(browserMode){localStorage.removeItem(INTAKE_PATIENT_KEY);sessionStorage.removeItem('browser-intake-conversation');patient.value=guestPatient();}
   clearPreviewState();loginReturn.value='';ui.mineResumeAfterLogin=null;ui.shopResumeAfterLogin=null;loggedIn.value=false;go('mine',false);
  }catch{}
 };
 const chatVisible=ref(false),voiceVisible=ref(false),dictationVisible=ref(false);
 const humanChatVisible=ref(false),accompanyWecomVisible=ref(false);
 const {visible:humanChatPageVisible,go:showHumanChatPage,back:backFromHumanChatPage}=usePatientPageTrail(ref(null));
 const openHumanChatPage=()=>showHumanChatPage('human-chat');
 const openAccompanyWecom=()=>{voiceVisible.value=false;chatVisible.value=false;dictationVisible.value=false;accompanyWecomVisible.value=true;};
 const aiPageContext=computed(()=>({title:titles[primary.value]||'当前页面',origin:route.value,...(aiPageContexts[primary.value]||{description:'可以一起了解当前页面的记录与服务安排。',route:route.value,label:'返回当前页面'})}));
 const chatOrigin=ref(aiPageContext.value);
 const openChat=()=>{if(!isDialogue.value)chatOrigin.value=aiPageContext.value;voiceVisible.value=false;dictationVisible.value=false;chatVisible.value=false;go('chat');};
 const openModuleChat=()=>{
  modulePageScroll=window.scrollY;
  moduleActionsVisible.value=false;
  moduleChatVisible.value=true;
  nextTick(()=>window.scrollTo({top:0,behavior:'instant'}));
 };
 const closeModuleChat=()=>{
  moduleHistoryVisible.value=false;
  selectedHistory.value=null;
  moduleChatVisible.value=false;
  dictationVisible.value=false;
  nextTick(()=>window.scrollTo({top:modulePageScroll,behavior:'instant'}));
 };
 const moduleChatRoute={management:'chat/care',mine:'chat/mine'};
 const returnToCurrentChat=source=>{
  if(moduleChatRoute[source])go(moduleChatRoute[source],false);
  moduleHistoryVisible.value=false;
  selectedHistory.value=null;
  scrollChatEnd();
 };
 const openHistoryConversation=async (conversation,source)=>{
  const destination=({'问康':'chat','养护':'chat/care','我的':'chat/mine','商城':'chat/shop','打卡':'chat/checkin'})[conversation.module]||moduleChatRoute[source];
  if(destination){go(destination,false);await nextTick();}
  if(conversation.local||conversation.messages?.length){
   archiveConversation();chatGeneration++;conversationId=conversation.local?conversation.id:'';chatMessages.value=JSON.parse(JSON.stringify(conversation.messages));chatTask='';chatBusy.value=false;
   sessionStorage.setItem('browser-intake-conversation',conversationId);selectedHistory.value=null;moduleHistoryVisible.value=false;return;
  }
  selectedHistory.value=conversation;
  moduleHistoryVisible.value=false;
  nextTick(()=>window.scrollTo({top:0,behavior:'instant'}));
 };
 const openVoice=()=>{if(!voiceVisible.value&&!chatVisible.value)chatOrigin.value=aiPageContext.value;chatVisible.value=false;dictationVisible.value=false;voiceVisible.value=true;};
 const openHumanChat=()=>{
  voiceVisible.value=false;
  chatVisible.value=false;
  dictationVisible.value=false;
  humanChatVisible.value=true;
 };
 const finishDictation=()=>{chatInput.value=({mine:'我想看看最近的血糖记录',management:'我想了解我的个人方案',education:'我想知道今天有哪些提醒',services:'我想了解健康管理服务'})[primary.value]||'我想了解今天的安排';dictationVisible.value=false;if(!isDialogue.value)openChat();};
 const openDictation=()=>{if(dictationVisible.value){finishDictation();return;}if(!chatVisible.value)chatOrigin.value=aiPageContext.value;voiceVisible.value=false;dictationVisible.value=true;};
 const askAi=(text,options)=>{if(isDialogue.value){sendChat(text,options);return;}openChat();nextTick(()=>sendChat(text,options));};
 const showQuickPhrases=computed(()=>(primary.value==='home'||!isDialogue.value)&&!isGuestShare.value&&!shopRoutes.has(primary.value)&&!['services','login','register','plan'].includes(primary.value));
 const followChatAction=target=>target==='human-chat'?openHumanChat():target==='intake'?openChatProfile({action:'open_profile'}):go(target);
 const previewContext={go,notice,patient,loggedIn,accountState,goLogin:target=>goLogin(target),logout,openHospital:()=>go('hospital'),openChat,openHumanChat,openHumanChatPage,openAccompanyWecom,askAi,openChatProfile,openBrowserBaseline:()=>openBrowserBaseline(),ui,goPoints,
  recordContactRequest:()=>recordContactRequest(),openExternal,dialogueAdapter,
  saveDeviceBindings:devices=>{
   const db=readBrowserDb(),row=db.patients.find(p=>p.id===patient.value.id);
   if(!row)throw Error('暂时无法保存本人设备');
   row.devices=devices;saveBrowserDb(db);patient.value={...row};
  },
  saveAccountProfile:async values=>{
   const body={name:String(values.name||'').trim(),sex:values.sex,phone:String(values.phone||'').trim()};
   if(!body.name||!body.phone)throw Error('请填写姓名和联系方式');
   if(patient.value.sourcePatientId)return saveDatabaseProfile(body);
   if(browserMode){const db=readBrowserDb(),row=db.patients.find(p=>p.id===patient.value.id);if(!row)throw Error('暂时无法保存本人资料');Object.assign(row,body,{gender:body.sex});saveBrowserDb(db);patient.value={...row};return row;}
   const updated=hasChatAccount()?await patientRequest('profiles/'+encodeURIComponent(patient.value.id),{method:'PATCH',body}):await saveDemoProfile(patient.value.id,body,profileIdentity);acceptProfile(updated);return updated;
  },
  loadQuestionnaire:()=>questionnaireRequest(),
  saveQuestionnaire:body=>questionnaireRequest({method:'POST',body}),
  setReportPageContext:value=>setReportPageContext(value),
  setReportDraftStep:step=>setReportDraftStep(step),
  resumeReportConversation:()=>scrollChatEnd(),ownReportRows:()=>ownReportRows.value,reportCategories:reportRows,
  canUploadOwnReport,startReportProfile,
  saveReport:(body,candidateNotes)=>saveReport(body,candidateNotes)};
 provide('previewContext',previewContext);
 const currentTopic=computed(()=>topics[arg.value]||topics.pressure),currentPackage=computed(()=>packages.find(x=>x.id===arg.value)||packages[0]);
 const uploadedReports=ref([]),reportIndexLoading=ref(false);
 const browserReports=createBrowserReportStore({read:readBrowserDb,write:saveBrowserDb,currentId:()=>browserIntake.currentId()});
 onUnmounted(()=>browserReports.release());
 let reportIndexGeneration=0,reportAccountGeneration=0;
 const ownReportRows=computed(()=>{
  if(!loggedIn.value)return [];
  const ownUploads=uploadedReports.value.filter(row=>!row.customerId||row.customerId===patient.value.id);
  return [...new Map([...patientShowcaseReportRows(patient.value),...ownUploads].map(row=>[row.id,row])).values()]
   .sort((a,b)=>b.date.localeCompare(a.date));
 });
 provide('patientMemberData',createPatientMemberData(previewContext,{back}));
 const visibleReportRows=computed(()=>loggedIn.value&&!browserMode&&!hasChatAccount()&&patient.value.id!==REPORT_CUSTOMER_ID
  ?[...ownReportRows.value,...reportRows]:ownReportRows.value);
 const currentReport=computed(()=>visibleReportRows.value.find(x=>x.id===arg.value)||null);
 const profile=reactive({name:'',sex:'',phone:''}),profileReady=ref(false),profileBusy=ref(false),profileError=ref('');
 const goLogin=(target)=>{loginReturn.value=typeof target==='string'?target:route.value;go('login',false);};
 const switchAccountMode=mode=>{if(accountRoutes.includes(mode))go(mode,false);};
 const enterAccount=()=>{
  sessionStorage.setItem(patientSessionKey,'1');sessionStorage.setItem(knownAccountKey,'1');knownAccount.value=true;loggedIn.value=true;
  clearPreviewState();loginReturn.value='';ui.mineResumeAfterLogin=null;ui.shopResumeAfterLogin=null;resumeChatAction=null;go('home',false);
 };
 const clearDatabaseSession=()=>{
  profileGeneration++;
  databaseSession=null;
  databaseLookupPhone='';
  sessionStorage.removeItem(localHealthSessionKey);
 };
 const acceptDatabaseProfile=(data,browserPatient)=>{
  const browserId=browserPatient?.id||'';
  const id=browserId||data.id;
  const plan=data.mySqlPlan;
  databaseSession={id:data.id,browserId};
  sessionStorage.setItem(localHealthSessionKey,data.id+':'+browserId);
  if(browserId)localStorage.setItem(INTAKE_PATIENT_KEY,browserId);
  else localStorage.removeItem(INTAKE_PATIENT_KEY);
  patient.value={
   ...browserPatient,...data,id,
   cycle:{id:plan?.cycleId||String(plan?.id||''),planId:plan?.id||'',start:plan?.start||'',end:plan?.end||'',
    state:Number(plan?.statusCode)===2?'管理中':Number(plan?.statusCode)===4?'已结束':'待建档'},
  };
  Object.assign(profile,{name:data.name??'',sex:data.sex??'',phone:data.phone??''});
  profileReady.value=true;
  return patient.value;
 };
 const saveDatabaseProfile=async body=>{
  const session=databaseSession,generation=++profileGeneration;
  if(!session||!loggedIn.value)throw Error('请先登录。');
  const result=await localHealthRequest('patient',{method:'PATCH',body,patientId:session.id});
  if(generation!==profileGeneration||!loggedIn.value||result?.patient?.id!==session.id)
   throw Error('暂时无法保存本人资料');
  return acceptDatabaseProfile(result.patient,browserIntake.patient(session.browserId));
 };
 const login=async({phone})=>{
  if(browserMode){
   const db=readBrowserDb();
   const matches=db.patients.filter(row=>String(row.phone||'').trim()===phone);
   const matched=(patientShowcaseDemo&&matches.find(row=>row.id===MOBILE_SHOWCASE_ID))||matches[0];
   if(localHealth){
    const generation=++profileGeneration;
    databaseLookupPhone=phone;
    try{
     const result=await localHealthRequest('patient-session',{method:'POST',body:{phone}});
     if(generation!==profileGeneration)return;
     if(result?.patient?.phone===phone){
      acceptDatabaseProfile(result.patient,matched);
      enterAccount();notice('已进入账号');return;
     }
    }catch(error){
     if(generation!==profileGeneration)return;
     if(!matched&&error.status!==404){notice(error.message);return;}
    }
    clearDatabaseSession();
    databaseLookupPhone=phone;
   }
   if(!matched)return notice('此手机号暂无档案，请先注册。');
   if(patientShowcaseDemo&&matched.id===MOBILE_SHOWCASE_ID)saveBrowserDb(db);
   localStorage.setItem(INTAKE_PATIENT_KEY,matched.id);patient.value={...matched};
  }
  enterAccount();notice('已进入账号');
 };
 const finishAccountRegistration=receipt=>{
  const created=browserIntake.patient(receipt.customerId);
  if(!created)return;
  patient.value=created;enterAccount();notice('建档已保存');
 };
 let profileGeneration=0;
 let patientSessionClosing=Promise.resolve();
 const profileIdentity={terminal:'patient',accountCode:'mobile-diabetes-preview'};
 const patientRequest=async(path,{method='GET',body}={})=>{
  const response=await fetch('/api/demo/'+path,{method,credentials:'same-origin',headers:{'X-Demo-Terminal':'patient',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
  const payload=await response.json();
  if(!response.ok)throw new DemoDataError(payload.error?.message,payload.error?.code,response.status);
  return payload.data;
 };
 const questionnaireRequest=options=>hasChatAccount()
  ? patientRequest('intake/questionnaire',options)
  : demoRequest('intake/questionnaire',{...profileIdentity,...options});
 const reportRequest=options=>patientRequest('intake/report',options);
 const reportForDisplay=(report,candidateFields=[])=>{
  const id=String(report?.id||'');
  if(!/^[\da-z_-]+$/i.test(id)||report.originalUrl!=='/api/demo/intake/report/'+id+'/original')return null;
  return {id,title:report.title,date:report.reportDate,source:'本人提供',detail:'报告资料已记录，待健康管理师核对',
   fileUrl:report.originalUrl,fileName:report.fileName,fileType:report.mimeType,candidateFields};
 };
 const loadReportRows=async()=>{if(browserMode){if(!canUploadOwnReport.value)return;const id=patient.value.id;try{const rows=await browserReports.list(id);if(patient.value.id===id)uploadedReports.value=rows;}catch{if(patient.value.id===id)uploadedReports.value=[];}return;}
  if(!canUploadOwnReport.value||!['reports','report'].includes(primary.value))return;
  const generation=++reportIndexGeneration;
  reportIndexLoading.value=true;
  try{
   const result=await reportRequest();
   if(generation!==reportIndexGeneration||!loggedIn.value)return;
   const previous=new Map(uploadedReports.value.map(report=>[report.id,report]));
   uploadedReports.value=result.reports.map(report=>reportForDisplay(report,previous.get(String(report.id))?.candidateFields)).filter(Boolean);
  }catch{
   if(generation===reportIndexGeneration)notice('暂时无法读取报告，请稍后重试。');
  }finally{
   if(generation===reportIndexGeneration)reportIndexLoading.value=false;
  }
 };
 const saveReport=async(body,candidateNotes)=>{
  if(!canUploadOwnReport.value)throw new Error('请先建立本人档案，再上传报告。');
  const generation=reportAccountGeneration;
  const contextGeneration=reportContextGeneration;
  const result=browserMode?null:await reportRequest({method:'POST',body});
  const row=browserMode?await browserReports.save(patient.value.id,body,candidateNotes):result.status==='archived'&&reportForDisplay(result.report,candidateNotes);
  if(!row||generation!==reportAccountGeneration||!loggedIn.value)throw new Error('暂时无法保存，请稍后重试。');
  if(reportPageContext&&contextGeneration===reportContextGeneration){
   reportDraftStep='';
   reportReceiptId=row.id;
  }
  reportIndexGeneration++;
  reportIndexLoading.value=false;
  uploadedReports.value=[row,...uploadedReports.value.filter(item=>item.id!==row.id)];
  return row;
 };
 const acceptProfile=data=>{
  Object.assign(profile,{name:data.name??'',sex:data.sex??'',phone:data.phone??''});
  const current=hasChatAccount()?{id:data.customerCode??data.id,age:data.age,manager:'',managementDirections:[]}:patient.value;
  patient.value={...current,...profile};profileReady.value=true;
 };
 const loadBrowserProfile=async()=>{
  const session=databaseSession;
  if(!loggedIn.value&&!session)return;
  const localPatient=browserIntake.patient(session?.browserId||browserIntake.currentId());
  if(localPatient&&!patient.value.sourcePatientId){patient.value=localPatient;profileReady.value=true;}
  if(!localHealth||profileBusy.value)return;
  const phone=String(localPatient?.phone||'').trim();
  if(!session&&(!phone||phone===databaseLookupPhone))return;
  const generation=++profileGeneration;
  try{
   databaseLookupPhone=phone;
   const openSession=()=>localHealthRequest('patient-session',{method:'POST',body:{phone}});
   const result=session?await localHealthRequest('patient',{patientId:session.id}).catch(error=>{
    if(error.status===401&&phone)return openSession();
    throw error;
   }):await openSession();
   if(generation!==profileGeneration)return;
   if(session?result?.patient?.id!==session.id:result?.patient?.phone!==phone)return;
   acceptDatabaseProfile(result.patient,localPatient);
   loggedIn.value=true;
  }catch(error){
   if(generation===profileGeneration&&!loggedIn.value&&[401,404].includes(error.status))clearDatabaseSession();
  }
 };
 const loadProfile=async()=>{if(browserMode)return loadBrowserProfile();if(!loggedIn.value||profileBusy.value)return;const generation=++profileGeneration;profileError.value='';profileReady.value=false;try{const data=hasChatAccount()?(await patientRequest('session')).profile:await readDemoProfile(patient.value.id,profileIdentity);if(data&&generation===profileGeneration&&loggedIn.value)acceptProfile(data);}catch(error){if(generation===profileGeneration)profileError.value=error.message;}};
 const saveProfile=async()=>{if(profileBusy.value||!profileReady.value)return;++profileGeneration;profileBusy.value=true;profileError.value='';const body=Object.fromEntries(Object.entries(profile).map(([k,v])=>[k,v===''?null:v]));try{if(patient.value.sourcePatientId)await saveDatabaseProfile(body);else{const data=hasChatAccount()?await patientRequest('profiles/'+encodeURIComponent(patient.value.id),{method:'PATCH',body}):await saveDemoProfile(patient.value.id,body,profileIdentity);acceptProfile(data);}go('profile');notice('资料已保存');}catch(error){profileError.value=error.message+'，输入已保留';}finally{profileBusy.value=false;}};
 watch(primary,value=>{
  if(['profile','profile-edit','mine'].includes(value))void loadProfile();
  if(value==='capture'&&!reportPageContext)setReportPageContext(true);
 });
 watch(route,()=>{void loadReportRows();});
 watch(loggedIn,value=>{if(value)void loadProfile();else{++profileGeneration;profileReady.value=false;if(!browserMode)patientSessionClosing=closeDemoSession('patient');}});
 watch(loggedIn,()=>{
  reportAccountGeneration++;
  reportIndexGeneration++;
  reportIndexLoading.value=false;
  browserReports.release();uploadedReports.value=[];
  setReportPageContext(primary.value==='capture');
  void loadReportRows();
 });
 onMounted(()=>{void loadProfile();void loadReportRows();});
 const formValues=reactive(Object.fromEntries(questionFields.map(x=>[x.indicatorId,String(x.value)]))),selectedFile=ref('');
 const fileSelected=e=>{selectedFile.value=e.target.files?.[0]?.name||'';};
 const booking=reactive({name:patient.value.name,phone:patient.value.phone,date:'2026-10-30',time:'上午',place:'',remark:'',useEntitlement:true});
 watch(()=>patient.value.id,()=>{Object.assign(booking,{name:patient.value.name,phone:patient.value.phone,place:'',remark:''});});
 const archivePastPlan=computed(()=>loggedIn.value&&patientCarePlanFor(patient.value.id,patient.value,{history:true}));
 const archivePlan=computed(()=>patient.value.id===PATIENT_FULL_CASE.patientId&&!patient.value.sourcePatientId?PATIENT_FULL_CASE:
  loggedIn.value&&(patientCarePlanFor(patient.value.id,patient.value)||archivePastPlan.value));
 const accompanyRights=computed(()=>{route.value;return patientAccompanyRights(patient.value.id);});
 const restoredBrowserChat=()=>{try{const saved=JSON.parse(sessionStorage.getItem('browser-intake-chat')||'null');return saved?.conversationId===sessionStorage.getItem('browser-intake-conversation')&&Array.isArray(saved?.messages)?saved.messages:[];}catch{return [];}};
 const consent=ref(false),chatInput=ref(''),chatMessages=ref(browserMode?restoredBrowserChat():[]),chatScroll=ref(null);
 const chatRequest=ref(null);
 const chatBusy=computed(()=>chatRequest.value!==null);
 const refreshingSuggestions=computed(()=>chatRequest.value==='suggestions_requested');
 const currentChatTitle=computed(()=>chatMessages.value.find(item=>item.role==='user')?.text||chatMessages.value[0]?.text||'');
 const savedConversations=ref(JSON.parse(sessionStorage.getItem('wenkang-conversations')||'[]'));
 const historyGroups=computed(()=>{
  const owner=loggedIn.value?patient.value.id:'browser-visitor';
  const local=savedConversations.value.filter(thread=>thread.owner===owner);
  if(primary.value==='mine'||contactChatOrigin.value==='mine'){
   const storageKey='patient-mine-chat-v1:'+(patient.value.id||'browser-visitor');
   const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');
   const previous=saved?.history||[];
   if(saved?.messages?.length)previous.unshift({id:saved.id,title:saved.messages.find(message=>message.role==='user')?.text||'我的对话',messages:saved.messages});
   local.push(...previous.map((thread,index)=>({...thread,id:'mine-history-'+index,module:'我的'})));
  }
  const groups=local.length?[{day:'历史对话',conversations:local}]:[];
  return [...groups,...(loggedIn.value&&patient.value.id===PATIENT_FULL_CASE.patientId?patientChatHistory:[])];
 });
 watch(historyGroups,()=>{selectedHistory.value=null;moduleHistoryVisible.value=false;});
 let conversationId=browserMode?(sessionStorage.getItem('browser-intake-conversation')||''):'',chatGeneration=0,preserveChatMessagesOnAccountChange=false,chatTask='';
 const archiveConversation=()=>{
  if(!chatMessages.value.length)return;
  const id=conversationId||crypto.randomUUID();
  const thread={id,owner:loggedIn.value?patient.value.id:'browser-visitor',local:true,module:({'management':'养护','mine':'我的','services':'商城','education':'打卡'})[contactChatOrigin.value]||'问康',time:new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}),title:currentChatTitle.value,messages:JSON.parse(JSON.stringify(chatMessages.value))};
  savedConversations.value=[thread,...savedConversations.value.filter(item=>item.id!==id)];
  sessionStorage.setItem('wenkang-conversations',JSON.stringify(savedConversations.value));
 };
 const newConversation=(destination='home')=>{
  if(chatBusy.value)return;
  archiveConversation();chatGeneration++;conversationId='';chatTask='';reportPageContext='';selectedHistory.value=null;chatMessages.value=[];chatInput.value='';chatWelcome.value=null;
  sessionStorage.removeItem('browser-intake-conversation');
  go(contactChatOrigin.value?route.value:moduleChatRoute[destination]||'home');
  if(contactChatOrigin.value!=='mine')nextTick(()=>loadChatWelcome());
 };
 if(browserMode)watch(chatMessages,messages=>{try{sessionStorage.setItem('browser-intake-chat',JSON.stringify({conversationId,messages}));}catch{}},{deep:true});
 let reportPageContext=primary.value==='capture'?'report_upload':'',reportReceiptId='',reportDraftStep='';
 let reportContextGeneration=0;
 const setReportPageContext=active=>{
  reportContextGeneration++;
  reportPageContext=active?'report_upload':'';
  reportReceiptId='';
  reportDraftStep='';
  if(active)chatTask='';
 };
 const setReportDraftStep=step=>{
  if(!reportPageContext)return;
  reportDraftStep=step==='file_selected'||step==='upload_failed'?step:'';
  reportReceiptId='';
 };
 watch(loggedIn,()=>{if(preserveChatMessagesOnAccountChange){preserveChatMessagesOnAccountChange=false;return;}chatGeneration++;conversationId='';chatTask='';chatMessages.value=[];chatInput.value='';chatRequest.value=null;});
 const recordContactRequest=()=>{try{const db=readBrowserDb(),row=submitContactRequest(db,{patientId:loggedIn.value?patient.value.id:'',sessionRef:browserIntake.owner(),text:ui.contactDemand});saveBrowserDb(db);ui.contactRequest={content:row.text,owner:row.owner,time:row.date,status:row.status};notice('联系请求已提交');return row;}catch(error){notice(error.message);return false;}};
 const onDockInput=value=>{chatInput.value=String(value||'');if(chatInput.value.trim()&&!isDialogue.value)openChat();};
 const scrollChatEnd=()=>nextTick(()=>{const el=chatScroll.value;if(chatVisible.value&&el)el.scrollTop=el.scrollHeight;else if(isDialogue.value)window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"});});
 const clearProfileActions=()=>{
  for(const message of chatMessages.value)if(message.action==='open_profile')message.action=undefined;
 };
 const sendChat=async(text,{displayUser=true,entry,launch,operationEvent,dialogueEvent,fromCare=false}={})=>{
  const clean=String(text||chatInput.value).trim();if(!clean||chatBusy.value)return;
  if(fromCare&&contactChatOrigin.value!=='management')go('chat/care',false);
  const productIntro=dialogueEvent==='product_intro_requested'
   ?({'chat/care':'care','chat/mine':'mine'})[route.value]||true
   :false;
  if(entry)chatTask=entry;
  if(entry)setReportPageContext(false);
  if(entry==='profile')clearProfileActions();
  const generation=chatGeneration;
  const signedIn=loggedIn.value;
  const sentAt=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});
  const signedRequest={...profileIdentity,method:'POST',body:{query:clean,conversationId,signedIn,
   ...(entry&&{entry}),...(chatTask&&{mode:chatTask}),...(reportPageContext&&{pageContext:reportPageContext}),
   ...(reportPageContext&&reportReceiptId&&{reportReceiptId}),...(reportPageContext&&reportDraftStep&&{reportDraftStep})}};
  const refreshSuggestions=dialogueEvent==='suggestions_requested';
  chatRequest.value=dialogueEvent||'chat';
  if(displayUser)chatMessages.value.push({role:'user',text:clean,sentAt});
  if(!refreshSuggestions){if(!productIntro)chatInput.value='';scrollChatEnd();}
  let streamMessage;
  try{
   let result;
   const presentation=['conversation_started','suggestions_requested'].includes(dialogueEvent);
   if(browserMode)result=await browserIntakeChat({query:clean,conversationId,entry,launch,operationEvent,dialogueEvent,agentDriven:['home','chat'].includes(primary.value)||dialogueEvent==='analysis_requested',...(primary.value==='management'?{scene:'management'}:{}),onDelta:text=>{
    if(generation!==chatGeneration)return;
    if(presentation)return;
    if(!streamMessage){chatMessages.value.push({role:'assistant',text:'',sentAt});streamMessage=chatMessages.value.at(-1);scrollChatEnd();}
    streamMessage.text+=text;
   }});
   else if(signedIn&&!hasChatAccount())result=await demoRequest('intake/chat',signedRequest);
   else{
    if(!signedIn)await patientSessionClosing;
    result=await patientRequest('intake/chat',{method:'POST',body:signedRequest.body});
   }
   if(generation!==chatGeneration)return;
   conversationId=result.conversationId||'';if(browserMode)sessionStorage.setItem('browser-intake-conversation',conversationId);
   if(result.presentation){
    chatWelcome.value=refreshSuggestions&&chatWelcome.value?{...chatWelcome.value,questions:result.presentation.questions}:result.presentation;
    return;
   }
   if(refreshSuggestions)return;
   let action;
   if(result.action==='open_profile')action=result.action;
   if(result.action==='open_questionnaire')action=result.action;
   if(browserMode&&result.action==='open_baseline')action=result.action;
   if(result.action==='upload_report')action=result.action;
   const followUp=action==='open_profile'&&result.followUp==='baseline'?'baseline':undefined;
   const destination=productIntro
    ?{productIntro}
    :result.uiActions?{uiActions:result.uiActions}:!action&&result.entry?result.entry:{};
   const answer=productIntro
    ?new Intl.Segmenter('zh-CN',{granularity:'sentence'}).segment(result.answer).containing(0)?.segment.trim()||result.answer
    :result.answer;
   const actionLabel=action?result.actionLabel:undefined;
   if(streamMessage)Object.assign(streamMessage,{text:answer,action,actionLabel,followUp,...destination});
   else chatMessages.value.push({role:'assistant',text:answer,sentAt,action,actionLabel,followUp,...destination});
   return result;
  }catch(error){
   if(generation!==chatGeneration)return;
   if(error.code==='CHAT_SESSION_CHANGED')conversationId='';
   const text=error.code==='CHAT_SESSION_CHANGED'?error.message:'健康管家暂时无法回复，请稍后重试。';
   if(refreshSuggestions||(browserMode&&['home','chat'].includes(primary.value))){notice(text);}
   else if(streamMessage)Object.assign(streamMessage,{text,action:undefined});
   else chatMessages.value.push({role:'assistant',text,sentAt});
  }finally{if(generation===chatGeneration){chatRequest.value=null;if(!refreshSuggestions)scrollChatEnd();}}
 };
 const loadChatWelcome=(refresh=false)=>{
  if(!browserMode||chatBusy.value||(!refresh&&(selectedHistory.value||chatWelcome.value||chatMessages.value.length)))return;
  const prompt=refresh?'请结合当前对话换一组三个引导话题。':contactChatOrigin.value==='management'?'请开始本轮健康对话。':'请开始本轮健康对话。开场白只写一句温暖的问候，含称呼不超过28个汉字，适合手机端约一行半，不展开说明。';
  return sendChat(contactChatOrigin.value==='management'?prompt+'当前是养护对话，请围绕本人方案、健康报告、日常执行及随访。':prompt,
   {displayUser:false,dialogueEvent:refresh?'suggestions_requested':'conversation_started'});
 };
 const loadChatProfile=async()=>{
  if(!loggedIn.value){
   await patientSessionClosing;
   return patientRequest('intake/context?signedIn=false');
  }
  if(hasChatAccount())return patientRequest('intake/context');
  return demoRequest('intake/context',profileIdentity);
 };
 const saveChatProfile=async fields=>{
  const sourceRoute=route.value;
  const guest=!loggedIn.value;
  if(guest)await patientSessionClosing;
  const request={method:'POST',body:{...fields,...(guest?{signedIn:false,conversationId}:{})}};
  const result=guest||hasChatAccount()
   ? await patientRequest('intake/profile',request)
   : await demoRequest('intake/profile',{...profileIdentity,...request});
  if(result?.status!=='archived'||(guest&&result.registered!==true))throw new Error('暂时无法保存，请重试。');
  if(result.registered){
   sessionStorage.setItem(chatAccountKey,'1');
   sessionStorage.setItem(patientSessionKey,'1');
   patient.value={id:result.customerId,name:fields.name,age:Number(fields.reported_age),sex:fields.sex_code,phone:fields.self_phone,manager:'',managementDirections:[]};
   conversationId=result.conversationId||'';
   preserveChatMessagesOnAccountChange=true;
   loggedIn.value=true;
  }
  chatTask='';
  clearProfileActions();
  chatMessages.value.push({role:'assistant',text:'建档完成'});
  if(route.value===sourceRoute){
   returnToChat();
   if(sourceRoute===chatProfileForBaselineRoute)nextTick(()=>sendChat('健康问卷',{displayUser:false,entry:'baseline'}));
  }
 };
 const browserFormSaved=receipt=>{
  if(chatFormVisible.value)chatFormTrail.leave(()=>finishBrowserFormSave(receipt));
  else finishBrowserFormSave(receipt);
 };
 const finishBrowserFormSave=receipt=>{
  const sourceRoute=route.value;
  preserveChatMessagesOnAccountChange=!loggedIn.value;
  patient.value=browserIntake.patient(receipt.customerId);loggedIn.value=true;
  sessionStorage.setItem(patientSessionKey,'1');sessionStorage.setItem(knownAccountKey,'1');knownAccount.value=true;clearPreviewState();
  if(receipt.status==='archived')clearProfileActions();
  if(receipt.status!=='submitted')notice(receipt.status==='archived'?'建档已保存':'基线问卷已暂存');
  if(sharedDestination.value){go('mine',false);return;}
  if(isChatProfileRoute(sourceRoute)||historyRoute.value)go(chatProfileOrigin,false);
  nextTick(()=>sendChat('请依据本轮表单结果接续对话。',
   {displayUser:false,operationEvent:receipt.status==='archived'?{type:'profile_saved',receipt_ref:receipt.record_ref}:{type:'baseline_saved',form_id:'disease_baseline',receipt_ref:receipt.record_ref}}));
 };
 const browserFormReturn=()=>{
  if(chatFormVisible.value)chatFormTrail.leave();
  else finishBrowserFormReturn();
 };
 const finishBrowserFormReturn=()=>{
  if(sharedDestination.value){go(loggedIn.value?'mine':'home',false);return;}
  const basicForm=chatFormRoute.value==='basic_profile'||isChatProfileRoute(route.value);
  if(isChatProfileRoute(route.value)||historyRoute.value)go(chatProfileOrigin,false);
  nextTick(()=>sendChat('请依据本轮表单结果接续对话。',
   {displayUser:false,operationEvent:{type:'form_exited',...(!basicForm?{form_id:'disease_baseline'}:{})}}));
 };
 const returnFromHealthHistory=receipt=>{
  if(receipt?.status==='submitted'&&receipt.record_ref)browserFormSaved(receipt);
  else browserFormReturn();
 };
 const openBrowserBaseline=()=>{
  if(chatBusy.value)return;
  if(!browserMode){go('questionnaire');return;}
  if(patient.value.sourcePatientId&&!databaseSession?.browserId){
   chatFormReadOnly.value=true;chatFormTrail.go('disease_baseline');return;
  }
  const state=profilePageState();
  if(state.status==='unavailable'){notice('当前无法打开本人基线档案，请稍后再试。');return;}
  chatFormReadOnly.value=false;chatFormTrail.go(state.status==='found'?'disease_baseline':'basic_profile');
 };
 const onRoute=()=>{route.value=currentRoute();window.scrollTo({top:0,behavior:'instant'});};
 onMounted(()=>window.addEventListener('hashchange',onRoute));onUnmounted(()=>window.removeEventListener('hashchange',onRoute));
 watch(primary,()=>{selectedFile.value='';chatVisible.value=false;voiceVisible.value=false;dictationVisible.value=false;});
 watch(route,()=>{accompanyWecomVisible.value=false;humanChatVisible.value=false;moduleChatVisible.value=false;moduleHistoryVisible.value=false;moduleActionsVisible.value=false;selectedHistory.value=null;});
 watch(chatVisible,visible=>{if(visible)scrollChatEnd();});
 watch(loggedIn,value=>{if(value){sessionStorage.setItem(patientSessionKey,'1');sessionStorage.setItem(knownAccountKey,'1');knownAccount.value=true;clearPreviewState();}});
 return {historyRoute,returnFromHealthHistory,humanChatPageVisible,backFromHumanChatPage,accompanyWecomVisible,openAccompanyWecom,contactChatOrigin,sharedDestination,sharedCurrentCareDetail,sharedAssessment,sharedPlan,sharedApprovedPlan,sharedEducation,sharedFieldValue,directCareDetail,chatWelcome,refreshingSuggestions,loadChatWelcome,newConversation,sceneHome,chatFormReadOnly,chatForm,browserMode,browserFormSaved,browserFormReturn,openBrowserBaseline,selectedHistory,historyGroups,openHistoryConversation,moduleActionIcons,isModuleHome,isModuleChat,moduleHistoryVisible,moduleActionsVisible,moduleQuickActions,currentChatTitle,openModuleChat,closeModuleChat,returnToCurrentChat,chatBusy,isChatProfileRoute,openChatProfile,returnToChat,loadChatProfile,saveChatProfile,fieldAttributes:healthFieldAttributes,goLogin,ui,isApprovedPrimary,isNurture,nurtureRoutes:NURTURE_ROUTES,wenkangRoutes,currentHealthScore,scoreAge,displayDate,tabs,route,primary,arg,pageTitle,experienceRoutes,careRoutes,shopRoutes,progressShareRoutes,isGuestShare,go,notice,back,isRoot,isDialogue,needsLogin,activeTab,titles,patient,loggedIn,accountState,logout,topics,currentTopic,packages,currentPackage,packageScenes:PACKAGE_SCENE_IMAGES,reportRows:visibleReportRows,reportCategories:reportRows,reportIndexLoading,reportChatReturn,returnStandaloneReport,canUploadOwnReport,startReportProfile,currentReport,questionFields,formValues,profile,profileReady,profileBusy,profileError,loadProfile,login,switchAccountMode,finishAccountRegistration,saveProfile,selectedFile,fileSelected,booking,archivePlan,archivePastPlan,accompanyRights,consent,openExternal,chatInput,chatMessages,recordContactRequest,sendChat,chatVisible,voiceVisible,humanChatVisible,openChat,openVoice,openHumanChat,aiPageContext,chatOrigin,followChatAction,chatScroll,onDockInput,dictationVisible,openDictation,finishDictation,askAi,showQuickPhrases};
},template:`
<div v-if="loggedIn&&primary==='hospital-doctor'" class="pp-hospital-screen"><img src="assets/patient-preview/internet-hospital-doctor-chat.png" alt="互联网医院真人医生对话界面"/><button data-ui-action="pi-patient-preview-001" class="pp-hospital-return" @click="go('hospital')" aria-label="返回互联网医院入口"></button></div>
<div v-else v-show="!loggedIn||!humanChatPageVisible" class="pp-app" :class="{'wk-task-page':!sceneHome&&ui.sceneReturn?.[route]==='home','ps-root':!loggedIn||sceneHome,'wk-chat-home':primary==='home','pp-module-home':!loggedIn||isModuleHome&&!isModuleChat,'pp-module-chat-open':isModuleChat,'patient-detail-theme':!isApprovedPrimary,'pp-care-reference':isNurture,'is-care-detail':isNurture&&!isRoot,'review-page':sceneHome||isApprovedPrimary||primary==='questionnaire','sp-theme':['my-devices','devices'].includes(primary)||(shopRoutes.has(primary)&&!['services','points-mall'].includes(primary))}" :data-review-route="isApprovedPrimary||primary==='questionnaire'?primary:undefined" data-ui-theme="approved-blue-l1">

 <template v-if="loggedIn&&!sceneHome">
 <header v-if="isModuleChat" class="pp-header pp-module-chat-header">
  <van-button class="pp-module-chat-icon" icon="wap-nav" plain aria-label="历史对话" aria-haspopup="dialog" :aria-expanded="moduleHistoryVisible" @click="moduleHistoryVisible=true"/>
  <strong>{{selectedHistory?selectedHistory.title:'AI健康管家'}}</strong>
  <van-button class="pp-module-chat-icon pp-module-chat-collapse" icon="arrow-down" plain round :aria-label="'收起'+pageTitle+'对话'" @click="closeModuleChat"/>
 </header>
 <header v-else-if="isModuleHome" class="pp-header pp-module-home-header">
  <van-button class="pp-module-ai-entry" type="primary" round :aria-label="'打开'+pageTitle+'AI健康管家'" @click="openModuleChat">
   <img class="pp-module-ai-portrait" src="assets/patient-preview/ai-health-steward-portrait.jpg" alt="" width="48" height="48">
   <span>AI健康管家</span>
   <van-icon name="arrow"/>
  </van-button>
  <strong>{{pageTitle}}</strong>
  <van-button data-ui-action="pi-patient-preview-003" class="pp-contact" size="small" plain round @click="openVoice" aria-label="健康管家"><van-icon name="service-o" size="20"/>健康管家</van-button>
 </header>
 <van-nav-bar v-else-if="historyRoute" title="健康病史" left-arrow left-text="返回" right-text="联系医生" @click-left="back" @click-right="openExternal('hospital')"/>
 <header v-else class="pp-header" :class="{'pp-header--primary':isRoot&&route===primary}"><button data-ui-action="pi-patient-preview-002" v-if="loggedIn&&!isRoot&&(!isGuestShare||primary==='shared-experience')" class="pp-back" @click="back" aria-label="返回上一页"><van-icon name="arrow-left"/></button><span v-else class="pp-logo"><approved-blue-asset v-if="isApprovedPrimary" id="IC_HOME_001" :width="28"/><van-icon v-else name="flower-o"/></span><strong>{{pageTitle}}</strong><van-button data-ui-action="pi-patient-preview-003" v-if="isApprovedPrimary" class="pp-contact" size="small" plain round @click="primary==='home'?openHumanChat():openVoice" aria-label="健康管家"><van-icon name="service-o" size="20"/>健康管家</van-button><template v-else><van-button data-ui-action="pi-patient-preview-004" v-if="loggedIn&&!isGuestShare" class="pp-contact" size="small" plain round icon="service-o" @click="openVoice" :aria-label="isNurture?'联系健康管家':undefined">健康管家</van-button><van-button data-ui-action="pi-patient-preview-005" v-if="primary==='mine'" class="pp-contact pp-contact-doctor" size="small" plain round @click="go('hospital')">联系医生</van-button></template></header>
 </template>
 <main class="pp-main">
  <div v-if="!loggedIn" inert aria-hidden="true"></div>
  <patient-checkin-scene v-else-if="sceneHome&&(primary==='education'||route==='chat/checkin')" :start-chat="route==='chat/checkin'" :key="'checkin:'+patient.id"/>
  <patient-shop-scene v-else-if="sceneHome&&(primary==='services'||route==='chat/shop')" :start-chat="route==='chat/shop'" :key="'shop:'+patient.id" :packages="packages"/>
  <patient-mine-scene v-else-if="sceneHome&&primary==='mine'" :key="'mine:'+patient.id" :packages="packages" :history-groups="historyGroups" :current-title="currentChatTitle" :selected-history="Boolean(selectedHistory)" :chat-busy="chatBusy" @history="openHistoryConversation($event,'mine')" @current="returnToCurrentChat('mine')" @new="newConversation('mine')"/>
  <patient-scene-shell v-else-if="sceneHome" :key="primary" :module="primary==='chat'?'home':primary" :start-chat="primary==='chat'" :back-label="contactChatOrigin==='management'?'返回养护首页':contactChatOrigin==='mine'?'返回我的首页':route==='chat'?'返回问康首页':''" :return-route="contactChatOrigin?route:''" @back="go(contactChatOrigin||'home',false)" :welcome="chatWelcome" :refreshing-suggestions="refreshingSuggestions" @welcome="loadChatWelcome()" @refresh-suggestions="loadChatWelcome(true)" :messages="chatMessages" :reports="reportCategories" :fields="questionFields" :busy="chatBusy" v-model:draft="chatInput" :personal-plan="archivePlan" :history-groups="historyGroups" :selected-history="selectedHistory" @new="newConversation" @send="sendChat" @voice="openVoice" @history="openHistoryConversation" @current="returnToCurrentChat">
   <template #catalog><patient-preview-care v-if="primary==='education'" :route="route"/><patient-preview-primary v-else :route="primary" :packages="packages"/></template>
  </patient-scene-shell>
  <section v-else-if="isModuleHome" :class="{'pp-module-chat':isModuleChat}" :aria-label="isModuleChat?pageTitle+'AI对话':undefined">
   <div v-if="isModuleChat&&selectedHistory" class="pp-module-history-time">{{selectedHistory.module}} · {{selectedHistory.time}}</div>
   <div v-if="isModuleChat&&!selectedHistory" class="wk-chat-assistant pp-module-chat-byline">
    <img class="pp-module-ai-portrait" src="assets/patient-preview/ai-health-steward-portrait.jpg" alt="" width="32" height="32">
    <span>AI健康管家</span>
   </div>
   <div v-if="isModuleChat&&!selectedHistory" class="wk-chat-bubble wk-chat-welcome">
    <p>您好，您想先了解哪一项？</p>
    <div class="wk-chat-modules" aria-label="常用功能">
     <van-button v-for="[label,run] in moduleQuickActions" :key="label" :icon="moduleActionIcons[label]" plain type="primary" @click="run">{{label}}</van-button>
     <van-button class="pp-module-more-actions" plain icon="apps-o" aria-controls="patient-module-actions" :aria-expanded="moduleActionsVisible" @click="moduleActionsVisible=!moduleActionsVisible">{{moduleActionsVisible?'收起功能':'全部功能'}}</van-button>
    </div>
   </div>
   <div v-show="!isModuleChat||(moduleActionsVisible&&!selectedHistory)" id="patient-module-actions" :class="isModuleChat?'pp-module-chat-bubble pp-module-action-bubble':undefined">
    <van-empty v-if="needsLogin" description="登录后，查看本人的资料与安排"><van-button data-ui-action="pi-patient-preview-006" type="primary" @click="goLogin">去登录</van-button></van-empty>
    <patient-preview-care v-else-if="primary==='education'" :route="route"/>
    <patient-preview-primary v-else :route="primary" :packages="packages" :chat-actions="isModuleChat"/>
   </div>
   <template v-if="isModuleChat">
    <article v-for="(item,index) in (selectedHistory?selectedHistory.messages:chatMessages)" :key="index" class="pp-module-chat-message" :class="{'pp-module-chat-message--user':item.role==='user'}">
     <div v-if="item.role!=='user'" class="pp-module-chat-byline">
      <img class="pp-module-ai-portrait" src="assets/patient-preview/ai-health-steward-portrait.jpg" alt="" width="32" height="32">
      <span>AI健康管家</span>
     </div>
     <div class="wk-chat-bubble" :class="{'wk-chat-user':item.role==='user'}">
      <p>{{item.text}}</p>
      <van-button v-if="item.action==='open_profile'" size="small" type="primary" @click="openChatProfile(item)">开始建档</van-button>
      <van-button v-else-if="item.action==='open_baseline'" size="small" type="primary" @click="openBrowserBaseline">填写基线</van-button>
      <van-button v-else-if="item.action==='open_questionnaire'" size="small" type="primary" @click="openBrowserBaseline">健康问卷</van-button>
      <van-button v-else-if="item.action==='upload_report'" size="small" type="primary" @click="go('capture')">上传报告</van-button>
      <van-button v-else-if="item.route" size="small" plain type="primary" @click="followChatAction(item.route)">{{item.label||'查看相关内容'}}</van-button>
     </div>
    </article>
   </template>
  </section>
  <div v-else-if="primary==='capture'&&!canUploadOwnReport" class="pp-card"><van-button block type="primary" class="pp-intake-primary" :disabled="chatBusy" @click="startReportProfile">开始建档</van-button></div>
  <van-empty v-else-if="needsLogin" description="登录后，查看本人的资料与安排"><van-button data-ui-action="pi-patient-preview-006" type="primary" @click="goLogin">去登录</van-button></van-empty>
  <template v-else-if="sharedDestination==='assessment'">
   <mobile-assessment-report v-if="sharedAssessment" :report="sharedAssessment"/>
   <van-empty v-else description="暂无本人已确认评估"/>
  </template>
  <patient-care-approved-details v-else-if="sharedCurrentCareDetail" :key="'shared:'+route" :detail="sharedCurrentCareDetail" @navigate="go" @chat="go('chat')"/>
  <template v-else-if="sharedDestination==='education'">
   <section v-if="sharedEducation" class="pp-card">
    <h1>已确认健康教育</h1><p v-if="sharedEducation.text" style="white-space:pre-wrap">{{sharedEducation.text}}</p>
    <van-cell-group v-for="group in sharedEducation.groups" :key="group.id" :title="group.title||group.name">
     <van-cell v-for="field in group.fields" :key="field.fieldRefId||field.id" :title="field.label" :value="sharedFieldValue(field)"/>
    </van-cell-group>
   </section>
   <van-empty v-else description="暂无本人已确认健康教育"/>
  </template>
  <template v-else-if="sharedDestination==='plan'">
   <patient-full-case v-if="sharedApprovedPlan" :route="route"/>
   <template v-else-if="sharedPlan">
    <section class="pp-card"><h1>{{sharedPlan.goal||'我的个人方案'}}</h1><p>已确认 · {{sharedPlan.author}} · {{sharedPlan.date}}</p></section>
    <section v-for="(content,label) in sharedPlan.domainContent" :key="label" class="pp-card"><h2>{{label}}</h2><p>{{content}}</p></section>
    <section class="pp-card" v-for="form in sharedPlan.forms" :key="form.id"><h2>{{form.name}}</h2><van-cell v-for="field in form.fields" :key="field.id" :title="field.label" :value="sharedFieldValue(field)"/></section>
   </template>
   <van-empty v-else description="暂无本人已确认的个人方案"/>
  </template>
  <patient-plan-schedules v-else-if="sharedDestination==='followup'" :route="route" :customer-id="patient.id"/>
  <patient-wenkang-chat v-else-if="primary==='home'" :messages="chatMessages" :reports="reportCategories" :fields="questionFields" :busy="chatBusy"/>
  <patient-care-approved-details v-else-if="directCareDetail" :key="route" :detail="directCareDetail" @navigate="go" @chat="go('chat')"/>
  <patient-service-experience v-else-if="primary==='plan'&&archivePastPlan" :route="'plan-versions'+route.slice(4)"/>
  <patient-full-case v-else-if="primary==='plan'" :route="route"/>
  <patient-management-intro v-else-if="primary==='management-intro'" :route="route"/>
  <patient-preview-nurture v-else-if="nurtureRoutes.includes(primary)" :route="route"/>
  <patient-member-pages v-else-if="historyRoute" path="archive/history" :navigate="go" :return-to-parent="returnFromHealthHistory" :read-only="Boolean(patient.sourcePatientId)"/>
  <patient-preview-wenkang v-else-if="wenkangRoutes.has(primary)" :route="route" :reports="reportCategories" :return-to-report-chat="reportChatReturn?returnStandaloneReport:undefined"/>
  <patient-service-experience v-else-if="experienceRoutes.has(primary)" :route="route"/>
  <patient-preview-progress-share v-else-if="progressShareRoutes.has(primary)" :route="route"/>
  <patient-preview-home-mine v-else-if="primary==='home'||primary==='mine'" :route="primary"/>
  <patient-checkin-rewards v-else-if="['points-mall','redeem-detail','redeem-confirm','redeem-result','redemption-records','redemption-record'].includes(primary)" :route="route"/>
  <patient-preview-care v-else-if="careRoutes.has(primary)" :route="route"/>
  <patient-preview-shop v-else-if="shopRoutes.has(primary)" :route="route" :packages="packages"/>
  <template v-else-if="primary==='service-detail'">
   <section class="pp-card pp-service-detail"><div class="pp-service-photo-banner"><img :src="packageScenes[currentPackage.id]" width="1456" height="1088" :alt="currentPackage.name+'的生活场景示意'"/><van-tag plain>场景示意</van-tag></div><h1>{{currentPackage.name}}</h1><p>{{currentPackage.description}}</p><van-tag plain type="warning">医疗级 · 院方承接</van-tag></section>
   <section class="pp-card"><h2>日常的事，有人照应</h2><van-cell title="个人安排" label="由健康管理师了解您的情况后确认" icon="todo-list-o"/><van-cell title="记录与提醒" label="按已有安排记录，不替代医生诊断" icon="clock-o"/><van-cell title="定期回顾" label="一起看看执行情况与实际困难" icon="chat-o"/></section>
   <van-button data-ui-action="pi-patient-preview-007" block type="primary" @click="go('hospital')">前往互联网医院了解与购买</van-button><van-button data-ui-action="pi-patient-preview-008" block plain @click="go('help')">先问问健康管家</van-button>
  </template>
  <template v-else-if="primary==='external-shop'">
   <section class="pp-card pp-centered"><van-icon class="pp-large-icon" name="shop-o"/><h1>{{currentPackage.name}}</h1><p>医疗级健康管理包</p><p class="pp-muted">请在互联网医院自己的系统了解与购买。</p></section><van-button data-ui-action="pi-patient-preview-009" block type="primary" @click="go('hospital')">查看互联网医院入口</van-button><van-button data-ui-action="pi-patient-preview-010" block plain @click="go('help')">联系健康管家</van-button>
  </template>

  <template v-else-if="primary==='health-topic'">
   <article class="pp-card pp-reading"><van-tag plain type="primary">{{currentTopic.tag}}</van-tag><h1>{{currentTopic.title}}</h1><h2>{{currentTopic.answer}}</h2><p>{{currentTopic.body}}</p><van-button data-ui-action="pi-patient-preview-011" block type="primary" @click="go(currentTopic.route)">{{currentTopic.action}}</van-button></article><p class="pp-footnote">本页面只帮您记录和提醒，不能代替医生诊断，不舒服请及时就医。</p>
  </template>
  <template v-else-if="primary==='day-demo'">
   <section class="pp-hero"><h1>王阿姨的一天</h1><p>68岁，想把今天的健康小事照顾好。</p></section><img class="pp-illustration" src="assets/patient-preview/care-day.svg" width="640" height="260" alt="长者日常生活安排示意"/>
   <van-cell-group inset><van-cell data-ui-action="pi-patient-preview-012" title="早上：看看今天该做什么" label="按已有安排记录身体情况" icon="underway-o" is-link @click="go('education')"/><van-cell data-ui-action="pi-patient-preview-013" title="中午：记得已有用药安排" label="提醒帮您少忘事，不自行调整用药" icon="clock-o" is-link @click="go('medication-reminders')"/><van-cell data-ui-action="pi-patient-preview-014" title="晚上：看看最近的记录" label="曲线让变化更容易看清" icon="chart-trending-o" is-link @click="go('trends')"/><van-cell data-ui-action="pi-patient-preview-015" title="下周复查：想找人陪着去" label="先说陪诊需要，再协助安排" icon="friends-o" is-link @click="go('accompany')"/></van-cell-group>
  </template>
  <template v-else-if="primary==='trends'"><patient-preview-indicators detail/></template>
  <template v-else-if="primary==='reports'">
   <div class="pp-heading"><h1>我的报告</h1></div><p class="pp-muted pp-intro">线上、线下的资料，都在这里查找。</p><van-cell-group inset><van-cell data-ui-action="pi-patient-preview-018" data-ui-field-id="pf-patient-preview-004" data-field-source="item.date+&#x27; · &#x27;+item.source" :data-ui-record-id="item.id" v-for="item in reportRows" :key="item.id" :title="item.title" :label="item.date+' · '+item.source" icon="description-o" is-link @click="go(item.route||'report/'+encodeURIComponent(item.id))"/></van-cell-group><van-button data-ui-action="pi-patient-preview-019" block type="primary" icon="plus" @click="go('capture')">添加已有报告</van-button>
  </template>
  <patient-preview-robot-reports v-else-if="primary==='report'&&arg==='robot'" :route="route"/>
  <patient-integrated-report v-else-if="primary==='report'&&['tongue','exam'].includes(arg)" :kind="arg"/>
  <patient-record-history v-else-if="primary==='report'&&['constitution','device'].includes(arg)" :route="route"/>
  <template v-else-if="primary==='report'&&currentReport">
   <section class="pp-card"><h1>{{currentReport.title}}</h1><p class="pp-muted">{{currentReport.date}} · {{currentReport.source}}</p><img v-if="currentReport.fileUrl&&currentReport.fileType?.startsWith('image/')" :src="currentReport.fileUrl" :alt="currentReport.fileName||currentReport.title" style="width:100%;height:auto;border-radius:12px"/><a v-if="currentReport.fileUrl" class="van-button van-button--default" :href="currentReport.fileUrl" target="_blank" rel="noopener">打开原件 {{currentReport.fileName}}</a><van-cell v-for="reading in currentReport.values||[]" :key="reading.key" :title="reading.key" :value="[reading.value,reading.unit].filter(Boolean).join(' ')"/><van-cell-group v-if="currentReport.candidateFields?.length"><van-cell data-ui-field-id="pf-patient-preview-005" data-field-source="String(field.value??&#x27;&#x27;)+&#x27; &#x27;+(field.unit||&#x27;&#x27;)" :data-ui-record-id="field.fieldRefId||field.label||field.name" v-for="field in currentReport.candidateFields" :key="field.fieldRefId||field.label||field.name" :title="field.label||field.name" :label="String(field.value??'')+' '+(field.unit||'')" value="待核对" v-bind="fieldAttributes(field,'candidate','currentReport.candidateFields[fieldRefId].value')" data-control-type="raw-report-text"/></van-cell-group><div class="pp-document-art"><van-icon name="description-o"/><strong>原始报告</strong><span>{{currentReport.detail}}</span></div><p>原报告内容与来源分别保留，后续健康管理解释以已确认内容为准。</p></section><van-cell-group inset><van-cell data-ui-field-id="pf-patient-preview-006" data-field-source="currentReport.source" data-field-key="currentReport.source" title="来源信息" :value="currentReport.source"/><van-cell data-ui-field-id="pf-patient-preview-007" data-field-source="patient.manager" data-field-key="patient.manager" title="健康管理师" :value="patient.manager"/></van-cell-group><van-button data-ui-action="pi-patient-preview-020" block type="primary" @click="go('help')">请健康管家解释</van-button><van-button data-ui-action="pi-patient-preview-021" block plain @click="go('reports')">返回报告列表</van-button>
  </template>
  <van-loading v-else-if="primary==='report'&&reportIndexLoading" size="22px"/><van-empty v-else-if="primary==='report'" description="未找到这份报告"><van-button data-ui-action="pi-patient-preview-022" type="primary" @click="go('reports')">返回报告列表</van-button></van-empty>
  <template v-else-if="primary==='capture'">
   <h1>把已有报告放进来</h1><p class="pp-muted pp-intro">体检、检验或门店报告，方便一起回顾。</p><section class="pp-card"><label class="pp-upload"><van-icon name="photograph"/><strong>{{selectedFile||'点这里选择报告'}}</strong><span>支持图片或PDF</span><input data-ui-action="pi-patient-preview-023" type="file" accept="image/*,application/pdf" @change="fileSelected"/></label><p class="pp-footnote">本页仅预览文件选择，不上传或保存您的资料。</p></section><van-button data-ui-action="pi-patient-preview-024" block type="primary" @click="go('reports')">查看报告列表</van-button>
  </template>
  <template v-else-if="primary==='constitution'||primary==='tongue'">
   <section class="pp-hero"><h1>{{primary==='tongue'?'留好舌象资料':'了解已有体质资料'}}</h1><p>保存第三方资料来源，方便与服务团队一起回顾。</p></section><section class="pp-card pp-centered"><van-icon class="pp-large-icon" :name="primary==='tongue'?'photograph':'records-o'"/><h2>{{primary==='tongue'?'舌象照片与原报告':'已有第三方体质报告'}}</h2><p class="pp-muted">这里展示资料采集和报告查看入口。</p><van-button data-ui-action="pi-patient-preview-025" block type="primary" @click="go('capture')">添加已有资料</van-button><van-button data-ui-action="pi-patient-preview-026" block plain @click="go('report/'+primary)">查看报告</van-button></section><p class="pp-footnote">本页面不生成疾病诊断、体质评分或治疗建议。</p>
  </template>
  <template v-else-if="primary==='devices'">
   <section class="pp-hero"><h1>健康设备</h1><p>线上设备记录，线下门店资料，一起收好。</p></section><img class="pp-illustration" src="assets/patient-preview/collection.svg" width="640" height="260" alt="健康设备与报告资料归集示意"/><van-cell-group inset><van-cell data-ui-action="pi-patient-preview-027" title="智能手环 / 手表" value="未连接" icon="desktop-o" is-link @click="notice('设备接口尚未接入，可先查看历史记录记录')"/><van-cell data-ui-action="pi-patient-preview-028" title="线下检测机器人" label="由门店提供第三方原报告" icon="shop-o" is-link @click="go('report/robot')"/><van-cell data-ui-action="pi-patient-preview-029" title="查看设备记录" label="已有记录" icon="records-o" is-link @click="go('report/device')"/></van-cell-group><van-button data-ui-action="pi-patient-preview-030" block plain type="primary" @click="go('capture')">添加设备或门店报告</van-button>
  </template>
  <patient-browser-intake v-else-if="browserMode&&isChatProfileRoute(route)" form-id="basic_profile" :readonly="sharedDestination==='intake'&&loggedIn" :return-label="sharedDestination?(loggedIn?'返回我的':'返回问康'):'返回对话'" @saved="browserFormSaved" @return="browserFormReturn"/>
  <patient-chat-intake v-else-if="isChatProfileRoute(route)" :logged-in="loggedIn"
    :load-context="loadChatProfile" :save-profile="saveChatProfile" :back-to-chat="returnToChat"/>
  <template v-else-if="primary==='intake'">
   <patient-preview-intake :patient="patient" :fields="questionFields"/>
   <template :data-ui-record-id="index" v-for="(item,index) in chatMessages" :key="index"><p class="pp-chat-bubble" :class="{'pp-chat-user':item.role==='user'}">{{item.text}}<time v-if="item.sentAt" style="display:block;font-size:14px;opacity:.72;margin-top:5px">{{item.sentAt}}</time></p><van-button data-ui-action="pi-patient-preview-034" v-if="item.action==='upload_report'" type="primary" class="pp-intake-primary" @click="go('capture')">上传报告</van-button><van-button v-else-if="item.route" size="small" plain type="primary" @click="followChatAction(item.route)">{{item.label||'查看相关内容'}}</van-button></template>
  </template>
  <template v-else-if="primary==='chat'">
   <section class="pp-ai-intro"><span class="pp-logo"><van-icon name="smile-o"/></span><div><h1>AI健康管家</h1><p class="pp-muted">陪您了解安排，也帮您梳理资料</p></div></section><section class="pp-chat-bubble">{{primary==='intake'?'先从已有资料开始。您可以查看个人资料、补充问卷，或把已有报告放进来。':'您好，今天想先了解哪件事？'}}</section><div class="pp-chat-choices"><van-button data-ui-action="pi-patient-preview-035" plain @click="go('education')">今天要做什么</van-button><van-button data-ui-action="pi-patient-preview-036" plain @click="go('capture')">我有一份报告</van-button><van-button data-ui-action="pi-patient-preview-037" plain @click="go('accompany')">我想找人陪诊</van-button></div><template :data-ui-record-id="index" v-for="(item,index) in chatMessages" :key="index"><section class="pp-chat-bubble" :class="{'pp-chat-user':item.role==='user'}">{{item.text}}<time v-if="item.sentAt" style="display:block;font-size:14px;opacity:.72;margin-top:5px">{{item.sentAt}}</time><div class="pp-chat-message-actions"><van-button v-if="item.action==='open_profile'" type="primary" class="pp-intake-primary" @click="openChatProfile(item)">开始建档</van-button><van-button v-else-if="item.action==='open_baseline'" type="primary" class="pp-intake-primary" @click="openBrowserBaseline">填写基线</van-button><van-button v-else-if="item.action==='open_questionnaire'" type="primary" class="pp-intake-primary" @click="openBrowserBaseline">健康问卷</van-button><van-button v-else-if="item.action==='upload_report'" type="primary" class="pp-intake-primary" @click="go('capture')">上传报告</van-button><van-button data-ui-action="pi-patient-preview-038" v-else-if="item.route" size="small" plain type="primary" @click="followChatAction(item.route)">{{item.label||'查看相关内容'}}</van-button></div></section></template>
  </template>

  <patient-accompany-home v-else-if="primary==='accompany'"/><patient-hospital-entry v-else-if="primary==='hospital-entry'"/>
  <template v-else-if="primary==='accompany-history'"><section class="pp-card"><h1>陪诊权益使用记录</h1><van-cell data-ui-field-id="pf-patient-preview-015" data-field-source="accompanyRights.remaining+&#x27;次&#x27;" v-if="accompanyRights" title="剩余次数" :value="accompanyRights.remaining+'次'"/></section><section :data-ui-record-id="item.id" v-for="item in accompanyRights?.records||[]" :key="item.id" class="pp-card"><h2>{{accompanyRights.name}}</h2><van-cell data-ui-field-id="pf-patient-preview-016" data-field-source="item.date" data-field-key="item.date" title="服务日期" :value="item.date"/><van-cell data-ui-field-id="pf-patient-preview-017" data-field-source="item.start+&#x27; 至 &#x27;+item.end" title="服务时段" :value="item.start+' 至 '+item.end"/><van-cell data-ui-field-id="pf-patient-preview-018" data-field-source="item.owner" data-field-key="item.owner" title="陪诊人员" :value="item.owner"/><van-cell data-ui-field-id="pf-patient-preview-019" data-field-source="item.location" data-field-key="item.location" title="服务地点" :label="item.location"/><van-cell data-ui-field-id="pf-patient-preview-020" data-field-source="item.quantity+&#x27;次&#x27;" title="使用次数" :value="item.quantity+'次'"/><van-cell data-ui-field-id="pf-patient-preview-021" data-field-source="item.status" data-field-key="item.status" title="完成状态" :value="item.status"/><van-cell data-ui-field-id="pf-patient-preview-022" data-field-source="item.content" data-field-key="item.content" title="服务内容" :label="item.content"/></section><van-button data-ui-action="pi-patient-preview-042" block plain @click="go('accompany')">返回陪诊服务</van-button></template>
  <patient-accompany-booking v-else-if="['booking','booking-review'].includes(primary)" :route="route"/>
  <template v-else-if="primary==='hospital'">
   <img class="pp-illustration pp-rounded" src="assets/patient-preview/hospital.svg" width="640" height="300" alt="院方真人医生"/><section class="pp-card pp-reading"><h1>需要医学判断，找真人医生</h1><p>诊疗、医疗服务购买和后续沟通，在互联网医院自己的系统中完成。</p><van-button data-ui-action="pi-patient-preview-053" block type="primary" @click="openExternal('hospital')">前往互联网医院</van-button><van-button data-ui-action="pi-patient-preview-054" block plain @click="go('help')">请健康管家协助找入口</van-button></section><p class="pp-footnote">就医资料由您自行提供。如有明显不适，请及时到正规医疗机构就医。</p>
  </template>

  <template v-else-if="primary==='archive'">
   <h1>我的档案</h1><van-cell-group inset><van-cell data-ui-action="pi-patient-preview-055" data-ui-field-id="pf-patient-preview-037" data-field-source="patient.name+&#x27; · &#x27;+patient.sex+&#x27; · &#x27;+patient.phone" title="基本资料" :label="patient.name+' · '+patient.sex+' · '+patient.phone" is-link @click="go('profile')"/></van-cell-group><section class="pp-card"><h2>我的健康管理档案</h2><template v-if="archivePlan"><h2>{{archivePlan.title}}</h2><van-cell data-ui-field-id="pf-patient-preview-038" data-field-source="archivePlan.start+&#x27; 至 &#x27;+archivePlan.end" title="完整服务周期" :value="archivePlan.start+' 至 '+archivePlan.end"/><van-cell data-ui-field-id="pf-patient-preview-039" data-field-source="archivePlan.author" data-field-key="archivePlan.author" title="健康管理师" :value="archivePlan.author"/><van-cell title="方案状态" value="已确认"/></template><van-empty v-else description="暂无已确认的个人方案"/><patient-archive-service-fields :patient="patient" :plan="archivePlan"/><p>饮食、活动、作息与已有健康记录，由服务团队帮助您一起回顾。</p><van-button data-ui-action="pi-patient-preview-056" block type="primary" @click="go(archivePastPlan?'plan-versions':'plan')">查看我的个人方案</van-button></section><van-cell-group inset><van-cell data-ui-action="pi-patient-preview-057" title="查看报告资料" is-link @click="go('reports')"/><van-cell data-ui-action="pi-patient-preview-058" title="查看阶段回顾" is-link @click="go(patient.demoFiling?'assessment-reports':'assessment')"/></van-cell-group>
  </template>
  <template v-else-if="primary==='profile'">
   <p v-if="profileError" role="alert">{{profileError}} <van-button data-ui-action="pi-patient-preview-059" size="small" @click="loadProfile">重新读取</van-button></p>
   <p v-if="!profileReady&&!profileError" role="status">正在读取资料…</p><section v-if="profileReady" class="pp-card"><h1>{{patient.name}}</h1><van-cell data-ui-field-id="pf-patient-preview-040" data-field-source="patient.sex" data-field-key="patient.sex" title="性别" :value="patient.sex"/><van-cell data-ui-field-id="pf-patient-preview-041" data-field-source="patient.age+&#x27;岁&#x27;" title="年龄" :value="patient.age+'岁'"/><van-cell data-ui-field-id="pf-patient-preview-042" data-field-source="patient.phone" data-field-key="patient.phone" title="联系方式" :value="patient.phone"/><van-cell data-ui-field-id="pf-patient-preview-043" data-field-source="patient.focus" data-field-key="patient.focus" title="当前管理方向" :value="patient.focus"/><van-cell data-ui-field-id="pf-patient-preview-044" data-field-source="patient.manager" data-field-key="patient.manager" title="健康管理师" :value="patient.manager"/></section>
   <section class="pp-card"><div class="pp-heading"><h2>当前健康评分</h2></div><div class="pp-score-number"><strong>{{currentHealthScore?currentHealthScore.value:'—'}}</strong><span> / {{currentHealthScore?.total||100}}分</span></div><p class="pp-score-time">{{currentHealthScore?'生成于 '+displayDate(currentHealthScore.generatedAt)+' · '+scoreAge(currentHealthScore.generatedAt):'暂无已确认评分'}}</p><button data-ui-action="pi-patient-preview-060" class="pp-score-update-note" @click="go('assessment-reports/latest')"><span>查看评估报告</span><van-icon name="arrow"/></button></section><van-button data-ui-action="pi-patient-preview-061" block type="primary" @click="go('profile-edit')">编辑基本资料</van-button><van-button data-ui-action="pi-patient-preview-062" block plain @click="go('mine')">返回我的</van-button>
  </template>
  <template v-else-if="primary==='profile-edit'">
   <h1>编辑基本资料</h1><p class="pp-muted pp-intro">账号基本资料与健康管理档案分开维护。</p><p v-if="profileError" role="alert">{{profileError}} <van-button data-ui-action="pi-patient-preview-063" size="small" @click="loadProfile">重新读取</van-button></p><p v-if="!profileReady&&!profileError" role="status">正在读取资料…</p><van-cell-group v-if="profileReady" inset><van-field data-ui-action="pi-patient-preview-064" data-ui-field-id="pf-patient-preview-045" data-field-source="profile.name" data-field-key="profile.name" v-model="profile.name" :disabled="profileBusy" label="姓名"/><van-field label="性别"><template #input><van-radio-group data-ui-action="pi-patient-preview-065" data-ui-field-id="pf-patient-preview-046" data-field-source="profile.sex" data-field-key="profile.sex" v-model="profile.sex" direction="horizontal" :disabled="profileBusy"><van-radio :data-ui-record-id="option" v-for="option in ['男','女','未知','未说明']" :key="option" :name="option">{{option}}</van-radio></van-radio-group></template></van-field><van-field data-ui-action="pi-patient-preview-066" data-ui-field-id="pf-patient-preview-047" data-field-source="profile.phone" data-field-key="profile.phone" v-model="profile.phone" :disabled="profileBusy" label="联系方式" type="tel"/></van-cell-group><van-button data-ui-action="pi-patient-preview-067" block type="primary" :disabled="!profileReady" :loading="profileBusy" @click="saveProfile">保存资料</van-button>
  </template>
  <patient-account-view v-else-if="primary==='login'||primary==='register'" :key="'account:'+primary" :mode="primary" @login="login" @registered="finishAccountRegistration" @switch-mode="switchAccountMode"/>
  <template v-else-if="primary==='orders'||primary==='order-detail'">
   <h1>我的订单</h1><section class="pp-card"><h2>30天生活方式管理</h2><p class="pp-muted">服务记录以原订单约定为准</p><van-cell title="订单状态" value="已完成"/><van-cell data-ui-action="pi-patient-preview-072" title="查看服务权益" is-link @click="go('membership')"/><van-cell data-ui-action="pi-patient-preview-073" title="售后帮助" is-link @click="go('aftersales')"/></section><p class="pp-footnote">这里展示已有记录，新的选购和交易由独立商城承接。</p>
  </template>
  <template v-else-if="primary==='membership'">
   <h1>我的服务权益</h1><plan-service-packages :customer-id="patient.id"/><section v-if="accompanyRights" class="pp-card"><h2>我的陪诊权益</h2><van-cell title="陪诊总次数" :value="accompanyRights.total+'次'"/><van-cell title="已用次数" :value="accompanyRights.used+'次'"/><van-cell title="剩余次数" :value="accompanyRights.remaining+'次'"/><van-button block round type="primary" @click="go('booking')">预约陪诊</van-button></section><section class="pp-card"><h2>已购非医疗服务</h2><p class="pp-muted">具体内容和可用次数，以实际购买记录为准。</p><van-cell data-ui-action="pi-patient-preview-074" title="查看购买记录" is-link @click="go('orders')"/><van-cell data-ui-action="pi-patient-preview-075" title="想了解如何使用" is-link @click="go('help')"/></section><van-button data-ui-action="pi-patient-preview-076" block plain type="primary" @click="go('appointments')">查看已有预约</van-button>
  </template>
  <template v-else-if="primary==='appointments'">
   <h1>我的预约</h1><van-empty image="search" description="暂无已确认的陪诊预约"/><van-button data-ui-action="pi-patient-preview-077" block type="primary" @click="go('accompany')">想找人陪诊</van-button><van-button data-ui-action="pi-patient-preview-078" block plain @click="go('help')">联系健康管家</van-button>
  </template>
  <template v-else-if="primary==='aftersales'">
   <section class="pp-card pp-reading"><h1>售后帮助</h1><p>如需了解已有订单或申请售后，请联系原购买平台或健康管家。</p><van-button data-ui-action="pi-patient-preview-079" block type="primary" @click="go('help')">联系健康管家</van-button><van-button data-ui-action="pi-patient-preview-080" block plain @click="go('orders')">查看已有订单</van-button></section>
  </template>
  <template v-else-if="primary==='help'||primary==='team'">
   <section class="pp-card pp-centered"><span class="pp-person"><van-icon name="service-o"/></span><h1>{{primary==='team'?'您的服务团队':'有事，找健康管家'}}</h1><h2>{{patient.manager}} · 健康管理师</h2><p class="pp-muted">健康记录、日常安排、陪诊需求，都可以一起沟通。</p></section>
   <patient-preview-service-team v-if="primary==='team'" :patient="patient"/>
   <section v-if="primary==='help'" class="pp-card"><h2>联系需求</h2><van-field data-ui-action="pi-patient-preview-081" data-ui-field-id="pf-patient-preview-050" data-field-source="ui.contactDemand" data-field-key="ui.contactDemand" v-model="ui.contactDemand" type="textarea" label="想沟通的内容" label-align="top" rows="2"/><van-button data-ui-action="pi-patient-preview-082" block type="primary" @click="recordContactRequest">提交联系需求</van-button><template v-if="ui.contactRequest"><van-cell data-ui-field-id="pf-patient-preview-051" data-field-source="ui.contactRequest.status" data-field-key="ui.contactRequest.status" title="处理状态" :value="ui.contactRequest.status"/><van-cell data-ui-field-id="pf-patient-preview-052" data-field-source="ui.contactRequest.owner" data-field-key="ui.contactRequest.owner" title="健康管理师" :value="ui.contactRequest.owner"/><van-cell data-ui-field-id="pf-patient-preview-053" data-field-source="ui.contactRequest.time" data-field-key="ui.contactRequest.time" title="记录时间" :value="ui.contactRequest.time"/><van-cell data-ui-field-id="pf-patient-preview-054" data-field-source="ui.contactRequest.content" data-field-key="ui.contactRequest.content" title="本次需求" :label="ui.contactRequest.content"/></template></section><van-cell-group inset><van-cell title="真人健康管理师" icon="chat-o"/><van-cell v-if="primary==='team'" title="营养与心理支持" label="按实际服务安排联系相应真人专业人员" icon="friends-o"/></van-cell-group><van-button data-ui-action="pi-patient-preview-083" block type="primary" @click="openHumanChat">联系真人健康管家</van-button><van-button data-ui-action="pi-patient-preview-084" block plain @click="go('chat')">先和AI健康管家聊聊</van-button><van-button data-ui-action="pi-patient-preview-085" block plain @click="go('hospital')">需要医学帮助，查看院方入口</van-button>
  </template>
  <template v-else-if="primary==='privacy'">
   <section class="pp-card pp-reading"><h1>您的资料，由您知情</h1><p>健康资料用于本人健康管理记录与服务协调。前往外部商城、互联网医院，不会默认发送您的健康资料。</p><van-cell title="当前授权" value="未授权"/><van-collapse data-ui-action="pi-patient-preview-086" data-ui-field-id="pf-patient-preview-055" data-field-source="ui.privacyOpen" data-field-key="ui.privacyOpen" v-model="ui.privacyOpen"><van-collapse-item name="health-management" title="健康管理资料查看" value="待本人确认"><van-cell data-ui-field-id="pf-patient-preview-056" data-field-source="patient.manager" data-field-key="patient.manager" title="提出人" :value="patient.manager"/><van-cell title="授权对象" label="本人服务团队的健康管理师"/><van-cell title="用途" label="回顾本人健康记录与日常服务安排"/><van-cell title="资料范围" label="基本资料、本人提供的报告与日常执行记录"/><van-cell title="提出时间" value="2026-10-26 09:00"/><van-cell title="有效期" value="本期健康管理服务期间"/><van-cell title="授权状态" value="待本人确认"/><van-cell title="外部资料分享" value="未开启"/></van-collapse-item></van-collapse><van-checkbox data-ui-action="pi-patient-preview-087" data-ui-field-id="pf-patient-preview-057" data-field-source="consent" v-model="consent">我已了解本页说明</van-checkbox></section><van-button data-ui-action="pi-patient-preview-088" block plain @click="go('mine')">返回我的</van-button>
  </template>
  <template v-else><van-empty description="这个页面暂未展示"><van-button data-ui-action="pi-patient-preview-089" type="primary" @click="go('home')">返回问康</van-button></van-empty></template>

 </main>
 <div v-if="isModuleChat&&selectedHistory" class="pp-ai-dock pp-module-history-return">
  <van-button plain round type="primary" icon="chat-o" @click="returnToCurrentChat">返回当前对话</van-button>
 </div>
 <section v-else-if="!sceneHome&&!isGuestShare&&!humanChatVisible&&!isChatProfileRoute(route)&&(!isModuleHome||isModuleChat)" class="pp-ai-dock" :class="{'pp-ai-dock--quick':showQuickPhrases&&!isNurture}" aria-label="AI健康管家全局交互入口">
  <div v-if="showQuickPhrases&&!isNurture" class="pp-senior-quick-phrases" aria-label="AI快捷话术"><button data-ui-action="pi-patient-preview-090" @click="askAi('今天做什么？')">今天做什么？</button><button data-ui-action="pi-patient-preview-091" @click="askAi('帮我看懂')">帮我看懂</button><button data-ui-action="pi-patient-preview-092" @click="primary==='home'?openHumanChat():askAi('找真人帮我')">找真人帮我</button></div>
  <div class="review-input-pair">
   <div v-if="dictationVisible" class="pp-ai-inline-wave" role="status" aria-label="语音输入声波"><span class="pp-ai-wave-bars" aria-hidden="true"><i :data-ui-record-id="n" v-for="n in 9" :key="n" :style="{animationDelay:(n*.09)+'s'}"/></span><span>正在听…</span></div>
   <van-field data-ui-action="pi-patient-preview-093" data-ui-field-id="pf-patient-preview-058" data-field-source="chatInput" v-else v-model="chatInput" placeholder="和AI健康管家说一说" aria-label="AI健康管家底部输入框" @click="!isDialogue&&openChat()" @update:model-value="onDockInput" @keydown.enter.exact.prevent="isDialogue&&sendChat()"><template #left-icon><span class="review-keyboard"><van-icon name="edit" size="21"/></span></template></van-field>
   <button data-ui-action="pi-patient-preview-094" v-if="isDialogue" class="pp-ai-dock-icon pp-ai-send" @click="sendChat()" :disabled="dictationVisible||!chatInput.trim()||((primary==='home'||isModuleChat)&&chatBusy)" aria-label="发送消息"><van-icon name="guide-o"/></button>
   <button data-ui-action="pi-patient-preview-095" class="pp-ai-dock-icon" @click="openDictation" :aria-label="dictationVisible?'结束语音输入':'语音输入'" :aria-pressed="dictationVisible"><van-icon name="assets/approved-blue-l1/microphone.svg" size="21"/></button>
  </div>
  <button data-ui-action="pi-patient-preview-096" class="pp-ai-dock-icon pp-ai-dock-voice review-call-button" @click="openVoice" aria-label="语音通话"><van-icon name="phone-o" size="21"/><span>通话</span></button>
 </section>
 <van-popup data-ui-dialog-id="pd-patient-preview-001" v-model:show="voiceVisible" position="bottom" round closeable class="pp-ai-popup pp-ai-voice-popup" :class="{'wk-call-popup':sceneHome&&['home','chat'].includes(primary)}" :style="{height:'78dvh'}" safe-area-inset-bottom>
  <header class="pp-ai-popup-header"><h2>AI健康管家 · 语音通话</h2><p class="pp-muted">{{chatOrigin.title}} · 和管家说说近况</p></header>
  <div v-if="sceneHome&&['home','chat'].includes(primary)" class="wk-call-portrait"><img src="assets/approved-blue-l1/health-manager-hd.png" alt="AI健康管家"/></div><div v-else class="pp-ai-orb-stage"><div class="pp-ai-voice-orb" role="img" aria-label="AI健康管家动态语音球"><span></span><span></span><span></span></div></div>
  <p class="pp-ai-voice-copy">语音通话暂未连接，可以先用文字交流。</p>
  <div class="pp-ai-voice-controls"><van-button data-ui-action="pi-patient-preview-097" plain type="primary" icon="chat-o" @click="voiceVisible=false;go('chat')">切换文字</van-button><van-button data-ui-action="pi-patient-preview-098" plain @click="voiceVisible=false">返回当前页</van-button></div>
 </van-popup>
 <van-popup v-if="isModuleChat" v-model:show="moduleHistoryVisible" position="left" class="pp-module-history" overlay-class="pp-module-history-overlay" aria-label="历史对话" safe-area-inset-bottom>
  <header class="pp-module-history-header">
   <h2>历史对话</h2>
   <van-button class="pp-module-chat-icon" icon="cross" plain aria-label="关闭历史对话" @click="moduleHistoryVisible=false"/>
  </header>
  <van-cell v-if="currentChatTitle||selectedHistory" class="pp-module-history-entry" title="当前对话" :label="currentChatTitle" is-link clickable @click="returnToCurrentChat"/>
  <section v-for="group in historyGroups" :key="group.day" class="pp-module-history-group">
   <h3>{{group.day}}</h3>
   <van-cell v-for="thread in group.conversations" :key="thread.id" :title="thread.title" :label="thread.module+' · '+thread.time" :aria-current="selectedHistory?.id===thread.id?'true':undefined" is-link clickable @click="openHistoryConversation(thread)"/>
  </section>
  <van-empty v-if="!currentChatTitle&&!historyGroups.length" description="暂无历史对话"/>
 </van-popup>
 <patient-human-chat v-model:show="humanChatVisible"/>
 <patient-accompany-wecom v-model:show="accompanyWecomVisible" :manager="patient.manager" :patient-name="patient.name"/>
 <van-popup v-if="chatForm==='disease_baseline'" :show="true" position="right" class="mi-detail" aria-label="健康病史" :duration="0.2" @update:show="value=>{if(!value)browserFormReturn()}">
  <van-nav-bar title="健康病史" left-arrow left-text="返回" right-text="联系医生" @click-left="browserFormReturn" @click-right="openExternal('hospital')"/>
  <main class="mi-detail-body"><patient-member-pages path="archive/history" :navigate="go" :return-to-parent="returnFromHealthHistory" :read-only="chatFormReadOnly"/></main>
 </van-popup>
 <van-popup v-else :show="chatForm==='basic_profile'" position="bottom" round closeable class="pp-chat-form-popup" aria-label="填写资料" safe-area-inset-bottom @update:show="value=>{if(!value)browserFormReturn()}">
  <patient-browser-intake v-if="chatForm==='basic_profile'" :readonly="chatFormReadOnly" form-id="basic_profile" @saved="browserFormSaved" @return="browserFormReturn"/>
 </van-popup>
 <van-popup v-if="!loggedIn" :show="true" round :close-on-click-overlay="false" :close-on-popstate="false" class="patient-account-popup" role="dialog" aria-modal="true" @open="ui.accountPopupMode=accountState==='visitor'?'register':'login'" :aria-label="(ui.accountPopupMode||(accountState==='visitor'?'register':'login'))==='register'?'注册账号':'登录'">
  <patient-account-view :key="'account-popup:'+(ui.accountPopupMode||accountState)" :mode="ui.accountPopupMode||(accountState==='visitor'?'register':'login')" @login="login" @registered="finishAccountRegistration" @switch-mode="ui.accountPopupMode=$event"/>
 </van-popup>
 <van-tabbar v-if="!loggedIn||!isGuestShare" :inert="!loggedIn||undefined" :aria-hidden="!loggedIn||undefined" :model-value="activeTab" class="pp-tabbar" :border="false" safe-area-inset-bottom><van-tabbar-item data-ui-action="pi-patient-preview-099" :data-ui-record-id="tab[0]" v-for="tab in tabs" :key="tab[0]" :name="tab[0]" @click="route===tab[0]&&isModuleChat?closeModuleChat():go(tab[0])"><template #icon="{active}"><van-icon :name="tab[2]" :style="{color:active?'#0083e6':'#20417d',fontSize:'26px'}"/></template>{{tab[1]}}</van-tabbar-item></van-tabbar>
</div>
<patient-human-chat v-if="loggedIn&&humanChatPageVisible" page show @update:show="backFromHumanChatPage"/>`});
app.use(window.vant);app.config.globalProperties.$productCopy=productCopy;app.mount('#app');
