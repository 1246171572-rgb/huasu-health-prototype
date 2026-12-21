import {confirmedAssessmentReport,confirmedAssessmentScore,HEALTH_SCORE_BANDS,indicatorsForPatient} from './patient-preview-indicators.mjs';
import {readCompletion} from './service-completion-data.mjs';
import {readExperience} from './service-experience-data.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {isPatientAssessmentVisible} from './mobile-assessment-report.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';

const initialReports=patient=>readClientAssessmentReports(patient,{readReview:false,includeSelf:true})
 .find(group=>group.kind==='initial')?.reports;

export function useMineData(){
 const {inject,computed,unref,ref}=window.Vue,ctx=inject('previewContext'),revision=ref(0);
 const patient=computed(()=>{const p=unref(ctx.patient)||{};return {...p,sex:p.sex||p.gender||''};}),loggedIn=computed(()=>!!unref(ctx.loggedIn));
 const ownSample=computed(()=>patient.value.id===MOBILE_SHOWCASE_ID);
 const autoReport=computed(()=>{
  if(!ownSample.value||!loggedIn.value)return null;
  const report=initialReports(patient.value)?.find(item=>item.assessmentType==='self'&&isPatientAssessmentVisible(item));
  return report?{...report,title:'综合评估报告'}:null;
 });
 const score=computed(()=>autoReport.value?{
  value:autoReport.value.score,total:100,band:'good',generatedAt:autoReport.value.date||'',status:'generated',
 }:confirmedAssessmentScore(patient.value));
 const band=computed(()=>HEALTH_SCORE_BANDS.find(item=>item.id===score.value?.band));
 const indicators=computed(()=>indicatorsForPatient(patient.value));
 const family=computed(()=>{revision.value;return ownSample.value?readCompletion().families.find(f=>f.caseId==='nv1-glucose'):null;});
 const unread=computed(()=>{revision.value;return readExperience().messages.filter(m=>!m.read&&(m.patientId?m.patientId===patient.value.id:ownSample.value)).length;});
 const scoreReport=computed(()=>autoReport.value||confirmedAssessmentReport(patient.value)||
  initialReports(patient.value)?.find(isPatientAssessmentVisible));
 return {ctx,patient,loggedIn,ownSample,score,band,indicators,family,unread,scoreReport,refresh:()=>revision.value++};
}
