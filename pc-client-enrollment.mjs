import {isClientCycleTerminated} from './pc-client-cycle-state.mjs';
import {clientPlanMockState,CLIENT_PLAN_UI_KEY,CLIENT_PLAN_WORKFLOW_STAGE_MOCKS} from './pc-client-plan-mocks.mjs';
import {browserIntakeMode} from './intake-browser-mode.mjs';

// Presentation fixtures for the existing demo customers, not generated management history.
const mocks=Object.freeze({
 'mobile-diabetes-preview':{state:'active',count:1},
 p3:{state:'exited',count:1},
 p4:{state:'active',count:3,cycleStatus:'terminated'}
});
const enrolledStates=new Set(['管理中','待确认出组','已出组','已结束','已终止']);
function savedPlan(patient,storage){try{return JSON.parse(storage?.getItem(CLIENT_PLAN_UI_KEY)||'{}')[patient?.id]||null;}catch{return null;}}
export function nextClientEnrollmentNumber(patient,storage=globalThis.localStorage){
 const history=(Array.isArray(patient.history)?patient.history:[]).map(row=>row.cycle).filter(cycle=>cycle?.id&&enrolledStates.has(cycle.state)),ids=new Set(history.map(cycle=>cycle.id)),current=patient.cycle||{};
 if(current.id&&(['已出组','已结束','已终止'].includes(current.state)||isClientCycleTerminated(patient,storage)))ids.add(current.id);
 const mock=mocks[patient?.id],previousMockCount=mock&&(mock.state==='exited'||mock.cycleStatus==='terminated')?mock.count:0;
 return Math.max(ids.size,previousMockCount)+1;
}
export function clientEnrollmentInfo(patient,storage=globalThis.localStorage){
 const plan=clientPlanMockState(patient,storage),saved=savedPlan(patient,storage),planStatus=plan.planStatus||saved?.status;
 if(planStatus==='待生成')return {state:'pending',count:0,label:'待入组'};
 if(['草稿','保存中','待审核','未审核','已保存'].includes(planStatus)){
  const count=Number.isInteger(saved?.enrollmentNumber)&&saved.enrollmentNumber>0?saved.enrollmentNumber:nextClientEnrollmentNumber(patient,storage);
  return {state:'pending',count,label:count===1?'首次入组':count+'次入组'};
 }
 const mock=mocks[patient?.id];
 if(mock)return {...mock,label:mock.state==='exited'?'已出组':mock.count===1?'首次入组':mock.count+'次入组'};
 const current=patient?.cycle||{},finished=enrolledStates;
 if(!finished.has(current.state))return {state:'pending',count:0,label:'待入组'};
 const history=(Array.isArray(patient.history)?patient.history:[]).map(row=>row.cycle).filter(cycle=>cycle?.id&&finished.has(cycle.state));
 const ids=new Set([...history.map(cycle=>cycle.id),...(current.id?[current.id]:[])]),count=Math.max(1,ids.size);
 const exited=['已出组','已结束'].includes(current.state);
 return {state:exited?'exited':'active',count,label:exited?'已出组':count===1?'首次入组':count+'次入组'};
}


export function clientCycleStatus(patient,storage=globalThis.localStorage){
 const plan=clientPlanMockState(patient,storage),raw=patient?.cycle?.state;
 if(browserIntakeMode()&&patient?.browserIntake&&raw==='待建档')return 'pending_generation';
 if(isClientCycleTerminated(patient,storage)||plan.customerState==='已终止')return 'terminated';
 if(clientEnrollmentInfo(patient,storage).state==='exited'||raw==='已结束')return 'ended';
 return ({'待生成':'pending_generation','待审核':'pending_review','管理中':'managing'})[plan.customerState]||plan.customerState;
}
export function clientEnrollmentStatus(patient,storage=globalThis.localStorage){
 const info=clientEnrollmentInfo(patient,storage);
 return {code:info.state==='pending'&&!info.count?'pending':info.state==='exited'?'exited':info.count>1?'repeat':'first',count:info.count};
}
export function clientPlanStage(patient,storage=globalThis.localStorage){
 const cycle=patient?.cycle||{},confirmed=cycle.enrollmentBaseline||cycle.enrollmentConfirmation?.customerConfirmed;
 if(confirmed)return ['已出组','已结束'].includes(cycle.state)?'已出组':'已入组';
 const info=clientEnrollmentInfo(patient,storage);
 if(info.state==='exited')return '已出组';
 return info.state==='active'||['已入组','待启动'].includes(cycle.state)?'已入组':'待入组';
}
export const CLIENT_PLAN_WORKFLOW_STAGES=['检测建档','分析评估','方案确定','干预执行','评估出组'];
export function clientPlanWorkflowStage(patient){
 const mock=CLIENT_PLAN_WORKFLOW_STAGE_MOCKS[patient?.id];
 if(mock)return mock;
 const cycle=patient?.cycle||{};
 if(cycle.state==='管理中'&&(cycle.enrollmentConfirmation?.customerConfirmed||cycle.enrollmentBaseline))return '干预执行';
 return ({'待建档':'检测建档','待制定方案':'方案确定','待用户确认':'方案确定','待确认出组':'评估出组','已出组':'评估出组','已结束':'评估出组'})[cycle.state]||'';
}
export const PC_PLAN_ENROLLMENT_FILTER={key:'enrollmentStatus',label:'出入组状态',selected:'current',options:[['current','当前入组'],['','全部'],...['待入组','已入组','入组中','已出组'].map(state=>[state,state])]};
export function pcPlanEnrollmentState(patient,cycle=patient?.cycle,storage=globalThis.localStorage){
 if(!cycle)return '';
 const current=cycle===patient?.cycle||cycle.id&&cycle.id===patient?.cycle?.id;
 const state=current?clientCycleStatus(patient,storage):cycle.state;
 return ({pending_generation:'待入组',pending_review:'待入组',managing:'入组中',ended:'已出组',terminated:'已终止','待建档':'待入组','待生成':'待入组','待审核':'待入组','待用户确认':'待入组','待启动':'已入组','管理中':'入组中','待确认出组':'入组中','已结束':'已出组'})[state]||state||'';
}
export const pcPlanEnrollmentValues=state=>['已入组','入组中'].includes(state)?[state,'current']:[state];
