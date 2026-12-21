import {e,modal} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {integrationReportRows} from './report-integration-data.mjs';
import {metricFields} from './design-preview/patient-mine-member/archive.mjs';
import {detectionRecords} from './pc-detection-records.mjs';
import {detectionCategoryLabel,detectionDetailsButton} from './pc-smart-detections.mjs';

const array=value=>Array.isArray(value)?value:[];
const safeUrl=value=>/^(?:assets\/|https?:\/\/|blob:|data:(?:image\/(?:png|jpeg|webp|gif)|application\/pdf)[;,])/i.test(String(value||''))?String(value):'';
function latestManualMetrics(patientId){
 let metrics;
 try{metrics=JSON.parse(globalThis.localStorage?.getItem('wenkang:patient-member:v1:'+patientId)||'{}')?.metrics;}catch{return [];}
 if(metrics?.source!=='手动填写'||!metrics.date)return [];
 const submitted=new Set(array(metrics.recentKeys));
 const values=metricFields.filter(field=>submitted.has(field.key)&&typeof metrics[field.key]==='number')
  .map(field=>({key:field.title,value:metrics[field.key],unit:field.unit}));
 if(!values.length)return [];
 return [{id:'manual-metrics:'+patientId,date:metrics.date,name:'手动填写',source:metrics.source,deviceCapture:true,status:'已记录',values}];
}
export function clientDetectionRows(patient,{sharedRecords}={}){
 const events=[...array(patient.detections),...array(patient.tests),...(!sharedRecords?array(patient.deviceSamples).map((row,index)=>({...row,id:row.id||'capture:'+index,deviceCapture:true})):[]),
  ...latestManualMetrics(patient.id),
  ...(!sharedRecords?integrationReportRows([patient]).filter(row=>['robot','tongue'].includes(row.kind)):[]),
  ...array(patient.reports).filter(row=>row.intakeKind||row.sourceType==='third-party'||row.sourceType==='device'||row.externalReportId)];
 const seen=new Set((sharedRecords||[]).flatMap(record=>[record.raw.id,record.raw.sourceRecordId,record.raw.externalReportId,record.raw.reportId].filter(Boolean))),result=[];
 for(const row of events){
  if((row.customerId||row.patientId)&&(row.customerId||row.patientId)!==patient.id)continue;
  const refs=[row.id,row.sourceRecordId,row.externalReportId,row.reportId].filter(Boolean);
  if(refs.some(id=>seen.has(id)))continue;
  refs.forEach(id=>seen.add(id));
  const device=array(patient.devices).find(item=>item.id===row.deviceId);
  const date=row.collectedAt||row.measuredAt||row.testedAt||row.date||row.createdAt||'';
  result.push({id:row.id||'detection:'+result.length,date,name:row.name||row.projectName||row.testName||device?.name||device?.type||'检测记录',source:row.source||row.provider||row.manufacturer||device?.manufacturer||'',status:row.status||'已回传',raw:row});
 }
 return result.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
export function detectionReportPreview(row){
 const raw=row.raw,images=array(raw.pages).map(page=>typeof page==='string'?page:page.url).map(safeUrl).filter(Boolean);
 const attachments=array(raw.attachments).flatMap(file=>{const url=safeUrl(file.previewUrl||file.url||file.data||file.src);return url?[{url,image:/^image\//.test(file.type||'')||/\.(png|jpe?g|webp|gif)(?:\?|$)/i.test(url)}]:[];});
 const image=(src)=>'<img src="'+e(src)+'" alt="'+e(row.name)+'" loading="lazy" style="display:block;width:100%;height:auto">';
 if(images.length)return images.map(image).join('');
 if(attachments.some(file=>file.image))return attachments.filter(file=>file.image).map(file=>image(file.url)).join('');
 const primary=safeUrl(raw.previewUrl||raw.reportPreviewUrl||raw.originalUrl||raw.reportUrl||raw.pdf||raw.url);
 const documents=attachments.length?attachments.map(file=>file.url):primary?[primary]:[];
 return documents.map(url=>'<iframe title="'+e(row.name)+'" src="'+e(url+(url.includes('#')?'&':'#')+'toolbar=0&navpanes=0')+'" style="width:100%;height:65dvh;border:0"></iframe>').join('');
}

function detectionReadings(row){
 const values=row.raw.deviceCapture?array(row.raw.values).filter(item=>item?.key&&item.value!==undefined&&item.value!==null&&item.value!==''):[];
 if(!values.length)return '';
 return '<div class="table-wrap"><table class="pc-detail-table" data-ui-detail aria-label="采集数据"><thead><tr><th>指标项</th><th>指标值</th><th>单位</th><th>采集时间</th></tr></thead><tbody>'+
  values.map(item=>'<tr><td>'+e(item.key)+'</td><td>'+e(item.value)+'</td><td>'+e(item.unit||'—')+'</td><td>'+e(row.date||'—')+'</td></tr>').join('')+'</tbody></table></div>';
}
const detectionDetail=row=>detectionReadings(row)+detectionReportPreview(row);

export function renderClientDetections(patient,{actions=''}={}){
 const sharedRecords=detectionRecords(patient);
 const records=[
  ...sharedRecords.map(record=>({...record,status:record.raw.status,action:detectionDetailsButton(record)})),
  ...clientDetectionRows(patient,{sharedRecords}).map(row=>({...row,action:'<button type="button" class="text-button" data-client-detection-detail="'+e(row.id)+'" data-pid="'+e(patient.id)+'" '+(detectionDetail(row)?'':'disabled')+'>详细信息</button>'})),
 ].sort((a,b)=>String(b.date).replace('T',' ').localeCompare(String(a.date).replace('T',' ')));
 const rows=records.map(row=>({id:row.id,patientId:patient.id,cells:[e(row.date||'—'),e(row.category?detectionCategoryLabel(row.category):'—'),e(row.name||'—'),e(row.source||row.deviceName||'—'),e(row.status||'—'),row.action]}));
 return businessTable('设备与检测',['检测时间','检测类别','检测项目','来源','状态','操作'],rows,'client-detection-events-'+patient.id,'暂无检测记录',[],{customerScoped:true,statusFilter:false,actions});
}
const roots=new WeakMap();
export function mountClientDetections(root,context){
 if(roots.has(root)){roots.get(root).context=context;return;}
 const state={context};roots.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-client-detection-detail]');if(!button||button.disabled)return;
  const patient=state.context.patients.find(p=>p.id===button.dataset.pid),row=patient&&clientDetectionRows(patient).find(row=>row.id===button.dataset.clientDetectionDetail);
  if(!row)return;
  const content=detectionDetail(row);if(!content)return;
  event.preventDefault();modal(row.name+' · 详细信息','<div class="pc-client-detection-original">'+content+'</div><div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>');
 });
}
