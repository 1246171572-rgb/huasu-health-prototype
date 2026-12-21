import {patientCheckinContentCategory} from './patient-checkin-categories.mjs';

// Read submitted facts only; plan occurrences never create check-in rows.
export function submittedCheckinRows(records=[]){
 const seen=new Set(),result=[];
 for(const row of records){
  if(/待完成|未完成|待执行|未开始|已取消|已过期/.test(row.status||''))continue;
  const submittedAt=row.submittedAt||row.occurredAt||(row.sourceRecordId?row.date:'');
  if(!/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(submittedAt||'')||!Number.isFinite(Date.parse(submittedAt)))continue;
  const id=row.sourceRecordId||row.recordId||row.id;if(!id||seen.has(id))continue;
  seen.add(id);result.push({...row,submittedAt});
 }
 return result.sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));
}

// Presentation categories use explicit metadata or known task IDs, never the content title.
const taskCategories={glucose:'测一测',food:'饮食记录',feeling:'答一答',activity:'活动记录',education:'学习记录',psychological:'近况记录',daily:'生活记录',orientation:'资料确认'};
export function checkinListItem(row={},pointEntries=[]){
 const category=row.behaviorCategory||row.behaviorType||taskCategories[row.taskId]||(row.taskId==='medication'?(row.status==='已查看'?'提醒查看':'用药记录'):'未分类');
 const contentTitle=Array.isArray(row.recordFields)?row.recordFields.find(field=>['内容标题','健康教育主题'].includes(field.label))?.value:'';
 const name=row.contentTitle||row.itemName||contentTitle||row.taskTitle||row.title||row.name||'未命名事项';
 const attachments=[...new Map([...(Array.isArray(row.attachments)?row.attachments:[]),...(row.photo?[{url:row.photo,name:'餐照',type:'image'}]:[])].map(item=>[typeof item==='string'?item:item.id||item.url||item.data||item.src||item.name,item])).values()];
 const references=new Set([row.id,row.sourceRecordId,row.recordId].filter(Boolean));
 if(row.taskId&&row.date)references.add('task-'+row.date.slice(0,10)+'-'+row.taskId);
 const customerId=row.patientId||row.customerId;
 const matching=pointEntries.filter(entry=>{
  if(customerId&&(entry.patientId||entry.customerId)&&(entry.patientId||entry.customerId)!==customerId)return false;
  if(entry.status&&/失败|待|取消/.test(entry.status))return false;
  return [entry.reference,entry.recordId,entry.sourceRecordId,entry.checkinRecordId].some(value=>references.has(value));
 });
 const earned=matching.flatMap(entry=>{const raw=entry.increase??entry.amount??(entry.kind==='获得'?entry.quantity:undefined);if(raw===null||raw===undefined||raw===''||!Number.isFinite(Number(raw))||Number(raw)<0)return [];return [Number(raw)];});
 return {category,contentCategory:patientCheckinContentCategory(row)||row.contentCategory||'答一答',name,attachments,points:earned.length?earned.reduce((sum,value)=>sum+value,0):null};
}


export function submittedContentCheckinRows(records=[],patientId){
 return records.flatMap((row,index)=>{
  if(!/已阅读|已观看|已完成|已提交|已记录/.test(row.status||'')||!(row.submittedAt||row.occurredAt||row.date))return [];
  return [{...row,patientId,sourceRecordId:row.sourceRecordId||row.id,submittedAt:row.submittedAt||row.occurredAt||row.date,occurredAt:row.occurredAt||row.date,contentTitle:row.contentTitle||row.content||row.name,behaviorCategory:row.behaviorCategory||'学习记录',value:row.feedback||row.status,pcSourceKind:'reading',pcSourceIndex:index}];
 });
}
