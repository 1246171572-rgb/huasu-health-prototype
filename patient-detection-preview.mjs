import {DETECTION_PREVIEW_KEY,DETECTION_REPORT_FIELDS,loadDetectionPreviews,createDetectionPreview,reportDate} from './patient-detection-preview-model.mjs?v=20261027-report2';
export {DETECTION_PREVIEW_KEY};
export function createDetectionReportView(Vue){
 const {inject,ref,computed,onMounted,onUnmounted}=Vue;
 return {props:{route:String},setup(props){
  const ctx=inject('patientContext'),revision=ref(0),opened=ref([]);
  const refresh=()=>{revision.value++;};
  const reports=computed(()=>{revision.value;return loadDetectionPreviews(localStorage,ctx.patient.value?.id);});
  const report=computed(()=>reports.value.find(r=>r.id===decodeURIComponent(props.route.split('/')[1]||'')));
  const features=computed(()=>DETECTION_REPORT_FIELDS.filter(f=>f.kind==='tongue'));
  const scores=computed(()=>DETECTION_REPORT_FIELDS.filter(f=>f.kind==='constitution'&&f.type==='nullable_number'));
  onMounted(()=>{window.addEventListener('patient-report-preview-change',refresh);window.addEventListener('storage',refresh);});
  onUnmounted(()=>{window.removeEventListener('patient-report-preview-change',refresh);window.removeEventListener('storage',refresh);});
  return {ctx,report,features,scores,opened,reportDate};
 },template:`<div class="pv-detection-report" v-if="report">
  <section class="pv-page-intro"><span class="pv-feature-icon"><van-icon :name="report.kind==='tongue'?'photograph':'user-o'"/></span><h1>{{report.name}}</h1><p>{{reportDate(report)}}</p></section>
  <div class="pv-report-demo-note" role="note"><van-tag plain type="warning">报告示例</van-tag><p>固定示例，仅供查看样式，不代表您的检测结果。</p></div>
  <template v-if="report.kind==='tongue'">
   <section class="pv-card"><h2>舌象特征</h2><div class="pv-detection-feature-grid"><div v-for="field in features" :key="field.key" :data-detection-field="field.key"><span>{{field.label}}</span><strong>{{report.fields[field.key]??'无法判断'}}</strong></div></div></section>
   <section class="pv-card"><h2>本次舌象</h2><img v-if="report.photo" :src="report.photo" class="pv-report-image" alt="本次选择的照片，未进行识别"/><div class="pv-photo-placeholder" v-else><van-icon name="photo-o"/><p>实际检测时在这里显示本次照片</p></div><p class="pv-muted">下方为固定特征示例，未分析照片。</p></section>
   <p class="pv-upload-note">记录舌象外观特征，不据此判断疾病或脏腑问题。</p>
  </template>
  <template v-else>
   <section class="pv-card pv-constitution-result"><span class="pv-muted">主要体质 · 示例</span><h2>{{report.fields.primaryType}}</h2><van-cell title="兼有体质" :value="report.fields.secondaryTypes?.join('、') || '本例未列出'"/><p>先了解自己的生活习惯，再和健康管家沟通适合的日常安排。</p></section>
   <van-collapse v-model="opened"><van-collapse-item name="scores" title="九类体质评分明细" label="展开查看各项结果"><p class="pv-muted">评分服务尚未接入，分值暂留空。</p><van-cell v-for="field in scores" :key="field.key" :title="field.label" :value="report.fields[field.key]===null||report.fields[field.key]===undefined?'暂无分值':String(report.fields[field.key])" :data-detection-field="field.key"/></van-collapse-item></van-collapse>
  </template>
  <div class="pv-actions"><van-button block type="primary" @click="ctx.go('reports')">查看我的报告</van-button><van-button block plain type="primary" @click="ctx.go(report.kind==='tongue'?'tongue':'constitution')">再次检测</van-button></div>
 </div><van-empty v-else description="未找到本人的检测报告"><van-button type="primary" @click="ctx.go('reports')">查看我的报告</van-button></van-empty>`};
}
export function startDetectionPreview(ctx,kind,photo=''){
 if(!ctx.requireLogin())return;
 try{const report=createDetectionPreview(localStorage,ctx.patient.value.id,kind,{photo});window.dispatchEvent(new Event('patient-report-preview-change'));ctx.go('detection-report/'+encodeURIComponent(report.id));}catch(error){ctx.toast(error.message);}
}
