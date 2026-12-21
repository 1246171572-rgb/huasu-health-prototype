import {getClientArchiveValue} from './pc-archive-fields.mjs?v=20261028c';
import {getClientManager} from './pc-client-manager.mjs';
import {e} from './ui.mjs?v=20261028c';

const consentOptions=['已签署','未签署'];
export const pcBaselineHistoryFields=[
 {id:'existingDiseases',label:'既往史 / 已明确诊断'},
 {id:'familyHistory',label:'家族史'},
 {id:'allergies',label:'过敏史'},
 {id:'surgeryHospitalHistory',label:'手术 / 住院史'},
 {id:'longTermMedication',label:'长期用药 / 保健品'}
];
const otherFields=[
 ['company','所属健康管理公司'],
 ['store','所属门店'],
 ['manager','专属健康管理师','select'],
 ['externalDoctor','专属医生'],
 ['filedBy','建档人','readonly'],
 ['consentStatus','知情同意书','select'],
 ['notes','备注','textarea']
];
const legacyFieldIds={
 existingDiseases:['acfld_b43b17dd500b'],
 familyHistory:['acfld_4c0fe5d4f52a','acfld_0c02d2f0946c','acfld_e28ef0cffb41','acfld_f63ef6c22eff'],
 allergies:['acfld_882acd8e60a6','acfld_c4873029eb54','acfld_ea79874f1b43','acfld_902274e4d4c8'],
 surgeryHospitalHistory:['acfld_556e19500af4','acfld_ae61cfa0f893','acfld_081583c34d30']
};
const sampleIds=new Set([
 'mobile-diabetes-preview','pc-demo-bp','pc-demo-dyslipidemia','pc-demo-hyperuricemia',
 'pc-demo-hcy','pc-demo-pain','pc-demo-weight','pc-demo-sleep','pc-demo-constitution','pc-demo-general'
]);
const sampleExtras={
 existingDiseases:'既往资料已核对',
 familyHistory:'未报告相关家族史',
 allergies:'无已知过敏',
 surgeryHospitalHistory:'未报告手术或住院史',
 longTermMedication:'未登记长期用药或保健品',
 healthRequest:'希望记录近期的身体状况，便于后续跟进。',
 company:'华溯健康',
 store:'中心门店',
 externalDoctor:'未登记',
 filedBy:'陈晓敏',
 consentStatus:'已签署',
 notes:'已核对建档信息。'
};
const text=value=>typeof value==='string'?value.trim():'';
function recordText(value){
 if(Array.isArray(value))return value.map(text).filter(Boolean).join('、');
 const result=text(value);
 if(result.startsWith('[')){try{return recordText(JSON.parse(result));}catch{}}
 return result;
}
function legacyValue(patient,key){
 const fields=legacyFieldIds[key]||[];
 const recorded=[...new Set(fields.map(id=>recordText(getClientArchiveValue(patient,id))).filter(Boolean))].join('、');
 if(recorded)return recorded;
 if(key==='healthRequest')return text(patient.demoBaseline?.request||patient.cycle?.enrollmentBaseline?.state?.request);
 return recordText(patient.baseInfo?.[key]||patient[key]);
}
function fieldValue(patient,key,options={}){
 if(key==='filedBy')return options.author||patient.offlineConsent?.recordedBy||
  (patient.pcIndicatorRecords||[]).findLast(record=>record.kind==='profile')?.author||sampleValue(patient,key);
 if(key==='manager'){
  const assigned=patient.id?getClientManager(patient,options.context):'';
  return assigned==='待指定'?'':assigned;
 }
 if(Object.hasOwn(patient.pcFilingExtras||{},key))return text(patient.pcFilingExtras[key]);
 const old=legacyValue(patient,key);
 return old&&old!=='未提供'?old:sampleValue(patient,key);
}
function sampleValue(patient,key){
 return sampleIds.has(patient.id)?sampleExtras[key]||'':'';
}
export function readLegacyPcBaselineHistory(patient={}){
 const keys=[...pcBaselineHistoryFields.map(({id})=>id),'healthRequest'];
 return Object.fromEntries(keys.map(key=>[key,fieldValue(patient,key)]));
}
function input(key,label,type,value,options){
 if(type==='readonly')return '<div class="pca-value">'+e(value||'—')+'</div>';
 const aria='aria-label="'+e(label)+'"';
 const attrs='name="'+key+'" '+aria;
 if(type==='textarea')return '<textarea rows="2" '+attrs+'>'+e(value)+'</textarea>';
 if(type==='select'){
  const items=key==='manager'?options.managers:consentOptions;
  return '<select '+attrs+'><option value="">请选择</option>'+items.map(item=>'<option value="'+e(item)+'"'+(item===value?' selected':'')+'>'+e(item)+'</option>').join('')+'</select>';
 }
 return '<input type="text" '+attrs+' value="'+e(value)+'">';
}
export function pcFilingExtraGroups(patient={}, {author='',editable=false,managers=[],context,chapter=editable?'02':''}={}){
 const options={author,managers,context};
 return '<section class="pca-sheet-section"><div class="pca-sheet-section-heading">'+(chapter?'<span>'+e(chapter)+'</span>':'')+'<h3>其它</h3></div><div class="pca-sheet-grid">'+otherFields.map(([key,label,type])=>{
  const value=fieldValue(patient,key,options);
  const content=editable?input(key,label,type,value,options):'<div class="pca-value">'+e(value||'—')+'</div>';
  return '<div class="pca-sheet-field'+(type==='textarea'?' pca-sheet-wide':'')+'" data-filing-field="'+key+'"><div class="pca-field-heading"><span class="pca-field-label">'+e(label)+'</span></div><div class="pca-field-content">'+content+'</div></div>';
 }).join('')+'</div></section>';
}

export function readPcFilingExtras(values){
 const fields=otherFields.filter(([key,,type])=>key!=='manager'&&type!=='readonly');
 return Object.fromEntries(fields.map(([key])=>[key,key==='consentStatus'&&!consentOptions.includes(values[key])?'':text(values[key])]));
}
