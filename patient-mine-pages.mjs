import {PatientAccompanyHome,PatientHospitalEntry} from './patient-accompany-pages.mjs?v=20261201-accompany-step-order';
import {PatientServiceExperience,SERVICE_EXPERIENCE_ROUTES,SERVICE_EXPERIENCE_TITLES} from './patient-service-experience.mjs?v=20261201-accompany-step-order';
import {PatientPreviewWenkang} from './patient-preview-wenkang.mjs';
import {PatientPreviewServiceTeam} from './patient-preview-service-team.mjs?v=20261103-complete2';
import {PatientPreviewProgressShare,PROGRESS_SHARE_ROUTES} from './patient-preview-progress-share.mjs?v=20261107-display-fill';
import {PatientCareMetrics} from './patient-care-metrics.mjs';
import {PatientCareReports,patientReportPageTitle} from './patient-care-reports.mjs?v=20261130-report-hub2';
import {PatientCareApprovedDetails,careApprovedDetail} from './patient-care-approved-details.mjs';
import {PatientCarePlanHistory} from './patient-care-plan-history.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs?v=20261130-care-mock';
import {PatientBrowserIntake} from './intake-browser-form.mjs';
import {browserIntake} from './intake-browser-client.mjs';
import {readProfileField} from './intake-browser-contract.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';
import {PatientStandardCards,PatientManagementIntro} from './patient-management-intro.mjs?v=20261110-standard1';
import {PatientRecordHistory} from './patient-record-history.mjs?v=20261107-display-fill';
import {PatientPreviewRobotReports} from './patient-preview-robot-reports.mjs?v=20261030-robot-reports';
import {PatientIntegratedReport} from './patient-integrated-report.mjs';
import {PatientShopPurchase,ensureShopState} from './patient-shop-purchase.mjs?v=20261111-suborders';
import {SHOP_PURCHASE_ROUTES} from './patient-shop-purchase-model.mjs?v=20261105-purchase4';
import {PlanServicePackages} from './plan-service-packages.mjs';
import {PatientFullCase} from './patient-full-case.mjs?v=20261111-module-layout';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {MobileAssessmentReport} from './mobile-assessment-report.mjs';
import {PatientPaperReport} from './patient-paper-report.mjs?v=20261201-paper-report';
import {patientAccompanyRights} from './patient-accompany-data.mjs';
import {PatientAccompanyBooking} from './patient-accompany-booking.mjs?v=20261201-accompany-step-order';
import {productCopy} from './product-presentation.mjs';
import {useMineData} from './patient-mine-data.mjs';
import {formatDetectionReading} from './patient-detection-preview-model.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';
import {PatientMemberPages,memberPageTitle} from './patient-member-pages.mjs';
import {PatientPreviewCare} from './patient-preview-care.mjs';
import {usePatientPageTrail} from './patient-page-trail.mjs';

const MinePurchase={...PatientShopPurchase,template:productCopy(PatientShopPurchase.template)};
const sampleProfileDetails={birthDate:'1959-10-12',idCard:'＊＊＊＊＊＊＊＊3842',contactName:'李女士',contactPhone:'139＊＊＊＊1963',address:'上海市'};

const titles={profile:'个人详细信息','profile-edit':'编辑基本信息',settings:'设置',privacy:'隐私与授权',archive:'我的档案','baseline-archive':'基线档案',reports:'我的报告',report:'报告详情','my-devices':'我的设备',devices:'健康设备',help:'联系健康管家',team:'服务团队',membership:'我的服务权益',aftersales:'售后帮助','accompany-rights':'我的陪诊权益',accompany:'陪诊 · 真人医生',booking:'预约陪诊','booking-review':'确认陪诊预约','hospital-entry':'互联网医院',hospital:'互联网医院',trends:'身体指征变化',plan:'我的个人方案','shop-orders':'我的订单','shop-order':'订单详情','shop-product':'商品详情','shop-checkout':'确认订单','shop-pay':'支付订单','shop-result':'支付结果','shop-address':'收货信息',...SERVICE_EXPERIENCE_TITLES};
export const PatientArchiveServiceFields={
 name:'PatientArchiveServiceFields',props:{patient:{type:Object,required:true},plan:Object},
 setup(props){
  const fields=window.Vue.computed(()=>{
   const {patient,plan}=props,sample=patient.id===MOBILE_SHOWCASE_ID;
   const author=patient.offlineConsent?.recordedBy||patient.pcIndicatorRecords?.find(row=>row.patientId===patient.id&&row.kind==='profile')?.author;
   return [
    ['所属健康管理公司',sample?'华溯健康':'—'],['所属门店',sample?'中心门店':'—'],
    ['专属健康管理师',plan?.author||patient.manager||'—'],['专属医生','—'],
    ['建档人',author||(sample?patient.name:'—')],['知情同意书',sample?'已签署':'—'],['备注','—'],
   ];
  });
  return {fields};
 },
 template:`<van-cell v-for="[label,value] in fields" :key="label" :title="label" :value="value"/>`,
};
export const PatientMinePages={
 name:'PatientMinePages',components:{PatientPaperReport,PatientAccompanyHome,PatientHospitalEntry,PatientAccompanyBooking,PatientMemberPages,PatientArchiveServiceFields,PatientServiceExperience,PatientPreviewCare,PatientPreviewWenkang,PatientPreviewServiceTeam,PatientPreviewProgressShare,PatientCareMetrics,PatientCareReports,PatientBrowserIntake,PatientStandardCards,PatientManagementIntro,PatientRecordHistory,PatientPreviewRobotReports,PatientIntegratedReport,PatientShopPurchase:MinePurchase,PlanServicePackages,PatientFullCase,MobileAssessmentReport,PatientCareApprovedDetails,PatientCarePlanHistory},props:{mode:String,packages:Array},emits:['return','navigate','chat'],
 setup(props,{emit}){
  const {inject,provide,computed,ref,unref}=window.Vue,data=inject('mineData')||useMineData(),rootCtx=inject('previewContext'),ctx={...rootCtx,openHospital:()=>rootCtx.openExternal('hospital')};
  const member=inject('patientMemberData',null);
  if(member)provide('patientMemberData',{
   ...member,assessmentEmptyText:'暂无客户自评报告',
   assessmentReports:computed(()=>(unref(member.assessmentReports)||[])
    .filter(report=>report.assessmentType==='self')
    .map(report=>({...report,title:'健康测评报告'}))),
  });
  const content=ref(null),profile=ref({}),busy=ref(false),error=ref(''),consent=ref(false),initialRoute=ref('');
  const trail=usePatientPageTrail(content,()=>finish());
  const {visible,route,depth}=trail;
  const intakeView=ref(0);
  const primary=computed(()=>route.value.split('/')[0]),arg=computed(()=>decodeURIComponent(route.value.split('/')[1]||''));
  const memberPath=computed(()=>primary.value==='member'?route.value.slice('member/'.length):'');
  const demoPlan=computed(()=>data.loggedIn.value&&(data.ownSample.value||data.patient.value.demoFiling||data.patient.value.sourcePatientId)
   ?patientCarePlanFor(data.patient.value.id,data.patient.value):null);
  const pastPlan=computed(()=>data.loggedIn.value
   ?patientCarePlanFor(data.patient.value.id,data.patient.value,{history:true}):null);
  const ownPlan=computed(()=>data.ownSample.value&&!data.patient.value.sourcePatientId?PATIENT_FULL_CASE:demoPlan.value||pastPlan.value);
  const approvedDetail=computed(()=>primary.value==='plan'&&careApprovedDetail(route.value,demoPlan.value));
  const rights=computed(()=>{route.value;return patientAccompanyRights(data.patient.value.id);});
  const profileDetails=computed(()=>{
   if(data.patient.value.sourcePatientId&&member)return member.state.profile;
   const value=id=>readProfileField(data.patient.value,id);
   const sample=data.ownSample.value?sampleProfileDetails:{};
   const birthDate=value('acfld_59ffe9a27554')||sample.birthDate;
   return {
    birthDate,
    age:ageFromBirthDate(birthDate)??data.patient.value.age,
    idCard:value('acfld_7718934ac3ff').replace(/^\d{11,14}(\d{3}[\dXx])$/,'＊＊＊＊＊＊＊＊$1')||sample.idCard,
    contactName:value('acfld_a7abda4d16e4')||sample.contactName,
    contactPhone:value('acfld_bacbdf9d841c').replace(/^(\d{3})\d{4}(\d{4})$/,'$1＊＊＊＊$2')||sample.contactPhone,
    address:value('acfld_7b5a417b0ea3')||value('acfld_46225de0e442')||sample.address
   };
  });
  const reports=computed(()=>ctx.ownReportRows());
  const report=computed(()=>reports.value.find(row=>row.id===arg.value));
  const finish=(status='exited',result={})=>{data.refresh();emit('return',{status,route:initialRoute.value,...result});};
  const close=(status,result)=>trail.leave(()=>finish(status,result));
  const submitContact=()=>{const record=ctx.recordContactRequest();if(record?.id)close('saved',{kind:'service',record:{id:record.id,status:record.status,accepted:record.accepted}});};
  const go=target=>{
   if(target.split('/')[0]==='baseline-archive')target='member/archive/history';
   if(target==='hospital'){ctx.openHospital();return;}
   if(target==='mine'){close();return;}
   if(['chat','human-chat'].includes(target)){trail.leave(()=>{target==='chat'?emit('chat'):ctx.openHumanChat();});return;}
   if(['home','management','education','services','login','register'].includes(target)){trail.leave(()=>emit('navigate',target));return;}
   if(target==='profile-edit')profile.value={name:data.patient.value.name,sex:data.patient.value.sex,phone:data.patient.value.phone};
   if(SHOP_PURCHASE_ROUTES.includes(target.split('/')[0]))ensureShopState(ctx);
   error.value='';trail.go(target);
  };
  const openCheckinGifts=()=>trail.leave(()=>{
   ctx.ui.checkinEntryRoute='points-mall/gifts';
   emit('navigate','education');
  });
  provide('previewContext',{...ctx,go,openChat:()=>{close();emit('chat');},askAi:()=>{close();emit('chat');},goPoints:openCheckinGifts});
  const open=target=>{if(!visible.value){initialRoute.value=target;intakeView.value++;}go(target);};
  const back=()=>{error.value='';trail.back();};
  const isDevicePage=computed(()=>primary.value==='my-devices'&&Boolean(arg.value)&&!arg.value.startsWith('bind-'));
  const deviceOrigins={'member/metrics':'返回指标检测','my-devices':'返回我的设备',devices:'返回智能检测'};
  const deviceOrigin=computed(()=>isDevicePage.value?trail.snapshot().routes.slice(0,-1).findLast(path=>Object.hasOwn(deviceOrigins,path)):undefined);
  const returnText=computed(()=>{
   if(deviceOrigin.value)return deviceOrigins[deviceOrigin.value];
   if(isDevicePage.value&&!depth.value&&props.mode!=='chat')return '返回我的';
   return props.mode==='chat'&&!depth.value?'返回对话':'返回';
  });
  const returnToOrigin=()=>deviceOrigin.value?go(deviceOrigin.value):back();
  const saveProfile=async()=>{busy.value=true;error.value='';try{await ctx.saveAccountProfile(profile.value);if(props.mode==='chat')close('saved');else go('profile');}catch(e){error.value=e.message;}finally{busy.value=false;}};
  const saveIntake=receipt=>{
   if(receipt.status==='archived'){
    const resume=arg.value;
    trail.leave(()=>{
     if(resume)rootCtx.ui.mineResumeAfterLogin={route:resume,scroll:0};
     rootCtx.patient.value=browserIntake.patient(receipt.customerId);
     rootCtx.loggedIn.value=true;
     finish('saved');
    });
    return;
   }
   close('saved');
  };
  const intakeTitles={'profile-form':'基本信息建档','capture':'上传报告','standard-plans':'标准方案','management-intro':'方案介绍','learning-list':'看一看','learning-content':'学习详情',learn:'读一读',lesson:'学习详情'};
  const title=computed(()=>primary.value==='my-devices'&&arg.value&&!arg.value.startsWith('bind-')?memberPageTitle('metrics/device/'+arg.value):primary.value==='assessment-reports'?patientReportPageTitle(route.value):memberPageTitle(memberPath.value)||approvedDetail.value?.title||titles[primary.value]||intakeTitles[primary.value]||'我的');
  return {...data,ctx,visible,route,depth,memberPath,primary,arg,content,profile,profileDetails,busy,error,consent,ownPlan,pastPlan,approvedDetail,rights,reports,report,formatDetectionReading,open,go,back,close,submitContact,saveProfile,saveIntake,intakeView,title,isDevicePage,returnText,returnToOrigin,experienceRoutes:SERVICE_EXPERIENCE_ROUTES,purchaseRoutes:SHOP_PURCHASE_ROUTES,shareRoutes:PROGRESS_SHARE_ROUTES,booking:ctx.ui.mineBooking};
 },
 template:`<van-popup :show="visible" @update:show="value=>{if(!value)returnToOrigin()}" position="right" class="mi-detail" aria-label="我的详情" :duration="0.2"><van-nav-bar :class="{'device-return-nav':isDevicePage}" :title="title" left-arrow :left-text="returnText" :right-text="primary==='points-history'?'':'联系医生'" @click-left="returnToOrigin" @click-right="primary!=='points-history'&&ctx.openHospital()"/><main ref="content" class="mi-detail-body">
  <patient-member-pages v-if="memberPath&&visible" :path="memberPath" :navigate="go" :return-to-parent="back" />
  <template v-else-if="primary==='profile'">
   <section class="mi-card">
    <h1>{{patient.name}}</h1><van-cell title="性别" :value="patient.sex"/><van-cell title="年龄" :value="patient.age?patient.age+'岁':'未记录'"/><van-cell title="本人手机" :value="patient.phone"/><van-cell title="当前管理方向" :value="patient.focus"/><van-cell title="健康管理师" :value="patient.manager||'暂无'"/>
    <van-button block round type="primary" @click="go('profile-edit')">编辑基本信息</van-button>
   </section>
   <van-button v-if="loggedIn" block round plain @click="ctx.logout">退出登录</van-button>
  </template>
  <template v-else-if="primary==='profile-edit'">
   <section class="mi-card patient-basic-info-fields"><h2>编辑基本信息</h2>
    <van-field v-model="profile.name" label="姓名"/>
    <van-field label="性别"><template #input><van-radio-group v-model="profile.sex" direction="horizontal"><van-radio v-for="option in ['男','女','未知','未说明']" :key="option" :name="option">{{option}}</van-radio></van-radio-group></template></van-field>
    <van-cell title="出生日期" :value="profileDetails.birthDate||'—'"/>
    <van-cell v-if="profileDetails.age!=null&&profileDetails.age!==''" title="年龄" :value="profileDetails.age+'岁'"/>
    <van-cell title="身份证号" :value="profileDetails.idCard||'—'"/>
    <van-field v-model="profile.phone" label="本人手机" type="tel"/>
    <van-cell title="家属联系人" :value="profileDetails.contactName||'—'"/>
    <van-cell title="家属电话" :value="profileDetails.contactPhone||'—'"/>
    <van-cell title="常住地址" :value="profileDetails.address||'—'"/>
    <p v-if="error" role="alert">{{error}}</p>
   </section>
   <van-button block round type="primary" :loading="busy" @click="saveProfile">保存资料</van-button>
  </template>
  <patient-care-reports v-else-if="primary==='assessment-reports'" :route="route"/>
  <patient-care-metrics v-else-if="primary==='trends'" :route="route" member-trends />
  <template v-else-if="primary==='settings'"><section class="mi-card mi-links"><van-cell title="隐私与授权" icon="shield-o" is-link @click="go('privacy')"/></section><van-button v-if="loggedIn" block round plain @click="ctx.logout">退出登录</van-button><van-button v-else block round type="primary" @click="go('login')">登录</van-button></template>
  <template v-else-if="primary==='privacy'"><section class="mi-card"><h2>您的资料，由您知情</h2><p>健康资料用于本人健康管理记录与服务协调。前往外部商城、互联网医院，不会默认发送您的健康资料。</p><van-cell title="当前授权" value="未授权"/><van-collapse v-model="ctx.ui.privacyOpen"><van-collapse-item name="health-management" title="健康管理资料查看" value="待本人确认"><van-cell title="提出人" :value="patient.manager"/><van-cell title="授权对象" label="本人服务团队的健康管理师"/><van-cell title="用途" label="回顾本人健康记录与日常服务安排"/><van-cell title="资料范围" label="基本资料、本人提供的报告与日常执行记录"/><van-cell title="提出时间" value="2026-10-26 09:00"/><van-cell title="有效期" value="本期健康管理服务期间"/><van-cell title="授权状态" value="待本人确认"/><van-cell title="外部资料分享" value="未开启"/></van-collapse-item></van-collapse><van-checkbox v-model="consent">我已了解本页说明</van-checkbox></section></template>
  <template v-else-if="primary==='archive'">
   <section class="mi-card">
    <van-cell title="基本资料" :label="[patient.name,patient.sex,patient.phone].join(' · ')" is-link @click="go('profile')"/>
    <h2>我的健康管理档案</h2>
    <template v-if="ownPlan"><h3>{{ownPlan.title}}</h3><van-cell title="完整服务周期" :label="ownPlan.start+' 至 '+ownPlan.end"/></template>
    <patient-archive-service-fields :patient="patient" :plan="ownPlan"/>
    <van-button v-if="ownPlan" block round type="primary" @click="go(pastPlan?'plan-versions':'plan/contents')">查看我的个人方案</van-button>
    <van-empty v-else description="暂无已确认的个人方案"/>
   </section>
   <section class="mi-card mi-links"><van-cell title="查看报告资料" is-link @click="go('reports')"/><van-cell title="查看阶段回顾" is-link @click="go('assessment-reports')"/></section>
  </template>
  <patient-browser-intake v-else-if="primary==='profile-form'" :key="'basic-'+intakeView" form-id="basic_profile" return-label="返回我的" @saved="saveIntake" @return="back"/>
  <patient-standard-cards v-else-if="primary==='standard-plans'"/>
  <patient-management-intro v-else-if="primary==='management-intro'" :route="route"/>
  <patient-care-plan-history v-else-if="primary==='plan-versions'&&pastPlan" :route="route"/>
  <patient-care-approved-details v-else-if="approvedDetail" :key="route" :detail="approvedDetail" @navigate="go" @chat="go('chat')"/>
  <patient-full-case v-else-if="primary==='plan'" :route="route"/>
  <template v-else-if="primary==='reports'"><section class="mi-card mi-links"><van-cell v-for="row in reports" :key="row.id" :title="row.title" :label="row.date+' · '+row.source" is-link @click="go(row.route||'report/'+encodeURIComponent(row.id))"/><van-empty v-if="!reports.length" description="暂无本人报告资料"/></section></template>
  <patient-record-history v-else-if="primary==='report'&&['constitution','device'].includes(arg)" :route="route"/>
  <patient-preview-robot-reports v-else-if="primary==='report'&&arg==='robot'" :route="route"/>
  <patient-integrated-report v-else-if="primary==='report'&&['tongue','exam'].includes(arg)" :kind="arg"/>
  <template v-else-if="primary==='report'"><section v-if="report" class="mi-card"><h2>{{report.title}}</h2><p>{{report.date}} · {{report.source}}</p><van-cell v-for="reading in report.values||[]" :key="reading.key" :title="reading.key" :value="formatDetectionReading(reading)"/><p v-if="report.detail">{{report.detail}}</p><img v-if="report.fileUrl&&report.fileType?.startsWith('image/')" :src="report.fileUrl" :alt="report.fileName" style="max-width:100%"/><a v-if="report.fileUrl" :href="report.fileUrl" target="_blank" rel="noopener">打开原件 {{report.fileName}}</a><van-cell v-for="field in report.candidateFields||[]" :key="field.fieldRefId||field.label" :title="field.label||field.name" :label="String(field.value??'')+' '+(field.unit||'')" value="待核对"/></section><van-empty v-else description="暂无可查看的报告"/></template>
  <patient-preview-wenkang v-else-if="['my-devices','devices','detection','capture'].includes(primary)" :route="route" :reports="ctx.reportCategories" :device-return="isDevicePage?returnToOrigin:undefined"/>
  <patient-shop-purchase v-else-if="purchaseRoutes.includes(primary)" :route="route" :packages="packages"/>
  <template v-else-if="primary==='membership'"><plan-service-packages :customer-id="patient.id"/><section v-if="rights" class="mi-card"><h2>我的陪诊权益</h2><van-cell title="总次数" :value="rights.total+'次'"/><van-cell title="剩余次数" :value="rights.remaining+'次'"/><van-button block round type="primary" @click="go('accompany')">查看陪诊服务</van-button></section><van-button block round plain type="primary" @click="go('appointments')">查看已有预约</van-button></template>
  <template v-else-if="primary==='aftersales'"><section class="mi-card"><h2>售后帮助</h2><p>如需了解已有订单或申请售后，请联系原购买平台或健康管家。</p><van-button block round type="primary" @click="go('help')">联系健康管家</van-button><van-button block round plain @click="go('shop-orders')">查看已有订单</van-button></section></template>
  <template v-else-if="primary==='help'||primary==='team'"><section class="mi-card"><h2>{{primary==='team'?'您的服务团队':'有事，找健康管家'}}</h2><p>{{patient.manager||'健康管理师'}} · 健康管理师</p></section><patient-preview-service-team v-if="primary==='team'" :patient="patient"/><section v-else class="mi-card"><h2>联系需求</h2><van-field v-model="ctx.ui.contactDemand" type="textarea" label="想沟通的内容" label-align="top" rows="2"/><van-button block round type="primary" @click="submitContact">提交联系需求</van-button><van-cell v-if="ctx.ui.contactRequest" title="处理状态" :value="ctx.ui.contactRequest.status"/></section><van-button block round type="primary" @click="ctx.openHumanChat">联系真人健康管家</van-button><van-button block round plain @click="go('chat')">先和AI健康管家聊聊</van-button></template>
  <patient-accompany-home v-else-if="primary==='accompany'"/><patient-hospital-entry v-else-if="primary==='hospital-entry'"/>
  <template v-else-if="primary==='accompany-rights'"><section class="mi-card"><van-cell title="总次数" :value="(rights?.total||0)+'次'"/><van-cell title="剩余次数" :value="(rights?.remaining||0)+'次'"/></section><section v-for="item in rights?.grants||[]" :key="item.id" class="mi-card"><h2>{{item.name}}</h2><van-cell title="获取时间" :value="item.date"/><van-cell title="次数" :value="item.count+'次'"/></section><van-button block round plain type="primary" @click="go('membership')">查看所有权益</van-button></template>
  <template v-else-if="primary==='accompany-history'"><section v-for="item in rights?.records||[]" :key="item.id" class="mi-card"><h2>{{rights.name}}</h2><van-cell v-for="row in [['服务日期',item.date],['服务时段',item.start+' 至 '+item.end],['陪诊人员',item.owner],['服务地点',item.location],['使用次数',item.quantity+'次'],['完成状态',item.status],['服务内容',item.content]]" :key="row[0]" :title="row[0]" :label="row[1]"/></section><van-empty v-if="!rights?.records.length" description="暂无本人陪诊记录"/></template>
  <patient-accompany-booking v-else-if="['booking','booking-review'].includes(primary)" :route="route"/>
  <patient-preview-progress-share v-else-if="shareRoutes.includes(primary)" :route="route"/>
  <patient-preview-care v-else-if="['learning-list','learning-content','learn','lesson'].includes(primary)" :route="route"/>
  <patient-service-experience v-else-if="experienceRoutes.includes(primary)&&(['appointments','appointment-detail','appointment-book'].includes(primary)||ownSample||loggedIn&&patient.demoFiling&&['health-reports','stage-reports'].includes(primary))" :route="route" family-cards/>
  <van-empty v-else description="暂无本人记录"/>
 </main></van-popup>`,
};
