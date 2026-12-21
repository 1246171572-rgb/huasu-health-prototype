const groups = [
  { title: '精力与活动', items: ['容易疲乏', '白天觉得困倦', '活动后感觉吃力', '容易出汗', '活动时觉得气短'] },
  { title: '睡眠与体感', items: ['入睡时间较长', '夜里容易醒', '醒后仍觉得累', '手脚觉得冷', '口唇或咽部发干'] },
  { title: '饮食与排便', items: ['进餐时间不规律', '喝含糖饮料', '吃油炸食品', '进餐后腹部不适', '排便不规律'] },
  { title: '情绪与身体感受', items: ['情绪低落', '紧张或担心', '日常活动时感觉疼痛', '皮肤发痒', '接触某些食物或物品后觉得不适'] },
];
const options = ['没有', '有时', '经常'];
const questions = groups.flatMap(group => group.items);
const timeFormat = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Shanghai' });
export const recordTime = record => record.capturedAt ? timeFormat.format(new Date(record.capturedAt)) : record.date;

export const ConstitutionScreen = {
  props: { path: { type: String, required: true } },
  setup(props) {
    const { computed, inject, ref, onUnmounted } = window.Vue;
    const { state, go, toast, saveConstitutionRecord } = inject('patientMemberData');
    const [, view, id] = props.path.split('/');
    const record = computed(() => state.constitutionRecords.find(item => item.id === id));
    const recordedAnswers = computed(() => questions.map((label, index) => ({ label, answer: record.value?.answers?.[index] }))
      .filter(item => item.answer));
    const answers = ref(Array(questions.length).fill(''));
    const group = ref(0);
    const groupOffset = computed(() => groups.slice(0, group.value).reduce((sum, item) => sum + item.items.length, 0));
    const answeredCount = computed(() => answers.value.filter(Boolean).length);
    const imageInput = ref(null);
    const photo = ref('');
    const previewOpen = ref(false);
    const readingPhoto = ref(false);
    const error = ref('');
    let active = true;
    onUnmounted(() => { active = false; });

    function capture() {
      error.value = '';
      imageInput.value.click();
    }

    async function selectPhoto(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      event.target.value = '';
      readingPhoto.value = true;
      error.value = '';
      try {
        const image = await createImageBitmap(file);
        try {
          const scale = Math.min(1, 900 / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          if (active) {
            photo.value = canvas.toDataURL('image/jpeg', .82);
            previewOpen.value = true;
          }
        } finally {
          image.close();
        }
      } catch {
        if (active) error.value = '无法读取照片，请重新拍摄。';
      } finally {
        if (active) readingPhoto.value = false;
      }
    }

    function usePhoto() {
      if (!photo.value || readingPhoto.value) return;
      const now = new Date();
      const saved = {
        id: crypto.randomUUID(), photo: photo.value, answers: [...answers.value], capturedAt: now.toISOString(),
        date: now.toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' }),
      };
      if (!saveConstitutionRecord(saved)) {
        error.value = '存储空间不足，未保存本次记录。';
        return;
      }
      previewOpen.value = false;
      toast('体质问卷已存入个人档案');
      go('constitution/record/' + saved.id);
    }

    return {
      state, go, view, record, recordedAnswers, recordTime, groups, options, questions, answers, group, groupOffset,
      answeredCount, imageInput, photo, previewOpen, readingPhoto, error, capture, selectPhoto, usePhoto,
    };
  },
  template: `<div class="stack constitution-screen">
    <template v-if="!view">
      <section class="card constitution-capture">
        <h2 class="section-title">舌照</h2>
        <input ref="imageInput" type="file" accept="image/*" capture="environment" hidden @change="selectPhoto"/>
        <div class="action-row">
          <van-button round type="primary" icon="photograph" :loading="readingPhoto" @click="capture">拍摄</van-button>
          <van-button round plain icon="clock-o" @click="go('constitution/history')">历史记录</van-button>
        </div>
        <p v-if="error && !previewOpen" class="archive-error" role="alert">{{error}}</p>
      </section>
      <section class="card">
        <div class="archive-group-heading"><h2 class="section-title">{{groups[group].title}}</h2><span class="muted">选填 · {{answeredCount}} / {{questions.length}} 项</span></div>
        <div v-for="(question,index) in groups[group].items" :key="question" class="archive-question">
          <h3>{{question}}</h3>
          <div class="archive-options"><button v-for="option in options" :key="option" type="button"
            :aria-pressed="answers[groupOffset+index]===option"
            @click="answers[groupOffset+index]=answers[groupOffset+index]===option?'':option">{{option}}</button></div>
        </div>
        <div class="action-row constitution-pagination">
          <van-button v-if="group>0" round plain @click="group--">上一组</van-button>
          <van-button v-if="group<groups.length-1" round plain @click="group++">下一组</van-button>
        </div>
      </section>
      <van-popup v-model:show="previewOpen" class="constitution-photo-preview" position="bottom" round closeable @close="error=''">
        <h2 class="section-title">确认舌照</h2>
        <img v-if="photo" :src="photo" alt="本次舌照"/>
        <p v-if="error" class="archive-error" role="alert">{{error}}</p>
        <div class="action-row">
          <van-button round plain :loading="readingPhoto" @click="capture">重拍</van-button>
          <van-button round type="primary" :disabled="readingPhoto" @click="usePhoto">使用照片</van-button>
        </div>
      </van-popup>
    </template>

    <template v-else-if="view==='history'">
      <section class="card" aria-label="舌照记录">
        <van-cell v-for="item in state.constitutionRecords" :key="item.id" :title="recordTime(item)" is-link
          class="constitution-history-row" @click="go('constitution/record/' + item.id)">
          <template #icon><img :src="item.photo" alt=""/></template>
        </van-cell>
        <van-empty v-if="!state.constitutionRecords.length" description="暂无舌照记录"/>
      </section>
      <van-button block round type="primary" @click="go('constitution')">新建记录</van-button>
    </template>

    <template v-else-if="record">
      <section class="card constitution-record">
        <h2 class="section-title">舌照</h2>
        <p class="muted">{{recordTime(record)}}</p>
        <img :src="record.photo" alt="已保存的舌照"/>
      </section>
      <section v-if="recordedAnswers.length" class="card">
        <h2 class="section-title">本次填写</h2>
        <van-cell v-for="item in recordedAnswers" :key="item.label" :title="item.label" :value="item.answer"/>
      </section>
      <van-button block round plain @click="go('constitution/history')">查看历史记录</van-button>
    </template>
    <van-empty v-else description="未找到这条舌照记录"><van-button round plain @click="go('constitution/history')">查看历史记录</van-button></van-empty>
  </div>`,
};
