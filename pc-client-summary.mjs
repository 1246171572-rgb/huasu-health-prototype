import {e,btn,badge,icon} from './ui.mjs';
import {patientDirections} from './focus-model.mjs';
import {careDefinition,observations,baselineObservation,compareObservation,careStatus} from './care-model.mjs';
import {followupHistory,FOLLOWUP_KINDS} from './pc-followup-model.mjs';

const attrs=p=>`data-pid="${e(p.id)}"`;
const clientUrl=(p,tab)=>`#client/${encodeURIComponent(p.id)}/${tab}`;
const directionUrl=(p,name)=>clientUrl(p,'conditions/'+(careDefinition(name,p)?.id||''));
const route=(label,url,cls='secondary')=>`<a class="btn ${cls}" href="${e(url)}">${e(label)}</a>`;
const list=v=>Array.isArray(v)?v:[];
const ACTIVE=['管理中','待确认出组'];
const closed=q=>['已反馈','已完成','已取消','已关闭'].includes(q.status);
export function summaryDate(value){
 const match=String(value||'').match(/(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})/);
 return match?`${match[1]}-${match[2].padStart(2,'0')}-${match[3].padStart(2,'0')}`:'';
}
const dueText=(date,today)=>!date?'未安排':date<today?'已逾期':date===today?'今天':date;
const compareDate=(a,b)=>summaryDate(b.date).localeCompare(summaryDate(a.date));
const blank=text=>`<div class="cs-empty">${e(text)}</div>`;

export function clientSummaryModel(p,db,today){
 const directions=patientDirections(p),c=p.cycle||{},records=[],maintenance=p.maintenancePlan||null;
 const candidates=directions.flatMap(direction=>list(careDefinition(direction,p)?.metrics).map(item=>({direction,item})));
 const preferred=directions.flatMap(direction=>list(careDefinition(direction,p)?.metrics).slice(0,direction==='高血压'?2:1).map(item=>({direction,item})));
 const metrics=[...preferred,...candidates].filter((row,i,all)=>all.findIndex(r=>r.item===row.item)===i).slice(0,4).map(row=>{
   const latest=observations(p,row.direction,row.item)[0]||null;
   const baseline=baselineObservation(p,row.direction,row.item);
   return {...row,latest,baseline,comparison:latest&&baseline?compareObservation(row.direction,row.item,baseline,latest):''};
  });
 const pending=list(db.queue).filter(q=>q.patientId===p.id&&!closed(q)&&(!q.cycleId||q.cycleId===c.id)
  &&(!q.direction||directions.includes(q.direction))&&(!FOLLOWUP_KINDS.includes(q.kind)||ACTIVE.includes(c.state)))
  .sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
 const reportTasks=list(p.reports).filter(r=>r.status!=='已核对'&&!pending.some(q=>q.kind==='资料核对'&&String(q.title||'').includes(r.name)));
 const unverified=list(p.metrics).filter(m=>!m.verified&&(!m.cycleId||m.cycleId===c.id));
 const followups=followupHistory(p);
 const currentFollowups=followups.filter(f=>!f.cycleId||f.cycleId===c.id);
 const referrals=list(p.referrals),waitingReferrals=referrals.filter(r=>r.status!=='已收到院方结果'||!r.source||(!r.result&&!r.reportId));
 const difficulties=list(p.tasks).filter(t=>t.status==='做不到'||t.reason);
 const incomplete=list(p.tasks).filter(t=>t.status!=='已完成');
 const assessment=p.assessment||list(p.directionAssessments).filter(a=>!a.cycleId||a.cycleId===c.id).sort(compareDate)[0];
 const add=(id,date,type,title,text,source='',author='',action='',cycleId=c.id)=>records.push({id,date,type,title,text,source,author,action,cycleId});
 for(const r of list(p.reports)){
  add('report-'+r.id,r.date,'报告',r.name,r.status,r.source,r.enteredBy||'',btn('查看原件','w-report','secondary',attrs(p)+` data-id="${e(r.id)}"`));
  if(r.verifiedAt)add('report-verified-'+r.id,r.verifiedAt,'核对','报告已核对',r.name,r.source,r.verifiedBy||'');
 }
 for(const r of list(p.directionRecords)){
  add('direction-'+r.id,r.date,'资料',r.direction,r.status,r.source,r.author,route('查看记录',directionUrl(p,r.direction)),r.cycleId||c.id);
  if(r.verifiedAt)add('direction-verified-'+r.id,r.verifiedAt,'核对','分项资料已核对',r.direction,r.source,r.verifiedBy||'', '',r.cycleId||c.id);
 }
 for(const r of list(p.initialAssessments))add('initial-'+r.id,r.date,'评估','入组评估 · '+r.outcome,r.needs,r.source,r.author,'',r.cycleId||c.id);
 for(const [name,plan] of Object.entries(c.directionPlans||{})){
  if(plan.updated)add('plan-'+name+'-'+plan.version,plan.updated,'方案',name+' · v'+plan.version,plan.goal,plan.source,plan.author,route('查看方案',directionUrl(p,name)),plan.cycleId||c.id);
 }
 for(const f of followups)add('followup-'+f.id,f.date,f.type==='联系记录'?'联系':'随访',f.direction||'综合随访',f.conclusion||f.text||f.reason||f.result,f.source||'',f.author,btn('查看记录','w-pc-followup-record','secondary',attrs(p)+` data-id="${e(f.id)}"`),f.cycleId||c.id);
 for(const r of referrals)add('referral-'+r.id,r.date,'转介',r.institution,r.status,r.source,r.author,btn('查看进度','w-focus-referral','secondary',attrs(p)+` data-id="${e(r.id)}"`));
 for(const a of list(p.directionAssessments))add('assessment-'+a.id,a.date,'评估',a.direction+' · '+a.outcome,a.reason,a.source,a.author,'',a.cycleId||c.id);
 if(maintenance&&(maintenance.date||maintenance.updated))add('maintenance',maintenance.date||maintenance.updated,'方案',maintenance.status||'维持管理',maintenance.goal,maintenance.source,maintenance.owner,route('查看安排',clientUrl(p,'plan')));
 if(p.assessment)add('overall-assessment',p.assessment.date,'评估','整体评估 · '+p.assessment.outcome,p.assessment.reason,p.assessment.source||'',p.assessment.author,route('查看评估',clientUrl(p,'plan')));
 const LOG_LABELS={'save-profile':'基本资料已核对','save-baseline':'本轮基线已确认','publish-plan':'个人方案已发布','confirm-plan':'本人确认入组','confirm-exit':'本人确认出组','share':'资料共享授权更新'};
 for(const l of list(db.logs).filter(l=>l.patientId===p.id&&LOG_LABELS[l.action]))add('log-'+l.id,l.date,'记录',LOG_LABELS[l.action],'','操作记录',l.actor);
 for(const [index,h] of list(p.history).entries()){
  if(h.cycle?.start)add('history-start-'+index,h.cycle.start,'周期','历史周期 · '+h.cycle.id,h.cycle.goal,'历史方案',h.cycle.owner,btn('查看完整周期','w-pc-history','secondary',attrs(p)+` data-index="${index}"`),h.cycle.id);
  if(h.assessment)add('history-assessment-'+index,h.assessment.date,'评估','历史评估 · '+h.assessment.outcome,h.assessment.reason,h.assessment.source||'',h.assessment.author,'',h.cycle?.id);
 }
 const timeline=[...new Map(records.map(r=>[r.id,r])).values()].sort(compareDate);
 const next=pending[0]||null;
 const nextFollowup=currentFollowups.find(f=>f.next)?.next;
 return {directions,metrics,pending,reportTasks,unverified,followups:currentFollowups,referrals,waitingReferrals,difficulties,incomplete,assessment,timeline,next,nextFollowup,maintenance,today};
}

function metricCard(p,m){
 const {latest:r,baseline:b}=m;
 const url=directionUrl(p,m.direction);
 return `<article class="cs-metric"><div class="cs-metric-head"><span>${e(m.item)}</span>${r?badge(r.status,r.status==='已核对'?'':'orange'):''}</div>
  <div class="cs-metric-value">${r?e(r.value):'—'}${r?`<small>${e(r.unit)}</small>`:''}</div>
  <div class="cs-metric-date">${r?e(r.date)+' · '+e(r.kind):'尚无记录'}</div>
  ${r?`<details class="cs-source"><summary>来源与基线</summary><div>${e(r.source)}${b?`<br>基线 ${e(b.value)} ${e(b.unit)} · ${e(b.date)}<br>${e(b.source)}<br>${e(m.comparison)}`:''}</div></details>`:''}
  <a class="cs-metric-link" href="${e(url)}" aria-label="${e(m.item)}监测记录">${icon('arrow',16)}</a></article>`;
}

function queueAction(p,q){
 if(q.kind==='医生交接')return route('院方进度',clientUrl(p,'plan'));
 if(FOLLOWUP_KINDS.includes(q.kind))return route('处理',`#followups/task/${encodeURIComponent(q.id)}`);
 return btn('处理','w-queue','secondary',attrs(p)+` data-id="${e(q.id)}"`);
}

function nextAction(p,m){
 if(m.next)return queueAction(p,m.next);
 if(m.reportTasks[0])return btn('核对报告','w-report','primary',attrs(p)+` data-id="${e(m.reportTasks[0].id)}"`);
 if(!p.infoVerified)return btn('核对资料','w-profile','primary',attrs(p));
 if(!list(p.cycle?.baseline).some(b=>b.verified)&&!Object.keys(p.cycle?.directionBaseline||{}).length)return btn('确认基线','w-baseline','primary',attrs(p));
 if(p.requiresInitialAssessment&&!list(p.initialAssessments).some(a=>a.cycleId===p.cycle.id&&a.outcome==='建议入组'))return btn('入组评估','w-initial-assessment','primary',attrs(p));
 if(['待建档','待制定方案'].includes(p.cycle.state))return btn('制定方案','w-plan','primary',attrs(p));
 if(p.cycle.state==='已出组')return btn('记录复评','w-assess','primary',attrs(p));
 return route(p.cycle.state==='待用户确认'?'查看待确认方案':'查看安排',clientUrl(p,'plan'));
}

function nextTitle(p,m){
 if(m.next)return m.next.title;
 if(m.reportTasks.length)return '核对新报告';
 if(!p.infoVerified)return '核对基本资料';
 if(!list(p.cycle?.baseline).some(b=>b.verified)&&!Object.keys(p.cycle?.directionBaseline||{}).length)return '确认本轮基线';
 if(p.requiresInitialAssessment&&!list(p.initialAssessments).some(a=>a.cycleId===p.cycle.id&&a.outcome==='建议入组'))return '完成入组评估';
 if(['待建档','待制定方案'].includes(p.cycle.state))return '制定个人方案';
 if(m.maintenance)return '维持跟踪与按约复评';
 if(p.cycle.state==='已出组')return '按约复评与持续跟踪';
 if(p.cycle.state==='待用户确认')return '等待本人确认方案';
 return '继续按个人方案跟踪';
}

export function renderClientSummary(p,db,today){
 const m=clientSummaryModel(p,db,today),c=p.cycle||{},lastFollowup=m.followups[0];
 const count=m.pending.length+m.reportTasks.length;
 const pendingRows=m.pending.slice(0,5).map(q=>`<div class="cs-todo-row"><span class="cs-dot ${q.due<today?'urgent':''}"></span><div><strong>${e(q.title)}</strong><small>${e(q.direction||q.kind)} · ${e(q.owner||p.manager)} · ${e(dueText(q.due,today))}</small></div>${queueAction(p,q)}</div>`).join('');
 const reportRows=m.reportTasks.slice(0,2).map(r=>`<div class="cs-todo-row"><span class="cs-dot"></span><div><strong>${e(r.name)}</strong><small>报告待核对 · ${e(r.date)}</small></div>${btn('核对','w-report','secondary',attrs(p)+` data-id="${e(r.id)}"`)}</div>`).join('');
 const changes=[
  lastFollowup?`<div class="cs-change"><span class="cs-change-icon">${icon('chat',18)}</span><div><strong>${e(lastFollowup.type==='联系记录'?'最近联系':'最近随访')}</strong><p>${e(lastFollowup.conclusion||lastFollowup.text||lastFollowup.reason||lastFollowup.result)}</p><small>${e(lastFollowup.date)} · ${e(lastFollowup.author||'')} ${lastFollowup.next?'· 下次 '+e(lastFollowup.next):''}</small></div></div>`:'',
  m.assessment?`<div class="cs-change"><span class="cs-change-icon">${icon('shield',18)}</span><div><strong>${e(m.assessment.outcome)}</strong><p>${e(m.assessment.reason)}</p><small>${e(m.assessment.date)} · ${e(m.assessment.author||'')}</small></div></div>`:'',
  ...m.difficulties.slice(0,2).map(t=>`<div class="cs-change"><span class="cs-change-icon orange">${icon('alert',18)}</span><div><strong>${e(t.name)}</strong><p>${e(t.reason||t.status)}</p></div></div>`)
 ].filter(Boolean).join('');
 return `<div class="client-summary">
 <div class="cs-toolbar"><div><h2>管理概览</h2><span>${m.maintenance?e(m.maintenance.status||'维持管理中')+' <i>·</i> ':''}${e(c.start||'')} — ${e(c.end||'')} <i>·</i> 当前方案 v${e(c.version||0)}</span></div><div class="inline-actions">${route('完整资料',clientUrl(p,'details'))}${ACTIVE.includes(c.state)?btn('综合随访','w-followup','primary',attrs(p)):''}</div></div>
 <div class="cs-metrics">${m.metrics.length?m.metrics.map(row=>metricCard(p,row)).join(''):`<section class="cs-metric cs-metric-empty"><span>管理方向</span><strong>尚未确认</strong>${btn('选择方向','w-focus-directions','secondary',attrs(p))}</section>`}</div>
 <div class="cs-layout"><div class="cs-main">
  ${m.maintenance?`<section class="card cs-card"><div class="card-heading"><h3>${e(m.maintenance.status||'维持管理中')}</h3>${route('管理安排',clientUrl(p,'plan'))}</div><div class="cs-maintenance"><strong>${e(m.maintenance.goal||'按个人安排持续跟踪')}</strong><span>下次复评 ${e(m.maintenance.nextReview||'待安排')} · ${e(m.maintenance.owner||p.manager)}</span><details class="cs-source"><summary>安排依据</summary><div>${e(m.maintenance.source||'待补充')}</div></details></div></section>`:''}
  <section class="card cs-card"><div class="card-heading"><h3>${m.directions.length>1?'多病共管目标':'个人管理目标'}</h3>${btn('调整方向','w-focus-directions','secondary',attrs(p))}</div>
   ${m.directions.map(name=>{const plan=c.directionPlans?.[name];return `<div class="cs-goal-row"><div><a href="${e(directionUrl(p,name))}">${e(name)}</a><small>${e(careStatus(p,name,today))}</small></div><div><p>${e(plan?.goal||c.directionGoals?.[name]||'尚未设置个人目标')}</p>${plan?`<details class="cs-source"><summary>${e(plan.recordFrequency)} · 下次随访 ${e(plan.nextFollowup||'未安排')}</summary><div>依据 ${e(plan.source)}<br>${e(plan.updated||'')} · ${e(plan.author||c.owner||p.manager)} · v${e(plan.version||1)}${plan.trackingNotes?'<br>'+e(plan.trackingNotes):''}</div></details>`:''}</div>${btn(plan?'调整':'配置','w-care-plan','secondary',attrs(p)+` data-direction="${e(name)}"`+(c.state==='已出组'?' disabled':''))}</div>`;}).join('')||blank('尚未确认管理方向')}
  </section>
  <section class="card cs-card"><div class="card-heading"><h3>近期变化</h3>${route('监测与分析',clientUrl(p,'conditions'))}</div>${changes||blank('暂无新的随访与评估记录')}</section>
  <section class="card cs-card cs-timeline-card"><div class="card-heading"><h3>管理时间线</h3><span class="small">${m.timeline.length} 条记录</span></div>
   ${m.timeline.length?`<ol class="cs-timeline">${m.timeline.slice(0,8).map(r=>timelineRow(r,c.id)).join('')}</ol>${m.timeline.length>8?`<details class="cs-older"><summary>更早记录（${m.timeline.length-8}）</summary><ol class="cs-timeline">${m.timeline.slice(8).map(r=>timelineRow(r,c.id)).join('')}</ol></details>`:''}`:blank('尚无管理记录')}
  </section>
 </div><aside class="cs-side">
  <section class="card cs-next"><div class="cs-next-label">${icon('calendar',18)}下一步</div><h3>${e(nextTitle(p,m))}</h3><div class="cs-next-owner"><span>${e(m.next?.owner||m.maintenance?.owner||c.owner||p.manager)}</span><strong>${e(m.next?dueText(m.next.due,today):m.maintenance?.nextReview|| (c.state==='已出组'?c.review||'复评待安排':m.nextFollowup||'按个人安排'))}</strong></div>${nextAction(p,m)}</section>
  <section class="card cs-card"><div class="card-heading"><h3>待处理事项</h3><span class="cs-count">${count}</span></div>${pendingRows+reportRows||blank('暂无待处理事项')}${m.pending.length>5?route('查看全部待办','#work'):''}${m.unverified.length?`<a class="cs-subtask" href="${e(clientUrl(p,'conditions'))}">指标待核对 <strong>${m.unverified.length}</strong>${icon('chevron',14)}</a>`:''}<a class="cs-subtask" href="${e(clientUrl(p,'plan'))}">本人任务待完成 <strong>${m.incomplete.length}</strong>${icon('chevron',14)}</a></section>
  <section class="card cs-card"><div class="card-heading"><h3>院方衔接</h3>${btn('新增','w-focus-referral','secondary',attrs(p))}</div>${m.referrals.length?m.referrals.slice(0,3).map(r=>`<div class="cs-referral"><strong>${e(r.institution)}</strong>${badge(!p.sharing?'授权已撤回':m.waitingReferrals.includes(r)?'待回执':r.status,m.waitingReferrals.includes(r)||!p.sharing?'orange':'')}<p>${e(r.reason)}</p>${r.result?`<details class="cs-source"><summary>已有结果</summary><div>${e(r.result)}<br>${e(r.source)} · ${e(r.date)}</div></details>`:`<small>${e(r.date)} · ${e(r.source)}</small>`}<div class="inline-actions">${btn('跟进','w-focus-referral','secondary',attrs(p)+` data-id="${e(r.id)}"`)}${r.reportId?btn('结果原件','w-report','secondary',attrs(p)+` data-id="${e(r.reportId)}"`):''}</div></div>`).join(''):blank('暂无转介记录')}</section>
 </aside></div></div>`;
}

function timelineRow(r,currentCycle){
 return `<li><span class="cs-timeline-dot"></span><div class="cs-timeline-meta"><time>${e(r.date||'日期待补充')}</time><span>${e(r.type)}</span>${r.cycleId&&r.cycleId!==currentCycle?'<span>历史周期</span>':''}</div><div class="cs-timeline-title"><strong>${e(r.title)}</strong>${r.action}</div>${r.text?`<p>${e(r.text)}</p>`:''}${r.source||r.author?`<details class="cs-source"><summary>${e(r.author||'来源')}</summary><div>${e(r.source||'来源待补充')}${r.cycleId?'<br>'+e(r.cycleId):''}</div></details>`:''}</li>`;
}
