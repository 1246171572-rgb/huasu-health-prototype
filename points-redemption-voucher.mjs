const storageKey=customerId=>'patient-checkin-business-v1:'+customerId;
const readAccount=(storage,customerId)=>JSON.parse(storage?.getItem(storageKey(customerId))||'{}');

export function createPointsRedemptionCode(){
 return 'JF-'+crypto.randomUUID().replaceAll('-','').slice(0,10).toUpperCase();
}

export function readPointsRedemption(customerId,recordId,storage=globalThis.localStorage){
 return readAccount(storage,customerId).checkinMock?.redemptions?.find(row=>row.id===recordId)||null;
}

export function listPointsRedemptions(customerIds,storage=globalThis.localStorage){
 return customerIds.flatMap(customerId=>{
  const mock=readAccount(storage,customerId).checkinMock;
  return (mock?.redemptions||[]).filter(row=>row.code&&mock.entries?.some(entry=>
   entry.id===row.pointsEntryId&&entry.reference===row.requestId&&entry.amount===-row.cost
  )).map(row=>({...row,customerId}));
 });
}

export function redeemPointsRedemption(customerIds,code,staff,storage=globalThis.localStorage){
 const normalized=String(code??'').trim().toUpperCase();
 const voucher=listPointsRedemptions(customerIds,storage).find(row=>row.code===normalized);
 if(!voucher)throw Error('未找到该权益码');
 if(voucher.receiptStatus!=='待领取')throw Error('该权益码已核销');
 const account=readAccount(storage,voucher.customerId);
 const row=account.checkinMock.redemptions.find(item=>item.id===voucher.id);
 row.receiptStatus='已领取';
 row.redeemedAt=new Date().toLocaleString('sv-SE');
 row.redeemedBy=staff;
 storage.setItem(storageKey(voucher.customerId),JSON.stringify(account));
 if(typeof window!=='undefined')window.dispatchEvent(new Event('demo-change'));
 return row;
}
