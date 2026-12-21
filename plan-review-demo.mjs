// Browser prototype only. The patient and PC pages share the same recommendations.
export const DEMO_PLAN_REVIEW_CHANGE='demo-plan-review-change';
export const DEMO_RECOMMENDATION_PACKAGE_ID='mobile-package';
const scope=customerId=>'wenkang:plan-review-demo:'+customerId;
const lockingStatuses=new Set(['reviewing','approved','enabled','adjusting']);
const finishedStatuses=new Set(['rejected','ended']);

export function readDemoPlanReview(customerId,storage=globalThis.localStorage){
 const recommendations=customerId?JSON.parse(storage?.getItem(scope(customerId))||'[]'):[];
 const active=recommendations.find(row=>lockingStatuses.has(row.status))||null;
 const latest=recommendations.find(row=>!finishedStatuses.has(row.status))||null;
 return {recommendations,latest,active,locked:Boolean(active)};
}

function save(customerId,recommendations,storage){
 storage.setItem(scope(customerId),JSON.stringify(recommendations));
 if(typeof window!=='undefined'){
  window.dispatchEvent(new Event(DEMO_PLAN_REVIEW_CHANGE));
  if(document.body?.dataset.app==='pc')window.dispatchEvent(new Event('demo-change'));
 }
}

export function createDemoPlanRecommendation(customerId,{planId,title,packageId,assessmentId,executionItems=[]},storage=globalThis.localStorage){
 if(!customerId||!planId||!title||!packageId)throw Error('暂时无法生成推荐方案');
 const {locked,recommendations}=readDemoPlanReview(customerId,storage);
 if(locked)throw Error('当前方案已锁定，暂时无法生成新推荐');
 if(assessmentId&&recommendations.some(row=>row.assessmentId===assessmentId))throw Error('请先完成一次新的综合评估');
 const record={id:crypto.randomUUID(),customerId,planId,title,packageId,assessmentId,
  executionItems, status:'recommended',createdAt:new Date().toISOString()};
 save(customerId,[record,...recommendations],storage);
 return record;
}

export function registerDemoPlanPayment(customerId,{recommendationId,packageId,orderId},storage=globalThis.localStorage){
 if(!orderId)return null;
 const {recommendations}=readDemoPlanReview(customerId,storage);
 const record=recommendations.find(row=>row.id===recommendationId);
 if(!record||record.packageId!==packageId)return null;
 if(record.paidOrderId===orderId)return record;
 const orders=JSON.parse(storage.getItem('patient-shop-business-v1:'+customerId)||'{}').orders||[];
 const paid=orders.find(order=>order.id===orderId&&order.paidAt&&order.status!=='已取消'&&
  order.recommendationId===recommendationId&&order.packageId===packageId);
 if(!paid||record.status!=='recommended')return null;
 record.status='doctor_pending';
 record.paidOrderId=orderId;
 save(customerId,recommendations,storage);
 return record;
}

const transitions={
 start:['doctor_pending','reviewing'],
 draft:['reviewing','reviewing'],
 publish:['reviewing','approved'],
 reject:['reviewing','rejected'],
 enable:['approved','enabled'],
 adjust:['enabled','adjusting'],
 resume:['adjusting','enabled'],
 end:[['enabled','adjusting'],'ended']
};

export function applyDemoPlanReview(customerId,id,action,details={},storage=globalThis.localStorage){
 const {recommendations,active}=readDemoPlanReview(customerId,storage);
 const record=recommendations.find(row=>row.id===id);
 const transition=transitions[action];
 if(!record||!transition||!(Array.isArray(transition[0])?transition[0]:[transition[0]]).includes(record.status)||active&&active.id!==id)
  throw Error('当前方案状态已变化，请重新查看');
 record.status=transition[1];
 if(action==='draft')record.reviewDraft={title:details.approvedTitle||record.title,executionItems:details.executionItems||record.executionItems||[]};
 if(action==='publish'){
  record.approvedTitle=String(details.approvedTitle||record.reviewDraft?.title||'').trim()||record.title;
  record.approvedExecutionItems=details.executionItems||record.reviewDraft?.executionItems||record.executionItems||[];
 }
 if(action==='resume'){record.approvedExecutionItems=details.executionItems||record.approvedExecutionItems||record.executionItems||[];record.adjustments??=[];record.adjustments.push({at:new Date().toISOString(),before:record.executionItems,after:record.approvedExecutionItems});record.planEnd=details.planEnd||record.planEnd;}
 if(action==='end')record.exit={method:details.endMethod,outcome:details.healthOutcome,evaluation:details.outcomeEvaluation,note:details.exitNote,date:new Date().toISOString().slice(0,10)};
 if(action==='enable')record.enabledAt=new Date().toISOString();
 save(customerId,recommendations,storage);
 return record;
}
