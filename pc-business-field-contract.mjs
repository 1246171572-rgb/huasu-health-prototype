// DOM evidence for business fields. This module reads no storage and changes no records.
import {semanticFieldKey} from './field-semantic-aliases.mjs';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const roots={contact:'contactRequest',report:'reportRecord',reports:'reportRecord',extraction:'reportCandidate',work:'workItem',execution:'executionItem',support:'contactRequest',pending:'workItem',orders:'order',order:'order',aftersales:'aftersale',aftersale:'aftersale',profile:'customer',arrangement:'customerManagement',family:'familyMember',devices:'deviceBinding',binding:'deviceBinding',catalogue:'deviceCatalogue',team:'serviceMember',conversation:'conversation',pointAccounts:'pointsAccount',pointEntries:'pointsEntry',points:'pointsEntry',signins:'signin',rights:'entitlement',claim:'entitlement',coupon:'voucher',usages:'entitlementUsage',usage:'entitlementUsage',appointments:'appointment',service:'appointment',reading:'learningRecord',participation:'learningRecord',content:'content',product:'product',package:'product',stock:'inventory',category:'productCategory',external:'externalEntry',redemption:'redemption','lottery-records':'lotteryResult','redemption-config':'redemptionConfiguration','point-rules':'pointsRule',lottery:'lotteryConfiguration',prizes:'lotteryPrize','education-push':'educationDelivery'};
const aliases={
 contactRequest:{'请求编号':'id','客户ID':'customerId','提出者':'requester','请求事项':'content','请求时间':'createdAt','来源入口':'source','原请求状态':'status','接收对象':'recipient','负责健管师':'manager','是否答应':'acceptanceState','实际答应者':'acceptedBy','答应时间':'acceptedAt','实际联系结果':'contactResult','实际接通时间':'contactedAt','已有联系渠道':'channel','后续约定':'nextAgreement'},
 reportRecord:{'报告编号':'id','客户ID':'customerId','报告名称':'name','报告日期':'date','来源':'source','原件引用':'fileName','第三方报告版本':'sourceVersion','管理周期ID':'cycleId','个人方案ID':'planId','方案确认版本':'planVersion','基线汇总引用':'baselineReference','原核对状态':'status','核对结果':'reviewResult','不采用／补充原因':'reviewReason','核对人':'reviewer','核对时间':'reviewedAt','备注':'note'},
 reportCandidate:{'报告编号':'reportId','第三方报告版本':'sourceVersion','适用表单ID':'formId','统一字段ID':'fieldId','原字段名称':'name','候选值':'value','原单位':'unit','原记录时间':'measuredAt','核对采用状态':'reviewResult','已核对值':'confirmedValue','已有结果版本':'resultVersion','核对人':'reviewer','核对时间':'reviewedAt'},
 workItem:{'事项编号':'id','事项类型':'kind','客户ID':'customerId','管理周期ID':'cycleId','个人方案ID':'planId','方案确认版本':'planVersion','计划事项／节点ID':'planItemId','待处理内容':'content','计划或记录日期':'date','实际负责人':'owner','已有状态':'status','原始来源':'source','来源记录编号':'sourceId','后续安排':'nextArrangement'},
 customer:{gender:'sex',customerId:'id'},
 packageComposition:{componentProduct:'productSkuRef',componentQuantity:'quantity'},
 deviceInstance:{id:'deviceNumber',status:'allocationStatus'},
 customerManagement:{tier:'serviceTierId',stage:'managementStageId',tierId:'serviceTierId',stageId:'managementStageId'},
 order:{id:'id',orderId:'id',date:'createdAt',amount:'totalAmount',total:'totalAmount',contactName:'recipientName',recipient:'recipientName',contactPhone:'recipientPhone',phone:'recipientPhone',contactAddress:'recipientAddress',address:'recipientAddress',delivery:'deliveryMethod'},
 product:{productId:'id',skuName:'sku.name',skuId:'sku.id',skuUnit:'sku.unit',stock:'sku.stock',price:'sku.price',serviceTimes:'sku.serviceCount',validDays:'sku.validDays'},
 deviceBinding:{serial:'deviceNumber',deviceId:'deviceNumber',bindDate:'boundAt',state:'bindingStatus',status:'bindingStatus'},
 deviceCatalogue:{type:'deviceType',status:'configurationStatus'},
 pointsAccount:{total:'balance'},
 pointsEntry:{date:'occurredAt',kind:'direction',quantity:'absoluteAmount',amount:'signedAmount',activity:'movement',name:'movement'},
 learningRecord:{content:'contentName',name:'contentName',kind:'contentType',type:'contentType',date:'occurredAt'},
 appointment:{date:'scheduledAt',place:'location',owner:'staff',note:'remark',appointmentId:'id'},
 entitlementUsage:{usageId:'id',rightId:'entitlementId',usedAt:'usedAt',date:'usedAt'},
 executionItem:{title:'name',value:'actualValue',date:'occurredAt'},
 redemption:{date:'createdAt',product:'productName',specification:'skuName'},
 serviceMember:{visible:'visibility'}
};
export function businessCanonicalKey(scope,key){const kind=String(scope).split('.').at(-1),isExecution=String(scope).startsWith('execution.'),root=isExecution?({execution:'executionItem',followupPlan:'followupPlan',contact:'followupRecord',coordination:'serviceCoordination',report:'assessmentReport',score:'executionScore',cycle:'managementCycle',disposition:'managementDisposition'}[kind]||kind):roots[kind]||kind;const override=isExecution&&kind==='execution'?({date:'scheduledDate',time:'scheduledTime'})[key]:undefined;return semanticFieldKey(root+'.'+(override||aliases[root]?.[key]||key));}
export function businessFieldType(type){return Array.isArray(type)?'enum':['customer','customers','products','stores'].includes(type)?'reference':type==='select'?'enum-reference':['checkbox','boolean'].includes(type)?'boolean':type==='number'?'number':['date','datetime-local','time','tel','url','textarea','checkbox','number|string','array<reference>','object','array'].includes(type)?type:'text';}
export function businessFieldAttrs(scope,key,label,type='text',source=''){
 const provenance=source&&typeof source==='object'?source:{valuePath:source,actualStore:'',sourceKind:'unresolved'};
 const canonical=businessCanonicalKey(scope,key),unit=/积分/.test(label)?'积分':/（元）|金额|单价|售价/.test(label)?'元':/次数/.test(label)?'次':'';
 const unitRef=provenance.unitRef||(!unit&&/数量/.test(label)?canonical.startsWith('product.')?'product.sku.unit':canonical.startsWith('inventory.')?'inventory.unit':'record.unit':'');
 return ' data-field-key="'+esc(canonical)+'" data-business-key="'+esc(scope+'.'+key)+'" data-field-label="'+esc(label)+'" data-field-type="'+esc(businessFieldType(type))+'" data-field-options="'+esc(JSON.stringify(Array.isArray(type)?type:[]))+'" data-field-unit="'+esc(unit)+'" data-field-unit-ref="'+esc(unitRef)+'" data-field-source="'+esc(provenance.valuePath||'')+'" data-field-store="'+esc(provenance.actualStore||'')+'" data-field-source-kind="'+esc(provenance.sourceKind||'unresolved')+'"';
}
const regexEsc=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
export function markBusinessFields(html,scope,fields,source=''){
 let result=String(html);
 for(const item of fields){const [key,label,type]=Array.isArray(item)?item:[item.key,item.label,item.options||item.type];const attrs=businessFieldAttrs(scope,key,label,type,typeof source==='function'?source(key):source);
  result=result.replace(new RegExp('(<(?:input|select|textarea)\\b)([^>]*\\bname=["\\\'](?:proto_)?'+regexEsc(key)+'["\\\'][^>]*)(>)','g'),(all,start,middle,end)=>middle.includes('data-field-key=')?all:start+attrs+middle+end);
  result=result.replace(new RegExp('(<label\\b[^>]*)(><span>'+regexEsc(esc(label))+'</span>)','g'),(all,start,end)=>start.includes('data-field-key=')?all:start+attrs+end);
  result=result.replace(new RegExp('(<tr)(><th(?: scope="row")?>'+regexEsc(esc(label))+'</th>)','g'),(all,start,end)=>start+attrs+end);
 }
 return result;
}
