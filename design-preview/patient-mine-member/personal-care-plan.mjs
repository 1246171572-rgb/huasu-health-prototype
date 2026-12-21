import { PATIENT_FULL_CASE } from '../../patient-full-case-data.mjs?v=20261106-fullcase3';
import { FullCaseRecordRows } from '../../patient-full-case.mjs?v=20261111-module-layout';
import { readClientSchedulePreviewTemplate } from '../../pc-client-plan-prototype.mjs';
import { readTemplateArchiveSchedule } from '../../pc-archive-schedules.mjs';
import { CLIENT_SCHEDULE_PREVIEW_MODULES, CLIENT_SCHEDULE_PREVIEW_PERIOD, clientSchedulePreviewRows } from '../../pc-client-execution-preview.mjs';

const lifestyle = PATIENT_FULL_CASE.chapters.find(chapter => chapter.id === '04');
const dotDate = value => value?.replaceAll('-', '.');

export const PersonalLifestylePreview = {
  components: { FullCaseRecordRows },
  props: { navigate: { type: Function, required: true } },
  setup() {
    const { ref } = window.Vue;
    const openGroups = ref([]);
    const expandedRows = ref([]);
    const toggleRows = id => {
      expandedRows.value = expandedRows.value.includes(id)
        ? expandedRows.value.filter(row => row !== id)
        : [...expandedRows.value, id];
    };
    return { lifestyle, openGroups, expandedRows, toggleRows, dotDate };
  },
  template: `<div class="fc-report personal-care-preview">
    <nav class="fc-breadcrumb" aria-label="方案位置">
      <button type="button" @click="navigate('plan/contents')">全案目录</button><span>/</span><span>{{lifestyle.title}}</span>
    </nav>
    <section class="pp-card fc-arrangement"><h2>本阶段安排</h2><p>{{lifestyle.summary}}</p></section>
    <section class="pp-card personal-care-services"><h2>五维服务</h2><p>暂无已配置的五维服务</p></section>
    <h2 class="personal-care-section-title">健康记录</h2>
    <van-collapse v-model="openGroups" :border="false" class="fc-groups">
      <van-collapse-item v-for="group in lifestyle.groups" :key="group.id" :name="group.id" :title="group.title" :label="group.direction">
        <div v-if="group.fields[0]?.date" class="fc-record-caption"><time>{{dotDate(group.fields[0].date)}}</time></div>
        <p v-if="group.frequency" class="fc-record-frequency">{{group.frequency}}</p>
        <full-case-record-rows :fields="expandedRows.includes(group.id) ? group.fields : group.fields.slice(0, group.previewCount)" />
        <button v-if="group.fields.length > group.previewCount" type="button" class="fc-more-rows" @click="toggleRows(group.id)">
          {{expandedRows.includes(group.id) ? '收起部分记录' : '展开其余' + (group.fields.length - group.previewCount) + '项'}}
          <van-icon :name="expandedRows.includes(group.id) ? 'arrow-up' : 'arrow-down'" />
        </button>
      </van-collapse-item>
    </van-collapse>
    <van-button block plain type="primary" class="fc-history-link" @click="navigate('plan/history/04')">查看历史记录<van-icon name="arrow" /></van-button>
    <nav class="fc-chapter-controls" aria-label="章节切换">
      <van-button plain @click="navigate('plan/section/03')">上一部分</van-button>
      <van-button plain @click="navigate('plan/section/05')">下一部分</van-button>
      <van-button plain type="primary" icon="bars" @click="navigate('plan/contents')">目录</van-button>
    </nav>
  </div>`,
};

const scheduleKey = item => JSON.stringify([
  item.indicatorId || item.fieldRefId, item.unit, item.intervalDays, item.recordWindowDays,
  item.time, item.method, item.content,
]);

export function readPersonalSchedule(customer, kind) {
  if (customer?.id !== PATIENT_FULL_CASE.patientId) return null;
  const template = readClientSchedulePreviewTemplate(customer);
  if (!template) return null;
  const sections = CLIENT_SCHEDULE_PREVIEW_MODULES.map(section => {
    const rules = readTemplateArchiveSchedule(template, section.id, kind)
      .filter(rule => Number.isSafeInteger(rule.intervalDays) && rule.intervalDays > 0);
    const items = rules.map(rule => ({ ...rule, dates: clientSchedulePreviewRows(kind, section, [rule]) }));
    return { ...section, items };
  }).filter(section => section.items.length);
  const monitorKeys = new Set(sections.find(section => section.id === '10')?.items.map(scheduleKey));
  // 相同血糖安排在管理安排和持续监测中共用，目录集中展示一处。
  const directory = sections.map(section => section.id === '03'
    ? { ...section, items: section.items.filter(item => !monitorKeys.has(scheduleKey(item))) }
    : section).filter(section => section.items.length);
  return { customer, period: CLIENT_SCHEDULE_PREVIEW_PERIOD, sections, directory };
}

export const PersonalSchedulePreview = {
  props: {
    route: { type: String, required: true },
    schedule: { type: Object, required: true },
    navigate: { type: Function, required: true },
  },
  setup(props) {
    const { computed, ref, watch } = window.Vue;
    const pieces = computed(() => props.route.split('/'));
    const kind = computed(() => pieces.value[1]);
    const moduleId = computed(() => pieces.value[3]);
    const directory = computed(() => `plan/${kind.value}`);
    const current = computed(() => {
      const section = props.schedule.sections.find(row => row.id === moduleId.value);
      return props.schedule.directory.find(row => row.id === moduleId.value) || section;
    });
    const title = computed(() => kind.value === 'execution' ? '执行计划' : '随访计划');
    const openItems = ref([]);
    watch(() => props.route, () => { openItems.value = []; });
    return { directory, moduleId, current, title, openItems, dotDate };
  },
  template: `<div class="fc-report personal-care-preview">
    <template v-if="!moduleId">
      <section class="pp-card fc-directory-cover">
        <h1>{{schedule.customer.name}}的{{title}}</h1>
        <p>{{dotDate(schedule.period.start)}} 至 {{dotDate(schedule.period.end)}}</p>
      </section>
      <nav v-if="schedule.directory.length" class="fc-directory" :aria-label="title+'目录'">
        <button v-for="section in schedule.directory" :key="section.id" type="button" @click="navigate(directory+'/module/'+section.id)">
          <van-icon name="description-o" /><span class="fc-chapter-number">{{section.id}}</span><strong>{{section.name}}</strong><van-icon name="arrow" />
        </button>
      </nav>
      <van-empty v-else description="暂无对应安排" />
    </template>
    <template v-else-if="current">
      <nav class="fc-breadcrumb" aria-label="计划位置"><button type="button" @click="navigate(directory)">目录</button><span>/</span><span>{{current.name}}</span></nav>
      <van-collapse v-model="openItems" :border="false" class="fc-groups personal-care-schedule">
        <van-collapse-item v-for="item in current.items" :key="item.id" :name="item.id" :title="item.label"
          :label="item.unit === '原记录单位' ? '' : item.unit" :value="'每 '+item.intervalDays+' 天'">
          <p v-if="item.content">{{item.content}}</p>
          <p v-if="item.method" class="personal-care-method">{{item.method}}</p>
          <ul class="personal-care-dates" aria-label="计划时间">
            <li v-for="date in item.dates" :key="date.date"><time :datetime="[date.date,date.time].filter(Boolean).join('T')">{{dotDate(date.date)}} {{date.time}}</time></li>
          </ul>
        </van-collapse-item>
      </van-collapse>
    </template>
    <van-empty v-else description="暂无对应安排" />
  </div>`,
};
