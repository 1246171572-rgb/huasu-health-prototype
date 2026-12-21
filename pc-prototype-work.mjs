import {currentClientAction} from './pc-current-requirements-ui.mjs';
import {automaticPlanRemindersAllowed,isAutomaticPlanReminder} from './pc-client-cycle-state.mjs';
import {markBusinessFields} from './pc-business-field-contract.mjs';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {e,field,select,modal,closeModal,toast,actorFor} from './ui.mjs?v=20261028c';
import {load,save} from './store.mjs';
import {businessTable,existingPatientCycles} from './pc-business-list-pages.mjs';
import {PC_PLAN_ENROLLMENT_FILTER,pcPlanEnrollmentState,pcPlanEnrollmentValues} from './pc-client-enrollment.mjs';
import {renderWorkMessages} from './pc-work-messages.mjs';
import {mountWorkPlanReview,workPlanQueue} from './pc-work-plan-review.mjs';
const KEY='huasuo-pc-work-prototype-v1';
let active,bound=false;
const fields={contact:['请求编号','客户ID','提出者','请求事项|textarea','请求时间|datetime-local','来源入口','原请求状态','接收对象','负责健管师','是否答应','实际答应者','答应时间|datetime-local','实际联系结果|textarea','实际接通时间|datetime-local','已有联系渠道','后续约定|textarea'],report:['报告编号','客户ID','报告名称','报告日期|date','来源','原件引用','第三方报告版本','管理周期ID','个人方案ID','方案确认版本','基线汇总引用','原核对状态','核对结果','不采用／补充原因|textarea','核对人','核对时间|datetime-local','备注|textarea'],extraction:['报告编号','第三方报告版本','适用表单ID','统一字段ID','原字段名称','候选值','原单位','原记录时间|datetime-local','核对采用状态','已核对值','已有结果版本','核对人','核对时间|datetime-local'],work:['事项编号','事项类型','客户ID','管理周期ID','个人方案ID','方案确认版本','计划事项／节点ID','待处理内容|textarea','计划或记录日期|date','实际负责人','已有状态','原始来源','来源记录编号','后续安排|textarea']};
const contactLabels={'请求事项':'本次需求','请求时间':'记录时间','原请求状态':'处理状态','负责健管师':'健康管理师'};
const names={contact:'真人联系请求',report:'报告资料',extraction:'提取项核对',work:'待办事项'};
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return {};}}
const array=v=>Array.isArray(v)?v:[];
const b=(label,kind,id='',mode='view')=>`<button type="button" class="text-button" data-work-proto="${mode}" data-kind="${kind}" data-id="${e(id)}">${e(label)}</button>`;
const pathOf=r=>r.split('?')[0];
const query=r=>new URLSearchParams(r.split('?')[1]||'');
const needs=r=>['待核对','待审核','待处理','需补充','需注意'].includes(r.status)||r.needsAttention===true;
function contactRow(p,m,i){return {id:'request:'+(p?.id||'guest')+':'+(m.id||i),kind:'contact',type:'联系请求',pid:p?.id||'',name:m.text||'',date:m.date||'',status:m.status||'',data:{'请求编号':m.id||'','客户ID':p?.id||'','提出者':p?.name||'游客（当前会话）','请求事项':m.text,'请求时间':m.date,'来源入口':m.source||'','原请求状态':m.status||'待处理','是否答应':m.accepted===true?'已答应':m.accepted===false?'未答应':'待核','实际答应者':m.acceptedBy||'','答应时间':m.acceptedAt||'','负责健管师':p?.manager||m.owner||'','已有联系渠道':m.channel||'','实际联系结果':m.contactResult||'','实际接通时间':m.contactedAt||'','后续约定':m.nextAgreement||''}};}
function records(context){
 const list=[],patients=array(context.patients),by=new Map(patients.map(p=>[p.id,p]));
 for(const p of patients){
  for(const [i,m] of array(p.serviceMessages).entries())list.push(contactRow(p,m,i));
  for(const r of array(p.reports).filter(needs))list.push({id:'report:'+p.id+':'+r.id,kind:'report',type:'报告资料',pid:p.id,name:r.name,date:r.date||'',status:r.status||'',source:r.source||'',originalId:r.id,data:{'报告编号':r.id,'客户ID':p.id,'报告名称':r.name,'报告日期':r.date,'来源':r.source,'原件引用':r.fileName||'','第三方报告版本':r.version||'','管理周期ID':r.cycleId||'','原核对状态':r.status||''}});
 }
 for(const q of array(context.db?.queue).filter(q=>by.has(q.patientId))){
  if(['已完成','已取消','已反馈'].includes(q.status)||isAutomaticPlanReminder(q)&&!automaticPlanRemindersAllowed(by.get(q.patientId),q))continue;
  list.push({id:'work:'+q.patientId+':'+q.id,kind:'work',type:q.kind||'待办事项',pid:q.patientId,name:q.title||'',date:q.due||'',status:q.status||'',owner:q.owner||'',source:q.source||q.kind||'',data:{'事项编号':q.id,'事项类型':q.kind,'客户ID':q.patientId,'管理周期ID':q.cycleId||'','个人方案ID':q.planId||'','方案确认版本':q.planVersion||'','计划事项／节点ID':q.planItemId||q.nodeId||'','待处理内容':q.title,'计划或记录日期':q.due||'','实际负责人':q.owner||'','已有状态':q.status||'','原始来源':q.source||q.kind||'','来源记录编号':q.sourceId||''}});
 }
 if(['manager','admin'].includes(context.role))for(const [i,m] of array(context.db?.contactRequests).entries())list.push(contactRow(null,m,i));
 const saved=read();
 for(const kind of Object.keys(fields))for(const item of array(saved[kind])){
  const index=list.findIndex(r=>r.id===item.id),data={...(index>=0?list[index].data:{}),...item},r={...(index>=0?list[index]:{}),id:item.id,kind,type:index>=0?list[index].type:kind==='work'?'待办草稿':names[kind],pid:data['客户ID']||'',name:data['请求事项']||data['报告名称']||data['原字段名称']||data['待处理内容']||'',date:data['请求时间']||data['报告日期']||data['原记录时间']||data['计划或记录日期']||'',status:data['原请求状态']||data['原核对状态']||data['核对采用状态']||data['已有状态']||'草稿',data};if(index>=0)list[index]=r;else list.push(r);
 }
 return list.filter(row=>!row.pid||by.has(row.pid));
}
function rowsFor(route,context){const path=pathOf(route),all=records(context);if(path==='work/contacts'||path.endsWith('contact-handle'))return all.filter(r=>r.kind==='contact');return all.filter(r=>['report','extraction'].includes(r.kind)||r.kind==='work'&&r.type==='资料核对');}
function workDestination(row){const data=row.data,pid=encodeURIComponent(row.pid||'');if(row.kind==='contact')return 'work/contacts';if(row.kind==='report')return 'client/'+pid+'/framework/reports?record='+encodeURIComponent(row.originalId||data['报告编号']||'');if(row.kind==='work'&&['随访','病种随访','复评'].includes(row.type)&&data['事项编号'])return 'followups/task/'+encodeURIComponent(data['事项编号']);if(row.kind==='work'&&row.type==='资料核对')return 'client/'+pid+'/framework/reports'+(data['来源记录编号']?'?record='+encodeURIComponent(data['来源记录编号']):'');return row.pid?'client/'+pid+'/overview':'';}
function detailLinks(row){const data=row.data,pid=row.pid,links=[];if(pid)links.push(['客户档案','client/'+encodeURIComponent(pid)+'/overview']);if(row.kind==='work'){if(['随访','病种随访','复评'].includes(row.type)&&data['事项编号'])links.push(['办理随访','followups/task/'+encodeURIComponent(data['事项编号'])]);else if(data['个人方案ID']&&data['管理周期ID'])links.push(['查看所属方案','care/record/'+encodeURIComponent(pid)+'/'+encodeURIComponent(data['管理周期ID'])]);else if(row.type==='资料核对')links.push(['查看报告附件',workDestination(row)]);}return links.map(([name,href])=>`<a class="btn secondary" href="#${e(href)}" data-work-proto="close">${name}</a>`).join('');}
export function renderWorkPrototype(route,context){const messages=renderWorkMessages(route,context);if(messages!==null)return messages;const path=pathOf(route);if(!['work/contacts','reports','page-requirements/contact-handle','page-requirements/report-handle'].includes(path))return null;const contact=path==='work/contacts'||path.endsWith('contact-handle'),intake=path==='reports'&&query(route).get('nav')==='intake',title=contact?'真人联系请求':'报告资料处理',rows=rowsFor(route,context),types=[...new Set(rows.map(r=>r.type))],states=[...new Set(rows.map(r=>r.status).filter(Boolean))],filters=[{key:'type',label:'事项分类',options:[['','全部'],...types.map(t=>[t,t])]},{key:'state',label:contact?'处理状态':'状态',options:[['','全部'],...states.map(t=>[t,t])]}];
 if(intake)filters.unshift({...PC_PLAN_ENROLLMENT_FILTER,selected:query(route).get('enrollmentStatus')??PC_PLAN_ENROLLMENT_FILTER.selected});
 const scopedRows=intake?rows.map(r=>{const p=context.patients.find(p=>p.id===r.pid),cycleId=r.data['管理周期ID'],cycle=p&&cycleId?existingPatientCycles(p).find(entry=>entry.cycle.id===cycleId)?.cycle:null;return {...r,enrollmentCycle:cycle,enrollmentState:cycle?pcPlanEnrollmentState(p,cycle):''};}).sort((a,b)=>String(b.enrollmentCycle?.start||'').localeCompare(String(a.enrollmentCycle?.start||''))||String(b.date).localeCompare(String(a.date))):rows;
 const columns=contact?['客户姓名','本次需求','记录时间','处理状态','健康管理师','是否答应','答应者']:['事项分类','客户／编号',...(intake?['出入组状态']:[]),'待处理内容','计划／记录日期','来源','负责人','状态','操作'];
 const output=businessTable(title,columns,scopedRows.map(r=>{const p=context.patients.find(p=>p.id===r.pid),person=e(p?.name||r.data['提出者']||'—'),actions=b('详情',r.kind,r.id)+(r.kind==='work'&&workDestination(r)?'<a class="text-button" href="#'+e(workDestination(r))+'">处理事项</a>':b('办理',r.kind,r.id,'edit'))+(r.originalId?`<button type="button" class="text-button" data-act="pc-client-original" data-pid="${e(r.pid)}" data-id="${e(r.originalId)}">原件</button>`:'');return {id:r.id,patientId:r.pid,filters:{type:r.type,state:r.status,...(intake?{enrollmentStatus:pcPlanEnrollmentValues(r.enrollmentState)}:{})},cells:contact?[person,b(r.data['请求事项']||'查看请求',r.kind,r.id),e(r.data['请求时间']||'—'),e(r.data['原请求状态']||'—'),e(r.data['负责健管师']||'—'),e(r.data['是否答应']||'待核'),e(r.data['实际答应者']||'—')]:[e(r.type),person,...(intake?[e(r.enrollmentState||'—')]:[]),e(r.name),e(r.date||'—'),e(r.source||r.data['来源']||'—'),e(r.owner||r.data['负责健管师']||r.data['核对人']||'—'),e(r.status||'—'),actions]};}),'pc-work-unified-'+(contact?'contact':intake?'intake-report':'report'),'暂无记录',filters);
 const from=query(route).get('from');return `<div class="pc-title"><h1>${title}</h1>${from?`<a class="btn secondary" href="#${e(from)}">返回</a>`:''}${contact?'<a class="btn secondary" data-business-summary-entry href="#work/contacts?view=history">沟通与投诉记录</a>':b('录入报告','report','','new')+b('核对提取项','extraction','','new')}</div>`+output;
}
function draw(){const host=document.querySelector('.pc-content');if(host)host.innerHTML=renderWorkPrototype(active.route,active.context);window.dispatchEvent(new CustomEvent('pc-prototype-updated'));}
function saveContactResult(row,data){
 const db=load(),patient=db.patients.find(p=>p.id===row.pid);
 const request=(patient?.serviceMessages||db.contactRequests||[]).find(r=>r.id===row.data['请求编号']);
 if(!request)throw Error('未找到联系请求');
 const accepted=data['是否答应']==='已答应',result=String(data['实际联系结果']||'').trim();
 Object.assign(request,{accepted,acceptedBy:accepted?data['实际答应者']||actorFor(active.context.role):'',
  acceptedAt:accepted?data['答应时间']||new Date().toISOString():'',owner:data['负责健管师']||request.owner,
  contactResult:result,contactedAt:data['实际接通时间']||'',channel:data['已有联系渠道']||'',nextAgreement:data['后续约定']||'',
  status:data['实际接通时间']?'已联系':result?'已反馈':accepted?'待联系':'待处理'});
 save(db);
 const saved=read();saved.contact=array(saved.contact).filter(r=>r.id!==row.id);localStorage.setItem(KEY,JSON.stringify(saved));
 const allowed=new Set(active.context.patients.map(p=>p.id));
 active.context={...active.context,db,patients:db.patients.filter(p=>allowed.has(p.id))};
}
function open(kind,id,readonly){const row=records(active.context).find(r=>r.id===id)||{data:{},pid:'',kind},data=row.data;modal((readonly?'查看':'办理')+names[kind],markBusinessFields(`<div class="inline-actions mb">${detailLinks(row)}</div><form data-work-proto-form><div class="grid2">${fields[kind].map(f=>{const [name,type='text']=f.split('|');if(/编号$|ID$|版本|引用/.test(name)&&name!=='客户ID')return '<input type="hidden" name="'+e(name)+'" value="'+e(data[name]||'')+'">';if(name==='客户ID')return select('客户',name,[['','请选择客户'],...active.context.patients.map(p=>[p.id,p.name+' · '+pcDisplayNumber(p.id)])],data[name]||'').replace('<select','<select '+(readonly?'disabled':''));return field(kind==='contact'?(contactLabels[name]||name):name,name,data[name]||'',type,{readonly});}).join('')}</div><div class="form-actions">${readonly?(kind==='contact'?b('办理',kind,id,'edit'):''):'<button type="submit" class="btn primary">'+(kind==='contact'?'保存办理结果':'保存草稿')+'</button>'}<button type="button" class="btn secondary" data-work-proto="close">${readonly?'关闭':'取消'}</button></div></form>`, 'work.'+kind, fields[kind].map(raw=>{const [label,type]=raw.split('|');return [label,kind==='contact'?(contactLabels[label]||label):label,type||'text'];}),{actualStore:'localStorage:'+KEY+' override / context.patients / context.db.queue',sourceKind:'work-projection',valuePath:'records(context).data'}));const form=document.querySelector('[data-work-proto-form]');form.onsubmit=event=>{event.preventDefault();if(kind==='contact'){try{saveContactResult(row,Object.fromEntries(new FormData(form)));closeModal();draw();toast('办理结果已保存');}catch(error){toast(error.message);}return;}const all=read(),list=array(all[kind]),next={...data,...Object.fromEntries(new FormData(form)),id:id||'prototype-'+Date.now()},i=list.findIndex(r=>r.id===id);if(i<0)list.push(next);else list[i]=next;all[kind]=list;localStorage.setItem(KEY,JSON.stringify(all));closeModal();draw();toast('草稿已保存');};}
export function mountWorkPrototype(root,route,context){const path=pathOf(route);if((path==='work'||path==='work/messages')&&workPlanQueue(route)==='doctor'){mountWorkPlanReview(root,context);return true;}if(!['work/contacts','reports','page-requirements/contact-handle','page-requirements/report-handle'].includes(path))return false;active={root,route,context};if(!bound){document.addEventListener('click',event=>{const target=event.target.closest('[data-work-proto]');if(!target||!active)return;const {workProto:action,kind,id}=target.dataset;if(action==='close'){closeModal();return;}event.preventDefault();open(kind,id,action==='view');},true);bound=true;}return true;}

export const PC_WORK_BUSINESS_FIELDS=fields;
