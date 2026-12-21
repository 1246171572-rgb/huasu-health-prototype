import {ownDeviceDirectory} from './patient-device-ownership.mjs';
import {DEVICE_BINDING_TYPES} from './device-binding-ui-fields.mjs';
import {PatientMemberPages} from './patient-member-pages.mjs';
import {healthFieldAttributes} from './health-field-contract.mjs';
import {ensurePatientReviewStyles} from './patient-review-ui.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {indicatorsForPatient} from './patient-preview-indicators.mjs';
import {DETECTION_REPORT_FIELDS,formatDetectionReading} from './patient-detection-preview-model.mjs';
import {patientDeviceDisplayRows,patientScalePreviewRows} from './patient-record-history.mjs?v=20261107-display-fill';
import {PatientKitProduct} from './patient-kit-product.mjs?v=20261107-display-fill';

export const WENKANG_ROUTES=['questionnaire','capture','constitution','tongue','devices','my-devices','detection'];
import {WENKANG_DEVICE_SAMPLES,WENKANG_DETECTION_DIRECTIONS} from './patient-wenkang-catalogue.mjs';
export {WENKANG_DEVICE_SAMPLES,WENKANG_DETECTION_DIRECTIONS};
const constitutionTypes=DETECTION_REPORT_FIELDS.find(f=>f.key==='primaryType').options;
const uploadCandidateDefinitions=['ind_16022e0c64b6','ind_898f9e3ecb1a','ind_283e09f8cbc9'].map(id=>PATIENT_FULL_CASE.chapters.find(chapter=>chapter.id==='02')?.groups.flatMap(group=>group.fields).find(field=>field.indicatorId===id)).filter(Boolean);
const reportMimeTypes={
 pdf:'application/pdf',doc:'application/msword',
 docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
 png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',
 heic:'image/heic',heif:'image/heif',
};
const maxReportBytes=16*1024*1024;
const reportFileType=file=>file.type.startsWith('image/')||Object.values(reportMimeTypes).includes(file.type)
 ?file.type:reportMimeTypes[file.name.split('.').at(-1)?.toLowerCase()]||'';
function readReportFile(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(String(reader.result).split(',',2)[1]||'');
  reader.onerror=()=>reject(new Error('无法读取报告原件，请重新选择。'));
  reader.readAsDataURL(file);
 });
}

export const PatientPreviewWenkang={
 name:'PatientPreviewWenkang',components:{PatientMemberPages,PatientKitProduct},props:{route:{type:String,required:true},reports:{type:Array,default:()=>[]},returnToReportChat:Function,autoCollect:Boolean,deviceReturn:Function},
 emits:['metrics-saved'],
 setup(props){
  const {inject,ref,reactive,computed,unref,watch,onUnmounted}=window.Vue;
  const ctx=inject('previewContext'),go=ctx.go;
  ensurePatientReviewStyles();
  const primary=computed(()=>props.route.split('/')[0]);
  const arg=computed(()=>decodeURIComponent(props.route.split('/')[1]||''));
  const patient=computed(()=>unref(ctx.patient)||{});
  const reportKind=ref(0),fileName=ref(''),fileUrl=ref(''),fileType=ref(''),fileError=ref(''),photoName=ref(''),photoUrl=ref(''),photoError=ref(''),examplePhoto=ref(false),constitutionPhotoName=ref(''),constitutionPhotoUrl=ref(''),confirmedReport=ref(null);
  const report=reactive({name:'',date:''}),reportSaving=ref(false);
  let selectedReportFile=null,reportRequest=null,active=true;
  const currentReportKind=computed(()=>props.reports[reportKind.value]?.title||'已有体检与检验报告');
  const isImage=computed(()=>fileType.value.startsWith('image/'));
  const candidateDrafts=reactive(Object.fromEntries(uploadCandidateDefinitions.map(field=>[field.fieldRefId,{value:'',sourceLocation:''}])));
  const candidateFields=computed(()=>patient.value.id===PATIENT_FULL_CASE.patientId?uploadCandidateDefinitions:[]);
  const release=url=>{if(url?.startsWith('blob:'))URL.revokeObjectURL(url);};
  const selectFile=event=>{
   const file=event.target.files?.[0];if(!file||reportSaving.value)return;
   const mimeType=reportFileType(file);
   release(fileUrl.value);
   selectedReportFile=null;reportRequest=null;fileName.value='';fileType.value='';fileUrl.value='';confirmedReport.value=null;
   ctx.setReportDraftStep('');
   for(const draft of Object.values(candidateDrafts)){draft.value='';draft.sourceLocation='';}
   if(!mimeType||file.size>maxReportBytes){
    fileError.value=mimeType?'报告文件超过16MB。':'请选择图片、PDF或Word文件。';
    event.target.value='';
    return;
   }
   selectedReportFile=file;fileName.value=file.name;fileType.value=mimeType;
   fileUrl.value=URL.createObjectURL(file);fileError.value='';
   ctx.setReportDraftStep('file_selected');
  };
  const selectPhoto=event=>{const file=event.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/')&&!/\.(png|jpe?g|webp|gif|heic)$/i.test(file.name)){photoError.value='请选择照片文件。';return;}release(photoUrl.value);photoUrl.value=URL.createObjectURL(file);photoName.value=file.name;photoError.value='';examplePhoto.value=false;};
  const selectConstitutionPhoto=event=>{const file=event.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/')&&!/\.(png|jpe?g|webp|gif|heic)$/i.test(file.name)){window.vant.showToast('请选择照片文件。');return;}release(constitutionPhotoUrl.value);constitutionPhotoUrl.value=URL.createObjectURL(file);constitutionPhotoName.value=file.name;};
  const samplePhoto=()=>{release(photoUrl.value);photoUrl.value='assets/tongue-report/tongue-surface.png';photoName.value='已有舌象资料照片.png';photoError.value='';examplePhoto.value=true;};
  const reviewReport=()=>{if(!fileUrl.value){fileError.value='请先选择报告原件。';return;}if(!report.name.trim()||!report.date){fileError.value='请填写报告名称和原报告日期。';return;}fileError.value='';go('capture/review');};
  const confirmReport=async()=>{
   if(reportSaving.value)return;
   if(!selectedReportFile||!fileUrl.value){go('capture');return;}
   const title=report.name.trim(),reportDate=report.date,category=currentReportKind.value;
   if(!title||!reportDate){fileError.value='请填写报告名称和原报告日期。';return;}
   const reviewKey=JSON.stringify([title,reportDate,category]);
   if(reportRequest?.reviewKey!==reviewKey)reportRequest={reviewKey,id:crypto.randomUUID()};
   const candidateNotes=candidateFields.value.map(field=>({
    fieldRefId:field.fieldRefId,indicatorId:field.indicatorId,formId:field.formId,label:field.label,unit:field.unit,
    value:candidateDrafts[field.fieldRefId].value,sourceLocation:candidateDrafts[field.fieldRefId].sourceLocation,
    status:'原报告待核对',
   })).filter(field=>field.value||field.sourceLocation);
   reportSaving.value=true;fileError.value='';
   try{
    const contentBase64=await readReportFile(selectedReportFile);
    if(!contentBase64)throw new Error('无法读取报告原件，请重新选择。');
    if(!active)return;
    const saved=await ctx.saveReport({request_id:reportRequest.id,confirmed:true,fileName:fileName.value,
     mimeType:fileType.value,contentBase64,title,reportDate,category},candidateNotes);
    if(active){confirmedReport.value=saved;go('capture/result');}
   }catch(error){
    if(active){
     fileError.value=error?.message||'暂时无法保存，请稍后重试。';
     ctx.setReportDraftStep('upload_failed');
    }
   }finally{
    if(active)reportSaving.value=false;
   }
  };
  onUnmounted(()=>{active=false;release(fileUrl.value);release(photoUrl.value);release(constitutionPhotoUrl.value);});
  const shownDevices=computed(()=>ownDeviceDirectory(patient.value,WENKANG_DEVICE_SAMPLES.map(device=>({...device,manufacturer:''}))));
  const selectedDevice=computed(()=>shownDevices.value.find(d=>d.id===arg.value));
  const ownDevices=computed(()=>shownDevices.value.filter(device=>device.associated));
  const ownDevice=computed(()=>selectedDevice.value);
  const bindingPopup=ref(false),replacementPopup=ref(false),bindingConfirm=ref(false),bindingDraft=reactive({type:DEVICE_BINDING_TYPES[0],name:'',number:'',model:''});
  const supportedBindingTypes=DEVICE_BINDING_TYPES;
  watch(()=>props.route,()=>{
   if(primary.value!=='my-devices'||!arg.value.startsWith('bind-'))return;
   const device=shownDevices.value.find(item=>item.id===arg.value.slice(5));
   if(!device)return;
   Object.assign(bindingDraft,{type:device.name,name:device.name,number:'',model:device.model||''});
   bindingPopup.value=true;
  },{immediate:true});
  const replacementAuthorized=computed(()=>Boolean(patient.value.devices?.find(device=>device.id===ownDevice.value?.id||device.number===ownDevice.value?.number)?.replacementAuthorized));
  const reviewBinding=()=>{bindingConfirm.value=true;};
  const confirmBinding=()=>{
   const device=shownDevices.value.find(item=>item.name===bindingDraft.type);
   if(!device)return;
   const devices=(patient.value.devices||[]).filter(row=>row!==device.binding);
   devices.push({...device.binding,id:device.binding?.id||device.id,deviceType:device.id,name:bindingDraft.name.trim(),number:bindingDraft.number.trim(),model:bindingDraft.model.trim(),boundAt:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'})});
   ctx.saveDeviceBindings(devices);bindingPopup.value=false;
   const route='my-devices/'+device.id;
   if(props.route!==route)go(route);
   window.vant.showToast('设备已绑定');
  };
  const rebindDevice=()=>{
   const device=ownDevice.value;
   Object.assign(bindingDraft,{type:device.name,name:device.binding?.name||device.name,number:device.number,model:device.model});bindingPopup.value=true;
  };
  const unbindDevice=async()=>{
   const device=ownDevice.value;
   try{await window.vant.showConfirmDialog({title:'解绑设备',message:'确认解绑'+device.name+'？'});}catch{return;}
   ctx.saveDeviceBindings((patient.value.devices||[]).filter(row=>row!==device.binding));
   if(props.deviceReturn)props.deviceReturn();
   else go('my-devices');
   window.vant.showToast('设备已解绑');
  };

  const direction=computed(()=>WENKANG_DETECTION_DIRECTIONS.find(d=>d.id===arg.value));
  const deviceRecords=computed(()=>selectedDevice.value?.id==='glucose'?indicatorsForPatient(patient.value).filter(f=>['ind_16022e0c64b6','ind_898f9e3ecb1a'].includes(f.id)):[]);
  const scaleHistory=computed(()=>unref(ctx.loggedIn)?patientScalePreviewRows(patient.value.id):[]);
  const hasScaleHistory=computed(()=>scaleHistory.value.length>0);
  const deviceHistory=computed(()=>{
   const deviceId=selectedDevice.value?.id;
   if(deviceId==='scale')return scaleHistory.value;
   return deviceId&&deviceId!=='glucose'?patientDeviceDisplayRows(patient.value.id,deviceId):[];
  });
  const measurementVisible=ref(false);
  const openHospital=()=>go('hospital');
  const buyDevice=async device=>{
   if(device.id==='band'){ctx.ui.shopProduct='excel-product-18';go('shop-product/excel-product-18');return;}
   await window.vant.showDialog({title:'对应商品尚未配置',message:device.name+'尚未关联准确的购买商品。可在智能硬件栏目查看已有商品。',confirmButtonText:'查看智能硬件'});
   ctx.ui.shopCategory='hardware';go('services');
  };
  watch(()=>props.route,()=>{measurementVisible.value=false;});
  return {bindingPopup,replacementPopup,bindingConfirm,bindingDraft,supportedBindingTypes,replacementAuthorized,reviewBinding,confirmBinding,rebindDevice,unbindDevice,fieldAttributes:healthFieldAttributes,go,primary,arg,patient,reportKind,report,currentReportKind,fileName,fileUrl,fileType,fileError,isImage,selectFile,reviewReport,confirmReport,confirmedReport,reportSaving,candidateFields,candidateDrafts,
   photoName,photoUrl,photoError,examplePhoto,selectPhoto,samplePhoto,constitutionPhotoName,constitutionPhotoUrl,selectConstitutionPhoto,constitutionTypes,shownDevices,selectedDevice,ownDevices,ownDevice,deviceRecords,deviceHistory,hasScaleHistory,formatDetectionReading,direction,measurementVisible,openHospital,buyDevice,
   inputType:field=>field.type==='number'?'number':/时刻/.test(field.label)?'time':'text',
  };
 },
 template:`
 <div class="pp-wenkang" :data-wenkang-page="primary" :data-wenkang-detail="arg">
  <patient-member-pages v-if="primary==='questionnaire'" path="archive/history" :navigate="go" :return-to-parent="()=>go('home')"/>
  <template v-else-if="primary==='capture'">
   <template v-if="!arg">
    <section class="wk-intro"><span class="wk-symbol"><van-icon name="description-o"/></span><h1>添加已有报告</h1><p>把报告原件和日期一起留好。</p></section>
    <section class="pp-card wk-form"><div class="wk-record"><h2>报告类别</h2><van-radio-group data-ui-action="pi-patient-preview-wenkang-001" data-ui-field-id="pf-patient-preview-wenkang-001" data-field-source="reportKind" v-model="reportKind"><van-radio :data-ui-record-id="item.id" v-for="(item,index) in reports" :key="item.id" :name="index">{{item.title}}</van-radio></van-radio-group></div><van-field data-ui-action="pi-patient-preview-wenkang-002" data-ui-field-id="pf-patient-preview-wenkang-002" data-field-source="report.name" data-field-key="report.name" v-model="report.name" label="报告名称" label-align="top"/><van-field data-ui-action="pi-patient-preview-wenkang-003" data-ui-field-id="pf-patient-preview-wenkang-003" data-field-source="report.date" data-field-key="report.date" v-model="report.date" label="报告日期" type="date" label-align="top"/></section>
    <label class="pp-card wk-file"><van-icon name="photograph"/><strong>{{fileName||'点这里选择报告'}}</strong><span>图片、PDF或Word</span><input data-ui-action="pi-patient-preview-wenkang-004" type="file" accept="image/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.doc,.docx" @change="selectFile"/></label>
    <section v-if="fileUrl" class="pp-card wk-local-original"><h2>原件预览</h2><img v-if="isImage" :src="fileUrl" :alt="fileName" class="wk-local-image"/><p v-else>{{fileName}}</p><a class="wk-original-link" :href="fileUrl" target="_blank" rel="noopener">打开原件预览 <van-icon name="arrow"/></a><p v-if="!isImage" class="pp-muted">请使用本机支持的应用查看文件。</p></section>
    <p v-if="fileError" class="wk-upload-error" role="alert">{{fileError}}</p><div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-005" block type="primary" @click="reviewReport">核对报告资料</van-button><van-button data-ui-action="pi-patient-preview-wenkang-006" block plain @click="go('reports')">查看已有报告</van-button></div>
   </template>
   <template v-else-if="arg==='review'&&fileUrl">
    <section class="wk-intro"><span class="wk-symbol"><van-icon name="description-o"/></span><h1>核对本次报告</h1></section>
    <section class="pp-card wk-preview"><van-cell data-ui-field-id="pf-patient-preview-wenkang-004" data-field-source="patient.name" data-field-key="patient.name" title="本人" :value="patient.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-005" data-field-source="report.name" data-field-key="report.name" title="报告名称" :value="report.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-006" data-field-source="currentReportKind" title="报告类别" :value="currentReportKind"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-007" data-field-source="report.date" data-field-key="report.date" title="报告日期" :value="report.date"/><van-cell title="资料来源" value="本人提供"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-008" data-field-source="fileName" title="原件" :value="fileName"/><img v-if="isImage" :src="fileUrl" :alt="fileName" class="wk-local-image"/><a class="wk-original-link" :href="fileUrl" target="_blank" rel="noopener">打开原件预览 <van-icon name="arrow"/></a></section>
    <section class="pp-card"><h2>指标核对</h2><p class="pp-muted">请对照本次原报告核对。</p><article :data-ui-record-id="field.fieldRefId" v-for="field in candidateFields" :key="field.fieldRefId" class="wk-candidate" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"><div class="wk-heading"><h3>{{field.label}}</h3><van-tag plain type="warning">原报告待核对</van-tag></div><van-field data-ui-action="pi-patient-preview-wenkang-007" data-ui-field-id="pf-patient-preview-wenkang-010" data-field-source="candidateDrafts[field.fieldRefId].value" v-model="candidateDrafts[field.fieldRefId].value" label="原报告值" placeholder="未核对可留空" v-bind="fieldAttributes(field,'candidate','candidateDrafts[fieldRefId].value')" data-control-type="raw-report-text"><template #extra>{{field.unit}}</template></van-field><van-field data-ui-action="pi-patient-preview-wenkang-008" data-ui-field-id="pf-patient-preview-wenkang-011" data-field-source="candidateDrafts[field.fieldRefId].sourceLocation" v-model="candidateDrafts[field.fieldRefId].sourceLocation" label="原文位置" placeholder="页码或报告区块" v-bind="fieldAttributes(field,'source-location','candidateDrafts[fieldRefId].sourceLocation')" :data-field-key="'reportCandidate.'+field.fieldRefId+'.sourceLocation'" data-field-type="text" data-field-label="原文位置"/></article><van-empty v-if="!candidateFields.length" description="暂无本人适用的指标"/></section>
    <div class="wk-next"><van-icon name="friends-o"/><div><strong>原件和候选值分别保留</strong><p>请核对原件、数值、单位和日期。</p></div></div><p v-if="fileError" class="wk-upload-error" role="alert">{{fileError}}</p><div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-009" block type="primary" :loading="reportSaving" @click="confirmReport">确认本次资料</van-button><van-button data-ui-action="pi-patient-preview-wenkang-010" block plain :disabled="reportSaving" @click="go('capture')">返回修改或重选原件</van-button><van-button data-ui-action="pi-patient-preview-wenkang-011" block plain :disabled="reportSaving" @click="go('reports')">查看已有报告</van-button></div>
   </template>
   <template v-else-if="arg==='result'&&confirmedReport"><section class="pp-card wk-intro"><span class="wk-symbol"><van-icon name="passed"/></span><h1>本次资料已核对</h1><van-tag plain type="warning">待健管师核对</van-tag><p>请保留报告原件。</p></section><section class="pp-card"><van-cell data-ui-field-id="pf-patient-preview-wenkang-012" data-field-source="patient.name" data-field-key="patient.name" title="本人" :value="patient.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-013" data-field-source="confirmedReport.title" data-field-key="confirmedReport.title" title="报告名称" :value="confirmedReport.title"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-014" data-field-source="confirmedReport.date" data-field-key="confirmedReport.date" title="报告日期" :value="confirmedReport.date"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-015" data-field-source="confirmedReport.fileName" data-field-key="confirmedReport.fileName" title="原件" :value="confirmedReport.fileName"/><van-cell title="指标采用状态" value="原报告待核对"/></section><div class="wk-actions"><van-button v-if="returnToReportChat" data-ui-action="return-report-chat" block type="primary" @click="returnToReportChat">返回对话</van-button><van-button data-ui-action="pi-patient-preview-wenkang-012" block :type="returnToReportChat?'default':'primary'" @click="go('report/'+confirmedReport.id)">查看本次报告</van-button><van-button data-ui-action="pi-patient-preview-wenkang-013" block plain @click="go('reports')">返回报告列表</van-button><van-button data-ui-action="pi-patient-preview-wenkang-014" block plain @click="go('capture')">返回本次资料</van-button></div></template>
   <van-empty v-else description="暂无本次选中的报告"><van-button data-ui-action="pi-patient-preview-wenkang-015" type="primary" @click="go('capture')">返回选择报告</van-button></van-empty>
  </template>

  <template v-else-if="primary==='constitution'">
   <section class="wk-intro"><span class="wk-symbol"><van-icon name="flower-o"/></span><h1>我的体质资料</h1><p>已有结果留好，生活感受记录下来。</p></section>
   <label class="pp-card wk-file"><van-icon name="photograph"/><strong>{{constitutionPhotoName||'选择已有体质资料照片'}}</strong><span>原报告照片或已有资料图片</span><input data-ui-action="pi-patient-preview-wenkang-016" type="file" accept="image/*" @change="selectConstitutionPhoto"/></label><section v-if="constitutionPhotoUrl" class="pp-card"><h2>所选照片预览</h2><img :src="constitutionPhotoUrl" :alt="constitutionPhotoName" class="wk-local-image"/></section><section class="pp-card"><h2>九类体质资料</h2><div class="wk-constitutions"><span :data-ui-record-id="name" v-for="name in constitutionTypes" :key="name"><van-icon name="flower-o"/>{{name}}</span></div><p class="pp-muted">类别沿用已有报告，本页不作体质判定。</p></section>
   <section class="pp-card wk-menu"><button data-ui-action="pi-patient-preview-wenkang-017" @click="go('report/constitution')"><span class="wk-menu-icon"><van-icon name="records-o"/></span><span><strong>查看已有体质资料</strong><small>保留原报告及来源</small></span><van-icon name="arrow"/></button><button data-ui-action="pi-patient-preview-wenkang-018" @click="go('questionnaire/feelings')"><span class="wk-menu-icon"><van-icon name="smile-o"/></span><span><strong>记录生活感受</strong><small>近况与家人朋友支持</small></span><van-icon name="arrow"/></button><button data-ui-action="pi-patient-preview-wenkang-019" @click="go('capture')"><span class="wk-menu-icon"><van-icon name="plus"/></span><span><strong>添加第三方资料</strong><small>照片、图片或PDF</small></span><van-icon name="arrow"/></button></section><van-button data-ui-action="pi-patient-preview-wenkang-020" block plain type="primary" @click="go('help')">请健管师一起看资料</van-button>
  </template>

  <template v-else-if="primary==='tongue'">
   <section class="wk-intro"><span class="wk-symbol"><van-icon name="photograph"/></span><h1>{{arg==='review'?'核对舌象资料':'留好舌象资料'}}</h1><p>照片与第三方报告分开保留。</p></section>
   <section v-if="photoUrl" class="pp-card wk-photo"><img :src="photoUrl" :alt="examplePhoto?'已有舌象资料照片示例':photoName" class="wk-local-image"/></section><p v-if="photoError" class="wk-upload-error" role="alert">{{photoError}}</p>
   <template v-if="arg!=='review'"><label class="pp-card wk-file"><van-icon name="photograph"/><strong>{{photoName||'选择一张舌象照片'}}</strong><span>自然光、画面清晰、不加滤镜</span><input data-ui-action="pi-patient-preview-wenkang-021" type="file" accept="image/*" capture="environment" @change="selectPhoto"/></label><button data-ui-action="pi-patient-preview-wenkang-022" class="wk-text-button" @click="samplePhoto">查看已有照片示例</button><div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-023" block type="primary" @click="go('tongue/review')">核对照片资料</van-button><van-button data-ui-action="pi-patient-preview-wenkang-024" block plain @click="go('capture')">添加第三方舌象报告</van-button><van-button data-ui-action="pi-patient-preview-wenkang-025" block plain @click="go('report/tongue')">查看已有舌象报告</van-button></div></template>
   <template v-else><section class="pp-card"><van-cell data-ui-field-id="pf-patient-preview-wenkang-016" data-field-source="patient.name" data-field-key="patient.name" title="本人" :value="patient.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-017" data-field-source="photoName||&#x27;尚未选择照片&#x27;" title="文件" :value="photoName||'尚未选择照片'"/><van-cell title="资料来源" value="本人提供的照片资料"/></section><div class="wk-next"><van-icon name="friends-o"/><div><strong>资料需健管师核对</strong><p>本页不会识别照片或生成诊断。</p></div></div><div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-026" block type="primary" @click="go('help')">联系健康管理师</van-button><van-button data-ui-action="pi-patient-preview-wenkang-027" block plain @click="go('tongue')">返回修改</van-button><van-button data-ui-action="pi-patient-preview-wenkang-028" block plain @click="go('report/tongue')">查看已有报告</van-button></div></template>
  </template>

  <template v-else-if="primary==='my-devices'">
   <van-popup v-model:show="bindingPopup" position="bottom" round closeable style="padding:24px 16px"><h2>绑定设备</h2><van-form @submit="reviewBinding"><van-field label="设备类型" required><template #input><van-radio-group v-model="bindingDraft.type"><van-radio v-for="item in supportedBindingTypes" :key="item" :name="item">{{item}}</van-radio></van-radio-group></template></van-field><van-field v-model="bindingDraft.name" label="设备名称" required :rules="[{required:true,message:'请填写设备名称'}]"/><van-field v-model="bindingDraft.number" label="设备编号" required :rules="[{required:true,message:'请填写设备编号'}]"/><van-field v-model="bindingDraft.model" label="设备型号"/><van-button block type="primary" native-type="submit">核对绑定信息</van-button></van-form></van-popup>
   <van-dialog v-model:show="bindingConfirm" title="确认绑定信息" confirm-button-text="确认绑定" show-cancel-button @confirm="confirmBinding"><van-cell title="设备类型" :value="bindingDraft.type"/><van-cell title="设备名称" :value="bindingDraft.name"/><van-cell title="设备编号" :value="bindingDraft.number"/><van-cell title="设备型号" :value="bindingDraft.model"/></van-dialog>
   <van-dialog v-model:show="replacementPopup" title="更换设备" :confirm-button-text="replacementAuthorized?'填写新设备':'联系健康管家'" @confirm="replacementAuthorized?bindingPopup=true:go('help')"><van-cell title="当前设备" :value="ownDevice?.name"/><van-cell title="更换授权" :value="replacementAuthorized?'已授权':'未授权'"/><p v-if="!replacementAuthorized">更换设备须由健康管家在后台授权。</p></van-dialog>

   <template v-if="!arg||arg.startsWith('bind-')">
    <section class="wk-intro"><span class="wk-symbol"><van-icon name="desktop-o"/></span><h1>我已绑定的设备</h1><p>查看本人设备的绑定信息。</p></section>
    <van-button block type="primary" @click="bindingPopup=true">新增绑定设备</van-button><template v-if="ownDevices.length"><section v-for="device in ownDevices" :key="device.id" class="pp-card wk-menu"><button data-ui-action="pi-patient-preview-wenkang-029" :data-ui-record-id="device.id" @click="go('my-devices/'+device.id)"><span class="wk-menu-icon"><van-icon :name="device.icon"/></span><span><strong>{{device.name}}</strong><small>{{device.number}} · {{device.model}} · 已绑定</small></span><van-icon name="arrow"/></button></section></template>
    <van-empty v-else description="暂无已绑定设备"/>
    
   </template>
   <template v-else-if="ownDevice">
    <patient-member-pages :path="'metrics/device/'+ownDevice.id" :show-device-binding="false" :auto-collect="autoCollect" @metrics-saved="$emit('metrics-saved',$event)"/>
    <van-cell-group inset><van-cell data-ui-field-id="pf-patient-preview-wenkang-018" data-field-source="ownDevice.name" data-field-key="ownDevice.name" title="设备名称" :value="ownDevice.name"/><van-cell v-if="ownDevice.associated" data-ui-field-id="pf-patient-preview-wenkang-019" data-field-source="ownDevice.number" data-field-key="ownDevice.number" title="设备编号" :value="ownDevice.number"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-020" data-field-source="ownDevice.model" data-field-key="ownDevice.model" title="设备型号" :value="ownDevice.model"/><template v-if="ownDevice.associated"><van-cell data-ui-field-id="pf-patient-preview-wenkang-021" data-field-source="ownDevice.manufacturer" data-field-key="ownDevice.manufacturer" title="厂商" :value="ownDevice.manufacturer"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-022" data-field-source="patient.name" data-field-key="patient.name" title="绑定账号" :value="patient.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-023" data-field-source="ownDevice.boundAt" data-field-key="ownDevice.boundAt" title="绑定时间" :value="ownDevice.boundAt"/><van-cell title="数据同步状态" value="暂未接入"/></template></van-cell-group>
    <div class="wk-actions"><van-button block plain type="primary" @click="rebindDevice">{{ownDevice.associated?'重新绑定':'绑定设备'}}</van-button><van-button v-if="ownDevice.associated" block plain @click="unbindDevice">解绑设备</van-button></div>
    <van-button v-if="!deviceReturn" data-ui-action="pi-patient-preview-wenkang-030" block plain type="primary" @click="go('my-devices')">返回我的设备</van-button>
   </template>
   <van-empty v-else description="该设备不在我的绑定列表中"><van-button data-ui-action="pi-patient-preview-wenkang-031" type="primary" @click="go('my-devices')">返回我的设备</van-button></van-empty>
  </template>
  <template v-else-if="primary==='devices'&&!arg&&!selectedDevice">
   <section class="wk-intro"><span class="wk-symbol"><van-icon name="desktop-o"/></span><h1>智能检测</h1><p>选择本人已有设备，或了解设备购买。</p></section>
   <section class="pp-card wk-menu"><button data-ui-action="pi-patient-preview-wenkang-032" :data-ui-record-id="device.id" v-for="device in shownDevices" :key="device.id" @click="device.associated?go('my-devices/'+device.id):device.id==='scale'&&hasScaleHistory?go('devices/'+device.id):buyDevice(device)"><span class="wk-menu-icon"><van-icon :name="device.icon"/></span><span><strong>{{device.name}} <van-tag plain :type="device.associated?'primary':'default'">{{device.associated?'已拥有':'未拥有'}}</van-tag></strong><small v-if="device.associated">{{device.number}} · {{device.model}}</small><small>{{device.associated?'进入设备使用':device.id==='scale'&&hasScaleHistory?'查看采集明细':'了解购买'}}</small></span><van-icon name="arrow"/></button></section>
   <section class="pp-card wk-menu"><button data-ui-action="pi-patient-preview-wenkang-033" @click="go('report/robot')"><span class="wk-menu-icon"><van-icon name="shop-o"/></span><span><strong>线下检测机器人</strong><small>每次扫码，查看对应检测报告</small></span><van-icon name="arrow"/></button><button data-ui-action="pi-patient-preview-wenkang-034" @click="go('report/device')"><span class="wk-menu-icon"><van-icon name="records-o"/></span><span><strong>已有设备资料</strong><small>原记录与来源</small></span><van-icon name="arrow"/></button></section>
  </template>
  <template v-else-if="primary==='devices'&&arg&&!selectedDevice"><van-empty description="未找到该设备"><van-button data-ui-action="pi-patient-preview-wenkang-035" type="primary" @click="go('devices')">返回智能检测</van-button></van-empty></template>
  <template v-else-if="primary==='devices'&&selectedDevice">
   <section class="pp-card wk-device-head"><span class="wk-symbol"><van-icon :name="selectedDevice.icon"/></span><h1>{{selectedDevice.name}}</h1><van-tag plain :type="selectedDevice.associated?'primary':'default'">{{selectedDevice.associated?'已拥有 · 准备检测':'未拥有'}}</van-tag><p v-if="selectedDevice.associated" class="pp-muted">设备编号 {{selectedDevice.number}} · {{selectedDevice.model}}</p></section>
   <section class="pp-card"><h2>已有健康记录</h2><p class="pp-muted wk-caption">沿用原资料，不作为本次实时采集结果。</p><div v-if="deviceRecords.length" class="wk-device-records"><button data-ui-action="pi-patient-preview-wenkang-036" :data-ui-record-id="item.id" v-for="item in deviceRecords" :key="item.id" :data-indicator-id="item.id" :data-archive-field="item.fieldRefId" :data-archive-form="item.formId" @click="go('trends/'+encodeURIComponent(item.id))"><span><strong>{{item.label}}</strong><small>{{item.date}}</small></span><b>{{item.value}} <small>{{item.unit}}</small></b></button></div><template v-else-if="deviceHistory.length"><div :data-ui-record-id="row.id" v-for="row in deviceHistory" :key="row.id"><van-cell data-ui-field-id="pf-patient-preview-wenkang-024" data-field-source="row.date" data-field-key="row.date" title="采集时间" :value="row.date"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-025" data-field-source="row.source" data-field-key="row.source" title="来源" :label="row.source"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-026" data-field-source="formatDetectionReading(value)" :data-ui-record-id="index" v-for="(value,index) in row.values" :key="index" :title="value.key" :value="formatDetectionReading(value)"/><van-button data-ui-action="pi-patient-preview-wenkang-037" block plain type="primary" @click="go('report/device/'+encodeURIComponent(row.id))">查看采集明细</van-button></div></template><van-empty v-else description="暂无已有记录"/></section>
   <div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-038" v-if="selectedDevice.associated" block type="primary" @click="measurementVisible=true">开始检测</van-button><van-button data-ui-action="pi-patient-preview-wenkang-039" v-else block type="primary" @click="buyDevice(selectedDevice)">了解购买</van-button><van-button data-ui-action="pi-patient-preview-wenkang-040" block plain @click="go('devices')">返回设备列表</van-button></div>
   <van-popup data-ui-dialog-id="pd-patient-preview-wenkang-001" v-model:show="measurementVisible" position="bottom" round closeable class="wk-popup"><h2>开始设备检测</h2><van-cell data-ui-field-id="pf-patient-preview-wenkang-027" data-field-source="selectedDevice.name" data-field-key="selectedDevice.name" title="检测设备" :value="selectedDevice.name"/><van-cell data-ui-field-id="pf-patient-preview-wenkang-028" data-field-source="selectedDevice.number" data-field-key="selectedDevice.number" title="设备编号样例" :value="selectedDevice.number"/><div class="wk-binding-steps"><span>① 按设备说明做好准备</span><span>② 在设备端开始测量</span><span>③ 测量完成后查看设备记录</span></div><p class="pp-muted">当前为操作界面演示，尚未连接设备，未开始真实检测。</p><van-button data-ui-action="pi-patient-preview-wenkang-041" block type="primary" @click="go('report/device')">查看已有设备记录</van-button><van-button data-ui-action="pi-patient-preview-wenkang-042" block plain @click="measurementVisible=false">返回设备页面</van-button></van-popup>
  </template>

  <template v-else-if="primary==='detection'&&direction">
   <section class="wk-intro"><span class="wk-eyebrow">凯瑞斯检测</span><span class="wk-symbol"><van-icon :name="direction.icon"/></span><h1>{{direction.name}}</h1><p>了解外部机构提供的检测服务。</p></section>
   <section class="pp-card"><h2>项目与服务说明</h2><p>具体项目、价格与适用要求，以承接机构的说明为准。</p><van-tag plain type="warning">外部医疗检测</van-tag></section>
   <patient-kit-product :project-id="arg"/><section class="pp-card wk-binding-steps"><h2>检测资料怎么回来</h2><span>① 在承接机构了解并购买服务</span><span>② 按其说明采样或到店检测</span><span>③ 取得原报告后添加到健康资料</span></section>
   <div class="wk-actions"><van-button data-ui-action="pi-patient-preview-wenkang-043" block type="primary" @click="openHospital">查看院方服务入口</van-button><van-button data-ui-action="pi-patient-preview-wenkang-044" block plain @click="go('help')">联系健管师了解</van-button><van-button data-ui-action="pi-patient-preview-wenkang-045" block plain @click="go('capture')">我已有报告，添加资料</van-button></div>
  </template>
  <van-empty v-else-if="primary==='detection'" description="未找到该检测项目"><van-button data-ui-action="pi-patient-preview-wenkang-046" type="primary" @click="go('home')">返回问康</van-button></van-empty>
 </div>`,
};
