import baselineDefinition,{baselineRequestIndicator} from '../baseline-form-definition.mjs';
import {readApprovedBrowserPlan} from '../browser-personal-plan.mjs';
import {readClientAssessmentReports} from '../pc-assessment-management.mjs';
import {submittedCheckinRows} from '../pc-client-checkin-model.mjs';
import {clientDetectionRows} from '../pc-client-detections.mjs';
import {clientPlanStage,clientPlanWorkflowStage} from '../pc-client-enrollment.mjs';
import {addPlanDays,localPlanDate} from '../pc-client-execution-plan-model.mjs';
import {getClientManager} from '../pc-client-manager.mjs';
import {getClientServiceTags} from '../pc-client-service-tags.mjs';
import {followupWindow} from '../pc-followup-model.mjs';
import {clientArchiveForms,getClientArchiveValue} from '../pc-indicator-fields.mjs';
import {clientExecutionRecords,clientReportRecords} from '../pc-prototype-clients.mjs';
import {clientFollowupPlanView} from '../pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {planReviewFor} from '../plan-service-packages.mjs';
import {clientServiceData} from './wenkang-service-data.mjs';

const MODE_PERIOD = {weekly:'week',monthly:'month'};
const FINISHED = new Set(['已完成','已取消','已核销','已结束','已关闭','已联系','已处理','已解决','已失效','已过期','已反馈']);
const CONNECTED = new Set(['已联系','已完成','已确认']);
const text = (value,limit=160) => String(value ?? '').trim().slice(0,limit);
const day = (value = '') => text(value,10);
const own = (row,id) => (!row.patientId || row.patientId === id) && (!row.customerId || row.customerId === id);
const recent = rows => rows.sort((a,b) => text(b.date).localeCompare(text(a.date)));
const unique = rows => [...new Map(rows.map(row => [row.id,row])).values()];
const provided = value => value !== undefined && value !== null && value !== '';
const recordedValue = value => Array.isArray(value) ? value.map(item => text(item,80)) :
 typeof value === 'string' ? text(value,120) : value;
const fieldRows = value => Array.isArray(value) ? value : Object.entries(value || {}).map(([key,item]) =>
 typeof item === 'object' ? {key,...item} : {key,value:item});

function measurements(rows = []) {
 return rows.filter(row => provided(row.value) && (row.key || row.name || row.label)).map(row => ({
  id:row.id,name:row.key || row.name || row.label,value:recordedValue(row.value),unit:row.unit,
  date:row.measuredAt || row.collectedAt || row.date,source:row.source,
  sourceId:row.sourceId || row.reportId || row.deviceId,verified:row.verified,cycleId:row.cycleId,
 }));
}

function selectedBaseline(patient, stage) {
 const frozen = patient.cycle?.enrollmentBaseline;
 if (frozen?.state) {
  const {state,definition} = frozen;
  const fields = [...(definition?.focus || []),...(definition?.common || []),
   ...(definition?.directions || []).filter(direction => state.selected?.includes(direction.id)).flatMap(direction => direction.fields)];
  return {id:frozen.id,date:frozen.enrolledAt,cycleId:frozen.cycleId,source:'入组时基线快照',request:text(state.request),
   measurements:measurements(fields.map(field => ({...field,value:state.answers?.[field.id]}))).slice(0,10)};
 }

 const submitted = patient.browserIntake?.baseline?.submitted;
 const fields = submitted?.definition?.fields || [];
 const answers = new Map((submitted?.answers || []).map(answer => [answer.field_id,answer.value]));
 const request = fields.find(field => field.indicatorId === baselineRequestIndicator || field.id === baselineDefinition.request.id);
 const historical = ['已入组','已出组'].includes(stage);
 return {
  source:submitted ? '已提交基线问卷' : '基本档案',
  enrollmentSnapshot:historical ? '原入组快照未留存' : undefined,
  id:submitted?.receipt?.record_ref,date:submitted?.savedAt,
  request:text(answers.get(request?.id)),
  measurements:submitted
   ? measurements(fields.filter(field => field !== request).map(field => ({...field,value:answers.get(field.id)}))).slice(0,10)
   : measurements((patient.baseline || []).filter(row => own(row,patient.id))).slice(0,10),
 };
}

function confirmedPlan(patient, config) {
 const approved = readApprovedBrowserPlan(patient.id,{patient,details:false});
 if (approved) {
  const schedule = config?.planId === approved.id && config.cycleId === approved.cycleId
   ? config.tasks.slice(0,5).map(({title,frequency,day,time}) => ({title,frequency,firstDay:day,time}))
   : [];
  const {id,title,version,start,end,author,confirmedAt,cycleId,enrollmentStatus} = approved;
  return {id,title,version,start,end,owner:author,confirmedAt,cycleId,enrollmentStatus,schedule};
 }
 const review = planReviewFor(patient.id);
 if (!review?.confirmedAt || review.customerId !== patient.id) return null;
 const schedule = [...new Map(review.schedule.map(row => [row.service,row])).values()].slice(0,4)
  .map(({id,service,plannedAt}) => ({id,title:service,plannedAt}));
 return {id:patient.cycle?.planId,sourceId:review.id,title:review.planName,version:review.planVersion,
  start:review.planStart,end:review.planEnd,owner:review.owner,confirmedAt:review.confirmedAt,
  focus:text(review.focus),schedule};
}

function summaryPeriod({mode,asOf=localPlanDate(new Date()),question=''}) {
 if (mode !== undefined) return {mode,asOf};
 if (/月总结|月报|月度|本月|上月/.test(question)) {
  return {mode:'monthly',asOf:question.includes('上月') ? addPlanDays(asOf.slice(0,7)+'-01',-1) : asOf};
 }
 if (/周总结|周报|本周|上周/.test(question)) {
  return {mode:'weekly',asOf:question.includes('上周') ? addPlanDays(followupWindow('week',asOf).from,-1) : asOf};
 }
 return {mode:'precall',asOf};
}

export function buildPrecallData(patient, context, options={}) {
 const id = patient.id;
 const {mode,asOf:cutoff} = summaryPeriod(options);
 if ((mode !== 'precall' && !Object.hasOwn(MODE_PERIOD,mode)) || !/^\d{4}-\d{2}-\d{2}$/.test(cutoff)
   || !Number.isFinite(Date.parse(cutoff)) || new Date(cutoff).toISOString().slice(0,10) !== cutoff) {
  throw Error('请选择有效的汇总日期');
 }
 const range = mode === 'precall' ? {from:addPlanDays(cutoff,-29),to:cutoff} : followupWindow(MODE_PERIOD[mode],cutoff);
 const period = {...range,asOf:cutoff};
 const inside = row => day(row.date) >= period.from && day(row.date) <= cutoff;
 const before = row => day(row.date) && day(row.date) < period.from;
 const partition = (rows,limit) => {
  const sorted = recent(rows);
  const inPeriod = sorted.filter(inside);
  return {count:inPeriod.length,records:inPeriod.slice(0,limit),earlier:sorted.filter(before).slice(0,2)};
 };
 const stage = clientPlanStage(patient);
 const profileFields = clientArchiveForms(patient,['01'])[0]?.fields || [];
 const profileValue = label => getClientArchiveValue(patient,profileFields.find(field => field.label === label));
 const serviceStage = getClientServiceTags(patient).stageName;
 const cycle = patient.cycle;
 const reports = clientReportRecords(patient,context.db).filter(row => own(row,id)).map(row => ({
  id:row.id,name:row.name || row.title,date:row.collectedAt || row.measuredAt || row.date,
  status:row.status,source:row.source,cycleId:row.cycleId,sourceId:row.sourceRecordId || row.externalReportId,
  summary:text(row.extractedText || row.mockText || row.summary || row.detail,220),
  measurements:measurements(fieldRows(row.values)).slice(0,4),
 }));
 const assessmentAccess = context.allowPcRoute?.('client/'+encodeURIComponent(id)+'/assessment');
 const assessments = assessmentAccess ? readClientAssessmentReports(patient,{readReview:false,includeSelf:true}).flatMap(group =>
  group.reports.filter(row => row.content && (row.status === '已审核' || row.assessmentType === 'self'))
   .map(row => ({id:row.id,title:row.title,type:row.type,status:row.status,score:row.score,
    date:row.date,version:row.version,source:'评估记录',summary:text(row.content,220)}))) : null;
 const checkins = submittedCheckinRows(clientExecutionRecords(patient,context.db).filter(row => own(row,id) && !row.displayMock))
  .map(row => ({id:row.sourceRecordId || row.recordId || row.id,date:row.submittedAt,
   title:row.title || row.name,cycleId:row.cycleId,status:row.status,source:row.source || '打卡记录',
   value:text(row.value || row.feedback || row.result),
   fields:measurements(fieldRows(row.recordFields || row.rows)).slice(0,5)}));
 const {config,rows:followupRows} = clientFollowupPlanView(patient,context);
 const followups = unique(followupRows.flatMap(node => node.records).filter(row => own(row,id))
  .map(row => ({id:row.recordId || row.id,date:row.actualStart || row.date,cycleId:row.cycleId,
   method:row.method,owner:row.owner,result:row.result || row.status,source:'跟踪随访',
   summary:text(row.text || row.issues || row.support),nextAgreement:text(row.nextAgreement || row.next)})));
 const actualFollowups = partition(followups,8);
 actualFollowups.completedCount = followups.filter(row => inside(row) && CONNECTED.has(row.result)).length;
 const nextAgreement = followups.find(row => day(row.date) && day(row.date) <= cutoff
  && row.nextAgreement && (!row.cycleId || row.cycleId === cycle?.id)
  && (CONNECTED.has(row.result) || row.result === '客户改期')
  && (!/^\d{4}-\d{2}-\d{2}/.test(row.nextAgreement) || day(row.nextAgreement) >= cutoff));
 const pendingFollowups = followupRows.filter(row => row.kind === 'plan' && row.cycleId
  && row.cycleId === cycle?.id && /待随访|逾期未随访/.test(row.status)).slice(0,4)
  .map(({id,date,time,title,status,owner}) => ({id,date,time,title,status,owner}));
 const service = clientServiceData(patient,context.db);
 const contacts = unique(service.contacts.filter(row => !FINISHED.has(row.status))).map(row => ({
  id:row.id,date:row.date,status:row.status,owner:row.owner,request:text(row.text || row.support),
  nextAgreement:text(row.nextAgreement),source:'真人联系',
 }));
 const appointments = unique(service.appointments.filter(row => !FINISHED.has(row.status))).map(row => ({
  id:row.id,date:row.appointmentAt || row.date,status:row.status,service:row.service,owner:row.owner,source:'预约核销',
 }));
 const detections = clientDetectionRows(patient).filter(row => own(row.raw,id)).map(({id,name,date,status,source,raw}) =>
  ({id,name,date,status,source,cycleId:raw.cycleId,measurements:measurements(fieldRows(raw.values)).slice(0,4)}));

 return {
  customer:{id,name:profileValue('姓名') || patient.name,age:profileValue('年龄') || patient.age,
   gender:profileValue('性别') || patient.gender || patient.sex,focus:patient.focus,
   manager:getClientManager(patient,context),serviceStage,planStage:clientPlanWorkflowStage(patient),enrollmentStatus:stage},
  mode,period,baseline:selectedBaseline(patient,stage),plan:confirmedPlan(patient,config),
  cycle:cycle?.id ? {id:cycle.id,start:cycle.start,end:cycle.end,status:cycle.state} : null,
  reports:partition(reports,4),measurements:partition(measurements((patient.metrics || []).filter(row => own(row,id))),12),
  assessments:assessments ? partition(assessments,3) : undefined,detections:partition(detections,3),
  checkins:partition(checkins,10),followups:actualFollowups,nextAgreement,
  pending:{contacts:recent(contacts).slice(0,4),appointments:recent(appointments).slice(0,4),followups:pendingFollowups},
 };
}
