export function ownDeviceDirectory(patient,catalog){
 const owned=Array.isArray(patient?.devices)?patient.devices:[];
 return catalog.map(item=>{
  const saved=owned.find(row=>row.id===item.id||row.deviceType===item.id||row.type===item.id||row.name===item.name||item.aliases?.includes(row.name)||row.number&&row.number===item.number);
  return {...item,binding:saved,associated:Boolean(saved),number:saved?.number||saved?.deviceNumber||'',model:saved?.model||item.model||'',boundAt:saved?.boundAt||''};
 });
}
