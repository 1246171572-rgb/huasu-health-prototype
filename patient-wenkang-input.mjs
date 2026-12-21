export const PatientWenkangInput={
 name:'PatientWenkangInput',props:{draft:String,busy:Boolean,home:Boolean,guided:Boolean},emits:['update:draft','send','attachment','activate'],
 setup(props,{emit}){
  const {ref,onMounted,onBeforeUnmount}=window.Vue;
  const voice=ref(false),recording=ref(false),review=ref(false),cancelled=ref(false),attachments=ref(false),permission=ref(false),dock=ref(null);
  let recognition,startY=0;
  const update=value=>emit('update:draft',value);
  const send=()=>{if(!props.draft?.trim()||props.busy)return;review.value=false;emit('send');};
  const start=event=>{
   if(props.busy||recording.value)return;
   const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!Recognition){permission.value=true;return;}
   startY=event.clientY;cancelled.value=false;review.value=false;
   recognition=new Recognition();recognition.lang='zh-CN';recognition.interimResults=false;
   recognition.onresult=e=>{if(!cancelled.value){update(e.results[0][0].transcript);review.value=true;}};
   recognition.onerror=e=>{recording.value=false;if(e.error!=='aborted')permission.value=true;};
   recognition.onend=()=>{recording.value=false;};
   try{recognition.start();recording.value=true;event.target.setPointerCapture?.(event.pointerId);}catch{permission.value=true;}
  };
  const move=event=>{if(recording.value)cancelled.value=startY-event.clientY>65;};
  const stop=()=>{if(!recording.value)return;recording.value=false;if(cancelled.value)recognition?.abort();else recognition?.stop();};
  const cancel=()=>{cancelled.value=true;recognition?.abort();recording.value=false;};
  const choose=event=>{const file=event.target.files?.[0];if(!file)return;attachments.value=false;emit('attachment',file);event.target.value='';};
  const resize=()=>{if(!dock.value)return;const viewport=window.visualViewport;const lift=viewport?Math.max(0,innerHeight-viewport.height-viewport.offsetTop):0;dock.value.style.setProperty('--wk-keyboard-lift',lift>120?lift+'px':'0px');dock.value.classList.toggle('wk-keyboard-up',lift>120);};
  onMounted(()=>window.visualViewport?.addEventListener('resize',resize));
  onBeforeUnmount(()=>{recognition?.abort();window.visualViewport?.removeEventListener('resize',resize);});
  return {voice,recording,review,cancelled,attachments,permission,dock,update,send,start,move,stop,cancel,choose};
 },
 template:`<div ref="dock" class="wk-input-dock" :class="{'wk-input-review':review}">
  <div class="ps-composer wk-start-composer">
   <van-button plain :aria-label="voice?'切换文字输入':'语音输入'" @click="$emit('activate');voice=!voice;review=false"><van-icon v-if="voice" name="edit"/><img v-else src="assets/approved-blue-l1/microphone.svg" alt="" width="26" height="28"/></van-button>
   <button v-if="voice&&!review" class="wk-voice-hold" @pointerdown.prevent="start" @pointermove="move" @pointerup="stop" @pointercancel="cancel">按住 说话</button>
   <van-field v-else :model-value="draft" placeholder="和我说说你的健康问题……" aria-label="消息内容" @focus="$emit('activate')" @update:model-value="update" @keydown.enter.exact.prevent="send"/>
   <van-button v-if="review" icon="clear" plain aria-label="清除语音文字" @click="update('');review=false"/>
   <van-button v-else-if="guided&&!voice&&!draft?.trim()" icon="photograph" plain aria-label="添加图片" :disabled="busy" @click="attachments=true"/>
   <van-button v-if="!review&&(voice||!guided&&!home||guided&&!draft?.trim())" icon="add-o" plain aria-label="添加资料" :disabled="busy" @click="attachments=true"/>
   <van-button v-if="!voice&&!review&&(!guided||draft?.trim())" :icon="guided?'arrow-up':'arrow'" type="primary" round aria-label="发送消息" :disabled="busy" @click="send"/>
  </div>
  <div v-if="review" class="wk-voice-review"><van-button round plain type="primary" @click="review=false;voice=true">重新说</van-button><van-button round type="primary" :disabled="busy||!draft?.trim()" @click="send">发送</van-button></div>
  <van-overlay :show="recording" teleport="body" class="wk-voice-overlay"><section class="wk-recording"><h2>{{cancelled?'松开取消':'上滑取消'}}</h2><van-icon name="arrow-up"/><div class="wk-waveform"><i v-for="n in 13" :key="n" :style="{height:(8+(7-Math.abs(7-n))*6)+'px'}"></i></div><p>{{cancelled?'松开取消':'松开发送'}}</p></section></van-overlay>
  <van-popup v-model:show="attachments" teleport="body" position="bottom" round class="wk-attachment-sheet" safe-area-inset-bottom aria-label="添加资料"><div class="wk-sheet-handle"></div><h2>添加资料</h2><div class="wk-sheet-grid"><label><van-icon name="photograph"/>拍照<input type="file" accept="image/*" capture="environment" @change="choose"/></label><label><van-icon name="photo-o"/>相册<input type="file" accept="image/*" @change="choose"/></label><label><van-icon name="description-o"/>文件<input type="file" accept="image/*,application/pdf,.pdf,.doc,.docx" @change="choose"/></label></div><van-button block plain @click="attachments=false">取消</van-button></van-popup>
  <van-dialog v-model:show="permission" teleport="body" title="无法使用麦克风" show-cancel-button confirm-button-text="改用文字" cancel-button-text="返回对话" @confirm="voice=false;review=false"/>
 </div>`
};
