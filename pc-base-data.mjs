import {businessTable} from './pc-business-list-pages.mjs';
import {badge,closeModal,e,field,link,modal} from './ui.mjs?v=20261028c';
import {pcBaseDiseaseSections} from './pc-base-data-disease.mjs';
import {pcBaseIndicatorSections} from './pc-base-data-indicator.mjs';
import {pcBaseCustomerSections} from './pc-base-data-customer.mjs';

const pages={
 ...pcBaseDiseaseSections,
 indicators:pcBaseIndicatorSections,
 ...pcBaseCustomerSections
};
const sections=new Map(Object.values(pages).flat().map(section=>[section.key,section]));
const drafts=new Map(),mounted=new WeakSet();
let active=null;

function sectionFor(route){
 const [path,query='']=route.split('?');
 if(!path.startsWith('base-data/'))return null;
 const items=pages[path.slice('base-data/'.length)];
 if(!Array.isArray(items))return null;
 const tab=new URLSearchParams(query).get('tab');
 return items.find(section=>section.key===tab)||items[0];
}

function rowsFor(section){
 return drafts.get(section.key)??(typeof section.rows==='function'?section.rows():section.rows);
}

function choices(field,recordId=''){
 if(!field.relation)return field.options||[];
 const related=sections.get(field.relation),name=related.displayKey||related.fields[0].key;
 return rowsFor(related).filter(row=>row.id!==recordId).map(row=>[row.id,row[name]||row.id]);
}

function display(field,value){
 if(value===undefined||value===null||value==='')return '—';
 return choices(field).find(([key])=>String(key)===String(value))?.[1]||value;
}

function action(label,kind,id='',style='text-button'){
 return '<button type="button" class="'+style+'" data-pc-base-action="'+kind+'" data-id="'+e(id)+'">'+e(label)+'</button>';
}

export function renderPcBaseData(route){
 const section=sectionFor(route);
 if(!section)return null;
 const fields=new Map(section.fields.map(item=>[item.key,item]));
 const columns=section.columns.map(key=>fields.get(key));
 const records=rowsFor(section).map(row=>({
  id:row.id,
  filters:Object.fromEntries(section.filters.map(key=>[key,String(row[key]??'')])),
  cells:[...columns.map(item=>{
   const value=display(item,row[item.key]);
   return item.key==='status'&&value!=='—'?badge(value,row.status==='0'?'gray':''):e(value);
  }),'<div class="inline-actions">'+action('详情','view',row.id)+action('编辑','edit',row.id)+'</div>']
 }));
 const filters=section.filters.map(key=>({key,label:fields.get(key).label,options:[['','全部'],...choices(fields.get(key))]}));
 const heading='<div class="pc-title"><h1>'+e(section.label)+'</h1></div>';
 const previous=section.existingLink?link(e(section.existingLink.label),'#'+section.existingLink.route):'';
 const table=businessTable(section.label,[...columns.map(item=>item.label),'操作'],records,'pc-base-'+section.key,'暂无记录',filters,{
  actions:previous+action('新增'+section.noun,'add','','btn primary'),statusFilter:false
 });
 return '<div data-pc-base-data="'+e(section.key)+'">'+heading+table+'</div>';
}

export function renderPcBaseDataForm(section,record={},readonly=false){
 return '<div class="grid2">'+section.fields.map(item=>{
  const value=record[item.key]??(readonly||record.id?'':item.default??'');
  if(readonly)return '<div class="field"><span>'+e(item.label)+'</span><div class="pca-value" style="white-space:pre-wrap">'+e(display(item,value))+'</div></div>';
  if(item.type==='select'||item.relation){
   const options=[['','请选择'],...choices(item,item.relation===section.key?record.id:'')];
   if(!options.some(([key])=>String(key)===String(value)))options.push([value,value]);
   return '<label class="field"><span>'+e(item.label)+'</span><select name="'+e(item.key)+'"'+(item.required?' required':'')+'>'+options.map(([key,label])=>
    '<option value="'+e(key)+'"'+(String(key)===String(value)?' selected':'')+'>'+e(label)+'</option>'
   ).join('')+'</select></label>';
  }
  const html=field(item.label,item.key,value,item.type||'text',{required:item.required});
  return item.type==='number'?html.replace(' min="0"',''):html;
 }).join('')+'</div>';
}

function openForm(section,record,kind){
 const readonly=kind==='view',name=(readonly?'':kind==='add'?'新增':'编辑')+section.noun+(readonly?'详情':'');
 const body=renderPcBaseDataForm(section,record,readonly);
 if(readonly){
  modal(name,body+'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">关闭</button></div>');
  return;
 }
 modal(name,'<form data-pc-base-form>'+body+'<div class="form-actions"><button type="button" class="btn secondary" data-act="close-modal">取消</button><button type="submit" class="btn primary">保存</button></div></form>');
 document.querySelector('[data-pc-base-form]')?.addEventListener('submit',event=>{
  event.preventDefault();
  if(active?.section!==section)return;
  const values=new FormData(event.currentTarget),id=record?.id||'pc-base-'+crypto.randomUUID();
  const updated={id,...Object.fromEntries(section.fields.map(item=>[item.key,String(values.get(item.key)??'').trim()]))};
  const records=rowsFor(section);
  drafts.set(section.key,record?[...records.map(row=>row.id===id?updated:row)]:[...records,updated]);
  closeModal();
  active.render();
 });
}

export function mountPcBaseData(root,route,render){
 const section=sectionFor(route);
 active=section?{section,render}:null;
 if(!section||mounted.has(root))return;
 mounted.add(root);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-pc-base-action]'),section=active?.section;
  if(!button||!section)return;
  const {pcBaseAction:kind,id}=button.dataset;
  const record=rowsFor(section).find(row=>row.id===id);
  if(kind==='add'||record)openForm(section,record,kind);
 });
}
