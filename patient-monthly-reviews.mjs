export function groupMonthlyReviews(reports, currentMonth) {
 const groups=new Map([[currentMonth,[]]]);
 for(const report of reports){
  if(!['monthly','quarterly'].includes(report.type))continue;
  const month=String(report.end||report.date||'').slice(0,7);
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))continue;
  if(!groups.has(month))groups.set(month,[]);
  groups.get(month).push(report);
 }
 return [currentMonth,...[...groups.keys()].filter(month=>month!==currentMonth).sort().reverse()]
  .map(key=>({key,title:key.slice(0,4)+'年'+Number(key.slice(5))+'月',
   reports:groups.get(key).sort((a,b)=>String(b.end||b.date).localeCompare(String(a.end||a.date)))}));
}

export const PatientReportPeriods={
 name:'PatientReportPeriods',props:{reports:Array,selectedId:String,monthly:Boolean},
 setup(props){
  const {computed,ref,watch}=window.Vue;
  const currentMonth=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit'}).format(new Date());
  const months=computed(()=>groupMonthlyReviews(props.reports,currentMonth));
  const selected=computed(()=>props.reports.find(report=>report.id===props.selectedId));
  const expanded=ref([currentMonth]);
  watch(()=>[props.selectedId,props.monthly],()=>{
   const month=months.value.find(group=>group.reports.some(report=>report.id===props.selectedId));
   expanded.value=[currentMonth,...month&&month.key!==currentMonth?[month.key]:[]];
  },{immediate:true});
  return {months,selected,expanded};
 },
 template:`<van-collapse v-if="monthly" v-model="expanded" class="pe-monthly-reviews" :border="false" aria-label="阶段回顾月份">
  <van-collapse-item v-for="month in months" :key="month.key" :name="month.key" :data-review-month="month.key">
   <template #title><strong>{{month.title}}</strong></template>
   <template #value>{{expanded.includes(month.key)?'收起':'展开'}}</template>
   <template v-if="month.reports.length"><slot v-for="report in month.reports" :key="report.id" :report="report"/></template>
   <van-empty v-else description="暂无本月阶段回顾"/>
  </van-collapse-item>
 </van-collapse>
 <slot v-else-if="selected" :report="selected"/>
 <van-empty v-else description="暂无可查看的报告"/>`,
};
