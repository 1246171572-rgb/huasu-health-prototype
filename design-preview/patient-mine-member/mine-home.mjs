import { PatientMineHome } from '../../patient-mine-home.mjs';
import { DIABETES_INDICATORS, HEALTH_SCORE_BANDS } from '../../patient-preview-indicators.mjs';
import { initialCompletion } from '../../service-completion-data.mjs';
import { enrollmentStatus, go, showcasePatient, state } from './context.mjs';

const memberActions = [
  { label: '个人建档', route: 'archive', icon: 'contact-o' },
  { label: '上传报告', route: 'reports', icon: 'records-o' },
  { label: '指标检测', route: 'metrics', icon: 'chart-trending-o' },
  { label: '体质问卷', route: 'constitution', icon: 'description-o' },
  { label: '健康评估', route: 'assessment', icon: 'bar-chart-o' },
  { label: '养护方案', route: 'plan', icon: 'todo-list-o' },
  { label: '用药提醒', route: 'medication', icon: 'clock-o' },
  { label: '调理方案', route: 'conditioning', icon: 'flower-o' },
];

const PreviewPatientMineHome = {
  ...PatientMineHome,
  setup() {
    return { ...PatientMineHome.setup(), healthActions: memberActions };
  },
  template: PatientMineHome.template
    .replace('src="assets/patient-preview/accompany-doctor.svg"', 'src="../../assets/patient-preview/accompany-doctor.svg"'),
};

const memberFamily = initialCompletion().families.find(entry => entry.caseId === 'nv1-glucose');
const assessment = showcasePatient.clientSelfAssessment;
const originalScore = { ...assessment.healthScore, status: 'generated', generatedAt: assessment.date };
const indicators = DIABETES_INDICATORS.map(indicator => {
  const [date, value] = indicator.records.at(-1);
  return { ...indicator, date: date.replaceAll('-', '.'), value };
});
export function goOriginal(route) {
  if (route === 'constitution' || route === 'report/constitution') return go('constitution');
  if (route === 'tongue') return go('constitution/capture');
  const destinations = { intake: 'profile', questionnaire: 'baseline-archive' };
  const target = new URL('../../patient.html', import.meta.url);
  target.hash = destinations[route] || route;
  window.location.assign(target);
}

const openPlan = route => route === 'plan/contents' ? go(enrollmentStatus === '已入组' ? route : 'plan') : goOriginal(route);

function profileAge(value) {
  if (!value) return undefined;
  const [year, month, day] = value.split('-').map(Number);
  const now = new Date();
  const beforeBirthday = now.getMonth() + 1 < month || (now.getMonth() + 1 === month && now.getDate() < day);
  return now.getFullYear() - year - Number(beforeBirthday);
}

export const MineHome = {
  components: { PreviewPatientMineHome },
  setup() {
    const { computed, provide, ref } = window.Vue;
    const patient = computed(() => ({ ...state.profile, age: profileAge(state.profile.birthDate) }));
    const family = computed(() => ({ ...memberFamily, members: memberFamily.members.map(member => (
      member.id === 'self' ? { ...member, name: patient.value.name } : member
    )) }));

    provide('mineData', {
      patient,
      loggedIn: ref(true),
      ownSample: ref(true),
      score: ref(originalScore),
      band: ref(HEALTH_SCORE_BANDS[0]),
      indicators: ref(indicators),
      family,
      unread: ref(2),
    });
    provide('previewContext', { go: goOriginal });

    return { go, goOriginal, openPlan };
  },
  template: `<preview-patient-mine-home @open="goOriginal" @navigate="openPlan" @chat="goOriginal('chat')" @wenkang="go($event.route)"/>`,
};
