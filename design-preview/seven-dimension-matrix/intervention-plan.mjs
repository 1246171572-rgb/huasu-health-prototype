import { catalogue, getTemplates } from '../../archive-indicator-config-model.mjs';
import { getTemplateLibraryForms } from '../../pc-form-library-model.mjs';
import { readLibraryTemplateSchedule } from '../../pc-archive-schedules.mjs';
import { hypertensionIndicatorResponsibilities } from './intervention-indicator-roles.mjs';
import { e } from '../../ui.mjs?v=20261028c';

const standardWork = {
  '03': ['本期管理安排', '说明方案服务、记录事项与联系安排。', '查看本期安排，补充方案要求的资料。', '推送已确认的服务安排，登记问题。', '处理预约冲突和客户提出的变更。', '汇总已采用的资料、任务与频次。', '确认管理安排及必要的调整。'],
  '05': ['运动支持', '沿用已选的微运动内容与打卡回顾。', '完成本人已有的活动安排，记录实际活动和感受。', '发送已安排的运动内容与打卡提醒。', '协助处理参与或打卡困难。', '汇总活动记录和本人反馈，跟进漏记。', '处理反复执行困难，确认非医疗活动安排的调整。'],
  '06': ['心理与社会支持', '沿用知心栏目和情感关怀，按本人意愿联系。', '按约定反馈感受或需要的支持。', '发送已选关怀内容，记录联系意愿。', '接手客户提出的真人沟通与关怀。', '整理本人表达及支持需求，交接需要人工跟进的事项。', '确认后续非医疗支持，必要时协助衔接外部专业服务。'],
  '07': ['非医疗养生服务', '提供已选服务的时间、地点和参与说明。', '按已约定安排参与服务，反馈实际使用情况。', '发送预约、到店或服务提醒，登记常规反馈。', '处理改期、服务纠纷或履约异常。', '汇总参与频次和实际反馈，整理待跟进事项。', '核对服务适用性和异常反馈，确认后续安排。'],
  '08': ['已有用药提醒', '依据已记录的用药安排发送提醒。', '按方案记录实际执行情况和遇到的困难。', '发送已配置提醒，登记未读或联系请求。', '处理反复联系不上及本人提出的协助需求。', '汇总已执行、遗漏与待核对记录，整理本人疑问。', '核对记录冲突。涉及药物判断时协助联系外部真人医生。'],
  '09': ['健康教育', '提供方案已选的科普内容和知识核对。', '阅读或观看安排的内容，反馈理解情况。', '推送教育内容，提醒未完成的学习事项。', '协助解决阅读、播放或获取内容的困难。', '核对知识掌握情况，汇总未掌握项。', '跟进反复未掌握的内容，确认下一步讲解。'],
  '10': ['持续监测', '提供方案约定的记录提醒和当期记录回顾。', '按执行计划提交已安排的测量或反馈。', '推送测量提醒，协助客户找到提交入口。', '跟进持续漏传或设备使用困难。', '读取现有测量，整理趋势、缺项和待核对记录。', '核对来源冲突，确认随访记录。需要医学判断时衔接外部医生。'],
  '11': ['阶段回顾', '告知阶段回顾时间和需要补充的资料。', '按约定补充本人反馈或已有报告。', '发送回顾提醒和已确认的对客内容。', '协调改期，处理客户对回顾结果的沟通请求。', '汇总本期记录、对照基线并起草阶段回顾。', '确认评估正文、正式报告及后续安排。'],
};

const lifeWork = [
  ['饮食', '营养餐食', '配餐图、营养师口播视频', '按方案记录饮食和落实情况。', '推送配餐图和口播视频。', '接手客户提出的服务问题。', '回读饮食记录，追问漏记或执行困难。', '确认需要调整的饮食管理安排。', '', '周二／周四待确认'],
  ['运动', '舒筋活络', '微运动视频、系统生成的 7 天打卡曲线', '如方案已安排，完成活动并打卡。', '推送视频和打卡回顾。', '协助处理参与困难。', '汇总活动和打卡，记录本人感受。', '处理持续困难，确认活动安排调整。', '每周一'],
  ['睡眠', '晚安电台', '放松音频、睡眠环境布置参考', '如方案已安排，记录作息和睡眠感受。', '推送晚安电台内容。', '接手本人提出的沟通请求。', '回读睡眠记录，整理作息困难。', '确认需要的生活方式支持。', '每周五'],
  ['情绪', '知心栏目', '情绪调节工具、共情语音、正念音频', '如方案已安排，反馈本人感受。', '推送知心栏目内容。', '接手客户明确提出的真人沟通。', '整理本人感受和支持需求。', '确认后续支持。', '每周三＋节点触发'],
  ['情感', '情感账户', '重要日子关怀、家庭关怀、邀请分享', '—', '按约定发送关怀内容。', '办理需要真人陪伴的关怀事项。', '记录联系意愿和家属协助需求。', '确认需要进一步跟进的支持事项。', '每月一次＋节点触发'],
].map(([name, topic, detail, client, serviceAgent, serviceHuman, managerAgent, managerHuman, push, pushPlaceholder]) =>
  ({ name, topic, detail, client, serviceAgent, serviceHuman, managerAgent, managerHuman, push, pushPlaceholder }));

const modules = catalogue.categories.filter(category => +category.id >= 3 && +category.id <= 11);
const hypertensionReview = new URLSearchParams(location.search).get('view') === 'hypertension';
const templates = getTemplates().filter(template => !hypertensionReview || template.directionId === 'bp');
const picker = document.querySelector('#template-picker');
const navigation = document.querySelector('#intervention-modules');
const content = document.querySelector('#module-content');
const drafts = new Map();
let moduleId = '04';

picker.innerHTML = templates.map(template => `<option value="${e(template.id)}">${e(template.name)}</option>`).join('');
const defaultTemplate = hypertensionReview ? 'bp_low' : 'ast_0f3c96fd5804';
picker.value = templates.find(template => template.id === defaultTemplate)?.id || templates[0]?.id || '';
if (hypertensionReview) {
  document.title = '高血压 · 干预与指标分工';
  document.querySelector('h1').textContent = document.title;
  document.querySelector('[aria-labelledby="matrix-title"]').hidden = true;
}

function uniqueBy(rows, keyFor) {
  const seen = new Set();
  return rows.filter(row => {
    const key = keyFor(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function readModule(template, forms) {
  const scheduled = kind => readLibraryTemplateSchedule(template, moduleId, kind, forms)
    .filter(row => Number.isSafeInteger(row.intervalDays) && row.intervalDays > 0);
  const execution = scheduled('execution');
  const followup = scheduled('followup');
  const rows = [...execution, ...followup];
  const fieldKey = field => field.indicatorId || field.fieldRefId || field.id;
  const coreFields = forms.filter(form => form.categoryId === moduleId).flatMap(form => form.fields);
  const fields = uniqueBy(+moduleId >= 4 && +moduleId <= 9 ? coreFields : rows, fieldKey);
  const frequency = list => [...new Set(list.map(row => `每 ${row.intervalDays} 天`))].join('、');
  return { execution, followup, fields: fields.map(field => ({
    name: field.label,
    unit: field.unit && field.unit !== '原记录单位' ? field.unit : '',
    execution: frequency(execution.filter(row => fieldKey(row) === fieldKey(field))),
    followup: frequency(followup.filter(row => fieldKey(row) === fieldKey(field))),
  })) };
}

const workload = (agent, human) => `<p><strong>智能体</strong> ${e(agent)}</p><p><strong>人工</strong> ${e(human)}</p>`;
function inputFor(template, row, type, value = '', placeholder = '待配置') {
  const key = `${template.id}/${moduleId}/${row.name}/${type}`;
  return `<input aria-label="${e(row.name + type)}" data-frequency="${e(key)}" list="frequencies" value="${e(drafts.get(key) ?? value)}" placeholder="${e(placeholder)}">`;
}

function renderHypertension(template, module, work, fields, fieldList) {
  const imageServices = module.id === '04';
  const serviceCards = work.map(row => `<div class="service-setting"><dt>${imageServices ? `<span class="service-dimension">${e(row.name)}</span>` : ''}${e(row.topic)}</dt><dd>${e(row.detail)}</dd>
    <dd><label>${imageServices ? '图片推送频次' : '推送频次'} ${inputFor(template, row, '推送频次', row.push, row.pushPlaceholder)}</label></dd></div>`).join('');
  const rows = fields.map(field => {
    const role = hypertensionIndicatorResponsibilities(module.id, field.name);
    return `<tr data-indicator="${e(field.name)}">
      <th scope="row">${e(field.name)}${field.unit ? `<p class="task-note">${e(field.unit)}</p>` : ''}</th>
      <td>${e(role.specialist)}</td>
      <td>${e(role.customer)}<p class="task-note">PC 执行周期 · ${e(field.execution || '未排期')}</p></td>
      <td class="role-work"><p>${e(role.specialistAgent)}</p><p>${e(role.managerHuman)}</p></td>
      <td class="role-work"><p>${e(role.serviceAgent)}</p><p>${e(role.serviceHuman)}</p></td>
      <td>${inputFor(template, field, '随访频次', field.followup, '未排期')}</td></tr>`;
  }).join('');
  content.innerHTML = `<h2>${e(module.name)}</h2>
    <div class="intervention-content">
      <section class="content-card"><h3>客服服务内容 <span class="source-tag ${imageServices ? 'source-image' : ''}">${imageServices ? '图片中的五维' : '本次服务拆分'}</span></h3><dl>${serviceCards}</dl></section>
      <section class="content-card"><h3>健管师专业内容 <span class="source-tag source-pc">PC 原有指标与周期</span></h3>${fieldList ? `<dl>${fieldList}</dl>` : '<p>本模块暂无已排期指标。</p>'}</section>
    </div>
    <div class="assignment-heading"><h3 id="assignment-title">按指标拆分执行与随访 <span class="source-tag">本次岗位分工</span></h3><p>后台办结目标 <strong>智能体 80%</strong> · <strong>人工 20%</strong></p></div>
    <div class="matrix" tabindex="0" role="region" aria-labelledby="assignment-title">
      <table class="assignment-table indicator-table" aria-labelledby="assignment-title">
        <colgroup><col class="indicator-name"></colgroup><colgroup><col></colgroup><colgroup><col></colgroup><colgroup><col><col><col class="indicator-period"></colgroup>
        <thead>
          <tr><th rowspan="2" scope="col">指标 <small class="column-source">PC 原有</small></th><th scope="colgroup" class="band">方案准备</th><th scope="colgroup" class="band">方案执行 · 客户</th><th colspan="3" scope="colgroup" class="band new-band">随访</th></tr>
          <tr><th scope="col">真人专业人员</th><th scope="col">客户反馈／记录</th><th scope="col">专业答疑与核对</th><th scope="col">客服跟进</th><th scope="col">随访频次 <small class="column-source">PC 原有</small></th></tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="6">本模块暂无按指标排期的记录。</td></tr>'}</tbody>
      </table>
    </div>`;
}

function render() {
  const template = templates.find(item => item.id === picker.value);
  if (!template) return;
  const module = modules.find(item => item.id === moduleId);
  navigation.innerHTML = modules.map(item => `<button type="button" data-module="${e(item.id)}" aria-pressed="${item === module}">${e(item.name)}</button>`).join('');
  const forms = getTemplateLibraryForms(template);
  const applicable = forms.some(form => form.categoryId === moduleId);
  if (!applicable) {
    content.innerHTML = `<h2>${e(module.name)}</h2><p class="content-card">本方案未选用此模块。</p>`;
    return;
  }

  const { execution, followup, fields } = readModule(template, forms);
  const [topic, detail, client, serviceAgent, serviceHuman, managerAgent, managerHuman] = standardWork[moduleId] || [];
  const life = moduleId === '04';
  const work = life ? lifeWork : [{ name: topic, topic, detail, client, serviceAgent, serviceHuman, managerAgent, managerHuman }];
  const fieldList = fields.map(field => `<div><dt>${e(field.name)}</dt><dd>${[field.execution && `执行 ${field.execution}`, field.followup && `随访 ${field.followup}`].filter(Boolean).join(' · ') || '未排期'}</dd></div>`).join('');
  if (hypertensionReview) return renderHypertension(template, module, work, fields, fieldList);
  const intervals = [...new Set(followup.map(row => row.intervalDays))];
  const followupFrequency = intervals.length === 1 ? `每 ${intervals[0]} 天` : intervals.length ? '按各指标配置' : '';
  content.innerHTML = `<h2>${e(module.name)}</h2>
    <div class="intervention-content">
      <section class="content-card"><h3>${life ? '五维健管服务' : '健管服务内容'}</h3><dl>${work.map(row => `<div><dt>${e(life ? row.name : row.topic)}</dt><dd>${e(life ? row.topic + ' · ' + row.detail : row.detail)}</dd></div>`).join('')}</dl></section>
      <section class="content-card"><h3>健管师专业内容</h3>${fieldList ? `<dl>${fieldList}</dl>` : '<p>按本期已确认方案核对记录与安排。</p>'}</section>
    </div>
    <div class="assignment-heading"><h3 id="assignment-title">执行与随访</h3><p>后台办结目标 <strong>智能体 80%</strong> · <strong>人工 20%</strong></p></div>
    <div class="matrix" tabindex="0" role="region" aria-labelledby="assignment-title">
      <table class="assignment-table" aria-labelledby="assignment-title">
        <colgroup><col class="assignment-dimension"></colgroup><colgroup><col class="assignment-client"></colgroup><colgroup><col><col class="assignment-frequency"><col><col class="assignment-frequency"></colgroup>
        <thead>
          <tr><th scope="col" rowspan="2">事项</th><th scope="colgroup" class="band">方案执行 · 客户</th><th scope="colgroup" colspan="4" class="band new-band">随访 · 客服与健管师</th></tr>
          <tr><th scope="col">客户执行事项</th><th scope="col">客服工作</th><th scope="col">推送频次</th><th scope="col">健管师工作</th><th scope="col">随访频次</th></tr>
        </thead>
        <tbody>${work.map(row => `<tr><th scope="row">${e(row.name)}</th>
          <td>${e(row.client)}${!life && !execution.length ? '<p class="task-note">当前方案未设执行排期</p>' : ''}</td>
          <td class="role-work">${workload(row.serviceAgent, row.serviceHuman)}</td>
          <td>${inputFor(template, row, '推送频次', row.push, row.pushPlaceholder)}</td>
          <td class="role-work">${workload(row.managerAgent, row.managerHuman)}</td>
          <td>${inputFor(template, row, '随访频次', life ? '' : followupFrequency)}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
}

picker.addEventListener('change', render);
navigation.addEventListener('click', event => {
  const button = event.target.closest('[data-module]');
  if (button && moduleId !== button.dataset.module) {
    moduleId = button.dataset.module;
    render();
    navigation.querySelector('[aria-pressed="true"]')?.focus();
  }
});
content.addEventListener('input', event => {
  const key = event.target.dataset.frequency;
  if (key) drafts.set(key, event.target.value);
});

render();
