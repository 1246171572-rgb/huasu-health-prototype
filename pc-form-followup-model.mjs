import {getForm,templateForms} from './archive-indicator-config-model.mjs';
import {CLIENT_PLAN_UI_KEY} from './pc-client-plan-mocks.mjs';
import {buildFormFollowupItems} from './pc-form-followup-schema.mjs';

export const FORM_FOLLOWUP_KEY='huasuo-pc-form-followup-20261110';
const copy=value=>JSON.parse(JSON.stringify(value));
const text=value=>String(value??'').trim();
const unique=values=>[...new Set(values)];
const dayMs=86400000;
const dateValue=value=>{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return null;
 const date=new Date(value+'T12:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value?date:null;
};
const dayDate=(start,offset)=>new Date(dateValue(start).getTime()+offset*dayMs).toISOString().slice(0,10);
const nowDate=value=>{const date=value===undefined?new Date():new Date(value);if(!Number.isFinite(date.getTime()))throw Error('当前时间无效');return date;};
function readState(storage){
 try{const value=JSON.parse(storage?.getItem(FORM_FOLLOWUP_KEY)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}
}
function intervalFrom(form){
 const source=text(form.frequency);
 const units={天:1,日:1,周:7,星期:7,月:30};
 const match=source.match(/每\s*(\d+)\s*(天|日|周|星期|月)/);
 if(match)return Math.min(3660,Math.max(1,Number(match[1])*units[match[2]]));
 if(/每日|每天/.test(source))return 1;
 if(/每周|每星期/.test(source))return 7;
 if(/每月/.test(source))return 30;
 return 7;
}
const mergeItems=(base,saved)=>{
 const changes=new Map((Array.isArray(saved)?saved:[]).map(item=>[item.id,item]));
 return base.map(item=>{const value=changes.get(item.id);return {...item,question:text(value?.question)||item.question,standard:text(value?.standard)||item.standard};});
};
function defaultFor(form){
 const items=buildFormFollowupItems(form),intervalDays=intervalFrom(form);
 return {formId:form.id,formName:form.name,intervalDays,firstDay:intervalDays,enabled:true,version:1,
  content:form.name+'：'+items.map(item=>item.question).join('；'),
  standard:unique(items.map(item=>item.standard)).join('；'),
  fieldRefs:(form.fields||[]).map(field=>field.id),items};
}
function normalizeItems(items){
 if(!Array.isArray(items))throw Error('随访项目格式无效');
 const values=items.map(item=>{
  if(!text(item.id)||!text(item.label)||!text(item.question)||!text(item.standard))throw Error('请填写各项目的随访内容和随访标准');
  return {...copy(item),id:text(item.id),label:text(item.label),sourceFieldId:text(item.sourceFieldId),question:text(item.question),standard:text(item.standard),fieldRefs:unique((item.fieldRefs||[]).filter(value=>typeof value==='string'&&value))};
 });
 if(new Set(values.map(item=>item.id)).size!==values.length)throw Error('随访项目不能重复');
 return values;
}
function normalizeRow(value){
 const intervalDays=Number(value.intervalDays),firstDay=Number(value.firstDay??value.intervalDays);
 if(!text(value.formId))throw Error('随访表单关联缺失');
 if(!Number.isInteger(intervalDays)||intervalDays<1||intervalDays>3660)throw Error('随访间隔须为1至3660天');
 if(!Number.isInteger(firstDay)||firstDay<1||firstDay>3660)throw Error('首次随访天数须为1至3660天');
 if(!text(value.content)||!text(value.standard))throw Error('请填写随访内容和随访标准');
 return {...copy(value),formId:text(value.formId),formName:text(value.formName),intervalDays,firstDay,
  content:text(value.content),standard:text(value.standard),enabled:value.enabled!==false,
  fieldRefs:unique((value.fieldRefs||[]).filter(item=>typeof item==='string'&&item)),
  ...(value.items===undefined?{}:{items:normalizeItems(value.items)})};
}
export function readFormFollowup(formId,storage=globalThis.localStorage){
 const form=getForm(formId);if(!form)return null;
 const value=readState(storage)[formId],base=defaultFor(form);
 try{return normalizeRow({...base,...value,items:mergeItems(base.items,value?.items),formId:form.id,formName:form.name});}catch{return base;}
}
export function saveFormFollowup(formId,value,storage=globalThis.localStorage){
 const current=readFormFollowup(formId,storage);if(!current)throw Error('未找到对应表单');
 const firstDay=value.firstDay??(current.firstDay===current.intervalDays?value.intervalDays??current.intervalDays:current.firstDay);
 let items=current.items;
 if(value.items!==undefined){
  const edited=normalizeItems(value.items),byId=new Map(edited.map(item=>[item.id,item]));
  if(edited.length!==current.items.length||current.items.some(item=>!byId.has(item.id)))throw Error('随访项目已变化，请重新打开表单');
  items=current.items.map(item=>({...item,question:byId.get(item.id).question,standard:byId.get(item.id).standard}));
 }
 const next=normalizeRow({...current,...value,items,firstDay,formId,formName:current.formName,version:Number(current.version||1)+1});
 const saved=readState(storage);saved[formId]=next;
 try{if(typeof storage?.setItem!=='function')throw Error();storage.setItem(FORM_FOLLOWUP_KEY,JSON.stringify(saved));}
 catch{throw Error('随访配置未保存，请保留输入并重试');}
 return copy(next);
}
export function normalizeClientFormFollowupPlan(value){
 if(!value||!text(value.customerId)||!text(value.planId)||!text(value.cycleId)||!text(value.version))throw Error('客户方案关联不完整');
 if(!dateValue(value.start))throw Error('请设置有效的方案开始日期');
 if(!dateValue(value.end)||value.end<value.start)throw Error('请设置有效的方案结束日期');
 const duration=Math.round((dateValue(value.end)-dateValue(value.start))/dayMs)+1;
 if(duration>3660)throw Error('方案周期不能超过3660天');
 const rows=(value.rows||[]).map(normalizeRow);
 if(new Set(rows.map(row=>row.formId)).size!==rows.length)throw Error('同一方案的随访表单不能重复');
 if(value.activatedAt&&!Number.isFinite(new Date(value.activatedAt).getTime()))throw Error('方案启动时间无效');
 return {...copy(value),customerId:text(value.customerId),planId:text(value.planId),cycleId:text(value.cycleId),version:text(value.version),
  start:value.start,end:value.end,duration,rows,activatedAt:text(value.activatedAt),owner:text(value.owner)};
}
export function createClientFormFollowupPlan(patient,record,options={}){
 const draft=record?.draft||{},forms=templateForms(draft);
 const rows=forms.map(form=>{
  const base=readFormFollowup(form.id,options.storage);
  const references=form.fields.map(field=>field.id);
  const saved=readState(options.storage??globalThis.localStorage)[form.id];
  const items=mergeItems(buildFormFollowupItems(form),saved?.items);
  return {...base,formId:form.id,formName:form.name,fieldRefs:references,items,
   content:saved?.content?base.content:form.name+'：'+items.map(item=>item.question).join('；')};
 });
 const value={customerId:patient?.id||'',planId:draft.id||'',cycleId:patient?.cycle?.id||'',version:options.version??draft.version??'V1.0',
  start:options.start??patient?.cycle?.start??'',end:options.end??patient?.cycle?.end??'',rows,
  activatedAt:options.activatedAt||'',owner:options.owner??patient?.manager??''};
 return options.allowIncomplete?copy(value):normalizeClientFormFollowupPlan(value);
}
export function readClientFormFollowupPlan(patient,storage=globalThis.localStorage){
 let record;try{record=JSON.parse(storage?.getItem(CLIENT_PLAN_UI_KEY)||'{}')[patient?.id];}catch{return null;}
 if(record?.status!=='已审核'||!record.followupPlan?.activatedAt)return null;
 try{
  const plan=normalizeClientFormFollowupPlan(record.followupPlan);
  if(plan.customerId!==String(patient?.id)||plan.planId!==record.draft?.id||plan.cycleId!==patient?.cycle?.id)return null;
  if(record.draft?.version&&plan.version!==String(record.draft.version))return null;
  const allowed=new Set(record.draft?.formIds||[]);
  if(plan.rows.some(row=>!allowed.has(row.formId)))return null;
  return plan;
 }catch{return null;}
}
const actualTime=row=>row.actualStart||row.occurredAt||row.date&&(row.date.length>10?row.date:row.date+'T'+(row.time||'00:00'))||'';
export function buildFormFollowupNodes(value,{now,terminated=false,terminatedAt='',contacts=[],includeDraft=false}={}){
 const plan=normalizeClientFormFollowupPlan(value),current=nowDate(now);
 if(!plan.activatedAt&&!includeDraft)return [];
 const stop=terminatedAt?new Date(terminatedAt).getTime():terminated?current.getTime():Infinity;
 if(Number.isNaN(stop))throw Error('方案终止时间无效');
 const actual=contacts.filter(row=>String(row.patientId||row.customerId)===plan.customerId&&row.planId===plan.planId&&row.cycleId===plan.cycleId&&String(row.planVersion||row.version||'')===plan.version&&Number.isFinite(new Date(actualTime(row)).getTime())&&new Date(actualTime(row))<=current);
 const result=[];
 for(const row of plan.rows.filter(item=>item.enabled))for(let day=row.firstDay;day<=plan.duration;day+=row.intervalDays){
  const date=dayDate(plan.start,day-1),time=row.time||'15:00',dueAt=date+'T'+time;
  if(new Date(dueAt).getTime()>stop)continue;
  const id='form-followup:'+JSON.stringify([plan.customerId,plan.planId,plan.cycleId,plan.version,row.formId,date]);
  const records=actual.filter(record=>record.nodeId===id);
  const completed=records.some(record=>record.result==='已联系'||!record.result&&['已完成','已确认'].includes(record.status));
  const today=[current.getFullYear(),String(current.getMonth()+1).padStart(2,'0'),String(current.getDate()).padStart(2,'0')].join('-');
  const status=completed?'已随访':new Date(dueAt)<current?'逾期未随访':date>today?'未来待随访':'今日待随访';
  result.push({...copy(row),id,nodeId:id,kind:'plan',patientId:plan.customerId,customerId:plan.customerId,planId:plan.planId,cycleId:plan.cycleId,
   planVersion:plan.version,version:plan.version,standardVersion:row.version,title:row.formName+'随访',name:row.formName+'随访',
   day,date,time,dueAt,issues:row.content,requiredRecord:row.standard,owner:plan.owner,records:copy(records),status});
 }
 return result.sort((a,b)=>a.dueAt.localeCompare(b.dueAt)||a.formId.localeCompare(b.formId)).map((node,index)=>({...node,index:index+1}));
}
