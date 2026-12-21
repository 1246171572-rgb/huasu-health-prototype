import {initializePackagedBrowserDefaults} from './packaged-browser-defaults.mjs';
await initializePackagedBrowserDefaults();
import {professionalCurrentForms,professionalRecordHistory,professionalHealthAttrs} from './professional-field-contract.mjs?v=20261107-mapping';
import {supportRequests,reportKind} from './patient-support-model.mjs?v=20261028c';
import {load,save,STORE_KEY} from './store.mjs';
import {MOBILE_SHOWCASE_ID,MOBILE_DATE} from './patient-showcase-data.mjs?v=20261028c';
import {ensureStaffPreview,staffPatient,staffMutate,staffWorkItems} from './professional-model.mjs?v=20261028c';
import {staffArchiveCategories} from './professional-archive-model.mjs?v=20261028c';
import {ProfessionalBaseline,professionalRecentMetrics,professionalReportRows,openProfessionalReportOriginal} from './professional-patient-records.mjs';
import {ProfessionalPlan,professionalClientState,professionalConfirmedPlan,professionalServiceView} from './professional-care-alignment.mjs';
import {PROFESSIONAL_PATIENT_ENTRIES,professionalPatientShareUrl} from './professional-share-links.mjs';
import {ProfessionalProxyIntake} from './professional-proxy-intake.mjs';
import {ProfessionalAccompanyBooking} from './professional-accompany-booking.mjs';
import {ProfessionalCustomerAdvisor} from './professional-call-chat.mjs';
import {PatientBrowserIntake} from './intake-browser-form.mjs';
import {clientArchiveTemplates,pcArchiveDirection} from './pc-archive-fields.mjs?v=20261028c';
import {getCareViewModel} from './patient-vue-care-model.mjs?v=20261028c';
import {hospitalDestination} from './external-hospital.mjs?v=20261028c';
import {qrCodeSvg} from './qr-code.mjs?v=20261028c';
import {workMessageRows,workMessageTaskLink,workMessageTypeLabels} from './pc-work-messages.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {MobileAssessmentReport} from './mobile-assessment-report.mjs';
import {PatientPlanSchedules} from './patient-plan-schedules.mjs?v=20261111-module-layout';
import {readPatientPcSchedules} from './patient-plan-schedules-model.mjs?v=20261111-indicator-cards';
import {readClientStaffPlanDetails} from './pc-client-plan-prototype.mjs';
import {displayPlanScheduleValue} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';
const Vue=window.Vue,{ref,computed,watch,onMounted,onUnmounted}=Vue;
const sectionTitles={overview:'服务首页',reports:'服务首页',baseline:'基线档案',assessment:'评估',plan:'方案',
 education:'健康教育',execution:'执行',followup:'随访',services:'服务',messages:'反馈',delivery:'对客健康档案',
 archive:'已有健康教育表单与记录',assistant:'AI健管师',call:'AI随访建议','accompany-booking':'代客预约陪诊'};
const serviceLinks=[['entitlements','服务权益','coupon-o'],['orders','客户订单','orders-o'],['appointments','门店预约','calendar-o']];
const stages=[['followup','随访安排'],['execution','服务跟进'],['pc','PC处理']];
const categories=staffArchiveCategories(),date=MOBILE_DATE;
const staffPlanTitles={execution:'通用执行配置',followup:'通用随访配置'};
const staffPlanFields=new Set(['scene','tiers','stageId','week','relativeTime','tool','role','target','action','formId',
 'requirements','date','time','frequency','responsible','understand','support','records','nextAgreement','method','status']);
const app=Vue.createApp({components:{MobileAssessmentReport,ProfessionalBaseline,ProfessionalPlan,PatientPlanSchedules,ProfessionalProxyIntake,PatientBrowserIntake,ProfessionalCustomerAdvisor,ProfessionalAccompanyBooking},setup(){
 const initial=load();if(!initial.staffH5PreviewVersion){ensureStaffPreview(initial);initial.staffH5PreviewVersion=1;save(initial);}
 const db=ref(initial),route=ref(location.hash.slice(1)||'work'),accountId=ref(sessionStorage.getItem('demo-account-professional')||'');
 const accounts=computed(()=>db.value.accounts.filter(a=>a.enabled&&a.role==='健康管理师'));
 const account=computed(()=>accounts.value.find(a=>a.id===accountId.value)||null);
 const clients=computed(()=>account.value?db.value.patients.filter(p=>account.value.scope.split(',').includes(p.id)).sort((a,b)=>Number(b.id===MOBILE_SHOWCASE_ID)-Number(a.id===MOBILE_SHOWCASE_ID)):[]);
 const parts=computed(()=>route.value.split('/')),client=computed(()=>parts.value[0]==='client'?clients.value.find(p=>p.id===parts.value[1])||null:null);
 const tab=computed(()=>parts.value[2]||'overview'),activeNav=computed(()=>['client','clients'].includes(parts.value[0])||route.value==='intake/clients'?'clients':parts.value[0]==='me'?'me':'work');
 const focusText=(p,fallback='待确认管理方向')=>{
  const directions=[...new Set(clientArchiveTemplates(p).map(t=>pcArchiveDirection(t.directionId)?.name).filter(Boolean))];
  return directions.includes(p.focus)?p.focus:directions.join('、')||fallback;
 };
 const query=ref(''),shownClients=computed(()=>clients.value.filter(p=>(p.name+' '+p.phone+' '+focusText(p)).includes(query.value.trim())));
 const toast=message=>vant.showToast({message,duration:2400}),go=target=>{location.hash=target;route.value=target;window.scrollTo({top:0});};
 const clientPath=(p,key)=>'client/'+encodeURIComponent(p.id)+'/'+key;
 const clientGo=(p,key)=>go(clientPath(p,key));
 const planListCustomerId=ref('');
 const openClientPlan=(p,fromList=false)=>{
  planListCustomerId.value=fromList?p.id:'';
  clientGo(p,'plan');
 };
 const editingBaseline=computed(()=>client.value&&tab.value==='baseline'&&parts.value[3]==='edit');
 const clientHome=computed(()=>['overview','reports'].includes(tab.value));
 const callOpen=computed(()=>Boolean(client.value&&tab.value==='call'));
 const clientStates=computed(()=>new Map(clients.value.map(p=>[p.id,professionalClientState(p)])));
 const clientState=p=>clientStates.value.get(p.id);
 const refresh=()=>{db.value=load();},update=fn=>{const fresh=load();const {p,a}=staffPatient(fresh,client.value?.id,accountId.value);const result=fn(fresh,p,a);save(fresh);db.value=fresh;return result;};
 const openIntakeCustomer=id=>{refresh();query.value='';go('client/'+encodeURIComponent(id)+'/overview');toast('基本档案已创建');};
 const cancelIntake=()=>go(parts.value[1]==='clients'?'clients':'work');
 const closeBaselineEdit=()=>clientGo(client.value,'baseline');
 const baselineSaved=receipt=>{
  refresh();closeBaselineEdit();toast(receipt.status==='draft'?'基线问卷已暂存':'基线问卷已提交');
 };
 const login=id=>{if(!accounts.value.some(a=>a.id===id))return toast('当前工作账号不可使用');accountId.value=id;sessionStorage.setItem('demo-account-professional',id);sessionStorage.setItem('demo-role-professional','manager');go('work');};
 const logout=async()=>{try{await vant.showConfirmDialog({title:'退出工作账号',message:'确定退出当前工作账号吗？'});accountId.value='';sessionStorage.removeItem('demo-account-professional');sessionStorage.removeItem('demo-role-professional');}catch{}};
 const pending=p=>Object.values(p.staffDrafts||{}).filter(d=>d.status==='待确认').length;
 const reportsByCustomer=computed(()=>new Map(clients.value.map(p=>[p.id,professionalReportRows(p)])));
 const reportsFor=p=>reportsByCustomer.value.get(p?.id)||[];
 const clientListNote=p=>{
  const unconfirmed=pending(p),reportCount=reportsFor(p).length;
  return [unconfirmed&&'有 '+unconfirmed+' 项待确认',reportCount&&'已有 '+reportCount+' 份资料'].filter(Boolean).join('，');
 };
 const reports=computed(()=>reportsFor(client.value));
 const recentMetrics=computed(()=>professionalRecentMetrics(client.value));
 const workItems=computed(()=>staffWorkItems(db.value,clients.value,{reportRows:reportsFor}).map(item=>({...item,stage:['intake','assessment','plan'].includes(item.stage)?'pc':item.stage})).sort((a,b)=>String(a.due||'9999').localeCompare(String(b.due||'9999'))));
 const workReturn=ref('work');
 const openWorkItem=item=>{
  workReturn.value=route.value;
  clientGo(item.p,item.recordRoute?item.recordRoute+'/work':item.target);
 };
 const stage=computed(()=>parts.value[0]==='work'?parts.value[1]||'all':'all'),workExpanded=ref(false);
 const filteredWork=computed(()=>workItems.value.filter(row=>stage.value==='all'||row.stage===stage.value));
 const displayWork=computed(()=>filteredWork.value.slice(0,workExpanded.value?undefined:6));
 const stats=computed(()=>stages.map(([key,label])=>[label,workItems.value.filter(row=>row.stage===key).length,key]));
 const reminderContext=computed(()=>({db:db.value,role:'manager',patients:clients.value}));
 const reminders=computed(()=>account.value?workMessageRows(reminderContext.value,{accountId:account.value.id}):[]);
 const reminderType=ref('');
 const shownReminders=computed(()=>reminders.value.filter(row=>!reminderType.value||row.kind===reminderType.value));
 const reminderPcLink=row=>'workbench.html'+workMessageTaskLink(row);
 const reminderRoute=row=>'#client/'+encodeURIComponent(row.patient.id)+'/'+(row.kind==='appointment'?'services':row.kind)+'/'+encodeURIComponent(row.task.id)+'/message';
 const allForms=computed(()=>client.value?professionalCurrentForms(client.value):[]),baseRows=computed(()=>allForms.value.filter(f=>f.categoryId==='02').flatMap(f=>f.fields.map(field=>({...field,formId:f.id}))).filter(f=>f.value!==''&&f.value!==null&&f.value!==undefined).slice(0,6));
 const categoryIds=computed(()=>tab.value==='baseline'?['01','02']:tab.value==='plan'?['03','04','05','06','07','08','09']:tab.value==='assessment'?['11']:tab.value==='followup'?['10']:tab.value==='execution'?['04','05','06','07','08','09','10']:parts.value[3]?[parts.value[3]]:categories.map(c=>c.id));
 const forms=computed(()=>allForms.value.filter(f=>categoryIds.value.includes(f.categoryId))),groups=computed(()=>categories.filter(c=>forms.value.some(f=>f.categoryId===c.id)));
 const care=computed(()=>client.value?getCareViewModel(client.value,db.value):{});
 const commerce=computed(()=>client.value?professionalServiceView(Vue.toRaw(db.value),client.value.id,{baseUrl:location.href}):{});
 const text=value=>Array.isArray(value)?value.join('、'):value===null||value===undefined||value===''?'—':String(value),shortTitle=f=>f.name.replace(/^表\s*\d+[.\d]*\s*/,''),formCount=id=>allForms.value.filter(f=>f.categoryId===id).length;
 const editor=ref(null),opened=ref([]);
 const openForm=form=>{editor.value=form;};
 const draftKind=computed(()=>tab.value==='plan'?'plan':'assessment');
 const confirmedPlan=computed(()=>professionalConfirmedPlan(client.value));
 const educationModule=computed(()=>confirmedPlan.value?.modules?.find(section=>section.title==='健康教育'));
 const confirmedEducation=computed(()=>confirmedPlan.value?.domainContent?.['健康教育']||educationModule.value);
 const published=computed(()=>draftKind.value==='plan'?confirmedPlan.value:care.value.assessment);
 const assessmentGroups=computed(()=>{
  const groups=readClientAssessmentReports(client.value,{readReview:false,includeSelf:true});
  const self=groups.flatMap(group=>group.reports.filter(row=>row.assessmentType==='self'&&row.content));
  const formal=groups.map(group=>({...group,reports:group.reports.filter(row=>row.assessmentType!=='self'&&row.status==='已审核'&&row.content)}));
  return [...(self.length?[{kind:'self',title:'客户自评',reports:self}]:[]),...formal].filter(group=>group.reports.length);
 });
 const assessmentGroup=computed(()=>assessmentGroups.value.find(group=>group.reports.some(row=>encodeURIComponent(row.id)===parts.value[3])));
 const assessmentReport=computed(()=>assessmentGroup.value?.reports.find(row=>encodeURIComponent(row.id)===parts.value[3]));
 const planRoute=computed(()=>parts.value[3]?'plan/'+parts.value.slice(3).join('/'):'plan/contents');
 const navigatePlan=target=>clientGo(client.value,target);
 const scheduleRoute=computed(()=>'plan/'+parts.value.slice(2,parts.value[4]==='message'?4:undefined).join('/'));
 const scheduleSource=computed(()=>readPatientPcSchedules(client.value?.id,{db:db.value,role:'manager'}));
 const staffPlanDetails=computed(()=>{
  const kind=tab.value;
  if(!client.value||!staffPlanTitles[kind]||parts.value[3])return [];
  const plan=readClientStaffPlanDetails(client.value);
  if(!plan)return [];
  const fields=plan.fields[kind].filter(field=>staffPlanFields.has(field.key));
  return plan[kind].map(row=>({id:row.id,title:row.name,fields:fields.map(field=>({
   key:field.key,label:field.label,value:displayPlanScheduleValue(row,field.key,plan)
  })).filter(field=>field.value!=='—')}));
 });
 const navigateSchedule=target=>clientGo(client.value,target.split('/').slice(1).join('/'));
 const schedulePcLink=computed(()=>client.value&&['execution','followup'].includes(tab.value)&&parts.value[3]&&parts.value[3]!=='module'
  ?reminderPcLink({kind:tab.value,patient:client.value,task:{id:decodeURIComponent(parts.value[3])}}):'');
 const shareShow=ref(false),shareKind=ref('plan');
 const shareEntry=computed(()=>PROFESSIONAL_PATIENT_ENTRIES.find(entry=>entry.route===shareKind.value));
 const shareLabel=computed(()=>shareEntry.value?.label||({followup:'随访回顾入口',plan:'已确认方案',assessment:'已确认评估',education:'已确认健康教育'})[shareKind.value]||'');
 const shareUrl=computed(()=>client.value?professionalPatientShareUrl(shareKind.value,location.href,{reportKind:assessmentGroup.value?.kind}):'');
 const copyShare=async()=>{try{await navigator.clipboard.writeText(shareUrl.value);toast('链接已复制，请到企业微信自行转发');}catch{toast('未能复制，可长按下方链接自行复制');}};
 const requests=computed(()=>supportRequests(client.value).filter(row=>tab.value!=='messages'||!parts.value[3]||encodeURIComponent(row.id)===parts.value[3]));
 const shareableAssessment=computed(()=>assessmentReport.value?
  assessmentGroup.value.kind!=='self'&&assessmentGroup.value.reports[0]===assessmentReport.value:
  assessmentGroups.value.some(group=>group.kind!=='self'));
 const openShare=kind=>{
  const target={plan:confirmedPlan.value,assessment:shareableAssessment.value,education:confirmedEducation.value};
  if(!PROFESSIONAL_PATIENT_ENTRIES.some(entry=>entry.route===kind)&&kind!=='followup'&&!target[kind])return toast('请先在PC确认对客内容');
  shareKind.value=kind;shareShow.value=true;
 };
 const hospital=async(purpose='doctor')=>{const url=hospitalDestination(db.value,purpose);try{if(url){await vant.showConfirmDialog({title:purpose==='entitlement'?'院方服务权益':'外部真人医生',message:'请前往互联网医院自己的系统继续办理，跳转不会自动发送客户健康资料。',confirmButtonText:'前往互联网医院'});window.open(url,'_blank','noopener,noreferrer');}else await vant.showDialog({title:'外部真人医生',message:'当前尚未配置可用的互联网医院入口，请联系服务提供方，或前往正规医疗机构寻求真人医生帮助。'});}catch{}};
 const selectedReport=computed(()=>tab.value==='reports'?reports.value.find(r=>encodeURIComponent(r.id)===parts.value[3]):null);
 const original=ref(null),originalLoading=ref(false),originalError=ref(false);
 const openReport=r=>clientGo(client.value,'reports/'+encodeURIComponent(r.id));
 const closeReport=()=>parts.value[4]==='work'?go(workReturn.value):clientGo(client.value,'overview');
 const report=computed(()=>original.value||selectedReport.value);
 watch(selectedReport,async(row,_,onCleanup)=>{
  let active=true;
  onCleanup(()=>{active=false;});
  original.value=null;originalError.value=false;originalLoading.value=Boolean(row);
  if(!row)return;
  try{
   const opened=await openProfessionalReportOriginal(client.value,row);
   if(active)original.value=opened;
  }catch{if(active)originalError.value=true;}
  finally{if(active)originalLoading.value=false;}
 });
 const messages=computed(()=>client.value?[...(client.value.serviceMessages||[]).map(m=>({...m,staff:false})),...(db.value.queue||[]).filter(q=>q.patientId===client.value.id&&q.feedback&&q.kind==='人工求助').map(q=>({id:q.id,text:q.feedback,date:q.feedbackAt,author:q.owner,staff:true}))].sort((a,b)=>String(a.date).localeCompare(String(b.date))):[]);

 const rightReference=ref(''),qrShow=ref(false),right=computed(()=>commerce.value.entitlements?.find(r=>r.reference===rightReference.value)||null),openRight=r=>{rightReference.value=r.reference;qrShow.value=true;};
 watch(right,value=>{if(!value)qrShow.value=false;});
 const redeemShow=ref(false),redeemCode=ref(''),redeemReviewed=ref(false);
 const redeem=()=>{try{update((db,p)=>staffMutate(db,accountId.value,'redeem',{pid:p.id,code:redeemCode.value,reviewed:redeemReviewed.value}));redeemShow.value=false;redeemCode.value='';redeemReviewed.value=false;toast('服务已核销，剩余次数已更新');}catch(error){toast(error.message);}};
 const mentionedAppointment=computed(()=>tab.value==='services'&&['message','booking'].includes(parts.value[4])?parts.value[3]:'');
 const selectedService=computed(()=>tab.value==='services'
  ?serviceLinks.find(([key])=>key===(mentionedAppointment.value?'appointments':parts.value[3])):null);
 const serviceSection=computed(()=>selectedService.value?.[0]);
 const pageTitle=computed(()=>client.value?(tab.value==='services'&&parts.value[4]==='booking'?'预约详情':selectedService.value?.[1]||sectionTitles[tab.value]||'健管师工作台'):'健管师工作台');
 const appointments=computed(()=>commerce.value.appointments?.filter(row=>!mentionedAppointment.value||encodeURIComponent(row.id)===mentionedAppointment.value)||[]);
 const linkedAppointmentPc=computed(()=>mentionedAppointment.value&&appointments.value.length
  ?reminderPcLink({kind:'appointment',patient:client.value,task:{id:appointments.value[0].id}}):'');
 const cancelAccompanyBooking=()=>parts.value[3]==='list'?go('clients'):clientGo(client.value,'overview');
 const accompanyBookingSaved=appointment=>{
  refresh();clientGo(client.value,'services/'+encodeURIComponent(appointment.id)+'/booking');toast('预约已提交，等待确认');
 };
 const qrSvg=computed(()=>right.value?.qrUrl?qrCodeSvg(right.value.qrUrl,{size:224,label:right.value.name+'权益二维码'}):'');
 const history=computed(()=>professionalRecordHistory(client.value,forms.value)),historyRows=r=>(r.formSnapshot?.fields||[]).filter(f=>r.values?.[f.id]!==undefined).map(f=>({...f,value:r.values[f.id]}));
 const back=()=>{
  if(parts.value[0]==='intake')return cancelIntake();
  if(editingBaseline.value)return closeBaselineEdit();
  if(callOpen.value&&parts.value[3]==='list')return go('clients');
  if(tab.value==='accompany-booking')return cancelAccompanyBooking();
  if(tab.value==='services'&&parts.value[4]==='booking')return clientGo(client.value,'services/appointments');
  if(parts.value[4]==='message')return go('work/messages');
  if(parts.value[4]==='work')return go(workReturn.value);
  if(client.value&&tab.value==='archive'&&parts.value[3]==='09')return clientGo(client.value,'education');
  if(client.value&&parts.value[3]&&['assessment','plan','execution','followup','services'].includes(tab.value))return clientGo(client.value,tab.value);
  if(client.value&&tab.value==='plan'&&planListCustomerId.value===client.value.id){
   planListCustomerId.value='';
   return go('clients');
  }
  if(client.value&&tab.value!=='overview')return clientGo(client.value,'overview');
  go(parts.value[0]==='client'?'clients':'work');
 };
 const onRoute=()=>{route.value=location.hash.slice(1)||'work';editor.value=null;shareShow.value=false;qrShow.value=false;redeemShow.value=false;opened.value=[];workExpanded.value=false;window.scrollTo({top:0});},onStorage=e=>{if(e.key===STORE_KEY||e.key?.startsWith('huasuo-')||e.key?.startsWith('pc-prototype-')||e.key?.startsWith('wenkang:patient-member:'))refresh();};
 onMounted(()=>{window.addEventListener('hashchange',onRoute);window.addEventListener('demo-change',refresh);window.addEventListener('storage',onStorage);window.addEventListener('focus',refresh);});
 onUnmounted(()=>{window.removeEventListener('hashchange',onRoute);window.removeEventListener('demo-change',refresh);window.removeEventListener('storage',onStorage);window.removeEventListener('focus',refresh);});
 watch(()=>[client.value?.id,accountId.value],()=>{editor.value=null;shareShow.value=false;qrShow.value=false;redeemShow.value=false;});
 return {professionalHealthAttrs,PROFESSIONAL_PATIENT_ENTRIES,requests,reportKind,shareEntry,shareLabel,copyShare,db,route,parts,stages,date,categories,accounts,account,clients,client,clientState,tab,activeNav,query,shownClients,focusText,go,clientGo,login,logout,pending,stats,stage,workExpanded,filteredWork,displayWork,openWorkItem,forms,groups,allForms,baseRows,formCount,text,shortTitle,care,commerce,opened,editor,openForm,draftKind,published,shareShow,shareKind,shareUrl,openShare,hospital,reportsFor,reports,report,selectedReport,originalLoading,originalError,openReport,closeReport,messages,right,qrShow,openRight,qrSvg,serviceSection,mentionedAppointment,appointments,linkedAppointmentPc,redeemShow,redeemCode,redeemReviewed,redeem,history,historyRows,back,
  pageTitle,clientHome,clientPath,openClientPlan,serviceLinks,callOpen,clientListNote,cancelAccompanyBooking,accompanyBookingSaved,
  workMessageTypeLabels,reminders,shownReminders,reminderType,reminderRoute,
  assessmentGroups,assessmentReport,shareableAssessment,confirmedPlan,educationModule,confirmedEducation,recentMetrics,planRoute,navigatePlan,scheduleRoute,scheduleSource,navigateSchedule,schedulePcLink,
  staffPlanTitles,staffPlanDetails,openIntakeCustomer,cancelIntake,editingBaseline,closeBaselineEdit,baselineSaved};
},template:`<van-config-provider class="hv-app">
<header class="hv-header"><van-nav-bar :title="pageTitle" :left-arrow="!!account && !['work','clients','me'].includes(route)" @click-left="back"><template #right><van-button v-if="account" size="small" text @click="hospital()">联系医生</van-button></template></van-nav-bar></header>
<main class="hv-content" :class="{'hv-content--call':callOpen}">
<section v-if="!account" class="hv-login"><span class="hv-avatar"><van-icon name="shield-o"/></span><h1>开始今天的健康服务</h1><p class="hv-muted">选择您的工作账号</p><section class="hv-card" v-for="a in accounts" :key="a.id"><div class="hv-client-card"><span class="hv-avatar">{{a.name.slice(0,1)}}</span><div><h2>{{a.name}}</h2><p class="hv-muted">健康管理师</p></div></div><van-button block type="primary" @click="login(a.id)">进入工作台</van-button></section></section>
<professional-proxy-intake v-else-if="parts[0]==='intake'" :key="account.id" :account="account" @saved="openIntakeCustomer" @cancel="cancelIntake"/>
<div v-else-if="editingBaseline" class="hv-baseline-edit hv-shared-content">
 <p class="hv-baseline-customer">{{client.name}}</p>
 <patient-browser-intake :key="client.id" form-id="disease_baseline" :customer="client" :staff-account-id="account.id"
  return-label="返回基线档案" @saved="baselineSaved" @return="closeBaselineEdit"/>
</div>
<professional-customer-advisor v-else-if="callOpen" :key="account.id+':'+client.id" :customer="client" :staff-id="account.id"/>
<template v-else-if="route==='work/messages'">
 <div class="hv-section"><h1>消息提醒</h1></div>
 <van-tabs v-model:active="reminderType" class="hv-service-tabs"><van-tab title="全部" name=""/><van-tab v-for="(label,kind) in workMessageTypeLabels" :key="kind" :title="label" :name="kind"/></van-tabs>
 <a v-for="row in shownReminders" :key="row.kind+':'+row.patient.id+':'+row.task.id" class="hv-task"
  :data-work-message-task="row.task.id" :href="reminderRoute(row)">
  <div class="hv-between"><strong>{{row.patient.name}}</strong><van-tag plain type="primary">{{row.task.status}}</van-tag></div>
  <h3>{{row.task.title}}</h3><p>{{row.task.dueAt.replace('T',' ')}}</p>
  <div class="hv-task-footer"><span>{{workMessageTypeLabels[row.kind]}}</span><span>{{row.kind==='appointment'?'查看预约':'查看任务'}} <van-icon name="arrow"/></span></div>
 </a>
 <van-empty v-if="!shownReminders.length" description="暂无需要处理的待办"/>
</template>
<template v-else-if="parts[0]==='work'">
 <div class="hv-greeting"><div><p class="hv-date">{{date.replaceAll('-',' / ')}}</p><h1>{{account.name}}，您好</h1></div><span class="hv-avatar">{{account.name.slice(0,1)}}</span></div>
 <section class="hv-card"><van-cell title="消息提醒" icon="bell" :value="reminders.length+'项'" is-link @click="go('work/messages')"/></section>
 <section class="hv-card"><van-cell title="我的患者" label="查找患者，查看报告、方案、健康教育与随访信息" is-link @click="go('clients')"/><a href="#intake/work"><van-cell title="代客建档" icon="add-o" is-link/></a></section><section class="hv-card hv-ai"><van-cell title="AI健管师" label="当前安排 · 已有反馈 · 服务参考" is-link @click="go('assistant')"><template #icon><span class="hv-ai-mark"><van-icon name="smile-o"/></span></template></van-cell></section>
 <div class="hv-stats"><button v-for="[label,n,key] in stats" :key="key" class="hv-stat" :class="{active:stage===key}" :aria-pressed="stage===key" @click="go('work/'+key)"><strong>{{n}}</strong><span>{{label}}</span></button></div>
 <div class="hv-section"><h2>{{stages.find(s=>s[0]===stage)?.[1] || '待办事项'}}</h2><van-button size="small" text type="primary" @click="go('work')">全部</van-button></div>
 <button v-for="item in displayWork" :key="item.id" class="hv-task" @click="openWorkItem(item)"><div class="hv-between"><strong>{{item.p.name}}</strong><van-tag plain :type="item.status==='待确认'?'warning':'primary'">{{item.status}}</van-tag></div><h3>{{item.title}}</h3><p>{{item.sub}}</p><p v-if="item.stage==='pc'" class="hv-mini">核对与审核请在PC完成</p><div class="hv-task-footer"><span>{{focusText(item.p)}}</span><span>查看事项 <van-icon name="arrow"/></span></div></button>
 <van-empty v-if="!filteredWork.length" description="当前没有待办事项"/><van-button v-if="filteredWork.length>6&&!workExpanded" block plain @click="workExpanded=true">展开全部 {{filteredWork.length}} 项</van-button>
</template>
<template v-else-if="parts[0]==='clients'">
 <div class="hv-between"><h1>我的客户 <small class="hv-muted hv-client-count">{{clients.length}}位</small></h1><van-button class="hv-intake-link" type="primary" size="small" icon="plus" tag="a" href="#intake/clients">代客建档</van-button></div>
 <van-search v-model="query" placeholder="姓名、手机号或健康关注" aria-label="查找客户"/>
 <div class="hv-task hv-client-list-card" v-for="p in shownClients" :key="p.id">
  <a class="hv-client-list-details" :href="'#'+clientPath(p,'overview')">
   <span class="hv-avatar">{{p.name.slice(0,1)}}</span>
   <div>
    <div class="hv-client-list-name">
     <strong>{{p.name}}</strong>
     <van-tag class="hv-client-stage-tag" type="primary" plain round>{{clientState(p).serviceTier==='未标记'?'档位未标记':clientState(p).serviceTier}}</van-tag>
     <van-tag class="hv-client-stage-tag" type="primary" plain round>{{clientState(p).serviceStage==='未标记'?'阶段未标记':clientState(p).serviceStage}}</van-tag>
    </div>
    <p class="hv-mini">{{focusText(p,'健康关注待补充')}}</p>
   </div>
  </a>
  <p v-if="clientListNote(p)" class="hv-client-list-note hv-mini">{{clientListNote(p)}}</p>
  <div class="hv-client-list-actions">
   <van-button type="primary" plain size="small" icon="notes-o" tag="a" :href="'#'+clientPath(p,'plan')" @click.prevent="openClientPlan(p,true)"
    :aria-label="'查看方案，'+p.name">查看方案</van-button>
   <van-button class="hv-client-advisor-link" type="primary" plain size="small" tag="a" :href="'#'+clientPath(p,'call/list')"
    :aria-label="'AI随访建议，'+p.name">AI随访建议</van-button>
   <van-button type="primary" plain size="small" icon="calendar-o" tag="a" :href="'#'+clientPath(p,'accompany-booking/list')"
    :aria-label="'代客预约陪诊，'+p.name">代客预约陪诊</van-button>
  </div>
 </div>
 <van-empty v-if="!shownClients.length" description="没有匹配的客户"/>
</template>
<template v-else-if="parts[0]==='assistant'"><section class="hv-card hv-ai"><h1>AI健管师</h1><p>选择客户，查看已有安排与服务参考</p></section><van-cell-group inset><van-cell v-for="p in clients" :key="p.id" :title="p.name" :label="focusText(p)" :value="pending(p)+'项待确认'" is-link @click="clientGo(p,'assistant')"/></van-cell-group></template>
<template v-else-if="parts[0]==='me'"><h1>我的</h1><section class="hv-card" style="margin-top:20px"><div class="hv-client-card"><span class="hv-avatar">{{account.name.slice(0,1)}}</span><div><h2>{{account.name}}</h2><p class="hv-muted">健康管理师</p></div></div><van-cell title="服务客户" :value="clients.length+'位'"/><van-cell title="服务时间" :value="db.rules?.hours"/></section><van-cell-group inset><van-cell title="AI健管师" icon="smile-o" is-link @click="go('assistant')"/><van-cell title="PC工作台" icon="desktop-o" url="workbench.html#work"/></van-cell-group><van-button block plain @click="logout">退出工作账号</van-button></template>
<div v-else-if="parts[0]==='client' && client" class="hv-client-detail">
 <section v-if="clientHome" class="hv-client-head hv-card">
  <div class="hv-client-card">
   <span class="hv-avatar">{{client.name.slice(0,1)}}</span>
   <div><h1>{{client.name}}</h1><van-tag class="hv-client-stage-tag" type="primary" plain round>{{clientState(client).serviceTier==='未标记'?'档位未标记':clientState(client).serviceTier}}</van-tag><p class="hv-muted">{{focusText(client)}}</p></div>
  </div>
  <dl class="hv-detail-stages">
   <div><dt>服务阶段</dt><dd>{{clientState(client).serviceStage || '—'}}</dd></div>
   <div><dt>方案阶段</dt><dd>{{clientState(client).planStage || '—'}}</dd></div>
   <div><dt>管理周期</dt><dd>{{clientState(client).managementCycle || '—'}}</dd></div>
  </dl>
 </section>
 <div v-else class="hv-client-context">
  <strong>{{client.name}}</strong><span class="hv-muted">{{focusText(client)}}</span>
  <template v-if="tab==='plan'">
   <van-tag class="hv-client-stage-tag" type="primary" plain round>{{clientState(client).serviceTier==='未标记'?'档位未标记':clientState(client).serviceTier}}</van-tag>
   <van-tag class="hv-client-stage-tag" type="primary" plain round>{{clientState(client).serviceStage==='未标记'?'阶段未标记':clientState(client).serviceStage}}</van-tag>
  </template>
 </div>
 <div class="hv-client-panel">
 <template v-if="clientHome">
 <section class="hv-detail-group"><div class="hv-section"><h2>服务内容</h2></div><van-cell-group inset class="hv-client-menu">
  <a :href="'#'+clientPath(client,'baseline')" data-client-section="baseline">
   <van-cell icon="records-o" title="基线档案" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'delivery')" data-client-section="delivery">
   <van-cell icon="description-o" title="对客健康档案" :label="care.archive?'已确认 V'+care.archive.version+' · '+care.archive.confirmedAt:'暂无已确认版本'" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'assessment')" data-client-section="assessment">
   <van-cell icon="chart-trending-o" title="健康管理评估" :label="assessmentGroups.length?'查看客户自评与正式报告':'暂无评估报告'" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'plan')" data-client-section="plan" @click.prevent="openClientPlan(client)">
   <van-cell icon="notes-o" title="个人健康管理方案" :label="confirmedPlan?'查看已确认版本，准备分享':'暂无已确认版本'" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'education')" data-client-section="education">
   <van-cell icon="bookmark-o" title="个性化健康教育" label="查看本人已确认内容；草稿审核在PC完成" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'followup')" data-client-section="followup">
   <van-cell icon="chat-o" title="随访安排与记录" :label="confirmedPlan?.frequency || client.cycle?.frequency || '尚无随访安排'" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'execution')" data-client-section="execution">
   <van-cell icon="todo-list-o" title="执行情况与患者反馈" label="已有任务、反馈及记录" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'services')" data-client-section="services">
   <van-cell icon="coupon-o" title="服务权益与预约" label="查看本人已有服务信息" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'accompany-booking')" data-client-section="accompany-booking">
   <van-cell icon="calendar-o" title="代客预约陪诊" is-link/>
  </a>
  <a :href="'#'+clientPath(client,'messages')" data-client-section="messages">
   <van-cell icon="comment-o" title="患者联系意愿与反馈" :value="messages.length+'条记录'" is-link/>
  </a>
 </van-cell-group></section>
 <section class="hv-card hv-patient-entries"><h2>患者快捷入口</h2><van-grid :column-num="3" :border="false">
  <van-grid-item v-for="entry in PROFESSIONAL_PATIENT_ENTRIES" :key="entry.route" :icon="entry.icon" :text="entry.label" :data-patient-entry="entry.route" @click="openShare(entry.route)"/>
 </van-grid></section>
 <section class="hv-card"><h2>当前服务安排</h2><p>{{confirmedPlan?.goal || (confirmedPlan?'查看已确认个人方案':'暂无已确认个人方案')}}</p><p class="hv-muted" v-if="confirmedPlan?.start||confirmedPlan?.end">{{confirmedPlan.start || '—'}} — {{confirmedPlan.end || '—'}}</p><p class="hv-muted">真人沟通请在企业微信中进行</p></section>
 <section class="hv-detail-group">
 <div class="hv-section"><h2>已有体检及上传资料</h2><span class="hv-muted">{{reports.length}}份</span></div>
 <van-cell-group inset v-if="reports.length"><van-cell v-for="r in reports" :key="r.id" :title="r.name" :label="[r.date,reportKind(r),r.source || '来源待核对'].filter(Boolean).join(' · ')" :value="r.status" :data-professional-report-id="r.id" is-link @click="openReport(r)"/></van-cell-group><van-empty v-else description="暂无已有报告"/>
 </section>
 <van-empty v-if="tab==='reports'&&!selectedReport" description="未找到该报告"><van-button plain type="primary" @click="closeReport">返回</van-button></van-empty>
 <section v-if="recentMetrics" class="hv-card" data-professional-patient-metrics><h2>最近检测指标</h2><p class="hv-muted">{{recentMetrics.date}} · {{recentMetrics.source}}</p>
  <van-cell v-for="field in recentMetrics.fields" :key="field.key" :title="field.title" :value="field.value+' '+field.unit"/>
 </section>
 </template>
 <template v-else-if="tab==='education'">
 <section class="hv-card"><h2>{{client.name}}的个性化健康教育</h2><p class="hv-muted">依据本人的健康管理安排开展非医疗健康教育。AI生成内容须由真人健康管理师审核，审核编辑在PC完成。</p></section>
 <section class="hv-card" v-if="client.staffDrafts?.plan?.status==='待确认' && client.staffDrafts.plan.domains?.['健康教育']"><div class="hv-between"><h2>AI健康教育草稿</h2><van-tag plain type="warning">待健管师审核</van-tag></div><p style="white-space:pre-wrap">{{client.staffDrafts.plan.domains['健康教育']}}</p><p class="hv-muted">仅供工作人员核对，不可作为已审核内容发送给患者。</p></section>
 <section class="hv-card" v-if="confirmedEducation">
  <div class="hv-between"><h2>已审核教育内容</h2><van-tag type="primary">已确认</van-tag></div>
  <template v-if="educationModule"><van-cell v-for="[label,value] in educationModule.details" :key="label" :title="label" :label="value"/></template>
  <p v-else style="white-space:pre-wrap">{{confirmedEducation}}</p>
  <p v-if="confirmedPlan.author" class="hv-muted">{{[confirmedPlan.author,confirmedPlan.date,confirmedPlan.version&&'V'+confirmedPlan.version].filter(Boolean).join(' · ')}}</p>
  <van-button block plain type="primary" @click="openShare('education')">准备已确认健康教育入口</van-button>
 </section><van-empty v-else description="暂无已审核的个性化教育内容"/>
 <section v-for="f in confirmedPlan?.forms?.filter(f=>f.categoryId==='09') || []" :key="f.id" class="hv-card"><h2>{{shortTitle(f)}}</h2><p class="hv-muted">已确认方案中的教育记录快照</p><van-cell v-for="v in f.fields" :key="v.id" :title="v.label" :value="text(v.value)+(v.unit?' '+v.unit:'')" v-bind="professionalHealthAttrs(v,f.id,'care.plan.forms.fields')"/></section>
 <a class="hv-wide-link" :href="'workbench.html#client/'+encodeURIComponent(client.id)+'/plan'">在PC审核个人方案中的健康教育</a>
 <van-cell title="已有健康教育表单与记录" label="工作参考，当前记录不等于已审核教育内容" is-link @click="clientGo(client,'archive/09')"/>
 </template>
 <template v-else-if="tab==='delivery'"><section class="hv-card" v-if="care.archive"><h2>{{care.archive.title || '已确认健康档案'}}</h2><p>V{{care.archive.version}} · {{care.archive.confirmedAt}} · {{care.archive.confirmedBy}}</p><p class="hv-muted">客户可在本人账号查看此版本</p><van-collapse v-model="opened"><van-collapse-item v-for="f in care.archive.forms || []" :key="f.id" :name="f.id" :title="f.name"><van-cell v-for="v in f.fields" :key="v.id" :title="v.label" :value="text(v.value)+(v.unit?' '+v.unit:'')" v-bind="professionalHealthAttrs(v,f.id,'care.archive.forms.fields')"/></van-collapse-item></van-collapse></section><van-empty v-else description="暂无已确认档案"/><a class="hv-wide-link" :href="'workbench.html#client/'+encodeURIComponent(client.id)+'/details'">档案审核与推送请在PC完成</a></template>
 <template v-else-if="tab==='assessment'||tab==='plan'">
 <div v-if="tab==='assessment'&&assessmentReport" class="hv-shared-content"><mobile-assessment-report :report="assessmentReport"/></div>
 <template v-else-if="tab==='assessment'&&assessmentGroups.length&&!parts[3]">
  <van-cell-group v-for="group in assessmentGroups" :key="group.kind" :title="group.title" inset>
   <van-cell v-for="row in group.reports" :key="row.id" :title="row.title" :label="[row.date,row.period].filter(Boolean).join(' · ')" :value="[row.status,row.version&&'V'+row.version].filter(Boolean).join(' · ')" :data-assessment-report-id="row.id" is-link @click="clientGo(client,'assessment/'+encodeURIComponent(row.id))"/>
  </van-cell-group>
 </template>
 <professional-plan v-else-if="tab==='plan'&&confirmedPlan" :key="client.id" :customer="client" :plan="confirmedPlan" :route="planRoute" :navigate="navigatePlan"/>
 <section class="hv-card" v-else-if="published&&!parts[3]"><div class="hv-between"><h2>客户当前可见版本</h2><van-tag type="primary">已确认</van-tag></div><p>{{published.goal || published.reason}}</p><p class="hv-muted">{{published.author}} · {{published.date}} · V{{published.version || '—'}}</p><van-cell v-for="(value,key) in published.domainContent" :key="key" :title="key" :label="value"/></section>
 <van-empty v-else description="暂无已确认版本"/>
 <van-button v-if="tab==='plan'?confirmedPlan&&!parts[3]:shareableAssessment" block plain type="primary" @click="openShare(draftKind)">预览分享入口</van-button>
 <a class="hv-wide-link" :href="'workbench.html#client/'+encodeURIComponent(client.id)+'/'+(tab==='plan'?'plan':'assessment')">编辑与审核请在PC完成</a>
 </template>
 <template v-else-if="tab==='followup'||tab==='execution'||tab==='archive'||tab==='baseline'">
 <professional-baseline v-if="tab==='baseline'" :key="client.id" :customer="client" @edit="clientGo(client,'baseline/edit')"/>
 <div v-if="tab==='followup'||tab==='execution'" class="hv-shared-content"><patient-plan-schedules :route="scheduleRoute" :schedule-source="scheduleSource" :navigate="navigateSchedule"/></div>
 <section v-if="staffPlanDetails.length" class="hv-card" :data-staff-plan-detail="tab">
  <h2>{{staffPlanTitles[tab]}}</h2>
  <van-collapse v-model="opened" :border="false">
   <van-collapse-item v-for="row in staffPlanDetails" :key="row.id" :name="'staff-plan:'+row.id" :title="row.title">
    <van-cell v-for="field in row.fields" :key="field.key" :title="field.label" :label="field.value"/>
   </van-collapse-item>
  </van-collapse>
 </section>
 <a v-if="schedulePcLink" class="hv-wide-link" :href="schedulePcLink">在PC查看任务</a>
 <template v-if="!parts[3]||tab==='archive'||tab==='baseline'">
 <section v-if="tab==='followup'" class="hv-card"><h2>随访安排</h2><p>{{client.cycle?.frequency || '待安排'}}</p><van-cell title="下次阶段回顾" :value="client.cycle?.review || '待安排'"/><van-button block plain type="primary" @click="openShare('followup')">预览随访回顾入口</van-button></section>
 <van-cell-group inset title="已有执行任务" v-if="tab==='execution' && client.tasks?.length"><van-cell v-for="task in client.tasks" :key="task.id" :title="task.name" :label="task.time" :value="task.status"/></van-cell-group>
 <div class="hv-section"><h2>{{parts[3]==='09'?'健康教育安排':tab==='baseline'?'档案表单':'已有表单与记录'}}</h2></div>
 <section v-for="g in groups" :key="g.id"><h3 class="hv-status">{{g.name}}</h3><van-cell-group inset><van-cell v-for="f in forms.filter(f=>f.categoryId===g.id)" :key="f.id" :title="shortTitle(f)" :label="f.frequency" value="查看" is-link @click="openForm(f)"/></van-cell-group></section><van-empty v-if="!forms.length" description="暂无适用内容，请在PC配置"/>
 <div class="hv-section"><h2>最近记录</h2></div><van-collapse v-model="opened" v-if="history.length"><van-collapse-item v-for="r in history.slice(0,6)" :key="r.id" :name="r.id" :title="r.formSnapshot?.name || '档案记录'" :label="r.date+' · '+r.author"><van-cell v-for="f in historyRows(r)" :key="f.id" :title="f.label" :value="text(f.value)+(f.unit?' '+f.unit:'')" v-bind="professionalHealthAttrs(f,r.formId,'client.archiveHistory.values')"/></van-collapse-item></van-collapse><van-empty v-else description="暂无本档记录"/>
 </template>
 </template>
 <professional-accompany-booking v-else-if="tab==='accompany-booking'" :key="client.id" :customer="client" @cancel="cancelAccompanyBooking" @saved="accompanyBookingSaved"/>
 <template v-else-if="tab==='services'">
  <van-cell-group v-if="!serviceSection" inset class="hv-client-menu">
   <a v-for="[key,label,icon] in serviceLinks" :key="key" :href="'#'+clientPath(client,'services/'+key)" :data-service-section="key">
    <van-cell :title="label" :icon="icon" is-link/>
   </a>
  </van-cell-group>
  <template v-else-if="serviceSection==='entitlements'"><div class="hv-section"><h2>服务权益</h2></div><section class="hv-card" v-for="r in commerce.entitlements" :key="r.reference"><div class="hv-between"><h2>{{r.name}}</h2><van-tag plain type="primary">非医疗级</van-tag></div><div class="hv-counts"><div>总次数<strong>{{text(r.total)}}</strong></div><div>已使用<strong>{{text(r.used)}}</strong></div><div>剩余<strong>{{text(r.remaining)}}</strong></div></div><p class="hv-muted" v-if="r.validFrom||r.validUntil">{{r.validFrom||'—'}} 至 {{r.validUntil||'—'}}</p><p class="hv-muted">{{r.orderId || '已有服务权益'}}</p><van-button block plain type="primary" @click="openRight(r)">查看权益二维码</van-button><van-button v-if="r.sourceKind==='membership'" block plain @click="redeemShow=true">输入客户核销码</van-button></section><van-empty v-if="!commerce.entitlements?.length" description="暂无已关联服务权益"/>
  <section class="hv-card" v-for="r in commerce.externalServices" :key="r.reference"><div class="hv-between"><h2>{{r.name}}</h2><van-tag plain type="warning">医疗级</van-tag></div><p class="hv-muted">权益与使用情况由互联网医院管理。</p><van-button block plain type="primary" @click="hospital('entitlement')">前往院方查看</van-button></section>
  <div class="hv-section"><h2>免费健康管理服务</h2></div><div class="hv-chip-list"><span v-for="name in ['随访跟进','阶段评估','日常记录','健康教育']" :key="name" class="hv-chip">{{name}} · 不扣次</span></div>
  </template><template v-else-if="serviceSection==='orders'"><div class="hv-section"><h2>客户订单</h2></div><section class="hv-card" v-for="order in commerce.orders" :key="order.id"><div class="hv-between"><h3>{{order.id}}</h3><van-tag plain type="primary">{{order.fulfillmentStatus}}</van-tag></div><div v-for="item in order.items" :key="item.id" class="hv-order-item"><p>{{item.productName}}</p><p class="hv-muted">{{item.skuName}} · {{item.quantity}}件</p></div><div class="hv-between"><span class="hv-muted">{{order.paymentStatus}}</span><strong>¥{{Number(order.totalAmount || 0).toFixed(2)}}</strong></div></section><section class="hv-card" v-for="order in commerce.legacyOrders" :key="order.id"><h3>{{order.name}}</h3><p class="hv-muted">{{order.date}} · {{order.status}}</p><p v-if="order.price!==undefined">¥{{order.price}}</p></section><van-empty v-if="!commerce.orders?.length&&!commerce.legacyOrders?.length" description="暂无已关联订单"/>
  </template><template v-else><div class="hv-section"><h2>门店预约</h2></div><section class="hv-card" v-for="item in appointments" :key="item.id"><div class="hv-between"><h3>{{item.productName}}</h3><van-tag plain type="primary">{{item.status}}</van-tag></div><template v-if="item.kind==='accompany'"><van-cell title="医院" :value="item.storeName"/><van-cell title="预约时间" :value="item.appointmentAt"/><van-cell title="陪诊人员" :value="item.owner"/></template><template v-else><p>{{item.appointmentAt}}</p><p class="hv-muted">{{item.storeName}}</p></template></section><section class="hv-card" v-for="item in mentionedAppointment?[]:commerce.legacyAppointments" :key="item.id"><h3>{{item.name}}</h3><p>{{item.appointment}}</p><p class="hv-muted">{{item.provider}} · {{item.status}}</p></section><a v-if="linkedAppointmentPc" class="hv-wide-link" :href="linkedAppointmentPc">在PC查看预约</a><van-empty v-if="!appointments.length&&(mentionedAppointment||!commerce.legacyAppointments?.length)" :description="mentionedAppointment?'未找到该预约':'暂无已关联预约'"/></template>
 </template>
 <template v-else-if="tab==='messages'"><section class="hv-card"><h2>患者联系意愿与执行困难</h2><p class="hv-muted">查看患者原话后，到企业微信联系本人。阅读本页不会变更联系状态。</p></section><section class="hv-card" v-for="m in requests" :key="m.id"><div class="hv-between"><h3>患者原话</h3><van-tag plain type="primary">{{m.status||'已有记录'}}</van-tag></div><p style="white-space:pre-wrap">{{m.text}}</p><p class="hv-muted">{{client.name}} · {{m.date}}</p></section><van-empty v-if="!requests.length" description="暂无患者联系意愿记录"/><section class="hv-card" v-for="m in messages.filter(m=>m.staff)" :key="m.id"><h3>已有服务反馈</h3><p>{{m.text}}</p><p class="hv-muted">{{m.author}} · {{m.date}}</p></section><a class="hv-wide-link" :href="'workbench.html#client/'+encodeURIComponent(client.id)+'/overview'">在PC查看完整客户资料</a></template>
 <template v-else-if="tab==='assistant'"><section class="hv-card hv-ai"><h2>{{client.name}}的管理摘要</h2><p>{{confirmedPlan?.goal || (confirmedPlan?'查看已确认个人方案':'个人方案待人工确认')}}</p><p class="hv-muted">{{reports.length}}份资料 · {{pending(client)}}项待确认</p></section><van-cell-group inset><van-cell title="查看已确认评估" label="查看已发布内容，审核在PC完成" icon="chart-trending-o" is-link @click="clientGo(client,'assessment')"/><van-cell title="查看已确认方案" label="查看当前对客版本" icon="notes-o" is-link @click="clientGo(client,'plan')"/><van-cell title="回顾随访记录" label="已有记录与后续安排" icon="chat-o" is-link @click="clientGo(client,'followup')"/></van-cell-group></template>
 <van-empty v-else description="未找到工作内容"><van-button type="primary" @click="clientGo(client,'overview')">返回客户资料</van-button></van-empty>
 </div>
</div><van-empty v-else description="当前账号无法查看此客户"><van-button type="primary" @click="go('clients')">返回客户列表</van-button></van-empty>
</main>
<van-tabbar v-if="account&&!callOpen" class="hv-tabbar" :model-value="activeNav" safe-area-inset-bottom @change="go"><van-tabbar-item name="work" icon="todo-list-o" @click="go('work')">工作</van-tabbar-item><van-tabbar-item name="clients" icon="friends-o" @click="go('clients')">客户</van-tabbar-item><van-tabbar-item name="me" icon="user-o" @click="go('me')">我的</van-tabbar-item></van-tabbar>
<van-popup :show="!!editor" @update:show="value=>{if(!value)editor=null}" class="hv-editor" position="bottom" round safe-area-inset-bottom><template v-if="editor"><header class="hv-popup-head"><h2>{{shortTitle(editor)}}</h2><p>{{client?.name}} · 只读</p><van-button class="hv-popup-close" icon="cross" aria-label="关闭弹层" @click="editor=null"/></header><div class="hv-editor-scroll"><p class="hv-note">{{editor.frequency}}</p><van-cell v-for="f in editor.fields" :key="f.id" :title="f.label" :value="text(f.value)+(f.unit?' '+f.unit:'')" v-bind="professionalHealthAttrs(f,editor.id,'professionalCurrentForms.fields.value')"/><p class="hv-muted">资料核对、填写和模板调整请在PC完成。</p></div></template></van-popup>
<van-popup v-model:show="shareShow" class="hv-editor" position="bottom" round safe-area-inset-bottom><header class="hv-popup-head"><h2>准备分享{{shareLabel}}</h2><van-button class="hv-popup-close" icon="cross" aria-label="关闭弹层" @click="shareShow=false"/></header><div class="hv-editor-scroll"><section class="hv-card"><h2>{{client?.name}}</h2><p>客户登录本人账号后查看或填写，链接不包含客户身份和健康资料。</p><p v-if="shareEntry" class="hv-muted">{{shareEntry.note}}</p><p v-else-if="['plan','education'].includes(shareKind)&&confirmedPlan?.version" class="hv-muted">当前确认方案 V{{confirmedPlan.version}} · {{confirmedPlan.author}}</p><p v-else-if="shareKind==='assessment'&&assessmentReport?.version" class="hv-muted">确认评估 V{{assessmentReport.version}} · {{assessmentReport.reviewer}}</p><a class="hv-wide-link" :href="shareUrl" target="_blank" rel="noopener">预览客户入口</a><van-button block type="primary" @click="copyShare">复制链接，自行转发</van-button><p class="hv-share-url">{{shareUrl}}</p><p class="hv-muted">复制、预览均不表示已发送、已阅读或已完成。</p></section></div></van-popup>
<van-popup v-model:show="redeemShow" class="hv-editor" position="bottom" round safe-area-inset-bottom><header class="hv-popup-head"><h2>核销非医疗服务</h2><p class="hv-muted">{{client?.name}}</p><van-button class="hv-popup-close" icon="cross" aria-label="关闭弹层" @click="redeemShow=false"/></header><div class="hv-editor-scroll"><van-form @submit="redeem"><van-field v-model="redeemCode" label="客户核销码" placeholder="客户出示的8位核销码" label-align="top" :rules="[{required:true,message:'请填写客户核销码'}]"/><van-checkbox v-model="redeemReviewed">已核实客户及项目，服务已实际完成</van-checkbox><van-button block type="primary" native-type="submit" :disabled="!redeemReviewed">确认核销</van-button></van-form></div></van-popup>
<van-popup v-model:show="qrShow" class="hv-editor" position="bottom" round safe-area-inset-bottom><header class="hv-popup-head"><h2>{{right?.name}}</h2><p class="hv-muted">权益查询 · 查看不扣次</p><van-button class="hv-popup-close" icon="cross" aria-label="关闭弹层" @click="qrShow=false"/></header><div class="hv-editor-scroll" v-if="right"><div class="hv-qrcode" v-html="qrSvg"></div><p class="hv-code">{{right.reference}}</p><div class="hv-counts"><div>总次数<strong>{{text(right.total)}}</strong></div><div>已使用<strong>{{text(right.used)}}</strong></div><div>剩余<strong>{{text(right.remaining)}}</strong></div></div><p class="hv-muted">{{right.validFrom||'—'}} 至 {{right.validUntil||'—'}}</p></div></van-popup>
<van-popup :show="!!selectedReport" @update:show="value=>{if(!value)closeReport()}" class="hv-editor" position="bottom" round safe-area-inset-bottom><header class="hv-popup-head"><h2>{{report?.name}}</h2><p class="hv-muted">{{report?.date}} · {{reportKind(report||{})}} · {{report?.status}}</p><van-button class="hv-popup-close" icon="cross" aria-label="关闭弹层" @click="closeReport"/></header><div class="hv-editor-scroll" v-if="report"><pre v-if="report.mockText" class="hv-original">{{report.mockText}}</pre>
 <p v-if="originalLoading" class="hv-muted" role="status">正在读取原件</p>
 <van-empty v-else-if="originalError" description="报告原件暂时无法读取"/>
 <template v-else>
 <div v-for="(attachment,index) in report.attachments?.filter(item=>item.data)||[]" :key="index">
 <img v-if="attachment.type?.startsWith('image/')||attachment.data?.startsWith('data:image/')" :src="attachment.data" class="hv-report-image" alt="报告原件"/>
 <a v-else :href="attachment.data" :download="attachment.name || report.fileName" class="hv-wide-link">查看原件</a>
 </div>
 <van-empty v-if="!report.mockText&&!report.attachments?.some(item=>item.data)" description="当前资料未附原件"/>
 </template>
 <van-button block plain type="primary" @click="clientGo(client,'baseline')">查看已有基线资料</van-button></div></van-popup>
</van-config-provider>`});
app.use(vant);app.config.errorHandler=error=>{console.error('Professional prototype:',error);vant.showToast('页面暂未完成加载，请刷新重试');};app.mount('#app');
