import {healthFieldAttributes} from './health-field-contract.mjs';
import {readApprovedBrowserPlan} from './browser-personal-plan.mjs';
import {patientCarePackageFor,patientCarePlanFor} from './patient-care-current-plan.mjs';
import {PatientCareApprovedDetails} from './patient-care-approved-details.mjs';
import {localPlanDate} from './pc-client-execution-plan-model.mjs';
import {packagesFor,usedCount,remainingCount,planReviewFor} from './plan-service-packages.mjs';
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
import {CareApprovedIcon} from './patient-care-approved-icon.mjs?v=20261106-blue-details';
import {indicatorsForPatient} from './patient-preview-indicators.mjs';
import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';
import {followupActualTime,patientFollowupRecords,readPatientPcSchedules} from './patient-plan-schedules-model.mjs';

export const NURTURE_ROUTES=['care-package','care-service-records'];
export const NURTURE_TITLES={'care-package':'我的服务包','care-service-records':'服务使用记录'};
export const NURTURE_SECTIONS=[
 {id:'04',label:'生活干预',art:'leaf'},
 {id:'05',label:'运动干预',art:'movement'},
 {id:'06',label:'心理支持',art:'heart'},
 {id:'07',label:'非医疗调理',art:'bowl'},
 {id:'08',label:'用药提醒',art:'medication'},
 {id:'09',label:'健康教育',art:'book'},
];
const dayNumber=value=>Date.parse(value+'T00:00:00Z')/86400000;
export function careTimeProgress(start,end,today){
 const first=dayNumber(start),last=dayNumber(end),now=dayNumber(today);
 if(![first,last,now].every(Number.isFinite)||last<first)return null;
 const total=last-first+1,elapsed=Math.max(0,Math.min(total,now-first+1));
 return {total,elapsed,remaining:total-elapsed,percentage:elapsed/total*100};
}
const shortDate=value=>value?Number(value.slice(5,7))+'月'+Number(value.slice(8,10))+'日':'';
const dotDate=value=>String(value||'').replaceAll('-','.');
export const planVersionLabel=value=>value?'V'+String(value).replace(/^v/i,''):'';
const curveAtX=x=>{
 const segments=[[[20,78],[80,62],[126,83],[194,71]],[[194,71],[262,59],[300,60],[348,73]],[[348,73],[396,86],[420,78],[452,73]]];
 const points=segments.find(segment=>x<=segment[3][0])||segments.at(-1);
 const at=(t,axis)=>((1-t)**3*points[0][axis]+3*(1-t)**2*t*points[1][axis]+3*(1-t)*t*t*points[2][axis]+t**3*points[3][axis]);
 let low=0,high=1;for(let i=0;i<24;i++){const mid=(low+high)/2;if(at(mid,0)<x)low=mid;else high=mid;}
 return at((low+high)/2,1);
};

// A read-only projection of the existing personal plan, purchases and usage records.
// No purchase, appointment, redemption, medical service or reward is created here.
export const PatientPreviewNurture={
 name:'PatientPreviewNurture',components:{CareReferenceArt:CareApprovedIcon,CareApprovedIcon,PatientCareApprovedDetails},
 props:{route:{type:String,default:'management'},chatActions:Boolean},
 setup(props){
  const {inject,computed,unref,ref,onMounted,onUnmounted}=window.Vue;
  const ctx=inject('previewContext'),go=target=>ctx.go(target);
  const patient=computed(()=>unref(ctx.patient)||{});
  const revision=ref(0),refresh=()=>revision.value++;
  onMounted(()=>{window.addEventListener('focus',refresh);window.addEventListener('storage',refresh);});
  onUnmounted(()=>{window.removeEventListener('focus',refresh);window.removeEventListener('storage',refresh);});
  const parts=computed(()=>props.route.split('/')),primary=computed(()=>parts.value[0]);
  const loggedIn=computed(()=>Boolean(unref(ctx.loggedIn)));
  const currentPlan=computed(()=>{revision.value;return loggedIn.value?patientCarePlanFor(patient.value.id,patient.value):null;});
  const currentPackage=computed(()=>loggedIn.value?patientCarePackageFor(patient.value.id,patient.value):null);
  const purchases=computed(()=>{
   revision.value;
   if(!loggedIn.value)return [];
   return currentPackage.value?[currentPackage.value]:packagesFor(patient.value.id);
  });
  const plan=computed(()=>{
   revision.value;
   return loggedIn.value?(currentPlan.value||readApprovedBrowserPlan(patient.value.id)):null;
  });
  const activePackage=computed(()=>{
   const requested=parts.value[1]?decodeURIComponent(parts.value[1]):'';
   return requested?purchases.value.find(item=>item.id===requested):currentPackage.value||purchases.value.find(item=>item.validFrom===plan.value?.start&&item.validUntil===plan.value?.end);
  });
  const ownPlan=computed(()=>Boolean(plan.value));
  const metricFields=PATIENT_FULL_CASE.chapters.flatMap(c=>c.groups.flatMap(g=>g.fields));
  const currentMetrics=[
   ['糖化血红蛋白（HbA1c）','糖化血红蛋白'],['空腹血糖','空腹血糖'],['餐后血糖','餐后2小时血糖'],
  ].flatMap(([source,label])=>{
   const field=metricFields.filter(f=>f.label===source&&f.roles?.target).sort((a,b)=>b.date.localeCompare(a.date))[0];
   return field?[{...field,label}]:[];
  });
  const metrics=computed(()=>{
   if(currentPlan.value?.patientId===MOBILE_SHOWCASE_ID)return currentMetrics;
   if(currentPlan.value)return indicatorsForPatient(patient.value).map(row=>({...row,indicatorId:row.id}));
   if(!plan.value)return [];
   const items=new Map();
   for(const section of plan.value.sections)for(const group of section.groups)for(const field of group.fields){
    if(field.indicatorId&&field.target!=null&&field.target!==''&&!items.has(field.indicatorId)){
     items.set(field.indicatorId,{...field,roles:{target:{value:field.target,unit:field.unit}}});
    }
   }
   return [...items.values()].slice(0,3);
  });
  const isCurrentPackage=computed(()=>Boolean(currentPackage.value&&activePackage.value===currentPackage.value));
  const packageName=computed(()=>activePackage.value
   ? (isCurrentPackage.value||activePackage.value.name.endsWith('服务包')?activePackage.value.name:activePackage.value.name+'服务包') : '');
  const today=computed(()=>plan.value?localPlanDate(new Date()):ctx.ui.checkinDaily.date);
  const previousFollowup=computed(()=>{
   revision.value;
   if(currentPlan.value?.patientId===MOBILE_SHOWCASE_ID)return null;
   if(currentPlan.value?.cycleId){
    return readPatientPcSchedules(patient.value.id).followup.flatMap(row=>patientFollowupRecords(row,patient.value.id)
     .map(record=>({...record,actualStart:followupActualTime(record),routeId:row.id}))).sort((a,b)=>b.actualStart.localeCompare(a.actualStart))[0]||null;
   }
   return [...(planReviewFor(patient.value.id)?.followups||[])].filter(row=>row.actualStart&&row.actualStart.slice(0,10)<=today.value).sort((a,b)=>b.actualStart.localeCompare(a.actualStart))[0]||null;
  });
  const nextFollowup=computed(()=>currentPlan.value?.cycleId
   ?currentPlan.value.plans[1].schedule.find(row=>row.date>=today.value)?.date
   :plan.value?.review);
  const progress=computed(()=>careTimeProgress(plan.value?.start,plan.value?.end,today.value));
  const packageProgress=computed(()=>activePackage.value?careTimeProgress(activePackage.value.validFrom,activePackage.value.validUntil,today.value):null);
  const markerX=computed(()=>20+Math.max(0,Math.min(1,progress.value?.percentage/100||0))*432);
  const markerY=computed(()=>curveAtX(markerX.value));
  const timelinePath='M20 78 C80 62 126 83 194 71 S300 60 348 73 S420 78 452 73';
  const packageRoute=computed(()=>activePackage.value?'care-package/'+encodeURIComponent(activePackage.value.id):'');
  const openPackage=()=>{if(packageRoute.value)go(packageRoute.value);};
  const itemRecords=computed(()=>activePackage.value?.items?.find(item=>item.id===decodeURIComponent(parts.value[2]||'')));
  const openRecords=item=>go('care-service-records/'+encodeURIComponent(activePackage.value.id)+'/'+encodeURIComponent(item.id));
  const itemArt=item=>item.id.endsWith('-nutrition')?'service-bowl':item.id.endsWith('-lifestyle')?'service-movement':'service-heart';
  const popup=ref('');
  const openSection=section=>go('plan/execution/module/'+section.id);
  const requestBooking=async()=>{
   const pack=activePackage.value;if(!pack||isCurrentPackage.value)return;
   const expired=pack.status==='已完成'||pack.status==='已结束'||today.value>pack.validUntil;
   const exhausted=pack.items.every(item=>remainingCount(item)<=0);
   if(expired||exhausted){
    try{await window.vant.showConfirmDialog({title:expired?'该服务包已完成':'该服务包暂无剩余服务',message:expired?'该包的状态为已完成。可以查看使用记录，或联系健康管家核对剩余权益及后续安排。':'可以查看使用记录，或联系健康管家了解后续安排。',confirmButtonText:'联系健康管家',cancelButtonText:'继续查看'});go('help');}catch{}
    return;
   }
   go('appointment-book');
  };
  return {fieldAttributes:healthFieldAttributes,currentPlan,plan,metrics,go,ownPlan,primary,activePackage,isCurrentPackage,packageName,today,previousFollowup,nextFollowup,progress,packageProgress,
   markerX,markerY,timelinePath,openPackage,packageRoute,usedCount,remainingCount,openRecords,itemRecords,itemArt,
   sections:NURTURE_SECTIONS,popup,openSection,requestBooking,shortDate,dotDate,planVersionLabel};
 },
 template:`
 <div class="cn-page" :data-care-page="primary">
  <template v-if="primary==='management'">
   <template v-if="ownPlan&&chatActions">
    <div class="pp-module-action-grid" aria-label="我的个人方案">
     <van-button plain type="primary" icon="description-o" @click="go('plan/contents')">我的个人方案</van-button>
     <van-button plain type="primary" icon="calendar-o" @click="go('plan/execution')">执行计划</van-button>
     <van-button plain type="primary" icon="notes-o" @click="go('plan/followup')">随访计划</van-button>
     <van-button v-if="activePackage" plain type="primary" icon="bag-o" @click="openPackage">已购服务包</van-button>
     <van-button v-else plain type="primary" icon="gift-o" @click="go('membership')">服务权益</van-button>
     <van-button plain type="primary" icon="chart-trending-o" @click="go('trends')">核心指标与目标</van-button>
     <van-button plain type="primary" icon="records-o" @click="go('assessment-reports')">随访与阶段回顾</van-button>
    </div>
    <section v-if="progress" class="pp-module-action-group">
     <h2>我的方案进度</h2>
     <div class="pp-module-action-grid">
      <van-button plain type="primary" @click="go('checkin-history')">查看实际执行记录</van-button>
      <van-button plain type="primary" @click="go('followup')">上次实际随访</van-button>
      <van-button plain type="primary" @click="go('plan/followup')">下次随访</van-button>
      <van-button plain type="primary" @click="go('assessment')">阶段回顾</van-button>
     </div>
    </section>
    <section class="pp-module-action-group">
     <h2>我的干预安排</h2>
     <div class="pp-module-action-grid">
      <van-button v-for="section in sections" :key="section.id" plain type="primary" @click="openSection(section)">{{section.label}}</van-button>
     </div>
    </section>
   </template>
   <template v-else-if="ownPlan">
    <section class="cn-card cn-plan" data-layout-section="personal-plan">
     <button data-ui-action="pi-patient-preview-nurture-001" class="cn-plan-top" @click="go('plan/contents')" aria-label="查看完整个人方案">
      <care-approved-icon name="plan"/>
      <span class="cn-plan-copy"><span class="cn-plan-eyebrow">我的个人方案</span><h1>{{plan.title}}</h1><span v-if="plan.author" class="cn-plan-author">健康管理师 {{plan.author}} · {{planVersionLabel(plan.version)}}</span></span>
      <van-tag class="cn-confirmed" plain type="primary">健管师已确认</van-tag>
     </button>
     <nav class="fc-plan-switch cn-plan-links" aria-label="我的个人方案内容"><van-button data-ui-action="pi-patient-preview-nurture-002" plain type="primary" @click="go('plan/contents')">方案内容</van-button><van-button data-ui-action="pi-patient-preview-nurture-003" plain type="primary" @click="go('plan/execution')">执行计划</van-button><van-button data-ui-action="pi-patient-preview-nurture-004" plain type="primary" @click="go('plan/followup')">随访计划</van-button></nav>
     <button data-ui-action="pi-patient-preview-nurture-005" v-if="activePackage" class="cn-purchased" @click="openPackage" :data-package-id="activePackage.id">
      <care-approved-icon name="bag-small"/><strong>已购服务包</strong><span>{{packageName}}</span><care-approved-icon name="arrow"/>
     </button>
     <button data-ui-action="pi-patient-preview-nurture-006" v-else class="cn-purchased" @click="go('membership')"><strong>服务权益</strong><span>查看本人已购服务</span><van-icon name="arrow"/></button>
    </section>

    <section v-if="progress" class="cn-card cn-progress" data-layout-section="plan-progress">
     <div class="cn-sectionhead"><h2>我的方案进度</h2><span class="cn-day-pill">第{{progress.elapsed}} / {{progress.total}}天</span><span class="cn-remaining-pill">还剩{{progress.remaining}}天</span></div>
     <button data-ui-action="pi-patient-preview-nurture-007" class="cn-time-route" @click="go('checkin-history')" aria-label="查看实际执行记录">
      <span class="cn-today" :style="{left:'clamp(58px,'+(markerX/472*100)+'%,calc(100% - 58px))'}">今天 {{shortDate(today)}}</span>
      <svg class="cn-time-curve" viewBox="0 0 472 110" aria-hidden="true">
       <defs><clipPath id="cn-time-past"><rect :width="markerX" height="110"/></clipPath></defs>
       <path :d="timelinePath" fill="none" stroke="#87d5f6" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>
       <path :d="timelinePath" fill="none" stroke="#0083e6" stroke-width="5" clip-path="url(#cn-time-past)"/>
       <circle cx="20" cy="78" r="7" fill="#fff" stroke="#0083e6" stroke-width="4"/>
       <circle cx="452" cy="73" r="7" fill="#fff" stroke="#87d5f6" stroke-width="4"/>
       <circle :cx="markerX" :cy="markerY" r="10" fill="#fff" stroke="#0083e6" stroke-width="4"/><circle :cx="markerX" :cy="markerY" r="4.5" fill="#0083e6"/>
      </svg>
      <span class="cn-route-dates"><span>{{shortDate(plan.start)}}<br/>开始</span><span>{{shortDate(plan.end)}}<br/>结束</span></span>
     </button>
     <button data-ui-action="pi-patient-preview-nurture-008" class="cn-execution-band" @click="go('plan/execution')"><care-approved-icon name="calendar"/>完整执行计划</button>
     <div class="cn-milestones"><button data-ui-action="pi-patient-preview-nurture-009" @click="go('followup')"><care-approved-icon name="followup"/><span>上次实际随访<br/>{{previousFollowup?shortDate(previousFollowup.actualStart)+' '+previousFollowup.actualStart.slice(11,16):'暂无记录'}}</span></button><button data-ui-action="pi-patient-preview-nurture-010" @click="go('plan/followup')"><care-approved-icon name="followup"/><span>下次随访<br/>{{shortDate(nextFollowup)}}</span></button><button data-ui-action="pi-patient-preview-nurture-011" @click="go('assessment')"><care-approved-icon name="flag"/><span>阶段回顾<br/>{{shortDate(plan.review)}}</span></button></div>
    </section>

    <section class="cn-card" data-layout-section="core-indicators"><div class="cn-sectionhead"><h2>核心指标与目标</h2></div><van-cell data-ui-action="pi-patient-preview-nurture-012" data-ui-field-id="pf-patient-preview-nurture-001" data-field-source="metric.value,metric.roles.target.value,metric.unit,metric.date" :data-ui-record-id="metric.fieldRefId" v-for="metric in metrics" :key="metric.indicatorId" :title="metric.label" :label="metric.value+' → 目标 '+(metric.roles?.target?.value??'待确认')+' '+metric.unit+' · '+dotDate(metric.date)" is-link @click="go('trends')" v-bind="fieldAttributes(metric,'actual',currentPlan?.cycleId?'patient.metrics':'PATIENT_FULL_CASE.chapters.groups.fields.roles.actual')" data-field-derived-from="actual.value,target.value,unit,date"/></section>
    <section class="cn-card cn-interventions" data-layout-section="interventions"><h2>我的干预安排</h2><div class="cn-intervention-grid"><button data-ui-action="pi-patient-preview-nurture-013" :data-ui-record-id="section.id" v-for="section in sections" :key="section.id" @click="openSection(section)" :data-section-id="section.id"><care-approved-icon :name="section.art"/><span>{{section.label}}</span></button></div></section>
    <button data-ui-action="pi-patient-preview-nurture-014" class="cn-card cn-link cn-followup-link" data-layout-section="followup" @click="go('assessment-reports')"><strong>随访与阶段回顾</strong><care-approved-icon name="arrow-plain"/></button>
   </template>
   <section v-else class="cn-card cn-empty"><van-empty description="暂未收到个人方案"><van-button data-ui-action="pi-patient-preview-nurture-015" type="primary" @click="go('plan-customization')">请健管师帮我定制</van-button></van-empty></section>
  </template>

  <patient-care-approved-details v-else-if="primary==='care-package'&&isCurrentPackage" :detail="{pack:activePackage}"/>

  <template v-else-if="primary==='care-package'&&activePackage">
   <section class="cn-card cn-package" :data-package-id="activePackage.id">
    <div class="cn-package-top"><care-reference-art name="bag" :size="99"/><div><h1>{{packageName}}</h1><div class="cn-package-tags"><van-tag class="cn-grade" plain>{{activePackage.grade}}</van-tag><van-tag class="cn-state" plain>{{activePackage.status}}</van-tag></div><p>有效期：{{dotDate(activePackage.validFrom)}}—{{dotDate(activePackage.validUntil)}}</p></div></div>
    <div v-if="packageProgress" class="cn-package-days"><strong>已进行{{packageProgress.elapsed}}天</strong><van-progress :percentage="packageProgress.percentage" :show-pivot="false" stroke-width="12"/><span>剩余{{packageProgress.remaining}}天</span></div>
   </section>
   <section class="cn-card cn-usage"><div class="cn-sectionhead"><h2>服务使用情况</h2><span>各项服务分别查看用量</span></div>
    <article :data-ui-record-id="item.id" v-for="item in activePackage.items" :key="item.id" class="cn-usage-item" :data-entitlement-id="item.id">
     <div class="cn-usage-top"><care-reference-art :name="itemArt(item)" :size="32"/><h3>{{item.name}}</h3><button data-ui-action="pi-patient-preview-nurture-016" @click="openRecords(item)">查看记录 <care-reference-art name="arrow-plain" :size="8"/></button></div>
     <dl class="cn-usage-counts"><div><dt>总次数</dt><dd>{{item.total}}<small>{{item.unit}}</small></dd></div><div><dt>已用</dt><dd>{{usedCount(item)}}<small>{{item.unit}}</small></dd></div><div class="cn-usage-remaining"><dt>剩余</dt><dd>{{remainingCount(item)}}<small>{{item.unit}}</small></dd></div></dl>
     <van-progress :percentage="item.total?Math.min(100,usedCount(item)/item.total*100):0" :show-pivot="false" stroke-width="10"/><div class="cn-entitlement-facts"><span>提供方：{{item.provider||'待补充'}}</span><span>有效期：{{dotDate(item.validFrom)}}—{{dotDate(item.validUntil)}}</span></div>
    </article>
   </section>
   <button data-ui-action="pi-patient-preview-nurture-017" class="cn-card cn-link cn-purchase-link" @click="popup='purchase'"><strong>购买记录</strong><care-reference-art name="arrow-plain" :size="10"/></button>
   <van-button data-ui-action="pi-patient-preview-nurture-018" class="cn-booking" block type="primary" @click="requestBooking">预约剩余服务</van-button><p class="cn-booking-note">查看和预约不扣次数</p>
  </template>

  <template v-else-if="primary==='care-service-records'&&activePackage&&itemRecords">
   <section class="cn-card cn-record-summary"><care-reference-art :name="itemArt(itemRecords)" :size="36"/><h1>{{itemRecords.name}}</h1><p>{{packageName}}</p><van-cell data-ui-field-id="pf-patient-preview-nurture-002" data-field-source="itemRecords.provider||&#x27;待补充&#x27;" title="提供方" :value="itemRecords.provider||'待补充'"/><van-cell data-ui-field-id="pf-patient-preview-nurture-003" data-field-source="dotDate(itemRecords.validFrom)+&#x27;—&#x27;+dotDate(itemRecords.validUntil)" title="单项有效期" :label="dotDate(itemRecords.validFrom)+'—'+dotDate(itemRecords.validUntil)"/><div>总{{itemRecords.total}}{{itemRecords.unit}} · 已用{{usedCount(itemRecords)}}{{itemRecords.unit}} · 剩余{{remainingCount(itemRecords)}}{{itemRecords.unit}}</div></section>
   <section :data-ui-record-id="record.id" v-for="record in itemRecords.records" :key="record.id" class="cn-card cn-record" :data-record-id="record.id"><div class="cn-sectionhead"><h2>{{shortDate(record.date)}} {{record.start}}—{{record.end}}</h2><van-tag plain type="primary">{{record.status}}</van-tag></div><van-cell data-ui-field-id="pf-patient-preview-nurture-004" data-field-source="record.owner" data-field-key="record.owner" title="服务人员" :value="record.owner"/><van-cell data-ui-field-id="pf-patient-preview-nurture-005" data-field-source="record.place" data-field-key="record.place" title="地点／方式" :label="record.place"/><van-cell data-ui-field-id="pf-patient-preview-nurture-006" data-field-source="record.content" data-field-key="record.content" title="服务内容" :label="record.content"/><van-cell data-ui-field-id="pf-patient-preview-nurture-007" data-field-source="record.quantity+itemRecords.unit" title="本次使用" :value="record.quantity+itemRecords.unit"/><van-cell data-ui-field-id="pf-patient-preview-nurture-008" data-field-source="record.note" data-field-key="record.note" title="服务记录" :label="record.note"/><van-cell data-ui-field-id="pf-patient-preview-nurture-009" data-field-source="record.redeemedAt" data-field-key="record.redeemedAt" title="核销时间" :label="record.redeemedAt"/></section>
   <van-empty v-if="!itemRecords.records.length" description="暂无使用记录"/><van-button data-ui-action="pi-patient-preview-nurture-019" block plain type="primary" @click="go(packageRoute)">返回我的服务包</van-button>
  </template>
  <van-empty v-else description="暂无本人的这项服务资料"><van-button data-ui-action="pi-patient-preview-nurture-020" type="primary" @click="go('management')">返回养护</van-button></van-empty>

  <van-popup data-ui-dialog-id="pd-patient-preview-nurture-001" :show="Boolean(popup)" @update:show="!$event&&(popup='')" position="bottom" round closeable class="cn-sheet">
   <template v-if="popup==='purchase'&&activePackage"><h2>购买记录</h2><van-cell data-ui-field-id="pf-patient-preview-nurture-014" data-field-source="packageName" title="服务包" :label="packageName"/><van-cell data-ui-field-id="pf-patient-preview-nurture-015" data-field-source="activePackage.orderId" data-field-key="activePackage.orderId" title="订单号" :label="activePackage.orderId"/><van-cell data-ui-field-id="pf-patient-preview-nurture-016" data-field-source="activePackage.purchasedAt" data-field-key="activePackage.purchasedAt" title="购买时间" :label="activePackage.purchasedAt"/><van-cell data-ui-field-id="pf-patient-preview-nurture-017" data-field-source="&#x27;¥&#x27;+activePackage.amount.toFixed(2)" title="实付金额" :value="'¥'+activePackage.amount.toFixed(2)"/><van-cell data-ui-field-id="pf-patient-preview-nurture-018" data-field-source="activePackage.paymentStatus" data-field-key="activePackage.paymentStatus" title="支付状态" :value="activePackage.paymentStatus"/><van-cell data-ui-field-id="pf-patient-preview-nurture-019" data-field-source="activePackage.grade" data-field-key="activePackage.grade" title="服务性质" :value="activePackage.grade"/></template>
  </van-popup>
 </div>`
};
