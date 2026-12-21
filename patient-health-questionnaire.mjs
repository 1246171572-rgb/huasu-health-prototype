import {readFilingQuestionnaire} from './service-experience-data.mjs';
import {healthFieldAttributes} from './health-field-contract.mjs';
import {HEALTH_QUESTIONNAIRE_GROUPS} from './patient-health-questionnaire-fields.mjs?v=20261105-q20';
export {HEALTH_QUESTIONNAIRE_GROUPS};
export const questionnaireVisible=(field,answers)=>!field.when||(Array.isArray(answers[field.when.key])?answers[field.when.key].includes(field.when.value):answers[field.when.key]===field.when.value);
export const normalizeDiseaseSelection=value=>value.length>1&&value.includes('无')?(value.at(-1)==='无'?['无']:value.filter(item=>item!=='无')):value;
export const PatientHealthQuestionnaire={
 name:'PatientHealthQuestionnaire',props:{route:{type:String,required:true}},
 setup(){
  const {inject,reactive,ref,computed,onMounted}=window.Vue,ctx=inject('previewContext'),groups=HEALTH_QUESTIONNAIRE_GROUPS;
  const fields=groups.flatMap(group=>group.fields);
  const defaults=()=>Object.fromEntries(fields.map(field=>[field.key,field.type==='multiselect'?[]:'']));
  const flow=reactive({stage:'edit',review:null});
  const answers=reactive(defaults());
  const diseasePopup=ref(false),saving=ref(false),loading=ref(true),submitted=ref(null);
  let requestId='';
  const diseaseChange=value=>{const next=normalizeDiseaseSelection(value);if(next!==value)answers.diseases=next;};
  const formatValue=value=>Array.isArray(value)?(value.join('、')||'未填写'):value===null||value===undefined||value===''?'未填写':String(value);
  const capture=values=>groups.map(group=>({id:group.id,title:group.title,fields:group.fields
   .filter(field=>questionnaireVisible(field,values)).map(field=>({...field,
    value:Array.isArray(values[field.key])?[...values[field.key]]:values[field.key]}))}));
  const receiptView=receipt=>({...receipt,groups:capture({...defaults(),...receipt.answers})});
  onMounted(async()=>{
   try{
    if(!ctx.loggedIn.value)return;
    const {customerId,latest}=await ctx.loadQuestionnaire();
    if(latest){
     submitted.value=receiptView(latest);
     Object.assign(answers,latest.answers);
    }else if(customerId){
     // An older browser-only entry can prefill the form for explicit confirmation.
     const previous=readFilingQuestionnaire(customerId);
     const prior=Object.fromEntries((previous?.groups||[]).flatMap(group=>
      group.fields.filter(field=>Object.hasOwn(answers,field.key)).map(field=>[field.key,field.value])));
     Object.assign(answers,prior);
    }
   }catch(error){ctx.notice(error.message);}
   finally{loading.value=false;}
  });
  const reviewAnswers=()=>{
   if(loading.value)return;
   diseasePopup.value=false;
   flow.review=capture(answers);
   requestId=crypto.randomUUID();
   flow.stage='review';
  };
  const submit=async()=>{
   if(flow.stage!=='review'||saving.value)return;
   if(!ctx.loggedIn.value){ctx.go('login');return;}
   const values=Object.fromEntries(flow.review.flatMap(group=>group.fields.map(field=>[field.key,field.value])));
   saving.value=true;
   try{
    const result=await ctx.saveQuestionnaire({request_id:requestId,confirmed:true,answers:values});
    if(result.status!=='submitted'||!result.questionnaire?.id)throw new Error('暂时无法保存资料，请稍后重试。');
    submitted.value=receiptView(result.questionnaire);
    flow.stage='result';
   }catch(error){ctx.notice(error.message);}
   finally{saving.value=false;}
  };
  const shownGroups=computed(()=>flow.stage==='review'?flow.review:submitted.value?.groups||[]);
  const viewSubmitted=()=>{if(submitted.value)flow.stage='submitted';};
  return{fieldAttributes:healthFieldAttributes,groups,answers,flow,formatValue,submitted,shownGroups,reviewAnswers,submit,viewSubmitted,diseasePopup,diseaseChange,loading,saving,visible:field=>questionnaireVisible(field,answers),go:ctx.go,returnRoute:ctx.ui.questionnaireReturn||'home'};
 },
 template:`<div class="pp-health-questionnaire">
  <template v-if="flow.stage==='edit'"><van-button v-if="submitted" block plain type="primary" @click="viewSubmitted" data-ui-action="viewSubmitted" data-ui-component="patient-health-questionnaire">查看已提交答案</van-button>
  <p class="hq-caption">已有疾病按确诊资料填写，生活近况回顾近7天。</p>
  <section v-for="(group,index) in groups" :key="group.id" class="pp-card hq-section" :data-question-section="group.id">
   <header class="hq-section-heading"><h2>{{['一','二','三','四'][index]}}、{{group.title}}</h2></header>
   <div class="hq-fields">
    <template v-for="field in group.fields" :key="field.key">
     <div v-if="visible(field)" class="hq-field" v-bind="fieldAttributes(field,'actual','ui.questionnaireFlow.answers[questionKey]')" :class="{'is-compact':field.compact}" :data-question-key="field.key" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId" :data-archive-form="field.formId" :data-supplement-id="field.supplementId">
      <template v-if="field.type==='multiselect'"><van-field :model-value="answers[field.key].join('、')" :label="field.title" label-align="top" readonly clickable right-icon="arrow-down" placeholder="选择已有疾病，无则选无" @click="diseasePopup=true"/><van-popup v-model:show="diseasePopup" position="bottom" round closeable class="hq-disease-popup"><h2>选择已有确诊疾病</h2><van-checkbox-group v-model="answers[field.key]" @change="diseaseChange"><van-checkbox v-for="option in field.options" :key="option" :name="option">{{option}}</van-checkbox></van-checkbox-group><van-button block type="primary" @click="diseasePopup=false" data-ui-action="diseasePopup=false" data-ui-component="patient-health-questionnaire">选好了</van-button></van-popup></template>
      <template v-else-if="field.options.length"><h3>{{field.title}}</h3><van-radio-group v-model="answers[field.key]" direction="horizontal"><van-radio v-for="option in field.options" :key="option" :name="option">{{option}}</van-radio></van-radio-group></template>
      <van-field v-else v-model="answers[field.key]" :type="field.type==='textarea'?'textarea':field.type==='number'?'number':'text'" :inputmode="field.inputMode||undefined" :rows="field.type==='textarea'?1:undefined" :autosize="field.type==='textarea'" :label="field.title" label-align="top" :placeholder="field.type==='number'?'填写数值':'填写实际情况'" :aria-label="field.title"><template #right-icon><span v-if="field.unit" class="hq-unit">{{field.unit}}</span></template></van-field>
     </div>
    </template>
   </div>
  </section>
  <van-button block type="primary" :loading="loading" @click="reviewAnswers" data-ui-action="reviewAnswers" data-ui-component="patient-health-questionnaire">核对本次答案</van-button></template>
  <template v-else-if="flow.stage==='review'||flow.stage==='submitted'"><section class="pp-card"><h1>{{flow.stage==='review'?'核对本次答案':'本次提交的答案'}}</h1><p v-if="flow.stage==='review'">请核对以下内容，返回修改不会清空已填写答案。</p><van-cell v-if="flow.stage==='submitted'&&submitted" title="提交时间" :label="submitted.submittedAt"/></section><section v-for="group in shownGroups" :key="group.id" class="pp-card"><h2>{{group.title}}</h2><van-cell v-for="field in group.fields" :key="field.key" v-bind="fieldAttributes(field,'actual','ui.questionnaireFlow.records.groups.fields.value')" :title="field.title" :label="formatValue(field.value)+(field.unit?' '+field.unit:'')" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId"/></section><van-button v-if="flow.stage==='review'" block type="primary" :loading="saving" @click="submit" data-ui-action="submit" data-ui-component="patient-health-questionnaire">确认提交</van-button><van-button block plain type="primary" :disabled="saving" @click="flow.stage='edit'" data-ui-action="flow.stage='edit'" data-ui-component="patient-health-questionnaire">{{flow.stage==='review'?'返回修改':'返回问卷'}}</van-button><van-button v-if="flow.stage==='submitted'" block plain @click="go(returnRoute)" data-ui-action="go(returnRoute)" data-ui-component="patient-health-questionnaire">{{returnRoute==='intake'?'返回对话建档':returnRoute.split('/')[0]==='chat'?'返回对话':'返回问康'}}</van-button></template>
  <template v-else-if="flow.stage==='result'"><section class="pp-card"><van-icon name="passed" size="44" color="var(--van-primary-color)"/><h1>本次答案已记录</h1><p>待健康管理师核对。</p><van-cell title="提交时间" :label="submitted?.submittedAt"/></section><van-button block type="primary" @click="viewSubmitted" data-ui-action="viewSubmitted" data-ui-component="patient-health-questionnaire">查看本次答案</van-button><van-button block plain @click="go(returnRoute)" data-ui-action="go(returnRoute)" data-ui-component="patient-health-questionnaire">{{returnRoute==='intake'?'返回对话建档':returnRoute.split('/')[0]==='chat'?'返回对话':'返回问康'}}</van-button><van-button block plain @click="flow.stage='edit'" data-ui-action="flow.stage='edit'" data-ui-component="patient-health-questionnaire">返回问卷</van-button></template>
  <button class="hq-help" @click="go('help')" data-ui-action="go('help')" data-ui-component="patient-health-questionnaire"><van-icon name="service-o"/>请健管师协助填写</button>
 </div>`,
};
