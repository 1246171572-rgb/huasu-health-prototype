// Static conversation artwork for the approved accompaniment flow. No message is sent.
export const PatientAccompanyWecom={
 name:'PatientAccompanyWecom',
 props:{show:Boolean,manager:String,patientName:String,purpose:{type:String,default:'accompany'}},
 emits:['update:show'],
 template:`<van-popup :show="show" @update:show="$emit('update:show',$event)" position="right" teleport="body" class="accompany-wecom" aria-label="真人管家企微对话" :duration="0.2">
  <header class="accompany-wecom-header">
   <van-button icon="arrow-left" plain :aria-label="purpose==='accompany'?'返回陪诊':'返回原页面'" @click="$emit('update:show',false)"/>
   <div><h1>{{manager||'真人健康管家'}}</h1><p>真人管家 · 企业微信</p></div>
   <span class="accompany-wecom-menu" aria-hidden="true">···</span>
  </header>
  <main class="accompany-wecom-messages" :aria-label="purpose==='accompany'?'陪诊需求对话':'管家企微对话'">
   <template v-if="purpose==='accompany'">
   <div class="accompany-wecom-row is-patient"><p>我想找人陪诊。</p><span class="accompany-wecom-avatar">{{(patientName||'我').slice(0,1)}}</span></div>
   <div class="accompany-wecom-row"><span class="accompany-wecom-avatar is-manager">{{(manager||'管家').slice(0,1)}}</span><div><small>{{manager||'真人健康管家'}}</small><p>您好，我是您的真人健康管家。陪诊需求由我和您沟通对接。</p></div></div>
   <div class="accompany-wecom-row"><span class="accompany-wecom-avatar is-manager">{{(manager||'管家').slice(0,1)}}</span><div><small>{{manager||'真人健康管家'}}</small><p>您计划哪天、到哪家医院？需要哪些陪同协助？</p></div></div>
   </template>
   <template v-else>
    <div class="accompany-wecom-row is-patient"><p>您好，想了解一下我最近的养护安排。</p><span class="accompany-wecom-avatar">{{(patientName||'我').slice(0,1)}}</span></div>
    <div class="accompany-wecom-row"><span class="accompany-wecom-avatar is-manager">{{(manager||'管家').slice(0,1)}}</span><div><small>{{manager||'真人健康管家'}}</small><p>{{patientName?patientName+'，':''}}您好，我是{{manager||'您的健康管家'}}。方案执行、日常打卡和服务安排，有不清楚的地方都可以在这里和我说。</p></div></div>
    <div class="accompany-wecom-row is-patient"><p>想问问每天的饮食和活动应该怎么安排。</p><span class="accompany-wecom-avatar">{{(patientName||'我').slice(0,1)}}</span></div>
    <div class="accompany-wecom-row"><span class="accompany-wecom-avatar is-manager">{{(manager||'管家').slice(0,1)}}</span><div><small>{{manager||'真人健康管家'}}</small><p>好的，我们就从每天的饮食和活动聊起。您最近哪一餐最难安排？平时方便在什么时间活动？</p></div></div>
   </template>
  </main>
  <footer class="accompany-wecom-compose" aria-label="对话输入栏"><van-icon name="volume-o" aria-hidden="true"/><div class="accompany-wecom-input" aria-hidden="true"></div><van-icon name="smile-o" aria-hidden="true"/><van-icon name="add-o" aria-hidden="true"/></footer>
 </van-popup>`,
};
