// Business display dictionaries. Stable codes do not change when labels or colors change.
export const STATUS_DICTIONARY_KEY='huasuo-pc-status-dictionary-20261109';
export const STATUS_COLORS=Object.freeze({
 normal:{label:'普通字色',text:'#303133',background:'#fff',border:'#e4e7ed'},
 blue:{label:'蓝色',text:'#409eff',background:'#ecf5ff',border:'#c6e2ff'},
 red:{label:'红色',text:'#f56c6c',background:'#fef0f0',border:'#fbc4c4'},
 orange:{label:'橙色',text:'#e6a23c',background:'#fdf6ec',border:'#f5dab1'},
 purple:{label:'紫色',text:'#7c3aed',background:'#f5f3ff',border:'#ddd6fe'},
 green:{label:'绿色',text:'#277862',background:'#edf6f1',border:'#d6eade'},
 gray:{label:'灰色',text:'#909399',background:'#f5f7fa',border:'#e4e7ed'}
});
export const STATUS_GROUPS={cycle:'周期状态',enrollment:'入组情况',plan:'方案状态'};
const defaults={
 cycle:[['pending_generation','待生成','blue'],['pending_review','待审核','purple'],['managing','管理中','green'],['ended','已结束','orange'],['terminated','已终止','red']],
 enrollment:[['pending','待入组','normal'],['first','首次入组','normal'],['exited','已出组','normal'],['repeat','{count}次入组','normal']],
 plan:[['pending_generation','待生成','blue'],['pending_review','待审核','purple'],['approved','已审核','green'],['terminated','已终止','red']]
};
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=storage=>{try{const value=JSON.parse(storage?.getItem(STATUS_DICTIONARY_KEY)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}};
export function statusDictionary(group,storage=globalThis.localStorage){
 const saved=read(storage)[group]||{};
 return (defaults[group]||[]).map(([code,label,color],index)=>{
  const row=saved[code]||{};
  return {code,label:typeof row.label==='string'&&row.label.trim()?row.label:label,originalLabel:label,color:STATUS_COLORS[row.color]?row.color:color,enabled:row.enabled!==false,sort:Number.isFinite(row.sort)?row.sort:index+1};
 }).sort((a,b)=>a.sort-b.sort);
}
export function statusEntry(group,value,storage=globalThis.localStorage){return statusDictionary(group,storage).find(row=>row.code===value||row.label===value||row.originalLabel===value);}
export function saveStatusEntry(group,code,values,storage=globalThis.localStorage){
 if(!defaults[group]?.some(row=>row[0]===code))throw Error('未找到状态字典项');
 const label=String(values.label||'').trim(),sort=Number(values.sort);
 if(!label||!STATUS_COLORS[values.color]||!Number.isInteger(sort)||sort<1)throw Error('请填写状态名称、颜色和有效排序');
 if(group==='enrollment'&&code==='repeat'&&!label.includes('{count}'))throw Error('重复入组名称须保留 {count}');
 if(statusDictionary(group,storage).some(row=>row.code!==code&&row.label===label))throw Error('状态名称不能重复');
 const saved=read(storage);saved[group]??={};saved[group][code]={label,color:values.color,sort,enabled:values.enabled!==false};
 storage?.setItem(STATUS_DICTIONARY_KEY,JSON.stringify(saved));
}
export function statusLabel(group,value,params={},storage=globalThis.localStorage){return (statusEntry(group,value,storage)?.label||String(value||'')).replace('{count}',String(params.count??''));}
export function statusMarkup(group,value,{count,badge=false}={},storage=globalThis.localStorage){
 const row=statusEntry(group,value,storage);if(!row)return esc(value);
 return '<span'+(badge?' class="badge"':'')+' data-business-state-group="'+esc(group)+'" data-business-state-code="'+esc(row.code)+'"'+(count===undefined?'':' data-business-state-count="'+esc(count)+'"')+'>'+esc(statusLabel(group,row.code,{count},storage))+'</span>';
}
export function applyBusinessStatus(node,storage=globalThis.localStorage){
 let group=node.dataset.businessStateGroup,row=group&&statusEntry(group,node.dataset.businessStateCode,storage),prefix='';
 if(!row){
  const text=node.dataset.businessStateOriginal||node.textContent.trim();prefix=text.startsWith('方案：')?'方案：':'';
  const value=prefix?text.slice(prefix.length):text;
  for(const kind of prefix?['plan']:['cycle','enrollment','plan']){const found=statusEntry(kind,value,storage);if(found){group=kind;row=found;break;}}
  if(!row)return false;node.dataset.businessStateOriginal=text;
 }
 prefix=node.dataset.businessStateOriginal?.startsWith('方案：')?'方案：':'';
 const color=STATUS_COLORS[row.color];node.dataset.businessStateGroup=group;node.dataset.businessStateCode=row.code;
 node.style.setProperty('--business-state-text',color.text);node.style.setProperty('--business-state-bg',color.background);node.style.setProperty('--business-state-border',color.border);
 node.textContent=prefix+statusLabel(group,row.code,{count:node.dataset.businessStateCount},storage);return true;
}
