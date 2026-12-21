import baselineDefinition from './baseline-form-definition.mjs';
import {readClientBaseline} from './pc-client-baseline-model.mjs';
import {getClientManager} from './pc-client-manager.mjs';
import {clientArchiveForms,getPcArchiveDisplayEntry} from './pc-indicator-fields.mjs';

const list=value=>Array.isArray(value)?value:[];
const text=value=>typeof value==='string'?value.trim():'';
const joinDirections=values=>[...new Set(list(values).map(text).filter(Boolean))].join('、');

function frozenBaseline(patient,cycle){
 const snapshot=cycle?.enrollmentBaseline;
 if(!cycle?.id||snapshot?.customerId!==patient.id||snapshot.cycleId!==cycle.id)return undefined;
 if(snapshot.planId&&cycle.planId&&snapshot.planId!==cycle.planId)return undefined;
 const {definition,state}=snapshot;
 if(!Array.isArray(state?.selected)||!state.answers||!state.classification||!definition?.request||
   !Array.isArray(definition.focus)||!Array.isArray(definition.common)||!Array.isArray(definition.directions))return undefined;
 return snapshot;
}

function selectedDirections(state,definition){
 const selected=new Set(list(state?.selected));
 return joinDirections(list(definition?.directions).filter(direction=>selected.has(direction.id)).map(direction=>direction.name));
}

function currentDisease(patient,storage){
 const existing=joinDirections(patient.cycle?.directions)||joinDirections(patient.managementDirections);
 if(existing||/^mysql-\d+$/.test(patient.id))return existing;
 const state=readClientBaseline(patient,storage);
 return selectedDirections(state,state.formDefinition||baselineDefinition);
}

function identity(patient,storage){
 const fields=clientArchiveForms(patient,['01'],undefined,storage)[0]?.fields||[];
 const value=(label,fallback)=>{
  const field=fields.find(item=>item.label===label);
  const saved=field&&getPcArchiveDisplayEntry(patient,field).value;
  return saved!=null&&saved!==''?saved:fallback??'';
 };
 return {gender:value('性别',patient.gender||patient.sex),age:value('年龄',patient.age)};
}

export function planBaselineRows(patients,db){
 const storage={getItem:key=>globalThis.localStorage?.getItem(key),setItem(){}};
 return patients.flatMap(patient=>{
  const identityFields=identity(patient,storage);
  const cycle=patient.cycle;
  const snapshot=frozenBaseline(patient,cycle);
  const currentPlanId=snapshot?text(snapshot.planId||cycle.planId):'';
  const owner=getClientManager(patient,{db});
  const current={patient,rowId:patient.id+'::current',...identityFields,
   owner:owner==='待指定'?'':owner,
   disease:selectedDirections(snapshot?.state,snapshot?.definition)||currentDisease(patient,storage),
   confirmedAt:text(snapshot?.enrolledAt),planId:currentPlanId,planName:text(snapshot?.planName)||(currentPlanId?text(cycle.template):''),
   ...(snapshot?{snapshot}:{})};
  const seen=new Set([cycle?.id]);
  const history=[];
  for(const {cycle:previous} of list(patient.history)){
   const prior=frozenBaseline(patient,previous);
   if(!prior||seen.has(previous.id))continue;
   seen.add(previous.id);
   history.push({patient,rowId:patient.id+'::cycle::'+previous.id,...identityFields,
    owner:text(previous.owner),disease:selectedDirections(prior.state,prior.definition)||joinDirections(previous.directions),
    confirmedAt:text(prior.enrolledAt)||text(previous.enrollmentConfirmation?.customerConfirmed===true?previous.enrollmentConfirmation.date:''),
    planId:text(prior.planId||previous.planId),planName:text(prior.planName||previous.template),snapshot:prior});
  }
  return [current,...history];
 });
}
