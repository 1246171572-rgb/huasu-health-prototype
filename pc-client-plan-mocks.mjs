// Explicit PC demonstration cases. No customer health records are changed.
export const CLIENT_PLAN_UI_KEY='huasuo-pc-client-plan-ui-20261107';
export const CLIENT_PLAN_MOCK_REVISION='20261109-two-plan-states';
// Fixed list examples only; enrollment state and stage progression are unchanged.
export const CLIENT_PLAN_WORKFLOW_STAGE_MOCKS=Object.freeze({
 'mobile-diabetes-preview':'干预执行',
 p1:'方案确定',
 p2:'分析评估',
 p3:'评估出组',
 p4:'检测建档'
});
export const CLIENT_PLAN_MOCKS=Object.freeze({
 'mobile-diabetes-preview':Object.freeze({name:'李淑芬',planStatus:'已审核',customerState:'管理中',locked:true}),
 p1:Object.freeze({name:'刘秀兰',planStatus:'待审核',customerState:'待审核',locked:false}),
 p2:Object.freeze({name:'王建国',planStatus:'待生成',customerState:'待生成',hasPlan:false,locked:false})
});
export const isCompletedDiseaseDemo=patient=>patient?.id?.startsWith('pc-demo-')&&patient.demoFiling?.version>=2;
export function publishedDemoPlanRecord(patient,record){
 if(!isCompletedDiseaseDemo(patient))return record;
 const cycle=patient.cycle,version=value=>String(value??'').replace(/^v/i,'').replace(/\.0+$/,'');
 if(record?.customerId!==patient.id||record.draft?.id!==cycle.planId||
    record.draft.version&&version(record.draft.version)!==version(cycle.planVersion??cycle.version))return null;
 return {...record,status:'已审核',approvedBy:record.approvedBy||cycle.owner,approvedAt:record.approvedAt||cycle.enrollmentBaseline?.enrolledAt};
}
export function initializeClientPlanMock(patient,record){
 const mock=CLIENT_PLAN_MOCKS[patient?.id];if(!mock)return record;
 if(mock.locked||record.mockScenarioRevision!==CLIENT_PLAN_MOCK_REVISION)return {...record,status:mock.planStatus,mockScenarioRevision:CLIENT_PLAN_MOCK_REVISION};
 return record;
}
export function clientPlanMockState(patient,storage=globalThis.localStorage){
 if(isCompletedDiseaseDemo(patient))return {customerState:patient.cycle.state,planStatus:'已审核'};
 const mock=CLIENT_PLAN_MOCKS[patient?.id];
 if(!mock&&!patient?.browserIntake)return {customerState:patient?.cycle?.state||'',planStatus:''};
 let saved;try{saved=JSON.parse(storage?.getItem(CLIENT_PLAN_UI_KEY)||'{}')[patient.id];}catch{}
 if(!mock)return {customerState:patient.cycle?.state||'',planStatus:saved?.status||''};
 if(mock.hasPlan===false&&!saved?.createdAfterIntake)return {customerState:mock.customerState,planStatus:mock.planStatus};
 const planStatus=mock.locked?mock.planStatus:saved?.mockScenarioRevision===CLIENT_PLAN_MOCK_REVISION?saved.status:mock.planStatus;
 return {planStatus,customerState:planStatus==='已审核'?'管理中':saved?.createdAfterIntake?'待审核':mock.customerState};
}
