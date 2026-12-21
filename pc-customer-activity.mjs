import {businessTable} from './pc-business-list-pages.mjs';
import {clientOfflineRows,isAccompanyAppointment,openPcAccompanyBooking,pcAccompanyBookingButton} from './pc-client-life.mjs';
import {isMedicalEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {packagesFor,remainingCount} from './plan-service-packages.mjs';
import {listPointsRedemptions,redeemPointsRedemption} from './points-redemption-voucher.mjs';
import {actorFor,closeModal,e,field,modal,toast} from './ui.mjs?v=20261028c';

const value=text=>e(text===undefined||text===null||text===''?'—':text);
const time=date=>String(date||'').replace('T',' ');

function appointments({db,patients},offlineData){
 return patients.flatMap(patient=>clientOfflineRows(patient,offlineData(patient,db))
  .filter(record=>record.kind==='预约')
  .map(record=>({
   id:JSON.stringify([patient.id,record.id]),patient,name:record.name,
   at:record.planned,place:record.location,status:record.status,
   arrivedAt:time(record.raw.arrivedAt),leftAt:time(record.raw.leftAt),
   note:record.raw.note||record.raw.remark,staff:isAccompanyAppointment(record.raw)?record.owner:''
  })));
}

function redemptions({db,patients}){
 const shop=db.pcCommerce||{};
 return patients.flatMap(patient=>{
  const packs=packagesFor(patient.id).filter(pack=>pack.customerId===patient.id&&pack.grade!=='医疗级');
  const services=packs.flatMap(pack=>pack.items.flatMap(item=>item.records
   .filter(row=>row.customerId===patient.id&&row.redeemedAt)
   .map(row=>({
    id:JSON.stringify([patient.id,row.id]),patient,type:'服务核销',name:item.name,
    at:time(row.redeemedAt),quantity:row.quantity,remaining:remainingCount(item),
    operator:row.redeemedBy,place:row.place
   }))));
  const commerce=(shop.fulfillments||[]).filter(row=>row.customerId===patient.id&&row.status==='已核销'
   &&!isMedicalEntitlement({...row,name:row.productName||row.service||row.name}))
   .map(row=>{
    const voucher=(shop.vouchers||[]).find(item=>item.customerId===patient.id&&item.id===row.voucherId);
    const type={'自提核销':'实物自提核销','发货核销':'实物发货核销','发货':'实物发货核销'}[row.type]||'服务核销';
    return {
     id:JSON.stringify([patient.id,row.id]),patient,type,name:row.productName||row.service,
     at:time(row.redeemedAt||row.date),quantity:row.quantity,remaining:row.remaining??voucher?.remaining,
     operator:row.redeemedBy||row.operator,place:row.location
    };
   });
  const points=listPointsRedemptions([patient.id]).filter(row=>row.redeemedAt).map(row=>({
   id:JSON.stringify([patient.id,row.id]),patient,type:'积分换购核销',name:row.name,code:row.code,
   at:time(row.redeemedAt),quantity:1,remaining:0,operator:row.redeemedBy,place:row.delivery
  }));
  return [...services,...commerce,...points];
 });
}

const views={
 'clients/appointments':{
  title:'客户预约列表',records:appointments,key:'status',filter:'预约状态',empty:'暂无预约记录',detail:'预约详情',
  fields:[['预约项目','name'],['预约时间','at'],['门店／地点','place'],['陪诊人员','staff'],['预约状态','status'],['到店时间','arrivedAt'],['离店时间','leftAt']],
  extra:[['预约备注','note']]
 },
 'clients/redemptions':{
  title:'权益核销',records:redemptions,key:'type',filter:'核销类型',empty:'暂无核销记录',detail:'核销详情',
  fields:[['核销类型','type'],['权益／商品','name'],['核销时间','at'],['本次核销数量','quantity'],['当前剩余权益','remaining']],
  extra:[['核销人员','operator'],['门店／地点','place']]
 }
};
const viewFor=route=>views[String(route).split('?')[0]];
const pointsRedemptionButton='<button type="button" class="btn primary" data-pc-points-redemption>权益码核销</button>';

function detailTable(fields){
 const rows=fields.map(([label,text])=>'<tr><th scope="row">'+e(label)+'</th><td>'+value(text)+'</td></tr>').join('');
 return '<div class="table-wrap"><table class="pc-detail-table" data-ui-detail><tbody>'+rows+'</tbody></table></div>';
}

function openPointsRedemption({patients,role}){
 const ids=patients.map(patient=>patient.id);
 const controls=label=>'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="submit" class="btn primary">'+label+'</button></div>';
 modal('权益码核销','<form data-points-code>'+field('权益码','code','','text',{required:true})+controls('查询权益码')+'</form>');
 document.querySelector('[data-points-code]').addEventListener('submit',event=>{
  event.preventDefault();
  const code=String(new FormData(event.currentTarget).get('code')||'').trim().toUpperCase();
  const row=listPointsRedemptions(ids).find(item=>item.code===code);
  if(!row){toast('未找到该权益码');return;}
  if(row.receiptStatus!=='待领取'){toast('该权益码已核销');return;}
  const customer=patients.find(patient=>patient.id===row.customerId);
  const detail=detailTable([['客户姓名',customer.name],['商品',row.name],['权益码',row.code],['领取方式',row.delivery]]);
  modal('确认核销','<form data-points-redeem>'+detail+controls('确认核销')+'</form>');
  document.querySelector('[data-points-redeem]').addEventListener('submit',submit=>{
   submit.preventDefault();
   try{redeemPointsRedemption(ids,code,actorFor(role));closeModal();toast('核销成功');}
   catch(error){toast(error.message);}
  });
 });
}

export function renderCustomerActivity(route,context,offlineData){
 const view=viewFor(route);if(!view)return null;
 const records=view.records(context,offlineData).sort((a,b)=>b.at.localeCompare(a.at));
 const options=[...new Set(records.map(row=>row[view.key]).filter(Boolean))].map(text=>[text,text]);
 const tableRows=records.map(row=>({
  id:row.id,patientId:row.patient.id,filters:{[view.key]:row[view.key]},
  cells:[...view.fields.map(([,key])=>value(row[key])),'<button type="button" class="text-button" data-customer-activity-record="'+e(row.id)+'">详情</button>']
 }));
 const list=businessTable(view.title,[...view.fields.map(([label])=>label),'操作'],tableRows,route.split('?')[0].replace('/','-'),view.empty,[
  {key:view.key,label:view.filter,options:[['','全部'],...options]}
 ],{statusFilter:false,actions:view.records===appointments?pcAccompanyBookingButton:pointsRedemptionButton});
 return '<div data-customer-activity><div class="pc-title"><h1>'+view.title+'</h1></div>'+list+'</div>';
}

export function mountCustomerActivity(root,route,context,offlineData){
 const page=root.querySelector('[data-customer-activity]');
 if(!page)return;
 const view=viewFor(route),records=view.records(context,offlineData);
 page.addEventListener('click',event=>{
  if(event.target.closest('[data-pc-accompany-booking]')){openPcAccompanyBooking(context.patients);return;}
  if(event.target.closest('[data-pc-points-redemption]')){openPointsRedemption(context);return;}
  const button=event.target.closest('[data-customer-activity-record]');
  if(!button)return;
  const record=records.find(row=>row.id===button.dataset.customerActivityRecord);
  if(!record)return;
  const fields=[['客户姓名',record.patient.name],...[...view.fields,...view.extra].map(([label,key])=>[label,record[key]])];
  if(record.code)fields.push(['权益码',record.code]);
  modal(view.detail,detailTable(fields));
 });
}
