// Read-only prototype records. Each row opens the approved, visibly synthetic 28-year-old sample.
const sampleBase='assets/patient-preview/robot-report-sample/';
export const ROBOT_REPORT_SAMPLE={
 pdf:sampleBase+'sample-28.pdf',
 pages:Array.from({length:8},(_,index)=>sampleBase+'page-'+String(index+1).padStart(2,'0')+'.png'),
};
const attachment={fileName:'个人健康参数报告_28岁_模拟样本.pdf',url:ROBOT_REPORT_SAMPLE.pdf};
export const ROBOT_REPORT_CUSTOMER_ID='mobile-diabetes-preview';
export const ROBOT_REPORT_RECORDS=[
 {id:'robot-20261030-01',name:'门店检测报告',date:'2026-10-30 10:20',source:'A门店',attachments:[attachment]},
 {id:'robot-20261016-01',name:'门店检测报告',date:'2026-10-16 09:35',source:'A门店',attachments:[attachment]},
 {id:'robot-20260930-01',name:'门店检测报告',date:'2026-09-30 14:10',source:'A门店',attachments:[attachment]},
];
export const PatientPreviewRobotReports={
 name:'PatientPreviewRobotReports',props:{route:String},
 setup(props){
  const {computed,inject,unref}=window.Vue,ctx=inject('previewContext');
  const records=computed(()=>unref(ctx.loggedIn)&&unref(ctx.patient)?.id===ROBOT_REPORT_CUSTOMER_ID?ROBOT_REPORT_RECORDS:[]);
  const recordId=computed(()=>decodeURIComponent(props.route.split('/')[2]||''));
  const current=computed(()=>records.value.find(row=>row.id===recordId.value));
  const openPage=index=>window.vant.showImagePreview({images:ROBOT_REPORT_SAMPLE.pages,startPosition:index,closeable:true});
  return {records,sample:ROBOT_REPORT_SAMPLE,recordId,current,go:ctx.go,openPage};
 },
 template:`<section class="pp-robot-reports">
  <template v-if="!recordId">
   <div class="pp-heading"><h1>检测记录</h1><span class="pp-muted">{{records.length}}次</span></div>
   <van-cell-group inset class="pp-robot-report-list"><van-cell v-for="item in records" :key="item.id" :title="item.date" :label="item.name+' · '+item.source" icon="description-o" is-link @click="go('report/robot/'+item.id)"/></van-cell-group>
  </template>
  <template v-else-if="current">
   <div class="pp-robot-report-meta"><h1>{{current.name}}</h1><p class="pp-muted">{{current.date}} · {{current.source}}</p></div>
   <div class="pp-robot-report-actions"><van-button plain size="small" @click="go('report/robot')">返回检测记录</van-button><van-button plain type="primary" size="small" tag="a" :href="current.attachments[0].url" :download="current.attachments[0].fileName" icon="down">下载报告</van-button></div>
   <div class="pp-robot-report-pages"><button v-for="(page,index) in sample.pages" :key="page" class="pp-robot-report-page" :aria-label="'放大报告第'+(index+1)+'页'" @click="openPage(index)"><img :src="page" width="910" height="1287" :loading="index?'lazy':'eager'" :alt="'28岁健康参数报告模拟样本，第'+(index+1)+'页'"/></button></div>
  </template>
  <van-empty v-else description="暂未找到这次报告"><van-button type="primary" @click="go('report/robot')">返回检测记录</van-button></van-empty>
 </section>`
};
