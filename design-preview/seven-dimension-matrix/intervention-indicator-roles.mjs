const nutrition = {
  食盐摄入量: ['反馈三餐和外食情况，按方案记录食盐摄入量。', '用盐记录、外食选餐和已定配餐中的食材替换'],
  饮酒频次: ['按本人实际情况反馈本期饮酒次数和用餐场景。', '饮酒频次的记录口径'],
};

function nutritionRoles(label) {
  const [customer, questions] = nutrition[label];
  const mealFocus = label === '食盐摄入量' ? '，说明日常烹调和外食的选餐安排' : '';
  return {
    customer,
    specialist: `真人营养师提供配餐方案${mealFocus}。`,
    specialistAgent: `营养师智能体参照已定配餐解答${questions}相关问题。`,
    serviceAgent: `客服智能体推送配餐图和营养师口播，跟进${label}反馈。`,
    serviceHuman: `人工客服跟进饮食依从性，联系反复漏记或执行困难的客户。`,
    managerHuman: `真人健管师核对${label}记录，确认是否需要真人营养师跟进。`,
  };
}

function motionRoles(label) {
  return {
    customer: `按已选活动安排完成可做的事项，反馈${label}。`,
    specialist: '真人健管师明确个人已有的日常活动安排和反馈要求。',
    specialistAgent: `健管师智能体解释${label}如何填写，汇总已有活动和打卡。`,
    serviceAgent: '客服智能体发送已选微运动内容或打卡回顾，催收日常反馈。',
    serviceHuman: '人工客服跟进反复未执行或不会提交的客户。',
    managerHuman: '真人健管师回顾执行困难，确认后续日常活动安排。',
  };
}

function emotionRoles(label) {
  return {
    customer: `按本人意愿反馈${label}和希望获得的支持。`,
    specialist: '真人健管师按本人意愿确认非医疗关怀内容及联系安排。',
    specialistAgent: `健管师智能体归纳本人填写的${label}和支持需求。`,
    serviceAgent: '客服智能体推送已选知心栏目或家庭关怀内容，记录联系意愿。',
    serviceHuman: '人工客服跟进本人请求的真人沟通，协调关怀服务。',
    managerHuman: '真人健管师确认后续支持及是否需要衔接外部专业服务。',
  };
}

function lifestyleRoles(label) {
  return {
    customer: `按已确认方案反馈${label}、发生时间及记录困难。`,
    specialist: `真人健管师确认${label}的记录方式和本人需要的生活支持。`,
    specialistAgent: `健管师智能体解答${label}记录问题，整理已有反馈。`,
    serviceAgent: `客服智能体提醒按约定反馈${label}，登记提交问题。`,
    serviceHuman: '人工客服跟进反复漏记或无法完成记录的情况。',
    managerHuman: '真人健管师核对具体困难，确认后续生活安排。',
  };
}

const moduleRoles = {
  '03': label => ({
    customer: `按本期安排补充${label}的已有资料，反馈执行条件。`,
    specialist: `真人健管师核对已有${label}资料，明确本期记录和联系安排。`,
    specialistAgent: `健管师智能体整理${label}的来源、时间和缺项。`,
    serviceAgent: '客服智能体推送已确认的管理安排，跟进资料反馈。',
    serviceHuman: '人工客服处理未回复、预约冲突或改期需求。',
    managerHuman: '真人健管师确认服务安排。有医学判断需求时衔接外部真人医生。',
  }),
  '07': label => ({
    customer: `按约参与已选非医疗养生活动，反馈实际${label}和体验。`,
    specialist: '真人健管师确认已选服务项目、参与说明和记录要求。',
    specialistAgent: `健管师智能体汇总已记录的${label}和客户反馈。`,
    serviceAgent: '客服智能体发送预约或到店提醒，跟进参与反馈。',
    serviceHuman: '人工客服跟进持续未参加、改期及服务异常。',
    managerHuman: '真人健管师回顾履约困难和本人需求，确认后续服务安排。',
  }),
  '08': label => ({
    customer: `按外部医生已有安排执行时，如实反馈${label}。`,
    specialist: '真人健管师核对既有用药安排的来源、联系信息和记录口径。',
    specialistAgent: `健管师智能体汇总${label}、漏记情况和待向医生核对的问题。`,
    serviceAgent: '客服智能体按已确认安排发提醒，跟进实际执行反馈。',
    serviceHuman: '人工客服联系反复未反馈或需要协助对接外部医生的客户。',
    managerHuman: '真人健管师核对记录冲突，将用药疑问衔接给外部真人医生。',
  }),
  '09': label => ({
    customer: `查看已安排的科普内容，按约定反馈${label}。`,
    specialist: '真人健管师选定适用的非医疗健康教育内容与反馈要求。',
    specialistAgent: `健管师智能体答复已选科普内容中的常见问题，汇总${label}。`,
    serviceAgent: '客服智能体推送教育内容，跟进阅读或学习反馈。',
    serviceHuman: '人工客服跟进持续未完成或阅读播放困难的客户。',
    managerHuman: '真人健管师确认需要补讲的内容和后续安排。',
  }),
  '10': label => ({
    customer: `按计划提交${label}的原始测量、已有报告或本人反馈。`,
    specialist: `真人健管师确认${label}的记录来源、周期和随访联系安排。`,
    specialistAgent: `健管师智能体整理${label}记录的时间、来源、缺项和已有变化。`,
    serviceAgent: `客服智能体发送${label}记录提醒，跟进提交和设备使用反馈。`,
    serviceHuman: '人工客服联系持续漏传、设备使用困难或未能完成记录的客户。',
    managerHuman: '真人健管师核对来源与随访记录。需要医学判断时衔接外部真人医生。',
  }),
  '11': label => ({
    customer: `补充本期${label}的实际记录、已有资料或执行反馈。`,
    specialist: `真人健管师确认阶段回顾所需的${label}来源与整理范围。`,
    specialistAgent: `健管师智能体用已有${label}记录对照基线和前期，起草管理总结。`,
    serviceAgent: '客服智能体提醒补充阶段资料，推送已经确认的对客内容。',
    serviceHuman: '人工客服联系缺少阶段反馈或提出沟通需求的客户。',
    managerHuman: '真人健管师确认阶段报告与后续安排。需要医学判断时衔接外部真人医生。',
  }),
};

export function hypertensionIndicatorResponsibilities(categoryId, label) {
  if (categoryId === '04' && Object.hasOwn(nutrition, label)) return nutritionRoles(label);
  if (categoryId === '05') return motionRoles(label);
  if (categoryId === '06') return emotionRoles(label);
  return moduleRoles[categoryId]?.(label) || lifestyleRoles(label);
}
