import {readPatientPcSchedules,readPatientSchedulePreview,patientScheduleText,patientFollowupRecords,patientFollowupContent,followupActualTime} from './patient-plan-schedules-model.mjs?v=20261111-indicator-cards';

const groupOrder=id=>Number(id)||(id==='contact'?14:id==='records'?13:12);
const dateTime=row=>[row.date,row.time].filter(Boolean).join(' ');
const actualFollowupTime=record=>record.actualStart||record.actualEnd||followupActualTime(record);
const statusClass=status=>/逾期/.test(status)?'is-overdue':/未来|未到时间/.test(status)?'is-future':/^已/.test(status)?'is-done':'';

export const PatientPlanSchedules={
 name:'PatientPlanSchedules',props:{route:{type:String,required:true},customerId:String,scheduleSource:Object,navigate:Function},
 setup(props){
  const {computed,inject,ref,watch,unref,onMounted,onUnmounted}=window.Vue,ctx=inject('previewContext',null);
  const go=target=>(props.navigate||ctx?.go)?.(target);
  const revision=ref(0),lastOpened=ref({}),openTopics=ref([]);
  const refresh=()=>revision.value++;
  const events=['focus','storage','demo-change'];
  onMounted(()=>{events.forEach(event=>window.addEventListener(event,refresh));document.addEventListener('visibilitychange',refresh);});
  onUnmounted(()=>{events.forEach(event=>window.removeEventListener(event,refresh));document.removeEventListener('visibilitychange',refresh);});

  const parts=computed(()=>props.route.split('/'));
  const type=computed(()=>parts.value[1]==='followup'?'followup':'execution');
  const title=computed(()=>type.value==='execution'?'执行计划':'随访计划');
  const directoryRoute=computed(()=>'plan/'+type.value);
  const moduleId=computed(()=>parts.value[2]==='module'?decodeURIComponent(parts.value[3]||''):'');
  const occurrenceId=computed(()=>parts.value[2]==='module'?'':decodeURIComponent(parts.value[2]||''));
  const source=computed(()=>{revision.value;return props.scheduleSource??readPatientPcSchedules(props.customerId??unref(ctx?.patient)?.id);});
  const customer=computed(()=>source.value.customer);
  const preview=computed(()=>{
   if(occurrenceId.value&&source.value[type.value].some(row=>row.id===occurrenceId.value))return null;
   return readPatientSchedulePreview(customer.value,type.value);
  });
  const config=computed(()=>preview.value?.period||source.value.config);
  const rows=computed(()=>{
   const planned=preview.value?.rows.map(row=>({...row,groupId:row.categoryId,groupName:row.categoryName}));
   if(type.value==='execution'){
    const execution=source.value.execution.map(row=>({
     ...row,groupId:row.category||'execution',groupName:row.category?row.type:'本期执行安排',
    }));
    if(!planned&&!props.scheduleSource)return execution;
    const recorded=row=>row.record&&!row.record.displayMock;
    const actual=execution.filter(recorded).map(row=>props.scheduleSource?{...row,groupId:'records',groupName:'执行记录'}:row);
    if(!planned)return [...execution.filter(row=>!recorded(row)),...actual];
    return [...planned,...actual];
   }
   const followup=source.value.followup.map(row=>({
    ...row,publicRecords:props.scheduleSource?(row.records||[]):patientFollowupRecords(row,customer.value?.id),
    groupId:row.categoryId||row.sourceType,
    groupName:row.categoryName||(row.kind==='contact'?'临时联系':row.sourceLabel),
   })).filter(row=>row.kind!=='contact'||row.publicRecords.length);
   if(!planned)return followup;
   const actual=followup.filter(row=>row.publicRecords.length).map(row=>row.kind==='contact'
    ?row
    :{...row,groupId:'records',groupName:'落实记录'});
   return [...planned,...actual];
  });
  const groups=computed(()=>{
   const byCategory=new Map();
   for(const row of rows.value){
    if(!byCategory.has(row.groupId))byCategory.set(row.groupId,{id:row.groupId,name:row.groupName,rows:[]});
    byCategory.get(row.groupId).rows.push(row);
   }
   return [...byCategory.values()].sort((left,right)=>groupOrder(left.id)-groupOrder(right.id));
  });
  const selectedGroup=computed(()=>groups.value.find(group=>group.id===moduleId.value||
   (occurrenceId.value&&group.rows.some(row=>row.id===occurrenceId.value))));
  const topics=computed(()=>{
   const byTask=new Map();
   for(const row of selectedGroup.value?.rows||[]){
    if(occurrenceId.value&&row.id!==occurrenceId.value)continue;
    const title=row.kind==='contact'&&row.title==='补充随访记录'?'临时联系':row.title;
    const content=row.kind==='contact'?'':patientScheduleText(row.content);
    const indicator=row.sourceType==='plan-preview'?row.requiredRecord:'';
    const id=JSON.stringify([row.taskId||title,title,content,indicator]);
    if(!byTask.has(id))byTask.set(id,{id,title,content,rows:[]});
    byTask.get(id).rows.push(row);
   }
   return [...byTask.values()];
  });
  watch([()=>props.route,()=>topics.value[0]?.id],([,first])=>{
   openTopics.value=first?[first]:[];
   if(selectedGroup.value)lastOpened.value[type.value]=selectedGroup.value.id;
  },{immediate:true});

  const openModule=id=>go(directoryRoute.value+'/module/'+encodeURIComponent(id));
  const openDirectory=()=>go(directoryRoute.value);
  const statusFor=row=>row.kind==='contact'&&!props.scheduleSource?'已联系':row.status;
  const field=(key,row)=>{
   const name=row?.sourceType==='plan-preview'||(!row&&preview.value)
    ?'clientSchedulePreview':type.value==='execution'?'clientExecutionPlanView':'clientFollowupPlanView';
   return {'data-field-source':'PC.'+name+'.'+key,'data-field-key':key};
  };

  return {type,title,customer,config,groups,selectedGroup,topics,openTopics,lastOpened,moduleId,occurrenceId,
   openModule,openDirectory,field,dateTime,statusClass,statusFor,followupContent:patientFollowupContent,actualFollowupTime,
   periodDate:value=>String(value||'').replaceAll('-','.')};
 },
 template:`<div class="pps-schedules" :data-plan-schedule-kind="type" data-plan-readonly="true" :data-patient-id="customer?.id">
  <template v-if="customer&&(config||groups.length)">
   <template v-if="!moduleId&&!occurrenceId">
    <section class="pp-card fc-directory-cover">
     <h1>{{customer.name}}的{{title}}</h1>
     <p v-if="config" v-bind="field('config.start,config.end')">{{periodDate(config.start)}} 至 {{periodDate(config.end)}}</p>
    </section>
    <nav v-if="groups.length" class="fc-directory" :aria-label="title+'目录'">
     <button v-for="group in groups" :key="group.id" type="button" :class="{'is-selected':lastOpened[type]===group.id,'pps-unnumbered':!Number(group.id)}" :data-plan-module="group.id" :aria-label="'打开'+group.name" @click="openModule(group.id)">
      <van-icon name="description-o"/><span v-if="Number(group.id)" class="fc-chapter-number">{{group.id}}</span><strong>{{group.name}}</strong><van-icon name="arrow"/>
     </button>
    </nav>
    <van-empty v-else description="暂无对应安排"/>
   </template>
   <template v-else-if="selectedGroup">
    <nav class="fc-breadcrumb" aria-label="计划位置">
     <button type="button" @click="openDirectory">目录</button><span>/</span><span>{{selectedGroup.name}}</span>
    </nav>
    <van-collapse v-model="openTopics" :border="false" class="fc-groups" :data-plan-module="selectedGroup.id">
     <van-collapse-item v-for="topic in topics" :key="topic.id" :name="topic.id" :title="topic.title">
      <p v-if="topic.content" class="pps-topic-content">{{topic.content}}</p>
      <dl class="fc-record-list">
       <div v-for="row in topic.rows" :key="row.id" class="fc-record-row pps-entry" :data-plan-node-id="row.id" :data-plan-id="row.planId" :data-cycle-id="row.cycleId" :data-plan-version="row.planVersion||row.version" :data-source-type="row.sourceType||'execution'">
        <dt>
         <span v-if="type==='followup'&&row.sourceType==='plan-preview'" v-bind="field('row.day',row)">第{{row.day}}天 · </span>
         <time v-if="row.date" :datetime="[row.date,row.time].filter(Boolean).join('T')" v-bind="field('row.date,row.time',row)">{{dateTime(row)}}</time>
         <template v-if="row.sourceType==='plan-preview'">
          <p v-if="row.requiredRecord" v-bind="field('row.requiredRecord',row)">{{row.requiredRecord}}<span v-if="row.unit" v-bind="field('row.unit',row)">（{{row.unit}}）</span></p>
          <p v-if="row.method" v-bind="field('row.method',row)">{{row.method}}</p>
         </template>
         <template v-for="record in row.publicRecords" :key="record.id">
          <p v-if="actualFollowupTime(record)">实际随访时间 <time :datetime="actualFollowupTime(record)">{{actualFollowupTime(record).replace('T',' ')}}</time></p>
          <p v-if="followupContent(record)" class="pps-public-record" :data-record-id="record.id">{{followupContent(record)}}</p>
         </template>
        </dt>
        <dd><van-tag v-if="statusFor(row)" plain type="primary" class="pps-status" :class="statusClass(statusFor(row))" v-bind="field('row.status',row)">{{statusFor(row)}}</van-tag></dd>
       </div>
      </dl>
     </van-collapse-item>
    </van-collapse>
   </template>
   <van-empty v-else description="暂无对应安排"><van-button plain type="primary" @click="openDirectory">目录</van-button></van-empty>
  </template>
  <van-empty v-else :description="'暂无已配置的'+title"/>
 </div>`
};
