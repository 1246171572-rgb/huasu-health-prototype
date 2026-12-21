import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {recordCommerceDelivery,handleCommerceAftersale} from './commerce-fulfillment-model.mjs?v=20261028c';
import {catalogPanel,catalogProductRows,catalogCategoryPanel,catalogAction,catalogForm} from './commerce-catalog-ui.mjs?v=20261028c';
import {ensureCommerce,saveCommerceProduct,adjustCommerceStock} from './pc-commerce-model.mjs?v=20261028c';
import {load,save} from './store.mjs';
import {e,btn,badge,field,select,form,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {authorizedPatients,roleActive} from './workflows.mjs?v=20261028c';
import {getClientArchiveValue} from './pc-indicator-fields.mjs';

// Commerce metadata is independent of customer health indicators.
export const PC_COMMERCE_FIELDS=[
 {entity:'product',key:'id',label:'商品编号',type:'text'},
 {entity:'product',key:'name',label:'商品名称',type:'text'},
 {entity:'product',key:'kind',label:'商品类型',type:'select',options:[['physical','实物商品'],['virtual','虚拟服务']]},
 {entity:'product',key:'status',label:'上架状态',type:'select',options:['上架','下架']},
 {entity:'product',key:'medicalGrade',label:'服务性质',type:'boolean'},
 {entity:'product',key:'description',label:'商品说明',type:'text'},
 {entity:'sku',key:'id',label:'规格编号',type:'text'},
 {entity:'sku',key:'name',label:'规格名称',type:'text'},
 {entity:'sku',key:'price',label:'销售单价',type:'number',unit:'元'},
 {entity:'sku',key:'stock',label:'库存数量',type:'number',unit:'件'},
 {entity:'stockAdjustment',key:'reason',label:'调整说明',type:'text'},
 {entity:'order',key:'id',label:'订单号',type:'text'},
 {entity:'order',key:'customerId',label:'客户',type:'text'},
 {entity:'order',key:'createdAt',label:'下单时间',type:'text'},
 {entity:'order',key:'totalAmount',label:'订单金额',type:'number',unit:'元'},
 {entity:'order',key:'paymentStatus',label:'支付状态',type:'select',options:['已付款','待付款']},
 {entity:'order',key:'deliveryMethod',label:'交付方式',type:'select',options:['快递发货','门店自提','服务使用']},
 {entity:'order',key:'fulfillmentStatus',label:'履约状态',type:'text'},
 {entity:'orderItem',key:'id',label:'订单商品记录号',type:'text'},
 {entity:'orderItem',key:'productId',label:'商品',type:'text'},
 {entity:'orderItem',key:'skuId',label:'规格',type:'text'},
 {entity:'orderItem',key:'quantity',label:'购买数量',type:'number'},
 {entity:'orderItem',key:'unitPrice',label:'购买单价',type:'number',unit:'元'},
 {entity:'orderItem',key:'amount',label:'商品金额',type:'number',unit:'元'},
 {entity:'voucher',key:'id',label:'权益记录号',type:'text'},
 {entity:'voucher',key:'customerId',label:'权益所属客户',type:'text'},
 {entity:'voucher',key:'orderId',label:'权益关联订单',type:'text'},
 {entity:'voucher',key:'orderItemId',label:'权益关联订单商品',type:'text'},
 {entity:'voucher',key:'productName',label:'权益项目名称',type:'text'},
 {entity:'voucher',key:'code',label:'权益券码',type:'text'},
 {entity:'voucher',key:'quantity',label:'权益数量',type:'number'},
 {entity:'voucher',key:'status',label:'权益状态',type:'text'},
 {entity:'delivery',key:'carrier',label:'物流公司',type:'text'},
 {entity:'delivery',key:'trackingNo',label:'物流单号',type:'text'},
 {entity:'delivery',key:'recipient',label:'收货人',type:'text'},
 {entity:'delivery',key:'phone',label:'联系电话',type:'text'},
 {entity:'delivery',key:'address',label:'收货地址',type:'text'},
 {entity:'delivery',key:'store',label:'自提门店',type:'text'},
 {entity:'aftersale',key:'id',label:'售后单号',type:'text'},
 {entity:'aftersale',key:'orderId',label:'关联订单',type:'text'},
 {entity:'aftersale',key:'customerId',label:'申请客户',type:'text'},
 {entity:'aftersale',key:'productName',label:'售后商品',type:'text'},
 {entity:'aftersale',key:'quantity',label:'售后数量',type:'number'},
 {entity:'aftersale',key:'reason',label:'申请原因',type:'text'},
 {entity:'aftersale',key:'requestedAmount',label:'申请退款金额',type:'number',unit:'元'},
 {entity:'aftersale',key:'status',label:'售后状态',type:'text'},
 {entity:'aftersale',key:'createdAt',label:'申请时间',type:'text'},
 {entity:'aftersale',key:'handlingResult',label:'处理记录',type:'text'}
];
const definition=(entity,key)=>PC_COMMERCE_FIELDS.find(f=>f.entity===entity&&f.key===key);
const label=(entity,key)=>definition(entity,key).label;
const price=value=>'¥'+Number(value||0).toFixed(2);
const kindName=value=>value==='virtual'?'虚拟服务':'实物商品';
const hidden=(key,value)=>'<input type="hidden" name="'+e(key)+'" value="'+e(value)+'">';
const button=(text,action,id,cls='text-button')=>btn(text,'pc-commerce-'+action,cls,'data-id="'+e(id)+'"');
const title=(name,action='')=>'<div class="pc-title"><h1>'+e(name)+'</h1><div class="inline-actions">'+action+'</div></div>';
const cells=(headings,rows,id,detail=false)=>'<div class="table-wrap"><table class="pc-standard-list" '+(detail?'data-ui-detail':(['commerce-orders','commerce-aftersales'].includes(id)?'data-ui-customer-columns ':'')+'data-ui-list="'+e(id)+'"')+'><thead><tr>'+headings.map((h,i)=>'<th '+(i===headings.length-1&&!detail?'data-ui-operation':'')+(/金额|单价|库存|数量/.test(h)?' data-ui-number':'')+(/状态/.test(h)?' data-ui-status':'')+'>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr data-row-key="'+e(row.id)+'"'+(row.customerId?' data-ui-customer-id="'+e(row.customerId)+'"':'')+'>'+row.cells.map((cell,i)=>'<td '+(i===headings.length-1&&!detail?'data-ui-operation':'')+'>'+cell+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headings.length+'" class="pc-commerce-empty">暂无记录</td></tr>')+'</tbody></table></div>';
const panel=(name,headings,rows,id)=>'<section class="card pc-list-section"><div class="pc-list-toolbar"><h3>'+e(name)+' <span class="pc-commerce-count">'+rows.length+'</span></h3></div>'+cells(headings,rows,id)+'</section>';
function access(role){if(!['manager','admin'].includes(role)||!roleActive(role))throw Error('请先登录工作人员账号');}
function permittedCustomerIds(role,db){return new Set((role==='admin'?db.patients:authorizedPatients('manager')).map(p=>p.id));}
function customerName(db,id,fallback=''){const p=db.patients.find(p=>p.id===id);return p?String(p.name||getClientArchiveValue(p,'acfld_1594f07940ca')||'').trim()||'姓名待补充':String(fallback||'').trim()||'未关联客户';}
function ordersFor(role,db,shop){const allowed=permittedCustomerIds(role,db);return shop.orders.filter(order=>allowed.has(order.customerId));}
function delivery(order){return order.deliveryMethod||(order.items.every(item=>item.kind==='virtual')?'服务使用':'快递发货');}
function status(order){return order.fulfillmentStatus||(order.paymentStatus==='待付款'?'待付款':delivery(order)==='门店自提'?'待提货':delivery(order)==='服务使用'?'待使用':'待发货');}
export function renderPcCommerce(route,role,db){
 const path=route.split('?')[0];if(!path.startsWith('commerce'))return null;
 access(role);const shop=ensureCommerce(db);let content;
 if(path.startsWith('commerce/categories')){content=title('商品类型')+catalogCategoryPanel(shop,path.endsWith('/package')?'package':'single');
 }else if(path==='commerce/products'||path==='commerce/packages'){
  const type=path==='commerce/packages'?'package':'single';
  content=title(type==='package'?'套餐管理':'单品管理')+catalogPanel(shop,type)+catalogProductRows(shop,type);
 }else if(path==='commerce/inventory'){
  const rows=shop.products.filter(p=>p.kind==='physical'&&p.saleType!=='package').flatMap(p=>p.skus.map(s=>({id:s.id,cells:[e(p.name),e(s.name),e(s.id),String(s.stock),badge(s.stock===0?'无库存':s.stock<10?'库存不足':'库存正常'),button('调整库存','stock',p.id+'|'+s.id)]})));
  content=title('库存')+panel('实物商品库存',[label('product','name'),label('sku','name'),label('sku','id'),label('sku','stock'),'库存状态','操作'],rows,'commerce-inventory');
 }else if(path==='commerce/aftersales'){
  const allowed=permittedCustomerIds(role,db);
  const rows=(shop.aftersales||[]).filter(a=>allowed.has(a.customerId)).map(a=>({id:a.id,customerId:a.customerId,cells:[e(a.id),e(a.orderId),e(customerName(db,a.customerId)),e(a.productName),price(a.requestedAmount),badge(a.status),e(a.createdAt),button('查看详情','aftersale',a.id)]}));
  content=title('售后列表')+panel('售后申请',[label('aftersale','id'),label('aftersale','orderId'),label('aftersale','customerId'),label('aftersale','productName'),label('aftersale','requestedAmount'),label('aftersale','status'),label('aftersale','createdAt'),'操作'],rows,'commerce-aftersales');
 }else{
  const rows=ordersFor(role,db,shop).map(o=>({id:o.id,customerId:o.customerId,cells:[button(o.id,'order',o.id),'<strong>'+e(customerName(db,o.customerId,o.customerName))+'</strong>',o.items.map(i=>e(i.productName)+' × '+i.quantity).join('<br>'),price(o.totalAmount),badge(o.paymentStatus),e(delivery(o)),badge(status(o)),e(o.createdAt),button('查看详情','order',o.id)]}));
  content=title('订单列表')+panel('订单列表',[label('order','id'),label('order','customerId'),'购买商品',label('order','totalAmount'),label('order','paymentStatus'),label('order','deliveryMethod'),label('order','fulfillmentStatus'),label('order','createdAt'),'操作'],rows,'commerce-orders');
 }
 return '<div class="pc-commerce">'+content+'</div>';
}
function skuRow(s={},index=0){return '<tr data-commerce-sku><td>'+hidden('skuId'+index,s.id||'')+'<input name="skuName'+index+'" aria-label="规格名称 '+(index+1)+'" value="'+e(s.name||'')+'" placeholder="例如：单次 / 500mL"></td><td><input type="number" min="0" step="0.01" name="skuPrice'+index+'" aria-label="销售单价 '+(index+1)+'" value="'+e(s.price??'')+'" placeholder="0.00"> 元</td></tr>';}
function editProduct(p){
 const kind=definition('product','kind'),state=definition('product','status');
 modal(p?'编辑商品':'新增商品','<div class="pc-commerce">'+form('a-commerce-product',hidden('id',p?.id||'')+'<div class="pc-commerce-form-grid">'+field(label('product','name'),'name',p?.name||'','text',{required:true})+select(kind.label,'kind',kind.options,p?.kind||'physical')+select(state.label,'status',state.options,p?.status||'下架')+'</div>'+field(label('product','description'),'description',p?.description||'','textarea')+'<div class="pc-commerce-section"><h3>商品规格</h3>'+btn('添加规格','pc-commerce-sku-add','secondary')+'</div><div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr><th>规格名称</th><th>销售单价</th></tr></thead><tbody id="pc-commerce-skus">'+(p?.skus||[{}]).map(skuRow).join('')+'</tbody></table></div>','保存商品')+'</div>');
}
function showOrder(order,db,shop){
 const vouchers=(shop.vouchers||[]).filter(v=>v.orderId===order.id),d=order.delivery||{},lines=[...order.items.map(item=>({id:'item:'+item.id,kind:'商品',name:item.productName,spec:item.skuName,quantity:item.quantity,unitPrice:item.unitPrice,amount:item.amount,status:status(order)})),...vouchers.map(voucher=>({id:'voucher:'+voucher.id,kind:'权益',name:voucher.productName||order.items.find(i=>i.id===voucher.orderItemId)?.productName||'—',spec:voucher.code,quantity:voucher.quantity,status:voucher.status}))];
 const filters=[{key:'kind',label:'明细分类',options:[['','全部'],['商品','商品'],['权益','权益']]}];
 const list='<section class="card pc-list-section"><div class="pc-list-toolbar"><h3>订单商品与权益</h3><span class="small">共'+lines.length+'条</span></div><div class="table-wrap"><table class="pc-standard-list" data-ui-customer-scoped data-ui-list="order-all-lines" data-ui-filters="'+e(JSON.stringify(filters))+'"><thead><tr>'+['明细分类','商品／权益项目','规格／券码','数量','购买单价','商品金额','状态'].map(label=>'<th>'+label+'</th>').join('')+'</tr></thead><tbody>'+lines.map(row=>'<tr data-row-key="'+e(row.id)+'" data-ui-customer-id="'+e(order.customerId)+'" data-ui-filter-values="'+e(JSON.stringify({kind:row.kind}))+'"><td>'+e(row.kind)+'</td><td>'+e(row.name)+'</td><td>'+e(row.spec||'—')+'</td><td>'+e(row.quantity)+'</td><td>'+(row.unitPrice==null?'—':price(row.unitPrice))+'</td><td>'+(row.amount==null?'—':price(row.amount))+'</td><td>'+badge(row.status)+'</td></tr>').join('')+'</tbody></table></div></section>';
 const meta=[['订单号',order.id],['客户',customerName(db,order.customerId,order.customerName)],['下单时间',order.createdAt],['支付状态',order.paymentStatus],['交付方式',delivery(order)],['履约状态',status(order)],['收货人',d.recipient],['联系电话',d.phone],['收货地址',d.address],['物流公司',d.carrier],['物流单号',d.trackingNo],['自提门店',d.store]];
 modal('订单详情','<div class="pc-commerce pc-commerce-order"><div class="pc-commerce-meta">'+meta.map(([name,value])=>'<div><span>'+e(name)+'</span>'+e(value||'—')+'</div>').join('')+'</div>'+list+'<div class="pc-commerce-total">订单合计 <strong>'+price(order.totalAmount)+'</strong></div><details data-ui-detail><summary>购买时组成快照</summary><pre>'+e(JSON.stringify(order.salesItems||order.items,null,2))+'</pre></details><div class="inline-actions mt"><a class="text-button" href="#client/'+e(order.customerId)+'/overview" data-act="pc-commerce-client" data-id="'+e(order.customerId)+'">客户档案</a></div>'+(order.paymentStatus==='已付款'&&order.items.some(i=>i.kind==='physical')?'<h3>登记实物交付</h3>'+form('a-commerce-fulfill',hidden('orderId',order.id)+select('交付商品','itemId',order.items.filter(i=>i.kind==='physical').map(i=>[i.id,i.productName+' / '+i.skuName]),'')+field('本次数量','quantity',1,'number')+field('物流公司','carrier','','text')+field('物流单号','trackingNo','','text'),'保存交付记录'):'')+'</div>');
 enhancePcUi(document.querySelector('#modal-root'));
}

export function pcCommerceAction(act,b,role){
 access(role);const db=load(),shop=ensureCommerce(db),id=b.dataset.id;
 if(act.startsWith('pc-commerce-catalog-')){const result=catalogAction(act.slice(20),b,shop);if(result==='saved'){save(db);closeModal();toast('配置已更新');}return;}
 if(act==='pc-commerce-product-edit'){const p=id?shop.products.find(p=>p.id===id):null;if(id&&!p)throw Error('未找到商品');editProduct(p);return;}
 if(act==='pc-commerce-product-toggle'){const p=shop.products.find(p=>p.id===id);if(!p)throw Error('未找到商品');saveCommerceProduct(db,{...p,status:p.status==='上架'?'下架':'上架'});save(db);toast('商品状态已更新');return;}
 if(act==='pc-commerce-sku-add'){const rows=document.querySelector('#pc-commerce-skus');if(rows)rows.insertAdjacentHTML('beforeend',skuRow({},rows.children.length));return;}
 if(act==='pc-commerce-stock'){const [pid,sid]=id.split('|'),p=shop.products.find(p=>p.id===pid&&p.kind==='physical'),s=p?.skus.find(s=>s.id===sid);if(!s)throw Error('未找到实物商品规格');modal('调整库存','<div class="pc-commerce">'+form('a-commerce-stock',hidden('productId',pid)+hidden('skuId',sid)+'<p class="pc-commerce-muted">'+e(p.name)+' · '+e(s.name)+'</p>'+field(label('sku','stock'),'stock',s.stock,'number',{required:true})+field(label('stockAdjustment','reason'),'reason','','text',{required:true}),'保存库存')+'</div>');return;}
 if(act==='pc-commerce-order'){const o=ordersFor(role,db,shop).find(o=>o.id===id);if(!o)throw Error('订单不在当前服务范围');showOrder(o,db,shop);return;}
 if(act==='pc-commerce-aftersale'){
  const allowed=permittedCustomerIds(role,db),a=(shop.aftersales||[]).find(a=>a.id===id&&allowed.has(a.customerId));if(!a)throw Error('售后申请不在当前服务范围');
  const keys=['id','orderId','customerId','productName','quantity','requestedAmount','reason','status','createdAt','handlingResult'];
  modal('售后详情','<div class="pc-commerce">'+cells(['记录项目','记录内容'],keys.map(key=>({id:key,cells:[e(label('aftersale',key)),key==='requestedAmount'?price(a[key]):key==='customerId'?e(customerName(db,a.customerId)):key==='status'?badge(a[key]):e(a[key]||'—')]})),'aftersale-details',true)+form('a-commerce-aftersale-handle',hidden('id',a.id)+select('处理状态','status',['待处理','待退货','已完成','已驳回','已取消'],a.status)+field('处理说明（不执行真实退款）','handlingResult',a.handlingResult||'','textarea'),'保存处理记录')+button('查看关联订单','order',a.orderId,'secondary mt')+'</div>');return;
 }
 if(act==='pc-commerce-client'){if(!permittedCustomerIds(role,db).has(id))throw Error('客户不在当前服务范围');closeModal();location.hash='client/'+id+'/overview';return;}
 throw Error('未找到商城操作');
}
export function pcCommerceForm(name,v,role,submittedForm){
 access(role);const db=load(),shop=ensureCommerce(db);
 if(name==='a-commerce-fulfill'||name==='a-commerce-aftersale-handle'){const order=name==='a-commerce-fulfill'?shop.orders.find(o=>o.id===v.orderId):shop.orders.find(o=>o.id===shop.aftersales.find(a=>a.id===v.id)?.orderId);if(!order||!permittedCustomerIds(role,db).has(order.customerId))throw Error('无权处理该客户记录');if(name==='a-commerce-fulfill')recordCommerceDelivery(shop,v,role,'2026-10-28');else handleCommerceAftersale(shop,v,role,'2026-10-28');save(db);closeModal();toast('模拟处理记录已保存');return;}
 if(name.startsWith('a-commerce-catalog-')){catalogForm(name.slice(19),v,shop);save(db);closeModal();toast('配置已保存');return;}
 if(name==='a-commerce-product'){
  const old=v.id?shop.products.find(p=>p.id===v.id):null;if(v.id&&!old)throw Error('未找到商品');
  const indices=Object.keys(v).filter(key=>/^skuName\d+$/.test(key)).map(key=>Number(key.slice(7))).sort((a,b)=>a-b);
  const skus=indices.flatMap(i=>!String(v['skuName'+i]||'').trim()&&v['skuPrice'+i]===''?[]:[{id:v['skuId'+i]||undefined,name:v['skuName'+i],price:v['skuPrice'+i],stock:old?.skus.find(s=>s.id===v['skuId'+i])?.stock||0}]);
  saveCommerceProduct(db,{id:v.id||undefined,name:v.name,kind:v.kind,status:v.status,description:v.description,skus});
 }else if(name==='a-commerce-stock')adjustCommerceStock(db,{productId:v.productId,skuId:v.skuId,stock:v.stock,reason:v.reason});
 else throw Error('未找到商城表单');
 save(db);closeModal();toast(name==='a-commerce-product'?'商品已保存':'库存已更新');
}
