import {WENKANG_DEVICE_SAMPLES} from '../patient-wenkang-catalogue.mjs';
import {patientDeviceDisplayRows} from '../patient-record-history.mjs';

export function clientDeviceData(patient){
 const devices=(patient.devices||[]).map(row=>{
  const item=WENKANG_DEVICE_SAMPLES.find(item=>[row.deviceType,row.type,row.id].includes(item.id)||row.name===item.name||item.aliases?.includes(row.name));
  return {id:row.id||item?.id,type:row.deviceType||row.type||item?.id||null,name:row.name||item?.name,
   number:row.number||row.deviceNumber||null,model:row.model||null,boundAt:row.boundAt||null,
   connected:typeof row.connected==='boolean'?row.connected:null,lastSync:row.lastSync||null,
   live_connection_checked:false,source:row.source||'已有本人设备记录',
   entry_ref:item?'devices/'+item.id:'my-devices'};
 });
 return {customer_ref:patient.id,devices,measurements:patientDeviceDisplayRows(patient.id),live_sync_available:false};
}
