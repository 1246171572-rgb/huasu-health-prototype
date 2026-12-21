import {renderStatusDictionary} from './pc-status-dictionary-ui.mjs';
import {renderBaselineDefinition} from './pc-baseline-library.mjs';
import {renderCategorizedFormLibrary,handleCategorizedFormLibraryAction,handleCategorizedFormLibraryInput,handleCategorizedFormLibraryChange} from './pc-form-library-list.mjs';
import {renderStandardTemplateList,handleStandardTemplateListAction,handleStandardTemplateListInput,handleStandardTemplateListChange} from './pc-standard-template-list.mjs';
import {eligibleLibraryForms,getTemplateLibraryForms,templateLibraryFormIds} from './pc-form-library-model.mjs';
import {MANAGEMENT_TASK_CATEGORIES,managementTaskFields} from './pc-management-task-fields.mjs';
import {e,icon,badge,btn,modal,closeModal,toast,actorFor} from './ui.mjs?v=20261028c';
import {catalogue,getForm,getDirection,eligibleForms,getTemplates,getTemplate,makeDraft,saveTemplate,publishTemplate,resolveTemplateField,indicatorLibrary} from './archive-indicator-config-model.mjs';
import {scopeTemplateText,templateRulesFor} from './archive-config-presentation.mjs?v=20261028c';
import {renderArchivePlanPreview,renderArchivePlanSections} from './archive-plan-preview.mjs?v=20261106-plan-preview3';
import {PC_PLAN_PREVIEW_SECTIONS,renderPcPlanPreviewPaper} from './pc-plan-preview-layout.mjs';
import {pcTemplateRisk} from './pc-plan-preview-risk.mjs';
import {templateTargetValues} from './pc-template-target-values.mjs';
import {renderPcCustomerSchedulePreview} from './pc-prototype-archive.mjs';
import {templateCommercePanel} from './commerce-catalog-ui.mjs?v=20261028c';
import {renderFieldRequirement} from './pc-field-requirement.mjs?v=20261028c';
import {renderRecordSheet,recordSheetInput,recordSheetAction} from './pc-record-sheet.mjs?v=20261106-plan-preview3';
import {buildArchiveCategorySheet} from './pc-archive-direct-model.mjs?v=20261105-t2dm9';
import {editArchiveSchedule,applyTemplateArchiveSchedule,renderTemplateArchiveSchedulePreview,renderTemplateArchiveScheduleTables,saveTemplateListSchedule} from './pc-archive-schedules.mjs';
import {clientSchedulePreviewModule,renderClientSchedulePreviewNav,toggleSchedulePreviewNav} from './pc-client-execution-preview.mjs';

const BASE='archive-config';
const filters={category:'all',direction:'all',query:'',page:1,size:20,selected:new Set()};
const templateFilters={direction:'bp'};
const categorySheets=new Map(catalogue.categories.map(category=>[category.id,buildArchiveCategorySheet(catalogue.forms,catalogue.directions,category)]));
let editor=null;
export function discardPcTemplateDraft(){
 if(editor&&!editor.customer)editor=null;
}
const category=id=>catalogue.categories.find(c=>c.id===id);
const categoryName=id=>category(id)?.name||'';
const directionName=id=>id==='common'?'全部客户':getDirection(id)?.name||'';
const shortCategory=id=>categoryName(id).replace('（通用基本档案）','');
const formName=f=>f.name.replace(/^表\d+(?:\.\d+)?\s*/, '');
const typeName=f=>({number:'数值',date:'日期',time:'时间',datetime:'日期时间',select:/可多选/.test(f.raw)?'多选':'选项',multiselect:'多选',textarea:'长文本',text:'文本',file:'附件'}[f.type]||'文本');
const ellipsis=(value,cls='')=>`<span class="arc-ellipsis ${cls}" title="${e(value)}">${e(value||'—')}</span>`;
const status=value=>badge(value,value==='正式发布'?'':'orange');
const refresh=()=>window.dispatchEvent(new Event('demo-change'));
const meta=id=>`data-archive-meta="${id}"`;

function heading(title,actions=''){
 return `<div class="arc-page-heading"><div><h1>${e(title)}</h1></div><div class="inline-actions">${actions}</div></div>`;
}
function stats(){
 return `<div class="arc-summary"><div><span class="arc-stat-icon">${icon('file',21)}</span><span>唯一指标<strong>${indicatorLibrary().length}<small>项</small></strong></span></div><div><span class="arc-stat-icon">${icon('settings',21)}</span><span>业务部分<strong>${catalogue.categories.length}<small>个</small></strong></span></div><div><span class="arc-stat-icon">${icon('heart',21)}</span><span>管理方向<strong>${catalogue.directions.length}<small>项</small></strong></span></div><div><span class="arc-stat-icon">${icon('calendar',21)}</span><span>标准模板<strong>${getTemplates().length}<small>套</small></strong></span></div></div>`;
}
function libraryMatches(){
 const q=filters.query.trim().toLowerCase();
 return indicatorLibrary().filter(row=>(filters.category==='all'||row.categoryIds.includes(filters.category))&&(filters.direction==='all'||row.directionIds.includes(filters.direction)||row.directionIds.includes('common'))&&(!q||[row.label,...row.categoryIds.map(categoryName),...row.directionIds.map(directionName),...row.forms.map(form=>form.name)].join(' ').toLowerCase().includes(q)));
}
function categoryRail(selected){
 const rows=indicatorLibrary();
 return `<aside class="arc-category-rail"><h2>指标所属部分</h2><button class="${selected==='all'?'active':''}" data-act="pc-archive-category" data-category="all"><span>${icon('file',16)}全部指标</span><em>${rows.length}</em></button>${catalogue.categories.map(c=>`<button class="${selected===c.id?'active':''}" data-act="pc-archive-category" data-category="${c.id}"><span><i>${c.id}</i>${e(shortCategory(c.id))}</span><em>${rows.filter(row=>row.categoryIds.includes(c.id)).length}</em></button>`).join('')}</aside>`;
}
function libraryResults(){
 const all=libraryMatches(),pages=Math.max(1,Math.ceil(all.length/filters.size));filters.page=Math.max(1,Math.min(filters.page,pages));
 const visible=all.slice((filters.page-1)*filters.size,filters.page*filters.size);
 return `<div class="arc-table-toolbar"><strong>${filters.category==='all'?'全部唯一指标':e(shortCategory(filters.category))}<span class="arc-count">${all.length}</span></strong><span class="arc-muted">同一指标跨方案、阶段共用</span></div><div class="arc-table-scroll"><table class="arc-table arc-indicator-library-table"><colgroup><col style="width:62px"><col style="min-width:210px"><col style="width:220px"><col style="width:190px"><col style="width:110px"><col style="width:105px"></colgroup><thead><tr><th>序号</th><th>指标名称</th><th>所属部分</th><th>适用管理方向</th><th class="arc-number">标准方案</th><th class="arc-fixed-right">操作</th></tr></thead><tbody>${visible.map((row,i)=>`<tr data-row-key="${e(row.id)}" data-archive-indicator="${e(row.id)}"><td class="arc-muted">${(filters.page-1)*filters.size+i+1}</td><td><strong class="arc-indicator-name">${e(row.label)}</strong>${renderFieldRequirement(row,{showCondition:false})}</td><td><span class="arc-library-scope">${e(row.categoryIds.map(shortCategory).join('、')||'待确认')}</span></td><td><span class="arc-library-scope">${e(row.directionIds.includes('common')?'全部管理方向':row.directionIds.map(directionName).join('、')||'待确认')}</span></td><td class="arc-number">${row.templateIds.length} 套</td><td class="arc-fixed-right">${btn('查看引用','pc-archive-indicator-detail','arc-text-button',`data-id="${e(row.id)}" aria-label="查看${e(row.label)}引用"`)}</td></tr>`).join('')||`<tr><td colspan="6"><div class="arc-empty">${icon('search',32)}<strong>暂无符合条件的指标</strong>${btn('重置筛选','pc-archive-reset-filters','secondary')}</div></td></tr>`}</tbody></table></div><footer class="arc-pagination"><span>共 ${all.length} 项指标</span><div class="inline-actions"><select aria-label="每页指标数量" data-archive-control="page-size">${[10,20,50].map(n=>`<option value="${n}" ${n===filters.size?'selected':''}>${n} 条/页</option>`).join('')}</select>${btn('‹','pc-archive-page','secondary',`data-page="${filters.page-1}" aria-label="上一页" ${filters.page<=1?'disabled':''}`)}<span class="arc-page-number">${filters.page}</span><span class="arc-muted">/ ${pages}</span>${btn('›','pc-archive-page','secondary',`data-page="${filters.page+1}" aria-label="下一页" ${filters.page>=pages?'disabled':''}`)}</div></footer>`;
}
function dictionaryLibrary(){
 return `${heading('字段字典',`<a class="btn secondary" href="#system/dictionary/statuses">业务状态字典</a><a class="btn secondary" href="#${BASE}/forms">返回分类表单库</a>`)}${stats()}<div class="arc-library-layout">${categoryRail(filters.category)}<section class="arc-panel"><div class="arc-filters"><label class="arc-search">${icon('search',17)}<input type="search" aria-label="搜索指标" data-archive-control="form-search" value="${e(filters.query)}" placeholder="搜索指标名称、所属部分"></label><select aria-label="筛选管理方向" data-archive-control="direction-filter"><option value="all">全部管理方向</option>${catalogue.directions.map(d=>`<option value="${d.id}" ${filters.direction===d.id?'selected':''}>${e(d.name)}</option>`).join('')}</select>${btn('重置','pc-archive-reset-filters','secondary')}</div><div id="archive-library-results">${libraryResults()}</div></section></div>`;
}
function formDefinitionDetail(form){
 const fields=managementTaskFields(form);
 return `${heading(formName(form),`<a class="btn secondary" href="#${BASE}/forms">返回表单库</a>`)}<section class="arc-panel arc-detail">
  <div class="arc-form-heading"><div><h2>${e(directionName(form.directionId))}</h2><div class="arc-metadata"><span>${e(shortCategory(form.categoryId))}</span><span>${fields.length} 项核心指标</span></div></div></div>
  <div class="arc-table-scroll"><table class="arc-table arc-bordered arc-field-table"><colgroup><col style="width:65px"><col style="width:250px"><col style="width:120px"><col style="width:120px"><col></colgroup><thead><tr><th>序号</th><th>指标名称</th><th>填写类型</th><th>单位</th><th>选项</th></tr></thead>
  <tbody>${fields.map((field,index)=>`<tr data-row-key="${field.id}" data-archive-field="${field.id}" data-archive-indicator="${field.indicatorId}"><td>${index+1}</td><td>${e(field.label)}</td><td>${e(typeName(field))}</td><td>${e(field.unit||'—')}</td><td>${e(field.options?.join('、')||'—')}</td></tr>`).join('')||'<tr><td colspan="5" class="arc-no-form">暂无指标</td></tr>'}</tbody></table></div></section>`;
}
function indicatorDetails(field){
 const options=Array.isArray(field.options)?field.options:[],supplements=Array.isArray(field.supplements)?field.supplements:[];
 const arrangement=field.presentation?.occurrences?.length?'记录对象：'+field.presentation.occurrences.join('／'):field.presentation?.repeatSupplementsBySelection?'每项已选疾病分别记录确诊年月':'';
 return `${renderFieldRequirement(field)}${arrangement?`<p class="arc-indicator-rule">${e(arrangement)}</p>`:''}${field.raw?`<p class="arc-indicator-rule">${e(field.raw)}</p>`:''}${options.length?`<div class="arc-indicator-options" aria-label="预设选项">${options.map(option=>`<span>${e(option)}</span>`).join('')}</div>`:''}${supplements.length?`<div class="arc-indicator-supplements"><strong>补充描述</strong>${supplements.map(supplement=>`<div data-indicator-supplement="${e(supplement.id||supplement.label)}"><b>${e(supplement.label)}</b>${supplement.unit?`<small>（${e(supplement.unit)}）</small>`:''}${supplement.options?.length?`<span>${e(supplement.options.join(' / '))}</span>`:''}${supplement.when&&supplement.when!=='answered'?`<small>填写条件：${e(supplement.when)}</small>`:''}${supplement.raw?`<small>${e(supplement.raw)}</small>`:''}</div>`).join('')}</div>`:''}`;
}
function indicatorDetail(id){
 const row=indicatorLibrary().find(item=>item.id===id);if(!row)throw Error('未找到此指标');
 const forms=row.forms.map(form=>({...getForm(form.id),fields:getForm(form.id).fields.filter(field=>row.indicatorIds.includes(field.indicatorId))}));
 modal('指标引用',`<div class="archive-config arc-indicator-reference"><h2>${e(row.label)}</h2><p class="arc-muted">以下位置共用同一指标；选项、补充描述和记录阶段按适用方案保存。</p>${forms.map(form=>`<section><h3><a href="#system/dictionary/forms/${form.id}" data-act="pc-archive-reference-form">${e(formName(form))}</a></h3><p class="arc-muted">${e(shortCategory(form.categoryId))} · ${e(directionName(form.directionId))}</p>${form.fields.map(field=>indicatorDetails(field)).join('')}</section>`).join('')||'<p>具体引用位置待确认。</p>'}</div>`);
}

function dictionaryDetail(id,fromLibrary=false){
 const f=getForm(id);if(!f)return missing('表单不存在');
 return `${heading(fromLibrary?'表单详情':'字段配置',`<a class="btn secondary" href="#${fromLibrary?'archive-config/forms':'system/dictionary'}">${icon('back',16)}${fromLibrary?'返回分类表单库':'返回字段字典'}</a>`)}<section class="arc-panel arc-detail"><div class="arc-form-heading"><span class="arc-document-icon">${icon('file',28)}</span><div><h2>${e(formName(f))}</h2><div class="arc-metadata"><span>${e(shortCategory(f.categoryId))}</span><span>${e(directionName(f.directionId))}</span><span>${f.fields.length} 项指标</span>${status(f.status)}</div></div></div><div class="arc-scope"><strong>适用范围</strong><span>${e(f.scope)}</span></div>${rulesPanel(f)}<div class="arc-table-scroll arc-field-scroll"><table class="arc-table arc-bordered arc-field-table"><colgroup><col style="width:65px"><col style="width:220px"><col style="width:95px"><col style="width:105px"><col></colgroup><thead><tr><th>序号</th><th>指标名称</th><th>填写类型</th><th>单位</th><th>预设选项与补充描述</th></tr></thead><tbody>${f.fields.map((field,i)=>`<tr data-row-key="${field.id}" data-archive-field="${field.id}" data-archive-indicator="${field.indicatorId}"><td class="arc-muted">${i+1}</td><td>${ellipsis(field.label)}</td><td>${e(typeName(field))}</td><td>${e(field.unit||'—')}</td><td class="arc-rules-cell">${indicatorDetails(field)}${field.columnLabels?.length?`<small>记录列：${e(field.columnLabels.join('；'))}</small>`:''}${field.rules?.length?`<details class="arc-source-rules"><summary>来源与填写说明</summary><small>${e(field.rules.join('；'))}</small></details>`:''}</td></tr>`).join('')||'<tr><td colspan="5" class="arc-no-form">沿用既有安排，具体指标待确认。</td></tr>'}</tbody></table></div></section>`;
}
function rulesPanel(f,variant=''){
 const rules=templateRulesFor(f,variant);
 return rules.length?`<details class="arc-rule-panel"><summary>${icon('clock',16)}填写规则与记录频次<span>${rules.length} 项</span></summary><ul>${rules.map(r=>`<li>${e(r)}</li>`).join('')}</ul></details>`:'';
}

function templateEditorQuery(query=''){
 const params=new URLSearchParams(query);params.delete('preview');params.delete('previewModule');params.delete('detail');params.delete('module');params.sort();return params.toString();
}
function renderTemplatePreview(template,kind,module){
 const forms=getTemplateLibraryForms(template);
 const risk=pcTemplateRisk(template.variant);
 const meta=[getDirection(template.directionId)?.name,risk?'':template.variant,template.version,template.status];
 if(kind==='plan'){
  const baseline=renderArchivePlanSections(template,{forms},['02']);
  return renderPcPlanPreviewPaper({name:template.name,title:'基线调研表',meta,risk,body:baseline||'<p>暂无适用表单</p>'});
 }
 const schedule=renderTemplateArchiveSchedulePreview(template,kind,module);
 const arrangement=kind==='execution'?renderArchivePlanSections(template,{forms},[module.id]):'';
 const body=schedule+(arrangement?'<section class="pc-plan-preview-arrangement"><h2>方案安排</h2>'+arrangement+'</section>':'');
 return renderPcPlanPreviewPaper({name:template.name,title:module.name,meta,risk,body});
}
function planPreview(id,query='',presentation={}){
 const params=new URLSearchParams(query),selected=['plan','execution','followup'].includes(params.get('preview'))?params.get('preview'):'plan',editorQuery=templateEditorQuery(query);
 const draft=editor?.routeId===id&&templateEditorQuery(editor.query)===editorQuery?editor.value:id==='new'?currentDraft(id,editorQuery):getTemplate(id);
 if(!draft)return missing('模板不存在');
 rememberSections();
 const tabs=presentation.customer?[['plan','方案预览'],...PC_PLAN_PREVIEW_SECTIONS.slice(1)]:PC_PLAN_PREVIEW_SECTIONS;
 const current=tabs.find(([key])=>key===selected),value={...draft,id:draft.id||'new',version:params.get('version')||draft.version};
 const previewQuery=new URLSearchParams(query);previewQuery.delete('preview');previewQuery.delete('previewModule');
 const base=presentation.baseRoute||`${BASE}/templates/${id}`,target=`${base}${previewQuery.size?'?'+previewQuery:''}`;
 const scheduleModule=!presentation.customer&&selected!=='plan'?clientSchedulePreviewModule(params.get('previewModule')||params.get('module')):null;
 const navigation=tabs.map(([key,label])=>{
  const next=new URLSearchParams(previewQuery);next.set('preview',key);
  const href=`#${base}/preview?${next.toString()}`;
  const expandedEntry=!presentation.customer&&key!=='plan';
  const link=`<a class="${selected===key?'active':''}" href="${e(href)}" ${selected===key&&!expandedEntry?'aria-current="page"':''}>${e(label)}</a>`;
  return expandedEntry?renderClientSchedulePreviewNav(key,href,link,selected===key?scheduleModule:null,{moduleParam:'previewModule',toggleAction:'pc-archive-toggle-preview-modules'}):link;
 }).join('');
 const content=presentation.customer
  ?selected==='plan'?renderArchivePlanPreview(value,{blankPreview:false,current:value.recordValues||{}}):renderPcCustomerSchedulePreview(value,selected,presentation.sourceTemplateId)
  :renderTemplatePreview(value,selected,scheduleModule);
 const pageTitle=presentation.customer?current[1]:'方案预览';
 return `${heading(pageTitle,`<a class="btn secondary" href="#${e(target)}">${icon('back',15)}返回全案</a>`)}<div class="arc-standard-preview-layout" data-standard-preview="${selected}"><nav class="arc-standard-preview-nav" aria-label="标准方案预览切换">${navigation}</nav><div class="arc-standard-preview-content">${content}</div></div>`;
}
function currentDraft(id,query=''){
 query=templateEditorQuery(query);
 if(editor?.routeId===id&&editor.query===query)return editor.value;
 const t=id==='new'?undefined:getTemplate(id);if(id!=='new'&&!t)return null;
 const value=makeDraft(t);
 if(id==='new'){
  const selected=new URLSearchParams(query).get('direction'),d=getDirection(selected||templateFilters.direction);
  if(d){value.directionId=d.id;value.variant=d.variants[0]||'';value.formIds=eligibleForms(d.id,value.variant).map(f=>f.id);value.name=d.name+(value.variant||'')+'标准档案';}
 }
 editor={routeId:id,query,value,openSections:new Set(['01','02','schedule-03']),dirty:false};return value;
}
function rememberSections(){
 if(!editor)return;
 const sections=[...document.querySelectorAll('#archive-full-template details[data-archive-section]')];
 for(const section of sections){if(section.open)editor.openSections.add(section.dataset.archiveSection);else editor.openSections.delete(section.dataset.archiveSection);}
}
function markDirty(){if(editor)editor.dirty=true;const el=document.querySelector('#archive-dirty-status');if(el)el.hidden=false;}
function selectedForms(draft){return editor?.customer?draft.formIds.map(getForm).filter(Boolean):getTemplateLibraryForms(draft);}
function templateRecordSheet(form,draft){
 if(!editor?.customer&&form.categoryId==='03'&&!form.fields.length){
  return `${form.scope?`<div class="arc-scope"><strong>适用范围</strong><span>${e(form.scope)}</span></div>`:''}${rulesPanel(form,draft.variant)}`;
 }
 const sheet={...form,id:'template-'+(draft.id||'new')+'-'+form.id,fields:editor?.customer?form.fields.map(field=>resolveTemplateField(draft,field)):form.fields};
 return renderRecordSheet(sheet,{showHeader:false,showFooter:false,showNavigation:false,shareSourceValues:false,...(editor?.customer?{current:draft.recordValues||{}}:{}),
  targetValues:editor?.customer?undefined:templateTargetValues(draft),
  fieldActions:editor?.customer?field=>btn('编辑','pc-archive-edit-field','arc-text-button',`data-field="${field.id}" data-form="${form.id}" aria-label="编辑${e(field.label)}"`):undefined});
}
function templateSections(draft,selectedId,forms){
 const c=category(selectedId);if(!c)return '';
 const selected=forms.filter(f=>f.categoryId===c.id);
 const count=`<span>${selected.length} 张表单</span>`;
 return `<section class="arc-panel arc-full-section" data-archive-section="${c.id}"><header class="arc-standard-module-heading"><h2>${c.id} ${e(shortCategory(c.id))}</h2>${count}</header><div class="arc-full-section-body">${selected.map(f=>`<section class="arc-full-form" data-form-key="${f.id}"><div class="arc-full-form-heading"><h3>${e(formName(f))}</h3><span>${f.fields.length?f.fields.length+' 项指标':'管理安排'}</span></div>${editor?.customer?rulesPanel(f,draft.variant):''}${templateRecordSheet(f,draft)}</section>`).join('')||'<div class="arc-no-form">沿用既有安排，具体指标待确认。</div>'}</div></section>`;
}
function templateScheduleSections(draft,forms){
 const categoryIds=new Set(forms.map(form=>form.categoryId));
 return catalogue.categories.filter(c=>c.id>='03'&&c.id<='11'&&categoryIds.has(c.id)).map(c=>{
  const tables=renderTemplateArchiveScheduleTables(draft,c.id);
  return tables?`<details class="arc-panel arc-full-section" name="archive-template-schedules" data-archive-section="schedule-${c.id}" data-archive-schedule-section="${c.id}" ${editor.openSections.has('schedule-'+c.id)?'open':''}>
   <summary><strong>${c.id} ${e(shortCategory(c.id))}</strong>${icon('chevron',16)}</summary>
   <div class="arc-full-section-body">${tables}</div>
  </details>`:'';
 }).join('');
}
function templateEditor(id,query=''){
 const draft=currentDraft(id,query);if(!draft)return missing('模板不存在');
 const d=getDirection(draft.directionId),newDraft=id==='new',forms=selectedForms(draft);
 const params=new URLSearchParams(query),customer=editor.customer;
 const formModules=customer?catalogue.categories.map(c=>[c.id,`${c.id} ${shortCategory(c.id)}`]):[
  ['baseline','基线调研表'],['schedules','方案执行干预和随访表']
 ];
 const modules=[...formModules,['execution','方案执行明细'],['followup','随访明细']];
 const requested=params.get('module')||params.get('detail');
 const selectedModule=modules.some(([key])=>key===requested)?requested:formModules[0][0];
 const content=selectedModule==='baseline'?catalogue.categories.map(c=>templateSections(draft,c.id,forms)).join('')
  :selectedModule==='schedules'?templateScheduleSections(draft,forms):templateSections(draft,selectedModule,forms);
 const sectionNavigation=modules.map(([key,label])=>{const next=new URLSearchParams(query);next.delete('detail');next.set('module',key);return `<a href="#${BASE}/templates/${e(id)}?${e(next.toString())}" class="${selectedModule===key?'active':''}" data-act="pc-archive-select-module" data-module="${key}" ${selectedModule===key?'aria-current="page"':''}>${e(label)}</a>`;}).join('');
 return `${heading(d.name+(draft.variant?' · '+draft.variant:'')+'标准档案',`<a class="btn secondary" href="#${BASE}/templates">${icon('back',15)}返回标准模板</a><a class="btn secondary" data-template-preview-link href="#${BASE}/templates/${id}/preview${query?'?'+e(query):''}">方案预览</a>${btn('配置表单','pc-archive-configure-forms','secondary')}${btn('保存模板','pc-archive-save-draft','primary')}`)}<form data-form="a-archive-template" id="archive-template-editor"><section class="arc-panel arc-full-basics"><div class="arc-full-document-heading"><div><span class="arc-preview-mark">标准模板</span><h2>健康管理全案</h2></div><div class="inline-actions"><span id="archive-dirty-status" class="arc-unsaved" ${editor.dirty?'':'hidden'}>有未保存修改</span><span ${meta('status')}>${status(draft.status)}</span><span class="arc-version" ${meta('version')}>${e(draft.version)}</span></div></div><div class="arc-full-meta-grid"><label class="arc-template-name-field"><span>模板名称</span><input name="template_name" ${meta('template_name')} data-archive-control="draft-name" value="${e(draft.name)}" required maxlength="100"></label><label><span>管理方向</span>${newDraft?`<select name="direction_id" ${meta('direction_id')} data-archive-control="draft-direction">${catalogue.directions.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${e(x.name)}</option>`).join('')}</select>`:`<input value="${e(d.name)}" ${meta('direction_id')} readonly>`}</label><label><span>适用分型</span>${newDraft&&d.variants.length?`<select name="variant" ${meta('variant')} data-archive-control="draft-variant">${d.variants.map(v=>`<option value="${e(v)}" ${v===draft.variant?'selected':''}>${e(v)}</option>`).join('')}</select>`:`<input value="${e(draft.variant||'不分型')}" ${meta('variant')} readonly>`}</label><label><span>记录频次</span><input name="record_frequency" ${meta('record_frequency')} data-archive-control="draft-record-frequency" value="${e(draft.recordFrequency)}" placeholder="按各表安排"></label><label><span>随访频次</span><input name="followup_frequency" ${meta('followup_frequency')} data-archive-control="draft-followup-frequency" value="${e(draft.followupFrequency)}" placeholder="按已有安排填写"></label><div class="arc-full-meta-count" ${meta('form_ids')}><strong>${forms.length}<small>张表单</small></strong><strong>${new Set(forms.flatMap(f=>f.fields.map(field=>field.indicatorId||field.id))).size}<small>项指标</small></strong></div></div></section><button type="submit" hidden>保存模板</button></form><div class="inline-actions mb">${btn('关联商品与服务','pc-commerce-catalog-template','secondary',`data-id="${e(id)}"`)}</div><nav class="arc-full-section-index" aria-label="标准方案模块">${sectionNavigation}</nav><div id="archive-full-template" class="arc-standard-module-panel" data-standard-module="${selectedModule}" ${meta('form_order')}> ${content}</div>`;
}
// Reuse the standard document design with a customer-owned prototype draft.
export function renderPcCustomerPlanDocument(draft,{baseRoute,returnRoute='clients',returnLabel='返回客户列表',title='客户方案',status='待审核',query='',preview=false,actions='',sourceTemplateId=''}={}){
 const canonical=templateEditorQuery(query);
 if(!editor?.customer||editor.value!==draft)editor={routeId:draft.id,query:canonical,value:draft,openSections:new Set(),dirty:false,customer:true};
 else editor.query=canonical;
 draft.status=status;
 if(preview)return '<div class="archive-config">'+planPreview(draft.id,query,{baseRoute,customer:true,sourceTemplateId})+'</div>';
 const rendered=templateEditor(draft.id,query),start=rendered.indexOf('<form data-form="a-archive-template"');
 let body=rendered.slice(start).replaceAll('#'+BASE+'/templates/'+draft.id,'#'+baseRoute);
 body=body.replace('data-form="a-archive-template"','data-client-document-form').replace('<button type="submit" hidden>保存模板</button>','');
 body=body.replace(/<span class="arc-version"[^>]*>[\s\S]*?<\/span>/,'').replace('<span class="arc-preview-mark">标准模板</span>','<span class="arc-preview-mark">'+(title.includes('档案')?'客户档案':'个人方案')+'</span>');
 body=body.replace(/<div class="inline-actions mb"><button[^>]*data-act="pc-commerce-catalog-template"[\s\S]*?<\/div>/,'');
 if(status==='已审核')body=body.replace('class="badge orange"','class="badge"');
 return '<div class="archive-config">'+heading(title,'<a class="btn secondary" href="#'+e(returnRoute)+'">'+icon('back',15)+e(returnLabel)+'</a>'+actions)+body+'</div>';
}
function captureCustomerDocumentValue(event){
 const target=event.target;if(!editor?.customer||!target.dataset.rsKey||!target.closest('[data-client-plan-editor]'))return;
 const key=target.dataset.rsKey,root=target.closest('[data-rs-form]');let value=target.value;
 if(target.type==='radio'&&!target.checked)return;
 if(target.type==='checkbox')value=[...root.querySelectorAll('input[type=checkbox][data-rs-key]')].filter(node=>node.dataset.rsKey===key&&node.checked).map(node=>node.value);
 (editor.value.recordValues||={})[key]=value;markDirty();
}

function configureForms(){
 const d=editor.value,available=editor.customer?eligibleForms(d.directionId,d.variant):eligibleLibraryForms(d.directionId,d.variant),selectedIds=new Set(selectedForms(d).map(form=>form.id));
 modal('配置全案表单',`<div class="archive-config"><form data-form="a-archive-form-selection"><div class="arc-modal-form-selection">${catalogue.categories.map(c=>{const fs=available.filter(f=>f.categoryId===c.id);return `<details class="arc-modal-form-category"><summary>${c.id} ${e(shortCategory(c.id))}<span>${fs.length} 张</span></summary>${fs.map(f=>`<label><input type="checkbox" name="form-${f.id}" ${meta('form_ids')} ${selectedIds.has(f.id)?'checked':''}><span>${e(formName(f))}<small>${f.fields.length} 项指标</small></span></label>`).join('')}</details>`;}).join('')}</div><div class="arc-modal-actions"><button type="submit" class="btn primary">应用表单配置</button></div></form></div>`);
}
function editField(formId,fieldId){
 const form=getForm(formId),original=form?.fields.find(f=>f.id===fieldId);if(!original||!editor?.value.formIds.includes(formId))throw Error('未找到模板中的指标');
 const f=resolveTemplateField(editor.value,original),raw=scopeTemplateText(f.raw,editor.value.variant,getDirection(editor.value.directionId)?.variants||[]),supplements=[...(f.supplements||[]),{id:'',label:'',type:'textarea',unit:'',raw:'',options:[]}];
 modal('编辑方案指标',`<div class="archive-config"><form data-form="a-archive-field-rule"><input type="hidden" name="field_id" value="${f.id}"><input type="hidden" name="supplement_count" value="${supplements.length}"><div class="arc-field-editor-meta">${e(formName(form))}${renderFieldRequirement(f)}</div><label class="arc-modal-label"><span>指标名称</span><input name="field_label" ${meta('field_label')} value="${e(f.label)}" required maxlength="160"></label><label class="arc-modal-label"><span>单位</span><input name="field_unit" ${meta('field_unit')} value="${e(f.unit)}" maxlength="80" placeholder="无单位可留空"></label><label class="arc-modal-label"><span>预设选项</span><textarea name="field_options" rows="3" placeholder="每行一个选项；无预设选项可留空">${e((f.options||[]).join('\n'))}</textarea></label><label class="arc-modal-label"><span>填写说明</span><textarea name="field_rule" ${meta('field_rule')} rows="3">${e(raw)}</textarea></label><section class="arc-supplement-editor"><h3>补充描述</h3><p>随本指标管理，不另列为独立指标。</p>${supplements.map((item,index)=>`<div class="arc-supplement-editor-row"><input type="hidden" name="supplement_${index}_id" value="${e(item.id||'')}"><label><span>${index===supplements.length-1?'新增补充描述（可留空）':'描述名称'}</span><input name="supplement_${index}_label" value="${e(item.label)}" maxlength="160"></label><div class="arc-supplement-type-row"><label><span>填写类型</span><select name="supplement_${index}_type">${[['textarea','补充文字'],['text','简短文字'],['number','数值'],['select','单选'],['multiselect','多选'],['date','日期'],['time','时间'],['datetime','日期时间']].map(([key,label])=>`<option value="${key}" ${(item.type||'text')===key?'selected':''}>${label}</option>`).join('')}</select></label><label><span>单位</span><input name="supplement_${index}_unit" value="${e(item.unit||'')}"></label></div><label><span>描述的预设选项（每行一个）</span><textarea name="supplement_${index}_options" rows="2">${e((item.options||[]).join('\n'))}</textarea></label><label><span>描述说明</span><textarea name="supplement_${index}_raw" rows="2">${e(item.raw||'')}</textarea></label></div>`).join('')}</section><div class="arc-modal-actions"><button type="submit" class="btn primary">应用到当前模板</button></div></form></div>`);
}
function missing(message){return `${heading('健管档案配置')}<div class="arc-panel arc-empty"><strong>${e(message)}</strong><a class="btn secondary" href="#${BASE}/forms">返回表单库</a></div>`;}
function detail(id,role){
 const baseline=renderBaselineDefinition(id);if(baseline!==null)return baseline;
 const form=getForm(id);return form?formDefinitionDetail(form):missing('表单不存在');
}
export function renderArchiveDictionary(route,role='admin'){
 if(route.split('?')[0]==='system/dictionary/statuses')return renderStatusDictionary(route,role);
 const parts=route.split('?')[0].split('/'),id=parts[2]==='forms'?parts[3]:null;
 return `<div class="archive-config">${id?dictionaryDetail(id):dictionaryLibrary()}</div>`;
}
export function renderArchiveConfiguration(route,role='manager'){
 const [path,query='']=route.split('?'),[,tab='forms',id,mode]=path.split('/');
 return `<div class="archive-config">${tab==='forms'?(id?detail(id,role):renderCategorizedFormLibrary(query)):tab==='templates'?(id?(mode==='preview'?planPreview(id,query):templateEditor(id,query)):renderStandardTemplateList(query)):tab==='preview'?planPreview(id||getTemplates()[0]?.id,query):renderCategorizedFormLibrary(query)}</div>`;
}
function updateLibrary(){const root=document.querySelector('#archive-library-results');if(root)root.innerHTML=libraryResults();}
function editable(role){if(!['manager','admin'].includes(role))throw Error('请登录工作人员账号');}
function editorSave(){
 const f=document.querySelector('#archive-template-editor');if(!f?.reportValidity())return null;
 const saved=saveTemplate(editor.value);templateFilters.direction=saved.directionId;editor=null;return saved;
}
export function archiveAction(act,b,role){
 if(!act.startsWith('pc-archive-'))return false;editable(role);
 if(handleCategorizedFormLibraryAction(act,b)||handleStandardTemplateListAction(act,b))return true;
 if(recordSheetAction(act,b,id=>[...categorySheets.values()].find(sheet=>sheet.id===id)||getForm(id),{modal,toast}))return true;
 switch(act){
  case 'pc-archive-edit-template-schedule':{
   if(!editor||editor.customer)throw Error('请打开标准模板');
   rememberSections();
   editArchiveSchedule(b.dataset.category,editor.value.directionId,b.dataset.kind,editor.value);break;
  }
  case 'pc-archive-toggle-preview-modules':toggleSchedulePreviewNav(b);break;
  case 'pc-archive-indicator-detail':indicatorDetail(b.dataset.id);break;
  case 'pc-archive-reference-form':{const href=b.getAttribute('href');closeModal();if(href)location.hash=href.slice(1);break;}
  case 'pc-archive-category':filters.category=b.dataset.category;filters.page=1;refresh();break;
  case 'pc-archive-page':filters.page=Number(b.dataset.page);updateLibrary();break;
  case 'pc-archive-reset-filters':filters.category='all';filters.direction='all';filters.query='';filters.page=1;refresh();break;
  case 'pc-archive-review-template':{
   const template=getTemplate(b.dataset.id);if(!template)throw Error('标准模板不存在');
   if(template.status==='正式发布')throw Error('该模板已正式发布');
   modal('标准模板审核','<p>'+e(template.name)+'</p><p>审核通过后，此模板将正式发布，可用于为客户创建方案。是否通过审核？</p><div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button>'+btn('审核通过','pc-archive-confirm-review','primary','data-id="'+e(template.id)+'" data-version="'+e(template.version)+'"')+'</div>');break;
  }
  case 'pc-archive-confirm-review':{
   publishTemplate(b.dataset.id,{role,actor:actorFor(role),expectedVersion:b.dataset.version});editor=null;closeModal();refresh();toast('标准模板已正式发布');break;
  }
  case 'pc-archive-edit-field':rememberSections();editField(b.dataset.form,b.dataset.field);break;
  case 'pc-archive-configure-forms':rememberSections();configureForms();break;
  case 'pc-archive-select-module':{
   rememberSections();
   const nav=document.querySelector('.arc-full-section-index'),position=nav?.scrollLeft||0,target=b.getAttribute('href');
   if(!target)break;
   history.replaceState(history.state,'',target);refresh();
   const next=document.querySelector('.arc-full-section-index');if(next){next.scrollLeft=position;const selected=next.querySelector('[aria-current="page"]');if(selected){const item=selected.getBoundingClientRect(),frame=next.getBoundingClientRect();if(item.left<frame.left)next.scrollLeft-=frame.left-item.left;else if(item.right>frame.right)next.scrollLeft+=item.right-frame.right;}}
   break;
  }
  case 'pc-archive-open-section':{const el=document.querySelector(`details[data-archive-section="${b.dataset.category}"]`);if(el){el.open=true;editor.openSections.add(b.dataset.category);el.scrollIntoView({behavior:'smooth',block:'start'});}break;}
  case 'pc-archive-save-draft':{rememberSections();const saved=editorSave();if(saved){location.hash=`${BASE}/templates/${saved.id}`;refresh();toast('标准模板已保存');}break;}
  case 'pc-archive-add-selected':{
   const ids=[...filters.selected],available=getTemplates().filter(t=>ids.every(id=>eligibleForms(t.directionId,t.variant).some(f=>f.id===id)));
   if(!available.length){toast('所选表单不适用于同一标准模板，请分别选择');break;}
   modal('加入标准模板',`<div class="archive-config"><form data-form="a-archive-add-forms"><label class="arc-modal-label"><span>选择标准模板</span><select name="template_id" ${meta('template_id')}>${available.map(t=>`<option value="${t.id}">${e(t.name)}</option>`).join('')}</select></label><div class="arc-modal-count">已选择 ${ids.length} 张表单</div><button type="submit" class="btn primary">加入模板</button></form></div>`);break;
  }
 }
 return true;
}
export function archiveForm(name,v,role){
 if(!name.startsWith('a-archive-'))return false;editable(role);
 if(name==='a-archive-list-schedule'){
  saveTemplateListSchedule(v);editor=null;closeModal();refresh();toast(v.kind==='followup'?'随访计划已保存':'执行计划已保存');return true;
 }
 if(name==='a-archive-template-schedule'){
  if(!editor||editor.customer)throw Error('请打开标准模板');
  applyTemplateArchiveSchedule(editor.value,v);markDirty();closeModal();refresh();toast('已应用到当前模板');return true;
 }
 if(name==='a-archive-template'){rememberSections();const saved=editorSave();if(saved){location.hash=`${BASE}/templates/${saved.id}`;refresh();toast('标准模板已保存');}}
 if(name==='a-archive-field-rule'){
  const d=editor?.value,form=d&&selectedForms(d).find(f=>f.fields.some(field=>field.id===v.field_id));if(!form)throw Error('记录项不属于当前模板');
  const label=String(v.field_label||'').trim();if(!label)throw Error('请填写记录项目名称');
  const options=value=>[...new Set(String(value||'').split(/\r?\n/).map(item=>item.trim()).filter(Boolean))];
  const count=Number(v.supplement_count);if(!Number.isInteger(count)||count<0||count>100)throw Error('请重新打开指标配置');
  const original=resolveTemplateField(d,form.fields.find(field=>field.id===v.field_id)),byId=new Map((original.supplements||[]).map(item=>[item.id,item]));
  const supplements=Array.from({length:count},(_,index)=>{const prefix='supplement_'+index+'_',title=String(v[prefix+'label']||'').trim(),id=String(v[prefix+'id']||'').trim();if(!title)return null;return {...(byId.get(id)||{}),id:id||v.field_id+'_supplement_'+index,label:title,type:String(v[prefix+'type']||'textarea'),unit:String(v[prefix+'unit']||'').trim(),raw:String(v[prefix+'raw']||'').trim(),options:options(v[prefix+'options'])};}).filter(Boolean);
  d.fieldOverrides={...(d.fieldOverrides||{}),[v.field_id]:{label,unit:String(v.field_unit||'').trim(),raw:String(v.field_rule||'').trim(),options:options(v.field_options),supplements}};
  markDirty();closeModal();refresh();toast('已应用到当前模板');
 }
 if(name==='a-archive-form-selection'){
  const d=editor.value,available=editor.customer?eligibleForms(d.directionId,d.variant):eligibleLibraryForms(d.directionId,d.variant),chosen=new Set(available.filter(f=>v['form-'+f.id]).map(f=>f.id));if(!chosen.size)throw Error('请至少选择一张表单');
  d.formIds=editor.customer?[...d.formIds.filter(id=>chosen.has(id)),...available.filter(f=>chosen.has(f.id)&&!d.formIds.includes(f.id)).map(f=>f.id)]:templateLibraryFormIds(d,[...chosen]);
  const fields=new Set(selectedForms(d).flatMap(f=>f.fields.map(x=>x.id)));d.fieldOverrides=Object.fromEntries(Object.entries(d.fieldOverrides||{}).filter(([id])=>fields.has(id)));markDirty();closeModal();refresh();toast('全案表单已更新');
 }
 if(name==='a-archive-add-forms'){
  const current=getTemplate(v.template_id);if(!current)throw Error('模板不存在');
  const saved=saveTemplate({...current,formIds:[...new Set([...current.formIds,...filters.selected])]});filters.selected.clear();editor=null;closeModal();templateFilters.direction=saved.directionId;location.hash=`${BASE}/templates/${saved.id}`;refresh();toast('已加入标准模板');
 }
 return true;
}
export function archiveInput(ev){
 if(handleCategorizedFormLibraryInput(ev)||handleStandardTemplateListInput(ev))return;
 if(recordSheetInput(ev)){captureCustomerDocumentValue(ev);return;}
 const control=ev.target.dataset.archiveControl;
 if(control==='form-search'){filters.query=ev.target.value;filters.page=1;updateLibrary();}
 if(editor){const key={'draft-name':'name','draft-record-frequency':'recordFrequency','draft-followup-frequency':'followupFrequency'}[control];if(key){editor.value[key]=ev.target.value;markDirty();}}
}
export function archiveChange(ev){
 if(handleCategorizedFormLibraryChange(ev)||handleStandardTemplateListChange(ev))return;
 if(recordSheetInput(ev)){captureCustomerDocumentValue(ev);return;}
 const target=ev.target,control=target.dataset.archiveControl;
 if(control==='direction-filter'){filters.direction=target.value;filters.page=1;updateLibrary();}
 if(control==='page-size'){filters.size=Number(target.value);filters.page=1;updateLibrary();}
 if(control==='select-form'){target.checked?filters.selected.add(target.dataset.id):filters.selected.delete(target.dataset.id);updateLibrary();}
 if(control==='select-page'){const visible=libraryMatches().slice((filters.page-1)*filters.size,filters.page*filters.size);for(const f of visible)target.checked?filters.selected.add(f.id):filters.selected.delete(f.id);updateLibrary();}
 if(control==='draft-direction'||control==='draft-variant'){
  rememberSections();const d=editor.value;if(control==='draft-direction'){d.directionId=target.value;d.variant=getDirection(d.directionId)?.variants[0]||'';}else d.variant=target.value;
  d.formIds=eligibleForms(d.directionId,d.variant).map(f=>f.id);d.fieldOverrides={};d.recordFrequency='';d.followupFrequency='';markDirty();refresh();
 }
}
