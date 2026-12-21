const categories = [
  {id:'blood-count', name:'血常规'},
  {id:'urinalysis', name:'尿常规'},
  {id:'liver-function', name:'肝功能'},
  {id:'kidney-function', name:'肾功能'},
  {id:'blood-glucose', name:'血糖'},
  {id:'blood-lipids', name:'血脂'},
  {id:'other', name:'其他医学报告'},
];
const legacyReportKinds = ['exam', 'lab', 'imaging'];
const findCategory = id => categories.find(item => item.id === (legacyReportKinds.includes(id) ? 'other' : id));
export const reportCategoryName = id => findCategory(id)?.name || '';
const maxFileBytes = 2 * 1024 * 1024;
const maxAttachmentCharacters = 3 * 1024 * 1024;

function seedReports(state, reports) {
  if (state.reportListsInitialized) return;
  for (const {id, title, name, kind, date, source, rows, values, attachment} of reports) {
    if (state.uploadedReports.some(report => report.id === id)) continue;
    state.uploadedReports.push({
      id, title:title || name, kind:findCategory(kind)?.id || 'other', date, source:source || '本人上传', attachment,
      rows:rows || values?.map(({key, value, unit}) => [key, [value, unit].filter(item => item !== '').join(' ')]),
    });
  }
  state.reportListsInitialized = true;
}

function fileKind(file) {
  if (/^image\/(jpeg|png|gif|webp|bmp|avif)$/.test(file.type)) return 'image';
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf';
  if (/\.docx?$/i.test(file.name)) return 'word';
  return '';
}

function readAttachment(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const ReportsScreen = {
  name:'ReportsScreen',
  props:{path:{type:String,required:true}},
  setup(props) {
    const {ref, reactive, computed, inject, onUnmounted, unref} = window.Vue;
    const {state, go, back, toast, reportSeed} = inject('patientMemberData');
    seedReports(state, unref(reportSeed) || []);
    const [, page, id, uploadKind] = props.path.split('/');
    const category = page === 'medical' ? findCategory(id) : null;
    const current = computed(() => state.uploadedReports.find(record => record.id === id && findCategory(record.kind)));
    const editMode = page === 'edit' && id !== 'new';
    const draft = reactive({
      title:current.value?.title || '',
      date:current.value?.date || '',
      kind:findCategory(current.value?.kind ?? uploadKind)?.id || 'other',
      attachment:current.value?.attachment || null,
    });
    const scale = ref(100);
    const fileError = ref('');
    const reading = ref(false);
    const displayedReports = computed(() => state.uploadedReports.filter(item => category && findCategory(item.kind) === category)
      .sort((left, right) => right.date.localeCompare(left.date)));
    const mime = computed(() => current.value?.attachment?.type || '');
    const previewUrl = ref('');
    const pdfUrl = computed(() => previewUrl.value ? previewUrl.value + '#toolbar=0&zoom=' + scale.value : '');
    const preview = record => go('reports/preview/' + record.id);
    const changeScale = amount => { scale.value = Math.max(75, Math.min(200, scale.value + amount)); };
    let disposed = false;
    if (page === 'preview' && mime.value === 'pdf') {
      const attachment = current.value.attachment;
      fetch(attachment.url).then(response => response.blob()).then(blob => {
        if (!disposed) previewUrl.value = URL.createObjectURL(new Blob([blob], {type:'application/pdf'}));
      }).catch(() => { if (!disposed) fileError.value = '暂时无法打开报告原件。'; });
    }
    onUnmounted(() => {
      disposed = true;
      if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
    });

    async function selectFile(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const type = fileKind(file);
      event.target.value = '';
      fileError.value = '';
      if (!type) { fileError.value = '请选择图片、PDF 或 Word 文件。'; return; }
      if (file.size > maxFileBytes) { fileError.value = '请选择不超过 2 MB 的文件。'; return; }
      reading.value = true;
      try {
        const url = await readAttachment(file);
        const used = state.uploadedReports.filter(record => record.id !== id).reduce((total, record) => total + (record.attachment?.url.length || 0), 0);
        if (used + url.length > maxAttachmentCharacters) {
          fileError.value = '此设备剩余空间不足，请选择较小的文件。';
          return;
        }
        draft.attachment = {url,type,name:file.name};
        if (!draft.title.trim()) draft.title = file.name.replace(/\.[^.]+$/, '');
      } catch {
        fileError.value = '无法读取这个文件，请重新选择。';
      } finally {
        reading.value = false;
      }
    }

    function saveReport() {
      fileError.value = '';
      if (!draft.title.trim()) { fileError.value = '请填写报告名称。'; return; }
      if (!draft.date) { fileError.value = '请选择原报告日期。'; return; }
      if (!draft.attachment && !current.value?.rows) { fileError.value = '请先选择报告原件。'; return; }
      const record = {
        ...current.value, id:current.value?.id || crypto.randomUUID(), title:draft.title.trim(),
        date:draft.date, kind:draft.kind, source:current.value?.source || '本人上传', attachment:draft.attachment,
      };
      const index = state.uploadedReports.findIndex(item => item.id === record.id);
      if (index >= 0) state.uploadedReports.splice(index, 1, record);
      else state.uploadedReports.push(record);
      toast(editMode ? '已保存修改' : '报告已上传');
      back();
    }

    async function removeReport(record) {
      try {
        await window.vant.showConfirmDialog({title:'删除报告',message:'确定删除「' + record.title + '」及其上传附件？',confirmButtonText:'删除'});
      } catch {
        return;
      }
      const index = state.uploadedReports.findIndex(item => item.id === record.id);
      if (index < 0) return;
      state.uploadedReports.splice(index, 1);
      toast('报告已删除');
      if (page === 'preview') back();
    }
    return {
      categories, go, back, page, current, editMode, draft, category, scale,
      fileError, reading, reportCategoryName, displayedReports, mime, pdfUrl, preview,
      changeScale, selectFile, saveReport, removeReport,
    };
  },
  template:`
    <div class="stack report-screen">
      <section v-if="!page || (page === 'medical' && !category)" class="card report-link-card" aria-label="报告分类">
        <van-cell v-for="item in categories" :key="item.id" :title="item.name" icon="description-o" is-link @click="go('reports/medical/' + item.id)"/>
        <van-cell title="健康检测机器人" icon="scan" is-link @click="go('report/robot')"/>
      </section>

      <template v-else-if="category">
        <section class="card">
          <header class="report-section-head"><h2 class="section-title">报告记录</h2><span class="muted">{{ displayedReports.length }} 份</span></header>
          <p v-if="!displayedReports.length" class="report-empty">暂无此类报告</p>
          <article v-for="record in displayedReports" :key="record.id" class="report-item">
            <van-cell :title="record.title" :label="record.date + ' · ' + reportCategoryName(record.kind)" icon="description-o" is-link @click="preview(record)"/>
            <div class="action-row report-item-actions">
              <van-button plain size="small" @click="go('reports/edit/' + record.id)">编辑</van-button>
              <van-button plain size="small" @click="removeReport(record)">删除</van-button>
            </div>
          </article>
        </section>
        <van-button type="primary" block icon="plus" @click="go('reports/edit/new/' + category.id)">上传报告</van-button>
      </template>

      <form v-else-if="page === 'edit' && (!editMode || current)" class="stack" @submit.prevent="saveReport">
        <section class="card field-stack">
          <h2 class="section-title">报告信息</h2>
          <van-field v-model="draft.title" label="报告名称" label-align="top" maxlength="80" required />
          <van-field v-model="draft.date" label="报告日期" label-align="top" type="date" required />
          <template v-if="editMode">
            <h3 class="report-field-heading">报告类别</h3>
            <van-radio-group v-model="draft.kind" class="report-radio">
              <van-radio v-for="item in categories" :key="item.id" :name="item.id">{{ item.name }}</van-radio>
            </van-radio-group>
          </template>
          <van-cell v-else title="报告类别" :value="reportCategoryName(draft.kind)"/>
        </section>
        <section class="card field-stack">
          <h2 class="section-title">报告原件</h2>
          <label class="report-file">
            <van-icon name="plus" aria-hidden="true"/>
            <span><strong>{{ draft.attachment ? '更换报告附件' : current?.rows ? '更换报告原件' : '选择报告附件' }}</strong><small class="muted">{{ draft.attachment?.name || '图片、PDF 或 Word' }}</small></span>
            <input type="file" aria-label="选择报告附件" accept=".jpg,.jpeg,.png,.gif,.webp,.bmp,.avif,.pdf,.doc,.docx" @change="selectFile">
          </label>
          <img v-if="draft.attachment?.type === 'image'" class="report-selected-image" :src="draft.attachment.url" alt="已选报告原件">
          <p v-if="fileError" class="report-error" role="alert">{{ fileError }}</p>
        </section>
        <div class="action-row report-save-actions">
          <van-button plain @click="back()">取消</van-button>
          <van-button type="primary" native-type="submit" :loading="reading">{{ editMode ? '保存修改' : '确认上传' }}</van-button>
        </div>
      </form>

      <template v-else-if="page === 'preview' && current">
        <section class="card">
          <header class="report-section-head"><h2 class="section-title">{{ current.title }}</h2></header>
          <p class="muted report-meta"><time :datetime="current.date">{{ current.date }}</time> · {{ current.source }}</p>
          <div class="action-row report-preview-actions">
            <van-button plain size="small" @click="go('reports/edit/' + current.id)">编辑</van-button>
            <van-button plain size="small" @click="removeReport(current)">删除</van-button>
          </div>
        </section>
        <section class="card report-preview">
          <header class="report-section-head"><h2 class="section-title">报告原件</h2></header>
          <div v-if="mime !== 'word'" class="report-zoom" aria-label="原件缩放">
            <van-button size="small" plain :disabled="scale <= 75" aria-label="缩小报告" @click="changeScale(-25)"><van-icon name="minus"/> 缩小</van-button>
            <output class="report-scale" aria-live="polite">{{ scale }}%</output>
            <van-button size="small" plain :disabled="scale >= 200" aria-label="放大报告" @click="changeScale(25)"><van-icon name="plus"/> 放大</van-button>
          </div>
          <div v-if="mime === 'image' || mime === 'pdf' || current.rows" class="report-viewer" tabindex="0" aria-label="报告原件预览">
            <div v-if="mime === 'image'" class="report-zoom-item" :style="{width:scale+'%'}"><img :src="current.attachment.url" :alt="current.title + '原件'"></div>
            <iframe v-else-if="mime === 'pdf' && pdfUrl" class="report-pdf" :src="pdfUrl" title="PDF 报告阅读区"></iframe>
            <article v-else-if="!mime && current.rows" class="report-document" :style="{width:scale+'%',fontSize:(scale/100)+'rem'}">
              <h3>{{ current.title }}</h3><p class="muted">{{ current.date }} · {{ current.source }}</p>
              <table><thead><tr><th>记录项目</th><th>结果</th></tr></thead><tbody><tr v-for="[label,value] in current.rows" :key="label"><td>{{ label }}</td><td>{{ value }}</td></tr></tbody></table>
            </article>
          </div>
          <p v-if="fileError" class="report-error" role="alert">{{ fileError }}</p>
          <p v-if="mime === 'word'" class="muted">请下载原件查阅。</p>
          <van-button v-if="current.attachment" tag="a" :href="pdfUrl || current.attachment.url" :download="current.attachment.name" block plain icon="down" class="report-download">下载原件</van-button>
        </section>
      </template>

      <van-empty v-else description="未找到这份报告"><van-button plain @click="back()">返回</van-button></van-empty>
    </div>`,
};
