import {checkinListItem} from './pc-client-checkin-model.mjs';

export const pointNumber=value=>value===null||value===undefined||value===''||!Number.isFinite(Number(value))?null:Number(value);
const own=(row,customerId)=>{const owner=row.customerId??row.patientId??row.patient_id;return !owner||String(owner)===String(customerId);};
const ids=row=>[row.id,row.sourceRecordId,row.recordId].filter(Boolean);
const sortDate=date=>Date.parse(date)||0;
export function projectPointLedger(customerId,entries,{checkins=[],events=[],rules=[]}={}){
 return entries.filter(row=>own(row,customerId)).map((row,index)=>{
  const refs=[row.reference,row.checkinRecordId,row.sourceRecordId,row.recordId].filter(Boolean).map(String);
  const sourceType=row.source_type??row.sourceType;
  const sourceId=row.source_id??row.sourceId;
  const matchesSource=(kind,id)=>id!==undefined&&(refs.includes(String(id))||sourceType===kind&&sourceId&&String(sourceId)===String(id));
  const matches=[...checkins.filter(item=>own(item,customerId)&&(ids(item).some(id=>matchesSource('checkin',id))||row.id&&item.entryId===row.id)).map(item=>({kind:'checkin',row:item})),...events.filter(item=>own(item.row,customerId)&&(!row.sourceKind||row.sourceKind===item.kind)&&(matchesSource(item.kind,item.row.id)||row.id&&item.row.entryId===row.id))];
  const source=matches.length===1?matches[0]:null;
  const rule=row.ruleSnapshot&&typeof row.ruleSnapshot==='object'?row.ruleSnapshot:null;
  const ruleName=row.ruleName||rule?.name||rules.find(rule=>row.ruleId&&rule.id===row.ruleId)?.name||'';
  const operation=String(row.operation_type??row.operationType??'');
  const flow=({'1':'获得','2':'消耗'})[operation]||(row.kind==='获得'||row.kind==='消耗'?row.kind:'待核对');
  const info=source?.kind==='checkin'?checkinListItem(source.row):null;
  const sourceName=row.activity||row.sourceName||info?.name||(source?.kind==='redemption'?source.row.product:source?.row.contentName||source?.row.name||source?.row.content||source?.row.prize)||'';
  const eventBehavior={'视频观看':'看一看','图文阅读':'读一读','问卷作答':'答一答','游戏互动':'玩一玩'}[source?.row.kind||source?.row.type];
  const behavior=row.behaviorCategory||rule?.behaviorCategory||info?.category||source?.row.behaviorCategory||eventBehavior||(source?.kind==='signins'?'每日签到':'未标注');
  return {
   id:String(row.id||'legacy-point-'+index),customerId,raw:row,date:String(row.created_at??row.createdAt??row.date??''),flow,
   pointType:row.pointType||rule?.pointType||'积分',behavior,sourceName:sourceName||(flow==='消耗'?'消耗去处待核对':'获得来源待核对'),resolvedSourceName:sourceName,
   quantity:pointNumber(row.qty??row.quantity),previousBalance:pointNumber(row.old_qty??row.oldQty??row.previousBalance),balance:pointNumber(row.new_qty??row.newQty??row.balance),
   source,ruleName,ruleVersion:row.ruleVersion||rule?.version||'',attributes:row.attributes||rule?.attributes||'',expiresAt:row.expire_at??row.expireAt??row.expiresAt??'',status:row.status||'未记录',
  };
 }).sort((a,b)=>sortDate(b.date)-sortDate(a.date)||b.date.replace('T',' ').localeCompare(a.date.replace('T',' ')));
}
