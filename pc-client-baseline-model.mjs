import definition from './baseline-form-definition.mjs';
import {clientArchiveForms,getClientArchiveValue} from './pc-indicator-fields.mjs';
import {completeBaselineSample} from './baseline-display-fixtures.mjs';
import {pcPlanEnrollmentState,clientPlanStage} from './pc-client-enrollment.mjs';

const storageKey='pc-prototype-clients-20261107';
const copy=value=>JSON.parse(JSON.stringify(value));
const present=value=>value!==''&&value!==undefined&&value!==null&&(!Array.isArray(value)||value.length>0);
const normal=value=>String(value||'').replace(/\s/g,'');

function readDraft(patient,storage){
 const all=JSON.parse(storage?.getItem(storageKey)||'{}'),key=patient.id+'::baseline',saved=all[key];
 if(saved){
  if(saved.sampleVersion===1)return copy(saved);
  const filled=completeBaselineSample(patient,saved);
  if(filled!==saved){all[key]={...filled,sampleVersion:1};storage?.setItem(storageKey,JSON.stringify(all));return copy(all[key]);}
  return copy(saved);
 }
 const snapshot=patient.browserIntake?.baseline?.draft||patient.browserIntake?.baseline?.submitted;
 if(patient.demoBaseline&&!snapshot)return copy(patient.demoBaseline);
 const forms=clientArchiveForms(patient,['01','02'],undefined,storage);
 const candidates=forms.flatMap(form=>form.fields.map(field=>({...field,directionId:form.directionId,value:getClientArchiveValue(patient,field)})));
 for(const field of snapshot?.definition?.fields||[]){const answer=snapshot.answers.find(answer=>answer.field_id===field.id);if(answer)candidates.unshift({...field,value:answer.value});}
 const find=(field,direction)=>candidates.find(candidate=>(!direction||!candidate.directionId||candidate.directionId===direction)&&[field.label,field.source?.field].some(label=>normal(label)===normal(candidate.label))&&(!field.unit||normal(field.unit)===normal(candidate.unit))&&present(candidate.value));
 const state={selected:[],answers:{},classification:{},request:find(definition.request)?.value||'',status:patient.browserIntake?.baseline?.draft?'draft':patient.browserIntake?.baseline?.submitted?'submitted':'recorded'};
 const capture=(field,direction)=>{const found=find(field,direction);if(found)state.answers[field.id]=found.value;};
 [...definition.focus,...definition.common].forEach(field=>capture(field));
 for(const direction of definition.directions){
  const matching=forms.some(form=>form.categoryId==='02'&&form.directionId===direction.id);
  direction.fields.forEach(field=>capture(field,direction.id));
  if(direction.classification){const found=find(direction.classification,direction.id);if(found)state.classification[direction.id]=found.value;}
  if(matching)state.selected.push(direction.id);
 }
 state.exists=!!snapshot||present(state.request)||Object.values(state.answers).some(present)||Object.values(state.classification).some(present);
 const filled=completeBaselineSample(patient,state);
 if(!filled.exists)filled.selected=[];
 return filled;
}

export function isClientBaselineLocked(patient,storage=globalThis.localStorage){
 return clientPlanStage(patient,storage)==='已入组';
}

export function readClientBaseline(patient,storage=globalThis.localStorage){
 return {...readDraft(patient,storage),locked:false};
}

function enrollmentCycles(patient,storage){
 const cycles=new Map();
 if(patient.cycle?.id)cycles.set(patient.cycle.id,patient.cycle);
 for(const item of patient.history||[])if(item.cycle?.id&&!cycles.has(item.cycle.id))cycles.set(item.cycle.id,item.cycle);
 return [...cycles.values()].filter(cycle=>cycle.enrollmentBaseline||cycle.enrollmentConfirmation?.customerConfirmed||['已入组','入组中','已出组','已终止'].includes(pcPlanEnrollmentState(patient,cycle,storage)))
  .sort((a,b)=>String(a.enrollmentBaseline?.enrolledAt||a.enrollmentConfirmation?.date||a.start||'').localeCompare(String(b.enrollmentBaseline?.enrolledAt||b.enrollmentConfirmation?.date||b.start||'')));
}

export function clientBaselineHistory(patient,storage=globalThis.localStorage){
 return enrollmentCycles(patient,storage).map((cycle,index)=>{
  const snapshot=cycle.enrollmentBaseline;
  return {id:patient.id+'::'+cycle.id,cycleId:cycle.id,cycle:{id:cycle.id,start:cycle.start||'',end:cycle.end||''},enrolledAt:snapshot?.enrolledAt||cycle.enrollmentConfirmation?.date||cycle.start||'',confirmedBy:snapshot?.confirmedBy||cycle.enrollmentConfirmation?.actor||'',
   planName:snapshot?.planName||cycle.template||'',cycleState:pcPlanEnrollmentState(patient,cycle,storage),enrollmentNumber:snapshot?.enrollmentNumber||cycle.enrollmentNumber||index+1,
   state:snapshot?.state?copy(snapshot.state):null,definition:snapshot?.definition?copy(snapshot.definition):null};
 }).reverse();
}

export function captureEnrollmentBaseline(patient,{at=new Date().toISOString(),actor='',storage=globalThis.localStorage}={}){
 const cycle=patient.cycle;
 if(cycle.enrollmentBaseline)return cycle.enrollmentBaseline;
 const previous=enrollmentCycles(patient,storage).filter(item=>item.id!==cycle.id);
 const state=readDraft(patient,storage);
 cycle.enrollmentBaseline={id:patient.id+'::'+cycle.id,customerId:patient.id,cycleId:cycle.id,enrollmentNumber:previous.length+1,enrolledAt:at,confirmedBy:actor,planName:cycle.template||'',definition:copy(definition),state:copy(state),browserBaseline:patient.browserIntake?.baseline?.submitted?copy(patient.browserIntake.baseline.submitted):null};
 return cycle.enrollmentBaseline;
}
