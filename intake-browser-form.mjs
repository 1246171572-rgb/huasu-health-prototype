import {browserIntake} from './intake-browser-client.mjs';
import {browserSupplementVisible,emptyValue,storedBrowserAnswers} from './intake-browser-contract.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';
import {mobileShowcaseHistory} from './patient-li-shufen-mock.mjs';
import {baselineHistoryGroup,baselinePatientHistoryFields} from './baseline-form-definition.mjs';
import {showcaseBaselineView} from './baseline-display-fixtures.mjs';
import {ageFromBirthDate} from './profile-birth-date.mjs';

export const PatientBrowserIntake={
  props:{formId:{type:String,required:true},customer:Object,staffAccountId:String,readonly:Boolean,readonlyWhenCompleted:Boolean,hiddenDirection:String,profileView:Boolean,registration:Boolean,returnLabel:{type:String,default:'返回对话'}},emits:['saved','return','fill'],
  setup(props,{emit,expose}){
    const {ref,reactive,computed,inject,nextTick}=window.Vue;
    const baseline=props.formId==='disease_baseline';
    const preview=inject('previewContext',null);
    const owner=()=>props.customer||preview?.patient?.value;
    const customerId=props.customer?.id;
    const databaseOnly=baseline&&owner()?.sourcePatientId&&!browserIntake.patient(owner().id);
    const current=databaseOnly
      ? {definition:browserIntake.definition('disease_baseline',owner().id),revision:0,answers:[],status:'not_submitted',locked:true}
      : baseline?browserIntake.readBaseline(customerId):{definition:browserIntake.definition('basic_profile'),revision:0,answers:[]};
    const effectiveReadonly=computed(()=>props.readonly||!!current.locked||props.readonlyWhenCompleted&&current.status==='completed');
    const emptyBaseline=baseline&&props.profileView&&current.status==='not_submitted'
      &&current.answers.every(({value,supplements=[]})=>emptyValue(value)&&supplements.every(part=>emptyValue(part.value)));
    const canFillBaseline=baseline&&props.profileView&&!current.locked;
    const fillLabel=current.status==='draft'?'继续填写基线档案':current.status==='completed'?'修改基线档案':'填写基线档案';
    if(props.readonly&&!baseline)current.answers=storedBrowserAnswers(current.definition,browserIntake.patient(browserIntake.currentId()));
    const definition=ref(current.definition),error=ref(''),busy=ref(false),authorized=ref(false),revision=ref(current.revision);
    const liShufenBaseline=baseline&&current.receipt?.record_ref==='mobile-showcase-baseline';
    const compact=baseline&&effectiveReadonly.value&&(liShufenBaseline||owner()?.id===MOBILE_SHOWCASE_ID||Boolean(current.overview));
    const section=ref(''),top=ref(null);
    const values=reactive(Object.fromEntries(current.definition.fields.map(f=>[f.id,current.answers.find(a=>a.field_id===f.id)?.value??(f.type==='multiselect'?[]:'')])));
    const birthDate=current.definition.fields.find(field=>field.parameter==='birth_date');
    const age=computed(()=>ageFromBirthDate(values[birthDate?.id]));
    const parts=reactive(Object.fromEntries(current.definition.fields.map(f=>[f.id,Object.fromEntries(f.supplements.map(p=>[p.id,current.answers.find(a=>a.field_id===f.id)?.supplements?.find(v=>v.id===p.id)?.value??(p.type==='multiselect'?[]:'')]))])));
    const overview=baseline&&(liShufenBaseline||current.overview||owner()?.id===MOBILE_SHOWCASE_ID)?(current.overview||showcaseBaselineView(owner(),definition.value.fields,values)):null;
    if(overview)for(const field of overview.fields)if(!(field.id in values))values[field.id]=overview.values[field.id]??'';
    const groups=computed(()=>{
      const fields=(overview?.fields||definition.value.fields).map(field=>({...field,supplements:field.supplements||[]}));
      const customer=owner();
      const patient=customer?.id===MOBILE_SHOWCASE_ID?mobileShowcaseHistory:current.locked?null:customer;
      const history=baseline?baselinePatientHistoryFields(fields,patient,definition.value.fields):[];
      for(const field of fields)parts[field.id]??={};
      const historyIds=new Set(history.map(f=>f.id));
      const rest=fields.filter(f=>!historyIds.has(f.id)&&(!props.hiddenDirection||f.directionId!==props.hiddenDirection));
      const sections=[...new Set(rest.map(f=>f.group))].map(label=>({label,fields:rest.filter(f=>f.group===label)}));
      return baseline?[{label:baselineHistoryGroup,fields:history},...sections]:sections;
    });
    const detail=computed(()=>groups.value.find(group=>group.label===section.value));
    const diseaseCards=computed(()=>groups.value.filter(group=>group.fields[0]?.directionId));
    const valueFor=field=>{
      if(field.displayOnly)return field.value;
      const value=overview?.values[field.id]??values[field.id];
      return [Array.isArray(value)?value.join('、'):value,field.unit].filter(value=>value!==undefined&&value!==null&&value!=='').join(' ');
    };
    const openSection=label=>{section.value=label;nextTick(()=>top.value.scrollIntoView({block:'start'}));};
    const closeDetail=()=>{
      if(!section.value)return false;
      section.value='';
      return true;
    };
    expose({closeDetail});
    function save(draft=false){
      if(effectiveReadonly.value||busy.value)return;busy.value=true;error.value='';
      try{
        if(overview){
          const normalized=value=>String(value||'').replace(/[\s/／]/g,'');
          for(const field of definition.value.fields){
            const display=overview.fields.find(item=>item.indicatorId&&item.indicatorId===field.indicatorId||[item.label,item.source?.field].some(label=>normalized(label)===normalized(field.label)));
            if(display)values[field.id]=values[display.id];
          }
        }
        const args={version:definition.value.version,revision:revision.value,request_id:crypto.randomUUID(),
          answers:definition.value.fields.map(f=>({field_id:f.id,value:values[f.id],unit:f.unit||'',supplements:f.supplements.filter(p=>browserSupplementVisible(p,values[f.id])).map(p=>({id:p.id,value:parts[f.id][p.id]}))}))};
        const receipt=baseline?browserIntake.saveBaseline({...args,draft,customerId,staffAccountId:props.staffAccountId}):browserIntake.saveProfile({...args,authorized:authorized.value});
        emit('saved',receipt);
      }catch(cause){error.value=cause.message;}finally{busy.value=false;}
    }
    return {definition,groups,values,parts,visible:browserSupplementVisible,error,busy,authorized,baseline,age,effectiveReadonly,
      emptyBaseline,canFillBaseline,fillLabel,compact,section,top,detail,diseaseCards,valueFor,openSection,save,back:()=>{if(!closeDetail())emit('return');}};
  },
  template:`<section class="pp-intake-page"><h1 v-if="!registration&&!emptyBaseline" v-show="!compact||detail" ref="top" class="pp-intake-step-title">{{section||definition.name}}</h1>
    <p v-if="error" role="alert">{{error}}</p>
    <section v-if="emptyBaseline" class="pp-card pp-baseline-empty">
      <van-empty description="尚未填写基线档案" :image-size="64">
        <template #image><span class="pp-baseline-empty-icon" aria-hidden="true"><van-icon name="records-o" size="32"/></span></template>
      </van-empty>
      <van-button v-if="canFillBaseline" block round type="primary" @click="$emit('fill')">{{fillLabel}}</van-button>
      <van-button v-else block round plain type="primary" @click="back">{{returnLabel}}</van-button>
    </section>
    <template v-else-if="compact">
      <div class="pp-baseline-overview" v-if="!detail">
        <section class="pp-card pp-baseline-summary">
          <h2>健康诉求与病史</h2>
          <van-cell v-for="field in groups[0].fields" :key="field.id" :title="field.label" :label="valueFor(field)"/>
          <van-cell title="补充健康情况" is-link @click="openSection('补充健康情况')"/>
        </section>
        <div class="pp-baseline-disease-list" aria-label="病种指标">
          <van-cell v-for="group in diseaseCards" :key="group.label" class="pp-baseline-disease" :title="group.label" is-link @click="openSection(group.label)"/>
        </div>
      </div>
      <section v-else class="pp-card pp-baseline-metrics">
        <van-cell v-for="field in detail.fields" :key="field.id" :title="field.label" :value="valueFor(field)"/>
      </section>
      <van-button v-if="canFillBaseline&&!detail" block round type="primary" @click="$emit('fill')">{{fillLabel}}</van-button>
      <van-button block plain @click="back">{{detail?'返回基线档案':returnLabel}}</van-button>
    </template>
    <template v-else-if="effectiveReadonly">
      <van-button v-if="canFillBaseline" class="pp-baseline-fill" block round type="primary" @click="$emit('fill')">{{fillLabel}}</van-button>
      <template v-for="group in groups" :key="group.label">
        <h2 v-if="baseline">{{group.label}}</h2><van-cell v-for="field in group.fields" :key="field.id" :title="field.label" :value="field.displayOnly?field.value:Array.isArray(values[field.id])?values[field.id].join('、'):String(values[field.id]??'')"/>
      </template><van-button block plain @click="back">{{returnLabel}}</van-button>
    </template>
    <van-form v-else :class="{'patient-basic-info-fields':!baseline,'patient-registration-form':registration}" @submit="save(false)"><section v-for="group in groups" :key="group.label" class="pp-card">
      <h2 v-if="!registration">{{group.label}}</h2><van-cell-group :border="false">
      <template v-for="field in group.fields" :key="field.id">
        <van-field v-if="field.displayOnly" :label="field.label" :model-value="field.value" label-align="top" readonly/>
        <van-field v-else-if="field.type==='select'" :label="field.label" :required="field.required" label-align="top"><template #input><van-radio-group v-model="values[field.id]" direction="horizontal"><van-radio v-for="option in field.options" :key="option" :name="option">{{option}}</van-radio></van-radio-group></template></van-field>
        <van-field v-else-if="field.type==='multiselect'" :label="field.label" :required="field.required" label-align="top"><template #input><van-checkbox-group v-model="values[field.id]" direction="horizontal"><van-checkbox v-for="option in field.options" :key="option" :name="option">{{option}}</van-checkbox></van-checkbox-group></template></van-field>
        <van-field v-else v-model="values[field.id]" :name="field.id" :aria-label="field.label" :label="field.label" :required="field.required" label-align="top" :type="['self_phone','contact_phone'].includes(field.parameter)?'tel':field.parameter==='birth_date'?'date':field.type==='textarea'?'textarea':field.type==='number'?'number':'text'" :autocomplete="registration&&field.parameter==='self_phone'?'tel':undefined"><template v-if="field.unit" #right-icon>{{field.unit}}</template></van-field>
        <van-cell v-if="field.parameter==='birth_date'&&age!==null" title="年龄" :value="age+'岁'"/>
        <template v-for="part in field.supplements" :key="part.id"><van-field v-if="visible(part,values[field.id])" v-model="parts[field.id][part.id]" :name="field.id+'::'+part.id" :label="part.label" :aria-label="part.label" :required="part.required" label-align="top" :type="part.type==='textarea'?'textarea':part.type==='number'?'number':'text'"><template v-if="part.type==='select'||part.type==='multiselect'" #input><select v-model="parts[field.id][part.id]" :multiple="part.type==='multiselect'"><option value="">请选择</option><option v-for="option in part.options" :key="option" :value="option">{{option}}</option></select></template><template v-if="part.unit" #right-icon>{{part.unit}}</template></van-field></template>
      </template></van-cell-group></section>
      <van-checkbox v-if="!baseline" v-model="authorized">我已核对本人资料，<span class="pp-intake-consent-purpose">同意用于基本信息建档</span></van-checkbox>
      <div class="pp-intake-actions"><van-button v-if="baseline" block plain type="primary" native-type="button" :disabled="busy" @click="save(true)">暂存</van-button>
      <van-button block :round="registration" type="primary" native-type="submit" :disabled="busy">{{baseline?'提交':'注册并建档'}}</van-button>
      <van-button v-if="!registration" block plain native-type="button" @click="back">{{returnLabel}}</van-button></div>
    </van-form></section>`
};
