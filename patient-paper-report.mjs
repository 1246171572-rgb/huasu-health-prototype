import {load} from './store.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {isPatientAssessmentVisible} from './mobile-assessment-report.mjs';
import {browserIntakeChat} from './intake-browser-client.mjs';
import {createPaperAssessment,comparisonRequest} from './patient-paper-report-data.mjs';
import {renderPaperReport} from './patient-paper-report-image.mjs';
import {showcasePaperReport,showcasePaperComparison,showcaseHealthReportHistory} from './patient-paper-report-showcase.mjs';
import {DEMO_PLAN_REVIEW_CHANGE,readDemoPlanReview} from './plan-review-demo.mjs';

export function readPatientPaperReports(owner){
 if(!owner)return [];
   const preview=readClientAssessmentReports(owner,{readReview:false,includeSelf:true})
    .filter(group=>group.kind==='initial').flatMap(group=>group.reports).filter(isPatientAssessmentVisible);
   const originals=[owner.clientSelfAssessment,...(owner.clientSelfAssessmentHistory||[])].filter(Boolean);
   const all=[...originals,...preview.filter(row=>!originals.some(source=>source.id===row.id))];
   const editions=all.filter(row=>(!row.patientId||row.patientId===owner.id)&&isPatientAssessmentVisible(row))
    .map(row=>{
     const report={...createPaperAssessment(owner,row),type:row.assessmentType==='self'?'客户自评':row.type||'综合评估'};
     return owner.id==='mobile-diabetes-preview'?showcasePaperReport(report):report;
    })
    .sort((a,b)=>String(b.generatedAt||b.date||'').replace(' ','T').localeCompare(String(a.generatedAt||a.date||'').replace(' ','T'))||b.version-a.version);
   if(owner.id==='mobile-diabetes-preview'&&editions.length){
    return [...editions,...showcaseHealthReportHistory(editions[0]).filter(row=>!editions.some(item=>item.id===row.id))]
     .sort((a,b)=>String(b.generatedAt||b.date).localeCompare(String(a.generatedAt||a.date)));
   }
   return editions;
}

export const PatientPaperReport={
 name:'PatientPaperReport',props:{reportId:String,startCompare:Boolean,reportList:Boolean,detailOnly:Boolean,allowGenerate:Boolean,autoGenerate:Boolean,standalone:Boolean},emits:['open','saved'],
 setup(props,{emit}){
  const {inject,computed,unref,ref,watch,onMounted,onBeforeUnmount}=window.Vue,ctx=inject('previewContext');
  const revision=ref(0),reviewRevision=ref(0),mode=ref(props.startCompare?'comparison':'current'),busy=ref(''),selectedId=ref('');
  const error=ref(''),comparison=ref(null);
  const patient=computed(()=>{
   revision.value;
   const current=unref(ctx?.patient);
   if(!current?.id||!unref(ctx.loggedIn))return null;
   return load().patients.find(row=>row.id===current.id)||current;
  });
  const reports=computed(()=>{
   return readPatientPaperReports(patient.value);
  });
  watch(reports,rows=>{
   if(!rows.some(row=>row.id===selectedId.value))selectedId.value=rows.find(row=>row.id===decodeURIComponent(props.reportId||''))?.id||rows[0]?.id||'';
  },{immediate:true});
  const selected=computed(()=>reports.value.find(row=>row.id===selectedId.value));
  const comparisonPair=computed(()=>{
   const type=selected.value?.type;
   if(!type||/期末|周报|月报/.test(type))return [];
   const matching=reports.value.filter(row=>row.type===type);
   const index=matching.findIndex(row=>row.id===selected.value.id);
   return index>=0&&matching[index+1]?[matching[index+1],matching[index]]:[];
  });
  const openReport=(row,compare=false)=>emit('open',row.id,compare);
  const canCompare=computed(()=>comparisonPair.value.length===2);
  const canGenerate=computed(()=>Boolean(patient.value?.browserIntake?.baseline?.submitted));
  const reviewLocked=computed(()=>{reviewRevision.value;return readDemoPlanReview(patient.value?.id).locked;});
  const comparisonKey=computed(()=>patient.value?'patient-paper-comparisons-v1:'+patient.value.id:'');
  const image=computed(()=>{
   if(mode.value==='current')return selected.value&&renderPaperReport(selected.value);
   if(!canCompare.value)return null;
   const [first,second]=comparisonPair.value;
   const summary=patient.value?.id==='mobile-diabetes-preview'?showcasePaperComparison(first,second):
    comparison.value?.a===first.id&&comparison.value?.b===second.id?comparison.value.text:'';
   return renderPaperReport(second,first,summary);
  });
  watch(()=>props.startCompare,value=>{mode.value=value?'comparison':'current';});
  watch(()=>props.reportId,id=>{
   const report=reports.value.find(row=>row.id===decodeURIComponent(id||''));
   if(report)selectedId.value=report.id;
  });
  const generate=async()=>{
   if(!props.allowGenerate||busy.value||!canGenerate.value||readDemoPlanReview(patient.value?.id).locked)return;
   busy.value='report';error.value='';
   try{
    const receipt=await ctx.dialogueAdapter.generateAnalysis({followUpOnReturn:!props.standalone});
    revision.value++;selectedId.value=reports.value[0]?.id||'';
    mode.value='current';
    emit('saved',receipt);
   }catch(e){error.value=e.message;}
   finally{busy.value='';}
  };
  watch([mode,comparisonKey,comparisonPair],async ([view,key,[first,second]],_previous,onCleanup)=>{
   if(view!=='comparison'||!first||!second||patient.value?.id==='mobile-diabetes-preview')return;
   const owner=patient.value.id;
   let active=true;
   onCleanup(()=>{active=false;});
   try{
    const history=JSON.parse(localStorage.getItem(key)||'[]');
    const cached=history.find(row=>row.a===first.id&&row.b===second.id);
    if(cached){comparison.value=cached;return;}
    const result=await browserIntakeChat({query:comparisonRequest(),scene:'mine',
     sceneContext:{customer_ref:owner,report_comparison:{a:first,b:second}}});
    if(!active||!result.answer)return;
    const row={a:first.id,b:second.id,text:result.answer,date:new Date().toISOString()};
    localStorage.setItem(key,JSON.stringify([row,...history]));
    comparison.value=row;
   }catch{}
  },{immediate:true});
  const zoom=()=>{if(image.value)window.vant.showImagePreview({images:[image.value],closeable:true,maxZoom:5});};
  const fileName=computed(()=>(mode.value==='current'?'健康管理评分报告':'健康管理评分对比报告')+'-'+(patient.value?.name||'')+'.png');
  const download=()=>{const link=document.createElement('a');link.download=fileName.value;link.href=image.value;link.click();};
  const share=async()=>{
   const blob=await (await fetch(image.value)).blob(),file=new File([blob],fileName.value,{type:'image/png'});
   if(navigator.canShare?.({files:[file]})){
    try{await navigator.share({title:fileName.value,files:[file]});}catch(e){if(e.name!=='AbortError')window.vant.showToast('当前无法分享报告');}
   }else download();
  };
  const refresh=()=>revision.value++;
  const refreshReview=()=>reviewRevision.value++;
  const reviewEvents=[DEMO_PLAN_REVIEW_CHANGE,'storage'];
  onMounted(()=>{
   window.addEventListener('demo-change',refresh);
   reviewEvents.forEach(event=>window.addEventListener(event,refreshReview));
   if(props.autoGenerate)void generate();
  });
  onBeforeUnmount(()=>{window.removeEventListener('demo-change',refresh);reviewEvents.forEach(event=>window.removeEventListener(event,refreshReview));});
  return {reports,openReport,mode,busy,selected,canCompare,canGenerate,reviewLocked,image,generate,zoom,share,download,error};
 },
 template:`<section class="paper-report-view" aria-label="健康管理评分报告">
  <template v-if="reportList">
   <article v-for="row in reports" :key="row.id" class="pp-card report-ledger-card" :data-report-id="row.id">
    <van-cell class="report-ledger-heading" title="健康评估报告" :label="row.date" @click="openReport(row)">
     <template #value><strong v-if="row.score!=null" class="report-ledger-score">{{row.score}}<small>分</small></strong></template>
    </van-cell>
    <div class="report-ledger-actions">
     <van-button round type="primary" @click="openReport(row)">查看报告</van-button>
     <van-button round plain type="primary" @click="openReport(row,true)">对比报告</van-button>
    </div>
   </article>
   <van-empty v-if="!reports.length" description="暂无评估报告"/>
  </template>
  <section v-if="allowGenerate&&canGenerate&&!startCompare&&(reportList||!detailOnly)" class="paper-report-controls">
   <van-loading v-if="autoGenerate&&busy==='report'">正在生成评估报告</van-loading>
   <van-button v-else-if="!autoGenerate||error" block round type="primary" :loading="busy==='report'" :disabled="Boolean(busy)||reviewLocked" @click="generate">{{autoGenerate?'重试':selected?'重新生成综合评估':'生成综合评估'}}</van-button>
  </section>
  <van-empty v-if="!reportList&&mode==='comparison'&&!canCompare" description="已有两份报告后即可对比"/>
  <van-empty v-else-if="!reportList&&!selected&&!busy" description="暂无评估报告"/>
  <p v-if="error" class="paper-report-error" role="status">{{error}}</p>
  <figure v-if="!reportList&&image" class="paper-report-sheet">
   <button class="paper-report-image-button" aria-label="放大查看报告" @click="zoom"><img :src="image" :alt="mode==='current'?'健康管理评分报告':'健康管理评分对比报告'"/></button>
   <figcaption><van-button plain round @click="zoom">放大查看</van-button><van-button plain round @click="share">分享报告</van-button><van-button plain round @click="download">保存图片</van-button></figcaption>
  </figure>
 </section>`
};
