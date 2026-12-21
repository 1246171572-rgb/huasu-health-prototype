import { ConstitutionScreen, recordTime } from './constitution.mjs?v=tongue-first';
import { CONSTITUTIONS } from '../../patient-core-model.mjs';

const types = CONSTITUTIONS.filter(type => type !== '未提供');
const sourceNames = { self: '本人提供', report: '已有报告', device: '设备结果', tongue: '舌照' };
const noResult = '舌照已保存，暂无辨识结果';
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
const sourceLabel = item => [sourceNames[item.kind], item.source].filter(Boolean).join(' · ');
const hasReport = item => item.kind === 'report' || item.body || item.attachment;
const sheetTitles = { methods: '填写体质', self: '填写已知体质', report: '添加已有报告', device: '设备结果' };

export function readThirdPartyConstitution(patient) {
  return (patient?.reports || []).filter(report => report.intakeKind === 'constitution').map(report => ({
    id: report.id, kind: 'report', source: report.name, date: report.date,
    primary: types.includes(report.summary) ? report.summary : '', secondary: [],
    body: report.body || report.mockText?.split('\n').filter(line => !line.includes('虚构样例')).join('\n'),
  }));
}

export const ConstitutionArchiveScreen = {
  components: { ConstitutionScreen },
  props: { path: { type: String, required: true } },
  setup(props) {
    const { computed, inject, reactive, ref, watch, unref } = window.Vue;
    const { state, patient, go, back, toast, constitutionSeed, saveConstitutionResult } = inject('patientMemberData');
    const [, view, id] = props.path.split('/');
    const tongueRecords = computed(() => state.constitutionRecords.map(item => ({ ...item, date: item.date || item.capturedAt?.slice(0, 10), kind: 'tongue' })));
    const existingResults = computed(() => unref(constitutionSeed) ?? readThirdPartyConstitution(unref(patient)));
    const results = computed(() => [...(state.constitutionResults || []), ...existingResults.value]
      .sort((a, b) => (b.date || '').localeCompare(a.date || '')));
    const record = computed(() => [...tongueRecords.value, ...results.value].find(item => item.id === id));
    const shown = computed(() => {
      if (view !== 'record') return results.value.find(hasReport) || results.value.find(item => item.primary);
      return record.value?.primary || (record.value && hasReport(record.value)) ? record.value : undefined;
    });
    const deviceResults = computed(() => results.value.filter(item => item.kind === 'device' && item.primary));
    const sheet = ref('');
    const formOpen = ref(false);
    const draft = reactive({});
    const attachmentBusy = ref(false);
    const error = ref('');
    const pdfUrl = ref('');
    const originalError = ref('');
    const canSave = computed(() => draft.primary && draft.date && !attachmentBusy.value && (sheet.value !== 'report' || draft.source.trim()));
    let formVersion = 0;
    watch(() => shown.value?.attachment, async (attachment, _, onCleanup) => {
      let active = true;
      let url;
      onCleanup(() => {
        active = false;
        if (url) URL.revokeObjectURL(url);
      });
      pdfUrl.value = '';
      originalError.value = '';
      if (attachment?.type !== 'application/pdf') return;
      try {
        const response = await fetch(attachment.data);
        const blob = await response.blob();
        if (active) pdfUrl.value = url = URL.createObjectURL(blob);
      } catch {
        if (active) originalError.value = '暂时无法打开报告原件。';
      }
    }, { immediate: true });

    function openForm(kind) {
      formVersion++;
      sheet.value = kind;
      Object.assign(draft, { primary: '', secondary: [], date: today(), source: '', attachment: null });
      attachmentBusy.value = false;
      error.value = '';
      formOpen.value = true;
    }

    function changePrimary() {
      draft.secondary = draft.secondary.filter(type => type !== draft.primary);
    }

    function readAttachment(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      event.target.value = '';
      error.value = '';
      if (!['application/pdf', 'image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
        error.value = '请选择不超过 2 MB 的图片或 PDF。';
        return;
      }
      const version = formVersion;
      const reader = new FileReader();
      attachmentBusy.value = true;
      reader.onloadend = () => {
        if (formVersion !== version) return;
        attachmentBusy.value = false;
        if (reader.error) { error.value = '无法读取报告，请重新选择。'; return; }
        draft.attachment = { name: file.name, type: file.type, data: reader.result };
        if (!draft.source.trim()) draft.source = file.name.replace(/\.[^.]+$/, '');
      };
      reader.readAsDataURL(file);
    }

    function saveForm() {
      if (!canSave.value) return;
      const item = {
        id: crypto.randomUUID(), kind: sheet.value, source: draft.source.trim(), date: draft.date,
        primary: draft.primary, secondary: [...draft.secondary], attachment: draft.attachment,
      };
      if (!saveConstitutionResult(item)) {
        error.value = '暂时无法保存体质结果。';
        return;
      }
      formOpen.value = false;
      toast('体质结果已保存');
    }

    const openRecord = item => go('constitution/record/' + item.id);
    return { back, go, view, record, tongueRecords, recordTime, shown, deviceResults, sourceLabel, hasReport, noResult, types, sheet, sheetTitles, formOpen, draft,
      canSave, error, pdfUrl, originalError, openForm, changePrimary, readAttachment, saveForm, openRecord };
  },
  template: `<div class="stack ca-page">
    <section v-if="view !== 'record'" class="card ca-tongue" aria-label="舌诊">
      <h2 class="section-title">舌诊</h2>
      <p class="ca-tongue-intro">拍下舌照，记录舌色、舌苔和舌形的变化。</p>
      <van-button round block type="primary" icon="photograph" @click="go('constitution/capture')">拍舌照</van-button>
    </section>
    <section v-if="shown" class="card ca-result-detail" :aria-label="hasReport(shown) ? '体质辨识报告' : '体质结果'">
      <h2 class="section-title">{{hasReport(shown) ? (shown.source || '体质辨识报告') : '体质'}}</h2>
      <strong v-if="shown.primary" class="ca-primary">{{shown.primary}}</strong>
      <p class="ca-meta">{{[sourceLabel(shown), shown.date].filter(Boolean).join(' · ')}}</p>
      <van-cell v-if="shown.secondary?.length" title="兼有体质" :value="shown.secondary.join('、')" />
      <div v-if="shown.body || shown.attachment" class="ca-report-original">
        <p v-if="shown.body" class="ca-report-body">{{shown.body}}</p>
        <template v-else-if="shown.attachment.type === 'application/pdf'">
          <iframe v-if="pdfUrl" :src="pdfUrl" title="体质报告原件"></iframe>
          <p v-else-if="originalError" role="alert">{{originalError}}</p>
        </template>
        <img v-else :src="shown.attachment.data" :alt="shown.attachment.name" />
      </div>
    </section>
    <template v-if="view !== 'record'">
      <van-empty v-if="!shown" description="暂无体质结果"/>
      <van-button round block plain @click="openForm('methods')">{{shown ? '更新体质' : '填写体质'}}</van-button>

      <details class="card ca-history" :open="view === 'history'" aria-label="舌诊历史记录">
        <summary>历史记录</summary>
        <van-cell v-for="item in tongueRecords" :key="item.id" :title="recordTime(item)" :label="item.primary || noResult"
          class="constitution-history-row" is-link @click="openRecord(item)">
          <template #icon><img :src="item.photo" alt=""/></template>
        </van-cell>
        <van-empty v-if="!tongueRecords.length" description="暂无舌照记录"/>
      </details>

      <van-popup v-model:show="formOpen" position="bottom" round closeable class="ca-sheet" :aria-label="sheetTitles[sheet]">
        <h2 class="section-title">{{sheetTitles[sheet]}}</h2>
        <template v-if="sheet === 'methods'">
          <van-cell title="填写已知体质" icon="edit" is-link @click="openForm('self')" />
          <van-cell title="查看设备结果" icon="desktop-o" is-link @click="openForm('device')" />
          <van-cell title="添加已有报告" icon="records-o" is-link @click="openForm('report')" />
        </template>
        <template v-else-if="sheet === 'device'">
          <van-cell v-for="item in deviceResults" :key="item.id" :title="item.primary" :label="[item.source,item.date].filter(Boolean).join(' · ')" is-link @click="openRecord(item)" />
          <van-empty v-if="!deviceResults.length" description="暂无设备体质结果" />
        </template>
        <form v-else class="field-stack" @submit.prevent="saveForm">
          <label v-if="sheet === 'report'">报告名称<input v-model="draft.source" type="text" required /></label>
          <label>主要体质<select v-model="draft.primary" required @change="changePrimary"><option value="" disabled>请选择</option><option v-for="type in types" :key="type" :value="type">{{type}}</option></select></label>
          <details class="ca-secondary">
            <summary>兼有体质<span v-if="draft.secondary?.length"> · {{draft.secondary.join('、')}}</span><span v-else>（选填）</span></summary>
            <van-checkbox-group v-model="draft.secondary" direction="horizontal"><van-checkbox v-for="type in types" :key="type" :name="type" :disabled="type === draft.primary" shape="square">{{type}}</van-checkbox></van-checkbox-group>
          </details>
          <label>记录日期<input v-model="draft.date" type="date" required /></label>
          <label v-if="sheet === 'report'">报告原件（选填）<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" @change="readAttachment"/><span v-if="draft.attachment" class="ca-meta">{{draft.attachment.name}}</span></label>
          <p v-if="error" class="muted" role="alert">{{error}}</p>
          <div class="action-row ca-sheet-actions">
            <van-button round plain @click="formOpen=false">取消</van-button>
            <van-button round type="primary" native-type="submit" :disabled="!canSave">保存</van-button>
          </div>
        </form>
      </van-popup>
    </template>

    <constitution-screen v-else-if="record?.kind === 'tongue'" :path="path" />
    <van-empty v-else-if="!record" description="未找到这条体质记录"><van-button round plain @click="back">返回</van-button></van-empty>
  </div>`,
};
