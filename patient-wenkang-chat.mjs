import {PatientShopPages} from './patient-shop-pages.mjs';
import {ensureShopState} from './patient-shop-purchase.mjs?v=20261111-suborders';
import {isShopPage} from './patient-shop-entries.mjs';
import {PatientCheckinPages} from './patient-checkin-pages.mjs';
import {isCheckinPage} from './patient-checkin-entries.mjs';
import {ensureCheckinMock} from './patient-checkin-mock.mjs';
import {PatientMinePages} from './patient-mine-pages.mjs?v=20261201-accompany-step-order';
import {PatientCarePages} from './patient-care-pages.mjs';
import {standardCareCases} from './patient-care-approved-details.mjs';
import {WENKANG_ENTRIES} from './patient-wenkang-entries.mjs';
import {PatientChatIntroCards} from './patient-module-chat-home.mjs?v=20261201-chat-menu';
import {PatientWenkangAssessment} from './patient-wenkang-assessment.mjs';
import {PatientWenkangReportRecords} from './patient-wenkang-report-records.mjs';
import {PatientPreviewWenkang,WENKANG_ROUTES,WENKANG_DETECTION_DIRECTIONS} from './patient-preview-wenkang.mjs';
import {PatientPreviewIntake} from './patient-preview-intake.mjs?v=20261117-chat-entry';
import {PatientStandardCards,PatientManagementIntro} from './patient-management-intro.mjs?v=20261110-standard1';
import {PatientFunctionCards} from './patient-function-cards.mjs';
import {PatientHealthDetection} from './patient-health-detection.mjs';
import {PatientCareCards} from './patient-care-cards.mjs';
import {careEntry} from './patient-care-entries.mjs';
import {PatientCareMetrics} from './patient-care-metrics.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';

// Home-only presentation. Reuse the original workflow setup and field bindings.
const InlineWenkang={...PatientPreviewWenkang,name:'InlineWenkang',template:PatientPreviewWenkang.template
 .replace('<section class="wk-intro"><span class="wk-symbol"><van-icon name="description-o"/></span><h1>添加已有报告</h1><p>把报告原件和日期一起留好。</p></section>','')
 .replace('<section class="pp-card wk-form">','<section v-if="fileName" class="pp-card wk-form">')
 .replace('<label class="pp-card wk-file">','<div v-if="fileName" class="wk-chat-upload"><van-icon name="upgrade"/><strong>{{fileName||\'点击上传报告\'}}</strong></div><div class="wk-chat-upload-actions"><label><van-icon name="photograph"/>拍照<input type="file" accept="image/*" capture="environment" @change="selectFile"/></label><label><van-icon name="photo-o"/>相册<input type="file" accept="image/*,application/pdf,.pdf,.doc,.docx" @change="selectFile"/></label><label><van-icon name="description-o"/>文件<input type="file" accept="image/*,application/pdf,.pdf,.doc,.docx" @change="selectFile"/></label></div><label v-if="false" class="pp-card wk-file">')};
const modules=WENKANG_ENTRIES;
const standardCards=standardCareCases.map(item=>({label:item.name,route:'care-standard/'+item.id,icon:'description-o'}));
const standardRouteAliases=new Map(standardCareCases.map(item=>['management-intro/'+item.id,'care-standard/'+item.id]));
const productIntroCards=[
 {label:'对话建档',route:'intake',icon:'edit',intro:'建立或查看您的基本档案。'},
 {label:'健康检测',route:'devices',icon:'desktop-o',intro:'查看检测项目和设备入口。'},
 {label:'上传报告',route:'capture',icon:'upgrade',intro:'添加您已有的体检报告。'},
 {label:'基线问卷',route:'questionnaire',icon:'notes-o',intro:'填写或查看您的基线问卷。'},
 {label:'标准方案',route:'standard-plans',icon:'description-o',intro:'浏览标准健康管理方案。'},
 {label:'更多功能',route:'catalog',icon:'apps-o',intro:'查找管家能帮您办理的其他事项。'},
];
export const PatientWenkangChat={
 name:'PatientWenkangChat',components:{PatientChatIntroCards,PatientCheckinPages,PatientMinePages,PatientCarePages,PatientShopPages,PatientWenkangAssessment,PatientWenkangReportRecords,InlineWenkang,PatientPreviewIntake,PatientStandardCards,PatientManagementIntro,PatientFunctionCards,PatientHealthDetection,PatientCareCards,PatientCareMetrics},
 props:{messages:Array,reports:Array,fields:Array,busy:Boolean,inline:Boolean,care:Boolean,introScene:String,packages:{type:Array,default:()=>[]}},emits:['care-open','catalog'],
 setup(props){
  const {inject,provide,ref,computed,unref,nextTick,watch,onMounted,onBeforeUnmount}=window.Vue;
  const ctx=inject('previewContext'),label=ref(''),panel=ref(null),flowMessage=ref(-1);
  const trail=usePatientPageTrail(computed(()=>panel.value?.closest('.wk-entry-popup')),()=>{
   flow.value='';
   if(!props.care&&ctx.dialogueAdapter)ctx.dialogueAdapter.returned();else ctx.resumeReportConversation?.();
  });
  const {route:flow,visible:flowVisible,depth,back:returnReport}=trail;
  const patient=computed(()=>unref(ctx.patient)||{}),loggedIn=computed(()=>unref(ctx.loggedIn));
  const canUploadOwnReport=computed(()=>Boolean(unref(ctx.canUploadOwnReport)));
  const upload=ref(null),pendingFile=ref(null),shopPages=ref(null),checkinPages=ref(null),minePages=ref(null),carePages=ref(null);
  const returnFromCare=()=>{if(!flowVisible.value)ctx.dialogueAdapter?.returned();};
  const resumeFromCare=()=>{if(flowVisible.value)trail.leave();else returnFromCare();};
  let releaseRenderer;
  onMounted(()=>{if(!props.care&&ctx.dialogueAdapter)releaseRenderer=ctx.dialogueAdapter.registerPageRenderer(action=>{
   if(isShopPage(action.route)){ensureShopState(ctx);shopPages.value.open(action.route);return;}
   const route=standardRouteAliases.get(action.route)||action.route;
   if(/^(?:care-standard\/|plan(?:\/|$)|followup$|assessment-reports$)/.test(route)){carePages.value.open(route);return;}
   if(isCheckinPage(action.route)){ensureCheckinMock(ctx);checkinPages.value.open(action.route);return;}
   if(action.route.startsWith('member/')||['help','team'].includes(action.route)){minePages.value.open(action.route);return;}
   if(['constitution','tongue'].includes(action.route)){minePages.value.open('member/constitution');return;}
   label.value=action.label;trail.go(action.route);if(action.attachment)pendingFile.value=action.attachment;
  });});
  onBeforeUnmount(()=>releaseRenderer?.());
  watch([upload,pendingFile],([component,file])=>{if(component&&file){component.selectFile({target:{files:[file],value:''}});pendingFile.value=null;}});
  const primary=computed(()=>flow.value.split('/')[0]);
  const functionCards=[{label:'更多功能',route:'mine',icon:'apps-o'}];
  const actionCards=message=>{
   const route={open_profile:'intake',open_baseline:'questionnaire',open_questionnaire:'questionnaire',upload_report:'capture'}[message.action]||message.route;
   const entry=modules.find(item=>item.route===route);
   const title={open_profile:message.actionLabel||'开始建档',open_baseline:message.actionLabel||'填写基线问卷',open_questionnaire:message.actionLabel||'填写基线问卷',upload_report:'上传报告'}[message.action]||message.label;
   return [{...entry,...message,label:title,route}];
  };
  const followCard=(card,index)=>{
   if(!props.care&&ctx.dialogueAdapter)return ctx.dialogueAdapter.activate(card);
   if(card.action==='open_profile')ctx.openChatProfile(card);
   else if(card.action==='open_baseline')ctx.openBrowserBaseline();
   else if(card.action==='open_questionnaire')ctx.openBrowserBaseline();
   else if(card.action==='upload_report')openReport();
   else openDestination(card,index);
  };
  const go=requested=>{
   const target=standardRouteAliases.get(requested)||requested;
   if(target.startsWith('care-standard/')&&carePages.value){carePages.value.open(target);return;}
   if(target==='member/constitution'||['constitution','tongue'].includes(target)){
    if(!loggedIn.value){ctx.openChatProfile({action:'open_profile'});return;}
    if(minePages.value){minePages.value.open('member/constitution');return;}
   }
   if(!props.care&&isShopPage(target)){ensureShopState(ctx);shopPages.value.open(target);return;}
   if(target==='questionnaire'||target==='baseline-form'){ctx.openBrowserBaseline();return;}
   if(target==='home'){trail.leave();return;}
   if(WENKANG_ROUTES.includes(target.split('/')[0])||target==='intake'||target.startsWith('management-intro/')||target==='standard-plans'||target==='detection-menu'||['reports','report','assessment-reports','trends'].includes(target.split('/')[0])){
    trail.go(target);
    if(props.inline)nextTick(()=>panel.value?.scrollIntoView({behavior:'smooth',block:'start'}));
   }else trail.leave(()=>{flow.value='';ctx.go(target);});
  };
  provide('previewContext',{...ctx,go});
  const open=item=>{
   if(props.busy)return;
   if(!props.care&&ctx.dialogueAdapter)return ctx.dialogueAdapter.request(item.label);
   if(item.route==='mine'){ctx.go('mine');return;}
   flow.value='';
   ctx.setReportPageContext?.(item.route==='capture');
   const entry=item.route==='intake'?'profile':item.route==='questionnaire'?'baseline':undefined;
   ctx.askAi(item.label,{entry,launch:{route:item.route,label:item.label}});
  };
  const openDestination=(message,index=props.messages.length-1)=>{
   if(props.busy)return;
   if(!props.care&&ctx.dialogueAdapter)return ctx.dialogueAdapter.activate(message);
   const item=modules.find(item=>item.route===message.route);
   if(!item&&careEntry(message.route)){
    ctx.go(({'care-interventions':'plan/contents','care-review':'assessment-reports','care-rights':'membership'})[message.route]||message.route);return;
   }
   if(!item)return;
   if(item.route==='intake'){ctx.openChatProfile({action:'open_profile'});return;}
   if(item.route==='questionnaire'){ctx.openBrowserBaseline();return;}
   label.value=item.label;flowMessage.value=index;
   ctx.setReportPageContext?.(item.route==='capture');
   go(item.route);
  };
  const openReport=()=>openDestination({route:'capture'});
  const chooseAttachment=file=>{
   if(!props.care&&ctx.dialogueAdapter)return ctx.dialogueAdapter.attach(file);
   openDestination({route:'capture'});
   if(canUploadOwnReport.value)pendingFile.value=file;
  };
  const openHealthPage=target=>{label.value='';ctx.setReportPageContext?.(target==='capture');go(target);};
  watch(loggedIn,()=>{if(flowVisible.value)trail.leave(()=>{flow.value='';});flowMessage.value=-1;});
  return {shopPages,checkinPages,minePages,carePages,careEntry,actionCards,followCard,functionCards,productIntroCards,standardCards,standardCareCases,returnFromCare,resumeFromCare,upload,modules,open,openDestination,openReport,chooseAttachment,returnReport,openHealthPage,go,flow,flowVisible,depth,label,panel,flowMessage,primary,patient,loggedIn,canUploadOwnReport,ctx,detections:WENKANG_DETECTION_DIRECTIONS,wenkang:WENKANG_ROUTES};
 },
 template:`<section class="wk-chat" aria-label="问康对话">
  <template v-for="(message,index) in messages" :key="index">
   <div v-if="message.role!=='user'&&message.route!=='devices'" class="wk-chat-assistant"><span class="wk-chat-avatar"><van-icon name="smile-o"/></span><strong>AI健康管家</strong></div>
   <section v-if="message.role==='assistant'&&introScene&&message.productIntro===introScene&&$slots['module-intro']" class="wk-chat-bubble wk-chat-content">
    <div class="wk-chat-text">{{message.text}}</div>
    <slot name="module-intro"/>
   </section>
   <section v-else-if="!care&&!introScene&&message.role==='assistant'&&message.productIntro===true" class="wk-chat-bubble wk-chat-content">
    <div class="wk-chat-text">{{message.text}}</div>
    <patient-chat-intro-cards :items="productIntroCards" :busy="busy" @open="item=>item.route==='catalog'?$emit('catalog'):followCard(item,index)"/>
   </section>
   <section v-else-if="message.role==='assistant'&&message.uiActions" class="wk-chat-bubble wk-chat-content"><div class="wk-chat-text">{{message.text}}</div><div v-if="message.uiActions.length" class="wk-actions"><patient-function-cards :items="message.uiActions" :disabled="busy" @select="ctx.dialogueAdapter.activate"/></div></section>
   <patient-health-detection v-else-if="message.role==='assistant'&&message.route==='devices'" :text="message.text" :reports="reports" :disabled="busy" @navigate="openHealthPage"/>
   <section v-else-if="message.role==='assistant'&&(message.action||message.route)" class="wk-chat-bubble wk-chat-content">
    <div class="wk-chat-text">{{message.text||'您可以点下面的卡片，我陪您继续。'}}</div>
    <div class="wk-actions"><patient-care-cards v-if="care&&careEntry(message.route)" :route="message.route" @open="$emit('care-open',$event)"/><template v-else-if="message.route==='standard-plans'"><h2>标准方案</h2><patient-function-cards :items="standardCards" :disabled="busy" @select="item=>go(item.route)"/></template><patient-function-cards v-else-if="message.route==='catalog'" :items="functionCards" :disabled="busy" @select="open"/><patient-function-cards v-else :items="actionCards(message)" :disabled="busy" @select="card=>followCard(card,index)"/></div>
   </section>
   <p v-else class="wk-chat-bubble wk-chat-text" :class="{'wk-chat-user':message.role==='user'}">{{message.text}}</p>
  </template>
  <component :is="inline?'section':'van-popup'" v-show="flowVisible" :show="flowVisible" position="bottom" round :closeable="!inline" :overlay="!inline" class="pp-chat-form-popup wk-entry-popup" :class="{'ps-inline-task':inline}" aria-label="办理页面" @update:show="value=>{if(!value)returnReport()}">
   <section :ref="el=>panel=el" class="wk-entry-body wk-chat-content"><h2 v-if="label">{{label}}</h2>
    <div v-if="primary==='capture'&&!canUploadOwnReport" class="wk-actions"><van-button block type="primary" @click="ctx.startReportProfile()">开始建档</van-button></div>
    <van-empty v-else-if="!loggedIn&&!['standard-plans','detection-menu','management-intro','detection','devices'].includes(primary)" description="登录后，查看本人的资料与安排"/>
    <template v-else>
     <patient-care-metrics v-if="primary==='trends'" :route="flow" member-trends/>
     <patient-wenkang-assessment v-else-if="['assessment-reports','health-report'].includes(primary)"/>
     <patient-wenkang-report-records v-else-if="['reports','report'].includes(primary)" :route="flow"/>
     <template v-else-if="wenkang.includes(primary)">
      <div v-if="primary==='devices'&&!flow.includes('/')" class="wk-chat-tools"><van-button plain @click="go('member/constitution')">体质问卷</van-button></div>
      <inline-wenkang ref="upload" :route="flow" :reports="reports"/>
     </template>
     <patient-standard-cards v-else-if="flow==='standard-plans'" :directions="standardCareCases" route-prefix="care-standard"/>
     <patient-management-intro v-else-if="primary==='management-intro'" :route="flow"/>
     <div v-else-if="flow==='detection-menu'" class="wk-chat-detections"><van-button v-for="item in detections" :key="item.id" :icon="item.icon" @click="go('detection/'+item.id)">{{item.name}}<van-icon name="arrow"/></van-button></div>
    </template>
   </section>
   <van-button block plain type="primary" class="wk-entry-return" @click="returnReport">{{depth?'返回':'返回对话'}}</van-button>
  </component>
  <patient-shop-pages v-if="!care" ref="shopPages" mode="chat" :packages="packages" @return="ctx.dialogueAdapter.returned($event)" @navigate="go"/>
  <patient-checkin-pages v-if="!care" ref="checkinPages" mode="chat" @return="ctx.dialogueAdapter.returned({...$event,kind:'task'})" @navigate="go" @home="go('education')"/>
  <patient-mine-pages v-if="!care" ref="minePages" mode="chat" :packages="packages" @return="ctx.dialogueAdapter.returned($event)" @navigate="go"/>
  <patient-care-pages v-if="!care" ref="carePages" source-mode="chat" @return="returnFromCare" @chat="resumeFromCare" @navigate="go"/>
  <div v-if="busy" class="wk-chat-bubble" role="status" aria-label="AI健康管家正在回复"><van-loading size="22px" color="#2383ef"/></div>
 </section>`
};
