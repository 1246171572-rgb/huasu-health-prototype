import {PatientIntegratedReport} from './patient-integrated-report.mjs';
import {PatientPreviewRobotReports} from './patient-preview-robot-reports.mjs?v=20261030-robot-reports';
import {PatientRecordHistory} from './patient-record-history.mjs?v=20261107-display-fill';
import {formatDetectionReading} from './patient-detection-preview-model.mjs';

export const PatientWenkangReportRecords={
 props:{route:String},components:{PatientIntegratedReport,PatientPreviewRobotReports,PatientRecordHistory},
 setup(props){
  const {inject,computed}=window.Vue,ctx=inject('previewContext');
  const id=computed(()=>decodeURIComponent(props.route.split('/')[1]||''));
  const rows=computed(()=>ctx.ownReportRows?.()||[]);
  const selected=computed(()=>rows.value.find(row=>row.id===id.value));
  return {rows,id,selected,formatDetectionReading,go:ctx.go};
 },
 template:`<section aria-label="本人报告记录">
 <patient-preview-robot-reports v-if="id==='robot'" :route="route"/>
 <patient-integrated-report v-else-if="['tongue','exam'].includes(id)" :kind="id"/>
 <patient-record-history v-else-if="['constitution','device'].includes(id)" :route="route"/>
 <template v-else-if="!id"><h1>我的报告</h1><van-cell v-for="row in rows" :key="row.id" :title="row.title" :label="row.date" is-link @click="go(row.route||'report/'+encodeURIComponent(row.id))"/><van-empty v-if="!rows.length" description="暂无报告记录"/></template>
 <section v-else-if="selected" class="pp-card"><h1>报告详情</h1><van-cell title="报告名称" :value="selected.title"/><van-cell title="报告日期" :value="selected.date"/><van-cell v-for="reading in selected.values||[]" :key="reading.key" :title="reading.key" :value="formatDetectionReading(reading)"/><van-cell v-if="selected.fileName" title="原件" :value="selected.fileName"/><van-cell title="资料状态" :value="selected.status||'待健管师核对'"/><van-button block plain @click="go('reports')">返回报告列表</van-button></section>
 <van-empty v-else description="未找到该记录"/></section>`
};
