export const PatientScoreGauge = {
  name: 'PatientScoreGauge',
  props: { score: { type: Object, default: null } },
  setup(props) {
    const { computed } = window.Vue;
    const reading = computed(() => Number.isFinite(props.score?.value)
      && Number.isFinite(props.score?.total) && props.score.total > 0 ? props.score : null);
    const arcFill = computed(() => reading.value
      ? Math.max(0, Math.min(100, 100 * reading.value.value / reading.value.total)) : 0);
    return { reading, arcFill };
  },
  template: `<span class="pp-health-overview-gauge">
    <svg class="pp-health-overview-arc" viewBox="0 0 200 112" aria-hidden="true" focusable="false">
      <path class="pp-health-overview-track" d="M 12 100 A 88 88 0 0 1 188 100" pathLength="100" />
      <path v-if="reading" class="pp-health-overview-fill" d="M 12 100 A 88 88 0 0 1 188 100"
        pathLength="100" :stroke-dasharray="arcFill + ' 100'" />
    </svg>
    <span v-if="reading" class="pp-health-overview-score">
      <strong class="pp-health-overview-number">{{reading.value}}</strong>
      <span class="pp-health-overview-total">/ {{reading.total}}</span>
    </span>
    <span v-else class="pp-health-overview-pending">待更新</span>
  </span>`,
};

// Presentation of the health score and its assessment report entry.
export const PatientPreviewHealthOverview = {
  name: 'PatientPreviewHealthOverview',
  components: { PatientScoreGauge },
  props: {
    score: { type: Object, default: null },
    band: { type: Object, default: null },
  },
  setup(props) {
    const { computed, inject } = window.Vue;
    const ctx = inject('previewContext', null);
    const hasScore = computed(() => ['confirmed','generated'].includes(props.score?.status)
      && Number.isFinite(props.score.value) && Number.isFinite(props.score.total)
      && props.score.total > 0);
    const difference = computed(() => hasScore.value && Number.isFinite(props.score.previousValue)
      ? props.score.value - props.score.previousValue : null);
    const changeText = computed(() => difference.value === null ? ''
      : difference.value > 0 ? `+${difference.value}`
        : difference.value < 0 ? String(difference.value) : '持平');
    const changeLabel = computed(() => difference.value === null ? ''
      : difference.value > 0 ? `较上次上升${difference.value}分`
        : difference.value < 0 ? `较上次下降${Math.abs(difference.value)}分` : '较上次持平');
    const updatedDate = computed(() => hasScore.value && props.score.generatedAt
      ? String(props.score.generatedAt).slice(0, 10).replaceAll('-', '.') : '待更新');
    return {
      hasScore, difference, changeText, changeLabel, updatedDate,
      openReport: () => ctx?.go?.('assessment-reports/latest'),
    };
  },
  template: `
    <section class="pp-health-overview-section pp-health-overview-card" aria-label="健康总览">
      <button data-ui-action="pi-patient-preview-health-overview-001" type="button" class="pp-health-overview-score-link" @click="openReport"
        aria-label="查看评估报告">
        <span class="pp-health-overview-heading">
          <span class="pp-health-overview-title" role="heading" aria-level="2">健康总览</span>
          <van-icon class="pp-health-overview-arrow" name="arrow" aria-hidden="true" />
        </span>
        <span class="pp-health-overview-body">
          <patient-score-gauge :score="hasScore ? score : null" />
          <span class="pp-health-overview-summary">
            <template v-if="hasScore">
              <span v-if="difference !== null" class="pp-health-overview-comparison" :aria-label="changeLabel">
                <span class="pp-health-overview-comparison-label">较上次</span>
                <strong class="pp-health-overview-change">{{changeText}}</strong>
              </span>
              <van-tag v-if="band" class="pp-health-overview-status" :text-color="band.color" color="#ffffff">
                <van-icon v-if="band.icon" class="pp-health-overview-status-icon" :name="band.icon" aria-hidden="true" />
                {{band.label}}
              </van-tag>
            </template>
            <span v-else class="pp-health-overview-empty">暂无已确认评分</span>
          </span>
        </span>
      </button>
      <div class="pp-health-overview-footer">
        <van-icon class="pp-health-overview-date-icon" name="clock-o" aria-hidden="true" />
        <span class="pp-health-overview-date">{{hasScore ? '更新于 ' + updatedDate : '评分待更新'}}</span>
      </div>
    </section>
  `,
};
