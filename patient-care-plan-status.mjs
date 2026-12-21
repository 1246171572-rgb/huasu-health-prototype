export const CARE_PLAN_PRESENTATIONS=Object.freeze({
 recommended:{label:'推荐方案',icon:'description-o'},
 doctor_pending:{label:'待审核',icon:'clock-o'},
 reviewing:{label:'审核中',icon:'clock-o',message:'您的方案正在有专家审核中'},
 approved:{label:'已审核',icon:'passed'},
 started:{label:'已启用',icon:'play-circle-o'},
 rejected:{label:'审核未通过',icon:'close'},
 adjusting:{label:'方案调整期',icon:'clock-o'},
 ended:{label:'已结束',icon:'passed'},
});

export function patientDemoPlanPresentation({latest,active,recommendations},now=new Date()){
 const approved=['approved','enabled','adjusting'].includes(active?.status)||!active&&recommendations[0]?.status==='ended';
 const record=approved?active:latest||active||recommendations[0];
 if(!record)return null;
 const status=active?.status||record.status;
 const start=active?.status==='enabled'&&active.enabledAt?new Date(active.enabledAt):null;
 const localDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'});
 const started=!!start&&Number.isFinite(start.getTime());
 const startDate=started?localDate.format(start):'';
 const currentDay=started?Math.max(0,Math.floor((Date.parse(localDate.format(now))-Date.parse(startDate))/86400000)+1):0;
 return {...record,executionItems:approved?record.approvedExecutionItems||record.executionItems:record.executionItems,title:approved?record.approvedTitle||record.title:record.title,
  status:started?'started':status==='enabled'?'approved':status,startDate,currentDay};
}

export const PatientCarePlanStatus={
 name:'PatientCarePlanStatus',props:{status:{type:String,default:'recommended'}},
 setup(props){return {presentation:window.Vue.computed(()=>CARE_PLAN_PRESENTATIONS[props.status]||CARE_PLAN_PRESENTATIONS.recommended)};},
 template:`<div class="care-plan-status" :data-plan-status="status">
  <span class="care-plan-kind" :class="'care-plan-kind--'+status"><van-icon :name="presentation.icon"/>{{presentation.label}}</span>
  <p v-if="presentation.message" class="care-plan-status-message" :class="{'care-plan-status-message--reviewing':status==='reviewing'}">{{presentation.message}}</p>
 </div>`,
};
