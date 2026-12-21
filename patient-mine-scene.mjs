import {PatientChatIntroCards,PatientModuleChatWelcome,PatientModuleChatShortcuts,MINE_CHAT_ENTRIES} from './patient-module-chat-home.mjs?v=20261201-chat-menu';
import {PatientChatHistory,PatientChatPlus,PatientChatSound,usePatientChatSound} from './patient-wenkang-menus.mjs?v=20261201-chat-menu';
import {PatientMineHome,MINE_HOME_FUNCTIONS} from './patient-mine-home.mjs?v=20261130-report-dedup';
import {PatientMinePages} from './patient-mine-pages.mjs?v=20261201-accompany-step-order';
import {PatientWenkangInput} from './patient-wenkang-input.mjs';
import {MINE_ENTRIES,MINE_ACTIONS,mineEntry} from './patient-mine-entries.mjs';
import {useMineData} from './patient-mine-data.mjs';
import {browserIntakeChat} from './intake-browser-client.mjs';
import {WENKANG_ENTRIES} from './patient-wenkang-entries.mjs';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';

const publicMineRoutes=new Set(['help','team','settings','privacy','hospital','accompany','human-chat']);

export const PatientMineScene={
 name:'PatientMineScene',components:{PatientChatIntroCards,PatientChatHistory,PatientChatPlus,PatientChatSound,PatientModuleChatWelcome,PatientModuleChatShortcuts,PatientMineHome,PatientMinePages,PatientWenkangInput},props:{startChat:Boolean,packages:Array,historyGroups:Array,currentTitle:String,selectedHistory:Boolean,chatBusy:Boolean},
 emits:['history','current','new'],
 setup(props,{emit}){
  const {inject,provide,ref,watch,nextTick,onMounted,onBeforeUnmount,unref}=window.Vue,ctx=inject('previewContext');
  const owner=unref(ctx.patient)?.id||'browser-visitor',chatKey='patient-mine-chat-v1:'+owner;
  const data=useMineData();provide('mineData',data);
  watch(()=>ctx.ui.shopMock,state=>{if(state&&ctx.ui.shopOwner===owner)localStorage.setItem('patient-shop-business-v1:'+owner,JSON.stringify(state));},{deep:true});
  const pointsStored=JSON.parse(localStorage.getItem('patient-checkin-business-v1:'+owner)||'null');if(pointsStored)Object.assign(ctx.ui,pointsStored);
  if(ctx.ui.mineBookingOwner!==owner){ctx.ui.mineBooking={name:data.patient.value.name,phone:data.patient.value.phone,date:'',time:'',place:'',remark:'',useEntitlement:false};ctx.ui.mineBookingOwner=owner;}
  const initial=JSON.parse(sessionStorage.getItem(chatKey)||'null')||{id:'',messages:[],history:[]};
  const mode=ref(props.startChat?'chat':'home'),messages=ref(initial.messages),history=ref(initial.history),conversationId=ref(initial.id),draft=ref(''),busy=ref(false),drawer=ref(false),catalog=ref(false),sound=usePatientChatSound(),content=ref(null),pages=ref(null),receipt=ref(null);
  let generation=0;const positions={home:0,chat:0};
  watch([messages,history,conversationId],()=>sessionStorage.setItem(chatKey,JSON.stringify({id:conversationId.value,messages:messages.value,history:history.value})),{deep:true});
  const entry=mineEntry;
  const summary=item=>{
   if(!data.loggedIn.value&&!publicMineRoutes.has(item.route))return '登录后，查看本人的记录与服务';
   if(item.id==='score')return data.score.value?'当前评分 '+data.score.value.value+'分':'暂无已确认评分';
   if(item.id==='profile')return [data.patient.value.name,data.patient.value.sex,data.patient.value.phone].filter(Boolean).join(' · ');
   if(item.id==='messages')return data.unread.value?data.unread.value+'条未读':'全部已读';
   return item.description;
  };
  const switchMode=async value=>{positions[mode.value]=content.value?.scrollTop||0;mode.value=value;await nextTick();if(content.value)content.value.scrollTop=positions[value]||0;};
  const scrollEnd=()=>nextTick(()=>{if(content.value&&mode.value==='chat')content.value.scrollTop=content.value.scrollHeight;});
  const loginFromMine=target=>{
   ctx.ui.mineResumeAfterLogin=target?{route:target,mode:mode.value,scroll:content.value?.scrollTop||0}:null;
   if(ctx.goLogin)ctx.goLogin('mine');else ctx.go('login');
  };
  const navigate=target=>{if(target==='login')loginFromMine();else ctx.go(target);};
  const rememberHome=()=>{ctx.ui.mineContactReturn={owner,scroll:content.value?.scrollTop||0};};
  const openAiChat=()=>{rememberHome();ctx.go('chat/mine');};
  const homeHistory=(event,thread)=>{rememberHome();emit(event,thread);};
  const openWenkang=item=>{
   catalog.value=item.route==='catalog';
   if(catalog.value)return;
   const signedIn=data.loggedIn.value;
   if(item.route==='management'){ctx.go('management');return;}
   if(!signedIn&&unref(ctx.accountState)==='signed-out'&&(item.route.startsWith('member/')||item.requiresProfile||item.route==='intake')){
    loginFromMine(item.route);return;
   }
   if(item.route.startsWith('member/')){
    pages.value.open(signedIn?item.route:'profile-form/'+encodeURIComponent(item.route));
    return;
   }
   const destinations={intake:signedIn?'profile':'profile-form',questionnaire:signedIn?'baseline-archive':'profile-form/baseline-archive',capture:signedIn?'capture':'profile-form/capture'};
   pages.value.open(destinations[item.route]||item.route);
  };
  const open=route=>{
   if(route==='settings'&&data.loggedIn.value)route='profile';
   const reportOverview=['assessment-reports','assessment-reports/latest','health-reports'].includes(route);
   const item=reportOverview?null:WENKANG_ENTRIES.find(item=>item.route===route);
   if(item){openWenkang(item);return;}
   catalog.value=false;
   if(['login','register'].includes(route)){navigate(route);return;}
   if(!data.loggedIn.value&&!publicMineRoutes.has(route.split('/')[0])){loginFromMine(route);return;}
   pages.value.open(reportOverview?'assessment-reports':route);
  };
  const send=async(text,launch,{intro=false}={})=>{
   const query=String(text||draft.value).trim();if(!query||busy.value)return;
   busy.value=true;await switchMode('chat');const current=++generation;
   if(!intro){draft.value='';messages.value.push({role:'user',text:query,time:Date.now()});}
   let response;
   try{
    const result=await browserIntakeChat({query,conversationId:conversationId.value,scene:'mine',launch:launch?{route:launch}:undefined,
     sceneContext:{customer_ref:owner,score:data.score.value,unread:data.unread.value,latest_operation:receipt.value},
     onDelta:text=>{if(intro||current!==generation)return;if(!response){messages.value.push({role:'assistant',text:'',time:Date.now()});response=messages.value.at(-1);}response.text+=text;scrollEnd();}});
    if(current!==generation)return;conversationId.value=result.conversationId;
    const text=intro?new Intl.Segmenter('zh-CN',{granularity:'sentence'}).segment(result.answer).containing(0)?.segment.trim()||result.answer:result.answer;
    const answer={role:'assistant',text,time:Date.now(),...(intro?{productIntro:true}:{route:result.entry?.route})};if(response)Object.assign(response,answer);else messages.value.push(answer);
    if(sound.value&&window.speechSynthesis){const speech=new SpeechSynthesisUtterance(result.answer);speech.lang='zh-CN';speechSynthesis.speak(speech);}
   }catch{if(current===generation){const answer={role:'assistant',text:'这次没能连上健康管家，您可以稍后再试。',time:Date.now()};if(response)Object.assign(response,answer);else messages.value.push(answer);}}
   finally{if(current===generation){busy.value=false;scrollEnd();}}
  };
  const introduce=()=>{
   const query='请用一句温和的话介绍「我的」里的个人资料、报告和服务记录，并提示可左右切换卡片。';
   if(mode.value==='chat')return send(query,undefined,{intro:true});
   openAiChat();return ctx.askAi(query,{displayUser:false,dialogueEvent:'product_intro_requested'});
  };
  const openScanned=item=>{
   if(mode.value==='chat'){openWenkang(item);return;}
   openAiChat();return ctx.dialogueAdapter.request(item.label);
  };
  const request=(route,label)=>send(label||entry(route)?.label,route);
  provide('previewContext',{...ctx,go:open,openChat:openAiChat,askAi:send,openHospital:()=>ctx.openExternal('hospital')});
  const returned=event=>{data.refresh();if(mode.value!=='chat')return;receipt.value=event;if(event.status==='saved')messages.value.push({role:'assistant',text:'刚才的操作已经保存好了。我们可以接着聊。',route:event.route,time:Date.now()});scrollEnd();};
  const archiveChat=()=>{
   if(!messages.value.length)return;
   const id=conversationId.value||crypto.randomUUID();
   const record={id,title:messages.value.find(m=>m.role==='user')?.text||'我的对话',time:Date.now(),messages:JSON.parse(JSON.stringify(messages.value))};
   history.value=[record,...history.value.filter(thread=>thread.id!==id)];
  };
  const newChat=()=>{if(busy.value)return;archiveChat();conversationId.value='';messages.value=[];drawer.value=false;switchMode('chat');};
  const resume=thread=>{if(busy.value)return;archiveChat();history.value=history.value.filter(item=>item.id!==thread.id);conversationId.value=thread.id;messages.value=JSON.parse(JSON.stringify(thread.messages));drawer.value=false;switchMode('chat');scrollEnd();};
  const attachment=file=>{switchMode('chat');draft.value='我想了解这份资料：'+file.name;};
  const time=value=>new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
  onMounted(async()=>{
   const pending=ctx.ui.mineResumeAfterLogin;
   if(!pending||!data.loggedIn.value){const origin=ctx.ui.mineContactReturn;if(origin?.owner===owner){ctx.ui.mineContactReturn=null;await nextTick();if(content.value)content.value.scrollTop=origin.scroll;}return;}
   ctx.ui.mineResumeAfterLogin=null;
   await switchMode(pending.mode);
   if(!content.value||!pages.value)return;
   content.value.scrollTop=pending.scroll;
   open(pending.route);
  });
  onBeforeUnmount(()=>{generation++;window.speechSynthesis?.cancel();});
  return {MINE_CHAT_ENTRIES,openAiChat,openHumanChatPage:ctx.openHumanChatPage,homeHistory,mode,messages,history,draft,busy,drawer,catalog,content,pages,entries:MINE_ENTRIES,functions:MINE_HOME_FUNCTIONS,actions:MINE_ACTIONS,entry,summary,switchMode,introduce,open,openScanned,openWenkang,request,send,returned,newChat,resume,attachment,time,navigate,portrait:APPROVED_BLUE_PORTRAIT_SRC};
 },
 template:`<section class="mi-shell" :class="{'mc-surface':mode==='chat'}" :data-mode="mode" aria-label="我的">
  <header class="mi-topbar" :class="{'module-home-header':mode==='home'}"><button class="mi-avatar-entry" :aria-label="mode==='home'?'打开AI对话':'历史对话'" @click="mode==='home'?openAiChat():drawer=true"><span class="mi-avatar"><img :src="portrait" alt="AI健康管家"/></span><van-icon :name="mode==='home'?'arrow':'arrow-down'"/></button><h1>{{mode==='home'?'我的':'AI健康管家'}}</h1><div class="mi-tools module-home-tools"><van-button v-if="mode==='home'" class="module-home-contact" plain @click="openHumanChatPage">联系管家</van-button><patient-chat-sound/><patient-chat-plus :busy="mode==='home'?chatBusy:busy" @history="drawer=true" @intro="introduce" @open="openScanned"/></div></header>
  <div v-if="mode==='chat'" class="mc-return-bar"><van-button class="mc-return" plain @click="switchMode('home')">返回我的首页</van-button></div>
  <main ref="content" class="mi-content"><patient-mine-home v-show="mode==='home'" class="mi-home-compact" :packages="packages" @open="open" @chat="switchMode('chat')" @wenkang="openWenkang"/>
   <section v-show="mode==='chat'" class="mi-chat" aria-label="我的AI对话">
    <patient-module-chat-welcome v-if="!messages.length&&!busy" scene="mine" :busy="busy" @send="send" @open="open"/>
    <article v-for="(message,index) in messages" :key="index" class="mi-message" :class="message.role"><div v-if="message.role==='assistant'" class="mi-byline"><span class="mi-avatar"><img :src="portrait" alt=""/></span>AI健康管家</div><div class="mi-bubble"><p>{{message.text}}</p>
     <patient-chat-intro-cards v-if="message.productIntro" :items="MINE_CHAT_ENTRIES" :busy="busy" @open="item=>open(item.route)"/>
     <section v-else-if="message.role==='assistant'&&entry(message.route)" class="mi-mini-card"><h3><van-icon :name="entry(message.route).icon"/>{{entry(message.route).label}}</h3><p>{{summary(entry(message.route))}}</p><van-button block round type="primary" @click="open(message.route)">{{entry(message.route).cta}}<van-icon name="arrow"/></van-button></section>
    </div></article>
    <div v-if="busy" role="status" aria-label="AI健康管家正在回复" class="mi-bubble"><van-loading size="22px" color="#0083ff"/></div>
   </section>
  </main>
  <footer v-show="mode==='chat'" class="mi-dock"><patient-module-chat-shortcuts :items="MINE_CHAT_ENTRIES" :busy="busy" @open="open"/><patient-wenkang-input :draft="draft" :busy="busy" :home="false" guided @activate="switchMode('chat')" @update:draft="draft=$event" @send="send()" @attachment="attachment"/></footer>
  <patient-chat-history v-if="mode==='home'&&!startChat" v-model:show="drawer" :current-title="currentTitle" :selected-history="selectedHistory" :history-groups="historyGroups" :busy="chatBusy" @new="homeHistory('new')" @current="homeHistory('current')" @history="thread=>homeHistory('history',thread)"/>
  <patient-chat-history v-if="mode==='chat'||startChat" v-model:show="drawer" :busy="busy" :history-groups="[{conversations:history.map(thread=>({...thread,module:'我的'}))}]" @new="newChat" @current="drawer=false;switchMode('chat')" @history="resume"/>
  <van-popup v-model:show="catalog" position="bottom" round closeable class="mi-sheet" aria-label="全部功能"><h2>全部功能</h2><van-cell v-for="item in functions" :key="item.route" :title="item.label" :icon="item.icon" is-link @click="open(item.route)"/></van-popup>
  <patient-mine-pages ref="pages" :mode="mode" :packages="packages" @return="returned" @navigate="navigate" @chat="openAiChat"/>
 </section>`,
};
