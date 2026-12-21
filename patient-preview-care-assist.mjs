import {healthFieldAttributes} from './health-field-contract.mjs';
// In-memory presentation only. No task rescheduling, service submission or staff notification.
export const PatientPreviewRecordConfirm={
 name:'PatientPreviewRecordConfirm',
 props:{show:Boolean,rows:{type:Array,default:()=>[]},date:{type:String,default:''}},
 emits:['update:show','confirm'],
 setup(){return {fieldAttributes:healthFieldAttributes};},
 template:`<van-popup :show="show" @update:show="$emit('update:show',$event)" position="bottom" round closeable class="pp-senior-sheet" safe-area-inset-bottom aria-label="核对本次记录">
  <h2>请核对一下</h2><p class="pp-muted">{{date}}</p>
  <dl class="pp-senior-record"><div v-for="row in rows" :key="row.id" v-bind="fieldAttributes(row,'actual','taskSnapshot.rows.value')" :data-archive-field="row.fieldRefId||null" :data-indicator-id="row.indicatorId||null"><dt>{{row.label}}</dt><dd>{{row.value===''?'未填写':row.value}} <small v-if="row.value!==''">{{row.unit}}</small></dd></div></dl>
  <div class="pp-senior-sheet-actions"><van-button block type="primary" @click="$emit('confirm')" data-ui-action="$emit('confirm')" data-ui-component="patient-preview-care-assist">对的，记下来<van-icon name="success"/></van-button><van-button block plain @click="$emit('update:show',false)" data-ui-action="$emit('update:show',false)" data-ui-component="patient-preview-care-assist">改一下</van-button></div>
 </van-popup>`
};

export const PatientPreviewSupportSheet={
 name:'PatientPreviewSupportSheet',
 props:{show:Boolean,mode:{type:String,default:'difficulty'},subject:{type:String,default:'个人方案'},manager:{type:String,default:''}},
 emits:['update:show','later','contact'],
 setup(props,{emit}){
  const {ref,watch}=window.Vue;
  const choice=ref(''),ready=ref(false);
  watch(()=>props.show,()=>{choice.value='';ready.value=false;});
  const options=['没看懂怎么做','时间不方便','需要家人帮忙'];
  const markLater=()=>{emit('later');ready.value=true;};
  return{choice,ready,options,markLater};
 },
 template:`<van-popup :show="show" @update:show="$emit('update:show',$event)" position="bottom" round closeable class="pp-senior-sheet" safe-area-inset-bottom aria-label="安排帮助">
  <h2>{{mode==='later'?'这件事，稍后再做':ready?'沟通内容准备好了':mode==='help'?'需要哪种帮助？':'这项有困难'}}</h2>
  <p class="pp-muted pp-senior-subject">{{subject}}</p>
  <template v-if="mode==='later'">
   <div v-if="ready" class="pp-senior-receipt" role="status"><van-icon name="passed"/><strong>已标记为稍后处理</strong><p>仍在今日提醒里，方便时再来做。</p></div>
   <p v-else>先放一放，不会记为已完成，也不会更改原安排。</p>
   <div class="pp-senior-sheet-actions"><van-button block type="primary" @click="ready?$emit('update:show',false):markLater()" data-ui-action="ready?$emit('update:show',false):markLater()" data-ui-component="patient-preview-care-assist">{{ready?'知道了':'稍后再做'}}</van-button><van-button v-if="!ready" block plain @click="$emit('update:show',false)" data-ui-action="$emit('update:show',false)" data-ui-component="patient-preview-care-assist">现在继续做</van-button></div>
  </template>
  <template v-else-if="!ready">
   <van-radio-group v-model="choice" class="pp-senior-options"><van-cell-group><van-cell v-for="option in options" :key="option" :title="option" clickable @click="choice=option"><template #right-icon><van-radio :name="option"/></template></van-cell></van-cell-group></van-radio-group>
   <div class="pp-senior-sheet-actions"><van-button block type="primary" :disabled="!choice" @click="ready=true" data-ui-action="ready=true" data-ui-component="patient-preview-care-assist">下一步</van-button></div>
  </template>
  <template v-else>
   <div class="pp-senior-receipt"><van-icon name="chat-o"/><strong>{{choice}}</strong><p>下一步：与健康管理师 {{manager}} 沟通。</p></div>
   <p class="pp-muted">请在企业微信里发送您的困难，由健管师和您一起商量。</p>
   <div class="pp-senior-sheet-actions"><van-button block type="primary" @click="$emit('contact',{subject,choice,manager})" data-ui-action="$emit('contact',{subject,choice,manager})" data-ui-component="patient-preview-care-assist">联系健康管理师</van-button><van-button block plain @click="ready=false" data-ui-action="ready=false" data-ui-component="patient-preview-care-assist">重新选一选</van-button></div>
  </template>
 </van-popup>`
};

export const PATIENT_SENIOR_INTERACTION_FIELDS=[
 {route:'chat',key:'quickPhrase',path:'askAi(text)',kind:'ui_action',note:'三条固定快捷话术；复用全屏AI对话，不运行真实智能体'},
 {route:'checkin-detail',key:'recordConfirmation',path:'PatientPreviewCare.confirmVisible / confirmationRows',kind:'readonly_projection',note:'大字核对只投影现有字段ID、值、单位与本次记录时间；确认后沿用原Mock完成操作'},
 {route:'checkin-questionnaire',key:'recordConfirmation',path:'PatientPreviewCare.confirmVisible / confirmationRows',kind:'readonly_projection',note:'复用现有问卷fieldRefId和recordValues；不新建健康字段'},
 {route:'plan',key:'difficultyDraft',path:'PatientPreviewCare.supportVisible / supportMode / supportSubject',kind:'ui_only',note:'三条固定非医疗沟通选项；仅准备沟通内容，经原有帮助入口联系，不提交或通知真人'},
 {route:'checkin-detail',key:'laterTaskIds',path:'ui.seniorAssist.laterTaskIds',kind:'ui_only',note:'本次浏览器会话内稍后处理标签，不改变任务时间、频次、待完成状态或完成数'},
 {route:'checkin-detail',key:'helpDraft',path:'PatientPreviewSupportSheet.choice / ready',kind:'ui_only',note:'只展示沟通准备状态与现有plan.author，非提交成功、非已通知'},
 {route:'education',key:'dailyRewardFeedback',path:'ui.dailyClaimed',kind:'readonly_projection',note:'复用原每日领取状态，标签与一次性动画；积分数量及领取条件不变'}
];
