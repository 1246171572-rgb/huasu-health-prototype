import {integrationReportRows} from './report-integration-data.mjs';

const list=value=>Array.isArray(value)?value:[];
const reportCategories=new Map([['robot','robots'],['tongue','tongue']]);
const sameCustomer=(record,id)=>[record.customerId,record.patientId,record.patient_id].every(owner=>!owner||String(owner)===String(id));
const recordDate=record=>record.measurementTime||record.measurement_time||record.collectedAt||record.measuredAt||record.date||'';

function detectionReports(patient){
 const reports=[
  ...integrationReportRows([patient]),
  ...list(patient.reports).filter(report=>reportCategories.has(report.kind||report.intakeKind)),
 ];
 const seen=new Set();
 return reports.flatMap(report=>{
  const category=reportCategories.get(report.kind||report.intakeKind);
  if(!category||!report.id||!sameCustomer(report,patient.id))return [];
  const references=[report.id,report.sourceRecordId,report.externalReportId,report.reportId].filter(Boolean);
  const keys=references.map(id=>JSON.stringify([category,String(id)]));
  const duplicate=keys.some(key=>seen.has(key));
  keys.forEach(key=>seen.add(key));
  if(duplicate)return [];
  return [{
   id:JSON.stringify([patient.id,category,String(report.id)]),category,patient,raw:report,
   name:report.name||report.title||'',date:report.reportDate||report.date||'',source:report.source||'',
  }];
 });
}

function deviceCategories(sample,device){
 const types=[sample.deviceType,sample.type,device?.deviceType,device?.type,device?.category,sample.deviceName,device?.name,sample.source].filter(Boolean).join(' ');
 if(/机器人|\brobots?\b|舌诊|舌象|\btongue\b/i.test(types))return null;
 const ring=/戒指|\b(?:smart[-_ ]?)?rings?\b/i.test(types),watch=/手表|\b(?:smart[-_ ]?)?watch(?:es)?\b/i.test(types);
 return ring===watch?'unknown':ring?'rings':'watches';
}

function deviceReadings(sample){
 const values=list(sample.values).filter(item=>item&&typeof item==='object');
 if(values.length)return values;
 const value=sample.indicatorValue??sample.indicator_value;
 if(value===undefined||value===null||value==='')return [];
 return [{key:sample.indicatorName||sample.indicator_name||sample.key||'',value,unit:sample.unit||''}];
}

function detectionSamples(patient){
 const captures=new Map();
 const devices=new Map(list(patient.devices).map(device=>[String(device.id),device]));
 for(const [index,sample] of list(patient.deviceSamples).entries()){
  if(!sameCustomer(sample,patient.id))continue;
  const deviceId=sample.deviceId||sample.device_id||'';
  const device=devices.get(String(deviceId));
  const category=deviceCategories(sample,device);
  if(!category)continue;
  const date=recordDate(sample),source=sample.source||sample.provider||device?.manufacturer||'';
  const sourceId=sample.sourceRecordId||sample.sourceId||sample.source_id;
  const groupId=sample.measurementGroupId||sample.measurement_group_id;
  const sourceRef=sourceId&&String(sourceId)!=='0'?sourceId:'';
  const groupRef=groupId&&String(groupId)!=='0'?groupId:'';
  const captureTime=String(date).trim().replace('T',' ');
  const singleCapture=/\d{2}:\d{2}/.test(captureTime)&&(sourceRef||groupRef);
  const id=JSON.stringify([patient.id,'sample',category,deviceId,singleCapture?
   [sourceRef?'source':'group',sourceRef||groupRef,sample.sourceType||sample.source_type||source,captureTime]:
   [sample.id||index,captureTime]]);
  const capture=captures.get(id);
  const values=deviceReadings(sample);
  if(capture){
   const known=new Set(capture.raw.values.map(item=>JSON.stringify([item.id||item.key,item.value,item.unit])));
   for(const value of values){
    const key=JSON.stringify([value.id||value.key,value.value,value.unit]);
    if(!known.has(key)){capture.raw.values.push(value);known.add(key);}
   }
   continue;
  }
  const deviceName=sample.deviceName||device?.name||'';
  captures.set(id,{
   id,category,patient,date,source,deviceId,deviceName,
   name:sample.name||sample.title||sample.projectName||sample.testName||sample.indicatorName||sample.indicator_name||sample.key||'',
   raw:{...sample,deviceCapture:true,values:[...values]},
  });
 }
 return [...captures.values()];
}

export function detectionRecords(patient){
 return [...detectionReports(patient),...detectionSamples(patient)].sort((a,b)=>String(b.date).replace('T',' ').localeCompare(String(a.date).replace('T',' ')));
}
