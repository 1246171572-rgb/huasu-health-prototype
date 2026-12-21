import {healthFieldHtmlAttributes} from './health-field-contract.mjs';
import {e} from './ui.mjs?v=20261028c';
import {readCompletion} from './service-completion-data.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';
import {clientArchiveForms,getClientArchiveValue} from './pc-indicator-fields.mjs';

const array=value=>Array.isArray(value)?value:[];
const present=value=>value!==undefined&&value!==null&&value!=='';
const labels={salt:['食盐摄入量','g/天'],saltIntake:['食盐摄入量','g/天'],oil:['烹调油摄入量','g/天'],cookingOil:['烹调油摄入量','g/天'],vegetables:['蔬菜摄入量','g/天'],fruit:['水果摄入量','g/天'],water:['饮水量','mL/天'],activityMinutes:['一般活动时长','分钟'],sleepHours:['夜间睡眠时长','小时'],mood:['本人情绪',''],energy:['本人精力',''],emotionDays:['情绪困扰','天/周'],fatigueDays:['疲乏','天/周'],completion:['实际完成情况','']};
function definitions(p){
 const all=new Map();
 for(const form of clientArchiveForms(p))for(const field of form.fields){
  for(const key of [field.id,field.indicatorId,field.fieldRefId,...array(field.sourceFieldIds)].filter(Boolean))if(!all.has(key))all.set(key,field);
 }
 return all;
}
function sampleExecutionRows(p){
 if(!['mobile-diabetes-preview','p1','p2','p3','p4'].includes(p.id))return [];
 const all=[...new Map([...definitions(p).values()].map(field=>[field.id,field])).values()];
 const groups=[['activity','日常活动记录',['主动锻炼习惯','一般活动周总时长','一般活动项目','活动费力感受','本人不适']],['medication','已有用药执行记录',['已有药物名称','已有药物规格','已有用药每日次数','用药实际执行状态','用药执行困难原因','本人不适']],['education','健康教育记录',['健康教育主题','健康教育形式','健康知识或技能掌握情况']],['psychological','心理与社会支持记录',['主要心理困扰','本人心理感受','家人朋友支持频次']]];
 const samples={'主动锻炼习惯':'按已有适宜安排活动','一般活动周总时长':120,'一般活动项目':'散步','活动费力感受':'轻松','本人不适':'无','已有药物名称':'本人已有药物记录','已有药物规格':'见本人已有用药资料','已有用药每日次数':1,'用药实际执行状态':'已按已有安排记录','用药执行困难原因':'外出时需要提醒','健康教育主题':'三餐记录方法','健康教育形式':'图文','健康知识或技能掌握情况':'已了解记录方法','主要心理困扰':'偶尔担心忘记记录','本人心理感受':'一般','家人朋友支持频次':3};
 return groups.flatMap(([kind,name,wanted],i)=>{
  const recordFields=wanted.flatMap(label=>{const field=all.find(item=>item.label===label);if(!field)return [];const existing=getClientArchiveValue(p,field);const value=present(existing)?existing:array(field.options).find(option=>String(option)===String(samples[label]))??samples[label]??array(field.options)[0]??'已记录';return [{fieldId:field.id,indicatorId:field.indicatorId,label:field.label,unit:field.unit||'',value}];});
  return recordFields.length?[{id:'display-execution:'+p.id+':'+kind,patientId:p.id,cycleId:p.cycle?.id||'',taskId:kind,name,date:'2026-11-07',occurredAt:'2026-11-07T09:'+String(i*5).padStart(2,'0'),submittedAt:'2026-11-07T09:'+String(i*5+2).padStart(2,'0'),status:'已完成',recordFields,attachments:[],displayMock:true}]:[];
 });
}
export function originalExecutionRows(p){
 const records=array(p.coreRecords).filter(record=>record.kind==='daily').map(record=>({...record,id:'original:'+p.id+':'+record.id,sourceRecordId:record.id,patientId:p.id,name:'日常生活记录',date:record.date||'',occurredAt:record.date||'',submittedAt:record.createdAt||'',recordFields:record.values||{},attachments:record.attachments||[],status:record.status||''}));
 const caseIds=new Set(NV1_CASES.filter(item=>item.patientId===p.id).map(item=>item.id));
 for(const meal of array(readCompletion().meals).filter(item=>caseIds.has(item.caseId)))records.push({...meal,id:'meal:'+p.id+':'+meal.id,sourceRecordId:meal.id,patientId:p.id,name:meal.name||'餐照记录',date:meal.date||'',occurredAt:meal.date||'',submittedAt:meal.date||'',recordFields:[{label:'本人描述',value:meal.text},{label:'健管师点评',value:meal.comment},{label:'点评人',value:meal.owner},{label:'点评时间',value:meal.updatedAt}],attachments:meal.photo?[{url:meal.photo,name:'餐照',type:'image'}]:[]});
 return [...records,...sampleExecutionRows(p)];
}
function fieldRows(source,p){
 const known=definitions(p);
 const project=(key,item)=>{
  const wrapped=item&&typeof item==='object'&&!Array.isArray(item),field=known.get(key)||known.get(item?.fieldId)||known.get(item?.fieldRefId)||known.get(item?.indicatorId),alias=labels[key];
  const label=field?.label||item?.label||item?.name||alias?.[0]||(/[\u3400-\u9fff]/.test(key)?key:'');
  if(!label)return null;
  return {label,value:wrapped&&Object.hasOwn(item,'value')?item.value:item,unit:wrapped&&Object.hasOwn(item,'unit')?item.unit:field?.unit||alias?.[1]||'',definition:field,fieldRefId:field?.id,indicatorId:field?.indicatorId,formId:field?.formId,sourceKey:key,fieldKey:item?.fieldKey};
 };
 return (Array.isArray(source)?source.map(item=>project(item.fieldId||item.fieldRefId||item.indicatorId||item.label||item.name||'',item)):Object.entries(source||{}).map(([key,value])=>project(key,value))).filter(Boolean);
}
export function executionRecordFormFields(p,row){return fieldRows(row.recordFields||row.rows||row.values||{},p);}
export function applyExecutionRecordFormValues(p,row,formData){
 const fields=executionRecordFormFields(p,row),source=row.recordFields||row.rows||row.values||{};
 for(const [i,field] of fields.entries()){
  if(!formData.has('execution_value_'+i))continue;
  const value=field.definition?.type==='multiselect'?formData.getAll('execution_value_'+i).filter(Boolean):formData.get('execution_value_'+i);
  if(Array.isArray(source)){const original=source.find(item=>[item.fieldId,item.fieldRefId,item.indicatorId,item.label,item.name].includes(field.sourceKey));if(original)original.value=value;}
  else{const original=source[field.sourceKey];if(original&&typeof original==='object'&&!Array.isArray(original))original.value=value;else source[field.sourceKey]=value;}
 }
 return row;
}
export function executionRecordContent(p,row={}){
 const source=fieldRows(row.recordFields||row.rows||row.values||{},p);
 const fields=source.filter(item=>present(item.value)&&!/^(健管师点评|点评人|点评时间)$/.test(item.label)).map(item=>item.label+(item.unit?'（'+item.unit+'）':'')+'：'+(Array.isArray(item.value)?item.value.join('、'):String(item.value)));
 const content=fields.length?fields.join('；'):[row.actualValue,row.value,row.text,row.content,row.feedback,row.result].find(value=>typeof value==='string'&&value.trim());
 return content||row.status||'—';
}
export function executionRecordSummary(p,row={}){
 const content=executionRecordContent(p,row),name=row.title||row.name||'健康打卡';
 return content==='—'?name+(row.attachments?.length?'（已提交附件）':''):name+'：'+content;
}
export function executionRecordDetails(p,row={}){
 let fields=fieldRows(row.recordFields||row.rows||row.values||{},p);
 if(!fields.length&&row.sourceRecordId){const original=array(p?.coreRecords).find(item=>item.id===row.sourceRecordId);fields=fieldRows(original?.values,p);}
 if(!fields.length&&row.actualValue&&typeof row.actualValue==='object')fields=fieldRows(row.actualValue,p);
 const food=/饮食|三餐|午餐|早餐|晚餐/.test(row.name||row.title||'')||fields.some(item=>['蔬菜摄入量','水果摄入量'].includes(item.label));
 if(food){const wanted=['食盐摄入量','烹调油摄入量','蔬菜摄入量','水果摄入量'];fields=[...wanted.map(label=>fields.find(item=>item.label===label)||{label,value:'',unit:label.includes('盐')||label.includes('油')?'g/天':'g/天'}),...fields.filter(item=>!wanted.includes(item.label))];}
 const attachments=[...new Map([...array(row.attachments),...(row.photo?[{url:row.photo,name:'餐照',type:'image'}]:[])].map(item=>[typeof item==='string'?item:item.data||item.url||item.src||item.name,item])).values()];
 const content=fields.length?'<div class="grid2">'+fields.map(item=>'<div class="field" '+(item.definition?healthFieldHtmlAttributes({...item.definition,fieldRefId:item.fieldRefId,definitionUnit:item.definition.unit,unit:item.unit},'actual','execution.recordFields[fieldRefId].value'):'data-field-key="'+e(item.fieldKey||'legacy.execution.'+item.sourceKey)+'" data-field-type="'+e(typeof item.value==='number'?'number':'text')+'" data-field-unit="'+e(item.unit)+'" data-field-value-source="execution.recordFields['+e(item.sourceKey)+']"')+'><span>'+e(item.label)+(item.unit?'（'+e(item.unit)+'）':'')+'</span><div class="pca-value">'+e(present(item.value)?Array.isArray(item.value)?item.value.join('、'):typeof item.value==='object'?Object.values(item.value).join('；'):item.value:'未记录')+'</div></div>').join('')+'</div>':'<div class="pca-value">暂无分项填写记录</div>';
 const files=attachments.length?attachments.map(item=>{const url=typeof item==='string'?item:item.data||item.url||item.src||'';if(!/^(?:assets\/|https?:\/\/|data:image\/|blob:|\/)/.test(url))return '<p>'+e(item.name||'附件')+' · 原件暂不可用</p>';return /image|\.(?:png|jpg|jpeg|webp|gif)(?:\?|$)/i.test((item.type||'')+' '+url)?'<a href="'+e(url)+'" target="_blank" rel="noopener"><img src="'+e(url)+'" alt="'+e(item.name||'原记录照片')+'" style="display:block;max-width:100%;max-height:320px;object-fit:contain"></a>':'<a class="text-button" href="'+e(url)+'" target="_blank" rel="noopener">'+e(item.name||'查看附件')+'</a>';}).join(''):'<div class="pca-value">未附照片或附件</div>';
 return '<fieldset class="card mb"><legend>原记录分项</legend>'+content+'</fieldset><fieldset class="card mb"><legend>照片与附件</legend>'+files+'</fieldset>';
}
