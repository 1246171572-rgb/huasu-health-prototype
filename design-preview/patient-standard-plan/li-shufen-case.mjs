import { liShufenMeals } from './li-shufen-meals.mjs';
import { learningContentFor } from '../../patient-learning-content.mjs';
import { initialNv1, NV1_CASES, NV1_STAGES } from '../../nv1-prototype.mjs';

// The confirmed sample calendar supplies dates and indicator labels to both views.
const bloodSugarDays = [1, 15, 29];
const weeklyRecordDays = [1, 8, 15, 22, 29];
const phoneReviewDays = [1, 30];
const recordTime = '19:00';
const phoneReviewTime = '15:00';
const startDate = '2026-11-01';
const periodDays = 30;
const dayMs = 86_400_000;
const start = Date.parse(`${startDate}T00:00:00Z`);
const dateForDay = day => new Date(start + (day - 1) * dayMs).toISOString().slice(0, 10);
function plannedOn(day, time = '') {
  const [, month, date] = dateForDay(day).split('-').map(Number);
  return `${month}月${date}日 · 第${day}天${time ? ' · ' + time : ''}`;
}
const scheduled = ([day, description, time = '', contentId]) => ({ day, date: dateForDay(day), time, description, contentId });
const scheduledContent = (day, description, contentId) => [day, description, '', contentId];
const scheduleDetails = schedule => schedule.map(({ day, time, description, contentId }) => {
  const content = learningContentFor(contentId);
  return [plannedOn(day, time), content ? `${description} 《${content.title}》` : description];
});
function scheduledModule(title, icon, summary, rows) {
  const schedule = rows.map(scheduled);
  return { title, icon, summary, schedule, details: scheduleDetails(schedule) };
}
const medicationReminderTime = '08:00';
const medicationReminderDescription = '按本人已设置的时间推送用药提醒。';
const medicationStart = scheduled([1, '和健管师核对提醒时间及接收方式。', '15:00']);
const medicationEnd = scheduled([periodDays, '随访时说说提醒是否容易看到，以及本期使用中遇到的困难。', '15:00']);
const medicationSchedule = Array.from({ length: periodDays }, (_, index) => {
  const day = index + 1;
  const reminder = scheduled([day, medicationReminderDescription, medicationReminderTime]);
  if (day === medicationStart.day) return [reminder, medicationStart];
  if (day === medicationEnd.day) return [reminder, medicationEnd];
  return [reminder];
}).flat();
const shanghaiDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());
const todayInPlan = (Date.parse(`${shanghaiDate}T00:00:00Z`) - start) / dayMs + 1;
const currentDay = todayInPlan >= 1 && todayInPlan <= periodDays ? todayInPlan : null;
const mealPlan = liShufenMeals.map(([breakfast, lunch, dinner], index) => ({
  day: index + 1, date: dateForDay(index + 1), breakfast, lunch, dinner,
}));
const bedtimeAudio = learningContentFor('quiet-time');
const sleepPlan = Array.from({ length: periodDays }, (_, index) => {
  const day = index + 1;
  const isFriday = new Date(start + index * dayMs).getUTCDay() === 5;
  return {
    day,
    date: dateForDay(day),
    audio: isFriday ? bedtimeAudio.title : null,
    contentId: isFriday ? bedtimeAudio.id : undefined,
  };
});

const mealTask = ['每日配餐', '第1–30天按「生活干预」中的每日食谱安排三餐。'];
const bloodSugarFields = [
  { moduleId: '10', fieldRefId: 'iref_a0dbd39aa7fa', label: '空腹血糖' },
  { moduleId: '10', fieldRefId: 'iref_65d440a03651', label: '餐后2小时血糖' },
];
const executionUploads = [
  { days: bloodSugarDays, title: '血糖记录', fields: bloodSugarFields },
  { days: weeklyRecordDays, title: '饮食记录', fields: [
    { moduleId: '04', fieldRefId: 'iref_02049f3baafa', label: '漏餐频次' },
    { moduleId: '04', fieldRefId: 'iref_64a2030ba62a', label: '含糖饮料饮用量' },
  ] },
  { days: weeklyRecordDays, title: '运动干预', fields: [
    { moduleId: '05', fieldRefId: 'iref_06f1aa8b5ed3', label: '一般活动周总时长' },
  ] },
  { days: weeklyRecordDays, title: '心理支持与非医疗调理', fields: [
    { moduleId: '06', fieldRefId: 'iref_8eeb1bae644d', label: '本人心理感受' },
    { moduleId: '07', fieldRefId: 'iref_05201a69f542', label: '非医疗养生活动频次' },
  ] },
  { days: weeklyRecordDays, title: '用药提醒与健康教育', fields: [
    { moduleId: '08', fieldRefId: 'iref_717cdd72d3bd', label: '用药已执行次数' },
    { moduleId: '09', fieldRefId: 'iref_02d6bd45a30a', label: '健康知识或技能掌握情况' },
  ] },
];
const stageReview = ['阶段评估', '汇总本阶段已有的空腹血糖和餐后2小时血糖记录'];
const followupTopics = [
  ['血糖记录', '核对空腹和餐后血糖记录，了解记录和提交困难。'],
  ['生活与活动记录', '核对漏餐频次、含糖饮料饮用量和一般活动周总时长。'],
  ['近期感受与参与情况', '核对本人心理感受以及非医疗养生活动频次。'],
  ['用药与学习记录', '核对用药已执行次数、健康知识或技能掌握情况。'],
  ['阶段评估', '核对本阶段空腹和餐后血糖记录，与上期对照。'],
];
const daysInNovember = days => `11月${days.join('日、')}日`;
const fieldLabels = fields => fields.map(field => field.label);
const executionSchedule = mealPlan.flatMap(({ day, date }) => {
  const fields = executionUploads.flatMap(upload => upload.days.includes(day) ? upload.fields : []);
  const items = [];
  if (fields.length) items.push({ day, date, time: recordTime, title: '上传指标', fields, indicators: fieldLabels(fields) });
  items.push({ day, date, title: mealTask[0], description: mealTask[1] });
  if (day === 1) items.push({ day, date, time: recordTime, title: stageReview[0], description: stageReview[1], reviewFields: fieldLabels(bloodSugarFields) });
  return items;
});
const modules = [
    { title: '风险等级', icon: 'shield-o', summary: '了解本阶段血糖目标与管理安排。', details: [
      ['风险等级', '低风险'], // 样例方案的预设值，不由血糖数值计算。
      ['管理类别', '常规管理'], ['血糖目标', '空腹 7.0 mmol/L、餐后 10.0 mmol/L、HbA1c 7.0%'],
      [plannedOn(1, '15:00'), '和健管师核对本期血糖目标，确认记录时间和随访安排。'],
      [plannedOn(15, '19:00'), '提交空腹和餐后血糖记录，供健管师了解本期执行情况。'],
      [plannedOn(30, '15:00'), '随访时对照本期目标，和健管师确认下一阶段的记录重点。'],
    ] },
    { title: '生活干预', icon: 'flower-o', summary: '查看30天每日配餐和睡眠安排。', meals: mealPlan, sleepPlan, details: [
      ['饮食干预', '第1–30天按每日食谱安排早餐、午餐和晚餐。'],
    ] },
    scheduledModule('运动干预', 'guide-o', '周一看微运动视频，周三和周六安排轻松活动。', [
      scheduledContent(2, '坐着活动肩臂。', 'activity-preparation'),
      [4, '在熟悉的平坦路线上轻松散步。'],
      [7, '坐在稳固的椅子上，轻轻活动脚踝。'],
      scheduledContent(9, '在家中平坦、宽敞处走一走。', 'activity-preparation'),
      [11, '在熟悉的平坦路线上轻松散步。'],
      [14, '坐着轻轻活动手腕和手指。'],
      scheduledContent(16, '坐着放松肩部、活动手臂。', 'activity-preparation'),
      [18, '在熟悉的平坦路线上轻松散步。'],
      [21, '坐在稳固的椅子上，轻轻活动脚踝。'],
      scheduledContent(23, '在熟悉的平坦路线上轻松散步。', 'activity-preparation'),
      [25, '坐着活动手腕和肩臂，选择自己熟悉的动作。'],
      [28, '在熟悉的平坦路线上轻松散步。'],
      scheduledContent(30, '复习坐姿肩臂活动或脚踝活动，任选一项。', 'activity-preparation'),
    ]),
    scheduledModule('心理支持', 'like-o', '每周收听知心栏目，安排放松时间。', [
      [1, '电话随访时说说近期感受，和健管师约定想要的支持。', '15:00'],
      scheduledContent(4, '知心栏目', 'quiet-time'),
      scheduledContent(11, '知心栏目', 'quiet-time'),
      [15, '「情感账户」安排一次家人关怀，和家人聊一件最近开心的事。'],
      scheduledContent(18, '知心栏目', 'quiet-time'),
      scheduledContent(25, '知心栏目', 'quiet-time'),
      [30, '电话随访时一起回顾哪些内容想继续收听、还有哪些支持需要安排。', '15:00'],
    ]),
    scheduledModule('非医疗调理', 'hot-o', '核对已选服务，按约定参加养生活动。', [
      [1, '和健管师核对已选养生活动及参加方式。', '15:00'],
      [8, '查看已有预约，确认参加日期、地点和要带的物品。'],
      [15, '核对本周活动的参加方式。有预约时按本人预约时间参加。'],
      [22, '了解本期还有哪些已选服务可以预约，按需要联系健管师。'],
      [30, '随访时交流参加感受，确认下阶段想保留的活动。', '15:00'],
    ]),
    { title: '用药提醒', icon: 'clock-o', summary: '管理期内按本人已有用药时间提醒。', schedule: medicationSchedule, details: [
      ...scheduleDetails([medicationStart]),
      [`11月1日–30日 · 每天 ${medicationReminderTime}`, medicationReminderDescription],
      ...scheduleDetails([medicationEnd]),
    ] },
    scheduledModule('健康教育', 'newspaper-o', '按周学习血糖记录、配餐和随访准备。', [
      scheduledContent(1, '学会在同一份记录里区分两个时点。', 'glucose-recording'),
      scheduledContent(8, '对照当天食谱看看主食、蔬菜和蛋白质食物。', 'meal-planning'),
      scheduledContent(15, '学习怎样记活动类型、时长和当时的感受。', 'activity-recording'),
      scheduledContent(22, '了解怎么查看本人已设置的提醒时间。', 'medication-reminder-guide'),
      scheduledContent(29, '把想和健管师聊的事项列出来。', 'followup-preparation'),
    ]),
    { title: '持续监测', icon: 'chart-trending-o', summary: '按计划提交已有的空腹和餐后血糖资料。', details: [
      [plannedOn(1, '15:00'), '电话确认空腹、餐后2小时血糖的记录和上传方式。'],
      [plannedOn(1, '19:00'), '上传本期首次核对所需的空腹和餐后2小时血糖记录。'],
      [plannedOn(15, '19:00'), '上传本期中段的空腹和餐后2小时血糖记录，分别注明测量日期。'],
      [plannedOn(29, '19:00'), '上传本期末的空腹和餐后2小时血糖记录，供月底随访核对。'],
      [plannedOn(30, '15:00'), '电话核对本期上传情况，沟通测量和提交中的困难。'],
    ] },
    { title: '阶段评估', icon: 'records-o', summary: '期初整理血糖资料，期末对照回顾。', details: [
      [plannedOn(1, '19:00'), '整理期初的空腹和餐后2小时血糖资料，作为本期回顾的对照。'],
      [plannedOn(30, '15:00'), '与健管师一起回顾本期血糖变化、三餐和活动安排，确认下阶段要跟进的事项。'],
    ] },
];

const serviceCase = NV1_CASES.find(item => item.id === 'nv1-glucose');
const { intervals, nodes } = initialNv1();
const contactRule = intervals.find(item => item.tierId === serviceCase.tierId
  && item.stageId === serviceCase.stageId && item.scene === serviceCase.scene && item.diseaseId === 'all');
const contactInterval = Number(contactRule.every);
const routineFollowups = mealPlan
  .filter(({ day }) => (day - 1) % contactInterval === 0 && !phoneReviewDays.includes(day))
  .map(({ day }) => ({
    ...scheduled([day, `${contactRule.method} · 回顾近期记录和执行情况。`, contactRule.clock]),
    title: '日常随访',
  }));
const regularFollowupSummary = `每${contactRule.every}${contactRule.unit} · ${contactRule.clock} · ${contactRule.method}`;
const phaseName = NV1_STAGES.find(stage => stage.id === serviceCase.stageId).name;
const followupCadence = `${serviceCase.tierId}档 · ${phaseName} · 每${contactRule.every}${contactRule.unit}随访`;
const servicePushNodes = nodes.filter(node => node.scene === serviceCase.scene && node.stage === serviceCase.stageId
  && node.tiers.split('/').includes(serviceCase.tierId) && node.recipient === '本人' && node.status === '启用');
const weeklyLabels = ['每周日', '每周一', '每周二', '每周三', '每周四', '每周五', '每周六'];
const servicePushSchedule = servicePushNodes.flatMap(node => mealPlan
  .filter(({ date }) => weeklyLabels[new Date(date + 'T00:00:00Z').getUTCDay()] === node.time)
  .map(({ day }) => ({
    ...scheduled([day, node.content, node.clock]), title: `计划推送 · ${node.name}`,
  })));
const personalPushSchedule = [
  ...modules.flatMap(({ title, schedule = [] }) => schedule
    .filter(item => item.contentId)
    .map(item => ({ ...item, title: `计划推送 · ${title}` }))),
  ...sleepPlan.filter(night => night.contentId).map(({ date, day, contentId }) => ({
    date, day, contentId, title: '睡前推送 · 晚安电台',
  })),
];
const followupSchedule = [
  ...phoneReviewDays.map(day => ({
    ...scheduled([day, '', phoneReviewTime]), title: '电话随访', topics: followupTopics,
  })),
  ...routineFollowups,
  ...servicePushSchedule,
  ...personalPushSchedule,
].sort((a, b) => a.day - b.day || (a.time || '24:00').localeCompare(b.time || '24:00'));

export const liShufenCare = {
  title: '李淑芬高血糖30天管理方案',
  summary: '常规管理 · 方案已生效',
  period: `${startDate} 至 ${dateForDay(periodDays)}`,
  duration: periodDays,
  currentDay,
  serviceProfile: { tierId: serviceCase.tierId, stageName: phaseName },
  servicePackage: { title: '服务包', details: [['30天高血压管理包']] },
  modules,
  plans: [
    { title: '执行计划', icon: 'todo-list-o', summary: '查看30天养护安排', schedule: executionSchedule, details: [
      mealTask,
      ...executionUploads.map(({ days, title, fields }) => [title, `${daysInNovember(days)} ${recordTime} · 上传${fieldLabels(fields).join('、')}记录`]),
      [stageReview[0], `${daysInNovember([1])} ${recordTime} · ${stageReview[1]}`],
    ] },
    { title: '随访计划', icon: 'calendar-o', summary: '查看随访与推送安排', cadence: followupCadence, schedule: followupSchedule, details: [
      ['日常随访', regularFollowupSummary],
      ['电话随访', `${daysInNovember(phoneReviewDays)} ${phoneReviewTime} · 电话随访`],
      ...followupTopics,
      ...servicePushNodes.map(node => [`计划推送 · ${node.name}`, `${node.time} ${node.clock}`]),
    ] },
  ],
};

export const liShufenCareRecommendation = {
  title: '推荐健康服务包',
  name: liShufenCare.servicePackage.details[0][0],
  planTitle: liShufenCare.title,
  advice: '您这30天可以先把三件小事做顺：照每日食谱安排三餐，按约定记录空腹和餐后血糖，再给轻松活动和睡前放松留一点时间。随访时带上记录，把哪一项最难坚持告诉健管师。',
  choices: '如果您还想了解包内项目，可以先问清血管养护的院方服务内容，或了解幸福舱的使用和体验安排，再按自己的需要选择。',
  products: [
    { name: '血管养护', icon: 'shield-o', url: '', description: '医疗级服务。可在互联网医院了解服务内容及办理流程，由院方医师判断是否适合您。' },
    { name: '幸福舱', icon: 'smile-o', url: '', description: '健康设备。可先了解使用方法和体验安排，再决定是否体验或选购。' },
  ],
};
