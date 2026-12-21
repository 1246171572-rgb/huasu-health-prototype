import {PatientBrowserIntake} from './intake-browser-form.mjs';

export const PatientAccountView={
  components:{PatientBrowserIntake},
  props:{mode:{type:String,required:true},initialPhone:{type:String,default:''}},
  emits:['login','registered','switch-mode'],
  setup(props,{emit}){
    const phone=window.Vue.ref(props.initialPhone);
    const phoneRules=[{pattern:/^1\d{10}$/,message:'请核对本人电话'}];
    const submit=()=>emit('login',{phone:phone.value.trim()});
    return {phone,phoneRules,submit};
  },
  template:`<section class="patient-account-view" :aria-label="mode==='register'?'注册账号':'登录'">
    <template v-if="mode==='login'">
      <section class="patient-account-card pp-card">
        <h1>欢迎回来</h1>
        <van-form @submit="submit">
          <van-cell-group :border="false" inset>
            <van-field v-model="phone" name="phone" label="手机号" label-align="top" type="tel" inputmode="tel" autocomplete="tel" maxlength="11" required :rules="phoneRules" />
          </van-cell-group>
          <van-button block round type="primary" native-type="submit">进入账号</van-button>
        </van-form>
      </section>
      <van-button block round plain type="primary" @click="$emit('switch-mode','register')">还没有账号，去注册</van-button>
    </template>
    <template v-else>
      <patient-browser-intake form-id="basic_profile" registration @saved="$emit('registered',$event)" />
      <van-button plain type="primary" class="patient-account-switch" @click="$emit('switch-mode','login')">已有账号，去登录</van-button>
    </template>
  </section>`,
};
