import {createBrowserIntakeStore} from './intake-browser-store.mjs';
import {load,save} from './store.mjs';

const intake = createBrowserIntakeStore({read:load,write:save});

export const ProfessionalProxyIntake = {
 props:{account:{type:Object,required:true}},
 emits:['saved','cancel'],
 setup(props,{emit}) {
  const {reactive,ref} = window.Vue;
  const definition = intake.definition('basic_profile');
  const values = reactive(Object.fromEntries(definition.fields.map(field => [field.id,''])));
  const authorized = ref(false), error = ref(''), requestId = crypto.randomUUID();
  const inputType = field => field.parameter === 'self_phone' ? 'tel' : field.type;
  function submit() {
   error.value = '';
   const answers = definition.fields.map(field => ({field_id:field.id,value:String(values[field.id]).trim()}));
   try {
    const receipt = intake.saveProfile({answers,version:definition.version,request_id:requestId,
     authorized:authorized.value,staffAccountId:props.account.id});
    emit('saved',receipt.customerId);
   } catch (cause) {
    error.value = cause.message;
   }
  }
  return {definition,values,authorized,error,inputType,submit};
 },
 template:`<section class="hv-intake">
  <h1>代客建档</h1>
  <van-form @submit="submit">
   <section class="hv-card">
    <h2>基本信息</h2>
    <template v-for="field in definition.fields" :key="field.id">
     <van-field v-if="field.type==='select'" :label="field.label" :required="field.required" label-align="top">
      <template #input><van-radio-group v-model="values[field.id]" direction="horizontal" role="radiogroup" :aria-label="field.label">
       <van-radio v-for="option in field.options" :key="option" :name="option">{{option}}</van-radio>
      </van-radio-group></template>
     </van-field>
     <van-field v-else v-model="values[field.id]" :name="field.id" :type="inputType(field)" :label="field.label"
      :aria-label="field.label" :aria-required="field.required" :required="field.required" label-align="top"/>
    </template>
    <van-cell title="负责健康管家" :value="account.name"/>
   </section>
   <van-checkbox v-model="authorized">已取得客户本人同意，并核对建档资料</van-checkbox>
   <p v-if="error" class="hv-intake-error" role="alert">{{error}}</p>
   <div class="hv-intake-actions">
    <van-button block type="primary" native-type="submit">保存档案</van-button>
    <van-button block plain native-type="button" @click="$emit('cancel')">取消</van-button>
   </div>
  </van-form>
 </section>`
};
