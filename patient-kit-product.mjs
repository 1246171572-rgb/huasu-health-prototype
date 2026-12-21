// Example product presentation only. Purchase, payment and testing stay with the external provider.
export const PATIENT_KIT_PRODUCTS=Object.freeze({
 cancer:{projectId:'cancer',project:'癌筛检测',name:'凯瑞斯癌筛样本采集试剂盒',price:199,image:'assets/patient-preview/kit-cancer.svg',spec:'1人份／盒',description:'用于整理外部癌筛检测项目的样本采集用品。',materials:['采样容器 1套','样本密封袋 1个','样本信息标签 1张','纸质说明书 1份','回寄包装 1套'],provider:'凯瑞斯合作供应方',operator:'合作检测机构／互联网医院',sampling:'按承接机构确认的采样方式及盒内说明准备。需要到店采样时，由承接机构另行安排。',report:'原报告由承接机构提供；取得后可在“上传报告”保存本人资料。'},
 gut:{projectId:'gut',project:'肠胃检测',name:'凯瑞斯肠胃样本采集试剂盒',price:159,image:'assets/patient-preview/kit-gut.svg',spec:'1人份／盒',description:'收纳外部肠胃检测项目所需的样本采集用品。',materials:['采样容器 1套','独立密封袋 1个','样本信息标签 1张','纸质说明书 1份','回寄包装 1套'],provider:'凯瑞斯合作供应方',operator:'合作检测机构／互联网医院',sampling:'购买前向承接机构核对采样准备和寄送要求，取得用品后按其说明使用。',report:'承接机构提供原报告；可下载原件，再从“上传报告”加入本人健康资料。'},
 cardio:{projectId:'cardio',project:'心血管检测',name:'凯瑞斯心血管样本采集试剂盒',price:259,image:'assets/patient-preview/kit-cardio.svg',spec:'1人份／盒',description:'展示外部心血管检测项目配套的采样用品。',materials:['机构使用的采样材料 1套','样本密封袋 1个','样本信息标签 1张','纸质说明书 1份','样本运输包装 1套'],provider:'凯瑞斯合作供应方',operator:'合作检测机构／互联网医院',sampling:'由承接机构说明采样地点、时间及准备事项；需专业人员采样的项目在其服务地点完成。',report:'在承接机构查看和取得原报告；本人可将原件添加到健康资料，不在本页生成检测结果。'},
});
function ensureKitStyles(){
 if(document.querySelector('link[data-patient-kit-ui]'))return;
 const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./patient-kit-product.css?v=20261107-kit1',import.meta.url).href;link.dataset.patientKitUi='';document.head.append(link);
}
export const PatientKitProduct={
 name:'PatientKitProduct',props:{projectId:{type:String,required:true}},
 setup(props){
  const {computed,inject,ref,watch}=window.Vue,ctx=inject('previewContext',null);
  ensureKitStyles();
  const kit=computed(()=>PATIENT_KIT_PRODUCTS[props.projectId]||null),panel=ref('');
  const money=value=>'¥'+Number(value).toFixed(2),go=route=>{panel.value='';ctx?.go?.(route);};
  watch(()=>props.projectId,()=>{panel.value='';});
  return {kit,panel,money,go};
 },
 template:`<section v-if="kit" class="pk-product" :data-kit-project="kit.projectId">
  <div class="pk-section-heading"><h2>对应试剂盒</h2></div>
  <button data-ui-action="pi-patient-kit-product-001" class="pk-product-card" @click="panel='product'" :aria-label="'查看'+kit.name+'详情'"><img :src="kit.image" :alt="kit.name+'包装'" width="640" height="420"/><span class="pk-card-copy"><strong>{{kit.name}}</strong><span>{{kit.spec}}</span><span class="pk-price">{{money(kit.price)}} </span><span class="pk-card-link">商品详情 <van-icon name="arrow"/></span></span></button>
  <div class="pk-card-meta"><span>提供方：{{kit.provider}}</span><span>购买与检测由外部承接方办理</span></div><van-button data-ui-action="pi-patient-kit-product-002" block plain type="primary" @click="panel='purchase'">查看购买入口</van-button>
  <van-popup data-ui-dialog-id="pd-patient-kit-product-001" :show="Boolean(panel)" @update:show="!$event&&(panel='')" position="bottom" round closeable class="pk-sheet">
   <template v-if="panel==='product'"><img class="pk-hero" :src="kit.image" :alt="kit.name+'包装'" width="640" height="420"/><h1>{{kit.name}}</h1><p class="pk-price">{{money(kit.price)}} <small>{{kit.spec}}</small></p><p>{{kit.description}}</p><van-cell-group><van-cell data-ui-field-id="pf-patient-kit-product-001" data-field-source="kit.project" data-field-key="kit.project" title="对应项目" :value="kit.project"/><van-cell data-ui-field-id="pf-patient-kit-product-002" data-field-source="kit.spec" data-field-key="kit.spec" title="商品规格" :value="kit.spec"/><van-cell data-ui-field-id="pf-patient-kit-product-003" data-field-source="kit.provider" data-field-key="kit.provider" title="提供方" :label="kit.provider"/><van-cell data-ui-field-id="pf-patient-kit-product-004" data-field-source="kit.operator" data-field-key="kit.operator" title="服务承接方" :label="kit.operator"/></van-cell-group><h2>盒内材料</h2><ul class="pk-materials"><li :data-ui-record-id="item" v-for="item in kit.materials" :key="item"><van-icon name="passed"/>{{item}}</li></ul><h2>采样说明</h2><p>{{kit.sampling}}</p><h2>报告怎么回来</h2><p>{{kit.report}}</p><p class="pk-note">具体商品、包装、材料与价格以承接方说明为准。</p><div class="pk-actions"><van-button data-ui-action="pi-patient-kit-product-003" block type="primary" @click="panel='purchase'">前往购买说明</van-button><van-button data-ui-action="pi-patient-kit-product-004" block plain @click="panel=''">返回检测项目</van-button></div></template>
   <template v-else-if="panel==='purchase'"><div class="pk-purchase-title"><van-icon name="shop-o"/><h1>外部购买说明</h1></div><div class="pk-purchase-item"><img :src="kit.image" :alt="kit.name+'包装'" width="160" height="105"/><div><strong>{{kit.name}}</strong><p>{{kit.spec}} · {{money(kit.price)}}</p></div></div><van-cell-group><van-cell data-ui-field-id="pf-patient-kit-product-005" data-field-source="kit.project" data-field-key="kit.project" title="购买项目" :value="kit.project"/><van-cell data-ui-field-id="pf-patient-kit-product-006" data-field-source="kit.operator" data-field-key="kit.operator" title="购买承接方" :label="kit.operator"/><van-cell title="购买入口" value="待配置"/></van-cell-group><ol class="pk-purchase-steps"><li>向承接方确认商品、采样要求和价格。</li><li>在承接方自己的平台下单、付款及办理检测。</li><li>取得原报告后，可回到这里添加本人资料。</li></ol><p class="pk-note">当前未配置该商品的购买链接。涉及医疗服务时，前往互联网医院自己的系统，由院方真人医生接手。</p><div class="pk-actions"><van-button data-ui-action="pi-patient-kit-product-005" block type="primary" @click="go('hospital')">查看外部院方入口</van-button><van-button data-ui-action="pi-patient-kit-product-006" block plain type="primary" @click="go('help')">联系健康管家了解购买</van-button><van-button data-ui-action="pi-patient-kit-product-007" block plain @click="panel='product'">返回商品详情</van-button></div></template>
  </van-popup>
 </section>`,
};
