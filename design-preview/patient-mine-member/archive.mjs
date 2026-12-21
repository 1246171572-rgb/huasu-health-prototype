import { WENKANG_DEVICE_SAMPLES as devices } from '../../patient-wenkang-catalogue.mjs';
import baselineDefinition from '../../baseline-form-definition.mjs';
import { readClientBaseline } from '../../pc-client-baseline-model.mjs';

const sexes = ['男', '女', '未知', '未说明'];
const historyFields = [
  ['diseases', '既往史 / 已明确诊断'],
  ['familyHistory', '家族史'],
  ['allergies', '过敏史'],
  ['surgeryHospitalHistory', '手术 / 住院史'],
  ['longTermMedication', '长期用药 / 保健品'],
  ['goal', '本次最想解决的问题'],
];
const vitalFields = [
  { key: 'heartRate', title: '心率', unit: '次/分' },
  { key: 'spo2', title: '血氧', unit: '%' },
  { key: 'glucose', title: '血糖', unit: 'mmol/L' },
];
const pressureFields = [
  { key: 'systolic', title: '收缩压', unit: 'mmHg' },
  { key: 'diastolic', title: '舒张压', unit: 'mmHg' },
];
const manualMetricFields = [...vitalFields, ...pressureFields];
export const metricFields = [
  ...manualMetricFields,
  { key: 'pulseRate', title: '脉率', unit: '次/分' },
  { key: 'steps', title: '步数', unit: '步' },
  { key: 'sleepHours', title: '睡眠时长', unit: '小时' },
  { key: 'weight', title: '体重', unit: 'kg' },
  { key: 'bodyFat', title: '体脂率', unit: '%' },
  { key: 'bmi', title: 'BMI', unit: 'kg/m²' },
  { key: 'totalCholesterol', title: '总胆固醇', unit: 'mmol/L' },
  { key: 'triglycerides', title: '甘油三酯', unit: 'mmol/L' },
  { key: 'uricAcid', title: '尿酸', unit: 'μmol/L' },
];
const wearableSample = { heartRate: 72, spo2: 98, steps: 5620, sleepHours: 6.8 };
const deviceSamples = {
  glucose: { glucose: 5.6 },
  ring: wearableSample,
  watch: wearableSample,
  band: wearableSample,
  bp: { systolic: 126, diastolic: 78, pulseRate: 72 },
  scale: { weight: 63.5, bodyFat: 29, bmi: 24.2 },
  biochemical: { totalCholesterol: 4.6, triglycerides: 1.3, uricAcid: 320 },
};
const archiveLinks = [
  ['上传报告', 'reports', 'records-o'],
  ['指标检测', 'metrics', 'scan'],
  ['体质问卷', 'constitution', 'description-o'],
  ['健康评估', 'assessment', 'chart-trending-o'],
];
function today() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
}

const hasValue = value => Array.isArray(value) ? value.length > 0 : String(value ?? '').trim() !== '';
const historyText = value => Array.isArray(value) ? value.join('、') : String(value ?? '');

function confirmedDiseaseIndicators(patient) {
  if (!patient?.id) return [];
  const baseline = readClientBaseline(patient, null);
  const { directions } = baseline.formDefinition || baselineDefinition;
  const units = new Map((patient.baseline || []).map(row => [row.key, row.unit]));
  return directions.filter(direction => baseline.selected.includes(direction.id)).flatMap(direction => {
    const diagnosis = direction.fields.find(field => field.type === 'select' && /^已确诊/.test(field.label));
    if (!diagnosis || baseline.answers[diagnosis.id] !== '是') return [];
    return [{
      id: direction.id,
      name: direction.name,
      fields: direction.fields.filter(field => field.id !== diagnosis.id).map(field => {
        const unit = field.unit || units.get(field.label === 'HbA1c' ? '糖化血红蛋白' : field.label);
        const value = baseline.answers[field.id];
        return { ...field, display: hasValue(value) ? [historyText(value), unit].filter(Boolean).join(' ') : '—' };
      }),
    }];
  });
}

export const ArchiveScreen = {
  props: { path: { type: String, required: true }, readOnly: Boolean, showDeviceBinding: { type: Boolean, default: true }, autoCollect: Boolean },
  emits: ['metrics-saved'],
  setup(props, { emit }) {
    const { computed, inject, reactive, ref, unref, watch } = window.Vue;
    const { state, patient, enrollmentStatus, go, back, toast, saveProfile: persistProfile, saveHealthHistory } = inject('patientMemberData');
    const screen = computed(() => props.path);
    const profile = reactive({ ...state.profile });
    const history = reactive(Object.fromEntries(historyFields.map(([key]) => [key, historyText(state.baseline?.answers?.[key])])));
    const historyLocked = computed(() => props.readOnly || unref(enrollmentStatus) === '已入组');
    const diseaseIndicators = computed(() => confirmedDiseaseIndicators(unref(patient)));
    const historyRecorded = computed(() => historyFields.some(([key]) => hasValue(state.baseline?.answers?.[key])));
    const previousManual = state.metrics?.source === '手动填写' ? state.metrics : null;
    const measurement = reactive(Object.fromEntries(manualMetricFields.map(({ key }) => [key,
      previousManual && (!previousManual.recentKeys || previousManual.recentKeys.includes(key)) ? previousManual[key] ?? '' : '',
    ])));
    const recentMetrics = computed(() => metricFields.filter(({ key }) => hasValue(state.metrics?.[key])
      && (!state.metrics.recentKeys || state.metrics.recentKeys.includes(key))));
    const selectedDevice = computed(() => devices.find(item => screen.value === 'metrics/device/' + item.id));
    const deviceSample = computed(() => deviceSamples[selectedDevice.value?.id]);
    const deviceReading = ref(null);
    const deviceFields = computed(() => metricFields.filter(({ key }) => hasValue(deviceSample.value?.[key])));
    const deviceLoading = ref(false);
    const profileSaving = ref(false);
    const error = ref('');

    async function saveProfile() {
      if (props.readOnly || profileSaving.value) return;
      error.value = '';
      const name = profile.name?.trim();
      const phone = profile.phone?.trim();
      if (!name || !sexes.includes(profile.sex) || !phone) {
        error.value = '请填写姓名、性别和本人手机。';
        return;
      }
      if (phone !== state.profile.phone && !/^1\d{10}$/.test(phone)) {
        error.value = '请输入 11 位本人手机号。';
        return;
      }
      const values = { name, sex: profile.sex, phone };
      profileSaving.value = true;
      try {
        if (persistProfile) await persistProfile(values);
        Object.assign(state.profile, values);
        toast('个人资料已保存');
        back();
      } catch (failure) {
        error.value = failure.message || '暂时无法保存个人资料。';
      } finally {
        profileSaving.value = false;
      }
    }

    function saveHistory() {
      if (historyLocked.value) return;
      error.value = '';
      const answers = { ...state.baseline?.answers };
      let changed = false;
      for (const [key] of historyFields) {
        const value = history[key].trim();
        if (value === historyText(answers[key])) continue;
        if (value) answers[key] = value;
        else delete answers[key];
        changed = true;
      }
      let receipt;
      try {
        if (changed || !unref(patient)?.browserIntake?.baseline?.submitted) receipt = saveHealthHistory?.(answers);
      } catch (failure) {
        error.value = failure.message || '暂时无法保存病史。';
        return;
      }
      if (changed) state.baseline = { ...state.baseline, answers, date: today() };
      toast('健康病史已保存');
      back(receipt);
    }

    async function readDevice() {
      const sample = deviceSample.value;
      if (!sample || deviceLoading.value) return;
      deviceLoading.value = true;
      deviceReading.value = null;
      await new Promise(resolve => setTimeout(resolve, 300));
      deviceReading.value = sample;
      deviceLoading.value = false;
    }

    watch(() => props.autoCollect && deviceSample.value, sample => {
      if (sample) readDevice();
    }, { immediate: true });

    function saveManualMetrics() {
      const entered = manualMetricFields.filter(({ key }) => hasValue(measurement[key]));
      if (!entered.length || entered.some(({ key }) => !Number.isFinite(Number(measurement[key])) || Number(measurement[key]) <= 0)) {
        error.value = '请至少填写一项有效指标。';
        return;
      }
      if (hasValue(measurement.systolic) !== hasValue(measurement.diastolic)) {
        error.value = '请同时填写收缩压和舒张压。';
        return;
      }
      saveMetrics(Object.fromEntries(entered.map(({ key }) => [key, Number(measurement[key])])), '手动填写');
      back();
    }

    function saveMetrics(values, source) {
      state.metrics = { ...state.metrics, ...values, recentKeys: Object.keys(values), date: today(), source };
      toast('检测指标已保存');
    }

    function saveDeviceMetrics() {
      if (!deviceReading.value) return;
      saveMetrics(deviceReading.value, '设备采集');
      emit('metrics-saved', { ...deviceReading.value });
    }

    return {
      state, go, back, screen, sexes, profile, history, historyFields, historyRecorded, historyLocked, diseaseIndicators, saveProfile, profileSaving, saveHistory, archiveLinks, error,
      vitalFields, pressureFields, measurement, recentMetrics, saveManualMetrics,
      devices, selectedDevice, deviceSample, deviceReading, deviceFields, deviceLoading, readDevice, saveDeviceMetrics,
    };
  },
  template: `<div class="stack">
    <template v-if="screen==='archive'">
      <section class="card">
        <van-cell title="我的个人资料" :label="state.profile.name" icon="contact-o" is-link @click="go('archive/profile')"/>
        <van-cell title="健康病史" icon="records-o" :value="historyRecorded?'已记录':'未填写'" is-link @click="go('archive/history')"/>
        <van-cell v-if="state.constitutionRecords.length" title="已存档的体质问卷" icon="photo-o" :value="state.constitutionRecords[0].date" is-link @click="go('constitution/history')"/>
      </section>
      <section class="card">
        <h2 class="section-title">快捷操作</h2>
        <van-cell v-for="[label,route,icon] in archiveLinks" :key="route" :title="label" :icon="icon" is-link @click="go(route)"/>
      </section>
    </template>

    <template v-else-if="screen==='archive/profile'">
      <section class="card field-stack patient-basic-info-fields">
        <van-field v-model.trim="profile.name" label="姓名" :readonly="readOnly" :placeholder="readOnly?'':'请输入姓名'"/>
        <van-field v-if="readOnly" label="性别" :model-value="profile.sex" readonly/>
        <van-field v-else label="性别"><template #input><van-radio-group v-model="profile.sex" direction="horizontal"><van-radio v-for="item in sexes" :key="item" :name="item">{{item}}</van-radio></van-radio-group></template></van-field>
        <van-cell title="出生日期" :value="profile.birthDate||'—'"/>
        <van-cell title="身份证号" :value="profile.idCard||'—'"/>
        <van-field v-model.trim="profile.phone" label="本人手机" type="tel" :readonly="readOnly" :placeholder="readOnly?'':'请输入本人手机号'"/>
        <van-cell title="家属联系人" :value="profile.contactName||'—'"/>
        <van-cell title="家属电话" :value="profile.contactPhone||'—'"/>
        <van-cell title="常住地址" :value="profile.address||'—'"/>
      </section>
      <van-button v-if="!readOnly" block round type="primary" :loading="profileSaving" @click="saveProfile">保存资料</van-button>
    </template>

    <template v-else-if="screen==='archive/history'">
      <section class="card field-stack archive-history">
        <h2 class="section-title">健康诉求与病史</h2>
        <van-field v-for="[key,label] in historyFields" :key="key" v-model="history[key]" :label="label" :readonly="historyLocked" type="textarea" rows="1" autosize :placeholder="historyLocked?'':'请输入'"/>
      </section>
      <section v-for="disease in diseaseIndicators" :key="disease.id" class="card" :data-baseline-direction="disease.id">
        <h2 class="section-title">{{disease.name}}核心指标</h2>
        <van-cell v-for="field in disease.fields" :key="field.id" :title="field.label" :value="field.display"/>
      </section>
      <van-button v-if="!historyLocked" block round type="primary" @click="saveHistory">保存病史</van-button>
    </template>

    <template v-else-if="screen==='metrics'">
      <div class="metric-entry-buttons">
        <van-button block round plain icon="edit" @click="go('metrics/manual')">手动填写</van-button>
        <van-button block round plain icon="desktop-o" @click="go('metrics/device')">设备采集</van-button>
      </div>
      <section class="card">
        <h2 class="section-title">最近指标</h2>
        <template v-if="recentMetrics.length"><van-cell v-for="field in recentMetrics" :key="field.key" :title="field.title" :value="state.metrics[field.key]+' '+field.unit"/><van-cell :title="state.metrics.source" :value="state.metrics.date"/></template>
        <van-empty v-else description="暂无检测指标"/>
      </section>
    </template>

    <template v-else-if="screen==='metrics/manual'">
      <section class="card field-stack">
        <van-field v-for="field in vitalFields" :key="field.key" v-model="measurement[field.key]" :label="field.title" type="number" placeholder="请输入"><template #button>{{field.unit}}</template></van-field>
      </section>
      <section class="card field-stack">
        <h2 class="section-title">血压</h2>
        <van-field v-for="field in pressureFields" :key="field.key" v-model="measurement[field.key]" :label="field.title" type="number" placeholder="请输入"><template #button>{{field.unit}}</template></van-field>
      </section>
      <van-button block round type="primary" @click="saveManualMetrics">保存指标</van-button>
    </template>

    <template v-else-if="screen==='metrics/device'">
      <section class="card">
        <van-cell v-for="device in devices" :key="device.id" :title="device.name" :icon="device.icon" is-link @click="go('my-devices/' + device.id)"/>
      </section>
    </template>

    <template v-else-if="selectedDevice">
      <section v-if="deviceFields.length" class="card">
        <van-cell v-for="field in deviceFields" :key="field.key" :title="field.title"
          :value="(deviceReading?.[field.key] ?? '—') + ' ' + field.unit"/>
      </section>
      <div v-if="deviceSample" class="action-row"><van-button block round :type="deviceReading?'default':'primary'" :loading="deviceLoading" @click="readDevice">{{deviceReading?'重新采集':'开始采集'}}</van-button><van-button v-if="deviceReading" block round type="primary" @click="saveDeviceMetrics">保存指标</van-button></div>
      <van-button v-if="showDeviceBinding" block round plain type="primary" @click="go('my-devices/bind-' + selectedDevice.id)">绑定设备</van-button>
    </template>

    <p v-if="error" class="archive-error" role="alert">{{error}}</p>
  </div>`,
};
