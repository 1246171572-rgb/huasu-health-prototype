import {catalogue,getTemplates,getForm} from './archive-config-model.mjs?v=20261028c';
import {clientArchiveForms,clientArchiveTemplates,getClientArchiveValue,setClientArchiveValue,archiveFieldOptions,pcArchiveDirection,archiveFieldBindings} from './pc-archive-fields.mjs?v=20261028c';
import {templateRulesFor} from './archive-config-presentation.mjs?v=20261028c';
import {LESSONS} from './patient-experience-model.mjs?v=20261028c';
import {confirmedCarePublications,confirmedCareView,currentArchiveDelivery} from './care-publication-model.mjs?v=20261028c';

const copy=value=>JSON.parse(JSON.stringify(value));
const present=value=>value!==''&&value!==undefined&&value!==null;
const domains=[['04','生活干预','food-o'],['05','运动干预','aim'],['06','心理支持','smile-o'],['07','调理支持','flower-o'],['08','用药提醒','notes-o'],['09','健康教育','newspaper-o']];
export const CARE_ROUTES=['management','questionnaire','plan','standard-plan','evaluation','assessment','today','daily-record','followup','records','archive','baseline','indicator-records','record-history','lesson','education','medication-reminders','cycle-status'];
export const MOBILE_CARE_PAGE_SCOPES=[
 {route:'questionnaire',categories:['02'],mode:'selected-record'},
 {route:'management',categories:['03','04','05','06','07','08','09'],mode:'confirmed-summary'},
 {route:'daily-record',categories:['04','05','06','10'],mode:'selected-record'},
 {route:'followup',categories:['10'],mode:'selected-record'},
 {route:'indicator-records',categories:['02','10'],mode:'summary'},
 {route:'archive',categories:catalogue.categories.map(c=>c.id),mode:'confirmed-delivery'},
 {route:'education',categories:['09'],mode:'existing-lessons'},
 {route:'medication-reminders',categories:['08'],mode:'existing-reminders'},
 {route:'assessment',categories:['11','02'],mode:'confirmed-summary-and-current-indicator-comparison'}
];
function publication(p,kind){
 return confirmedCarePublications(p,kind)[0];
}
function availableForms(p,categories){return clientArchiveForms(p,categories).filter(f=>f.categoryId==='01'||f.selectionStatus!=='待确认');}
function rowsFor(p,forms){return forms.flatMap(form=>form.fields.map(field=>({id:field.id,formId:form.id,formName:form.name,label:field.label,unit:field.unit||'',value:getClientArchiveValue(p,field),date:p.archiveHistory?.find(h=>Object.hasOwn(h.values||{},field.id))?.date||''}))).filter(row=>present(row.value));}
export function getMobileRecordForms(p,mode='daily'){
 if(!p)return [];
 if(mode==='questionnaire'){
  const baseline=availableForms(p,['02']);
  const firstBody=baseline.find(f=>/基线身体指标|基本身体指标/.test(f.name));
  return baseline.filter(f=>f===firstBody||/既有健康状况与生活基线|健康状况与病种基线|疼痛基线|睡眠基线|已有体质结果/.test(f.name)).map(form=>({...form,fields:form.fields.filter(field=>!/^姓名|^BMI$|已有疾病结论|已有并发症|已有检查/.test(field.label)).slice(0,4),frequency:templateRulesFor(form,form.variant).filter(r=>/频次/.test(r)).join(' ')})).filter(f=>f.fields.length);
 }
 if(!publication(p,'plan'))return [];
 const forms=availableForms(p,mode==='followup'?['10']:['04','05','06','10']);
 const isFollowup=form=>/随访记录表/.test(form.name);
 return forms.filter(form=>mode==='followup'?isFollowup(form):!isFollowup(form)&&!/外部真人|医疗服务衔接|抗阻|吸烟与饮酒/.test(form.name)).map(form=>{
  const excluded=/^姓名|记录日期或记录期|下次|本轮.*约定|已有管理类别|已有监测|已有目标|已有适宜|已有安排|本轮.*行动|本次.*目标/;
  const fields=form.fields.filter(field=>!excluded.test(field.label)).slice(0,mode==='followup'?6:4);
  return {...form,fields,frequency:templateRulesFor(form,form.variant).filter(r=>/频次/.test(r)).join(' ')};
 }).filter(form=>form.fields.length);
}
export function saveMobileCareRecord(p,{formId,templateId,values,mode='daily',date='2026-10-22',now=Date.now()}={}){
 const validDate=value=>/^\d{4}-\d{2}-\d{2}$/.test(value||'')&&Number.isFinite(new Date(value+'T00:00:00Z').getTime())&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
 if(!validDate(date))throw Error('请核对记录日期');
 if(!['daily','followup','questionnaire'].includes(mode))throw Error('当前记录项目已变化');
 const form=getMobileRecordForms(p,mode).find(f=>f.id===formId&&f.templateId===templateId);
 if(!form)throw Error('当前记录项目已变化，请重新选择');
 const changed={};
 for(const field of form.fields){
  if(!Object.hasOwn(values||{},field.id))continue;
  const input=values[field.id],options=archiveFieldOptions(field),old=getClientArchiveValue(p,field);let value;
  if(field.type==='multiselect'&&options.length){
   let selected;
   try{selected=Array.isArray(input)?input:JSON.parse(input||'[]');}catch{throw Error('请重新选择'+field.label);}
   let previous=[];try{const parsed=JSON.parse(old||'[]');if(Array.isArray(parsed))previous=parsed.filter(v=>!options.includes(v));}catch{previous=String(old||'').split('、').filter(v=>v&&!options.includes(v));}
   if(!Array.isArray(selected)||selected.some(v=>typeof v!=='string'||!options.includes(v)&&!previous.includes(v)))throw Error('请重新选择'+field.label);
   value=JSON.stringify([...new Set([...selected,...previous])]);
  }else{
   if(input!==null&&input!==undefined&&!['string','number','boolean'].includes(typeof input))throw Error('请核对'+field.label+'的记录格式');
   value=String(input??'').trim();if(!value)continue;
  }
  if(field.type==='number'&&!Number.isFinite(Number(value)))throw Error('请核对'+field.label);
  if(field.type==='select'&&options.length&&!options.includes(value)&&value!==old)throw Error('请重新选择'+field.label);
  if(field.type==='date'&&value&&!validDate(value))throw Error('请核对'+field.label+'的日期');
  changed[field.id]=value;
 }
 if(!Object.keys(changed).length)throw Error('请至少填写一项实际记录');
 const snapshot=copy({...form,fields:form.fields.filter(f=>Object.hasOwn(changed,f.id))});
 for(const field of snapshot.fields)setClientArchiveValue(p,field,changed[field.id]);
 p.archiveHistory??=[];const record={id:'mobile-archive-'+now,patientId:p.id,formId:form.id,templateId:form.templateId,categoryId:form.categoryId,values:changed,formSnapshot:snapshot,date,author:p.name,source:'患者移动端',cycleId:p.cycle?.id};p.archiveHistory.unshift(record);
 // A saved partial record is not evidence that an entire task was completed.
 return record;
}
export function saveMobileLearningRecord(p,{lessonId,fieldId,value,date='2026-10-22',now=Date.now()}={}){
 if(!LESSONS.some(l=>l.id===lessonId))throw Error('未找到课程');
 const form=availableForms(p,['09']).find(f=>f.fields.some(field=>field.id===fieldId));
 const field=form?.fields.find(f=>f.id===fieldId);if(!field)throw Error('当前教育反馈项目已变化');
 const options=archiveFieldOptions(field);if(!options.includes(value))throw Error('请选择当前表单已有选项');
 setClientArchiveValue(p,field,value);p.archiveHistory??=[];
 p.archiveHistory.unshift({id:'mobile-learning-'+now,formId:form.id,templateId:form.templateId,categoryId:'09',values:{[field.id]:value},formSnapshot:copy({...form,fields:[field]}),date,author:p.name,source:'患者移动端',cycleId:p.cycle?.id,lessonId});
}
export function getCareViewModel(p,db={}){
 if(!p)return {plan:null,assessment:null,archive:null,cases:[],tasks:[],domains:[],metrics:[],forms:[],history:[],lessons:LESSONS,reminders:[],learningField:null,directionNames:[],directionText:''};
 const directionNames=[...new Set(clientArchiveTemplates(p).map(template=>pcArchiveDirection(template.directionId)?.name).filter(Boolean))];
 const plan=confirmedCareView(p,'plan'),assessment=confirmedCareView(p,'assessment'),archive=currentArchiveDelivery(p);
 const education=availableForms(p,['09']);
 const learningField=education.flatMap(form=>form.fields.map(field=>({...field,formId:form.id,templateId:form.templateId}))).find(field=>/技能核对|掌握情况|理解程度/.test(field.label)&&archiveFieldOptions(field).length);
 const bindings=new Map(archiveFieldBindings().map(binding=>[binding.fieldId,binding]));
 const metrics=rowsFor(p,availableForms(p,['02'])).filter(row=>row.unit).map(row=>{
  const binding=bindings.get(row.id)?.legacyBindings.find(b=>b.kind==='metric');
  const sameCycle=m=>(!m.patientId||m.patientId===p.id)&&(!m.cycleId||m.cycleId===p.cycle?.id);
  const latest=binding&&(p.metrics||[]).filter(m=>sameCycle(m)&&binding.keys.includes(m.key)&&m.unit===row.unit).sort((a,b)=>String(b.measuredAt||b.date||'').localeCompare(String(a.measuredAt||a.date||'')))[0];
  const baseline=binding&&[...(p.baseline||[]),...(p.cycle?.baseline||[])].find(m=>sameCycle(m)&&binding.keys.includes(m.key)&&m.unit===row.unit);
  const saved=(p.archiveHistory||[]).find(h=>sameCycle(h)&&Object.hasOwn(h.values||{},row.id)&&(h.formSnapshot?.fields||[]).some(f=>f.id===row.id&&(f.unit||'')===row.unit));
  // Once an explicit field-ID record exists it is authoritative. Old metric
  // aliases must never override a newer PC/H5/mobile record or reinterpret units.
  const explicit=Object.hasOwn(p.archiveValues||{},row.id);
  const current=explicit?{value:row.value,date:saved?.date||row.date||'',unit:row.unit}:latest?{value:latest.value,date:latest.date,unit:latest.unit}:null;
  return {...row,value:baseline?String(baseline.value):row.value,date:baseline?.date||row.date||'',latest:current};
 }).slice(0,6);
 const taskRows=plan?(p.tasks||[]).filter(t=>(!t.cycleId||t.cycleId===p.cycle?.id)&&(!t.date||t.date==='2026-10-22')):[];
 return {plan,assessment,archive:archive?copy(archive):null,cases:(db.mobileStandardCases||[]).filter(c=>c.confirmedBy&&c.confirmedAt&&c.customerVisible).slice(0,3),tasks:taskRows,domains:domains.map(([categoryId,title,icon])=>({categoryId,title,icon,content:plan?.domainContent?.[title]||plan?.domainContent?.[{'生活干预':'生活方式','运动干预':'身体活动','心理支持':'心理与社会支持','调理支持':'非医疗养生','用药提醒':'已有用药提醒'}[title]]||'',forms:availableForms(p,[categoryId])})),metrics,forms:getMobileRecordForms(p),history:copy((p.archiveHistory||[]).filter(h=>(!h.patientId||h.patientId===p.id)&&(!h.cycleId||h.cycleId===p.cycle?.id))),lessons:LESSONS,reminders:copy(p.reminders||[]),learningField:learningField?{...learningField,options:archiveFieldOptions(learningField)}:null,directionNames,directionText:directionNames.join('、')};
}
// These are explicit fictional confirmation examples, not publication of editable PC drafts.
export function ensureMobileCareExamples(db){
 const p=db.patients?.find(p=>p.id==='mobile-diabetes-preview');if(!p||p.mobileCareExamplesVersion)return db;
 p.staffPublications??=[];
 const date='2026-10-22',author=p.manager||'陈晓敏';
 const domainContent={生活方式:'按已有安排规律进餐，记录主食、蔬菜与睡眠。',身体活动:'按个人已有适宜活动安排执行，记录时长和实际感受。',心理与社会支持:'记录近期情绪与生活影响，有需要时与真人心理咨询师沟通。',非医疗养生:'查看已选非医疗服务，记录实际参与与感受。',已有用药提醒:'沿用现有用药安排，按已有时点提醒，不自行更改。',健康教育:'本周查看健康记录、饮食记录与规律作息内容。',...(p.cycle?.domainContent||{})};
 if(!publication(p,'plan'))p.staffPublications.unshift({kind:'plan',patientId:p.id,content:p.cycle.goal,cycleId:p.cycle.id,version:p.cycle.version,date,author,source:'虚构原型确认样例',planSnapshot:{start:p.cycle.start,end:p.cycle.end,review:p.cycle.review,frequency:p.cycle.frequency,domainContent}});
 if(p.assessment&&!publication(p,'assessment'))p.staffPublications.push({kind:'assessment',patientId:p.id,content:p.assessment.reason,cycleId:p.cycle.id,version:p.cycle.version,date:p.assessment.date,author:p.assessment.author||author,source:'虚构原型确认样例'});
 p.mobileArchiveDeliveries??=[];
 if(!p.mobileArchiveDeliveries.length)p.mobileArchiveDeliveries.push({id:'mobile-archive-delivery-1',patientId:p.id,title:'我的健康档案',date,version:'1.0',confirmedBy:author,confirmedAt:date,rows:rowsFor(p,availableForms(p,['01','02'])),summary:p.initialAssessments?.[0]?.needs||'',source:'虚构原型确认样例'});
 p.tasks??=[];
 const exampleForms=getMobileRecordForms(p);
 for(const [categoryId,name,kind] of [['04','记录今天的饮食与作息','饮食记录'],['05','记录已有活动安排的执行情况','活动']]){const af=exampleForms.find(f=>f.categoryId===categoryId);const id='mobile-care-'+categoryId+'-20261022';if(af&&!p.tasks.some(t=>t.id===id))p.tasks.push({id,name,kind,formId:af.id,date,cycleId:p.cycle.id,time:'按个人已有安排',status:'待完成',source:'虚构原型确认样例'});}
 const candidates=[['t2dm','血糖管理','records-o'],['bp','血压管理','like-o'],['weight','体重管理','balance-o']];db.mobileStandardCases??=[];
 for(const [directionId,title,icon] of candidates){
  const id='mobile-standard-'+directionId;if(db.mobileStandardCases.some(c=>c.id===id))continue;
  const template=getTemplates().find(t=>t.directionId===directionId);if(!template)continue;
  const forms=template.formIds.map(getForm).filter(f=>f&&['04','05','06'].includes(f.categoryId));
  db.mobileStandardCases.push({id,title,icon,directionId,variant:template.variant,customerVisible:true,confirmedBy:author,confirmedAt:date,source:'独立虚构对客案例，非PC草稿发布',sections:forms.slice(0,3).map(f=>({title:f.name.replace(/^表\d+\s*/,''),fields:f.fields.filter(x=>!/^姓名/.test(x.label)).slice(0,3).map(x=>({id:x.id,label:x.label,unit:x.unit||''})),frequency:templateRulesFor({...f,applicableVariants:pcArchiveDirection(directionId)?.variants},template.variant).filter(r=>/频次/.test(r)).join(' ')}))});
 }
 p.mobileCareExamplesVersion=1;return db;
}
