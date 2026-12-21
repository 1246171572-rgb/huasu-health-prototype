import {indicatorsForPatient,displayDate} from './patient-preview-indicators.mjs';

// Read-only presentation of the existing assessment example and existing indicator records.
// Participation belongs to 10/21–10/28; the longer indicator histories keep their own dates.
export const PATIENT_PHASE_SUMMARY_UI_MANIFEST=Object.freeze({
 id:'patient-preview.phase-summary',route:'assessment',readOnly:true,
 sourceModule:'demo/app/patient-preview-phase-summary.mjs',
 fields:[
  {key:'phase.participation',path:'existing assessment example: 2026-10-21 — 2026-10-28',kind:'fixed_mock_projection',note:'饮食记录、已有用药提醒记录；不增加或重算原2/6与4项计数'},
  {key:'phase.indicatorRecords',path:'indicatorsForPatient(patient)[].records',kind:'readonly_projection',note:'最多两项；原指标ID、名称、单位、首末值与日期；不计算差值或判定疗效'},
  {key:'phase.planVersion',path:'props.plan.version',kind:'readonly_projection',note:'复用当前个人方案版本'},
  {key:'phase.followup',path:'existing followup-plan: 每周三，由健管师沟通确认',kind:'fixed_mock_projection',note:'仅跳转已有随访计划，不创建预约、任务或通知'},
 ],
 businessFieldsAdded:[],
});

export const PatientPreviewPhaseSummary={
 name:'PatientPreviewPhaseSummary',
 props:{plan:{type:Object,default:()=>({})}},
 setup(){
  const {computed,inject,unref}=window.Vue;
  const ctx=inject('previewContext');
  const patient=computed(()=>unref(ctx.patient)||{});
  const indicators=computed(()=>indicatorsForPatient(patient.value).filter(item=>item.records.length>=2).slice(0,2));
  return {indicators,displayDate,go:ctx.go};
 },
 template:`<section class="pp-phase-summary-root" aria-label="这一轮的记录与下次回顾">
  <header class="pp-phase-summary-heading"><h2>这一轮，一起回顾</h2><span v-if="plan.version">方案 V{{plan.version}}</span></header>
  <ol class="pp-phase-summary-steps">
   <li class="pp-phase-summary-step pp-phase-summary-step--participation">
    <span class="pp-phase-summary-icon" aria-hidden="true"><van-icon name="todo-list-o"/></span>
    <div class="pp-phase-summary-content"><h3>本轮参与</h3><p class="pp-phase-summary-period">2026.10.21 — 2026.10.28</p>
     <div class="pp-phase-summary-participation"><span><van-icon name="success" aria-hidden="true"/>饮食记录</span><span><van-icon name="success" aria-hidden="true"/>已有用药提醒记录</span></div>
    </div>
   </li>
   <li class="pp-phase-summary-step pp-phase-summary-step--records">
    <span class="pp-phase-summary-icon" aria-hidden="true"><van-icon name="chart-trending-o"/></span>
    <div class="pp-phase-summary-content"><h3>长期记录变化</h3><p class="pp-phase-summary-note">各项日期不同，分开回看。</p>
     <article v-for="item in indicators" :key="item.id" class="pp-phase-summary-indicator" :data-indicator-id="item.id" :data-archive-field="item.fieldRefId||null">
      <h4>{{item.label}}</h4><div class="pp-phase-summary-values">
       <div><strong>{{item.records[0][1]}} <small>{{item.unit}}</small></strong><time>{{displayDate(item.records[0][0])}}</time></div>
       <van-icon name="arrow" class="pp-phase-summary-record-arrow" aria-hidden="true"/>
       <div><strong>{{item.records.at(-1)[1]}} <small>{{item.unit}}</small></strong><time>{{displayDate(item.records.at(-1)[0])}}</time></div>
      </div>
     </article>
     <p v-if="!indicators.length" class="pp-phase-summary-note">有连续记录后，在这里一起回看。</p>
    </div>
   </li>
   <li class="pp-phase-summary-step pp-phase-summary-step--next">
    <span class="pp-phase-summary-icon" aria-hidden="true"><van-icon name="calendar-o"/></span>
    <div class="pp-phase-summary-content"><h3>下一步回顾</h3><p class="pp-phase-summary-next-copy">每周三，由健管师沟通确认</p><van-button block plain type="primary" @click="go('followup-plan')">看看随访计划<van-icon name="arrow"/></van-button></div>
   </li>
  </ol>
 </section>`,
};
