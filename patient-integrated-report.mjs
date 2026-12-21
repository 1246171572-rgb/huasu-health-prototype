import {load} from './store.mjs';
import {integrationReportRows,TONGUE_REPORT,reportBodyHtml,REPORT_CUSTOMER_ID} from './report-integration-data.mjs';
export const PatientIntegratedReport={
 props:{kind:String},
 setup(props){
  const {computed,inject,unref}=window.Vue,ctx=inject('previewContext');
  const report=computed(()=>{
   if(!unref(ctx.loggedIn)||unref(ctx.patient)?.id!==REPORT_CUSTOMER_ID)return null;
   return props.kind==='tongue'?TONGUE_REPORT:integrationReportRows(load().patients.filter(p=>p.id===REPORT_CUSTOMER_ID)).find(r=>r.kind==='other');
  });
  const body=computed(()=>report.value?reportBodyHtml(report.value):'');
  const previewPage=index=>window.vant.showImagePreview({images:report.value.pages,startPosition:index,closeable:true});
  return {report,body,go:ctx.go,previewPage};
 },
 template:`<section v-if="report" class="pp-card integrated-report"><h1>{{report.name}}</h1><p class="pp-muted">{{report.date}} · {{report.source}}<span v-if="report.pages"> · {{report.pages.length}} 页</span></p><template v-if="report.pages"><van-button block plain type="primary" :url="report.pdf" target="_blank">打开完整PDF</van-button><div class="integrated-report-pages"><van-image v-for="(page,index) in report.pages" :key="page" :src="page" width="100%" :alt="report.name+'第'+(index+1)+'页'" @click="previewPage(index)"/></div></template><div v-else v-html="body"></div></section><van-button block plain @click="go('reports')">返回报告列表</van-button>`
};
