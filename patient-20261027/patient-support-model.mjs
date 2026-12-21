// Shared UI references only. No health fields, scoring, delivery or AI state.
export const PATIENT_SUPPORT_ENTRIES=[
 {route:'questionnaire',label:'健康问卷',icon:'todo-list-o',note:'补充已有健康资料'},
 {route:'constitution',label:'体质检测',icon:'user-o',note:'与体质辨识、AI亚健康检测为同一入口'},
 {route:'tongue',label:'中医舌诊',icon:'photograph',note:'仅采集舌象照片，不生成诊断'},
 {route:'capture',label:'上传报告',icon:'description-o',note:'保留原件，待健康管家核对'},
 {route:'intake',label:'对话建档',icon:'contact-o',note:'先核对基本资料，再继续健康问卷'},
 {route:'devices',label:'指标检测',icon:'desktop-o',note:'手表、手环、体脂秤与已有记录；设备尚未接入'}
];
export const openSupportItem=item=>!['已反馈','已完成','已取消'].includes(item.status);
export const supportRequests=p=>(p?.serviceMessages||[]).map(m=>({...m})).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
export const pendingSupportRequests=(p,db)=>supportRequests(p).filter(m=>openSupportItem(m)&&!(db.queue||[]).some(q=>q.patientId===p.id&&q.kind==='人工求助'&&q.feedback&&(m.queueId?q.id===m.queueId:q.feedbackAt>=m.date)));
export const reportKind=r=>r.type==='舌象资料'?'舌象资料':(r.type||'上传资料');
export const supportTaskTarget=q=>q.kind==='资料核对'?'overview':['客户沟通','人工求助'].includes(q.kind)?'messages':null;
// Existing browser paths, registered separately from canonical health definitions.
export const SUPPORT_UI_REFERENCES=[
 ...['id','text','date','status'].map(key=>({key:'serviceMessages.'+key,path:'patient.serviceMessages[].'+key,label:({id:'联系记录ID',text:'患者联系意愿',date:'记录日期',status:'已有联系状态'})[key],pages:[['patient','help'],['pc','client/:pid/overview'],['pc','modal/patient-support'],['professional','client/:pid/messages']]})),
 ...['id','name','type','date','source','status','attachments'].map(key=>({key:'reports.'+key,path:'patient.reports[].'+key,label:({id:'资料ID',name:'资料名称',type:'资料类型',date:'资料日期',source:'资料来源',status:'已有核对状态',attachments:'已有原件附件'})[key],pages:[['patient','reports'],['pc','reports'],['pc','modal/patient-support'],['professional','client/:pid/overview']]}))
];
