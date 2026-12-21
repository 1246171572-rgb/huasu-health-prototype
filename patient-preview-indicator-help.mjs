// Read-only, plain-language help for the existing indicator card. No assessment rules.
export const PATIENT_PREVIEW_INDICATOR_HELP_UI_MANIFEST = Object.freeze({
  id: 'patient-preview.indicator-help',
  kind: 'ui-only',
  source: 'props.indicator',
  readOnlyFields: ['indicator.id', 'indicator.label', 'indicator.unit', 'indicator.records'],
  localUiState: { visible: { type: 'boolean', persisted: false } },
  events: { ask: 'A plain-language question about the current indicator label' },
  businessFieldsAdded: [],
});

const INDICATOR_EXPLANATIONS = Object.freeze({
  ind_283e09f8cbc9: '糖化血红蛋白，也常写成 HbA1c。它帮助了解过去约2—3个月的总体血糖情况，不是某一时刻的血糖。',
  ind_16022e0c64b6: '空腹血糖，是空腹状态下记录的血糖。看变化时，要对照同样是空腹时的记录，不与餐后记录混在一起。',
  ind_898f9e3ecb1a: '餐后2小时血糖，是从开始吃这顿饭算起，满2小时时记录的血糖。它帮助了解进餐后这个时间点的血糖情况。',
});

export const PatientPreviewIndicatorHelp = {
  name: 'PatientPreviewIndicatorHelp',
  props: { indicator: { type: Object, default: null } },
  emits: ['ask'],
  setup(props, { emit }) {
    const { computed, ref } = window.Vue;
    const visible = ref(false);
    const label = computed(() => props.indicator?.label || '这个指标');
    const explanation = computed(() => INDICATOR_EXPLANATIONS[props.indicator?.id]
      || '这是你当前关注的一项健康记录。先看清指标名称，再对照记录日期和单位，了解它的数值变化。');
    const ask = () => {
      visible.value = false;
      emit('ask', `请用简单的话告诉我，${label.value}是什么意思，这张曲线该怎么看？`);
    };
    return { visible, label, explanation, ask };
  },
  template: `
    <span class="pp-indicator-help-entry">
      <van-button class="pp-indicator-help-trigger" plain type="primary" icon="question-o"
        size="small" :aria-label="'看懂' + label" aria-haspopup="dialog"
        :aria-expanded="visible" @click="visible = true">看懂这个指标</van-button>
      <van-popup v-model:show="visible" position="bottom" round teleport="body"
        class="pp-indicator-help-popup" role="dialog" aria-modal="true" :aria-label="label + '说明'">
        <section class="pp-indicator-help-panel">
          <header class="pp-indicator-help-header">
            <span class="pp-indicator-help-heading"><van-icon name="question-o" aria-hidden="true" />
              <h2 class="pp-indicator-help-title">{{ label }}</h2>
            </span>
            <button type="button" class="pp-indicator-help-close" aria-label="关闭指标说明"
              @click="visible = false"><van-icon name="cross" aria-hidden="true" /></button>
          </header>
          <div class="pp-indicator-help-content">
            <section class="pp-indicator-help-meaning">
              <h3 class="pp-indicator-help-subtitle">这个指标是什么意思？</h3>
              <p class="pp-indicator-help-copy">{{ explanation }}</p>
            </section>
            <section class="pp-indicator-help-reading">
              <h3 class="pp-indicator-help-subtitle">曲线这样看</h3>
              <p class="pp-indicator-help-axis"><span class="pp-indicator-help-axis-icon" aria-hidden="true">→</span>
                <span><strong>从左往右看时间</strong><br />左边是较早的记录，右边是较近的记录。</span></p>
              <p class="pp-indicator-help-axis"><span class="pp-indicator-help-axis-icon" aria-hidden="true">↕</span>
                <span><strong>上下高低看数值</strong><br />位置越高，数值越大；位置越低，数值越小。</span></p>
            </section>
          </div>
          <footer class="pp-indicator-help-footer">
            <van-button block type="primary" icon="chat-o" class="pp-indicator-help-ask"
              @click="ask">问问AI健康管家</van-button>
          </footer>
        </section>
      </van-popup>
    </span>
  `,
};
