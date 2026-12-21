// Only a caller that can see a local demo patient can supply that demo record.
export function queryProfileState({storage,storeKey,patientKey,operationEvent,readDemoPatient}={}){
  try{
    const selected=storage.getItem(patientKey)||'';
    const raw=storage.getItem(storeKey);
    if(raw===null&&!selected&&!operationEvent)return {status:'not_found',source:'browser_prototype',profile:null,receipt:null};
    const db=raw?JSON.parse(raw):null;
    if(raw!==null&&(db?.version!==1||!Array.isArray(db.patients)))throw Error('STORE_UNAVAILABLE');
    const demo=selected&&readDemoPatient?.(selected);
    if(!db&&!demo)throw Error('STORE_UNAVAILABLE');
    const record=selected?(db?.patients.find(row=>row.id===selected)||demo):null;
    if(selected&&!record)return {status:'unavailable',code:'IDENTITY_UNRESOLVED'};
    const receipt=record?.browserIntake?.profileReceipt;
    const baseline=record?.browserIntake?.baseline;
    const baselineReceipt=baseline?.lastReceipt;
    const baselineResult=operationEvent?.form_id==='disease_baseline';
    const savedBaseline=baselineResult&&operationEvent?.type==='baseline_saved';
    const confirmedBaseline=savedBaseline&&baselineReceipt?.record_ref===operationEvent.receipt_ref&&baselineReceipt?.customerId===selected&&['draft','submitted'].includes(baselineReceipt?.status);
    const report=operationEvent?.type==='report_saved'&&record?.browserReports?.find(row=>row.id===operationEvent.receipt_ref&&row.customerId===selected);
    const self=record?.clientSelfAssessment;
    const analysisEvent=operationEvent?.type==='analysis_saved'&&operationEvent.receipt_ref;
    const matchesAnalysis=row=>row?.analysisReceipt?.record_ref===analysisEvent&&row.analysisReceipt.customerId===selected;
    const selfAnalysis=analysisEvent&&self?.assessmentType==='self'&&self.patientId===selected&&matchesAnalysis(self);
    const analysis=analysisEvent&&(selfAnalysis?self:record?.initialAssessments?.find(matchesAnalysis));
    const event=operationEvent?.type==='profile_saved'
      ? {type:'profile_saved',status:receipt?.record_ref===operationEvent.receipt_ref&&receipt?.customerId===selected?'confirmed':'unconfirmed'}
      : savedBaseline?{type:'baseline_saved',form_id:'disease_baseline',status:confirmedBaseline?'confirmed':'unconfirmed',...(confirmedBaseline?{outcome:baselineReceipt.status}:{})}
      : operationEvent?.type==='report_saved'?{type:'report_saved',status:report?'confirmed':'unconfirmed',...(report?{outcome:'saved',report:{record_ref:report.id,title:report.title,date:report.date}}:{})}
      : operationEvent?.type==='analysis_saved'?{type:'analysis_saved',status:analysis?'confirmed':'unconfirmed',...(analysis?{report_ref:analysis.id,outcome:'saved',...(selfAnalysis?{assessment_type:'self'}:{})}:{})}
      : operationEvent?.type==='form_exited'?{type:'form_exited',status:'exited',...(baselineResult?{form_id:'disease_baseline'}:{})}:null;
    return {status:record?'found':'not_found',source:'browser_prototype',
      profile:record?{customer_ref:record.id,name:record.name,archived:true}:null,
      receipt:receipt?{record_ref:receipt.record_ref,status:receipt.status}:null,
      ...(record?{baseline:{has_draft:!!baseline?.draft,has_submission:!!baseline?.submitted,
        receipt:baselineReceipt?.customerId===selected&&['draft','submitted'].includes(baselineReceipt.status)?{record_ref:baselineReceipt.record_ref,status:baselineReceipt.status}:null}}:{}),
      ...(event?{operation_event:event}:{})};
  }catch{return {status:'unavailable',code:'QUERY_FAILED'};}
}
