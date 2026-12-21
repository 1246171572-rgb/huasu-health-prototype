import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {getServicePrototypeSettings} from './pc-prototype-archive.mjs';
import catalogue from './archive-catalogue-data.mjs';

const KEY='pc-education-prototype-20261110';
const CONFIG='operations/education-config',REVIEW='operations/content/education-review';
let current={};
const roots=new WeakSet();
const values=v=>Array.isArray(v)?v:[];
const text=v=>values(v).join('、')||'—';
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return {};}}
function contentRows(){return current.readRows('content',current.context).filter(r=>['已发布','正式发布'].includes(r.status));}
function options(){const s=getServicePrototypeSettings();return {diseases:catalogue.directions.map(r=>r.name),tiers:s.tiers.map(r=>r.name),stages:s.stages.map(r=>r.name)};}
function defaults(){
 const c=contentRows()[0],p=current.context.patients[0]||{},o=options();
 return {rules:[{id:'education-rule-1',name:'日常饮食记录教育',diseases:[o.diseases[0]],tiers:o.tiers.slice(0,1),stages:o.stages.slice(0,1),contentIds:c?[c.id]:[],trigger:'定时安排',plannedAt:'2026-11-10T18:00',frequency:'每周一次',status:'启用'},{id:'education-rule-2',name:'按近期记录推荐教育',diseases:o.diseases.slice(0,2),tiers:o.tiers.slice(0,2),stages:o.stages.slice(0,2),contentIds:c?[c.id]:[],trigger:'按患者情况由智能体建议',plannedAt:'',frequency:'按患者情况触发',status:'启用'}],reviews:[
  {id:'education-review-1',customerId:p.id,contentId:c?.id,contentName:c?.name||'规律三餐记录',body:c?.body||'',reason:'近期饮食记录不完整，建议了解三餐记录方法。',plannedAt:'2026-11-10T18:00',owner:p.manager||'陈晓敏',reviewStatus:'待审核',sendStatus:'待发送'},
  {id:'education-review-2',customerId:p.id,contentId:c?.id,contentName:c?.name||'规律三餐记录',body:c?.body||'',reason:'结合本阶段生活记录安排，补充日常饮食教育。',plannedAt:'2026-12-01T18:00',owner:p.manager||'陈晓敏',reviewStatus:'已通过',sendStatus:'待发送',reviewer:p.manager||'陈晓敏',reviewedAt:'2026-11-10 09:00',opinion:'内容适合本阶段安排。'},
  {id:'education-review-3',customerId:p.id,contentId:c?.id,contentName:c?.name||'规律三餐记录',body:c?.body||'',reason:'根据近期沟通推荐饮食记录内容。',plannedAt:'2026-11-10T19:00',owner:p.manager||'陈晓敏',reviewStatus:'已驳回',sendStatus:'待发送',reviewer:p.manager||'陈晓敏',reviewedAt:'2026-11-10 09:10',opinion:'本周已学习同类内容，请调整。'},
  {id:'education-review-4',customerId:p.id,contentId:c?.id,contentName:c?.name||'规律三餐记录',body:c?.body||'',reason:'按既有教育安排生成待审核内容。',plannedAt:'2026-11-09T18:00',owner:p.manager||'陈晓敏',reviewStatus:'待审核',sendStatus:'待发送'}
 ]};
}
function rows(kind){const s=read();return Object.hasOwn(s,kind)?s[kind]:defaults()[kind];}
function save(kind,data){const s=read();s[kind]=data;localStorage.setItem(KEY,JSON.stringify(s));}
const button=(label,action,id='',primary=false)=>'<button type="button" class="'+(primary?'btn primary':'text-button')+'" data-education-action="'+action+'" data-id="'+e(id)+'">'+e(label)+'</button>';
const filters=(key,label,choices)=>({key,label,options:[['','全部'],...choices.map(v=>[v,v])]});
function page(title,body){return '<div data-education-prototype><div class="pc-title"><h1>'+e(title)+'</h1></div>'+body+'</div>';}
function configPage(){
 const o=options(),data=rows('rules').map(r=>({id:r.id,filters:{status:r.status,trigger:r.trigger},cells:[e(r.name),e(text(r.diseases)),e(text(r.tiers)),e(text(r.stages)),e(r.contentIds.map(id=>contentRows().find(c=>c.id===id)?.name||'—').join('、')),e(r.trigger),e((r.plannedAt?.replace('T',' ')||'—')+' / '+(r.frequency||'—')),e(r.status),'<div class="inline-actions">'+button('详情','rule-view',r.id)+button('编辑','rule-edit',r.id)+button('删除','rule-delete',r.id)+'</div>']}));
 return page('个性化教育配置',businessTable('个性化教育配置',['规则名称','适用病种','客户服务档位','管理阶段','候选内容','触发方式','推送时间与频次','状态','操作'],data,'education-rules','暂无教育配置',[filters('trigger','触发方式',['定时安排','按患者情况由智能体建议']),filters('status','状态',['启用','停用'])],{statusFilter:false,actions:button('新增配置','rule-edit','',true)}));
}
function reviewPage(){
 const people=current.context.patients,data=rows('reviews').filter(r=>people.some(p=>p.id===r.customerId)).map(r=>({id:r.id,patientId:r.customerId,filters:{review:r.reviewStatus,send:r.sendStatus},cells:[e(people.find(p=>p.id===r.customerId)?.name||'—'),e(r.contentName),e(r.reason),e(r.plannedAt.replace('T',' ')),e(r.owner),e(r.reviewStatus),e(r.sendStatus),'<div class="inline-actions">'+button('详情','review-view',r.id)+(r.reviewStatus==='待审核'?button('审核','review-open',r.id):'')+button('调整内容','review-edit',r.id)+'</div>']}));
 return page('教育推送审核',businessTable('教育推送审核',['客户姓名','推荐内容','推荐原因','计划推送时间','健康管家','审核状态','推送状态','操作'],data,'education-review','暂无待审核推送',[filters('review','审核状态',['待审核','已通过','已驳回']),filters('send','推送状态',['待发送','已发送','发送失败'])],{statusFilter:false}));
}
function checks(label,name,choices,selected=[]){return '<div class="field pc-form-field pc-form-wide"><span class="pc-form-label">'+e(label)+'</span><div class="pc-form-content" style="display:flex;flex-wrap:wrap;gap:8px 12px">'+choices.map(([value,title])=>'<label class="checkbox"><input type="checkbox" name="'+name+'" value="'+e(value)+'"'+(selected.includes(value)?' checked':'')+'>'+e(title)+'</label>').join('')+'</div></div>';}
function detail(fields){return '<table class="pc-detail-table" data-ui-detail><tbody>'+fields.map(([label,value])=>'<tr><th>'+e(label)+'</th><td style="white-space:pre-wrap">'+e(value||'—')+'</td></tr>').join('')+'</tbody></table>';}
function footer(submit='保存'){return '<div class="form-actions">'+button('关闭','close')+(submit?'<button type="submit" class="btn primary">'+e(submit)+'</button>':'')+'</div>';}
function ruleDialog(id,readonly=false){
 const r=rows('rules').find(r=>r.id===id)||{diseases:[],tiers:[],stages:[],contentIds:[],trigger:'定时安排',status:'启用'},o=options();
 if(readonly){modal('个性化教育配置',detail([['规则名称',r.name],['适用病种',text(r.diseases)],['客户服务档位',text(r.tiers)],['管理阶段',text(r.stages)],['候选内容',r.contentIds.map(id=>contentRows().find(c=>c.id===id)?.name||'—').join('、')],['触发方式',r.trigger],['推送时间',r.plannedAt?.replace('T',' ')],['推送频次',r.frequency],['状态',r.status]])+footer(''));return;}
 modal('个性化教育配置','<form data-education-form="rule" data-id="'+e(id)+'"><div class="grid2">'+field('规则名称','name',r.name||'','text',{required:true})+checks('适用病种','diseases',o.diseases.map(n=>[n,n]),r.diseases)+checks('客户服务档位','tiers',o.tiers.map(n=>[n,n]),r.tiers)+checks('管理阶段','stages',o.stages.map(n=>[n,n]),r.stages)+checks('候选内容','contentIds',contentRows().map(c=>[c.id,c.name]),r.contentIds)+select('触发方式','trigger',['定时安排','按患者情况由智能体建议'],r.trigger)+field('推送时间','plannedAt',r.plannedAt||'','datetime-local')+field('推送频次','frequency',r.frequency||'')+select('状态','status',['启用','停用'],r.status)+'</div>'+footer()+'</form>');
}
function reviewDialog(id,mode){
 const r=rows('reviews').find(r=>r.id===id);if(!r)return;const p=current.context.patients.find(p=>p.id===r.customerId);if(!p)return;
 const intro=detail([['客户姓名',p.name],['管理类别',p.focus||p.cycle?.template],['健康管家',r.owner],['推荐内容',r.contentName],['推荐原因',r.reason]]);
 if(mode==='view'){modal('教育推送详情',intro+detail([['完整内容',r.body],['计划推送时间',r.plannedAt.replace('T',' ')],['审核状态',r.reviewStatus],['推送状态',r.sendStatus],['审核人',r.reviewer],['审核时间',r.reviewedAt],['审核意见',r.opinion]])+footer(''));return;}
 if(mode==='edit'){modal('调整推送内容',intro+'<form data-education-form="adjust" data-id="'+e(id)+'"><div class="grid2">'+field('完整内容','body',r.body,'textarea',{required:true})+field('计划推送时间','plannedAt',r.plannedAt,'datetime-local',{required:true})+'</div>'+footer()+'</form>');return;}
 modal('教育推送审核',intro+detail([['完整内容',r.body]])+'<form data-education-form="review" data-id="'+e(id)+'"><div class="grid2">'+field('计划推送时间','plannedAt',r.plannedAt,'datetime-local',{required:true})+field('审核意见','opinion',r.opinion||'','textarea')+'</div><div class="form-actions">'+button('取消','close')+'<button class="btn secondary" type="submit" name="decision" value="reject">驳回</button><button class="btn primary" type="submit" name="decision" value="approve">通过审核</button></div></form>');
}
function action(event){const b=event.target.closest('[data-education-action]');if(!b)return;event.preventDefault();const a=b.dataset.educationAction,id=b.dataset.id;if(a==='close'){closeModal();return;}if(a==='rule-edit'||a==='rule-view'){ruleDialog(id,a==='rule-view');return;}if(a==='rule-delete'){modal('删除配置','<p>确认删除这条配置？</p><div class="form-actions">'+button('取消','close')+button('删除','rule-delete-confirm',id,true)+'</div>');return;}if(a==='rule-delete-confirm'){save('rules',rows('rules').filter(r=>r.id!==id));closeModal();current.redraw();return;}if(a.startsWith('review-'))reviewDialog(id,{'review-view':'view','review-edit':'edit','review-open':'review'}[a]);}
function submit(event){
 const form=event.target.closest('[data-education-form]');if(!form)return;event.preventDefault();const f=new FormData(form),id=form.dataset.id,kind=form.dataset.educationForm;
 if(kind==='rule'){const data=rows('rules'),row={id:id||'education-rule-'+Date.now(),...Object.fromEntries(f.entries()),diseases:f.getAll('diseases'),tiers:f.getAll('tiers'),stages:f.getAll('stages'),contentIds:f.getAll('contentIds')};if(row.trigger==='定时安排'&&!row.plannedAt){form.querySelector('[name=plannedAt]').required=true;form.reportValidity();return;}const index=data.findIndex(r=>r.id===id);if(index<0)data.push(row);else data[index]=row;save('rules',data);}
 else {const data=rows('reviews'),row=data.find(r=>r.id===id);if(!row)return;const plannedAt=f.get('plannedAt');if(kind==='adjust'){row.body=f.get('body');row.plannedAt=plannedAt;row.reviewStatus='待审核';row.sendStatus='待发送';row.reviewer='';row.reviewedAt='';row.opinion='';}
  else {const approve=event.submitter?.value==='approve';if(approve&&new Date(plannedAt)<=new Date()){toast('请重新确定发送时间');form.querySelector('[name=plannedAt]').focus();return;}row.plannedAt=plannedAt;row.reviewStatus=approve?'已通过':'已驳回';row.opinion=f.get('opinion');row.reviewer=current.context.role==='admin'?'林管理员':row.owner;row.reviewedAt=new Date().toLocaleString('sv-SE');row.sendStatus='待发送';}save('reviews',data);}
 closeModal();current.redraw();toast('已保存');
}
export function renderEducationPrototype(route,context,readRows){if(![CONFIG,REVIEW].includes(route.split('?')[0]))return null;current={...current,route,context,readRows};return route.split('?')[0]===CONFIG?configPage():reviewPage();}
export function mountEducationPrototype(root,route,context,readRows,redraw){current={route,context,readRows,redraw};if(!root?.querySelector('[data-education-prototype]'))return;for(const host of [root,document.querySelector('#modal-root')]){if(!host||roots.has(host))continue;roots.add(host);host.addEventListener('click',action);host.addEventListener('submit',submit);}}
