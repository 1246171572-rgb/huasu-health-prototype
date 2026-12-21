import {LIFESTYLE_SCENES} from './patient-scene-images.mjs';

export const learningItems=[
 {id:'salt-video',kind:'video',title:'每天少一点盐',typeName:'科普视频',image:LIFESTYLE_SCENES.food,media:'assets/service-completion/activity.webm',duration:'30秒',reward:5,shareReward:5},
 {id:'activity-article',kind:'article',title:'日常活动，量力而行',typeName:'科普图文',image:LIFESTYLE_SCENES.hardware,duration:'图文阅读',shareReward:5},
 {id:'food',kind:'article',title:'三餐怎么记更方便',typeName:'科普图文',image:LIFESTYLE_SCENES.food,duration:'图文阅读',shareReward:5,body:[{title:'先留下三餐记录',text:'按个人已有安排，用照片或文字记下食物和大致份量。'},{title:'把实际情况告诉管家',text:'同时记下时间、食物偏好和遇到的困难，方便下次回顾。'}]},
 {id:'sleep',kind:'article',title:'规律作息，从今晚开始',typeName:'科普图文',image:LIFESTYLE_SCENES.life,duration:'图文阅读',shareReward:5,body:[{title:'记下自己的作息',text:'记录入睡、起床时间和醒来后的感受，保留原有记录口径。'},{title:'按已有安排准备休息',text:'安排安静的睡前活动，遇到持续影响日常生活的困扰时联系服务人员。'}]},
 {id:'activity-preparation',kind:'video',title:'活动前，做三项准备',typeName:'活动视频',image:LIFESTYLE_SCENES.health,media:'assets/service-completion/activity.webm',duration:'18秒',playbackTime:'00:18',reward:5,shareReward:5},
 {id:'quiet-time',kind:'audio',title:'给自己一点安静时间',typeName:'放松音频',media:'assets/service-completion/relax.wav'},
 ...[
  ['glucose-recording','空腹血糖和餐后血糖怎么分开记',LIFESTYLE_SCENES.health,'分开记录测量时点','记下测量日期和时间，再标明是空腹还是餐后。把数值和单位一起记下，方便随访时核对。'],
  ['meal-planning','一日三餐怎么搭配',LIFESTYLE_SCENES.food,'对照您的每日食谱','看看早餐、午餐和晚餐各安排了什么主食、蔬菜和蛋白质食物。实际用餐有变化，可以记下来，下次和健管师交流。'],
  ['activity-recording','把日常活动记下来',LIFESTYLE_SCENES.hardware,'记录活动时间和感受','记下当天做了什么活动、做了多久、当时感觉怎样。这样回顾时容易说清楚。'],
  ['medication-reminder-guide','在哪里看用药提醒',LIFESTYLE_SCENES.health,'查看提醒时间','打开「养护」里的「用药」，点选日期，即可查看已安排的提醒时间。药物的使用继续遵循原有医嘱。'],
  ['followup-preparation','随访前准备什么',LIFESTYLE_SCENES.life,'把想说的事写下来','准备近期记录和想问的问题。可以先写下一件最想和健管师沟通的事，随访时从这件事说起。'],
 ].map(([id,title,image,heading,text])=>({
  id,directions:id==='glucose-recording'?['t2dm']:[],kind:'article',title,typeName:'科普图文',image,duration:'图文阅读',shareReward:5,body:[{title:heading,text}],
 })),
];

export const learningContentFor=id=>learningItems.find(item=>item.id===id);

export const PatientLearningContent={
 props:{item:{type:Object,required:true}},
 emits:['timeupdate','ended'],
 setup(props){
  const {ref,watch}=window.Vue;
  const mediaError=ref(false);
  watch(()=>props.item.id,()=>{mediaError.value=false;});
  return {mediaError};
 },
 template:`
  <section v-if="item.kind==='video'" class="pp-learning-video-card">
   <video class="pcx-video" controls playsinline preload="metadata" :src="item.media" :poster="item.image" :aria-label="item.title" @timeupdate="$emit('timeupdate',$event)" @ended="$emit('ended')" @error="mediaError=true"/>
   <p class="pp-muted">按已有活动安排量力进行。</p>
   <p v-if="mediaError" role="alert">视频暂未加载。</p>
   <slot/>
  </section>
  <section v-else-if="item.kind==='audio'" class="pp-card pp-learning-audio">
   <audio controls preload="metadata" :src="item.media" :aria-label="item.title" @error="mediaError=true"/>
   <p v-if="mediaError" role="alert">音频暂未加载。</p>
  </section>
  <article v-else class="pp-card pp-learning-article">
   <img :src="item.image" :alt="item.title"/>
   <template v-if="item.body"><section v-for="part in item.body" :key="part.title"><h2>{{part.title}}</h2><p>{{part.text}}</p></section></template>
   <template v-else><h2>按自己的安排来</h2><p>熟悉的活动，按健管师已确认的个人安排来做，不和别人比强度。</p><h2>记下实际感受</h2><p>把活动时间、实际感受记下来，有不明白的地方，找健康管家聊一聊。</p></template>
  </article>`,
};
