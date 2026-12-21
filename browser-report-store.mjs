const DATABASE='wenkang-report-files-v1';
async function extractReport(body){
 const response=await fetch('/api/demo/reports/extract',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({fileName:body.fileName,mimeType:body.mimeType,contentBase64:body.contentBase64})});
 if(!response.ok)throw Error('REPORT_UNREADABLE');
 return response.json();
}
export function clientReportRows(patient,existing=patient.reports||[]){
 const browser=(patient.browserReports||[]).filter(row=>row.customerId===patient.id).map(row=>({...row,
  name:row.title,type:row.category,status:row.status||'待核对',mockText:row.extractedText||row.mockText||''}));
 return [...new Map([...browser,...existing].map(row=>[row.id,row])).values()];
}
let viewedOriginalUrl;
export async function clientReportOriginal(patient,report,readOriginal=key=>originals('readonly',store=>store.get(key))){
 const saved=(patient.browserReports||[]).find(row=>row.customerId===patient.id&&row.id===report.id);
 if(!saved)return report;
 const blob=await readOriginal(patient.id+':'+saved.id);
 if(!blob)return report;
 if(viewedOriginalUrl)URL.revokeObjectURL(viewedOriginalUrl);
 viewedOriginalUrl=URL.createObjectURL(blob);
 return {...report,attachments:[{name:saved.fileName,type:saved.fileType||blob.type,size:blob.size,data:viewedOriginalUrl}]};
}
async function originals(mode,operation){
 const db=await new Promise((resolve,reject)=>{
  const request=indexedDB.open(DATABASE,1);
  request.onupgradeneeded=()=>request.result.createObjectStore('originals');
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
 });
 try{return await new Promise((resolve,reject)=>{
  const transaction=db.transaction('originals',mode),request=operation(transaction.objectStore('originals'));
  transaction.oncomplete=()=>resolve(request.result);transaction.onerror=()=>reject(transaction.error);transaction.onabort=()=>reject(transaction.error||Error('报告保存未完成。'));
 });}finally{db.close();}
}
export function createBrowserReportStore({read,write,currentId,
 putOriginal=(key,blob)=>originals('readwrite',store=>store.put(blob,key)),
 getOriginal=key=>originals('readonly',store=>store.get(key)),
 extract=extractReport,
 makeUrl=blob=>URL.createObjectURL(blob)}){
 const urls=new Map();
 const owner=id=>{
  if(!id||currentId()!==id)throw Error('当前账号无法访问这份报告。');
  const db=read(),patient=db.patients.find(row=>row.id===id);
  if(!patient?.browserIntake?.profileReceipt)throw Error('请先完成本人建档。');
  return {db,patient};
 };
 async function display(id,row){
  owner(id);const key=id+':'+row.id,blob=await getOriginal(key);owner(id);
  if(blob&&!urls.has(key))urls.set(key,makeUrl(blob));
  return {...row,fileUrl:urls.get(key)||''};
 }
 return {
  async list(id){const {patient}=owner(id);return Promise.all((patient.browserReports||[]).map(row=>display(id,row)));},
  async save(id,body,candidateFields=[]){
   let {patient}=owner(id);
   const existing=(patient.browserReports||[]).find(row=>row.requestId===body.request_id);
   if(existing)return display(id,existing);
   if(body.confirmed!==true||!body.request_id||!body.title?.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(body.reportDate)||!body.contentBase64)throw Error('请核对报告原件、名称和日期。');
   const bytes=Uint8Array.from(atob(body.contentBase64),character=>character.charCodeAt(0));
   if(!bytes.length||bytes.length>16*1024*1024)throw Error('请核对报告文件大小。');
   const row={id:'browser-report-'+crypto.randomUUID(),customerId:id,requestId:body.request_id,title:body.title.trim(),
    date:body.reportDate,category:body.category||'',fileName:body.fileName,fileType:body.mimeType,
    uploadedAt:new Date().toISOString(),uploadedBy:patient.name||'',
    source:'本人提供',detail:'报告资料已记录，待健康管理师核对',candidateFields};
   await putOriginal(id+':'+row.id,new Blob([bytes],{type:body.mimeType}));
   try{row.extraction=await extract(body);}
   catch{row.extraction={status:'unreadable',evidence:[],partial:false};}
   row.extractedText=row.extraction.status==='found'?row.extraction.evidence.map(item=>item.text).join('\n\n'):'';
   const refreshed=owner(id);patient=refreshed.patient;
   const repeated=(patient.browserReports||[]).find(saved=>saved.requestId===body.request_id);
   if(repeated)return display(id,repeated);
   patient.browserReports=[row,...(patient.browserReports||[])];write(refreshed.db);
   return display(id,row);
  },
  release(){for(const url of urls.values())URL.revokeObjectURL(url);urls.clear();}
 };
}
