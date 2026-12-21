import { enrollmentStatus, knownConstitutionCase, showcaseDb, showcasePatient, state, toast, saveConstitutionRecord, saveConstitutionResult, path, go, back } from './context.mjs';
import { ReportsScreen, reportCategoryName } from './reports.mjs';
import { ArchiveScreen } from './archive.mjs';
import { ConstitutionScreen } from './constitution.mjs?v=tongue-first';
import { ConstitutionArchiveScreen, readThirdPartyConstitution } from './constitution-archive.mjs?v=20261126-mine';
import { AssessmentScreen } from './assessment.mjs';
import { PersonalLifestylePreview, PersonalSchedulePreview, readPersonalSchedule } from './personal-care-plan.mjs';
import { SevenDimensions } from './seven-dimensions.mjs?v=indicator-merge';
import { MineHome, goOriginal } from './mine-home.mjs?v=constitution-single';
import { MINE_ENTRIES } from '../../patient-mine-entries.mjs';
import { WENKANG_ENTRIES } from '../../patient-wenkang-entries.mjs';
import { WENKANG_DEVICE_SAMPLES } from '../../patient-wenkang-catalogue.mjs';
import { PatientFullCase, fullCaseTitle } from '../../patient-full-case.mjs?v=20261111-module-layout';
import { PatientPlanSchedules } from '../../patient-plan-schedules.mjs?v=20261111-module-layout';
import { readPatientPcSchedules } from '../../patient-plan-schedules-model.mjs?v=20261111-indicator-cards';
import { readClientAssessmentReports } from '../../pc-assessment-management.mjs';
import { isPatientAssessmentVisible } from '../../mobile-assessment-report.mjs';

const { createApp, computed, provide, ref, watch } = window.Vue;
const planArchivePaths = { 'plan/section/01': 'archive/profile', 'plan/section/02': 'archive/history' };
const routes = {
  mine: '我的',
  reports: '上传报告',
  'reports/edit': '编辑报告',
  'reports/edit/new': '上传医学报告',
  'reports/preview': '报告预览',
  archive: '个人建档',
  'archive/profile': '个人资料',
  'archive/history': '健康病史',
  metrics: '指标检测',
  'metrics/manual': '手动填写',
  'metrics/device': '设备采集',
  ...Object.fromEntries(WENKANG_DEVICE_SAMPLES.map(device => ['metrics/device/' + device.id, device.name])),
  constitution: '体质问卷',
  'constitution/capture': '拍舌照',
  'constitution/history': '体质问卷',
  'constitution/record': '体质问卷',
  assessment: '健康评估',
  'assessment/preview': '评估报告',
  'assessment/compare': '对比报告',
  plan: '养护',
  medication: '用药提醒',
  conditioning: '调理方案',
};

const navigation = [
  { title: '问康', icon: 'chat-o', url: '../../patient.html#home' },
  { title: '养护', icon: 'like-o', route: 'plan' },
  { title: '打卡', icon: 'todo-list-o', url: '../../patient.html#education' },
  { title: '商城', icon: 'shop-o', url: '../../patient.html#services' },
  { title: '我的', icon: 'user-o', route: 'mine' },
];

const app = createApp({
  components: { MineHome, ArchiveScreen, AssessmentScreen, SevenDimensions, PatientFullCase, PatientPlanSchedules, PersonalLifestylePreview, PersonalSchedulePreview },
  setup() {
    const assessmentReports = readClientAssessmentReports(showcasePatient, { readReview:false, includeSelf:true })
      .flatMap(group => group.reports.filter(isPatientAssessmentVisible))
      .sort((a,b) => String(b.date).localeCompare(String(a.date)));
    const constitutionSeed = knownConstitutionCase
      ? [{ id: 'known-constitution', kind: 'self', date: '2026-10-01', primary: '气虚质' }]
      : [...readThirdPartyConstitution(showcasePatient),
        { id: 'device-constitution', kind: 'device', source: '体质辨识设备', date: '2026-09-28', primary: '气虚质' }];
    const reportSeed = showcasePatient.reports.filter(row => row.sourceType === 'user-upload').map(row => ({...row,source:'本人上传'}));
    const goMember = target => {
      if (target.startsWith('report/')) return goOriginal(target);
      if (path.value === 'constitution/capture' && target.startsWith('constitution/record/')) {
        const source = history.state?.from;
        if (source === 'constitution' || source === 'constitution/history') return back();
        return go('constitution', { replace: true });
      }
      return go(target);
    };
    provide('patientMemberData', {state, patient:showcasePatient, enrollmentStatus,
      go:goMember, back, toast, saveConstitutionRecord, saveConstitutionResult, constitutionSeed, assessmentReports, reportSeed});
    const activeSection = computed(() => path.value.split('/')[0]);
    const mine = computed(() => ['mine', 'member'].includes(activeSection.value));
    const planDetail = computed(() => enrollmentStatus === '已入组' && path.value.startsWith('plan/'));
    const planArchive = computed(() => planDetail.value ? planArchivePaths[path.value] : undefined);
    const firstPlanChapter = computed(() => path.value === 'plan/section/01');
    const scheduleDetail = computed(() => planDetail.value && ['execution', 'followup'].includes(path.value.split('/')[1]));
    const scheduleSource = computed(() => readPatientPcSchedules(showcasePatient.id, { db: showcaseDb }));
    const personalSchedule = computed(() => {
      const [, kind, view] = path.value.split('/');
      return scheduleDetail.value && (!view || view === 'module') ? readPersonalSchedule(showcasePatient, kind) : null;
    });
    const capturingConstitution = computed(() => path.value === 'constitution/capture');
    const screenPath = computed(() => {
      if (activeSection.value === 'plan' && !planDetail.value) return 'plan';
      return capturingConstitution.value ? 'constitution' : path.value;
    });
    const portrait = '../../assets/approved-blue-l1/health-manager-hd.png';
    const drawer = ref(false);
    const more = ref(false);
    const catalog = ref(false);
    const sound = ref(false);
    const originalEntries = [
      ...WENKANG_ENTRIES.filter(item => !['health-report', 'assessment-reports', 'plan', 'catalog'].includes(item.route)),
      ...MINE_ENTRIES,
      { label: '我的积分', route: 'points-history', icon: 'points' },
      { label: '学习与收藏', route: 'learning-records', icon: 'star-o' },
    ];
    const screen = computed(() => {
      if (activeSection.value === 'reports') return ReportsScreen;
      if (activeSection.value === 'constitution') return capturingConstitution.value ? ConstitutionScreen : ConstitutionArchiveScreen;
      if (['archive', 'metrics'].includes(activeSection.value)) return ArchiveScreen;
      if (['assessment', 'plan', 'medication', 'conditioning'].includes(activeSection.value)) return AssessmentScreen;
      return MineHome;
    });
    const title = computed(() => {
      const [section, view, record] = path.value.split('/');
      if (planDetail.value) return fullCaseTitle(path.value);
      if (section === 'reports' && view === 'edit' && record === 'new') return routes['reports/edit/new'];
      if (section === 'reports' && view === 'medical') return reportCategoryName(record) || routes.reports;
      return routes[path.value] || routes[[section, view].join('/')] || '我的';
    });
    watch(path, () => { window.scrollTo(0, 0); }, { flush: 'post' });
    return { path, screenPath, screen, title, go, back, navigation, mine, portrait, drawer, more, catalog, sound, originalEntries, goOriginal,
      planDetail, planArchive, firstPlanChapter, scheduleDetail, scheduleSource, personalSchedule, showcasePatient };
  },
  template: `
  <div class="preview-shell" :class="{'mine-original-shell':mine}">
    <section v-show="mine" class="mi-shell" data-mode="home" aria-label="我的">
      <header class="mi-topbar">
        <button class="mi-avatar-entry" aria-label="打开健康管家菜单" @click="drawer=true"><span class="mi-avatar"><img :src="portrait" alt="AI健康管家"/></span><van-icon name="arrow-down"/></button>
        <h1>我的</h1>
        <div class="mi-tools">
          <van-button icon="volume-o" plain :aria-label="sound?'关闭声音':'开启声音'" :class="{muted:!sound}" @click="sound=!sound"/>
          <van-popover v-model:show="more" placement="bottom-end">
            <div class="mi-plus">
              <button @click="goOriginal('chat')"><van-icon name="info-o"/>我的介绍</button>
              <button @click="more=false;catalog=true"><van-icon name="apps-o"/>全部功能</button>
              <button @click="goOriginal('hospital')"><van-icon name="service-o"/>联系医生</button>
            </div>
            <template #reference><van-button plain icon="add-o" aria-label="打开加号菜单"/></template>
          </van-popover>
        </div>
      </header>
      <main class="mi-content"><mine-home/></main>
      <van-popup v-model:show="drawer" position="left" closeable class="mi-drawer" aria-label="健康管家菜单">
        <div class="mi-identity"><img :src="portrait" alt="AI健康管家"/><h2>AI健康管家</h2><p>随时陪你聊健康</p></div>
        <van-button block round type="primary" icon="chat-o" @click="goOriginal('chat')">发起新对话</van-button>
        <h3>历史对话</h3><van-empty description="暂无历史对话"/>
        <van-button block round plain @click="drawer=false">我的首页</van-button>
      </van-popup>
      <van-popup v-model:show="catalog" position="bottom" round closeable class="mi-sheet" aria-label="全部功能">
        <h2>全部功能</h2><van-cell v-for="item in originalEntries" :key="item.route" :title="item.label" :icon="item.icon" is-link @click="goOriginal(item.route)"/>
      </van-popup>
    </section>
    <template v-if="!mine">
      <header class="preview-header"><van-nav-bar :title="title" left-arrow @click-left="back" /></header>
      <main class="preview-content" :class="{'preview-plan-detail':planDetail}">
        <div v-if="planArchive" class="fc-report">
          <nav class="fc-breadcrumb"><button @click="go('plan/contents')">全案目录</button><span>/</span><span>第{{firstPlanChapter ? 1 : 2}}部分</span></nav>
          <archive-screen :key="planArchive" :path="planArchive" read-only />
          <van-button block plain type="primary" class="fc-history-link" @click="go(path.replace('/section/', '/history/'))">查看历史记录<van-icon name="arrow"/></van-button>
          <nav class="fc-chapter-controls" aria-label="章节切换">
            <van-button plain :disabled="firstPlanChapter" @click="go('plan/section/01')">上一部分</van-button>
            <van-button plain @click="go(firstPlanChapter ? 'plan/section/02' : 'plan/section/03')">下一部分</van-button>
          </nav>
        </div>
        <personal-lifestyle-preview v-else-if="planDetail && path === 'plan/section/04'" :navigate="go" />
        <personal-schedule-preview v-else-if="personalSchedule" :route="path" :schedule="personalSchedule" :navigate="go" />
        <patient-plan-schedules v-else-if="scheduleDetail" :route="path" :schedule-source="scheduleSource" :navigate="go" />
        <patient-full-case v-else-if="planDetail" :route="path" :customer-id="showcasePatient.id" :navigate="go" />
        <div v-else-if="path === 'assessment'" class="stack">
          <seven-dimensions />
          <assessment-screen path="assessment" />
        </div>
        <component v-else :is="screen" :key="path" :path="screenPath" />
      </main>
    </template>
    <footer class="preview-tabs" v-if="mine || screenPath === 'plan'">
      <van-tabbar :model-value="mine ? 4 : 1" :fixed="false" :safe-area-inset-bottom="true">
        <van-tabbar-item v-for="(item, index) in navigation" :key="item.title" :name="index" :icon="item.icon" :url="item.url" @click="item.route && go(item.route)">{{ item.title }}</van-tabbar-item>
      </van-tabbar>
    </footer>
  </div>`,
});

app.use(window.vant).mount('#app');
