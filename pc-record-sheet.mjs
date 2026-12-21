import {healthFieldHtmlAttributes,healthFieldDefinition} from './health-field-contract.mjs';
// UI-only record sheets. Definitions come from the active archive configuration.
const e=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const values=new Map();
// In-memory preview references only. No customer records or browser storage are written.
const sourceValues=new Map();
const supported=new Set(Array.from({length:11},(_,index)=>String(index+1).padStart(2,'0')));
export const supportsRecordSheet=form=>supported.has(form?.categoryId);
const title=form=>String(form.name||'').replace(/^表\d+(?:\.\d+)?\s*/, '');
const safe=value=>String(value??'');
const roleNames={actual:'本期记录',baseline:'基线记录',target:'目标安排',previous:'上期记录'};
export function recordFieldSlots(field){
 const roles=field.recordRoles?.length?field.recordRoles:['actual'];
 const weeks=(field.columnLabels||[]).filter(label=>/^第[一二三四五六七八九十\d]+周$/.test(label));
 if(weeks.length)return weeks.flatMap(week=>roles.map(role=>({id:role+':'+week,label:week+(roles.length>1?' · '+(roleNames[role]||role):'')})));
 return roles.map(role=>({id:roles.length===1&&role==='actual'?'':role,label:roleNames[role]||role}));
}
const parentValues=(current,id)=>Object.entries(current).filter(([key])=>key===id||key.startsWith(id+'::slot:')).flatMap(([,value])=>Array.isArray(value)?value:[value]);

const personalGroups=[
 ['本人信息',/^(姓名|性别|出生日期|年龄|身份证号)$/],
 ['联系方式与住址',/电话|联系人|住址|户籍|常住/],
 ['社会与保障信息',/工作单位|民族|文化程度|职业|婚姻|费用支付/],
 ['血型与过敏情况',/血型|过敏/],
 ['既往健康情况',/已有疾病|暴露史|手术|外伤|输血/],
 ['家族与遗传情况',/家族|遗传|残疾/],
 ['建档信息',/建档/]
];
export const CATEGORY_RECORD_GROUPS={
 '03':[['身体与已有目标',/血压|收缩压|舒张压|血糖|糖化|体重|胆固醇|甘油|尿酸|同型/],['管理与服务安排',/.*/]],
 '04':[['饮食与饮水',/摄入|食盐|烹调油|饮水|饮料|主食|蔬菜|水果|蛋|奶|肉|谷物|进餐|食品|漏餐|加餐|早餐|午餐|晚餐/],['睡眠与作息',/睡眠|起床|就寝|入睡|夜醒|午睡|困倦|作息|屏幕/],['吸烟与饮酒',/吸烟|烟草|二手烟|饮酒|酒精/],['生活感受与环境',/.*/]],
 '05':[['日常活动与久坐',/一般活动|久坐|户外|主动锻炼|步行/],['抗阻活动',/抗阻/],['活动感受与休息',/.*/]],
 '06':[['情绪与日常影响',/情绪|焦虑|低落|担忧|心理压力|困扰|紧张|孤独/],['社会支持与参与',/.*/]],
 '07':[['养生与生活支持',/养生|生活协助|调理/],['产品与服务记录',/.*/]],
 '08':[['已有用药安排',/已有药|用药类别|用药持续|规格|胰岛素|剂量|时间/],['服药提醒与执行',/.*/]],
 '09':[['学习内容与参与',/主题|形式|参与/],['知识掌握与后续教育',/.*/]],
 '10':[['身体与检测记录',/收缩压|舒张压|心率|脉率|身高|体重|BMI|腰围|血糖|糖化|胆固醇|甘油|尿酸|尿|肌酐|同型/],['生活方式记录',/摄入|食盐|饮水|蔬菜|水果|睡眠|吸烟|饮酒|活动|久坐/],['执行情况与随访记录',/.*/]],
 '11':[['身体指标与阶段变化',/收缩压|舒张压|心率|体重|BMI|腰围|血糖|糖化|胆固醇|甘油|尿酸|同型/],['生活方式与执行情况',/睡眠|活动|情绪|用药|次数|摄入|饮水|吸烟|饮酒/],['教育与阶段结果',/.*/]]
};
const baselineGroups=[
 ['本次健康关注',/本人最希望|诉求影响|近期不适/],
 ['测量信息',/^测量(日期|时间|场景|体位)$/],
 ['体格测量',/^(身高|体重|BMI|腰围|臀围|体脂率|肌肉量)$/],
 ['血压与生命体征',/收缩压|舒张压|心率|脉率|体温|呼吸频率/],
 ['血脂记录',/胆固醇|甘油三酯|HDL|载脂|脂蛋白/],
 ['血糖记录',/血糖|糖化|TIR|TBR/],
 ['肾功能与相关记录',/肌酐|血尿素|肾小球|尿酸|同型半胱|HCY|Hcy/],
 ['尿液检查记录',/尿蛋白|尿糖|尿酮|尿潜血|尿白蛋白|尿微量/],
 ['血常规与电解质记录',/血红蛋白|白细胞|血小板|血钾|血钠/],
 ['肝功能及其他检验',/转氨酶|白蛋白|胆红素|肌酸激酶/],
 ['已有体质资料',/体质|舌面|舌象/],
 ['睡眠与日间感受',/睡眠|夜间|困倦|入睡|夜醒|早醒|打鼾|憋醒/],
 ['疼痛与活动感受',/疼痛|麻木|日常活动影响/],
 ['已有健康情况',/疾病|确诊|不适|低血糖经历|病程|风险|升高程度|既有结论|已有痛风石/],
 ['饮食与生活记录',/素食|漏餐|饮食|饮水|锻炼/],
 ['口腔与生活功能',/口腔|视力|听力|运动功能|水肿/],
 ['记录能力与生活支持',/记录能力|协助|健康自评|自理能力|职业暴露/]
];

export function recordSheetGroups(form){
 const groups=[],rules=form.categoryId==='01'?personalGroups:CATEGORY_RECORD_GROUPS[form.categoryId]||baselineGroups;
 for(const field of form.fields||[]){
  const label=rules.find(([,test])=>test.test(field.label))?.[0]||'其他已有资料';
  let group=groups.find(item=>item.label===label);
  if(!group){group={id:'rs-group-'+groups.length,label,fields:[]};groups.push(group);}
  group.fields.push(field);
 }
 const order=label=>{const index=rules.findIndex(([name])=>name===label);return index<0?rules.length:index;};
 groups.sort((a,b)=>order(a.label)-order(b.label));
 return groups;
}

export function recordSheetBindings(form){
 return recordSheetGroups(form).flatMap((group,groupIndex)=>group.fields.flatMap((field,fieldIndex)=>[
  {formId:form.id,fieldRefId:field.id,indicatorId:field.indicatorId,group:group.label,groupIndex,fieldIndex,frontendKey:`recordSheet.${form.id}.${field.id}`,label:field.label,type:field.type,unit:field.unit||'',options:field.options||[],sourceFieldIds:field.sourceFieldIds||[],valueSlots:recordFieldSlots(field),occurrences:field.presentation?.occurrences||[],repeatBySelection:!!field.presentation?.repeatSupplementsBySelection},
  ...(field.supplements||[]).map((s,index)=>({formId:form.id,fieldRefId:field.id,indicatorId:field.indicatorId,supplementId:s.id,group:group.label,groupIndex,fieldIndex,childIndex:index,frontendKey:`recordSheet.${form.id}.${field.id}.supplement.${s.id}`,label:s.label,type:s.type,unit:s.unit||'',options:s.options||[],sourceFieldIds:field.sourceFieldIds||[]}))
 ]));
}

function control(field,{formId,parentId='',readonly=false,blankPreview=false,current={},slotId='',slotLabel='',occurrence='',targetValues,editableRecordCell}={}){
 const id='rs-'+formId+'-'+(parentId?parentId+'-':'')+field.id+(slotId?'-'+slotId:'')+(occurrence?'-'+occurrence:'');
 const {fieldKey,role,targetValue,value,unit}=recordCell(field,{parentId,current,slotId,occurrence,targetValues});
 const options=field.options||[],automatic=field.requirement?.inputMode==='automatic';
 const contract=parentId?{...healthFieldDefinition(parentId),supplementId:field.id}:field;
 const filling=readonly&&!parentId&&role==='actual'&&editableRecordCell?.({field,slotId,occurrence});
 const required=!filling&&['建档必填','基线必填'].includes(field.requirementStatus);
 const contractMetadata=healthFieldHtmlAttributes(contract,role,'recordSheet.current[recordSheetKey]');
 const binding=`${contractMetadata} data-field-occurrence="${e(occurrence)}" data-field-slot="${e(slotId)}" data-rs-key="${e(fieldKey)}" data-rs-label="${e(field.label)}" data-rs-type="${e(field.type)}" ${required?'required aria-required="true"':''}`;
 const controlLabel=(occurrence?occurrence+' ':'')+field.label+(slotLabel?' '+slotLabel:'');
 const common=`id="${e(id)}" name="${e(id)}" aria-label="${e(controlLabel)}" ${binding}`;
 if(readonly&&!filling){
  if(blankPreview&&targetValue===undefined){
   if(options.length)return `<div ${contractMetadata} class="rs-options rs-preview-options" aria-label="${e(controlLabel)}">${options.map(option=>`<span class="rs-option">□ ${e(option)}</span>`).join('')}</div>${field.unit?`<span class="rs-unit">${e(field.unit)}</span>`:''}`;
   return `<div ${contractMetadata} class="rs-input-unit rs-preview-blank" aria-label="${e(controlLabel)}"><span class="rs-read-value">${automatic?'由已有资料带入':'—'}</span>${field.unit?`<span class="rs-unit">${e(field.unit)}</span>`:''}</div>`;
  }
  const displayed=Array.isArray(value)?value.join('、'):safe(value);
  const showUnit=unit&&displayed&&!Array.isArray(targetValue);
  return `<div ${contractMetadata} class="rs-read-value">${e(displayed||'—')}${showUnit?`<span class="rs-unit">${e(unit)}</span>`:''}</div>`;
 }
 if((field.type==='select'||field.type==='multiselect')&&options.length){
  if(field.type==='select'&&options.length>6)return `<details class="rs-select"><summary role="combobox" aria-haspopup="listbox" aria-label="${e(field.label)}" aria-expanded="false" aria-controls="${e(id)}-menu"><span data-rs-select-value class="${value?'':'rs-select-placeholder'}">${e(value||'请选择')}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><select ${common} hidden aria-hidden="true" tabindex="-1"><option value="">请选择</option>${options.map(option=>`<option value="${e(option)}" ${value===option?'selected':''}>${e(option)}</option>`).join('')}</select><div class="rs-select-menu" hidden aria-hidden="true" id="${e(id)}-menu" role="listbox" aria-label="${e(field.label)}">${options.map(option=>`<button type="button" role="option" tabindex="-1" aria-selected="${value===option}" data-act="pc-archive-record-select" data-value="${e(option)}">${e(option)}</button>`).join('')}</div></details>`;
  const multiple=field.type==='multiselect',selected=multiple?(Array.isArray(value)?value:[]):[value];
  return `<div class="rs-options ${options.length>6?'rs-options-many':''}" role="${multiple?'group':'radiogroup'}" aria-label="${e(field.label)}">${options.map((option,index)=>`<label class="rs-option"><input ${binding} id="${e(id)}-${index}" name="${e(id)}" type="${multiple?'checkbox':'radio'}" value="${e(option)}" ${selected.includes(option)?'checked':''}><span>${e(option)}</span></label>`).join('')}</div>`;
 }
 if(field.type==='textarea')return `<textarea ${common} rows="2" placeholder="填写${e(field.label)}">${e(value||'')}</textarea>`;
 if(field.type==='file')return `<input ${common} type="file" accept="${e(field.presentation?.accept||'.pdf,.doc,.docx,image/*')}">`;
 const type=({date:'date',datetime:'datetime-local',time:'time',number:'number'})[field.type]||'text';
 return `<div class="rs-input-unit"><input ${common} type="${type}" ${type==='number'?'step="any"':''} value="${e(value??'')}" ${automatic?'readonly':''} placeholder="${automatic?'由已有资料带入':'填写'+e(field.label)}">${unit?`<span class="rs-unit">${e(unit)}</span>`:''}</div>`;
}

function recordCell(field,{parentId='',current,slotId='',occurrence='',targetValues}){
 const fieldKey=(parentId?parentId+'::'+field.id:field.id)+(slotId?'::slot:'+slotId:'')+(occurrence?'::occurrence:'+occurrence:'');
 const role=['actual','baseline','target','previous'].includes(slotId.split(':')[0])?slotId.split(':')[0]:'actual';
 const targetValue=role==='target'&&!parentId?targetValues?.[field.id]:undefined;
 const value=current[fieldKey]??targetValue;
 const unit=targetValue!==undefined&&field.unit==='原记录单位'?'':field.unit;
 return {fieldKey,role,targetValue,value,unit};
}

function showSupplement(field,supplement,current){
 const selected=parentValues(current,field.id);
 if(!selected.some(item=>safe(item).trim()&&!/^(无|未提供|无原记录|无已有结论)$/.test(item)))return false;
 return /其他说明/.test(supplement.label)?selected.some(item=>safe(item).includes('其他')):true;
}
function supplementVisible(field,supplement,options,occurrence=''){
 const key=field.id+(occurrence?'::occurrence:'+occurrence:'');
 return options.blankPreview?true:occurrence&&field.presentation?.repeatSupplementsBySelection
  ?supplement.label!=='其他说明'||occurrence==='其他'
  :supplement.when&&supplement.when!=='answered'?options.current[key]===supplement.when:showSupplement({...field,id:key},supplement,options.current);
}
function supplementBlocks(form,field,options,occurrence=''){
 return (field.supplements||[]).map(s=>{
  const key=field.id+(occurrence?'::occurrence:'+occurrence:'');
  const active=supplementVisible(field,s,options,occurrence);
  return `<div class="rs-supplement" data-rs-parent="${e(key)}" data-rs-supplement="${e(s.id)}" data-rs-when="${e(s.when||'')}" data-rs-condition="${/其他说明/.test(s.label)?'other':'answered'}" ${active?'':'hidden'}><div class="rs-field-label">${e(s.label)}</div>${control(s,{...options,formId:form.id,parentId:field.id,occurrence})}</div>`;
 }).join('');
}

export function readRecordSheetGroups(form,current={},targetValues={}){
 const options={current,targetValues};
 const cell=(field,selection={})=>{
  const {fieldKey,unit,targetValue,value}=recordCell(field,{...options,...selection});
  const display=Array.isArray(value)?value.join('、'):safe(value);
  return {key:fieldKey,label:field.label,slot:selection.slotLabel,occurrence:selection.occurrence,
   value:display||'—',unit:display&&!Array.isArray(targetValue)?unit:''};
 };
 return (form.groups||recordSheetGroups(form)).map(group=>({
  id:group.id,label:group.label,
  fields:group.fields.map(field=>{
   const supplements=occurrence=>(field.supplements||[]).filter(s=>supplementVisible(field,s,options,occurrence))
    .map(s=>cell(s,{parentId:field.id,occurrence}));
   const rows=field.presentation?.occurrences?.length?field.presentation.occurrences.flatMap(occurrence=>[
    cell(field,{occurrence}),...supplements(occurrence),
   ]):[
    ...recordFieldSlots(field).map(({id,label})=>cell(field,{slotId:id,slotLabel:id?label:''})),
    ...(field.presentation?.repeatSupplementsBySelection?(field.options||[])
     .filter(occurrence=>occurrence!=='无'&&(current[field.id]||[]).includes(occurrence)).flatMap(supplements):supplements()),
   ];
   return {id:field.id,label:field.label,rows};
  }),
 }));
}
function fieldBlock(form,field,options){
 options={...options,readonly:options.readonly||!!field.rsReferenceCategory};
 const slots=recordFieldSlots(field);
 const wide=slots.length>2||field.type==='multiselect'||field.type==='textarea'||/疾病|病史|家族|不适|经历|困扰|注意|结论/.test(field.label);
 const required=['建档必填','基线必填'].includes(field.requirementStatus);
 const controls=slots.length===1&&!slots[0].id?control(field,{...options,formId:form.id}):`<div class="rs-value-slots">${slots.map(slot=>`<div><span class="rs-slot-label">${e(slot.label)}</span>${control(field,{...options,formId:form.id,slotId:slot.id,slotLabel:slot.label})}</div>`).join('')}</div>`;
 const origins=field.rsOrigins||[{formId:form.id,fieldRefId:field.id}];
 const body=field.presentation?.occurrences?.length?`<div class="rs-occurrences">${field.presentation.occurrences.map(occurrence=>`<div class="rs-occurrence"><h3>${e(occurrence)}</h3>${control(field,{...options,formId:form.id,occurrence})}<div class="rs-supplements">${supplementBlocks(form,field,options,occurrence)}</div></div>`).join('')}</div>`:
  controls+(field.presentation?.repeatSupplementsBySelection?`<div class="rs-occurrences">${(field.options||[]).filter(option=>option!=='无').map(occurrence=>`<div class="rs-occurrence" data-rs-selection="${e(occurrence)}" data-rs-selection-parent="${e(field.id)}" ${options.blankPreview||(options.current[field.id]||[]).includes(occurrence)?'':'hidden'}><h3>${e(occurrence)}</h3><div class="rs-supplements">${supplementBlocks(form,field,options,occurrence)}</div></div>`).join('')}</div>`:
  (field.supplements||[]).length?`<div class="rs-supplements">${supplementBlocks(form,field,options)}</div>`:'');
 const actions=!options.readonly&&options.fieldActions?options.fieldActions(field):'';
 return `<div ${healthFieldHtmlAttributes(field,'actual','recordSheet.current[recordSheetKey]')} class="rs-field ${wide?'rs-wide':''}" data-rs-field="${e(field.id)}" data-rs-indicator="${e(field.indicatorId)}" data-archive-field="${e(field.id)}" data-archive-indicator="${e(field.indicatorId)}" data-rs-origins="${e(JSON.stringify(origins))}" ${field.presentation?.repeatSupplementsBySelection?'data-rs-repeat-selection':''}><div class="rs-field-heading"><div class="rs-field-label">${e(field.label)}${required?'<span class="rs-required" aria-label="必填">*</span>':''}</div>${actions}</div>${body}</div>`;
}

export function renderRecordSheet(form,{direction='',dictionaryLink='',readonly=false,blankPreview=false,current,showNavigation=true,showHeader=true,showFooter=true,shareSourceValues=true,fieldActions=null,groupActions=null,targetValues,editableRecordCell}={}){
 const state={...(current||values.get(form.id)||{})},groups=form.groups||recordSheetGroups(form);
 if(!current&&shareSourceValues)for(const field of form.fields)for(const origin of field.rsOrigins||[{formId:form.id,fieldRefId:field.id}]){
  const shared=sourceValues.get(origin.formId+'|'+origin.fieldRefId);
  if(shared)for(const [suffix,value] of Object.entries(shared))state[field.id+suffix]=value;
 }
 const body=groups.map((group,index)=>{
  const actions=!readonly&&groupActions?.(group,index);
  const fields=group.fields.length?`<div class="rs-grid">${group.fields.map(field=>fieldBlock(form,field,{readonly,blankPreview,current:state,fieldActions,targetValues,editableRecordCell})).join('')}</div>`:'';
  return `<section class="rs-section" id="${e(form.id)}-${group.id}"><header><span class="rs-section-number">${String(index+1).padStart(2,'0')}</span><h2>${e(group.label)}</h2>${group.referenceCategory&&!readonly?`<a class="btn secondary rs-reference-link" href="#archive-config/forms?category=${e(group.referenceCategory)}">查看记录</a>`:''}${actions?`<div class="inline-actions rs-section-actions">${actions}</div>`:''}</header>${fields}</section>`;
 }).join('');
 return `<article class="record-sheet ${readonly?'rs-readonly':''} ${!showHeader?'rs-embedded':''}" data-rs-form="${e(form.id)}" ${!shareSourceValues?'data-rs-isolated':''} data-preserve-source>${showHeader?`<header class="rs-document-header"><div><h1>${e(title(form))}</h1>${direction?`<p>${e(direction)}</p>`:''}</div>${dictionaryLink?`<a class="btn secondary" href="${e(dictionaryLink)}">字段字典</a>`:''}</header>`:''}${!readonly&&showNavigation?`<nav class="rs-section-nav" aria-label="记录单分组">${groups.map(group=>`<button type="button" data-act="pc-archive-record-section" data-target="${e(form.id)}-${group.id}">${e(group.label)}</button>`).join('')}</nav>`:''}<div class="rs-sheet-body">${body||'<div class="empty">当前表单暂无已配置记录项</div>'}</div>${!readonly&&showFooter?`<footer class="rs-footer"><span data-rs-progress>共${form.fields.length}项</span><button type="button" class="btn primary" data-act="pc-archive-record-preview" data-id="${e(form.id)}">预览填写结果</button></footer>`:''}</article>`;
}

export function recordSheetInput(event){
 const target=event.target,root=target.closest?.('[data-rs-form]');if(!root||!target.dataset.rsKey)return false;
 const formId=root.dataset.rsForm,current=values.get(formId)||{},fieldKey=target.dataset.rsKey;
 let value=target.type==='file'?[...(target.files||[])].map(file=>file.name).join('、'):target.value;
 if(target.type==='checkbox'){
  const peers=[...root.querySelectorAll('input[type=checkbox][data-rs-key]')].filter(node=>node.dataset.rsKey===fieldKey);
  if(target.checked)for(const node of peers)if(node!==target&&(target.value==='无'||node.value==='无'))node.checked=false;
  value=peers.filter(node=>node.checked).map(node=>node.value);
 }
 else if(target.type==='radio'&&!target.checked)return true;
 current[fieldKey]=value;values.set(formId,current);
 const container=target.closest('[data-rs-field]');
 for(const origin of root.hasAttribute('data-rs-isolated')?[]:JSON.parse(container?.dataset.rsOrigins||'[]')){
  const key=origin.formId+'|'+origin.fieldRefId,shared=sourceValues.get(key)||{};
  shared[fieldKey.slice(container.dataset.rsField.length)]=value;sourceValues.set(key,shared);
 }
 for(const child of root.querySelectorAll('[data-rs-parent]')){
  const selected=parentValues(current,child.dataset.rsParent);
  if(child.closest('[data-rs-repeat-selection]'))continue;
  child.hidden=child.dataset.rsWhen&&child.dataset.rsWhen!=='answered'?!selected.includes(child.dataset.rsWhen):child.dataset.rsCondition==='other'?!selected.some(item=>safe(item).includes('其他')):!selected.some(item=>safe(item).trim()&&!/^(无|未提供|无原记录|无已有结论)$/.test(item));
 }
 for(const panel of root.querySelectorAll('[data-rs-selection]'))panel.hidden=!(current[panel.dataset.rsSelectionParent]||[]).includes(panel.dataset.rsSelection);
 const count=[...new Set([...root.querySelectorAll('[data-rs-field]')].map(node=>node.dataset.rsField))].filter(id=>parentValues(current,id).some(value=>safe(value).trim())).length;
 const progress=root.querySelector('[data-rs-progress]');if(progress)progress.textContent='已填写'+count+'项';
 return true;
}

export function recordSheetAction(act,button,getForm,{modal,toast}){
 if(act==='pc-archive-record-select'){
  const root=button.closest('.rs-select'),select=root.querySelector('select');select.value=button.dataset.value;
  const label=root.querySelector('[data-rs-select-value]');label.textContent=button.dataset.value;label.classList.remove('rs-select-placeholder');
  for(const option of root.querySelectorAll('[role=option]'))option.setAttribute('aria-selected',String(option===button));
  select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));
  root.open=false;root.querySelector('summary').focus();return true;
 }
 if(act==='pc-archive-record-section'){
  document.getElementById(button.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'});return true;
 }
 if(act==='pc-archive-record-preview'){
  const form=getForm(button.dataset.id);if(!form){toast('未找到记录单');return true;}
  modal('填写结果预览',renderRecordSheet(form,{readonly:true}));return true;
 }
 return false;
}

// Native details supplies keyboard activation. Explicit visibility also keeps DOM audits accurate.
function syncRecordSelect(select){
 const open=!!select.open,menu=select.querySelector('.rs-select-menu');
 select.querySelector('summary')?.setAttribute('aria-expanded',String(open));
 if(menu){menu.hidden=!open;menu.setAttribute('aria-hidden',String(!open));}
 for(const option of select.querySelectorAll('[role=option]'))option.tabIndex=open?0:-1;
}
if(typeof document!=='undefined'&&document.body?.dataset.app==='pc'){
 document.addEventListener('toggle',event=>{if(event.target.matches?.('.rs-select'))syncRecordSelect(event.target);},true);
 document.addEventListener('click',event=>{for(const select of document.querySelectorAll('.rs-select[open]'))if(!select.contains(event.target))select.open=false;});
 document.addEventListener('keydown',event=>{
  const select=event.target.closest?.('.rs-select');if(!select||select.hasAttribute('data-pc-select'))return;
  if(event.key==='Escape'){select.open=false;select.querySelector('summary').focus();event.preventDefault();}
  if(['ArrowDown','ArrowUp'].includes(event.key)){
   event.preventDefault();select.open=true;syncRecordSelect(select);const options=[...select.querySelectorAll('[role=option]')],index=options.indexOf(document.activeElement);
   options[(index+(event.key==='ArrowDown'?1:-1)+options.length)%options.length]?.focus();
  }
 });
}
