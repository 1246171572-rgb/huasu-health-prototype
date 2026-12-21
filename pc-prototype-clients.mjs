import {mountClientTagList} from './pc-client-tag-list.mjs';
import {renderClientTagManagement,mountClientTagManagement} from './pc-client-tag-management.mjs';
import {clientRelatedAction,mountClientRelatedViews,clientActivityRows} from './pc-client-patient-views.mjs';
import {renderPcPlanSummary,mountPcPlanSummary} from './pc-plan-summary-ui.mjs';
import {renderClientFavorites,currentClientAction,mountCurrentRequirementsUi,canViewClientFavorites,reportRuleRows} from './pc-current-requirements-ui.mjs';
import {readPrototypeArchiveRows,prototypeArchiveGlobalContext} from './plan-schedule-prototype-model.mjs?v=20261107-display-fill';
import {renderClientDetections,mountClientDetections} from './pc-client-detections.mjs';
import {markBusinessFields,businessFieldAttrs} from './pc-business-field-contract.mjs';
import {e,field,select,modal,closeModal,toast,reportOriginal,trend} from './ui.mjs?v=20261028c';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {catalogue} from './archive-indicator-config-model.mjs';
import {clientArchiveForms} from './pc-indicator-fields.mjs';
import {supportRequests} from './patient-support-model.mjs?v=20261028c';
import {entitlementCodeContent} from './pc-entitlements.mjs?v=20261028c';
import {customerCommerce} from './customer-commerce-view.mjs?v=20261028c';
import {pcOrderDeliveryLabel,PC_ORDER_DELIVERY_LABEL} from './pc-commerce-admin-ui.mjs?v=20261110-shop-display2';
import {renderPcClientWorkspaceHeader,pcClientWorkspaceHref} from './pc-client-workspace.mjs';
import {renderPcBasicInformation} from './pc-client-archive.mjs?v=20261106-client-clean1';
import {renderPcClientFollowupRecords} from './pc-prototype-execution.mjs?v=20261110-form-followup-items';
import {renderPcClientAssessmentHistory} from './pc-assessment-management.mjs';
import {assessmentSourceScope,inAssessmentSourceScope} from './pc-assessment-source-scope.mjs';
import {pcDisplayNumber,pcDisplayCycle,pcDisplayText} from './pc-display-labels.mjs';
import {renderClientPlanPrototype,mountClientPlanPrototype,clientPlanPreviewName} from './pc-client-plan-prototype.mjs';
import {mountClientServiceTags} from './pc-client-service-tags.mjs';
import {mountClientManager,getClientManager} from './pc-client-manager.mjs';
import {originalExecutionRows,executionRecordDetails,executionRecordContent,executionRecordFormFields,applyExecutionRecordFormValues} from './pc-execution-record-details.mjs';
import {submittedCheckinRows,checkinListItem,submittedContentCheckinRows} from './pc-client-checkin-model.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {renderClientPointsPage,renderClientPointLedger,mountClientPoints} from './pc-client-points.mjs';
import {clientDisplayRows,orderDisplayContact,readClientPointRows} from './pc-core-display-fixtures.mjs';
import {renderClientExecutionPlan,mountClientExecutionPlan,clientPlanSubmittedExamples,clientExecutionPlanConfiguration} from './pc-client-execution-plan.mjs';
import {renderClientMedicationPreview,mountClientMedicationPreview} from './pc-client-medication-preview.mjs';
import {renderClientFamily,renderClientOffline,mountClientLife,clientOfflineRows,isAccompanyAppointment} from './pc-client-life.mjs';
import {renderCustomerActivity,mountCustomerActivity} from './pc-customer-activity.mjs';
import {isClientArchiveReadonly} from './pc-client-edit-policy.mjs';
import {PATIENT_CHECKIN_CONTENT_CATEGORIES} from './patient-checkin-categories.mjs';
import {clientReportRows,clientReportOriginal} from './browser-report-store.mjs';
import {uploadedReportFields,uploadedReportOriginalButton} from './pc-uploaded-reports.mjs';

const STORAGE='pc-prototype-clients-20261107';
const schemas={
 offline:{title:'线下服务记录',fields:[['recordType','记录类型',['预约','到店核销','陪诊','到医院']],['service','服务／事项'],['plannedStart','计划／预约时间'],['actualStart','实际到达／服务时间','datetime-local'],['location','地点／机构'],['staff','负责人员'],['status','状态'],['arrivedAt','到店时间','datetime-local'],['leftAt','离店时间','datetime-local'],['redeemedAt','核销时间','datetime-local'],['redeemedBy','核销人员'],['quantity','本次使用次数','number'],['source','记录来源'],['note','备注／反馈','textarea']]},
 orders:{title:'非医疗订单',fields:[['orderId','订单编号'],['createdAt','下单时间'],['status','交易状态'],['name','购买项目'],['amount','订单金额'],['source','订单来源'],['items','购买时商品与服务快照','textarea'],['afterSale','售后记录引用'],['delivery',PC_ORDER_DELIVERY_LABEL],['contactName','收货人'],['contactPhone','收货联系电话','tel'],['contactAddress','收货地址','textarea']]},
 aftersales:{title:'订单售后记录',fields:[['id','售后编号'],['orderId','所属订单编号'],['date','申请日期'],['type','售后类型'],['reason','申请原因','textarea'],['status','已有状态'],['result','处理结果','textarea'],['source','来源']]},
 directory:{title:'专业档案目录',readonly:true,fields:[['id','档案分类编号'],['name','业务部分'],['count','适用表单数'],['source','来源'],['target','记录入口']]},
 pending:{title:'本人待处理事项',readonly:true,fields:[['id','事项编号'],['name','事项名称'],['type','事项类型'],['date','计划处理日期'],['owner','负责人'],['status','已有状态'],['source','来源']]},
 support:{title:'联系诉求与执行困难',readonly:true,fields:[['id','原请求编号'],['text','患者原话','textarea'],['date','记录日期'],['status','已有状态'],['source','已有沟通渠道']]},
 detection:{title:'已有检测记录',fields:[['id','检测记录编号'],['name','检测项目'],['date','原检测时间'],['value','原值'],['unit','原单位'],['source','原资料来源'],['sourceId','来源记录编号'],['status','已有记录状态']]},
 signins:{title:'本人签到记录',readonly:true,fields:[['id','签到编号'],['date','签到日期'],['time','签到时间'],['status','签到状态'],['reward','获得积分','number'],['source','来源'],['entryId','关联积分变动编号']]},
 profile:{title:'本人账号资料',single:true,fields:[['customerId','客户编号'],['accountId','本人账号标识'],['name','姓名'],['gender','性别',['男','女','未知','未说明']],['phone','本人电话','tel'],['accountSource','账号关联来源'],['accountStatus','账号关联状态']]},
 arrangement:{title:'本客户服务安排',single:true,fields:[['cycleId','管理周期编号'],['tier','服务档位'],['stage','当前管理阶段'],['manager','负责健管师'],['start','入组日期','date'],['end','计划结束日期','date'],['state','周期状态'],['original','原安排','textarea'],['reason','调整说明','textarea'],['author','调整人'],['date','调整时间','datetime-local']]},
 authorization:{title:'本人授权请求与结果',fields:[['id','授权请求编号'],['subject','授权事项'],['target','授权对象'],['scope','授权范围','textarea'],['createdAt','发起时间','datetime-local'],['source','本人结果来源'],['resultAt','本人结果时间','datetime-local'],['result','本人授权结果'],['note','说明','textarea']]},
 family:{title:'家庭成员名单',fields:[['id','成员编号'],['name','成员姓名'],['relation','与客户关系'],['source','维护来源'],['date','记录日期','date'],['author','维护人'],['note','备注','textarea']]},
 devices:{title:'本人设备绑定',fields:[['id','绑定编号'],['serial','设备编号'],['type','设备类型'],['manufacturer','厂商'],['model','设备型号'],['boundAt','绑定日期','date'],['state','绑定状态'],['source','绑定来源'],['note','备注','textarea']]},
 indicators:{title:'指标历史与来源',fields:[['id','记录编号'],['key','已有指标'],['value','原记录值'],['unit','原单位'],['date','实际测量时间'],['source','设备或报告来源'],['sourceId','来源记录编号'],['version','来源版本']]},
 reports:{title:'本人报告附件',fields:[['id','报告编号'],['name','报告名称'],['type','报告分类'],['date','资料日期','date'],['source','来源'],['sourceVersion','第三方来源版本'],['status','原核对状态'],['fileName','原件名称'],['originalUrl','原件地址','url'],['mockText','原件文字','textarea'],['reviewer','核对人'],['reviewedAt','核对时间','datetime-local']]},
 extraction:{title:'报告指标候选与历次核对',fields:[['id','核对记录编号'],['reportId','所属报告编号'],['key','统一指标名称'],['fieldId','统一字段引用'],['value','候选原值'],['unit','原单位'],['measuredAt','原测量时间'],['sourceVersion','第三方来源版本'],['result','核对结果',['待核对','采用','不采用','需补充']],['reason','核对说明','textarea'],['reviewer','核对人'],['reviewedAt','核对时间','datetime-local']]},
 team:{title:'本人真人非医疗服务团队',fields:[['id','成员编号'],['name','姓名'],['role','岗位',['健康管理师','营养师','心理咨询师','服务协调人员']],['responsibility','服务职责','textarea'],['serviceTime','服务时间'],['channel','已有联系渠道'],['visible','对客展示',['展示','隐藏']],['source','分配来源'],['date','分配日期','date']]},
 conversation:{title:'已有AI健康管家问答与转写',fields:[['id','对话编号'],['date','记录时间','datetime-local'],['source','来源'],['kind','记录类型',['文字问答','语音转写','真人沟通记录']],['speaker','发言方'],['text','完整原文','textarea'],['attachment','附件或来源地址','url'],['version','来源版本']]},
 pointAccounts:{title:'本人积分账户',fields:[['id','账户标识'],['balance','积分余额','number'],['earned','累计获得','number'],['consumed','累计消耗','number'],['lastChange','最后变动时间','datetime-local']]},
 pointEntries:{title:'本人积分变动流水',fields:[['id','流水编号'],['accountId','所属账户标识'],['date','实际变动时间','datetime-local'],['kind','获得或消耗',['获得','消耗']],['quantity','积分数量','number'],['activity','积分动向'],['balance','变动后余额','number'],['reference','关联事项'],['source','记录来源']]},
 rights:{title:'本人非医疗收费权益',fields:[['id','权益编号'],['name','服务项目'],['type','类型'],['acquiredAt','获取时间','datetime-local'],['source','权益来源'],['orderId','订单编号'],['total','总次数','number'],['used','已用次数','number'],['remaining','剩余次数','number'],['validFrom','有效期开始','date'],['validUntil','有效期结束','date'],['status','权益状态'],['provider','提供方'],['serviceLevel','服务性质'],['prizeSource','中奖权益归属'],['reference','权益查看码'],['queryUrl','权益二维码地址'],['snapshot','购买时组成快照','textarea']]},
 usages:{title:'权益逐次使用记录',fields:[['id','使用记录编号'],['rightId','所属权益编号'],['service','非医疗服务项目'],['date','实际使用时间','datetime-local'],['plannedStart','计划开始','datetime-local'],['plannedEnd','计划结束','datetime-local'],['actualStart','实际开始','datetime-local'],['actualEnd','实际结束','datetime-local'],['location','服务地点或方式'],['quantity','本次使用次数','number'],['staff','执行人员'],['source','记录来源'],['appointmentId','预约编号'],['serviceId','实际服务记录编号'],['prizeSource','中奖来源'],['note','实际内容','textarea']]},
 appointments:{title:'本人权益预约与逐次安排',fields:[['id','预约编号'],['rightId','关联权益编号'],['planId','关联个人方案'],['cycleId','所属周期'],['service','非医疗服务项目'],['provider','服务方或门店'],['date','预约时间','datetime-local'],['plannedStart','计划开始','datetime-local'],['plannedEnd','计划结束','datetime-local'],['location','服务地点'],['staff','服务人员'],['actualStart','实际开始','datetime-local'],['actualEnd','实际结束','datetime-local'],['status','预约状态',['待到店','服务中','已完成','已取消']],['arrivedAt','到店时间','datetime-local'],['leftAt','离店时间','datetime-local'],['actualId','实际服务记录编号'],['note','备注','textarea']]},
 execution:{title:'本人执行记录',fields:[['id','记录编号'],['title','执行事项'],['date','实际发生时间'],['submittedAt','实际提交时间'],['value','原填写值'],['unit','原单位'],['status','原状态'],['feedback','本人反馈'],['source','来源'],['planId','关联个人方案'],['cycleId','所属周期'],['contentTitle','事项名称'],['behaviorCategory','行为分类'],['contentCategory','打卡内容分类',['看一看','玩一玩','读一读','答一答','测一测']]]},
 reading:{title:'本人阅读观看与收藏记录',fields:[['id','记录编号'],['content','内容名称'],['contentCategory','打卡内容分类',['看一看','玩一玩','读一读','答一答','测一测']],['kind','阅读或互动类型'],['date','发生时间','datetime-local'],['version','内容版本'],['status','原记录状态'],['favorite','收藏情况'],['feedback','已有反馈','textarea'],['source','来源']]}
};
const pathOf=r=>String(r||'').split('?')[0];
const rows=v=>Array.isArray(v)?v:[];
const obj=v=>v&&typeof v==='object'?v:{};
const str=v=>v==null?'':typeof v==='object'?JSON.stringify(v):String(v);
const routePid=r=>{const p=pathOf(r).split('/');if(p[0]==='client')return decodeURIComponent(p[1]||'');const q=new URLSearchParams(String(r).split('?')[1]||'');const from=q.get('from')||'';return q.get('customer')||(from.startsWith('client/')?decodeURIComponent(from.split('/')[1]):'');};
let active={route:'',context:null};
function state(){try{return JSON.parse(localStorage.getItem(STORAGE)||'{}');}catch{return {};}}
function keyFor(pid,kind){return pid+'::'+kind;}
function saveRows(pid,kind,data){const s=state();s[keyFor(pid,kind)]=data;localStorage.setItem(STORAGE,JSON.stringify(s));}
function seed(p,kind,db){
 const name=p.name||'',cycle=obj(p.cycle);
 if(kind==='offline')return clientOfflineRows(p,{...offlineData(p,db),includeOverrides:false,includePatientSubmissions:false}).map(r=>({...r.raw,id:r.id,recordType:r.kind,service:r.name,plannedStart:r.planned,actualStart:r.actual,location:r.location,staff:r.owner,status:r.status,source:r.raw.source||r.source,note:r.raw.note||r.raw.remark||r.raw.content||r.raw.reason||r.raw.result||''}));
 if(kind==='directory')return catalogue.categories.map(c=>({id:c.id,name:c.name,count:clientArchiveForms(p,[c.id]).length,source:'当前适用档案',target:'#client/'+encodeURIComponent(p.id)+'/details?category='+c.id}));
 if(kind==='pending')return rows(db.queue).filter(q=>q.patientId===p.id&&!['已反馈','已完成','已取消'].includes(q.status)).map(q=>({...q,name:q.title||q.kind,type:q.kind,date:q.due,source:q.direction||''}));
 if(kind==='support')return supportRequests(p).map(r=>({...r,source:r.source||'企业微信'}));
 if(kind==='detection')return rows(p.detections||p.tests).map(r=>({...r}));
 if(kind==='signins')return rows(p.signins).length?p.signins.map(r=>({...r})):clientDisplayRows(p,kind);
 if(kind==='reading')return rows(p.readingRecords||p.contentActivity).length?rows(p.readingRecords||p.contentActivity).map(r=>({...r,content:r.content||r.name||'',kind:r.kind||r.type||'',favorite:r.favorite===true?'已收藏':r.favorite===false?'未收藏':r.favorite})):clientDisplayRows(p,kind);
 if(kind==='orders'){const view=customerCommerce(db,p.id);return [...rows(view.orders),...rows(view.legacyOrders)].map(r=>({...r,createdAt:r.createdAt||r.date,name:r.name||r.items?.map(i=>i.name||i.productName).join('、')||'',amount:r.amount??r.totalAmount??r.total??r.price??'',source:r.source||r.sourceKind||'',items:r.items||r.snapshot||'',delivery:typeof r.delivery==='string'?r.delivery:r.deliveryMethod||r.delivery?.method||'',...orderDisplayContact(r)}));}
 if(kind==='aftersales'){const orderIds=new Set(seed(p,'orders',db).map(r=>r.id));return rows(db.pcCommerce?.afterSales||db.pcCommerce?.aftersales).filter(r=>r.customerId===p.id||orderIds.has(r.orderId)).map(r=>({...r}));}
 if(kind==='profile')return [{id:'profile',customerId:p.id,accountId:p.accountId||p.accountCode||'',name,gender:p.gender||p.sex||'',phone:p.phone||'',accountSource:p.accountSource||'',accountStatus:p.accountId?'已有账号关联':''}];
 if(kind==='arrangement')return [{id:'arrangement',cycleId:cycle.id||'',tier:p.serviceTier||p.stratum||'',stage:cycle.stage||'',manager:p.manager||'',start:cycle.start||cycle.startDate||'',end:cycle.end||cycle.endDate||'',state:cycle.state||''}];
 if(kind==='reports')return rows(p.reports).map(r=>({...r}));
 if(kind==='indicators')return rows(p.metrics).map((r,i)=>({...r,id:r.id||'metric-'+i,sourceId:r.sourceId||r.reportId||r.deviceId||''}));
 if(kind==='extraction')return rows(p.reports).flatMap(r=>(Array.isArray(r.values)?r.values:r.values&&typeof r.values==='object'?Object.entries(r.values).map(([key,value])=>typeof value==='object'?{key,...value}:{key,value}):rows(r.extractedValues||r.candidates)).map((v,i)=>({...v,id:r.id+'-candidate-'+i,reportId:r.id,sourceVersion:r.sourceVersion||'',result:r.status||'待核对',reviewer:r.verifiedBy||'',reviewedAt:r.verifiedAt||''})));
 if(kind==='devices')return rows(p.devices).map((r,i)=>({...r,id:r.id||'binding-'+i,serial:r.serial||r.number||r.deviceId||r.sn||'',model:r.model||r.name||'',state:r.status||r.state||'',receiveStatus:r.receiveStatus||''}));
 if(kind==='team'){const manager=getClientManager(p,{db});return rows(p.serviceTeam).length?p.serviceTeam.map(r=>({...r})):manager!=='待指定'?[{id:'manager-'+p.id,name:manager,role:'健康管理师',channel:'企业微信'}]:[];}
 if(kind==='conversation'){const list=rows(p.chat).flatMap((r,i)=>{const base={...r,id:r.id||'conversation-'+i,kind:r.kind||'文字问答',source:r.source||'AI健康管家'};if(r.question||r.answer)return [...(r.question?[{...base,id:base.id+'-question',text:r.question,speaker:'客户'}]:[]),...(r.answer?[{...base,id:base.id+'-answer',text:r.answer,speaker:'AI健康管家'}]:[])];return [{...base,text:r.text||r.content||'',speaker:r.speaker||r.role||''}];}).filter(r=>r.text);return list.length?list:clientDisplayRows(p,kind);}
 if(kind==='execution')return [...rows(p.tasks).map((r,i)=>({...r,id:r.id||'task-'+i,title:r.title||r.name||'',date:r.occurredAt||'',submittedAt:r.submittedAt||'',value:r.value||r.result||'',feedback:r.feedback||'',cycleId:r.cycleId||'',planId:r.planId||''})),...originalExecutionRows(p).map(r=>({...r,title:r.name,value:r.actualValue||'',feedback:r.feedback||r.text||''})),...clientPlanSubmittedExamples(p)];
 if(kind==='rights'){try{return rows(customerCommerce(db,p.id).entitlements).map(r=>{
  const order=rows(db.pcCommerce?.orders).find(o=>o.id===r.orderId&&o.customerId===p.id),voucher=rows(db.pcCommerce?.vouchers).find(v=>v.id===r.sourceId&&v.customerId===p.id);
  return {...r,id:r.id||r.reference,name:r.name,type:r.type||r.entitlementType||'服务权益',acquiredAt:r.acquiredAt||r.grantedAt||r.receivedAt||r.createdAt||r.date||voucher?.grantedAt||voucher?.createdAt||order?.paidAt||order?.createdAt||(r.sourceKind==='membership'?p.membership?.acquiredAt||p.membership?.start:'')||'',source:r.source||r.sourceKind,serviceLevel:r.serviceLevel||'非医疗级',queryUrl:r.queryUrl||r.qrUrl||'',snapshot:r.snapshot||''};
 });}catch{return [];}}
 if(kind==='appointments'){try{const list=rows(customerCommerce(db,p.id).appointments).map(r=>({...r,service:r.service||r.productName||r.name||'',date:r.appointmentAt||r.date||'',plannedStart:r.plannedStart||r.appointmentAt||r.date||'',plannedEnd:r.plannedEnd||r.endAt||'',actualStart:r.actualStart||r.startedAt||r.arrivedAt||'',actualEnd:r.actualEnd||r.finishedAt||r.leftAt||'',location:r.location||r.place||r.storeName||'',staff:r.staff||r.owner||'',provider:r.storeName||r.provider||r.storeId||''}));return list.length?list:clientDisplayRows(p,kind);}catch{return clientDisplayRows(p,kind);}}
 if(kind==='pointAccounts')return rows(p.pointAccounts).length?p.pointAccounts.map(r=>({...r})):clientDisplayRows(p,kind);
 if(kind==='pointEntries')return rows(p.pointEntries).length?p.pointEntries.map(r=>({...r})):clientDisplayRows(p,kind);
 if(kind==='family')return rows(p.familyMembers).length?p.familyMembers.map(r=>({...r})):clientDisplayRows(p,kind);
 if(kind==='usages')return rows(p.entitlementUsages).length?p.entitlementUsages.map(r=>({...r})):clientDisplayRows(p,kind);
 return [];
}
function browserCheckinRows(p){
 const stored=JSON.parse(globalThis.localStorage?.getItem('patient-checkin-business-v1:'+p.id)||'{}');
 return rows(stored.checkinMock?.records).filter(row=>(!row.customerId||row.customerId===p.id)&&(!row.patientId||row.patientId===p.id))
  .map(row=>({...row,patientId:p.id,customerId:p.id,sourceRecordId:row.id,title:row.name,
   recordFields:row.rows||[],source:'患者移动端'}));
}
function records(p,kind,db){const s=state(),k=keyFor(p.id,kind),saved=Object.hasOwn(s,k)?s[k]:seed(p,kind,db);if(kind==='execution')return [...new Map([...browserCheckinRows(p),...saved].map(row=>[row.sourceRecordId||row.id,row])).values()];return kind==='reports'?clientReportRows(p,saved):saved;}
export function clientExecutionRecords(p,db){return records(p,'execution',db);}
export function clientReportRecords(p,db){return records(p,'reports',db);}
function offlineData(p,db){
 const appointments=records(p,'appointments',db),legacy=customerCommerce(db,p.id).legacyAppointments;
 const usages=records(p,'usages',db),fulfillments=rows(db.pcCommerce?.fulfillments).filter(r=>r.customerId===p.id&&['服务使用','服务核销'].includes(r.type)&&!usages.some(u=>u.id===r.id||u.redemptionId===r.id)).map(r=>({...r,service:r.productName||r.service,redeemedAt:r.status==='已核销'?r.redeemedAt||r.date||r.createdAt:'',redeemedBy:r.redeemedBy||r.staff}));
 return {appointments:[...appointments,...legacy.filter(r=>!appointments.some(a=>a.id===r.id))],usages:[...usages,...fulfillments]};
}
function button(label,act,attrs='',primary=false){return '<button type="button" class="'+(primary?'btn primary':'text-button')+'" data-pc-proto-client="'+act+'" '+attrs+'>'+e(label)+'</button>';}
const attrs=(p,kind,id='')=>'data-customer="'+e(p.id)+'" data-kind="'+kind+'" data-record="'+e(id)+'"';
const listFields={profile:['name','gender','phone','accountId','accountStatus'],arrangement:['cycleId','tier','stage','manager','start','end','state'],authorization:['id','subject','target','scope','createdAt','result','resultAt'],family:['name','relation','source','date','author'],devices:['serial','type','manufacturer','model','boundAt','state','receiveStatus'],indicators:['key','value','unit','date','source','sourceId'],reports:['name','type','date','source','sourceVersion','status','fileName'],extraction:['reportId','key','value','unit','sourceVersion','result','reviewer','reviewedAt'],team:['name','role','responsibility','serviceTime','channel','visible'],conversation:['date','kind','speaker','text','source','version'],pointAccounts:['id','balance','earned','consumed','lastChange'],pointEntries:['date','kind','quantity','activity','reference','source'],rights:['id','name','source','total','used','remaining','validFrom','validUntil','status'],usages:['rightId','service','date','quantity','staff','source','appointmentId'],appointments:['service','rightId','provider','date','status','arrivedAt','leftAt'],execution:['title','date','submittedAt','value','unit','status','feedback'],reading:['content','kind','date','status','favorite','feedback']};
const labelFor=(kind,key)=>schemas[kind].fields.find(f=>f[0]===key)?.[1]||key;
const subsectionLabels={orders:'订单',aftersales:'售后',directory:'档案目录',pending:'待处理事项',support:'联系与困难',detection:'检测资料',signins:'签到记录',archive:'专业档案',profile:'账号资料',authorization:'本人授权',reports:'报告附件',extraction:'候选指标核对',devices:'设备绑定',indicators:'指标历史',pointAccounts:'积分账户',pointEntries:'积分流水',team:'真人服务团队',conversation:'问答与转写',rights:'服务权益',usages:'使用记录',appointments:'预约安排',execution:'执行记录',reading:'阅读与收藏',family:'家庭名单',arrangement:'服务安排'};
const queryFor=route=>new URLSearchParams(String(route).split('?')[1]||'');
function selectedKind(route,kinds){const requested=queryFor(route).get('tab');return kinds.includes(requested)?requested:kinds[0];}

function picker(route,context,p){return '<div id="client-prototype-filter" class="pc-list-filters">'+select('客户','proto-client-context',[['','请选择客户'],...context.patients.map(x=>[x.id,(x.name||'未填写姓名')+' / '+pcDisplayNumber(x.id)])],p?.id||'').replace('class="field"','class="pc-filter-field"')+'</div>';}
function filterHost(){return '<div id="client-prototype-filter" class="pc-list-filters"></div>';}
function rowActions(p,kind,index){return button('详情','view',attrs(p,kind,index))+(!schemas[kind].readonly?button('编辑','edit',attrs(p,kind,index)):'')+button('更多','more',attrs(p,kind,index));}
function personalTeamTable(p,db){
 const data=records(p,'team',db).map((row,index)=>({id:row.id||'member-'+index,patientId:p.id,cells:[e(row.name||'—'),e(row.role||'—'),e(row.responsibility||'—'),e(row.serviceTime||'—'),e(row.channel||'—'),e(row.visible||'—'),'<div class="inline-actions">'+button('详情','view',attrs(p,'team',String(index)))+button('编辑','edit',attrs(p,'team',String(index)))+button('删除','delete',attrs(p,'team',String(index)))+'</div>']}));
 return businessTable('服务团队',['人员姓名','岗位','服务职责','服务时间','联系渠道','对客展示','操作'],data,'client-service-team-'+p.id,'暂无服务人员',[],{customerScoped:true,statusFilter:false,actions:clientRelatedAction(p,'services')+clientRelatedAction(p,'messages')+clientRelatedAction(p,'preferences')+currentClientAction('沟通汇总与投诉','communications',p.id)+button('新增成员','edit',attrs(p,'team'),true)});
}
function personalRightsTable(p,db){
 const recordsForCustomer=records(p,'rights',db),count=value=>value===null||value===undefined||value===''?'—':e(value);
 const data=recordsForCustomer.map((row,index)=>({id:row.id,patientId:p.id,cells:[e(row.name||'—'),e(row.type||'服务权益'),e(String(row.acquiredAt||'—').replace('T',' ')),count(row.total),count(row.used),count(row.remaining),'<div class="inline-actions">'+button('详情','view',attrs(p,'rights',String(index)))+'<button type="button" class="text-button" data-pc-proto-client="more" '+attrs(p,'rights',String(index))+' aria-haspopup="menu" aria-expanded="false">更多</button></div>']}));
 return businessTable('个人权益',['项目','类型','获取时间','总数量','已使用数量','待使用数量','操作'],data,'client-personal-rights-'+p.id,'暂无权益记录',[],{customerScoped:true,statusFilter:false,actions:button('新增权益','edit',attrs(p,'rights'),true)});
}
let rightsMenu=null,rightsMenuTrigger=null,rightsMenuInstalled=false;
function closeRightsMenu(){rightsMenu?.remove();rightsMenu=null;rightsMenuTrigger?.setAttribute('aria-expanded','false');rightsMenuTrigger=null;}
function openRightsMenu(trigger,p,index){
 if(rightsMenuTrigger===trigger){closeRightsMenu();return;}closeRightsMenu();
 const menu=document.createElement('div');menu.className='rs-select-menu pc-client-rights-menu';menu.role='menu';
 menu.innerHTML=button('编辑','edit',attrs(p,'rights',index))+button('查看权益码','entitlement-code',attrs(p,'rights',index))+'<a class="text-button" data-pc-proto-client="navigate" href="#client/'+encodeURIComponent(p.id)+'/framework/rights?tab=usages">逐次使用</a><a class="text-button" data-pc-proto-client="navigate" href="#client/'+encodeURIComponent(p.id)+'/framework/rights?tab=appointments">预约安排</a>'+button('删除','delete',attrs(p,'rights',index));
 for(const item of menu.children){item.role='menuitem';item.tabIndex=-1;}
 document.body.append(menu);rightsMenu=menu;rightsMenuTrigger=trigger;trigger.setAttribute('aria-expanded','true');
 const rect=trigger.getBoundingClientRect(),height=menu.getBoundingClientRect().height;
 menu.style.left=Math.max(8,Math.min(rect.right-160,window.innerWidth-168))+'px';menu.style.top=(rect.bottom+height+8<window.innerHeight?rect.bottom+4:Math.max(8,rect.top-height-4))+'px';
 menu.addEventListener('click',event=>{const b=event.target.closest('[data-pc-proto-client]');if(!b)return;event.preventDefault();closeRightsMenu();handleButton(b);});
 menu.addEventListener('keydown',event=>{const items=[...menu.children],i=items.indexOf(document.activeElement);if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?items.length-1:(i+(event.key==='ArrowUp'?-1:1)+items.length)%items.length;items[next].focus();}});
 if(!rightsMenuInstalled){rightsMenuInstalled=true;document.addEventListener('pointerdown',event=>{if(rightsMenu&&!rightsMenu.contains(event.target)&&!rightsMenuTrigger?.contains(event.target))closeRightsMenu();});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&rightsMenu){const button=rightsMenuTrigger;closeRightsMenu();button?.focus();}});window.addEventListener('scroll',closeRightsMenu,true);window.addEventListener('resize',closeRightsMenu);}
}
function offlinePage(p,db){
 const indices=new Map(records(p,'offline',db).map((row,index)=>[row.id,index]));
 return renderClientOffline(p,{...offlineData(p,db),addAction:button('新增记录','edit',attrs(p,'offline'),true),recordActions:row=>{
  const index=indices.get(row.id);
  return index===undefined?'':button('编辑','edit',attrs(p,'offline',String(index)))+button('删除','delete',attrs(p,'offline',String(index)));
 }});
}
function tablePanel(p,kind,db){
 const def=schemas[kind],data=records(p,kind,db),columns=(listFields[kind]||def.fields.map(f=>f[0])).map(key=>def.fields.find(f=>f[0]===key)),width=key=>/date|At$|Change/.test(key)?136:/total|used|remaining|balance|earned|consumed|quantity/.test(key)?112:/status|state|visible/.test(key)?112:['text','feedback','responsibility','scope'].includes(key)?240:180;
 return '<section class="card pc-list-panel" data-client-proto-panel="'+kind+'"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(def.title)+(kind==='family'?' · '+data.length+'人':'')+'</h2><span class="pc-list-count">共'+data.length+'条</span></div><div class="inline-actions">'+(!def.readonly?button(def.single?'编辑':'新增','edit',attrs(p,kind),true):'')+'</div></div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" style="min-width:'+columns.reduce((n,[key])=>n+width(key),180)+'px" data-ui-list data-ui-filter-host="client-prototype-filter" data-ui-list-id="prototype-client-'+e(p.id+'-'+kind)+'"><colgroup>'+columns.map(([key])=>'<col style="width:'+width(key)+'px">').join('')+'<col style="width:180px"></colgroup><thead><tr>'+columns.map(([key,label])=>'<th'+(/次数|数量|余额|累计/.test(label)?' data-ui-number':'')+'>'+e(label)+'</th>').join('')+'<th data-ui-operation>操作</th></tr></thead><tbody>'+data.map((r,i)=>'<tr data-row-key="'+e(r.id||i)+'">'+columns.map(([key])=>'<td title="'+e(str(r[key]))+'">'+e(str(r[key])||'—')+'</td>').join('')+'<td data-ui-operation><div class="inline-actions">'+rowActions(p,kind,String(i))+'</div></td></tr>').join('')+'</tbody></table></div></section>';
}
function summary(kind,r){
 const parts=[];const add=(label,value)=>{if(value!==undefined&&value!==null&&value!=='')parts.push(label+'：'+str(value));};
 if(kind==='pointAccounts'){add('余额',r.balance);add('累计获得',r.earned);add('累计消耗',r.consumed);}
 else if(kind==='pointEntries'){add(r.kind||'变动',r.quantity);add('活动',r.activity);}
 else if(kind==='rights'){add('总次数',r.total);add('已用',r.used);add('剩余',r.remaining);add('有效期', [r.validFrom,r.validUntil].filter(Boolean).join(' 至 '));}
 else if(kind==='usages'){add('服务',r.service);add('使用次数',r.quantity);add('执行人员',r.staff);add('实际时段',[r.actualStart,r.actualEnd].filter(Boolean).join(' 至 '));add('地点',r.location);}
 else if(kind==='indicators'||kind==='detection')add(r.key||r.name||'原值',str(r.value)+(r.unit?' '+r.unit:''));
 else if(kind==='devices'){add('型号',r.model);add('厂商',r.manufacturer);add('来源',pcDisplayText(r.source));}
 else if(kind==='reports'){add('分类',r.type);add('原件',r.fileName);}
 else if(kind==='extraction'){add(r.key||'候选值',str(r.value)+(r.unit?' '+r.unit:''));add('核对',r.result);}
 else if(kind==='conversation'){add('发言方',r.speaker);add('原文',r.text);}
 else if(kind==='appointments'){const accompany=isAccompanyAppointment(r);add(accompany?'预约时间':'计划时段',[r.plannedStart||r.date,r.plannedEnd].filter(Boolean).join(' 至 '));add(accompany?'陪诊人员':'服务人员',r.staff);add('地点',r.location);}
 else if(kind==='orders'){add('订单编号',r.orderId||r.id);add(pcOrderDeliveryLabel(r.delivery),r.delivery);add('订单金额',r.amount);}
 else if(kind==='profile'){add('性别',r.gender);add('本人电话',r.phone);}
 else if(kind==='directory')add('适用表单',r.count);
 else for(const key of ['relation','role','responsibility','manager','tier','stage','scope','feedback','note','text','value','unit','provider','amount','reason'])add(labelFor(kind,key),r[key]);
 return parts.join('；');
}
function projection(p,kinds,db){return kinds.flatMap(kind=>records(p,kind,db).map((record,index)=>({kind,record,index,p,id:JSON.stringify([p.id,kind,record.id||index]),title:kind==='profile'?'基本资料':record.name||record.title||record.subject||record.service||record.key||record.content||record.type||subsectionLabels[kind]||schemas[kind].title,date:record.date||record.createdAt||record.boundAt||record.lastChange||record.measuredAt||'',status:record.status||record.state||record.result||record.accountStatus||record.visible||'',source:record.source||record.author||record.staff||record.manager||record.channel||record.reviewer||'',detail:summary(kind,record)})));}
function unifiedTable(route,people,kinds,db,title,includePicker='',actions=''){
 const q=queryFor(route),focus=q.get('record')||'',data=people.flatMap(p=>projection(p,kinds,db)).filter(item=>!focus||[item.record.id,item.record.reportId,item.record.sourceRecordId,item.id].includes(focus)),requested=q.get('recordType')||q.get('tab')||'';
 const rightsList=pathOf(route)==='customer-rights';
 const customerScoped=pathOf(route).startsWith('client/')||(pathOf(route).startsWith('page-requirements/')&&!!routePid(route));
 const filters=[{key:'recordType',label:rightsList?'权益类型':'记录类型',options:[['','全部'],...kinds.map(k=>[k,subsectionLabels[k]||schemas[k].title])],selected:kinds.includes(requested)?requested:''}];
 if(!customerScoped&&people.length>1)filters.unshift({key:'customer',label:'客户',options:[['','全部'],...people.map(p=>[p.id,(p.name||'未填写姓名')+' · '+pcDisplayNumber(p.id)])],selected:routePid(route)});
 const statuses=[...new Set(data.map(r=>r.status).filter(Boolean))];if(statuses.length)filters.push({key:'recordState',label:'状态',options:[['','全部'],...statuses.map(v=>[v,v])]});
 if(rightsList)return (includePicker||filterHost())+'<section class="card pc-list-panel" data-client-proto-unified><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(title)+'</h2><span class="pc-list-count">共'+data.length+'条</span></div><div class="inline-actions">'+actions+(kinds.some(k=>!schemas[k].readonly&&!schemas[k].single)?button('新增','new-kind','data-kinds="'+e(kinds.filter(k=>!schemas[k].readonly&&!schemas[k].single).join(','))+'" data-customer="'+e(people.length===1?people[0].id:'')+'"',true):'')+'</div></div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" style="min-width:1580px" data-ui-list="client-unified-'+e(people.map(p=>p.id).join('-')+'-'+kinds.join('-'))+'" data-ui-filter-host="client-prototype-filter" data-ui-status-filter="off" data-ui-filters="'+e(JSON.stringify(filters))+'"><colgroup><col style="width:180px"><col style="width:180px"><col style="width:180px"><col style="width:160px"><col style="width:136px"><col style="width:112px"><col style="width:180px"><col style="width:280px"><col style="width:180px"></colgroup><thead><tr><th>客户姓名</th><th>客户编号</th><th>项目／事项</th><th>权益类型</th><th data-ui-date>记录日期</th><th>状态／结果</th><th>来源／责任人</th><th>内容摘要</th><th data-ui-operation>操作</th></tr></thead><tbody>'+data.map(r=>'<tr data-row-key="'+e(r.id)+'" data-ui-filter-values="'+e(JSON.stringify({recordType:r.kind,recordState:r.status,customer:r.p.id}))+'"><td>'+e(r.p.name||'未填写姓名')+'</td><td>'+e(pcDisplayNumber(r.p.id))+'</td><td>'+e(r.title)+'</td><td>'+e(subsectionLabels[r.kind]||schemas[r.kind].title)+'</td><td>'+e(r.date||'—')+'</td><td>'+e(r.status||'—')+'</td><td>'+e(pcDisplayText(r.source)||'—')+'</td><td title="'+e(r.detail)+'">'+e(r.detail||'—')+'</td><td data-ui-operation><div class="inline-actions">'+rowActions(r.p,r.kind,String(r.index))+'</div></td></tr>').join('')+'</tbody></table></div></section>';
 const customerColumn=customerScoped?'':'<col style="width:180px">';
 return (includePicker||filterHost())+'<section class="card pc-list-panel" data-client-proto-unified><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(title)+'</h2><span class="pc-list-count">共'+data.length+'条</span></div><div class="inline-actions">'+actions+(kinds.some(k=>!schemas[k].readonly&&!schemas[k].single)?button('新增','new-kind','data-kinds="'+e(kinds.filter(k=>!schemas[k].readonly&&!schemas[k].single).join(','))+'" data-customer="'+e(people.length===1?people[0].id:'')+'"',true):'')+'</div></div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" style="min-width:'+(customerScoped?1400:1580)+'px" data-ui-list="client-unified-'+e(people.map(p=>p.id).join('-')+'-'+kinds.join('-'))+'" data-ui-filter-host="client-prototype-filter" data-ui-status-filter="off" data-ui-filters="'+e(JSON.stringify(filters))+'"><colgroup><col style="width:160px">'+customerColumn+'<col style="width:180px"><col style="width:180px"><col style="width:136px"><col style="width:112px"><col style="width:180px"><col style="width:280px"><col style="width:180px"></colgroup><thead><tr><th>记录类型</th>'+(customerScoped?'':'<th>客户</th>')+'<th>记录编号</th><th>项目／事项</th><th data-ui-date>记录日期</th><th>状态／结果</th><th>来源／责任人</th><th>内容摘要</th><th data-ui-operation>操作</th></tr></thead><tbody>'+data.map(r=>'<tr data-row-key="'+e(r.id)+'" data-ui-filter-values="'+e(JSON.stringify({recordType:r.kind,recordState:r.status,customer:r.p.id}))+'"><td>'+e(subsectionLabels[r.kind]||schemas[r.kind].title)+'</td>'+(customerScoped?'':'<td>'+e(r.p.name||'未填写姓名')+'<small>'+e(pcDisplayNumber(r.p.id))+'</small></td>')+'<td>'+e(pcDisplayNumber(r.record.id||r.id))+'</td><td>'+e(r.title)+'</td><td>'+e(r.date||'—')+'</td><td>'+e(r.status||'—')+'</td><td>'+e(pcDisplayText(r.source)||'—')+'</td><td title="'+e(r.detail)+'">'+e(r.detail||'—')+'</td><td data-ui-operation><div class="inline-actions">'+rowActions(r.p,r.kind,String(r.index))+'</div></td></tr>').join('')+'</tbody></table></div></section>';
}
function recordPage(route,p,kinds,db,includePicker=''){return unifiedTable(route,[p],kinds,db,'客户记录',includePicker);}

const operations={
 'client-basic':['本人基本信息',['profile']], 'client-authorization':['本人授权请求',['authorization']],
 'client-arrangement':['本客户服务安排',['arrangement']],
 'client-conversation':['已有问答记录',['conversation']], 'client-indicators':['指标历史与来源',['indicators']],
 'customer-points':['客户积分账户明细',['pointAccounts','pointEntries']], 'rights-history':['权益逐次使用记录',['rights','usages','appointments']]
};
function customerPage(context,p,tab,body){return '<div class="pc-client-archive pc-client-workspace" data-client-prototype>'+renderPcClientWorkspaceHeader(p,tab,context)+'<div class="pc-client-workspace-body">'+body+'</div></div>';}
function checkinRecords(p,db,context=active.context){
 const entries=readClientPointRows(p);
 return submittedCheckinRows([...records(p,'execution',db).map((row,index)=>({...row,pcSourceKind:'execution',pcSourceIndex:index})),...submittedContentCheckinRows(records(p,'reading',db),p.id),...clientActivityRows(p,context||{patients:[p],db},records(p,'signins',db))]).map(row=>({...row,list:checkinListItem(row,entries)}));
}
function checkinAction(p,row,label,action='checkin-view'){
 return button(label,action,attrs(p,'execution')+' data-checkin-id="'+e(row.id)+'"');
}
function openCheckin(p,id,attachmentsOnly=false){
 const row=checkinRecords(p,active.context.db).find(item=>item.id===id);if(!row)return;
 const info=row.list,formatTime=value=>String(value||'—').replace('T',' '),points=info.points===null?'未关联积分流水':String(info.points)+'积分';
 const details=[['行为分类',info.category],['打卡内容分类',info.contentCategory||'—'],['执行事项',info.name],['实际发生时间',formatTime(row.occurredAt||row.date)],['打卡时间',formatTime(row.submittedAt)],['记录内容／结果',executionRecordContent(p,row)],['个人方案',row.planTitle||row.planName||'—'],['打卡来源',row.planItemId?'方案任务':row.planId?'已关联方案':row.pcSourceKind==='activity'?'自主打卡':'日常打卡'],['计划执行日期',row.planDate||row.scheduledDate||'—'],['关联任务',row.taskTitle||row.title||row.name||'—'],['本次积分',points]];
 modal(attachmentsOnly?'打卡照片与附件':'打卡记录详情','<div class="pc-commerce pc-checkin-details">'+(!attachmentsOnly?'<table class="pc-detail-table" data-ui-detail><tbody>'+details.map(([label,value])=>'<tr><th>'+e(label)+'</th><td>'+e(value)+'</td></tr>').join('')+'</tbody></table>':'')+executionRecordDetails(p,{...row,attachments:info.attachments})+'</div><div class="form-actions">'+button('关闭','close')+'</div>');
 if(attachmentsOnly)document.querySelector('.pc-checkin-details>fieldset:first-of-type')?.remove();
}
function archiveButton(p,label,act,extra=''){return '<button type="button" class="btn secondary" data-act="'+act+'" data-pid="'+e(p.id)+'" '+extra+'>'+e(label)+'</button>';}
function contentFor(route,context){
 const activity=renderCustomerActivity(route,context,offlineData);if(activity!==null)return activity;
 const planSummary=renderPcPlanSummary(route,context,p=>records(p,'execution',context.db));if(planSummary!==null)return planSummary;
 const independent=renderClientPlanPrototype(route,context);if(independent!==null)return independent;
 const points=renderClientPointsPage(route,context);if(points!==null)return points;
 const path=pathOf(route),op=operations[path.split('/')[1]];
 if(path.startsWith('page-requirements/')&&op){const p=context.patients.find(x=>x.id===routePid(route));if(p){const tab=path.includes('family')?'framework/family':path.includes('conversation')?'framework/team':path.includes('indicators')?'framework/devices':path.includes('rights')?'framework/rights':path.includes('points')?'framework/points':'details';return customerPage(context,p,tab,recordPage(route,p,op[1],context.db));}return '<div data-client-prototype><div class="pc-title"><h1>'+e(op[0])+'</h1></div>'+picker(route,context,p)+'</div>';}
 const basic=path.match(/^client\/([^/]+)\/(basic-info|overview|details|conditions|orders|appointments|assessment)(?:\/[^/]+)?$/);
 if(basic){const p=context.patients.find(x=>x.id===decodeURIComponent(basic[1]));if(!p)return '<section class="card empty">客户不在当前服务范围</section>';const kind=basic[2];
  if(kind==='basic-info')return customerPage(context,p,kind,renderPcBasicInformation(p,context));
  if(kind==='assessment')return customerPage(context,p,'assessment',renderPcClientAssessmentHistory(p,context.allowPcRoute));
  if(kind==='appointments')return customerPage(context,p,'framework/offline',offlinePage(p,context.db));
  if(kind==='orders')return customerPage(context,p,kind,unifiedTable(route,[p],['orders','aftersales'],context.db,'订单记录'));
  if(kind==='conditions')return customerPage(context,p,'framework/devices',renderClientDetections(p));
  return customerPage(context,p,'details','<div data-client-document-view="details">'+renderClientBaseline(p)+'</div>');
 }
 const m=path.match(/^client\/([^/]+)\/framework\/(reports|devices|points|family|team|rights|execution|medication|checkins|followups|offline|favorites)$/);
 if(m){const p=context.patients.find(x=>x.id===decodeURIComponent(m[1]));if(!p)return '<section class="card empty">客户不在当前服务范围。</section>';const tab='framework/'+m[2];
  const query=queryFor(route),scope=assessmentSourceScope(query);
  if(m[2]==='medication')return customerPage(context,p,tab,renderClientMedicationPreview(p,clientPlanPreviewName(p),clientExecutionPlanConfiguration(p)));
  if(m[2]==='followups')return customerPage(context,p,tab,renderPcClientFollowupRecords(p,context,query.get('item')||'',scope));
  if(m[2]==='points')return customerPage(context,p,tab,renderClientPointLedger(p,context,queryFor(route).get('record')||''));
  if(m[2]==='favorites')return customerPage(context,p,tab,renderClientFavorites(p,records(p,'reading',context.db),context));
  if(m[2]==='team')return customerPage(context,p,tab,personalTeamTable(p,context.db));
  if(m[2]==='offline')return customerPage(context,p,tab,offlinePage(p,context.db));
  if(m[2]==='family')return customerPage(context,p,tab,renderClientFamily(p,context));
  if(m[2]==='reports'){
   const focus=queryFor(route).get('record')||'',reports=records(p,'reports',context.db).map((record,index)=>({record,index})).filter(({record})=>!focus||record.id===focus);
   const data=reports.map(({record:r,index})=>{
    const uploaded=uploadedReportFields(p,r);
    const reportDate=uploaded?.reportDate||r.reportDate||r.originalReportDate||'';
    const measuredAt=r.collectedAt||r.measuredAt||(uploaded?'':r.date);
    const category=uploaded?uploaded.category:r.category||r.type;
    return {id:r.id||'report-'+index,patientId:p.id,cells:[e(uploaded?.name||r.name||'未命名报告'),e(category||'—'),e(reportDate||'—'),e(String(measuredAt||'—').replace('T',' ')),'<div class="inline-actions">'+rowActions(p,'reports',String(index))+uploadedReportOriginalButton(p,r)+'</div>']};
   });
   return customerPage(context,p,tab,businessTable('报告附件',['报告名称','报告类别','原报告日期','采集时间','操作'],data,'client-report-attachments-'+p.id,'暂无报告附件',[],{tableClass:'pc-client-report-list',actions:clientRelatedAction(p,'reports')+button('新增报告','edit',attrs(p,'reports'),true)}));
  }
  const scopedRecords=m[2]==='execution'&&scope&&!inAssessmentSourceScope(clientExecutionPlanConfiguration(p),scope,{plan:true});
  if(m[2]==='checkins'||m[2]==='execution'&&(query.get('view')==='records'||scopedRecords)){
   const focus=query.get('record')||'',all=checkinRecords(p,context.db,context).filter(row=>inAssessmentSourceScope(row,scope)),submitted=all.filter(row=>(!focus||row.id===focus||row.sourceRecordId===focus)&&(!query.get('item')||row.planItemId===query.get('item'))),categories=[...new Set(all.map(row=>row.list.category))];
   const source=records(p,'execution',context.db);
   const data=submitted.map(row=>{const index=row.pcSourceIndex??source.findIndex(r=>r.id===row.id),sourceKind=row.pcSourceKind||'execution';return {id:row.id,patientId:p.id,filters:{behavior:row.list.category,contentCategory:row.list.contentCategory||'unclassified'},cells:[e(row.submittedAt.replace('T',' ')),e(row.list.category),e(row.list.contentCategory||'—'),e(row.list.name),e(executionRecordContent(p,row)),row.list.attachments.length?checkinAction(p,row,String(row.list.attachments.length)+'个附件','checkin-attachments'):'—',row.list.points===null?'<span title="未关联积分流水">—</span>':e(row.list.points),'<div class="inline-actions">'+checkinAction(p,row,'查看详情')+(scope||sourceKind==='activity'?'':button('编辑','edit',attrs(p,sourceKind,String(index)))+button('删除','delete',attrs(p,sourceKind,String(index))))+'</div>']};});
   return customerPage(context,p,scopedRecords?tab:'framework/checkins',businessTable(scopedRecords?'方案执行记录':'打卡记录',['打卡时间','行为分类','打卡内容分类','执行事项','记录内容／结果','照片／附件','本次积分','操作'],data,'client-checkin-records-'+p.id,'暂无打卡记录',[{key:'behavior',label:'行为分类',options:[['','全部'],...categories.map(value=>[value,value])]},{key:'contentCategory',label:'打卡内容分类',options:[['','全部'],...[...new Set([...PATIENT_CHECKIN_CONTENT_CATEGORIES.map(item=>item.name),...all.map(row=>row.list.contentCategory).filter(Boolean)])].map(value=>[value,value]),['unclassified','未标注']]}],{tableClass:'pc-client-checkins-table',statusFilter:false,actions:scope?'':button('新增打卡记录','edit',attrs(p,'execution'),true)}));
  }
  if(m[2]==='rights'&&!['usages','appointments'].includes(queryFor(route).get('tab')))return customerPage(context,p,tab,personalRightsTable(p,context.db));
  if(m[2]==='devices')return customerPage(context,p,tab,renderClientDetections(p,{actions:currentClientAction('绑定设备','bindings',p.id)}));
  if(m[2]==='execution'&&query.get('view')!=='records')return customerPage(context,p,tab,renderClientExecutionPlan(p,clientExecutionRecords(p,context.db).filter(row=>inAssessmentSourceScope(row,scope)),query.get('item')||'',scope?'':clientPlanPreviewName(p)));
  if(m[2]==='rights')return customerPage(context,p,tab,unifiedTable(route,[p],[queryFor(route).get('tab')],context.db,queryFor(route).get('tab')==='usages'?'权益使用记录':'权益预约安排'));
  const map={reports:['reports','extraction'],devices:['devices','detection','indicators'],points:['pointAccounts','pointEntries'],family:['family'],team:['team','conversation'],rights:['rights','usages','appointments'],execution:['execution','signins','reading']},title={reports:'报告附件',devices:'设备与检测',points:'积分记录',family:'家庭成员',team:'服务团队与沟通记录',rights:'权益与使用记录',execution:'打卡与执行记录'}[m[2]];
  return customerPage(context,p,tab,unifiedTable(route,[p],map[m[2]],context.db,title,'',m[2]==='execution'?'<a class="btn secondary" href="#client/'+encodeURIComponent(p.id)+'/framework/execution">返回执行计划</a>':''));
 }
 if(path==='customer-rights'){const title='客户权益列表';return '<div data-client-prototype><div class="pc-title"><h1>'+title+'</h1></div>'+unifiedTable(route,context.patients,['rights','usages','appointments'],context.db,title)+'</div>';}
 return null;
}
export function renderClientsPrototype(route,context){return renderClientTagManagement(route,context)??contentFor(route,context);}
function draw(){const {route,context}=active;const host=document.querySelector('.pc-content');if(!host)return;const html=contentFor(route,context);if(html!==null){host.innerHTML=html;mountClientsPrototype(document.querySelector('#app'),route,context);window.dispatchEvent(new CustomEvent('pc-prototype-updated'));}else{host.querySelector('[data-client-proto-additions]')?.remove();appendPanels(host,route,context);}enhancePcUi(document.querySelector('#app'));}
function configuredFields(){const map=new Map();for(const form of catalogue.forms||[])for(const field of form.fields||[])if(!map.has(field.id))map.set(field.id,{...field,formName:form.name});return [...map.values()];}
const internalControlKeys=new Set(['customerId','accountId','accountSource','sourceId','fieldId','sourceVersion','version','planId','originalUrl','queryUrl','attachment','afterSale','snapshot','items']);
function rawControls(def,row,readonly=false){const accompany=[schemas.offline,schemas.appointments].includes(def)&&isAccompanyAppointment(row);return def.fields.map(([key,baseLabel,type])=>{
 const label=def===schemas.orders&&key==='delivery'?pcOrderDeliveryLabel(row.delivery):accompany&&key==='staff'?'陪诊人员':accompany&&def===schemas.offline&&key==='plannedStart'?'预约时间':baseLabel;
 const raw=str(def===schemas.orders&&key==='orderId'?(row.orderId||row.id):row[key]);
 const hidden=()=>readonly||(row[key]&&typeof row[key]==='object')?'':'<input type="hidden" name="'+e(key)+'" value="'+e(raw)+'">';
 if(def===schemas.orders&&key==='orderId')return '<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(raw||'—')+'</div></label>';
 if(readonly&&def===schemas.orders&&['门店自提','服务使用','无需配送'].includes(row.delivery)&&['contactName','contactPhone','contactAddress'].includes(key))return '';
 if(internalControlKeys.has(key)||key==='id'||/版本|字段引用|来源记录/.test(label)||(key==='target'&&def===schemas.directory))return hidden();
 if(key==='cycleId')return '<label class="field"><span>管理周期</span><div class="pca-value">'+e(pcDisplayCycle({...row,id:raw})||'—')+'</div></label>'+hidden();
 if(key==='serial')return (readonly?'<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(raw||'—')+'</div></label>':field(label,key,raw,'text'));
 if(key==='id'||/Id$/.test(key)||key==='reference'){
  if(readonly||raw)return '<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(raw?pcDisplayNumber(raw):'—')+'</div></label>'+hidden();
  return field(label,key,'','text');
 }
 if(readonly)return '<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e((key==='source'||key==='speaker'?pcDisplayText(raw):raw)||'—')+'</div></label>';
 if(type&&Array.isArray(type))return select(label,key,[['','请选择'],...type],row[key]||'');
 if(['result','source','resultAt'].includes(key)&&def===schemas.authorization){const shown=key==='source'?pcDisplayText(raw):row[key]||(key==='result'?'未收到本人结果':'');return '<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(shown||'—')+'</div></label>'+hidden();}
 if(key==='source'&&raw&&pcDisplayText(raw)!==raw)return '<label class="field"><span>'+e(label)+'</span><div class="pca-value">'+e(pcDisplayText(raw))+'</div></label>'+hidden();
 return field(label,key,raw,typeof type==='string'?type:/原文|说明|快照|范围|反馈|职责/.test(label)?'textarea':'text');
}).join('');}
function controls(def,row,readonly=false,p){const kind=Object.keys(schemas).find(key=>schemas[key]===def),pid=p?.id||routePid(active.route),saved=Object.hasOwn(state(),keyFor(pid,kind));const store=saved?'localStorage:'+STORAGE+'['+keyFor(pid,kind)+']':row.displayMock?'module:pc-core-display-fixtures.clientDisplayRows('+pid+','+kind+')':['orders','rights','appointments','aftersales'].includes(kind)?'context.db/customerCommerce('+pid+').'+kind:'context.patients['+pid+'].'+({devices:'devices',team:'serviceTeam',conversation:'chat',pointAccounts:'pointAccounts',pointEntries:'pointEntries',reading:'readingRecords',family:'familyMembers'}[kind]||kind);return markBusinessFields(rawControls(def,row,readonly),'client.'+kind,def.fields,key=>({actualStore:store,sourceKind:saved?'ui-override':row.displayMock?'independent-display-mock':'customer-projection',valuePath:'records('+pid+','+kind+').row.'+key}));}
export const PC_CLIENT_BUSINESS_FIELDS=schemas;
function executionValueControls(p,row){
 return '<div class="grid2">'+executionRecordFormFields(p,row).map((f,i)=>{
  const name='execution_value_'+i,label=f.label+(f.unit?'（'+f.unit+'）':''),options=f.definition?.options||[];
  if(f.definition?.type==='multiselect')return '<label class="field"><span>'+e(label)+'</span><div><input type="hidden" name="'+name+'" value="">'+options.map(option=>'<label class="checkbox"><input type="checkbox" name="'+name+'" value="'+e(option)+'"'+(rows(f.value).includes(option)?' checked':'')+'><span>'+e(option)+'</span></label>').join('')+'</div></label>';
  if(options.length)return select(label,name,[['','请选择'],...options],f.value);
  return field(label,name,str(f.value),['number','date','time'].includes(f.definition?.type)?f.definition.type:'textarea');
 }).join('')+'</div>';
}
function purchaseRows(raw){
 if(typeof raw==='string'){try{return purchaseRows(JSON.parse(raw));}catch{return [];}}
 if(Array.isArray(raw))return raw.flatMap(purchaseRows);
 if(!raw||typeof raw!=='object')return [];
 const children=['items','composition','components','products','services'].flatMap(key=>purchaseRows(raw[key]));
 const named=raw.productName||raw.name||raw.serviceName||raw.service;
 return [...(named?[raw]:[]),...children];
}
function purchaseComposition(p,kind,row,db){
 let items=[];for(const source of kind==='orders'?[row.salesItems,row.snapshot,row.items]:[row.snapshot]){items=purchaseRows(source);if(items.length)break;}
 if(kind==='rights'&&!items.length&&row.sourceKind==='voucher'&&row.sourceId){
  const voucher=rows(db.pcCommerce?.vouchers).find(item=>item.id===row.sourceId&&item.customerId===p.id),order=rows(db.pcCommerce?.orders).find(item=>item.id===(voucher?.orderId||row.orderId)&&item.customerId===p.id);
  const item=rows(order?.items).find(item=>item.id===voucher?.orderItemId);if(item)items=purchaseRows(item);
 }
 if(kind==='orders'&&!items.length&&(row.name||row.productName))items=[{productName:row.name||row.productName,skuName:row.skuName||row.specification,quantity:row.quantity,unitPrice:row.unitPrice,amount:row.amount??row.totalAmount??row.price}];
 if(kind==='rights'&&!items.length)items=[{productName:row.name,serviceTimes:row.total,validFrom:row.validFrom,validUntil:row.validUntil}];
 const text=v=>v===undefined||v===null||v===''?'—':typeof v==='object'?'—':e(v);
 const cell=(v,number=false)=>'<td'+(number?' style="text-align:right"':'')+'>'+text(v)+'</td>';
 const table='<div class="table-wrap"><table class="pc-detail-table" data-ui-detail data-ui-no-filters><thead><tr>'+['商品／服务项目','规格','购买数量','单价（元）','金额（元）','服务次数','有效期开始','有效期结束'].map(label=>'<th>'+label+'</th>').join('')+'</tr></thead><tbody>'+(items.length?items.map(item=>'<tr>'+cell(item.productName||item.name||item.serviceName||item.service)+cell(item.skuName||item.specification||item.spec)+cell(item.quantity,true)+cell(item.unitPrice??item.price,true)+cell(item.amount??item.totalAmount,true)+cell(item.serviceTimes??item.times??item.total??(kind==='rights'?row.total:undefined),true)+cell(item.validFrom||item.start||(kind==='rights'?row.validFrom:''))+cell(item.validUntil||item.end||(kind==='rights'?row.validUntil:''))+'</tr>').join(''):'<tr><td colspan="8">—</td></tr>')+'</tbody></table></div>';
 return '<fieldset class="card mb"><legend>'+(kind==='orders'?'购买商品与服务组成':'权益项目与原购买组成')+'</legend>'+table+'</fieldset>';
}
function openEditor(p,kind,index,readonly){const def=schemas[kind],data=records(p,kind,active.context.db);let row=index!==''&&data[Number(index)]?data[Number(index)]:def.single?data[0]||{}:{};if(kind==='execution'&&!readonly&&!row.submittedAt)row={...row,submittedAt:new Date().toLocaleString('sv-SE').slice(0,16).replace(' ','T'),status:row.status||'已记录'};if(kind==='authorization'&&!row.result)row={...row,result:'未收到本人结果'};modal(def.title,'<form data-client-proto-form data-customer="'+e(p.id)+'" data-kind="'+kind+'" data-record="'+e(index)+'"><div class="grid2">'+controls(def,row,readonly,p)+'</div>'+(kind==='execution'?(readonly?executionRecordDetails(p,row):executionValueControls(p,row)):readonly&&['orders','rights'].includes(kind)?purchaseComposition(p,kind,row,active.context.db):'')+(kind==='reports'&&!readonly?'<label class="field"><span>原件附件</span><input type="file" name="reportFile" accept="image/*,.pdf"></label>':'')+'<div class="form-actions">'+button(readonly?'关闭':'取消','close')+(!readonly?'<button type="submit" class="btn primary">保存</button>':'')+'</div></form>');}
function appendPanels(host,route,context){host.querySelectorAll('[data-ui-list^="client-account-reference-"], [data-ui-list-id^="client-account-reference-"]').forEach(table=>table.closest('.pc-list-section,.pc-list-panel')?.remove());}

export function mountClientsPrototype(root,route,context){
 mountCustomerActivity(root,route,context,offlineData);
 mountClientTagList(root,route,context);
 mountClientTagManagement(root,route,context);
 active={route,context};const host=root?.querySelector('.pc-content');if(!host)return;
 mountClientBaseline(root,context);
 mountClientDetections(root,context);
 mountClientRelatedViews(root,context);
 mountPcPlanSummary(root);
 mountCurrentRequirementsUi(root,context,p=>records(p,'reading',context.db),()=>{const ctx=prototypeArchiveGlobalContext();return reportRuleRows(readPrototypeArchiveRows('reports',ctx),ctx.id+'@'+ctx.version);});
 mountClientServiceTags(root,route,context);
 mountClientManager(root,route,context);
 mountClientPoints(root,route,context);
 mountClientPlanPrototype(root,route,context);
 mountClientExecutionPlan(root,route,context,p=>records(p,'execution',context.db));
 mountClientMedicationPreview(root);
 mountClientLife(root,route,context,p=>offlineData(p,context.db));
 appendPanels(host,route,context);
 if(host.querySelector('[data-client-prototype]'))host.querySelectorAll('th[data-framework-gap]').forEach(th=>{const index=th.cellIndex,table=th.closest('table');for(const row of table.rows)row.cells[index]?.remove();});
 if(root.dataset.prototypeClientEvents)return;root.dataset.prototypeClientEvents='1';
 root.addEventListener('change',event=>{if(event.target.name!=='proto-client-context')return;const [path,query='']=active.route.split('?'),q=new URLSearchParams(query);if(event.target.value)q.set('customer',event.target.value);else q.delete('customer');location.hash=path+(q.toString()?'?'+q:'');});
 root.addEventListener('click',event=>{const b=event.target.closest('[data-pc-proto-client]');if(!b)return;event.preventDefault();if(['checkin-view','checkin-attachments'].includes(b.dataset.pcProtoClient)){const p=active.context.patients.find(item=>item.id===b.dataset.customer);if(p)openCheckin(p,b.dataset.checkinId,b.dataset.pcProtoClient==='checkin-attachments');return;}handleButton(b);});
 const modalRoot=document.querySelector('#modal-root');if(modalRoot&&!modalRoot.dataset.prototypeClientEvents){modalRoot.dataset.prototypeClientEvents='1';modalRoot.addEventListener('change',event=>{const form=event.target.closest('[data-client-proto-form]');if(!form||form.dataset.kind!=='extraction'||event.target.name!=='fieldId')return;const field=configuredFields().find(f=>f.id===event.target.value);if(field){if(form.elements.key)form.elements.key.value=field.label;if(form.elements.unit)form.elements.unit.value=field.unit||'';}});modalRoot.addEventListener('click',event=>{const b=event.target.closest('[data-pc-proto-client]');if(!b)return;event.preventDefault();handleButton(b);});modalRoot.addEventListener('submit',async event=>{const form=event.target.closest('[data-client-proto-form]');if(!form)return;event.preventDefault();if(isClientArchiveReadonly(active.route))return;const {customer:pid,kind,record:index}=form.dataset,p=active.context.patients.find(x=>x.id===pid);if(!p)return;const data=records(p,kind,active.context.db),old=index!==''?data[Number(index)]:schemas[kind].single?data[0]:{},row={...old,...Object.fromEntries(new FormData(form).entries())};delete row.reportFile;for(const key of Object.keys(row))if(key.startsWith('execution_value_'))delete row[key];if(kind==='execution'){if(!Number.isFinite(Date.parse(row.submittedAt||row.date||''))){toast('请填写实际打卡时间');return;}if(Date.parse(row.submittedAt||row.date)>Date.now()){toast('实际打卡时间不能晚于当前时间');return;}for(const key of ['recordFields','rows','values'])if(row[key])row[key]=JSON.parse(JSON.stringify(row[key]));applyExecutionRecordFormValues(p,row,new FormData(form));}const attachment=form.querySelector('[name="reportFile"]')?.files?.[0];if(attachment){try{const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(attachment);});row.fileName=attachment.name;row.attachments=[{name:attachment.name,type:attachment.type,data}];}catch{toast('无法读取文件，请重新选择');return;}}row.id=row.id||'prototype-'+Date.now();if(kind==='authorization'){row.result=old?.result||'未收到本人结果';row.source=old?.source||'';row.resultAt=old?.resultAt||'';}if(schemas[kind].single)data[0]=row;else if(index!=='')data[Number(index)]=row;else data.push(row);try{saveRows(pid,kind,data);}catch{toast('无法保存，输入已保留');return;}closeModal();draw();toast('已保存');});}
}
function handleButton(b){if(isClientArchiveReadonly(active.route)&&['edit','new-kind','delete','delete-confirm'].includes(b.dataset.pcProtoClient))return;const act=b.dataset.pcProtoClient;if(act==='navigate'){closeModal();location.hash=b.getAttribute('href').slice(1);return;}if(act==='close'){closeModal();return;}const kind=b.dataset.kind;if(act==='new-kind'){const kinds=(b.dataset.kinds||'').split(',').filter(k=>schemas[k]&&!schemas[k].readonly);if(!kinds.length)return;const chosen=active.context.patients.find(p=>p.id===b.dataset.customer);modal('新增记录','<div class="stack">'+kinds.flatMap(k=>(chosen?[chosen]:active.context.patients).map(p=>button((chosen?'':p.name+' · ')+(subsectionLabels[k]||schemas[k].title),'edit',attrs(p,k)))).join('')+'</div>');return;}if(act==='choose'){modal('选择客户','<div class="stack">'+active.context.patients.map(p=>button(p.name+' / '+pcDisplayNumber(p.id),'edit',attrs(p,kind))).join('')+'</div>');return;}const p=active.context.patients.find(x=>x.id===b.dataset.customer);if(!p||!schemas[kind])return;const index=b.dataset.record??'';if(act==='report-candidates'){const report=records(p,'reports',active.context.db)[Number(index)];if(!report)return;modal('报告指标核对',unifiedTable('client/'+encodeURIComponent(p.id)+'/framework/reports?record='+encodeURIComponent(report.id),[p],['extraction'],active.context.db,'候选指标核对'));return;}if(act==='more'&&kind==='rights'){openRightsMenu(b,p,index);return;}if(act==='more'){const r=records(p,kind,active.context.db)[Number(index)]||{},extras=(kind==='directory'?'<a class="btn secondary" data-pc-proto-client="navigate" href="'+e(r.target)+'">打开适用表单</a>':'')+(kind==='indicators'?button('查看趋势','trend',attrs(p,kind,index)):'')+(kind==='extraction'&&r.reportId?button('查看原报告','candidate-original',attrs(p,kind,index)):'')+(kind==='rights'?button('查看权益码','entitlement-code',attrs(p,kind,index)):'')+(kind==='pending'?'<a class="btn secondary" data-pc-proto-client="navigate" href="'+pcClientWorkspaceHref(p.id,'framework/followups')+'?record='+encodeURIComponent(r.id||'')+'">打开所属事项</a>':''),actions=extras+(!schemas[kind].readonly&&!schemas[kind].single?button('删除','delete',attrs(p,kind,index)):'')+(kind==='reports'?button('查看原件','original',attrs(p,kind,index))+button('指标核对','report-candidates',attrs(p,kind,index)):'')+(kind==='rights'?'<a class="btn secondary" data-pc-proto-client="navigate" href="#client/'+encodeURIComponent(p.id)+'/framework/rights?tab=usages">逐次使用</a><a class="btn secondary" data-pc-proto-client="navigate" href="#client/'+encodeURIComponent(p.id)+'/framework/rights?tab=appointments">预约安排</a>':'')+(kind==='pointAccounts'?'<a class="btn secondary" data-pc-proto-client="navigate" href="#client/'+encodeURIComponent(p.id)+'/framework/points?tab=pointEntries">账户流水</a>':'');modal('更多操作','<div class="inline-actions">'+(actions||button('查看完整字段','view',attrs(p,kind,index)))+'</div>');return;}if(act==='trend'){const r=records(p,kind,active.context.db)[Number(index)]||{};modal('指标历史趋势',trend(p,r.key||'',true));return;}if(act==='candidate-original'){const r=records(p,kind,active.context.db)[Number(index)]||{},source=records(p,'reports',active.context.db).find(x=>x.id===r.reportId);modal('报告原件',source?reportOriginal(source):'<div class="empty">原报告尚未关联</div>');return;}if(act==='entitlement-code'){const r=records(p,kind,active.context.db)[Number(index)]||{},right={...r,reference:r.reference||r.id,customerId:p.id,medicalGrade:r.medicalGrade===true||r.serviceLevel==='医疗级',total:r.total??null,used:r.used??null,remaining:r.remaining??null};let html=entitlementCodeContent(right,active.context.db,location.href).replace('<strong>'+e(right.reference)+'</strong>','<strong>'+e(pcDisplayNumber(right.reference))+'</strong>');html=html.replace(/<button[^>]*data-act="pc-entitlement-preview"[^>]*>[\s\S]*?<\/button>/,button('查看权益资料','view',attrs(p,kind,index)));modal('权益查看码',html);return;}if(act==='edit'||act==='view'){openEditor(p,kind,index,act==='view'||schemas[kind].readonly);return;}if(act==='delete'){modal('删除记录','<p>确认删除？</p><div class="form-actions">'+button('取消','close')+button('删除','delete-confirm',attrs(p,kind,index),true)+'</div>');return;}if(act==='delete-confirm'){const data=records(p,kind,active.context.db);data.splice(Number(index),1);saveRows(p.id,kind,data);closeModal();draw();toast('已删除');return;}if(act==='original'){const r=records(p,kind,active.context.db)[Number(index)]||{};clientReportOriginal(p,r).then(original=>modal('报告原件 · '+e(r.name||''),reportOriginal(original)+(r.originalUrl?'<a class="text-button" href="'+e(r.originalUrl)+'" target="_blank" rel="noopener">打开原件</a>':''))).catch(()=>toast('暂时无法读取报告原件'));}}
import {renderClientBaseline,mountClientBaseline} from './pc-client-baseline.mjs?v=20261123-1';
