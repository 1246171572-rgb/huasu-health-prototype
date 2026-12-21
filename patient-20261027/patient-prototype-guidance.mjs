// Fixed content for reviewing the mobile prototype. No model, profiling,
// recommendation engine, price inference, or background service is called.
import {startDetectionPreview} from './patient-detection-preview.mjs?v=20261028c';
import {currentArchiveDelivery} from './care-publication-model.mjs?v=20261028c';
import {getCareViewModel} from './patient-vue-care-model.mjs?v=20261028c';

const topic=(key,label)=>({key,label});
export const START_TOPICS=[topic('food','吃饭怎样更合适'),topic('routine','安排总坚持不了'),topic('support','健康管家怎么帮我')];
export function createTopicOptions(){return {props:{items:Array},emits:['choose'],template:`<div class="pv-topics" aria-label="建议话题"><van-button v-for="item in items" :key="item.key" plain type="primary" @click="$emit('choose',item)">{{item.label}}</van-button></div>`};}
export function prototypeScene(key,patient,db){
 const scenes={
  food:{text:'可以先看看平时一日三餐怎么吃。把食物和大致份量记下来，和健康管家沟通时就更清楚。您想先了解哪一方面？',topics:[topic('food-record','一顿饭怎么记'),topic('food-barrier','我不太会搭配'),topic('food-alone','先从小事做起')]},
  'food-record':{text:'拍下一餐，或简单记下吃了什么、大概多少就可以。不必追求复杂精确的记录；有已有饮食安排时，继续按安排执行。',topics:[topic('food-barrier','份量拿不准'),topic('food-alone','我先自己试试')]},
  'food-alone':{text:'可以先从一餐的简单记录开始。愿意的时候，再把具体困难告诉健康管家，一起看看怎样更方便坚持。',topics:[topic('food-record','再讲讲记录方法'),topic('routine','怎样更容易坚持')]},
  'food-barrier':{text:'知道要注意饮食，和每天能做到，是两回事。您最希望先弄清的是一餐怎样搭配，还是怎样按自己的生活习惯坚持？',topics:[topic('food-how','想知道怎么搭配'),topic('routine','总是坚持不了'),topic('food-alone','我先记录一餐')]},
  'food-how':{text:'先了解您平时吃什么、有什么喜好，以及已有的饮食限制，沟通才更有针对性。遇到拿不准的地方，也可以请专业人员帮助梳理。',topics:[topic('support-value','有人带着会怎样'),topic('food-record','要准备哪些记录')]},
  routine:{text:'先找一项最难执行的安排，不用一下改变很多。有具体困难，可以告诉健康管家；原来的安排需要调整时，由真人和您核对。',topics:[topic('routine-start','每天先做哪件事'),topic('routine-help','做不到怎么办'),topic('support-value','有人带着会怎样')]},
  'routine-start':{text:'先看看健管师为您确认的个人安排，从今天明确需要做的一项开始。还没有个人方案时，可以先说说自己的生活习惯。',route:getCareViewModel(patient,db).plan?'today':'questionnaire',label:'看看我的安排',topics:[topic('routine-help','执行有困难'),topic('food','聊聊日常饮食')]},
  'routine-help':{text:'可以说说是步骤不会、时间不方便，还是安排不适合现在的生活。健康管家会帮助您把问题说清楚，再由真人协调后续安排。',topics:[topic('support-value','管家会怎样跟进'),topic('food-alone','我先试一小步')]},
  support:{text:'健康管家可以帮助您整理已有资料、说明已确认的个人安排，了解执行困难，并协调真人服务。您想先了解哪一部分？',topics:[topic('support-value','平时怎样帮助我'),topic('routine','安排怎样坚持'),topic('food','饮食想了解一下')]},
  'support-value':{text:'持续支持会关注您实际遇到的困难，帮助您理解安排、记录近况，再和服务人员沟通下一步。您可以先了解帮助的方式，再决定是否需要进一步服务。',topics:[topic('service-interest','饮食问题谁能帮我'),topic('routine-help','先聊我的困难'),topic('food-alone','我先自己尝试')]},
  'service-interest':{text:'您愿意进一步了解的话，可以先请健康管家介绍我们的饮食咨询。具体能提供什么、怎样开展，需要按该项服务的实际说明和您核对。',topics:[topic('service-content','具体怎样开展'),topic('service-contact','先请管家介绍'),topic('food-alone','我先了解日常方法')]},
  'service-content':{text:'先把您想解决的饮食问题和已有记录整理好，再请健康管家说明服务内容、提供人员和安排方式。了解清楚以后，您再决定是否选择。',topics:[topic('service-contact','请管家说明一下'),topic('service-view','看看完整服务资料'),topic('food-alone','我再想一想')]},
  'service-contact':{text:'可以联系您的真人健康管家，先把想了解的问题讲清楚。已有服务权益时，也可以先核对怎样使用。',route:'help',label:'联系健康管家',topics:[topic('service-owned','我以前买过服务'),topic('food-record','先准备饮食记录')]},
  'service-owned':{text:'先看看本人已有的服务权益和使用记录。有可用权益时，优先了解怎样使用；不清楚的地方请健康管家协助核对。',route:'membership',label:'查看已有服务权益',topics:[topic('service-contact','请管家帮我核对'),topic('routine','继续聊我的安排')]},
  'service-view':{text:'这里是我们自己的服务资料。您可以先看内容、规格和标准价格，有疑问再请健康管家说明；是否选择由您决定。',route:(db?.pcCommerce?.products||[]).some(p=>p.id==='pcm-nutrition'&&p.status==='上架')?'product-detail/pcm-nutrition':'services',label:'查看服务资料',topics:[topic('service-contact','先问问健康管家'),topic('service-owned','看看已有权益')]},
  constitution:{text:'体质检测与体质辨识是同一个入口。完成适用的检测后，可以直接查看体质检测报告。当前原型可先看报告示例，真实检测服务尚未接入。',topics:[topic('constitution-help','怎样参与体质检测'),topic('food','日常饮食先了解')]},
  'constitution-help':{text:'进入体质检测，按适用的方式完成检测后直接查看报告。已有结果也可以上传；当前先演示报告查看和保存。',route:'constitution',label:'查看体质资料入口',topics:[topic('support','健康管家怎么帮我'),topic('food','先了解生活习惯')]}
 };
 return key===null?Object.values(scenes):(scenes[key]||null);
}

export function createIntakePreview(Vue){
 const {inject,ref,computed}=Vue;
 return {name:'IntakePreview',props:{route:String},setup(){
  const ctx=inject('patientContext'),p=ctx.patient,files=ref([]),busy=ref(false);
  const archive=computed(()=>currentArchiveDelivery(p.value));
  const constitutionRows=computed(()=>(archive.value?.rows||[]).filter(row=>!/体质指数|BMI/i.test(row.label)&&/体质(辨识|类型|结果|类别|倾向|分类|资料)|辨识结果/.test((row.formName||'')+' '+row.label)));
  const metrics=computed(()=>getCareViewModel(p.value,ctx.db.value).metrics);
  const readPhoto=async file=>{files.value=[];if(!file.type.startsWith('image/')){ctx.toast('请选择照片');return false;}if(file.size>8*1024*1024){ctx.toast('请选择8MB以内的照片');return false;}busy.value=true;try{const content=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});files.value=[{file,content,status:'done'}];}catch{ctx.toast('照片未能读取，请重新选择');}finally{busy.value=false;}return false;};
  const preview=(kind,photo='')=>startDetectionPreview(ctx,kind,photo);
  const submitPhoto=()=>{if(files.value[0]?.content)preview('tongue',files.value[0].content);};
  return {ctx,p,files,busy,readPhoto,submitPhoto,preview,constitutionRows,archive,metrics};
 },template:`<div class="pv-intake-preview">
  <template v-if="!p"><van-empty description="登录后查看与补充本人的资料"><van-button type="primary" @click="ctx.requireLogin()">去登录</van-button></van-empty></template>
  <template v-else-if="route==='constitution'">
   <section class="pv-page-intro"><span class="pv-feature-icon"><van-icon name="user-o"/></span><h1>体质检测</h1><p>完成检测，直接查看您的体质报告。</p></section>
   <section class="pv-card"><h2>了解自己的体质</h2><p>报告呈现主要、兼有体质与九类评分明细，方便以后回看。</p><p class="pv-muted">当前为原型演示，点击后直接查看固定报告示例，真实检测尚未接入。</p><van-button block type="primary" @click="preview('constitution')">开始检测</van-button></section>
   <section class="pv-card" v-if="constitutionRows.length"><h2>已有确认资料</h2><p class="pv-muted">{{archive.date}} · {{archive.confirmedBy}}确认</p><van-cell v-for="row in constitutionRows" :key="row.id" :title="row.label" :value="String(row.value)" :data-archive-field="row.id" :data-archive-form="row.formId"/></section>
   <van-empty v-else description="暂时没有已确认的体质资料"/>
   <van-cell-group inset><van-cell title="补充已有体质报告" is-link @click="ctx.go('capture')"/><van-cell title="完善健康问卷" is-link @click="ctx.go('questionnaire')"/></van-cell-group>
  </template>
  <template v-else-if="route==='tongue'">
   <section class="pv-page-intro"><span class="pv-feature-icon"><van-icon name="photograph"/></span><h1>中医舌诊</h1><p>拍下舌象，检测后直接查看报告。</p></section>
   <section class="pv-card"><h2>拍照前看一眼</h2><ol class="pv-photo-tips"><li>在自然、均匀的光线下拍摄。</li><li>关闭美颜和滤镜，对准舌面拍清楚。</li><li>有食物染色或照片模糊时，稍后重新拍。</li></ol><p class="pv-muted">报告记录六项舌象外观特征，不据此判断疾病。</p></section>
   <section class="pv-card"><h2>选择照片</h2><van-uploader v-model="files" :before-read="readPhoto" :max-count="1" accept="image/*" upload-text="拍照或选照片" :disabled="busy"/><p class="pv-muted">可点开预览；不清楚就删除后重选。</p></section>
   <p class="pv-report-demo-note">当前为原型演示，不分析照片；点击后查看固定报告示例。</p><div class="pv-actions"><van-button block type="primary" :disabled="!files.length||busy" @click="submitPhoto">开始检测</van-button><van-button block plain type="primary" @click="preview('tongue')">先看报告示例</van-button></div>
  </template>
  <template v-else>
   <section class="pv-page-intro"><span class="pv-feature-icon"><van-icon name="desktop-o"/></span><h1>我的健康设备</h1><p>查看设备和已有记录，了解自己的日常变化。</p></section>
   <van-cell-group inset><van-cell title="手表／手环" label="活动、心率、睡眠等已有数据" icon="clock-o" is-link @click="ctx.toast('设备服务尚未接入，可先查看已有记录')"/><van-cell title="体脂秤" label="体重、体脂等已有数据" icon="chart-trending-o" is-link @click="ctx.toast('体脂秤尚未接入，可先记录已有读数')"/></van-cell-group>
   <section class="pv-card" v-if="p.devices?.length"><h2>我的设备</h2><van-cell v-for="item in p.devices" :key="item.id" :title="item.name||item.type" :label="item.status"/></section>
   <section class="pv-card" v-else><h2>暂未连接设备</h2><p>手边已有的测量结果，也可以先记下来。</p></section>
   <section class="pv-card" v-if="metrics.length"><h2>已有指标</h2><van-cell v-for="row in metrics.slice(0,3)" :key="row.id" :title="row.label" :value="String(row.latest?.value??row.value)+' '+row.unit" :label="row.latest?.date||row.date" :data-archive-field="row.id"/></section>
   <div class="pv-actions"><van-button block type="primary" @click="ctx.go('indicator-records')">查看我的指标记录</van-button><van-button block plain type="primary" @click="ctx.go('questionnaire')">补充已有测量结果</van-button></div>
  </template>
 </div>`};
}
