import {patientChatHistory} from './patient-chat-history.mjs';
import {APPROVED_BLUE_PORTRAIT_SRC} from './patient-approved-blue-l1.mjs';
import {WENKANG_ENTRIES} from './patient-wenkang-entries.mjs';

let chatSound;
export function usePatientChatSound(){
 return chatSound??=window.Vue.ref(false);
}

export const PatientChatSound={
 name:'PatientChatSound',
 setup(){
  const sound=usePatientChatSound();
  const toggle=()=>{sound.value=!sound.value;if(!sound.value)window.speechSynthesis?.cancel();window.vant.showToast(sound.value?'声音已开启':'声音已关闭');};
  return {sound,toggle};
 },
 template:`<van-button icon="volume-o" plain :class="{'wk-sound-muted':!sound}" :aria-label="sound?'关闭声音':'开启声音'" @click="toggle"/>`
};

export const PatientChatPlus={
 name:'PatientChatPlus',props:{busy:Boolean},emits:['history','intro','open'],
 setup(props,{emit}){
  const {ref,onBeforeUnmount}=window.Vue;
  const more=ref(false),sharing=ref(false),scanning=ref(false),scanError=ref(''),scanResult=ref(null),video=ref(null);
  const toast=message=>window.vant.showToast(message);
  const publicUrl=()=>{const url=new URL(location.href);url.hash='home';return url.href;};
  const copy=async()=>{try{await navigator.clipboard.writeText(publicUrl());toast('链接已复制');sharing.value=false;}catch{toast('暂时无法复制链接');}};
  const share=async()=>{if(!navigator.share){await copy();return;}try{await navigator.share({title:'AI健康管家',text:'随时陪你聊聊健康',url:publicUrl()});sharing.value=false;}catch(error){if(error.name!=='AbortError')toast('暂时无法打开分享');}};
  const saveImage=async()=>{
   const canvas=document.createElement('canvas');canvas.width=750;canvas.height=1000;const c=canvas.getContext('2d');
   const bg=c.createLinearGradient(0,0,750,1000);bg.addColorStop(0,'#87d5f6');bg.addColorStop(1,'#e4f0ff');c.fillStyle=bg;c.fillRect(0,0,750,1000);
   const image=new Image();image.src=APPROVED_BLUE_PORTRAIT_SRC;await image.decode();c.drawImage(image,235,120,280,330);
   c.fillStyle='#10265f';c.textAlign='center';c.font='bold 52px sans-serif';c.fillText('AI健康管家',375,540);c.font='30px sans-serif';c.fillText('随时陪你聊聊健康',375,605);
   c.font='26px sans-serif';c.fillText('资料记录 · 生活方式支持',375,735);c.fillText('提醒 · 服务协调',375,785);
   const a=document.createElement('a');a.download='问康.png';a.href=canvas.toDataURL('image/png');a.click();
  };
  let stream,timer;
  const stopCamera=()=>{clearInterval(timer);stream?.getTracks().forEach(track=>track.stop());stream=null;};
  const readCode=raw=>{
   let route='';try{const u=new URL(raw,location.href);if(u.origin===location.origin)route=u.hash.slice(1);}catch{}
   const entry=WENKANG_ENTRIES.find(item=>item.route===route);
   if(entry){scanResult.value=entry;stopCamera();}else scanError.value='未识别到支持的内容';
  };
  const scan=async()=>{
   more.value=false;scanning.value=true;scanError.value='';scanResult.value=null;stopCamera();
   if(!window.BarcodeDetector){scanError.value='当前浏览器无法识别二维码';return;}
   try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
    await window.Vue.nextTick();video.value.srcObject=stream;await video.value.play();const detector=new BarcodeDetector({formats:['qr_code']});let reading=false;
    timer=setInterval(async()=>{if(reading||!video.value?.videoWidth)return;reading=true;try{const codes=await detector.detect(video.value);if(codes[0])readCode(codes[0].rawValue);}finally{reading=false;}},650);
   }catch{scanError.value='当前无法使用摄像头';stopCamera();}
  };
  const scanImage=async event=>{
   const file=event.target.files?.[0];if(!file)return;
   if(!window.BarcodeDetector){scanError.value='当前浏览器无法识别二维码';return;}
   const bitmap=await createImageBitmap(file);try{const codes=await new BarcodeDetector({formats:['qr_code']}).detect(bitmap);if(codes[0])readCode(codes[0].rawValue);else scanError.value='未识别到支持的内容';}catch{scanError.value='未识别到支持的内容';}finally{bitmap.close();event.target.value='';}
  };
  const closeScan=()=>{stopCamera();scanning.value=false;};
  const openScanned=()=>{const item=scanResult.value;closeScan();emit('open',item);};
  onBeforeUnmount(stopCamera);
  return {more,sharing,scanning,scanError,scanResult,video,copy,share,saveImage,scan,scanImage,closeScan,openScanned};
 },
 template:`<van-popover v-model:show="more" placement="bottom-end" theme="light" class="wk-plus-popover"><div class="wk-plus-menu"><button @click="scan"><van-icon name="scan"/>扫一扫</button><button :disabled="busy" @click="more=false;$emit('intro')"><van-icon name="info-o"/>产品介绍</button><button @click="more=false;$emit('history')"><van-icon name="chat-o"/>历史对话</button><button @click="more=false;sharing=true"><van-icon name="share-o"/>立即分享</button></div><template #reference><van-button icon="add-o" plain aria-label="打开加号菜单"/></template></van-popover>
 <van-popup v-model:show="sharing" position="bottom" round class="wk-share-sheet" safe-area-inset-bottom aria-label="分享问康"><div class="wk-sheet-handle"></div><h2>分享问康</h2><div class="wk-sheet-grid"><button @click="copy"><van-icon name="link-o"/>复制链接</button><button @click="saveImage"><van-icon name="photo-o"/>保存图片</button><button @click="share"><van-icon name="share-o"/>更多方式</button></div><van-button block plain @click="sharing=false">取消</van-button></van-popup>
 <van-popup :show="scanning" position="right" class="wk-scan-page" aria-label="扫一扫" @update:show="closeScan"><header><van-button icon="arrow-left" plain @click="closeScan">返回</van-button><h2>扫一扫</h2><label>相册<input type="file" accept="image/*" @change="scanImage"/></label></header><video ref="video" muted playsinline></video><div class="wk-scan-frame"></div><p v-if="scanError" role="status">{{scanError}}</p><section v-if="scanResult" class="wk-scan-result"><h2>{{scanResult.label}}</h2><van-button block type="primary" @click="openScanned">查看</van-button></section><van-button v-if="scanError" plain @click="scan">重新扫描</van-button></van-popup>`
};

export const PatientChatHistory={
 name:'PatientChatHistory',props:{show:Boolean,currentTitle:String,selectedHistory:Boolean,historyGroups:Array,busy:Boolean},emits:['update:show','new','history','current'],
 setup(props,{emit}){
  const {ref,computed,inject,unref,watch}=window.Vue,ctx=inject('previewContext');
  const modules=[['home','问康'],['care','养护'],['checkin','打卡'],['shop','商城'],['mine','我的']];
  const current=()=>({'chat':'home','management':'care','education':'checkin','services':'shop'})[location.hash.slice(1)]||location.hash.slice(1).split('/').at(-1)||'home';
  const active=ref([current()]);watch(()=>props.show,value=>{if(value)active.value=[current()];});
  const groups=computed(()=>{
   props.show;
   const owner=unref(ctx?.patient)?.id||'browser-visitor';
   const source=(props.historyGroups||[]).flatMap(group=>group.conversations||[]);
   source.push(...JSON.parse(sessionStorage.getItem('wenkang-conversations')||'[]').filter(thread=>thread.owner===owner));
   if(owner==='mobile-diabetes-preview')source.push(...patientChatHistory.flatMap(group=>group.conversations));
   for(const [id,label] of modules){
    if(id==='home'||id==='care')continue;
    const saved=JSON.parse(sessionStorage.getItem('patient-'+id+'-chat-v1:'+owner)||'null');
    if(!saved)continue;
    source.push(...(saved.history||[]).map(row=>({...row,module:label,local:true})));
    if(saved.messages?.length)source.push({id:saved.id,title:saved.messages.find(row=>row.role==='user')?.text||label+'对话',messages:saved.messages,module:label,local:true});
   }
   return modules.map(([id,label])=>({id,label,threads:[...new Map(source.filter(thread=>(thread.module||'问康')===label).map(thread=>[thread.id||thread.title,thread])).values()]}));
  });
  const choose=(thread,module)=>{
   if(props.busy)return;emit('update:show',false);
   if(module===current()||module==='home'&&current()==='chat'){emit('history',{...thread,module:modules.find(row=>row[0]===module)[1]});return;}
   const owner=unref(ctx?.patient)?.id||'browser-visitor';
   if(['checkin','shop'].includes(module)){
    const key='patient-'+module+'-chat-v1:'+owner,saved=JSON.parse(sessionStorage.getItem(key)||'null')||{history:[]};
    if(saved.messages?.length)saved.history=[{id:saved.id,title:saved.messages.find(row=>row.role==='user')?.text||'对话',messages:saved.messages},...saved.history.filter(row=>row.id!==saved.id)];
    Object.assign(saved,{id:thread.local?thread.id:'',messages:thread.messages||[]});sessionStorage.setItem(key,JSON.stringify(saved));
    ctx.go('chat/'+module);return;
   }
   emit('history',{...thread,module:modules.find(row=>row[0]===module)[1]});
  };
  return {active,groups,choose};
 },
 template:`<van-popup :show="show" @update:show="$emit('update:show',$event)" position="left" class="wk-history-drawer" aria-label="历史对话">
  <div class="wk-drawer-identity"><span class="wk-drawer-photo"><img src="${APPROVED_BLUE_PORTRAIT_SRC}" alt=""/></span><h2>AI健康管家</h2><p>随时陪你聊聊健康</p></div>
  <van-button block type="primary" round icon="chat-o" :disabled="busy" @click="$emit('update:show',false);$emit('new')">发起新对话</van-button><h3>历史对话</h3>
  <van-cell v-if="currentTitle||selectedHistory" title="当前对话" :label="currentTitle" is-link @click="$emit('update:show',false);$emit('current')"/>
  <van-collapse v-model="active"><van-collapse-item v-for="group in groups" :key="group.id" :name="group.id" :title="group.label"><van-cell v-for="thread in group.threads" :key="thread.id" :title="thread.title" is-link @click="choose(thread,group.id)"/><van-empty v-if="!group.threads.length" description="暂无历史对话" :image-size="40"/></van-collapse-item></van-collapse>
 </van-popup>`
};

export const PatientWenkangMenus={
 name:'PatientWenkangMenus',components:{PatientChatPlus,PatientChatHistory,PatientChatSound},props:{contact:Boolean,homePage:Boolean,currentTitle:String,selectedHistory:Boolean,historyGroups:Array,busy:Boolean,answer:String},emits:['new','history','current','intro','open','open-chat','contact-human'],
 setup(props,{emit}){
  const {ref,watch,onBeforeUnmount}=window.Vue;
  const history=ref(false),sound=usePatientChatSound();
  watch(()=>props.busy,(busy,previous)=>{if(!busy&&previous&&sound.value&&props.answer&&window.speechSynthesis){speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(props.answer);speech.lang='zh-CN';speechSynthesis.speak(speech);}});
  onBeforeUnmount(()=>window.speechSynthesis?.cancel());
  return {history,portrait:APPROVED_BLUE_PORTRAIT_SRC};
 },
 template:`<header class="ps-header wk-menu-header" :class="{'wk-menu-header--contact':contact,'module-home-header':homePage}">
  <button class="wk-start-account" :aria-label="homePage?'打开AI对话':'历史对话'" @click="homePage?$emit('open-chat'):history=true"><span class="wk-start-account-photo"><img :src="portrait" alt=""/></span><van-icon :name="homePage?'arrow':'arrow-down'"/></button><strong>{{contact?'AI健康管家':'问康'}}</strong>
  <span class="ps-header-tools" :class="{'module-home-tools':homePage}"><van-button v-if="homePage" class="module-home-contact" plain @click="$emit('contact-human')">联系管家</van-button><patient-chat-sound/><patient-chat-plus :busy="busy" @intro="$emit('intro')" @history="history=true" @open="$emit('open',$event)"/></span>
 </header>
 <patient-chat-history v-model:show="history" :current-title="currentTitle" :selected-history="selectedHistory" :history-groups="historyGroups" :busy="busy" @new="$emit('new')" @current="$emit('current')" @history="$emit('history',$event)"/>`
};
