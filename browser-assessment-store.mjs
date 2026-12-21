import {load,save} from './store.mjs';
import {createPaperAssessment} from './patient-paper-report-data.mjs';
import {readDemoPlanReview} from './plan-review-demo.mjs';

// Analysis uses the submitted snapshot, independently of unfinished form edits.
export function clientAnalysisContext(patient){
 const baseline=patient.browserIntake?.baseline?.submitted;
 const self=patient.clientSelfAssessment;
 const reports=(patient.initialAssessments||[]).filter(row=>!row.patientId||row.patientId===patient.id);
 const report=self?.patientId===patient.id&&self.assessmentType==='self'?self:reports.sort((a,b)=>String(b.submittedAt||b.date||'').localeCompare(String(a.submittedAt||a.date||'')))[0];
 return {
  customer_ref:patient.id,
  baseline:baseline?{record_ref:baseline.receipt.record_ref,version:baseline.version,date:baseline.savedAt,
   fields:baseline.definition.fields.flatMap(field=>{
    const answer=baseline.answers.find(row=>row.field_id===field.id);
    return answer&&answer.value!==''&&answer.value!=null?[
     {field_id:field.id,label:field.label,value:answer.value,unit:field.unit||'',supplements:answer.supplements||[]}]:[];
   })}:null,
  reports:(patient.browserReports||[]).filter(row=>row.customerId===patient.id).map(row=>({record_ref:row.id,title:row.title,date:row.date,status:row.status,
   content:row.extractedText||null,evidence:row.extraction?.evidence||[],partial:row.extraction?.partial===true,extraction_status:row.extraction?.status||'unavailable'})),
  assessment:report?{report_ref:report.id,assessment_type:report.assessmentType==='self'?'self':'management',version:report.version,status:report.status,content:report.content,score:report.healthScore||null,
   sources:report.analysisSources||[],generated_by_specialist:report.generatedBy==='health-plan'}:null,
 };
}

export function saveClientAnalysis(patientId,draft,conversationId){
 if(readDemoPlanReview(patientId).locked)throw Error('本期方案已锁定，暂时无法重新评估。');
 const db=load(),patient=db.patients.find(row=>row.id===patientId);
 const baseline=patient?.browserIntake?.baseline?.submitted;
 if(!baseline||draft?.status!=='completed'||!draft.observations?.length)throw Error('本次综合分析尚未完成。');
 if(typeof draft.score?.value!=='number'||!Number.isFinite(draft.score.value)||draft.score.value<0||draft.score.value>100)throw Error('本次综合评分尚未生成。');
 const current=patient.clientSelfAssessment;
 const now=new Date().toISOString();
 const report={id:'analysis-'+crypto.randomUUID(),patientId,version:(current?.version||0)+1,
  baselineReceipt:baseline.receipt.record_ref,baselineSnapshot:baseline,date:now.slice(0,10),submittedAt:now,generatedAt:now,
  direction:patient.focus,assessmentType:'self',status:'已生成',source:'基线资料综合分析',generatedBy:'health-plan',
  deliveryStatus:'已推送',deliveryChannel:'患者端',deliveryTime:now,
  content:draft.observations.join('\n\n'),analysisSources:draft.sources||[],conversationId,
  healthScore:{value:draft.score.value,source:draft.score.basis,sourceRefs:draft.score.source_refs||[]},
  analysisReceipt:{record_ref:crypto.randomUUID(),customerId:patientId,status:'saved'}};
 report.paperReport=createPaperAssessment(patient,report);
 if(current){
  const previous={...current,paperReport:createPaperAssessment(patient,current)};
  patient.clientSelfAssessmentHistory=[previous,...(patient.clientSelfAssessmentHistory||[]).filter(row=>row.id!==previous.id)];
 }
 patient.clientSelfAssessment=report;
 save(db);
 return {...report.analysisReceipt,report_ref:report.id};
}
