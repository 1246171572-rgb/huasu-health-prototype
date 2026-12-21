import {renderClientTagListCell,clientTagNames} from './pc-client-tag-list.mjs';
import {pcEnrollmentSourceRoute} from './pc-enrollment-pages.mjs';
import {clientFilingDisplay,CLIENT_FILING_FILTERS} from './pc-business-summary-ui.mjs';
import {renderClientOperationLog,appendClientOperation} from './pc-client-operation-log.mjs';
import {clientPlanMockState} from './pc-client-plan-mocks.mjs';
import {statusMarkup,statusLabel} from './pc-status-dictionary.mjs';
import {clientEnrollmentInfo,clientCycleStatus,clientEnrollmentStatus,clientPlanStage,clientPlanWorkflowStage,CLIENT_PLAN_WORKFLOW_STAGES} from './pc-client-enrollment.mjs';
import {healthFieldHtmlAttributes} from './health-field-contract.mjs';
import {emptyClient} from './pc-model.mjs?v=20261028c';
import {PATIENT_SUPPORT_ENTRIES,supportRequests,reportKind} from './patient-support-model.mjs?v=20261028c';
import {catalogue,getTemplates,getPublishedTemplates,getForm} from './archive-indicator-config-model.mjs';
import {getForm as legacyForm} from './archive-config-model.mjs?v=20261028c';
import {isAutomaticArchiveField} from './pc-field-requirement.mjs?v=20261028c';
import {pcArchiveDirections,pcArchiveDirection,clientArchiveTemplates,clientArchiveForms,commonArchiveForm,getClientArchiveValue,archiveFieldOptions,archiveValueUnitMismatch,getClientIndicatorEntry,getPcArchiveDisplayEntry,appendClientIndicatorRecord,legacyIndicatorValues,selectClientIndicatorTemplates,pcIndicatorSnapshotForms} from './pc-indicator-fields.mjs';
import {e,icon,badge,btn,form,check,modal,closeModal,toast,actorFor,reportOriginal} from './ui.mjs?v=20261028c';
import {load,save,TODAY} from './store.mjs';
import {renderCustomerOrders,renderCustomerAppointments} from './pc-customer-commerce.mjs?v=20261028c';
import {confirmedCareView,currentArchiveDelivery,confirmArchiveDelivery} from './care-publication-model.mjs?v=20261028c';
import {staffMutate,STAFF_DOMAINS,draftFingerprint} from './professional-model.mjs?v=20261028c';
import {PERSONAL_PLAN_PROTOTYPE,renderPersonalPlanPrototype} from './personal-plan-prototype.mjs?v=20261106-fullcase3';
import {recordSheetGroups} from './pc-record-sheet.mjs?v=20261106-plan-preview3';
import {renderPcClientWorkspaceHeader} from './pc-client-workspace.mjs';
import {pcBasicInfoLabel} from './pc-display-labels.mjs';
import {getClientServiceTags} from './pc-client-service-tags.mjs';
import {getClientManager} from './pc-client-manager.mjs';
import {clientReportRows,clientReportOriginal} from './browser-report-store.mjs';
import {pcFilingExtraGroups,readPcFilingExtras} from './pc-client-filing-extras.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';

// The same declaration is consumed by the SQLite page-field registry.
export const PC_CLIENT_ARCHIVE_PAGE_SCOPES=[
 {route:'clients/new',categories:['01'],mode:'create'},
 {route:'clients',categories:['01'],mode:'summary'},
 {route:'client/:pid/overview',categories:['01','02','10'],mode:'summary'},
 {route:'client/:pid/details',categories:['01','02'],mode:'detail'},
 {route:'client/:pid/conditions/:direction',categories:['02','10'],mode:'detail'},
 {route:'client/:pid/plan',categories:catalogue.categories.map(c=>c.id),mode:'detail'},
 {route:'client/:pid/assessment',categories:['11'],mode:'detail'},
 {route:'followups/task/:id',categories:['10'],mode:'detail'},
 {route:'followups/history/:pid',categories:['10','11'],mode:'history'},
 {route:'reports',categories:['02','10'],mode:'summary'},
 {route:'assessments',categories:['11'],mode:'summary'},
 {route:'care/plan',categories:['03','04','05','06','07','08','09'],mode:'summary'},
 {route:'care/service',categories:['07'],mode:'summary'}
];
const archiveAdapter={clientArchiveForms:(p,categories,_direction,storage)=>pcIndicatorSnapshotForms(p,categories,storage),clientArchiveTemplates,getClientArchiveValue,archiveFieldOptions};
export const pcArchiveFingerprint=p=>draftFingerprint(p,{archiveAdapter});
const birthSourceId='acfld_59ffe9a27554';
const ageSourceId='acfld_f7df74d4626e';
const addressSourceId='acfld_7b5a417b0ea3';
const legacyAddressSourceId='acfld_46225de0e442';
const legacyAddress=field=>field.sourceFieldIds?.includes(legacyAddressSourceId);
const createProfileSourceIds=new Set([
 'acfld_1594f07940ca','acfld_56dda16ec3a6',birthSourceId,ageSourceId,'acfld_7718934ac3ff',
 'acfld_c588af8f4a90','acfld_a7abda4d16e4','acfld_bacbdf9d841c',addressSourceId
]);
const basicId=sourceId=>commonArchiveForm().fields.find(f=>f.sourceFieldIds?.includes(sourceId))?.id;
const identity=(p,sourceId)=>getClientArchiveValue(p,clientArchiveForms(p,['01'])[0]?.fields.find(f=>f.sourceFieldIds?.includes(sourceId)));
const cats=ids=>catalogue.categories.filter(c=>ids.includes(c.id));
const categoryName=id=>catalogue.categories.find(c=>c.id===id)?.name||'';
const href=(p,tab='details',query='')=>'#client/'+encodeURIComponent(p.id)+'/'+tab+(query?'?'+query:'');
const attr=p=>'data-pid="'+e(p.id)+'"';
const name=p=>identity(p,'acfld_1594f07940ca')||p.name;
const display=value=>value===''||value===undefined||value===null?'<span class="pca-blank">—</span>':e(value);
const hidden=(key,value)=>'<input type="hidden" name="'+e(key)+'" value="'+e(value)+'">';
const sectionTitle=(title,actions='')=>'<div class="pca-heading"><h1>'+e(title)+'</h1><div class="inline-actions">'+actions+'</div></div>';
const directionNames=p=>[...new Set(clientArchiveTemplates(p).map(t=>pcArchiveDirection(t.directionId)?.name).filter(Boolean))];
const columnAlign=label=>['表单数','年龄'].includes(label)?'right':/日期|状态/.test(label)?'center':'left';
const table=(headers,rows,id='archive-list')=>'<div class="pca-table-scroll"><table class="pca-table pc-standard-list'+(/^(client-metrics-|confirmed-delivery$|confirmed-plan$)/.test(id)?' pca-value-card-table':'')+'" data-ui-list data-ui-list-id="'+e(id)+'"><thead><tr>'+headers.map((h,i)=>'<th data-align="'+columnAlign(h)+'" '+(i===headers.length-1?'data-ui-operation class="pca-operation"':'')+'>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+ (rows.length?rows.map(({id,cells,meta=''})=>'<tr data-row-key="'+e(id)+'" '+meta+'>'+cells.map((v,i)=>'<td data-align="'+columnAlign(headers[i])+'" '+(i===headers.length-1?'data-ui-operation class="pca-operation"':'')+'>'+v+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headers.length+'" class="pca-empty">暂无记录</td></tr>')+'</tbody></table></div>';
const listSection=(title,headers,rows,id,actions='')=>'<section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(title)+'</h2><span class="pc-list-count">共'+rows.length+'条</span></div><div class="inline-actions">'+actions+'</div></div>'+table(headers,rows,id)+'</section>';
function fieldMeta(f,role='actual'){return healthFieldHtmlAttributes(f,role,'getClientIndicatorEntry(patient,field,role)')+' '+ 'data-archive-indicator="'+e(f.indicatorId||'')+'" data-archive-use="'+e(f.templateUseId||'')+'" data-archive-field="'+e(f.id)+'" data-archive-form="'+e(f.formId||'')+'" data-archive-template="'+e(f.templateId||'')+'"';}
function resolvedOptions(f,af){
 return archiveFieldOptions(f);
}
function multipleValues(value){try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return parsed.map(String);}catch{}return value?value.split('、'):[];}
function originalUnitNotice(p,f){const mismatch=archiveValueUnitMismatch(p,f);return mismatch?'<div class="pca-no-match">原记录：'+e(mismatch.value)+(mismatch.unit?' '+e(mismatch.unit):'（原单位为空）')+'；单位已调整，待核对</div>':'';}
const roleLabels={actual:'本期记录',baseline:'基线记录',target:'目标安排',previous:'上期记录'};
const rolesFor=f=>[...new Set(f.recordRoles?.length?f.recordRoles:['actual'])];
const inputName=(f,role='actual')=>'a_'+f.id+(role==='actual'?'':'__role_'+role);
const supplementName=(f,role,child)=>'a_'+f.id+'__'+role+'__s_'+child.id;
function scalarInput(f,value,key,metadata='',label=f.label){
 if(f.sourceFieldIds?.includes(ageSourceId))return '<input type="number" name="'+e(key)+'" '+metadata+' aria-label="'+e(label)+'" readonly value="'+e(value)+'">';
 if(isAutomaticArchiveField(f))return '<div class="pca-system-record"><input type="text" '+metadata+' data-system-record="true" aria-label="'+e(label)+'" aria-readonly="true" readonly value="'+e(value)+'" placeholder="保存后自动记录"></div>';
 const required=['建档必填','基线必填'].includes(f.requirementStatus);
 const options=archiveFieldOptions(f),attrs=(required?'required aria-required="true" ':'')+'id="pca-'+e(key)+'" name="'+e(key)+'" aria-label="'+e(label)+'" '+metadata;
 if(f.type==='select'&&options.length)return '<select '+attrs+'><option value="">请选择</option>'+options.map(o=>'<option value="'+e(o)+'" '+(value===o?'selected':'')+'>'+e(o)+'</option>').join('')+'</select>'+(value&&!options.includes(value)?'<small class="pca-no-match">原记录：'+e(value)+'（保留待核对）</small>':'');
 if(f.type==='multiselect'&&options.length){const selected=multipleValues(value),unknown=selected.filter(o=>!options.includes(o));return '<div class="pca-options">'+options.map((o,i)=>'<label><input type="checkbox" '+metadata+' name="'+e(key)+'__'+i+'" value="'+e(o)+'" '+(selected.includes(o)?'checked':'')+'>'+e(o)+'</label>').join('')+'</div>'+(unknown.length?'<small class="pca-no-match">原记录：'+e(unknown.join('、'))+'（保留待核对）</small>':'');}
 const type=['date','time','datetime'].includes(f.type)?f.type==='datetime'?'datetime-local':f.type:f.type==='number'?'number':'text';
 if(f.type==='textarea')return '<textarea rows="2" '+attrs+'>'+e(value)+'</textarea>';
 return '<input type="'+type+'" '+(type==='number'?'step="any" ':'')+attrs+' value="'+e(value)+'"'+'>';
}
function entryContent(p,f,role,editable,label=f.label){
 const entry=(editable?getClientIndicatorEntry:getPcArchiveDisplayEntry)(p,f,role),multi=rolesFor(f).length>1;
 const value=f.sourceFieldIds?.includes(addressSourceId)?entry.value||identity(p,legacyAddressSourceId):entry.value;
 const main=editable?scalarInput(f,value,inputName(f,role),fieldMeta(f,role),label+(multi?' · '+(roleLabels[role]||role):'')):'<div class="pca-value">'+display(value)+'</div>';
 const supplements=(f.supplements||[]).map(child=>'<label class="pca-supplement" '+healthFieldHtmlAttributes({...f,supplementId:child.id},role,'getClientIndicatorEntry(patient,field,role).supplements')+' data-supplement="'+e(child.id)+'"><span>'+e(child.label)+(child.unit?'（'+e(child.unit)+'）':'')+'</span>'+(editable?scalarInput(child,entry.supplements?.[child.id]||'',supplementName(f,role,child),healthFieldHtmlAttributes({...f,supplementId:child.id},role,'getClientIndicatorEntry(patient,field,role).supplements'),label+' · '+child.label+(multi?' · '+(roleLabels[role]||role):'')):display(entry.supplements?.[child.id]))+'</label>').join('');
 return '<div class="pca-role-entry" '+healthFieldHtmlAttributes(f,role,'getClientIndicatorEntry(patient,field,role)')+'> '+(multi?'<strong class="pca-role-label">'+e(roleLabels[role]||role)+'</strong>':'')+main+(supplements?'<div class="pca-supplements">'+supplements+'</div>':'')+'</div>';
}
function legacyRecords(p,af){
 const rows=legacyIndicatorValues(p,af);if(!rows.length)return '';
 return '<details class="pca-legacy-values"><summary>查看原有组合记录（'+rows.length+'项）</summary><div>'+rows.map(row=>'<p data-legacy-source="'+e(row.fieldId||row.id||'')+'"><strong>'+e(row.label)+'：</strong>'+display(row.value)+(row.unit?' '+e(row.unit):'')+'</p>').join('')+'</div></details>';
}
export function archiveRecordTable(p,af,editable=false,{showLegacy=true,groups=recordSheetGroups(af),extraSections=''}={}){
 groups=groups.map(group=>({...group,fields:group.fields.filter(f=>!legacyAddress(f))}));
 const field=f=>{
  const label=af.categoryId==='01'?pcBasicInfoLabel(f.label):f.label;
  const wide=rolesFor(f).length>1||f.supplements?.length||['textarea','multiselect'].includes(f.type)||f.label.length>22;
  const content='<div class="pca-role-grid">'+rolesFor(f).map(role=>entryContent(p,f,role,editable,label)).join('')+'</div>'+originalUnitNotice(p,f);
  return '<div data-row-key="'+e(f.id)+'" class="pca-sheet-field'+(wide?' pca-sheet-wide':'')+'" '+fieldMeta(f)+'><div class="pca-field-heading"><span class="pca-field-label">'+e(label)+(editable&&['建档必填','基线必填'].includes(f.requirementStatus)?'<span class="rs-required" aria-label="必填">*</span>':'')+'</span>'+(f.unit?'<small class="pca-unit">'+e(f.unit)+'</small>':'')+'</div><div class="pca-field-content">'+content+'</div></div>';
 };
 return '<article class="pca-record-sheet'+(editable?' pca-sheet-editable':' pca-sheet-readonly')+'" data-ui-detail>'+groups.map((group,index)=>'<section class="pca-sheet-section"><div class="pca-sheet-section-heading"><span>'+String(index+1).padStart(2,'0')+'</span><h3>'+e(group.label)+'</h3></div><div class="pca-sheet-grid">'+group.fields.map(field).join('')+'</div></section>').join('')+extraSections+(af.fields.length?'':'<div class="pca-empty">暂无记录</div>')+'</article>'+(showLegacy?legacyRecords(p,af):'');
}
export function renderPcClientHealthHistory(p){
 const forms=clientArchiveForms(p,['01']).map(af=>({...af,fields:recordSheetGroups(af).filter(group=>group.label==='既往健康情况').flatMap(group=>group.fields)})).filter(af=>af.fields.length);
 return '<section class="card pca-client-detail-section" data-client-health-history><div class="pca-section-title"><h2>既往健康状况</h2></div>'+forms.map(af=>archiveRecordTable(p,af,false,{showLegacy:false})).join('')+(forms.length?'':'<div class="pca-empty">暂无记录</div>')+'</section>';
}
export function renderPcClientArchiveSections(p,{ids=['01','02'],preview=false}={}){
 const forms=clientArchiveForms(p,ids);
 return '<div class="pc-client-archive-sections'+(preview?' pca-client-archive-preview':'')+'" data-client-archive-sections>'+cats(ids).map(category=>{
  const selected=forms.filter(af=>af.categoryId===category.id);
  return '<section class="card pca-client-detail-section" data-client-archive-category="'+e(category.id)+'"><div class="pca-section-title"><h2>'+e(category.name.replace('（通用基本档案）',''))+'</h2></div>'+(selected.length?selected.map(af=>'<section class="pca-client-detail-form" data-client-form="'+e(af.id)+'"><h3 class="pca-client-detail-form-title">'+e(af.name)+'</h3>'+archiveRecordTable(p,af,false,{showLegacy:false})+'</section>').join(''):'<div class="pca-empty">暂无记录</div>')+'</section>';
 }).join('')+'</div>';
}
function recordForm(p,af,qid=''){
 return form('w-pc-archive-record',hidden('pid',p.id)+hidden('formId',af.id)+hidden('templateId',af.templateId||'')+hidden('qid',qid)+archiveRecordTable(p,af,true)+(qid?check('本次随访记录已核对，确认完成本次任务','completeTask',false):'')+check('已对照本人提供的资料核对本次记录','reviewed',false),'保存记录','class="pca-record-editor"');
}
function formCard(p,af,open=false,qid=''){
 if(af.selectionStatus==='待确认'&&af.categoryId!=='01')return '<section class="pca-form-card"><div class="pca-form-body"><div class="pca-form-toolbar"><span>'+e(pcArchiveDirection(af.directionId)?.name)+' · 分档待确认</span>'+btn('选择标准模板','pc-client-templates','primary',attr(p))+'</div></div></section>';
 const actions=btn('填写记录','pc-client-record','secondary',attr(p)+' data-form-id="'+e(af.id)+'" data-template-id="'+e(af.templateId||'')+'"'+(qid?' data-qid="'+e(qid)+'"':''));
 const filled=af.fields.filter(f=>getClientArchiveValue(p,f)!=='').length;
 return '<details class="pca-form-card" data-client-form="'+e(af.id)+'" '+(open?'open':'')+'><summary><span>'+icon('file',18)+'<strong>'+e(af.name)+'</strong><small>'+filled+' / '+af.fields.length+'项已记录</small></span>'+icon('chevron',15)+'</summary><div class="pca-form-body"><div class="pca-form-toolbar">'+actions+'</div>'+archiveRecordTable(p,af)+'</div></details>';
}
function templateStrip(p){
 const templates=clientArchiveTemplates(p);
 return '<section class="pca-template-strip"><div><strong>当前标准模板</strong><div class="pca-template-tags">'+(templates.map(t=>'<span>'+e(pcArchiveDirection(t.directionId)?.name)+' · '+e(t.selectionStatus==='待确认'?'分档待确认':t.variant||'标准管理')+'</span>').join('')||'<span>待选择</span>')+'</div></div>'+btn('选择标准模板','pc-client-templates','secondary',attr(p))+'</section>';
}
function deliveryPanel(p,tab,readOnly){
 if(!['details','plan','assessment'].includes(tab))return '';
 if(tab==='details'){
  const row=currentArchiveDelivery(p);return '<section class="card"><div class="card-heading"><h2>对客档案版本</h2><div class="inline-actions">'+(row?btn('查看已推送版本','pc-client-delivery-view','secondary',attr(p)):'')+(readOnly?'':btn('整理档案版本','pc-client-delivery-confirm','secondary',attr(p)))+'</div></div><div class="grid3">'+[['当前版本',row?.version],['确认人',row?.confirmedBy],['确认日期',row?.date]].map(([label,value])=>'<div><small>'+label+'</small><p>'+e(value||'—')+'</p></div>').join('')+'</section>';
 }

 const kind=tab==='plan'?'plan':'assessment',row=kind==='plan'&&p.id===PERSONAL_PLAN_PROTOTYPE.patientId?PERSONAL_PLAN_PROTOTYPE:confirmedCareView(p,kind),rows=row?[{id:row.id||kind,cells:[e(kind==='plan'?row.goal:row.reason),e(row.version),e(row.author),e(row.date),btn('查看确认版本','pc-client-publication-view','text-button',attr(p)+' data-kind="'+kind+'"')]}]:[];
 if(tab==='plan')return '<section class="card" data-client-plan-confirmed-summary><div class="card-heading"><h2>当前方案确认信息</h2><div class="inline-actions">'+(row?btn('查看确认版本','pc-client-publication-view','secondary',attr(p)+' data-kind="plan"'):'')+(readOnly?'':btn('整理并确认方案','pc-client-care-draft','primary',attr(p)+' data-kind="plan"'))+'</div></div><div class="grid3">'+[['对客版本',row?.version],['确认人',row?.author],['确认日期',row?.date]].map(([label,value])=>'<div><small>'+label+'</small><p>'+e(value||'—')+'</p></div>').join('')+'</div></section>';
 return listSection(kind==='plan'?'客户当前个人方案':'客户当前阶段评估',['已确认内容','版本','确认人','确认日期','操作'],rows,'client-publication-'+kind+'-'+p.id,
  readOnly?'':btn('整理并确认'+(kind==='plan'?'方案':'评估'),'pc-client-care-draft','primary',attr(p)+' data-kind="'+kind+'"'));
}
function clientHeader(p,tab){
 return renderPcClientWorkspaceHeader({...p,name:name(p),phone:identity(p,'acfld_c588af8f4a90')||p.phone},tab);
}
export function renderPcClientProfessionalArchive(p,{category='01',ids=catalogue.categories.map(c=>c.id)}={}){
 const all=clientArchiveForms(p,ids),available=cats(ids).filter(c=>all.some(f=>f.categoryId===c.id));
 const selected=available.find(c=>c.id===category)||available[0];
 if(!selected)return '<div class="empty">暂无适用表单</div>'+templateStrip(p);
 return '<div class="pc-client-professional-archive" data-ui-detail>'+templateStrip(p)+'<div class="pca-modal-category-nav">'+available.map(c=>btn(c.name.replace('（通用基本档案）',''),'pc-client-professional-archive',c.id===selected.id?'primary':'secondary',attr(p)+' data-category="'+e(c.id)+'"')).join('')+'</div><div class="pca-section-title"><h2>'+e(selected.name)+'</h2></div>'+all.filter(af=>af.categoryId===selected.id).map((af,i)=>formCard(p,af,i===0)).join('')+'</div>';
}
function groupedForms(p,ids,{category='',direction='',qid=''}={}){
 const all=clientArchiveForms(p,ids,direction),available=cats(ids).filter(c=>all.some(f=>f.categoryId===c.id));
 const selected=available.find(c=>c.id===category)||available[0];
 if(!selected)return '<section class="card pca-empty">请先选择适用标准模板。'+btn('选择模板','pc-client-templates','primary',attr(p))+'</section>';
 const forms=all.filter(f=>f.categoryId===selected.id);
 return '<div class="pca-archive-layout"><aside class="pca-category-nav"><h3>档案目录</h3>'+available.map(c=>'<a class="'+(c.id===selected.id?'active':'')+'" href="'+href(p,ids.includes('01')?'details':ids[0]==='11'?'assessment':ids.includes('04')?'plan':'conditions'+(direction?'/'+direction:''),'category='+c.id)+'"><span>'+e(c.name.replace('（通用基本档案）',''))+'</span><small>'+all.filter(f=>f.categoryId===c.id).length+'</small></a>').join('')+'</aside><section class="pca-category-content"><div class="pca-section-title"><h2>'+e(selected.name)+'</h2><span>'+forms.length+'张表单</span></div>'+forms.map((af,i)=>formCard(p,af,i===0,qid)).join('')+'</section></div>';
}
function supportPanel(p){
 const rows=supportRequests(p).map(m=>({id:m.id,cells:[e(m.text),e(m.date),e(m.status||'—'),'<span class="pca-blank">企业微信联系</span>']}));
 const links=PATIENT_SUPPORT_ENTRIES.map(entry=>'<a class="btn secondary" href="patient.html#'+e(entry.route)+'" target="_blank" rel="noopener">'+e(entry.label)+'</a>').join('');
 return listSection('患者联系意愿与执行困难',['患者原话','记录日期','已有状态','沟通渠道'],rows,'client-support-'+p.id)+'<section class="card"><h2>患者资料入口</h2><div class="inline-actions mt">'+links+'</div></section>';
}
function overview(p,db){
 const fields=clientArchiveForms(p,['02','10']).filter(af=>af.selectionStatus!=='待确认').flatMap(af=>af.fields.map(f=>({f,af}))).filter(({f})=>getClientArchiveValue(p,f)!=='').slice(0,6);
 const tasks=db.queue.filter(q=>q.patientId===p.id&&!['已反馈','已完成','已取消'].includes(q.status));
 const metrics=fields.map(({f,af})=>({id:f.id,meta:fieldMeta(f),cells:[e(f.label),display(getClientArchiveValue(p,f)),e(f.unit),'<a class="text-button" href="'+href(p,'details','category='+af.categoryId)+'">查看记录</a>']}));
 const records=catalogue.categories.map(c=>({id:c.id,cells:[e(c.name),String(clientArchiveForms(p,[c.id]).length),'<a class="text-button" href="'+href(p,'details','category='+c.id)+'">查看</a>']}));
 const pending=tasks.slice(0,6).map(q=>({id:q.id,cells:[e(q.direction?pcArchiveDirection(q.direction)?.name||q.direction:q.kind),e(q.due),e(q.owner),btn('处理','pc-client-task','text-button',attr(p)+' data-id="'+e(q.id)+'"')]}));
 return templateStrip(p)+supportPanel(p)+listSection('已有指标',['记录项目','记录内容','单位','操作'],metrics,'client-metrics-'+p.id)+listSection('档案记录',['档案部分','表单数','操作'],records,'client-sections-'+p.id,'<a class="text-button" href="'+href(p)+'">查看完整档案</a>')+listSection('待处理事项',['管理方向','处理日期','负责人','操作'],pending,'client-pending-'+p.id);
}
function clientsPage(ps,readOnly=false){
 const columns=[['acfld_1594f07940ca','姓名'],['acfld_c588af8f4a90','本人电话'],['acfld_f7df74d4626e','年龄']];
 const fields=new Map(ps.map(p=>[p.id,clientArchiveForms(p,['01'])[0]]));
 const headers=columns.map(([id,fallback])=>{const labels=[...new Set(ps.map(p=>fields.get(p.id)?.fields.find(f=>f.sourceFieldIds?.includes(id))?.label).filter(Boolean).map(pcBasicInfoLabel))];return labels.length===1?labels[0]:pcBasicInfoLabel(fallback);});
 const basic=(p,id,index)=>{const af=fields.get(p.id),f=af?.fields.find(f=>f.sourceFieldIds?.includes(id));if(!f)return display('');const label=pcBasicInfoLabel(f.label);return '<span '+fieldMeta(f)+'>'+display(getClientArchiveValue(p,f))+(f.unit?' '+e(f.unit):'')+'</span>'+(label!==headers[index]?'<small class="pca-context">'+e(label)+'</small>':'')+originalUnitNotice(p,f);};
 const filterValues=p=>{const tags=getClientServiceTags(p),enrollment=clientEnrollmentStatus(p);return {manager:getClientManager(p),tier:tags.tierName,stage:tags.stageName,planStage:clientPlanWorkflowStage(p),cycle:clientPlanStage(p),template:directionNames(p).length?directionNames(p):['待选择'],enrollment:statusLabel('enrollment',enrollment.code,{count:enrollment.count})};};
 const clientValues=ps.map(filterValues);
 const clientFilters=[...CLIENT_FILING_FILTERS,...[['manager','健康管家'],['tier','服务档位'],['stage','服务阶段'],['planStage','方案阶段'],['cycle','管理周期'],['template','标准模板'],['enrollment','入组情况']].map(([key,label])=>({key,label,options:[['','全部'],...(key==='planStage'?CLIENT_PLAN_WORKFLOW_STAGES:key==='cycle'?['待入组','已入组','已出组']:[...new Set(clientValues.flatMap(values=>values[key]))].filter(Boolean)).map(value=>[value,value])]}))];
 const rows=ps.map(p=>{const tags=getClientServiceTags(p),enrollment=clientEnrollmentInfo(p),filing=clientFilingDisplay(p),cycle=clientPlanStage(p);return {id:p.id,meta:'data-ui-filter-values="'+e(JSON.stringify({basic:filing[0],baseline:filing[1],tags:clientTagNames(p),...filterValues(p)}))+'"',cells:[...columns.map(([id],index)=>basic(p,id,index)),...filing.map(e),e(getClientManager(p)),e(tags.tierName),e(tags.stageName),display(clientPlanWorkflowStage(p)),renderClientTagListCell(p),directionNames(p).map(e).join('、')||'待选择',badge(cycle,cycle==='已入组'?'green':cycle==='已出组'?'gray':'blue'),statusMarkup('enrollment',clientEnrollmentStatus(p).code,{count:enrollment.count}),'<div class="inline-actions"><a class="text-button" href="'+href(p,'plan/preview')+'">方案预览</a><a class="text-button" data-pc-customer-detail="'+e(p.id)+'" href="'+href(p,'details')+'">客户详情</a><button type="button" class="text-button" data-act="pc-client-operation-log" data-pid="'+e(p.id)+'">操作日志</button>'+(p.patientFiling?btn('查看建档','pc-client-patient-filing','text-button',attr(p)):'')+'</div>']};});
 return sectionTitle('客户档案')+'<div class="pca-list-toolbar pc-list-filters pc-client-list-filters"><label class="pc-filter-field"><span>查找客户</span><input id="pca-client-search" aria-label="查找客户" placeholder="姓名、编号、电话或标签"></label><label class="pc-filter-field"><span>标签搜索</span><input id="pca-client-tag-search" type="search" aria-label="标签搜索" placeholder="输入标签关键字" data-ui-text-filter="clients" data-ui-filter-key="tags" data-ui-filter-match="contains"></label></div>'+listSection('客户列表',[...headers,'基本信息','基线资料','健康管家','服务档位','服务阶段','方案阶段','客户标签','标准模板','管理周期','入组情况','操作'],rows,'clients',btn('新增客户','w-pc-client-new','primary')).replace('data-ui-list data-ui-list-id="clients"','data-ui-list data-ui-list-id="clients" data-ui-filters="'+e(JSON.stringify(clientFilters))+'"');
}
function createProfileForm(){
 const af=commonArchiveForm();
 return {...af,fields:af.fields.filter(f=>f.sourceFieldIds?.some(id=>createProfileSourceIds.has(id))).map(f=>({
  ...f,formId:af.id,templateId:'',
  requirementStatus:f.sourceFieldIds.includes(birthSourceId)?'建档必填':f.sourceFieldIds.includes(ageSourceId)?'系统自动记录':f.requirementStatus
 }))};
}
export function renderPcBasicInformation(patient,context={}){
 const af=clientArchiveForms(patient,['01'])[0];
 const filedFieldIds=new Set(createProfileForm().fields.map(field=>field.id));
 const fields=af.fields.filter(field=>filedFieldIds.has(field.id));
 const information=archiveRecordTable(patient,{...af,fields},false,{
  showLegacy:false,
  groups:[{label:'基本信息',fields}],
  extraSections:pcFilingExtraGroups(patient,{context,chapter:'02'})
 });
 return '<section class="card pca-client-detail-section" data-client-document-view="basic-info">'+information+'</section>';
}
function newClient(db,context){
 const af=createProfileForm(),author=typeof document==='undefined'?'':actorFor(context.role);
 const managers=db.accounts.filter(account=>account.enabled&&account.role==='健康管理师'&&(context.role==='admin'||account.name===author)).map(account=>account.name);
 const fields=archiveRecordTable({},af,true,{
  groups:[{label:'基本信息',fields:af.fields}],
  extraSections:pcFilingExtraGroups({}, {editable:true,author,managers})
 });
 const authorized=check('<span class="rs-required" aria-label="必填">*</span> 已取得本人建档授权，并核对本人资料','authorized',false).replace('name="authorized"','name="authorized" required aria-required="true"');
 return '<div class="pca-create-profile">'+sectionTitle('新增客户 · 基本信息建档','<a class="btn secondary" href="#clients">返回客户档案</a>')+'<section class="card">'+form('w-pc-archive-create',fields+authorized,'创建基本档案','class="pca-record-editor"')+'</section></div>';
}
function directoryRows(ps,ids,tab){return ps.map(p=>({id:p.id,cells:[e(name(p)),directionNames(p).map(e).join('、')||'待选择',String(clientArchiveForms(p,ids).length),badge(p.cycle.state),'<a class="text-button" href="'+href(p,tab,'category='+ids[0])+'">查看记录</a>']}));}
function directoryPage(ps,title,ids,tab){return sectionTitle(title)+listSection(title+'列表',['姓名','适用标准模板','表单数','周期状态','操作'],directoryRows(ps,ids,tab),'directory-'+tab+'-'+ids.join('-'));}
function reportsPage(ps){
 const reports=ps.flatMap(p=>clientReportRows(p).map(r=>({id:p.id+'-'+r.id,cells:[e(name(p)),e(r.name)+'<small class="block-muted">'+e(reportKind(r))+' · '+e(r.source||'来源待核对')+'</small>',e(r.date),badge(r.status),btn('查看原件','pc-client-original','text-button',attr(p)+' data-id="'+e(r.id)+'"')+' <a class="text-button" href="'+href(p,'details','category=02')+'">对应档案</a>']})));
 return sectionTitle('报告与基线')+listSection('本轮基线',['姓名','适用标准模板','表单数','周期状态','操作'],directoryRows(ps,['02'],'details'),'report-baselines')+listSection('已有报告',['姓名','报告名称','资料日期','核对状态','操作'],reports,'reports');
}
function followupList(ps,db,route){
 const period=route.split('/')[1]?.split('?')[0]||'today',start=TODAY,end=period==='month'?'2026-10-31':period==='week'?'2026-10-25':TODAY;
 const rows=db.queue.filter(q=>ps.some(p=>p.id===q.patientId)&&['随访','病种随访','复评','病种复评','出组后复评'].includes(q.kind)&&(q.due<=end));
 const records=rows.map(q=>{const p=ps.find(p=>p.id===q.patientId);return {id:q.id,cells:[e(q.due),e(name(p)),e(pcArchiveDirection(q.direction)?.name||'综合随访'),badge(q.status),'<a class="text-button" href="#followups/task/'+e(q.id)+'">打开随访</a> <a class="text-button" href="#followups/history/'+e(p.id)+'">历史记录</a>']};});
 return sectionTitle('跟踪随访')+'<nav class="tabs">'+[['today','今天'],['week','本周'],['month','本月']].map(([id,label])=>'<a class="'+(period===id?'active':'')+'" href="#followups/'+id+'">'+label+'</a>').join('')+'</nav>'+listSection('随访任务',['联系日期','姓名','管理方向','状态','操作'],records,'followups-'+period);
}
function history(p){
 const records=[...(p.pcIndicatorRecords||[]),...(p.archiveHistory||[])].filter(r=>(!r.patientId||r.patientId===p.id)&&(!r.cycleId||r.cycleId===p.cycle?.id)),rows=records.map((r,i)=>({id:r.id||String(i),cells:[e(r.date),e(r.formSnapshot?.name||getForm(r.formId)?.name||'档案记录'),e(r.author),btn('查看记录','pc-client-history','text-button',attr(p)+' data-id="'+e(r.id)+'"')]}));
 return sectionTitle('历史档案记录','<a class="btn secondary" href="'+href(p)+'">完整档案</a>')+listSection('历史记录',['记录日期','表单','记录人','操作'],rows,'history-'+p.id);
}
export function renderPcClientArchive(route,ps,db,context={role:'manager'}){
 const logPage=renderClientOperationLog(route,{...context,patients:ps,db});if(logPage!==null)return logPage;
 const readOnly=context.role==='admin';
 const [path,query='']=route.split('?'),parts=path.split('/'),params=new URLSearchParams(query);let body;
 if(path==='clients/new')body=newClient(db,context);
 else if(path==='clients')body=clientsPage(ps,readOnly);
 else if(parts[0]==='client'){
  const p=ps.find(p=>p.id===parts[1]);if(!p)return '<section class="card pca-empty">客户不在当前服务范围</section>';
  const tab=parts[2]||'overview',ids=tab==='details'?catalogue.categories.map(c=>c.id):tab==='conditions'?['02','10']:tab==='plan'?catalogue.categories.map(c=>c.id):['11'];
  const direction=parts[3]||'';
  body=clientHeader(p,tab)+(tab==='orders'?renderCustomerOrders(p,db):tab==='appointments'?renderCustomerAppointments(p,db):tab==='overview'?overview(p,db):(tab==='details'?'<div data-client-professional-body>':'')+deliveryPanel(p,tab,readOnly)+templateStrip(p)+groupedForms(p,ids,{category:params.get('category')||'',direction})+(tab==='details'?'</div>':''));
 }else if(path==='reports')body=reportsPage(ps);
 else if(path==='assessments')body=directoryPage(ps,'评估管理',['11'],'assessment');
 else if(path==='care'||path==='care/plan')body=directoryPage(ps,'健管方案',['03','04','05','06','07','08','09'],'plan');
 else if(path==='care/service'||path==='services')body=directoryPage(ps,'调理支持和服务组合',['07'],'plan');
 else if(path==='care/templates')body=sectionTitle('标准方案')+listSection('标准模板',['标准模板','版本','操作'],getTemplates().map(t=>({id:t.id,cells:[e(t.name),e(t.version),'<a class="text-button" href="#archive-config/templates/'+e(t.id)+'/preview">方案预览</a>']})),'care-templates');
 else if(parts[0]==='followups'){
  if(parts[1]==='task'){
   const q=db.queue.find(q=>q.id===decodeURIComponent(parts[2]||'')),p=ps.find(p=>p.id===q?.patientId);if(!p)return '<section class="card pca-empty">随访任务不在当前服务范围</section>';
   body=sectionTitle(name(p)+' · 随访工作区','<a class="btn secondary" href="#followups/today">返回随访列表</a>')+templateStrip(p)+groupedForms(p,['10'],{direction:pcArchiveDirection(q.direction)?.id||'',qid:q.id});
  }else if(parts[1]==='history'){const p=ps.find(p=>p.id===parts[2]);body=p?history(p):'<section class="card pca-empty">客户不在当前服务范围</section>';}
  else body=followupList(ps,db,route);
 }else return null;
 if(readOnly)body=body.replaceAll('填写记录','查看记录').replaceAll('选择标准模板','查看适用模板').replace(/>处理<\/button>/g,'>查看</button>');
 return '<div class="pc-client-archive'+(parts[0]==='client'?' pc-client-workspace':'')+'">'+body+'</div>';
}

const ACTION_CATEGORIES={
 'w-profile':['01'],'w-baseline':['02'],'w-focus-record':['02','10'],'w-pc-report-add':['02'],'w-focus-verify':['02'],
 'w-care-metric-verify':['10'],'w-care-plan':['03','04','05','06','07','08','09'],'w-plan':['03','04','05','06','07','08','09'],
 'w-followup':['10'],'w-care-followup':['10'],'w-assess':['11'],'w-care-assess':['11'],'w-initial-assessment':['02','03'],
 'w-uric-profile':['02'],'w-uric-measurements':['10'],'w-uric-followup':['10'],'w-focus-referral':['10'],'w-pc-service-new':['07'],
 'w-fulfill':['07'],'w-pc-followup-record':['10'],'w-pc-history':['10','11'],'w-pc-followup-contact':['10'],
 'w-ai':['02'],'w-pc-stage-prototype':['11'],'w-pc-personal-guidance':['03','04','05','06','07','08','09']
};
function selectedRecord(p,formId,templateId){return clientArchiveForms(p).find(af=>af.id===formId&&(!templateId||af.templateIds.includes(templateId)||af.templateId===templateId));}
export function pcClientArchiveAction(act,b,ps,db,context={role:'manager'}){
 const readOnly=context.role==='admin';
 if(act==='w-pc-client-new'){closeModal();location.hash='clients/new';return true;}
 const currentClient=('#'+pcEnrollmentSourceRoute(location.hash)).match(/^#client\/([^/?]+)/),targetPid=b.dataset.pid||(currentClient?decodeURIComponent(currentClient[1]):'');
 const p=db.patients.find(p=>p.id===targetPid&&ps.some(allowed=>allowed.id===p.id));
 const relevant=act.startsWith('pc-client-')||Object.hasOwn(ACTION_CATEGORIES,act)||['w-focus-directions','w-care-catalog','w-report','w-queue','w-care-template-view','w-care-template-choose'].includes(act);
 if(!relevant)return false;
 if(act==='pc-client-operation-log'){
  if(!p)throw Error('客户不在当前服务范围');
  try{appendClientOperation(p.id,{actor:actorFor(context.role),module:'客户档案',action:'查看操作日志',result:'已打开'});}catch{}
  modal(name(p)+' · 操作日志',renderClientOperationLog('client/'+encodeURIComponent(p.id)+'/operation-log',{...context,patients:ps,db},{dialog:true}));return true;
 }

 if(act==='w-care-catalog'){if(currentClient&&p){modal('专业档案 · '+name(p),'<div class="pc-client-archive">'+renderPcClientProfessionalArchive(p)+'</div>');}else location.hash='archive-config/forms';return true;}
 if(['w-care-template-view','w-care-template-choose'].includes(act)){if(currentClient&&p)return pcClientArchiveAction('pc-client-templates',{dataset:{pid:p.id}},ps,db,context);location.hash='archive-config/templates';return true;}
 if(!p)throw Error('客户不在当前服务范围');
 if(act==='pc-client-patient-filing'){
  const filing=p.patientFiling;if(!filing)throw Error('未找到本人建档记录');
  const value=v=>Array.isArray(v)?v.join('、'):v;
  const recordTable=fields=>'<div class="table-wrap"><table class="pc-detail-table" data-ui-detail data-ui-no-filters><thead><tr><th>记录项目</th><th>记录内容</th><th>单位</th></tr></thead><tbody>'+fields.map(f=>'<tr><td>'+e(f.label)+'</td><td>'+display(value(f.value))+'</td><td>'+e(f.unit||'')+'</td></tr>').join('')+'</tbody></table></div>';
  const basics=[['姓名',filing.basic.name],['性别',filing.basic.sex],['本人手机',filing.basic.phone],['提交时间',filing.submittedAt]].map(([label,value])=>({label,value}));
  const groups=filing.questionnaire?.groups||[];
  const basicForm=clientArchiveForms(p,['01'])[0];
  const edit=!readOnly&&basicForm&&!p._guidedIntake?btn('编辑基本信息档案','pc-client-record','secondary',attr(p)+' data-form-id="'+e(basicForm.id)+'" data-template-id="'+e(basicForm.templateId||'')+'"'):'';
  modal('患者自助建档','<div class="pc-client-archive"><div class="inline-actions">'+edit+'</div>'+recordTable(basics)+'<h3>近况记录</h3>'+recordTable(filing.fields)+(groups.length?'<h3>健康问卷</h3>'+groups.map(group=>'<h4>'+e(group.title)+'</h4>'+recordTable(group.fields)).join(''):'')+'</div>');return true;
 }
 if(act==='pc-client-plan-preview'){
  modal('方案预览','<div class="pc-client-archive pc-client-plan-preview">'+renderPcClientArchiveSections(p,{ids:catalogue.categories.map(category=>category.id),preview:true})+'</div>');return true;
 }
 if(act==='pc-client-professional-archive'){
  modal('专业档案 · '+name(p),'<div class="pc-client-archive">'+renderPcClientProfessionalArchive(p,{category:b.dataset.category||'01'})+'</div>');return true;
 }
 if(act==='pc-client-delivery-settings'){
  modal('档案版本 · '+name(p),'<div class="pc-client-archive">'+deliveryPanel(p,'details',readOnly)+'</div>');return true;
 }
 if(act==='pc-client-delivery-view'){
  const delivery=currentArchiveDelivery(p);if(!delivery)throw Error('暂无已确认的档案推送版本');
  const rows=(delivery.rows||[]).map(row=>({id:row.id,cells:[e(row.label),row.indicatorId?'<div class="pca-role-grid">'+rolesFor(row).map(role=>entryContent({},row,role,false)).join('')+'</div>':display(row.value),e(row.unit),e(row.formName)]}));
  modal(delivery.title,'<div class="pc-client-archive"><p>'+e(delivery.confirmedBy)+' · '+e(delivery.date)+' · V'+e(delivery.version)+'</p>'+table(['记录项目','已确认内容','单位','所属表单'],rows,'confirmed-delivery')+'</div>');return true;
 }
 if(act==='pc-client-delivery-confirm'){
  if(readOnly)throw Error('此项需健康管理师确认');
  modal('确认并推送客户档案','<div class="pc-client-archive">'+form('w-pc-archive-deliver',hidden('pid',p.id)+hidden('fingerprint',pcArchiveFingerprint(p))+check('已核对当前档案，确认本版本可供本人查看','reviewed',false),'确认并推送')+'</div>');return true;
 }
 if(act==='pc-client-publication-view'){
  if(b.dataset.kind==='plan'&&p.id===PERSONAL_PLAN_PROTOTYPE.patientId){modal('个人健康管理方案',renderPersonalPlanPrototype());return true;}
  const kind=b.dataset.kind,row=confirmedCareView(p,kind);if(!row)throw Error('暂无已确认版本');
  const rows=kind==='plan'?Object.entries(row.domainContent||{}).map(([label,value])=>({id:label,cells:[e(label),display(value)]})):[];
  modal(kind==='plan'?'已确认个人方案':'已确认阶段评估','<div class="pc-client-archive"><p>'+e(row.goal||row.reason)+'</p><p>'+e(row.author)+' · '+e(row.date)+' · V'+e(row.version)+'</p>'+ (kind==='plan'?'<p>'+e(row.start||'—')+' — '+e(row.end||'—')+'</p><p>'+e(row.frequency)+'</p>'+table(['管理内容','已确认安排'],rows,'confirmed-plan'):'')+'</div>');return true;
 }
 if(act==='pc-client-care-draft'){
  if(readOnly)throw Error('此项需健康管理师确认');
  const kind=b.dataset.kind;if(!['plan','assessment'].includes(kind))throw Error('未找到草稿类型');
  const account=pcManagerAccount(db,p);
  staffMutate(db,account.id,'draft',{pid:p.id,kind},{today:TODAY,archiveAdapter});save(db);
  const draft=p.staffDrafts[kind],textarea=(label,key,value)=>'<label class="field"><span>'+e(label)+'</span><textarea name="'+e(key)+'" rows="3">'+e(value)+'</textarea></label>';
  modal(kind==='plan'?'确认个人方案':'确认阶段评估','<div class="pc-client-archive">'+form('w-pc-care-confirm',hidden('pid',p.id)+hidden('kind',kind)+hidden('fingerprint',draft.fingerprint)+textarea(kind==='plan'?'本轮目标与安排':'评估内容','content',draft.content)+(kind==='plan'?STAFF_DOMAINS.map((title,index)=>textarea(title,'domain'+index,draft.domains?.[title]||'')).join(''):'')+check('已核对资料与内容，确认发布给本人','reviewed',false),'确认并发布')+'</div>');return true;
 }
 if(act==='pc-client-original'||act==='w-report'){
  const r=clientReportRows(p).find(r=>r.id===b.dataset.id);if(!r)throw Error('未找到报告原件');
  const show=original=>modal(r.name,'<div class="pc-client-archive"><div class="pca-original-meta">'+e(r.date)+' · '+e(reportKind(r))+' · '+e(r.source)+' '+badge(r.status)+'</div>'+reportOriginal(original)+btn('查看对应档案','pc-client-details','primary mt',attr(p))+'</div>');
  clientReportOriginal(p,r).then(show).catch(()=>toast('暂时无法读取报告原件'));return true;
 }
 if(act==='pc-client-support'){modal('患者联系意愿','<div class="pc-client-archive">'+supportPanel(p)+'</div>');return true;}
 if(act==='pc-client-support-overview'){closeModal();location.hash=href(p,'overview').slice(1);return true;}
 if(act==='pc-client-details'){modal('专业档案 · '+name(p),'<div class="pc-client-archive">'+renderPcClientProfessionalArchive(p,{category:'02'})+'</div>');return true;}
 if(act==='pc-client-task'||act==='w-queue'){
  const q=db.queue.find(q=>q.id===b.dataset.id&&q.patientId===p.id);if(!q)throw Error('未找到当前客户待办');
  if(['客户沟通','人工求助'].includes(q.kind)){modal('患者希望健康管家协助','<div class="pc-client-archive"><p>'+e(q.title)+' · '+e(q.status)+'</p>'+supportPanel(p)+'<a class="btn secondary" href="'+href(p,'overview')+'" data-act="pc-client-support-overview" data-pid="'+e(p.id)+'">查看客户档案</a></div>');return true;}
  if(['随访','病种随访','复评','病种复评','出组后复评'].includes(q.kind))location.hash=href(p,'framework/followups','record='+encodeURIComponent(q.id)).slice(1);
  else location.hash=href(p,'details','category='+(['资料核对'].includes(q.kind)?'02':'10')).slice(1);
  return true;
 }
 if(act==='pc-client-templates'||act==='w-focus-directions'){
  if(readOnly){const templates=clientArchiveTemplates(p);modal('客户适用标准模板','<div class="pc-client-archive">'+(templates.length?templates.map(t=>'<div class="pca-template-picker"><strong>'+e(pcArchiveDirection(t.directionId)?.name||t.directionId)+'</strong><p>'+e(t.selectionStatus==='待确认'?'分档待确认':t.variant||'标准管理')+'</p><small>'+e(t.version)+'</small></div>').join(''):'<p>尚未选择适用模板</p>')+'</div>');return true;}
  const selected=clientArchiveTemplates(p).filter(t=>t.selectionStatus!=='待确认').map(t=>t.id);
  modal('选择客户适用的标准模板','<div class="pc-client-archive">'+form('w-pc-archive-select',hidden('pid',p.id)+pcArchiveDirections().map(d=>'<fieldset class="pca-template-picker"><legend>'+e(d.name)+'</legend>'+getPublishedTemplates().filter(t=>t.directionId===d.id).map(t=>check(e(t.variant||'标准管理')+' <small>'+e(t.version)+'</small>','template_'+t.id,selected.includes(t.id))).join('')+'</fieldset>').join(''),'保存客户模板')+'</div>');return true;
 }
 if(act==='pc-client-history'){
  const r=[...(p.pcIndicatorRecords||[]),...(p.archiveHistory||[])].find(r=>r.id===b.dataset.id&&(!r.patientId||r.patientId===p.id)&&(!r.cycleId||r.cycleId===p.cycle?.id));if(!r)throw Error('未找到此记录');const original=r.formSnapshot||legacyForm(r.formId);if(!original)throw Error('未找到此记录的原表单');
  const af={...structuredClone(original),fields:original.fields.map(f=>({...structuredClone(f),entry:r.fields?.[f.id]||{value:r.values?.[f.id]??'',supplements:{}}}))};
  modal(af.name,'<div class="pc-client-archive">'+archiveRecordTable({},af)+'</div>');return true;
 }
 const categoryIds=ACTION_CATEGORIES[act];
 let af=act==='pc-client-record'?selectedRecord(p,b.dataset.formId,b.dataset.templateId):null;
 if(!af&&categoryIds){const forms=clientArchiveForms(p,categoryIds,pcArchiveDirection(b.dataset.direction)?.id);if(forms.length===1)af=forms[0];else{location.hash=href(p,categoryIds[0]==='01'?'details':categoryIds[0]==='11'?'assessment':categoryIds.includes('04')?'plan':categoryIds[0]==='10'?'conditions':'details','category='+categoryIds[0]).slice(1);closeModal();return true;}}
 if(!af)throw Error('未找到当前模板中的表单');
 if(af.selectionStatus==='待确认'&&af.categoryId!=='01'){closeModal();pcClientArchiveAction('pc-client-templates',{dataset:{pid:p.id}},ps,db,context);return true;}
 modal(af.name,'<div class="pc-client-archive">'+(readOnly?archiveRecordTable(p,af):recordForm(p,af,b.dataset.qid||''))+'</div>');return true;
}
function readScalar(f,key,v,old=''){
 const options=archiveFieldOptions(f);let value=f.type==='multiselect'&&options.length?JSON.stringify([...new Set([...options.filter((_,i)=>v[key+'__'+i]),...multipleValues(old).filter(o=>!options.includes(o))])]):String(v[key]??'').trim();
 if(f.type==='select'&&options.length){if(value&&!options.includes(value))throw Error('请核对'+f.label+'的选项');if(!value&&old&&!options.includes(old))value=old;}
 if(f.type==='number'&&value!==''&&!Number.isFinite(Number(value)))throw Error('请核对'+f.label+'的数值');
 return value;
}
export function readValues(af,v,p={}){return Object.fromEntries(af.fields.filter(f=>!legacyAddress(f)).map(f=>{
 const entries=Object.fromEntries(rolesFor(f).map(role=>{const old=getClientIndicatorEntry(p,f,role);return [role,{value:readScalar(f,inputName(f,role),v,old.value),supplements:Object.fromEntries((f.supplements||[]).map(child=>[child.id,readScalar(child,supplementName(f,role,child),v,old.supplements?.[child.id]||'')]))}];}));
 return [f.id,{...(entries.actual||{value:'',supplements:{}}),roles:Object.fromEntries(Object.entries(entries).filter(([role])=>role!=='actual'))}];
}));}
function updateAge(af,values){
 if(af.categoryId!=='01')return;
 const birthId=basicId(birthSourceId),ageId=basicId(ageSourceId),birth=values[birthId]?.value;
 if(!birth)return;
 const age=ageFromBirthDate(birth,TODAY);
 if(age===null)throw Error('请核对出生日期');
 values[ageId]={...values[ageId],value:String(age)};
}
function pcManagerAccount(db,p){
 const actor=actorFor('manager'),account=db.accounts.find(row=>row.enabled&&row.role==='健康管理师'&&row.name===actor&&row.scope?.split(',').includes(p.id));
 if(!account)throw Error('当前健管师不在客户服务范围内');return account;
}
export function pcClientArchiveForm(formName,v,ps,db,context={role:'manager'}){
 if(!['w-pc-archive-create','w-pc-archive-record','w-pc-archive-select','w-pc-archive-deliver','w-pc-care-confirm'].includes(formName))return false;
 if(context.role!=='manager'&&!(context.role==='admin'&&formName==='w-pc-archive-create'))throw Error('此项需健康管理师确认');
 const actor=actorFor(context.role);
 if(formName==='w-pc-archive-create'){
  if(!v.authorized)throw Error('请先核对本人建档授权');
  if(context.role==='manager'&&v.manager&&v.manager!==actor)throw Error('请由主管指定其他健康管家');
  const af=createProfileForm(),values=readValues(af,v);
  for(const field of af.fields)if(field.requirementStatus==='建档必填'&&!String(values[field.id]?.value||'').trim())throw Error('请填写'+pcBasicInfoLabel(field.label));
  updateAge(af,values);
  const p=emptyClient(db,{name:values[basicId('acfld_1594f07940ca')]?.value,phone:values[basicId('acfld_c588af8f4a90')]?.value,age:values[basicId('acfld_f7df74d4626e')]?.value,source:'PC基本档案，工作人员已确认本人建档授权',authorized:true},actor,'pc-'+Date.now().toString(36),TODAY,{managerName:v.manager||'',allowAdmin:context.role==='admin'});
  p.pcFilingExtras=readPcFilingExtras(v);
  p.archiveValues={};p.archiveTemplateIds=[];p.archiveHistory=[];p.pcIndicatorRecords=[];p.pcIndicatorTemplateIds=[];delete p.pcIndicatorPrimaryTemplateId;delete p.archivePrimaryTemplateId;p.staffPublications=[];p.staffDrafts={};appendClientIndicatorRecord(p,af,values,{date:TODAY,author:actor,recordKind:'profile'});
  save(db);closeModal();location.hash='client/'+p.id+'/details';toast('基本档案已创建');return true;
 }
 const p=db.patients.find(row=>row.id===v.pid);if(!p||!ps.some(row=>row.id===p.id))throw Error('客户不在当前服务范围');
 if(formName==='w-pc-archive-deliver'){
  const account=pcManagerAccount(db,p);if(v.fingerprint!==pcArchiveFingerprint(p))throw Error('档案已更新，请重新核对后推送');
  confirmArchiveDelivery(p,{reviewed:v.reviewed,author:account.name,date:TODAY,source:'PC健管师人工确认',archiveAdapter});
  save(db);closeModal();toast('档案确认版本已推送，客户可查看');return true;
 }
 if(formName==='w-pc-care-confirm'){
  const account=pcManagerAccount(db,p);if(v.fingerprint!==p.staffDrafts?.[v.kind]?.fingerprint)throw Error('草稿已更新，请重新整理');
  staffMutate(db,account.id,'confirm',v,{today:TODAY,archiveAdapter});
  save(db);closeModal();toast('已人工确认，客户可查看同一版本');return true;
 }
 if(formName==='w-pc-archive-select'){
  const templates=getTemplates().filter(t=>v['template_'+t.id]);if(templates.some(t=>t.status!=='正式发布'))throw Error('请选择已正式发布的标准方案');if(!templates.length)throw Error('请至少选择一套适用模板');
  const directionIds=templates.map(t=>t.directionId);if(new Set(directionIds).size!==directionIds.length)throw Error('同一管理方向请选择一套适用模板');
  selectClientIndicatorTemplates(p,templates.map(t=>t.id));
  save(db);closeModal();toast('客户标准模板已更新');return true;
 }
 if(!v.reviewed)throw Error('请核对本次记录');
 const af=selectedRecord(p,v.formId,v.templateId);if(!af)throw Error('当前适用表单已变化，请重新打开');
 if(af.selectionStatus==='待确认'&&af.categoryId!=='01')throw Error('请先确认适用标准模板');
 const task=v.qid&&v.completeTask?db.queue.find(q=>q.id===v.qid&&q.patientId===p.id):null;
 if(v.qid&&v.completeTask&&(!task||af.categoryId!=='10'||task.direction&&pcArchiveDirection(task.direction)?.id!==af.directionId))throw Error('当前记录与随访任务不对应');
 const values=readValues(af,v,p);updateAge(af,values);
 const record=appendClientIndicatorRecord(p,af,values,{date:TODAY,author:actor,recordKind:af.categoryId==='01'?'profile':af.categoryId==='02'?'baseline':af.categoryId==='11'?'stage_assessment':v.qid?'followup':af.categoryId==='10'?'measurement':'profile'}),id=record.id;
 if(af.categoryId==='01')p.infoVerified=true;
 if(task){task.status='已反馈';task.archiveRecordId=id;task.feedbackAt=TODAY;}
 save(db);closeModal();toast('档案记录已保存');return true;
}
export function pcClientArchiveInput(ev){
 if(ev.target.id==='pca-client-search'&&!document.querySelector('table[data-ui-list-id=clients][data-ui-enhanced]')){const value=ev.target.value.trim();document.querySelectorAll('.pc-client-archive tbody tr[data-row-key]').forEach(row=>{row.hidden=!row.textContent.includes(value);});}
 if(ev.target.name==='a_'+basicId(birthSourceId)){
  const f=ev.target.closest('form'),age=f?.elements.namedItem('a_'+basicId(ageSourceId));if(!age)return;
  age.value=ageFromBirthDate(ev.target.value,TODAY)??'';
 }
}
