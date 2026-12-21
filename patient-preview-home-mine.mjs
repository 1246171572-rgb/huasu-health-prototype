import {readCompletion} from './service-completion-data.mjs';
import {readExperience} from './service-experience-data.mjs';
import {PatientPreviewIndicators,indicatorsForPatient,confirmedAssessmentScore,HEALTH_SCORE_BANDS,scoreAge,displayDate} from './patient-preview-indicators.mjs';
import {PatientPreviewHealthOverview} from './patient-preview-health-overview.mjs?v=20261126-score-gauge';
// Lightweight page presentation only. Navigation is provided by the patient shell.
const collectionEntries = [
  { route: 'questionnaire', label: '健康问卷', icon: 'notes-o', tone: 'green' },
  { route: 'constitution', label: '体质检测', icon: 'friends-o', tone: 'orange' },
  { route: 'tongue', label: '中医舌诊', icon: 'photograph', tone: 'blue' },
  { route: 'capture', label: '上传报告', icon: 'description-o', tone: 'blue' },
  { route: 'intake', label: '对话建档', icon: 'chat-o', tone: 'green' },
  { route: 'devices', label: '健康设备', icon: 'desktop-o', tone: 'orange' },
];
const topics = [
  { route: 'health-topic/pressure', art: 'pressure', title: '头晕就是血压高吗？', icon: 'like-o', label: '血压高' },
  { route: 'health-topic/sugar', art: 'sugar', title: '血糖高能吃水果吗？', icon: 'flower-o', label: '血糖高' },
  { route: 'health-topic/uric', art: 'uric', title: '尿酸高能喝老火汤吗？', icon: 'hot-o', label: '尿酸高' },
  { route: 'health-topic/medicine', art: 'medicine', title: '降压药能自己停吗？', icon: 'clock-o', label: '已有用药' },
];

// Fixed celebration samples for the existing three cards; no recovery test or delta algorithm.
const indicatorGoodNewsMock={
  ind_283e09f8cbc9:'下降了0.9个百分点！',
  ind_16022e0c64b6:'下降了1.2 mmol/L！',
  ind_898f9e3ecb1a:'下降了2.3 mmol/L！',
};

export const PatientPreviewHomeMine = {
  name: 'PatientPreviewHomeMine',
  components: {PatientPreviewIndicators,PatientPreviewHealthOverview},
  props: { route: { type: String, default: 'home' } },
  setup() {
    const { computed, inject, unref, ref } = window.Vue;
    const ctx = inject('previewContext');
    const myFamily=computed(()=>readCompletion().families.find(f=>f.caseId==='nv1-glucose'));
    const unreadMessages=computed(()=>readExperience().messages.filter(m=>!m.read).length);
    const patient = computed(() => unref(ctx.patient) || {});
    const loggedIn = computed(() => Boolean(unref(ctx.loggedIn)));
    const score = computed(() => confirmedAssessmentScore(patient.value));
    const confirmedScore = computed(()=>score.value?.status==='confirmed' ? score.value : null);
    const scoreBand=computed(()=>HEALTH_SCORE_BANDS.find(x=>x.id===confirmedScore.value?.band));
    const activeIndicatorId=ref('');
    const personalIndicators=computed(()=>indicatorsForPatient(patient.value));
    const activeIndicator=computed(()=>personalIndicators.value.find(item=>item.id===activeIndicatorId.value)||personalIndicators.value[0]||null);
    const setActiveIndicator=item=>{activeIndicatorId.value=item?.id||'';};
    const greeting = computed(() => loggedIn.value ? `${patient.value.name?.slice(0, 1) || '您'}阿姨，您好` : '您好，欢迎来到华溯健康');
    return {
      ctx, myFamily,unreadMessages,patient, loggedIn, greeting, collectionEntries, topics,confirmedScore,scoreBand,scoreAge,displayDate,activeIndicator,setActiveIndicator,indicatorGoodNewsMock,
      go: target => ctx.go(target),
      openChat: () => ctx.openChat(),
      logout: () => ctx.logout(),
    };
  },
  template: `
  <div v-if="route === 'home'" class="pp-home"><van-notice-bar v-if="loggedIn" class="pe-main-notice" left-icon="volume-o" text="您的健康周报已送达，点这里查看" mode="link" @click="go('health-reports')"/>
    <section class="pp-card pp-home-collection" aria-label="高频健康操作">
      <div class="pp-home-entries">
        <button v-for="entry in collectionEntries" :key="entry.route" :class="'pp-home-entry pp-home-entry--' + entry.tone" @click="go(entry.route)">
          <span><van-icon :name="entry.icon" /></span><strong>{{ entry.label }}</strong>
        </button>
      </div>
    </section>

    <section class="pp-section pp-home-topics" aria-labelledby="pp-topics-title">
      <div class="pp-heading"><div><h2 id="pp-topics-title">四高不踩坑</h2><p class="pp-muted">每天三分钟，弄明白一点</p></div><van-tag plain type="primary">健康科普</van-tag></div>
      <div class="pp-home-topic-grid">
        <button v-for="topic in topics" :key="topic.route" :class="'pp-home-topic pp-home-topic--'+topic.art" @click="go(topic.route)">
          <span class="pp-home-topic-art"><img :src="'assets/patient-preview/topics/'+topic.art+'.svg?v=20261030'" width="320" height="160" :alt="topic.label+'科普插图'"/><span class="pp-home-topic-label">{{ topic.label }}</span></span>
          <strong>{{ topic.title }}</strong><span class="pp-home-topic-more">看一看 <van-icon name="arrow" /></span>
        </button>
      </div>
    </section>

    <p class="pp-home-note">本页面只帮您记录和提醒，不能代替医生诊断，不舒服请及时就医。</p>
  </div>

  <div v-else class="pp-mine">
    <template v-if="loggedIn">
      <button class="pp-card pp-mine-personal-row" @click="go('profile')" aria-label="查看个人详细信息与评分时间"><strong class="pp-personal-name">{{patient.name}}</strong><span class="pp-personal-sex">{{patient.sex}}</span><span class="pp-personal-score">{{confirmedScore?confirmedScore.value+'分':'待评分'}}</span><span v-if="scoreBand" class="pp-personal-health-icon" :style="{color:scoreBand.color}" :aria-label="scoreBand.label" :title="scoreBand.label"><van-icon :name="scoreBand.icon"/></span><van-icon class="pp-personal-arrow" name="arrow"/></button>

      <!-- Prototype UI only: mirror the displayed card, without judging recovery or normality. -->
      <section v-if="activeIndicator?.records.length>1&&indicatorGoodNewsMock[activeIndicator.id]" class="pp-progress-good-news" aria-label="指标喜讯" :data-indicator-id="activeIndicator.id"><div class="pp-progress-good-news-copy"><strong><van-icon name="smile-o"/>恭喜你！</strong><span class="pp-progress-good-news-indicator">{{activeIndicator.label}}{{indicatorGoodNewsMock[activeIndicator.id]}}</span><span class="pp-progress-good-news-values">{{activeIndicator.records[0][1]}} → {{activeIndicator.records.at(-1)[1]}} {{activeIndicator.unit}}</span><small class="pp-progress-good-news-encouragement">每一点进步，都值得庆祝。</small></div><van-button type="primary" size="small" @click="go('progress-share/indicator/'+activeIndicator.id)">炫耀一下</van-button></section>
      <patient-preview-health-overview :score="confirmedScore" :band="scoreBand"/>
      <patient-preview-indicators @active-indicator="setActiveIndicator"/>
      <van-cell-group inset class="pp-progress-share-entry"><van-cell title="晒晒我的进步" icon="share-o" is-link @click="go('progress-share/score')"/></van-cell-group>
    </template>
    <section v-else class="pp-card pp-mine-guest">
      <span class="pp-mine-avatar"><van-icon name="user-o" /></span><h1>欢迎使用华溯健康</h1><p class="pp-muted">登录后，查看本人的记录与服务</p>
      <van-button block type="primary" @click="go('login')">登录</van-button><van-button block plain type="primary" @click="go('register')">注册账号</van-button>
    </section>

    <section class="pp-section pp-mine-services" aria-labelledby="pp-services-title">
      <div class="pp-heading"><h2 id="pp-services-title">有需要，有人陪</h2></div>
      <button class="pp-mine-service-card" @click="go('accompany')">
        <img src="assets/patient-preview/accompany-doctor.svg" width="640" height="300" alt="陪诊与院方真人医生服务入口示意" />
        <span class="pp-mine-service-caption"><span><strong>陪诊 · 真人医生</strong><small>直接联系院方医生，或安排陪诊</small></span><van-icon name="arrow" /></span>
      </button>

    </section>

    <template v-if="loggedIn">
      <section class="pp-card sc-family-entry"><div class="pp-heading"><h2>我的家庭</h2><van-button plain size="small" @click="go('family-center')">进入家庭</van-button></div><div class="sc-family-members"><button v-for="m in myFamily.members" :key="m.id" @click="go('family-members')"><span>{{m.name.slice(0,1)}}</span><strong>{{m.relation}}</strong></button></div><van-cell title="家庭简报 · 共同安排 · 温暖相册" is-link @click="go('family-center')"/></section>
      <section class="pp-card pp-mine-orders">
        <div class="pp-heading"><h2>订单与服务</h2><button class="pp-mine-text-link" @click="go('orders')">全部订单 <van-icon name="arrow" /></button></div>
        <van-grid :column-num="4" :border="false"><van-grid-item icon="orders-o" text="我的订单" @click="go('orders')" /><van-grid-item icon="gift-o" text="服务权益" @click="go('membership')" /><van-grid-item icon="calendar-o" text="我的预约" @click="go('appointments')" /><van-grid-item icon="after-sale" text="售后帮助" @click="go('aftersales')" /></van-grid>
      </section>
      <van-cell-group inset class="pp-mine-links"><van-cell title="我的档案" icon="records-o" is-link @click="go('archive')" /><van-cell title="消息" icon="chat-o" :value="unreadMessages?unreadMessages+'条未读':'全部已读'" is-link @click="go('message-center')"/><van-cell title="健康周报与阶段报告" icon="chart-trending-o" is-link @click="go('health-reports')"/><van-cell title="联系健康管家" icon="comment-o" is-link @click="go('feedback-center')"/><van-cell title="暖心关怀" icon="like-o" is-link @click="go('care-center')"/><van-cell title="邀请家人 · 家属体验券" icon="share-o" is-link @click="go('service-referral')"/><van-cell title="我的家庭" icon="friends-o" is-link @click="go('family-center')"/><van-cell title="我的报告" icon="description-o" is-link @click="go('reports')" /><van-cell title="健康设备" icon="desktop-o" is-link @click="go('devices')" /></van-cell-group>
    </template>
    <van-cell-group inset class="pp-mine-links"><van-cell title="联系健康管家" icon="service-o" is-link @click="go('help')" /><van-cell title="服务团队" icon="friends-o" is-link @click="go('team')" /><van-cell title="隐私与授权" icon="shield-o" is-link @click="go('privacy')" /></van-cell-group>
    <van-button v-if="loggedIn" class="pp-mine-logout" block plain @click="logout">退出登录</van-button>
  </div>`,
};
