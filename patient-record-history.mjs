import {load} from './store.mjs';
import {loadDetectionPreviews,formatDetectionReading} from './patient-detection-preview-model.mjs';

const SAMPLE_CUSTOMER='mobile-diabetes-preview';
const scaleFields=[
 ['体脂率',29,'%'],['内脏脂肪等级',7,'级'],['基础代谢率（BMR）',1260,'kcal/天'],
 ['骨骼肌指数（SMI）',6.5,'kg/m²'],['肌肉量',39.5,'kg'],['BMI',23.2,'kg/m²'],
 ['腰围',80,'cm'],['臀围',95,'cm'],['腰臀比',0.84,''],['水分率',51.6,'%'],
 ['骨量',2.4,'kg'],['骨盐量',null,''],['身体年龄',62,'岁'],['体重',61,'kg'],['身高',162,'cm'],
];
const scalePreview={id:'scale-20261124',deviceType:'scale',deviceName:'体脂秤',deviceId:'SCALE-0001',model:'S-01',date:'2026-11-24',source:'体脂秤',values:scaleFields.map(([key,value,unit])=>({key,value,unit}))};
const deviceSamples=[
 {id:'ring-20261026',deviceType:'ring',deviceName:'智能戒指',deviceId:'RING-0001',model:'R-01',date:'2026-10-26 07:40',source:'本人设备资料（演示）',values:[{key:'昨日步数',value:5620,unit:'步'},{key:'昨晚睡眠',value:6.8,unit:'小时'}]},
 {id:'ring-20261025',deviceType:'ring',deviceName:'智能戒指',deviceId:'RING-0001',model:'R-01',date:'2026-10-25 07:35',source:'本人设备资料（演示）',values:[{key:'昨日步数',value:6080,unit:'步'},{key:'昨晚睡眠',value:7.1,unit:'小时'}]},
 {id:'watch-20261026',deviceType:'watch',deviceName:'智能手表',deviceId:'WATCH-0001',model:'W-01',date:'2026-10-26 08:00',source:'历史设备资料（演示）',values:[{key:'昨日步数',value:5800,unit:'步'},{key:'昨晚睡眠',value:7,unit:'小时'}]},
];
const typeOf=row=>{const text=[row.deviceType,row.deviceName,row.source].join(' ');return /scale|体脂秤/.test(text)?'scale':/ring|戒指/.test(text)?'ring':/watch|手表/.test(text)?'watch':'band';};
export function patientDeviceDisplayRows(customerId,deviceType=''){
 const customer=load().patients.find(row=>row.id===customerId);
 const rows=(customer?.deviceSamples||[]).map((row,index)=>{const device=customer.devices?.find(item=>item.id===row.deviceId);return {...row,id:row.id||'device-record-'+index,deviceName:device?.name||row.deviceName||'已有设备',model:device?.model||row.model||'型号未记录'};});
 const samples=customerId===SAMPLE_CUSTOMER?deviceSamples.filter(row=>!rows.some(saved=>typeOf(saved)===row.deviceType)):[];
 return [...rows,...samples].filter(row=>!deviceType||typeOf(row)===deviceType);
}
export function patientScalePreviewRows(customerId){
 const rows=patientDeviceDisplayRows(customerId,'scale');
 return rows.length||customerId!==SAMPLE_CUSTOMER?rows:[scalePreview];
}
function constitutionRows(customerId){
 const saved=loadDetectionPreviews(window.localStorage,customerId).filter(row=>row.kind==='constitution').map(row=>({...row,title:row.name,date:row.createdAt?.slice(0,10),source:'已有体质资料（演示）',body:'沿用已保存资料中的原有文字，本页不作体质判定。'}));
 if(saved.length||customerId!==SAMPLE_CUSTOMER)return saved;
 return [{id:'constitution-record-20261022',title:'体质资料记录',date:'2026-10-22',source:'第三方资料（演示）',fields:{primaryType:'平和质',secondaryTypes:[]},body:'原报告文字示例：主要体质记录为平和质，兼有体质未记录。此处仅展示已有报告的文字与来源，不重新评分或判定。'}];
}
export const PatientRecordHistory={
 props:{route:{type:String,required:true}},
 setup(props){
  const {computed,inject,unref}=window.Vue,ctx=inject('previewContext');
  const kind=computed(()=>props.route.split('/')[1]),recordId=computed(()=>decodeURIComponent(props.route.split('/')[2]||''));
  const rows=computed(()=>{
   const id=unref(ctx.patient).id;
   if(kind.value!=='device')return constitutionRows(id);
   return recordId.value===scalePreview.id&&unref(ctx.loggedIn)?patientScalePreviewRows(id):patientDeviceDisplayRows(id);
  });
  const selected=computed(()=>rows.value.find(row=>row.id===recordId.value));
  const title=computed(()=>kind.value==='device'?'健康设备记录':'体质资料记录');
  const summary=row=>(row.values||[]).map(item=>item.key+' '+formatDetectionReading(item)).join(' · ');
  return {kind,recordId,rows,selected,title,summary,formatDetectionReading,go:ctx.go};
 },
 template:`<section class="pp-card"><h1>{{title}}</h1><p class="pp-muted">已有资料与历史记录 · 演示内容</p></section>
 <template v-if="!recordId"><section v-for="row in rows" :key="row.id" class="pp-card"><h2>{{row.title||row.deviceName}}</h2><van-cell title="记录时间" :value="row.date"/><van-cell title="来源" :label="row.source"/><van-cell v-if="kind==='device'" title="采集内容" :label="summary(row)"/><van-cell v-else title="原报告记载" :value="row.fields?.primaryType||'未记录'"/><van-button block plain type="primary" @click="go('report/'+kind+'/'+encodeURIComponent(row.id))">{{kind==='device'?'查看采集明细':'查看资料原文'}}</van-button></section><van-empty v-if="!rows.length" description="暂无本人记录"/></template>
 <section v-else-if="selected" class="pp-card"><h2>{{selected.title||selected.deviceName}}</h2><van-cell title="记录时间" :value="selected.date"/><van-cell title="来源" :label="selected.source"/><template v-if="kind==='device'"><van-cell title="设备名称" :value="selected.deviceName"/><van-cell title="设备编号" :value="selected.deviceId"/><van-cell title="型号" :value="selected.model"/><h2>采集明细</h2><van-cell v-for="(item,index) in selected.values" :key="index" :title="item.key" :value="formatDetectionReading(item)"/></template><template v-else><van-cell title="主要体质（原报告）" :value="selected.fields?.primaryType||'未记录'"/><van-cell title="兼有体质（原报告）" :value="selected.fields?.secondaryTypes?.join('、')||'未记录'"/><h2>报告原文（演示）</h2><p>{{selected.body}}</p><van-image v-if="selected.photo" :src="selected.photo" width="100%" alt="已有体质资料图片"/></template></section>
 <van-empty v-else description="未找到该记录"/><van-button v-if="recordId" block plain type="primary" @click="go('report/'+kind)">返回{{title}}</van-button><van-button block plain @click="go('reports')">返回报告列表</van-button>`
};
