import {e,badge,select} from './ui.mjs?v=20261028c';
import {businessTable,existingPatientCycles} from './pc-business-list-pages.mjs';
import {pcDisplayNumber,pcDisplayCycle} from './pc-display-labels.mjs';
import {PC_PLAN_ENROLLMENT_FILTER,pcPlanEnrollmentState,pcPlanEnrollmentValues} from './pc-client-enrollment.mjs';
import {clientExecutionPlanView,CLIENT_EXECUTION_PLAN_HEADERS} from './pc-client-execution-plan.mjs';
import {clientFollowupPlanView,CLIENT_FOLLOWUP_HEADERS} from './pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {localPlanDate} from './pc-client-execution-plan-model.mjs';
import {readPlanSchedules} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';

// Read the existing individual-plan display models. Date filtering changes this view only.
const infoFor=route=>{const [path,query='']=String(route).split('?');return path==='execution/patients'?{path,query,kind:'execution',title:'客户执行跟进'}:/^followups\/(today|week|month)$/.test(path)?{path,query,kind:'followup',title:'健管师跟踪随访'}:null;};
const color=status=>/逾期未/.test(status)?'red':/未来/.test(status)?'gray':/今日|补交/.test(status)?'orange':'';
const text=value=>e(value===null||value===undefined||value===''?'—':value);
const action=(label,attrs)=>`<button type="button" class="text-button" ${attrs}>${label}</button>`;
const periods=[['today','今天'],['tomorrow','明天'],['week','本周'],['nextWeek','下周'],['month','本月'],['custom','自定义']];
export function planSummaryDateRange(period,today){
 const d=new Date(today+'T12:00:00'),format=date=>localPlanDate(date);
 let from=today,to=today;
 if(period==='tomorrow'){d.setDate(d.getDate()+1);from=to=format(d);}
 if(period==='week'||period==='nextWeek'){d.setDate(d.getDate()-(d.getDay()+6)%7+(period==='nextWeek'?7:0));from=format(d);d.setDate(d.getDate()+6);to=format(d);}
 if(period==='month'){d.setDate(1);from=format(d);d.setMonth(d.getMonth()+1,0);to=format(d);}
 return {from,to};
}
function dateRange(query){
 const p=new URLSearchParams(query),today=localPlanDate(new Date());
 const requested=p.get('period')||(p.has('from')||p.has('to')?'custom':'today');
 const period=periods.some(([value])=>value===requested)?requested:'today';
 const range=planSummaryDateRange(period,today);
 return {p,today,period,from:period==='custom'?p.get('from')||today:range.from,to:period==='custom'?p.get('to')||today:range.to};
}
function preserveFilters(p,host){for(const control of host.querySelectorAll('[data-ui-filter-key]')){if(control.value||control.dataset.uiFilterKey==='enrollmentStatus')p.set(control.dataset.uiFilterKey,control.value);else p.delete(control.dataset.uiFilterKey);}}
export function renderPcPlanSummary(route,context,executionRecords){
 const info=infoFor(route);if(!info)return null;
 const {p,period,from,to}=dateRange(info.query),execution=info.kind==='execution';
 const all=context.patients.flatMap(patient=>{
  const view=execution?clientExecutionPlanView(patient,executionRecords(patient)):clientFollowupPlanView(patient,context);
  if(!view.config)return [];
  const name=readPlanSchedules('',{customerId:patient.id}).templateName;
  const cycles=existingPatientCycles(patient).map(entry=>({...entry,planState:pcPlanEnrollmentState(patient,entry.cycle)}));
  return view.rows.map(row=>{
   const cycleId=row.records?.[0]?.cycleId||row.cycleId||view.config.cycleId;
   const generatedCurrent=view.config.displayMock&&view.config.cycleId==='mock-plan-cycle-'+patient.id&&cycleId===view.config.cycleId&&row.kind!=='contact';
   const entry=cycles.find(entry=>entry.cycle.id===cycleId)||(generatedCurrent?cycles.find(entry=>entry.current):null);
   return {patient,config:view.config,name:entry&&!entry.current?entry.cycle.template||'':name,row,cycle:entry?.cycle,planState:entry?.planState||''};
  });
 });
 const selected=all.filter(({row})=>row.date>=from&&row.date<=to).sort((a,b)=>String(b.cycle?.start||'').localeCompare(String(a.cycle?.start||''))||String(b.row.date+' '+(b.row.time||'')).localeCompare(String(a.row.date+' '+(a.row.time||''))));
 const shared=execution?CLIENT_EXECUTION_PLAN_HEADERS:CLIENT_FOLLOWUP_HEADERS;
 const headers=['客户姓名','客户编号','方案名称','管理周期','出入组状态',...shared.slice(1)];
 const records=selected.map(({patient,name,row,cycle,planState})=>{
  const scope=`data-pid="${e(patient.id)}"`,operations=execution?action('详情',`data-execution-plan="detail" ${scope} data-item="${e(row.id)}"`):action('登记随访',`data-client-followup="add" ${scope} data-node="${row.kind==='plan'?e(row.id):''}"`)+action('记录（'+row.records.length+'）',`data-client-followup="view" ${scope} data-node="${e(row.id)}"`);
  const customerRoute='#client/'+encodeURIComponent(patient.id)+'/framework/';
  const link=`<a class="text-button" href="${customerRoute}${execution?'execution':'followups'}">查看个人计划</a>`;
  const checkins=execution?`<a class="text-button" href="${customerRoute}checkins">查看打卡记录</a>`:'';
  const identity=[text(patient.name),text(pcDisplayNumber(patient.id)),text(name),text(cycle?pcDisplayCycle(cycle):''),text(planState)];
  const cells=execution?['第'+row.day+'天',text(row.type),text(row.title),text(row.requiredRecord),text(row.date+' '+row.time),badge(row.status,color(row.status)),text(row.submittedAt?.replace('T',' ')),`<div class="inline-actions">${operations}${link}${checkins}</div>`]:[row.day?'第'+row.day+'天':'—',text(row.title)+(row.kind==='contact'?'<small>实际随访</small>':''),text(row.date+' '+(row.time||'')),text(row.content),text(row.owner||patient.manager),badge(row.status,color(row.status)),`<div class="inline-actions">${operations}${link}</div>`];
  return {id:patient.id+'::'+row.id,patientId:patient.id,cycleId:cycle?.id||'',filters:{customer:patient.id,enrollmentStatus:pcPlanEnrollmentValues(planState),planStatus:row.status},cells:[...identity,...cells]};
 });
 const filters=[{key:'customer',label:'客户',selected:p.get('customer')||'',options:[['','全部'],...context.patients.map(patient=>[patient.id,patient.name])]}, {...PC_PLAN_ENROLLMENT_FILTER,selected:p.get('enrollmentStatus')??PC_PLAN_ENROLLMENT_FILTER.selected},{key:'planStatus',label:'任务状态',selected:p.get('planStatus')||'',options:[['','全部'],...[...new Set(all.map(({row})=>row.status))].map(value=>[value,value])]}];
 const range=`<div id="pc-plan-summary-filters" class="pc-list-filters">${select('执行时间','planSummaryPeriod',periods,period).replace('class="field"','class="pc-filter-field"')}<label class="pc-filter-field"><span>开始日期</span><input type="date" aria-label="开始日期" data-plan-summary-from value="${e(from)}"></label><label class="pc-filter-field"><span>结束日期</span><input type="date" aria-label="结束日期" data-plan-summary-to value="${e(to)}"></label></div>`;
 const add=`<button type="button" class="btn primary" data-proto-execution="choose-kind" data-kinds="${execution?'execution,coordination':'followupPlan,contact,coordination'}" data-pid="">新增记录</button>`;
 const list=businessTable(info.title,headers,records,'plan-summary-'+info.kind,'所选日期暂无计划事项',filters,{statusFilter:false,actions:add}).replace(' data-ui-list=',' data-ui-filter-host="pc-plan-summary-filters" data-ui-list=');
 return `<div data-plan-summary-kind="${info.kind}"><div class="pc-title"><h1>${info.title}</h1></div>${range}${list}</div>`;
}
const mounted=new WeakSet();
export function mountPcPlanSummary(root){
 if(mounted.has(root))return;mounted.add(root);
 root.addEventListener('change',event=>{
  const host=event.target.closest('#pc-plan-summary-filters');if(!host)return;
  const info=infoFor(location.hash.slice(1));if(!info)return;
  const picker=host.querySelector('[name="planSummaryPeriod"]');
  if(event.target.matches('[data-plan-summary-from],[data-plan-summary-to]')){
   picker.value='custom';picker.dispatchEvent(new Event('change',{bubbles:true}));return;
  }
  if(event.target!==picker||picker.value==='custom')return;
  const {p,today}=dateRange(info.query),range=planSummaryDateRange(picker.value,today);
  p.set('period',picker.value);p.set('from',range.from);p.set('to',range.to);preserveFilters(p,host);
  location.hash=info.path+'?'+p.toString();
 });
 root.addEventListener('click',event=>{
  const b=event.target.closest('#pc-plan-summary-filters [data-ui-control]');if(!b)return;
  const info=infoFor(location.hash.slice(1));if(!info)return;
  if(!['query','reset'].includes(b.dataset.uiControl))return;
  const {p,today,from,to}=dateRange(info.query),host=root.querySelector('#pc-plan-summary-filters'),start=host.querySelector('[data-plan-summary-from]'),end=host.querySelector('[data-plan-summary-to]');
  if(b.dataset.uiControl==='reset'){start.value=today;end.value=today;const picker=host.querySelector('[name="planSummaryPeriod"]');picker.value='today';picker.dispatchEvent(new Event('change',{bubbles:true}));location.hash=info.path;return;}
  if(!start.value||!end.value||start.value>end.value){start.setCustomValidity('请填写有效的日期范围');start.reportValidity();start.addEventListener('input',()=>start.setCustomValidity(''),{once:true});return;}
  if(start.value===from&&end.value===to&&host.querySelector('[name="planSummaryPeriod"]').value===dateRange(info.query).period)return;
  p.set('period',host.querySelector('[name="planSummaryPeriod"]').value);p.set('from',start.value);p.set('to',end.value);
  preserveFilters(p,host);
  location.hash=info.path+'?'+p.toString();
 },true);
}
