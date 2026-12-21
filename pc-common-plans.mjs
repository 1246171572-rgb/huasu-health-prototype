import {e,btn,badge,icon,empty} from './ui.mjs?v=20261028c';
import {MANAGEMENT_DIRECTIONS,FIVE_HIGH_NAMES} from './focus-model.mjs?v=20261028c';
import {templateCallable} from './configuration-model.mjs?v=20261028c';
import {GUIDANCE_DOMAINS,guidanceFor} from './pc-guidance-content.mjs?v=20261028c';

const list=value=>Array.isArray(value)?value:[];
const planRoute=(id,domain='')=>'#care/templates/'+encodeURIComponent(id)+(domain?'?domain='+encodeURIComponent(domain):'');
const directionOrder=['高血压','高血脂','高血糖','高尿酸','高同型半胱氨酸血症','体重管理','睡眠管理','疼痛管理'];
function templatesFor(db,direction){
 return list(db.templates).filter(t=>t.direction===direction&&t.status!=='已撤回').sort((a,b)=>{
  const rank=t=>(templateCallable(t)?4:0)+(t.status==='已审核'?2:0)+(t.monitorItems?.length&&t.interventions?3:0);
  return rank(b)-rank(a)||Number(b.version||1)-Number(a.version||1);
 });
}
function availableTemplate(db,direction){return templatesFor(db,direction)[0]||null;}
const bullets=values=>list(values).length?`<ul>${values.map(value=>`<li>${e(value)}</li>`).join('')}</ul>`:'';
const reviewOf=(template,content)=>content.reviewStatus||template?.professionalReview||(template?.demo?'待专业审核':template?.status)||'待专业审核';
const chooseButton=t=>t?btn('用于客户','w-care-template-choose','primary',`data-id="${e(t.id)}"${templateCallable(t)?'':' disabled'}`):'<button class="btn primary" type="button" disabled>暂无可选版本</button>';

export function renderCommonPlanLibrary(db,route='care/templates'){
 const [path,query='']=String(route).split('?'),params=new URLSearchParams(query);
 const id=path.split('/')[2]||'',direction=MANAGEMENT_DIRECTIONS.find(d=>d.id===id);
 if(id&&!direction)return `<div class="pc-title"><h1>通用方案</h1><a class="btn secondary" href="#care/templates">返回方案库</a></div>${empty('方案不存在')}`;
 return direction?renderPlanDetail(db,direction,params.get('domain')||''):renderLibrary(db);
}

function renderLibrary(db){
 const directions=[...MANAGEMENT_DIRECTIONS].sort((a,b)=>directionOrder.indexOf(a.name)-directionOrder.indexOf(b.name));
 return `<div class="common-plan-library"><div class="pc-title"><div><h1>通用方案库</h1></div><span class="small">${directions.length} 个管理方向 · ${GUIDANCE_DOMAINS.length} 个指导领域</span></div>
 <div class="common-library-navigation"><a class="active" href="#care/templates">通用方案</a><a href="#care/plan">个人方案</a><a href="#care/service">院方与服务</a></div>
 ${[['五高管理',directions.filter(d=>FIVE_HIGH_NAMES.includes(d.name))],['专项管理',directions.filter(d=>!FIVE_HIGH_NAMES.includes(d.name))]].map(([group,items])=>`<section class="common-library-group"><div class="common-group-heading"><h2>${group}</h2><span>${items.length} 个方向</span></div><div class="common-plan-grid">${items.map(d=>libraryCard(db,d)).join('')}</div></section>`).join('')}</div>`;
}

function libraryCard(db,direction){
 const t=availableTemplate(db,direction.name),content=guidanceFor(direction.name),review=reviewOf(t,content);
 return `<article class="common-plan-card"><div class="common-plan-card-heading"><span class="common-plan-symbol">${icon(direction.id==='sleep'?'sun':direction.id==='weight'?'scale':direction.id==='pain'?'shield':'heart',22)}</span>${badge(review,review==='已审核'?'':'orange')}</div>
 <a class="common-plan-card-title" href="${planRoute(direction.id)}"><h3>${e(direction.name)}</h3></a><p class="common-plan-card-goal">${e(t?.goal||content.goal||'持续跟踪个人目标、执行反馈与阶段变化')}</p>
 <div class="common-domain-tags">${list(content.domains).map(d=>`<span>${e(d.title||d.label)}</span>`).join('')}</div>
 <div class="common-plan-card-meta"><span>内容 v${e(content.version||'1.0')}</span><span>${t?'方案 v'+e(t.version||1):'待发布'}</span></div>
 <div class="common-plan-card-actions"><a class="btn secondary" href="${planRoute(direction.id)}">完整方案 ${icon('arrow',15)}</a>${chooseButton(t)}</div></article>`;
}

function renderPlanDetail(db,direction,selected){
 const content=guidanceFor(direction.name),templates=templatesFor(db,direction.name),t=templates[0],review=reviewOf(t,content);
 const allDomains=list(content.domains),domainExists=allDomains.some(d=>d.id===selected),visible=domainExists?allDomains.filter(d=>d.id===selected):allDomains;
 const sourceRefs=[...list(content.sources),...list(t?.sourceRefs)],sources=[...new Map(sourceRefs.map(s=>[s.url||s.title,s])).values()];
 return `<div class="common-plan-detail"><a class="text-button common-plan-back" href="#care/templates">${icon('back',15)}通用方案库</a>
 <div class="pc-title"><div><h1>${e(direction.name)}通用健管方案</h1><div class="common-detail-metadata">${badge(review,review==='已审核'?'':'orange')}<span>内容 v${e(content.version||'1.0')}</span>${t?`<span>方案 v${e(t.version||1)}</span>`:''}</div></div>${chooseButton(t)}</div>
 <div class="common-detail-overview"><div><small>管理目标</small><strong>${e(t?.goal||content.goal||'围绕个人目标开展综合健康管理')}</strong></div><div><small>记录与跟进安排</small><span>${e(t?.recordFrequency||'按个人安排确认')}<br>${e(t?.frequency||'随访频次待确认')}</span></div></div>
 <div class="common-detail-layout"><nav class="common-domain-navigation" aria-label="方案指导领域"><a href="${planRoute(direction.id)}" class="${!domainExists?'active':''}">完整方案 <span>${allDomains.length}</span></a>${GUIDANCE_DOMAINS.map((domain,i)=>`<a href="${planRoute(direction.id,domain.id)}" class="${domain.id===selected?'active':''}"><span>${String(i+1).padStart(2,'0')}</span>${e(domain.title)}</a>`).join('')}<div class="common-nav-source">${list(content.referenceNames).slice(0,3).map(name=>`<span>${e(name)}</span>`).join('')}</div></nav>
 <div class="common-guidance-sections">${visible.map(domain=>guidanceSection(domain,allDomains.indexOf(domain))).join('')}
 <section class="card common-guidance-source"><div class="card-heading"><h3>依据与版本</h3>${badge(review,review==='已审核'?'':'orange')}</div>
 <div class="common-source-versions"><span>指导内容 v${e(content.version||'1.0')}</span>${t?`<span>方案 ${e(t.name)} · v${e(t.version||1)}</span>`:''}</div>
 ${list(content.referenceNames).length?`<ul>${content.referenceNames.map(name=>`<li>${e(name)}</li>`).join('')}</ul>`:''}
 ${sources.map(source=>`<div class="common-source-row"><strong>${e(source.title)}</strong>${source.id?`<span>${e(source.id)}</span>`:''}${source.page?`<small>${e(source.page)}</small>`:''}${/^https?:\/\//.test(source.url||'')?`<a href="${e(source.url)}" target="_blank" rel="noopener">查看原文 ${icon('arrow',13)}</a>`:''}</div>`).join('')}
 </section>${templates.length>1?`<details class="card common-plan-versions"><summary>其他可选版本（${templates.length-1}）</summary>${templates.slice(1).map(other=>`<div class="common-version-row"><div><strong>${e(other.name)}</strong><small>v${e(other.version||1)} · ${e(other.professionalReview||other.status)}</small></div>${chooseButton(other)}</div>`).join('')}</details>`:''}
 </div></div></div>`;
}

function guidanceSection(domain,index){
 return `<section class="card common-guidance-section"><div class="common-guidance-section-heading"><span>${String(index+1).padStart(2,'0')}</span><div><h2>${e(domain.title||domain.label)}</h2><p>${e(domain.goal||'')}</p></div></div>
 <div class="common-guidance-actions"><h4>指导内容</h4>${bullets(domain.actions)}</div>
 <div class="common-guidance-details"><div><h4>跟踪观察</h4>${bullets(domain.monitoring)}</div><div><h4>个体确认项</h4>${bullets(domain.personalFields)}</div></div>
 ${list(domain.adaptation).length?`<div class="common-guidance-adaptation"><strong>个体适配</strong>${bullets(domain.adaptation)}</div>`:''}</section>`;
}
