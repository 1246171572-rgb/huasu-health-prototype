import { liShufenCare, liShufenCareRecommendation } from './design-preview/patient-standard-plan/li-shufen-case.mjs';
import { MOBILE_SHOWCASE_ID,MOBILE_CARE_PROGRESS } from './patient-showcase-data.mjs?v=20261130-care-mock';
import { clientCycleStatus } from './pc-client-enrollment.mjs';
import { clientExecutionPlanConfiguration } from './pc-client-execution-plan.mjs';
import { expandExecutionPlan, localPlanDate } from './pc-client-execution-plan-model.mjs';
import { CLIENT_PLAN_UI_KEY,publishedDemoPlanRecord } from './pc-client-plan-mocks.mjs';
import { archivePlanSections } from './archive-plan-preview.mjs';
import { clientPlanTargetValues, existingClientPlanTemplate, initializeClientPlanRecord } from './pc-client-plan-preview-data.mjs';
import { readRecordSheetGroups } from './pc-record-sheet.mjs';
import { isBrowserPlanCustomer } from './browser-personal-plan.mjs';

const [start, end] = liShufenCare.period.split(' 至 ');
const currentPlan = Object.freeze({
  ...liShufenCare,
  patientId: MOBILE_SHOWCASE_ID,
  currentDay: MOBILE_CARE_PROGRESS.currentDay,
  progressAssessments: MOBILE_CARE_PROGRESS.assessments,
  executionAssessments: Object.freeze([{day:1,label:'执行良好',level:2},{day:7,label:'优秀',level:3},{day:12,label:'执行良好',level:2}].map(Object.freeze)),
  start,
  end,
  review: end,
  recommendation: liShufenCareRecommendation,
  frequency: liShufenCare.plans.find(item => item.title === '随访计划').details[0][1],
});
const currentPackage = Object.freeze({
  id: 'mobile-diabetes-package-202611',
  name: liShufenCare.servicePackage.details[0][0],
  orderId: 'HS202611010108',
  status: '已购',
  paymentStatus: '已付款',
  validFrom: start,
  validUntil: end,
});

const patientModules = [
  ['03', '风险等级', 'shield-o'],
  ['04', '生活干预', 'flower-o'],
  ['05', '运动干预', 'guide-o'],
  ['06', '心理支持', 'like-o'],
  ['07', '非医疗调理', 'hot-o'],
  ['08', '用药提醒', 'clock-o'],
  ['09', '健康教育', 'newspaper-o'],
  ['10', '持续监测', 'chart-trending-o'],
  ['11', '阶段评估', 'records-o'],
];

const isDiseaseDemo = (patientId, patient) => patient?.id === patientId && patientId?.startsWith('pc-demo-');
const versionKey = value => String(value ?? '').replace(/^v/i, '').replace(/\.0+$/, '');

function storedPlanFor(id) {
  try { return JSON.parse(globalThis.localStorage?.getItem(CLIENT_PLAN_UI_KEY) || '{}')?.[id]; }
  catch { return null; }
}

function scheduleItem({ id, day, date, time, title, content, requiredRecord, unit, method }) {
  const record = [requiredRecord, unit].filter(Boolean).join(' ');
  const upload = method?.includes('上传') && record;
  return {
    id, day, date, time, title,
    description: [content, upload ? '' : record, method].filter(Boolean).join(' · '),
    indicators: upload ? [record] : [],
  };
}

export function patientCarePlanFor(patientId, patient, { history = false } = {}) {
  if (patient?.sourcePatientId) {
    const plan = patient.mySqlPlan;
    if (!plan || Number(plan.statusCode) !== (history ? 4 : 2)) return null;
    return { ...plan, patientId };
  }
  if (patientId === MOBILE_SHOWCASE_ID) return history ? null : currentPlan;
  if (!isDiseaseDemo(patientId, patient) && !(history && patient?.id === patientId && isBrowserPlanCustomer(patient))) return null;
  const allowedStates = history ? ['ended'] : ['managing', '待确认出组'];
  if (!allowedStates.includes(clientCycleStatus(patient))) return null;
  const cycle = patient.cycle;
  const version = versionKey(cycle.planVersion ?? cycle.version);
  const saved = publishedDemoPlanRecord(patient,storedPlanFor(patientId));
  const publication = patient.staffPublications?.find(row => row.kind === 'plan' && row.date && row.author
    && (!row.cycleId || row.cycleId === cycle.id) && (!row.planId || row.planId === cycle.planId)
    && (!row.version || versionKey(row.version) === version));
  let record = saved;
  if (saved?.draft?.formIds) {
    if (saved.customerId !== patientId || saved.draft.id !== cycle.planId || saved.status !== '已审核'
      || (saved.draft.version && versionKey(saved.draft.version) !== version)) return null;
  } else {
    const template = publication && existingClientPlanTemplate(patient);
    if (!template) return null;
    record = { ...initializeClientPlanRecord(patient, template), status: '已审核' };
  }
  if (record.draft.id !== cycle.planId) return null;
  const config = clientExecutionPlanConfiguration(patient);
  if (!config || config.customerId !== patientId || config.cycleId !== cycle.id || config.planId !== cycle.planId
    || versionKey(config.version) !== version) return null;

  const execution = expandExecutionPlan(config);
  const followup = expandExecutionPlan({ ...config, tasks: config.followupTasks });
  const {draft}=record;
  const targets = clientPlanTargetValues(patient, record);
  const sections = archivePlanSections(draft).map(({category,forms})=>({
    id: category.id, title: category.name.replace('（通用基本档案）',''),
    forms: forms.map(form=>({id:form.id,title:form.name.replace(/^表\d+(?:\.\d+)?\s*/u,''),
      groups:readRecordSheetGroups(form,draft.recordValues,targets)})),
  }));
  const modules = patientModules.map(([category, title, icon]) => {
    const rows = execution.filter(row => row.category === category);
    const entry = { title, icon, summary: rows[0]?.content, details: [] };
    if (rows.length) entry.schedule = rows.map(scheduleItem);
    if (category === '03' && !rows.length && cycle.goal) entry.details.push(['本次健康管理诉求', cycle.goal]);
    entry.forms = sections.find(section=>section.id===category)?.forms;
    return entry;
  });
  const today = localPlanDate(new Date());
  const currentDay = (Date.parse(today) - Date.parse(config.start)) / 86400000 + 1;
  return {
    id: config.planId, cycleId: cycle.id, patientId,
    title: draft.name, summary: cycle.goal,
    period: `${config.start} 至 ${config.end}`,
    start: config.start, end: config.end, review: cycle.review, frequency: cycle.frequency,
    ...(history?{actualEnd:cycle.actualEnd||cycle.exit,healthOutcome:cycle.healthOutcome}:{}),
    author: saved?.approvedBy || publication?.author || cycle.owner,
    version: cycle.planVersion ?? config.version,
    currentDay: !history && currentDay >= 1 && currentDay <= config.duration ? currentDay : null,
    modules, sections,
    plans: [
      { title: '执行计划', icon: 'todo-list-o', summary: '查看每日与周期安排', schedule: execution.map(scheduleItem), details: [] },
      { title: '随访计划', icon: 'calendar-o', summary: '查看随访安排', schedule: followup.map(scheduleItem), details: [] },
    ],
  };
}

export function patientCarePackageFor(patientId, patient) {
  if (patientId === MOBILE_SHOWCASE_ID) return currentPackage;
  if (!isDiseaseDemo(patientId, patient) || patient.membership?.customerId !== patientId) return null;
  const membership = patient.membership;
  const service = patient.services?.find(row => row.id === membership.serviceId && row.customerId === patientId);
  const order = patient.orders?.find(row => row.customerId === patientId && row.productId === service?.productId && row.paid);
  if (!service || !order) return null;
  return {
    id: membership.serviceId, name: membership.name, orderId: order.id,
    status: order.status, paymentStatus: '已付款', validFrom: membership.start, validUntil: membership.end,
  };
}
