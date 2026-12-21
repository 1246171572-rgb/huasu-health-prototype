import {PatientModuleChatWelcome,PatientModuleChatShortcuts} from './patient-module-chat-home.mjs';
import {PatientCheckinHome} from './patient-checkin-home.mjs?v=20261201-compact-checkin';
import {PatientCheckinPages} from './patient-checkin-pages.mjs';
import {PatientWenkangInput} from './patient-wenkang-input.mjs';
import {PatientChatHistory,PatientChatPlus,PatientChatSound,usePatientChatSound} from './patient-wenkang-menus.mjs?v=20261201-chat-menu';
import {CHECKIN_ENTRIES,checkinEntry} from './patient-checkin-entries.mjs';
import {tasks} from './patient-preview-care.mjs';
import {ensureCheckinMock,persistCheckin} from './patient-checkin-mock.mjs';
import {browserIntakeChat} from './intake-browser-client.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';

const businessKeys=['points','completed','taskRewards','lastTaskReward','checkinDaily','taskRecordDraft','checkinMock','rewardSettings','videoViewed','videoClaimed','sharedLearning','seniorAssist'];
const chatEntries=['today','welfare','history','points','gifts','lottery'].map(id=>CHECKIN_ENTRIES.find(item=>item.id===id));
export const PatientCheckinScene={
 name:'PatientCheckinScene',components:{PatientChatHistory,PatientModuleChatWelcome,PatientModuleChatShortcuts,PatientCheckinHome,PatientCheckinPages,PatientWenkangInput,PatientChatPlus,PatientChatSound},
 props:{startChat:Boolean},
 setup(props){
  const {inject,provide,ref,computed,watch,nextTick,onMounted,onBeforeUnmount,unref}=window.Vue,ctx=inject('previewContext');
  const owner=unref(ctx.patient)?.id||'browser-visitor',ownPlan=owner===PATIENT_FULL_CASE.patientId;
  const businessKey='patient-checkin-business-v1:'+owner,chatKey='patient-checkin-chat-v1:'+owner;
  const stored=JSON.parse(localStorage.getItem(businessKey)||'null');
  if(stored)Object.assign(ctx.ui,stored);
  else if(!ownPlan){Object.assign(ctx.ui,{points:0,completed:[],taskRewards:{},lastTaskReward:null,checkinMock:undefined,checkinDaily:{date:'2026-10-26',signed:false,signInReward:10,rewardDialog:false,selectedDate:'2026-10-26',welfareRewards:{}},taskRecordDraft:{values:{},glucose:'',recordTime:'07:30'},videoViewed:false,videoClaimed:false,sharedLearning:[]});}
  ensureCheckinMock(ctx);if(!stored&&!ownPlan)ctx.ui.checkinMock.signins=[];
  watch(()=>businessKeys.map(key=>ctx.ui[key]),()=>persistCheckin(ctx,owner),{deep:true,immediate:true});
  const initial=JSON.parse(sessionStorage.getItem(chatKey)||'null')||{id:'',messages:[],history:[]};
  const mode=ref(props.startChat?'chat':'home'),messages=ref(initial.messages),history=ref(initial.history),conversationId=ref(initial.id),draft=ref(''),busy=ref(false),activeIntro=ref({}),drawer=ref(false),catalog=ref(false),sound=usePatientChatSound(),content=ref(null),pages=ref(null),receipt=ref(null);
  let generation=0;const scrollPositions={home:0,chat:0};
  const persist=()=>sessionStorage.setItem(chatKey,JSON.stringify({id:conversationId.value,messages:messages.value,history:history.value}));
  watch([messages,history,conversationId],persist,{deep:true});
  const ownTasks=computed(()=>ownPlan?tasks:[]),entry=route=>checkinEntry(route);
  const summary=item=>{const task=tasks.find(task=>item.route==='checkin-detail/'+task.id);return task?(ownPlan?task.frequency+' · '+task.time+(ctx.ui.completed.includes(task.id)?' · 本次已完成':''):'暂无本人任务'):item.id==='points'?'当前 '+ctx.ui.points+' 积分':item.id==='today'?ownTasks.value.filter(task=>!ctx.ui.completed.includes(task.id)).length+' 项待完成':item.id==='history'?'日期筛选 · 当天记录':item.description;};
  const cardAction=item=>{const task=tasks.find(task=>item.route==='checkin-detail/'+task.id);return task&&ctx.ui.completed.includes(task.id)?'查看本次记录':item.cta;};
  const switchMode=async value=>{scrollPositions[mode.value]=content.value?.scrollTop||0;mode.value=value;await nextTick();if(content.value)content.value.scrollTop=scrollPositions[value]||0;};
  const scrollEnd=()=>nextTick(()=>{if(content.value&&mode.value==='chat')content.value.scrollTop=content.value.scrollHeight;});
  const open=route=>{catalog.value=false;if(route==='plan/execution'&&unref(ctx.patient)?.demoFiling)ctx.go(route);else pages.value.open(route);};
  const openScanned=item=>{if(item.route==='catalog')catalog.value=true;else ctx.dialogueAdapter.activate(item);};
  onMounted(()=>{
   const route=ctx.ui.checkinEntryRoute;
   if(!route)return;
   delete ctx.ui.checkinEntryRoute;
   open(route);
  });
  const send=async(text,launch,{intro=false}={})=>{
   const query=String(text||draft.value).trim();if(!query||busy.value)return;
   busy.value=true;
   if(!intro){draft.value='';messages.value.push({role:'user',text:query,time:Date.now()});}
   await switchMode('chat');
   const current=++generation;
   let response;
   try{
    const result=await browserIntakeChat({query,conversationId:conversationId.value,scene:'education',launch:launch?{route:launch}:undefined,
     sceneContext:{customer_ref:owner,points:ctx.ui.points,tasks:ownTasks.value.map(task=>({name:task.short,route:'checkin-detail/'+task.id,status:ctx.ui.completed.includes(task.id)?'已完成':'待完成'})),latest_operation:receipt.value},
     onDelta:text=>{if(intro||current!==generation)return;if(!response){messages.value.push({role:'assistant',text:'',time:Date.now()});response=messages.value.at(-1);}response.text+=text;scrollEnd();}});
    if(current!==generation)return;conversationId.value=result.conversationId;
    const text=intro?new Intl.Segmenter('zh-CN',{granularity:'sentence'}).segment(result.answer).containing(0)?.segment.trim()||result.answer:result.answer;
    const answer={role:'assistant',text,time:Date.now(),...(intro?{productIntro:true}:{route:result.entry?.route})};if(response)Object.assign(response,answer);else messages.value.push(answer);
    if(sound.value&&window.speechSynthesis){const speech=new SpeechSynthesisUtterance(text);speech.lang='zh-CN';speechSynthesis.speak(speech);}
   }catch{if(current===generation){const answer={role:'assistant',text:'这次没能连上健康管家，您可以稍后再试。',time:Date.now(),...(intro?{productIntro:true}:{})};if(response)Object.assign(response,answer);else messages.value.push(answer);}}
   finally{if(current===generation){busy.value=false;scrollEnd();}}
  };
  const introduce=()=>send('请用一句温和的话介绍打卡的今日待办、日常福利、打卡记录、积分明细、积分换购和幸运抽奖，提示可左右切换卡片。',undefined,{intro:true});
  const request=(route,label)=>send(label||entry(route)?.label,route);
  const returned=event=>{
   if(!event.form||mode.value!=='chat')return;
   const task=tasks.find(task=>task.id===(event.route==='checkin-questionnaire'?'feeling':event.route.split('/')[1]));
   const saved=event.record,already=ctx.ui.completed.includes(task?.id);
   receipt.value={status:saved?'saved':already?'viewed':'exited',task:task?.short,record_id:saved?.id||null};
   messages.value.push({role:'assistant',text:saved?((saved.status==='已查看'?saved.name+'已经查看过了。':saved.name+'已经保存好了。')+(event.reward>0?'本次获得'+event.reward+'积分。':'')):(already?'这项已有记录，您可以随时回来查看。':'没关系，我们先回到这里。这次还没有提交，方便时可以继续。'),route:event.route,time:Date.now()});
   switchMode('chat');scrollEnd();
  };
  const archiveCurrent=()=>{
   if(!messages.value.length&&!draft.value.trim())return;
   const id=conversationId.value||crypto.randomUUID();
   const thread={id,title:messages.value.find(m=>m.role==='user')?.text||'打卡对话',time:Date.now(),messages:JSON.parse(JSON.stringify(messages.value)),draft:draft.value};
   history.value=[thread,...history.value.filter(item=>item.id!==id)];
  };
  const newChat=()=>{if(busy.value)return;archiveCurrent();conversationId.value='';messages.value=[];draft.value='';drawer.value=false;switchMode('chat');};
  const resume=thread=>{
   if(busy.value)return;
   if(thread.id!==conversationId.value){
    archiveCurrent();history.value=history.value.filter(item=>item.id!==thread.id);
    conversationId.value=thread.id;messages.value=JSON.parse(JSON.stringify(thread.messages));draft.value=thread.draft||'';
   }
   drawer.value=false;switchMode('chat');scrollEnd();
  };
  const attachment=file=>{switchMode('chat');pages.value.open('checkin-detail/food',file);};
  const time=value=>new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
  provide('previewContext',{...ctx,go:target=>target==='education'?switchMode('home'):open(target),openChat:()=>switchMode('chat'),askAi:send});
  onBeforeUnmount(()=>{generation++;window.speechSynthesis?.cancel();});
  return {mode,messages,history,draft,busy,activeIntro,drawer,catalog,content,pages,chatEntries,entries:CHECKIN_ENTRIES,entry,summary,cardAction,switchMode,introduce,open,openScanned,request,send,returned,newChat,resume,attachment,time,navigate:ctx.go,openHumanChatPage:ctx.openHumanChatPage,portrait:APPROVED_BLUE_PORTRAIT_SRC};
 },
 template:`<section class="ck-shell" :class="{'mc-surface':mode==='chat'}" :data-mode="mode" aria-label="打卡">
  <header class="ck-topbar" :class="{'module-home-header':mode==='home'}"><button class="ck-avatar-entry" :aria-label="mode==='home'?'打开AI对话':'历史对话'" @click="mode==='home'?switchMode('chat'):drawer=true"><span class="ck-avatar"><img :src="portrait" alt="AI健康管家"/></span><van-icon :name="mode==='home'?'arrow':'arrow-down'"/></button><h1>{{mode==='home'?'打卡':'AI健康管家'}}</h1><div class="ck-tools module-home-tools"><van-button v-if="mode==='home'" class="module-home-contact" plain @click="openHumanChatPage">联系管家</van-button><patient-chat-sound/><patient-chat-plus :busy="busy" @history="drawer=true" @intro="introduce" @open="openScanned"/></div></header>
  <div v-if="mode==='chat'" class="mc-return-bar"><van-button class="mc-return" plain @click="switchMode('home')">返回打卡首页</van-button></div>
  <main ref="content" class="ck-content"><patient-checkin-home v-show="mode==='home'" @open="open" @request="request" @chat="switchMode('chat')"/>
   <section v-show="mode==='chat'" class="ck-chat" aria-label="打卡AI对话">
    <patient-module-chat-welcome v-if="!messages.length&&!busy" scene="education" :busy="busy" @send="send" @open="navigate"/>
    <article v-for="(message,index) in messages" :key="index" class="ck-message" :class="[message.role,{'ck-intro':message.productIntro}]"><div v-if="message.role==='assistant'" class="ck-byline"><span class="ck-avatar"><img :src="portrait" alt=""/></span>AI健康管家</div><div class="ck-bubble"><p>{{message.text}}</p>
     <van-tabs v-if="message.productIntro" :active="activeIntro[message.time]||'today'" @update:active="activeIntro[message.time]=$event" animated swipeable :swipe-threshold="4"><van-tab v-for="item in chatEntries" :key="item.id" :title="item.label" :name="item.id"><h3>{{item.title}}</h3><p>{{item.description}}</p><div class="ck-card-preview"><van-icon :name="item.icon"/>{{summary(item)}}</div><van-button block round type="primary" @click="open(item.route)">{{item.cta}}<van-icon name="arrow"/></van-button></van-tab></van-tabs>
     <section v-else-if="message.role==='assistant'&&entry(message.route)" class="ck-mini-card"><h3><van-icon :name="entry(message.route).icon"/>{{entry(message.route).label}}</h3><p>{{summary(entry(message.route))}}</p><van-button block round type="primary" @click="open(message.route)">{{cardAction(entry(message.route))}}<van-icon name="arrow"/></van-button></section></div></article>
    <div v-if="busy" role="status" aria-label="AI健康管家正在回复" class="ck-bubble"><van-loading size="22px" color="#0083ff"/></div>
   </section>
  </main>
  <footer v-show="mode==='chat'" class="ck-dock"><patient-module-chat-shortcuts :items="chatEntries" :busy="busy" @open="open"/><patient-wenkang-input :draft="draft" :busy="busy" :home="false" guided @activate="switchMode('chat')" @update:draft="draft=$event" @send="send()" @attachment="attachment"/></footer>
  <patient-chat-history v-model:show="drawer" :busy="busy" :history-groups="[{conversations:history.map(thread=>({...thread,module:'打卡'}))}]" @new="newChat" @current="drawer=false;switchMode('chat')" @history="resume"/>
  <van-popup v-model:show="catalog" position="bottom" round closeable class="ck-sheet" aria-label="全部功能"><h2>全部功能</h2><van-cell v-for="item in entries" :key="item.id" :title="item.label" :icon="item.icon" is-link @click="open(item.route)"/></van-popup>
  <patient-checkin-pages ref="pages" :mode="mode" @return="returned" @navigate="navigate" @home="switchMode('home')" @chat="switchMode('chat')"/>
 </section>`,
};
