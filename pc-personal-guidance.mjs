import {e,badge,field,form} from './ui.mjs';
import {patientDirections} from './focus-model.mjs';
import {guidanceFor,GUIDANCE_DOMAINS} from './pc-guidance-content.mjs';
import {productCopy} from './product-presentation.mjs';
const copy=value=>e(productCopy(value));
const arr=value=>Array.isArray(value)?value: value?[value]:[];
const content=value=>Array.isArray(value)?value.map(content).filter(Boolean).join('、'):typeof value==='string'?value:value?.text||value?.content||value?.goal||value?.reason||'';
const textList=values=>[...new Set(values.map(content).filter(Boolean))];
const current=(r,p)=>!r.cycleId||r.cycleId===p.cycle.id;
function factsFor(p){
 const plans=patientDirections(p).map(direction=>({direction,...p.cycle.directionPlans?.[direction]}));
 const initial=(p.initialAssessments||[]).find(r=>current(r,p))||{};
 const diary=(p.diary||[]).filter(r=>current(r,p));
 const difficulties=(p.tasks||[]).filter(t=>t.reason||['做不到','未完成'].includes(t.status)).map(t=>({text:t.reason||t.name,source:'本人任务反馈'}));
 const records=[
  ...plans.filter(v=>v.interventions).map(v=>({text:v.interventions,source:v.source||'个人方案',direction:v.direction})),
  ...diary.map(v=>({text:v.text,source:v.source||'本人生活记录'})),
  ...difficulties
 ];
 const preferences=p.preferences||p.lifestylePreferences||{};
 return {
  plans,initial,records,difficulties,
  foodPreference:content(p.foodPreferences||p.foodPreference||p.dietPreference||preferences.food||preferences.diet),
  activityPreference:content(p.exercisePreferences||p.exercisePreference||p.activityPreference||preferences.exercise||preferences.activity),
  restrictions:textList([p.comorbidityRestrictions,p.activityRestrictions,p.rehabilitationRestrictions,initial.limitations,...plans.map(v=>v.trackingNotes)]),
  familySupport:textList([p.familySupport,...diary.filter(v=>/家庭|家属|妻子|丈夫|子女/.test(v.text||'')).map(v=>v.text)]),
  eatingOut:textList([p.eatingOut,...records.filter(v=>/外食|应酬|出差/.test(v.text)).map(v=>v.text)]),
  needs:initial.needs||p.survey?.known||''
 };
}
function prefill(domain,p,facts){
 const key=domain.key||domain.id;
 const matching=pattern=>facts.records.filter(r=>pattern.test(r.text));
 const selectRecords=records=>({personal:textList(records.map(r=>r.text)).join('\n'),reason:textList(records.map(r=>r.source)).join('；')});
 let records=[];
 if(key==='diet')records=matching(/饮食|膳食|外食|汤汁|盐|蔬菜|水果|进餐/);
 if(key==='nutrition')records=matching(/营养|蛋白|膳食纤维|能量|营养素|补充剂/);
 if(key==='activity')records=matching(/活动|运动|步行|散步|久坐|步数/);
 if(key==='rehab')records=matching(/康复|训练|关节|疼痛|活动受限/);
 if(key==='psychology')records=matching(/情绪|焦虑|压力|心理|担心/);
 if(key==='habits')records=matching(/睡眠|作息|烟|饮酒|酒精|熬夜|困倦/);
 let value=selectRecords(records);
 if(key==='diet'&&facts.foodPreference)value.personal+='\n食物偏好：'+facts.foodPreference;
 if(key==='activity'&&facts.activityPreference)value.personal+='\n活动偏好：'+facts.activityPreference;
 if(key==='nutrition'&&p.nutritionPlan)value=selectRecords([{text:content(p.nutritionPlan),source:p.nutritionPlan.source||'已有营养安排'}]);
 if(key==='rehab'&&p.rehabilitationPlan)value=selectRecords([{text:content(p.rehabilitationPlan),source:p.rehabilitationPlan.source||'已有康复安排'}]);
 if(key==='psychology'&&facts.needs&&!value.personal)value={personal:'本人的重点需求：'+facts.needs+'\n心理支持方式：待确认',reason:facts.initial.source||'本人需求记录'};
 if(key==='education')value={personal:facts.needs?'本次优先沟通主题：'+facts.needs+'\n理解程度、学习方式与家庭参与：待确认':'待确认',reason:facts.needs?facts.initial.source||'本人需求记录':'待确认'};
 if(key==='monitoring'){
  const monitoring=facts.plans.filter(v=>v.recordFrequency).map(v=>v.direction+'：'+v.recordFrequency);
  const reminders=(p.reminders||[]).filter(v=>v.enabled!==false).map(v=>v.name+'：'+(v.detail||'按已有安排'));
  value={personal:monitoring.concat(reminders).join('\n'),reason:textList(facts.plans.filter(v=>v.recordFrequency).map(v=>v.source).concat((p.reminders||[]).filter(v=>v.enabled!==false).map(v=>v.source))).join('；')};
 }
 if(key==='assessment'){
  value={personal:facts.plans.filter(v=>v.nextFollowup||v.nextReview).map(v=>v.direction+'：下次随访 '+(v.nextFollowup||'待确认')+'，阶段复评 '+(v.nextReview||'待确认')).join('\n'),reason:textList(facts.plans.map(v=>v.source)).join('；')};
  const referrals=(p.referrals||[]).filter(v=>!['已完成','已关闭','已收到院方结果'].includes(v.status));
  if(referrals.length)value.personal+='\n'+referrals.map(v=>(v.institution||'院方')+'：'+v.reason+'；'+v.status).join('\n');
 }
 return {personal:productCopy(value.personal.trim()||'待确认'),reason:productCopy(value.reason||'待确认')};
}
function existingDomain(saved,key){
 const domains=saved.domains||{};
 const row=Array.isArray(domains)?domains.find(v=>v.key===key||v.id===key):domains[key];
 return row&&typeof row==='object'?row:typeof row==='string'?{personal:row}:saved[key]||{};
}
function commonGuidance(domain,packages){
 const key=domain.key||domain.id;
 return '<details class="pg-common"><summary>通用指导与适用参考</summary>'+packages.map(pack=>{
  const item=pack.domains.find(d=>(d.key||d.id)===key);if(!item)return '';
  return '<div class="pg-general-direction"><div class="pg-general-heading"><strong>'+copy(pack.direction)+'</strong><span>v'+copy(pack.version)+' · '+copy(pack.reviewStatus||'待专业审核')+'</span></div><p>'+copy(item.goal)+'</p><ul>'+arr(item.actions).map(v=>'<li>'+copy(content(v))+'</li>').join('')+'</ul>'+ (item.monitoring?.length?'<div class="pg-observation"><span>观察与反馈</span>'+item.monitoring.map(v=>copy(content(v))).join('；')+'</div>':'')+'</div>';
 }).join('')+'</details>';
}
export function renderPersonalGuidance(p,db,today){
 const directions=patientDirections(p),packages=directions.map(guidanceFor).filter(Boolean);
 const saved=p.personalGuidance&&(!p.personalGuidance.cycleId||p.personalGuidance.cycleId===p.cycle.id)?p.personalGuidance:{};
 const facts=factsFor(p),domains=GUIDANCE_DOMAINS.map(d=>({...d,key:d.key||d.id}));
 const snapshots=packages.map(pack=>arr(saved.templateVersions).find(v=>v.direction===pack.direction)||({direction:pack.direction,version:pack.version,reviewStatus:pack.reviewStatus,referenceNames:pack.referenceNames||[],sources:pack.sources||[]}));
 const cards=domains.map((domain,index)=>{
  const key=domain.key,base=prefill(domain,p,facts),old=existingDomain(saved,key),personal=old.personal??saved['personal_'+key]??base.personal,reason=old.reason??saved['reason_'+key]??base.reason;
  return '<section class="card pg-domain-card" id="pg-'+e(key)+'"><div class="card-heading"><h3><span class="pg-number">'+(index+1)+'</span>'+copy(domain.title||domain.label)+'</h3>'+badge(old.personal||saved['personal_'+key]?'已调整':base.personal==='待确认'?'待确认':'已有安排',base.personal==='待确认'?'orange':'blue')+'</div><div class="pg-domain-fields">'+field('个人执行安排','personal_'+key,productCopy(personal),'textarea',{placeholder:'结合个人目标、共病限制和执行场景填写'})+field('个体调整依据与来源','reason_'+key,productCopy(reason),'textarea',{placeholder:'本人需求、已有医嘱、访谈或报告来源'})+'</div>'+commonGuidance(domain,packages)+'</section>';
 }).join('');
 const context=[
  ['个人目标',p.cycle.goal||'待确认'],
  ['共病与活动限制',facts.restrictions.join('；')||'待确认'],
  ['饮食与运动偏好',[facts.foodPreference?'饮食：'+facts.foodPreference:'饮食：待确认',facts.activityPreference?'活动：'+facts.activityPreference:'活动：待确认'].join('；')],
  ['外食与工作场景',facts.eatingOut.join('；')||p.occupation||'待确认'],
  ['家庭支持',facts.familySupport.join('；')||'待确认'],
  ['执行困难',textList(facts.difficulties.map(v=>v.text)).join('；')||'待确认']
 ];
 const goals=directions.map(direction=>{const plan=p.cycle.directionPlans?.[direction];return '<div class="pg-direction-goal"><strong>'+copy(direction)+'</strong><p>'+copy(plan?.goal||'个人目标待确认')+'</p><small>'+copy(plan?.source||'安排来源待确认')+'</small></div>';}).join('');
 const templates=packages.map(pack=>{
  const plan=p.cycle.directionPlans?.[pack.direction],snapshot=plan?.templateSnapshot,reference=snapshots.find(v=>v.direction===pack.direction)||pack;
  return '<div class="pg-source-item"><div><strong>'+copy(pack.direction)+'</strong>'+badge(pack.reviewStatus||'待专业审核','orange')+'</div><small>引用通用指导 v'+copy(reference.version)+(snapshot?' · 已引用模板 '+copy(snapshot.name)+' v'+copy(snapshot.version):'')+'</small><p>'+arr(reference.referenceNames).map(copy).join('；')+'</p>'+arr(reference.sources).map(source=>source.url?'<a class="text-button" href="'+e(source.url)+'" target="_blank" rel="noopener">'+copy(source.title)+' ↗</a>':'<span class="small">'+copy(source.title)+'</span>').join('')+'</div>';
 }).join('');
 const fields='<input type="hidden" name="pid" value="'+e(p.id)+'"><input type="hidden" name="cycleId" value="'+e(p.cycle.id)+'"><input type="hidden" name="domains" value="'+e(JSON.stringify(domains.map(d=>d.key)))+'"><input type="hidden" name="templateVersions" value="'+e(JSON.stringify(snapshots))+'">'+cards;
 return '<div class="pc-personal-guidance"><div class="card pg-plan-header"><div class="card-heading"><div><span class="pg-eyebrow">'+(directions.length>1?'个人共管方案':'个人健管方案')+'</span><h2>'+copy(p.name)+' · '+copy(directions.join('、')||'待确认管理方向')+'</h2></div>'+badge(saved.updated?'个人调整已保存':'个人安排待确认',saved.updated?'blue':'orange')+'</div><div class="pg-context-grid">'+context.map(([label,value])=>'<div><small>'+copy(label)+'</small><p>'+copy(value)+'</p></div>').join('')+'</div><div class="pg-direction-goals">'+goals+'</div><div class="pg-plan-meta"><span>'+e(p.cycle.id)+' · '+e(today)+'</span><span>负责人 '+copy(p.manager)+'</span><a class="text-button" href="#client/'+e(p.id)+'/assessment">阶段评估</a></div></div><details class="card pg-source-card"><summary>通用方案来源与引用版本</summary><div class="pg-source-grid">'+templates+'</div></details><nav class="pg-domain-nav" aria-label="个性化指导领域">'+domains.map(d=>'<button type="button" data-pg-domain="'+e(d.key)+'">'+copy(d.title||d.label)+'</button>').join('')+'</nav>'+form('w-pc-personal-guidance',fields,directions.length>1?'保存个人共管方案':'保存个人健管方案','class="pg-personal-form"')+'</div>';
}

if(typeof document!=='undefined')document.addEventListener('click',event=>{const control=event.target?.closest?.('[data-pg-domain]');if(!control)return;event.preventDefault();document.getElementById('pg-'+control.dataset.pgDomain)?.scrollIntoView({behavior:'smooth',block:'start'});});
