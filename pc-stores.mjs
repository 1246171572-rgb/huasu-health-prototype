import {markBusinessFields} from './pc-business-field-contract.mjs';
import {ensureStores,renameStore,updateAppointment} from './pc-store-model.mjs?v=20261028c';
import {load,save} from './store.mjs';
import {e,icon,btn,badge,field,form,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {authorizedPatients,roleActive} from './workflows.mjs?v=20261028c';
import {getClientArchiveValue} from './pc-indicator-fields.mjs';

export const PC_STORE_FIELDS=[
 {entity:'store',key:'id',label:'门店编号',type:'text'},
 {entity:'store',key:'name',label:'门店名称',type:'text'},
 {entity:'appointment',key:'id',label:'预约编号',type:'text'},
 {entity:'appointment',key:'customerId',label:'客户',type:'text'},
 {entity:'appointment',key:'storeId',label:'预约门店',type:'text'},
 {entity:'appointment',key:'orderId',label:'关联订单',type:'text'},
 {entity:'appointment',key:'orderItemId',label:'关联订单商品',type:'text'},
 {entity:'appointment',key:'entitlementReference',label:'关联权益查看码',type:'text',rule:'新预约关联本人已有权益；旧记录不猜配或倒填；查询、预约与取消均不扣次'},
 {entity:'appointment',key:'productName',label:'预约项目',type:'text'},
 {entity:'appointment',key:'appointmentAt',label:'预约时间',type:'datetime-local'},
 {entity:'appointment',key:'quantity',label:'预约数量',type:'number'},
 {entity:'appointment',key:'status',label:'预约状态',type:'select',options:['待到店','服务中','已完成','已取消']},
 {entity:'appointment',key:'arrivedAt',label:'到店时间',type:'datetime-local'},
 {entity:'appointment',key:'leftAt',label:'离店时间',type:'datetime-local'},
 {entity:'appointment',key:'remark',label:'预约备注',type:'text'},
 {entity:'storeInventory',key:'id',label:'门店库存记录号',type:'text'},
 {entity:'storeInventory',key:'storeId',label:'所属门店',type:'text'},
 {entity:'storeInventory',key:'productId',label:'商品名称',type:'text'},
 {entity:'storeInventory',key:'skuId',label:'商品规格',type:'text'},
 {entity:'storeInventory',key:'quantity',label:'门店库存',type:'number',unit:'件'}
];
const def=(entity,key)=>PC_STORE_FIELDS.find(f=>f.entity===entity&&f.key===key);
const hidden=(key,value)=>'<input type="hidden" name="'+e(key)+'" value="'+e(value)+'">';
const display=value=>value?e(String(value).replace('T',' ')):'—';
const action=(label,act,id,cls='text-button')=>btn(label,'pc-store-'+act,cls,'data-id="'+e(id)+'"');
function access(role){if(!['manager','admin'].includes(role)||!roleActive(role))throw Error('请先登录工作人员账号');}
function allowedCustomers(role,db){return new Set((role==='admin'?db.patients:authorizedPatients('manager')).map(p=>p.id));}
function clientName(db,id){const p=db.patients.find(p=>p.id===id);return p?String(p.name||getClientArchiveValue(p,'acfld_1594f07940ca')||'').trim()||'姓名待补充':'未关联客户';}
function table(headers,rows,id,operations=false){return '<div class="table-wrap"><table class="pc-standard-list" '+(id.startsWith('store-appointments-')?'data-ui-customer-columns ':'')+'data-ui-list="'+e(id)+'"><thead><tr>'+headers.map((text,i)=>'<th '+(operations&&i===headers.length-1?'data-ui-operation':'')+(/数量|库存/.test(text)?' data-ui-number':'')+(/状态/.test(text)?' data-ui-status':'')+'>'+e(text)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr data-row-key="'+e(row.id)+'"'+(row.customerId?' data-ui-customer-id="'+e(row.customerId)+'"':'')+'>'+row.cells.map((v,i)=>'<td '+(operations&&i===headers.length-1?'data-ui-operation':'')+'>'+v+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headers.length+'" class="pc-store-empty">暂无记录</td></tr>')+'</tbody></table></div>';}
function panel(name,headers,rows,id,operations=false){return '<section class="card pc-list-section"><div class="pc-list-toolbar"><h3>'+e(name)+' <span class="pc-store-count">'+rows.length+'</span></h3></div>'+table(headers,rows,id,operations)+'</section>';}
export function storeNavigation(route,db,allow=()=>true){
 const path=route.split('?')[0],active=path==='stores'||path.startsWith('stores/'),storeId=path.split('/')[1];
 return '<details class="pc-nav-group '+(active?'is-active':'')+'" data-store-navigation '+(active?'open':'')+'><summary>'+icon('home',21)+'<span>门店管理</span>'+icon('chevron',15)+'</summary><div class="pc-nav-children">'+ensureStores(db).stores.filter(store=>allow('stores/'+store.id+'/appointments')).map(store=>'<a href="#stores/'+e(store.id)+'/appointments" class="'+(active&&storeId===store.id?'active':'')+'" '+(active&&storeId===store.id?'aria-current="page"':'')+'><span class="pc-nav-child-dot"></span>'+e(store.name)+'</a>').join('')+'</div></details>';
}
export function renderPcStores(route,role,db){
 const [path]=route.split('?');if(path!=='stores'&&!path.startsWith('stores/'))return null;
 access(role);const shop=ensureStores(db),parts=path.split('/'),store=shop.stores.find(s=>s.id===parts[1])||(parts[1]?null:shop.stores[0]);
 if(!store)return '<div class="pc-title"><h1>未找到门店</h1></div>';
 const tab=parts[2]==='inventory'?'inventory':'appointments';
 const head='<div class="pc-title"><h1>'+e(store.name)+'</h1>'+action('修改门店名称','rename',store.id,'secondary')+'</div><nav class="tabs"><a href="#stores/'+e(store.id)+'/appointments" class="'+(tab==='appointments'?'active':'')+'">预约列表</a><a href="#stores/'+e(store.id)+'/inventory" class="'+(tab==='inventory'?'active':'')+'">库存列表</a></nav>';
 if(tab==='inventory'){
  const rows=shop.storeInventory.filter(i=>i.storeId===store.id).map(i=>{const p=shop.products.find(p=>p.id===i.productId),sku=p?.skus.find(s=>s.id===i.skuId);return {id:i.id,cells:[e(p?.name||'—'),e(sku?.name||'—'),String(i.quantity),e(def('storeInventory','quantity').unit)]};});
  return '<div class="pc-store">'+head+panel('门店库存',['商品名称','商品规格','门店库存','单位'],rows,'store-inventory-'+store.id)+'</div>';
 }
 const allowed=allowedCustomers(role,db),rows=shop.appointments.filter(a=>a.storeId===store.id&&allowed.has(a.customerId)).map(a=>({id:a.id,customerId:a.customerId,cells:[e(a.id),e(clientName(db,a.customerId)),e(a.productName),display(a.appointmentAt),String(a.quantity),display(a.arrivedAt),display(a.leftAt),badge(a.status,a.status==='待到店'?'orange':a.status==='已取消'?'gray':''),action('查看','detail',a.id)+' '+(a.status==='待到店'?action('登记到店','arrive',a.id):a.status==='服务中'?action('登记离店','leave',a.id):'')]}));
 return '<div class="pc-store">'+head+panel('预约列表',['预约编号','客户','预约项目','预约时间','预约数量','到店时间','离店时间','预约状态','操作'],rows,'store-appointments-'+store.id,true)+'</div>';
}
function currentAppointment(role,db,id){const shop=ensureStores(db),allowed=allowedCustomers(role,db),a=shop.appointments.find(a=>a.id===id&&allowed.has(a.customerId));if(!a)throw Error('预约不在当前服务范围');return a;}
export function pcStoreAction(act,b,role){
 access(role);const db=load(),shop=ensureStores(db),id=b.dataset.id;
 if(act==='pc-store-rename'){const store=shop.stores.find(s=>s.id===id);if(!store)throw Error('未找到门店');modal('修改门店名称',form('a-store-name',markBusinessFields(hidden('id',id)+field(def('store','name').label,'name',store.name,'text',{required:true}),'store',[['id','门店标识'],['name','门店名称']],key=>({actualStore:'db.pcCommerce.stores',sourceKind:'store-projection',valuePath:'store.'+key})),'保存名称'));return;}
 const a=currentAppointment(role,db,id);
 if(act==='pc-store-detail'){
  const fields=['id','customerId','storeId','productName','appointmentAt','quantity','arrivedAt','leftAt','status','orderId','remark'];
  modal('预约详情','<div class="pc-store-detail"><table class="pc-detail-table" data-ui-detail><thead><tr><th>记录项目</th><th>记录内容</th></tr></thead><tbody>'+fields.map(key=>'<tr><td>'+e(def('appointment',key).label)+'</td><td>'+(key==='customerId'?e(clientName(db,a.customerId)):key==='storeId'?e(shop.stores.find(s=>s.id===a.storeId)?.name||'—'):display(a[key]))+'</td></tr>').join('')+'</tbody></table></div>');return;
 }
 if(['pc-store-arrive','pc-store-leave'].includes(act)){
  const arrive=act==='pc-store-arrive';if(a.status!==(arrive?'待到店':'服务中'))throw Error('预约状态已变化，请刷新列表');
  const time=String(arrive?a.appointmentAt:a.arrivedAt||a.appointmentAt).replace(' ','T').slice(0,16);
  modal(arrive?'登记到店':'登记离店',form('a-store-visit',hidden('id',id)+hidden('visit',arrive?'arrive':'leave')+'<p class="pc-store-muted">'+e(clientName(db,a.customerId))+' · '+e(a.productName)+'</p>'+markBusinessFields(field(def('appointment',arrive?'arrivedAt':'leftAt').label,'time',time,'datetime-local',{required:true}),'appointment', [['time',def('appointment',arrive?'arrivedAt':'leftAt').label,'datetime-local']],{actualStore:'db.pcCommerce.appointments',sourceKind:'appointment-visit-time-input',valuePath:'appointment.'+(arrive?'arrivedAt':'leftAt')}).replace('data-field-key="appointment.time"','data-field-key="appointment.'+(arrive?'arrivedAt':'leftAt')+'"'),'确认登记'));return;
 }
 throw Error('未找到门店操作');
}
export function pcStoreForm(name,v,role){
 access(role);const db=load();ensureStores(db);
 if(name==='a-store-name')renameStore(db,v.id,v.name);
 else if(name==='a-store-visit'){
  const a=currentAppointment(role,db,v.id);if(!v.time)throw Error('请填写到店或离店时间');
  if(v.visit==='arrive'){if(a.status!=='待到店')throw Error('预约状态已变化');updateAppointment(db,{id:a.id,status:'服务中',arrivedAt:v.time});}
  else if(v.visit==='leave'){if(a.status!=='服务中')throw Error('预约状态已变化');updateAppointment(db,{id:a.id,status:'已完成',leftAt:v.time});}
  else throw Error('未找到登记类型');
 }else throw Error('未找到门店表单');
 save(db);closeModal();toast(name==='a-store-name'?'门店名称已更新':'预约记录已更新');
}
