import {ROBOT_REPORT_CUSTOMER_ID,ROBOT_REPORT_RECORDS,ROBOT_REPORT_SAMPLE} from './patient-preview-robot-reports.mjs?v=20261030-robot-reports';

export const REPORT_CUSTOMER_ID=ROBOT_REPORT_CUSTOMER_ID;
export const TONGUE_REPORT={id:'tongue-20261022-01',customerId:REPORT_CUSTOMER_ID,kind:'tongue',name:'舌诊报告',date:'2026-10-22',source:'第三方资料',pdf:'assets/tongue-report/tongue-report.pdf',pages:['assets/tongue-report/report-long.png?v=20261103-final']};
export function showcaseCoreReports(manager,date='2026-10-22'){
 const source='虚构原型样例';
 return [{id:'mobile-report-exam',name:'已有体检与糖化检验报告',type:'检验报告',date:'2026-09-21',source,sourceType:'user-upload',status:'已核对',verifiedBy:manager,values:[{key:'总胆固醇',value:4.8,unit:'mmol/L'},{key:'甘油三酯',value:1.3,unit:'mmol/L'},{key:'低密度脂蛋白胆固醇',value:2.6,unit:'mmol/L'},{key:'高密度脂蛋白胆固醇',value:1.4,unit:'mmol/L'},{key:'空腹血糖',value:8.4,unit:'mmol/L'},{key:'糖化血红蛋白',value:7.8,unit:'%'},{key:'血肌酐',value:68,unit:'μmol/L'}],mockText:'年度体检资料（虚构样例）\n体检日期：2026年10月1日\n总胆固醇4.8 mmol/L；甘油三酯1.3 mmol/L\n低密度脂蛋白胆固醇2.6 mmol/L；高密度脂蛋白胆固醇1.4 mmol/L\n空腹血糖8.4 mmol/L；糖化血红蛋白7.8%；血肌酐68 μmol/L\n用于健康资料展示，不生成诊断。'},
 {id:'mobile-report-glucose',name:'近7日血糖记录',type:'健康记录',date:date,source,status:'已核对',verifiedBy:manager,values:[{key:'空腹血糖',value:7.2,unit:'mmol/L'},{key:'餐后2小时血糖',value:9.5,unit:'mmol/L'}],mockText:`家庭血糖记录（虚构样例）\n${date}\n07:00 空腹血糖7.2 mmol/L\n14:30 午餐后2小时血糖9.5 mmol/L\n近7日记录5天，保留测量时点与原始数值。`},
 {id:'mobile-report-sleep',name:'一周睡眠与作息记录',type:'健康记录',date:'2026-10-10',source,status:'待核对',values:[{key:'平均睡眠时长',value:6.7,unit:'小时/晚'}],mockText:'作息记录（虚构样例）\n近7日晚间通常22:30上床、06:30起床\n平均睡眠6.7小时/晚；2晚有夜醒\n本人反馈：白天精力一般。'}];
}
const sampleBiochemical={
 id:'mobile-biochemical-preview',title:'生化仪检测报告',date:'2026-11-24',source:'门店检测',values:[
  ['收缩压（高压）','132','mmHg'],['舒张压（低压）','82','mmHg'],['心率','74','次/分'],
  ['总胆固醇（TC）','4.60','mmol/L'],['甘油三酯（TG）','1.25','mmol/L'],
  ['低密度脂蛋白胆固醇（LDL-C）','2.61','mmol/L'],['高密度脂蛋白胆固醇（HDL-C）','1.33','mmol/L'],
  ['血尿酸','310','μmol/L'],['尿尿酸','—',''],
 ].map(([key,value,unit])=>({key,value,unit})),
};

export function patientShowcaseReportRows(patient){
 if(patient?.demoFiling&&patient.id.startsWith('pc-demo-')){
  return (patient.reports||[]).filter(row=>row.patientId===patient.id&&row.sourceType!=='user-upload')
   .map(row=>({...row,customerId:patient.id,title:row.name}));
 }
 if(patient?.id!==REPORT_CUSTOMER_ID)return [];
 const saved=patient.reports||[];
 const core=showcaseCoreReports(patient.manager).map(fallback=>{
  const row=saved.find(item=>item.id===fallback.id)||fallback;
  return {id:row.id,title:row.name,date:row.date,source:row.sourceType==='user-upload'?'本人上传':'本人记录',status:row.status,values:row.values};
 });
 const robot=ROBOT_REPORT_RECORDS.map(row=>({id:row.id,title:row.name,date:row.date,source:row.source,route:'report/robot/'+row.id}));
 return [...core,...robot,sampleBiochemical,
  {id:TONGUE_REPORT.id,title:TONGUE_REPORT.name,date:TONGUE_REPORT.date,source:TONGUE_REPORT.source,route:'report/tongue'},
  {id:'mobile-constitution-preview',title:'体质检测资料',date:'2026-10-22',source:'第三方资料',route:'report/constitution'},
  {id:'mobile-device-preview',title:'健康设备记录',date:'2026-10-26',source:'设备采集',route:'report/device'},
  {id:'mobile-scale-preview',title:'体脂秤检测报告',date:'2026-11-24',source:'体脂秤',route:'report/device/scale-20261124'},
 ];
}
const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const safeUrl=value=>/^(?:assets\/|\.\.?\/|https?:\/\/|blob:|data:(?:image\/(?:png|jpeg|webp|gif)|application\/pdf)[;,])/i.test(String(value||''))?String(value):'';
export function integrationReportRows(patients){
 return patients.flatMap(p=>[
  ...(p.id===REPORT_CUSTOMER_ID?ROBOT_REPORT_RECORDS.map(r=>({...r,customerId:p.id,customerName:p.name,kind:'robot',pages:ROBOT_REPORT_SAMPLE.pages,pdf:ROBOT_REPORT_SAMPLE.pdf})):[]),
  ...(p.id===REPORT_CUSTOMER_ID?[{...TONGUE_REPORT,customerName:p.name}]:[]),
  ...(p.reports||[]).filter(r=>r.sourceType==='user-upload'||['本人上传','用户上传','客户上传'].includes(r.source)).map(r=>({...r,customerId:p.id,customerName:p.name,kind:'other',source:'本人上传'}))
 ]).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
export function reportBodyHtml(r){
 if(r.pages?.length)return '<div class="integrated-report-pages">'+r.pages.map((url,i)=>'<a href="'+escape(url)+'" target="_blank" rel="noopener" aria-label="放大查看报告"><img src="'+escape(url)+'" alt="'+escape(r.name)+'第 '+(i+1)+' 页" loading="lazy"></a>').join('')+'</div>';
 const attachments=(r.attachments||[]).map(f=>{const url=safeUrl(f.data||f.url);if(!url)return '';return /^image\//.test(f.type||'')||/^data:image\//.test(url)?'<figure><img src="'+escape(url)+'" alt="'+escape(f.name||f.fileName||r.name)+'"></figure>':'<iframe title="'+escape(f.name||f.fileName||r.name)+'" src="'+escape(url)+'"></iframe><a class="btn secondary" href="'+escape(url)+'" target="_blank" rel="noopener">打开报告原件</a>';}).join('');
 if(attachments)return '<div class="integrated-upload">'+attachments+'</div>';
 if(r.values?.length)return '<div class="table-wrap"><table class="integrated-values"><thead><tr><th>原报告项目</th><th>结果</th><th>单位</th></tr></thead><tbody>'+r.values.map(v=>'<tr><td>'+escape(v.key||v.name)+'</td><td>'+escape(v.value)+'</td><td>'+escape(v.unit)+'</td></tr>').join('')+'</tbody></table></div>';
 if(r.mockText)return '<pre class="integrated-report-text">'+escape(r.mockText)+'</pre>';
 return '<p>暂无可查看的报告附件。</p>';
}
export function reportDocumentHtml(r){return '<article class="integrated-report"><header><h2>'+escape(r.name)+'</h2><p>'+escape(r.customerName||'李淑芬')+' · '+escape(r.date)+' · '+escape(r.source)+'</p></header>'+reportBodyHtml(r)+'</article>';}

export const PC_REPORT_FIELDS=[...Object.entries({id:'报告编号',customerId:'客户编号',customerName:'客户姓名',kind:'报告类别',name:'报告名称',date:'报告日期',source:'报告来源',attachments:'报告原件',pages:'报告页面',pdf:'PDF原件'}).map(([key,label])=>({entity:'integratedReport',key,label,type:['attachments','pages'].includes(key)?'array':'text',route:'reports?view=original;report/robot;report/tongue;report/exam',path:'integrationReportRows(patients)[].'+key,sourceFile:'demo/app/report-integration-data.mjs',...(key==='kind'?{options:['robot','tongue','other']}:{}),storage:'复用移动端报告和客户已上传资料；只登记字段映射'}))];
