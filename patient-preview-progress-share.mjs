import {confirmedAssessmentScore,indicatorsForPatient,displayDate} from './patient-preview-indicators.mjs';

// UI-only definitions; they do not add health indicators, scoring rules, referrals or rewards.
export const PROGRESS_SHARE_ROUTES=['progress-share','shared-progress','shared-experience'];
export const PROGRESS_SHARE_FIELDS=[
 {key:'share.kind',type:'enum',options:['score','indicator','checkin'],path:'ui.progressShareDraft.kind'},
 {key:'share.showDetails',type:'boolean',default:false,path:'ui.progressShareDraft.showDetails'},
 {key:'share.indicatorId',type:'existing_indicator_id',path:'ui.progressShareDraft.indicatorId'},
 {key:'share.origin',type:'enum',options:['mine','education'],path:'ui.progressShareDraft.origin'},
 {key:'share.snapshot',type:'public_preview_object',path:'ui.sharedProgressSnapshot'},
 {key:'score.value',type:'existing_number',path:'patient.initialAssessments[0].healthScore.value'},
 {key:'score.total',type:'existing_number',path:'patient.initialAssessments[0].healthScore.total'},
 {key:'score.generatedAt',type:'existing_datetime',path:'patient.initialAssessments[0].generatedAt'},
 {key:'score.status',type:'existing_confirmation_state',path:'patient.initialAssessments[0].status'},
 {key:'score.version',type:'existing_publication_version',path:'patient.initialAssessments[0].version'},
 {key:'score.band',type:'existing_presentation_state',path:'patient.initialAssessments[0].healthScore.band'},
 {key:'indicator.label',type:'existing_indicator_label',path:'indicatorsForPatient(patient).label'},
 {key:'indicator.unit',type:'existing_indicator_unit',path:'indicatorsForPatient(patient).unit'},
 {key:'indicator.records',type:'existing_record_pairs',path:'indicatorsForPatient(patient).records'},
 {key:'checkin.days',type:'fixed_presentation_mock',path:'CHECKIN_SHARE_DEMO.days'},
 {key:'visitor.input',type:'local_ui_text',path:'PatientPreviewProgressShare.visitorInput'},
 {key:'visitor.messages',type:'local_ui_message_array',path:'PatientPreviewProgressShare.visitorMessages'},
];
// Matches the already approved reward SVG. This is not a statistic derived from completed tasks.
const CHECKIN_SHARE_DEMO={days:2,mock:true};
const kinds=[{id:'score',title:'评分变化'},{id:'indicator',title:'指标记录'},{id:'checkin',title:'打卡坚持'}];
const themes={score:['#195e4d','#2b8770'],indicator:['#234f7b','#3c7caf'],checkin:['#80511f','#b07b35']};
const xml=value=>String(value??'').replace(/[<>&"']/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[char]));

// The receiver gets only this selected display snapshot, never the source patient object.
export function buildProgressShareSvg(snapshot){
 const s=snapshot||{kind:'score',headline:'我的阶段记录',showDetails:false,main:'',unit:'',label:'',lines:[],period:''};
 const [dark,light]=themes[s.kind]||themes.score;
 const text=(x,y,size,value,fill='#234238',weight=400,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${xml(value)}</text>`;
 const illustration=`<circle cx="360" cy="326" r="98" fill="${light}12"/><path d="M321 371c-38-67-9-113 87-121 18 86-7 132-87 121Z" fill="${light}"/><path d="m316 387 66-106M339 348l-10-33m28 4 30-5" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
 const codePlaceholder=`<g role="img" aria-label="小程序码待配置，暂不可扫码"><rect x="528" y="806" width="142" height="114" rx="12" fill="#fff" stroke="#b8c9c2" stroke-width="2" stroke-dasharray="6 5"/>${text(599,842,22,'小程序码',dark,500,'middle')}${text(599,877,22,'待配置','#60746b',400,'middle')}${text(599,905,17,'暂不可扫码','#60746b',400,'middle')}</g>`;
 const contents=s.showDetails?[
  text(360,285,32,s.label,dark,600,'middle'),
  text(360,393,92,s.main,dark,650,'middle'),
  text(360,438,28,s.unit,'#60746b',400,'middle'),
  ...(s.lines||[]).map((line,index)=>text(360,501+index*43,28,line,dark,500,'middle')),
  text(360,604,22,s.period,'#60746b',400,'middle'),
 ].join(''):illustration+text(360,491,34,'今天，也在认真照顾自己',dark,600,'middle')+text(360,551,28,'每一次坚持，都值得记录','#60746b',400,'middle');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="960" viewBox="0 0 720 960"><defs><linearGradient id="share-bg" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs><rect width="720" height="960" rx="36" fill="#f2f7f3"/><path d="M36 0h648a36 36 0 0 1 36 36v302H0V36A36 36 0 0 1 36 0Z" fill="url(#share-bg)"/><circle cx="650" cy="55" r="166" fill="#ffffff08"/><circle cx="650" cy="55" r="123" fill="none" stroke="#ffffff18" stroke-width="2"/><g font-family="PingFang SC,Microsoft YaHei,sans-serif">${text(48,68,26,'华溯健康','#e4f2ea',500)}${text(48,137,44,s.headline,'#fff',600)}<rect x="36" y="204" width="648" height="459" rx="28" fill="#fff"/>${contents}${text(360,747,30,'把一点进步，分享给在乎的人',dark,500,'middle')}<path d="M48 797h624" stroke="#d8e5dc" stroke-width="2"/>${text(48,858,24,'个人记录 · 一起养成好习惯',dark,500)}${text(48,904,20,'健康记录 / 日常提醒 / 生活方式支持','#60746b')}${codePlaceholder}</g></svg>`;
}

export const PatientPreviewProgressShare={
 name:'PatientPreviewProgressShare',props:{route:String},
 setup(props){
  const {computed,inject,reactive,ref,unref,watch}=window.Vue,ctx=inject('previewContext');
  const primary=computed(()=>props.route.split('/')[0]);
  const initial=()=>props.route.split('/')[1]==='checkin'?'checkin':props.route.split('/')[1]==='indicator'?'indicator':'score';
  const patient=computed(()=>unref(ctx.patient)||{});
  const score=computed(()=>confirmedAssessmentScore(patient.value));
  const indicators=computed(()=>indicatorsForPatient(patient.value).filter(item=>item.records.length>=2));
  const requestedIndicator=()=>{const id=decodeURIComponent(props.route.split('/')[2]||'');return id?(indicators.value.find(item=>item.id===id)?.id||''):(indicators.value[0]?.id||'');};
  const draft=reactive({kind:initial(),showDetails:false,indicatorId:requestedIndicator(),origin:initial()==='checkin'?'education':'mine'});
  ctx.ui.progressShareDraft=draft;
  const selected=computed(()=>indicators.value.find(item=>item.id===draft.indicatorId));
  const available=computed(()=>draft.kind==='score'?!!score.value:draft.kind==='indicator'?!!selected.value:true);
  const snapshot=computed(()=>{
   const s={kind:draft.kind,headline:{score:'我的阶段记录',indicator:'我的日常记录',checkin:'我的打卡坚持'}[draft.kind],showDetails:draft.showDetails,main:'',unit:'',label:'',lines:[],period:''};
   if(!draft.showDetails||!available.value)return s;
   if(draft.kind==='score'){
    const value=score.value,previous=value.previousValue,hasPrevious=Number.isFinite(previous),delta=hasPrevious?value.value-previous:null;
    Object.assign(s,{label:'综合健康评分',main:String(value.value),unit:'分 / '+value.total,lines:hasPrevious?['上次 '+previous+' 分',delta===0?'与上次持平':'较上次 '+(delta>0?'+':'')+delta+' 分']:[],period:'评分日期 '+displayDate(value.generatedAt)});
   }else if(draft.kind==='indicator'){
    const item=selected.value,first=item.records[0],last=item.records.at(-1);
    Object.assign(s,{label:item.label,main:String(last[1]),unit:item.unit,lines:['首次记录 '+first[1]+' '+item.unit,'最新记录 '+last[1]+' '+item.unit],period:displayDate(first[0])+' — '+displayDate(last[0])});
   }else Object.assign(s,{label:'连续打卡',main:String(CHECKIN_SHARE_DEMO.days),unit:'天',lines:['把坚持记录下来'],period:''});
   return s;
  });
  const imageFor=value=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(buildProgressShareSvg(value));
  const poster=computed(()=>imageFor(snapshot.value));
  const publicSnapshot=computed(()=>ctx.ui.sharedProgressSnapshot||null);
  const publicPoster=computed(()=>publicSnapshot.value?imageFor(publicSnapshot.value):'');
  const preview=()=>{if(!available.value)return;ctx.ui.sharedProgressSnapshot=JSON.parse(JSON.stringify(snapshot.value));ctx.go('shared-progress');};
  const saving=ref(false);
  const saveImage=async()=>{
   if(saving.value||!available.value)return;saving.value=true;
   try{
    const image=new Image();image.src=poster.value;await image.decode();
    const canvas=document.createElement('canvas');canvas.width=720;canvas.height=960;canvas.getContext('2d').drawImage(image,0,0);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('empty image');
    const link=document.createElement('a'),url=URL.createObjectURL(blob);link.href=url;link.download='健康记录分享_演示用.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   }catch{ctx.notice('图片暂未保存，请稍后重试');}finally{saving.value=false;}
  };
  watch(()=>draft.kind,()=>{draft.showDetails=false;});
  watch(()=>draft.indicatorId,()=>{draft.showDetails=false;});
  watch(()=>props.route,()=>{if(primary.value==='progress-share'){draft.kind=initial();draft.indicatorId=requestedIndicator();draft.showDetails=false;draft.origin=initial()==='checkin'?'education':'mine';ctx.ui.progressShareDraft=draft;}});
  const detailLabel=computed(()=>({score:'展示分数与评分日期',indicator:'展示所选指标、数值与日期',checkin:'展示打卡天数'}[draft.kind]));
  const visitorInput=ref(''),visitorMessages=ref([{role:'assistant',text:'你好，我是AI健康管家。可以陪你了解健康记录、日常提醒和生活方式支持。'}]);
  const sendVisitor=text=>{
   const value=typeof text==='string'?text.trim():visitorInput.value.trim();if(!value)return;
   let reply='可以先挑一项你想关注的日常记录，了解怎样记下来、怎样查看变化。正式服务中，可以请真人健康管理师协助。';
   if(/提醒|打卡/.test(value))reply='可以把已有的日常安排整理成提醒，按自己的节奏记录。坚持情况和身体指标分开查看。';
   if(/医生|诊断|治疗|处方|用药/.test(value))reply='医学判断与用药问题，请到正规医疗机构联系真人医生。这里提供非医疗的记录、提醒与生活方式支持。';
   visitorMessages.value.push({role:'user',text:value},{role:'assistant',text:reply});visitorInput.value='';
  };
  return {kinds,primary,draft,score,indicators,selected,available,poster,publicSnapshot,publicPoster,preview,saving,saveImage,detailLabel,go:ctx.go,visitorInput,visitorMessages,sendVisitor};
 },
 template:`<section class="pp-progress-share">
  <template v-if="primary==='progress-share'">
   <van-tabs data-ui-action="pi-patient-preview-progress-share-001" data-ui-field-id="pf-patient-preview-progress-share-001" data-field-source="draft.kind" data-field-key="draft.kind" v-model:active="draft.kind" class="pp-progress-share-types"><van-tab data-ui-field-id="pf-patient-preview-progress-share-002" data-field-source="kind.title" data-field-key="kind.title" :data-ui-record-id="kind.id" v-for="kind in kinds" :key="kind.id" :title="kind.title" :name="kind.id"/></van-tabs>
   <van-cell-group inset class="pp-progress-share-options"><van-cell v-if="draft.kind==='indicator'" title="选择指标"><template #label><van-radio-group data-ui-action="pi-patient-preview-progress-share-002" data-ui-field-id="pf-patient-preview-progress-share-003" data-field-source="draft.indicatorId" data-field-key="draft.indicatorId" v-model="draft.indicatorId" class="pp-progress-indicator-options"><van-radio :data-ui-record-id="item.id" v-for="item in indicators" :key="item.id" :name="item.id">{{item.label}}</van-radio></van-radio-group></template></van-cell><van-cell data-ui-field-id="pf-patient-preview-progress-share-004" data-field-source="detailLabel" :title="detailLabel" label="默认不含姓名、疾病与完整报告"><template #right-icon><van-switch data-ui-action="pi-patient-preview-progress-share-003" data-ui-field-id="pf-patient-preview-progress-share-005" data-field-source="draft.showDetails" data-field-key="draft.showDetails" v-model="draft.showDetails" :disabled="!available" size="26px" :aria-label="detailLabel"/></template></van-cell></van-cell-group>
   <div v-if="available" class="pp-progress-poster"><img :src="poster" width="720" height="960" alt="自愿分享卡片预览，包含待配置的小程序码位置"/></div><van-empty v-else description="有可用的确认记录后，再来分享"/>
   <div class="pp-progress-share-actions"><van-button data-ui-action="pi-patient-preview-progress-share-004" block type="primary" icon="down" :disabled="!available" :loading="saving" @click="saveImage">保存分享卡</van-button><van-button data-ui-action="pi-patient-preview-progress-share-005" block plain type="primary" :disabled="!available" @click="preview">预览朋友看到的页面</van-button></div>
   <p class="pp-progress-share-note">你可以自己决定是否发给朋友。小程序码尚未配置，图中位置暂不可扫码。</p>
  </template>
  <template v-else-if="primary==='shared-progress'">
   <div v-if="publicSnapshot" class="pp-progress-poster pp-progress-public-poster"><img :src="publicPoster" width="720" height="960" alt="朋友主动选择分享的记录卡片，小程序码待配置暂不可扫码"/></div><van-empty v-else description="这份分享暂不可用"/>
   <section class="pp-progress-invitation"><h1>一起把健康小事记下来</h1><p>了解健康记录、日常提醒与生活方式支持。</p><van-button data-ui-action="pi-patient-preview-progress-share-006" block type="primary" @click="go('shared-experience')">我也想试试</van-button></section>
  </template>
  <template v-else-if="primary==='shared-experience'">
   <div class="pp-progress-guest-title"><van-icon name="chat-o"/><h1>先聊聊你想了解的事</h1></div>
   <div class="pp-progress-guest-quick"><van-button data-ui-action="pi-patient-preview-progress-share-007" plain @click="sendVisitor('怎样开始记录？')">怎样开始记录？</van-button><van-button data-ui-action="pi-patient-preview-progress-share-008" plain @click="sendVisitor('如何获得日常提醒？')">如何获得日常提醒？</van-button></div>
   <div class="pp-progress-guest-messages"><p :data-ui-record-id="index" v-for="(message,index) in visitorMessages" :key="index" :class="'pp-progress-guest-message is-'+message.role">{{message.text}}</p></div>
   <div class="pp-progress-guest-input"><van-field data-ui-action="pi-patient-preview-progress-share-009" data-ui-field-id="pf-patient-preview-progress-share-006" data-field-source="visitorInput" v-model="visitorInput" placeholder="说说你想了解什么" @keydown.enter.prevent="sendVisitor()"/><van-button data-ui-action="pi-patient-preview-progress-share-010" type="primary" :disabled="!visitorInput.trim()" @click="sendVisitor()">发送</van-button></div>
  </template>
 </section>`
};
