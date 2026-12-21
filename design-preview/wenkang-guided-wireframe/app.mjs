import {WENKANG_ENTRIES} from '../../patient-wenkang-entries.mjs';
import {MEMBER_ACTIONS} from '../../patient-mine-entries.mjs';
import {showScreen} from '../mine-prototype-map/open-screen.mjs';
const {createApp,ref,computed,nextTick,onMounted,onBeforeUnmount}=window.Vue;
const groups=[
 [{id:'report-create',text:'需不需要帮您创建一份健康报告？',answer:'好，帮我创建一份健康报告。',route:'health-report'},
  {id:'report-read',text:'有新的体检报告，要一起看看吗？',answer:'我想看看自己的体检报告。',route:'assessment-reports'},
  {id:'robot',text:'想体验一下智能机器人检测吗？',answer:'我想了解智能机器人检测。',route:'devices'}],
 [{id:'baseline',text:'想一起把健康问卷补充完整吗？',answer:'好，我想填写健康问卷。',route:'questionnaire'},
  {id:'upload',text:'手边有体检报告，要放进来看看吗？',answer:'我想上传已有的体检报告。',route:'capture'},
  {id:'plan',text:'要不要看看自己的养护安排？',answer:'我想看看自己的养护安排。',route:'plan'}],
 [{id:'sleep',text:'昨晚睡得怎么样？',answer:'我想聊聊最近的睡眠。'},
  {id:'profile',text:'需要我陪您建立基本档案吗？',answer:'我想建立基本档案。',route:'intake'},
  {id:'device',text:'想了解智能手环怎么记录健康吗？',answer:'我想了解智能手环。',route:'devices'}]
];
const dailyContent=()=>{
 const now=new Date(),month=now.getMonth()+1,day=now.getDate();
 const xiaoxue=now.getFullYear()===2026&&((month===11&&day>=22)||(month===12&&day<=6));
 const season=xiaoxue?'小雪时节':month>=3&&month<=5?'春日':month>=6&&month<=8?'夏日':month>=9&&month<=11?'秋日':'冬日';
 const reminder=xiaoxue||month===12||month<=2?'外出留意保暖':month>=6&&month<=8?'活动时留意防暑':'日常活动，循序渐进';
 const advice=xiaoxue||month===12||month<=2?'外出按体感添衣，活动前先热身。选择自己适应的活动，慢慢来，不勉强。':month>=6&&month<=8?'户外活动尽量避开炎热时段，适时休息和补水，按自己的体力安排。':'日常活动从轻松的强度开始，循序渐进。身体不舒服时先休息。';
 return {date:new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric'}).format(now),iso:now.toISOString(),season,reminder,title:season+'，'+reminder,summary:'今天的生活起居小提醒',question:season+'，日常生活要注意什么？',advice};
};
const nextOpening=context=>{
 const hour=new Date().getHours(),greeting=hour<6?'您好':hour<11?'早上好':hour<14?'中午好':hour<18?'下午好':'晚上好';
 const examples=[greeting+'。'+context.season+'，'+context.reminder+'。我在这里陪您。',greeting+'，'+context.season+'照顾好自己。健康上的事，我们慢慢聊。',greeting+'。今天也陪您把生活照顾好，'+context.reminder+'。'];
 const key='wenkang-wireframe-opening-index',index=(Number(sessionStorage.getItem(key)??'-1')+1)%examples.length;
 sessionStorage.setItem(key,String(index));return examples[index];
};
const findEntry=route=>WENKANG_ENTRIES.find(item=>item.route===route);
const replies={devices:'可以呀，点开这张“智能检测”卡片，就能看看支持的设备和检测入口。',
 'health-report':'可以，我陪您整理。点开这个入口，就能根据您已有的资料继续创建健康报告。',
 'assessment-reports':'好呀，点开这张卡片，我们看看已经确认的健康报告。',
 questionnaire:'可以，我把健康问卷的入口放在下面。填到哪里有疑问，随时回来问我。',
 capture:'可以，点开这个入口选择您的报告。需要核对或补充什么，我们接着聊。',
 intake:'好，我把建档入口放在下面。您慢慢填写，不明白时随时回来问我。',
 plan:'可以呀，点开下面的卡片，就能查看自己的已有安排。',
 'standard-plans':'可以，我们先了解一下标准方案案例。点开卡片就能看看。'};
const GuidedQuestions={
 props:{questions:Array},emits:['refresh','choose'],
 template:`<section class="guided-questions" aria-label="引导问题"><div class="refresh-row"><button @click="$emit('refresh')" aria-label="换一换引导问题"><van-icon name="replay"/>换一换</button></div><div class="question-list"><button v-for="item in questions" :key="item.id" class="question-chip" @click="$emit('choose',item)">{{item.text}}</button></div></section>`
};
createApp({components:{GuidedQuestions},template:document.querySelector('#template').textContent,setup(){
 const portrait='../../assets/approved-blue-l1/health-manager-hd.png';
 const daily=ref(dailyContent()),opening=ref(nextOpening(daily.value));
 const messages=ref([]),history=ref([]),draft=ref(''),group=ref(0),drawer=ref(false),more=ref(false),catalog=ref(false),sharing=ref(false),scanning=ref(false),sound=ref(false),voice=ref(false),holding=ref(false),detail=ref(false),activeEntry=ref(null),introTab=ref('health-report'),scroll=ref(null),imageInput=ref(null),video=ref(null),cameraReady=ref(false),scanText=ref('把二维码放在画面中');
 const entries=WENKANG_ENTRIES.filter(item=>item.route!=='catalog'),introEntries=entries;
 const shortcuts=MEMBER_ACTIONS,shortcutRail=ref(null),hasMoreShortcuts=ref(false);
 const updateShortcutOverflow=()=>{
  const rail=shortcutRail.value;
  hasMoreShortcuts.value=Boolean(rail&&rail.scrollLeft+rail.clientWidth<rail.scrollWidth-2);
 };
 const nextShortcuts=()=>{
  const rail=shortcutRail.value;if(!rail)return;
  rail.scrollBy({left:Math.max(rail.clientWidth-24,0),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 let shortcutResize;
 onMounted(()=>{shortcutResize=new ResizeObserver(updateShortcutOverflow);shortcutResize.observe(shortcutRail.value);nextTick(()=>{updateShortcutOverflow();if(scroll.value)scroll.value.scrollTop=scroll.value.scrollHeight;});});
 onBeforeUnmount(()=>shortcutResize?.disconnect());
 const questions=computed(()=>groups[group.value]);
 const nav=[{label:'问康',route:'home',icon:'chat-o'},{label:'养护',route:'management',icon:'like-o'},{label:'打卡',route:'education',icon:'todo-list-o'},{label:'商城',route:'services',icon:'shop-o'},{label:'我的',route:'mine',icon:'user-o'}];
 const conversationTitle=computed(()=>messages.value.find(item=>item.role==='user')?.text||'新的对话');
 const add=row=>{messages.value.push({id:crypto.randomUUID(),...row});nextTick(()=>{if(scroll.value)scroll.value.scrollTop=scroll.value.scrollHeight;});};
 const say=(text,entry)=>{add({role:'assistant',text,entry});if(sound.value&&window.speechSynthesis){speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(text);speech.lang='zh-CN';speechSynthesis.speak(speech);}};
 const nextGroup=()=>{group.value=(group.value+1)%groups.length;};
 const request=(text,route)=>{more.value=false;catalog.value=false;add({role:'user',text});say(replies[route]||'可以呀，入口放在下面了，您点开看看。',findEntry(route));draft.value='';};
 const openOutreach=()=>{const content=daily.value;add({role:'user',text:content.question});say(content.advice);};
 const chooseQuestion=item=>item.route?request(item.answer,item.route):send(item.answer);
 const introduce=()=>{more.value=false;catalog.value=false;add({role:'assistant',text:'我可以陪您整理健康资料、了解日常安排。您可以左右切换看看，想了解哪一项，就点卡片里的入口。',intro:true});};
 const send=value=>{const text=String(value||'').trim();if(!text)return;
  if(/产品|你能做|哪些功能|介绍|能帮我/.test(text)){add({role:'user',text});draft.value='';introduce();return;}
  const route=/上传|传报告/.test(text)?'capture':/体检|机器人|检测|手环|手表|测量|设备/.test(text)?'devices':/问卷|基线/.test(text)?'questionnaire':/建档|注册/.test(text)?'intake':/创建.*报告|生成.*报告|健康报告/.test(text)?'health-report':/报告|解读/.test(text)?'assessment-reports':/标准方案/.test(text)?'standard-plans':/方案|养护安排/.test(text)?'plan':null;
  if(route){request(text,route);return;}add({role:'user',text});draft.value='';
  say(/先不|暂停|不填|停一下/.test(text)?'好，我们先停一停。刚才的对话还在，想继续时再告诉我。':/睡|作息/.test(text)?'可以呀，最近是入睡比较晚，还是夜里容易醒？您慢慢说，我听着。':'我在，您慢慢说。今天有什么想了解的，或需要我帮忙的？');
 };
 const entryAction=item=>item.route==='devices'?'查看智能检测':item.route==='health-report'?'创建健康报告':'进入'+item.label;
 const entrySummary=item=>({devices:'设备测量 · 线下检测机器人','health-report':'基本档案 · 基线问卷 · 健康报告','assessment-reports':'查看本人已确认的健康报告',questionnaire:'填写、暂存或继续基线问卷',capture:'添加本人已有的报告资料',intake:'建立或查看本人的基本档案',plan:'查看本人已有的养护安排','standard-plans':'了解已有的标准方案案例','detection-menu':'查看已有检测项目'}[item.route]||item.label);
 const openEntry=item=>{activeEntry.value=item;detail.value=true;};
 const entrySource=computed(()=>'../../patient.html#'+(activeEntry.value?.route.startsWith('member/')?'mine':activeEntry.value?.route||'home'));
 const entryLoaded=async event=>{
  const item=activeEntry.value;if(!item?.route.startsWith('member/'))return;
  try{await showScreen(event.target,{actions:[{component:'PatientMineScene',method:'openWenkang',args:[item]}]});}
  catch{if(detail.value)window.vant.showToast({message:'页面未能打开，请刷新重试。',teleport:'.phone'});}
 };
 const closeDetail=()=>{detail.value=false;nextTick(()=>scroll.value?.scrollTo({top:scroll.value.scrollHeight}));};
 const requestEntry=entry=>request('我想了解'+entry.label,entry.route);
 const newChat=()=>{if(messages.value.length)history.value.unshift({title:conversationTitle.value,opening:opening.value,messages:[...messages.value]});messages.value=[];daily.value=dailyContent();opening.value=nextOpening(daily.value);draft.value='';drawer.value=false;group.value=0;};
 const resume=index=>{const chosen=history.value.splice(index,1)[0];if(messages.value.length)history.value.unshift({title:conversationTitle.value,opening:opening.value,messages:[...messages.value]});messages.value=chosen.messages;opening.value=chosen.opening;drawer.value=false;nextTick(()=>scroll.value?.scrollTo({top:scroll.value.scrollHeight}));};
 const openUtility=(route,label)=>{catalog.value=false;openEntry({route,label});};
 const contactDoctor=()=>{catalog.value=false;window.vant.showDialog({title:'院方入口暂不可用',message:'当前尚无可用的互联网医院入口。请前往正规医疗机构寻求真人医生帮助。',confirmButtonText:'知道了',teleport:'.phone'});};
 const imageChosen=event=>{const file=event.target.files?.[0];if(file)request('我想上传报告：'+file.name,'capture');event.target.value='';};
 const copyLink=async()=>{try{await navigator.clipboard.writeText(location.href);window.vant.showToast({message:'链接已复制',teleport:'.phone'});sharing.value=false;}catch{}};
 const share=async()=>{if(navigator.share){try{await navigator.share({title:'AI健康管家',url:location.href});sharing.value=false;}catch{}}else await copyLink();};
 const saveImage=async()=>{const c=document.createElement('canvas');c.width=750;c.height=1000;const ctx=c.getContext('2d');ctx.fillStyle='#f5f5f5';ctx.fillRect(0,0,750,1000);const image=new Image();image.src=portrait;await image.decode();ctx.filter='grayscale(1)';ctx.drawImage(image,235,160,280,320);ctx.filter='none';ctx.fillStyle='#333';ctx.textAlign='center';ctx.font='bold 48px sans-serif';ctx.fillText('AI健康管家',375,600);ctx.font='30px sans-serif';ctx.fillText('随时陪你聊聊健康',375,670);const a=document.createElement('a');a.download='问康.png';a.href=c.toDataURL('image/png');a.click();sharing.value=false;};
 let camera;const openScan=()=>{more.value=false;scanning.value=true;};
 const closeScan=()=>{camera?.getTracks().forEach(track=>track.stop());cameraReady.value=false;scanning.value=false;};
 const startCamera=async()=>{try{camera=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});cameraReady.value=true;await nextTick();video.value.srcObject=camera;scanText.value='把二维码放在画面中';}catch{scanText.value='当前无法使用摄像头';}};
 return{portrait,daily,openOutreach,opening,messages,history,draft,group,drawer,more,catalog,sharing,scanning,sound,voice,holding,detail,activeEntry,entrySource,entryLoaded,introTab,scroll,imageInput,video,cameraReady,scanText,entries,introEntries,shortcuts,shortcutRail,hasMoreShortcuts,updateShortcutOverflow,nextShortcuts,questions,nav,conversationTitle,nextGroup,chooseQuestion,request,send,introduce,entryAction,entrySummary,openEntry,closeDetail,requestEntry,newChat,resume,openUtility,contactDoctor,imageChosen,copyLink,share,saveImage,openScan,closeScan,startCamera};
}}).use(window.vant).mount('#app');
