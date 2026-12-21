import {PatientPreviewNurture} from './patient-preview-nurture.mjs';
import {indicatorsForPatient} from './patient-preview-indicators.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';

export const PatientCareMetrics={
 name:'PatientCareMetrics',props:{route:String,memberTrends:Boolean},
 setup(props){
  const {computed,ref,inject,unref,watch}=window.Vue,ctx=inject('previewContext');
  const data=PatientPreviewNurture.setup({route:'management'}),active=ref(''),period=ref('月');
  const canView=computed(()=>Boolean(unref(ctx.loggedIn))&&(props.memberTrends||data.ownPlan.value));
  const patient=computed(()=>unref(ctx.patient));
  const patientIndicators=computed(()=>indicatorsForPatient(patient.value));
  const historyTrend=computed(()=>{
   if(props.memberTrends||!canView.value||patient.value?.id!==MOBILE_SHOWCASE_ID)return null;
   const indicatorId=props.route.split('/')[1];
   return patientIndicators.value.find(item=>item.id===indicatorId)||null;
  });
  const trendHistory=computed(()=>historyTrend.value?.records.slice().reverse()||[]);
  const metrics=computed(()=>{
   if(!canView.value)return [];
   if(!props.memberTrends)return data.metrics.value;
   const planMetrics=data.ownPlan.value?data.metrics.value:[];
   const planIds=new Set(planMetrics.map(row=>row.indicatorId));
   return [...planMetrics,...patientIndicators.value.filter(row=>!planIds.has(row.id)).map(row=>({...row,indicatorId:row.id}))];
  });
  watch([()=>props.route,metrics],([route,items])=>{active.value=route.split('/')[1]||items[0]?.indicatorId||'';},{immediate:true});
  const selected=computed(()=>metrics.value.find(row=>row.indicatorId===active.value)||metrics.value[0]);
  const records=computed(()=>{
   if(!canView.value||!selected.value)return [];
   const field=selected.value,existing=patientIndicators.value.find(row=>row.id===field.indicatorId&&row.unit===field.unit);
   const rows=existing?.records?.length?existing.records:[...(field.previousValue!==undefined&&field.previousDate?[[field.previousDate,field.previousValue]]:[]),...(field.date&&field.value!==''?[[field.date,field.value]]:[])];
   const latest=rows.at(-1)?.[0];if(!latest)return [];
   const span=period.value==='日'?1:period.value==='周'?7:30;
   return rows.filter(([date])=>(Date.parse(latest)-Date.parse(date))/86400000<span);
  });
  const chart=computed(()=>{
   const rows=records.value.filter(([,value])=>Number.isFinite(Number(value)));if(!rows.length)return null;
   const values=rows.map(([,value])=>Number(value)),min=Math.min(...values),range=Math.max(...values)-min||1;
   const points=rows.map(([date,value],i)=>({date,value,x:20+i*260/Math.max(1,rows.length-1),y:90-(Number(value)-min)/range*60}));
   return {points,line:points.map(p=>p.x+','+p.y).join(' ')};
  });
  return {...data,metrics,canView,active,period,selected,records,chart,historyTrend,trendHistory};
 },
 template:`<section v-if="historyTrend" class="pp-card" :aria-label="historyTrend.label+'记录'">
  <h2>{{historyTrend.label}}记录</h2>
  <van-cell v-for="[date, value] in trendHistory" :key="date" :title="date" :label="value+' '+historyTrend.unit"/>
  <van-empty v-if="!trendHistory.length" description="暂无记录"/>
 </section>
 <section v-else class="care-metric-detail" aria-label="核心指标与目标">
  <van-tabs v-model:active="active" :swipe-threshold="3"><van-tab v-for="metric in metrics" :key="metric.indicatorId" :name="metric.indicatorId" :title="metric.label"/></van-tabs>
  <section v-if="selected" class="pp-card"><h2>{{selected.label}}</h2><div class="care-period"><van-button v-for="item in ['日','周','月']" :key="item" round :type="period===item?'primary':'default'" @click="period=item">{{item}}</van-button></div>
   <p class="care-muted">当前值</p><strong class="care-detail-value">{{canView?selected.value:'—'}} <small>{{selected.unit}}</small></strong><p>本阶段目标 {{ownPlan?(selected.roles?.target?.value??'待确认'):'—'}} {{selected.roles?.target ? selected.unit : ''}}</p>
   <svg v-if="chart" viewBox="0 0 300 120" class="care-metric-chart" role="img" :aria-label="selected.label+'已有记录变化'"><path d="M20 105H280" fill="none" stroke="#c5def6"/><polyline :points="chart.line" fill="none" stroke="#0083ff" stroke-width="3"/><g v-for="point in chart.points" :key="point.date"><circle :cx="point.x" :cy="point.y" r="4" fill="#0083ff"/><text :x="point.x" :y="point.y-10" text-anchor="middle">{{point.value}}</text></g></svg>
  </section>
  <section class="pp-card"><h2>已有记录</h2><van-cell v-for="row in records" :key="row[0]" :title="dotDate(row[0])" :value="row[1]+' '+selected.unit"/><van-empty v-if="!records.length" description="暂无记录"/></section>
 </section>`,
};
