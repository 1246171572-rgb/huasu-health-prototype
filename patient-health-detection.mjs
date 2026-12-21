import {PatientPreviewWenkang} from './patient-preview-wenkang.mjs';
import {PatientFunctionCards} from './patient-function-cards.mjs';

// Presentation only; reuse the existing ownership, photo and purchase behavior.
export const PatientHealthDetection={
 name:'PatientHealthDetection',components:{PatientFunctionCards},
 props:{text:String,reports:Array,disabled:Boolean},emits:['navigate'],
 setup(props,{emit}){
  const {ref,computed,watch,nextTick}=window.Vue,view=ref('devices'),photoInput=ref(null),root=ref(null);
  const page=PatientPreviewWenkang.setup({get route(){return view.value;},get reports(){return props.reports;}});
  const directory=computed(()=>[
   ...page.shownDevices.value.map(item=>({label:item.name,icon:item.icon,route:'devices/'+item.id})),
   {label:'体质问卷',icon:'flower-o',route:'member/constitution'},
   {label:'线下检测机器人',icon:'shop-o',route:'report/robot'},
   {label:'已有设备资料',icon:'records-o',route:'report/device'},
   ...(page.patient.value.demoFiling&&page.patient.value.detections?.length
    ?[{label:'查看已有记录',icon:'records-o',route:'reports'}]:[]),
  ]);
  const isDevice=computed(()=>view.value.startsWith('devices/'));
  const canViewRecords=computed(()=>page.selectedDevice.value?.associated||page.selectedDevice.value?.id==='scale'&&page.hasScaleHistory.value);
  const title=computed(()=>page.selectedDevice.value?.name||({devices:'健康检测',constitution:'体质资料',tongue:'舌象资料','tongue/review':'核对照片资料'}[view.value]));
  const greeting=computed(()=>{
   if(view.value==='devices')return props.text||'我把现有的检测入口放在下面，您想先了解哪一项？';
   if(isDevice.value)return canViewRecords.value?'我陪您看看这台设备，您可以查看已有记录。':'我陪您看看这款设备，您可以先了解对应的商品。';
   return {constitution:'可以的，您可以查看已有资料，也可以补充第三方报告。',tongue:'您可以把已有的照片或报告放进来，我陪您一起核对资料。','tongue/review':'我们一起核对一下这张照片的资料。'}[view.value];
  });
  const actions=computed(()=>{
   if(view.value==='devices')return directory.value;
   if(isDevice.value)return [
    ...(page.selectedDevice.value?.associated?[
     {label:'开始检测',icon:'play-circle-o',action:'measure'},
    ]:[{label:'了解购买',icon:'shopping-cart-o',action:'buy'}]),
    ...(canViewRecords.value?[{label:'查看已有记录',icon:'records-o',action:'records'}]:[]),
    {label:'返回设备列表',icon:'apps-o',route:'devices'},
   ];
   if(view.value==='constitution')return [
    {label:'查看已有资料',icon:'records-o',route:'report/constitution'},
    {label:'添加第三方资料',icon:'upgrade',route:'capture'},
    {label:'联系健康管家',icon:'friends-o',route:'help'},
   ];
   if(view.value==='tongue')return [
    {label:'选择舌象照片',icon:'photograph',action:'photo'},
    {label:'核对照片资料',icon:'description-o',route:'tongue/review'},
    {label:'添加第三方报告',icon:'upgrade',route:'capture'},
    {label:'查看已有报告',icon:'records-o',route:'report/tongue'},
   ];
   return [{label:'返回修改',icon:'edit',route:'tongue'},{label:'联系健康管家',icon:'friends-o',route:'help'}];
  });
  const select=item=>{
   if(item.action==='photo'){photoInput.value.click();return;}
   if(item.action==='buy'){page.buyDevice(page.selectedDevice.value);return;}
   if(item.action==='measure'){page.measurementVisible.value=true;return;}
   if(item.action==='records'){emit('navigate','devices/'+page.selectedDevice.value.id);return;}
   if(item.route==='devices'||item.route.startsWith('devices/')||['constitution','tongue','tongue/review'].includes(item.route))view.value=item.route;
   else emit('navigate',item.route);
  };
  watch(view,()=>nextTick(()=>root.value?.querySelector(view.value==='devices'?'.wk-chat-assistant':'.wk-health-selection')?.scrollIntoView({block:'start',behavior:'smooth'})));
  return {...page,view,photoInput,root,directory,title,greeting,isDevice,actions,select};
 },
 template:`<div ref="root" class="wk-health-detection" :data-health-view="view">
  <div class="wk-chat-assistant"><span class="wk-chat-avatar"><van-icon name="smile-o"/></span><strong>AI健康管家</strong></div>
  <section class="wk-chat-bubble wk-chat-content wk-health-directory"><p class="wk-chat-text">{{text||'我把现有的检测入口放在下面，您想先了解哪一项？'}}</p><h2>健康检测</h2><patient-function-cards :items="directory" :disabled="disabled" @select="select"/></section>
  <template v-if="view!=='devices'">
  <p class="wk-chat-bubble wk-chat-user wk-health-selection">{{title}}</p>
  <div class="wk-chat-assistant"><span class="wk-chat-avatar"><van-icon name="smile-o"/></span><strong>AI健康管家</strong></div>
  <section class="wk-chat-bubble wk-chat-content wk-health-detail"><p class="wk-chat-text">{{greeting}}</p><h2>{{title}}</h2>
  <section v-if="isDevice&&selectedDevice" class="wk-health-device">
   <span class="wk-health-device-icon"><van-icon :name="selectedDevice.icon"/></span><strong>{{selectedDevice.name}}</strong>
   <van-tag plain :type="selectedDevice.associated?'primary':'default'">{{selectedDevice.associated?'已拥有':'未拥有'}}</van-tag>
   <p v-if="selectedDevice.associated">{{selectedDevice.number}}<template v-if="selectedDevice.model"> · {{selectedDevice.model}}</template></p>
  </section>
  <template v-if="view.startsWith('tongue')">
   <input ref="photoInput" hidden type="file" accept="image/*" @change="selectPhoto"/>
   <p v-if="view==='tongue'" class="wk-health-caption">自然光、画面清晰、不加滤镜</p>
   <figure v-if="photoUrl" class="wk-health-photo"><img :src="photoUrl" :alt="photoName"/><figcaption>{{photoName}}</figcaption></figure>
   <p v-if="photoError" role="alert">{{photoError}}</p>
   <section v-if="view==='tongue/review'" class="wk-health-review"><van-cell title="本人" :value="patient.name||'尚未建档'"/><van-cell title="文件" :value="photoName||'尚未选择照片'"/><van-cell title="资料来源" value="本人提供的照片资料"/></section>
  </template>
  <patient-function-cards :items="actions" :disabled="disabled" @select="select"/>
  <button v-if="view!=='devices'&&!isDevice" class="wk-health-back" @click="view='devices'">返回健康检测 <van-icon name="arrow"/></button>
  </section></template>
  <van-popup v-model:show="measurementVisible" position="bottom" round closeable class="wk-popup wk-health-measure">
   <h2>开始设备检测</h2><van-cell title="检测设备" :value="selectedDevice?.name"/><van-cell title="设备编号" :value="selectedDevice?.number"/>
   <div class="wk-binding-steps"><span>① 按设备说明做好准备</span><span>② 在设备端开始测量</span><span>③ 测量完成后查看设备记录</span></div>
   <p>设备尚未连接，暂时无法开始检测。</p>
   <patient-function-cards :items="[{label:'查看已有设备记录',icon:'records-o',route:'report/device'}]" @select="item=>{measurementVisible=false;select(item)}"/>
  </van-popup>
 </div>`,
};
