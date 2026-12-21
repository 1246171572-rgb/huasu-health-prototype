import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';

const KEY='pc-customer-tag-groups-20261110',LEGACY='pc-customer-tag-definitions-20261110',ROUTE='clients/tags';
const mounted=new WeakSet();
let host=null,context={};
const parseTags=value=>[...new Set(String(value||'').split(/[、，,\n\r]+/).map(s=>s.trim()).filter(Boolean))];
const joined=tags=>(tags||[]).join('、');
const button=(label,action,id='',extra='',primary=false)=>'<button type="button" class="'+(primary?'btn primary':'text-button')+'" data-client-tag-action="'+action+'" data-id="'+e(id)+'" '+extra+'>'+e(label)+'</button>';
const footer=(save=false)=>'<div class="form-actions">'+button('关闭','close')+(save?'<button class="btn primary" type="submit">保存分组</button>':'')+'</div>';
function defaults(){
 const groups=[{id:'tag-group-learning',name:'学习偏好',tags:['偏好视频','偏好图文','偏好短内容'],candidate:'偏好音频'},{id:'tag-group-service',name:'服务需求',tags:['需要打卡提醒','希望电话沟通','需要家属协助'],candidate:'需要操作指导'},{id:'tag-group-participation',name:'日常参与',tags:['持续打卡','近期未学习','主动提问'],candidate:'主动分享'}].map(g=>({...g,status:'启用',version:1,records:[{id:g.id+'-push-2',pushedAt:'2026-11-10 09:00',status:'待审核',beforeTags:[...g.tags],afterTags:[...g.tags,g.candidate],reason:'根据本周客户行为记录及服务沟通摘要，建议补充该组标签。'},{id:g.id+'-push-1',pushedAt:'2026-11-03 09:00',status:'已审核',result:'通过',beforeTags:g.tags.slice(0,-1),afterTags:[...g.tags],reason:'补充客户日常服务中使用的标签。',reviewer:'陈晓敏',reviewedAt:'2026-11-03 10:00',opinion:'确认纳入本组。'}]}));
 try{const legacy=JSON.parse(localStorage.getItem(LEGACY)||'[]');if(legacy.length)groups.push({id:'tag-group-original',name:'未分组',tags:[...new Set(legacy.map(r=>r.name).filter(Boolean))],status:'启用',version:1,records:[]});}catch{}
 return groups;
}
function rows(){try{const s=localStorage.getItem(KEY);return s?JSON.parse(s):defaults();}catch{return defaults();}}
function save(data){localStorage.setItem(KEY,JSON.stringify(data));}
export const readClientTagGroups=()=>rows();
function detail(pairs){return '<table class="pc-detail-table" data-ui-detail><tbody>'+pairs.map(([label,value])=>'<tr><th>'+e(label)+'</th><td style="white-space:pre-wrap">'+e(value||'—')+'</td></tr>').join('')+'</tbody></table>';}
function changeText(r){const added=r.afterTags.filter(t=>!r.beforeTags.includes(t)),removed=r.beforeTags.filter(t=>!r.afterTags.includes(t));return [added.length?'新增：'+joined(added):'',removed.length?'移除：'+joined(removed):''].filter(Boolean).join('；')||joined(r.afterTags);}
export function renderClientTagManagement(route,ctx={}){
 if(route.split('?')[0]!==ROUTE)return null;context=ctx;
 const data=rows().map(r=>({id:r.id,filters:{status:r.status},cells:[e(r.name),e(String(r.tags.length)),(r.records||[]).some(p=>p.status==='待审核')?'<span data-client-tag-update="pending">有更新</span>':'<span data-client-tag-update="done" style="color:var(--ui-muted,#909399)">已更新</span>',e(r.status),'<div class="inline-actions">'+button('详情','view',r.id)+button('编辑','edit',r.id)+button('删除','delete',r.id)+'</div>']}));
 return '<div data-client-tag-management><div class="pc-title"><h1>客户标签管理</h1></div>'+businessTable('标签分组',['分组名称','标签数量','更新提醒','状态','操作'],data,'customer-tag-definitions','暂无标签分组',[{key:'status',label:'状态',options:[['','全部'],['启用','启用'],['停用','停用']]}],{statusFilter:false,actions:button('新增分组','edit','','',true)})+'</div>';
}
function redraw(){const content=host?.querySelector('.pc-content');if(content){content.innerHTML=renderClientTagManagement(ROUTE,context);window.dispatchEvent(new CustomEvent('pc-prototype-updated'));}}
function groupDialog(id,readonly=false){
 const r=rows().find(r=>r.id===id)||{id:'',name:'',tags:[],status:'启用',version:1,records:[]};
 const records=r.records.map(p=>'<tr data-tag-push="'+e(p.id)+'"><td>'+e(p.message||r.name+'标签变更建议')+'</td><td>'+e(p.pushedAt)+'</td><td>'+(p.status==='待审核'?button('待审核','push-review',id,'data-push="'+e(p.id)+'"').replace('class="text-button"','class="btn secondary"'):e(p.status))+'</td><td data-ui-operation>'+button('详情','push-view',id,'data-push="'+e(p.id)+'"')+'</td></tr>').join('');
 const log='<section><h3>智能体推送变更记录</h3><div class="table-wrap"><table class="pc-standard-list" data-ui-detail><thead><tr><th>推送信息</th><th>推送时间</th><th>审核状态</th><th data-ui-operation>操作</th></tr></thead><tbody>'+(records||'<tr><td colspan="4" class="empty">暂无推送变更记录</td></tr>')+'</tbody></table></div></section>';
 modal(id?(readonly?'标签分组详情':'编辑标签分组'):'新增标签分组','<form data-client-tag-form data-id="'+e(id)+'" data-readonly="'+readonly+'"><div class="grid2">'+field('分组名称','name',r.name,'text',{required:true,readonly})+(readonly?'<label class="field"><span>状态</span><div class="pca-value">'+e(r.status)+'</div></label>':select('状态','status',['启用','停用'],r.status))+'</div>'+field('组内标签','tags',joined(r.tags),'textarea',{readonly}).replace('rows="3"','rows="6"')+'</form>'+log+footer(!readonly));
 const f=document.querySelector('[data-client-tag-form]');document.querySelector('.modal .form-actions button[type=submit]')?.setAttribute('form',f.id='client-tag-group-form');
}
function pushDialog(id,push,review=false){
 const g=rows().find(r=>r.id===id),r=g?.records.find(r=>r.id===push);if(!r)return;
 const content=detail([['分组名称',g.name],['当前组内标签',joined(g.tags)],['建议采用标签',joined(r.afterTags.filter(t=>!r.beforeTags.includes(t)))||'—'],['建议删除标签',joined(r.beforeTags.filter(t=>!r.afterTags.includes(t)))||'—'],['变更后标签',joined(r.afterTags)],['变更依据',r.reason],['推送时间',r.pushedAt],['审核状态',r.status],...(r.status==='已审核'?[['审核结果',r.result],['审核人',r.reviewer],['审核时间',r.reviewedAt],['审核意见',r.opinion]]:[])]);
 if(review&&r.status==='待审核')modal('标签推送详情与审核',content+'<form data-client-tag-review data-id="'+e(id)+'" data-push="'+e(push)+'">'+field('审核意见','opinion','','textarea')+'<div class="form-actions">'+button('取消','back',id)+'<button type="submit" name="decision" value="reject" class="btn secondary">驳回</button><button type="submit" name="decision" value="approve" class="btn primary">通过审核</button></div></form>');
 else modal('标签推送变更详情',content+'<div class="form-actions">'+button('返回分组','back',id)+'</div>');
}
function action(event){
 const b=event.target.closest('[data-client-tag-action]');if(!b)return;event.preventDefault();const {clientTagAction:a,id,push}=b.dataset;
 if(a==='close'){closeModal();return;}
 if(a==='view'||a==='edit'||a==='back'){groupDialog(id,a==='view');return;}
 if(a==='push-view'||a==='push-review'){pushDialog(id,push,true);return;}
 if(a==='delete'){modal('删除标签分组','<p>确认删除这个分组？</p><div class="form-actions">'+button('取消','close')+button('删除','delete-confirm',id,'',true)+'</div>');return;}
 if(a==='delete-confirm'){save(rows().filter(r=>r.id!==id));closeModal();redraw();}
}
function submit(event){
 const form=event.target.closest('[data-client-tag-form],[data-client-tag-review]');if(!form)return;event.preventDefault();const f=new FormData(form),data=rows(),id=form.dataset.id;
 if(form.hasAttribute('data-client-tag-review')){const g=data.find(r=>r.id===id),r=g?.records.find(r=>r.id===form.dataset.push);if(!r||r.status!=='待审核')return;const approve=event.submitter?.value==='approve';r.status='已审核';r.result=approve?'通过':'驳回';r.opinion=f.get('opinion');r.reviewer=context.role==='admin'?'林管理员':'陈晓敏';r.reviewedAt=new Date().toLocaleString('sv-SE');if(approve){const removed=r.beforeTags.filter(t=>!r.afterTags.includes(t)),added=r.afterTags.filter(t=>!r.beforeTags.includes(t));r.appliedBeforeTags=[...g.tags];g.tags=[...g.tags.filter(t=>!removed.includes(t)),...added.filter(t=>!g.tags.includes(t))];g.version=(g.version||1)+1;r.appliedAfterTags=[...g.tags];r.publishedVersion=g.version;}save(data);redraw();groupDialog(id);return;}
 if(form.dataset.readonly==='true')return;const i=data.findIndex(r=>r.id===id),old=i<0?{}:data[i],name=String(f.get('name')||'').trim();if(!name)return;const row={...old,id:id||'tag-group-'+Date.now(),name,tags:parseTags(f.get('tags')),status:f.get('status'),version:(old.version||0)+1,records:old.records||[]};if(i<0)data.push(row);else data[i]=row;save(data);closeModal();redraw();toast('已保存');
}
export function mountClientTagManagement(root,route,ctx={}){if(route.split('?')[0]!==ROUTE)return;host=root;context=ctx;for(const node of [root,document.querySelector('#modal-root')]){if(!node||mounted.has(node))continue;mounted.add(node);node.addEventListener('click',action);node.addEventListener('submit',submit);}}
