import {browserIntake} from './intake-browser-client.mjs';
import definition,{baselineHistoryGroup,baselineRequestLabel} from './baseline-form-definition.mjs';
import {e,toast,modal,closeModal} from './ui.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {pcDisplayCycle} from './pc-display-labels.mjs';
import {enhancePcUi} from './pc-ui.mjs';
import {readClientBaseline,clientBaselineHistory} from './pc-client-baseline-model.mjs';
import {pcBaselineHistoryFields,readLegacyPcBaselineHistory} from './pc-client-filing-extras.mjs';
import {pcBaseDiseaseSections} from './pc-base-data-disease.mjs';

const storageKey='pc-prototype-clients-20261107';
const copy=value=>JSON.parse(JSON.stringify(value));
const present=value=>value!==''&&value!==undefined&&value!==null&&(!Array.isArray(value)||value.length>0);
function records(){return JSON.parse(globalThis.localStorage?.getItem(storageKey)||'{}');}
const directions=(state,schema=definition)=>schema.directions.filter(direction=>state.selected.includes(direction.id));
const labelStatus=state=>({draft:'已暂存',submitted:'已提交',recorded:'已有记录'}[state.status]);
const historyFields=pcBaselineHistoryFields.map(item=>({...item,type:'textarea',compact:item.id!=='longTermMedication'}));
function readPcBaseline(patient){
 const state=readClientBaseline(patient);
 if(state.locked&&state.formDefinition)return state;
 const {healthRequest,...history}=readLegacyPcBaselineHistory(patient);
 const snapshot=patient.browserIntake?.baseline?.draft||patient.browserIntake?.baseline?.submitted;
 for(const item of historyFields){const field=snapshot?.definition?.fields.find(field=>field.label===item.label||item.id==='existingDiseases'&&['已有疾病','既往疾病'].includes(field.label));const answer=snapshot?.answers.find(answer=>answer.field_id===field?.id);if(answer?.value)history[item.id]=answer.value;}
 return {...state,request:state.exists?state.request:state.request||healthRequest,history:{...history,...state.history}};
}
function field(field,value,editing=false,wide=false){
 const label=e(field.label)+(editing&&field.id===definition.request.id?' <span class="rs-required">*</span>':''),name=e(field.id),shown=Array.isArray(value)?value.join('、'):value;
 let content=e(present(shown)?shown:'—');
 if(editing){
  const attrs='name="'+name+'" aria-label="'+e(field.label)+'"';
  if(field.type==='multiselect')content='<div class="pcb-options">'+(field.options||[]).map(option=>'<label><input type="checkbox" '+attrs+' value="'+e(option)+'" '+(Array.isArray(value)&&value.includes(option)?'checked':'')+'>'+e(option)+'</label>').join('')+'</div>';
  else if(field.type==='select')content='<select '+attrs+'><option value="">请选择</option>'+(field.options||[]).map(option=>'<option value="'+e(option)+'" '+(value===option?'selected':'')+'>'+e(option)+'</option>').join('')+'</select>';
  else if(field.type==='textarea')content='<textarea rows="'+(field.compact?1:2)+'" '+attrs+'>'+e(value||'')+'</textarea>';
  else content='<input '+attrs+' type="'+({datetime:'datetime-local',number:'number',date:'date',time:'time',file:'file'}[field.type]||'text')+'" '+(field.type==='number'?'step="any" ':'')+(field.type==='file'?'':'value="'+e(value??'')+'"')+'>';
 }
 const full=wide||(!field.compact&&['textarea','multiselect'].includes(field.type));
 return '<div class="pc-form-field'+(full?' pc-form-wide':'')+'"'+(field.compact?' data-filing-compact':'')+'><div class="pc-form-label">'+label+'</div><div class="pc-form-content">'+content+(field.unit&&(editing||present(shown))?' <small class="pcb-unit">'+e(field.unit)+'</small>':'')+'</div></div>';
}
const grid=(fields,state,editing)=>'<div class="pc-form-grid">'+fields.map(item=>field(item,state.answers[item.id],editing)).join('')+'</div>';
function historyCard(state,editing,schema=definition){
 const complaint={...schema.request,label:baselineRequestLabel,type:'textarea'};
 return '<section class="pcb-section" data-pc-baseline-history><h3>'+e(baselineHistoryGroup)+'</h3><div class="pc-form-grid">'+
  historyFields.map(item=>field(item,state.history?.[item.id],editing)).join('')+field(complaint,state.request,editing,true)+'</div></section>';
}
const bodyIndicators=(state,editing,schema,label)=>'<section class="pcb-section"><h3>'+label+'</h3>'+grid(schema.common,state,editing)+'</section>';
function archivedClassifications(patient,schema){
 const relationships=patient.diseaseClassifications??patient.disease_classifications;
 if(Array.isArray(relationships)){
  const diseases=pcBaseDiseaseSections.diseases[0].rows,grades=pcBaseDiseaseSections['disease-grades'][0].rows;
  return relationships.filter(row=>!(row.patient_id??row.patientId)||String(row.patient_id??row.patientId)===String(patient.id)).map(row=>{
   const diseaseId=String(row.disease_id??row.diseaseId??''),gradeId=String(row.classification_id??row.classificationId??'');
   const disease=diseases.find(item=>String(item.id)===diseaseId),grade=grades.find(item=>String(item.id)===gradeId&&(!diseaseId||String(item.disease_id)===diseaseId));
   return [row.disease_name??row.diseaseName??disease?.disease_name_cn,row.classification_name??row.classificationName??grade?.classification_name,row.solution_name??row.solutionName??row.solution_id??row.solutionId];
  });
 }
 const persisted=(patient.cycle?.enrollmentBaseline?.state||records()[patient.id+'::baseline']||patient.demoBaseline);
 if(!persisted||(!patient.cycle?.enrollmentBaseline?.state&&persisted.status==='draft'))return [];
 return directions(persisted,patient.cycle?.enrollmentBaseline?.definition||schema).map(direction=>[direction.name,persisted.classification?.[direction.id],undefined]);
}
function archivedClassificationsCard(patient,schema){
 const rows=archivedClassifications(patient,schema);
 return '<section class="pcb-section" data-client-baseline-classifications><h3>已归档病种与分级</h3>'+
  (rows.length?'<table class="pc-detail-table" data-ui-detail><thead><tr><th>病种名称</th><th>分级名称</th><th>关联方案</th></tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(value=>'<td>'+e(value||'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'<div class="empty">暂无归档病种</div>')+'</section>';
}
function content(state,editing,schema=definition,patient){
 const conditions='<section class="pcb-section">'+(editing?'<details class="pcb-more"><summary>补充健康情况</summary>'+grid(schema.focus,state,true)+'</details>':'<h3>补充健康情况</h3>'+grid(schema.focus,state,false))+'</section>';
 const common=patient?'<div class="pc-customer-baseline-summary">'+historyCard(state,false,schema)+bodyIndicators(state,false,schema,'基本身体指标')+'</div>'+archivedClassificationsCard(patient,schema):historyCard(state,editing,schema)+conditions+bodyIndicators(state,editing,schema,'共用基线指标');
 const menu=editing?'<details class="pcb-add"><summary class="btn secondary">＋ 添加病种</summary><div class="pcb-menu">'+schema.directions.map(direction=>'<button type="button" data-baseline-action="add" data-direction="'+direction.id+'" '+(state.selected.includes(direction.id)?'disabled':'')+'>'+e(direction.name)+'<span>'+(state.selected.includes(direction.id)?'已添加':'＋')+'</span></button>').join('')+'</div></details>':'';
 const cards=directions(state,schema).map(direction=>{
  const classification=direction.classification||{id:'classification_'+direction.id,label:'分型',type:'select',options:[]};
  return '<section class="pcb-disease" data-baseline-direction="'+direction.id+'"><div class="pcb-disease-heading"><h3>'+e(direction.name)+'</h3>'+(editing?'<button type="button" class="text-button" data-baseline-action="remove" data-direction="'+direction.id+'">移除</button>':'')+'</div><div class="pc-form-grid pcb-classification">'+field(classification,state.classification[direction.id],editing,true)+'</div>'+grid(direction.fields,state,editing)+'</section>';
 }).join('');
 return common+(editing||cards?'<section class="pcb-section"><div class="pcb-section-heading"><h3>病种基线指标</h3>'+menu+'</div>'+cards+(editing&&!state.selected.length?'<div class="empty">点击“添加病种”，添加对应的基线指标卡片</div>':'')+'</section>':'')+(patient&&schema.focus.some(item=>present(state.answers[item.id]))?conditions:'');
}
function panel(state,editing=false,patient){
 const locked=!!state.locked;
 const frozen=patient?.cycle?.enrollmentBaseline?'<button class="btn secondary" type="button" data-baseline-action="frozen">当前方案基线</button>':'';
 const header='<div class="pcb-heading"><h2>'+(editing?(state.exists?'修改基线档案':'新增基线建档'):'基线档案')+'</h2>'+(!editing?'<span class="badge">'+(locked?'已锁定':state.exists?labelStatus(state):'未填写')+'</span>':'')+'<div class="pcb-actions">'+(editing?'<button class="btn secondary" type="button" data-baseline-action="cancel">返回客户详情</button>':frozen+(state.exists&&!locked?'<button class="btn secondary" type="button" data-baseline-action="edit">修改基线档案</button>':'')+'<button class="btn secondary" type="button" data-baseline-action="history">历史基线档案</button>')+'</div></div>';
 const body=content(state,editing,state.formDefinition||definition,editing?undefined:patient);
 if(!state.exists&&!editing)return header+body+'<div class="pcb-empty"><h3>尚未建立基线档案</h3>'+(!locked?'<button class="btn primary" type="button" data-baseline-action="edit">新增基线建档</button>':'')+'</div>';
 return header+(editing?'<form data-compact-baseline>':'')+body+(editing?'<div class="pcb-footer"><span data-baseline-save-state role="status">未暂存</span><div class="pcb-actions"><button class="btn secondary" type="button" data-baseline-action="draft">暂存</button><button class="btn secondary" type="button" data-baseline-action="preview">预览填写结果</button><button class="btn primary" type="button" data-baseline-action="submit">提交</button></div></div></form>':'');
}
export function renderClientBaseline(patient){
 return '<section class="card pc-form-sheet pcb-baseline" data-compact-baseline-panel data-patient-id="'+e(patient.id)+'">'+panel(readPcBaseline(patient),false,patient)+'</section>';
}
export function renderPcPlanBaselineContent(patient,snapshot){
 if(snapshot!==undefined&&(!snapshot?.state||!snapshot?.definition))return '<p class="arc-plan-pending">该次入组未留存基线档案</p>';
 const state=snapshot?.state||readPcBaseline(patient),schema=snapshot?.definition||state.formDefinition||definition;
 const saved=snapshot||state.exists;
 const status=snapshot||state.locked?'已锁定':saved?labelStatus(state):'';
 return '<div class="pc-form-sheet pc-plan-baseline-content" data-pc-plan-baseline>'+
  (status?'<span class="badge">'+e(status)+'</span>':'')+
  (saved?content(state,false,schema):historyCard(state,false,schema))+'</div>';
}
function openBaselineHistory(patient){
 const history=clientBaselineHistory(patient),show=value=>e(present(value)?value:'—');
 const list=()=>businessTable('历史基线档案', ['第几次入组','管理周期','入组时间','方案名称','出入组状态','操作'],history.map(row=>({id:row.id,cells:[row.enrollmentNumber?'第'+row.enrollmentNumber+'次':'—',show(pcDisplayCycle(row.cycle)),show(row.enrolledAt?.replace('T',' ')),show(row.planName),show(row.cycleState),'<button type="button" class="text-button" data-baseline-history-view="'+e(row.id)+'">查看</button>']})),'pc-baseline-history-'+patient.id,'暂无历史基线档案',[],{customerScoped:true,statusFilter:false,minWidth:880});
 modal('历史基线档案','<div class="pcb-history">'+list()+'</div><div class="form-actions"><button type="button" class="btn secondary" data-baseline-history-close>关闭</button></div>');
 const host=document.querySelector('#modal-root .modal-content');
 const showList=()=>{host.innerHTML='<div class="pcb-history">'+list()+'</div><div class="form-actions"><button type="button" class="btn secondary" data-baseline-history-close>关闭</button></div>';enhancePcUi(host);};
 host.addEventListener('click',event=>{
  if(event.target.closest('[data-baseline-history-close]')){closeModal();return;}
  if(event.target.closest('[data-baseline-history-back]')){showList();return;}
  const button=event.target.closest('[data-baseline-history-view]');if(!button)return;
  const row=history.find(item=>item.id===button.dataset.baselineHistoryView);if(!row)return;
  const body=row.state&&row.definition?content(row.state,false,row.definition):'<div class="empty">该次入组未留存基线档案</div>';
  host.innerHTML='<div class="pcb-history pc-form-sheet"><div class="pcb-heading"><h2>'+(row.enrollmentNumber?'第'+row.enrollmentNumber+'次入组基线档案':'入组基线档案')+'</h2><div class="pcb-actions"><button class="btn secondary" type="button" data-baseline-history-back>返回历史列表</button></div></div>'+body+'</div>';
 });
}
export function mountClientBaseline(root,context){
 const host=root?.querySelector('[data-compact-baseline-panel]');if(!host||host.dataset.mounted)return;host.dataset.mounted='true';
 const id=host.dataset.patientId;
 const patient=()=>context.patients.find(patient=>patient.id===id);
 let state=readPcBaseline(patient()),before=null;
 function collect(){
  const form=host.querySelector('form');if(!form)return;
  const values=new FormData(form);state.request=values.get(definition.request.id)||'';
  state.history=Object.fromEntries(historyFields.map(item=>[item.id,values.get(item.id)||'']));
  for(const item of [...definition.focus,...definition.common,...directions(state).flatMap(direction=>direction.fields)])state.answers[item.id]=item.type==='multiselect'?values.getAll(item.id):item.type==='file'?(form.elements.namedItem(item.id)?.files?.[0]?.name||state.answers[item.id]||''):values.get(item.id)||'';
  for(const direction of directions(state))state.classification[direction.id]=values.get(direction.classification?.id||'classification_'+direction.id)||'';
 }
 function redraw(editing){host.innerHTML=panel(state,editing,patient());}
 function markDirty(){host.dataset.baselineDirty='true';const status=host.querySelector('[data-baseline-save-state]');if(status)status.textContent='有未暂存修改';}
 host.addEventListener('submit',event=>event.preventDefault());
 host.addEventListener('input',markDirty);
 host.addEventListener('change',markDirty);
 host.addEventListener('click',event=>{
  const button=event.target.closest('[data-baseline-action]');if(!button)return;const action=button.dataset.baselineAction;
  if(action==='history'){openBaselineHistory(patient());return;}
  if(action==='frozen'){modal('当前方案基线',renderPcPlanBaselineContent(patient(),patient().cycle?.enrollmentBaseline));return;}
  if(action==='edit'){
   // Read the visible customer's values, never another customer's preview draft.
   before=copy(state);delete host.dataset.baselineDirty;redraw(true);return;
  }
  if(action==='cancel'){state=before;before=null;delete host.dataset.baselineDirty;redraw(false);return;}
  if(action==='close-preview'){host.querySelector('dialog').close();return;}
  collect();
  if(action==='add'){state.selected.push(button.dataset.direction);redraw(true);markDirty();host.querySelector('[data-baseline-direction="'+button.dataset.direction+'"]').scrollIntoView({block:'nearest'});}
  if(action==='remove'){state.selected=state.selected.filter(id=>id!==button.dataset.direction);redraw(true);markDirty();}
  if(action==='preview'){
   let dialog=host.querySelector('dialog');if(!dialog){dialog=document.createElement('dialog');dialog.className='pcb-preview';host.append(dialog);}
   dialog.innerHTML='<header><h2>基线填写结果</h2><button type="button" class="btn secondary" data-baseline-action="close-preview">返回填写</button></header>'+content(state,false);dialog.showModal();
  }
  if(action==='draft'||action==='submit'){
   const next={...copy(state),exists:true,status:action==='submit'?'submitted':'draft',savedAt:new Date().toISOString()};
   try{
    const current=browserIntake.readBaseline(id);
    const fields=[...definition.focus,...definition.common,...directions(state).flatMap(row=>row.fields)];
    const norm=value=>String(value||'').replace(/[\s/／]/g,'');
    const answers=current.definition.fields.map(field=>{
     const matched=fields.find(item=>[item.label,item.source?.field].some(label=>norm(label)===norm(field.label)));
     const history=historyFields.find(item=>norm(item.label)===norm(field.label));
     const previous=current.answers.find(answer=>answer.field_id===field.id);
     const value=norm(field.label)===norm(baselineRequestLabel)||field.indicatorId==='ind_adb053a2c98beccafff79c6c'?state.request:matched?state.answers[matched.id]:history?state.history[history.id]:previous?.value??'';
     return {...previous,field_id:field.id,value,unit:field.unit||''};
    });
    browserIntake.saveBaseline({customerId:id,answers,version:current.definition.version,revision:current.revision,request_id:crypto.randomUUID(),draft:action==='draft'});
    const all=records();all[id+'::baseline']=next;localStorage.setItem(storageKey,JSON.stringify(all));state=next;before=null;delete host.dataset.baselineDirty;redraw(false);toast(action==='submit'?'已提交':'已暂存');}catch(error){host.querySelector('[data-baseline-save-state]').textContent=error.message;}
  }
 });
}
