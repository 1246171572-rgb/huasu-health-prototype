import {healthFieldAttributes} from './health-field-contract.mjs';
import {PATIENT_FULL_CASE as exampleReport} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {PatientPlanSchedules} from './patient-plan-schedules.mjs?v=20261111-module-layout';
import {readApprovedBrowserPlan} from './browser-personal-plan.mjs';
import {planVersionLabel} from './patient-preview-nurture.mjs';
import {PatientMemberPages} from './patient-member-pages.mjs';

const archivePaths={'01':'archive/profile','02':'archive/history'};

export const fullCaseTitle=(route,chapters=exampleReport.chapters)=>{
 const [,view,id]=String(route).split('/');
 if(view==='section')return chapters.find(c=>c.id===id)?.title||exampleReport.chapters.find(c=>c.id===id)?.title||'章节详情';
 return view==='execution'?'执行计划':view==='followup'?'随访计划':view==='history'?'历史记录':'方案内容';
};
export const fullCaseBack=route=>{
 const [,view,id]=String(route).split('/');
 return ['execution','followup'].includes(view)?(id?'plan/'+view:'management'):view==='history'?'plan/section/'+id:view==='section'?'plan/contents':'management';
};
export const formatCaseValue=value=>Array.isArray(value)?value.join('、'):String(value??'');
export const caseNumeric=value=>/^[-+]?\d+(?:\.\d+)?$/.test(formatCaseValue(value));
export const caseShowUnit=field=>caseNumeric(field.value)&&field.unit&&!['原记录单位','原报告单位'].includes(field.unit);
export function fullCaseHistory(chapter){
 const records=[];
 for(const group of chapter?.groups||[]){
  const dates=[...new Set(group.fields.map(f=>f.date).filter(Boolean))];
  for(const date of dates)records.push({id:group.id+'-'+date,title:group.title,date,fields:group.fields.filter(f=>f.date===date)});
  const previous=group.fields.filter(f=>f.previousValue!==undefined);
  for(const date of [...new Set(previous.map(f=>f.previousDate))])records.push({id:group.id+'-previous-'+date,title:group.title,date,
   fields:previous.filter(f=>f.previousDate===date).map(f=>({...f,date,value:f.previousValue,roles:{actual:{value:f.previousValue,unit:f.unit,date,supplements:[]}},previousValue:undefined,supplements:[]}))});
 }
 return records.sort((a,b)=>b.date.localeCompare(a.date));
}
export const FullCaseRecordRows={
 name:'FullCaseRecordRows',props:{fields:{type:Array,required:true}},
 setup(){return {fieldAttributes:healthFieldAttributes,formatValue:formatCaseValue,showUnit:caseShowUnit,dot:value=>String(value||'').replaceAll('-','.')};},
 template:`<dl class="fc-record-list"><div v-for="field in fields" :key="field.fieldRefId" class="fc-record-row" v-bind="fieldAttributes(field,'actual','PATIENT_FULL_CASE.chapters.groups.fields.roles.actual')" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId" :data-archive-form="field.formId" :data-archive-template="field.templateId" :data-archive-use="field.templateUseId" :data-field-unit="field.definitionUnit" :data-record-unit="field.unit">
  <dt>{{field.label}}<small>{{dot(field.date)}}</small></dt><dd>
   <span data-value-role="actual">{{formatValue(field.value)}}<small v-if="showUnit(field)">{{field.unit}}</small></span>
   <small v-if="field.originalValue!==undefined">原记录 {{field.originalValue}}{{field.originalUnit}}</small>
   <div v-if="field.roles.target" class="fc-existing-target" v-bind="fieldAttributes({...field,unit:field.roles.target.unit},'target','PATIENT_FULL_CASE.chapters.groups.fields.roles.target')" data-value-role="target"><small>已有目标</small><span>{{formatValue(field.roles.target.value)}}<small v-if="showUnit(field.roles.target)">{{field.roles.target.unit}}</small></span></div>
   <small v-if="field.previousValue!==undefined" v-bind="fieldAttributes(field,'previous','PATIENT_FULL_CASE.chapters.groups.fields.previousValue')" data-value-role="previous">上阶段 {{field.previousValue}} {{field.unit}}<br/>{{dot(field.previousDate)}}</small>
   <div v-if="field.occurrences.length" class="fc-occurrences"><div v-for="item in field.occurrences" :key="item.id" :data-occurrence-key="item.id"><small>{{item.label}}</small><span>{{formatValue(item.value)}}</span></div></div>
   <div v-if="field.supplements.length" class="fc-field-supplements"><div v-for="item in field.supplements" :key="item.id" v-bind="fieldAttributes({...field,supplementId:item.id,unit:item.unit},'actual','PATIENT_FULL_CASE.chapters.groups.fields.roles.actual.supplements')" :data-supplement-id="item.id" :data-supplement-type="item.type" :data-supplement-unit="item.unit" data-value-role="actual"><small>{{item.label}}</small><span>{{formatValue(item.value)}}<small v-if="!item.notApplicable && showUnit(item)">{{item.unit}}</small></span></div></div>
   <div v-if="field.roles.target?.supplements.length" class="fc-field-supplements fc-target-supplements"><div v-for="item in field.roles.target.supplements" :key="item.id" v-bind="fieldAttributes({...field,supplementId:item.id,unit:item.unit},'target','PATIENT_FULL_CASE.chapters.groups.fields.roles.target.supplements')" :data-supplement-id="item.id" :data-supplement-unit="item.unit" data-value-role="target"><small>已有目标 · {{item.label}}</small><span>{{formatValue(item.value)}}</span></div></div>
  </dd></div></dl>`
};
export const PatientFullCase={
 name:'PatientFullCase',components:{FullCaseRecordRows,PatientPlanSchedules,PatientMemberPages},props:{route:{type:String,required:true},customerId:String,navigate:Function},
 setup(props){
  const {computed,inject,ref,watch,unref,onMounted,onUnmounted}=window.Vue,ctx=inject('previewContext',null);
  const go=target=>(props.navigate||ctx?.go)?.(target);
  const query=ref(''),lastChapter=ref('04'),openGroups=ref([]),expandedRows=ref([]);
  const revision=ref(0),refresh=()=>revision.value++;
  onMounted(()=>{window.addEventListener('storage',refresh);window.addEventListener('focus',refresh);});
  onUnmounted(()=>{window.removeEventListener('storage',refresh);window.removeEventListener('focus',refresh);});
  const customerId=computed(()=>props.customerId??unref(ctx?.patient)?.id);
  const report=computed(()=>{
   revision.value;
   if(customerId.value===exampleReport.patientId)return exampleReport;
   const plan=readApprovedBrowserPlan(customerId.value);
   if(!plan)return null;
   const chapters=plan.sections.map(section=>({...section,number:Number(section.id),summary:section.summary||'',
    groups:section.groups.map(group=>({...group,previewCount:group.previewCount??6,
     fields:group.fields.map(field=>({...field,supplements:[],occurrences:[],roles:{
      target:field.target!=null&&field.target!==''?{value:field.target,unit:field.unit,supplements:[]}:null,
     }})),
    })),
   }));
   return {...plan,chapters};
  });
  const isExample=computed(()=>report.value===exampleReport);
  const parts=computed(()=>props.route.split('/')),view=computed(()=>parts.value[1]||'contents');
  const chapters=computed(()=>report.value?.chapters||[]);
  const chapter=computed(()=>chapters.value.find(c=>c.id===parts.value[2]));
  const memberData=inject('patientMemberData',null);
  const memberArchive=computed(()=>memberData?.patient&&unref(memberData.patient)?.id===customerId.value?archivePaths[chapter.value?.id]:undefined);
  const index=computed(()=>chapters.value.indexOf(chapter.value));
  const visibleChapters=computed(()=>{
   const key=query.value.trim();
   return !key?chapters.value:chapters.value.filter(c=>[c.title,c.summary,...c.groups.flatMap(g=>[g.title,...g.fields.map(f=>f.label)])].some(value=>String(value||'').includes(key)));
  });
  const openChapter=id=>{lastChapter.value=id;go('plan/section/'+id);};
  const toggleRows=id=>{expandedRows.value=expandedRows.value.includes(id)?expandedRows.value.filter(x=>x!==id):[...expandedRows.value,id];};
  const shownRows=group=>expandedRows.value.includes(group.id)?group.fields:group.fields.slice(0,group.previewCount);
  const history=computed(()=>fullCaseHistory(chapter.value));
  watch([()=>props.route,chapter],()=>{
   if(chapter.value){lastChapter.value=chapter.value.id;openGroups.value=chapter.value.groups[0]?[chapter.value.groups[0].id]:[];}
   expandedRows.value=[];
  },{immediate:true});
  return {report,isExample,query,lastChapter,view,chapters,chapter,memberArchive,index,visibleChapters,planVersionLabel,
   openGroups,expandedRows,openChapter,shownRows,showUnit:caseShowUnit,toggleRows,history,go,
   formatValue:formatCaseValue,dot:value=>String(value||'').replaceAll('-','.'),
   adjacent:step=>{const c=chapters.value[index.value+step];if(c)openChapter(c.id);}};
 },
 template:`<div class="fc-report" :data-full-case-view="view" :data-report-patient="report?.patientId" :data-plan-id="report?.id">

  <van-empty v-if="!report" description="暂无本人的确认版全案"><van-button type="primary" @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-full-case">联系健康管家</van-button></van-empty>
  <template v-else-if="view==='contents'||view==='overview'">
   <section class="pp-card fc-directory-cover"><h1>{{isExample?report.patientName+'的健康管理全案':report.title}}</h1><p>{{report.direction?report.direction+' · ':''}}{{planVersionLabel(report.version)}} · 已确认</p></section>
   <van-search v-model="query" class="fc-search" placeholder="查找全案内容" aria-label="查找全案内容" shape="round"/>
   <nav class="fc-directory" aria-label="全案11部分目录"><button v-for="c in visibleChapters" :key="c.id" :class="{'is-selected':lastChapter===c.id}" :data-full-case-chapter="c.id" :aria-label="'打开'+c.title" @click="openChapter(c.id)" data-ui-action="openChapter(c.id)" data-ui-component="patient-full-case"><van-icon name="description-o"/><span class="fc-chapter-number">{{c.id}}</span><strong>{{c.title}}</strong><van-icon name="arrow"/></button></nav>
   <van-empty v-if="!visibleChapters.length" description="没有找到相关章节"><van-button plain type="primary" @click="query=''" data-ui-action="query=''" data-ui-component="patient-full-case">查看全部章节</van-button></van-empty>
  </template>
  <patient-plan-schedules v-else-if="view==='execution'||view==='followup'" :route="route" :customer-id="report.patientId" :navigate="go"/>
  <template v-else-if="(view==='section'||view==='history')&&chapter">
   <nav class="fc-breadcrumb"><button @click="go('plan/contents')" data-ui-action="go('plan/contents')" data-ui-component="patient-full-case">全案目录</button><span>/</span><span>第{{chapter.number}}部分</span></nav>
   <template v-if="view==='section'">
    <patient-member-pages v-if="memberArchive" :path="memberArchive" read-only />
    <template v-else>
    <section v-if="chapter.summary" class="pp-card fc-arrangement"><h2>本阶段安排</h2><p>{{chapter.summary}}</p></section>
    <van-collapse v-model="openGroups" :border="false" class="fc-groups">
     <van-collapse-item v-for="group in chapter.groups" :key="group.id" :name="group.id" :title="group.title" :data-full-case-group="group.id">
      <div v-if="group.fields[0]?.date||isExample" class="fc-record-caption"><van-tag plain type="primary">{{group.direction?group.direction+' · ':''}}已有记录</van-tag><time>{{dot(group.fields[0]?.date)}}</time></div>
      <p v-if="group.frequency" class="fc-record-frequency">{{group.frequency}}</p>
      <full-case-record-rows :fields="shownRows(group)"/>
      <button v-if="group.fields.length>group.previewCount" class="fc-more-rows" @click="toggleRows(group.id)">{{expandedRows.includes(group.id)?'收起部分记录':'展开其余'+(group.fields.length-group.previewCount)+'项'}}<van-icon :name="expandedRows.includes(group.id)?'arrow-up':'arrow-down'"/></button>
     </van-collapse-item>
    </van-collapse>
    </template>
    <van-button v-if="isExample||history.length" block plain type="primary" class="fc-history-link" @click="go('plan/history/'+chapter.id)" data-ui-action="go('plan/history/'+chapter.id)" data-ui-component="patient-full-case">查看历史记录<van-icon name="arrow"/></van-button>
    <nav class="fc-chapter-controls" aria-label="章节切换"><van-button plain :disabled="index===0" @click="adjacent(-1)" data-ui-action="adjacent(-1)" data-ui-component="patient-full-case">上一部分</van-button><van-button plain :disabled="index===chapters.length-1" @click="adjacent(1)" data-ui-action="adjacent(1)" data-ui-component="patient-full-case">下一部分</van-button><van-button plain type="primary" icon="bars" @click="go('plan/contents')" data-ui-action="go('plan/contents')" data-ui-component="patient-full-case">目录</van-button></nav>
   </template>
   <template v-else>
    <section class="pp-card fc-history-cover"><h1>{{chapter.title}}</h1><p>{{report.patientName}} · {{planVersionLabel(report.version)}} · {{report.author}}已确认</p></section>
    <section v-for="record in history" :key="record.id" class="pp-card fc-history-record"><header><van-icon name="records-o"/><div><h2>{{record.title}}</h2><p>{{dot(record.date)}} · 已确认记录</p></div></header><full-case-record-rows :fields="record.fields"/></section>
    <van-button block plain type="primary" @click="go('plan/section/'+chapter.id)" data-ui-action="go('plan/section/'+chapter.id)" data-ui-component="patient-full-case">返回章节内容</van-button>
   </template>
  </template>
  <van-empty v-else description="未找到这部分内容"><van-button type="primary" @click="go('plan/contents')" data-ui-action="go('plan/contents')" data-ui-component="patient-full-case">返回全案目录</van-button></van-empty>
 </div>`,
};
