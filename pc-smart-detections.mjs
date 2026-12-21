import {businessFieldAttrs} from './pc-business-field-contract.mjs';
import {businessTable} from './pc-business-list-pages.mjs';
import {detectionRecords} from './pc-detection-records.mjs';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {PC_DETECTION_MENUS,PC_DETECTION_ROUTE} from './pc-navigation.mjs';
import {mountUploadedReportOriginal} from './pc-uploaded-reports.mjs';
import {reportBodyHtml} from './report-integration-data.mjs';
import {e,modal} from './ui.mjs?v=20261028c';

const mountedRoots=new WeakMap();
const labels=Object.fromEntries(PC_DETECTION_MENUS.map(([route,label])=>[route.split('/').at(-1),label]));
const display=value=>value===undefined||value===null||value===''?'—':e(value);
const routeHref=params=>'#'+PC_DETECTION_ROUTE+(params.size?'?'+params:'');

function permittedCategories(context){
 return Object.keys(labels).filter(category=>context.allowPcRoute?.(PC_DETECTION_ROUTE+'/'+category)!==false);
}

export const detectionCategoryLabel=category=>labels[category]||'未识别';

export function detectionDetailsButton(record){
 return '<button type="button" class="text-button" data-smart-detection-detail="'+e(record.id)+'" data-pid="'+e(record.patient.id)+'">'+
  (record.raw.deviceCapture?'详细信息':'查看报告')+'</button>';
}

function reportContent(record){
 const raw=record.raw;
 const safeOriginal=value=>/^(?:assets\/|\/[^\/]|https?:\/\/|blob:|data:(?:image\/(?:png|jpeg|webp|gif)|application\/pdf)[;,])/i.test(String(value||''))?String(value):'';
 const fullPdf=safeOriginal(raw.pdf),main=safeOriginal(raw.previewUrl||raw.reportPreviewUrl||raw.originalUrl||raw.reportUrl||raw.url||fullPdf);
 const pages=(Array.isArray(raw.pages)?raw.pages:[]).map(page=>safeOriginal(typeof page==='string'?page:page?.url)).filter(Boolean);
 const attachments=(Array.isArray(raw.attachments)?raw.attachments:[]).flatMap(file=>{
  const url=safeOriginal(file?.data||file?.previewUrl||file?.url);
  return url?[{...file,data:url}]:[];
 });
 const metadata=[record.patient.name,record.date,record.source].filter(Boolean);
 return '<article class="integrated-report"><header><h2>'+display(record.name)+'</h2><p>'+e(metadata.join(' · '))+'</p></header>'+
  (fullPdf?'<a class="btn secondary" href="'+e(fullPdf)+'" target="_blank" rel="noopener">打开完整PDF</a>':'')+
  reportBodyHtml({...raw,name:record.name,pages,attachments:attachments.length?attachments:main?[{data:main,type:/\.(?:png|jpe?g|webp|gif)(?:[?#]|$)/i.test(main)?'image/png':''}]:[]})+'</article>';
}

export function renderSmartDetections(route,context={}){
 const [path,query='']=route.split('?');
 const legacy=path.startsWith(PC_DETECTION_ROUTE+'/')?path.split('/').at(-1):'';
 if(path!==PC_DETECTION_ROUTE&&!Object.hasOwn(labels,legacy))return null;
 const params=new URLSearchParams(query);
 if(legacy)params.set('category',legacy);
 const categories=permittedCategories(context),showUnknown=categories.some(category=>category==='watches'||category==='rings');
 const records=(context.patients||[]).flatMap(detectionRecords).filter(record=>record.category==='unknown'?showUnknown:categories.includes(record.category))
  .sort((a,b)=>String(b.date).replace('T',' ').localeCompare(String(a.date).replace('T',' ')));
 if(params.has('reportId')){
  const reportType=params.get('reportType')||params.get('category');
  const record=records.find(item=>!item.raw.deviceCapture&&String(item.raw.id)===params.get('reportId')&&
   String(item.patient.id)===params.get('customerId')&&(!reportType||item.category===reportType));
  for(const key of ['reportId','customerId','reportType','view'])params.delete(key);
  return '<div class="pc-title"><h1>'+e(record?detectionCategoryLabel(record.category):'健康检测')+'</h1><a class="btn secondary" href="'+
   e(routeHref(params))+'">返回报告列表</a></div><section class="card">'+(record?reportContent(record):'未找到可查看的报告。')+'</section>';
 }
 const selected=params.get('category')||'';
 const rows=records.map(record=>{
  const {patient,raw}=record;
  const reportParams=new URLSearchParams(params);
  if(!raw.deviceCapture){
   reportParams.set('reportId',raw.id);
   reportParams.set('customerId',patient.id);
   reportParams.set('reportType',record.category);
  }
  const source=[record.source,record.deviceName].filter((value,index,values)=>value&&values.indexOf(value)===index).join(' · ');
  const keyword=[patient.name,pcDisplayNumber(patient.id),record.name,record.deviceName,record.deviceId,
   ...(raw.deviceCapture?(raw.values||[]).map(value=>value.key):[])].filter(Boolean);
  return {id:record.id,patientId:patient.id,filters:{category:record.category,date:record.date,keyword},cells:[
   display(patient.name),display(pcDisplayNumber(patient.id)),e(detectionCategoryLabel(record.category)),display(record.name),
   display(record.date),display(source),raw.deviceCapture?detectionDetailsButton(record):'<a class="text-button" href="'+e(routeHref(reportParams))+'">查看报告</a>',
  ]};
 });
 const filters=[
  {key:'keyword',label:'关键词',type:'search',selected:params.get('search')||''},
  {key:'category',label:'检测类别',options:[['','全部'],...categories.map(category=>[category,labels[category]])],selected},
  {key:'date',label:'记录时间',type:'dateRange',from:params.get('from')||'',to:params.get('to')||'',fromLabel:'开始日期',toLabel:'结束日期'},
 ];
 return '<div data-smart-detections-page><div class="pc-title"><h1>健康检测</h1></div>'+
  businessTable('健康检测',['客户姓名','客户编号','检测类别','记录名称','记录时间','来源／设备','操作'],rows,
   'pc-health-detections','暂无检测记录',filters,{statusFilter:false,minWidth:1060})+'</div>';
}

function openDetails(record){
 if(!record.raw.deviceCapture){
  modal('检测报告',reportContent(record)+'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>');
  return;
 }
 const fields=[
  ['customerName','客户姓名',record.patient.name,'record.patient.name'],['customerNumber','客户编号',pcDisplayNumber(record.patient.id),'pcDisplayNumber(record.patient.id)'],
  ['measuredAt','采集时间',record.date,'record.date'],['deviceName','设备',record.deviceName,'record.deviceName'],['deviceId','设备编号',record.deviceId,'record.deviceId'],
  ['source','来源',record.source,'record.source'],
 ];
 const readAttrs=(key,label,type='text')=>businessFieldAttrs('deviceReading',key,label,type,{actualStore:'context.patients[].deviceSamples[].values[]',sourceKind:'raw-device-reading',valuePath:'value.'+key,...(key==='value'?{unitRef:'deviceReading.unit'}:{})});
 const header=fields.map(([key,label,value,valuePath])=>'<div class="field"'+businessFieldAttrs('deviceSample',key,label,'text',{actualStore:'context.patients[].deviceSamples + related devices',sourceKind:'raw-device-sample-projection',valuePath})+'><span>'+e(label)+'</span><div class="pca-value">'+display(value)+'</div></div>').join('');
 const indicators=(record.raw.values||[]).map((value,index)=>'<tr data-row-key="'+e(record.id+':'+index)+'" data-capture-ref="'+e(record.id)+'" data-reading-no="'+index+'"><td'+readAttrs('key','指标项')+'>'+display(value.key)+'</td><td'+
  readAttrs('value','指标值','number|string')+'>'+display(value.value)+'</td><td'+readAttrs('unit','单位')+'>'+display(value.unit)+'</td></tr>').join('');
 modal('设备采集记录','<div class="grid2">'+header+'</div><div class="pca-table-scroll"><table class="pca-table pc-standard-list" data-ui-detail data-ui-customer-scoped>'+
  '<thead><tr><th>指标项</th><th>指标值</th><th>单位</th></tr></thead><tbody>'+indicators+'</tbody></table></div>'+
  '<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>');
}

export function mountSmartDetections(root,route,context={}){
 if(!root)return;
 mountUploadedReportOriginal(root,context);
 const mounted=mountedRoots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};mountedRoots.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest?.('[data-smart-detection-detail]');
  if(!button||!root.contains(button))return;
  const patient=state.context.patients.find(item=>String(item.id)===button.dataset.pid);
  const record=patient&&detectionRecords(patient).find(item=>item.id===button.dataset.smartDetectionDetail);
  if(!record)return;
  if(button.closest('[data-smart-detections-page]')){
   const categories=permittedCategories(state.context);
   if(!(record.category==='unknown'?(categories.includes('watches')||categories.includes('rings')):categories.includes(record.category)))return;
  }
  event.preventDefault();openDetails(record);
 });
}
