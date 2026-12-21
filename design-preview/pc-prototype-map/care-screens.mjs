import {PC_CLIENT_WORKSPACE_TABS} from '../../pc-client-workspace.mjs';
import {PC_PLAN_PREVIEW_SECTIONS} from '../../pc-plan-preview-layout.mjs';

const customer = 'mobile-diabetes-preview';
const workspace = 'client/' + customer;
const customerRow = 'tr[data-ui-customer-id="' + customer + '"]';
const click = (selector, text) => ({click: selector, ...(text ? {text} : {})});

const customerTab = path => 'pc-client-' + path.split('/').at(-1);
const clientTabs = PC_CLIENT_WORKSPACE_TABS.filter(([path]) => path !== 'details')
 .map(([path, title]) => ({
  id: customerTab(path), title, parent: 'pc-client-detail', route: workspace + '/' + path,
  transition: title, expect: path === 'framework/favorites' ? '收藏记录' : '李淑芬',
  ...(path === 'framework/favorites' ? {role: 'manager'} : {}),
 }));

const schedulePreviews = PC_PLAN_PREVIEW_SECTIONS.filter(([kind]) => kind !== 'plan')
 .map(([kind, title]) => ({
  id: 'pc-client-plan-' + kind, title, parent: 'pc-client-plan-preview',
  route: workspace + '/plan/preview?preview=' + kind, transition: title, expect: title,
 }));

function openDialog(id, title, parent, selector, expect = title, transition = '详情'){
 return {id, title, parent, steps: [click(selector)], expect, transition, scope: '#modal-root [role="dialog"]'};
}

export const careScreens = [
 {
  id: 'pc-client-new', title: '新增客户 · 基本信息建档', parent: 'clients',
  route: 'clients/new', transition: '新增客户', expect: '创建基本档案',
 },
 {
  id: 'pc-client-detail', title: '客户详情 · 基线档案', parent: 'clients',
  route: workspace + '/details', transition: '客户详情', expect: '病种基线档案',
 },
 {
  id: 'pc-client-basic-info', title: '基本信息', parent: 'pc-client-detail',
  route: workspace + '/basic-info', transition: '基本信息', expect: '基本信息',
 },
 openDialog('pc-client-baseline-history', '历史基线档案', 'pc-client-detail', '[data-baseline-action="history"]', '历史基线档案', '历史基线档案'),
 openDialog('pc-client-baseline-enrollment', '入组基线档案', 'pc-client-baseline-history', '[data-baseline-history-view]', '入组基线档案', '查看'),
 {
  id: 'pc-client-plan-preview', title: '方案预览 · 基线调研表', parent: 'clients',
  route: workspace + '/plan/preview', transition: '方案预览', expect: '基线调研表',
 },
 ...schedulePreviews,
 ...clientTabs,
 openDialog('pc-client-log', '操作日志', 'clients', '[data-act="pc-client-operation-log"][data-pid="' + customer + '"]', '操作日志', '操作日志'),
 openDialog('pc-client-report-record', '报告附件详情', 'pc-client-reports', '[data-pc-proto-client="view"][data-kind="reports"][data-customer="' + customer + '"]', '报告名称'),
 openDialog('pc-client-report-new', '新增报告', 'pc-client-reports', '[data-pc-proto-client="edit"][data-kind="reports"][data-record=""]', '报告名称', '新增报告'),
 openDialog('pc-client-execution-item', '执行事项详情', 'pc-client-execution', '[data-execution-plan="detail"][data-pid="' + customer + '"]', '执行节点', '执行事项'),
 openDialog('pc-client-checkin-record', '打卡记录详情', 'pc-client-checkins', '[data-pc-proto-client="checkin-view"][data-customer="' + customer + '"]'),
 openDialog('pc-client-followup-new', '新增随访记录', 'pc-client-followups', '[data-client-followup="new"][data-pid="' + customer + '"]', '实际随访时间', '新增随访记录'),
 openDialog('pc-client-followup-history', '实际随访记录', 'pc-client-followups', '[data-client-followup="view"][data-pid="' + customer + '"]', '实际随访记录', '记录'),
 openDialog('pc-client-assessment-record', '评估详情', 'pc-client-assessment', '[data-assessment-action="details"]', '评估信息'),
 openDialog('pc-client-points-detail', '积分变动详情', 'pc-client-points', '[data-point-ledger="detail"][data-pid="' + customer + '"]'),
 openDialog('pc-client-rights-detail', '权益详情', 'pc-client-rights', '[data-pc-proto-client="view"][data-kind="rights"][data-customer="' + customer + '"]', '权益'),
 openDialog('pc-client-team-detail', '服务团队成员详情', 'pc-client-team', '[data-pc-proto-client="view"][data-kind="team"][data-customer="' + customer + '"]', '服务职责'),

 {...openDialog('pc-client-bindings', '绑定设备', 'pc-client-devices', '[data-current-ui="bindings"][data-pid="' + customer + '"]', '设备绑定记录', '绑定设备'), role: 'manager'},
 openDialog('pc-client-binding-detail', '绑定详情', 'pc-client-bindings', '#modal-root [data-current-ui="binding-detail"]', '绑定账号', '详情'),
 openDialog('pc-client-binding-new', '新增绑定设备', 'pc-client-bindings', '#modal-root [data-current-ui="binding-add"]', '设备类型', '新增绑定设备'),
 openDialog('pc-client-binding-authorize', '授权更换设备', 'pc-client-bindings', '#modal-root [data-current-ui="binding-authorize"]', '是否授权更换此设备', '授权更换'),
 openDialog('pc-client-binding-unbind', '解绑设备', 'pc-client-bindings', '#modal-root [data-current-ui="binding-unbind"]', '历史绑定和检测记录保留', '解绑'),

 openDialog('pc-appointment-detail', '预约详情', 'clients/appointments', customerRow + ' [data-customer-activity-record]'),
 openDialog('pc-redemption-detail', '核销详情', 'clients/redemptions', customerRow + ' [data-customer-activity-record]'),
 openDialog('pc-client-tag-detail', '标签分组详情', 'clients/tags', '[data-client-tag-action="view"]'),
 openDialog('pc-client-tag-new', '新增标签分组', 'clients/tags', '[data-client-tag-action="edit"][data-id=""]', '分组名称', '新增分组'),

 {
  id: 'pc-plan-cycle-record', title: '方案记录', parent: 'care/plan',
  route: 'care/record/' + customer + '/C-MOBILE-DIABETES-20261001',
  transition: '周期记录', expect: '李淑芬 · 方案记录',
 },
 openDialog('pc-execution-new', '新增记录', 'execution/patients', '[data-proto-execution="choose-kind"]', '记录类型', '新增记录'),
 openDialog('pc-execution-new-form', '执行事项与实际记录', 'pc-execution-new', '[data-proto-execution="confirm-kind"]', '执行安排', '继续'),
 openDialog('pc-followup-new', '新增记录', 'followups/today', '[data-proto-execution="choose-kind"]', '记录类型', '新增记录'),
 openDialog('pc-management-assessment-detail', '综合评估报告详情', 'assessments/stage?nav=enrollment', 'tr[data-ui-customer-id="pc-demo-bp"] [data-assessment-action="details"]', '评估信息'),
 ...[['health', '健康评估报告'], ['cycle', '周报月报'], ['stage', '阶段性评估'], ['detection', '检测报告']].map(([category, title]) => ({
  id: 'pc-report-category-' + category, title, parent: 'assessments?nav=reports',
  steps: [click('[aria-label="报告分类"] a[href$="reportCategory=' + category + '"]', title)],
  expect: title, transition: title,
 })),
 openDialog('pc-comprehensive-report-detail', '综合评估报告详情', 'pc-report-category-health', customerRow + ' [data-assessment-action="details"]', '评估'),
 ...[['cycle', '周报月报正文'], ['stage', '阶段性评估正文'], ['detection', '检测报告正文']].map(([category, title]) =>
  openDialog('pc-report-preview-' + category, title, 'pc-report-category-' + category, '[data-pc-report-preview]', null, '查看报告')),

 ...[
  ['robots', '机器人检测报告'],
  ['tongue', '舌诊报告'],
 ].map(([kind, title]) => ({
  id: 'pc-detection-report-' + kind, title, parent: 'execution/detections/' + kind + '?nav=reports',
  steps: [click(customerRow + ' a[href*="reportId="]', '查看报告')],
  expect: '返回报告列表', transition: '查看报告', scope: '.integrated-report',
 })),
 ...['watches', 'rings'].map(kind =>
  openDialog('pc-detection-detail-' + kind, '设备采集记录', 'execution/detections/' + kind + '?nav=reports',
   customerRow + ' [data-smart-detection-detail]', '指标项', '详细信息')),
];
