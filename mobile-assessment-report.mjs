export const isPatientAssessmentVisible=report=>Boolean(report?.content&&
 (report.assessmentType==='self'?report.status==='已生成':report.status==='已审核'));

export const MobileAssessmentReport={
 name:'MobileAssessmentReport',props:{report:{type:Object,required:true}},
 setup(props){
  const fields=window.Vue.computed(()=>{
   const row=props.report;
   return [
    ['姓名',row.name],['评估编号',row.number],['评估类型',row.type],['评估日期',row.date],
    ['评估期间',row.period],['管理方向',row.direction],['报告版本',row.version],
    ['健康评分',row.score===''||row.score==null?'':row.score+' 分'],[row.assessmentType==='self'?'报告状态':'审核状态',row.status],
    ['审核人',row.reviewer],['审核时间',row.reviewedAt]
   ].filter(([,value])=>value!==undefined&&value!==null&&value!=='');
  });
  return {fields};
 },
 template:`<article :data-assessment-report-detail="report.id">
  <section class="pp-card">
   <h1>{{report.title}}</h1>
   <van-cell v-for="[label,value] in fields" :key="label" :title="label" :value="String(value)"/>
  </section>
  <section v-if="report.evidence.length" class="pp-card">
   <h2>本次评估依据</h2>
   <van-cell v-for="row in report.evidence" :key="row.id" :title="row.label" :label="row.value"/>
  </section>
  <section v-if="report.comparison.length" class="pp-card">
   <h2>记录变化</h2>
   <van-cell v-for="row in report.comparison" :key="row.id" :title="row.label" :label="row.value"/>
  </section>
  <section class="pp-card">
   <h2>评估正文</h2>
   <p style="white-space:pre-line">{{report.content}}</p>
  </section>
 </article>`
};
