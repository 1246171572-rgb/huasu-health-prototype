import {readClientPointDisplay,readClientPointRows,clientDisplayRows} from './pc-core-display-fixtures.mjs';
import {e,modal,closeModal} from './ui.mjs?v=20261028c';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {readOperationsPrototypeRows} from './pc-prototype-operations.mjs';
import {originalExecutionRows} from './pc-execution-record-details.mjs';
import {clientPlanSubmittedExamples} from './pc-client-execution-plan.mjs';
import {submittedCheckinRows,submittedContentCheckinRows} from './pc-client-checkin-model.mjs';
import {projectPointLedger} from './pc-point-ledger-model.mjs';

const mountedRoots=new WeakMap();
const pointsFor=patient=>readClientPointDisplay(patient);
const number=value=>value===null||value===undefined||value===''?'—':String(value);
const displayValue=value=>typeof value==='object'?JSON.stringify(value):number(value);
function browserRedemptions(customerId){
 const saved=JSON.parse(globalThis.localStorage?.getItem('patient-checkin-business-v1:'+customerId)||'{}').checkinMock;
 const entries=saved?.entries||[];
 return (saved?.redemptions||[]).flatMap(record=>{
  if(!record.id||!record.pointsEntryId||!record.requestId||(record.customerId||record.patientId||customerId)!==customerId)return [];
  const entry=entries.find(row=>!row.clientLedger&&row.id===record.pointsEntryId&&row.reference===record.requestId&&row.amount<0);
  if(!entry)return [];
  const id='patient-redemption:'+record.id;
  return [{
   entry:{id:'patient-point:'+entry.id,customerId,date:entry.date,kind:'消耗',quantity:-entry.amount,balance:entry.balance??record.balance,
    sourceKind:'redemption',sourceRecordId:id,activity:entry.name,behaviorCategory:'积分换购',status:record.status},
   event:{kind:'redemption',row:{...record,id,customerId,product:record.name,browserRedemption:true}}
  }];
 });
}
function pointRows(patient,context){
 let saved={};try{saved=JSON.parse(globalThis.localStorage?.getItem('pc-prototype-clients-20261107')||'{}');}catch{}
 const key=patient.id+'::execution',execution=Object.hasOwn(saved,key)?saved[key]:[...(patient.tasks||[]),...originalExecutionRows(patient)];
 const reading=saved[patient.id+'::reading']||patient.readingRecords||clientDisplayRows(patient,'reading');
 const checkins=submittedCheckinRows([...execution,...clientPlanSubmittedExamples(patient),...submittedContentCheckinRows(reading,patient.id)]);
 const events=['signins','participation','redemption','lottery-records'].flatMap(kind=>readOperationsPrototypeRows(kind,context).map(row=>({kind,row})));
 const original=readClientPointRows(patient),browser=browserRedemptions(patient.id);
 return projectPointLedger(patient.id,[...original,...browser.map(row=>row.entry)],{checkins,events:[...events,...browser.map(row=>row.event)],rules:readOperationsPrototypeRows('point-rules',context)});
}
const editAttrs=(p,kind,index='')=>'data-customer="'+e(p.id)+'" data-kind="'+kind+'" data-record="'+e(index)+'"';
const recordButton=(label,act,p,kind,index='',cls='text-button')=>'<button type="button" class="'+cls+'" data-pc-proto-client="'+act+'" '+editAttrs(p,kind,index)+'>'+e(label)+'</button>';
const pointAction=(label,patient,id,action='detail')=>'<button type="button" class="text-button" data-point-ledger="'+action+'" data-pid="'+e(patient.id)+'" data-entry="'+e(id)+'">'+e(label)+'</button>';
const directionFor=row=>({获得:'增加',消耗:'扣减'})[row.flow]||'';
function sourceFor(row){
 const sourceType=row.raw.source_type??row.raw.sourceType;
 const sourceId=row.raw.source_id??row.raw.sourceId;
 return row.raw.sourceName||row.raw.source||row.resolvedSourceName||[sourceType,sourceId&&String(sourceId)!=='0'?sourceId:''].filter(Boolean).join(' · ');
}
function changeFor(row){
 if(row.quantity===null)return '—';
 const direction=directionFor(row);
 return direction?(direction==='增加'?'+':'−')+Math.abs(row.quantity):number(row.quantity);
}
export function renderClientPointLedger(patient,context,focus=''){
 const account=pointsFor(patient),all=pointRows(patient,context),rows=focus?all.filter(row=>row.id===focus):all;
 const filters=[{key:'date',label:'变动时间范围',type:'dateRange'},{key:'direction',label:'变动方向',options:[['','全部'],['增加','增加'],['扣减','扣减']]}];
 for(const [key,label] of [['behavior','行为属性'],['pointType','积分种类']]){
  const values=[...new Set(all.map(row=>row[key]).filter(Boolean))];
  if(values.length)filters.push({key,label,options:[['','全部'],...values.map(value=>[value,value])]});
 }
 const assets=patient.patient_assets??patient.patientAssets??patient.assets;
 const available=assets?.integral_available_qty??assets?.integralAvailableQty??account.total;
 const before='<div class="cep-plan-summary pc-point-account-summary"><div><span>可用积分：<b>'+e(number(available))+'</b></span><span>累计获得：'+e(number(account.earned))+'</span><span>累计消耗：'+e(number(account.consumed))+'</span></div></div>';
 const sourceEntries=readClientPointRows(patient),editable=typeof location!=='undefined'&&/^#client\//.test(location.hash);
 const data=rows.map(row=>{
  const index=sourceEntries.findIndex(r=>String(r.id)===row.id);
  const editActions=editable&&index>=0?recordButton('编辑','edit',patient,'pointEntries',String(index))+recordButton('删除','delete',patient,'pointEntries',String(index)):'';
  const direction=directionFor(row);
  return {id:row.id,patientId:patient.id,filters:{date:row.date,direction,behavior:row.behavior,pointType:row.pointType},cells:[e(row.date.replace('T',' ')||'—'),e(direction||'—'),e(number(row.previousBalance)),e(changeFor(row)),e(number(row.balance)),e(sourceFor(row)||'—'),e(number(row.raw.remark??row.raw.note)),pointAction('详情',patient,row.id)+(row.source?pointAction('原记录',patient,row.id,'source'):'')+editActions]};
 });
 return businessTable('积分流水',['变动时间','变动方向','变动前积分','变动分值','变动后积分','来源','备注','操作'],data,'client-point-ledger-'+patient.id,'暂无积分变动记录',filters,{actions:editable?recordButton('新增积分记录','edit',patient,'pointEntries','','btn primary')+recordButton('编辑积分账户','edit',patient,'pointAccounts','0','btn secondary'):'',beforeTable:before,tableClass:'pc-client-point-ledger',statusFilter:false,customerScoped:true,sequence:false});
}
function pointBehavior(row){
 if(row.behavior==='积分抽奖'||row.source?.kind==='lottery-records')return row.flow==='获得'?'抽中积分':'参与抽奖';
 return ({'看一看':'观看视频','读一读':'阅读图文','玩一玩':'参与小游戏','答一答':'参与互动问答','测一测':'测量身体指标','每日打卡待办':'上传测量值','积分换购':'积分换购','每日签到':'每日签到','积分结转':'积分结转'})[row.behavior]||row.behavior;
}
function pointContent(row,context){
 const source=row.source?.row;
 if(row.raw.itemNameSnapshot)return row.raw.itemNameSnapshot;
 if(row.raw.redemptionConfigurationId){const item=readOperationsPrototypeRows('redemption-config',context).find(item=>item.id===row.raw.redemptionConfigurationId);if(item)return item.product;}
 if(row.source?.kind==='redemption')return source.product||row.sourceName;
 if(row.source?.kind==='lottery-records')return row.flow==='获得'?(source.prize||source.result||row.sourceName):row.sourceName;
 return row.sourceName;
}
function openLedgerEntry(patient,context,id,sourceOnly=false){
 const row=pointRows(patient,context).find(item=>item.id===id);if(!row)return;
 if(sourceOnly&&row.source?.kind==='checkin'){closeModal();location.hash='client/'+encodeURIComponent(patient.id)+'/framework/checkins?record='+encodeURIComponent(row.source.row.id);return;}
 const sourceNames={signins:'签到记录',participation:'阅读与互动',redemption:'积分换购','lottery-records':'抽奖记录',checkin:'打卡记录'};
 let fields=[['流水号',row.raw.code??row.raw.id],['变动时间',row.date.replace('T',' ')],['变动方向',directionFor(row)],['变动前积分',number(row.previousBalance)],['变动分值',changeFor(row)],['变动后积分',number(row.balance)],['来源',sourceFor(row)],['备注',row.raw.remark??row.raw.note],['积分种类',row.pointType],['行为属性',row.behavior],['具体事项',pointBehavior(row)],['具体内容',pointContent(row,context)],['关联原记录',row.source?sourceNames[row.source.kind]:'待关联'],['适用积分规则',row.ruleName||'未关联'],['规则版本',row.ruleVersion||'未记录'],['积分属性',displayValue(row.attributes||'未记录')],['原记录状态',row.status]];
 if(directionFor(row)==='增加'&&row.expiresAt)fields.push(['到期日期',row.expiresAt],['剩余积分',number(row.raw.remaining_qty??row.raw.remainingQty)]);
 if(sourceOnly&&row.source){const source=row.source.row;fields=[['记录类别',sourceNames[row.source.kind]],['具体事项',source.name||source.contentName||source.content||source.product||source.prize||source.source||'—'],['发生时间',source.date||source.submittedAt||'—'],['状态',source.status||source.issueStatus||'—'],['数量',number(source.quantity)],['领取／交付',source.delivery||'—'],['实际领取人',source.receiver||source.owner||'—'],['实际发放时间',source.issuedAt||source.deliveredAt||'—'],['原内容',source.feedback||source.result||source.history||'—']];}
 if(sourceOnly&&row.source?.row.browserRedemption){
  const source=row.source.row;
  fields=[['物品',source.name],['规格',source.spec],['数量','1份'],['消耗积分',number(row.quantity)],['变动后余额',number(row.balance)],['记录时间',source.date],['领取方式',source.delivery],['领取状态',source.receiptStatus],['状态',source.status]];
 }
 modal(sourceOnly?'积分关联原记录':'积分变动详情','<div class="pc-commerce pc-point-ledger-detail"><table class="pc-detail-table" data-ui-detail><tbody>'+fields.map(([label,value])=>'<tr><th>'+e(label)+'</th><td>'+e(value||'—')+'</td></tr>').join('')+'</tbody></table></div><div class="form-actions">'+(row.source&&!sourceOnly?pointAction('查看原记录',patient,row.id,'source'):'')+'<button type="button" class="btn secondary" data-point-ledger="close">关闭</button></div>');
}

export function renderClientPointsPage(route,context){
 if(String(route||'').split('?')[0]!=='customer-points')return null;
 const people=context.patients||[];
 const activities=readOperationsPrototypeRows('content-columns',context);
 const items=people.flatMap(patient=>pointRows(patient,context).map(row=>({patient,row})));
 const activityFor=row=>{
  const referenced=row.raw.activityId||row.source?.row.activityId;
  const activity=referenced?activities.find(item=>item.id===referenced):activities.find(item=>item.name===row.behavior);
  if(activity)return activity.name;
  const kind=({'积分换购':'redemption','积分抽奖':'lottery'})[row.behavior]||({'redemption':'redemption','lottery-records':'lottery'})[row.source?.kind];
  return activities.find(item=>item.id===kind)?.name||row.behavior;
 };
 const records=items.sort((a,b)=>String(b.row.date).localeCompare(String(a.row.date))).map(({patient,row})=>({id:patient.id+':'+row.id,patientId:patient.id,filters:{activity:activityFor(row),flow:row.flow},cells:[e(patient.name||'—'),e(pcDisplayNumber(patient.id)),e(row.date.replace('T',' ')||'—'),e(activityFor(row)),e(pointBehavior(row)),e(number(row.flow==='获得'?row.quantity:0)),e(number(row.flow==='消耗'?row.quantity:0)),e(number(row.balance)),pointAction('详情',patient,row.id)]}));
 const filters=[{key:'activity',label:'活动名称',options:[['','全部'],...[...new Set([...activities.map(item=>item.name),...records.map(item=>item.filters.activity)])].filter(Boolean).map(name=>[name,name])]},{key:'flow',label:'收支类型',options:[['','全部'],['获得','增加'],['消耗','扣减']]}];
 return '<div data-client-points-page><div class="pc-title"><h1>客户积分</h1></div>'+businessTable('积分流水',['客户姓名','客户编号','变动时间','活动名称','具体事项','增加积分','扣减积分','变动后余额','操作'],records,'customer-points-ledger','暂无积分变动记录',filters,{statusFilter:false}).replace(/<th>(增加积分|扣减积分|变动后余额)<\/th>/g,'<th data-ui-number>$1</th>').replace('<th>变动时间</th>','<th data-ui-date>变动时间</th>')+'</div>';
}

function openDetails(patient,context){
 modal('积分明细','<div class="pc-client-points-summary"><strong>'+e(patient.name||'未填写姓名')+'</strong><span>客户编号：'+e(pcDisplayNumber(patient.id))+'</span></div>'+renderClientPointLedger(patient,context)+'<div class="form-actions"><button type="button" class="btn secondary" data-point-ledger="close">关闭</button></div>');
}

export function mountClientPoints(root,route,context){
 if(!root)return;
 const mounted=mountedRoots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};
 mountedRoots.set(root,state);
 const onLedgerClick=event=>{const button=event.target.closest?.('[data-point-ledger]');if(!button)return;event.preventDefault();if(button.dataset.pointLedger==='close'){closeModal();return;}const patient=state.context.patients.find(item=>item.id===button.dataset.pid);if(patient)openLedgerEntry(patient,state.context,button.dataset.entry,button.dataset.pointLedger==='source');};
 root.addEventListener('click',onLedgerClick);document.querySelector('#modal-root')?.addEventListener('click',onLedgerClick);
 root.addEventListener('click',event=>{
  const button=event.target.closest?.('[data-client-points-detail][data-pid]');
  if(!button||!root.contains(button))return;
  const patient=state.context?.patients?.find(person=>String(person.id)===button.dataset.pid);
  if(!patient)return;
  event.preventDefault();
  openDetails(patient,state.context);
 });
}
