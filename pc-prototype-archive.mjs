import {reportRuleRows,reportReviewAction,resetReportReview} from './pc-current-requirements-ui.mjs';
import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {catalogue,getTemplates,getTemplate,getForm,getDirection,invalidateTemplatePublication} from './archive-indicator-config-model.mjs';
import {NV1_SERVICE_SOURCE as NV1} from './pc-nv1-service-source.mjs';
import {renderFollowupIntervals,mountFollowupIntervals} from './pc-followup-intervals.mjs';
import {INTERVENTION_EXECUTION_ROWS,INTERVENTION_TEMPLATE_ID} from './intervention-execution-preview.mjs';
import {ACCOMPANY_ROLE,ACCOMPANY_TEAM_FIELDS,ACCOMPANY_TEAM_REVISION_KEY,LEGACY_PROTOTYPE_ARCHIVE_KEY,PROTOTYPE_ARCHIVE_DEFINITIONS as defs,readPrototypeArchiveState as state,writePrototypeArchiveState as writeArchiveState,prototypeArchiveSlot as slot,readPrototypeArchiveRows as rowsOf,prototypeArchiveGlobalContext as globalCtx,prototypeArchiveSettings as settings,cleanPrototypeArchiveValue as clean,displayPlanScheduleValue,planScheduleFieldHtmlAttributes} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';

const operationKeys={'tier-edit':'tiers','stage-edit':'stages','standard-execution':'execution','standard-followup':'followup','flow-edit':'flows','team-edit':'team','delivery-edit':'reports','external-health-edit':'external'};
const labels={tiers:'服务档位',stages:'管理阶段',scenes:'个人群与家庭群',tools:'执行工具',roles:'责任岗位',content:'服务内容字典',plans:'执行与随访安排',flows:'服务流程',team:'服务团队',reports:'报告交付规则',external:'外部健康服务入口'};
let active=null,bound=false;
function write(value,type){const id=active?.ctx?.id,published=id&&!active.ctx.customer&&getTemplate(id)?.status==='正式发布';if(id&&!active.ctx.customer)invalidateTemplatePublication(id);if(type==='team')value[ACCOMPANY_TEAM_REVISION_KEY]=1;writeArchiveState(value);if(published)window.dispatchEvent(new Event('demo-change'));}
const pathOf=route=>String(route).split('?')[0];
const qOf=route=>new URLSearchParams(String(route).split('?')[1]||'');
const ctxOf=route=>{const query=qOf(route),parts=pathOf(route).split('/'),id=query.get('template')||(parts[0]==='archive-config'&&parts[1]==='templates'?parts[2]:'')||'',template=getTemplate(id);return {template,id:template?.id||id,version:query.get('version')||template?.version||'V1.0',scene:query.get('scene')||'',tier:query.get('tier')||'',stage:query.get('stage')||''};};
export function getServicePrototypeSettings(){const ctx=globalCtx();return {file:NV1.file,tiers:rowsOf('tiers',ctx),stages:rowsOf('stages',ctx),scenes:rowsOf('scenes',ctx),tools:rowsOf('tools',ctx),roles:rowsOf('roles',ctx),content:rowsOf('content',ctx),nodes:rowsOf('flows',ctx)};}
export function getStandardPrototype(templateId,version){const template=getTemplate(templateId),ctx={id:templateId,version:version||template?.version||'V1.0'},shared=globalCtx();return {templateId,version:ctx.version,source:NV1.file,cycle:rowsOf('cycle',ctx),packages:rowsOf('packages',ctx),execution:rowsOf('execution',shared),followup:rowsOf('followup',shared),flows:rowsOf('flows',ctx),...Object.fromEntries(['stages','tiers','scenes','tools','roles','content'].map(type=>[type,rowsOf(type,ctx)]))};}
const button=(text,action,type,attrs='',cls='secondary')=>`<button type="button" class="btn ${cls}" data-proto-archive="${action}" data-type="${type}" ${attrs}>${e(text)}</button>`;
function display(row,key){if(key==='hospital')return row.role===ACCOMPANY_ROLE?(row.hospital||'自由人员'):'—';const kind={stageId:'stages',scene:'scenes',tiers:'tiers',tier:'tiers',tool:'tools',role:'roles'}[key];return displayPlanScheduleValue(row,key,kind?{[kind]:settings(kind)}:{});}
function options(item,value){const source=settings(item.type);const opts=source.map(row=>[item.type==='stages'||item.type==='scenes'?row.id:row.name,row.name+(row.status==='停用'?'（停用）':'')]);const val=clean(value);if(val&&!opts.some(([id])=>id===val))opts.unshift([val,val]);return [['','请选择'],...opts];}
function rawFormValue(item,value,ctx,type){
 if(type==='team'&&item.key==='hospital')return select(item.label,item.key,item.options,value);
 if(type==='team'&&item.key==='role'){
  const roles=options(item,value);
  if(!roles.some(([id])=>id===ACCOMPANY_ROLE))roles.push([ACCOMPANY_ROLE,ACCOMPANY_ROLE]);
  return select(item.label,item.key,roles,clean(value));
 }
 if(item.type==='forms')return select(item.label,item.key,[['','请选择适用记录表'],...(ctx.template?.formIds||catalogue.forms.map(form=>form.id)).map(id=>[id,getForm(id)?.name||id])],value);
 if(['tiers','stages','scenes','tools','roles'].includes(item.type))return select(item.label,item.key,options(item,value),clean(value));
 if(item.options)return select(item.label,item.key,[['','请选择'],...item.options],value);
 return field(item.label,item.key,clean(value),item.type);
}
function formValue(item,value,ctx,type=''){const attrs=planScheduleFieldHtmlAttributes(type||'configuration',item,'prototypeArchiveRows.'+type+'[rowId].'+item.key);return rawFormValue(item,value,ctx,type).replace(/^<([a-z][\w-]*)/i,match=>match+' '+attrs);}
function contextQuery(ctx,extra={}){const q=new URLSearchParams({...(ctx.id?{template:ctx.id,version:ctx.version}:{}),...(ctx.scene?{scene:ctx.scene}:{}),...(ctx.tier?{tier:ctx.tier}:{}),...(ctx.stage?{stage:ctx.stage}:{}),...extra});return q.toString()?'?'+q:'';}
function selector(ctx,route){return select('标准方案','prototype-template',[['','共用服务标准'],...getTemplates().map(t=>[t.id,t.name])],ctx.id).replace('class="field"','class="pc-filter-field"')+field('版本','prototype-version',ctx.version).replace('class="field"','class="pc-filter-field"')+button('查看','select-template','',`data-base="${e(pathOf(route))}"`,'secondary');}
const serviceSections={tiers:[['tiers','客群分层']],stages:[['stages','管理阶段']],plans:[['execution','执行计划'],['followup','随访计划'],['cycle','周期配置'],['packages','服务包'],['content','服务内容字典']],flows:[['flows','服务节点'],['scenes','个人群与家庭群'],['tools','执行工具']],team:[['team','服务成员'],['roles','责任岗位']],reports:[['reports','报告交付规则']],external:[['external','外部健康服务入口']]};
const serviceAliases={scenes:'flows',tools:'flows',roles:'team',content:'plans'};
function serviceSelection(route){const original=pathOf(route).split('/')[2]||'flows',key=serviceAliases[original]||original,sections=serviceSections[key];if(!sections)return null;const requested=serviceAliases[original]?original:qOf(route).get('panel')||qOf(route).get('section');return {key,sections,type:sections.some(([id])=>id===requested)?requested:sections[0][0]};}
function sectionTabs(){return '';}

function filterDefinitions(type,ctx){const result=[];const choices=kind=>[['','全部'],...settings(kind).map(r=>[kind==='tiers'?r.name:r.id,r.name])];if(['flows','execution','followup','reports'].includes(type))result.push({key:'scene',label:'群组',options:choices('scenes'),selected:ctx.scene},{key:'stage',label:'管理阶段',options:choices('stages'),selected:ctx.stage});if(['flows','execution','followup','reports','content'].includes(type))result.push({key:'tier',label:'客群分层',options:choices('tiers'),selected:ctx.tier});result.push({key:'state',label:'状态',options:[['','全部'],['启用','启用'],['停用','停用']]});return result;}
function rowFilters(row){return {scene:row.scene||'',stage:row.stageId||row.stage||'',tier:clean(row.tiers||row.tier).split(/[／/、，,]/),state:row.status||''};}
function filterBar(ctx,type,route,includeContext=true,extra=''){return `<div id="pc-service-filter-bar" class="pc-list-filters">${includeContext&&defs[type].bound?selector(ctx,route):''}${extra}</div>`;}
function standardActions(ctx){return ctx.id?`<div class="inline-actions"><a class="btn secondary" href="#archive-config/templates/${e(ctx.id)}">标准全案</a><a class="btn secondary" href="#archive-config/templates/${e(ctx.id)}/preview${contextQuery(ctx)}">方案预览</a>${button('历史版本','history','')}</div>`:'';}
const columns={tiers:['name','description','content','order','status','source'],stages:['name','duration','range','focus','order','status','source'],scenes:['name','composition','target','privacy','status','source'],tools:['name','description','status','source'],roles:['name','responsibility','status','source'],content:['disease','tier','dimension','action','tool','material','source'],flows:['name','scene','tiers','stageId','week','relativeTime','dimension','content','tool','role','privacy','source'],execution:['itemId','name','scene','tiers','stageId','week','relativeTime','action','tool','role','source'],followup:['nodeId','name','scene','tiers','stageId','week','relativeTime','understand','tool','role','target','source']};
function matching(row,ctx){return (!ctx.scene||row.scene===ctx.scene)&&(!ctx.stage||row.stageId===ctx.stage||row.stage===ctx.stage)&&(!ctx.tier||clean(row.tiers||row.tier).replace(/[类档]/g,'').includes(clean(ctx.tier).replace(/[类档]/g,'')));}
function planLinks(type,row,ctx){if(ctx.customer||!['flows','execution','followup'].includes(type))return '';return `<a class="text-button" href="#archive-config/services/plans${contextQuery(ctx,{panel:'execution',node:row.id})}">执行计划</a>${type==='followup'||row.followup||row.followupRef?`<a class="text-button" href="#archive-config/services/plans${contextQuery(ctx,{panel:'followup',node:row.id})}">随访计划</a>`:''}${ctx.id?`<a class="text-button" href="#archive-config/templates/${e(ctx.id)}${contextQuery(ctx)}">标准方案</a>`:''}`;}
function panel(type,ctx,readonly=false,presentation={}){
 const def=defs[type],caption=presentation.title||def.title,rows=(type==='reports'?reportRuleRows(rowsOf(type,ctx),ctx.id+'@'+ctx.version):rowsOf(type,ctx)).filter(row=>!readonly||!['flows','execution','followup','reports','content'].includes(type)||matching(row,ctx)),cols=presentation.columns||columns[type]||(type==='reports'?[...def.fields.slice(0,6).map(x=>x.key),'reviewStatus']:def.fields.slice(0,6).map(x=>x.key));
 const width=key=>presentation.widths?.[key]??(key==='status'||key==='order'?112:/date|At$/.test(key)?136:['content','action','understand','description','focus','privacy','source'].includes(key)?240:180);
 const operationWidth=presentation.operationWidth??180;
 const value=(row,key)=>presentation.value?presentation.value(row,key):display(row,key);
 const add=presentation.addTypes?button('新增','choose-type',presentation.addTypes.join(','),'','primary'):button('新增','add',type,'','primary');
 const filterAttributes=presentation.noFilters?'data-ui-detail data-ui-no-filters data-ui-status-filter="off"':readonly?'':`data-ui-filter-host="pc-service-filter-bar" data-ui-status-filter="off" data-ui-filters="${e(JSON.stringify(filterDefinitions(type,ctx)))}"`;
 return `<section class="card pc-list-panel" data-proto-archive-panel="${type}"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>${e(caption)}</h2><span class="pc-list-count">共${rows.length}条</span></div>${readonly?'':add}</div><div class="table-wrap${presentation.noFilters?' pc-ui-table-scroll':''}"><table class="pc-standard-list" style="min-width:${cols.reduce((n,key)=>n+width(key),operationWidth)}px" aria-label="${e(caption)}" data-ui-list="${e(presentation.listId||('nv1-'+type+'-'+(ctx.id||'shared')))}" ${filterAttributes}><colgroup>${cols.map(key=>`<col style="width:${width(key)}px">`).join('')}<col style="width:${operationWidth}px"></colgroup><thead><tr>${cols.map(key=>`<th ${key==='status'?'data-ui-status':key==='order'?'data-ui-number':''}>${e(presentation.labels?.[key]||def.fields.find(x=>x.key===key)?.label||(key==='reviewStatus'?'审核状态':key))}</th>`).join('')}<th data-ui-operation>操作</th></tr></thead><tbody>${rows.map(row=>`<tr data-row-key="${e(row.id)}" data-ui-filter-values="${e(JSON.stringify(rowFilters(row)))}">${cols.map(key=>`<td title="${e(value(row,key))}">${e(value(row,key))}</td>`).join('')}<td data-ui-operation><div class="inline-actions">${button('查看','view',type,`data-id="${e(row.id)}"`)}${readonly?'':button('编辑','edit',type,`data-id="${e(row.id)}"`)+button('更多','more',type,`data-id="${e(row.id)}"`)+(type==='reports'?reportReviewAction(row,ctx.id+'@'+ctx.version):'')}</div></td></tr>`).join('')}</tbody></table></div>${readonly&&presentation.inlineDetails!==false?rows.map(row=>`<section class="arc-plan-form"><h3>${e(row.name||row.action||row.nodeId||def.title)}</h3><dl class="arc-plan-schedule">${def.fields.map(item=>`<div ${planScheduleFieldHtmlAttributes(type,item)}><dt>${e(item.label)}</dt><dd>${e(display(row,item.key))}</dd></div>`).join('')}</dl></section>`).join(''):''}</section>`;
}
const serviceListPresentation={
 flows:{title:'服务流程',columns:['name','tiers','stageId','scene','relativeTime','content','role','status'],labels:{name:'流程节点',tiers:'适用客群',scene:'服务场景',content:'执行内容'},widths:{name:180,tiers:136,stageId:136,scene:160,relativeTime:160,content:320,role:136},value:(row,key)=>key==='relativeTime'?clean(row.relativeTime||row.time)||'—':key==='content'?clean(row.content||row.action)||'—':display(row,key)},
 team:{title:'服务团队',columns:['name','role','hospital','responsibility','serviceTime','channel','customers','status'],labels:{name:'姓名',responsibility:'服务职责',customers:'负责客户'},widths:{name:136,role:136,hospital:136,responsibility:320,serviceTime:240,channel:180,customers:180}},
 scenes:{columns:['name','composition','target','privacy','status']},
 tools:{columns:['name','description','status']},
 roles:{columns:['name','responsibility','status']}
};
function unifiedPanel(types,ctx,route){
 if(serviceListPresentation[types[0]]){
  const type=serviceSelection(route).type;
  return panel(type,ctx,false,{...serviceListPresentation[type],addTypes:types,listId:'nv1-service-columns-20261110-'+type+'-'+(ctx.id||'shared')});
 }
 if(types.length===1)return panel(types[0],ctx);
 const data=types.flatMap(type=>rowsOf(type,ctx).map(row=>({type,row}))),selected=qOf(route).get('panel')||qOf(route).get('section')||'',filters=[{key:'recordType',label:'记录类型',options:[['','全部'],...types.map(type=>[type,defs[type].title])],selected},...filterDefinitions('flows',ctx)];
 return `<section class="card pc-list-panel" data-proto-archive-unified><div class="pc-list-toolbar"><div class="pc-list-title"><h2>配置明细</h2><span class="pc-list-count">共${data.length}条</span></div>${button('新增','choose-type',types.join(','),'','primary')}</div><div class="table-wrap"><table class="pc-standard-list" style="min-width:1850px" data-ui-list="nv1-unified-${e(types.join('-'))}-${e(ctx.id||'shared')}" data-ui-filter-host="pc-service-filter-bar" data-ui-status-filter="off" data-ui-filters="${e(JSON.stringify(filters))}"><thead><tr><th>记录类型</th><th>名称／事项</th><th>群组</th><th>客群分层</th><th>管理阶段</th><th>时间节点</th><th>工具／岗位</th><th>内容摘要</th><th data-ui-status>状态</th><th data-ui-operation>操作</th></tr></thead><tbody>${data.map(({type,row})=>`<tr data-row-key="${e(type+':'+row.id)}" data-source-type="${type}" data-source-id="${e(row.id)}" data-ui-filter-values="${e(JSON.stringify({...rowFilters(row),recordType:type}))}"><td>${e(defs[type].title)}</td><td>${e(row.name||row.itemId||row.nodeId||row.disease||defs[type].title)}</td><td>${e(display(row,'scene'))}</td><td>${e(row.tiers||row.tier||'—')}</td><td>${e(display(row,'stageId'))}</td><td>${e(row.relativeTime||row.time||row.duration||'—')}</td><td>${e([row.tool,row.role].filter(Boolean).join('／')||'—')}</td><td>${e(row.content||row.action||row.understand||row.description||row.responsibility||row.projects||row.range||row.stages||'—')}</td><td>${e(row.status||'—')}</td><td data-ui-operation><div class="inline-actions">${button('查看','view',type,`data-id="${e(row.id)}"`)}${button('编辑','edit',type,`data-id="${e(row.id)}"`)}${button('更多','more',type,`data-id="${e(row.id)}"`)}</div></td></tr>`).join('')}</tbody></table></div></section>`;
}
const standardDetails=[['execution','方案执行明细'],['followup','随访明细']];
const plansRoute='archive-config/services/plans';
const isPlansRoute=path=>path===plansRoute||path==='service-config/arrangements';
const isPlanDetail=type=>standardDetails.some(([kind])=>kind===type);
const sharedPlanPanel=route=>{
 const path=pathOf(route);
 const type=isPlansRoute(path)?qOf(route).get('panel'):path.startsWith('page-requirements/')?operationKeys[path.split('/')[1]]:null;
 return isPlanDetail(type)?type:'';
};
const isStandardDetailContext=ctx=>!ctx.customer&&(!!ctx.template||ctx.id==='new');
const detailPresentation={columns:['name','tiers','stageId','relativeTime','role','status'],widths:{name:180,tiers:112,stageId:112,relativeTime:136,role:112,status:88},noFilters:true,inlineDetails:false};
function planPanels(ctx){
 const route=active?.route||'archive-config/templates/'+encodeURIComponent(ctx.id),query=qOf(route),requested=query.get('module')||query.get('detail')||query.get('panel'),type=requested==='followup'?'followup':'execution';
 const shared=isStandardDetailContext(ctx);
 return `<div data-proto-archive-plans data-standard-detail="${type}">${panel(type,shared?globalCtx():ctx,shared,{
  ...detailPresentation,title:standardDetails.find(([key])=>key===type)[1],operationWidth:shared?112:180
 })}</div>`;
}
function renderPlansConfiguration(route,context,type){
 const links=[['','执行与随访安排'],...standardDetails].map(([kind,label])=>{
  const href='#'+plansRoute+(kind?'?panel='+kind:'');
  return `<a class="btn ${kind===type?'primary':'secondary'}" href="${href}" ${kind===type?'aria-current="page"':''}>${e(label)}</a>`;
 }).join('');
 const nav=`<nav class="inline-actions mb" aria-label="执行与随访安排">${links}</nav>`;
 if(!type)return renderFollowupIntervals(route,context,nav);
 const title=standardDetails.find(([kind])=>kind===type)[1],readonly=!['manager','admin'].includes(context.role);
 return `<div class="archive-config" data-proto-archive-page><div class="pc-title"><h1>${e(title)}</h1></div>${nav}
  ${panel(type,globalCtx(),readonly,{...detailPresentation,title,operationWidth:readonly?112:180})}</div>`;
}
function interventionScheduleSection(template,sourceTemplateId){
 if(sourceTemplateId!==INTERVENTION_TEMPLATE_ID)return '';
 const items=INTERVENTION_EXECUTION_ROWS.filter(row=>template.formIds?.includes(row.formId));
 if(!items.length)return '';
 const headers=['干预类型','执行事项','首次安排与频次','应提交内容','对应表单'];
 const body=items.map(row=>{
  const frequency=row.frequency==='daily'?'每天':'每周';
  const schedule='第'+row.day+'天 '+row.time+'起，'+frequency;
  return '<tr>'+[row.type,row.title+' · '+row.content,schedule,row.requiredRecord,getForm(row.formId)?.name].map(value=>'<td>'+e(value)+'</td>').join('')+'</tr>';
 }).join('');
 return '<section class="arc-plan-section"><div class="arc-plan-section-heading"><h2>干预执行计划</h2></div><div class="arc-plan-detail-body">'+
  '<table class="pc-detail-table" data-ui-detail aria-label="干预执行计划"><thead><tr>'+headers.map(label=>'<th scope="col">'+label+'</th>').join('')+
  '</tr></thead><tbody>'+body+'</tbody></table></div></section>';
}
export function renderStandardSchedulePreview(template,type='execution',sourceTemplateId=template?.id){
 const selected=type==='followup'?'followup':'execution',title=selected==='execution'?'方案执行预览':'随访预览',ctx={template,id:template?.id||'',version:template?.version||'V1.0'};
 const rows=template?rowsOf(selected,getTemplate(template.id)?globalCtx():ctx):[],technical=new Set(['itemId','nodeId','name','version','source','flow','formId','fieldRefs','order','boundaryNote']);
 const interventions=selected==='execution'&&template?interventionScheduleSection(template,sourceTemplateId):'';
 const fields=defs[selected].fields.filter(item=>!technical.has(item.key)),direction=getDirection(template?.directionId)?.name||'';
 const content=rows.map((row,index)=>`<section class="arc-plan-section" data-preview-schedule="${selected}"><div class="arc-plan-section-heading"><span class="arc-plan-section-number">${String(index+1).padStart(2,'0')}</span><div><h2>${e(row.name||('第'+(index+1)+'项安排'))}</h2></div></div><div class="arc-plan-detail-body"><section class="arc-plan-form"><article class="record-sheet rs-readonly rs-embedded arc-plan-schedule-sheet" data-ui-detail><div class="rs-sheet-body"><section class="rs-section"><div class="rs-grid">${fields.map(item=>{const value=display(row,item.key),wide=item.type==='textarea'||value.length>40;return `<div ${planScheduleFieldHtmlAttributes(selected,item)} class="rs-field${wide?' rs-wide':''}"><div class="rs-field-heading"><div class="rs-field-label">${e(item.label)}</div></div><div class="rs-input-unit rs-preview-blank"><span class="rs-read-value">${e(value)}</span></div></div>`;}).join('')}</div></section></div></article></section></div></section>`).join('');
 return `<div class="arc-plan-preview" data-preview-template="${e(template?.id||'')}" data-preview-kind="${selected}"><article class="arc-plan-paper" aria-label="${title}"><header class="arc-plan-cover"><h1>${title}</h1><div class="arc-plan-subtitle"><span>${e(template?.name||'标准方案')}</span>${direction?`<span>${e(direction)}</span>`:''}${template?.variant?`<span>${e(template.variant)}</span>`:''}</div></header><div class="arc-plan-sections">${interventions}${content||`<section class="arc-plan-section"><p class="arc-plan-pending">暂无${selected==='execution'?'方案执行':'随访'}明细</p></section>`}</div><footer class="arc-plan-document-footer"><span>${title}</span><span>${e(direction)}</span></footer></article></div>`;
}
// A customer uses its own prototype rows, copied once from the selected template.
function customerScheduleContext(draft,sourceTemplateId){
 if(!draft?.id||getTemplate(draft.id))return null;
 const source=getTemplate(sourceTemplateId),version=draft.version||source?.version||'V1.0';
 const ctx={template:draft,id:draft.id,version,scene:'',tier:'',stage:'',customer:true};
 const sourceCtx=globalCtx();
 const saved=state();let changed=false;
 for(const type of ['execution','followup']){const key=slot(type,ctx);if(Object.hasOwn(saved,key))continue;saved[key]=JSON.parse(JSON.stringify(rowsOf(type,sourceCtx)));changed=true;}
 if(changed)writeArchiveState(saved);
 return ctx;
}
export function renderPcCustomerSchedulePreview(draft,type='execution',sourceTemplateId=''){
 const ctx=customerScheduleContext(draft,sourceTemplateId);
 const interventionSource=draft?.id==='client-plan-mobile-diabetes-preview'?sourceTemplateId:'';
 return ctx?renderStandardSchedulePreview({...draft,version:ctx.version},type,interventionSource):'<div class="arc-plan-preview"><article class="arc-plan-paper"><p>尚未建立客户方案。</p></article></div>';
}
export function readSavedPcCustomerSchedule(draft,kind,module,sourceTemplateId=''){
 if(!draft?.id||getTemplate(draft.id)||!['execution','followup'].includes(kind))return [];
 const version=draft.version||getTemplate(sourceTemplateId)?.version||'V1.0';
 const key=slot(kind,{id:draft.id,version});
 let saved=state()?.[key];
 // The general reader fills missing rows and fields from shared settings.
 if(saved===undefined){
  try{saved=JSON.parse(globalThis.localStorage?.getItem(LEGACY_PROTOTYPE_ARCHIVE_KEY)||'{}')?.[key];}
  catch{return [];}
 }
 if(!Array.isArray(saved))return [];
 const values=(...items)=>[...new Set(items.map(clean).filter(Boolean))];
 const execution=kind==='execution';
 return saved.flatMap(row=>{
  if(!row||typeof row!=='object')return [];
  const form=getForm(row.formId),category=form?.categoryId||row.categoryId||row.category;
  const moduleId=/^(0[3-9]|1[01])$/.test(category)?category:'10';
  if(moduleId!==module.id)return [];
  const title=clean(row.title||row.name);
  const details=values(...(execution?[row.action,row.relationship,row.limits]:[row.understand,row.support,row.nextAgreement]),row.relativeTime,row.frequency)
   .filter(value=>value!==title);
  const requiredRecord=values(row.requiredRecord,execution?row.fieldRefs:row.records,row.requirements,form?.name);
  const day=Number(row.day);
  return [{day:Number.isSafeInteger(day)&&day>0?day:undefined,date:row.date,time:row.time,
   title,details,requiredRecord:requiredRecord.length?requiredRecord:undefined,
   method:row.method||row.submissionMethod||row.tool,
   status:['启用','停用'].includes(row.status)?undefined:row.status}];
 });
}
export function mountPcCustomerPlanDetails(root,route,context={},options={}){
 if(!/^client\/[^/]+\/(?:plan|archive)(?:\/preview)?$/.test(pathOf(route)))return false;
 const ctx=customerScheduleContext(options.draft,options.sourceTemplateId);if(!ctx)return false;
 if(pathOf(route).endsWith('/preview'))return true;
 const query=qOf(route);query.set('template',ctx.id);query.set('version',ctx.version);
 mountArchivePrototype(root,'archive-config/templates/'+encodeURIComponent(ctx.id)+'?'+query.toString(),context);
 active={root,route,context,ctx};
 return true;
}
function serviceView(route,ctx){
 const selected=serviceSelection(route);if(!selected)return null;
 const {key,sections,type}=selected,types=sections.map(([id])=>id),bound=types.find(id=>defs[id].bound)||types[0];
 const typeSelector=serviceListPresentation[key]?select('记录类型','prototype-record-type',types.map(id=>[id,defs[id].title]),type).replace('class="field"','class="pc-filter-field"'):'';
 return `<div class="archive-config" data-proto-archive-page><div class="pc-title"><h1>${e(labels[key])}</h1>${standardActions(ctx)}</div>${filterBar(ctx,bound,'archive-config/services/'+key,true,typeSelector)}${unifiedPanel(types,ctx,route)}</div>`;
}

export function renderArchivePrototype(route,context={}){const path=pathOf(route),ctx=ctxOf(route);const sharedPanel=sharedPlanPanel(route);if(isPlansRoute(path)||sharedPanel)return renderPlansConfiguration(route,context,sharedPanel);if(path.startsWith('archive-config/services/'))return serviceView(route,ctx);if(path==='archive-config/services')return serviceView('archive-config/services/flows',ctx);if(path.startsWith('page-requirements/')){const type=operationKeys[path.split('/')[1]];if(!type)return null;const from=qOf(route).get('from')||'archive-config/services/'+(type==='execution'||type==='followup'?'plans':type),local=ctx.id?ctx:ctxOf(from);return `<div class="archive-config" data-proto-archive-page><div class="pc-title"><h1>${e(defs[type].title)}</h1><a class="btn secondary" href="#${e(from)}">返回</a></div>${filterBar(local,type,route)}${panel(type,local)}</div>`;}return null;}
function redraw(){if(!active)return;const {root,route,context}=active,host=root.querySelector('[data-proto-archive-page]');if(host)host.outerHTML=renderArchivePrototype(route,context);else{const target=root.querySelector('[data-proto-archive-plans]');if(target)target.outerHTML=planPanels(active.ctx,pathOf(route).endsWith('/preview'));}window.dispatchEvent(new CustomEvent('pc-prototype-updated'));}
function showEditor(type,id,readonly=false){
 const ctx=active.ctx,def=defs[type],shared=isStandardDetailContext(ctx)&&isPlanDetail(type)&&/^archive-config\/templates\//.test(pathOf(active.route));
 const rows=rowsOf(type,shared?globalCtx():ctx),row=(type==='reports'?reportRuleRows(rows,ctx.id+'@'+ctx.version):rows).find(x=>x.id===id)||{},standard=(ctx.customer||/^archive-config\/templates\/[^/]+$/.test(pathOf(active.route)))&&['execution','followup'].includes(type);
 const hiddenKeys=new Set(['itemId','nodeId','version','source','flow','formId','fieldRefs','boundaryNote']);
 const accompanyField=item=>type==='team'&&ACCOMPANY_TEAM_FIELDS.includes(item);
 const visibleFields=def.fields.filter(item=>!(standard&&hiddenKeys.has(item.key))&&!(readonly&&row.role!==ACCOMPANY_ROLE&&accompanyField(item)));
 const hiddenFields=standard?def.fields.filter(item=>hiddenKeys.has(item.key)).map(item=>`<input type="hidden" name="${e(item.key)}" value="${e(row[item.key]??'')}">`).join(''):'';
 const formFields=visibleFields.map(item=>{
  const control=formValue(item,row[item.key]??'',ctx,type);
  return accompanyField(item)?`<div data-accompany-team-field ${row.role===ACCOMPANY_ROLE?'':'hidden'}>${control}</div>`:control;
 }).join('');
 const content=readonly?`<dl class="arc-plan-schedule">${visibleFields.map(item=>`<div ${planScheduleFieldHtmlAttributes(type,item)}><dt>${e(item.label)}</dt><dd>${e(display(row,item.key))}</dd></div>`).join('')}</dl>${standard?'':planLinks(type,row,ctx)}`:`<form data-proto-archive-form="${type}" data-id="${e(id||'')}">${hiddenFields}<div class="grid2">${formFields}</div><div class="form-actions">${button('取消','cancel','')}<button class="btn primary" type="submit">保存</button></div></form>`;
 const caption=standard?standardDetails.find(([key])=>key===type)[1]:def.title;
 modal((readonly?'查看':id?'编辑':'新增')+caption,`<div data-proto-archive-modal>${content}</div>`);
}
function act(el){const action=el.dataset.protoArchive,type=el.dataset.type,id=el.dataset.id,ctx=active.ctx;if(isPlanDetail(type)&&isStandardDetailContext(ctx)&&/^archive-config\/templates\//.test(pathOf(active.route))&&action!=='view')return;if(action==='cancel'){closeModal();if(el.tagName==='A'&&el.getAttribute('href')?.startsWith('#'))location.hash=el.getAttribute('href').slice(1);return;}if(action==='select-template'){const host=el.closest('[data-proto-archive-page]')||el.closest('[data-proto-archive-plans]')||active.root;const template=host.querySelector('[name="prototype-template"]')?.value||'',version=host.querySelector('[name="prototype-version"]')?.value||'V1.0';location.hash=(el.dataset.base||pathOf(active.route))+contextQuery({...ctx,id:template,version});return;}if(action==='history'){const keys=Object.keys(state()).filter(key=>key.startsWith(ctx.id+'@')),versions=[...new Set([ctx.version,...keys.map(key=>key.slice(ctx.id.length+1).split('/')[0])])];modal('标准方案历史版本',`<div class="stack">${versions.map(version=>`<a class="btn secondary" href="#archive-config/services/plans${contextQuery({...ctx,version})}" data-proto-archive="cancel">${e(version)}</a>`).join('')}</div>`);return;}if(action==='choose-type'){const kinds=type.split(',');modal('新增配置',`<div class="inline-actions">${kinds.map(kind=>button(defs[kind].title,'add',kind)).join('')}</div>`);return;}if(action==='more'){const rows=rowsOf(type,ctx),index=rows.findIndex(r=>r.id===id),row=rows[index];if(!row)return;modal('更多操作',`<div class="stack" data-proto-archive-more><div class="inline-actions">${button('复制','copy',type,`data-id="${e(id)}"`)}${button('上移','up',type,`data-id="${e(id)}" ${index===0?'disabled':''}`)}${button('下移','down',type,`data-id="${e(id)}" ${index===rows.length-1?'disabled':''}`)}${button(row.status==='停用'?'启用':'停用','toggle',type,`data-id="${e(id)}"`)}${button('删除','delete',type,`data-id="${e(id)}"`)}</div><div class="inline-actions">${planLinks(type,row,ctx).replaceAll('<a ','<a data-proto-archive="cancel" ')}</div></div>`);return;}if(['view','edit','add'].includes(action)){showEditor(type,action==='add'?'':id,action==='view');return;}if(['filter','reset'].includes(action)){const host=el.closest('[data-proto-archive-page]')||el.closest('[data-proto-archive-plans]')||active.root;const values={};for(const key of ['scene','stage','tier'])values[key]=action==='reset'?'':host.querySelector('[name="prototype-'+key+'"]')?.value||'';active.ctx={...ctx,...values};if(action==='reset'){host.querySelector('[name="prototype-search"]').value='';host.querySelector('[name="prototype-status"]').value='';}const keyword=host.querySelector('[name="prototype-search"]')?.value.trim().toLowerCase()||'',stateFilter=host.querySelector('[name="prototype-status"]')?.value||'';host.querySelectorAll('[data-proto-archive-panel]').forEach(panel=>{const list=rowsOf(panel.dataset.protoArchivePanel,ctx);panel.querySelectorAll('tbody tr[data-row-key]').forEach(tr=>{const row=list.find(r=>r.id===tr.dataset.rowKey);tr.hidden=!!(!row||['flows','execution','followup','reports','content'].includes(panel.dataset.protoArchivePanel)&&!matching(row,active.ctx)||keyword&&!Object.values(row).map(clean).join(' ').toLowerCase().includes(keyword)||stateFilter&&row.status!==stateFilter);});});return;}const saved=state(),key=slot(type,ctx),rows=rowsOf(type,ctx).map(r=>({...r})),index=rows.findIndex(row=>row.id===id);if(index<0)return;if(action==='delete'){modal('删除'+defs[type].title,`<div data-proto-archive-modal><p>确认删除？</p><div class="form-actions">${button('取消','cancel','')}${button('删除','delete-confirm',type,`data-id="${e(id)}"`,'primary')}</div></div>`);return;}if(action==='delete-confirm'){rows.splice(index,1);closeModal();}if(action==='copy')rows.splice(index+1,0,{...rows[index],id:'proto-'+Date.now(),name:rows[index].name?rows[index].name+'（副本）':rows[index].name});if(action==='toggle')rows[index].status=rows[index].status==='停用'?'启用':'停用';if(action==='up'&&index>0)[rows[index-1],rows[index]]=[rows[index],rows[index-1]];if(action==='down'&&index<rows.length-1)[rows[index+1],rows[index]]=[rows[index],rows[index+1]];saved[key]=rows.map((row,index)=>({...row,order:index+1}));write(saved,type);if(document.querySelector('[data-proto-archive-more]'))closeModal();redraw();toast('已保存');}
export function mountArchivePrototype(root,route,context={}){const path=pathOf(route),sharedPanel=sharedPlanPanel(route);if(isPlansRoute(path)&&!sharedPanel){mountFollowupIntervals(root,route,context);return true;}if(!sharedPanel&&!path.startsWith('archive-config/')&&!operationKeys[path.split('/')[1]])return false;let ctx=sharedPanel?globalCtx():ctxOf(route);if(!sharedPanel&&!ctx.id&&path.startsWith('page-requirements/'))ctx=ctxOf(qOf(route).get('from')||route);active={root,route,context,ctx};const match=path.match(/^archive-config\/templates\/([^/]+)(?:\/(preview))?$/),selectedModule=qOf(route).get('module')||qOf(route).get('detail')||qOf(route).get('panel');if(match&&!match[2]&&isPlanDetail(selectedModule)&&!root.querySelector('[data-proto-archive-plans]')){const host=root.querySelector('#archive-full-template');host?.insertAdjacentHTML('beforeend',planPanels(ctx));}if(!bound){document.addEventListener('change',event=>{
 const role=event.target.closest('[data-proto-archive-form="team"] [name="role"]');
 if(role){role.form.querySelectorAll('[data-accompany-team-field]').forEach(field=>{field.hidden=role.value!==ACCOMPANY_ROLE;});return;}
 const control=event.target.closest('[name="prototype-record-type"]');if(!control||!active)return;const selected=serviceSelection(active.route);if(!selected?.sections.some(([type])=>type===control.value))return;const query=qOf(active.route);query.delete('section');query.set('panel',control.value);location.hash='archive-config/services/'+selected.key+'?'+query.toString();});document.addEventListener('click',event=>{const el=event.target.closest('[data-proto-archive]');if(!el||!active)return;event.preventDefault();event.stopPropagation();act(el);},true);document.addEventListener('submit',event=>{const form=event.target.closest('[data-proto-archive-form]');if(!form||!active)return;event.preventDefault();event.stopPropagation();const type=form.dataset.protoArchiveForm;if(isPlanDetail(type)&&isStandardDetailContext(active.ctx)&&/^archive-config\/templates\//.test(pathOf(active.route)))return;const saved=state(),key=slot(type,active.ctx),rows=rowsOf(type,active.ctx).map(r=>({...r})),id=form.dataset.id||'proto-'+Date.now(),index=rows.findIndex(r=>r.id===id),row={...(index>=0?rows[index]:{}),id,...Object.fromEntries(new FormData(form).entries()),updatedAt:new Date().toISOString().slice(0,16)};if(index>=0)rows[index]=row;else rows.push({...row,order:row.order||rows.length+1,status:row.status||'启用'});saved[key]=rows;write(saved,type);if(type==='reports')resetReportReview(active.ctx.id+'@'+active.ctx.version,id);closeModal();redraw();toast('已保存');},true);bound=true;}const wanted=qOf(route).get('node'),panel=qOf(route).get('panel');if(wanted&&!(match&&!match[2])){const target=[...root.querySelectorAll('[data-proto-archive-panel] tr[data-row-key],[data-proto-archive-unified] tr[data-row-key]')].find(tr=>(tr.dataset.sourceId||tr.dataset.rowKey)===wanted&&(!panel||(tr.dataset.sourceType||tr.closest('[data-proto-archive-panel]')?.dataset.protoArchivePanel)===panel));target?.scrollIntoView?.({block:'center'});}return !!sharedPanel||path.startsWith('archive-config/services')||!!match||!!operationKeys[path.split('/')[1]];}
