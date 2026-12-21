import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {readFollowupIntervals,followupIntervalOptions,saveFollowupInterval,copyFollowupInterval,disableFollowupInterval,FOLLOWUP_INTERVAL_FIELDS,NV1_KEY} from './pc-followup-intervals-model.mjs';

const ROUTE='archive-config/services/plans',columns=['diseaseId','tierId','stageId','scene','every','unit','clock','method','execution'];
const bound=new WeakSet();let active=null,pending=null;
const writable=context=>['manager','admin'].includes(context?.role);
const action=(label,kind,id='',primary=false)=>'<button type="button" class="'+(primary?'btn primary':'text-button')+'" data-followup-interval="'+kind+'" data-id="'+e(id)+'">'+label+'</button>';
const labelFor=(options,key,value)=>options[key]?.find(([id])=>id===value)?.[1]??(value===null||value===undefined||value===''?'—':value);
function withOriginal(options,key,value){const rows=options[key]||[];return !rows.some(([id])=>id===value)?[[value,String(value)],...rows]:rows;}
export function renderFollowupIntervals(route,context={},navigation=''){
 try{
  const rows=readFollowupIntervals(),options=followupIntervalOptions(),query=new URLSearchParams(String(route).split('?')[1]||'');
  const filters=['diseaseId','tierId','stageId'].map(key=>({key,label:FOLLOWUP_INTERVAL_FIELDS[key],selected:query.get(key)||'',options:[['','全部'],...options[key]]}));
  const records=rows.map(row=>({id:row.id,filters:{diseaseId:row.diseaseId,tierId:row.tierId,stageId:row.stageId},cells:[...columns.map(key=>e(labelFor(options,key,row[key]))),writable(context)?'<div class="inline-actions">'+action('编辑','edit',row.id)+action('复制','copy',row.id)+action('停用','disable',row.id)+'</div>':'—']}));
  return '<div data-followup-interval-page><div class="pc-title"><h1>执行与随访安排</h1></div>'+navigation+businessTable('随访与执行安排',[...columns.map(key=>FOLLOWUP_INTERVAL_FIELDS[key]),'操作'],records,'original-followup-intervals','暂无随访与执行安排',filters,{statusFilter:false,actions:writable(context)?action('新增','new','',true):''})+'</div>';
 }catch(error){return '<div class="pc-title"><h1>执行与随访安排</h1></div><section class="card empty">'+e(error.message)+'</section>';}
}
function editor(row={}){
 const options=followupIntervalOptions();pending={id:row.id||'',original:row,expected:row.id?JSON.stringify(row):undefined};
 const attrs=key=>' data-field-key="followupInterval.'+key+'" data-field-source="'+e(NV1_KEY+'.intervals[id].'+key)+'"';
 const controls=Object.entries(FOLLOWUP_INTERVAL_FIELDS).map(([key,label])=>{
  const value=row[key]??(row.id?'':options[key]?.[0]?.[0]||'');
  const html=options[key]?select(label,key,withOriginal(options,key,value),value):field(label,key,value,key==='execution'?'textarea':'text');
  return html.replace(/^<label/,match=>match+attrs(key));
 }).join('');
 modal(row.id?'编辑配置':'新增配置','<form data-followup-interval-form><div class="grid2">'+controls+'</div><div class="form-actions"><button type="button" class="btn secondary" data-followup-interval="close">取消</button><button class="btn primary" type="submit">保存</button></div></form>');
 enhancePcUi(document.querySelector('#modal-root'));
}
export function mountFollowupIntervals(root,route,context={}){
 active={root,route,context};
 for(const host of [root,document.querySelector('#modal-root')])if(host&&!bound.has(host)){
  bound.add(host);
  host.addEventListener('click',event=>{
   const button=event.target.closest('[data-followup-interval]');if(!button||!active?.root.querySelector('[data-followup-interval-page]'))return;
   event.preventDefault();const kind=button.dataset.followupInterval;
   if(kind==='close'){pending=null;closeModal();return;}
   if(!writable(active.context))return;
   try{
    const row=button.dataset.id?readFollowupIntervals().find(item=>item.id===button.dataset.id):{};
    if(!row)throw Error('配置已变化，请重新打开');
    if(kind==='new'||kind==='edit'){editor(row);return;}
    const options={role:active.context.role,expected:row};
    if(kind==='copy')copyFollowupInterval(row.id,options);
    else if(kind==='disable')disableFollowupInterval(row.id,options);
    else return;
    window.dispatchEvent(new Event('demo-change'));toast(kind==='copy'?'已复制':'已停用');
   }catch(error){toast(error.message);}
  });
  host.addEventListener('submit',event=>{
   const form=event.target.closest('[data-followup-interval-form]');if(!form)return;event.preventDefault();
   if(!active?.root.querySelector('[data-followup-interval-page]')||!pending)return;
   try{
    const values=Object.fromEntries([...new FormData(form).entries()].filter(([key,value])=>!pending.id||String(pending.original[key]??'')!==value));
    saveFollowupInterval({...values,...(pending.id?{id:pending.id}:{})},{role:active.context.role,expected:pending.expected});
    pending=null;closeModal();window.dispatchEvent(new Event('demo-change'));toast('配置已保存');
   }catch(error){toast(error.message);}
  });
 }
 enhancePcUi(root);
 const query=new URLSearchParams(String(route).split('?')[1]||'');
 if(query.get('search')){const input=root.querySelector('[data-ui-search-target="original-followup-intervals"],[data-followup-interval-page] input[type=search]');if(input){input.value=query.get('search');input.dispatchEvent(new Event('input',{bubbles:true}));}}
}
