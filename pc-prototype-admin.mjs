import {mountAgentSchedulePrototype} from './pc-agent-schedule-prototype.mjs';
import {markBusinessFields,businessFieldAttrs} from './pc-business-field-contract.mjs';
import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {DEVICE_CATALOGUE_SEED_VERSION,prepareDeviceCatalogueMock,saveDeviceCatalogue,toggleDeviceConfiguration,isDeviceConfigurationStopped,deviceProductChoices} from './pc-device-catalogue-model.mjs';
const KEY='huasuo-pc-admin-prototype-v1';
const F=(key,label,type='text',options)=>({key,label,type,options});
const DEVICE_PURCHASE_MOCK=[
 {id:'mock-device-product-ring',name:'智能戒指（日常记录款）',category:'ring'},
 {id:'mock-device-product-watch',name:'健康手表（活动记录款）',category:'watch'},
 {id:'mock-device-product-band',name:'活动手环',category:'band'},
 {id:'mock-device-product-robot',name:'健康记录机器人',category:'robot'},
 {id:'mock-device-product-other',name:'配套健康记录设备',category:'other'}
];
const definitions={
 catalogue:{title:'设备资料',fields:[F('name','设备名称'),F('type','设备类型','select',['血糖仪','戒指','手表','手环','血压仪','体脂秤','检测机器人','生化检测仪','其他设备']),F('manufacturer','厂商'),F('model','设备型号'),F('cooperation','合作项目'),F('productId','购买商品关联','products'),F('status','状态','select',['启用','停用']),F('description','设备说明','textarea')]},
 binding:{title:'设备绑定关系',fields:[F('deviceId','设备编号'),F('model','设备型号'),F('customerId','绑定账号','customers'),F('storeId','所属门店','stores'),F('boundAt','绑定时间','date'),F('status','原型关系状态','select',['未绑定','已绑定','已解绑']),F('source','维护来源'),F('operator','维护人员'),F('notes','说明','textarea')]},
};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return {};}};
const put=state=>localStorage.setItem(KEY,JSON.stringify(state));
const pathOf=route=>String(route).split('?')[0];
const btn=(text,act,type='',extra='')=>`<button type="button" class="btn secondary" data-proto-admin="${act}" data-type="${type}" ${extra}>${e(text)}</button>`;
let active=null,listening=false;
function records(type,ctx,route){
 const key=type==='catalogue'?type:type+':'+pathOf(route).split('/')[2];
 const saved=read();if(type==='catalogue'){const result=prepareDeviceCatalogueMock(saved,ctx.db?.pcSystemConfig?.devices);if(result.changed)put(result.state);return result.rows;}
 if(saved[key])return saved[key];
 return [];
}
function keyOf(type,route){return type==='catalogue'?type:type+':'+pathOf(route).split('/')[2];}
function purchaseProducts(ctx){const products=ctx.db?.pcCommerce?.products||[];return [...products,...DEVICE_PURCHASE_MOCK.filter(mock=>!products.some(product=>product.id===mock.id))];}
function displayValue(item,row,ctx){if(item.key==='productId')return purchaseProducts(ctx).find(product=>product.id===row.productId)?.name||(row.productId?'原关联商品已停用或不在当前目录':'未配置');return row[item.key]??'—';}
function panel(type,ctx,route){
 const def=definitions[type],rows=records(type,ctx,route),columns=type==='catalogue'?['name','type','manufacturer','model','productId','status']:type==='binding'?['deviceId','model','customerId','status']:['deviceId','customerId','measuredAt','fieldId','value','unit','status'];
 const filters=type==='catalogue'?[{key:'type',label:'设备类型',options:[['','全部'],...[...new Set([...def.fields.find(item=>item.key==='type').options,...rows.map(row=>row.type).filter(Boolean)])].map(value=>[value,value])]},{key:'manufacturer',label:'厂商',options:[['','全部'],...[...new Set(rows.map(row=>row.manufacturer).filter(Boolean))].map(value=>[value,value])]},{key:'status',label:'状态',options:[['','全部'],...[...new Set([...def.fields.find(item=>item.key==='status').options,...rows.map(row=>row.status).filter(Boolean)])].map(value=>[value,value])]}]:[];
 return `<section class="card pc-list-panel" data-proto-admin-panel="${type}"><div class="pc-list-toolbar"><h2>${e(def.title)} <small>共${rows.length}条</small></h2>${btn('新增','add',type)}</div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="prototype-admin-${type}${type==='catalogue'?'-v2':''}" data-ui-filters="${e(JSON.stringify(filters))}" data-ui-status-filter="off" aria-label="${e(def.title)}"><thead><tr>${columns.map(key=>`<th>${key==='status'?'状态':e(def.fields.find(item=>item.key===key).label)}</th>`).join('')}<th data-ui-operation>操作</th></tr></thead><tbody>${rows.map(row=>`<tr data-row-key="${e(row.id)}" data-ui-filter-values="${e(JSON.stringify({type:row.type,manufacturer:row.manufacturer,status:row.status}))}">${columns.map(key=>`<td>${e(key==='customerId'?ctx.patients?.find(p=>p.id===row[key])?.name||row[key]||'—':displayValue(def.fields.find(item=>item.key===key),row,ctx)||'—')}</td>`).join('')}<td><div class="inline-actions">${btn('查看','view',type,`data-id="${e(row.id)}"`)}${btn('编辑','edit',type,`data-id="${e(row.id)}"`)}${type==='catalogue'?btn(isDeviceConfigurationStopped(row.status)?'恢复配置':'停用','toggle',type,`data-id="${e(row.id)}"`):''}${btn('删除','delete',type,`data-id="${e(row.id)}"`)}</div></td></tr>`).join('')||`<tr><td colspan="${columns.length+1}"><div class="empty">暂无记录</div></td></tr>`}</tbody></table></div></section>`;
}
export function renderAdminPrototype(route,context={}){
 const path=pathOf(route);
 if(path==='device-management/config'||path==='system/devices')return `<div class="pc-system-config" data-proto-admin-page><div class="pc-title"><h1>设备配置</h1></div>${panel('catalogue',context,route)}</div>`;
 return null;
}
function control(item,value,ctx){
 if(item.type==='products')return select(item.label,item.key,deviceProductChoices(purchaseProducts(ctx),value),value);
 if(item.type==='customers')return select(item.label,item.key,[['','未关联'],...(ctx.patients||[]).map(p=>[p.id,p.name+' / '+p.id])],value);
 if(item.type==='stores')return select(item.label,item.key,[['','未关联'],...(ctx.db?.pcCommerce?.stores||[]).map(s=>[s.id,s.name])],value);
 if(item.options){const choices=[...item.options];if(value&&!choices.includes(value))choices.push(value);return select(item.label,item.key,[['','请选择'],...choices],value).replace('<select ','<select '+(['type','status'].includes(item.key)?'required ':''));}
 return field(item.label,item.key,value,item.type,{required:['name','manufacturer'].includes(item.key)});
}
function editor(type,id,readonly){
 const def=definitions[type],row=records(type,active.context,active.route).find(row=>row.id===id)||{};
 const savedRows=read()[keyOf(type,active.route)],saved=Array.isArray(savedRows)&&savedRows.some(item=>item.id===row.id),fromSource=active.context.db?.pcSystemConfig?.devices?.some(item=>item.id===row.id);
 const provenance={actualStore:saved?'localStorage:'+KEY+'['+keyOf(type,active.route)+']':fromSource?'context.db.pcSystemConfig.devices':row.id?'module:pc-device-catalogue-model.seeds':'localStorage:'+KEY+'['+keyOf(type,active.route)+']',sourceKind:saved?'ui-override':fromSource?'device-projection':row.id?'independent-display-mock':'ui-draft'};
 const content=readonly?`<div class="table-wrap"><table class="pc-detail-table"><tbody>${def.fields.map(item=>`<tr><th>${e(item.label)}</th><td>${e(displayValue(item,row,active.context)||'—')}</td></tr>`).join('')}</tbody></table></div>`:`<form data-proto-admin-form="${type}" data-id="${e(id||'')}"><div class="grid2">${def.fields.map(item=>control(item,row[item.key]||'',active.context)).join('')}</div><div class="form-actions">${btn('取消','close')}<button type="submit" class="btn primary">保存</button></div></form>`;
 modal((readonly?'查看':id?'编辑':'新增')+def.title,'<div data-proto-admin-modal>'+markBusinessFields(content,'device.'+type,def.fields,key=>({...provenance,valuePath:'records('+type+').row.'+key}))+'</div>');
}
function refresh(){
 const {root,route,context}=active,page=root.querySelector('[data-proto-admin-page]');
 if(page){page.outerHTML=renderAdminPrototype(route,context);window.dispatchEvent(new CustomEvent('pc-prototype-updated'));return;}
 root.querySelectorAll('[data-proto-admin-panel]').forEach(host=>host.outerHTML=panel(host.dataset.protoAdminPanel,context,route));
}
function click(el){
 const action=el.dataset.protoAdmin,type=el.dataset.type,id=el.dataset.id;
 if(action==='close'){closeModal();return;}
 if(['add','edit','view'].includes(action)){editor(type,action==='add'?'':id,action==='view');return;}
 if(action==='config-record'){
  const row=active.context.db?.accounts?.find(row=>row.id===id);if(!row)return;
  modal('工作人员账号详情',markBusinessFields(`<div data-proto-admin-modal><div class="table-wrap"><table class="pc-detail-table"><tbody>${[['账号编号',row.id],['工作人员姓名',row.name],['角色',row.role],['允许终端',row.role==='管理员'?'PC':'专业移动端、PC'],['服务客户ID',row.role==='管理员'?'全部客户':row.scope],['启用此账号',row.enabled?'启用':'停用']].map(([label,value])=>`<tr><th>${e(label)}</th><td>${e(value||'—')}</td></tr>`).join('')}</tbody></table></div><a class="btn secondary" href="#system/roles">查看角色菜单权限</a></div>`, 'system.systemAccount', [['id','账号编号'],['name','工作人员姓名'],['role','角色'],['terminals','允许终端'],['scope','服务客户ID'],['enabled','启用此账号','boolean']],key=>({actualStore:'db.accounts',sourceKind:'system-account-read-projection',valuePath:'db.accounts[].'+key})));return;
 }
 const state=read(),key=keyOf(type,active.route),rows=records(type,active.context,active.route),index=rows.findIndex(r=>r.id===id);if(index<0)return;
 if(action==='delete'){modal('删除设备配置',`<div data-proto-admin-modal><p>确认删除当前设备配置？</p><div class="form-actions">${btn('取消','close')}${btn('删除','delete-confirm',type,`data-id="${e(id)}"`)}</div></div>`);return;}
 if(action==='delete-confirm'){rows.splice(index,1);closeModal();}
 if(action==='toggle'){const result=toggleDeviceConfiguration(rows[index],state.cataloguePreviousStatuses);rows[index]=result.row;state.cataloguePreviousStatuses=result.previousStatuses;}
 if(type==='catalogue')state.catalogueSeedVersion=DEVICE_CATALOGUE_SEED_VERSION;
 state[key]=rows;put(state);refresh();toast('已保存');
}
export function mountAdminPrototype(root,route,context={}){
 mountAgentSchedulePrototype(root,route,context);
 const path=pathOf(route);if(!path.startsWith('device-management')&&!['system/devices','system/accounts','system/roles','system/agents'].some(p=>path===p||path.startsWith(p+'/')))return false;
 active={root,route,context};
 if(path==='system/accounts')root.querySelectorAll('table[data-ui-list="admin-accounts"] tbody tr[data-row-key]').forEach(row=>{if(!row.querySelector('[data-proto-admin="config-record"]'))row.lastElementChild?.insertAdjacentHTML('beforeend',' '+btn('详情','config-record','',`data-id="${e(row.dataset.rowKey)}"`));});
 if(!listening){
  document.addEventListener('click',event=>{const el=event.target.closest('[data-proto-admin]');if(!el||!active)return;event.preventDefault();event.stopPropagation();click(el);},true);
  document.addEventListener('submit',event=>{const form=event.target.closest('[data-proto-admin-form]');if(!form||!active)return;event.preventDefault();event.stopPropagation();try{const type=form.dataset.protoAdminForm,state=read(),key=keyOf(type,active.route),rows=records(type,active.context,active.route),values=Object.fromEntries(new FormData(form).entries());state[key]=saveDeviceCatalogue(rows,values,definitions[type].fields,form.dataset.id);if(type==='catalogue')state.catalogueSeedVersion=DEVICE_CATALOGUE_SEED_VERSION;put(state);closeModal();refresh();toast('已保存');}catch(error){toast(error.message);}},true);listening=true;
 }
 return true;
}

export const PC_ADMIN_BUSINESS_FIELDS=definitions;
