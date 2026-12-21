import {markBusinessFields} from './pc-business-field-contract.mjs';
import {field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {pcDisplayNumber} from './pc-display-labels.mjs';
// Static device ledger for the PC prototype. No storage or device connection.
const e=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const red=text=>'<span class="pc-device-pending" style="color:#c45656">'+e(text)+'</span>';
const categories={rings:{label:'戒指',model:'R'},watches:{label:'手表',model:'W'},robots:{label:'检测机器人',model:'B'},biochemical:{label:'生化检测仪',model:'BIO'}};
const isStoreDevice=category=>['robots','biochemical'].includes(category);
const wearableRows=(category,prefix)=>Array.from({length:6},(_,index)=>({
 id:'MOCK-'+prefix+'-'+String(index+1).padStart(3,'0'),
 category,
 model:categories[category].model+'-'+String(index%2+1).padStart(2,'0')+'（演示型号）',
 customerId:'p'+(index%4+1),
 status:'已分配'
}));
const ledger={
 rings:wearableRows('rings','RING'),
 watches:wearableRows('watches','WATCH'),
 robots:['a','b','c','d'].map(code=>({id:'MOCK-ROBOT-'+code.toUpperCase()+'01',category:'robots',model:'B-01',storeId:'store-'+code,status:'已分配'})),
 biochemical:[{id:'BIO-0001',category:'biochemical',model:'BIO-01',storeId:'',status:'待分配'}]
};
const DEVICE_KEY='pc-device-ledger-ui-v1';
let deviceContext;
function readDeviceEdits(storage=globalThis.localStorage){try{return JSON.parse(storage?.getItem(DEVICE_KEY)||'{}')||{};}catch{return {};}}
function deviceRows(category){const edits=readDeviceEdits();return ledger[category].map(row=>{const record={...row,...edits[row.id]};return {...record,status:['演示已分配','演示门店设备'].includes(record.status)?'已分配':record.status};});}
export function savePcDeviceStoreBinding(category,id,storeId,stores,{storage=globalThis.localStorage}={}){
 const source=ledger[category]?.find(row=>row.id===id);
 if(!source||!isStoreDevice(category))throw Error('未找到可绑定门店的设备');
 if(storeId&&!stores.some(store=>String(store.id)===storeId))throw Error('请选择有效门店');
 const edits=readDeviceEdits(storage);
 const previous={...source,...edits[id]};
 edits[id]={...previous,storeId,customerId:'',status:previous.status==='停用'?'停用':storeId?'已分配':'待分配'};
 storage.setItem(DEVICE_KEY,JSON.stringify(edits));
 return edits[id];
}
const listHref=category=>'#device-management/'+category;
const detailHref=row=>listHref(row.category)+'/'+encodeURIComponent(row.id);
const title=(heading,action='')=>'<div class="pc-title"><h1>'+e(heading)+'</h1>'+action+'</div>';
const mockNotice=()=>'';
const pendingNotice=()=>'';
function context(role,db,patients){
 const visible=Array.isArray(patients)?patients:role==='admin'&&Array.isArray(db?.patients)?db.patients:[];
 return {patients:new Map(visible.map(patient=>[String(patient.id),patient])),stores:new Map((Array.isArray(db?.pcCommerce?.stores)?db.pcCommerce.stores:[]).map(store=>[String(store.id),store]))};
}
function binding(row,ctx){
 if(isStoreDevice(row.category)){
  if(!row.storeId)return '未绑定门店';
  const fallback=row.storeId.slice(-1).toUpperCase()+'门店',store=ctx.stores.get(row.storeId);
  return '<strong>'+e(store?.name||fallback)+'</strong>';
 }
 if(!row.customerId)return '未分配演示客户';
 const patient=ctx.patients.get(row.customerId);
 return patient?'<strong>'+e(String(patient.name||'').trim()||'姓名待补充')+'</strong>':'客户不在当前可见范围';
}
export function pcDataSyncStatus(device){
 return device?.syncStatus||(device?.lastSync?'有同步记录':'—');
}
function deviceSyncStatus(row,ctx){
 const devices=ctx.patients.get(row.customerId)?.devices;
 const device=Array.isArray(devices)?devices.find(item=>
  [item.number,item.deviceNumber,item.serial].some(number=>number&&String(number)===row.id)
 ):null;
 return pcDataSyncStatus({syncStatus:device?.syncStatus||row.syncStatus,lastSync:device?.lastSync||row.lastSync});
}
function listPage(category,ctx){
 const definition=categories[category],rows=deviceRows(category),storeDevice=isStoreDevice(category);
 return '<div class="pc-device-page" data-preserve-source data-device-category="'+category+'">'+title(definition.label+'设备列表')+mockNotice()+'<section class="card pc-list-section"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>设备实例</h2><span class="pc-list-count">共'+rows.length+'台</span></div></div><div class="table-wrap"><table class="pc-standard-list" '+(!storeDevice?'data-ui-customer-columns ':'')+'data-ui-list="pc-devices-'+category+'"><thead><tr><th>设备编号</th><th>设备型号</th><th>'+(storeDevice?'所属门店':'客户姓名')+'</th><th data-ui-status>状态</th><th data-ui-align="center">数据同步状态</th><th data-ui-operation>操作</th></tr></thead><tbody>'+rows.map(row=>'<tr data-row-key="'+e(row.id)+'"'+(row.customerId?' data-ui-customer-id="'+e(row.customerId)+'"':'')+'><td><strong>'+e(row.id)+'</strong></td><td>'+e(row.model)+'</td><td>'+binding(row,ctx)+'</td><td data-ui-status><span class="badge gray">'+e(row.status)+'</span></td><td>'+e(deviceSyncStatus(row,ctx))+'</td><td data-ui-operation><a class="text-button" href="'+detailHref(row)+'">查看详情</a> '+(storeDevice?'<button type="button" class="text-button" data-pc-device-bind-store="'+e(row.id)+'" data-category="'+category+'">绑定门店</button> ':'')+'<button type="button" class="text-button" data-pc-device-edit="'+e(row.id)+'" data-category="'+category+'">编辑</button></td></tr>').join('')+'</tbody></table></div></section>'+pendingNotice(category)+'</div>';
}
function detailPage(category,id,ctx){
 const row=deviceRows(category).find(item=>item.id===id),back='<a class="btn secondary" href="'+listHref(category)+'">返回'+e(categories[category].label)+'列表</a>';
 if(!row)return '<div class="pc-device-page" data-preserve-source>'+title('未找到设备实例',back)+'<section class="card"><p>当前编号不在本页演示台账中。</p></section></div>';
 const fields=[['设备编号',e(row.id)],['设备类型',e(categories[category].label)],['设备型号',e(row.model)],[isStoreDevice(category)?'所属门店':'绑定账号',binding(row,ctx)],['状态',e(row.status)],['数据同步状态',e(deviceSyncStatus(row,ctx))]];
 return '<div class="pc-device-page" data-preserve-source data-device-detail="'+e(row.id)+'">'+title(categories[category].label+'实例详情',back+(isStoreDevice(category)?' <button type="button" class="btn secondary" data-pc-device-bind-store="'+e(row.id)+'" data-category="'+category+'">绑定门店</button>':'')+' <button type="button" class="btn primary" data-pc-device-edit="'+e(row.id)+'" data-category="'+category+'">编辑资料</button>')+mockNotice()+'<section class="card"><div class="pc-list-toolbar"><h2>'+e(row.id)+'</h2></div><div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr><th>记录项目</th><th>记录内容</th></tr></thead><tbody>'+fields.map(([label,value])=>'<tr><th scope="row">'+e(label)+'</th><td>'+value+'</td></tr>').join('')+'</tbody></table></div></section>'+pendingNotice(category)+'</div>';
}
export function renderPcDevicePage(route,role,db,patients){
 const path=String(route||'').replace(/^#/,'').split('?')[0].replace(/\/+$/,'');
 if(path==='device-management/list')return '<div class="pc-device-page" data-preserve-source>'+title('设备列表')+mockNotice()+'<section class="card"><div class="pc-list-toolbar"><h2>按设备类型查看实例</h2></div>'+'<p class="small">从左侧设备列表选择戒指、手表或检测机器人。戒指6台、手表6台、检测机器人4台，均为静态演示。</p></section></div>';
 const match=path.match(/^device-management\/(rings|watches|robots|biochemical)(?:\/([^/]+))?$/);
 if(!match)return null;
 const [,category,encodedId]=match,ctx=context(role,db,patients);deviceContext={route,role,db,patients,ctx};
 if(!encodedId)return listPage(category,ctx);
 let id;try{id=decodeURIComponent(encodedId);}catch{id='';}
 return detailPage(category,id,ctx);
}

export function renderPcClientDeviceBindings(patients,db,{patientId,role='manager'}={}){
 const ctx=context(role,db,Array.isArray(patients)?patients:[]),allowed=new Set(ctx.patients.keys());
 const rows=Object.keys(ledger).flatMap(deviceRows).filter(row=>row.customerId&&allowed.has(row.customerId)&&(!patientId||row.customerId===String(patientId)));
 const detailLinks=role==='admin',headers=[...(!patientId?['客户姓名']:[]),'设备类型','设备编号','设备型号','状态','数据同步状态',...(detailLinks?['操作']:[])];
 return '<section class="card pc-list-section pc-device-bindings" data-preserve-source data-device-bindings="'+e(patientId||'all')+'"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>演示设备关系</h2><span class="pc-list-count">共'+rows.length+'条（Mock）</span></div></div>'+mockNotice()+'<div class="table-wrap"><table class="pc-standard-list" '+(patientId?'data-ui-customer-scoped':'data-ui-customer-columns')+' data-ui-list="pc-client-device-bindings-'+e(patientId||'all')+'"><thead><tr>'+headers.map((label,index)=>'<th'+(detailLinks&&index===headers.length-1?' data-ui-operation':label==='数据同步状态'?' data-ui-align="center"':'')+'>'+e(label)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr data-row-key="binding-'+e(row.id)+'" data-ui-customer-id="'+e(row.customerId)+'">'+(!patientId?'<td>'+binding(row,ctx)+'</td>':'')+'<td>'+e(categories[row.category].label)+'</td><td>'+e(row.id)+'</td><td>'+e(row.model)+'</td><td>'+e(row.status)+'</td><td>'+e(deviceSyncStatus(row,ctx))+'</td>'+(detailLinks?'<td data-ui-operation><a class="text-button" href="'+detailHref(row)+'">查看实例</a></td>':'')+'</tr>').join(''):'<tr><td colspan="'+headers.length+'" class="empty">'+(patientId?'当前客户暂无演示设备关系':'当前可见客户暂无演示设备关系')+'</td></tr>')+'</tbody></table></div></section>';
}

if(typeof document!=='undefined')document.addEventListener('click',event=>{
 const b=event.target.closest('[data-pc-device-edit],[data-pc-device-bind-store]');if(!b||!deviceContext)return;event.preventDefault();const bindOnly=b.hasAttribute('data-pc-device-bind-store'),category=b.dataset.category,row=deviceRows(category).find(r=>r.id===(b.dataset.pcDeviceBindStore||b.dataset.pcDeviceEdit));if(!row)return;const c=deviceContext;
 modal(bindOnly?'绑定门店':'设备资料',markBusinessFields(`<form data-pc-device-ui-form><div class="grid2">${field('设备编号','id',row.id,'text',{readonly:true})}${field('设备型号','model',row.model,'text',{readonly:bindOnly})}${bindOnly?'':select('状态','status',[...new Set([row.status,'待分配','已分配','停用'])],row.status)}${isStoreDevice(category)?select('所属门店','storeId',[['','未绑定'],...[...c.ctx.stores.values()].map(s=>[s.id,s.name])],row.storeId||''):select('绑定账号','customerId',[['','未关联'],...[...c.ctx.patients.values()].map(p=>[p.id,(String(p.name||'').trim()||'姓名待补充')+' · '+pcDisplayNumber(p.id)])],row.customerId||'')}</div><div class="form-actions"><button class="btn primary" type="submit">保存</button><button class="btn secondary" type="button" data-device-cancel>取消</button></div></form>`, 'deviceInstance', PC_DEVICE_INSTANCE_FIELDS, {actualStore:'localStorage:'+DEVICE_KEY+' / module:pc-device-pages.ledger',sourceKind:'ui-override-or-device-ledger-mock',valuePath:'deviceRows('+category+').row'}));
 const form=document.querySelector('[data-pc-device-ui-form]');form.querySelector('[data-device-cancel]').onclick=closeModal;form.onsubmit=ev=>{ev.preventDefault();try{const values=Object.fromEntries(new FormData(form));if(bindOnly)savePcDeviceStoreBinding(category,row.id,String(values.storeId||''),[...c.ctx.stores.values()]);else{const edits=readDeviceEdits();edits[row.id]={...row,...values};localStorage.setItem(DEVICE_KEY,JSON.stringify(edits));}closeModal();const host=document.querySelector('.pc-content');if(host)host.innerHTML=renderPcDevicePage(c.route,c.role,c.db,c.patients);window.dispatchEvent(new CustomEvent('pc-prototype-updated'));toast('已保存');}catch(error){toast(error.message);}};
});

export const PC_DEVICE_INSTANCE_FIELDS=[['id','设备编号'],['category','设备类型'],['model','设备型号'],['customerId','绑定账号'],['storeId','所属门店'],['status','状态',['待分配','已分配','停用']]];
