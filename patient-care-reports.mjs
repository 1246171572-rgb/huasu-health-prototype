import {dailyExecutionReports,filterReportRange,reportDay} from './patient-report-list.mjs';
import {patientCarePlanFor} from './patient-care-current-plan.mjs?v=20261201-execution-rating3';
import {readExecutionEvaluation} from './plan-execution-evaluation.mjs';
import {load} from './store.mjs';
import {readExperience,clientReports,PATIENT_CASE_ID} from './service-experience-data.mjs';
import {readCompletion} from './service-completion-data.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {isPatientAssessmentVisible,MobileAssessmentReport} from './mobile-assessment-report.mjs';
import {PatientPaperReport,readPatientPaperReports} from './patient-paper-report.mjs?v=20261201-paper-report';
import {integrationReportRows} from './report-integration-data.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';

const root='assessment-reports';
const categories=[
 {id:'health',label:'健康评估报告'},
 {id:'daily',label:'健康日报'},
 {id:'cycle',label:'周报月报'},
 {id:'stage',label:'阶段性评估'},
 {id:'detection',label:'检测报告'},
];
const sortReports=rows=>rows.sort((a,b)=>String(b.date||b.end||'').localeCompare(String(a.date||a.end||'')));
export function patientReportPageTitle(route){
 const [,category,view]=String(route).split('/');
 if(view==='compare')return '对比报告';
 if(!view)return '评估报告';
 return categories.find(item=>item.id===category)?.label||'评估报告';
}

export const PatientCareReports={
 name:'PatientCareReports',components:{PatientPaperReport,MobileAssessmentReport},props:{route:String},
 setup(props){
  const {computed,inject,unref,ref,onMounted,onBeforeUnmount}=window.Vue;
  const ctx=inject('previewContext'),revision=ref(0),chosenCycle=ref(''),chosenDetection=ref('');
  const range=ref('latest');
  const rangeOptions=[{text:'最新',value:'latest'},{text:'近7天',value:'7'},{text:'近30天',value:'30'},{text:'近90天',value:'90'},{text:'近半年',value:'180'},{text:'近一年',value:'365'},{text:'全部',value:'all'}];
  const refresh=()=>revision.value++;
  const patient=computed(()=>{
   revision.value;
   const current=unref(ctx.patient);
   return unref(ctx.loggedIn)&&current?.id?(load().patients.find(row=>row.id===current.id)||current):null;
  });
  const parts=computed(()=>props.route.split('/'));
  const category=computed(()=>parts.value[1]||'');
  const view=computed(()=>parts.value[2]||'');
  const recordId=computed(()=>decodeURIComponent(parts.value[3]||''));
  const cycleReports=computed(()=>{
   revision.value;
   const owner=patient.value;if(!owner)return [];
   const state=readExperience();
   return sortReports(owner.id===MOBILE_SHOWCASE_ID?clientReports(state,PATIENT_CASE_ID).filter(row=>['weekly','monthly'].includes(row.type)):
    state.reports.filter(row=>row.patientId===owner.id&&row.status==='已确认'&&['weekly','monthly'].includes(row.type)));
  });
  const latestCycleType=computed(()=>cycleReports.value[0]?.type||'weekly');
  const cycleType=computed({get:()=>chosenCycle.value||latestCycleType.value,set:value=>{chosenCycle.value=value;}});
  const periodRows=computed(()=>cycleReports.value.filter(row=>row.type===cycleType.value));
  const stageReports=computed(()=>{
   revision.value;
   const owner=patient.value;if(!owner)return [];
   const reports=readClientAssessmentReports(owner,{readReview:false}).filter(group=>['stage','end'].includes(group.kind))
    .flatMap(group=>group.reports).filter(isPatientAssessmentVisible).map(row=>({...row,source:'assessment'}));
   const delivered=readCompletion().stageReports.filter(row=>
    (row.patientId===owner.id||owner.id===MOBILE_SHOWCASE_ID&&row.caseId===PATIENT_CASE_ID)&&
    row.status==='已确认'&&row.delivery==='已交付')
    .map(row=>({...row,date:row.deliveredAt||row.confirmedAt||row.end,source:'period'}));
   return sortReports([...reports,...delivered]);
  });
  const detectionReports=computed(()=>{
   revision.value;
   if(!patient.value)return [];
   return sortReports(integrationReportRows([patient.value]).filter(row=>['robot','tongue','constitution'].includes(row.kind)));
  });
  const detectionKind=row=>row.kind==='robot'?'robot':'constitution';
  const detectionType=computed({
   get:()=>chosenDetection.value||(detectionReports.value[0]?detectionKind(detectionReports.value[0]):'constitution'),
   set:value=>{chosenDetection.value=value;},
  });
  const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
  const healthReports=computed(()=>{revision.value;return readPatientPaperReports(patient.value);});
  const dailyReports=computed(()=>{
   revision.value;const owner=patient.value;if(!owner)return [];
   return dailyExecutionReports(patientCarePlanFor(owner.id,owner),readExecutionEvaluation(owner.id).days||{},today());
  });
  const allReports=computed(()=>{
   const health=healthReports.value.map((row,index,rows)=>({...row,category:'health',name:'健康评估报告',date:row.generatedAt||row.date,
    comparable:!(/期末|周报|月报/.test(row.type||''))&&rows.slice(index+1).some(previous=>previous.type===row.type)}));
   const cycles=cycleReports.value.map(row=>({...row,category:'cycle',name:row.type==='weekly'?'健康周报':'健康月报',date:row.date||row.end}));
   const stages=stageReports.value.map(row=>({...row,category:'stage',name:row.title||row.name||'阶段性评估报告'}));
   const detections=detectionReports.value.map(row=>({...row,category:'detection',name:row.kind==='tongue'?'舌象资料报告':detectionKind(row)==='robot'?'机器人检测报告':'体质检测报告',score:null}));
   return sortReports([...health,...dailyReports.value,...stages,...cycles,...detections]);
  });
  const filteredReports=computed(()=>filterReportRange(allReports.value,range.value,today()));
  const openUnified=(row,comparison=false)=>go(root+'/'+row.category+'/'+(comparison?'compare':'view')+'/'+encodeURIComponent(row.id));
  const selected=computed(()=>{
   const rows=category.value==='daily'?dailyReports.value:category.value==='cycle'?cycleReports.value:category.value==='stage'?stageReports.value:detectionReports.value;
   return rows.find(row=>row.id===recordId.value);
  });
  const detail=computed(()=>view.value==='view'&&category.value!=='health');
  const healthDetail=computed(()=>['view','compare'].includes(view.value)&&category.value==='health');
  const legacyHealth=computed(()=>category.value&&category.value!=='latest'&&!categories.some(item=>item.id===category.value));
  const go=ctx.go;
  const openHealth=(id,comparison=false)=>go(root+'/health/'+(comparison?'compare':'view')+'/'+encodeURIComponent(id));
  const openRecord=row=>go(root+'/'+category.value+'/view/'+encodeURIComponent(row.id));
  const reportName=row=>category.value==='daily'?'健康日报':category.value==='cycle'?(row.type==='weekly'?'健康周报':'健康月报'):
   category.value==='detection'?(detectionKind(row)==='robot'?'机器人检测报告':'体质检测报告'):(row.title||row.name);
  const reportDate=row=>category.value==='daily'?row.date:row.start&&row.end?[row.start,row.end].join(' — '):row.date;
  const previewImage=(images,index=0)=>window.vant.showImagePreview({images,startPosition:index,closeable:true});
  const events=['demo-change','storage','focus','patient-report-preview-change'];
  onMounted(()=>events.forEach(event=>window.addEventListener(event,refresh)));
  onBeforeUnmount(()=>events.forEach(event=>window.removeEventListener(event,refresh)));
  return {range,rangeOptions,filteredReports,openUnified,reportDay,detectionType,detectionKind,cycleReports,root,categories,parts,category,view,recordId,cycleType,periodRows,stageReports,detectionReports,selected,
   detail,healthDetail,legacyHealth,go,openHealth,openRecord,reportName,reportDate,previewImage};
 },
 template:`<section class="patient-report-hub" aria-label="评估报告">
  <template v-if="!view&&!legacyHealth">
   <div class="report-unified-filter"><label for="patient-report-range">时间范围</label><select id="patient-report-range" v-model="range"><option v-for="item in rangeOptions" :key="item.value" :value="item.value">{{item.text}}</option></select></div>
   <div class="report-unified-list">
    <article v-for="row in filteredReports" :key="row.category+':'+row.id" class="report-unified-card">
     <div class="report-unified-copy"><strong :title="row.name">{{row.name}}</strong><small>{{reportDay(row.date||row.end)}}<template v-if="row.category==='daily'"> · {{row.evaluation}}</template></small></div>
     <strong v-if="['health','stage'].includes(row.category)&&row.score!=null&&row.score!==''" class="report-unified-score">{{row.score}}<small>分</small></strong>
     <div class="report-unified-actions"><van-button v-if="row.comparable" plain type="primary" @click="openUnified(row,true)">对比</van-button><van-button plain type="primary" @click="openUnified(row)">查看</van-button></div>
    </article>
   </div>
   <van-empty v-if="!filteredReports.length" description="暂无报告"/>
  </template>
  <patient-paper-report v-else-if="healthDetail" :key="route" :report-id="recordId" :start-compare="view==='compare'" detail-only/>
  <patient-paper-report v-else-if="legacyHealth" :report-id="category==='latest'?undefined:category"/>
  <patient-paper-report v-else-if="category==='health'" report-list @open="openHealth"/>
  <template v-else-if="detail">
   <template v-if="selected">
    <mobile-assessment-report v-if="selected.source==='assessment'" :report="selected"/>
    <template v-else-if="category==='detection'">
     <article class="pp-card"><h1>{{reportName(selected)}}</h1><p class="pp-muted">{{selected.date}}</p></article>
     <div v-if="selected.pages?.length" class="report-original-pages">
      <button v-for="(page,index) in selected.pages" :key="page" class="paper-report-image-button" :aria-label="'放大报告第'+(index+1)+'页'" @click="previewImage(selected.pages,index)"><img :src="page" :loading="index?'lazy':'eager'" :alt="'报告第'+(index+1)+'页'"/></button>
     </div>
     <section v-else-if="selected.content" class="pp-card"><p class="report-body-text">{{selected.content}}</p></section>
     <van-empty v-else description="暂无可预览的报告原件"/>
    </template>
    <template v-else>
     <article class="pp-card report-period-detail">
      <h1>{{reportName(selected)}}</h1><p class="pp-muted">{{reportDate(selected)}}</p>
      <section v-if="selected.summary"><h2>{{category==='daily'?'执行评价':'本期回顾'}}</h2><p>{{selected.summary}}</p></section>
      <section v-if="selected.participation?.length"><h2>本期执行</h2>
       <div v-for="item in selected.participation" :key="item.label" class="report-participation">
        <van-cell :title="item.label" :value="item.completed+' / '+item.total+' 次'"/>
        <van-progress :percentage="item.total?Math.round(item.completed/item.total*100):0" :show-pivot="false"/>
       </div>
      </section>
      <section v-if="selected.indicators?.length"><h2>已有指标记录</h2>
       <van-cell v-for="item in selected.indicators" :key="item.id||item.label" :title="item.label" :value="item.records?.length?item.records.at(-1)[1]+' '+item.unit:''" :label="item.records?.at(-1)?.[0]"/>
      </section>
      <section v-if="selected.comment"><h2>管家点评</h2><p>{{selected.comment}}</p></section>
      <section v-if="selected.nextActions?.length"><h2>下一步安排</h2><p v-for="item in selected.nextActions" :key="item">{{item}}</p></section>
      <p v-if="selected.confirmedAt" class="pp-muted">{{selected.confirmedBy}} · {{selected.confirmedAt}}</p>
     </article>
     <div v-if="selected.pdf" class="report-original-pages"><iframe :src="selected.pdf" title="报告原件" class="report-original-pdf"/></div>
    </template>
   </template>
   <van-empty v-else description="暂未找到这份报告"/>
  </template>

 </section>`,
};
