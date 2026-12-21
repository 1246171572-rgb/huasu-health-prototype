import {businessTable} from './pc-business-list-pages.mjs';
import {addPlanDays} from './pc-client-execution-plan-model.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {clientCycleStatus} from './pc-client-enrollment.mjs';
import {INTERVENTION_MEDICATION,interventionPreviewToday,isInterventionPreviewCase} from './intervention-execution-preview.mjs';
import {e,badge} from './ui.mjs?v=20261028c';

const chapter=PATIENT_FULL_CASE.chapters.find(section=>section.id==='08');
const medication=chapter.groups[0].fields.find(field=>field.label==='已有药物名称').value;
const existingTime=INTERVENTION_MEDICATION.time;

export function renderClientMedicationPreview(patient,planName,execution){
 if(!isInterventionPreviewCase(patient)||!planName||!execution?.displayMock||clientCycleStatus(patient)!=='managing'){
  return '<section class="card"><div class="pc-list-toolbar"><h2>用药提醒</h2></div><div class="empty">暂无用药提醒安排</div></section>';
 }
 const today=interventionPreviewToday();
 const days=Array.from({length:execution.duration},(_,index)=>({day:index+1,date:addPlanDays(execution.start,index)}));
 const currentDay=days.find(row=>row.date===today);
 const entries=days.map(({day,date})=>{
  const state=date>today?'未到日期':'未确认';
  const status=badge(state,'gray');
  return {id:date,cells:[
   '第'+day+'天'+(date===today?' · 今天':''),e(date),e(existingTime),e(medication),'每天',
   date===today?'<span data-medication-today-state>'+status+'</span>':status
  ]};
 });
 const controls=currentDay?'<span>今天：第'+currentDay.day+'天</span><span>今天服药状态：<span data-medication-today-state>'+badge('未确认','gray')+'</span></span>'+
  '<button type="button" class="text-button" data-medication-record="已服用">记录已服用</button>'+
  '<button type="button" class="text-button" data-medication-record="未服用">记录未服用</button>':'';
 const summary='<div class="cep-plan-summary"><div><span>当前方案：<a class="text-button" href="#client/'+encodeURIComponent(patient.id)+'/plan/preview">'+e(planName)+'</a></span>'+
  '<span>计划周期：'+e(execution.start)+' 至 '+e(execution.end)+'（'+execution.duration+'天）</span></div>'+
  (controls?'<div class="pc-list-context">'+controls+'</div>':'')+'</div>';
 return '<div data-client-medication-preview>'+businessTable('用药提醒',['计划天数','计划日期','提醒时间','已有药物名称','提醒频次','服药状态'],
  entries,'client-medication-preview','暂无用药提醒安排',[],{beforeTable:summary,customerScoped:true,statusFilter:false})+'</div>';
}

export function mountClientMedicationPreview(root){
 const page=root.querySelector('[data-client-medication-preview]');
 if(!page)return;
 const stateLabels=page.querySelectorAll('[data-medication-today-state]');
 page.addEventListener('click',event=>{
  const button=event.target.closest('[data-medication-record]');
  if(!button)return;
  for(const label of stateLabels)label.innerHTML=badge(button.dataset.medicationRecord,button.dataset.medicationRecord==='已服用'?'':'orange');
 });
}
