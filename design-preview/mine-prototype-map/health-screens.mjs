import { WENKANG_DEVICE_SAMPLES } from '../../patient-wenkang-catalogue.mjs';
import { reportCategoryName } from '../patient-mine-member/reports.mjs';

const trail = (...paths) => paths.map(path => 'member/' + path);
const reportsRoute = trail('reports', 'reports/medical/other');
const uploadRoute = [...reportsRoute, 'member/reports/edit/new/other'];
const captureRoute = trail('constitution', 'constitution/capture');
const reportPreview = { click: '.report-item .van-cell' };
const constitutionMethod = [{ click: '.ca-page > button' }];
const nextQuestionGroup = { click: '.constitution-pagination button', text: '下一组' };
const chooseReportImage = { file: '.report-file input[type="file"]', asset: 'assets/patient-preview/robot-report-sample/page-01.png' };
const createTonguePhoto = [
  { click: '.constitution-screen .archive-options button', text: '有时' },
  { file: '.constitution-screen input[type="file"]', asset: 'assets/tongue-report/tongue-surface.png' },
];
const saveTonguePhoto = [...createTonguePhoto, { click: '.constitution-photo-preview button', text: '使用照片' }];
const openTongueHistory = [...saveTonguePhoto, { click: '.ca-history summary', text: '历史记录' }];
const reportCategories = [
  'blood-count', 'urinalysis', 'liver-function', 'kidney-function',
  'blood-glucose', 'blood-lipids', 'other',
];

export const healthScreens = [
  { id: 'health-archive', title: '个人建档', parent: 'enrolled', route: 'member/archive', expect: '我的个人资料' },
  { id: 'health-archive-profile', title: '个人资料', parent: 'health-archive',
    route: trail('archive', 'archive/profile'), expect: '保存资料' },
  { id: 'health-archive-profile-required', title: '个人资料', status: '必填校验', parent: 'health-archive-profile',
    route: trail('archive', 'archive/profile'),
    actions: [{ fill: '.patient-member-pages input[type="text"]', value: '' },
      { click: '.patient-member-pages button', text: '保存资料' }], expect: '请填写姓名、性别和本人手机' },
  { id: 'health-archive-history', title: '健康病史', status: '入组后查阅', parent: 'enrolled', entryLabel: '健康资料', poster: 'health-archive-history-production-20261208',
    route: 'member/archive/history', expect: '健康病史' },
  { id: 'health-archive-history-edit', title: '健康病史', status: '待入组可填写', parent: 'health-archive-history',
    account: 'no-plan', route: 'member/archive/history', expect: '保存病史' },

  { id: 'health-reports', title: '上传报告', parent: 'enrolled', route: 'member/reports', expect: '健康检测机器人' },
  ...reportCategories.flatMap(id => {
    const name = reportCategoryName(id);
    const category = 'reports/medical/' + id;
    return [
      { id: 'health-reports-' + id, title: name, parent: 'health-reports', route: trail('reports', category), expect: '报告记录' },
      { id: 'health-report-upload-' + id, title: '上传' + name, parent: 'health-reports-' + id,
        route: trail('reports', category, 'reports/edit/new/' + id), expect: '确认上传' },
    ];
  }),
  { id: 'health-reports-other-empty', title: '其他医学报告', status: '暂无报告', parent: 'health-reports-other',
    account: 'no-plan', route: reportsRoute, expect: '暂无此类报告' },
  { id: 'health-report-upload-required', title: '上传医学报告', status: '填写校验', parent: 'health-report-upload-other',
    route: uploadRoute,
    actions: [{ click: '.report-save-actions button', text: '确认上传' }], expect: '请填写报告名称' },
  { id: 'health-report-upload-selected', title: '上传医学报告', status: '已选附件', parent: 'health-report-upload-other',
    route: uploadRoute, actions: [chooseReportImage], expect: '更换报告附件' },
  { id: 'health-report-uploaded-image', title: '报告预览', status: '图片原件', parent: 'health-report-upload-selected',
    route: uploadRoute, actions: [chooseReportImage,
      { fill: '.patient-member-pages input[type="text"]', value: '门店检测报告' },
      { fill: '.patient-member-pages input[type="date"]', value: '2026-10-30' },
      { click: '.report-save-actions button:not(:disabled)', text: '确认上传' },
      { click: '.report-item .van-cell__title > span', text: '门店检测报告' },
    ], expect: '下载原件' },
  { id: 'health-report-preview', title: '报告预览', parent: 'health-reports-other', route: reportsRoute,
    actions: [reportPreview], expect: '已有体检与糖化检验报告' },
  { id: 'health-report-preview-zoom', title: '报告预览', status: '放大报告', parent: 'health-report-preview',
    route: reportsRoute, actions: [reportPreview, { click: 'button[aria-label="放大报告"]' }], expect: '125%' },
  { id: 'health-report-edit', title: '编辑报告', parent: 'health-report-preview', route: reportsRoute,
    actions: [reportPreview, { click: '.report-preview-actions button', text: '编辑' }], expect: '保存修改' },
  { id: 'health-report-delete', title: '删除报告', status: '确认弹框', parent: 'health-report-preview', route: reportsRoute,
    actions: [reportPreview, { click: '.report-preview-actions button', text: '删除' }], expect: '及其上传附件' },
  { id: 'health-robot-reports', title: '检测记录', parent: 'health-reports', route: ['member/reports', 'report/robot'],
    expect: '2026-10-30 10:20' },
  { id: 'health-robot-report', title: '门店检测报告', parent: 'health-robot-reports',
    route: ['member/reports', 'report/robot', 'report/robot/robot-20261030-01'], expect: '下载报告' },
  { id: 'health-robot-report-image', title: '放大门店检测报告', status: '图片预览弹框', parent: 'health-robot-report',
    route: ['member/reports', 'report/robot', 'report/robot/robot-20261030-01'],
    actions: [{ click: '.pp-robot-report-page' }], expect: '1 / 8' },

  { id: 'health-metrics', title: '指标检测', parent: 'enrolled', route: 'member/metrics', expect: '设备采集' },
  { id: 'health-metrics-empty', title: '指标检测', status: '暂无检测指标', parent: 'health-metrics',
    account: 'no-plan', route: 'member/metrics', expect: '暂无检测指标' },
  { id: 'health-metrics-manual', title: '手动填写', parent: 'health-metrics',
    route: trail('metrics', 'metrics/manual'), expect: '保存指标' },
  { id: 'health-metrics-manual-required', title: '手动填写', status: '填写校验', parent: 'health-metrics-manual',
    route: trail('metrics', 'metrics/manual'), actions: [{ click: '.patient-member-pages button', text: '保存指标' }],
    expect: '请至少填写一项有效指标' },
  { id: 'health-metrics-pressure-required', title: '手动填写', status: '血压填写校验', parent: 'health-metrics-manual',
    route: trail('metrics', 'metrics/manual'), actions: [
      { fill: '.patient-member-pages .field-stack:nth-of-type(2) input', value: '126' },
      { click: '.patient-member-pages button', text: '保存指标' },
    ], expect: '请同时填写收缩压和舒张压' },
  { id: 'health-metrics-devices', title: '设备采集', parent: 'health-metrics',
    route: trail('metrics', 'metrics/device'), expect: '体脂秤' },
  ...WENKANG_DEVICE_SAMPLES.flatMap(({ id, name }) => {
    const route = trail('metrics', 'metrics/device', 'metrics/device/' + id);
    return [
      { id: 'health-metrics-device-' + id, title: name, parent: 'health-metrics-devices', route, expect: '开始采集' },
      { id: 'health-metrics-device-' + id + '-result', title: name, status: '已采集待保存',
        parent: 'health-metrics-device-' + id, route,
        actions: [{ click: '.patient-member-pages button', text: '开始采集' }], expect: '重新采集' },
    ];
  }),

  { id: 'health-constitution', title: '体质问卷', parent: 'enrolled', route: 'member/constitution', expect: '拍舌照' },
  { id: 'health-constitution-empty', title: '体质问卷', status: '暂无体质结果', parent: 'health-constitution',
    account: 'no-plan', route: 'member/constitution', expect: '暂无体质结果' },
  { id: 'health-constitution-method', title: '填写体质', status: '方式选择弹框', parent: 'health-constitution',
    route: 'member/constitution', actions: constitutionMethod, expect: '填写已知体质' },
  { id: 'health-constitution-self', title: '填写已知体质', status: '填写弹框', parent: 'health-constitution-method',
    route: 'member/constitution', actions: [...constitutionMethod,
      { click: '.ca-sheet .van-cell__title', text: '填写已知体质' }, { click: '.ca-sheet .ca-secondary summary' }],
    expect: '主要体质' },
  { id: 'health-constitution-device', title: '设备结果', status: '暂无记录弹框', parent: 'health-constitution-method',
    route: 'member/constitution', actions: [...constitutionMethod,
      { click: '.ca-sheet .van-cell__title', text: '查看设备结果' }], expect: '暂无设备体质结果' },
  { id: 'health-constitution-report', title: '添加已有报告', status: '填写弹框', parent: 'health-constitution-method',
    route: 'member/constitution', actions: [...constitutionMethod,
      { click: '.ca-sheet .van-cell__title', text: '添加已有报告' }, { click: '.ca-sheet .ca-secondary summary' }],
    expect: '报告原件（选填）' },
  { id: 'health-constitution-history', title: '舌诊历史记录', parent: 'health-constitution',
    route: trail('constitution', 'constitution/history'), expect: '暂无舌照记录' },
  { id: 'health-constitution-tongue', title: '拍舌照', status: '精力与活动', parent: 'health-constitution',
    route: captureRoute, expect: '精力与活动' },
  { id: 'health-constitution-photo-confirm', title: '确认舌照', status: '照片确认弹框', parent: 'health-constitution-tongue',
    route: captureRoute, actions: createTonguePhoto, expect: '确认舌照' },
  { id: 'health-constitution-history-filled', title: '舌诊历史记录', status: '已有记录', parent: 'health-constitution-history',
    route: captureRoute, actions: openTongueHistory, expect: '舌照已保存' },
  { id: 'health-constitution-record', title: '舌照记录', status: '查看记录详情', parent: 'health-constitution-history-filled',
    route: captureRoute, actions: [...openTongueHistory, { click: '.ca-history .constitution-history-row' }], expect: '本次填写' },
  { id: 'health-archive-saved-constitution', title: '个人建档', status: '已有归档体质记录', parent: 'health-archive',
    route: captureRoute, actions: saveTonguePhoto, afterRoute: {ready: '.ca-history', route: 'member/archive'},
    expect: '已存档的体质问卷' },
  ...['睡眠与体感', '饮食与排便', '情绪与身体感受'].map((title, index) => ({
    id: 'health-constitution-questions-' + (index + 2), title, parent: index ? 'health-constitution-questions-' + (index + 1) : 'health-constitution-tongue',
    route: captureRoute, actions: Array.from({ length: index + 1 }, () => nextQuestionGroup), expect: title,
  })),

  { id: 'health-assessment', title: '健康评估', parent: 'enrolled', route: 'member/assessment', expect:'当前报告' },
  { id: 'health-assessment-empty', title: '健康评估', status: '暂无自评', parent: 'health-assessment',
    account: 'no-plan', route: 'member/assessment', expect:'暂无评估报告' },
  { id: 'health-assessment-share', title:'放大查看报告',status:'图片预览',parent:'health-assessment',
    route: 'member/assessment', actions: [{click:'.paper-report-image-button'}],expect:'1 / 1' },
  { id: 'health-care', title: '养护方案', parent: 'enrolled', hash: 'management', expect: '养护' },
  { id: 'health-medication', title: '用药提醒', parent: 'enrolled', route: 'member/medication', expect: '已有用药安排' },
  { id: 'health-medication-open', title: '用药提醒', status: '查看提醒详情', parent: 'health-medication', route: 'member/medication',
    actions: [{ click: '.patient-member-pages .van-collapse-item__title' }], expect: '按本人已有处方安排执行' },
  { id: 'health-medication-empty', title: '用药提醒', status: '暂无安排', parent: 'health-medication',
    account: 'no-plan', route: 'member/medication', expect: '暂无用药提醒安排' },
  { id: 'health-conditioning', title: '调理方案', parent: 'enrolled', route: 'member/conditioning', expect: '活动与休息' },
  { id: 'health-conditioning-open', title: '调理方案', status: '展开详情', parent: 'health-conditioning', route: 'member/conditioning',
    actions: [{ click: '.patient-member-pages .van-collapse-item__title .van-cell__title', text: '作息记录' },
      { click: '.patient-member-pages .van-collapse-item__title .van-cell__title', text: '活动与休息' }],
    expect: '记录日常活动时长及休息情况' },
];

healthScreens.push(
 {id:'health-assessment-comparison',title:'对比报告',parent:'health-assessment',route:'member/assessment',actions:[{click:'.paper-report-switch .van-tab',text:'对比报告'}],expect:'对比报告'},
 {id:'health-assessment-picker',title:'选择评估报告',parent:'health-assessment',route:'member/assessment',actions:[{click:'.paper-report-controls .van-field',text:'查看报告'}],expect:'选择评估报告'}
);
