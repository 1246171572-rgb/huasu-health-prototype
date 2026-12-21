import {patientCarePlanFor} from '../../patient-care-current-plan.mjs';
import {renderLiShufenPlanContent} from '../../pc-li-shufen-plan-content.mjs';
import {
  CLIENT_SCHEDULE_PREVIEW_MODULES,
  renderPatientCalendarExecutionPreview,
  renderPatientCalendarFollowupPreview,
} from '../../pc-client-execution-preview.mjs';
import {baselineSnapshot, clientSummary} from './baseline-snapshot.mjs';

const plan = patientCarePlanFor(clientSummary.id);
const modules = new Map(CLIENT_SCHEDULE_PREVIEW_MODULES.map(module => [module.id, module]));
const sections = [
  ['baseline', '基线调研表'],
  ['execution', '方案执行预览'],
  ['followup', '随访预览'],
];
const sectionNames = new Map(sections);
const wideBaselineFields = new Set(['长期用药 / 保健品', '本次最想解决的问题', '已有共病或生活限制']);
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const nav = document.querySelector('#preview-nav');
const paper = document.querySelector('#document');
const planContent = document.createElement('template');
planContent.innerHTML = renderLiShufenPlanContent(plan);

document.querySelector('#customer').textContent =
  [clientSummary.name, clientSummary.age + '岁', '负责健康管家 ' + clientSummary.manager].join(' · ');
document.querySelector('#statuses').innerHTML =
  ['方案：' + clientSummary.planStatus, '入组情况：' + clientSummary.enrollmentStatus]
    .map(status => '<span class="status">' + escape(status) + '</span>').join('');

function cover(title, meta = '') {
  return '<header class="paper-header"><p class="plan-name">' + escape(plan.title) + '</p>' +
    '<h2>' + escape(title) + '</h2><p class="period">' + escape(plan.period) + '</p>' + meta + '</header>';
}

function renderNavigation(section, moduleId) {
  nav.innerHTML = sections.map(([key, label]) => {
    const active = section === key;
    const link = '<a class="section-link' + (active ? ' current' : '') + '" href="#' + key + '"' +
      (active && key === 'baseline' ? ' aria-current="page"' : '') + '>' + label + '</a>';
    const children = !active || key === 'baseline' ? '' :
      '<div class="module-links">' + [...modules].map(([id, module]) =>
        '<a href="#' + key + '/' + id + '"' + (id === moduleId ? ' aria-current="page"' : '') + '>' +
        escape(module.name) + '</a>').join('') + '</div>';
    return '<div class="nav-group">' + link + children + '</div>';
  }).join('');
}

function baselineTable(rows) {
  return '<dl class="field-grid">' + rows.map(([label, value, unit]) => {
    const filled = value !== '' && value !== null && value !== undefined && value !== '—';
    const display = filled ? [].concat(value).join('、') + (unit ? ' ' + unit : '') : '—';
    return '<div class="field' + (wideBaselineFields.has(label) ? ' wide' : '') + '"><dt>' +
      escape(label) + '</dt><dd>' + escape(display) + '</dd></div>';
  }).join('') + '</dl>';
}

function renderBaseline() {
  return cover('基线调研表', '<span class="status">' + escape(clientSummary.baselineStatus) + '</span>') +
    baselineSnapshot.map(group => '<section class="group"><h3>' + escape(group.title) +
      '</h3>' + baselineTable(group.rows) + '</section>').join('');
}

function renderSchedule(section, module) {
  const execution = section === 'execution';
  const schedule = document.createElement('template');
  schedule.innerHTML = execution
    ? renderPatientCalendarExecutionPreview(module, plan)
    : renderPatientCalendarFollowupPreview(module, plan);
  const header = schedule.content.querySelector('.arc-client-execution-preview > header');
  header.querySelector('h2').textContent = execution ? '执行计划' : '随访计划';
  const meta = header.querySelector('span');
  if (execution) meta.remove();
  else meta.textContent = plan.plans.find(item => item.title === '随访计划').cadence;

  const arrangement = execution && planContent.content.querySelector('[data-preview-category="' + module.id + '"]');
  const service = execution && module.id === '07'
    ? planContent.content.querySelector('.arc-plan-sections > .arc-plan-section:last-child')?.outerHTML || ''
    : '';
  return cover(module.name) + schedule.innerHTML + (arrangement
    ? '<section class="group arrangement"><h3>方案安排</h3><p>' +
      escape(arrangement.querySelector('.arc-plan-section-heading p').textContent) + '</p>' +
      arrangement.querySelector('.arc-plan-detail-body').innerHTML + '</section>' : '') + service;
}

function render() {
  const [route, selected] = location.hash.slice(1).split('/');
  const section = sectionNames.has(route) ? route : 'baseline';
  const module = modules.get(selected) || modules.get('10');
  renderNavigation(section, module.id);
  paper.innerHTML = section === 'baseline' ? renderBaseline() : renderSchedule(section, module);
  document.title = clientSummary.name + ' · ' + sectionNames.get(section);
}

render();
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});
