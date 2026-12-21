const {createApp,ref,reactive,computed}=window.Vue;
createApp({
 setup(){
  const step=ref(0),confirmed=ref(false),booking=ref(null);
  const titles=['陪诊服务','选择医院与时间','选择陪诊人员','填写陪诊需求','确认预约','预约详情'];
  const stages=['医院时间','陪诊人员','陪诊需求','确认提交'];
  const hospitals=['中心医院','人民医院'];
  const people=[
   {name:'王晓梅',skills:'熟悉门诊流程 · 老年人陪同',years:3,rating:'4.9'},
   {name:'刘文静',skills:'检查陪同 · 就诊沟通协助',years:2,rating:'4.8'},
  ];
  const dates=Array.from({length:3},(_,index)=>{
   const date=new Date();date.setDate(date.getDate()+index+1);
   return {label:['明天','后天','第三天'][index],value:date.toLocaleDateString('sv-SE')};
  });
  const needs=['院内引导','排队候诊','缴费取药','检查陪同'];
  const form=reactive({hospital:hospitals[0],date:dates[0].value,period:'上午',person:'',name:'李淑芬',phone:'13800000000',needs:['院内引导'],note:''});
  const canContinue=computed(()=>{
   if(step.value===1)return Boolean(form.hospital&&form.date&&form.period);
   if(step.value===2)return Boolean(form.person);
   if(step.value===3)return Boolean(form.name.trim()&&form.phone.trim());
   return confirmed.value;
  });
  const toggleNeed=need=>{const index=form.needs.indexOf(need);if(index===-1)form.needs.push(need);else form.needs.splice(index,1);};
  const start=()=>{confirmed.value=false;step.value=1;};
  const next=()=>{if(!canContinue.value)return;if(step.value===4)booking.value={...form,needs:[...form.needs]};step.value++;};
  return {step,titles,stages,hospitals,people,dates,needs,form,confirmed,booking,canContinue,toggleNeed,start,next};
 },
}).use(window.vant).mount('#app');
