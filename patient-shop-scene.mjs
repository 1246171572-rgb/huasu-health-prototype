import {PatientModuleChatWelcome,PatientModuleChatShortcuts} from './patient-module-chat-home.mjs';
import {PatientShopHome} from './patient-shop-home.mjs';
import {PatientShopPages} from './patient-shop-pages.mjs';
import {PatientWenkangInput} from './patient-wenkang-input.mjs';
import {PatientChatHistory,PatientChatPlus,PatientChatSound,usePatientChatSound} from './patient-wenkang-menus.mjs?v=20261201-chat-menu';
import {SHOP_ENTRIES,shopEntry} from './patient-shop-entries.mjs';
import {PATIENT_PC_SHOP_PRODUCTS} from './patient-shop-pc-catalogue.mjs?v=20261030-price-points';
import {ensureShopState} from './patient-shop-purchase.mjs?v=20261111-suborders';
import {browserIntakeChat} from './intake-browser-client.mjs';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';

export const PatientShopScene={
 name:'PatientShopScene',components:{PatientChatHistory,PatientModuleChatWelcome,PatientModuleChatShortcuts,PatientShopHome,PatientShopPages,PatientWenkangInput,PatientChatPlus,PatientChatSound},props:{startChat:Boolean,packages:Array},
 setup(props){
  const {inject,ref,computed,watch,nextTick,onMounted,onBeforeUnmount,unref}=window.Vue,ctx=inject('previewContext');
  const owner=unref(ctx.patient)?.id||'browser-visitor',key='patient-shop-business-v1:'+owner,chatKey='patient-shop-chat-v1:'+owner;
  ensureShopState(ctx);
  watch(()=>ctx.ui.shopMock,value=>localStorage.setItem(key,JSON.stringify(value)),{deep:true,immediate:true});
  // Share the existing points balance and redemption records with the check-in pages.
  const pointsKey='patient-checkin-business-v1:'+owner,pointsStored=JSON.parse(localStorage.getItem(pointsKey)||'null');
  if(pointsStored)Object.assign(ctx.ui,pointsStored);
  else if(owner!=='mobile-diabetes-preview')Object.assign(ctx.ui,{points:0,completed:[],taskRewards:{},checkinMock:undefined});
  watch(()=>[ctx.ui.points,ctx.ui.checkinMock,ctx.ui.rewardSettings],()=>{const state=JSON.parse(localStorage.getItem(pointsKey)||'{}');Object.assign(state,{points:ctx.ui.points,checkinMock:ctx.ui.checkinMock,rewardSettings:ctx.ui.rewardSettings});localStorage.setItem(pointsKey,JSON.stringify(state));},{deep:true});
  const initial=JSON.parse(sessionStorage.getItem(chatKey)||'null')||{id:'',messages:[],history:[]};
  const sound=usePatientChatSound();
  const history=ref(initial.history.map(thread=>thread.id||thread.key?thread:{...thread,key:crypto.randomUUID()}));
  const mode=ref(props.startChat?'chat':'home'),messages=ref(initial.messages),conversationId=ref(initial.id),draft=ref(''),busy=ref(false),drawer=ref(false),content=ref(null),pages=ref(null),receipt=ref(null);
  let generation=0;const positions={home:0,chat:0};
  watch([messages,history,conversationId],()=>sessionStorage.setItem(chatKey,JSON.stringify({id:conversationId.value,messages:messages.value,history:history.value})),{deep:true});
  const entry=route=>shopEntry(route)||((route?.startsWith('shop-checkout')||route?.startsWith('shop-order/'))?{label:route.startsWith('shop-checkout')?'确认订单':'订单详情',route,icon:'orders-o',cta:route.startsWith('shop-checkout')?'继续确认订单':'查看订单详情'}:null);
  const summary=item=>item.id==='cart'?ctx.ui.shopMock.cart.reduce((n,row)=>n+Number(row.quantity),0)+'件商品':item.id==='orders'?ctx.ui.shopMock.orders.length+'笔订单':item.id==='gifts'?'当前 '+ctx.ui.points+' 积分':item.id==='packages'?props.packages.length+'项内容':item.id?PATIENT_PC_SHOP_PRODUCTS.filter(p=>p.category===item.id).length+'项内容':'查看当前订单';
  const switchMode=async value=>{positions[mode.value]=content.value?.scrollTop||0;mode.value=value;await nextTick();if(content.value)content.value.scrollTop=positions[value]||0;};
  const scrollEnd=()=>nextTick(()=>{if(content.value&&mode.value==='chat')content.value.scrollTop=content.value.scrollHeight;});
  const open=route=>pages.value.open(route);
  const send=async(text,launch,{introduction=false}={})=>{
   const query=String(text||draft.value).trim();if(!query||busy.value)return;
   busy.value=true;const current=++generation;
   await switchMode('chat');
   if(!introduction){draft.value='';messages.value.push({role:'user',text:query,time:Date.now()});}
   let response;
   try{
    const result=await browserIntakeChat({query,conversationId:conversationId.value,scene:'services',launch:launch?{route:launch}:undefined,
     sceneContext:{customer_ref:owner,cart_count:ctx.ui.shopMock.cart.reduce((n,row)=>n+Number(row.quantity),0),order_count:ctx.ui.shopMock.orders.length,points:ctx.ui.points,latest_operation:receipt.value},
     onDelta:text=>{if(current!==generation||introduction)return;if(!response){messages.value.push({role:'assistant',text:'',time:Date.now()});response=messages.value.at(-1);}response.text+=text;scrollEnd();}});
    if(current!==generation)return;conversationId.value=result.conversationId;
    const text=introduction?new Intl.Segmenter('zh-CN',{granularity:'sentence'}).segment(result.answer).containing(0)?.segment.trim()||result.answer:result.answer;
    const answer={role:'assistant',text,time:Date.now(),...(introduction?{introduction:true}:{route:result.entry?.route})};
    if(response)Object.assign(response,answer);else messages.value.push(answer);
    if(sound.value&&window.speechSynthesis){const speech=new SpeechSynthesisUtterance(text);speech.lang='zh-CN';speechSynthesis.speak(speech);}
   }catch{if(current===generation){const answer={role:'assistant',text:introduction?'您可以在下面看看商城里的商品、服务包和订单。':'这次没能连上健康管家，您可以稍后再试。',time:Date.now(),...(introduction?{introduction:true}:{})};if(response)Object.assign(response,answer);else messages.value.push(answer);}}
   finally{if(current===generation){busy.value=false;scrollEnd();}}
  };
  const introduce=()=>send('请用一句自然亲切的话引导客户左右切换卡片，查看商城里的商品、服务包或订单。',undefined,{introduction:true});
  const request=(route,label)=>send(label||entry(route)?.label,route);
  const returned=event=>{if(mode.value!=='chat')return;receipt.value=event;if(event.status==='saved')messages.value.push({role:'assistant',text:'刚才的操作已经保存好了。我们可以接着聊。',route:event.route,time:Date.now()});scrollEnd();};
  const rememberCurrent=()=>{
   if(!messages.value.length)return;
   const id=conversationId.value;
   const thread={id,key:id||crypto.randomUUID(),title:messages.value.find(m=>m.role==='user')?.text||'商城对话',time:Date.now(),messages:JSON.parse(JSON.stringify(messages.value)),draft:draft.value};
   history.value=[thread,...history.value.filter(item=>!id||item.id!==id)];
  };
  const newChat=()=>{if(busy.value)return;rememberCurrent();conversationId.value='';messages.value=[];draft.value='';drawer.value=false;switchMode('chat');};
  const resume=thread=>{
   if(busy.value)return;
   history.value=history.value.filter(item=>item!==thread);
   rememberCurrent();conversationId.value=thread.id;messages.value=JSON.parse(JSON.stringify(thread.messages));draft.value=thread.draft||'';drawer.value=false;switchMode('chat');scrollEnd();
  };
  const attachment=file=>{switchMode('chat');draft.value='我想了解这张图片里的商品：'+file.name;};
  const time=value=>new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
  onMounted(()=>{if(unref(ctx.loggedIn)&&ctx.ui.shopResumeAfterLogin){const target=ctx.ui.shopResumeAfterLogin;ctx.ui.shopResumeAfterLogin=null;open(target);}});
  onBeforeUnmount(()=>{generation++;window.speechSynthesis?.cancel();});
  return {mode,messages,history,draft,busy,drawer,content,pages,entries:SHOP_ENTRIES,entry,summary,switchMode,introduce,open,request,send,returned,newChat,resume,attachment,time,navigate:ctx.go,ctx,portrait:APPROVED_BLUE_PORTRAIT_SRC};
 },
 template:`<section class="sh-shell" :class="{'mc-surface':mode==='chat'}" :data-mode="mode" aria-label="商城">
  <header class="sh-topbar" :class="{'module-home-header':mode==='home'}">
   <button class="sh-avatar-entry" :aria-label="mode==='home'?'打开AI对话':'历史对话'" @click="mode==='home'?switchMode('chat'):drawer=true"><span class="sh-avatar"><img :src="portrait" alt="AI健康管家"/></span><van-icon :name="mode==='home'?'arrow':'arrow-down'"/></button>
   <h1>{{mode==='home'?'商城':'AI健康管家'}}</h1>
   <div class="sh-tools module-home-tools">
    <van-button v-if="mode==='home'" class="module-home-contact" plain @click="ctx.openHumanChatPage()">联系管家</van-button>
    <patient-chat-sound/>
    <patient-chat-plus :busy="busy" @history="drawer=true" @intro="introduce" @open="item=>ctx.dialogueAdapter.activate(item)"/>
   </div>
  </header>
  <div v-if="mode==='chat'" class="mc-return-bar"><van-button class="mc-return" plain @click="switchMode('home')">返回商城首页</van-button></div>
  <main ref="content" class="sh-content"><button v-if="mode==='home'&&ctx.ui.careShopSource" class="sh-return-home" @click="navigate('management',false)"><van-icon name="arrow-left"/>返回方案</button><patient-shop-home v-show="mode==='home'" :packages="packages" @open="open" @product="item=>pages.openProduct(item)" @chat="switchMode('chat')"/>
   <section v-show="mode==='chat'" class="sh-chat" aria-label="商城AI对话">
    <patient-module-chat-welcome v-if="!messages.length" scene="services" :busy="busy" @send="send" @open="navigate"/>
    <article v-for="(message,index) in messages" :key="index" class="sh-message" :class="message.role">
     <div v-if="message.role==='assistant'" class="sh-byline"><span class="sh-avatar"><img :src="portrait" alt=""/></span>AI健康管家</div>
     <div class="sh-bubble"><p>{{message.text}}</p>
      <section v-if="message.introduction" class="sh-intro"><van-tabs swipeable animated :swipe-threshold="4"><van-tab v-for="item in entries" :key="item.id" :title="item.label" :name="item.id"><h3>{{item.title}}</h3><p>{{item.description}}</p><div class="sh-card-preview"><van-icon :name="item.icon"/>{{summary(item)}}</div><van-button block round type="primary" @click="open(item.route)">{{item.cta}}<van-icon name="arrow"/></van-button></van-tab></van-tabs></section>
      <section v-else-if="message.role==='assistant'&&entry(message.route)" class="sh-mini-card"><h3><van-icon :name="entry(message.route).icon"/>{{entry(message.route).label}}</h3><p>{{summary(entry(message.route))}}</p><van-button block round type="primary" @click="open(message.route)">{{entry(message.route).cta}}<van-icon name="arrow"/></van-button></section>
     </div>
    </article>
    <div v-if="busy" role="status" aria-label="AI健康管家正在回复" class="sh-bubble"><van-loading size="22px" color="#0083ff"/></div>
   </section>
  </main>
  <footer v-show="mode==='chat'" class="sh-dock"><patient-module-chat-shortcuts :items="entries" :busy="busy" @open="open"/><patient-wenkang-input :draft="draft" :busy="busy" :home="false" guided @activate="switchMode('chat')" @update:draft="draft=$event" @send="send()" @attachment="attachment"/></footer>
  <patient-chat-history v-model:show="drawer" :busy="busy" :history-groups="[{conversations:history.map(thread=>({...thread,module:'商城'}))}]" @new="newChat" @current="drawer=false;switchMode('chat')" @history="resume"/>
  <patient-shop-pages ref="pages" :mode="mode" :packages="packages" @return="returned" @navigate="navigate"/>
 </section>`,
};
