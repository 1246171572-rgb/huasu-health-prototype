// Patient-facing presentation only. Contact entry points retain their existing routes.
export const PATIENT_PREVIEW_SERVICE_TEAM_UI_MANIFEST=Object.freeze({
 id:'patient-preview.service-team',
 kind:'ui-only',
 source:'props.patient',
 readOnlyFields:['patient.manager'],
 localUiState:{familyVisible:{type:'boolean',persisted:false},reminderSelected:{type:'boolean',default:false,persisted:false},familyPreview:{type:'boolean',default:false,persisted:false}},
 routes:['chat','hospital','accompany'],
 familyPreviewFields:['fixed_daily_reminder'],
 businessFieldsAdded:[],
});

export const PatientPreviewServiceTeam={
 name:'PatientPreviewServiceTeam',
 props:{patient:{type:Object,default:()=>({})}},
 setup(props){
  const {computed,inject,ref}=window.Vue;
  const ctx=inject('previewContext',null);
  const manager=computed(()=>props.patient?.manager||'真人健康管理师');
  const go=route=>ctx?.go?.(route);
  const notice=message=>ctx?.notice?.(message);
  const wecom=()=>window.vant.showDialog({title:manager.value+' · 健康管理师',message:'服务时间：09:00—18:00\n请在您的企业微信健康服务群留言，说明希望联系的时间。',confirmButtonText:'知道了'});
  const official=()=>go('education');
  const familyVisible=ref(false),reminderSelected=ref(false),familyPreview=ref(false);
  const openFamily=()=>{reminderSelected.value=false;familyPreview.value=false;familyVisible.value=true;};
  const previewFamily=()=>{if(reminderSelected.value)familyPreview.value=true;};
  const closeFamily=()=>{familyVisible.value=false;};
  return {manager,go,wecom,official,familyVisible,reminderSelected,familyPreview,openFamily,previewFamily,closeFamily};
 },
 template:`<section class="pp-service-team-root" aria-labelledby="pp-service-team-title">
  <header class="pp-service-team-heading"><span class="pp-service-team-mark" aria-hidden="true"><van-icon name="friends-o"/></span><div><h2 id="pp-service-team-title">NV1，谁在陪着我</h2><p>日常有人提醒，需要时有人协助。</p></div></header>
  <div class="pp-service-team-roles">
   <article class="pp-service-team-role pp-service-team-role-ai"><span class="pp-service-team-role-icon" aria-hidden="true"><van-icon name="chat-o"/></span><div class="pp-service-team-role-copy"><h3>AI健康管家</h3><p>日常提醒，帮你理解已有内容。</p></div><van-button data-ui-action="pi-patient-preview-service-team-001" class="pp-service-team-role-action" plain size="small" type="primary" @click="go('chat')">聊一聊</van-button></article>
   <article class="pp-service-team-role"><span class="pp-service-team-role-icon" aria-hidden="true"><van-icon name="service-o"/></span><div class="pp-service-team-role-copy"><h3>{{manager}}</h3><span class="pp-service-team-role-label">真人健康管理师</span><p>了解你的反馈，在企微继续沟通。</p></div><van-button data-ui-action="pi-patient-preview-service-team-002" class="pp-service-team-role-action" plain size="small" type="primary" @click="wecom">怎么联系</van-button></article>
   <article class="pp-service-team-role"><span class="pp-service-team-role-icon" aria-hidden="true"><van-icon name="smile-o"/></span><div class="pp-service-team-role-copy"><h3>营养与心理支持</h3><p>由真人专业人员按已有安排提供支持。</p></div><van-button data-ui-action="pi-patient-preview-service-team-003" class="pp-service-team-role-action" plain size="small" type="primary" @click="wecom">问问安排</van-button></article>
   <article class="pp-service-team-role"><span class="pp-service-team-role-icon" aria-hidden="true"><van-icon name="contact-o"/></span><div class="pp-service-team-role-copy"><h3>外部院方真人医生</h3><p>医学问题，前往院方自己的系统沟通。</p></div><van-button data-ui-action="pi-patient-preview-service-team-004" class="pp-service-team-role-action" plain size="small" type="primary" @click="go('hospital')">院方入口</van-button></article>
   <article class="pp-service-team-role"><span class="pp-service-team-role-icon" aria-hidden="true"><van-icon name="shop-o"/></span><div class="pp-service-team-role-copy"><h3>门店与陪诊协助</h3><p>按需要了解线下安排与非医疗陪诊支持。</p></div><van-button data-ui-action="pi-patient-preview-service-team-005" class="pp-service-team-role-action" plain size="small" type="primary" @click="go('accompany')">了解安排</van-button></article>
  </div>
  <section class="pp-service-team-family"><span class="pp-service-team-family-icon" aria-hidden="true"><van-icon name="like-o"/></span><div class="pp-service-team-family-copy"><h3>让家人陪我坚持</h3><p>选一条日常提醒，先看看分享卡。</p></div><van-button data-ui-action="pi-patient-preview-service-team-006" class="pp-service-team-family-action" type="primary" plain @click="openFamily" aria-haspopup="dialog" :aria-expanded="familyVisible">看看分享卡</van-button></section>
  <nav class="pp-service-team-channels" aria-label="已有服务联络入口"><van-button data-ui-action="pi-patient-preview-service-team-007" class="pp-service-team-channel" plain icon="chat-o" @click="wecom">企业微信</van-button><van-button data-ui-action="pi-patient-preview-service-team-008" class="pp-service-team-channel" plain icon="notes-o" @click="official">健康科普</van-button></nav>
  <van-popup data-ui-dialog-id="pd-patient-preview-service-team-001" v-model:show="familyVisible" position="bottom" round closeable teleport="body" safe-area-inset-bottom class="pp-service-team-popup" role="dialog" aria-modal="true" aria-label="日常提醒分享卡预览">
   <section class="pp-service-team-popup-panel">
    <template v-if="!familyPreview"><h2>选一条日常提醒</h2><p class="pp-service-team-popup-note">卡片不含姓名、指标与病种。</p><van-checkbox data-ui-action="pi-patient-preview-service-team-009" data-ui-field-id="pf-patient-preview-service-team-001" data-field-source="reminderSelected" class="pp-service-team-reminder-choice" v-model="reminderSelected"><strong>日常提醒</strong><span>按已有安排，记一记今天的日常。</span></van-checkbox><van-button data-ui-action="pi-patient-preview-service-team-010" class="pp-service-team-popup-action" block type="primary" :disabled="!reminderSelected" @click="previewFamily">预览这张卡</van-button></template>
    <template v-else><h2>这张卡，只分享一条提醒</h2><article class="pp-service-team-reminder-card"><van-icon class="pp-service-team-reminder-icon" name="clock-o" aria-hidden="true"/><span class="pp-service-team-reminder-kicker">日常提醒</span><h3>记一记今天的日常</h3><p>按已有安排，照顾好自己。</p></article><van-button data-ui-action="pi-patient-preview-service-team-011" class="pp-service-team-popup-action" block type="primary" @click="closeFamily">我知道了</van-button><van-button data-ui-action="pi-patient-preview-service-team-012" class="pp-service-team-popup-action" block plain @click="familyPreview=false">返回选择</van-button></template>
    <van-button data-ui-action="pi-patient-preview-service-team-013" v-if="!familyPreview" class="pp-service-team-popup-action" block plain @click="closeFamily">返回</van-button>
   </section>
  </van-popup>
 </section>`,
};
