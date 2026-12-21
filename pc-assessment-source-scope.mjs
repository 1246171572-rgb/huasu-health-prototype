// Read-only filters for source pages opened from an evaluation.
export function assessmentSourceScope(params){
 const cycleId=params.get('assessmentCycle');
 return cycleId?{cycleId,planId:params.get('assessmentPlan')||'',version:params.get('assessmentVersion')||''}:null;
}

export function inAssessmentSourceScope(record,scope,{plan=false}={}){
 if(!scope)return true;
 if(!record||String(record.cycleId||'')!==scope.cycleId)return false;
 const id=String(record.planId||''),version=String(record.planVersion??(plan?record.version:'')??'');
 if(scope.planId&&id!==scope.planId)return false;
 // Some original contact and check-in records have only a cycle reference.
 return !scope.version||(!version&&!plan&&!scope.planId)||version===scope.version;
}
