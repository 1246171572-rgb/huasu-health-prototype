import {ArchiveScreen} from './design-preview/patient-mine-member/archive.mjs';
import {AssessmentScreen} from './design-preview/patient-mine-member/assessment.mjs';
import {ConstitutionScreen} from './design-preview/patient-mine-member/constitution.mjs';
import {ConstitutionArchiveScreen} from './design-preview/patient-mine-member/constitution-archive.mjs?v=20261126-mine';
import {ReportsScreen,reportCategoryName} from './design-preview/patient-mine-member/reports.mjs';
import {WENKANG_DEVICE_SAMPLES} from './patient-wenkang-catalogue.mjs';
import {PatientPaperReport} from './patient-paper-report.mjs?v=20261201-paper-report';

const titles = {
 archive:'个人建档','archive/profile':'个人资料','archive/history':'健康病史',
 reports:'上传报告','reports/edit':'编辑报告','reports/preview':'报告预览',
 metrics:'指标检测','metrics/manual':'手动填写','metrics/device':'设备采集',
 constitution:'体质问卷','constitution/capture':'拍舌照','constitution/history':'体质问卷','constitution/record':'体质问卷',
 assessment:'健康评估','assessment/preview':'评估报告','assessment/compare':'对比报告',
 medication:'用药提醒',conditioning:'调理方案',
};

export function memberPageTitle(path) {
 const [section,view,id]=path.split('/');
 if(section==='reports'&&view==='edit'&&id==='new')return '上传医学报告';
 if(section==='reports'&&view==='medical')return reportCategoryName(id)||titles.reports;
 if(section==='metrics'&&view==='device'&&id)return WENKANG_DEVICE_SAMPLES.find(device=>device.id===id)?.name||titles['metrics/device'];
 return titles[path]||titles[[section,view].join('/')]||titles[section];
}

export const toMemberRoute=path=>path.startsWith('report/')?path:'member/'+path;
const screens={archive:ArchiveScreen,metrics:ArchiveScreen,reports:ReportsScreen,constitution:ConstitutionArchiveScreen,
 assessment:AssessmentScreen,medication:AssessmentScreen,conditioning:AssessmentScreen};

export const PatientMemberPages={
 components:{PatientPaperReport},
 props:{path:{type:String,required:true},navigate:Function,returnToParent:Function,readOnly:Boolean,showDeviceBinding:{type:Boolean,default:true},autoCollect:Boolean},
 emits:['metrics-saved'],
 setup(props){
  const {inject,provide,computed,unref}=window.Vue;
  const data=inject('patientMemberData');
  const capturing = computed(() => props.path === 'constitution/capture');
  const back = result => props.returnToParent?.(result);
  const go = target => {
   if (capturing.value && target.startsWith('constitution/record/') && props.returnToParent) return back();
   props.navigate?.(target.startsWith('my-devices/')?target:toMemberRoute(target));
  };
  provide('patientMemberData',{...data,go,back});
  const screen=computed(()=>capturing.value ? ConstitutionScreen : screens[props.path.split('/')[0]]);
  const screenPath=computed(()=>capturing.value ? 'constitution' : props.path);
  const screenKey=computed(()=>[unref(data?.patient)?.id,props.path].join('/'));
  return {screen,screenPath,screenKey};
 },
 template:`<div class="patient-member-pages">
  <patient-paper-report v-if="path==='assessment'||path.startsWith('assessment/')" :report-id="path.split('/')[2]" :start-compare="path==='assessment/compare'"/>
  <component v-else :is="screen" :key="screenKey" :path="screenPath" :read-only="readOnly" :show-device-binding="showDeviceBinding" :auto-collect="autoCollect" @metrics-saved="$emit('metrics-saved',$event)">
   <template v-if="$slots['assessment-footer']" #assessment-footer><slot name="assessment-footer"/></template>
  </component>
 </div>`,
};
