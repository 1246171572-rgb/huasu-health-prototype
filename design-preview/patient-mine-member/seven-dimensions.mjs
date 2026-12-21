import { T2DM_INTERVENTION_DIMENSIONS } from '../../intervention-indicators.mjs';
import { PATIENT_FULL_CASE as plan } from '../../patient-full-case-data.mjs?v=20261106-fullcase3';
import { caseShowUnit, formatCaseValue } from '../../patient-full-case.mjs?v=20261111-module-layout';

const mainTemplate = 'ast_0f3c96fd5804';

export const hasSevenDimensions = (patient, enrollmentStatus) =>
  plan.patientId === patient?.id && plan.status === 'confirmed' && enrollmentStatus === '已入组';

function readMetric(chapterId, templateId, indicatorId) {
  const chapter = plan.chapters.find(item => item.id === chapterId);
  return chapter?.groups.filter(group => group.templateId === templateId).flatMap(group => group.fields)
    .find(field => field.indicatorId === indicatorId && formatCaseValue(field.value));
}

function readDimensions(patient, enrollmentStatus) {
  if (!hasSevenDimensions(patient, enrollmentStatus)) return [];
  return T2DM_INTERVENTION_DIMENSIONS.map(({ title, action, sources, patientCount, patientSource }) => {
    const references = sources.flatMap(([categoryId, ids]) => ids.map(id => [categoryId, id]));
    const metrics = references.slice(0, patientCount).flatMap(([categoryId, id]) => {
      const field = (patientSource && readMetric(...patientSource, id)) || readMetric(categoryId, mainTemplate, id);
      if (!field) return [];
      const value = formatCaseValue(field.value);
      return [{ id, label: field.label, value: caseShowUnit(field) ? `${value} ${field.unit}` : value }];
    });
    return { title, action, metrics };
  });
}

export const SevenDimensions = {
  setup() {
    const { computed, inject, ref, unref, watch } = window.Vue;
    const { patient, enrollmentStatus } = inject('patientMemberData');
    const dimensions = computed(() => readDimensions(unref(patient), unref(enrollmentStatus)));
    const selected = ref('');
    watch(() => dimensions.value[0]?.title, title => { selected.value = title || ''; }, { immediate: true });
    return { selected, dimensions };
  },
  template: `<section v-if="dimensions.length" class="card seven-dimensions" aria-labelledby="seven-dimensions-title">
    <h2 id="seven-dimensions-title">七维健康干预</h2>
    <van-collapse v-model="selected" accordion>
      <van-collapse-item v-for="{title, action, metrics} in dimensions" :key="title" :title="title" :name="title">
        <div class="seven-dimensions-detail">
          <h3>干预项</h3>
          <p>{{action}}</p>
          <h3 v-if="metrics.length">核心指标</h3>
          <dl v-if="metrics.length" class="seven-dimensions-metrics">
            <div v-for="{id, label, value} in metrics" :key="id" :data-intervention-indicator="id"><dt>{{label}}</dt><dd>{{value}}</dd></div>
          </dl>
        </div>
      </van-collapse-item>
    </van-collapse>
  </section>`,
};
