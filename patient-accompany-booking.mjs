import {ACCOMPANY_HOSPITALS,ACCOMPANY_STAGES,accompanyPersonnelForHospital,patientAccompanyAppointments,patientAccompanyRights,submitAccompanyAppointment} from './patient-accompany-data.mjs?v=20261201-accompany-progress';

export const PatientAccompanyProgress={
 name:'PatientAccompanyProgress',props:{status:String},
 setup(props){return {stages:ACCOMPANY_STAGES,index:window.Vue.computed(()=>ACCOMPANY_STAGES.indexOf(props.status))};},
 template:`<div v-if="status!=='已取消'" class="ab-progress" aria-label="预约进展"><div v-for="(stage,i) in stages" :key="stage" :class="{reached:i<=index,current:i===index}"><span class="ab-progress-dot"><van-icon v-if="i<index" name="success"/><template v-else>{{i+1}}</template></span><span>{{stage}}</span></div></div><div v-else class="ab-cancelled"><van-icon name="close"/> 已取消</div>`
};
export const PatientAccompanyRecords={
 name:'PatientAccompanyRecords',components:{PatientAccompanyProgress},
 setup(){const {inject,unref}=window.Vue,ctx=inject('previewContext'),rows=patientAccompanyAppointments(unref(ctx.patient).id);return {ongoing:rows.filter(row=>!['已完成','已取消'].includes(row.status)),history:rows.filter(row=>['已完成','已取消'].includes(row.status)),go:ctx.go};},
 template:`<section class="ab-records" aria-label="陪诊预约记录"><h2 v-if="ongoing.length">预约进展</h2><button v-for="row in ongoing" :key="row.id" class="ab-card ab-record" @click="go('appointment-detail/'+row.id)"><div class="ab-record-heading"><strong>{{row.place}}</strong><van-tag plain type="primary">{{row.status}}</van-tag></div><p>{{row.date}} {{row.time}}</p><p>陪诊人员：{{row.owner}}</p><patient-accompany-progress :status="row.status"/></button><h2>历史预约</h2><button v-for="row in history" :key="row.id" class="ab-card ab-record" @click="go('appointment-detail/'+row.id)"><div class="ab-record-heading"><strong>{{row.place}}</strong><van-tag plain :class="row.status==='已完成'?'ab-status-done':'ab-status-cancelled'" :type="row.status==='已完成'?'success':'default'">{{row.status}}</van-tag></div><p>{{row.date}} {{row.time}}</p><p>陪诊人员：{{row.owner}}</p></button><van-empty v-if="!history.length" description="暂无历史陪诊预约"/></section>`
};

export const PatientAccompanyBooking={
 name:'PatientAccompanyBooking',components:{PatientAccompanyRecords},props:{route:String},
 setup(props){
  const {inject,reactive,computed,ref,unref}=window.Vue;
  const ctx=inject('previewContext'),patient=computed(()=>unref(ctx.patient));
  const owner=patient.value.id;
  if(ctx.ui.accompanyBooking?.patientId!==owner){
   const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
   ctx.ui.accompanyBooking=reactive({
    patientId:owner,place:ACCOMPANY_HOSPITALS[0],date:tomorrow.toLocaleDateString('sv-SE'),
    time:'上午',personId:'',name:patient.value.name,phone:patient.value.phone,
    needs:['院内引导'],note:'',useEntitlement:!!patientAccompanyRights(owner),
   });
  }
  const form=ctx.ui.accompanyBooking,confirmed=ref(false);
  const stages=['医院时间','陪诊需求','陪诊人员','确认提交'];
  const step=computed(()=>props.route==='booking-review'?4:({'needs':2,'people':3})[props.route.split('/')[1]]||1);
  const personnel=computed(()=>accompanyPersonnelForHospital(form.place));
  const groups=computed(()=>[
   {label:'本院挂靠',people:personnel.value.affiliated},
   {label:'自由陪诊人员',people:personnel.value.independent},
  ].filter(group=>group.people.length));
  const selected=computed(()=>groups.value.flatMap(group=>group.people).find(person=>person.id===form.personId));
  const selectHospital=place=>{
   form.place=place;
   if(!selected.value)form.personId='';
  };
  const rights=computed(()=>patientAccompanyRights(owner));
  const needs=['院内引导','排队候诊','缴费取药','检查陪同'];
  const toggleNeed=need=>{const index=form.needs.indexOf(need);if(index<0)form.needs.push(need);else form.needs.splice(index,1);};
  const goStep=index=>ctx.go(['','booking','booking/needs','booking/people','booking-review'][index]);
  const canContinue=computed(()=>{
   if(step.value===1)return !!(form.place&&form.date&&form.time);
   if(step.value===3)return !!selected.value;
   if(step.value===2)return !!(form.name?.trim()&&form.phone?.trim());
   return confirmed.value&&!!selected.value;
  });
  const next=()=>{
   if(!canContinue.value)return;
   if(step.value<4){goStep(step.value+1);return;}
   const row=submitAccompanyAppointment(owner,{
    place:form.place,date:form.date,time:form.time,staffId:selected.value.id,owner:selected.value.name,
    provider:selected.value.provider,name:form.name,phone:form.phone,
    needs:[...form.needs],note:form.note,useEntitlement:form.useEntitlement,
   });
   confirmed.value=false;
   ctx.go('appointment-detail/'+row.id);
   ctx.notice('预约已提交，等待确认');
  };
  const previous=()=>step.value===1?ctx.go('accompany'):goStep(step.value-1);
  return {form,step,stages,groups,selected,selectHospital,rights,needs,toggleNeed,goStep,canContinue,next,previous,confirmed,hospitals:ACCOMPANY_HOSPITALS};
 },
 template:`<section class="ab-booking">
  <nav class="ab-steps" aria-label="陪诊预约步骤"><span v-for="(title,index) in stages" :key="title" :class="{active:step===index+1,done:step>index+1}">{{index+1}} {{title}}</span></nav>
  <template v-if="step===1">
   <section class="ab-card"><h2>选择医院</h2><van-radio-group :model-value="form.place" @update:model-value="selectHospital"><van-cell v-for="hospital in hospitals" :key="hospital" :title="hospital" clickable @click="selectHospital(hospital)"><template #right-icon><van-radio :name="hospital"/></template></van-cell></van-radio-group></section>
   <section class="ab-card"><h2>就诊时间</h2><van-field v-model="form.date" type="date" label="日期"/><van-radio-group v-model="form.time" direction="horizontal" class="ab-options"><van-radio name="上午">上午</van-radio><van-radio name="下午">下午</van-radio></van-radio-group></section>
  </template>
  <template v-else-if="step===2">
   <section class="ab-card"><h2>服务对象</h2><van-field v-model="form.name" label="姓名" placeholder="接受陪诊的人"/><van-field v-model="form.phone" label="联系电话" type="tel" placeholder="填写联系手机号"/></section>
   <section class="ab-card"><h2>需要哪些帮助</h2><div class="ab-needs"><van-button v-for="need in needs" :key="need" round :type="form.needs.includes(need)?'primary':'default'" :plain="!form.needs.includes(need)" @click="toggleNeed(need)">{{need}}</van-button></div><van-field v-model="form.note" label="补充说明" label-align="top" type="textarea" rows="2" placeholder="例如行动不便、需要轮椅"/></section>
  </template>
  <template v-else-if="step===3">
   <section class="ab-card ab-context"><div><strong>{{form.place}}</strong><p>{{form.date}}　{{form.time}}</p></div><van-button plain round size="small" @click="goStep(1)">修改</van-button></section>
   <h2>选择陪诊人员</h2>
   <section v-for="group in groups" :key="group.label" class="ab-personnel-group" :aria-label="group.label">
    <h3>{{group.label}}</h3>
    <button v-for="person in group.people" :key="person.id" type="button" class="ab-person ab-card" :class="{selected:form.personId===person.id}" :aria-pressed="form.personId===person.id" @click="form.personId=person.id">
     <span class="ab-avatar"><van-icon name="contact-o"/></span><span class="ab-person-copy"><strong>{{person.name}}</strong><small v-if="person.provider">{{person.provider}}</small><small v-if="person.skills">{{person.skills}}</small><small v-if="person.years||person.rating"><template v-if="person.years">{{person.years}}年服务经验</template><template v-if="person.years&&person.rating"> · </template><template v-if="person.rating">评价 {{person.rating}}</template></small></span><van-icon :name="form.personId===person.id?'checked':'circle'"/>
    </button>
   </section>
   <van-empty v-if="!groups.length" description="暂无可选陪诊人员"/>
  </template>
  <template v-else>
   <section class="ab-card"><h2>核对本次预约</h2><van-cell title="医院" :value="form.place"/><van-cell title="预约时间" :value="form.date+' '+form.time"/><van-cell title="陪诊人员" :value="selected?.name"/><van-cell title="服务对象" :value="form.name"/><van-cell title="联系电话" :value="form.phone"/><van-cell title="需要的帮助" :label="form.needs.join('、')||'由管家沟通确认'"/><van-cell v-if="form.note" title="补充说明" :label="form.note"/></section>
   <section v-if="rights" class="ab-card"><h2>本次权益</h2><van-cell title="剩余陪诊次数" :value="rights.remaining+'次'"/><van-checkbox v-model="form.useEntitlement" :disabled="!rights.remaining">使用1次已有陪诊权益</van-checkbox></section>
   <van-checkbox v-model="confirmed" class="ab-confirm">已核对预约信息</van-checkbox>
  </template>
  <div class="ab-actions"><van-button plain round @click="previous">{{step===1?'返回陪诊':'上一步'}}</van-button><van-button round type="primary" :disabled="!canContinue" @click="next">{{step===4?'提交预约':'下一步'}}</van-button></div>
  <patient-accompany-records v-if="step===1"/>
 </section>`
};
