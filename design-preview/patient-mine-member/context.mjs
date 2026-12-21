import { ensureMobileShowcase, MOBILE_SHOWCASE_ID } from '../../patient-showcase-data.mjs';
import { FULL_CASE_MOCK_VALUES } from '../../full-case-prototype-values.mjs';
import { clientPlanStage } from '../../pc-client-enrollment.mjs';

const { reactive, ref, watch } = window.Vue;
const params = new URL(location.href).searchParams;
const standardCase = params.get('case') === 'standard';
export const knownConstitutionCase = params.get('constitution') === 'known';
export const showcaseDb = ensureMobileShowcase({ products: [], patients: [], accounts: [], queue: [] }, () => ({ coreRecords: [] }));
export const showcasePatient = showcaseDb.patients.find(patient => patient.id === MOBILE_SHOWCASE_ID);
export const enrollmentStatus = standardCase ? '待入组' : clientPlanStage(showcasePatient, null);
const storageKey = `wenkang:mine-member:${MOBILE_SHOWCASE_ID}:${standardCase ? 'standard' : 'enrolled'}:v1${knownConstitutionCase ? ':known-constitution' : ''}`;

const profile = FULL_CASE_MOCK_VALUES;
const { definition, answers, savedAt } = showcasePatient.browserIntake.baseline.submitted;
const baselineValue = label => answers.find(answer => answer.field_id === definition.fields.find(field => field.label === label)?.id)?.value;
const metric = label => showcasePatient.metrics.filter(row => row.key === label).at(-1)?.value;

const initialState = {
  profile: {
    name: showcasePatient.name,
    sex: profile['性别'],
    birthDate: profile['出生日期'],
    idCard: profile['身份证号'],
    phone: showcasePatient.phone,
    contactName: profile['联系人姓名'],
    contactPhone: profile['联系人电话'],
    address: profile['现住址'].replace('（原型示例）', ''),
  },
  baseline: { date: savedAt.slice(0, 10), answers: {
    diseases: baselineValue('已有疾病'),
    familyHistory: showcasePatient.familyHistory,
    allergies: showcasePatient.allergies,
    surgeryHospitalHistory: showcasePatient.surgeryHospitalHistory,
    longTermMedication: showcasePatient.longTermMedication,
    goal: baselineValue('本人最希望改善的内容'),
  } },
  metrics: {
    heartRate: metric('心率或脉搏'), glucose: metric('空腹血糖'),
    systolic: metric('收缩压'), diastolic: metric('舒张压'),
    sleepHours: metric('睡眠时长'), weight: metric('体重'), bmi: metric('BMI'),
  },
  constitutionRecords: [],
  constitutionResults: [],
  uploadedReports: [],
  reminders: structuredClone(showcasePatient.reminders),
};

function storedState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || 'null');
  } catch {
    return null;
  }
}

const { constitution: legacyConstitution, ...savedState } = storedState() || {};
const constitutionRecords = savedState.constitutionRecords ?? (legacyConstitution?.photo
  ? [{ ...legacyConstitution, id: 'legacy-constitution' }]
  : []);

export const state = reactive({ ...initialState, ...savedState, constitutionRecords });
export const toast = message => window.vant.showToast(message);
const persist = data => localStorage.setItem(storageKey, JSON.stringify(data));
watch(state, () => {
  try {
    persist(state);
  } catch {
    toast('存储空间不足，资料在本页可查看');
  }
}, { deep: true });

function saveConstitutionEntry(key, record) {
  const entries = [record, ...state[key]];
  try {
    persist({ ...state, [key]: entries });
  } catch {
    return false;
  }
  state[key] = entries;
  return true;
}

export const saveConstitutionRecord = record => saveConstitutionEntry('constitutionRecords', record);
export const saveConstitutionResult = result => saveConstitutionEntry('constitutionResults', result);

const readPath = () => {
  const target = location.hash.slice(1);
  return target === 'archive/baseline' ? 'archive/history' : target || 'mine';
};
export const path = ref(readPath());
window.addEventListener('hashchange', () => { path.value = readPath(); });
window.addEventListener('popstate', () => { path.value = readPath(); });

export function go(next, { replace = false } = {}) {
  if (next === path.value) return;
  if (replace) history.replaceState(history.state, '', `#${next}`);
  else history.pushState({ mineDepth: (history.state?.mineDepth ?? 0) + 1, from: path.value }, '', `#${next}`);
  path.value = next;
}

export function back() {
  if (history.state?.mineDepth > 0) {
    history.back();
    return;
  }
  if (path.value === 'archive/history' && params.get('from') === 'li-shufen-care') {
    const care = new URL('../patient-standard-plan/care.html?view=li-shufen', location.href);
    if (history.length > 1 && document.referrer === care.href) history.back();
    else location.replace(care.href);
    return;
  }
  const [section, view, recordId, uploadKind] = path.value.split('/');
  if (section === 'plan' && view === 'section') {
    go('plan/contents');
    return;
  }
  if (section === 'plan' && view === 'history' && recordId) {
    go('plan/section/' + recordId);
    return;
  }
  if (section === 'plan' && ['execution', 'followup'].includes(view) && recordId) {
    go('plan/' + view);
    return;
  }
  if (section === 'reports' && ['edit', 'preview'].includes(view)) {
    const kind = recordId === 'new' ? uploadKind : state.uploadedReports.find(record => record.id === recordId)?.kind;
    go(kind ? 'reports/medical/' + kind : 'reports');
    return;
  }
  if (section === 'metrics' && view === 'device' && recordId) {
    go('metrics/device');
    return;
  }
  if (section === 'constitution' && view === 'record') {
    go('constitution/history');
    return;
  }
  go(view ? section : 'mine');
}
