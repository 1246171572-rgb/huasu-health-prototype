import {catalogue,getDefaultTemplates,getDirection,getForm,getTemplate,makeDraft,saveTemplate,resolveTemplateField} from './archive-indicator-config-model.mjs';
import {getTemplateLibraryForms} from './pc-form-library-model.mjs';
import {ARCHIVE_SCHEDULE_PRESETS} from './pc-archive-schedule-presets.mjs';
import {addPlanDays,EXECUTION_PLAN_COLUMNS} from './pc-client-execution-plan-model.mjs';
import {FOLLOWUP_PLAN_COLUMNS} from './pc-client-followup-plan-model.mjs';
import {renderSchedulePreviewTable} from './pc-client-execution-preview.mjs';
import {btn,e,modal} from './ui.mjs?v=20261028c';

const templatesById=new Map(getDefaultTemplates().map(template=>[template.id,template]));
const groupLabels={bp:'风险等级',t2dm:'管理类别',hyperuricemia:'病程阶段',weight:'管理类别',constitution:'体质类别'};
const executionContent={
 '04':'提交已有生活记录',
 '05':'汇总已有活动记录',
 '06':'回顾近期感受并提交已有记录',
 '07':'汇总已选非医疗养生活动的实际参与记录',
 '08':'汇总已有用药安排的实际执行记录',
 '09':'提交本期教育参与或技能掌握记录',
 '11':'汇总本阶段已有记录',
};
const standardColumns=['指标名称','单位','间隔天数','计划时间'];
const specs={
 execution:{title:'执行方案',contentLabel:EXECUTION_PLAN_COLUMNS[3],methodLabel:EXECUTION_PLAN_COLUMNS[5],time:'19:00',method:'上传记录'},
 followup:{title:'随访方案',contentLabel:FOLLOWUP_PLAN_COLUMNS[3],methodLabel:FOLLOWUP_PLAN_COLUMNS[5],time:'15:00',method:'电话随访'},
};
const storageKey=(formId,kind)=>`huasuo-pc-archive-schedule:${formId}:${kind}`;

function schedulePreset(categoryId,directionId){
 const category=ARCHIVE_SCHEDULE_PRESETS[categoryId];
 return category&&Object.hasOwn(category,directionId)?category[directionId]:null;
}

function defaultContent(categoryId,directionId,kind,label,recordWindowDays){
 if(['03','10','11'].includes(categoryId)&&['dyslipidemia','hyperuricemia','hcy'].includes(directionId)){
  return kind==='execution'?`有新报告时，提交其中已有的${label}记录`:`核对已有报告中的${label}记录及日期`;
 }
 if(kind==='followup'){
  return categoryId==='11'?`核对本阶段已有的${label}记录与上期对照`:`核对已有的${label}记录，了解记录和提交困难`;
 }
 if(recordWindowDays)return `在连续${recordWindowDays}天的记录期内填写${label}`;
 const action=executionContent[categoryId]||'按已有安排提交记录';
 return `${action}（${label}）`;
}

function storedSchedule(formId,kind,storage){
 try{
  const saved=JSON.parse(storage?.getItem(storageKey(formId,kind))||'null');
  return Array.isArray(saved)?saved:[];
 }catch{return [];}
}

export function readArchiveSchedule(categoryId,directionId,kind,storage=globalThis.localStorage){
 const preset=schedulePreset(categoryId,directionId);
 if(!preset||!Object.hasOwn(specs,kind))throw Error('未找到方案');
 const spec=specs[kind];
 const saved=storedSchedule(preset.formId,kind,storage);
 const byId=new Map(saved.filter(row=>row?.id).map(row=>[row.id,row]));
 return preset.groups.filter(group=>group[kind]).flatMap((group,legacyIndex)=>group.fields.map(([formId,fieldRefId])=>{
  const field=getForm(formId).fields.find(item=>item.id===fieldRefId);
  const riskTemplateId=group.templateId||null;
  const id=[kind,riskTemplateId||'all',fieldRefId].join(':');
  const legacy=saved[legacyIndex];
  const settings=byId.get(id)||(legacy?.id?null:legacy);
  const legacyDays=Number(settings?.interval)*(settings?.unit==='月'?30:1);
  const intervalDays=settings?.intervalDays??(Number.isSafeInteger(legacyDays)&&legacyDays>0?legacyDays:group[kind]);
  const time=kind==='execution'?group.executionTime||spec.time:spec.time;
  const recordWindowDays=kind==='execution'?group.recordWindowDays:undefined;
  return {id,kind,riskTemplateId,risk:templatesById.get(riskTemplateId)?.variant,intervalDays,
   time:settings?.time||time,content:settings?.content??defaultContent(categoryId,directionId,kind,field.label,recordWindowDays),
   method:settings?.method??spec.method,recordWindowDays,
   formId,fieldRefId,indicatorId:field.indicatorId,valueRole:'actual',label:field.label,unit:field.unit};
 }));
}

export function readTemplateArchiveSchedule(template,categoryId,kind){
 if(!schedulePreset(categoryId,template.directionId))return [];
 const formIds=new Set(template.formIds);
 const overrides=template.archiveScheduleOverrides?.[categoryId]?.[kind]||{};
 return readArchiveSchedule(categoryId,template.directionId,kind)
  .filter(row=>formIds.has(row.formId)&&(!row.riskTemplateId||row.risk===template.variant))
  .map(row=>{
   const field=resolveTemplateField(template,getForm(row.formId).fields.find(item=>item.id===row.fieldRefId));
   const settings=overrides[row.id];
   return {...row,...settings,label:field.label,unit:field.unit};
  });
}

export function readLibraryTemplateSchedule(template,categoryId,kind,libraryForms=getTemplateLibraryForms(template)){
 if(!Object.hasOwn(specs,kind)||Number(categoryId)<3)return [];
 const forms=libraryForms.filter(form=>form.categoryId===categoryId);
 const previous=schedulePreset(categoryId,template.directionId)?readArchiveSchedule(categoryId,template.directionId,kind)
  .filter(row=>!row.riskTemplateId||row.risk===template.variant):[];
 const byField=new Map(previous.map(row=>[row.formId+'\0'+row.fieldRefId,row]));
 const overrides=template.archiveScheduleOverrides?.[categoryId]?.[kind]||{};
 const spec=specs[kind];
 return forms.flatMap(form=>form.fields.map(source=>{
   const field=source;
   const original=byField.get(form.id+'\0'+field.id);
   const row=original||{id:[kind,'all',field.id].join(':'),kind,formId:form.id,fieldRefId:field.id,
    indicatorId:field.indicatorId,valueRole:'actual',intervalDays:'',time:spec.time,method:spec.method,
    content:defaultContent(categoryId,template.directionId,kind,field.label)};
   const settings=overrides[row.id];
   return {...row,...settings,label:field.label,unit:field.unit};
  }));
}

export function renderTemplateArchiveSchedulePreview(template,kind,module){
 // A fixed example for the template preview only. The first displayed item is on day one.
 const start='2026-11-12',duration=30;
 const period={start,duration,end:addPlanDays(start,duration-1)};
 const records=readLibraryTemplateSchedule(template,module.id,kind)
  .filter(row=>Number.isSafeInteger(row.intervalDays)&&row.intervalDays>0).flatMap(row=>{
  const limit=Math.min(duration,row.recordWindowDays||duration);
  const days=Array.from({length:Math.ceil(limit/row.intervalDays)},(_,index)=>1+index*row.intervalDays);
  return days.map(day=>({day,date:addPlanDays(start,day-1),time:row.time,title:row.content,
   requiredRecord:row.label,method:row.method,status:'未到时间',tone:'blue'}));
 }).sort((a,b)=>a.day-b.day||a.time.localeCompare(b.time));
 return renderSchedulePreviewTable(kind,module,records,period,{title:kind==='followup'?'随访计划':'执行计划'});
}

export function renderArchiveScheduleButtons(categoryId,directionId,formId,{template=false}={}){
 const preset=schedulePreset(categoryId,directionId);
 if(!preset)return '';
 if(formId&&formId!==preset.formId&&!preset.groups.some(group=>group.fields.some(([sourceId])=>sourceId===formId)))return '';
 const action=template?'pc-archive-edit-template-schedule':'pc-archive-edit-schedule';
 return Object.entries(specs).map(([kind,spec])=>btn(spec.title,action,'secondary',`data-category="${categoryId}" data-direction="${directionId}" data-kind="${kind}"`)).join('');
}

function scheduleColumns(directionId,spec,grouped){
 return [...(grouped?[groupLabels[directionId]]:[]),...standardColumns,spec.methodLabel,spec.contentLabel];
}

export function renderTemplateArchiveScheduleTables(template,categoryId){
 const {directionId}=template;
 if(Number(categoryId)<3||!getTemplateLibraryForms(template).some(form=>form.categoryId===categoryId))return '';
 return Object.entries(specs).map(([kind,spec])=>{
  const rows=readLibraryTemplateSchedule(template,categoryId,kind),grouped=rows.some(row=>row.risk);
  const columns=scheduleColumns(directionId,spec,grouped);
  const body=rows.map(row=>{
   const cells=[...(grouped?[row.risk]:[]),row.label,row.unit,row.intervalDays,row.time,row.method,row.content];
   return `<tr data-schedule-row-id="${e(row.id)}" data-field-ref-id="${e(row.fieldRefId)}" data-indicator-id="${e(row.indicatorId)}">${cells.map(value=>`<td>${e(value||'—')}</td>`).join('')}</tr>`;
  }).join('');
  const edit=btn(spec.title,'pc-archive-edit-template-schedule','secondary',`data-category="${e(categoryId)}" data-direction="${e(directionId)}" data-kind="${e(kind)}"`);
  return `<div class="arc-standard-schedule-table" data-standard-schedule-kind="${kind}">${edit}
   <div class="table-wrap"><table class="pc-form-detail" data-ui-detail aria-label="${spec.title}">
    <thead><tr>${columns.map(label=>`<th scope="col">${e(label)}</th>`).join('')}</tr></thead>
    <tbody>${body||`<tr><td colspan="${columns.length}">暂无适用指标</td></tr>`}</tbody>
   </table></div>
  </div>`;
 }).join('');
}

function scheduleEditorTable(rows,directionId,kind,{allowUnset=false,prefix='',labelPrefix=''}={}){
 const spec=specs[kind],{title,contentLabel,methodLabel}=spec;
 const grouped=rows.some(row=>row.risk);
 const columns=scheduleColumns(directionId,spec,grouped);
 const body=rows.map(row=>{
  const suffix='_'+prefix+row.id;
  const fieldLabel=[labelPrefix,row.risk,row.label].filter(Boolean).join(' · ');
  return `<tr data-schedule-row-id="${e(row.id)}" data-field-ref-id="${e(row.fieldRefId)}" data-indicator-id="${e(row.indicatorId)}">
   ${grouped?`<td>${e(row.risk)}</td>`:''}
   <th scope="row">${e(row.label)}</th>
   <td>${e(row.unit||'—')}</td>
   <td class="pc-form-content"><input name="intervalDays${suffix}" aria-label="${e(fieldLabel+'间隔天数')}" type="number" min="1" step="1" value="${e(row.intervalDays)}" ${allowUnset?'':'required'}></td>
   <td class="pc-form-content"><input name="time${suffix}" aria-label="${e(fieldLabel+'计划时间')}" type="time" value="${e(row.time)}"></td>
   <td class="pc-form-content"><input name="method${suffix}" aria-label="${e(fieldLabel+methodLabel)}" value="${e(row.method)}" required></td>
   <td class="pc-form-content"><textarea name="content${suffix}" aria-label="${e(fieldLabel+contentLabel)}" rows="2" required>${e(row.content)}</textarea></td>
  </tr>`;
 }).join('');
 return `<div class="table-wrap">
   <table class="pc-form-detail" data-ui-detail aria-label="${title}">
    <colgroup>${grouped?'<col class="risk-schedule-group">':''}<col class="risk-schedule-indicator"><col class="risk-schedule-unit"><col class="risk-schedule-interval"><col class="risk-schedule-time"><col class="risk-schedule-method"><col></colgroup>
    <thead><tr>${columns.map(label=>`<th scope="col">${e(label)}</th>`).join('')}</tr></thead>
    <tbody>${body||`<tr><td colspan="${columns.length}">暂无适用指标</td></tr>`}</tbody>
   </table>
  </div>`;
}

export function editArchiveSchedule(categoryId,directionId,kind,template){
 const rows=template?readLibraryTemplateSchedule(template,categoryId,kind):readArchiveSchedule(categoryId,directionId,kind);
 const {title}=specs[kind],subject=template?template.name:getDirection(directionId).name;
 const formAction=template?'a-archive-template-schedule':'a-archive-schedule';
 const submit=template?'应用到当前模板':'保存';
 modal(subject+(template?' · ':'')+title,`<form class="pc-form-sheet risk-schedule-form" data-form="${formAction}" data-current-wide>
  <input type="hidden" name="categoryId" value="${categoryId}"><input type="hidden" name="directionId" value="${directionId}"><input type="hidden" name="kind" value="${kind}">
  ${scheduleEditorTable(rows,directionId,kind,{allowUnset:!!template})}
  <div class="form-actions">${btn('取消','close-modal','secondary')}${rows.length?`<button type="submit" class="btn primary">${submit}</button>`:''}</div>
 </form>`);
}

function templateScheduleGroups(template,kind){
 const forms=getTemplateLibraryForms(template),categories=new Set(forms.map(form=>form.categoryId));
 return catalogue.categories.filter(category=>Number(category.id)>=3&&categories.has(category.id))
  .map(category=>({category,rows:readLibraryTemplateSchedule(template,category.id,kind,forms)}));
}

export function templateListScheduleSummary(template,kind){
 const rows=templateScheduleGroups(template,kind).flatMap(group=>group.rows);
 const configured=rows.filter(row=>Number.isSafeInteger(row.intervalDays)&&row.intervalDays>0);
 if(!configured.length)return kind==='followup'?'未配置随访周期':'未配置采集周期';
 const intervals=[...new Set(configured.map(row=>row.intervalDays))].sort((a,b)=>a-b);
 const times=[...new Set(configured.map(row=>row.time).filter(Boolean))].sort();
 const frequency='每'+intervals.slice(0,3).join('、')+'天'+(intervals.length>3?'等'+intervals.length+'种周期':'');
 const time=times.slice(0,2).join('、')+(times.length>2?'等'+times.length+'个时间':'');
 return [`已配置 ${configured.length}/${rows.length} 项`,frequency,time].filter(Boolean).join('；');
}

export function editTemplateListSchedule(templateId,kind){
 const template=getTemplate(templateId);
 if(!template||!Object.hasOwn(specs,kind))throw Error('未找到标准模板计划');
 const groups=templateScheduleGroups(template,kind),title=kind==='followup'?'修改随访计划':'修改执行计划';
 const content=groups.map(({category,rows},index)=>`<details class="arc-template-schedule-section" name="template-list-schedule" data-list-schedule-category="${e(category.id)}" ${index===0?'open':''}>
  <summary><strong>${e(category.name)}</strong><span>${rows.length} 项指标</span></summary>
  ${scheduleEditorTable(rows,template.directionId,kind,{allowUnset:true,prefix:category.id+':',labelPrefix:category.name})}
 </details>`).join('');
 modal(template.name+' · '+title,`<form class="pc-form-sheet risk-schedule-form arc-template-list-schedule" data-form="a-archive-list-schedule" data-current-wide>
  <input type="hidden" name="templateId" value="${e(template.id)}"><input type="hidden" name="kind" value="${e(kind)}">
  ${content||'<p>暂无适用指标</p>'}
  <div class="form-actions">${btn('取消','close-modal','secondary')}${groups.some(group=>group.rows.length)?'<button type="submit" class="btn primary">保存</button>':''}</div>
 </form>`);
}

export function saveTemplateListSchedule(values,storage=globalThis.localStorage){
 const {templateId,kind}=values,template=getTemplate(templateId,storage);
 if(!template||!Object.hasOwn(specs,kind))throw Error('未找到标准模板计划');
 const draft=makeDraft(template);
 for(const {category} of templateScheduleGroups(draft,kind)){
  applyTemplateArchiveSchedule(draft,{...values,categoryId:category.id,kind},{prefix:category.id+':'});
 }
 return saveTemplate(draft,storage);
}

function readScheduleInputs(rows,values,{allowUnset=false,prefix=''}={}){
 return rows.map(({id})=>{
  id=prefix+id;
  const rawInterval=String(values['intervalDays_'+id]??'').trim();
  const intervalDays=Number(values['intervalDays_'+id]);
  const time=String(values['time_'+id]||'');
  const content=String(values['content_'+id]||'').trim();
  const method=String(values['method_'+id]||'').trim();
  if(allowUnset&&!rawInterval)return {intervalDays:'',time,content,method};
  if(!Number.isSafeInteger(intervalDays)||intervalDays<1)throw Error('间隔天数须为正整数');
  if(time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('请填写有效的计划时间');
  if(!content||!method)throw Error('请填写事项和方式');
  return {intervalDays,time,content,method};
 });
}

export function applyTemplateArchiveSchedule(template,values,{prefix=''}={}){
 const {categoryId,kind}=values;
 const rows=readLibraryTemplateSchedule(template,categoryId,kind);
 const settings=readScheduleInputs(rows,values,{allowUnset:true,prefix});
 const overrides=template.archiveScheduleOverrides||={};
 const section=overrides[categoryId]||={};
 section[kind]=Object.fromEntries(rows.map((row,index)=>[row.id,settings[index]]));
}

export function saveArchiveSchedule(values,storage=globalThis.localStorage){
 const {categoryId,directionId,kind}=values;
 const rows=readArchiveSchedule(categoryId,directionId,kind,storage);
 const settings=readScheduleInputs(rows,values);
 const saved=rows.map(({id,riskTemplateId,formId,fieldRefId,indicatorId,valueRole,recordWindowDays},index)=>
  ({id,kind,riskTemplateId,formId,fieldRefId,indicatorId,valueRole,recordWindowDays,...settings[index]}));
 storage.setItem(storageKey(schedulePreset(categoryId,directionId).formId,kind),JSON.stringify(saved));
}
