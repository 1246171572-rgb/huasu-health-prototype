import * as serviceConfiguration from './pc-prototype-archive.mjs';
const getStandardPrototype=(...args)=>serviceConfiguration.getStandardPrototype(...args);
const getServicePrototypeSettings=()=>serviceConfiguration.getServicePrototypeSettings?.()||{tiers:[],stages:[],scenes:[],tools:[],roles:[]};
import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {getTemplates,catalogue} from './archive-indicator-config-model.mjs';
import {clientArchiveTemplates} from './pc-indicator-fields.mjs';
import {currentPlanProgress,existingPlanRows} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {pcDisplayNumber,pcDisplayCycle,pcDisplayText,pcDisplayField} from './pc-display-labels.mjs';
import {clientDisplayRows} from './pc-core-display-fixtures.mjs';
const KEY='huasuo-pc-plan-prototype-v1';
const definitions={
 source:{title:'标准来源与版本',fields:['标准方案ID','标准方案名称','标准版本','采用日期|date','适用管理方向','已有类别','客群分层','管理阶段','服务群组']},
 execution:{title:'完整执行计划',fields:['计划事项ID','服务节点ID','标准方案ID','标准版本','服务群组','客群分层','阶段','适用月份','适用周次','计划日期|date','计划时间|time','相对周期','行动内容|textarea','应提交记录|textarea','适用表单ID','字段引用','填写要求|textarea','记录角色','频次','负责人','方式','执行工具','责任岗位','来源','已有适用限制|textarea']},
 followup:{title:'主动随访计划',fields:['计划节点ID','服务节点ID','标准方案ID','标准版本','服务群组','客群分层','阶段','适用月份','适用周次','联系日期|date','联系时间|time','相对周期','真人负责人','联系对象','联系方式','要了解的情况|textarea','支持内容|textarea','应留记录|textarea','下次约定要求|textarea','上次实际联系引用','执行工具','责任岗位','来源']},
 service:{title:'服务包与已购权益',fields:['服务包ID','服务包名称','服务包版本','服务性质|grade','提供方','购买时组成快照|textarea','权益引用','服务项目','总次数|number','已用次数|number','剩余次数|number','有效期开始|date','有效期结束|date','来源订单','外部院方入口|url']},
 schedule:{title:'逐次非医疗服务安排',fields:['安排编号','执行计划事项ID','服务包ID','权益引用','服务项目','安排日期|date','安排时间|time','计划结束|datetime-local','实际开始|datetime-local','实际结束|datetime-local','服务地点','服务人员','服务方式','本次服务内容|textarea','实际服务记录引用','权益使用记录引用','已有状态']},
 adjustment:{title:'个人微调对照',fields:['调整编号','标准方案ID','标准版本','计划事项／节点ID','调整字段','标准默认值|textarea','本人调整值|textarea','调整依据|textarea','提出者','提出时间|datetime-local','确认范围|textarea','真人确认人','真人确认时间|datetime-local','确认状态|confirmation','历史版本']},
 versions:{title:'草稿与确认记录',fields:['方案ID','个人草稿版本','对客确认版本','版本状态|confirmation','确认范围|textarea','真人确认人','真人确认时间|datetime-local','交付版本','交付时间|datetime-local','交付渠道','备注|textarea']},
 progress:{title:'方案进度与每日安排',fields:['阶段','适用月份','适用周次','安排日期|date','执行计划事项ID','当日应做内容|textarea','应提交记录|textarea','实际执行记录引用','实际联系记录引用','实际服务记录引用','已有完成情况','本人困难反馈|textarea']}
};
const operations={'personal-execution':'execution','personal-followup':'followup','service-schedule':'schedule'};
const split=f=>{const [label,type='text']=f.split('|');return {label,type};};
const button=(text,kind,action='new',index='')=>`<button type="button" class="${action==='new'?'btn secondary':'text-button'}" data-care-proto="${action}" data-kind="${kind}" data-index="${index}">${e(text)}</button>`;
const toolbarButton=(...args)=>button(...args).replace('class="text-button"','class="btn secondary"');
const technicalField=f=>/ID|版本|引用|来源订单|标准方案名称/.test(split(f).label)||split(f).label==='来源';
const visibleKinds=kinds=>kinds.filter(k=>definitions[k]&&!['source','versions'].includes(k));
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return {};}}
function write(all){localStorage.setItem(KEY,JSON.stringify(all));}
function params(route){return new URLSearchParams(route.split('?')[1]||'');}
function scopeFor(route,context){
 const path=route.split('?')[0],parts=path.split('/'),query=params(route);
 let pid=parts[0]==='client'?decodeURIComponent(parts[1]||''):parts[0]==='care'&&parts[1]==='record'?decodeURIComponent(parts[2]||''):query.get('customer')||'';
 let p=context.patients.find(p=>p.id===pid);
 if(!p&&pid)return null;
 if(!p){pid=context.patients[0]?.id||'';p=context.patients[0];}
 let cid=parts[0]==='care'&&parts[1]==='record'?decodeURIComponent(parts[3]||''):query.get('cycle')||p?.cycle?.id||'';
 const entry=existingPlanRows(context.patients).find(r=>r.patientId===pid&&r.cycleId===cid);
 if(parts[0]==='care'&&parts[1]==='record'&&!entry)return null;
 const cycle=entry?.cycle||p?.cycle||{};
 return {pid,cid,p,cycle,key:JSON.stringify([pid,cid])};
}
function bucket(scope){return read()[scope.key]||{};}
function standardRows(scope){const sources=bucket(scope).source||clientArchiveTemplates(scope.p).map(t=>({'标准方案ID':t.id,'标准版本':t.version}));return sources.map(row=>({row,plan:getStandardPrototype(row['标准方案ID'],row['标准版本'])}));}
function dataRows(scope,kind){const saved=bucket(scope)[kind];if(saved)return saved;
 if(kind==='versions'){const entry=existingPlanRows([scope.p]).find(r=>r.cycleId===scope.cid);return (entry?.versions||[]).map(r=>({'方案ID':r.planId||'','个人草稿版本':r.version,'对客确认版本':r.version,'版本状态':r.status||'','确认范围':r.content||'','真人确认人':r.author||'','真人确认时间':r.date||'','交付版本':r.version,'备注':r.source||''}));}
 if(kind==='schedule')return clientDisplayRows(scope.p,'appointments').map(r=>({'安排编号':r.id,'服务项目':r.service,'安排日期':r.date?.slice(0,10)||'','安排时间':r.date?.slice(11,16)||'','计划结束':r.plannedEnd||'','实际开始':r.actualStart||'','实际结束':r.actualEnd||'','服务地点':r.location,'服务人员':r.staff,'服务方式':'到店沟通','本次服务内容':r.note,'已有状态':r.status}));
 if(kind==='progress')return [{'阶段':getServicePrototypeSettings().stages[0]?.name||'','安排日期':'2026-11-07','当日应做内容':'按已有个人方案记录三餐、日常活动和本人感受','应提交记录':'日常填写内容及本人执行反馈','已有完成情况':'已记录','本人困难反馈':'外出时希望先拍照、稍后补记'}];
 if(kind==='source')return clientArchiveTemplates(scope.p).map(t=>({'标准方案ID':t.id,'标准方案名称':t.name,'标准版本':t.version,'适用管理方向':catalogue.directions.find(d=>d.id===t.directionId)?.name||t.directionId,'已有类别':t.variant}));
 if(kind==='execution'||kind==='followup')return standardRows(scope).flatMap(({row,plan})=>(plan[kind]||[]).map(n=>{
  const common={'服务节点ID':n.sourceNodeId||n.nodeId||n.itemId||n.id,'标准方案ID':row['标准方案ID'],'标准版本':row['标准版本'],'服务群组':n.sceneName||n.scene||'','客群分层':Array.isArray(n.tiers)?n.tiers.join('、'):n.tiers||n.tier||'','阶段':n.stage||'','适用周次':n.week||'','相对周期':n.relativeTime||n.timePoint||n.range||'','执行工具':n.tool||n.tools||n.mode||'','责任岗位':n.role||n.owner||'','来源':n.source||''};
  return kind==='execution'?{...common,'计划事项ID':n.itemId||n.id,'行动内容':n.action||n.content||'','应提交记录':n.records||n.fieldRefs||'','适用表单ID':n.formId||'','字段引用':n.fieldRefs||'','填写要求':n.requirements||'','记录角色':n.role||'','频次':n.frequency||'','负责人':n.responsible||'','方式':n.method||'','已有适用限制':n.limits||n.boundaryNote||''}:{...common,'计划节点ID':n.nodeId||n.id,'真人负责人':n.responsible||'','联系对象':n.target||'','联系方式':n.method||n.tool||'','要了解的情况':n.understand||n.action||n.content||'','支持内容':n.support||n.action||'','应留记录':n.records||'','下次约定要求':n.nextAgreement||''};
 }));
 return [];
}
function section(scope,kind,readonly=false){
 const d=definitions[kind],rows=dataRows(scope,kind),fields=d.fields.filter(f=>!technicalField(f));
 return `<section class="card pc-list-section" data-care-section="${kind}"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>${d.title}</h2><span class="pc-list-count">共${rows.length}条</span></div>${readonly?'':button('新增',kind)}</div><div class="table-wrap"><table class="pc-standard-list" style="min-width:${fields.reduce((n,f)=>n+(split(f).type==='number'?112:/日期|时间/.test(f)?136:split(f).type==='textarea'?280:180),180)}px" data-ui-customer-scoped data-ui-list="care-prototype-${e(scope.key)}-${kind}" aria-label="${d.title}"><thead><tr>${fields.map(f=>`<th${/次数/.test(f)?' data-ui-number':''}>${e(split(f).label)}</th>`).join('')}${readonly?'':'<th data-ui-operation>操作</th>'}</tr></thead><tbody>${rows.map((r,i)=>`<tr data-row-key="${kind}-${i}" data-ui-customer-id="${e(scope.pid)}">${fields.map(f=>`<td>${e(pcDisplayField(split(f).label,r[split(f).label]??'—'))}</td>`).join('')}${readonly?'':`<td><div class="inline-actions">${button('详情',kind,'view',i)}${button('编辑',kind,'edit',i)}${button('更多',kind,'more',i)}</div></td>`}</tr>`).join('')}</tbody></table></div></section>`;
}
function planMeta(scope){const b=bucket(scope),c=scope.cycle;return {'方案ID':b.meta?.['方案ID']||c.planId||'','方案名称':c.template||'','管理方向':(c.directions||[]).join('、'),'已有类别':c.category||'','客群分层':'','管理阶段':'','服务群组':'','开始日期':c.start||'','计划结束日期':c.end||'','周期状态':c.state||'','个人草稿版本':c.version||'','对客确认版本':'','本轮目标与安排':c.goal||'','记录频次':c.recordFrequency||'','随访频次':c.frequency||'','下次随访日期':c.nextFollowup||'','下次复评日期':c.review||'','已有干预安排':c.domains||'',...b.meta};}
function contextCard(scope){
 const values=planMeta(scope),progress=currentPlanProgress(scope.p,scope.cycle);
 const start=String(progress?.startDate||values['开始日期']||'').slice(0,10),end=String(progress?.endDate||values['计划结束日期']||'').slice(0,10);
 const progressDate=progress?new Date(progress.start+(progress.currentDay-1)*86400000).toISOString().slice(0,10):'';
 const days=value=>value==null?'—':value+'天';
 return `<section class="card pc-plan-context"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>${e(pcDisplayText(values['方案名称']||'本期个人方案'))}</h2><span class="pc-list-count">${e(pcDisplayCycle(scope.cycle))}</span></div><div class="inline-actions">${toolbarButton('方案资料','meta','view')}${toolbarButton('编辑方案资料','meta')}</div></div><div class="grid3" data-plan-period-summary>${[['方案开始',start],['方案结束',end],['展示日期',progressDate],['总周期天数',days(progress?.duration)],['经过天数',days(progress?.currentDay)],['剩余天数',days(progress?.remaining)]].map(([label,value])=>'<div class="field"><span>'+label+'</span><div class="pca-value">'+e(value||'—')+'</div></div>').join('')}</div></section>`;
}
function planTools(scope){const panel=document.querySelector('[data-care-prototype-panel]'),confirmed=panel?.querySelector('[data-care-confirmed-content]'),view=confirmed?.querySelector('[data-act="pc-client-publication-view"]')?.outerHTML.replace('查看确认版本','查看已确认方案')||'',confirm=confirmed?.querySelector('[data-act="pc-client-care-draft"]')?.outerHTML||'';modal('方案操作',`<div class="inline-actions mb">${toolbarButton('编辑方案资料','meta')}<button type="button" class="btn secondary" data-act="pc-client-professional-archive" data-pid="${e(scope.pid)}">档案表单</button><button type="button" class="btn secondary" data-act="pc-client-templates" data-pid="${e(scope.pid)}">适用标准模板</button>${view}${confirm}</div>`);}
function scopeSelector(scope,context){return `<section class="card"><div class="grid3">${select('客户','care-customer',context.patients.map(p=>[p.id,p.name+' · '+pcDisplayNumber(p.id)]),scope.pid)}${select('管理周期','care-cycle',existingPlanRows(context.patients).filter(r=>r.patientId===scope.pid).map(r=>[r.cycleId,pcDisplayCycle(r.cycle)]),scope.cid)}<div class="field"><span>页面</span><a class="btn secondary" href="#care/record/${encodeURIComponent(scope.pid)}/${encodeURIComponent(scope.cid)}">打开本期完整方案</a></div></div></section>`;}

const sectionLabels={source:'标准来源',execution:'执行计划',followup:'随访计划',service:'服务权益',schedule:'逐次安排',adjustment:'个人微调',versions:'确认版本',progress:'方案进度',archive:'档案表单'};
function careSection(route,kinds){const selected=params(route).get('section');return kinds.includes(selected)?selected:kinds[0];}
function unifiedCare(scope,kinds,route){const businessKinds=visibleKinds(kinds),selected=params(route).get('section'),all=businessKinds.flatMap(kind=>dataRows(scope,kind).map((row,index)=>({kind,row,index})));const filters=[{key:'kind',label:'记录分类',options:[['','全部'],...businessKinds.map(k=>[k,sectionLabels[k]])],selected:businessKinds.includes(selected)?selected:''},{key:'stage',label:'阶段',options:[['','全部'],...[...new Set(all.map(({row})=>row['阶段']||row['管理阶段']).filter(Boolean))].map(v=>[v,pcDisplayText(v)])]},{key:'recordStatus',label:'记录状态',options:[['','全部'],...[...new Set(all.map(({row})=>row['确认状态']||row['已有状态']||row['已有完成情况']).filter(Boolean))].map(v=>[v,pcDisplayText(v)])]}];
 const cell=v=>e(pcDisplayText(v||'—'));
 return `<section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>个人方案明细</h2><span class="pc-list-count">共${all.length}条</span></div><div class="inline-actions"><button type="button" class="btn primary" data-care-proto="choose-kind" data-kind="execution">新增明细</button>${/^client\/[^/]+\/plan$/.test(route.split('?')[0])?toolbarButton('方案资料','meta','view')+toolbarButton('全案预览','preview','view')+toolbarButton('更多','plan-tools','view'):''}</div></div><div class="table-wrap"><table class="pc-standard-list" style="min-width:1500px" data-ui-status-filter="off" data-ui-customer-scoped data-ui-list="care-unified-${e(scope.key)}" data-ui-filters="${e(JSON.stringify(filters))}"><thead><tr>${['记录分类','项目／事项','阶段','群组／客群','计划日期／相对周期','负责人／岗位','状态','内容／调整摘要','操作'].map(label=>`<th${label==='操作'?' data-ui-operation':''}>${label}</th>`).join('')}</tr></thead><tbody>${all.map(({kind,row:r,index})=>`<tr data-ui-customer-id="${e(scope.pid)}" data-row-key="${e(JSON.stringify([scope.pid,scope.cid,kind,index]))}" data-ui-filter-values="${e(JSON.stringify({kind,stage:r['阶段']||r['管理阶段']||'',recordStatus:r['确认状态']||r['已有状态']||r['已有完成情况']||''}))}"><td>${sectionLabels[kind]}</td><td>${cell(r['服务项目']||r['服务包名称']||r['行动内容']||r['要了解的情况']||r['调整字段']||r['当日应做内容']||definitions[kind].title)}</td><td>${cell(r['阶段']||r['管理阶段'])}</td><td>${cell(r['服务群组'])}<small>${cell(r['客群分层'])}</small></td><td>${cell(r['计划日期']||r['联系日期']||r['安排日期']||r['相对周期'])}</td><td>${cell(r['负责人']||r['真人负责人']||r['服务人员']||r['真人确认人']||r['责任岗位'])}</td><td>${cell(r['确认状态']||r['已有状态']||r['已有完成情况'])}</td><td>${cell(r['行动内容']||r['要了解的情况']||r['支持内容']||r['本人调整值']||r['购买时组成快照']||r['当日应做内容']||r['确认范围'])}</td><td data-ui-operation><div class="inline-actions">${button('详情',kind,'view',index)}${button('编辑',kind,'edit',index)}${button('更多',kind,'more',index)}</div></td></tr>`).join('')}</tbody></table></div></section>`;
}
function workArea(scope,kinds,route=location.hash.slice(1)){return `<div data-care-prototype-scope="${e(scope.key)}" data-care-kinds="${e(kinds.join(','))}">${unifiedCare(scope,kinds,route)}</div>`;}
export function renderCarePrototype(route,context){
 const path=route.split('?')[0],key=path.replace('page-requirements/',''),kind=operations[key];
 if(!kind)return null;
 const scope=scopeFor(route,context);if(!scope)return '<section class="card">当前客户范围内无此方案。</section>';
 const from=params(route).get('from')||'care/plan';
 return `<div class="pc-title"><h1>${definitions[kind].title}</h1><a class="btn secondary" href="#${e(from)}">返回</a></div>${scopeSelector(scope,context)}${contextCard(scope)}${workArea(scope,[kind],route)}`;
}
const metaFields=['方案ID','方案名称','管理方向','已有类别','客群分层','管理阶段','服务群组','开始日期|date','计划结束日期|date','周期状态','个人草稿版本','对客确认版本','本轮目标与安排|textarea','记录频次','随访频次','下次随访日期|date','下次复评日期|date','已有干预安排|textarea'];
function control(f,value='',readonly=false){const {label,type}=split(f);let html;
 if(technicalField(f))return `<input type="hidden" name="${e(label)}" value="${e(value)}">`;
 if(readonly)return '<label class="field"'+(type==='textarea'?' style="grid-column:1/-1"':'')+'><span>'+e(label)+'</span><div class="pca-value">'+e(pcDisplayField(label,value||'—'))+'</div></label>';
 if(/编号/.test(label))return `<input type="hidden" name="${e(label)}" value="${e(value)}"><label class="field"><span>${e(label)}</span><div class="pca-value">${e(value?pcDisplayNumber(value):'—')}</div></label>`;
 if(type==='confirmation')html=select(label,label,['','草稿','待确认','已确认','已撤回'],value);
 else if(type==='grade')html=select(label,label,['','非医疗级','医疗级（外部院方）'],value);
 else if(['阶段','管理阶段','客群分层','服务群组','执行工具','责任岗位'].includes(label)){const settings=getServicePrototypeSettings(),key=({'阶段':'stages','管理阶段':'stages','客群分层':'tiers','服务群组':'scenes','执行工具':'tools','责任岗位':'roles'})[label];const names=(settings[key]||[]).map(r=>r.name||r.id);html=select(label,label,[['','请选择'],...[...new Set([...names,...(value?[value]:[])])].map(v=>[v,pcDisplayText(v)])],value);}
 else html=field(label,label,value,type);
 if(type==='textarea')html=html.replace('class="field"','class="field" style="grid-column:1/-1"');
 return html.replace(/name="([^"]+)"/g,'name="$1" data-prototype-field="care.'+e(label)+'"');
}
function openEditor(scope,kind,mode,index,refresh){
 const d=definitions[kind],list=kind==='meta'?[]:dataRows(scope,kind),source=kind==='meta'?planMeta(scope):list[index]||{},readonly=mode==='view';
 if(kind==='preview'){modal('个人方案全案预览',`<div class="stack"><section class="card"><div class="grid2">${metaFields.map(f=>control(f,planMeta(scope)[split(f).label]||'',true)).join('')}</div></section>${visibleKinds(Object.keys(definitions)).map(k=>section(scope,k,true)).join('')}<button type="button" class="btn secondary" data-act="pc-client-professional-archive" data-pid="${e(scope.pid)}">查看11部分适用记录表</button></div>`);return;}
 const fields=kind==='meta'?metaFields:d.fields;
 modal((readonly?'查看':mode==='copy'?'复制':mode==='new'?'新增':'编辑')+(d?.title||'方案资料'),`<form data-care-prototype-form><div class="grid2">${kind==='adjustment'?'<section class="card" style="grid-column:1/-1"><div class="grid2"><div><h3>标准默认安排</h3><pre>'+e(source['标准默认值']||'—')+'</pre></div><div><h3>本人的调整安排</h3><pre>'+e(source['本人调整值']||'—')+'</pre></div></div></section>':''}${fields.map(f=>control(f,source[split(f).label]??'',readonly)).join('')}</div><div class="form-actions">${readonly?'':'<button type="submit" class="btn primary">保存草稿</button>'}<button type="button" class="btn secondary" data-care-cancel>${readonly?'关闭':'取消'}</button></div></form>`);
 const form=document.querySelector('[data-care-prototype-form]');form.querySelector('[data-care-cancel]').onclick=closeModal;
 form.onsubmit=event=>{event.preventDefault();event.stopPropagation();const values=Object.fromEntries(new FormData(form));const all=read(),b=all[scope.key]||{};
 if(kind==='meta')b.meta=values;else{const next=[...list];if(mode==='edit')next[index]=values;else next.push(values);b[kind]=next;}
 all[scope.key]=b;write(all);closeModal();refresh();toast('已保存');};
 const sourceSelect=form.querySelector('[name="标准方案ID"]');if(sourceSelect&&!readonly)sourceSelect.onchange=()=>{const t=getTemplates().find(t=>t.id===sourceSelect.value);for(const [k,v] of Object.entries({'标准方案名称':t?.name||'','标准版本':t?.version||''})){if(form.elements.namedItem(k))form.elements.namedItem(k).value=v;}};
}
export function mountCarePrototype(root,route,context){
 const path=route.split('?')[0],care=path==='care'||path==='care/plan'||path.startsWith('care/record/')||/^client\/[^/]+\/plan$/.test(path),operation=!!operations[path.replace('page-requirements/','')];
 if(!care&&!operation)return false;
 let scope=scopeFor(route,context);if(!scope)return true;
 const host=root.querySelector('.pc-content');
 if(host.querySelector('[data-client-independent-document]'))return true;
 if(/^client\/[^/]+\/plan$/.test(path)&&host.querySelector('[data-client-document-view="plan"]'))return true;
 if(care&&path!=='care'&&path!=='care/plan'&&!host.querySelector('[data-care-prototype-scope]')){
  const clientPlan=/^client\/[^/]+\/plan$/.test(path),kinds=visibleKinds(Object.keys(definitions));
  if(path.startsWith('care/record/'))host.querySelectorAll('.pc-business-list').forEach(node=>node.remove());
  const panel=document.createElement('div');panel.className=clientPlan?'pc-client-workspace-body pc-client-plan-workspace':'stack mt';panel.dataset.carePrototypePanel='';panel.innerHTML=(clientPlan?'':contextCard(scope))+workArea(scope,kinds,route);
  const clientHost=host.querySelector('.pc-client-archive'),nav=clientHost?.querySelector(':scope > nav.tabs'),anchor=nav||host.querySelector('.pca-client-heading');if(anchor)anchor.insertAdjacentElement('afterend',panel);else host.append(panel);
  if(clientPlan&&clientHost){const confirmed=document.createElement('div');confirmed.dataset.careConfirmedContent='';confirmed.hidden=true;clientHost.querySelectorAll(':scope > [data-client-plan-confirmed-summary]').forEach(node=>confirmed.append(node));panel.append(confirmed);clientHost.querySelectorAll(':scope > .pca-archive-layout,:scope > .pca-template-strip,:scope > section.pc-list-panel').forEach(node=>node.remove());}

 }
 if((path==='care'||path==='care/plan')&&!host.querySelector('[data-care-new-plan]')){const toolbar=host.querySelector('.pc-list-toolbar');toolbar?.insertAdjacentHTML('beforeend','<button type="button" class="btn primary" data-care-new-plan>整理个人方案</button>');host.querySelector('[data-care-new-plan]')?.addEventListener('click',()=>{modal('选择客户与管理周期',scopeSelector(scope,context));const modalHost=document.querySelector('#modal-root');const customer=modalHost.querySelector('[name="care-customer"]'),cycle=modalHost.querySelector('[name="care-cycle"]'),link=modalHost.querySelector('a');const update=()=>{const pid=customer.value;link.href='#care/record/'+encodeURIComponent(pid)+'/'+encodeURIComponent(cycle.value||'');};customer.onchange=()=>{cycle.innerHTML=existingPlanRows(context.patients).filter(r=>r.patientId===customer.value).map(r=>'<option value="'+e(r.cycleId)+'">'+e(pcDisplayCycle(r.cycle))+'</option>').join('');update();};cycle.onchange=update;link.addEventListener('click',closeModal);});}
 const refresh=()=>{const area=host.querySelector('[data-care-prototype-scope]');if(area)area.outerHTML=workArea(scope,(area.dataset.careKinds||'execution').split(','),route);enhancePcUi(root);};
 host.querySelector('[name="care-customer"]')?.addEventListener('change',event=>{const p=context.patients.find(p=>p.id===event.target.value);location.hash='care/plan?customer='+encodeURIComponent(p.id)+'&cycle='+encodeURIComponent(p.cycle?.id||'');});
 host.querySelector('[name="care-cycle"]')?.addEventListener('change',event=>{location.hash='care/plan?customer='+encodeURIComponent(scope.pid)+'&cycle='+encodeURIComponent(event.target.value);});
 host.querySelectorAll('table[data-ui-list="pc-personal-plans"] tbody tr[data-row-key]').forEach(tr=>{let id;try{id=JSON.parse(tr.dataset.rowKey);}catch{return;}const pid=id[0],cid=id[1];const headers=[...tr.closest('table').tHead.rows[0].cells].map(th=>th.textContent.trim());for(const [label,kind,linkText] of [['每日执行关联','execution','查看每日安排'],['逐次服务安排','schedule','查看逐次排期']]){const i=headers.findIndex(h=>h.startsWith(label));if(i>=0){const th=tr.closest('table').tHead.rows[0].cells[i];th.textContent=label;th.removeAttribute('data-framework-gap');tr.cells[i].innerHTML=`<a class="text-button" href="#care/record/${encodeURIComponent(pid)}/${encodeURIComponent(cid)}?section=${kind}">${linkText}</a>`;}}});
 if(host.dataset.carePrototypeBound!==route){host.dataset.carePrototypeBound=route;const handle=event=>{const b=event.target.closest('[data-care-proto]');if(!b)return;event.preventDefault();const {kind,careProto:mode}=b.dataset,index=Number(b.dataset.index);
  if(kind==='plan-tools'){planTools(scope);return;}
  if(mode==='source')return;
  if(mode==='choose-kind'){modal('新增方案明细',select('记录分类','care-record-kind',visibleKinds(Object.keys(definitions)).map(k=>[k,sectionLabels[k]]),'execution')+'<div class="form-actions"><button type="button" class="btn primary" data-care-proto="confirm-kind" data-kind="execution">继续</button></div>');return;}
  if(mode==='confirm-kind'){const chosen=document.querySelector('[name=care-record-kind]')?.value;if(chosen)openEditor(scope,chosen,'new',-1,refresh);return;}
  if(mode==='more'){modal('更多操作',`<div class="inline-actions">${button('复制',kind,'copy',index)}${button('删除',kind,'delete',index)}</div>`);return;}
  if(mode==='delete'){const all=read(),state=all[scope.key]||{},list=[...dataRows(scope,kind)];list.splice(index,1);state[kind]=list;all[scope.key]=state;write(all);closeModal();refresh();toast('已删除');return;}
  openEditor(scope,kind,mode,index,()=>{refresh();if(kind==='meta'){const target=host.querySelector('[data-care-prototype-panel] > .pc-plan-context');if(target)target.outerHTML=contextCard(scope);}});
 };host.addEventListener('click',handle);const modalRoot=document.querySelector('#modal-root');if(modalRoot){modalRoot.carePrototypeHandle=handle;if(!modalRoot.dataset.carePrototypeDelegated){modalRoot.dataset.carePrototypeDelegated='1';modalRoot.addEventListener('click',event=>modalRoot.carePrototypeHandle?.(event));}}}

 return true;
}
