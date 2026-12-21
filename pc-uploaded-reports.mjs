import {clientReportOriginal,clientReportRows} from './browser-report-store.mjs';
import {e,modal} from './ui.mjs?v=20261028c';

export const UPLOADED_REPORT_TYPES=['检验报告','检查报告','体检报告','其他检测报告'];
const categories=new Map(UPLOADED_REPORT_TYPES.flatMap((label,index)=>[[String(index+1),label],[label,label]]));
for(const [short,label] of [['检验','检验报告'],['检查','检查报告'],['体检','体检报告'],['其他','其他检测报告'],['其他报告','其他检测报告']])categories.set(short,label);

const list=value=>Array.isArray(value)?value:[];
const valueText=value=>value===undefined||value===null||value===''?'—':e(value);
const byOwner=(row,id)=>[row.customerId,row.patientId,row.patient_id].every(owner=>!owner||String(owner)===String(id));
const browserUpload=(patient,id)=>list(patient.browserReports).find(row=>byOwner(row,patient.id)&&String(row.customerId)===String(patient.id)&&String(row.id)===String(id));

export function uploadedReportFields(patient,record){
 const browser=browserUpload(patient,record.id);
 const observed=record.sourceType==='user-upload'||['本人上传','用户上传','客户上传'].includes(record.source)||record.report_type!=null||categories.has(String(record.reportType??''));
 if(!byOwner(record,patient.id)||(!browser&&!observed))return null;
 const row={...browser,...record};
 const category=[row.report_type,row.reportType,row.category,row.type].map(value=>categories.get(String(value??'').trim())).find(Boolean)||'';
 const keywords=Array.isArray(row.keywords)?row.keywords.join('、'):row.keywords||[...new Set(list(row.candidateFields).map(item=>item.label).filter(Boolean))].join('、');
 return {p:patient,r:row,browser:!!browser,name:row.report_name||row.reportName||row.title||row.name||'',
  category,institution:row.institution_name||row.institutionName||row.institution||'',
  reportDate:row.report_date||row.reportDate||row.originalReportDate||row.date||'',
  uploadedAt:row.created_at||row.uploadedAt||row.createdAt||'',uploadedBy:row.uploadedBy||row.uploaderName||'',keywords};
}

export function uploadedReportItems(patient,existingReports){
 return clientReportRows(patient,existingReports).flatMap(record=>{
  if(!record.id)return [];
  const fields=uploadedReportFields(patient,record);
  return fields?[fields]:[];
 });
}

function hasOriginal(fields){
 const row=fields.r;
 return fields.browser||!!(row.file_path||row.filePath||row.fileUrl||row.originalUrl||row.previewUrl||row.sample||
  list(row.attachments).some(file=>file?.data||file?.url||file?.previewUrl));
}

export function uploadedReportOriginalButton(patient,record){
 const fields=uploadedReportFields(patient,record);
 return fields&&hasOriginal(fields)?'<button type="button" class="text-button" data-uploaded-report-original="'+
  e(record.id)+'" data-pid="'+e(patient.id)+'">查看原件</button>':'';
}

const safeOriginal=value=>/^(?:assets\/|\/[^\/]|https?:\/\/|blob:|data:(?:image\/(?:png|jpeg|webp|gif)|application\/pdf)[;,])/i.test(String(value||''))?String(value):'';

function renderOriginal(fields,original){
 const {r:row}=fields;
 const firstFile=list(original.attachments)[0]||{};
 const fileName=row.file_name||row.fileName||firstFile.name||firstFile.fileName||'';
 const ext=row.file_ext||row.fileExt||fileName.match(/\.([^./]+)$/)?.[1]||'';
 const byteCount=row.file_size??row.fileSize??firstFile.size;
 const metadata=[
  ['文件名称',fileName],['文件格式',ext],['文件大小',byteCount!=null&&byteCount!==''?byteCount+' 字节':''],['备注',row.remark],
 ];
 const direct=original.file_path||original.filePath||original.fileUrl||original.originalUrl||original.previewUrl||(original.sample?'demo-report.svg':'');
 const files=list(original.attachments).length?list(original.attachments):[{data:direct,type:original.fileType}];
 const previews=files.map(file=>{
  const source=file?.data||file?.previewUrl||file?.url;
  const url=source==='demo-report.svg'&&original.sample?source:safeOriginal(source);
  if(!url)return '';
  const title=file.name||file.fileName||fileName||fields.name||'报告原件';
  const image=/^image\//i.test(file.type||'')||/^data:image\//i.test(url)||/\.(?:png|jpe?g|webp|gif|svg)(?:[?#]|$)/i.test(url);
  return '<section>'+(image?'<img class="report-original" src="'+e(url)+'" alt="'+e(title)+'">':
   '<iframe title="'+e(title)+'" src="'+e(url)+'" style="width:100%;height:65dvh;border:0"></iframe>')+
   '<a class="text-button" href="'+e(url)+'" target="_blank" rel="noopener">打开原件</a></section>';
 }).join('');
 return '<div class="grid2">'+metadata.map(([label,value])=>'<div class="field"><span>'+e(label)+'</span><div class="pca-value">'+valueText(value)+'</div></div>').join('')+
  '</div><div class="stack">'+(previews||'<p>暂时无法读取报告原件。</p>')+'</div>'+
  '<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>';
}

const mountedRoots=new WeakMap();
export function mountUploadedReportOriginal(root,context){
 const mounted=mountedRoots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};mountedRoots.set(root,state);
 root.addEventListener('click',async event=>{
  const button=event.target.closest?.('[data-uploaded-report-original]');
  if(!button||!root.contains(button))return;
  const patient=state.context.patients.find(row=>String(row.id)===button.dataset.pid);
  const fields=patient&&uploadedReportItems(patient,state.context.reportRecordsForPatient?.(patient)).find(({r})=>String(r.id)===button.dataset.uploadedReportOriginal);
  if(!fields||!hasOriginal(fields))return;
  event.preventDefault();
  const path=globalThis.location?.hash;
  const original=await clientReportOriginal(patient,fields.r).catch(()=>fields.r);
  if(globalThis.location?.hash!==path||!root.contains(button))return;
  modal('报告原件'+(fields.name?' · '+fields.name:''),renderOriginal(fields,original));
 });
}
