import {e,badge,modal,closeModal} from './ui.mjs?v=20261028c';
import {readClientTagGroups} from './pc-client-tag-management.mjs';

const examples={
 'mobile-diabetes-preview':[{groupId:'tag-group-learning',tags:['偏好视频','偏好图文','偏好短内容']},{groupId:'tag-group-service',tags:['需要打卡提醒','希望电话沟通','需要家属协助']},{groupId:'tag-group-participation',tags:['持续打卡','主动提问']}],
 p1:[{groupId:'tag-group-learning',tags:['偏好图文','偏好视频']},{groupId:'tag-group-service',tags:['需要打卡提醒']}],
 p2:[{groupId:'tag-group-learning',tags:['偏好视频']},{groupId:'tag-group-service',tags:['需要打卡提醒','希望电话沟通']}],
 p3:[{groupId:'tag-group-learning',tags:['偏好图文']},{groupId:'tag-group-service',tags:['需要家属协助','希望电话沟通']}],
 p4:[{groupId:'tag-group-learning',tags:['偏好视频','偏好图文']},{groupId:'tag-group-participation',tags:['持续打卡','主动提问']}],
 'pc-demo-bp':[{groupId:'tag-group-learning',tags:['偏好图文']},{groupId:'tag-group-service',tags:['希望电话沟通']}],
 'pc-demo-dyslipidemia':[{groupId:'tag-group-learning',tags:['偏好短内容']},{groupId:'tag-group-participation',tags:['主动提问']}],
 'pc-demo-hyperuricemia':[{groupId:'tag-group-learning',tags:['偏好视频']}],
 'pc-demo-hcy':[{groupId:'tag-group-service',tags:['需要打卡提醒']}],
 'pc-demo-pain':[{groupId:'tag-group-service',tags:['需要家属协助']}],
 'pc-demo-weight':[{groupId:'tag-group-participation',tags:['持续打卡']}],
 'pc-demo-sleep':[{groupId:'tag-group-participation',tags:['近期未学习']}],
 'pc-demo-constitution':[{groupId:'tag-group-learning',tags:['偏好图文']}]
};
const mounted=new WeakMap();
const roots=new Set();
let listening=false;
function groupsFor(patient){
 const library=readClientTagGroups(),assigned=Array.isArray(patient.customerTagGroups)?patient.customerTagGroups:examples[patient.id]||[];
 return assigned.map(r=>{const group=library.find(g=>g.id===r.groupId);return group?{name:group.name,tags:r.tags.filter(t=>group.tags.includes(t))}:null;}).filter(g=>g?.tags.length);
}
export function clientTagNames(patient){return groupsFor(patient).flatMap(group=>group.tags);}
function matchedGroups(patient,query=''){const q=query.trim().toLocaleLowerCase();return groupsFor(patient).map(g=>({...g,tags:g.tags.filter(t=>t.toLocaleLowerCase().includes(q))})).filter(g=>g.tags.length);}
function detailPreview(patient,query=''){const all=matchedGroups(patient,query).flatMap(g=>g.tags),shown=query.trim()?all:all.slice(0,3);return shown.length?shown.map(t=>badge(t)).join(''):'<span class="pca-blank">'+(query.trim()?'暂无匹配标签':'—')+'</span>';}
export function renderClientDetailTags(patient,actions=''){const count=groupsFor(patient).flatMap(g=>g.tags).length;return '<div class="pc-client-service-tags" data-client-detail-tags="'+e(patient.id)+'" aria-label="客户标签"><span class="pc-client-tags-label">客户标签</span><input type="search" aria-label="搜索客户标签" placeholder="搜索客户标签" data-client-detail-tag-search="'+e(patient.id)+'" style="width:180px"><div class="inline-actions" data-client-detail-tag-results style="flex-wrap:wrap">'+detailPreview(patient)+'</div>'+(count>3?'<button type="button" class="text-button" data-client-tags-more="'+e(patient.id)+'">更多</button>':'')+actions+'</div>';}
function popupGroups(patient,query=''){const groups=matchedGroups(patient,query);return groups.length?groups.map(g=>'<section class="card"><h3>'+e(g.name)+'</h3><div class="inline-actions" style="flex-wrap:wrap">'+g.tags.map(t=>badge(t)).join('')+'</div></section>').join(''):'<div class="empty">暂无匹配标签</div>';}
export function renderClientTagListCell(patient){
 const labels=groupsFor(patient).flatMap(g=>g.tags);if(!labels.length)return '—';
 return '<div data-client-tag-cell style="display:flex;align-items:center;gap:8px;max-width:240px;min-width:0;width:100%"><span data-client-tag-summary style="display:block;min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+e(labels.join('、'))+'</span><button type="button" class="text-button" data-client-tags-more="'+e(patient.id)+'" style="flex-shrink:0" hidden>更多</button></div>';
}
function measure(root){for(const cell of root.querySelectorAll('[data-client-tag-cell]')){const summary=cell.querySelector('[data-client-tag-summary]'),button=cell.querySelector('[data-client-tags-more]');button.hidden=true;button.hidden=summary.scrollWidth<=summary.clientWidth+1;}}
export function mountClientTagList(root,route,context){
 if(route.split('?')[0]!=='clients'&&!route.startsWith('client/'))return;const old=mounted.get(root);if(old){old.context=context;return;}const state={context};mounted.set(root,state);roots.add(root);
 root.addEventListener('input',event=>{const input=event.target.closest('[data-client-detail-tag-search]');if(!input)return;const p=state.context.patients.find(p=>p.id===input.dataset.clientDetailTagSearch),section=input.closest('[data-client-detail-tags]');if(!p||!section)return;section.querySelector('[data-client-detail-tag-results]').innerHTML=detailPreview(p,input.value);const more=section.querySelector('[data-client-tags-more]');if(more)more.hidden=!!input.value.trim();});
 root.addEventListener('click',event=>{const b=event.target.closest('[data-client-tags-more]');if(!b)return;event.preventDefault();const p=state.context.patients.find(p=>p.id===b.dataset.clientTagsMore);if(!p)return;modal('客户全部标签','<strong>'+e(p.name)+'</strong><input type="search" aria-label="搜索客户标签" placeholder="搜索客户标签" data-client-tags-popup-search style="width:100%;margin:12px 0"><div data-client-tags-popup-results>'+popupGroups(p)+'</div><div class="form-actions"><button type="button" class="btn secondary" data-client-tags-popup-close>关闭</button></div>');document.querySelector('[data-client-tags-popup-close]').addEventListener('click',closeModal);document.querySelector('[data-client-tags-popup-search]').addEventListener('input',event=>{document.querySelector('[data-client-tags-popup-results]').innerHTML=popupGroups(p,event.target.value);});});
 requestAnimationFrame(()=>measure(root));if(!listening){window.addEventListener('resize',()=>{for(const r of roots){if(r.isConnected)measure(r);else roots.delete(r);}});listening=true;}
}
