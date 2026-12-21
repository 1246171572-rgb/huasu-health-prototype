import {healthFieldAttributes,healthFieldDefinition,healthFieldDefinitions} from './health-field-contract.mjs';
import {catalogue} from './archive-indicator-config-model.mjs';
import {VantIndicatorCard} from './patient-vant-artwork.mjs';
import {PatientPreviewIndicatorHelp} from './patient-preview-indicator-help.mjs?v=20261101-senior';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {clientArchiveForms} from './pc-indicator-fields.mjs';
import {readApprovedClientPlanTargets} from './pc-client-plan-prototype.mjs';
// Presentation-only Mock. Reuses archive indicator identities; no diagnosis or scoring engine.
export const DIABETES_INDICATORS = [
  { id:'ind_283e09f8cbc9', fieldRefId:'iref_0cae72d56f20', formId:'acf_80b7e48156fc', label:'糖化血红蛋白', shortName:'HbA1c', unit:'%', period:'看较长一段时间', note:'反映过去约2—3个月的总体血糖情况。', chart:'hba1c', records:[['2026-07-21',8.3],['2026-09-21',7.8],['2026-10-26',7.4]] },
  { id:'ind_16022e0c64b6', fieldRefId:'iref_d466f741df2f', formId:'acf_80b7e48156fc', label:'空腹血糖', unit:'mmol/L', period:'看空腹时的变化', note:'沿用空腹记录，与餐后记录分开看。', chart:'fasting', records:[['2026-09-21',8.4],['2026-09-28',8.0],['2026-10-05',7.6],['2026-10-07',7.8],['2026-10-09',7.3],['2026-10-10',7.5],['2026-10-22',7.2]] },
  { id:'ind_898f9e3ecb1a', fieldRefId:'iref_b19b286fc75f', formId:'acf_80b7e48156fc', label:'餐后2小时血糖', unit:'mmol/L', period:'看吃饭后的变化', note:'保留餐后2小时的记录情境，不混用其他时点。', chart:'postmeal', records:[['2026-09-21',11.8],['2026-09-28',10.9],['2026-10-05',10.3],['2026-10-07',10.6],['2026-10-09',9.8],['2026-10-10',10.1],['2026-10-22',9.5]] },
];
// Other directions reuse existing IDs. Missing records remain empty; no invented cross-patient values.
export const DIRECTION_INDICATORS = {
  '2型糖尿病': DIABETES_INDICATORS,
  '高血压': [
    {id:'ind_cd82de3f4a0b',label:'收缩压',unit:'mmHg'},
    {id:'ind_065532444dca',label:'舒张压',unit:'mmHg'},
  ],
  '血脂异常': [
    {id:'ind_0bb70b79a5ad',label:'低密度脂蛋白胆固醇',shortName:'LDL-C',unit:'mmol/L'},
    {id:'ind_103bbdd9d2b5',label:'甘油三酯',shortName:'TG',unit:'mmol/L'},
    {id:'ind_42ee0b2e679a',label:'高密度脂蛋白胆固醇',shortName:'HDL-C',unit:'mmol/L'},
  ],
  '高尿酸与痛风': [{id:'ind_aa25e1ccbf11',label:'血尿酸',unit:'μmol/L'}],
  '同型半胱氨酸升高': [{id:'ind_2a05aa34962b',label:'总同型半胱氨酸',shortName:'tHcy',unit:'μmol/L'}],
  '体重管理': [
    {id:'ind_38f7c7e22faf',label:'体重',unit:'kg'},
    {id:'ind_cd4bf59218d6',label:'腰围',unit:'cm'},
    {id:'ind_c16431b1087a',label:'BMI',unit:'kg/m²'},
  ],
  '睡眠管理': [
    {id:'ind_a68bb6e79f3d',label:'夜间睡眠时长',unit:'小时'},
    {id:'ind_abfdee91901b',label:'入睡耗时',unit:'分钟'},
  ],
  '疼痛管理': [{id:'ind_db18004100b6',label:'疼痛程度',unit:'原自评口径'}],
  '体质管理': [],
  '通用健康管理': [],
};

export function indicatorDisplayDefinition(item,direction='') {
  const direct=healthFieldDefinition(item);
  const directionId=catalogue.directions.find(row=>row.name===direction)?.id;
  const candidates=healthFieldDefinitions().filter(field=>field.indicatorId===item.id&&(!directionId||field.directionId===directionId));
  const order=['02','10','04','03','11'];
  candidates.sort((a,b)=>(order.indexOf(a.categoryId)<0?99:order.indexOf(a.categoryId))-(order.indexOf(b.categoryId)<0?99:order.indexOf(b.categoryId)));
  const exact=candidates.find(field=>field.unit===item.unit);
  const definition=direct||exact||candidates[0];
  if(!definition)return {...item,mappingStatus:'unresolved'};
  const compatible=definition.unit===item.unit||definition.unitOptions?.includes(item.unit);
  return {...item,fieldRefId:definition.id,formId:definition.formId,contractLabel:definition.label,type:definition.type,options:definition.options,definitionUnit:definition.unit,unit:compatible?item.unit:definition.unit,recordUnitCompatible:compatible,mappingStatus:'resolved'};
}

function demoIndicators(patient) {
  const fields=clientArchiveForms(patient).flatMap(form=>form.fields);
  const targets=patient.sourcePatientId?[]:readApprovedClientPlanTargets(patient,{planId:patient.cycle?.planId,planVersion:patient.cycle?.planVersion});
  const grouped=new Map();
  for(const row of patient.metrics||[]){
    if(!row.key||!row.date||typeof row.value!=='number')continue;
    const key=JSON.stringify([row.key,row.unit]);
    if(!grouped.has(key))grouped.set(key,{label:row.key,unit:row.unit||'',records:[]});
    grouped.get(key).records.push([row.date,row.value]);
  }
  return [...grouped.values()].map(({label,unit,records})=>{
    const matching=fields.filter(field=>field.label===label);
    const field=matching.find(field=>field.unit===unit||field.unitOptions?.includes(unit))||matching[0];
    const rows=[...new Map(records.sort(([a],[b])=>a.localeCompare(b)))];
    const [date,value]=rows.at(-1);
    const target=targets.find(item=>item.field.indicatorId===field?.indicatorId&&item.unit===unit);
    return { id:field?.indicatorId||label,fieldRefId:field?.id,formId:field?.formId,label,unit,value,date,
      definitionUnit:field?.unit,records:rows,roles:target?{target:{value:target.value,unit:target.unit}}:{} };
  });
}

export function indicatorsForPatient(patient = {}) {
  if(patient.sourcePatientId||patient.id?.startsWith('pc-demo-'))return demoIndicators(patient);
  const requested = patient.personalIndicatorIds;
  const catalog = [...new Map(Object.values(DIRECTION_INDICATORS).flat().map(x=>[x.id,x])).values()];
  const definitions = requested?.length ? requested.map(id=>catalog.find(x=>x.id===id)).filter(Boolean) : (DIRECTION_INDICATORS[patient.focus] || []);
  return definitions.slice(0,3).map(source => {
    const item=indicatorDisplayDefinition(source,patient.focus);
    const originalRecords = patient.indicatorRecords?.[item.id] || (patient.id === 'mobile-diabetes-preview' ? item.records || [] : []);
    const records=item.recordUnitCompatible?originalRecords:[];
    const latest = records.at(-1);
    return {...item, originalRecords,records, value:latest?.[1] ?? '—', date:latest?.[0] || '', chart:records.length ? item.chart : '', period:item.period || '按个人安排长期记录', note:item.note || '保持相同记录口径，回顾已有变化。'};
  });
}

// Four manually assigned presentation states. No score thresholds or medical inference.
export const HEALTH_SCORE_BANDS = [
  {id:'good',label:'状态良好',icon:'shield-o',color:'#277862'},
  {id:'notice',label:'需要留意',icon:'info-o',color:'#427fa2'},
  {id:'attention',label:'重点关注',icon:'warning-o',color:'#a57534'},
  {id:'review',label:'需要人工回顾',icon:'warning',color:'#b44b43'},
];
export function confirmedAssessmentReport(patient){
  const report=readClientAssessmentReports(patient,{readReview:false}).find(group=>group.kind==='initial')?.reports[0];
  return report?.status==='已审核'&&report.content?report:null;
}
export function confirmedAssessmentScore(patient){
  const report=confirmedAssessmentReport(patient);
  if(!report||!Number.isFinite(report.score))return null;
  const record=patient.initialAssessments?.find(row=>row.id===report.id);
  return {value:report.score,total:record?.healthScore?.total||100,band:record?.healthScore?.band,
    generatedAt:record?.generatedAt||record?.submittedAt||report.date,version:report.version,status:'confirmed',
    confirmedBy:report.reviewer,confirmedAt:report.reviewedAt};
}
export function scoreAge(date, now = new Date()) {
  const generated = new Date(date);
  if(Number.isNaN(generated.getTime())) return '时间待补充';
  const days = Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) - Date.UTC(generated.getFullYear(),generated.getMonth(),generated.getDate()))/86400000);
  if(days < 0) return '日期待核对';
  if(days === 0) return '今天';
  if(days >= 90) return `${Math.floor(days/30)}个月前`;
  return `${days}天前`;
}
export const displayDate = value => value ? String(value).slice(0,10).replaceAll('-','.') : '暂无';

export const PatientPreviewIndicators = {
  name:'PatientPreviewIndicators', components:{PatientPreviewIndicatorHelp,VantIndicatorCard}, props:{detail:{type:Boolean,default:false},approvedBlue:{type:Boolean,default:false}}, emits:['active-indicator'],
  setup(_props,{emit}){
    const {computed,inject,ref,unref,watch,nextTick,onMounted,onBeforeUnmount}=window.Vue;
    const ctx=inject('previewContext');
    const patient=computed(()=>unref(ctx.patient)||{});
    const indicators=computed(()=>indicatorsForPatient(patient.value));
    const active=ref(0),swipe=ref(null),approvedSlideWidth=ref(undefined);
    let widthObserver;
    const sizeApprovedSlide=()=>{const el=swipe.value?.$el;if(_props.approvedBlue&&el)approvedSlideWidth.value=Math.max(1,el.clientWidth-4);};
    onMounted(()=>{nextTick(()=>{sizeApprovedSlide();const el=swipe.value?.$el;if(_props.approvedBlue&&el){widthObserver=new ResizeObserver(sizeApprovedSlide);widthObserver.observe(el);}});});
    onBeforeUnmount(()=>widthObserver?.disconnect());
    watch(()=>String(patient.value.id)+'|'+indicators.value.map(item=>item.id).join('|'),()=>{active.value=0;nextTick(()=>{swipe.value?.swipeTo(0,{immediate:true});emit('active-indicator',indicators.value[0]||null);});},{immediate:true});
    const previous=()=>swipe.value?.prev(),next=()=>swipe.value?.next();
    const onIndicatorChange=index=>{active.value=index;emit('active-indicator',indicators.value[index]||null);};
    return {fieldAttributes:healthFieldAttributes,approvedSlideWidth,patient,indicators,active,swipe,previous,next,onIndicatorChange,displayDate,go:ctx.go,openChat:ctx.openChat,askAi:ctx.askAi};
  },
  template:`<section class="pp-indicators" aria-label="按个人情况展示的重点指标">
    <div class="pp-heading"><h2>{{detail?'我的重点指标':'重点指标'}}</h2><span class="pp-muted">{{indicators.length? (active+1)+' / '+indicators.length:''}}</span></div>
    <patient-preview-indicator-help v-if="indicators.length" :indicator="indicators[active]" @ask="askAi"/>
    <p class="pp-muted pp-indicator-context">{{patient.focus || '按个人安排'}} · {{indicators.length}}项重点关注</p>
    <van-swipe v-if="indicators.length" ref="swipe" class="pp-indicator-swipe" :width="approvedBlue?approvedSlideWidth:undefined" :loop="false" :show-indicators="false" :autoplay="0" @change="onIndicatorChange">
      <van-swipe-item v-for="item in indicators" :key="item.id">
        <article class="pp-indicator-card" v-bind="fieldAttributes({...item,indicatorId:item.id},'actual','patient.indicatorRecords[indicatorId] or indicator.records')" :data-indicator-id="item.id" :data-archive-field="item.fieldRefId" :data-archive-form="item.formId">
          <button v-if="item.records.length" class="pp-indicator-image-link" @click="detail?openChat():go('trends')" :aria-label="item.label+'趋势卡片，点击'+(detail?'问AI健康管家':'查看详情')" data-ui-action="detail?openChat():go('trends')" data-ui-component="patient-preview-indicators"><vant-indicator-card v-if="approvedBlue||!item.chart" :item="item"/><img v-else class="pp-indicator-card-image" :src="'assets/patient-preview/metric-'+item.chart+'.svg?v=20261105-approved1'" width="640" height="340" :alt="item.label+'趋势变化卡片'" /></button>
          <div v-else class="pp-indicator-empty"><h3>{{item.label}}</h3><p>已有连续记录后，在这里看变化</p></div>
        </article>
      </van-swipe-item>
    </van-swipe>
    <van-empty v-else description="健康管理师确认个人关注指标后，在这里展示"/>
    <div v-if="indicators.length>1" class="pp-indicator-navigation"><button @click="previous" :disabled="active===0" aria-label="上一个指征" data-ui-action="previous" data-ui-component="patient-preview-indicators"><van-icon name="arrow-left"/></button><div class="pp-indicator-dots" aria-hidden="true"><i v-for="(item,index) in indicators" :key="item.id" :class="{active:index===active}"/></div><span class="pp-muted">左右滑动</span><button @click="next" :disabled="active===indicators.length-1" aria-label="下一个指征" data-ui-action="next" data-ui-component="patient-preview-indicators"><van-icon name="arrow"/></button></div>
    
    <template v-if="detail"><van-button block type="primary" @click="go('education')" data-ui-action="go('education')" data-ui-component="patient-preview-indicators">看看今天要记录什么</van-button><van-button block plain @click="go('mine')" data-ui-action="go('mine')" data-ui-component="patient-preview-indicators">返回我的</van-button></template>
  </section>`,
};
