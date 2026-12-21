import {healthFieldAttributes,healthFieldDefinition} from './health-field-contract.mjs';
import {activeFeelingCheckin,patientPlanCheckins,latestTaskRecords,ensureCheckinMock,addMockPoints,saveMockTask,loadCheckinUiStyles,mockStamp} from './patient-checkin-mock.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {PlanServicePackages,PlanExecutionReview} from './plan-service-packages.mjs';
import {PatientPreviewPlanGuide} from './patient-preview-plan-guide.mjs?v=20261101-visible';
import {PatientPreviewPhaseSummary} from './patient-preview-phase-summary.mjs?v=20261101-visible';
import {PatientPreviewCheckin,CHECKIN_REWARD_POINTS,CHECKIN_VIEW_TASK_IDS,CHECKIN_HISTORY_SAMPLES} from './patient-preview-checkin.mjs?v=20261111-lottery-entry2';
import {PatientPreviewRecordConfirm,PatientPreviewSupportSheet} from './patient-preview-care-assist.mjs?v=20261101-senior';
import {PERSONAL_PLAN_PROTOTYPE,renderPersonalPlanPrototype} from './personal-plan-prototype.mjs';
import {LIFESTYLE_SCENES} from './patient-scene-images.mjs';
import {PATIENT_STANDARD_DIRECTIONS,findPatientStandardTemplate,patientStandardSections} from './patient-standard-plans-data.mjs?v=20261029-care1';
import {PATIENT_CHECKIN_CONTENT_CATEGORIES,patientCheckinContentName} from './patient-checkin-categories.mjs';
import {localPlanDate} from './pc-client-execution-plan-model.mjs';
import {PatientLearningContent,learningItems,learningContentFor} from './patient-learning-content.mjs';

// Fixed, light prototype views. Only navigation and this component's in-memory presentation change.
// No business store, network request, timers, score calculation or task-scheduling engine.
import {submitPatientPlanIntent} from './service-experience-data.mjs';

export const PATIENT_PREVIEW_CARE_ROUTES=['management','plan','plan-execution','followup-plan','plan-customization','education','learning-list','learning-content','reminders','checkin-detail','checkin-questionnaire','learn','lesson','game-list','game','standard-plan','record-history','medication-reminders','assessment','followup','checkin-history','checkin-day','checkin-record'];

const checkinDate=date=>new Date(date+'T00:00:00');
const monthEnd=date=>new Date(date.getFullYear(),date.getMonth()+1,0);
const checkinStatusLabels={complete:'已完成',missed:'未完成',exception:'异常'};
const checkinCompleted=status=>/^(已完成|已记录|已查看|已签到|逾期已补交)$/.test(status||'');
const checkinException=status=>/异常|失败/.test(status||'');

export const plan={...PERSONAL_PLAN_PROTOTYPE,executionReview:{score:100,total:100,period:'2026-10-15 — 2026-10-21',label:'执行很棒',onTime:'7 / 7天',dataComplete:'100%',tasksComplete:'100%'}};
const forms=plan.sections.flatMap(section=>section.forms.map(form=>({...form,sectionTitle:section.title,arrangement:section.arrangement})));
const formById=id=>forms.find(form=>form.id===id);
const formRows=(id,count=4)=>(formById(id)?.fields.slice(0,count)||[]).map(field=>({...healthFieldDefinition(field),...field,formId:id}));
export const tasks=[
 {id:'glucose',title:'记一下今天的血糖',short:'血糖记录',time:'07:30',frequency:'每天',icon:'notes-o',color:'green',description:'按个人已有安排，留下这一次的实际记录。',action:'去记录',indicatorId:'ind_16022e0c64b6',fieldRefId:'iref_d466f741df2f',formId:'acf_80b7e48156fc',rows:[],example:[['空腹血糖','6.8 mmol/L'],['记录时间','07:30']],source:'健康设备中的已有空腹血糖指标'},
 {id:'medication',title:'看看已有用药提醒',short:'用药提醒',time:'08:00',frequency:'每天',icon:'clock-o',color:'orange',description:'只提醒已有安排；药物和用量继续按原有医嘱。',action:'查看提醒',rows:formRows('acf_5b775d4faa98'),source:'已有用药及提醒执行记录表'},
 {id:'food',title:'把今天的饮食记下来',short:'饮食记录',time:'餐后',frequency:'每天',icon:'flower-o',color:'orange',description:'按已有表格记录，不需要一次填写所有内容。',action:'去记录',rows:formRows('acf_2a7f3f4d1be8',4),source:'饮食营养与食品安全记录表'},
 {id:'feeling',title:'说说这几天的近况',short:'近况记录',time:'今天到期',frequency:'每3天',icon:'smile-o',color:'purple',description:'把实际感受留给健康管理师，下次沟通更省心。',action:'看记录表',rows:[...formRows('acf_6049cdaff9cf',1),...formRows('acf_504c602204dd',4).filter(field=>field.label==='本人不适')],source:'个人方案已有感受与支持记录项'},
 {id:'activity',title:'回顾本周的活动',short:'活动记录',time:'今天到期',frequency:'每周',icon:'guide-o',color:'green',description:'回顾本周实际活动和本人感受，沿用已有适宜活动安排。',action:'看记录表',rows:formRows('acf_504c602204dd',4),source:'一般身体活动记录表'},
 {id:'education',title:'看看管理师给您的内容',short:'本周学习',time:'方便时',frequency:'每周',icon:'newspaper-o',color:'blue',description:'本周主题是饮食记录与规律作息。看完有疑问，随时找健康管家。',action:'去看看',rows:formRows('acf_dd9b6c95df63',2),source:'健康教育与技能掌握记录表'}
];
export const questionnaireFields=[formRows('acf_4702812e46e0',20).find(field=>field.label==='夜间睡眠时长'),...formRows('acf_504c602204dd',20).filter(field=>['活动费力感受','本人不适'].includes(field.label))].filter(Boolean);
export function getTaskRecordFields(taskId,{questionnaire=false}={}){
 if(questionnaire)return questionnaireFields;
 const task=tasks.find(row=>row.id===taskId);
 if(!task)return [];
 return task.id==='glucose'?[{id:task.fieldRefId,fieldRefId:task.fieldRefId,formId:task.formId,indicatorId:task.indicatorId,label:'空腹血糖',type:'number',unit:'mmol/L'},
  {id:'record-time',fieldKey:'execution.recordTime',label:'记录时间',type:'time',unit:''}]:task.rows;
}

const lessons=[
 {id:'food',title:'吃得明白，记录更轻松',tag:'饮食记录',intro:'用一张图，了解日常饮食记录。',image:'assets/education/food-game.svg',cover:LIFESTYLE_SCENES.food,alt:'饮食教育图片：调味先尝一尝，再按需少量加，酱油也含盐。'},
 {id:'activity',title:'每天动一动，量力来',tag:'已有活动安排',intro:'熟悉的活动，按个人已有安排来做。',image:'assets/education/activity-game.svg',cover:LIFESTYLE_SCENES.hardware,alt:'活动教育图片：按已确认的个人活动安排量力做。'}
];
// Restore the existing static game names and complete screens without inventing a new quiz or reward policy.
const games=[
 {id:'food',title:'看图选一选',subtitle:'调味怎么选？',image:'assets/education/food-game.svg',cover:LIFESTYLE_SCENES.play},
 {id:'activity',title:'健康对不对',subtitle:'量力动一动',image:'assets/education/activity-game.svg',cover:LIFESTYLE_SCENES.hardware},
];
export const PatientPreviewCare={
 name:'PatientPreviewCare',components:{PlanServicePackages,PlanExecutionReview,PatientPreviewPlanGuide,PatientPreviewPhaseSummary,PatientPreviewRecordConfirm,PatientPreviewSupportSheet,PatientPreviewCheckin,PatientLearningContent},props:{route:{type:String,default:'management'}},
 setup(props){
  const {inject,ref,computed,watch,toRef,reactive,unref}=window.Vue;
  const ctx=inject('previewContext');
  const mock=ensureCheckinMock(ctx),settings=ctx.ui.rewardSettings;loadCheckinUiStyles();
  const go=target=>ctx.go(target);
  const completed=toRef(ctx.ui,'completed');
  // Shared presentation only; switching modules keeps the same visible example balance.
  const points=toRef(ctx.ui,'points'),taskRewards=toRef(ctx.ui,'taskRewards'),lastTaskReward=toRef(ctx.ui,'lastTaskReward');
  const daily=ctx.ui.checkinDaily;
  const viewedVideo=toRef(ctx.ui,'videoViewed'),videoClaimed=toRef(ctx.ui,'videoClaimed'),sharedLearning=toRef(ctx.ui,'sharedLearning'),shareSheet=ref(false),sharePreview=ref(false);
  const shareOptions=[{name:'微信朋友',icon:'wechat'}];
  const draw=()=>ctx.go('education/lottery');
  const goPoints=()=>ctx.goPoints('education');
  const filter=ref('todo');
  const checkinEncouragement=ref(false);
  const primary=computed(()=>props.route.split('/')[0]);
  const taskId=computed(()=>props.route.split('/')[1]||'glucose');
  const samplePlan=computed(()=>unref(ctx.patient)?.id===PATIENT_FULL_CASE.patientId);
  const scheduled=computed(()=>primary.value==='checkin-detail'&&taskId.value==='feeling'?activeFeelingCheckin(unref(ctx.patient)?.id):null);
  const taskAvailable=computed(()=>samplePlan.value||Boolean(scheduled.value));
  const selectedTask=computed(()=>{
   const original=tasks.find(task=>task.id===taskId.value)||tasks[0],item=scheduled.value;
   return item?{...original,title:item.title,time:item.time,description:item.content,frequency:'本次执行',planTitle:item.planTitle}:original;
  });
  const patientLearningItems=computed(()=>{const patient=unref(ctx.patient);const glucose=String(patient?.focus||'').includes('糖尿病');return learningItems.filter(item=>!item.directions?.length||glucose&&item.directions.includes('t2dm'));});
  const selectedLesson=computed(()=>lessons.find(lesson=>lesson.id===taskId.value)||lessons[0]);
  const selectedGame=computed(()=>games.find(game=>game.id===taskId.value)||games[0]);
  const selectedLearning=computed(()=>primary.value==='lesson'?{...selectedLesson.value,id:'lesson-'+selectedLesson.value.id,kind:'article',typeName:'科普图文',shareReward:5}:learningContentFor(taskId.value)||{id:'missing',kind:'missing',typeName:'健康内容',title:'未找到该内容'});
  const learningShared=computed(()=>sharedLearning.value.includes(selectedLearning.value.id));
  const learningTab=ref('video');
  const learningKinds=[{id:'video',name:'视频'},{id:'article',name:'图文'}];
  const videoProgress=ref(0);
  const videoLength=computed(()=>selectedLearning.value.playbackTime||'00:30');
  const previewVideo=()=>{viewedVideo.value=true;videoProgress.value=100;claimVideo();};
  const updateVideo=event=>{const media=event.target;if(media.duration)videoProgress.value=Math.min(100,media.currentTime/media.duration*100);};
  const claimVideo=()=>{if(!viewedVideo.value||videoClaimed.value)return;videoClaimed.value=true;addMockPoints(ctx,settings.video,'看一看：'+selectedLearning.value.title,'video-'+selectedLearning.value.id);ctx.notice('观看演示积分已领取');};
  const openLearningShare=()=>{if(learningShared.value){ctx.notice('本条内容的分享奖励已领取');return;}shareSheet.value=true;};
  const selectLearningShare=()=>{shareSheet.value=false;sharePreview.value=true;};
  const completeLearningShare=()=>{if(learningShared.value)return;sharedLearning.value=[...sharedLearning.value,selectedLearning.value.id];addMockPoints(ctx,settings.share,'内容分享：'+selectedLearning.value.title,'share-'+selectedLearning.value.id);ctx.notice('示例分享积分已领取');};
  watch(primary,()=>{shareSheet.value=false;sharePreview.value=false;followupVisible.value=false;customResult.value=false;});
  const standardArg=computed(()=>decodeURIComponent(props.route.split('/')[1]||''));
  const selectedStandardDirection=computed(()=>PATIENT_STANDARD_DIRECTIONS.find(direction=>direction.id===standardArg.value||direction.templates.some(template=>template.id===standardArg.value)));
  const selectedStandard=computed(()=>findPatientStandardTemplate(standardArg.value)||selectedStandardDirection.value?.templates[0]||null);
  const standardSections=computed(()=>selectedStandard.value?patientStandardSections(selectedStandard.value):[]);
  const standardOpen=ref([]),planDetails=ref([]);
  watch(standardArg,()=>{standardOpen.value=[];});
  const openStandardDirection=direction=>go('standard-plan/'+direction.templates[0].id);
  const pending=computed(()=>tasks.filter(task=>!completed.value.includes(task.id)));
  const visibleTasks=computed(()=>filter.value==='done'?tasks.filter(task=>completed.value.includes(task.id)):filter.value==='all'?tasks:pending.value);
  const taskGroups=computed(()=>[{title:'每天执行',tasks:visibleTasks.value.filter(task=>task.frequency==='每天')},{title:'本次到期',tasks:visibleTasks.value.filter(task=>task.frequency!=='每天')}].filter(group=>group.tasks.length));
  const executionGroups=[{title:'每天执行',tasks:tasks.filter(task=>task.frequency==='每天')},{title:'按周期执行',tasks:tasks.filter(task=>task.frequency!=='每天')}];
  const taskTag=task=>task.id==='glucose'?'关键指标':task.id==='medication'?'常规记录':'非关键记录';
  const progress=computed(()=>Math.round(completed.value.length/tasks.length*100));
  const hasPlan=computed(()=>taskId.value!=='empty');
  const recordValues=ctx.ui.taskRecordDraft.values;
  const definitions=new Map(PATIENT_FULL_CASE.chapters.flatMap(chapter=>chapter.groups.flatMap(group=>group.fields)).map(field=>[field.fieldRefId,field]));
  const fieldDefinition=field=>definitions.get(field.fieldRefId)||field;
  const fieldOptions=field=>fieldDefinition(field).options||[];
  const isMulti=field=>fieldDefinition(field).type==='multiselect';
  for(const field of tasks.flatMap(task=>task.rows))if(isMulti(field)&&!Array.isArray(recordValues[field.fieldRefId]))recordValues[field.fieldRefId]=recordValues[field.fieldRefId]?[String(recordValues[field.fieldRefId])]:[];
  const formatValue=value=>Array.isArray(value)?value.join('、'):String(value??'未填写');
  const fieldInputType=field=>{const type=fieldDefinition(field).type;return type==='number'?'number':type==='textarea'?'textarea':['date','time'].includes(type)?type:'text';};
  const glucose=toRef(ctx.ui.taskRecordDraft,'glucose'),recordTime=toRef(ctx.ui.taskRecordDraft,'recordTime');
  const submitQuestionnaire=()=>{const task=tasks.find(task=>task.id==='feeling');completeTask(task,questionnaireFields.map(field=>({id:field.fieldRefId,fieldRefId:field.fieldRefId,formId:field.formId,indicatorId:field.indicatorId,label:field.label,value:recordValues[field.fieldRefId],unit:field.unit||''})));go('checkin-record/'+mock.records.find(row=>row.taskId===task.id&&row.date===daily.date).id);};
  const followups=[{date:'10月21日',title:'饮食记录与日常安排回顾',summary:'回看饮食记录、作息及本人感受。',next:'继续按已确认的个人方案记录。'},{date:'10月28日',title:'本轮执行与记录回顾',summary:'已完成饮食和用药提醒记录，部分测量记录仍待补充。',next:'补齐本次到期记录；后续安排由健管师确认。'}];
  const selectedFollowup=ref(followups[1]),followupVisible=ref(false);
  const openFollowup=item=>{selectedFollowup.value=item;followupVisible.value=true;};
  const customization=reactive({support:'',note:''}),customResult=ref(false);
  const submitCustomization=()=>{
   if(!ctx.loggedIn.value){go('login');return;}
   if(customResult.value||!customization.support.trim()&&!customization.note.trim())return;
   try{submitPatientPlanIntent(ctx.patient.value.id,{...customization});}catch(error){ctx.notice(error.message);return;}
   Object.assign(customization,{support:'',note:''});customResult.value=true;
  };
  const activities=PATIENT_CHECKIN_CONTENT_CATEGORIES.map(item=>({...item,image:'assets/education/checkin-'+item.image+'-card.svg?v=20261030-vector',description:item.id==='answer'?'轻松答日常问卷':item.description,reward:{watch:'30秒 +5积分',play:'边玩边学攒积分',read:'分享 +5积分',answer:'完成问卷攒积分',measure:'按计划来打卡'}[item.id]}));
  const isDone=task=>!['checkin-detail','checkin-questionnaire'].includes(primary.value)&&completed.value.includes(task.id);
  const openTask=task=>go('checkin-detail/'+task.id);
  const isViewTask=task=>CHECKIN_VIEW_TASK_IDS.includes(task.id);
  ctx.ui.taskAttachments??=[];
  const attachments=computed(()=>ctx.ui.taskAttachments);
  const selectTaskFiles=event=>{for(const file of event.target.files||[]){ctx.ui.taskAttachments.push({id:'attachment-'+mock.next++,name:file.name,type:file.type,size:file.size,url:URL.createObjectURL(file)});}event.target.value='';};
  const removeAttachment=item=>{URL.revokeObjectURL(item.url);ctx.ui.taskAttachments=ctx.ui.taskAttachments.filter(row=>row.id!==item.id);};
  const previewAttachment=item=>{if(item.type.startsWith('image/'))window.vant.showImagePreview({images:[item.url],closeable:true});};
  const taskSnapshot=task=>getTaskRecordFields(task.id).map(field=>({...field,id:field.fieldRefId||field.id,value:task.id==='glucose'?(field.fieldKey==='execution.recordTime'?recordTime.value:glucose.value):recordValues[field.fieldRefId]??(samplePlan.value?field.value:''),unit:field.unit||''}));
  if(samplePlan.value)for(const task of tasks.filter(task=>completed.value.includes(task.id)))if(!mock.records.some(row=>row.taskId===task.id&&row.date===daily.date)){const row=saveMockTask(ctx,task,taskSnapshot(task));row.submittedAt=daily.date+' '+(task.id==='food'?'12:30':'08:00');row.note='既有任务记录样例，供界面查看。';}
  const completeTask=(task,submittedRows=null)=>{
   if(!task)return;
   const record=saveMockTask(ctx,task,submittedRows||taskSnapshot(task),task.id==='food'?attachments.value:[]);
   if(!record||completed.value.includes(task.id))return record;
   completed.value=[...completed.value,task.id];
   if(!Object.hasOwn(taskRewards.value,task.id)){
    taskRewards.value={...taskRewards.value,[task.id]:settings.task};
    addMockPoints(ctx,settings.task,task.short,'task-'+daily.date+'-'+task.id);
    lastTaskReward.value={taskId:task.id,label:task.short,amount:settings.task,kind:isViewTask(task)?'view':'record'};
   }
   ctx.notice(task.short+'已记录');return record;
  };
  const done=()=>{const record=completeTask(selectedTask.value);if(record)go('checkin-record/'+record.id);};
  const welfareActivities=computed(()=>[
   {id:'watch',name:'看一看',description:'健康视频与图文',icon:'play-circle-o',tone:'green',reward:'可得积分',action:'去看看',route:'learning-list',done:videoClaimed.value},
   {id:'read',name:'读一读',description:'日常健康小知识',icon:'description-o',tone:'blue',reward:'可得积分',action:'去阅读',route:'learn',done:completed.value.includes('education')},
   {id:'play',name:'玩一玩',description:'轻松学健康知识',icon:'smile-o',tone:'orange',reward:'可得积分',action:'去玩一玩',route:'game-list',done:Object.hasOwn(daily.welfareRewards,'play')},
   {id:'answer',name:'答一答',description:'说说最近的情况',icon:'todo-list-o',tone:'purple',reward:'可得积分',action:'去填写',route:'checkin-answer',done:completed.value.includes('feeling')},
   {id:'measure',name:'测一测',description:'按计划记录指标',icon:'chart-trending-o',tone:'green',reward:'可得积分',action:'去记录',route:'checkin-detail/glucose',done:completed.value.includes('glucose')},
  ].map(item=>({...item,name:patientCheckinContentName(item.id)})));
  const openWelfare=item=>{if(!item.done)go(item.route);};
  const completePlay=()=>{
   if(Object.hasOwn(daily.welfareRewards,'play'))return;
   daily.welfareRewards={...daily.welfareRewards,play:settings.game};addMockPoints(ctx,settings.game,'小游戏：'+selectedGame.value.title,'welfare-play');ctx.notice('本次游戏演示积分已领取');
  };
  // These are presentation states only; existing task definitions and completion are unchanged.
  ctx.ui.seniorAssist??={laterTaskIds:[]};
  const laterTaskIds=toRef(ctx.ui.seniorAssist,'laterTaskIds');
  const confirmVisible=ref(false),supportVisible=ref(false),supportMode=ref('difficulty'),supportSubject=ref('');
  const confirmationDate=computed(()=>{const [year,month,day]=daily.date.split('-');const date=year+'年'+Number(month)+'月'+Number(day)+'日';return primary.value==='checkin-detail'&&selectedTask.value.id==='glucose'?date+' · '+recordTime.value:date;});
  const confirmationRows=computed(()=>primary.value==='checkin-detail'&&selectedTask.value.id==='glucose'
   ?[{id:selectedTask.value.indicatorId,indicatorId:selectedTask.value.indicatorId,label:'空腹血糖',value:glucose.value,unit:'mmol/L'}]
   :(primary.value==='checkin-questionnaire'?questionnaireFields:selectedTask.value.rows).map(field=>({id:field.fieldRefId,fieldRefId:field.fieldRefId,formId:field.formId,indicatorId:field.indicatorId,label:field.label,value:recordValues[field.fieldRefId]??'',unit:field.unit||''})).concat(primary.value==='checkin-detail'&&selectedTask.value.id==='food'?attachments.value.map(item=>({id:item.id,label:'本次附件',value:item.name,unit:''})):[]));
  const requestRecordConfirmation=()=>{
   if(confirmationRows.value.every(row=>row.value===null||row.value===undefined||String(row.value).trim()==='')){ctx.notice('请先填写本次记录');return;}
   if(primary.value==='checkin-detail'&&selectedTask.value.id==='glucose'&&(!String(glucose.value).trim()||!recordTime.value)){ctx.notice('请填写血糖和记录时间');return;}
   confirmVisible.value=true;
  };
  const gameChoice=ref(''),gameResult=ref(false);
  const gameOptions=computed(()=>selectedGame.value.id==='food'?['先尝味道，再按已有安排加调味','不看已有安排，凭习惯加调味']:['按本人已有活动安排量力进行','和别人比较活动强度']);
  const finishGame=()=>{if(!gameChoice.value)return;gameResult.value=true;completePlay();};
  const historyDraft=reactive({mode:'month',year:daily.date.slice(0,4),month:daily.date.slice(0,7),start:daily.date.slice(0,7)+'-01',end:daily.date});
  const historyFilter=ref(''),historyQuery=ref(null),historySelected=ref(checkinDate(daily.date));
  const historyDate=computed(()=>localPlanDate(historySelected.value));
  const publishedCheckins=computed(()=>{
   const patient=unref(ctx.patient);
   return unref(ctx.loggedIn)&&!samplePlan.value?patientPlanCheckins(patient?.id,{patient}):[];
  });
  function scheduledCheckins(date){
   if(!samplePlan.value)return publishedCheckins.value.filter(task=>task.date===date);
   if(date===daily.date)return tasks;
   const datedTasks=unref(ctx.patient)?.tasks?.filter(task=>task.date===date&&!['已取消','已撤销'].includes(task.status))||[];
   if(datedTasks.length)return datedTasks;
   return date>=plan.start&&date<=plan.end?tasks.filter(task=>task.frequency==='每天'):[];
  }
  const checkinEvents=computed(()=>{
   const byDate=new Map();
   for(const row of [...mock.signins,...mock.records]){
    if(!byDate.has(row.date))byDate.set(row.date,[]);
    byDate.get(row.date).push(row);
   }
   return byDate;
  });
  const trackedDates=computed(()=>[...checkinEvents.value.keys()].sort());
  const signedDates=computed(()=>new Set(mock.signins.map(row=>row.date)));
  function taskReceipt(task,rows){
   if(!task.planId)return rows.find(row=>(row.taskId||row.id)===task.id);
   return mock.records.find(row=>row.planItemId===task.id&&row.planId===task.planId&&row.cycleId===task.cycleId
    &&(row.customerId||row.patientId)===task.customerId);
  }
  function taskState(task,receipt,date){
   if(checkinException(receipt?.status||task.status))return 'exception';
   if(checkinCompleted(receipt?.status||task.status)||receipt?.local===false
    ||(samplePlan.value&&date===daily.date&&completed.value.includes(task.id)))return 'complete';
   return 'missed';
  }
  function historyStatus(date){
   const rows=checkinEvents.value.get(date)||[];
   const records=checkinRowsForDate(date);
   const planned=scheduledCheckins(date).map(task=>taskState(task,taskReceipt(task,records),date));
   if(planned.includes('exception')||rows.some(row=>checkinException(row.status)))return 'exception';
   if(rows.some(row=>!checkinCompleted(row.status)&&/未完成|未签到|漏签|逾期|已过期/.test(row.status||'')))return 'missed';
   if(planned.includes('missed'))return date<=daily.date?'missed':'';
   if(planned.includes('complete')||signedDates.value.has(date)||rows.some(row=>checkinCompleted(row.status)))return 'complete';
   if(date<daily.date&&date>=trackedDates.value[0])return 'missed';
   return '';
  }
  const historyRange=computed(()=>{
   if(historyQuery.value)return historyQuery.value;
   const first=[trackedDates.value[0],publishedCheckins.value[0]?.date,daily.date].filter(Boolean).sort()[0];
   const last=[trackedDates.value.at(-1),publishedCheckins.value.at(-1)?.date,daily.date].filter(Boolean).sort().at(-1);
   return {start:checkinDate((first<daily.date?first:daily.date).slice(0,7)+'-01'),end:monthEnd(checkinDate(last>daily.date?last:daily.date))};
  });
  const historySwitch=computed(()=>historyRange.value.start.getFullYear()===historyRange.value.end.getFullYear()?'month':'year-month');
  const selectedHistoryStatus=computed(()=>historyStatus(historyDate.value));
  const formatHistoryDay=day=>({...day,status:historyStatus(localPlanDate(day.date))});
  const pickHistoryDay=date=>{historySelected.value=date;};
  function pickHistoryMonth({date}){
   const month=localPlanDate(date).slice(0,7);
   const {start,end}=historyRange.value;
   const latest=trackedDates.value.findLast(item=>item.startsWith(month)&&item>=localPlanDate(start)&&item<=localPlanDate(end));
   const first=checkinDate(month+'-01');
   pickHistoryDay(latest?checkinDate(latest):first<start?start:first);
  }
  function queryHistory(){
   const {mode,year,month,start,end}=historyDraft;
   const queryStart=mode==='year'?year+'-01-01':mode==='month'?month+'-01':start;
   const first=checkinDate(queryStart);
   const last=mode==='year'?checkinDate(year+'-12-31'):mode==='month'?monthEnd(first):checkinDate(end);
   if(!localPlanDate(first)||!localPlanDate(last)||first>last){ctx.notice('请选择有效的查询日期');return;}
   historyQuery.value={start:first,end:last};
   pickHistoryDay(daily.date>=localPlanDate(first)&&daily.date<=localPlanDate(last)?checkinDate(daily.date):first);
   historyFilter.value='';
  }
  const recordDate=computed(()=>primary.value==='checkin-history'?historyDate.value:taskId.value);
  const daySignIn=computed(()=>mock.signins.find(row=>row.date===recordDate.value));
  function checkinRowsForDate(date){
   const records=latestTaskRecords(mock.records.filter(row=>row.date===date));
   const samples=samplePlan.value?(CHECKIN_HISTORY_SAMPLES[date]?.records||[]).filter(row=>row.id!=='sign-in'&&!records.some(saved=>saved.taskId===row.id)):[];
   return [...records.map(row=>({...row,time:row.submittedAt?.slice(11)||row.time,note:row.status,local:true})),...samples.map(row=>({...row,date,name:row.name||tasks.find(task=>task.id===row.id)?.short||'当日记录',local:false}))];
  }
  const dayRecords=computed(()=>checkinRowsForDate(recordDate.value));
  const dayTaskRows=computed(()=>{
   const date=recordDate.value,rows=[...dayRecords.value];
   for(const task of scheduledCheckins(date)){
    const receipt=taskReceipt(task,dayRecords.value);
    const state=taskState(task,receipt,date);
    const index=receipt?rows.findIndex(row=>row.id===receipt.id):-1;
    if(index>=0){rows[index]={...rows[index],note:checkinStatusLabels[state],statusMark:state};continue;}
    rows.push({id:'task:'+task.id,name:task.short||task.name||task.title,time:task.time,note:checkinStatusLabels[state],statusMark:state,canOpen:false});
   }
   return rows;
  });
  const historyTimeline=computed(()=>{
   const rows=[...dayTaskRows.value];
   const signIn=daySignIn.value;
   if(signIn)rows.push({id:'daily-signin',name:'每日签到',time:signIn.time,note:signIn.reward?'+'+signIn.reward+'积分':signIn.status||'已签到',isSignIn:true});
   return rows.sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  });
  const historicalDetail=ref(null),selectedRecord=computed(()=>mock.records.find(row=>row.id===taskId.value));
  const openDayRecord=row=>{if(row.local)go('checkin-record/'+row.id);else historicalDetail.value=row;};
  const viewSubmitted=()=>{const row=mock.records.findLast(row=>row.taskId===selectedTask.value.id&&row.date===daily.date);if(row)go('checkin-record/'+row.id);};
  const confirmRecord=()=>{confirmVisible.value=false;if(primary.value==='checkin-questionnaire')submitQuestionnaire();else done();};
  const openSupport=(mode,subject)=>{supportMode.value=mode;supportSubject.value=subject||selectedTask.value.short;supportVisible.value=true;};
  const markLater=()=>{if(!laterTaskIds.value.includes(selectedTask.value.id))laterTaskIds.value=[...laterTaskIds.value,selectedTask.value.id];};
  const contactManager=()=>{supportVisible.value=false;go('help');};
  watch(()=>props.route,()=>{
   confirmVisible.value=false;supportVisible.value=false;
   const current=primary.value;
   if(current!=='education')daily.rewardDialog=false;
   if(current==='education'&&!daily.signed){
    daily.signed=true;addMockPoints(ctx,daily.signInReward,'每日签到','signin-'+daily.date);if(!mock.signins.some(row=>row.date===daily.date))mock.signins.push({date:daily.date,time:mockStamp().slice(11),reward:daily.signInReward,example:true});daily.signed=true;daily.rewardDialog=true;
   }
   if(current==='game'){gameChoice.value='';gameResult.value=false;}
   if(current==='learning-content')videoProgress.value=0;
  },{immediate:true});
  const personalPlanHtml=renderPersonalPlanPrototype();
  const reminder=plan.sections.find(section=>section.id==='08');
  const patientName=computed(()=>{const patient=ctx.patient?.value??ctx.patient;return patient?.name||plan.patientName;});
  return {taskId,taskAvailable,fieldAttributes:healthFieldAttributes,mock,settings,attachments,selectTaskFiles,removeAttachment,previewAttachment,fieldOptions,isMulti,formatValue,videoProgress,videoLength,updateVideo,gameChoice,gameResult,gameOptions,finishGame,historyDraft,historyFilter,historySelected,historyDate,historyRange,historySwitch,selectedHistoryStatus,formatHistoryDay,pickHistoryDay,pickHistoryMonth,checkinStatusLabels,localPlanDate,queryHistory,historyTimeline,daySignIn,dayTaskRows,historicalDetail,selectedRecord,openDayRecord,viewSubmitted,go,primary,plan,forms,tasks,lessons,pending,visibleTasks,filter,isDone,openTask,selectedTask,selectedLesson,done,personalPlanHtml,reminder,patientName,completed,standardDirections:PATIENT_STANDARD_DIRECTIONS,selectedStandardDirection,selectedStandard,standardSections,standardOpen,planDetails,openStandardDirection,games,selectedGame,points,taskRewards,lastTaskReward,daily,welfareActivities,openWelfare,rewardPoints:computed(()=>Object.hasOwn(taskRewards.value,selectedTask.value.id)?0:settings.task),isViewTask,draw,learningItems:patientLearningItems,selectedLearning,learningTab,learningKinds,viewedVideo,videoClaimed,learningShared,shareSheet,sharePreview,shareOptions,previewVideo,claimVideo,openLearningShare,selectLearningShare,completeLearningShare,goPoints,taskGroups,executionGroups,taskTag,progress,hasPlan,recordValues,fieldInputType,glucose,recordTime,questionnaireFields,submitQuestionnaire,followups,selectedFollowup,followupVisible,openFollowup,customization,customResult,submitCustomization,activities,confirmVisible,confirmationDate,confirmationRows,requestRecordConfirmation,confirmRecord,supportVisible,supportMode,supportSubject,openSupport,markLater,contactManager,laterTaskIds,checkinEncouragement};
 },
 template:`
 <div class="pp-care">
  <van-empty v-if="!taskAvailable&&['checkin-detail','checkin-questionnaire'].includes(primary)" description="暂无本人安排或记录"/>
  <template v-else-if="primary==='checkin-history'">
   <section class="pp-card ck-record-calendar" aria-label="打卡记录日历">
    <van-calendar :poppable="false" :show-title="false" :show-mark="false" :show-confirm="false"
     :min-date="historyRange.start" :max-date="historyRange.end" :default-date="historySelected" :switch-mode="historySwitch" :first-day-of-week="1"
     :formatter="formatHistoryDay" @select="pickHistoryDay" @panel-change="pickHistoryMonth">
     <template #text="day">
      <button v-if="day.type!=='disabled'" type="button" class="ck-record-date" :aria-label="localPlanDate(day.date)+(day.status?' '+checkinStatusLabels[day.status]:'')" :aria-pressed="day.type==='selected'" :aria-current="localPlanDate(day.date)===daily.date?'date':undefined">
       <span class="ck-date-number">{{day.text}}</span>
       <span v-if="day.status" class="ck-record-dot" :data-status="day.status" aria-hidden="true"/>
      </button>
      <span v-else>{{day.text}}</span>
     </template>
    </van-calendar>
    <div class="ck-record-legend" aria-label="打卡状态图例">
     <span><i class="ck-record-dot" data-status="complete" aria-hidden="true"/>已完成</span>
     <span><i class="ck-record-dot" data-status="missed" aria-hidden="true"/>未完成／异常</span>
    </div>
   </section>
   <section class="pp-card ck-record-day" aria-label="当天打卡记录">
    <div class="ck-record-heading">
     <h2><time :datetime="historyDate">{{historyDate}}</time></h2>
     <van-tag v-if="selectedHistoryStatus" class="ck-record-tag" :data-status="selectedHistoryStatus" plain>{{checkinStatusLabels[selectedHistoryStatus]}}</van-tag>
    </div>
    <div v-if="historyTimeline.length" class="ck-record-timeline">
     <van-cell v-for="row in historyTimeline" :key="row.id" :title="row.name" :label="row.time" :is-link="!row.isSignIn&&row.canOpen!==false" @click="!row.isSignIn&&row.canOpen!==false&&openDayRecord(row)">
      <template #value><van-tag v-if="row.statusMark" class="ck-record-tag" :data-status="row.statusMark" plain>{{row.note}}</van-tag><span v-else>{{row.note}}</span></template>
     </van-cell>
    </div>
    <p v-else class="pp-muted">当天没有打卡记录</p>
   </section>
   <van-collapse v-model="historyFilter" accordion :border="false" class="pp-card pcx-history-fields">
    <van-collapse-item name="query" title="按年／月查记录">
     <van-tabs v-model:active="historyDraft.mode"><van-tab title="按年" name="year"/><van-tab title="按月" name="month"/><van-tab title="日期范围" name="range"/></van-tabs>
     <van-field v-if="historyDraft.mode==='year'" v-model="historyDraft.year" label="年份" type="number"/>
     <van-field v-if="historyDraft.mode==='month'" v-model="historyDraft.month" label="月份" type="month"/>
     <template v-if="historyDraft.mode==='range'"><van-field v-model="historyDraft.start" label="开始日期" type="date"/><van-field v-model="historyDraft.end" label="结束日期" type="date"/></template>
     <van-button block type="primary" @click="queryHistory" data-ui-action="queryHistory" data-ui-component="patient-preview-care">查询记录</van-button>
    </van-collapse-item>
   </van-collapse>
   <van-button block plain @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回今日打卡</van-button>
  </template>
  <template v-else-if="primary==='checkin-day'"><section class="pp-card"><h1>{{taskId}}的记录</h1><van-cell v-if="daySignIn" title="每日签到" :label="daySignIn.time+' · 已签到'" :value="'+'+daySignIn.reward+'积分'"/><van-empty v-else description="当天无签到记录"/></section><section class="pp-card"><h2>当天待办与记录</h2><van-cell v-for="row in dayTaskRows" :key="row.id" :title="row.name" :label="row.time" :value="row.note" :is-link="row.canOpen!==false" @click="row.canOpen!==false&&openDayRecord(row)"/><van-empty v-if="!dayTaskRows.length" description="当天没有执行记录"/></section><van-button block plain @click="go('checkin-history')" data-ui-action="go('checkin-history')" data-ui-component="patient-preview-care">返回历史查询</van-button></template>
  <template v-else-if="primary==='checkin-record'"><template v-if="selectedRecord"><section class="pp-card"><van-tag plain type="primary">{{selectedRecord.status}}</van-tag><h1>{{selectedRecord.name}}</h1><van-cell title="记录日期" :value="selectedRecord.date"/><van-cell title="打卡时间" :label="selectedRecord.submittedAt"/><van-cell title="个人方案" :label="selectedRecord.planTitle+' · '+selectedRecord.planVersion"/><van-cell v-for="row in selectedRecord.rows" :key="row.id" :title="row.label" :label="formatValue(row.value)+(row.unit?' '+row.unit:'')"/></section><section v-if="selectedRecord.attachments.length" class="pp-card"><h2>本次附件</h2><a v-for="item in selectedRecord.attachments" :key="item.id" class="pcx-attachment" :href="item.url" target="_blank" rel="noopener"><img v-if="item.type.startsWith('image/')" :src="item.url" :alt="item.name"/><strong>{{item.name}}</strong><span>查看附件</span></a></section><section class="pp-card"><h2>本次积分</h2><p>本次获得{{taskRewards[selectedRecord.taskId]||0}}积分，重复查看不再领取。</p><van-button block type="primary" @click="go('points-history')" data-ui-action="go('points-history')" data-ui-component="patient-preview-care">查看积分明细</van-button></section></template><van-empty v-else description="暂未找到这次记录"/><van-button block plain @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回今日打卡</van-button><van-button block plain @click="go('checkin-history')" data-ui-action="go('checkin-history')" data-ui-component="patient-preview-care">查看历史记录</van-button></template>
  <template v-else-if="primary==='management'">
   <div class="pp-care-pagehead"><span class="pp-care-kicker">我的养护</span><h1>查看个人方案</h1><p class="pp-muted">方案在这里看，今天要做的事去打卡。</p></div>
   <section v-if="hasPlan" class="pp-card pp-care-plan">
    <div class="pp-care-cardtitle"><span class="pp-care-icon"><van-icon name="todo-list-o"/></span><span class="pp-badge">健管师已确认</span></div>
    <h2>{{$productCopy(patientName)}}的个人方案</h2><p class="pp-care-planname">{{$productCopy(plan.title)}}</p><p class="pp-muted">{{$productCopy(plan.goal)}}</p>
    <div class="pp-care-progress"><p>服务周期：{{$productCopy(plan.start)}} — {{$productCopy(plan.end)}}</p><div><span>今日执行</span><strong>{{$productCopy(completed.length)}} / {{$productCopy(tasks.length)}}项</strong></div><van-progress :percentage="progress" :show-pivot="false" stroke-width="6"/></div>
    <button class="pp-execution-summary" @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care"><span>上阶段执行评分</span><strong>{{$productCopy(plan.executionReview.score)}}分 <van-icon name="arrow"/></strong></button>
    <div class="pp-care-author"><span>健康管理师 {{$productCopy(plan.author)}}</span><span>V{{$productCopy(plan.version)}}</span></div>
    <van-button type="primary" block @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care">查看完整个人方案<van-icon name="arrow"/></van-button>
    <patient-preview-plan-guide :plan="plan"/>
    <van-button block plain class="pp-senior-plan-help" icon="question-o" @click="openSupport('difficulty','我的个人方案')" data-ui-action="openSupport('difficulty','我的个人方案')" data-ui-component="patient-preview-care">这项有困难</van-button>
   </section>
   <section v-else class="pp-card pp-care-empty"><van-empty image="search" description="暂未收到个人方案"><van-button type="primary" block @click="go('plan-customization')" data-ui-action="go('plan-customization')" data-ui-component="patient-preview-care">请健管师帮我定制</van-button></van-empty></section>
   <van-cell-group inset><template v-if="hasPlan"><van-cell title="执行计划" label="每天执行与按周期执行" icon="todo-list-o" is-link @click="go('plan-execution')"/><van-cell title="随访计划" label="每周三随访一次" icon="calendar-o" is-link @click="go('followup-plan')"/><van-cell title="阶段回顾" label="查看记录与健康管理师的意见" icon="chart-trending-o" is-link @click="go('assessment')"/></template><van-cell title="方案有不明白，找健康管家" icon="service-o" is-link @click="go('help')"/></van-cell-group>
   <section class="pp-card pe-latest-report"><van-cell title="本周健康周报已送达" label="10月26日—11月1日 · 陈晓敏已确认" icon="description-o" is-link @click="go('weekly-report/nv1-glucose-w1')"/><van-cell title="听点评 · 看记录 · 说说感受" is-link @click="go('health-reports')"/></section>
   <section class="pp-section"><h2>我的管理与服务</h2><van-cell title="我的完整服务安排" label="本阶段服务、健康内容、语音与关怀" is-link @click="go('service-overview')"/><div class="pe-shortcuts"><button @click="go('service-overview')" data-ui-action="go('service-overview')" data-ui-component="patient-preview-care"><van-icon name="todo-list-o"/>阶段与频次</button><button @click="go('service-materials')" data-ui-action="go('service-materials')" data-ui-component="patient-preview-care"><van-icon name="newspaper-o"/>本周健康内容</button><button @click="go('service-voices')" data-ui-action="go('service-voices')" data-ui-component="patient-preview-care"><van-icon name="volume-o"/>语音陪伴</button><button @click="go('family-center')" data-ui-action="go('family-center')" data-ui-component="patient-preview-care"><van-icon name="friends-o"/>我的家庭</button><button @click="go('care-center')" data-ui-action="go('care-center')" data-ui-component="patient-preview-care"><van-icon name="like-o"/>暖心关怀</button><button @click="go('plan-execution')" data-ui-action="go('plan-execution')" data-ui-component="patient-preview-care"><van-icon name="passed"/>方案执行</button><button @click="go('stage-reports')" data-ui-action="go('stage-reports')" data-ui-component="patient-preview-care"><van-icon name="description-o"/>阶段报告</button><button @click="go('service-calendar')" data-ui-action="go('service-calendar')" data-ui-component="patient-preview-care"><van-icon name="calendar-o"/>服务日历</button><button @click="go('feedback-center')" data-ui-action="go('feedback-center')" data-ui-component="patient-preview-care"><van-icon name="chat-o"/>我的反馈</button></div></section>
   <section class="pp-care-cases"><h2>各类标准方案</h2><p class="pp-muted">点开了解，不改变您的个人安排。</p><div class="pp-care-direction-list"><van-button v-for="direction in standardDirections" :key="direction.id" block plain class="pp-care-direction-button" @click="openStandardDirection(direction)" data-ui-action="openStandardDirection(direction)" data-ui-component="patient-preview-care"><img class="pp-care-direction-art" :src="'assets/patient-preview/standard-plans/'+direction.id+'.svg?v=20261030'" :alt="direction.name+'标准方案插图'" width="360" height="180"/><span class="pp-care-direction-name">{{$productCopy(direction.name)}}</span><van-icon name="arrow"/></van-button></div></section>
  </template>

  <template v-else-if="primary==='plan'">
   <div class="pp-care-pagehead"><h1>我的个人方案</h1><p class="pp-muted">同一份确认内容，按需展开查看。</p></div>
   <section class="pp-card pp-plan-execution-score" aria-label="方案执行评分"><div class="pp-care-cardtitle"><h2>方案执行评分</h2><van-tag plain type="primary">阶段回顾</van-tag></div><div class="pp-plan-score-value"><span><strong>{{$productCopy(plan.executionReview.score)}}</strong><small> / {{$productCopy(plan.executionReview.total)}}分</small></span><span class="pp-plan-score-verdict"><van-icon name="passed"/>{{$productCopy(plan.executionReview.label)}}</span></div><p class="pp-muted">{{$productCopy(plan.executionReview.period)}}</p><p class="pp-plan-score-description">按时打卡、填写完整，继续保持。</p><details class="pp-plan-score-details"><summary>查看执行记录<van-icon name="arrow-down"/></summary><dl><div><dt>按时打卡</dt><dd>{{$productCopy(plan.executionReview.onTime)}}</dd></div><div><dt>数据填写完整率</dt><dd>{{$productCopy(plan.executionReview.dataComplete)}}</dd></div><div><dt>计划任务完成率</dt><dd>{{$productCopy(plan.executionReview.tasksComplete)}}</dd></div></dl></details></section>
   <patient-preview-plan-guide :plan="plan"/>
   <plan-service-packages/><section class="pp-card"><van-collapse v-model="planDetails"><van-collapse-item name="execution" title="执行与随访评估" label="查看服务记录和健管师评估"><plan-execution-review/></van-collapse-item></van-collapse></section><div v-html="personalPlanHtml"></div>
   <van-cell-group inset><van-cell title="查看执行计划" is-link @click="go('plan-execution')"/><van-cell title="查看随访计划" is-link @click="go('followup-plan')"/></van-cell-group>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('reminders')" data-ui-action="go('reminders')" data-ui-component="patient-preview-care">看看今天的任务</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">有不明白的，问健康管家</van-button><van-button block plain icon="question-o" @click="openSupport('difficulty','我的个人方案')" data-ui-action="openSupport('difficulty','我的个人方案')" data-ui-component="patient-preview-care">这项有困难</van-button></div>
  </template>

  <template v-else-if="primary==='plan-execution'">
   <div class="pp-care-pagehead"><h1>执行计划</h1><p class="pp-muted">按确认的个人安排，一件件来。</p></div>
   <section class="pp-card"><span class="pp-badge">健管师已确认</span><h2>{{$productCopy(plan.title)}}</h2><p class="pp-muted">{{$productCopy(plan.start)}} — {{$productCopy(plan.end)}}<br/>{{$productCopy(plan.author)}} · V{{$productCopy(plan.version)}}</p><div class="pp-care-progress"><div><span>今日已完成</span><strong>{{$productCopy(completed.length)}} / {{$productCopy(tasks.length)}}项</strong></div><van-progress :percentage="progress" :show-pivot="false" stroke-width="6"/></div></section>
   <section v-for="group in executionGroups" :key="group.title" class="pp-card pp-checkin-reminders"><h2 class="pp-care-group-title">{{$productCopy(group.title)}}</h2><div v-for="task in group.tasks" :key="task.id" class="pp-checkin-task-row"><van-icon :name="isDone(task)?'passed':task.icon" :class="{'is-done':isDone(task)}"/><div><strong>{{$productCopy(task.short)}}</strong><p class="pp-muted">{{$productCopy(task.frequency)}} · {{$productCopy(task.time)}}</p><van-tag :class="['pp-care-task-tag',{'is-key':task.id==='glucose'}]" plain>{{$productCopy(taskTag(task))}}</van-tag><span v-if="isDone(task)" class="pp-care-task-state">已完成</span></div><van-button size="small" :plain="isDone(task)" :type="isDone(task)?'default':'primary'" @click="openTask(task)" data-ui-action="openTask(task)" data-ui-component="patient-preview-care">{{$productCopy(isDone(task)?'查看记录':task.action)}}</van-button></div></section>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('reminders')" data-ui-action="go('reminders')" data-ui-component="patient-preview-care">去今日打卡</van-button><van-button block plain @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care">查看个人方案</van-button></div>
  </template>

  <template v-else-if="primary==='followup-plan'">
   <div class="pp-care-pagehead"><h1>随访计划</h1><p class="pp-muted">每周三随访一次 · {{$productCopy(plan.author)}}</p></div>
   <section class="pp-card pp-care-timeline"><article v-for="item in followups" :key="item.date"><div class="pp-care-timeline-dot"><van-icon name="passed"/></div><div><div class="pp-care-cardtitle"><strong>{{$productCopy(item.date)}}</strong><van-tag plain type="primary">已完成</van-tag></div><h2>{{$productCopy(item.title)}}</h2><p class="pp-muted">健康管理师 {{$productCopy(plan.author)}}</p><van-button plain size="small" @click="openFollowup(item)" data-ui-action="openFollowup(item)" data-ui-component="patient-preview-care">查看记录</van-button></div></article><p class="pp-muted pp-care-next">后续安排由健管师确认</p></section>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('followup')" data-ui-action="go('followup')" data-ui-component="patient-preview-care">准备随访资料</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">联系健康管家</van-button></div>
  </template>

  <template v-else-if="primary==='plan-customization'">
   <div class="pp-care-pagehead"><h1>请健管师帮我定制</h1><p class="pp-muted">把想改善的日常问题告诉健管师。</p></div>
   <section class="pp-card"><van-field v-model="customization.support" label="希望获得的支持" placeholder="例如：饮食、作息或日常活动" label-align="top" type="textarea" rows="2" maxlength="100"/><van-field v-model="customization.note" label="补充说明" placeholder="还有什么想告诉健管师？" label-align="top" type="textarea" rows="3" maxlength="200"/></section>
   <div class="pp-care-actions"><van-button block type="primary" @click="submitCustomization" :disabled="!customization.support.trim()&&!customization.note.trim()" data-ui-action="submitCustomization" data-ui-component="patient-preview-care">提交定制意向</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">联系健康管家</van-button></div>
  </template>

  <template v-else-if="primary==='education'">
   <patient-preview-checkin :tasks="tasks" :completed="completed" :daily="daily" :points="points" :reward-points="settings.task" :welfare="welfareActivities" @open="openTask" @welfare="openWelfare" @select-date="daily.selectedDate=$event" @close-signin="daily.rewardDialog=false" @points-history="go('points-history')" @redemption="goPoints" @history="go('checkin-history')" @history-day="go('checkin-day/'+$event)"/>
  </template>

  <template v-else-if="primary==='learning-list'">
   <div class="pp-care-pagehead"><h1>看一看</h1><p class="pp-muted">看科普视频、读健康图文，轻松攒积分。</p></div>
   <van-tabs v-model:active="learningTab" class="pp-task-tabs"><van-tab v-for="kind in learningKinds" :key="kind.id" :name="kind.id" :title="kind.name"><section class="pp-card pp-learning-library"><button v-for="item in learningItems.filter(item=>item.kind===kind.id)" :key="item.id" class="pp-learning-entry" @click="go('learning-content/'+item.id)"><span class="pp-learning-thumb"><img :src="item.image" width="640" height="360" :alt="item.title"/><van-icon v-if="item.kind==='video'" name="play-circle"/></span><span class="pp-learning-entry-copy"><span class="pp-learning-type">{{$productCopy(item.typeName)}}</span><strong>{{$productCopy(item.title)}}</strong><span class="pp-learning-reward">{{$productCopy(item.kind==='video'?'看'+item.duration+' +5积分':'分享微信朋友 +5积分')}}</span></span><van-icon name="arrow"/></button></section></van-tab></van-tabs>
  </template>

  <template v-else-if="primary==='learning-content'&&selectedLearning.kind==='missing'"><van-empty description="未找到该学习内容"/><van-button block plain type="primary" @click="go('learning-records')" data-ui-action="go('learning-records')">返回学习记录与收藏</van-button></template>
  <template v-else-if="primary==='learning-content'">
   <div class="pp-care-pagehead"><span class="pp-badge">{{$productCopy(selectedLearning.typeName)}}</span><h1>{{$productCopy(selectedLearning.title)}}</h1><p class="pp-muted">{{$productCopy(selectedLearning.kind==='video'?'看'+selectedLearning.duration+'，领取5积分':'把健康小知识分享给身边的人')}}</p></div>
   <patient-learning-content :item="selectedLearning" @timeupdate="updateVideo" @ended="viewedVideo=true">
    <van-button block plain type="primary" :disabled="videoClaimed" @click="previewVideo" data-ui-action="previewVideo" data-ui-component="patient-preview-care">{{videoClaimed?'本条积分已领取':'完成观看，领取'+settings.video+'积分'}}</van-button>
    <div class="pp-learning-playback"><van-progress :percentage="videoProgress" :show-pivot="false" stroke-width="6"/><div><span>{{viewedVideo?videoLength:'00:00'}} / {{videoLength}}</span><span>{{$productCopy(viewedVideo?'观看已完成':'看满'+selectedLearning.duration+'可领取')}}</span></div></div>
    <van-button block type="primary" disabled>{{$productCopy(videoClaimed?'已领取':'观看完成后自动领取积分')}}</van-button>
   </patient-learning-content>
   <section class="pp-card pp-learning-share-card"><van-icon name="wechat"/><div><h2>分享给微信朋友</h2><p class="pp-muted">{{$productCopy(learningShared?'本条分享奖励已领取':'分享这条科普，得5积分')}}</p></div><span class="pp-learning-reward">{{$productCopy(learningShared?'已领取':'+5积分')}}</span><van-button block plain type="primary" :disabled="learningShared" @click="openLearningShare" data-ui-action="openLearningShare" data-ui-component="patient-preview-care">{{$productCopy(learningShared?'已领取分享奖励':'分享这条'+(selectedLearning.kind==='video'?'视频':'图文'))}}</van-button></section>
   <van-button block plain type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回打卡</van-button>
  </template>

  <template v-else-if="primary==='game-list'">
   <div class="pp-care-pagehead"><h1>玩一玩</h1><p class="pp-muted">轻松学一点健康小知识。</p></div>
   <section class="pp-checkin-games"><div class="pp-care-sectionhead"><h2>健康小挑战</h2><span class="pp-muted">边玩边学</span></div><div class="pp-game-entry-grid"><van-button v-for="game in games" :key="game.id" class="pp-game-entry" plain @click="go('game/'+game.id)" data-ui-action="go('game/'+game.id)" data-ui-component="patient-preview-care"><img :src="game.cover" width="1456" height="1088" :alt="game.title+'的生活场景示意'"/><strong>{{$productCopy(game.title)}}</strong><span>{{$productCopy(game.subtitle)}} <van-icon name="arrow"/></span><small>点开看一看</small></van-button></div></section>
  </template>

  <template v-else-if="primary==='game'">
   <div class="pp-care-pagehead"><h1>{{selectedGame.title}}</h1></div><img class="pp-care-education-image" :src="selectedGame.image" :alt="selectedGame.title"/><section class="pp-card"><h2>选一选</h2><p>看看哪种做法更适合日常生活。</p><van-radio-group v-model="gameChoice" class="pcx-game-options"><van-radio v-for="(option,index) in gameOptions" :key="option" :name="String(index)" :disabled="gameResult">{{option}}</van-radio></van-radio-group><van-button v-if="!gameResult" block type="primary" :disabled="!gameChoice" @click="finishGame" data-ui-action="finishGame" data-ui-component="patient-preview-care">查看本次结果</van-button><template v-else><van-tag plain type="primary">本次选择已记录</van-tag><h2>{{gameChoice==='0'?'继续保持这个习惯':'再看看已有安排'}}</h2><p>{{gameOptions[0]}}</p><p>本活动获得{{settings.game}}积分；同一活动不重复领取。</p><van-button block plain @click="go('points-history')" data-ui-action="go('points-history')" data-ui-component="patient-preview-care">查看积分明细</van-button></template></section><van-button block plain type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回打卡</van-button>
  </template>

  <template v-else-if="primary==='reminders'">
   <div class="pp-care-pagehead"><h1>今日提醒</h1><p class="pp-muted">{{$productCopy(pending.length)}}项待完成 · 已完成{{$productCopy(completed.length)}}项</p></div>
   <van-notice-bar v-if="checkinEncouragement" class="pp-checkin-encouragement" left-icon="smile-o" mode="closeable" :scrollable="false" wrapable @close="checkinEncouragement=false">这件事完成啦！按自己的节奏，继续看看其他提醒。</van-notice-bar>
   <van-tabs v-model:active="filter" class="pp-task-tabs"><van-tab title="待完成" name="todo"/><van-tab title="全部" name="all"/><van-tab title="已完成" name="done"/></van-tabs>
   <section v-for="group in taskGroups" :key="group.title" class="pp-card pp-checkin-reminders"><h2 class="pp-care-group-title">{{$productCopy(group.title)}}</h2><div v-for="task in group.tasks" :key="task.id" class="pp-checkin-task-row"><van-icon :name="isDone(task)?'passed':task.icon" :class="{'is-done':isDone(task)}"/><div><strong>{{$productCopy(task.short)}}</strong><p class="pp-muted">{{$productCopy(task.time)}} · {{$productCopy(task.frequency)}}</p><van-tag :class="['pp-care-task-tag',{'is-key':task.id==='glucose'}]" plain>{{$productCopy(taskTag(task))}}</van-tag><van-tag v-if="laterTaskIds.includes(task.id)&&!isDone(task)" plain type="primary">稍后处理</van-tag><span v-if="isDone(task)" class="pp-care-task-state">已完成</span></div><van-button size="small" :plain="isDone(task)" :type="isDone(task)?'default':'primary'" @click="openTask(task)" data-ui-action="openTask(task)" data-ui-component="patient-preview-care">{{$productCopy(isDone(task)?'查看记录':task.action)}}</van-button></div></section>
   <van-empty v-if="!taskGroups.length" description="本次暂无待完成事项"/>
   <van-button block plain type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回打卡</van-button>
  </template>

  <template v-else-if="primary==='checkin-detail'">
   <div class="pp-care-pagehead"><span class="pp-badge">{{$productCopy(selectedTask.frequency)}} · {{$productCopy(selectedTask.time)}}</span><h1>{{$productCopy(selectedTask.title)}}</h1><p class="pp-muted">{{$productCopy(selectedTask.description)}}</p></div><section class="pp-card" aria-label="本次执行安排"><van-cell title="所属方案" :value="selectedTask.planTitle||plan.title"/><van-cell title="执行日期" :value="daily.date"/><van-cell title="执行时间／截止" :value="selectedTask.time"/><van-cell title="提交要求" :label="selectedTask.rows.length?selectedTask.rows.map(field=>field.label+(field.unit?'（'+field.unit+'）':'')).join('、'):selectedTask.id==='glucose'?'空腹血糖数值、测量时间':selectedTask.description"/></section>
   <section class="pp-card" :data-indicator-id="selectedTask.indicatorId||null"><div class="pp-care-cardtitle"><h2>{{$productCopy(selectedTask.id==='education'?'本周的学习内容':'记录内容')}}</h2></div>
    <button class="pp-care-source-link" @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care">来自我的个人方案 · {{$productCopy(selectedTask.short)}}<van-icon name="arrow"/></button>
    <template v-if="selectedTask.id==='glucose'"><van-field v-model="glucose" v-bind="fieldAttributes(selectedTask,'actual','ui.taskRecordDraft.glucose')" label="空腹血糖" label-align="top" type="number" :readonly="isDone(selectedTask)" :data-indicator-id="selectedTask.indicatorId"><template #right-icon><span class="pp-muted">mmol/L</span></template></van-field><van-field v-model="recordTime" data-field-key="execution.recordTime" data-field-type="time" data-field-value-source="ui.taskRecordDraft.recordTime" label="记录时间" label-align="top" type="time" :readonly="isDone(selectedTask)"/></template>
    <template v-else-if="selectedTask.id==='medication'||selectedTask.id==='education'"><dl class="pp-care-readonly"><div v-for="field in selectedTask.rows" :key="field.fieldRefId" v-bind="fieldAttributes(field,'actual','PERSONAL_PLAN_PROTOTYPE.sections.forms.fields.value')" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"><dt>{{$productCopy(field.label)}}</dt><dd>{{$productCopy(field.value)}}<span v-if="field.unit"> {{$productCopy(field.unit)}}</span></dd></div></dl></template>
    <template v-else><template v-for="field in selectedTask.rows" :key="field.fieldRefId"><div v-if="fieldOptions(field).length" class="pcx-option-field" v-bind="fieldAttributes(field,'actual','ui.taskRecordDraft.values[fieldRefId]')" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"><strong>{{field.label}}</strong><van-checkbox-group v-if="isMulti(field)" v-model="recordValues[field.fieldRefId]" :disabled="isDone(selectedTask)"><van-checkbox v-for="option in fieldOptions(field)" :key="option" :name="option">{{option}}</van-checkbox></van-checkbox-group><van-radio-group v-else v-model="recordValues[field.fieldRefId]" :disabled="isDone(selectedTask)"><van-radio v-for="option in fieldOptions(field)" :key="option" :name="option">{{option}}</van-radio></van-radio-group></div><van-field v-else v-model="recordValues[field.fieldRefId]" v-bind="fieldAttributes(field,'actual','ui.taskRecordDraft.values[fieldRefId]')" :label="field.label" label-align="top" :type="fieldInputType(field)" :readonly="isDone(selectedTask)" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"><template v-if="field.unit" #right-icon><span>{{field.unit}}</span></template></van-field></template></template>
    <section v-if="selectedTask.id==='food'"><h2>饮食照片与附件</h2><p class="pp-muted">可选择本次照片、图片或已有文件，提交前可预览或移除。</p><label v-if="!isDone(selectedTask)" class="pp-upload"><van-icon name="photograph"/><strong>选择照片或附件</strong><input type="file" multiple accept="image/*,.pdf,.doc,.docx" @change="selectTaskFiles"/></label><div class="pcx-attachment-list"><div v-for="item in attachments" :key="item.id" class="pcx-attachment"><img v-if="item.type.startsWith('image/')" :src="item.url" :alt="item.name" @click="previewAttachment(item)"/><a :href="item.url" target="_blank" rel="noopener">{{item.name}}</a><van-button v-if="!isDone(selectedTask)" plain size="small" @click="removeAttachment(item)" data-ui-action="removeAttachment(item)" data-ui-component="patient-preview-care">移除</van-button></div></div></section>
    <p class="pp-care-demo-note">{{$productCopy(isViewTask(selectedTask)?(selectedTask.id==='medication'?'仅表示已查看提醒，不代表已经服药':'仅表示已打开内容，不代表已经掌握'):isDone(selectedTask)?'已完成 · 本次记录':'按实际情况填写')}}</p>
   </section>
   <p class="pp-task-reward-note" role="status"><van-icon :name="isDone(selectedTask)?'checked':'gift-o'"/>{{isDone(selectedTask)?'已完成本次打卡':rewardPoints?'填写并确认，自动得'+rewardPoints+'积分':'本项积分已领取，可继续提交记录'}}</p>
   <p v-if="laterTaskIds.includes(selectedTask.id)&&!isDone(selectedTask)" class="pp-senior-later"><van-icon name="clock-o"/>稍后处理 · 仍待完成</p>
   <div v-if="!isDone(selectedTask)" class="pp-senior-task-actions"><van-button plain icon="clock-o" @click="openSupport('later')" data-ui-action="openSupport('later')" data-ui-component="patient-preview-care">稍后做</van-button><van-button plain icon="friends-o" @click="openSupport('help')" data-ui-action="openSupport('help')" data-ui-component="patient-preview-care">请人帮我</van-button></div>
   <template v-if="selectedTask.id==='education'"><button class="pp-care-lesson-cover" @click="go('lesson/food')" data-ui-action="go('lesson/food')" data-ui-component="patient-preview-care"><img src="assets/education/food-game.svg" alt="本周饮食健康教育图片"/><span>打开本周内容<van-icon name="arrow"/></span></button><p class="pp-muted">看完不等于已经掌握，有问题可以问健康管家。</p></template>
   <div class="pp-care-actions"><van-button v-if="isDone(selectedTask)" block type="primary" @click="viewSubmitted" data-ui-action="viewSubmitted" data-ui-component="patient-preview-care">查看本次提交记录</van-button><van-button v-if="!isDone(selectedTask)" type="primary" block @click="requestRecordConfirmation" data-ui-action="requestRecordConfirmation" data-ui-component="patient-preview-care">{{rewardPoints?'填写完成，打卡得'+rewardPoints+'积分':'确认本次记录'}}<van-icon name="success"/></van-button><van-button block plain @click="go('reminders')" data-ui-action="go('reminders')" data-ui-component="patient-preview-care">返回今日任务</van-button><button class="pp-care-textlink" @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care">看看个人安排<van-icon name="arrow"/></button></div>
  </template>

  <template v-else-if="primary==='checkin-questionnaire'">
   <div class="pp-care-pagehead"><span class="pp-badge">每3天 · 本次共3项</span><h1>说说最近的情况</h1><p class="pp-muted">来自我的个人安排</p></div>
   <section class="pp-card"><template v-for="field in questionnaireFields" :key="field.fieldRefId"><div v-if="fieldOptions(field).length" class="pcx-option-field" v-bind="fieldAttributes(field,'actual','ui.taskRecordDraft.values[fieldRefId]')"><strong>{{field.label}}</strong><van-checkbox-group v-if="isMulti(field)" v-model="recordValues[field.fieldRefId]" :disabled="isDone({id:'feeling'})"><van-checkbox v-for="option in fieldOptions(field)" :key="option" :name="option">{{option}}</van-checkbox></van-checkbox-group><van-radio-group v-else v-model="recordValues[field.fieldRefId]" :disabled="isDone({id:'feeling'})"><van-radio v-for="option in fieldOptions(field)" :key="option" :name="option">{{option}}</van-radio></van-radio-group></div><van-field v-else v-model="recordValues[field.fieldRefId]" v-bind="fieldAttributes(field,'actual','ui.taskRecordDraft.values[fieldRefId]')" :readonly="isDone({id:'feeling'})" :label="field.label" label-align="top" :type="field.label==='夜间睡眠时长'?'number':'text'" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"><template v-if="field.unit" #right-icon><span>{{field.unit}}</span></template></van-field></template></section>
   <div class="pp-care-actions"><van-button v-if="!isDone({id:'feeling'})" block type="primary" @click="requestRecordConfirmation" data-ui-action="requestRecordConfirmation" data-ui-component="patient-preview-care">填写完成，打卡得{{rewardPoints}}积分</van-button><p v-else class="pp-task-reward-note">本次近况已打卡</p><van-button block plain @click="go('reminders')" data-ui-action="go('reminders')" data-ui-component="patient-preview-care">返回今日任务</van-button></div>
  </template>

  <template v-else-if="primary==='learn'">
   <div class="pp-care-pagehead"><span class="pp-care-kicker">健康小课堂</span><h1>看图学一点，生活轻松一点</h1><p class="pp-muted">原学堂内容在这里，方便时再看。</p></div>
   <button class="pp-care-lesson-cover" v-for="lesson in lessons" :key="lesson.id" @click="go('lesson/'+lesson.id)" data-ui-action="go('lesson/'+lesson.id)" data-ui-component="patient-preview-care"><img :src="lesson.cover" width="1456" height="1088" :alt="lesson.title+'的生活场景示意'" loading="lazy"/><span>{{$productCopy(lesson.title)}}<van-icon name="arrow"/></span></button>
   <button class="pp-care-lesson-cover" @click="go('learning-content/activity-article')" data-ui-action="go('learning-content/activity-article')" data-ui-component="patient-preview-care"><img :src="learningItems[1].image" width="1456" height="1088" alt="日常活动，量力而行的生活场景示意" loading="lazy"/><span>日常活动，量力而行<van-icon name="arrow"/></span></button>
   <van-button block plain type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回今日任务</van-button>
  </template>

  <template v-else-if="primary==='lesson'">
   <div class="pp-care-pagehead"><span class="pp-badge">{{$productCopy(selectedLesson.tag)}}</span><h1>{{$productCopy(selectedLesson.title)}}</h1><p class="pp-muted">{{$productCopy(selectedLesson.intro)}}</p></div><img class="pp-care-education-image" :src="selectedLesson.image" :alt="selectedLesson.alt"/>
   <section class="pp-card pp-learning-share-card pp-care-lesson-share"><van-icon name="wechat"/><div><h2>分享给微信朋友</h2><p class="pp-muted">{{$productCopy(learningShared?'本条分享奖励已领取':'分享这条科普，得5积分')}}</p></div><span class="pp-learning-reward">{{$productCopy(learningShared?'已领取':'+5积分')}}</span><van-button block plain type="primary" :disabled="learningShared" @click="openLearningShare" data-ui-action="openLearningShare" data-ui-component="patient-preview-care">{{$productCopy(learningShared?'已领取分享奖励':'分享这条图文')}}</van-button></section>
   <div class="pp-care-actions"><van-button type="primary" block @click="go('checkin-detail/education')" data-ui-action="go('checkin-detail/education')" data-ui-component="patient-preview-care">回到本周学习任务</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">有疑问，问健康管家</van-button><van-button block plain @click="go('learn')" data-ui-action="go('learn')" data-ui-component="patient-preview-care">更多图片内容</van-button></div>
  </template>

  <template v-else-if="primary==='standard-plan'">
   <div class="pp-care-pagehead"><span class="pp-badge">标准参考</span><h1>{{$productCopy((selectedStandardDirection?.name||'各类')+'标准方案')}}</h1><p class="pp-muted">了解标准内容，您的具体安排以个人确认方案为准。</p></div>
   <template v-if="!selectedStandardDirection"><div class="pp-care-direction-list"><van-button v-for="direction in standardDirections" :key="direction.id" block plain class="pp-care-direction-button" @click="openStandardDirection(direction)" data-ui-action="openStandardDirection(direction)" data-ui-component="patient-preview-care"><img class="pp-care-direction-art" :src="'assets/patient-preview/standard-plans/'+direction.id+'.svg?v=20261030'" :alt="direction.name+'标准方案插图'" width="360" height="180"/><span class="pp-care-direction-name">{{$productCopy(direction.name)}}</span><van-icon name="arrow"/></van-button></div></template>
   <template v-else-if="selectedStandard"><p class="pp-muted pp-standard-version">{{$productCopy(selectedStandard.version)}} · 标准参考</p><van-collapse v-model="standardOpen" class="pp-standard-sections"><van-collapse-item v-for="section in standardSections" :key="section.id" :name="section.id" :title="section.name"><article v-for="form in section.forms" :key="form.id" class="pp-standard-form" :data-archive-form="form.id"><h3>{{$productCopy(form.name)}}</h3><p v-for="rule in form.rules" :key="rule" class="pp-muted pp-standard-rule">{{$productCopy(rule)}}</p><dl v-if="form.fields.length" class="pp-standard-fields"><div v-for="field in form.fields" :key="field.id" :data-archive-field="field.id" :data-indicator-id="field.indicatorId"><dt>{{$productCopy(field.label)}}</dt><dd>{{$productCopy(field.description||'按本人已有安排记录')}}</dd></div></dl><p v-else class="pp-muted">有医学帮助需要时，仅衔接外部真人医生；不在本平台接诊或形成诊疗方案。</p></article></van-collapse-item></van-collapse></template>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('plan')" data-ui-action="go('plan')" data-ui-component="patient-preview-care">查看我自己的方案</van-button><van-button block plain @click="go('management')" data-ui-action="go('management')" data-ui-component="patient-preview-care">返回养护</van-button></div>
  </template>

  <template v-else-if="primary==='medication-reminders'">
   <div class="pp-care-pagehead"><h1>已有用药提醒</h1><p class="pp-muted">只提醒已有安排，不改变原药物、规格或用量。</p></div><section class="pp-card"><div class="pp-care-cardtitle"><h2>每天 08:00</h2><span class="pp-badge">已有安排</span></div><p>{{$productCopy(reminder.arrangement)}}</p><dl class="pp-care-readonly"><div v-for="field in reminder.forms[0].fields" :key="field.fieldRefId" v-bind="fieldAttributes(field,'actual','PERSONAL_PLAN_PROTOTYPE.sections.forms.fields.value')" :data-archive-field="field.fieldRefId"><dt>{{$productCopy(field.label)}}</dt><dd>{{$productCopy(field.value)}} {{$productCopy(field.unit)}}</dd></div></dl></section>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('checkin-detail/medication')" data-ui-action="go('checkin-detail/medication')" data-ui-component="patient-preview-care">查看这次提醒</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">已有安排有疑问，联系管家</van-button></div>
  </template>

  <template v-else-if="primary==='record-history'">
   <div class="pp-care-pagehead"><h1>打卡记录</h1><p class="pp-muted">回看记录，了解自己每天做过什么。</p></div><section class="pp-card"><h2>10月29日</h2><van-cell v-for="task in tasks.filter(item=>isDone(item))" :key="task.id" :title="$productCopy(task.short)" :label="$productCopy(task.time+' · '+task.frequency)" icon="passed" is-link @click="openTask(task)"><template #value><span class="pp-task-done-label">已完成</span></template></van-cell></section><van-button block type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-care">返回今天的任务</van-button>
  </template>

  <template v-else-if="primary==='assessment'">
   <div class="pp-care-pagehead"><h1>阶段回顾</h1><p class="pp-muted">2026-10-21 — 2026-10-28</p></div><section class="pp-card"><span class="pp-badge">健管师已确认</span><h2>本轮生活方式管理</h2><p>{{$productCopy(plan.goal)}}</p><van-cell title="健康管理师" :value="$productCopy(plan.author)"/><van-cell title="方案版本" :value="$productCopy('V'+plan.version)"/></section>
   <patient-preview-phase-summary :plan="plan"/>
   <section class="pp-card"><h2>方案执行情况</h2><div class="pp-care-report-counts"><div><strong>2 / 6</strong><span>本次已记录</span></div><div><strong>4项</strong><span>待补充事项</span></div></div><van-progress :percentage="33" :show-pivot="false" stroke-width="6"/><p class="pp-muted pp-care-demo-note">10月28日记录回顾</p></section>
   <section class="pp-card pp-care-report-copy"><h2>这一阶段的小结</h2><p>饮食记录已持续完成。</p><p>已有用药提醒执行情况已记录。</p><p>部分测量与活动记录仍需补充。</p></section>
   <section class="pp-card pp-care-report-copy"><h2>接下来可以这样做</h2><p>按个人安排继续记录饮食和作息。</p><p>到期时补齐测量记录，记下实际感受。</p><p>不明白的安排，和健康管理师沟通。</p></section>
   <div class="pp-care-actions"><van-button block type="primary" @click="go('reminders')" data-ui-action="go('reminders')" data-ui-component="patient-preview-care">查看对应任务</van-button><van-button block plain @click="go('mine')" data-ui-action="go('mine')" data-ui-component="patient-preview-care">看看身体指征变化</van-button><van-button block plain @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">和健康管家回顾一下</van-button></div>
  </template>

  <template v-else-if="primary==='followup'"><plan-execution-review :followup-only="true"/>
   <div class="pp-care-pagehead"><h1>这次随访，聊聊近况</h1><p class="pp-muted">先回看自己的记录，再和健康管家沟通。</p></div><section class="pp-card"><h2>可以一起看看</h2><van-cell title="这几天的实际感受" is-link @click="go('checkin-detail/feeling')"/><van-cell title="这周的活动记录" is-link @click="go('checkin-detail/activity')"/><van-cell title="个人方案与已有安排" is-link @click="go('plan')"/></section><van-button block type="primary" @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-preview-care">联系健康管家</van-button>
  </template>
  <van-popup :show="Boolean(historicalDetail)" @update:show="!$event&&(historicalDetail=null)" position="bottom" round closeable class="pe-popup"><template v-if="historicalDetail"><h2>{{historicalDetail.name}}</h2><van-cell title="记录日期" :value="historicalDetail.date"/><van-cell title="记录时间" :value="historicalDetail.time"/><p>{{historicalDetail.note}}</p><p class="pp-muted">这条历史记录仅保留了以上摘要。</p><van-button block plain @click="historicalDetail=null" data-ui-action="historicalDetail=null" data-ui-component="patient-preview-care">返回当天记录</van-button></template></van-popup>
  <patient-preview-record-confirm v-model:show="confirmVisible" :rows="confirmationRows" :date="confirmationDate" @confirm="confirmRecord"/>
  <patient-preview-support-sheet v-model:show="supportVisible" :mode="supportMode" :subject="supportSubject" :manager="plan.author" @later="markLater" @contact="contactManager"/>
  <van-share-sheet v-model:show="shareSheet" title="分享科普内容" :options="shareOptions" @select="selectLearningShare"/>
  <van-popup v-model:show="followupVisible" position="bottom" round closeable class="pp-care-popup" safe-area-inset-bottom><h2>{{$productCopy(selectedFollowup.date)}}随访记录</h2><span class="pp-badge">已完成</span><h3>{{$productCopy(selectedFollowup.title)}}</h3><p>{{$productCopy(selectedFollowup.summary)}}</p><h3>下一步约定</h3><p>{{$productCopy(selectedFollowup.next)}}</p><p class="pp-muted">健康管理师 {{$productCopy(plan.author)}}</p><van-button block type="primary" @click="followupVisible=false" data-ui-action="followupVisible=false" data-ui-component="patient-preview-care">我知道了</van-button></van-popup>
  <van-dialog v-model:show="customResult" title="已记录定制意向" confirm-button-text="返回养护" @confirm="go('management/empty')"><div class="pp-care-intent-result"><van-icon name="passed"/><p>等待健管师进一步沟通确认。</p></div></van-dialog>
  <van-dialog v-model:show="sharePreview" title="微信分享预览" show-cancel-button cancel-button-text="返回" :confirm-button-text="'模拟分享，领取'+selectedLearning.shareReward+'积分'" @confirm="completeLearningShare"><div class="pp-learning-share-preview"><img :src="selectedLearning.image" :alt="selectedLearning.title"/><div><strong>{{$productCopy(selectedLearning.title)}}</strong><p>{{$productCopy(selectedLearning.typeName)}} · 华溯健康</p></div></div></van-dialog>
 </div>`
};
