import { PATIENT_MANAGEMENT_INTROS } from '../../patient-management-intro.mjs';
import { PATIENT_FULL_CASE } from '../../patient-full-case-data.mjs?v=20261106-fullcase3';

const standardPlan = PATIENT_MANAGEMENT_INTROS.find(direction => direction.id === 't2dm');
const planLinks = [['方案内容', 'plan/contents'], ['执行计划', 'plan/execution'], ['随访计划', 'plan/followup']];

const reading = row => row?.value || '—';
const scoreText = score => Number.isFinite(score) ? score + ' 分' : '';
const reportSections = report => [
  { title: '评估信息', fields: [
    ['姓名', report.name], ['评估编号', report.number], ['性别', report.sex], ['评估类型', report.type],
    ['年龄', report.age == null || report.age === '' ? '' : report.age + ' 岁'], ['评估日期', report.date], ['报告版本', report.version], ['报告总分', scoreText(report.score)],
  ] },
  { title: '评估范围', fields: [['管理方向', report.direction], ['评估期间', report.period]] },
  { title: '本次评估依据', fields: (report.evidence || []).map(row => [row.label, reading(row)]) },
  { title: '记录变化', fields: (report.comparison || []).map(row => [row.label, reading(row)]) },
  { title: '评估正文', content: report.content },
  report.assessmentType === 'self'
    ? { title: '报告状态', fields: [['报告状态', report.status]] }
    : { title: '审核信息', fields: [['审核状态', report.status], ['审核人', report.reviewer], ['审核时间', report.reviewedAt]] },
].map(section => section.fields ? { ...section, fields: section.fields.filter(([, value]) => value != null && value !== '') } : section)
  .filter(section => section.content || section.fields?.length);

function reportText(report) {
  return [report.title, ...reportSections(report).map(section => [
    section.title, section.content ?? section.fields.map(row => row.filter(Boolean).join('　')).join('\n'),
  ].join('\n'))].join('\n\n');
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

function reportFile(report) {
  const sections = reportSections(report).map(section => `<section><h2>${escapeHtml(section.title)}</h2>${section.content
    ? '<p>' + escapeHtml(section.content) + '</p>'
    : '<table><tbody>' + section.fields.map(([label, value, detail]) => `<tr><th scope="row">${escapeHtml(label)}${detail ? '<small>' + escapeHtml(detail) + '</small>' : ''}</th><td>${escapeHtml(value)}</td></tr>`).join('') + '</tbody></table>'}</section>`).join('');
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(report.title)}</title>
    <style>body{font:17px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:#171717;background:#f4f4f4;margin:0;padding:22px}
    main{box-sizing:border-box;max-width:700px;margin:auto;background:#fff;border:1px solid #ddd;border-radius:16px;padding:clamp(16px,5vw,38px)}
    h1{font-size:28px;margin:0}h2{font-size:20px;margin:24px 0 12px}p{margin:0;white-space:pre-wrap}
    table{width:100%;border-collapse:collapse}th,td{padding:9px 0;border-bottom:1px solid #e6e6e6;text-align:left}td{text-align:right}small{display:block;color:#555}
    @media print{body{padding:0;background:#fff}main{border:0}}</style></head>
    <body><main><h1>${escapeHtml(report.title)}</h1>${sections}</main></body></html>`;
  return new File([html], report.title + '-' + report.date + '.html', { type: 'text/html;charset=utf-8' });
}

function downloadFile(report) {
  const file = reportFile(report);
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const AssessmentScreen = {
  props: { path: { type: String, required: true } },
  setup(props) {
    const { computed, inject, ref, unref } = window.Vue;
    const { state, patient, enrollmentStatus, assessmentReports, assessmentEmptyText = '暂无已推送的评估报告', go, toast } = inject('patientMemberData');
    const enrolled = computed(() => unref(enrollmentStatus) === '已入组');
    const personal = computed(() => enrolled.value && unref(patient)?.id === PATIENT_FULL_CASE.patientId
      && PATIENT_FULL_CASE.status === 'confirmed' ? PATIENT_FULL_CASE : null);
    const reports = computed(() => (unref(assessmentReports) || []).map(report => ({
      ...report,
      sex: report.sex || state.profile?.sex || unref(patient)?.sex,
      age: report.age ?? unref(patient)?.age,
    })));
    const shownReport = computed(() => props.path === 'assessment' ? reports.value[0] : reports.value.find(row => encodeURIComponent(row.id) === props.path.split('/')[2]));
    const sections = computed(() => shownReport.value ? reportSections(shownReport.value) : []);
    const chosenIds = ref(reports.value.slice(0, 2).map(row => row.id));
    const comparison = ref([]);
    const shareOpen = ref(false);
    const shareText = computed(() => shownReport.value ? reportText(shownReport.value) : '');
    const compare = () => {
      comparison.value = reports.value.filter(row => chosenIds.value.includes(row.id));
    };
    const comparisonFields = computed(() => [...new Set(comparison.value.flatMap(row => (row.evidence || []).map(item => item.label)))]);
    const planOpen = ref([]);
    const conditioningOpen = ref([]);
    const reminders = computed(() => state.reminders);
    const reminderOpen = ref([]);

    async function share() {
      const report = shownReport.value;
      if (!report) return;
      const file = reportFile(report);
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ title: report.title, files: [file] });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      shareOpen.value = true;
    }

    async function copyReport() {
      try {
        await navigator.clipboard.writeText(shareText.value);
        toast('已复制报告内容');
      } catch {
        document.querySelector('.assess-share textarea')?.select();
        toast('请选择报告内容后复制');
      }
    }

    return {
      go, reports, shownReport, sections, assessmentEmptyText, chosenIds, reading, scoreText, encodeURIComponent,
      comparison, comparisonFields, compare, downloadFile, share, shareOpen, shareText, copyReport, personal,
      enrolled, standardPlan, planLinks, planOpen, conditioningOpen, reminders, reminderOpen,
    };
  },
  template: `<div class="stack">
    <template v-if="path === 'assessment' || path.startsWith('assessment/preview/')">
      <template v-if="shownReport">
        <article class="stack assess-document" :aria-label="shownReport.title">
          <section v-for="(section,index) in sections" :key="section.title" class="card">
            <h2 v-if="index===0" class="section-title assess-report-title">{{shownReport.title}}</h2>
            <h3>{{section.title}}</h3>
            <p v-if="section.content" class="assess-report-body">{{section.content}}</p>
            <template v-else>
              <van-cell v-for="[label,value,detail] in section.fields" :key="label" :title="label" :value="value" :label="detail"/>
            </template>
          </section>
        </article>
        <div class="action-row assess-actions">
          <van-button plain type="primary" icon="share-o" @click="share">分享报告</van-button>
          <van-button type="primary" icon="down" @click="downloadFile(shownReport)">下载报告</van-button>
        </div>
        <van-dialog v-model:show="shareOpen" title="分享报告" :show-confirm-button="false" close-on-click-overlay>
          <div class="assess-share">
            <van-field :model-value="shareText" readonly type="textarea" rows="4" label="报告内容" />
            <van-button block type="primary" @click="copyReport">复制报告内容</van-button>
            <van-button block plain @click="downloadFile(shownReport)">下载文件</van-button>
            <van-button block plain @click="shareOpen = false">关闭</van-button>
          </div>
        </van-dialog>
        <section v-if="path === 'assessment' && reports.length > 1" class="card assess-versions">
          <h2 class="section-title">评估报告</h2>
          <van-cell v-for="row in reports" :key="row.id" :title="row.type" :label="row.date + ' · ' + row.version"
            :value="scoreText(row.score)" is-link @click="go('assessment/preview/' + encodeURIComponent(row.id))"/>
          <van-button block plain type="primary" icon="bar-chart-o" @click="go('assessment/compare')">查看对比报告</van-button>
        </section>
        <slot name="assessment-footer"/>
      </template>
      <section v-else class="card"><van-empty :description="assessmentEmptyText"/></section>
    </template>

    <template v-else-if="path === 'assessment/compare'">
      <section class="card assess-versions">
        <h2 class="section-title">选择对比报告</h2>
        <van-checkbox-group v-model="chosenIds" class="assess-version-options" @change="comparison = []">
          <van-checkbox v-for="row in reports" :key="row.id" :name="row.id" shape="square">
            <span class="assess-version-name"><strong>{{row.type}}</strong><small>{{[row.date, scoreText(row.score)].filter(Boolean).join(' · ')}}</small></span>
          </van-checkbox>
        </van-checkbox-group>
        <van-button block type="primary" :disabled="chosenIds.length < 2" @click="compare">查看对比报告</van-button>
      </section>
      <section v-if="comparison.length" class="card assess-comparison">
        <h2 class="section-title">报告对比</h2>
        <div class="assess-table-scroll" tabindex="0" aria-label="各期报告对比">
          <table>
            <thead><tr><th scope="col">评估项目</th><th v-for="row in comparison" :key="row.id" scope="col">{{row.type}}</th></tr></thead>
            <tbody>
              <tr><th scope="row">报告总分</th><td v-for="row in comparison" :key="row.id">{{scoreText(row.score) || '—'}}</td></tr>
              <tr v-for="label in comparisonFields" :key="label"><th scope="row">{{label}}</th><td v-for="row in comparison" :key="row.id">{{reading(row.evidence?.find(item => item.label === label))}}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template v-else-if="path === 'plan'">
      <section class="card assess-plan">
        <van-empty v-if="enrolled && !personal" description="暂未收到个人方案" />
        <template v-else>
          <div class="assess-lead-heading"><span class="status-pill">{{enrolled ? '本人方案' : '标准方案'}}</span><van-icon name="description-o" /></div>
          <h2 class="section-title">{{personal?.title || standardPlan.title}}</h2>
          <template v-if="personal">
            <p class="muted">{{personal.author}} · V{{personal.version}} · 健管师已确认</p>
            <p class="muted">{{personal.start}} 至 {{personal.end}}</p>
            <p>{{personal.goal}}</p>
            <van-cell v-for="[label,route] in planLinks" :key="route" :title="label" is-link @click="go(route)"/>
          </template>
          <van-collapse v-else v-model="planOpen" class="assess-collapse">
            <van-collapse-item v-for="section in standardPlan.sections" :key="section.title" :name="section.title" :title="section.title">
              {{section.content}}
            </van-collapse-item>
          </van-collapse>
        </template>
      </section>
    </template>

    <template v-else-if="path === 'medication'">
      <section class="card assess-plan">
        <van-empty v-if="!reminders.length" description="暂无用药提醒安排" />
        <van-collapse v-else v-model="reminderOpen" class="assess-collapse">
          <van-collapse-item v-for="(item,index) in reminders" :key="item.id || index" :name="index"
            :title="item.name || '已有用药安排'" :value="item.time">
            <p>{{item.detail || '按本人已有安排查看提醒。'}}</p>
          </van-collapse-item>
        </van-collapse>
      </section>
    </template>

    <template v-else-if="path === 'conditioning'">
      <section class="card assess-plan">
        <h2 class="section-title">日常调理安排</h2>
        <van-collapse v-model="conditioningOpen" class="assess-collapse">
          <van-collapse-item name="routine" title="作息记录">记录入睡、起床时间和日常感受。</van-collapse-item>
          <van-collapse-item name="movement" title="活动与休息">记录日常活动时长及休息情况。</van-collapse-item>
        </van-collapse>
      </section>
    </template>
  </div>`,
};
