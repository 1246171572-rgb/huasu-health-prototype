import {ACCOMPANY_HOSPITALS,accompanyPersonnelForHospital,submitAccompanyAppointment} from './patient-accompany-data.mjs';

export const ProfessionalAccompanyBooking={
 props:{customer:{type:Object,required:true}},
 emits:['saved','cancel'],
 setup(props,{emit}){
  const {computed,reactive,ref}=window.Vue;
  const form=reactive({place:'',date:'',time:'',staffId:''});
  const error=ref('');
  const groups=computed(()=>{
   if(!form.place)return [];
   const {affiliated,independent}=accompanyPersonnelForHospital(form.place);
   return [
    {title:'本院挂靠',people:affiliated},
    {title:'自由陪诊人员',people:independent},
   ].filter(group=>group.people.length);
  });
  const selected=computed(()=>groups.value.flatMap(group=>group.people).find(person=>person.id===form.staffId));
  function selectHospital(place){
   form.place=place;
   if(!selected.value)form.staffId='';
  }
  function submit(){
   if(!form.place||!form.date||!form.time||!selected.value||!props.customer.id)return;
   const person=selected.value;
   try{
    const appointment=submitAccompanyAppointment(props.customer.id,{
     place:form.place,date:form.date,time:form.time,owner:person.name,staffId:person.id,
     provider:person.provider,name:props.customer.name,phone:props.customer.phone,
     needs:[],note:'',useEntitlement:false,
    });
    emit('saved',appointment);
   }catch(errorValue){error.value=errorValue.message;}
  }
  return {form,groups,selected,error,hospitals:ACCOMPANY_HOSPITALS,selectHospital,submit};
 },
 template:`
 <van-form class="hv-accompany-booking" @submit="submit">
  <section class="hv-card">
   <h2>选择医院</h2>
   <van-radio-group :model-value="form.place" @update:model-value="selectHospital">
    <van-cell v-for="hospital in hospitals" :key="hospital" clickable @click="selectHospital(hospital)" :title="hospital">
     <template #right-icon><van-radio :name="hospital" :aria-label="hospital"/></template>
    </van-cell>
   </van-radio-group>
  </section>
  <section class="hv-card">
   <h2>预约时间</h2>
   <van-field v-model="form.date" type="date" label="日期" name="date"/>
   <van-cell title="时段"><template #value>
    <van-radio-group v-model="form.time" direction="horizontal">
     <van-radio name="上午">上午</van-radio><van-radio name="下午">下午</van-radio>
    </van-radio-group>
   </template></van-cell>
  </section>
  <section v-if="form.place" class="hv-card">
   <h2>陪诊人员</h2>
   <van-radio-group v-if="groups.length" v-model="form.staffId">
    <div v-for="group in groups" :key="group.title">
     <h3>{{group.title}}</h3>
     <van-cell v-for="person in group.people" :key="person.id" clickable @click="form.staffId=person.id" :title="person.name" :label="person.provider">
      <template #right-icon><van-radio :name="person.id" :aria-label="person.name"/></template>
     </van-cell>
    </div>
   </van-radio-group>
   <van-empty v-else description="当前医院暂无可选陪诊人员"/>
  </section>
  <p v-if="error" role="alert">{{error}}</p>
  <div class="hv-plan-actions">
   <van-button block plain @click="$emit('cancel')">取消</van-button>
   <van-button type="primary" native-type="submit" :disabled="!form.place||!form.date||!form.time||!selected">提交预约</van-button>
  </div>
 </van-form>`
};
