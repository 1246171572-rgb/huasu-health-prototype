import {PatientChatIntroCards,PatientModuleChatWelcome,PatientModuleChatShortcuts,MINE_CHAT_ENTRIES} from './patient-module-chat-home.mjs?v=20261201-chat-menu';
import {PatientWenkangChat} from './patient-wenkang-chat.mjs?v=20261201-report-entry';
import {WENKANG_ENTRIES} from './patient-wenkang-entries.mjs';
import {PatientStandardCards} from './patient-management-intro.mjs?v=20261110-standard1';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';
import {PatientChatHistory,PatientChatPlus,PatientChatSound,PatientWenkangMenus} from './patient-wenkang-menus.mjs?v=20261201-chat-menu';
import {PatientWenkangInput} from './patient-wenkang-input.mjs';
import {PatientWenkangGuidance,PatientWenkangShortcuts} from './patient-wenkang-shortcuts.mjs';
import {PatientCareHome,useCareHomePlan} from './patient-care-home.mjs?v=20261201-plan-status';
import {PatientCarePages} from './patient-care-pages.mjs?v=20261130-report-hub2';
import {PatientCareCards} from './patient-care-cards.mjs?v=20261201-care-chat';
import {CARE_ENTRIES,isCarePage} from './patient-care-entries.mjs?v=20261130-report-hub';

// Presentation state stays separate from patient records and agent sessions.
const views=new Map();
const actionsByModule={
 management:[['我的个人方案','plan','description-o'],['执行计划','plan/execution','todo-list-o'],['随访计划','plan/followup','calendar-o'],['联系管家','human-chat','service-o']],
 education:[['今日待办','catalog','todo-list-o'],['按年／月查记录','checkin-history','records-o'],['积分换购','points-mall/gifts','gift-o'],['抽奖','education/lottery','point-gift-o']],
 services:[['商品与服务','catalog','shop-o'],['购物车','shop-cart','shopping-cart-o'],['订单','shop-orders','orders-o'],['积分换购','points-mall/gifts','gift-o']],
 mine:[['我的档案','archive','description-o'],['我的报告','reports','notes-o'],['我的订单','shop-orders','orders-o'],['个人资料','profile','user-o']],
};

export const PatientSceneShell={
 name:'PatientSceneShell',components:{PatientChatHistory,PatientChatPlus,PatientChatSound,PatientChatIntroCards,PatientModuleChatWelcome,PatientModuleChatShortcuts,PatientWenkangChat,PatientStandardCards,PatientWenkangMenus,PatientWenkangInput,PatientWenkangGuidance,PatientWenkangShortcuts,PatientCareHome,PatientCarePages,PatientCareCards},
 props:{module:String,startChat:Boolean,backLabel:String,returnRoute:String,messages:Array,reports:Array,fields:Array,busy:Boolean,draft:String,personalPlan:Object,historyGroups:Array,selectedHistory:Object,welcome:Object,refreshingSuggestions:Boolean},
 emits:['back','send','update:draft','voice','history','current','new','welcome','refresh-suggestions'],
 setup(props,{emit}){
  const {inject,provide,reactive,ref,computed,unref,nextTick,watch,onMounted,onBeforeUnmount}=window.Vue;
  const ctx=inject('previewContext');
  const careChat=computed(()=>props.returnRoute==='chat/care');
  const careContext=props.module==='management'||careChat.value;
  const careData=careContext?useCareHomePlan(ctx,inject('patientMemberData',null)):null;
  const careCatalog=computed(()=>{
   if(!careData?.plan.value)return [];
   const entries=CARE_ENTRIES.filter(entry=>['plan','assessment','execution','followup'].includes(entry.id));
   const service=careData.serviceEntry.value;
   return service?[...entries,service]:entries;
  });
  if(!views.has(props.module))views.set(props.module,reactive({mode:'functions',scroll:{functions:0,chat:0,plans:0}}));
  const state=views.get(props.module),content=ref(null),chat=ref(null);
  if(props.startChat)state.mode='chat';
  const library=ref(false),standards=ref(false),history=ref(false),search=ref(''),keyboard=ref(false),careDetail=ref(null);
  const round=ref(0);
  let homeResize;
  const shownMessages=computed(()=>props.selectedHistory?.messages||props.messages||[]);
  const moduleChatScene=computed(()=>props.returnRoute==='chat/mine'?'mine':careContext?'management':'');
  const moduleChatEntries=computed(()=>{
   if(moduleChatScene.value==='mine')return MINE_CHAT_ENTRIES;
   const base=[{label:'查看方案',route:'plan/contents'},{label:'查看报告',route:'assessment-reports'},{label:'健康病史',route:'member/archive/history'}];
   const modules=[['04','生活'],['05','运动'],['08','用药'],['06','心理'],['09','教育'],['07','调理']].flatMap(([id,label])=>{
    const plan=careData?.currentPlan.value;
    if(plan){const title=careData.data.sections.find(section=>section.id===id)?.label,index=plan.modules.findIndex(item=>item.title===title);return index<0?[]:[{label,route:'plan/care-module/'+index}];}
    return careData?.data.plan.value?.sections?.some(section=>section.id===id)?[{label,route:'plan/section/'+id}]:[];
   });
   return [...base,...modules.filter(item=>['生活','运动','用药'].includes(item.label)||ctx.ui.careModulesExpanded),...(modules.some(item=>!['生活','运动','用药'].includes(item.label))?[{label:ctx.ui.careModulesExpanded?'收起':'更多',route:'more',expanded:!!ctx.ui.careModulesExpanded}]:[])];
  });
  const openModuleChat=target=>{if(target==='more'){ctx.ui.careModulesExpanded=!ctx.ui.careModulesExpanded;return;}navigate(target);};
  const homeScreen=computed(()=>(!moduleChatScene.value||careChat.value)&&props.module==='home'&&!shownMessages.value.length);
  const guidedQuestions=computed(()=>{
   const welcome=props.welcome,questions=welcome?.questions||[];
   if(props.module!=='home'||!welcome)return questions;
   const reminderText=[welcome.reminder_title,welcome.reminder_summary].filter(Boolean).join(' ');
   const candidates=[...questions,...(reminderText?[{text:reminderText,answer:welcome.reminder_title||reminderText}]:[])];
   const choices=[...new Map(candidates.map(item=>[item.answer||item.text,item])).values()];
   for(let index=choices.length-1;index>0;index--){
    const selected=Math.floor(Math.random()*(index+1));
    [choices[index],choices[selected]]=[choices[selected],choices[index]];
   }
   return choices.slice(0,3);
  });
  const nextQuestions=()=>emit('refresh-suggestions');
  const navigate=(target,origin)=>{
   library.value=false;standards.value=false;
   if(careContext&&isCarePage(target)){careDetail.value.open(target);return;}
   if(target==='services'&&props.module==='management'&&origin?.routes?.length)ctx.ui.careShopSource=origin;
   ctx.ui.sceneReturn??={};ctx.ui.sceneReturn[target]=props.returnRoute||props.module;
   ctx.go(target);
  };
  provide('previewContext',{...ctx,go:navigate,openChat:()=>props.module==='management'?navigate('chat/care'):ctx.openChat()});
  const actions=computed(()=>props.module==='home'?WENKANG_ENTRIES.filter(item=>item.route!=='catalog'):(actionsByModule[props.module]||[]).map(([label,route,icon])=>({label,route,icon})));
  const entries=computed(()=>WENKANG_ENTRIES.filter(item=>(item.label+item.description).includes(search.value.trim())));
  const loggedIn=computed(()=>Boolean(unref(ctx.loggedIn)));
  const switchMode=async mode=>{
   if(!['functions','chat','plans'].includes(mode)||mode===state.mode)return;
   state.scroll[state.mode]=content.value?.scrollTop||0;
   state.mode=mode;
   await nextTick();if(content.value)content.value.scrollTop=state.scroll[mode]||0;
  };
  const open=async item=>{
   if(props.module==='home'||props.module==='management'){
    library.value=false;
    if(props.module==='management')navigate('chat/care');
    return ctx.dialogueAdapter.request(item.label);
   }
   if(item.route==='catalog'){if(props.module==='home')navigate('mine');else library.value=true;return;}
   library.value=false;
   if(item.route==='standard-plans'&&props.module!=='home'){await switchMode('plans');standards.value=true;return;}
   if(item.route==='human-chat'){ctx.openHumanChat();return;}
   if(WENKANG_ENTRIES.some(entry=>entry.route===item.route)){
    await switchMode('chat');await nextTick();
    if(props.module==='home')chat.value?.open(item);else chat.value?.openDestination(item);return;
   }
   if(item.route.startsWith('points-mall')){ctx.goPoints(props.module);return;}
   navigate(item.route);
  };
  const send=async (text,options)=>{
   const value=String(text??props.draft??'').trim();if(!value||props.busy)return;
   await switchMode('chat');emit('current');emit('send',value,options);
  };
  const chooseHistory=thread=>{history.value=false;emit('history',thread,props.module);};
  const current=()=>{history.value=false;emit('current',props.module);};
  const lastUser=computed(()=>props.messages?.find(item=>item.role==='user')?.text||props.messages?.[0]?.text||'');
  const questions=['今天该做些什么？','怎么填写健康记录？','怎样查看我的报告？'];
  const newConversation=()=>{history.value=false;round.value++;emit('new',props.module==='management'?'management':undefined);};
  const chooseQuestion=item=>send(item.answer);
  const askCare=(text,options)=>props.module==='management'?emit('send',text,{...options,fromCare:true}):send(text,options);
  const showIntro=()=>{
   const subject=careContext?'养护里的个人方案、报告和日常安排':moduleChatScene.value==='mine'?'「我的」里的个人资料、报告与服务记录':'问康的建档、检测、报告和问卷功能';
   return askCare('请用一句温和的话介绍'+subject+'，邀请客户左右切换卡片。',{displayUser:false,dialogueEvent:'product_intro_requested'});
  };
  const attachment=async file=>{if(props.module==='home')return ctx.dialogueAdapter.attach(file);await switchMode('chat');await nextTick();chat.value?.chooseAttachment(file);};
  const headings={home:'今天，想做些什么？',management:'一起看看您的安排',education:'今天，做点健康小事',services:'您想找些什么？',mine:'您的记录，都在这里'};
  const scrollReply=()=>nextTick(()=>{if(state.mode==='chat'&&content.value)content.value.scrollTop=content.value.scrollHeight;});
  const scrollTask=()=>nextTick(()=>{const area=content.value,cards=area?.querySelectorAll('.wk-chat>.wk-chat-content'),top=cards?.[cards.length-1]?.previousElementSibling;if(top)area.scrollTop+=top.getBoundingClientRect().top-area.getBoundingClientRect().top;});
  const showHomeOpening=()=>nextTick(()=>{if(!homeScreen.value)return;const area=content.value,opening=area?.querySelector('.ps-starter .wk-home-opening');if(area&&opening){const hidden=opening.getBoundingClientRect().bottom-area.getBoundingClientRect().bottom;if(hidden>0)area.scrollTop+=hidden+8;}});
  onMounted(()=>{
   if(props.module==='home'&&(!moduleChatScene.value||careChat.value))nextTick(()=>emit('welcome'));
   if(props.module==='home'&&content.value){homeResize=new ResizeObserver(showHomeOpening);homeResize.observe(content.value);}
   if(props.module==='management'&&ctx.ui.careShopSource){
    const {routes,scroll}=ctx.ui.careShopSource;
    ctx.ui.careShopSource=null;
    careDetail.value?.openTrail(routes,scroll);
   }else if(props.module==='management'&&ctx.ui.previewPlanRoute){
    const target=ctx.ui.previewPlanRoute;
    ctx.ui.previewPlanRoute=null;
    careDetail.value?.open(target);
   }
   nextTick(()=>{if(content.value)content.value.scrollTop=homeScreen.value?0:state.scroll[state.mode]||0;});
  });
  onBeforeUnmount(()=>{homeResize?.disconnect();state.scroll[state.mode]=content.value?.scrollTop||0;});
  watch(()=>props.messages?.length,scrollReply);
  watch(()=>props.messages?.at(-1)?.text,scrollReply);
  watch(()=>props.messages?.at(-1)?.route,scrollTask);
  watch(()=>props.welcome,showHomeOpening);
  return {careChat,moduleChatScene,moduleChatEntries,openModuleChat,careContext,careData,careCatalog,careDetail,askCare,round,state,homeScreen,guidedQuestions,nextQuestions,chooseQuestion,newConversation,showIntro,attachment,content,chat,library,standards,history,search,keyboard,actions,entries,loggedIn,switchMode,open,send,chooseHistory,current,shownMessages,lastUser,questions,heading:headings[props.module],portrait:APPROVED_BLUE_PORTRAIT_SRC,ctx,navigate};
 },
 template:`<section class="ps-shell" :class="{'wk-start':homeScreen,'wk-surface':module==='home','care-surface':module==='management','mc-surface':!careChat&&moduleChatScene&&(state.mode==='chat'||module==='home')}" :data-scene="state.mode" :data-module="module">
  <patient-wenkang-menus v-if="module==='home'" :contact="Boolean(returnRoute)" :home-page="!startChat" :current-title="lastUser" :selected-history="Boolean(selectedHistory)" :history-groups="historyGroups" :busy="busy" :answer="shownMessages.at(-1)?.role==='assistant'?shownMessages.at(-1).text:''" @new="newConversation" @history="chooseHistory" @current="current" @intro="showIntro" @open="open" @open-chat="ctx.openChat()" @contact-human="ctx.openHumanChatPage()"/>
  <header v-else-if="module==='management'" class="ps-header module-home-header"><button class="care-account" aria-label="打开AI对话" @click="navigate('chat/care')"><span class="care-portrait"><img :src="portrait" alt="AI健康管家"/></span><van-icon name="arrow"/></button><strong>养护</strong><span class="ps-header-tools module-home-tools"><van-button class="module-home-contact" plain @click="ctx.openHumanChatPage()">联系管家</van-button><patient-chat-sound/><patient-chat-plus :busy="busy" @intro="showIntro" @history="history=true" @open="open"/></span></header>
  <header v-else class="ps-header">
   <van-button icon="wap-nav" plain aria-label="历史对话" @click="history=true"/><strong>AI健康管家</strong>
   <span class="ps-header-tools"><van-button icon="volume-o" plain aria-label="语音交流" @click="$emit('voice')"/><van-button icon="plus" plain aria-label="全部功能" @click="library=true"/></span>
  </header>
  <div v-if="backLabel" class="mc-return-bar"><van-button class="mc-return" plain @click="$emit('back')">{{backLabel}}</van-button></div>
  <div ref="content" class="ps-content">
   <patient-care-home v-if="module==='management'" v-show="state.mode==='functions'" :care-data="careData"/>
   <section v-if="module!=='management'" v-show="module==='home'?homeScreen:state.mode==='functions'" class="ps-starter">
    <button class="ps-portrait" aria-label="与AI健康管家语音交流" @click="$emit('voice')"><template v-if="homeScreen"><span class="wk-start-portrait-photo"><img :src="portrait" alt="AI健康管家"/></span><svg class="wk-start-portrait-frame" viewBox="0 0 112 124" aria-hidden="true"><path d="M52 3Q56 1 60 3L105 27Q109 29 109 34V90Q109 95 104 98L60 121Q56 123 52 121L8 98Q3 95 3 90V34Q3 29 7 27Z"/></svg></template><img v-else :src="portrait" alt="AI健康管家"/></button>
    <div class="ps-starter-surface"><h1>{{homeScreen?'AI健康管家':heading}}</h1>
     <p v-if="homeScreen" class="wk-start-subtitle">随时陪你聊聊健康</p>
     <section v-if="homeScreen&&welcome?.opening" class="wk-home-opening" aria-label="管家开场白"><p>{{welcome.opening}}</p></section>
     <div v-if="!homeScreen" class="ps-action-list"><van-button v-for="item in actions" :key="item.route" :icon="item.icon" @click="open(item)">{{item.label}}</van-button></div>
     <van-button v-if="!homeScreen" class="ps-text-link" plain @click="library=true">全部功能<van-icon name="arrow"/></van-button>
    </div>
   </section>
   <section v-if="module==='home'&&!homeScreen&&!moduleChatScene&&welcome?.opening" class="wk-home-opening" aria-label="管家开场白"><p>{{welcome.opening}}</p></section>
   <patient-wenkang-guidance v-if="module==='home'&&(homeScreen||!moduleChatScene)" :questions="guidedQuestions" :busy="busy" :refreshing="refreshingSuggestions" @refresh="nextQuestions" @choose="chooseQuestion"/>
   <section v-if="module!=='management'" v-show="module==='home'||state.mode==='chat'" class="ps-dialogue" aria-label="对话场景">
    <patient-module-chat-welcome v-if="!careChat&&moduleChatScene&&!shownMessages.length&&!busy&&!chat?.flow" :scene="moduleChatScene" :busy="busy" @send="send" @open="navigate"/>
    <div v-else-if="module!=='home'&&!shownMessages.length&&!busy&&!chat?.flow" class="ps-chat-empty"><h1>今天，想聊点什么？</h1><van-button v-for="question in questions" :key="question" @click="send(question)">{{question}}</van-button></div>
    <patient-wenkang-chat ref="chat" :inline="module!=='home'" :intro-scene="careChat?'care':moduleChatScene" @care-open="navigate" @catalog="library=true" :messages="shownMessages" :reports="reports" :fields="fields" :busy="busy&&!refreshingSuggestions">
     <template v-if="moduleChatScene" #module-intro>
      <patient-care-cards v-if="careChat" overview :items="moduleChatEntries" :busy="busy" @open="openModuleChat"/>
      <patient-chat-intro-cards v-else :items="moduleChatEntries" :busy="busy" @open="item=>openModuleChat(item.route)"/>
     </template>
    </patient-wenkang-chat>
   </section>
   <section v-show="state.mode==='plans'" class="ps-starter ps-plans">
    <button class="ps-portrait" aria-label="与AI健康管家语音交流" @click="$emit('voice')"><img :src="portrait" alt="AI健康管家"/></button>
    <div class="ps-starter-surface"><h1>个人方案</h1>
     <van-button v-if="personalPlan" class="ps-personal-plan" icon="description-o" @click="navigate('plan')">{{personalPlan.title||'我的个人方案'}}<van-icon name="arrow"/></van-button>
     <div v-else class="ps-plan-empty"><van-icon name="description-o"/><span>{{loggedIn?'暂无个人方案':'登录后查看个人方案'}}</span><van-button v-if="module!=='management'&&!loggedIn" plain class="ps-text-link" @click="navigate('login')">去登录</van-button></div>
     <h2>标准方案案例</h2><div class="ps-standard-links"><van-button icon="bag-o" @click="navigate('management-intro/weight')">体重管理</van-button><van-button icon="clock-o" @click="navigate('management-intro/sleep')">睡眠管理</van-button></div>
     <van-button class="ps-text-link" plain @click="standards=true">全部标准方案<van-icon name="arrow"/></van-button>
    </div>
   </section>
  </div>
  <footer v-show="module!=='management'||state.mode!=='functions'" class="ps-dock">
   <patient-wenkang-shortcuts v-if="module==='home'&&!moduleChatScene"/>
   <nav v-if="!['home','management'].includes(module)" class="ps-switch" aria-label="场景切换" role="tablist"><button v-for="item in [['functions','功能'],['chat','对话'],['plans','方案']]" :key="item[0]" role="tab" :aria-selected="state.mode===item[0]" :class="{active:state.mode===item[0]}" @click="switchMode(item[0])">{{item[1]}}</button></nav>
   <patient-module-chat-shortcuts v-if="moduleChatScene" :items="moduleChatEntries" :busy="busy" @open="openModuleChat"/>
   <patient-wenkang-input v-if="['home','management'].includes(module)" :key="round" :home="homeScreen" :guided="module==='home'" :draft="draft" :busy="busy" @activate="switchMode('chat')" @update:draft="$emit('update:draft',$event)" @send="send()" @attachment="attachment"/>
   <div v-else class="ps-composer"><van-button :icon="keyboard?'volume-o':'edit'" plain :aria-label="keyboard?'切换语音输入':'切换文字输入'" @click="keyboard=!keyboard"/>
    <van-field v-if="keyboard" :model-value="draft" placeholder="和AI健康管家说一说" aria-label="消息内容" @update:model-value="$emit('update:draft',$event)" @keydown.enter.exact.prevent="send()"/>
    <button v-else class="ps-hold" @click="$emit('voice')">按住 说话</button>
    <van-button v-if="keyboard&&draft?.trim()" icon="guide-o" plain aria-label="发送消息" :disabled="busy" @click="send()"/>
    <van-button v-else icon="photograph" plain aria-label="添加报告" @click="open({route:'capture',label:'上传报告'})"/>
    <van-button icon="plus" plain aria-label="添加资料" @click="open({route:'capture',label:'上传报告'})"/>
   </div>
  </footer>
  <van-popup v-model:show="library" position="bottom" round closeable safe-area-inset-bottom class="ps-sheet" aria-label="全部功能">
   <h2>全部功能</h2>
   <template v-if="careContext"><van-cell v-for="item in careCatalog" :key="item.route" :title="item.label" :icon="item.icon" is-link @click="navigate(item.route)"/><van-empty v-if="!careCatalog.length" description="暂无本人记录"/></template>
   <template v-else>
    <template v-if="module==='home'"><van-search v-model="search" placeholder="搜索功能"/><van-cell v-for="item in entries" :key="item.route" :title="item.label" :icon="item.icon" is-link clickable @click="open(item)"/><van-empty v-if="!entries.length" description="未找到相关功能"/></template><slot v-else name="catalog"/>
    <van-cell title="联系健康管家" icon="service-o" is-link clickable @click="library=false;ctx.openHumanChat()"/><van-cell title="联系医生" icon="user-o" is-link clickable @click="navigate('hospital')"/>
   </template>
  </van-popup>
  <van-popup v-model:show="standards" position="bottom" round closeable safe-area-inset-bottom class="ps-sheet" aria-label="全部标准方案"><h2>标准方案案例</h2><patient-standard-cards/></van-popup>
  <patient-chat-history v-if="module!=='home'" v-model:show="history" :current-title="lastUser" :selected-history="Boolean(selectedHistory)" :history-groups="historyGroups" :busy="busy" @new="newConversation" @current="current" @history="chooseHistory"/>
  <patient-care-pages v-if="careContext" ref="careDetail" :source-mode="module==='management'?state.mode:'chat'" @navigate="navigate" @chat="navigate('chat/care')" @ask="askCare"/>
 </section>`
};
