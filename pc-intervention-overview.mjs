import { catalogue } from './archive-indicator-config-model.mjs';
import { T2DM_INTERVENTION_DIMENSIONS } from './intervention-indicators.mjs';
import { readLibraryTemplateSchedule } from './pc-archive-schedules.mjs';
import { e } from './ui.mjs?v=20261028c';

export function readPcInterventionDimensions(template, forms) {
  if (template.directionId !== 't2dm') return [];

  const fields = new Map();
  for (const form of forms) {
    for (const field of form.fields) {
      const key = `${form.categoryId}:${field.indicatorId}`;
      if (!fields.has(key)) fields.set(key, field);
    }
  }
  const categories = [...new Set(T2DM_INTERVENTION_DIMENSIONS.flatMap(dimension => dimension.sources.map(([categoryId]) => categoryId)))];
  const schedule = kind => new Map(categories.flatMap(categoryId => readLibraryTemplateSchedule(template, categoryId, kind, forms))
    .map(row => [row.fieldRefId, row.intervalDays]));
  const execution = schedule('execution');
  const followup = schedule('followup');
  const used = new Set();

  return T2DM_INTERVENTION_DIMENSIONS.map(dimension => ({
    ...dimension,
    metrics: dimension.sources.flatMap(([categoryId, ids]) => ids.flatMap(id => {
      const field = fields.get(`${categoryId}:${id}`);
      if (!field || used.has(id)) return [];
      used.add(id);
      return [{ field, categoryId, execution: execution.get(field.id), followup: followup.get(field.id) }];
    })),
  })).filter(dimension => dimension.metrics.length);
}

export function renderPcInterventionOverview(template, forms) {
  const groups = readPcInterventionDimensions(template, forms);
  if (!groups.length) return '';
  const period = days => Number.isSafeInteger(days) && days > 0 ? `每 ${days} 天` : '—';
  const categoryName = id => catalogue.categories.find(category => category.id === id)?.name || '';
  const rows = groups.map(({ title, action, metrics }) => `<tbody>${metrics.map(({ field, categoryId, execution, followup }, index) =>
    `<tr data-intervention-indicator="${e(field.indicatorId)}">${index === 0 ? `<td rowspan="${metrics.length}"><strong>${e(title)}</strong></td><td rowspan="${metrics.length}">${e(action)}</td>` : ''}
      <td>${e(field.label)}</td><td>${e(categoryName(categoryId))}</td>
      <td>${period(execution)}</td><td>${period(followup)}</td></tr>`).join('')}</tbody>`).join('');
  return `<section class="arc-panel arc-full-section" data-intervention-overview>
    <header class="arc-standard-module-heading"><h2>七维干预与指标</h2></header>
    <div class="arc-table-scroll"><table class="arc-table arc-bordered" data-ui-no-sequence aria-label="七维干预与指标">
    <colgroup><col style="width:100px"><col><col style="width:165px"><col style="width:155px"><col style="width:95px"><col style="width:95px"></colgroup>
    <thead><tr><th>维度</th><th>干预项</th><th>指标</th><th>所属模块</th><th>采集周期</th><th>随访周期</th></tr></thead>${rows}</table></div>
  </section>`;
}
