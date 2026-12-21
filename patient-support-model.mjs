// Shared UI references only. No health fields, scoring, delivery or AI state.
export const PATIENT_SUPPORT_ENTRIES=[
 {route:'questionnaire',label:'健康问卷',icon:'notes-o',note:'补充已有健康资料'},
 {route:'intake',label:'对话建档',icon:'chat-o',note:'先核对基本资料，再继续健康问卷'},
 {route:'capture',label:'上传报告',icon:'description-o',note:'保留原件，待健康管家核对'},
 {route:'constitution',label:'体质检测',icon:'friends-o',note:'查看或上传已有体质资料'},
 {route:'tongue',label:'中医舌诊',icon:'photograph',note:'采集舌象照片'},
 {route:'devices',label:'智能检测',icon:'desktop-o',note:'查看健康设备和已有记录'}
];
export const openSupportItem=item=>!['已反馈','已完成','已取消'].includes(item.status);
export const supportRequests=p=>(p?.serviceMessages||[]).map(m=>({...m})).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
export const pendingSupportRequests=(p,db)=>supportRequests(p).filter(m=>openSupportItem(m)&&!(db.queue||[]).some(q=>q.patientId===p.id&&q.kind==='人工求助'&&q.feedback&&(m.queueId?q.id===m.queueId:q.feedbackAt>=m.date)));
export const reportKind=r=>r.type==='舌象资料'?'舌象资料':(r.type||'上传资料');
export function submitContactRequest(db,{patientId='',sessionRef='',text}){
 const content=String(text||'').trim();if(!content)throw Error('请填写想沟通的内容');
 const patient=patientId?db.patients.find(p=>p.id===patientId):null;
 if(patientId&&!patient)throw Error('未找到当前客户');
 if(!patient&&!sessionRef)throw Error('当前会话暂时无法提交，请重新打开对话');
 const row={id:'contact-'+crypto.randomUUID(),patientId:patient?.id||'',sessionRef:patient?'':sessionRef,
  text:content,date:new Date().toISOString(),status:'待处理',accepted:false,source:'患者端真人联系',owner:patient?.manager||''};
 if(patient){patient.serviceMessages??=[];patient.serviceMessages.push(row);}
 else {db.contactRequests??=[];db.contactRequests.push(row);}
 return row;
}
export function ownContactRequests(db,{patientId='',sessionRef=''}){
 const source=patientId?db.patients.find(p=>p.id===patientId)?.serviceMessages||[]:(db.contactRequests||[]).filter(r=>r.sessionRef===sessionRef&&sessionRef);
 return [...source].sort((a,b)=>String(a.date).localeCompare(String(b.date)));
}
export const supportTaskTarget=q=>q.kind==='资料核对'?'overview':['客户沟通','人工求助'].includes(q.kind)?'messages':null;
// Existing browser paths, registered separately from canonical health definitions.
export const SUPPORT_UI_REFERENCES=[
 ...['id','text','date','status'].map(key=>({key:'serviceMessages.'+key,path:'patient.serviceMessages[].'+key,label:({id:'联系记录ID',text:'患者联系意愿',date:'记录日期',status:'已有联系状态'})[key],pages:[['patient','help'],['pc','client/:pid/overview'],['pc','modal/patient-support'],['professional','client/:pid/messages']]})),
 ...['id','name','type','date','source','status','attachments'].map(key=>({key:'reports.'+key,path:'patient.reports[].'+key,label:({id:'资料ID',name:'资料名称',type:'资料类型',date:'资料日期',source:'资料来源',status:'已有核对状态',attachments:'已有原件附件'})[key],pages:[['patient','reports'],['pc','reports'],['pc','modal/patient-support'],['professional','client/:pid/overview']]}))
];
