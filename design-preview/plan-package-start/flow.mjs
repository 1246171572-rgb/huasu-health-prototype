export const packages = [
  { id: 'A', name: 'A 服务包', days: 15, price: 19900 },
  { id: 'B', name: 'B 服务包', days: 30, price: 36900 },
];

export const extras = [
  { id: 'record-book', name: '健康记录本', price: 1900 },
  { id: 'store-guidance', name: '到店健康指导', price: 5900 },
];

export const standardPlans = [
  { id: 'general', name: '通用健康管理方案' },
  { id: 'sleep', name: '睡眠管理方案' },
];

export const assessmentQuestions = [
  {
    text: '最近一周，您的睡眠怎么样？',
    options: [
      { value: 3, label: '大多数时候睡得好' },
      { value: 2, label: '偶尔睡不好' },
      { value: 1, label: '经常睡不好' },
    ],
  },
  {
    text: '最近一周，您散步或做其他日常活动的情况怎么样？',
    options: [
      { value: 3, label: '大多数天都有活动' },
      { value: 2, label: '活动了几天' },
      { value: 1, label: '很少活动' },
    ],
  },
];

const initialAssessment = Object.freeze({ score: 80, round: 1, templateId: 'general' });

const businessDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function today() {
  return businessDate.format(new Date());
}

export function createState() {
  return {
    templatePackageId: 'A',
    templateVersion: 1,
    assessment: initialAssessment,
    quantity: 2,
    extraIds: [],
    order: null,
    plan: null,
    approved: false,
    signed: false,
    startDate: '',
  };
}

export function assessmentFor(state) {
  return state.assessment ?? initialAssessment;
}

export function templateFor(state, id = 'general') {
  const template = standardPlans.find((entry) => entry.id === id);
  if (!template) return null;

  const setting = id === 'general'
    ? { packageId: state.templatePackageId, version: state.templateVersion }
    : state.sleepTemplateSetting;
  return {
    ...template,
    packageId: setting?.packageId ?? 'A',
    version: setting?.version ?? 1,
  };
}

export function recommendationFor(state) {
  return templateFor(state, assessmentFor(state).templateId) ?? templateFor(state);
}

export function submitAssessment(state, answers) {
  if (!Array.isArray(answers) || answers.length !== assessmentQuestions.length ||
      !assessmentQuestions.every((question, index) => question.options.some(({ value }) => value === answers[index]))) {
    return false;
  }

  const [sleep, activity] = answers;
  state.assessment = Object.freeze({
    score: Math.round((60 * sleep + 40 * activity) / 3),
    round: assessmentFor(state).round + 1,
    templateId: sleep === 1 ? 'sleep' : 'general',
  });
  return true;
}

export function saveTemplate(state, packageId, id = 'general') {
  const template = templateFor(state, id);
  if (!template || !packages.some((item) => item.id === packageId)) return false;
  if (template.packageId === packageId) return true;

  if (id === 'general') {
    state.templatePackageId = packageId;
    state.templateVersion = template.version + 1;
  } else {
    state.sleepTemplateSetting = { packageId, version: template.version + 1 };
  }
  return true;
}

export function buy(state) {
  const { order, quantity } = state;
  if (order || !Number.isSafeInteger(quantity) || quantity < 1) return false;

  const template = recommendationFor(state);
  const item = packages.find((entry) => entry.id === template.packageId);
  if (!item) return false;

  const selectedExtras = extras.filter((extra) => state.extraIds.includes(extra.id));
  const extraTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  state.order = Object.freeze({
    id: '20261124001',
    packageId: item.id,
    packageName: item.name,
    templateId: template.id,
    templateName: template.name,
    templateVersion: template.version,
    quantity,
    days: item.days,
    price: item.price,
    extraIds: Object.freeze(selectedExtras.map((extra) => extra.id)),
    total: item.price * quantity + extraTotal,
  });
  return true;
}

export function linkPlan(state) {
  const { order } = state;
  if (!order || state.plan) return false;

  state.plan = Object.freeze({
    name: order.templateName ?? standardPlans[0].name,
    packageId: order.packageId,
    templateId: order.templateId ?? 'general',
    templateVersion: order.templateVersion,
    version: 1,
    orderId: order.id,
  });
  return true;
}

export function approvePlan(state) {
  if (!conditions(state).purchased || state.approved) return false;
  state.approved = true;
  return true;
}

export function signPlan(state) {
  if (!state.approved || state.signed) return false;
  state.signed = true;
  return true;
}

export function scheduleStart(state, isoDate) {
  const status = conditions(state);
  if (!status.purchased || !status.reviewedAndSigned || status.active) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate) || isoDate < today()) return false;

  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== isoDate) return false;

  state.startDate = isoDate;
  return true;
}

export function conditions(state, asOf = today()) {
  const { order, plan, approved, signed, startDate } = state;
  const purchased = Boolean(order && plan && plan.orderId === order.id &&
    plan.packageId === order.packageId && (plan.templateId ?? 'general') === (order.templateId ?? 'general') &&
    plan.templateVersion === order.templateVersion);
  const reviewedAndSigned = approved && signed;
  const dateReached = Boolean(startDate && startDate <= asOf);
  return { purchased, reviewedAndSigned, dateReached, active: purchased && reviewedAndSigned && dateReached };
}

function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function coverage(state) {
  const { order, startDate } = state;
  if (!startDate || !conditions(state).purchased) return [];

  return Array.from({ length: order.quantity }, (_, index) => ({
    number: index + 1,
    start: addDays(startDate, index * order.days),
    end: addDays(startDate, (index + 1) * order.days - 1),
  }));
}
