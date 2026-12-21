import {openSupportItem,pendingSupportRequests} from './patient-support-model.mjs?v=20261028c';
import {productCopy} from './product-presentation.mjs';
import {clientArchiveTemplates,clientArchiveForms,pcArchiveDirection,getClientArchiveValue} from './pc-indicator-fields.mjs';
import {followupTaskRows,FOLLOWUP_KINDS} from './pc-followup-model.mjs?v=20261028c';
import {e,icon,badge,btn} from './ui.mjs?v=20261028c';
const pending=openSupportItem;
const basicField=(p,id)=>clientArchiveForms(p,['01']).flatMap(form=>form.fields).find(field=>field.sourceFieldIds?.includes(id));
const clientName=p=>String(p?.name||'').trim()||String(getClientArchiveValue(p,basicField(p,'acfld_1594f07940ca'))||'').trim()||'未填写姓名';
const clientAge=p=>{const field=basicField(p,'acfld_f7df74d4626e'),value=getClientArchiveValue(p,field);return value?value+(field?.unit||''):'';};
const clientDirections=p=>[...new Set(clientArchiveTemplates(p).map(template=>pcArchiveDirection(template.directionId)?.name).filter(Boolean))];
const clinicalKinds=['院方衔接','医生交接','异常反馈','执行困难','用户求助'];
export function workbenchPatients(ps,db,today){
 const followupIds=new Set(followupTaskRows(ps,db,today).map(r=>r.q.id));
 return ps.map(p=>{
  const tasks=db.queue.filter(q=>q.patientId===p.id&&pending(q)&&(!q.cycleId||q.cycleId===p.cycle.id)&&q.kind!=='医生交接'&&(!FOLLOWUP_KINDS.includes(q.kind)||followupIds.has(q.id)));
  const due=tasks.filter(q=>q.due<=today),overdue=due.filter(q=>q.due<today),followups=due.filter(q=>FOLLOWUP_KINDS.includes(q.kind));
  const reports=(p.reports||[]).filter(r=>r.status!=='已核对'),metrics=(p.metrics||[]).filter(m=>!m.verified),records=(p.directionRecords||[]).filter(r=>r.status!=='已核对');
  const referrals=(p.referrals||[]).filter(r=>r.status!=='已收到院方结果'),attention=due.some(q=>clinicalKinds.includes(q.kind));
  const requests=[...pendingSupportRequests(p,db),...tasks.filter(q=>['客户沟通','人工求助'].includes(q.kind))];
  const tags=[];if(requests.length)tags.push({label:'患者联系意愿',tone:'blue',key:'support'});if(attention)tags.push({label:'需优先跟进',tone:'orange',key:'attention'});if(overdue.length)tags.push({label:'随访 / 待办逾期',tone:'orange',key:'overdue'});if(reports.length||metrics.length||records.length)tags.push({label:'资料待核对',tone:'blue',key:'review'});if(referrals.length)tags.push({label:'转诊待跟进',tone:'blue',key:'referral'});if(followups.length)tags.push({label:'今日随访',tone:'',key:'followup'});
  const first=[...due].sort((a,b)=>(clinicalKinds.includes(b.kind)?1:0)-(clinicalKinds.includes(a.kind)?1:0)||a.due.localeCompare(b.due))[0];
  return {p,tasks,due,overdue,followups,requests,reports,metrics,records,referrals,attention,tags,first,priority:attention?0:overdue.length?1:reports.length||metrics.length||records.length?2:referrals.length?3:4};
 }).sort((a,b)=>a.priority-b.priority||(a.first?.due||'9999').localeCompare(b.first?.due||'9999')||clientName(a.p).localeCompare(clientName(b.p),'zh-CN'));
}
export function renderWorkDashboard(ps,db,today){
 const rows=workbenchPatients(ps,db,today),active=rows.filter(r=>r.tags.length||r.due.length),groups=[['support','患者联系意愿',active.filter(r=>r.requests.length).length,'chat'],['attention','优先跟进',active.filter(r=>r.attention).length,'alert'],['overdue','逾期待办',active.filter(r=>r.overdue.length).length,'clock'],['review','资料待核对',active.filter(r=>r.reports.length||r.metrics.length||r.records.length).length,'file'],['referral','转诊待跟进',active.filter(r=>r.referrals.length).length,'hospital']];
 const upcoming=rows.flatMap(r=>r.tasks.filter(q=>q.due>today).map(q=>({p:r.p,q}))).sort((a,b)=>a.q.due.localeCompare(b.q.due)).slice(0,5);
 return `<div class="pc-dashboard pc-list-page">
  <div class="pc-title"><h1>工作台</h1><div class="inline-actions"><a class="btn secondary" href="#followups/today">跟踪随访</a>${btn('新建客户','w-pc-client-new','primary')}</div></div>
  <div class="pc-list-filters"><label class="pc-filter-field"><span>客户</span><input id="work-search" aria-label="搜索待处理客户" placeholder="搜索姓名、管理方向"></label><label class="pc-filter-field"><span>事项</span><select id="work-filter" aria-label="筛选待处理客户"><option value="all">全部事项</option>${groups.map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label><div class="pc-list-context">${e(today)} · ${ps.length}位服务客户</div></div>
  <div class="pc-summary-filters">${groups.map(([key,label,count,ic])=>`<button class="pc-summary-filter" type="button" data-act="pc-work-filter" data-filter="${key}">${icon(ic,16)}<span>${label}</span><span>${count}人</span></button>`).join('')}</div>
  <section class="card work-list pc-list-section"><div class="pc-list-toolbar"><h3>待处理客户 <span class="work-count">${active.length}</span></h3></div>
   <div class="table-wrap"><table id="work-client-list" class="work-table pc-standard-list" data-ui-customer-columns data-ui-list><colgroup><col style="width:23%"><col style="width:22%"><col style="width:25%"><col style="width:16%"><col style="width:190px"></colgroup><thead><tr><th>客户</th><th>待处理事项</th><th>本次重点</th><th data-align="date">计划日期 / 负责人</th><th data-ui-operation>操作</th></tr></thead><tbody>${active.map(r=>{const p=r.p,topic=r.first?.reason||r.first?.title||(r.referrals.length?r.referrals[0].reason: r.reports.length?'报告原件与字段核对':'近期记录核对'),due=r.first?.due||r.referrals[0]?.appointment||'待安排';return `<tr data-ui-customer-id="${e(p.id)}" data-row-key="${e(p.id)}" data-work-row data-search="${e(productCopy(clientName(p))+' '+clientDirections(p).join(' '))}" data-kinds="${r.tags.map(t=>t.key).join(' ')}"><td><a class="pc-list-client" href="#client/${e(p.id)}/overview">${e(clientName(p))}</a><small class="block-muted">${clientAge(p)?e(clientAge(p))+' · ':''}${e(clientDirections(p).join('、'))}</small></td><td><div class="work-tags">${r.tags.map(t=>badge(t.label,t.tone)).join('')}</div></td><td class="work-topic">${e(topic)}</td><td data-align="date">${e(due)}<small class="block-muted">${e(r.first?.owner||p.manager)}</small></td><td data-ui-operation><div class="inline-actions">${r.requests.length?btn('查看联系意愿','pc-client-support','text-button',`data-pid="${e(p.id)}"`):''}${r.followups.length?`<a class="text-button" href="#followups/task/${e(r.followups[0].id)}">开始随访</a>`:r.first?btn('处理事项','w-queue','text-button',`data-pid="${e(p.id)}" data-id="${e(r.first.id)}"`):`<a class="text-button" href="#client/${e(p.id)}/${r.referrals.length?'plan':'details'}">查看事项</a>`}<a class="text-button" href="#client/${e(p.id)}/overview">查看档案</a></div></td></tr>`;}).join('')}</tbody></table></div><div id="work-empty" class="empty" ${active.length?'hidden':''}><h3>暂无待处理事项</h3></div>
  </section>
  <section class="card work-upcoming pc-list-section"><div class="pc-list-toolbar"><h3>后续安排 <span class="work-count">${upcoming.length}</span></h3><a href="#followups/week" class="text-button">查看本周</a></div><div class="table-wrap"><table id="work-upcoming-list" class="pc-standard-list" data-ui-customer-columns data-ui-list><thead><tr><th data-align="date">计划日期</th><th>客户</th><th>管理方向 / 事项</th><th>负责人</th><th data-ui-operation>操作</th></tr></thead><tbody>${upcoming.map(({p,q})=>`<tr data-ui-customer-id="${e(p.id)}" data-row-key="${e(q.id)}"><td data-align="date">${e(q.due)}</td><td>${e(clientName(p))}</td><td>${e(pcArchiveDirection(q.direction)?.name||q.kind)}</td><td>${e(q.owner)}</td><td data-ui-operation><a class="text-button" href="#client/${e(p.id)}/overview">查看档案</a></td></tr>`).join('')}</tbody></table></div>${upcoming.length?'':'<p class="empty">暂无后续安排</p>'}</section>
 </div>`;
}
export function filterWorkDashboard(filter){
 const select=document.querySelector('#work-filter');if(!select)return;if(filter)select.value=filter;
 const search=(document.querySelector('#work-search')?.value||'').trim();let visible=0;
 document.querySelectorAll('[data-work-row]').forEach(row=>{const show=(!search||row.dataset.search.includes(search))&&(select.value==='all'||row.dataset.kinds.split(' ').includes(select.value));row.hidden=!show;if(show)visible++;});
 const empty=document.querySelector('#work-empty');if(empty)empty.hidden=visible>0;
 document.querySelectorAll('[data-act="pc-work-filter"]').forEach(el=>el.classList.toggle('selected',el.dataset.filter===select.value));
}
