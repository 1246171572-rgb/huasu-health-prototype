import {plus,menu,introduction} from './current-scenes.mjs';
import { standardCareCases } from '../../patient-care-approved-details.mjs';
import { CARE_ASSESSMENT_ENTRY, CARE_ENTRIES } from '../../patient-care-entries.mjs';
import { liShufenCare } from '../patient-standard-plan/li-shufen-case.mjs';
import { learningContentFor } from '../../patient-learning-content.mjs';

const care = (id, title, parent, data = {}) => ({ id: 'care-' + id, title, parent: parent && 'care-' + parent, hash: 'management', ...data });
const page = (id, title, parent, route, data) => care(id, title, parent, { component: 'PatientCarePages', route, ...data });
const click = (selector, text) => ({ click: selector, text });
const newConversation = [plus, menu('历史对话'), click('.wk-history-drawer button', '发起新对话')];
const moreActions = [plus];
const catalogActions = [];
const catalogPrepare = ({findComponent}) => {findComponent('PatientSceneShell').library=true;};
const fromCatalog = title => [{component:'PatientCarePages',method:'open',args:['assessment-reports']}];
const introActions = [];
const chatActions = [click('.care-account'), {wait: '.wk-home-opening p'}];
const planActions=[click('.care-plan-heading[role="button"]')];
const reportActions = [click('.care-plan-actions .care-plan-view', '查看报告')];
const reportCatalog = fromCatalog('健康评估');
const expandReport = click('.paper-report-image-button');
const moreModules = click('[aria-controls="care-more-modules"]');
const noPlan = {account: 'no-plan', liveOnly: true};
const calendar = (day, title) => click(`.care-calendar-date[aria-label^="11月${day}日${title}"]`);
const indicatorNames = ['糖化血红蛋白', '空腹血糖', '餐后2小时血糖'];
const standardModules = ['风险等级', '生活干预', '运动干预', '心理支持', '非医疗调理', '用药提醒', '健康教育', '持续监测', '阶段评估'];
const archivedLearning = new Set(['education-activity', 'education-reminder', 'education-followup']);

const learningPages = [
  ['life-audio', 'module-1', 'plan/care-module/1', 6, '生活干预', 'quiet-time'],
  ['movement-video', 'module-2', 'plan/care-module/2', 2, '运动干预', 'activity-preparation'],
  ['mind-audio', 'module-3', 'plan/care-module/3', 4, '心理支持', 'quiet-time'],
  ['education-glucose', 'module-6', 'plan/care-module/6', 1, '健康教育', 'glucose-recording'],
  ['education-diet', 'module-6', 'plan/care-module/6', 8, '健康教育', 'meal-planning'],
  ['education-activity', 'module-6', 'plan/care-module/6', 15, '健康教育', 'activity-recording'],
  ['education-reminder', 'module-6', 'plan/care-module/6', 22, '健康教育', 'medication-reminder-guide'],
  ['education-followup', 'module-6', 'plan/care-module/6', 29, '健康教育', 'followup-preparation'],
  ['followup-push', 'followup-plan', 'plan/followup', 1, '随访计划', 'glucose-recording'],
].map(([id, parent, route, date, module, contentId]) => {
  const item = learningContentFor(contentId);
  return page(id, item.title, parent, route, {
    archived: archivedLearning.has(id),
    status: item.typeName,
    actions: [calendar(date, module), click('.care-calendar-content-link .van-cell__title', item.title)],
    expect: item.typeName,
  });
});

export const careScreens = [
  care('home', '养护', undefined, { status: '已入组', poster: 'care-home-production-20261208', expect: '方案进展' }),
  care('new', '养护 · 未生成方案', 'home', {
    ...noPlan, status: '已登录 · 未提交基线问卷',
    note: '您还未生成标准方案，请填写基线问卷完成评估获取标准方案', expect: '请填写健康问卷',
  }),
  page('questionnaire', '健康病史', 'new', 'member/archive/history', {
    ...noPlan, entryLabel: '请填写健康问卷', expect: '保存病史',
  }),
  care('assessment-pending', '养护 · 待评估', 'new', {
    mapOnly: true, status: '已提交基线问卷 · 暂无本人评估报告',
    note: '保存健康病史后回到养护。点击【生成评估报告】立即开始生成。',
  }),
  page('assessment-entry', '健康评估', 'assessment-pending', CARE_ASSESSMENT_ENTRY, {
    mapOnly: true, entryLabel: '生成评估报告', note: '显示生成进度。报告保存成功后自动返回养护，生成失败时可重试。',
  }),
  care('generation-pending', '养护 · 待生成方案', 'assessment-entry', {
    mapOnly: true, status: '问卷与本人评估报告已保存',
    note: '报告保存成功后自动返回养护，显示【请生成标准方案】。',
  }),
  care('constitution', '养护 · 已生成推荐方案', 'generation-pending', {
    mapOnly: true, status: '本人推荐方案', entryLabel: '请生成标准方案', note: '生成成功后，养护页显示推荐方案卡片。',
  }),
  care('constitution-method', '推荐方案详情', 'constitution', {
    mapOnly: true, entryLabel: '查看推荐方案', note: '从养护页的推荐方案卡片打开详情。',
  }),
  care('history-home', '养护', 'home', { status:'已审核',patientId:'pc-demo-hyperuricemia',expect:'已审核' }),
  page('history', '方案历史', 'history-home', 'plan-versions', { patientId: 'pc-demo-hyperuricemia', expect: '已出组' }),
  ...[['contents', '方案内容'], ['execution', '执行计划'], ['followup', '随访计划']].map(([id, title]) =>
    page('history-' + id, title, 'history', ['plan-versions', 'plan-versions/' + id],
      { status: '历史方案', patientId: 'pc-demo-hyperuricemia', expect: id === 'contents' ? '方案内容' : title + '日历' })),

  care('history-drawer', '历史对话', 'home', {
    status: '侧边弹框', actions: [plus,menu('历史对话')], expect: '发起新对话',
  }),
  care('new-conversation', '发起新对话', 'history-drawer', {
    hash:'chat/care',actions: [], expect: '返回养护首页',
  }),
  care('plus', '养护菜单', 'new-conversation', {
    status: '加号弹框', actions: moreActions, expect: '历史对话',
  }),
  care('chat', 'AI健康管家', 'home', {
    status: 'AI对话', actions: [...chatActions, {wait: '.wk-home-opening p'}], expect: '随时陪你聊聊健康',
  }),
  care('chat-attachment', '添加资料', 'chat', {
    status: '弹框', actions: [...chatActions, click('.wk-surface [aria-label="添加资料"]:not(:disabled)')], expect: '相册',
  }),
  care('chat-voice', '养护对话', 'chat', {
    status: '语音输入', actions: [...chatActions, click('.wk-surface [aria-label="语音输入"]')], expect: '按住 说话',
  }),
  care('catalog', '全部功能', 'plus', {
    status: '底部弹框',prepare:catalogPrepare, actions: catalogActions, expect: '健康评估',
  }),
  care('intro', '产品介绍', 'plus', {hash:'chat/care',prepare:introduction('care'), actions: [], expect: '查看方案'}),
  ...CARE_ENTRIES.slice(1).map(item => care('intro-' + item.id, item.label, 'intro', {
    archived: true, status: '介绍卡片', hash:'chat/care',prepare:introduction('care'), actions: [...introActions, click('.care-feature-cards .van-tab', item.label)], expect: item.label,
  })),

  care('modules-expanded', '养护快捷入口', 'home', {
    status: '更多展开', actions: [moreModules, {wait:'#care-more-modules'}], expect: '心理',
  }),
  care('cases-expanded', '标准方案目录', 'new', {
    ...noPlan, status: '养护页内 · 全部9类', note: '无方案的三个状态均在顶部提示下方直接展示全部卡片。', expect: '高血压',
  }),
  care('plan', '方案内容', 'home', { status: '本人方案', actions: planActions, expect: '风险等级' }),
  ...liShufenCare.modules.map((module, index) => page('module-' + index, module.title, 'plan',
    ['plan/contents', 'plan/care-module/' + index], { expect: module.title, poster: index === 8 ? 'care-module-8-current' : undefined })),
  page('life-date', '生活干预日历', 'module-1', 'plan/care-module/1', {
    status: '点选日期', actions: [calendar(6, '生活干预')], expect: '食谱',
  }),
  page('movement-no-schedule', '运动干预日历', 'module-2', 'plan/care-module/2', {
    status: '当天暂无安排', actions: [calendar(1, '运动干预')], expect: '当天暂无安排',
  }),
  ...learningPages,
  page('execution', '执行计划', 'home', 'plan/execution', { expect: '执行计划日历' }),
  page('execution-upload', '执行计划日历', 'execution', 'plan/execution', {
    status: '有指标需上传', actions: [calendar(15, '执行计划')], expect: '上传指标',
  }),
  page('execution-collapse', '执行计划日历', 'execution', 'plan/execution', {
    archived: true, status: '收起当日安排', actions: [click('.care-calendar-detail .van-collapse-item__title')], expect: '服务起始日期',
  }),
  page('followup-plan', '随访计划', 'home', 'plan/followup', { expect: '随访计划日历' }),
  page('followup-phone', '随访计划日历', 'followup-plan', 'plan/followup', {
    status: '电话随访安排', actions: [calendar(1, '随访计划')], expect: '电话随访',
  }),
  care('report-list','评估报告','home',{component:'PatientCarePages',route:'assessment-reports',expect:'健康评估报告'}),
  ...[
    ['health','健康评估报告','report-list','health'],
    ['first','健康评估报告正文','report-health','health'],
    ['comparison','对比报告','report-health','health'],
    ['weekly','周报月报','report-list','cycle'],
    ['monthly','月报','report-weekly','cycle'],
    ['weekly-detail','健康周报正文','report-weekly','cycle'],
    ['monthly-detail','健康月报正文','report-monthly','cycle'],
    ['phase','阶段性评估','report-list','stage'],
    ['phase-detail','阶段性评估正文','report-phase','stage'],
    ['detections','检测报告','report-list','detection'],
    ['robot','机器人检测','report-detections','detection'],
    ['constitution-detail','体质检测报告正文','report-detections','detection'],
    ['robot-detail','机器人检测报告正文','report-robot','detection'],
  ].map(([id,title,parent,category])=>page('report-'+id,title,parent,'assessment-reports/'+category)),
  care('score','评估报告','home',{component:'PatientCarePages',route:'assessment-reports',expect:'健康评估报告'}),
  care('score-report-share','放大查看报告','report-first'),
  care('score-share', '晒晒我的进步', 'home', {
    archived: true, status: '分享弹框', actions: [click('.care-share-link')], expect: '评估日期',
  }),
  care('history-medical', '健康病史', 'home', {
    actions: [click('.care-plan-actions .care-plan-view', '健康病史')], expect: '健康诉求与病史',
  }),

  ...indicatorNames.map((label, index) => care('metric-history-' + index, label + '记录', 'home', {
    archived: true,
    actions: [click('.care-trend-tabs .van-tab', label), click('.care-trend-card .care-text-link', '查看记录')],
    expect: label + '记录',
  })),
  care('metric-share', '分享预览', 'home', {
    archived: true, status: '指标变化弹框', actions: [click('.care-trend-tabs .van-tab', '空腹血糖'), click('.care-trend-panel:not([inert]) .care-trend-comparison button')], expect: '分享预览',
  }),

  page('recommended', '推荐健康服务包', 'home', 'care-package/recommended', { expect: '服务包内项目' }),
  page('recommended-unavailable', '互联网医院购买入口', 'recommended', 'care-package/recommended', {
    status: '弹框', actions: [click('.care-recommendation button[aria-label^="前往互联网医院购买"]')], expect: '互联网医院的购买入口暂未开放',
  }),
  care('rights','服务包','home',{component:'PatientCarePages',route:'care-rights',
    status: '有已购服务包', poster: 'care-rights-li',
    actions:[],expect:'付款状态',
  }),
  care('from-chat', '方案内容', 'intro', {hash:'chat/care',prepare:introduction('care'),
    status: '从养护对话打开', actions: [...introActions, click('.care-feature-cards button', '查看方案')],
    expect: '返回对话',
  }),

  ...standardCareCases.map(item => care('standard-' + item.id, item.name, 'cases-expanded', {
    ...noPlan, status: 'PC 标准模板', hash: 'standard-plan/' + item.id, expect: item.name + '标准方案',
  })),
  page('standard-review-example', '体质管理30天', 'constitution-method', 'care-standard/constitution', {
    status: '推荐方案参考页', entryLabel: '查看标准方案', poster: 'care-standard-constitution', expect: '体质管理30天',
  }),
  ...standardModules.map((title, index) => page('standard-module-' + index, title, 'standard-review-example',
    ['care-standard/constitution', 'care-standard/constitution/' + index], { expect: title, poster: index === 0 ? 'care-standard-module-0-current' : undefined })),
  ...[['assessment', '健康评估'], ['indicators', '全部指标'], ['execution', '执行计划'], ['followup', '随访计划']].map(([id, title]) =>
    page('standard-' + id, title, 'standard-review-example', ['care-standard/constitution', 'care-standard/constitution/' + id], { expect: title })),
  page('standard-suggested-service', '商城', 'standard-review-example', 'care-standard/constitution', {
    status: '从建议服务包打开', actions: [click('.care-detail-popup .van-cell__title', '建议服务包')], expect: '返回方案',
  }),
];

import {headerScreens} from './current-scenes.mjs';
careScreens.push(...headerScreens('care','management','care-home','care-chat'));
