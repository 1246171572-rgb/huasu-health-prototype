import {standardCareCases} from '../../patient-care-approved-details.mjs';
import {MEMBER_ACTIONS} from '../../patient-mine-entries.mjs';
import {WENKANG_DEVICE_SAMPLES, WENKANG_DETECTION_DIRECTIONS} from '../../patient-wenkang-catalogue.mjs';

const sampleQuestions = [
  {text: '需不需要帮您创建一份健康报告？', answer: '好，帮我创建一份健康报告。'},
  {text: '有新的体检报告，要一起看看吗？', answer: '我想看看自己的体检报告。'},
  {text: '想体验一下智能机器人检测吗？', answer: '我想了解智能机器人检测。'},
];

// The opening and dialogue copy come from the approved 问康 wireframe.
const sampleWelcome = {
  opening: '健康上的事，我们慢慢聊。',
  reminder_title: '日常活动，循序渐进',
  reminder_summary: '今天的生活起居小提醒',
  questions: sampleQuestions,
};
const introMessage = {
  role: 'assistant',
  text: '我可以陪您整理健康资料、了解日常安排。您可以左右切换看看，想了解哪一项，就点卡片里的入口。',
  productIntro: true,
};
const simpleExchange = [
  {role: 'user', text: '我想聊聊最近的睡眠。'},
  {role: 'assistant', text: '可以呀，最近是入睡比较晚，还是夜里容易醒？您慢慢说，我听着。'},
];
const detectionExchange = [
  {role: 'user', text: '我想了解智能机器人检测。'},
  {role: 'assistant', text: '可以呀，点开这张“智能检测”卡片，就能看看支持的设备和检测入口。', route: 'devices'},
];
const track = selector => ({click: selector});
const button = (selector, text) => ({click: selector, text});
const fill = (selector, value) => ({fill: selector, value});
const shortcutLabel = route => MEMBER_ACTIONS.find(item => item.route === route).label;
const shortcut = route => button('#wk-home-shortcut-rail button', shortcutLabel(route));
const rootState = app => app._vnode.component.setupState;
const welcome = ({app}) => { rootState(app).chatWelcome = sampleWelcome; };
const conversation = messages => context => {
  welcome(context);
  rootState(context.app).chatMessages = messages.map(message => ({...message}));
};
const feature = (route, options = {}) => ({
  component: 'PatientWenkangChat', method: 'openHealthPage', route,
  prepare: conversation(simpleExchange),
  ...options,
});
const activate = route => context => {
  conversation(simpleExchange)(context);
  context.findComponent('PatientWenkangChat').ctx.dialogueAdapter.activate({route});
};
const intro = conversation([introMessage]);
const detection = conversation(detectionExchange);
const withBoundDevices = prepare => context => {
  prepare(context);
  const state = rootState(context.app);
  state.patient = {...state.patient, devices: WENKANG_DEVICE_SAMPLES.filter(device => device.associated)};
};
const more = track('.wk-menu-header button[aria-label="打开加号菜单"]');
const history = track('.wk-menu-header button[aria-label="打开加号菜单"]');
const historyActions=[history,button('.wk-plus-menu button','历史对话')];
const selectDetection = item => ({component: 'PatientHealthDetection', method: 'select', args: [item]});
const functionsPanel = context => {
  intro(context);
  context.findComponent('PatientSceneShell').library = true;
};
const constitutionShortcut = shortcut('member/constitution');

export const wenkangScreens = [
  {id: 'wk-home', title: '问康', hash: 'home', poster: 'wk-home-production-20261208', prepare: welcome, expect: '随时陪你聊聊健康'},
  {id: 'wk-home-visitor', title: '问康', status: '访客', parent: 'wk-home', account: 'visitor', prepare: welcome,
    expect: '随时陪你聊聊健康'},
  {id: 'wk-home-signed-out', title: '问康', status: '已注册未登录', parent: 'wk-home', account: 'signed-out',
    prepare: welcome, expect: '随时陪你聊聊健康'},

  ...[
    ['archive', 'member/archive', '我的个人资料'],
    ['reports', 'member/reports', '健康检测机器人'],
    ['metrics', 'member/metrics', '设备采集'],
    ['assessment','member/assessment','当前报告'],
    ['care', 'management', '标准方案案例'],
    ['medication', 'member/medication', '已有用药安排'],
    ['conditioning', 'member/conditioning', '活动与休息'],
  ].map(([id, route, expect]) => ({
    id: 'wk-shortcut-' + id, title: shortcutLabel(route), parent: 'wk-home',
    prepare: welcome, actions: [shortcut(route)], expect,
  })),
  {id: 'wk-shortcut-register', title: '基本信息建档', status: '访客', parent: 'wk-home-visitor',
    account: 'visitor', prepare: welcome, actions: [shortcut('member/archive')], expect: '同意用于基本信息建档'},
  {id: 'wk-shortcut-login', title: '登录', status: '已注册未登录', parent: 'wk-home-signed-out',
    account: 'signed-out', prepare: welcome, actions: [shortcut('member/archive')], expect: '进入账号'},

  {id: 'wk-typing', title: '文字输入', parent: 'wk-home', archived: true, prepare: context => {
    welcome(context);
    rootState(context.app).chatInput = simpleExchange[0].text;
  }},
  {id: 'wk-dialogue', title: '问康对话', parent: 'wk-home', prepare: conversation(simpleExchange),
    expect: '还是夜里容易醒'},
  {id: 'wk-voice', title: '语音输入', parent: 'wk-home', prepare: welcome,
    actions: [track('.wk-input-dock button[aria-label="语音输入"]')], expect: '按住 说话'},
  {id: 'wk-call', title: 'AI健康管家 · 语音通话', status: '弹框', parent: 'wk-home', prepare: welcome,
    actions: [track('.wk-start .ps-portrait')], expect: '语音通话暂未连接'},
  {id: 'wk-attach', title: '添加资料', status: '弹框', parent: 'wk-home', prepare: context => {
    welcome(context);
    context.findComponent('PatientWenkangInput').attachments = true;
  }, expect: '添加资料'},

  {id: 'wk-history-empty', title: '历史对话', status: '暂无历史对话', parent: 'wk-home-visitor', account: 'visitor',
    prepare: welcome, actions: historyActions, expect: '暂无历史对话'},
  {id: 'wk-history', title: '历史对话', status: '已有记录', parent: 'wk-home',
    prepare: welcome, actions: historyActions, expect: '上传体检报告'},
  {id: 'wk-history-dialogue', title: '历史对话内容', parent: 'wk-history',
    prepare: welcome, actions: [...historyActions, button('.wk-history-drawer .van-cell__title', '上传体检报告')],
    expect: '纸质报告也能拍照吗'},

  {id: 'wk-more', title: '问康菜单', status: '弹框', parent: 'wk-home',
    prepare: welcome, actions: [more], expect: '立即分享'},
  {id: 'wk-share', title: '分享问康', status: '弹框', parent: 'wk-more',
    prepare: welcome, actions: [more, button('.wk-plus-menu button', '立即分享')], expect: '分享问康'},
  {id: 'wk-scan', title: '扫一扫', parent: 'wk-more', prepare: context => {
    welcome(context);
    context.findComponent('PatientChatPlus').scanning = true;
  }, expect: '扫一扫'},
  {id: 'wk-product-intro', title: '产品介绍', parent: 'wk-more', prepare: intro, expect: '更多功能'},
  {id: 'wk-all-functions', title: '全部功能', status: '弹框', parent: 'wk-product-intro',
    prepare: functionsPanel, expect: '查看健康报告'},
  {id: 'wk-function-search', title: '搜索功能', status: '未找到相关功能', parent: 'wk-all-functions', archived: true,
    prepare: functionsPanel, actions: [fill('.ps-sheet input', '家庭相册')],
    expect: '未找到相关功能'},

  {id: 'wk-profile-start', title: '对话建档', status: '未建档', parent: 'wk-home-visitor', account: 'visitor',
    prepare: activate('intake'), expect: '基本信息建档'},
  {id: 'wk-profile-read', title: '基本信息建档', status: '已建档 · 查阅', parent: 'wk-product-intro',
    prepare: activate('intake'), expect: '李淑芬'},
  {id: 'wk-baseline-edit', title: '健康病史', status: '填写', parent: 'wk-product-intro', account: 'no-plan', liveOnly: true,
    entryLabel: '基线问卷', prepare: activate('questionnaire'), expect: '保存病史'},
  {id: 'wk-baseline-read', title: '健康病史', status: '已入组 · 查阅', parent: 'wk-baseline-edit', liveOnly: true,
    prepare: activate('questionnaire'), expect: '健康诉求与病史'},
  {id: 'wk-baseline-detail', title: '健康病史', parent: 'wk-baseline-read', liveOnly: true, archived: true,
    prepare: activate('questionnaire'), expect: '健康诉求与病史'},
  {id: 'wk-self-assessment', title: '综合分析', status: '本人报告', parent: 'wk-baseline-read',
    poster: 'wk-self-assessment-current', prepare: activate('health-report'), expect:'当前报告'},
  {id:'wk-self-assessment-empty',archived:true, title: '综合分析', status: '暂无自测报告', parent: 'wk-self-assessment',
    prepare: context => {
      activate('health-report')(context);
      const state = rootState(context.app);
      state.patient = {...state.patient, clientSelfAssessment: null};
    }, expect: '暂无自测报告'},

  {id:'wk-capture',title:'上传报告',parent:'wk-product-intro',prepare:activate('capture'),expect:'健康检测机器人'},
  {id:'wk-capture-category',title:'血糖报告',parent:'wk-capture',route:['member/reports','member/reports/medical/blood-glucose'],expect:'报告记录'},
  {id:'wk-capture-selected',title:'上传医学报告',parent:'wk-capture-category',route:['member/reports','member/reports/medical/blood-glucose','member/reports/edit/new/blood-glucose'],expect:'确认上传'},
  {id: 'wk-report-list', title: '我的报告', parent: 'wk-capture', ...feature('reports'), expect: '我的报告'},
  {id: 'wk-report-list-empty', title: '我的报告', status: '暂无报告记录', parent: 'wk-report-list',
    account: 'no-plan', ...feature('reports'), expect: '暂无报告记录'},
  {id: 'wk-report-exam', title: '已有体检与糖化检验报告', parent: 'wk-report-list',
    ...feature(['reports', 'report/exam']), expect: '已有体检与糖化检验报告'},
  {id: 'wk-report-tongue', title: '舌象资料报告', parent: 'wk-report-list',
    ...feature(['reports', 'report/tongue']), expect: '舌'},
  {id: 'wk-report-constitution', title: '体质检测资料', parent: 'wk-report-list',
    ...feature(['reports', 'report/constitution']), expect: '体质资料记录'},

  {id: 'wk-detection-cards', title: '健康检测', status: '对话卡片', parent: 'wk-product-intro',
    prepare: detection, expect: '线下检测机器人'},
  ...WENKANG_DEVICE_SAMPLES.map(device => ({
    id: 'wk-detection-card-' + device.id, title: device.name, status: '对话卡片', parent: 'wk-detection-cards',
    archived: ['ring', 'bp'].includes(device.id),
    prepare: detection, actions: [
      selectDetection({route: 'devices/' + device.id}),
      {wait: '[data-health-view="devices/' + device.id + '"] .wk-health-detail'},
    ],
    expect: '返回设备列表',
  })),
  {id: 'wk-detection-catalogue', title: '智能检测', status: '设备目录', parent: 'wk-detection-cards',
    ...feature('devices'), expect: '选择本人已有设备'},
  ...WENKANG_DEVICE_SAMPLES.map(device => ({
    id: 'wk-device-' + device.id, title: device.name, status: '设备详情', parent: 'wk-detection-card-' + device.id,
    archived: ['ring', 'bp', 'watch'].includes(device.id),
    ...feature(['devices', 'devices/' + device.id]), expect: '已有健康记录',
  })),
  {id: 'wk-detection-measure', title: '开始设备检测', status: '弹框', parent: 'wk-detection-card-glucose',
    prepare: withBoundDevices(detection),
    actions: [selectDetection({route: 'devices/glucose'}), selectDetection({action: 'measure'})],
    expect: '设备尚未连接'},
  {id: 'wk-device-purchase-not-configured', title: '对应商品尚未配置', status: '弹框', parent: 'wk-detection-card-watch',
    prepare: detection, actions: [selectDetection({route: 'devices/watch'}), selectDetection({action: 'buy'})],
    expect: '对应商品尚未配置'},
  {id: 'wk-owned-devices', title: '我已绑定的设备', status: '已有设备', parent: 'wk-detection-catalogue', archived: true,
    ...feature('my-devices', {prepare: withBoundDevices(conversation(simpleExchange))}), expect: '已绑定'},
  {id: 'wk-owned-devices-empty', title: '我已绑定的设备', status: '未绑定', parent: 'wk-owned-devices', archived: true, account: 'no-plan',
    ...feature('my-devices'), expect: '暂无已绑定设备'},
  {id: 'wk-owned-device', title: '血糖仪', status: '已绑定', parent: 'wk-owned-devices', archived: true,
    ...feature(['my-devices', 'my-devices/glucose'], {prepare: withBoundDevices(conversation(simpleExchange))}), expect: '绑定账号'},
  {id: 'wk-device-replace', title: '更换设备', status: '弹框', parent: 'wk-owned-device', archived: true,
    ...feature(['my-devices', 'my-devices/glucose'], {prepare: withBoundDevices(conversation(simpleExchange))}),
    actions: [button('.wk-entry-popup button', '更换设备')],
    expect: '更换设备须由健康管家在后台授权'},
  {id: 'wk-device-bind', title: '绑定设备', status: '弹框', parent: 'wk-owned-devices', archived: true,
    ...feature('my-devices'), actions: [button('.wk-entry-popup button', '新增绑定设备')], expect: '核对绑定信息'},
  {id: 'wk-device-bind-review', title: '确认绑定信息', status: '弹框', parent: 'wk-device-bind', archived: true,
    ...feature('my-devices'), actions: [button('.wk-entry-popup button', '新增绑定设备'),
      fill('.van-popup .van-form .van-cell:nth-child(2) input', '血糖仪'),
      fill('.van-popup .van-form .van-cell:nth-child(3) input', 'GLU-0001'),
      button('.van-popup button', '核对绑定信息')], expect: '确认绑定信息'},
  {id: 'wk-device-report', title: '已有设备资料', parent: 'wk-detection-catalogue',
    ...feature(['devices', 'report/device']), expect: '健康设备记录'},
  {id: 'wk-robot-records', title: '线下检测机器人', status: '已有检测记录', parent: 'wk-detection-cards',
    prepare: detection, actions: [selectDetection({route: 'report/robot'})], expect: '检测记录'},
  {id: 'wk-robot-report', title: '门店检测报告', parent: 'wk-robot-records',
    ...feature(['report/robot', 'report/robot/robot-20261030-01']), expect: '下载报告'},
  {id: 'wk-robot-report-preview', title: '门店检测报告', status: '图片预览弹框', parent: 'wk-robot-report',
    ...feature(['report/robot', 'report/robot/robot-20261030-01']), actions: [track('.pp-robot-report-page')], expect: '1 / 8'},

  {id: 'wk-constitution', title: '体质问卷', parent: 'wk-home',
    prepare: welcome, actions: [constitutionShortcut], expect: '拍舌照'},
  {id: 'wk-constitution-photo', title: '拍舌照', parent: 'wk-constitution',
    prepare: welcome, actions: [constitutionShortcut,
      button('.ca-page button', '拍舌照')], expect: '精力与活动'},
  {id: 'wk-constitution-photo-confirm', title: '确认舌照', status: '弹框', parent: 'wk-constitution-photo',
    prepare: welcome, actions: [constitutionShortcut, button('.ca-page button', '拍舌照'),
      {file: '.constitution-screen input[type="file"]', asset: 'assets/tongue-report/tongue-surface.png'}],
    expect: '确认舌照'},

  {id: 'wk-standards', title: '标准方案', parent: 'wk-product-intro', ...feature('standard-plans'), expect: '体重管理'},
  ...standardCareCases.map(item => ({
    id: 'wk-standard-' + item.id, title: item.name, status: '标准方案', parent: 'wk-standards',
    archived: true, poster: 'care-standard-' + item.id,
    ...feature('standard-plans', {
      actions: [button('.pp-standard-card[data-direction-id="' + item.id + '"]', item.name)],
      expect: item.id === 'constitution' ? '体质管理30天' : item.name,
    }),
  })),
  {id: 'wk-detection-projects', title: '凯瑞斯检测', parent: 'wk-all-functions',
    ...feature('detection-menu'), expect: '癌筛检测'},
  ...WENKANG_DETECTION_DIRECTIONS.map(item => ({
    id: 'wk-project-' + item.id, title: item.name, parent: 'wk-detection-projects',
    archived: item.id !== 'cancer',
    ...feature(['detection-menu', 'detection/' + item.id]), expect: '项目与服务说明',
  })),
].map(screen => ({hash: 'home', ...screen}));

wenkangScreens.push(
 {id:'wk-human',title:'联系真人管家',parent:'wk-home',prepare:welcome,actions:[track('.module-home-contact')],expect:'真人管家 · 企业微信'},
 {id:'wk-ai',title:'AI健康管家',status:'独立对话',parent:'wk-home',hash:'chat',prepare:welcome,expect:'AI健康管家'},
 {id:'wk-ai-plus',title:'快捷菜单',parent:'wk-ai',hash:'chat',prepare:welcome,actions:[more],expect:'历史对话'},
 {id:'wk-ai-history',title:'历史对话',parent:'wk-ai-plus',hash:'chat',prepare:welcome,actions:historyActions,expect:'发起新对话'}
);
