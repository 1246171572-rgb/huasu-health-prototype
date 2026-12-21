import {readFilingQuestionnaire} from './service-experience-data.mjs';
import {healthFieldAttributes} from './health-field-contract.mjs';
import {readPatientFiling,completePatientFiling} from './patient-pc-filing.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';
export const PATIENT_PREVIEW_INTAKE_UI_MANIFEST = Object.freeze({
  id: 'patient-preview.intake',
  kind: 'ui-only',
  readOnlyFields: ['patient.name', 'patient.sex', 'patient.phone', 'fields[].fieldRefId', 'fields[].indicatorId', 'fields[].label', 'fields[].unit', 'fields[].value'],
  localUiState: {
    step: { type: 'integer', values: [0, 1, 2], persisted: false },
    nextVisible: { type: 'boolean', persisted: false },
  },
  routes: ['archive', 'help', 'profile-edit', 'questionnaire'],
  businessFieldsAdded: [],
});

const INTAKE_STEPS = Object.freeze(['核对基本资料', '聊聊近况', '核对本次资料']);

export const PatientChatIntake = {
  name: 'PatientChatIntake',
  props: {
    loggedIn: Boolean,
    loadContext: { type: Function, required: true },
    saveProfile: { type: Function, required: true },
    backToChat: { type: Function, required: true },
  },
  setup(props) {
    const { computed, onMounted, reactive, ref } = window.Vue;
    const draft = reactive({name:'', sex_code:'', birth_date:'', self_phone:'', authorized:false});
    const context = ref(null), loading = ref(false), saving = ref(false), error = ref('');
    const completed = computed(() => ['baseline_pending', 'completed'].includes(context.value?.progress));
    const age = computed(() => ageFromBirthDate(draft.birth_date));
    const canSave = computed(() => draft.authorized && draft.name.trim() && draft.sex_code
      && (age.value??0)>=18 && draft.self_phone.trim());
    const load = async () => {
      if (loading.value) return;
      loading.value = true;
      error.value = '';
      try {
        const data = await props.loadContext();
        if (!['visitor', 'profile_pending', 'baseline_pending', 'completed'].includes(data?.progress)
          || (!data?.profile?.archived && !Array.isArray(data?.sexOptions))) {
          throw new Error('暂时无法读取建档资料，请重试。');
        }
        const profile = data.profile;
        Object.assign(draft, {
          name: String(profile?.name ?? ''),
          sex_code: String(profile?.sex_code ?? ''),
          birth_date: String(profile?.birth_date ?? ''),
          self_phone: String(profile?.self_phone ?? ''),
        });
        context.value = data;
      } catch (cause) {
        error.value = cause.message || '暂时无法读取建档资料，请重试。';
      } finally { loading.value = false; }
    };
    const save = async () => {
      if (saving.value || !canSave.value || completed.value) return;
      saving.value = true;
      error.value = '';
      try {
        await props.saveProfile({name:draft.name,sex_code:draft.sex_code,reported_age:age.value,self_phone:draft.self_phone,authorized:draft.authorized});
      }
      catch (cause) { error.value = cause.message || '暂时无法保存，请重试。'; }
      finally { saving.value = false; }
    };
    onMounted(load);
    return {draft, context, loading, saving, error, completed, canSave, age, load, save};
  },
  template: `
    <section class="pp-intake-page" aria-label="基本信息建档">
      <h1 class="pp-intake-step-title">基本信息建档</h1>
      <van-loading v-if="loading" vertical>正在读取资料</van-loading>
      <p v-if="error" role="alert">{{error}}</p>
      <van-button v-if="error&&!context" block type="primary" class="pp-intake-primary" @click="load">重新读取</van-button>
      <template v-if="completed">
        <p>您的基本档案已建好。</p>
        <van-button block type="primary" class="pp-intake-primary" @click="backToChat">返回对话</van-button>
      </template>
      <van-form v-else-if="context" @submit="save">
        <van-cell-group inset>
          <van-field v-model="draft.name" label="姓名" autocomplete="name" :disabled="saving" />
          <van-field label="性别"><template #input>
            <van-radio-group v-model="draft.sex_code" direction="horizontal" :disabled="saving">
              <van-radio v-for="option in context.sexOptions" :key="option" :name="option">{{option}}</van-radio>
            </van-radio-group>
          </template></van-field>
          <van-field v-model="draft.birth_date" label="出生日期" type="date" required :disabled="saving" />
          <van-cell v-if="age!==null" title="年龄" :value="age+'岁'"/>
          <van-field v-model="draft.self_phone" label="本人手机" type="tel" autocomplete="tel" :disabled="saving" />
        </van-cell-group>
        <div class="pp-intake-actions">
          <van-checkbox v-model="draft.authorized" :disabled="saving">我已核对本人资料，同意用于基本信息建档</van-checkbox>
          <van-button block type="primary" native-type="submit" class="pp-intake-primary" :loading="saving" :disabled="!canSave">{{loggedIn?'确认提交':'注册并建档'}}</van-button>
          <van-button block plain class="pp-intake-secondary" :disabled="saving" @click="backToChat">返回对话</van-button>
        </div>
      </van-form>
    </section>
  `,
};

export const PatientPreviewIntake = {
  name: 'PatientPreviewIntake',
  props: {
    patient: { type: Object, default: () => ({}) },
    fields: { type: Array, default: () => [] },
  },
  setup(props) {
    const { inject, computed, toRef } = window.Vue;
    const ctx = inject('previewContext', null);
    ctx.ui.intakeFlow??={step:0,view:'steps',review:null,records:[],selectedId:''};
    const existing=ctx.loggedIn.value?readPatientFiling(props.patient.id):null;
    if(existing&&!ctx.ui.intakeFlow.records.length)Object.assign(ctx.ui.intakeFlow,{view:'result',step:2,records:[existing],selectedId:existing.id});
    const flow=ctx.ui.intakeFlow,step=toRef(flow,'step'),nextVisible=computed(()=>flow.view!=='steps');
    const next = () => { if (step.value < 2) step.value += 1; };
    const previous = () => {
      if (flow.records.length) flow.view='result';
      else if (nextVisible.value) flow.view='steps';
      else if (step.value > 0) step.value -= 1;
    };
    const textValue = value => value === undefined || value === null || value === ''
      ? '暂无记录' : Array.isArray(value) ? value.join('、') : String(value);
    const hasValue = value => value !== undefined && value !== null && value !== '';
    const showNext=()=>{flow.review={basic:{name:props.patient.name,sex:props.patient.sex,phone:props.patient.phone},fields:props.fields.map(field=>({fieldRefId:field.fieldRefId,formId:field.formId,indicatorId:field.indicatorId,type:field.type,options:field.options,label:field.label,unit:field.unit,value:Array.isArray(field.value)?[...field.value]:field.value}))};flow.view='review';};
    const submit=()=>{if(flow.view!=='review')return;if(!ctx.loggedIn.value){ctx.go('login');return;}try{const questionnaire=readFilingQuestionnaire(props.patient.id);const row=completePatientFiling(props.patient.id,{...JSON.parse(JSON.stringify(flow.review)),questionnaire:JSON.parse(JSON.stringify(questionnaire))});flow.records=[row];flow.selectedId=row.id;flow.view='result';}catch(error){ctx.notice(error.message);}};
    const submitted=computed(()=>flow.records.find(row=>row.id===flow.selectedId)||flow.records.at(-1));
    const shown=computed(()=>flow.view==='review'?flow.review:submitted.value);
    return {
      fieldAttributes:healthFieldAttributes,flow,submitted,shown,submit,step, nextVisible, steps: INTAKE_STEPS, next, previous, textValue, hasValue,showNext,
      viewSubmitted:()=>{if(submitted.value)flow.view='submitted';},
      go: route => {if(route==='questionnaire')ctx.ui.questionnaireReturn='intake';ctx?.go?.(route);},
    };
  },
  template: `
    <section class="pp-intake-page" aria-label="对话建档">
      <header class="pp-intake-header">
        <span class="pp-intake-avatar"><van-icon name="smile-o" aria-hidden="true" /></span>
        <span class="pp-intake-header-copy"><strong>AI健康管家</strong><span>一起把已有资料核对清楚</span></span>
      </header>
      <div class="pp-intake-progress" :aria-label="'第' + (step + 1) + '步，共3步'">
        <span :data-ui-record-id="title" v-for="(title, index) in steps" :key="title" class="pp-intake-progress-part"
          :class="{'pp-intake-progress-part--active':index <= step}" aria-hidden="true"></span>
      </div>
      <div class="pp-intake-step-heading"><span class="pp-intake-step-count">{{step + 1}} / 3</span>
        <h1 class="pp-intake-step-title">{{flow.view==='result'?'建档完成':flow.view==='submitted'?'本次提交资料':steps[step]}}</h1></div>

      <template v-if="!nextVisible"><van-button data-ui-action="pi-patient-preview-intake-001" v-if="submitted" block plain type="primary" class="pp-intake-secondary" @click="viewSubmitted">查看已提交资料</van-button>
        <p class="pp-intake-bubble pp-intake-bubble--ai" aria-label="AI健康管家说">{{step === 0 ? '先看看你的基本资料，对不对？' : step === 1 ? '再一起看看已有的近况记录。' : '本次资料放在一起了，请再核对一下。'}}</p>

        <section class="pp-intake-bubble pp-intake-bubble--self" aria-label="本人的已有资料">
          <template v-if="step === 0 || step === 2">
            <h2 v-if="step === 2" class="pp-intake-data-title">基本资料</h2>
            <van-cell-group class="pp-intake-data-group" :border="false">
              <van-cell data-ui-field-id="pf-patient-preview-intake-001" data-field-source="textValue(patient.name)" title="姓名" :value="textValue(patient.name)" />
              <van-cell data-ui-field-id="pf-patient-preview-intake-002" data-field-source="textValue(patient.sex)" title="性别" :value="textValue(patient.sex)" />
              <van-cell data-ui-field-id="pf-patient-preview-intake-003" data-field-source="textValue(patient.phone)" title="联系电话" :value="textValue(patient.phone)" />
            </van-cell-group>
          </template>
          <template v-if="step === 1 || step === 2">
            <h2 v-if="step === 2" class="pp-intake-data-title pp-intake-data-title--following">近况记录</h2>
            <van-cell-group v-if="fields.length" class="pp-intake-data-group" :border="false">
              <van-cell data-field-key="field.label" data-ui-field-id="pf-patient-preview-intake-004" data-field-source="field.label" :data-ui-record-id="field.fieldRefId || field.indicatorId || index" v-for="(field, index) in fields" :key="field.fieldRefId || field.indicatorId || index" :title="field.label" :data-archive-field="field.fieldRefId || null" :data-indicator-id="field.indicatorId || null" v-bind="fieldAttributes(field,'actual','props.fields[fieldRefId]')">
                <template #value>{{textValue(field.value)}}<span v-if="hasValue(field.value) && field.unit"> {{field.unit}}</span></template>
              </van-cell>
            </van-cell-group>
            <p v-else class="pp-intake-empty">暂时没有近况记录</p>
          </template>
        </section>
        <van-button data-ui-action="pi-patient-preview-intake-002" v-if="step===0" block plain type="primary" class="pp-intake-secondary" @click="go('profile-edit')">修改基本资料</van-button>
        <van-button data-ui-action="pi-patient-preview-intake-003" v-if="step===1" block plain type="primary" class="pp-intake-secondary" @click="go('questionnaire')">修改近况记录</van-button>
        <div class="pp-intake-actions">
          <van-button data-ui-action="pi-patient-preview-intake-004" v-if="step < 2" block type="primary" class="pp-intake-primary" @click="next">继续</van-button>
          <van-button data-ui-action="pi-patient-preview-intake-005" v-else block type="primary" class="pp-intake-primary" @click="showNext">核对本次资料</van-button>
          <van-button data-ui-action="pi-patient-preview-intake-006" v-if="step > 0" block plain type="primary" class="pp-intake-secondary" @click="previous">改一下</van-button>
        </div>
      </template>

      <template v-else-if="flow.view==='review'||flow.view==='submitted'">
        <section v-if="shown" class="pp-intake-bubble pp-intake-bubble--self"><h2>基本资料</h2><van-cell data-ui-field-id="pf-patient-preview-intake-005" data-field-source="textValue(shown.basic.name)" title="姓名" :value="textValue(shown.basic.name)"/><van-cell data-ui-field-id="pf-patient-preview-intake-006" data-field-source="textValue(shown.basic.sex)" title="性别" :value="textValue(shown.basic.sex)"/><van-cell data-ui-field-id="pf-patient-preview-intake-007" data-field-source="textValue(shown.basic.phone)" title="联系电话" :value="textValue(shown.basic.phone)"/><h2>近况记录</h2><van-cell data-ui-field-id="pf-patient-preview-intake-008" data-field-source="textValue(field.value)+(hasValue(field.value)&amp;&amp;field.unit?&#x27; &#x27;+field.unit:&#x27;&#x27;)" :data-ui-record-id="field.fieldRefId||field.indicatorId" v-for="field in shown.fields" :key="field.fieldRefId||field.indicatorId" :title="field.label" :label="textValue(field.value)+(hasValue(field.value)&&field.unit?' '+field.unit:'')" :data-archive-field="field.fieldRefId" :data-indicator-id="field.indicatorId" v-bind="fieldAttributes(field,'actual','ui.intakeFlow.records.fields[fieldRefId]')"/><van-cell data-ui-field-id="pf-patient-preview-intake-009" data-field-source="shown.submittedAt" data-field-key="shown.submittedAt" v-if="flow.view==='submitted'" title="提交时间" :label="shown.submittedAt"/></section>
        <van-button data-ui-action="pi-patient-preview-intake-007" v-if="flow.view==='review'" block type="primary" class="pp-intake-primary" @click="submit">确认提交</van-button><van-button data-ui-action="pi-patient-preview-intake-008" block plain type="primary" class="pp-intake-secondary" @click="previous">{{flow.view==='submitted'?'返回':'返回原步骤'}}</van-button><van-button data-ui-action="pi-patient-preview-intake-009" v-if="flow.view==='submitted'" block plain @click="go('archive')">查看我的档案</van-button>
      </template>
      <template v-else-if="flow.view==='result'"><section class="pp-intake-next-card"><van-icon name="passed" size="44"/><van-cell data-ui-field-id="pf-patient-preview-intake-010" data-field-source="submitted?.submittedAt" title="提交时间" :label="submitted?.submittedAt"/><van-button data-ui-action="pi-patient-preview-intake-010" block type="primary" class="pp-intake-primary" @click="viewSubmitted">查看本次资料</van-button><van-button data-ui-action="pi-patient-preview-intake-011" block plain class="pp-intake-secondary" @click="go('help')">联系健康管理师</van-button><van-button data-ui-action="pi-patient-preview-intake-012" block plain class="pp-intake-secondary" @click="go('archive')">查看我的档案</van-button></section></template>
    </section>
  `,
};
