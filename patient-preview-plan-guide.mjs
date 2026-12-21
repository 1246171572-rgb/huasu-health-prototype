// Fixed, patient-visible explanation of the existing confirmed plan. No generation or clinical rules.
export const PATIENT_PLAN_GUIDE_UI_FIELDS=[
 {route:'management',key:'planExplanation',path:'PatientPreviewPlanGuide.visible',kind:'ui_only',note:'打开固定方案说明；只读已有plan.goal、author和version，按原有页面跳转'},
 {route:'plan',key:'planExplanation',path:'PatientPreviewPlanGuide.visible',kind:'ui_only',note:'与养护首页同一说明组件；无方案生成、审核或医学判断'},
 {route:'reminders',key:'checkinEncouragement',path:'PatientPreviewCare.checkinEncouragement',kind:'ui_only',note:'原打卡确认后仅显示一句鼓励，不改变任务定义、积分及完成规则'}
];

export const PatientPreviewPlanGuide={
 name:'PatientPreviewPlanGuide',props:{plan:{type:Object,required:true}},
 setup(){const {ref,inject}=window.Vue;const visible=ref(false),ctx=inject('previewContext');const open=target=>{visible.value=false;ctx.go(target);};return{visible,open};},
 template:`<div class="pp-plan-guide-entry">
  <van-button block plain type="primary" icon="chat-o" @click="visible=true">让AI讲讲这份方案</van-button>
  <van-popup v-model:show="visible" position="bottom" round closeable safe-area-inset-bottom class="pp-plan-guide-popup" aria-label="AI健康管家讲方案">
   <header class="pp-plan-guide-header"><span><van-icon name="smile-o"/></span><div><h2>这份方案，简单说</h2><p>AI健康管家</p></div></header>
   <p class="pp-plan-guide-source">按 {{plan.author}} 确认的 V{{plan.version}} 方案说明</p>
   <ol class="pp-plan-guide-steps">
    <li><span>1</span><div><h3>这一阶段，先做好这些</h3><p>{{plan.goal}}</p></div></li>
    <li><span>2</span><div><h3>每天的事，去打卡看</h3><p>按已有安排，一件件来。</p><button @click="open('education')">看看今日提醒<van-icon name="arrow"/></button></div></li>
    <li><span>3</span><div><h3>每周一起回顾</h3><p>每周三与健管师聊聊，具体时间再沟通。</p><button @click="open('followup-plan')">查看随访安排<van-icon name="arrow"/></button></div></li>
   </ol>
   <van-button block type="primary" @click="visible=false">明白了，按自己的节奏来</van-button>
  </van-popup>
 </div>`
};
