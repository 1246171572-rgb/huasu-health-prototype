// Patient-only report layout previews, isolated from shared clinical/archive Mock.
// Nothing here detects a photo, assigns real constitution scores or publishes care.
export const DETECTION_PREVIEW_KEY='huasuo-patient-detection-previews-v1';
export const DETECTION_REPORT_FIELDS=[
 {kind:'tongue',key:'tongueColor',label:'舌色',type:'enum',options:['淡红','偏淡','偏红','暗紫','无法判断'],sample:'淡红',source:'舌诊PPT第10、13、22、34页'},
 {kind:'tongue',key:'tongueSize',label:'舌体大小',type:'enum',options:['适中','偏大','偏小','无法判断'],sample:'适中',source:'舌诊PPT第10、12页'},
 {kind:'tongue',key:'toothMarks',label:'齿痕',type:'enum',options:['未见','可见','无法判断'],sample:'未见',source:'舌诊PPT第24页；体质PPT第12页'},
 {kind:'tongue',key:'coatingColor',label:'苔色',type:'enum',options:['白','黄','其他','无法判断'],sample:'白',source:'舌诊PPT第10、14页'},
 {kind:'tongue',key:'coatingThickness',label:'苔厚',type:'enum',options:['薄','厚','少苔／无苔','无法判断'],sample:'薄',source:'舌诊PPT第14、28页'},
 {kind:'tongue',key:'greasyCoating',label:'苔腻',type:'enum',options:['未见','可见','无法判断'],sample:'未见',source:'舌诊PPT第14、30、32页'},
 ...[['balanced','平和质'],['qiDeficiency','气虚质'],['yangDeficiency','阳虚质'],['yinDeficiency','阴虚质'],['phlegmDamp','痰湿质'],['dampHeat','湿热质'],['bloodStasis','血瘀质'],['qiStagnation','气郁质'],['special','特禀质']].map(([key,label])=>({kind:'constitution',key,label,type:'nullable_number',options:[],sample:null,source:'体质PPT第7页及各类辨体要点；分值量程与计分规则待核定'})),
 {kind:'constitution',key:'primaryType',label:'主要体质',type:'enum',options:['平和质','气虚质','阳虚质','阴虚质','痰湿质','湿热质','血瘀质','气郁质','特禀质'],sample:'平和质',source:'体质PPT第7页；固定报告版式示例，非个人判定'},
 {kind:'constitution',key:'secondaryTypes',label:'兼有体质',type:'array',options:['平和质','气虚质','阳虚质','阴虚质','痰湿质','湿热质','血瘀质','气郁质','特禀质'],sample:[],source:'体质PPT第47页多种体质并存；不强制添加兼有类型'}
];
export function loadDetectionPreviews(storage,customerId){
 if(!customerId)return [];
 try{const rows=JSON.parse(storage.getItem(DETECTION_PREVIEW_KEY)||'[]');return Array.isArray(rows)?rows.filter(r=>r.customerId===customerId&&r.mode==='prototype-preview'&&['tongue','constitution'].includes(r.kind)):[];}catch{return [];}
}
export function createDetectionPreview(storage,customerId,kind,{photo='',now=Date.now()}={}){
 if(!customerId)throw Error('请先登录本人账号');
 if(!['tongue','constitution'].includes(kind))throw Error('未找到检测项目');
 if(photo&&!/^data:image\//.test(photo))throw Error('请选择图片');
 let rows;try{rows=JSON.parse(storage.getItem(DETECTION_PREVIEW_KEY)||'[]');}catch{throw Error('已有报告记录无法读取，请联系健康管家');}
 if(!Array.isArray(rows))throw Error('已有报告记录无法读取，请联系健康管家');
 const fields=Object.fromEntries(DETECTION_REPORT_FIELDS.filter(f=>f.kind===kind).map(f=>[f.key,Array.isArray(f.sample)?[...f.sample]:f.sample]));
 const report={id:'demo-detection-'+kind+'-'+now+'-'+rows.length,customerId,kind,mode:'prototype-preview',name:kind==='tongue'?'舌象检测报告':'体质检测报告',createdAt:new Date(now).toISOString(),version:'preview-v1',ruleVersion:null,photo,fields};
 try{storage.setItem(DETECTION_PREVIEW_KEY,JSON.stringify([report,...rows]));}catch{throw Error('报告未能保存，请换一张更小的照片后重试');}
 return report;
}
export const reportDate=r=>new Date(r.createdAt).toLocaleString('zh-CN',{hour12:false});
export const formatDetectionReading=({value,unit})=>value==null||value===''?'—':unit?`${value} ${unit}`:String(value);
