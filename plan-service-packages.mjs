import {NV1_CASES,nv1Disease} from './nv1-prototype.mjs';
const e=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

// Purchased service display records, with explicit customer and entitlement references.
export const PLAN_SERVICE_PACKAGES=NV1_CASES.flatMap((c,i)=>{
 const create=(history=false)=>{
  const id=c.id+'-package-current',orderId=c.id==='nv1-glucose'?'HS202610010008':'HS20261101FW'+String(i+1).padStart(3,'0');
  const start=c.id==='nv1-glucose'?'2026-10-01':'2026-11-01',end=c.id==='nv1-glucose'?'2026-10-30':'2026-11-30',month=start.slice(0,7),day=(n)=>month+'-'+String(c.id==='nv1-glucose'?7+n*7:1+n).padStart(2,'0');
  const items=[['nutrition','日常营养沟通',3,1,'林悦','三餐记录与日常食物搭配交流'],['lifestyle','生活方式沟通',4,2,c.owner,'回顾作息、日常活动与执行困难'],['support','非医疗心理支持',2,1,'许宁','倾听生活近况与支持需要']].map(([key,name,total,used,owner,content])=>{
   const itemId=id+'-'+key;
   return {id:itemId,packageId:id,name,total,unit:'次',provider:'华溯健康',validFrom:start,validUntil:end,records:Array.from({length:used},(_,n)=>({id:itemId+'-use-'+(n+1),entitlementId:itemId,orderId,caseId:c.id,customerId:c.patientId,date:day(n),plannedDate:day(n),plannedStart:key==='nutrition'?'09:30':key==='lifestyle'?'14:00':'16:00',plannedEnd:key==='nutrition'?'10:00':key==='lifestyle'?'14:30':'16:30',start:key==='nutrition'?'09:30':key==='lifestyle'?'14:00':'16:00',end:key==='nutrition'?'10:00':key==='lifestyle'?'14:30':'16:30',quantity:1,place:key==='support'?'企业微信':'A门店 · 健康咨询室',owner,content,status:'已完成',redeemedAt:day(n)+' '+(key==='nutrition'?'09:30':key==='lifestyle'?'14:00':'16:00'),redeemedBy:'刘颖',redemptionId:itemId+'-redeem-'+(n+1),adherence:'按计划执行',confirmedBy:c.owner,confirmedAt:day(n)+' 17:00',note:'已与本人回顾本次服务内容。'}))};
  });
  return {id,purchaseLineNo:1,caseId:c.id,customerId:c.patientId,name:'30天生活方式管理',orderId,purchasedAt:start+' 09:00',amount:299,paymentStatus:'已付款',status:c.id==='nv1-glucose'?'已完成':'服务中',grade:'非医疗级',validFrom:start,validUntil:end,items};
 };
 return [create()];
});
export const PLAN_DISPLAY_KEY='huasuo-personal-service-plans-20261103';
const readPlanDisplay=()=>{try{return JSON.parse(globalThis.localStorage?.getItem(PLAN_DISPLAY_KEY)||'{}');}catch{return {};}};
export const packagesFor=id=>PLAN_SERVICE_PACKAGES.filter(p=>p.caseId===id||p.customerId===id).map(p=>({...p,items:p.items.map(item=>({...item,records:item.records.concat(readPlanDisplay().usage?.[item.id]||[])}))}));
export const usedCount=item=>item.used??item.records.filter(r=>r.status==='已完成').reduce((sum,r)=>sum+r.quantity,0);
export const remainingCount=item=>item.total-usedCount(item);
export function patientOwnedServicePackages(patient){
 if(!patient?.demoFiling||!patient.id.startsWith('pc-demo-'))return [];
 const membership=patient.membership;
 if(membership?.customerId!==patient.id)return [];
 const service=patient.services?.find(row=>row.customerId===patient.id&&row.id===membership.serviceId);
 if(!service)return [];
 const order=patient.orders?.find(row=>row.customerId===patient.id&&row.productId===service.productId&&row.paid);
 if(!order)return [];
 return [{id:service.id,customerId:patient.id,name:membership.name,orderId:order.id,status:order.status,
  grade:service.type==='非医疗服务'?'非医疗级':'',validFrom:membership.start,validUntil:membership.end,
  items:membership.rights.map(item=>({...item,id:service.id+'-'+item.name,records:[]}))}];
}
export const PLAN_EXECUTION_RECORDS=NV1_CASES.map(c=>{
 const isPatient=c.id==='nv1-glucose',month=isPatient?'2026-10':'2026-11',pack=PLAN_SERVICE_PACKAGES.find(p=>p.caseId===c.id);
 return {id:c.id+'-execution-review',caseId:c.id,customerId:c.patientId,standardId:isPatient?'ast_0f3c96fd5804':'nv1-'+c.diseaseId,standardName:(isPatient?'2型糖尿病':nv1Disease(c.diseaseId).name)+'标案',planName:'30天生活方式管理方案',planVersion:'2',planStart:pack.validFrom,planEnd:pack.validUntil,owner:c.owner,confirmedAt:isPatient?'2026-10-22':'2026-11-01',focus:c.focus,execution:{reviewDate:isPatient?'2026-10-21':'2026-11-03',period:isPatient?'2026-10-15 至 2026-10-21':'2026-11-01 至 2026-11-03',score:isPatient?100:null,total:isPatient?100:null,onTime:isPatient?'7 / 7天':'3 / 3天',completeness:'已核对本期记录',result:isPatient?'执行很棒':'已完成本期回顾',summary:'回顾已记录的日常任务、本人感受与执行困难。',next:'继续已确认安排，在下次随访中回顾个人需要。',owner:c.owner},followups:(isPatient?[7,14,21,28]:[2]).map((day,i)=>({id:c.id+'-followup-eval-'+i,plannedAt:month+'-'+String(day).padStart(2,'0')+' 15:00',actualStart:month+'-'+String(day).padStart(2,'0')+' 15:0'+(i%2?5:0),actualEnd:month+'-'+String(day).padStart(2,'0')+' 15:25',method:'电话／企业微信',owner:c.owner,assessment:['已回顾饮食与作息记录','已了解日常活动与生活困难','已核对本期记录及执行情况','已完成阶段回顾与下阶段沟通'][i],feedback:['希望外出时也能方便记录','家人愿意协助记录日常安排','愿意继续按已有安排记录','希望继续保持目前的联系时段'][i],conclusion:'日常记录和沟通需要已核对',next:'保留个人已确认安排，按约定继续沟通。',status:'已完成'})),adherence:{period:pack.validFrom+' 至 '+pack.validUntil,due:4,completed:4,onTime:4,late:0,missed:0,unassigned:5,reviewedBy:c.owner,scope:'本期已配置且已到执行时间的服务计划',summary:'4次已安排服务均按计划完成，剩余5次权益未纳入本期执行安排。'},schedule:pack.items.flatMap(item=>Array.from({length:item.records.length},(_,i)=>{const record=item.records[i],day=isPatient?7+i*7:1+i*7;return {id:item.id+'-schedule-'+i,entitlementId:item.id,service:item.name,plannedAt:record.plannedDate+' '+record.plannedStart,plannedEnd:record.plannedDate+' '+record.plannedEnd,redeemedAt:record.redeemedAt,redeemedBy:record.redeemedBy,adherence:record.adherence,actualAt:record?record.date+' '+record.start+'—'+record.end:'',status:record?'已完成':isPatient?'本期未使用':'已安排',owner:record?.owner||item.records[0]?.owner,place:record?.place||item.records[0]?.place,recordId:record?.id||''};}))};
});
export const planReviewFor=id=>{
 const base=PLAN_EXECUTION_RECORDS.find(r=>r.caseId===id||r.customerId===id);if(!base)return null;
 const saved=readPlanDisplay(),contacts=JSON.parse(globalThis.localStorage?.getItem('huasuo-pc-execution-prototype-v1')||'{}').contact||[];
 const followups=new Map(base.followups.map(row=>[row.id,row]));
 for(const row of contacts){
  if(row.patientId&&row.patientId!==base.customerId||row.customerId&&row.customerId!==base.customerId)continue;
  if(row.patientId!==base.customerId&&row.customerId!==base.customerId&&!followups.has(row.id))continue;
  if(row.deleted||row.visibility==='内部记录'){followups.delete(row.id);continue;}
  const previous=followups.get(row.id)||{};
  followups.set(row.id,{...previous,...row,plannedAt:row.plannedAt||previous.plannedAt||'',
   actualStart:row.actualStart||previous.actualStart||[row.date,row.time].filter(Boolean).join(' '),
   actualEnd:row.actualEnd??previous.actualEnd??'',method:row.method??previous.method??'',
   assessment:row.text??row.assessment??previous.assessment??'',feedback:row.feedback??previous.feedback??'',
   conclusion:row.conclusion??previous.conclusion??'',next:row.nextAgreement??row.next??previous.next??'',
   owner:row.owner||row.author||previous.owner||'',status:row.status||row.result||previous.status||''});
 }
 return {...base,followups:[...followups.values()],schedule:base.schedule.concat(saved.schedule?.[base.caseId]||[])};
};
export function saveServiceSchedule(caseId,values){
 const packages=packagesFor(caseId),item=packages.flatMap(p=>p.items).find(i=>i.id===values.entitlementId),current=planReviewFor(caseId);if(!item||!current)throw Error('请选择本人已购单项服务');
 if(!values.plannedAt||!values.plannedEnd||values.plannedEnd<=values.plannedAt)throw Error('请填写有效的计划开始和结束时间');
 const pending=current.schedule.filter(x=>x.entitlementId===item.id&&x.status==='已安排').length;if(remainingCount(item)<=pending)throw Error('该项目可安排次数已用完');
 const p=packages.find(p=>p.items.some(i=>i.id===item.id));if(values.plannedAt.slice(0,10)<p.validFrom||values.plannedEnd.slice(0,10)>p.validUntil)throw Error('请在服务包有效期内安排');
 const state=readPlanDisplay();state.schedule??={};state.schedule[caseId]??=[];const row={id:'schedule-'+Date.now(),entitlementId:item.id,service:item.name,plannedAt:values.plannedAt.replace('T',' '),plannedEnd:values.plannedEnd.replace('T',' '),actualAt:'',redeemedAt:'',redeemedBy:'',adherence:'按约定执行',status:'已安排',owner:values.owner,place:values.place,recordId:''};state.schedule[caseId].push(row);globalThis.localStorage?.setItem(PLAN_DISPLAY_KEY,JSON.stringify(state));return row;
}
export function saveServiceUse(caseId,scheduleId,values){
 const state=readPlanDisplay(),schedule=state.schedule?.[caseId]?.find(x=>x.id===scheduleId),p=packagesFor(caseId).find(p=>p.items.some(i=>i.id===schedule?.entitlementId)),item=p?.items.find(i=>i.id===schedule.entitlementId);if(!schedule||!item)throw Error('未找到本人服务安排');if(schedule.status==='已完成')throw Error('该次服务已登记');if(remainingCount(item)<1)throw Error('该项目没有剩余次数');
 if(!values.actualStart||!values.actualEnd||values.actualEnd<=values.actualStart||!values.redeemedAt)throw Error('请填写实际服务时间和核销时间');
 const r={id:'service-use-'+Date.now(),entitlementId:item.id,orderId:p.orderId,caseId,customerId:p.customerId,date:values.actualStart.slice(0,10),start:values.actualStart.slice(11,16),end:values.actualEnd.slice(11,16),plannedDate:schedule.plannedAt.slice(0,10),plannedStart:schedule.plannedAt.slice(11,16),plannedEnd:schedule.plannedEnd.slice(11,16),quantity:1,place:schedule.place,owner:schedule.owner,content:values.content,status:'已完成',redeemedAt:values.redeemedAt.replace('T',' '),redeemedBy:values.redeemedBy,redemptionId:'redeem-'+Date.now(),adherence:values.adherence,confirmedBy:'陈晓敏',confirmedAt:values.redeemedAt.replace('T',' '),note:values.note};
 state.usage??={};state.usage[item.id]??=[];state.usage[item.id].push(r);Object.assign(schedule,{actualAt:values.actualStart.replace('T',' ')+'—'+values.actualEnd.slice(11,16),redeemedAt:r.redeemedAt,redeemedBy:r.redeemedBy,adherence:r.adherence,status:'已完成',recordId:r.id});globalThis.localStorage?.setItem(PLAN_DISPLAY_KEY,JSON.stringify(state));return r;
}
export function planExecutionPanel(id){const r=planReviewFor(id);if(!r)return '';const rows=(headers,values)=>`<div class="table-wrap"><table class="pc-standard-list"><thead><tr>${headers.map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${values.map(row=>`<tr>${row.map(t=>`<td>${e(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;return `<section class="card nv1-panel"><div class="pc-list-toolbar"><h2>标案、个人方案与执行评估</h2><button class="btn primary" data-act="pc-nv1-completion-schedule" data-id="${e(r.caseId)}">安排已购单项服务</button></div><p>${e(r.standardName)} → ${e(r.planName)} · V${e(r.planVersion)} → ${e(packagesFor(id)[0].name)}</p><p>个人方案执行周期：${e(r.planStart)} 至 ${e(r.planEnd)} · ${e(r.owner)}确认</p><p>${e(r.focus)}</p><h3>各项目计划与实际执行</h3>${rows(['单项服务','计划开始','计划结束','实际执行时间','实际核销时间','依从情况','状态','人员','地点／方式'],r.schedule.map(x=>[x.service,x.plannedAt,x.plannedEnd,x.actualAt||'尚未执行',x.redeemedAt,x.adherence,x.status,x.owner,x.place]))}${r.schedule.filter(x=>x.status==='已安排').map(x=>`<button class="btn secondary" data-act="pc-nv1-completion-use" data-id="${e(x.id)}" data-entity="${e(r.caseId)}">登记 ${e(x.service)} 的实际执行与核销</button>`).join(' ')}<h3>服务计划依从性</h3><p>评估周期：${e(r.adherence.period)}</p><p>${e(r.adherence.scope)}：应执行${r.adherence.due}次，已执行${r.adherence.completed}次，按时${r.adherence.onTime}次，延迟${r.adherence.late}次，未完成${r.adherence.missed}次。</p><p>${e(r.adherence.summary)}</p><h3>方案执行评估</h3>${rows(['评估时间','回顾周期','按时记录','评估结果','执行评分','结论','下一步','评估人'],[[r.execution.reviewDate,r.execution.period,r.execution.onTime,r.execution.result,r.execution.score===null?'本期定性回顾':r.execution.score+'/'+r.execution.total,r.execution.summary,r.execution.next,r.execution.owner]])}<h3>随访评估记录</h3>${rows(['计划随访时间','实际开始','实际结束','方式','评估内容','本人反馈','评估结论','后续安排','状态','健管师'],r.followups.map(x=>[x.plannedAt,x.actualStart,x.actualEnd,x.method,x.assessment,x.feedback,x.conclusion,x.next,x.status,x.owner]))}</section>`;}
export const PlanExecutionReview={name:'PlanExecutionReview',props:{customerId:{default:'mobile-diabetes-preview'},followupOnly:Boolean},setup(props){const {computed,ref,onMounted,onUnmounted}=window.Vue,revision=ref(0),refresh=()=>revision.value++;onMounted(()=>{window.addEventListener('focus',refresh);window.addEventListener('storage',refresh)});onUnmounted(()=>{window.removeEventListener('focus',refresh);window.removeEventListener('storage',refresh)});return {review:computed(()=>{revision.value;return planReviewFor(props.customerId)}),expanded:ref([])};},template:`<section v-if="review" class="pp-experience sc-mobile"><section v-if="!followupOnly" class="pp-card"><h2>我的方案来源</h2><van-cell title="采用标案" :label="review.standardName"/><van-cell title="个人方案" :label="review.planName+' · V'+review.planVersion"/><van-cell title="执行周期" :label="review.planStart+' 至 '+review.planEnd"/><p>{{review.focus}}</p></section><section v-if="!followupOnly" class="pp-card"><h2>各项目计划与实际执行</h2><van-collapse v-model="expanded"><van-collapse-item v-for="r in review.schedule" :key="r.id" :name="r.id" :title="r.service" :value="r.status"><van-cell title="计划时间" :label="r.plannedAt"/><van-cell title="计划结束" :label="r.plannedEnd"/><van-cell title="实际执行" :label="r.actualAt||'尚未执行'"/><van-cell title="实际核销" :label="r.redeemedAt"/><van-cell title="依从情况" :value="r.adherence"/><van-cell title="服务人员" :value="r.owner"/><van-cell title="地点／方式" :label="r.place"/></van-collapse-item></van-collapse></section><section v-if="!followupOnly" class="pp-card"><h2>方案执行评估</h2><p>{{review.execution.period}}</p><h3>服务计划依从性</h3><p>{{review.adherence.period}}</p><p>{{review.adherence.scope}}</p><div class="sc-stats"><div><strong>{{review.adherence.due}}</strong><span>应执行</span></div><div><strong>{{review.adherence.onTime}}</strong><span>按时完成</span></div><div><strong>{{review.adherence.late+review.adherence.missed}}</strong><span>延迟／未完成</span></div></div><p>{{review.adherence.summary}}</p><van-cell title="评估结果" :value="review.execution.result"/><van-cell v-if="review.execution.score!==null" title="执行评分" :value="review.execution.score+'/'+review.execution.total"/><van-cell title="按时记录" :value="review.execution.onTime"/><p>{{review.execution.summary}}</p><p>{{review.execution.next}}</p><p class="pe-muted">{{review.execution.owner}} · {{review.execution.reviewDate}}</p></section><section class="pp-card"><h2>随访评估</h2><van-collapse v-model="expanded"><van-collapse-item v-for="r in review.followups" :key="r.id" :name="r.id" :title="(r.plannedAt||r.actualStart||r.date||'').slice(0,10)+' 随访回顾'" :value="r.status"><van-cell title="计划时间" :label="r.plannedAt"/><van-cell title="实际开始" :label="r.actualStart"/><van-cell title="实际结束" :label="r.actualEnd"/><van-cell title="联系方式" :label="r.method"/><h3>评估内容</h3><p>{{r.assessment}}</p><h3>我的反馈</h3><p>{{r.feedback}}</p><h3>评估结论</h3><p>{{r.conclusion}}</p><h3>后续安排</h3><p>{{r.next}}</p><p class="pe-muted">{{r.owner}}</p></van-collapse-item></van-collapse></section></section>`};
const usageTable=item=>`<div class="table-wrap"><table class="pc-standard-list"><thead><tr>${['计划服务时间','实际服务日期','实际开始','实际结束','次数','地点／方式','服务人员','服务内容','状态','实际核销时间','核销人员','核销记录号','计划依从情况','确认人','确认时间','记录'].map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${item.records.map(r=>`<tr data-row-key="${e(r.id)}">${[r.plannedDate+' '+r.plannedStart+'—'+r.plannedEnd,r.date,r.start,r.end,r.quantity,r.place,r.owner,r.content,r.status,r.redeemedAt,r.redeemedBy,r.redemptionId,r.adherence,r.confirmedBy,r.confirmedAt,r.note].map(x=>`<td>${e(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export function purchasedPackagePanel(id){const packages=packagesFor(id);if(!packages.length)return '';return `<section class="card nv1-panel"><h2>已购服务</h2>${packages.map(p=>`<article class="sc-package-pc"><div class="pc-list-toolbar"><h3>${e(p.name)}</h3><span>${e(p.status)} · ${e(p.grade)}</span></div><p>有效期：${e(p.validFrom)} 至 ${e(p.validUntil)} · 实付 ¥${p.amount.toFixed(2)}</p><details class="sc-usage-details"><summary>购买详情</summary><dl class="nv1-summary">${[['订单号',p.orderId],['购买时间',p.purchasedAt],['实付金额','¥'+p.amount.toFixed(2)],['支付状态',p.paymentStatus],['有效期',p.validFrom+' 至 '+p.validUntil]].map(([k,v])=>`<div><dt>${k}</dt><dd>${e(v)}</dd></div>`).join('')}</dl></details><div class="table-wrap"><table class="pc-standard-list" data-ui-list="${e(p.id)}"><thead><tr>${['单项服务','总次数','已做次数','剩余次数','最近服务','有效期'].map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${p.items.map(item=>`<tr data-row-key="${e(item.id)}"><td>${e(item.name)}</td><td>${item.total}次</td><td>${usedCount(item)}次</td><td>${remainingCount(item)}次</td><td>${e(item.records.at(-1)?.date)} ${e(item.records.at(-1)?.start)}</td><td>${e(item.validFrom+' 至 '+item.validUntil)}</td></tr>`).join('')}</tbody></table></div>${p.items.map(item=>`<details class="sc-usage-details"><summary>${e(item.name)} · ${usedCount(item)}次服务记录</summary>${usageTable(item)}</details>`).join('')}</article>`).join('')}</section>`;}
export function purchasedPackageOrdersPanel(){return `<section class="card nv1-panel"><h2>服务包购买记录</h2><div class="table-wrap"><table class="pc-standard-list" data-ui-list="service-package-orders"><thead><tr>${['客户','订单号','服务包','购买时间','实付金额','状态','操作'].map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${PLAN_SERVICE_PACKAGES.map(p=>`<tr data-row-key="${e(p.id)}"><td>${e(NV1_CASES.find(c=>c.id===p.caseId)?.name)}</td><td>${e(p.orderId)}</td><td>${e(p.name)}</td><td>${e(p.purchasedAt)}</td><td>¥${p.amount.toFixed(2)}</td><td>${e(p.status)}</td><td><a class="text-button" href="#client/${e(p.caseId)}/plan">个人方案与使用明细</a></td></tr>`).join('')}</tbody></table></div></section>`;}
export const PlanServicePackages={
 name:'PlanServicePackages',props:{customerId:{default:'mobile-diabetes-preview'}},
 setup(props){
  const {computed,ref,inject,unref,onMounted,onUnmounted}=window.Vue,ctx=inject('previewContext'),revision=ref(0),refresh=()=>revision.value++;
  onMounted(()=>{window.addEventListener('focus',refresh);window.addEventListener('storage',refresh)});
  onUnmounted(()=>{window.removeEventListener('focus',refresh);window.removeEventListener('storage',refresh)});
  return {packages:computed(()=>{
   revision.value;
   const patient=unref(ctx?.loggedIn)?unref(ctx.patient):null;
   return patient?.id===props.customerId&&patient.demoFiling?patientOwnedServicePackages(patient):packagesFor(props.customerId);
  }),expanded:ref([]),usedCount,remainingCount};
 },
 template:`<section v-if="packages.length" class="pp-experience sc-mobile sc-package-mobile">
  <h2>已购服务</h2>
  <article v-for="p in packages" :key="p.id" class="pp-card">
   <div class="pe-between"><h3>{{p.name}}</h3><van-tag plain>{{p.status}}</van-tag></div>
   <p class="pe-muted">{{p.grade}} · 有效期 {{p.validFrom}} 至 {{p.validUntil}}</p>
   <van-collapse v-model="expanded">
    <van-collapse-item v-for="item in p.items" :key="item.id" :name="item.id" :title="item.name" :label="'共 '+item.total+' 次 · 已用 '+usedCount(item)+' 次'" :value="'剩余 '+remainingCount(item)+' 次'">
     <article v-for="r in item.records" :key="r.id" class="sc-service-record">
      <strong>{{r.date}} {{r.start}}—{{r.end}}</strong>
      <p>{{r.owner}} · {{r.place}}</p><p>{{r.content}}</p>
      <van-cell title="本次使用" :value="r.quantity+'次 · '+r.status"/>
      <van-collapse v-model="expanded">
       <van-collapse-item :name="r.id+'-detail'" title="记录详情">
        <van-cell title="计划时间" :label="r.plannedDate+' '+r.plannedStart+'—'+r.plannedEnd"/>
        <van-cell title="实际时间" :label="r.date+' '+r.start+'—'+r.end"/>
        <van-cell title="实际核销" :label="r.redeemedAt"/>
        <van-cell title="核销人员" :value="r.redeemedBy"/>
        <van-cell title="依从情况" :value="r.adherence"/>
        <p>{{r.note}}</p><p class="pe-muted">{{r.confirmedBy}} · {{r.confirmedAt}}确认</p>
       </van-collapse-item>
      </van-collapse>
     </article>
     <van-empty v-if="!item.records.length" description="暂无使用记录"/>
    </van-collapse-item>
    <van-collapse-item :name="p.id+'-order'" title="购买详情" :value="'¥'+p.amount.toFixed(2)">
     <van-cell title="订单号" :label="p.orderId"/><van-cell title="购买时间" :label="p.purchasedAt"/>
     <van-cell title="支付状态" :value="p.paymentStatus"/><van-cell title="实付金额" :value="'¥'+p.amount.toFixed(2)"/>
    </van-collapse-item>
   </van-collapse>
  </article>
 </section>`
};
export const PACKAGE_FIELDS={packages:{id:'已购服务包编号',caseId:'服务客户编号',customerId:'本人账号编号',name:'已购服务包名称',orderId:'购买订单号',purchasedAt:'购买时间',amount:'实付金额',paymentStatus:'支付状态',status:'服务包状态',grade:'服务性质',validFrom:'有效期开始',validUntil:'有效期结束',items:'包内单项服务'},packageItems:{id:'单项权益编号',packageId:'已购服务包编号',name:'单项服务名称',total:'总次数',unit:'计次单位',provider:'提供方',validFrom:'单项有效期开始',validUntil:'单项有效期结束',records:'每次服务记录',used:'已做次数',remaining:'剩余次数'},packageUsage:{id:'服务记录编号',entitlementId:'单项权益编号',orderId:'购买订单号',caseId:'服务客户编号',customerId:'本人账号编号',plannedDate:'计划日期',plannedStart:'计划开始',plannedEnd:'计划结束',date:'实际服务日期',start:'实际开始时间',end:'实际结束时间',quantity:'本次使用次数',place:'服务地点或方式',owner:'服务人员',content:'服务内容',status:'完成状态',redeemedAt:'实际核销时间',redeemedBy:'核销人员',redemptionId:'核销记录号',adherence:'计划依从情况',confirmedBy:'确认人员',confirmedAt:'确认时间',note:'服务记录'}};

Object.assign(PACKAGE_FIELDS,{
 planExecution:{id:'方案执行汇总编号',caseId:'服务客户编号',customerId:'本人账号编号',standardId:'采用标案编号',standardName:'采用标案名称',planName:'个人方案名称',planVersion:'个人方案版本',planStart:'执行周期开始',planEnd:'执行周期结束',owner:'确认人员',confirmedAt:'确认日期',focus:'个人方案目标',execution:'方案执行评估',followups:'随访评估',schedule:'单项服务执行安排',adherence:'服务计划依从性'},
 executionAssessment:{reviewDate:'评估日期',period:'回顾周期',score:'既有执行评分',total:'评分满分',onTime:'按时记录',completeness:'记录核对',result:'评估结果',summary:'评估小结',next:'下一步安排',owner:'评估人员'},
 followupAssessment:{id:'随访评估编号',plannedAt:'计划随访时间',actualStart:'实际开始',actualEnd:'实际结束',method:'联系渠道',owner:'健管师',assessment:'评估内容',feedback:'本人反馈',conclusion:'评估结论',next:'下一步安排',status:'完成状态'},
 serviceSchedule:{id:'计划操作编号',entitlementId:'关联单项权益',service:'单项服务',plannedAt:'计划开始',plannedEnd:'计划结束',actualAt:'实际执行时间',redeemedAt:'实际核销时间',redeemedBy:'核销人员',adherence:'依从情况',status:'执行状态',owner:'服务人员',place:'地点或方式',recordId:'关联服务记录'},
 serviceAdherence:{period:'服务依从性回顾周期',due:'本期应执行次数',completed:'实际完成次数',onTime:'按时完成次数',late:'延迟次数',missed:'未执行次数',unassigned:'未安排权益次数',reviewedBy:'评估人员',scope:'评估范围',summary:'依从情况说明'}
});
