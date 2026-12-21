import {getCareViewModel,getMobileRecordForms,saveMobileCareRecord,saveMobileLearningRecord} from './patient-vue-care-model.mjs?v=20261028c';
import {archiveFieldOptions,getClientArchiveValue,commonArchiveFields} from './pc-archive-fields.mjs?v=20261028c';
import {PatientPcPlanFields} from '../patient-pc-plan-fields.mjs?v=20261028c';

export function createCareView(Vue){
 const {inject,computed,ref,reactive,watch}=Vue;
 return {name:'PatientCareView',components:{PcPlanFields:PatientPcPlanFields},props:{route:String},setup(props){
  const ctx=inject('patientContext'),p=computed(()=>ctx.patient.value),vm=computed(()=>getCareViewModel(p.value,ctx.db.value));
  const opened=ref([]),selectedCase=ref(''),lessonId=ref('record'),selectedForm=ref(ctx.recordTarget?.value||''),entry=reactive({}),saving=ref(false),feedback=ref('');
  const forms=computed(()=>getMobileRecordForms(p.value,props.route==='questionnaire'?'questionnaire':props.route==='followup'?'followup':'daily'));
  const recordForm=computed(()=>forms.value.find(f=>f.id===selectedForm.value)||forms.value[0]);
  const currentCase=computed(()=>vm.value.cases.find(c=>c.id===selectedCase.value)||vm.value.cases[0]);
  watch(()=>vm.value.cases.map(c=>c.id).join(','),()=>{if(!vm.value.cases.some(c=>c.id===selectedCase.value))selectedCase.value=vm.value.cases[0]?.id||'';},{immediate:true});
  const currentLesson=computed(()=>vm.value.lessons.find(l=>l.id===lessonId.value)||vm.value.lessons[0]);
  const educationPlan=computed(()=>vm.value.domains?.find(d=>d.categoryId==='09')?.content||'');
  const go=route=>ctx.go(route),ensure=()=>ctx.requireLogin(),text=value=>value===''||value===undefined||value===null?'—':String(value);
  watch(()=>[props.route,recordForm.value?.id,p.value?.id],()=>{Object.keys(entry).forEach(k=>delete entry[k]);for(const field of recordForm.value?.fields||[])if(field.type==='multiselect')entry[field.id]=[];feedback.value='';opened.value=[];},{immediate:true});
  const openRecord=task=>{if(ctx.recordTarget)ctx.recordTarget.value=task?.formId||'';go('daily-record');};
  watch(()=>ctx.recordTarget?.value,value=>{if(value)selectedForm.value=value;},{immediate:true});
  const choices=field=>archiveFieldOptions(field);
  const isChoice=field=>field.type==='select'&&choices(field).length;
  const isMultiple=field=>field.type==='multiselect'&&choices(field).length;
  const submit=()=>{if(!ensure()||!recordForm.value)return;try{saving.value=true;const af=recordForm.value;ctx.update((db,patient)=>{saveMobileCareRecord(patient,{formId:af.id,templateId:af.templateId,values:{...entry},mode:props.route==='questionnaire'?'questionnaire':props.route==='followup'?'followup':'daily',date:ctx.date});});ctx.toast('记录已保存，健康管家可核对');go('record-history');}catch(error){ctx.toast(error.message);}finally{saving.value=false;}};
  const openLesson=id=>{lessonId.value=id;go('lesson');};
  const submitLearning=()=>{if(!ensure()||!vm.value.learningField)return;try{ctx.update((db,patient)=>saveMobileLearningRecord(patient,{lessonId:lessonId.value,fieldId:vm.value.learningField.id,value:feedback.value,date:ctx.date}));ctx.toast('反馈已记录');feedback.value='';}catch(error){ctx.toast(error.message);}};
  const identityFields=commonArchiveFields().filter(f=>['acfld_1594f07940ca','acfld_56dda16ec3a6','acfld_c588af8f4a90'].includes(f.id));
  const readRows=computed(()=>(vm.value.archive?.rows||[]).filter(row=>!identityFields.some(f=>f.id===row.id)));
  const historyRows=record=>record.formSnapshot?.fields?.filter(f=>record.values?.[f.id]!==undefined).map(f=>({id:f.id,label:f.label,unit:f.unit||'',value:record.values[f.id]}))||[];
  const titleForForm=form=>form.name.replace(/^表\d+\s*/,'');
  return {ctx,p,vm,opened,go,ensure,text,forms,recordForm,selectedForm,entry,submit,saving,choices,isChoice,isMultiple,currentCase,selectedCase,currentLesson,educationPlan,openLesson,feedback,submitLearning,identityFields,readRows,historyRows,titleForForm,openRecord,getClientArchiveValue};
 },template:`
 <div class="pv-care">
  <template v-if="route==='education' || route==='lesson'">
   <template v-if="route==='education'">
    <h1 class="pv-page-title">健康打卡</h1>
    <section class="pv-card pv-care-education-intro"><van-icon name="newspaper-o"/><div><h2>每天学一点</h2><p class="pv-muted">用简单知识，帮助理解日常安排</p></div></section>
    <section v-if="p && educationPlan" class="pv-card"><h2>我的学习安排</h2><p>{{educationPlan}}</p><van-button block plain type="primary" @click="go('plan')">查看个人安排</van-button></section>
    <van-cell-group inset>
     <van-cell v-for="lesson in vm.lessons" :key="lesson.id" :title="lesson.title" :label="lesson.topic" is-link @click="openLesson(lesson.id)"><template #icon><span class="pv-care-lesson-icon"><van-icon :name="({record:'records-o',sleep:'underway-o',food:'flower-o',mood:'smile-o'})[lesson.id]"/></span></template></van-cell>
    </van-cell-group>
   </template>
   <article v-else class="pv-card pv-care-article">
    <van-tag plain type="primary">{{currentLesson.topic}}</van-tag><h1 class="pv-page-title">{{currentLesson.title}}</h1><p class="pv-muted">{{currentLesson.intro}}</p>
    <p v-for="(paragraph,index) in currentLesson.body" :key="index"><span class="pv-care-paragraph-number">{{index+1}}</span>{{paragraph}}</p>
    <section v-if="p && vm.learningField" class="pv-care-learning-feedback"><h2 class="pv-section-title">{{vm.learningField.label}}</h2><p class="pv-muted">按实际情况反馈；阅读文章不等于已经掌握。</p><van-radio-group v-model="feedback"><van-cell-group><van-cell v-for="option in vm.learningField.options" :key="option" :title="option" clickable @click="feedback=option"><template #right-icon><van-radio :name="option"/></template></van-cell></van-cell-group></van-radio-group><van-button type="primary" block :disabled="!feedback" @click="submitLearning">保存反馈</van-button></section>
    <van-button block plain type="primary" @click="ctx.openAI()">和AI健康管家继续聊</van-button><van-button block plain @click="go('help')">想请真人健康管家解释</van-button>
   </article>
  </template>
  <template v-else-if="!p"><van-empty description="登录后查看您的个人方案与记录"><van-button type="primary" @click="ensure">去登录</van-button></van-empty></template>
  <template v-else-if="route==='management'">
   <h1 class="pv-page-title">我的养护</h1><p class="pv-upload-note">先看个人安排，今天需要做的事一步步来。</p>
   <section class="pv-card pv-care-personal">
    <div class="pv-care-heading"><h2>我的个人方案</h2><van-tag v-if="vm.plan" type="primary">已确认</van-tag></div>
    <template v-if="vm.plan"><p class="pv-care-plan-goal">{{vm.plan.goal}}</p><p class="pv-muted">{{vm.plan.author}} · V{{vm.plan.version}}</p><van-button block type="primary" @click="go('plan')">查看个人方案</van-button></template>
    <template v-else><p class="pv-muted">暂无个人方案，健康管理师确认后可在这里查看。</p><van-button block plain type="primary" @click="ctx.openAI()">联系AI健康管家</van-button></template>
   </section>
   <div class="pv-care-shortcuts"><van-button icon="todo-list-o" @click="go('today')">今日安排</van-button><van-button icon="edit" @click="go('daily-record')">日常记录</van-button></div>
   <van-cell-group inset><van-cell title="填写本次随访" icon="chat-o" is-link @click="go('followup')"/><van-cell title="阶段评估" icon="chart-trending-o" is-link @click="go('assessment')"/><van-cell title="健康记录" icon="records-o" is-link @click="go('indicator-records')"/><van-cell title="安排执行有困难" icon="service-o" is-link @click="go('help')"/></van-cell-group>
   <section class="pv-care-cases" v-if="vm.cases.length"><h2 class="pv-section-title">标准方案案例</h2><van-grid :column-num="3" :border="false"><van-grid-item v-for="item in vm.cases" :key="item.id" :icon="item.icon" :text="item.title" @click="selectedCase=item.id;go('standard-plan')"/></van-grid></section>
  </template>
  <template v-else-if="route==='plan'">
   <h1 class="pv-page-title">我的个人方案</h1>
   <pc-plan-fields v-if="p.id==='mobile-diabetes-preview'"/>
   <template v-else-if="vm.plan"><section class="pv-card"><div class="pv-care-heading"><h2>本轮管理目标</h2><van-tag type="primary">V{{vm.plan.version}}</van-tag></div><p>{{vm.plan.goal}}</p><p class="pv-muted">{{vm.plan.start || '—'}} — {{vm.plan.end || '—'}}</p><p class="pv-muted">{{vm.plan.author}} · {{vm.plan.date}}确认</p><van-cell title="随访安排" :label="vm.plan.frequency || '待安排'"/><van-cell title="阶段回顾" :value="vm.plan.review || '待安排'"/></section>
   <van-collapse v-model="opened" class="pv-care-collapse"><van-collapse-item v-for="domain in vm.domains" :key="domain.categoryId" :name="domain.categoryId" :title="domain.title" :icon="domain.icon"><p>{{domain.content || '本轮暂无此项个人安排'}}</p><van-button v-if="domain.content" size="small" plain type="primary" @click="go(domain.categoryId==='08'?'medication-reminders':domain.categoryId==='09'?'education':'daily-record')">{{domain.categoryId==='09'?'查看课程':domain.categoryId==='08'?'查看已有提醒':'查看与记录'}}</van-button></van-collapse-item></van-collapse>
   </template><van-empty v-else description="暂无已确认的个人方案"/>
   <van-button block plain type="primary" @click="ctx.openAI()">与管家沟通</van-button>
  </template>
  <template v-else-if="route==='standard-plan'">
   <h1 class="pv-page-title">标准方案案例</h1><van-tabs v-model:active="selectedCase" v-if="vm.cases.length"><van-tab v-for="item in vm.cases" :name="item.id" :title="item.title" :key="item.id"/></van-tabs>
   <template v-if="currentCase"><section class="pv-card"><h2>{{currentCase.title}}</h2><p class="pv-muted">{{currentCase.variant}}</p><p>供您了解健康管理的记录内容。</p></section><section class="pv-card" v-for="section in currentCase.sections" :key="section.title"><h2 class="pv-section-title">{{section.title}}</h2><p class="pv-muted" v-if="section.frequency">{{section.frequency}}</p><van-cell v-for="field in section.fields" :key="field.id" :title="field.label" :value="field.unit"/></section></template><van-empty v-else description="暂无案例"/>
  </template>
  <template v-else-if="route==='today'">
   <h1 class="pv-page-title">今日安排</h1><p class="pv-upload-note">按已确认的安排执行。保存一项记录，不会自动算作整项任务完成。</p><p class="pv-muted">{{ctx.date}}</p><van-cell-group inset v-if="vm.tasks.length"><van-cell v-for="task in vm.tasks" :key="task.id" :title="task.name" :label="task.time" is-link @click="task.kind==='健康教育'?go('education'):openRecord(task)"><template #value><van-tag :type="task.status==='已完成'?'success':'primary'">{{task.status}}</van-tag></template></van-cell></van-cell-group><van-empty v-else description="今天暂无待办安排"/><van-button block plain type="primary" @click="go('daily-record')">记录健康情况</van-button><van-button block plain class="pv-page-support" @click="go('help')">有困难，找健康管家</van-button>
  </template>
  <template v-else-if="route==='daily-record' || route==='followup' || route==='questionnaire'">
   <h1 class="pv-page-title">{{route==='questionnaire'?'健康问卷':route==='followup'?'本次随访记录':'日常健康记录'}}</h1>
   <p class="pv-upload-note">{{route==='questionnaire'?'补充本次需要的健康资料，已有信息继续沿用；不清楚的内容可以先留空。':route==='followup'?'说说最近的实际情况，方便健康管家和您核对后续安排。':'记录真实发生的情况，不必一次填完所有项目。'}}</p><template v-if="forms.length"><van-cell-group inset><van-field label="记录项目" :model-value="recordForm?titleForForm(recordForm):''" readonly is-link @click="opened=opened.length?[]:['forms']"/></van-cell-group><van-collapse v-model="opened"><van-collapse-item title="选择记录项目" name="forms"><van-radio-group v-model="selectedForm"><van-cell-group><van-cell v-for="form in forms" :key="form.id" :title="titleForForm(form)" clickable @click="selectedForm=form.id;opened=[]"><template #right-icon><van-radio :name="form.id"/></template></van-cell></van-cell-group></van-radio-group></van-collapse-item></van-collapse>
    <section class="pv-card" v-if="recordForm"><p class="pv-muted">{{recordForm.frequency}}</p><p class="pv-muted">{{ctx.date}} · 未测、未发生的项目可留空</p></section>
    <van-form @submit="submit" v-if="recordForm"><van-cell-group inset><template v-for="field in recordForm.fields" :key="field.id">
     <van-field v-if="isMultiple(field)" :label="field.label+(field.unit?'（'+field.unit+'）':'')" :name="field.id" :data-archive-field="field.id" :data-archive-form="recordForm.id" label-align="top"><template #input><van-checkbox-group v-model="entry[field.id]"><van-checkbox v-for="option in choices(field)" :key="option" :name="option">{{option}}</van-checkbox></van-checkbox-group></template></van-field>
     <van-field v-else-if="isChoice(field)" :label="field.label" :name="field.id" :data-archive-field="field.id" :data-archive-form="recordForm.id" label-align="top"><template #input><van-radio-group v-model="entry[field.id]"><van-radio v-for="option in choices(field)" :key="option" :name="option">{{option}}</van-radio></van-radio-group></template></van-field>
     <van-field v-else v-model="entry[field.id]" :name="field.id" :label="field.label+(field.unit?'（'+field.unit+'）':'')" :type="field.type==='number'?'number':field.type==='date'?'date':'textarea'" rows="1" autosize label-align="top" :placeholder="field.type==='number'?'填写实际数值':'填写实际记录'" :data-archive-field="field.id" :data-archive-form="recordForm.id"/>
    </template></van-cell-group><van-collapse v-model="opened"><van-collapse-item title="填写提示" name="rules"><p v-for="field in recordForm.fields" :key="field.id"><strong>{{field.label}}：</strong>{{field.raw}}</p></van-collapse-item></van-collapse><div class="pv-actions"><van-button block type="primary" native-type="submit" :loading="saving">保存记录</van-button></div></van-form>
   </template><van-empty v-else description="暂无已安排的记录项目"><van-button plain type="primary" @click="ctx.openAI()">联系AI健康管家</van-button></van-empty>
  </template>
  <template v-else-if="route==='assessment' || route==='evaluation'">
   <h1 class="pv-page-title">阶段评估</h1><p class="pv-upload-note">查看已确认的阶段意见和已有指标对照。</p><section class="pv-card" v-if="vm.assessment"><div class="pv-care-heading"><h2>{{vm.assessment.outcome || '本阶段回顾'}}</h2><van-tag type="primary">已确认</van-tag></div><p>{{vm.assessment.reason}}</p><p class="pv-muted">{{vm.assessment.author}} · {{vm.assessment.date}}</p></section><van-empty v-else description="暂无已确认的阶段评估"/><section v-if="vm.metrics.length" class="pv-card"><h2 class="pv-section-title">指标对照</h2><van-cell v-for="row in vm.metrics" :key="row.id" :title="row.label" :value="text(row.latest?.value ?? row.value)+' '+row.unit" :label="row.latest ? '起始 '+text(row.value)+' '+row.unit+' · 最近 '+row.latest.date : row.date" :data-archive-field="row.id"/></section><van-button block plain type="primary" @click="go('home')">与管家沟通阶段安排</van-button>
  </template>
  <template v-else-if="route==='archive'">
   <h1 class="pv-page-title">我的档案</h1><section class="pv-card"><div class="pv-care-heading"><h2>基本资料</h2><van-button size="small" plain type="primary" @click="go('profile')">编辑</van-button></div><van-cell v-for="field in identityFields" :key="field.id" :title="field.label" :value="text(getClientArchiveValue(p,field))" :data-archive-field="field.id"/></section><h2 class="pv-section-title">健康档案</h2><template v-if="vm.archive"><section class="pv-card"><h2>{{vm.archive.title}}</h2><p class="pv-muted">{{vm.archive.date}} · 版本{{vm.archive.version}}</p><p class="pv-muted">{{vm.archive.confirmedBy}}已确认</p><p>{{vm.archive.summary}}</p></section><van-cell-group inset><van-cell v-for="row in readRows" :key="row.id" :title="row.label" :label="row.formName" :value="text(row.value)+(row.unit?' '+row.unit:'')" :data-archive-field="row.id" :data-archive-form="row.formId"/></van-cell-group></template><van-empty v-else description="档案形成并确认后，将在这里推送给您"/>
  </template>
  <template v-else-if="route==='record-history'">
   <h1 class="pv-page-title">记录历史</h1><van-collapse v-if="vm.history.length" v-model="opened"><van-collapse-item v-for="record in vm.history" :key="record.id" :name="record.id" :title="record.formSnapshot?.name || '健康记录'" :label="record.date+' · '+record.author"><van-cell v-for="row in historyRows(record)" :key="row.id" :title="row.label" :value="text(row.value)+(row.unit?' '+row.unit:'')" :data-archive-field="row.id"/></van-collapse-item></van-collapse><van-empty v-else description="暂无记录"/>
  </template>
  <template v-else-if="route==='medication-reminders'">
   <h1 class="pv-page-title">已有用药提醒</h1><van-cell-group inset v-if="vm.reminders.length"><van-cell v-for="reminder in vm.reminders" :key="reminder.id" :title="reminder.name" :label="reminder.detail"><template #value><span>{{reminder.time}}</span><p class="pv-muted">{{reminder.frequency}}</p><van-tag>{{reminder.enabled?'提醒已开启':'提醒未开启'}}</van-tag></template></van-cell></van-cell-group><van-empty v-else description="暂无已有用药提醒"/><van-button block plain type="primary" @click="go('home')">向管家补充已有安排</van-button>
  </template>
  <template v-else-if="route==='cycle-status'">
   <h1 class="pv-page-title">入组与出组</h1><section class="pv-card"><h2>{{p.cycle?.state || '尚未入组'}}</h2><p class="pv-muted">{{p.cycle?.start || '—'}} — {{p.cycle?.end || '—'}}</p><p>健康管理师：{{p.manager || '待安排'}}</p></section><van-cell-group inset><van-cell title="个人方案" is-link @click="go('plan')"/><van-cell title="阶段评估" is-link @click="go('assessment')"/></van-cell-group><van-button block plain type="primary" @click="go('home')">与管家沟通</van-button>
  </template>
  <template v-else>
   <h1 class="pv-page-title">{{route==='baseline'?'已有基线指标':'健康记录'}}</h1><van-cell-group inset v-if="vm.metrics.length"><van-cell v-for="row in vm.metrics" :key="row.id" :title="row.label" :value="text(route==='baseline'?row.value:(row.latest?.value ?? row.value))+' '+row.unit" :label="route==='baseline'?row.date:(row.latest?.date || row.date)" :data-archive-field="row.id" :data-archive-form="row.formId"/></van-cell-group><van-empty v-else description="暂无已记录指标"/><van-cell-group inset><van-cell title="记录健康情况" icon="edit" is-link @click="go('daily-record')"/><van-cell title="记录历史" icon="clock-o" is-link @click="go('record-history')"/><van-cell title="查收健康档案" icon="records-o" is-link @click="go('archive')"/></van-cell-group>
  </template>
 </div>`};
}
