import {STATUS_DICTIONARY_KEY,STATUS_GROUPS,STATUS_COLORS,statusDictionary,statusEntry,statusMarkup,saveStatusEntry} from './pc-status-dictionary.mjs';
import {e,field,select,check,modal,closeModal,toast,formValues} from './ui.mjs?v=20261028c';

export function renderStatusDictionary(route,role='admin'){
 const selected=new URLSearchParams(String(route).split('?')[1]||'').get('group'),group=Object.hasOwn(STATUS_GROUPS,selected)?selected:'cycle';
 const rows=statusDictionary(group);
 return '<div class="archive-config"><div class="pc-title"><h1>业务状态字典</h1><a class="btn secondary" href="#system/dictionary">返回字段字典</a></div><nav class="tabs">'+Object.entries(STATUS_GROUPS).map(([id,label])=>'<a href="#system/dictionary/statuses?group='+id+'" class="'+(group===id?'active':'')+'">'+label+'</a>').join('')+'</nav><section class="card pc-list-panel"><div class="pc-list-toolbar"><h2>'+STATUS_GROUPS[group]+'</h2></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list data-ui-customer-scoped data-ui-list-id="business-status-dictionary"><thead><tr><th>状态名称</th><th>文字颜色</th><th>显示效果</th><th>排序</th><th>启用情况</th><th data-ui-operation>操作</th></tr></thead><tbody>'+rows.map(row=>'<tr data-row-key="'+e(row.code)+'"><td>'+e(row.label.replace('{count}','N'))+'</td><td>'+STATUS_COLORS[row.color].label+'</td><td>'+statusMarkup(group,row.code,{count:'N',badge:group!=='enrollment'})+'</td><td>'+row.sort+'</td><td>'+(row.enabled?'启用':'停用')+'</td><td data-ui-operation>'+(role==='admin'?'<button type="button" class="text-button" data-status-dictionary-edit="'+e(row.code)+'" data-group="'+e(group)+'">编辑</button>':'只读')+'</td></tr>').join('')+'</tbody></table></div></section></div>';
}
const roots=new WeakMap();let watching=false;
export function mountStatusDictionary(root,route,context){
 if(!watching){watching=true;window.addEventListener('storage',event=>{if(event.key===STATUS_DICTIONARY_KEY)window.dispatchEvent(new Event('demo-change'));});}
 if(roots.has(root)){Object.assign(roots.get(root),{route,context});return;}
 const state={route,context};roots.set(root,state);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-status-dictionary-edit]');if(!button)return;
  if(state.context.role!=='admin'||!state.route.startsWith('system/dictionary/statuses')){toast('请由系统管理员配置数据字典');return;}
  const group=button.dataset.group,code=button.dataset.statusDictionaryEdit,row=statusEntry(group,code);if(!row)return;
  modal('编辑'+STATUS_GROUPS[group],'<form data-status-dictionary-form>'+field('状态名称','label',row.label,'text',{required:true})+select('文字颜色','color',Object.entries(STATUS_COLORS).map(([id,c])=>[id,c.label]),row.color)+field('排序','sort',row.sort,'number',{required:true})+check('启用此状态','enabled',row.enabled)+'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="submit" class="btn primary">保存</button></div></form>');
  document.querySelector('[data-status-dictionary-form]').addEventListener('submit',event=>{
   event.preventDefault();
   try{const values=formValues(event.target);saveStatusEntry(group,code,values);closeModal();window.dispatchEvent(new Event('demo-change'));toast('状态字典已保存');}catch(error){toast(error.message);}
  });
 });
}
