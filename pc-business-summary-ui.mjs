import {e,modal,closeModal} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {getClientManager} from './pc-client-manager.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {browserBaselineStatus} from './intake-browser-contract.mjs';
import {browserIntakeMode} from './intake-browser-mode.mjs';
import {readClientBaseline} from './pc-client-baseline-model.mjs';

// Static display cases only. No record aggregation, completeness calculation or business writes.
const filingCases={p1:['已填写','已填写'],p2:['已填写','已填写'],p3:['待完善','未填写'],p4:['已填写','已填写'],'mobile-diabetes-preview':['已填写','已填写']};
export function clientFilingDisplay(p){
 if(browserIntakeMode()&&p.browserIntake)return ['建档完成',({draft:'已暂存',completed:'已提交',needs_update:'需补充',not_submitted:'未填写'})[browserBaselineStatus(p).status]];
 if(p._guidedIntake)return ['建档完成',(p.patientFiling?.questionnaire?.baseline_records_present??Boolean(p.patientFiling?.questionnaire))?'已填写':'未填写'];
 if(p.patientFiling)return ['建档完成',filingCases[p.id]?.[1]||'—'];
 if(p.demoFiling){
  const current=readClientBaseline(p);
  const baseline=current.status==='draft'?'已暂存':!current.locked&&current.status==='submitted'?'已提交':p.demoFiling.baseline;
  return [p.demoFiling.basic,baseline];
 }
 return filingCases[p.id]||['—','—'];
}
export const CLIENT_FILING_FILTERS=[{key:'basic',label:'基本信息',options:[['','全部'],['建档完成','建档完成'],['已填写','已填写'],['待完善','待完善'],['未填写','未填写']]},{key:'baseline',label:'基线资料',options:[['','全部'],['已填写','已填写'],['待完善','待完善'],['未填写','未填写']]}];
if(browserIntakeMode())CLIENT_FILING_FILTERS[1].options.push(...['已暂存','已提交','需补充'].map(value=>[value,value]));
const reports=[
 {id:'report-overview-1',pid:'p1',name:'年度体检报告',type:'体检报告',date:'2026-11-06 09:20',source:'患者上传',status:'已收录'},
 {id:'report-overview-2',pid:'p2',name:'近期体检资料',type:'体检报告',date:'2026-11-07 10:00',source:'患者上传',status:'已收录'},
 {id:'report-overview-3',pid:'mobile-diabetes-preview',name:'体质检测报告',type:'设备检测报告',date:'2026-11-07 14:30',source:'检测机器人回传',status:'已收录'},
 {id:'report-overview-4',pid:'mobile-diabetes-preview',name:'舌照采集报告',type:'舌照资料',date:'2026-11-08 09:10',source:'第三方回传',status:'已收录'}
];
const services=[
 {id:'service-overview-1',pid:'p1',type:'预约',name:'日常生活方式沟通',place:'A门店',planned:'2026-11-10 09:30',actual:'',status:'待到店',owner:'陈晓敏',source:'门店预约'},
 {id:'service-overview-2',pid:'mobile-diabetes-preview',type:'到店核销',name:'日常营养沟通',place:'B门店',planned:'2026-11-06 10:00',actual:'2026-11-06 10:05',status:'已完成',owner:'林悦',source:'门店登记',used:'1次'},
 {id:'service-overview-3',pid:'p2',type:'陪诊',name:'非医疗陪诊服务',place:'外部医疗机构',planned:'2026-11-11 08:30',actual:'',status:'待服务',owner:'张三',source:'健康管家登记'},
 {id:'service-overview-4',pid:'p3',type:'预约',name:'生活记录回顾',place:'C门店',planned:'2026-11-08 15:00',actual:'',status:'已取消',owner:'陈晓敏',source:'门店预约'},
 {id:'service-overview-5',pid:'p4',type:'到医院',name:'外部到院衔接',place:'外部医疗机构',planned:'2026-11-07 09:00',actual:'2026-11-07 09:15',status:'已到达',owner:'陈晓敏',source:'健康管家登记'}
];
const communications=[
 {id:'summary-p1',pid:'p1',type:'沟通汇总',date:'2026-11-09 09:20',source:'AI健康管家',text:'客户询问外出用餐时如何填写饮食记录，希望健康管家协助说明记录入口。',status:'待跟进',result:''},
 {id:'summary-p2',pid:'p2',type:'沟通汇总',date:'2026-11-09 09:40',source:'AI健管师',text:'已与客户说明建档资料入口，客户准备补充近期报告。',status:'已跟进',result:'已联系客户，告知报告上传入口。'},
 {id:'complaint-mobile-diabetes-preview',pid:'mobile-diabetes-preview',type:'患者投诉',date:'2026-11-09 10:20',source:'患者反馈',text:'客户反馈预约确认未收到，需管家核对安排。',original:'预约后没有收到确认，希望健康管家核对预约安排。',status:'待跟进',result:''}
];
const filter=(key,label,values)=>({key,label,options:[['','全部'],...values.map(value=>[value,value])]});
const display=v=>e(v||'—');
function routeInfo(route){const [path,query='']=String(route).split('?'),q=new URLSearchParams(query);if(path==='reports'&&q.get('view')==='all')return {kind:'reports',title:'全部原始报告',back:'reports',backLabel:'待处理报告'};if(path==='work/contacts'&&q.get('view')==='history')return {kind:'communications',title:'沟通与投诉记录',back:'work/contacts',backLabel:'真人联系请求'};if(/^stores\/store-[a-d]\/appointments$/.test(path)&&q.get('view')==='all')return {kind:'services',title:'服务履约总表',back:path,backLabel:'返回门店预约'};return null;}
const sourceFor=kind=>({reports,services,communications}[kind]||[]);
const customerHref=(p,kind)=>'#client/'+encodeURIComponent(p.id)+'/framework/'+({reports:'reports',services:'offline',communications:'team'}[kind]);
export function renderBusinessSummaryUi(route,context){
 const info=routeInfo(route);if(!info)return null;
 const records=sourceFor(info.kind).flatMap(r=>{const p=context.patients.find(p=>p.id===r.pid);return p?[{...r,p,manager:getClientManager(p,context)}]:[];});
 const headers={reports:['客户姓名','客户编号','报告名称','报告类型','采集时间','来源','健康管家','操作'],services:['客户姓名','客户编号','记录类型','服务／事项','门店／机构','计划时间','实际时间','负责人员','状态','操作'],communications:['客户姓名','客户编号','记录类型','记录时间','内容摘要','来源','健康管家','跟进状态','操作']}[info.kind];
 const filters=[filter('customer','客户',context.patients.map(p=>p.name)),...(info.kind==='reports'?[filter('type','报告类型',['体检报告','设备检测报告','舌照资料']),filter('source','来源',['患者上传','检测机器人回传','第三方回传'])]:info.kind==='services'?[filter('place','门店／机构',['A门店','B门店','C门店','D门店','外部医疗机构']),filter('type','记录类型',['预约','到店核销','陪诊','到医院']),filter('state','状态',['待到店','待服务','已完成','已取消','已到达'])]:[filter('type','记录类型',['沟通汇总','患者投诉']),filter('state','跟进状态',['待跟进','已跟进'])])];
 const data=records.map(r=>{const actions=`<div class="inline-actions"><button type="button" class="text-button" data-business-summary-detail="${r.id}" data-summary-kind="${info.kind}">详情</button><a class="text-button" href="${customerHref(r.p,info.kind)}">客户详情</a></div>`,identity=[display(r.p.name),display(pcDisplayNumber(r.p.id))];return {id:r.id,patientId:r.pid,filters:{customer:r.p.name,type:r.type,source:r.source,state:r.status,place:r.place},cells:identity.concat(info.kind==='reports'?[display(r.name),display(r.type),display(r.date),display(r.source),display(r.manager),actions]:info.kind==='services'?[display(r.type),display(r.name),display(r.place),display(r.planned),display(r.actual),display(r.owner),display(r.status),actions]:[display(r.type),display(r.date),display(r.text),display(r.source),display(r.manager),display(r.status),actions])};});
 return `<div data-business-summary="${info.kind}"><div class="pc-title"><h1>${info.title}</h1><a class="btn secondary" href="#${info.back}">${info.backLabel}</a></div>${businessTable(info.title,headers,data,'business-summary-'+info.kind,'暂无记录',filters,{statusFilter:false})}</div>`;
}
export function enhanceBusinessSummaryEntrypoints(root,route){
 if(routeInfo(route))return;
 const path=String(route).split('?')[0],entry=path==='reports'?['reports?view=all','全部原始报告']:path==='work/contacts'?['work/contacts?view=history','沟通与投诉记录']:/^stores\/store-[a-d]\/appointments$/.test(path)?[path+'?view=all','服务履约总表']:null;
 const head=root.querySelector('.pc-content .pc-title,.pc-content .pca-heading');if(!entry||!head||head.querySelector('[data-business-summary-entry]'))return;
 head.insertAdjacentHTML('beforeend',`<a class="btn secondary" data-business-summary-entry href="#${entry[0]}">${entry[1]}</a>`);
}
const mounted=new WeakMap();
export function mountBusinessSummaryUi(root,context){
 if(mounted.has(root)){mounted.get(root).context=context;return;}const state={context};mounted.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-business-summary-detail]');if(!button)return;
  const r=sourceFor(button.dataset.summaryKind).find(r=>r.id===button.dataset.businessSummaryDetail),p=r&&state.context.patients.find(p=>p.id===r.pid);if(!p)return;
  const pairs=[['客户姓名',p.name],['健康管家',getClientManager(p,state.context)],...(button.dataset.summaryKind==='reports'?[['报告名称',r.name],['报告类型',r.type],['采集时间',r.date],['来源',r.source]]:button.dataset.summaryKind==='services'?[['记录类型',r.type],['服务／事项',r.name],['门店／机构',r.place],['计划时间',r.planned],['实际时间',r.actual],['负责人员',r.owner],['状态',r.status],['本次使用数量',r.used],['记录来源',r.source]]:[['记录类型',r.type],['记录时间',r.date],['沟通摘要',r.text],...(r.original?[['投诉原文',r.original]]:[]),['来源',r.source],['跟进状态',r.status],['跟进结果',r.result]])];
  event.preventDefault();modal('记录详情','<table class="pc-detail-table" data-ui-detail><tbody>'+pairs.map(([label,value])=>`<tr><th>${e(label)}</th><td>${display(value)}</td></tr>`).join('')+'</tbody></table><div class="form-actions"><button type="button" class="btn secondary" data-summary-close>关闭</button></div>');document.querySelector('[data-summary-close]')?.addEventListener('click',closeModal);enhancePcUi(document.querySelector('#modal-root'));
 });
}
