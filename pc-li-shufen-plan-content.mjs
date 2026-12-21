import {e} from './ui.mjs?v=20261028c';
import {patientCarePackageFor} from './patient-care-current-plan.mjs';
import {learningContentFor} from './patient-learning-content.mjs';

const dateFormatter=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',timeZone:'UTC'});
const dayLabel=({date,day})=>`${dateFormatter.format(new Date(date+'T00:00:00Z'))} · 第${day}天`;
const tableClass='arc-plan-record-table pc-form-detail';

function detailTable(rows){
 return `<table class="${tableClass}"><tbody>${rows.map(([label,content])=>
  `<tr><th scope="row">${e(label)}</th><td>${content}</td></tr>`).join('')}</tbody></table>`;
}

function calendarDetails(items){
 const days=new Map();
 for(const item of items){
  const day=dayLabel(item),content=learningContentFor(item.contentId);
  const entries=days.get(day)||[];
  entries.push(`<div>${[item.time,item.title,item.description].filter(Boolean).map(e).join(' · ')}${content?`<div>${e(content.title)}</div>`:''}</div>`);
  days.set(day,entries);
 }
 return detailTable([...days].map(([day,entries])=>[day,entries.join('')]));
}

function lifestyleDetails({meals,sleepPlan}){
 const sleepPushes=sleepPlan.filter(item=>item.audio).map(item=>{
  const content=learningContentFor(item.contentId);
  return [dayLabel(item),e(`睡前推送 · 晚安电台${content?'':' · '+item.audio}`)+(content?`<div>${e(content.title)}</div>`:'')];
 });
 return `<div class="arc-plan-form"><h3>食谱</h3>
  <table class="${tableClass}"><thead><tr><th scope="col">日期</th><th scope="col">早餐</th><th scope="col">午餐</th><th scope="col">晚餐</th></tr></thead>
  <tbody>${meals.map(meal=>`<tr><th scope="row">${e(dayLabel(meal))}</th><td>${e(meal.breakfast)}</td><td>${e(meal.lunch)}</td><td>${e(meal.dinner)}</td></tr>`).join('')}</tbody></table>
  </div><div class="arc-plan-form"><h3>睡眠</h3><p>夜间睡眠 1 次 · 每次 7 小时</p>${detailTable(sleepPushes)}</div>`;
}

function planSection(module,index,heading=module.title){
 const number=String(index+3).padStart(2,'0');
 return `<section class="arc-plan-section" data-preview-category="${number}">
  <div class="arc-plan-section-heading"><span class="arc-plan-section-number">${number}</span><div><h2>${e(heading)}</h2><p>${e(module.summary)}</p></div></div>
  <div class="arc-plan-detail-body">
   <div class="arc-plan-form">${module.schedule?calendarDetails(module.schedule):detailTable(module.details.map(([label,value])=>[label,e(value)]))}</div>
   ${module.meals?lifestyleDetails(module):''}
  </div></section>`;
}

function packageSection(plan){
 const pack=patientCarePackageFor(plan.patientId);
 return pack?`<section class="arc-plan-section"><div class="arc-plan-section-heading"><div><h2>${e(plan.servicePackage.title)}</h2><p>${e(pack.name)} · ${e(pack.status)}</p></div></div>
    ${detailTable([['服务周期',e(`${pack.validFrom} 至 ${pack.validUntil}`)],['关联订单',e(pack.orderId)],['付款状态',e(pack.paymentStatus)]])}</section>`:'';
}

export function renderLiShufenPlanArrangement(plan,moduleId){
 const index=Number(moduleId)-3,module=plan.modules[index];
 return module?planSection(module,index,'方案安排')+(moduleId==='07'?packageSection(plan):''):'';
}

export function renderLiShufenPlanContent(plan){
 return `<div class="arc-plan-preview"><article class="arc-plan-paper" aria-label="健康管理方案预览">
  <header class="arc-plan-cover"><h1>${e(plan.title)}</h1><div class="arc-plan-subtitle"><span>${e(plan.summary)}</span></div>
  <div class="arc-plan-subtitle"><span>${e(plan.period)}${plan.currentDay?` · 第${e(plan.currentDay)}天`:''}</span></div></header>
  <div class="arc-plan-sections">${plan.modules.map((module,index)=>planSection(module,index)).join('')}${packageSection(plan)}
  </div></article></div>`;
}
