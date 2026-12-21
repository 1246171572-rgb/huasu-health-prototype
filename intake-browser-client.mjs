import {load,save,STORE_KEY} from './store.mjs';
import {createBrowserIntakeStore,INTAKE_PATIENT_KEY} from './intake-browser-store.mjs';
import {queryProfileState} from './profile-state-query.mjs';
import {consumeEventStream} from './intake-event-stream.mjs';
import {patientChatConnection} from './patient-chat-connection.mjs';
import {readClientAssessmentReports} from './pc-assessment-management.mjs';
import {clientAnalysisContext} from './browser-assessment-store.mjs';
import {isPatientAssessmentVisible} from './mobile-assessment-report.mjs';
import {clientCommerceData} from './adapters/wenkang-commerce-data.mjs';
import {clientDeviceData} from './adapters/wenkang-device-data.mjs';
import {clientTaskData} from './adapters/wenkang-task-data.mjs';
import {clientFollowupData} from './adapters/wenkang-followup-data.mjs';
import {clientServiceData} from './adapters/wenkang-service-data.mjs';
import {isBrowserPlanCustomer,readApprovedBrowserPlan} from './browser-personal-plan.mjs';
export const browserIntake=createBrowserIntakeStore({read:load,write:save});
function readDemoPatient(id){
  if(!id.startsWith('pc-demo-'))return null;
  const patient=browserIntake.patient(id);
  return patient?.demoFiling?patient:null;
}
export const profilePageState=operationEvent=>{
  try{
    const state=queryProfileState({storage:globalThis.localStorage,storeKey:STORE_KEY,patientKey:INTAKE_PATIENT_KEY,operationEvent,readDemoPatient});
    if(state.status==='found'){
      const patient=browserIntake.patient(state.profile.customer_ref);
      try{
        const baseline=browserIntake.status(patient.id).form_statuses.disease_baseline;
        state.baseline={...state.baseline,status:baseline.status,current_complete:baseline.current_complete,locked:baseline.locked,
          ...(patient.demoFiling?{has_draft:baseline.has_draft,has_submission:baseline.has_submission??state.baseline.has_submission}:{})};
        const report=readClientAssessmentReports(patient,{readReview:false,includeSelf:true}).find(group=>group.kind==='initial')?.reports.find(isPatientAssessmentVisible);
        state.health_report=report?{status:'available',report_ref:report.id,assessment_type:report.assessmentType||'management'}:{status:'pending'};
        state.analysis_context=clientAnalysisContext(patient);
      }catch{state.health_report={status:'unavailable'};}
      try{
        state.business_data={customer_ref:patient.id,commerce:clientCommerceData(patient,load())};
        if(operationEvent?.type==='commerce_saved'){
          const order=state.business_data.commerce.orders.find(row=>row.id===operationEvent.receipt_ref);
          state.operation_event={type:'commerce_saved',status:order?'confirmed':'unconfirmed',
            ...(order?{order_ref:order.id,outcome:order.status}:{})};
        }
      }catch{state.business_data={customer_ref:patient.id,commerce:{status:'unavailable'}};}
      if(isBrowserPlanCustomer(patient)){
        try{
          const plan=readApprovedBrowserPlan(patient.id,{patient,details:false});
          state.business_data.plan=plan?{status:'found',plan}:{status:'not_found'};
        }catch{state.business_data.plan={status:'unavailable'};}
      }
      try{state.business_data.device=clientDeviceData(patient);}
      catch{state.business_data.device={status:'unavailable'};}
      for(const [name,read] of [['task',clientTaskData],['followup',clientFollowupData],['service',p=>clientServiceData(p,load())]]){
        try{state.business_data[name]=read(patient);}
        catch{state.business_data[name]={status:'unavailable'};}
      }
      for(const [type,domain,key] of [['task_saved','task','records'],['service_saved','service','contacts']]){
        if(operationEvent?.type!==type)continue;
        const row=state.business_data[domain][key]?.find(row=>row.id===operationEvent.receipt_ref);
        state.operation_event={type,status:row?'confirmed':'unconfirmed',
          ...(row?{record_ref:row.id,outcome:row.status}:{} )};
      }
    }
    return state;
  }
  catch{return {status:'unavailable',code:'QUERY_FAILED'};}
};
let volatileOwner;
const chatOwner=()=>{try{return volatileOwner=browserIntake.owner();}catch{return volatileOwner??=crypto.randomUUID();}};
export async function browserIntakeChat({query,conversationId='',entry,launch,operationEvent,onDelta,scene,sceneContext,agentDriven,dialogueEvent},{fetchImpl=fetch}={}){
  const payload={query,conversationId,entry,launch:launch?{route:launch.route}:undefined,
    protocol:'profile-page-v1',owner_ref:chatOwner(),business_context:profilePageState(operationEvent),...(['management','education','services','mine'].includes(scene)?{scene}:{}),...(['education','services','mine'].includes(scene)?{scene_context:sceneContext}:{} ),
    ...(agentDriven?{action_protocol:'agent-tools-v1',dialogue_event:dialogueEvent,local_date:new Date().toLocaleDateString('sv-SE'),local_hour:new Date().getHours()}: {})};
  const failure=value=>Object.assign(Error(value?.message||'健康管家暂时无法回复。'),{code:value?.code});
  const external=globalThis.location?.origin===patientChatConnection.pageOrigin;
  const endpoint=(external?patientChatConnection.apiOrigin:'')+'/api/demo/intake/browser-chat';
  const response=await fetchImpl(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:external?'application/json':'text/event-stream'},body:JSON.stringify(payload)});
  if(!response.ok)throw failure((await response.json()).error);
  let result;
  if(response.headers.get('content-type')?.includes('text/event-stream')){
    await consumeEventStream(response,(kind,data)=>{
      if(kind==='text_delta'&&typeof data.text==='string')onDelta?.(data.text);
      if(kind==='result')result=data;
      if(kind==='error')throw failure(data);
    });
  }else result=(await response.json()).data;
  if(!result?.answer||!result?.conversationId)throw failure({message:'回复连接中断，请稍后重试。'});
  return result;
}
