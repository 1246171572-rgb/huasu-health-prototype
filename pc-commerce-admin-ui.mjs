import {e,field,select,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {markBusinessFields,businessFieldAttrs} from './pc-business-field-contract.mjs';
import {pcDisplayNumber} from './pc-display-labels.mjs';
import {PC_COMMERCE_ADMIN_KEY,adminProducts,adminCategories,adminColumns,columnProducts,adminPrice,saveAdminProduct,saveAdminCategory,saveAdminColumn,saveAdminRecord,scopedCommerceRows,isMedicalCommerce} from './pc-commerce-admin-model.mjs?v=20261110-shop-display2';

const a=value=>Array.isArray(value)?value:[];
const str=value=>value===undefined||value===null?'':typeof value==='object'?JSON.stringify(value):String(value);
const d=value=>str(value)?e(str(value)):'—';
const number=value=>value?e(pcDisplayNumber(value)):'—';
const identity=(name,id)=>'<strong>'+d(name)+'</strong><small class="block-muted">'+number(id)+'</small>';
const money=value=>value===''||value==null?'—':'¥'+Number(value).toFixed(2);
const allowedImage=url=>/^(https?:|assets\/|\/|data:image\/(?:png|jpeg|webp);)/.test(str(url));
let ctx={},bridge={},routeNow='',refresh=()=>{};
const read=()=>{try{return JSON.parse(localStorage.getItem(PC_COMMERCE_ADMIN_KEY)||'{}');}catch{return {};}};
const write=next=>localStorage.setItem(PC_COMMERCE_ADMIN_KEY,JSON.stringify(next));
const shop=()=>ctx.db?.pcCommerce||{};
const products=()=>adminProducts(shop(),read());
const categories=()=>adminCategories(shop(),read());
const columns=()=>adminColumns(shop(),read(),products(),{patientDefaults:true});
const name=id=>a(ctx.patients).find(p=>p.id===id)?.name||'未关联客户';
const button=(label,action,kind='',id='',cls='text-button')=>'<button type="button" class="'+cls+'" data-shop-action="'+action+'" data-kind="'+e(kind)+'" data-id="'+e(id)+'">'+e(label)+'</button>';
const actions=(kind,id)=>button('详情','view',kind,id)+' '+button('编辑','edit',kind,id)+' '+button('更多','more',kind,id);
const categoryName=id=>categories().find(c=>c.categoryId===id)?.name||'—';
const options=(values)=>[['','全部'],...[...new Set(values.filter(v=>str(v)!==''))].map(value=>[str(value),str(value)])];
const filter=(key,label,values)=>({key,label,options:options(values)});
const refs=(kind)=>bridge.rows(kind);
const scoped=kind=>scopedCommerceRows(refs(kind),ctx.patients);
const attr=(entity,key,label,type='text')=>businessFieldAttrs('commerce.'+entity,key,label,type,{actualStore:'localStorage:'+PC_COMMERCE_ADMIN_KEY+'['+entity+']',sourceKind:'pc-commerce-admin-draft',valuePath:entity+'.'+key});
const picture=p=>allowedImage(p.image)?'<button type="button" class="text-button" data-shop-action="image" data-id="'+e(p.productId)+'"><img class="commerce-product-thumbnail" src="'+e(p.image)+'" alt="'+e(p.name)+'"></button>':'—';
const thumbnail=p=>allowedImage(p.image)?'<img class="commerce-product-thumbnail" src="'+e(p.image)+'" alt="'+e(p.name)+'">':'—';
const componentText=p=>a(p.composition).map(part=>{const product=products().find(q=>q.productId===part.productId),sku=product?.skus.find(s=>s.skuId===part.skuId);return (product?.name||part.productName||'商品资料暂不可用')+(sku?' / '+sku.skuName:'')+' × '+str(part.quantity);}).join('；');

export const PC_ORDER_DELIVERY_LABEL='收货方式／服务交付';
export function pcOrderDeliveryValue(method){
 return ({'门店自提':'到店自提',pickup:'到店自提',delivery:'快递发货'})[method]||method;
}
export function pcOrderDeliveryLabel(method){
 if(['快递发货','门店自提','到店自提','delivery','pickup'].includes(method))return '收货方式';
 if(['服务使用','线下陪诊','service'].includes(method))return '交付方式';
 return PC_ORDER_DELIVERY_LABEL;
}
export const PC_COMMERCE_ADMIN_COLUMNS={
 'commerce/orders':['订单编号','客户','购买商品摘要','订单金额','支付状态',PC_ORDER_DELIVERY_LABEL,'履约状态','下单时间','操作'],
 'commerce/products':['商品图片','商品名称及编号','商品分类','实物／虚拟','规格数量','售价（元）','服务性质','上架状态','操作'],
 'commerce/packages':['套餐图片','套餐名称及编号','商品分类','组成摘要','套餐售价（元）','版本','服务性质','上架状态','操作'],
 'commerce/categories':['分类编号','分类名称','关联单品数','关联套餐数','启用状态','操作'],
 'commerce/display':['栏目名称','展示顺序','关联商品数','显示状态','操作'],
 'commerce/inventory':['库存位置','商品名称及编号','规格名称及编号','库存数量','单位','库存状态','操作'],
 'commerce/aftersales':['售后单号','关联订单','客户','商品及规格','数量','申请退款金额（元）','申请原因摘要','售后状态','申请时间','操作']
};
function table(title,headings,records,id,filters=[],tools='',customer=false){
 const meta=filters.map(f=>({...f,selected:f.selected}));
 return '<section class="card pc-list-section pc-business-list"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(title)+'</h2><span class="pc-list-count">共'+records.length+'条</span></div><div class="inline-actions">'+tools+'</div></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="'+e(id)+'" data-ui-status-filter="off" '+(customer?'data-ui-customer-columns ':'')+'data-ui-filters="'+e(JSON.stringify(meta))+'" aria-label="'+e(title)+'"><thead><tr>'+headings.map(h=>'<th'+(h==='操作'?' data-ui-operation':'')+(/数量|金额|售价|单品数|套餐数|次数|剩余|顺序/.test(h)?' data-ui-number':'')+(/状态/.test(h)?' data-ui-status':'')+'>'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+(records.length?records.map(r=>'<tr data-row-key="'+e(r.id)+'" '+(r.customerId?'data-ui-customer-id="'+e(r.customerId)+'" ':'')+'data-ui-filter-values="'+e(JSON.stringify(r.filters||{}))+'">'+r.cells.map((cell,i)=>'<td'+(headings[i]==='操作'?' data-ui-operation':'')+'>'+cell+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+headings.length+'" class="empty">暂无记录</td></tr>')+'</tbody></table></div></section>';
}
function transactionList(kind,title){
 const rs=scoped(kind),isOrder=kind==='order';
 const filters=isOrder?[filter('payment','支付状态',rs.map(r=>r.paymentStatus)),filter('delivery',PC_ORDER_DELIVERY_LABEL,rs.map(r=>pcOrderDeliveryValue(r.deliveryMethod))),filter('state','履约状态',rs.map(r=>r.fulfillmentStatus))]:[filter('state','售后状态',rs.map(r=>r.status))];
 filters.push({key:'customer',label:'客户',options:[['','全部'],...a(ctx.patients).map(p=>[p.id,(p.name||'姓名待补充')+' · '+pcDisplayNumber(p.id)])]});
 const records=rs.map(r=>({id:r.id,customerId:r.customerId,filters:{payment:r.paymentStatus,delivery:pcOrderDeliveryValue(r.deliveryMethod),state:isOrder?r.fulfillmentStatus:r.status,customer:r.customerId},cells:isOrder?[d(r.orderId),d(name(r.customerId)),d(a(r.items).map(i=>(i.productName||i.name||'')+(i.skuName?' / '+i.skuName:'')+' × '+str(i.quantity)).join('；')),r.healthBeansPaid==null?money(r.totalAmount):d(r.healthBeansPaid+'健康豆'),d(r.paymentStatus),d(pcOrderDeliveryValue(r.deliveryMethod)),d(r.fulfillmentStatus),d(r.createdAt),r.patientCheckout?button('详情','view',kind,r.id):actions(kind,r.id)]:[d(r.aftersaleId),d(r.orderId),d(name(r.customerId)),d([r.productName,r.skuName||r.spec].filter(Boolean).join(' / ')),d(r.quantity),money(r.requestedAmount),d(r.reason),d(r.status),d(r.createdAt),actions(kind,r.id)]}));
 return table(title,PC_COMMERCE_ADMIN_COLUMNS[routeNow.split('?')[0]],records,'shop-'+kind,filters,button('新增','new',kind,'','btn primary'),true);
}
function catalogList(type){
 const ps=products().filter(p=>p.saleType===type),kind=type==='package'?'package':'product',title=type==='package'?'套餐管理':'单品管理';
 const filters=[{key:'category',label:'商品分类',options:[['','全部'],...categories().map(c=>[c.categoryId,c.name])]},filter('kind','实物／虚拟',ps.map(p=>p.kind)),filter('grade','服务性质',ps.map(p=>p.grade)),filter('state','上架状态',ps.map(p=>p.status))];
 const records=ps.map(p=>({id:p.id,filters:{category:p.categoryId,kind:p.kind,grade:p.grade,state:p.status},cells:type==='package'?[picture(p),identity(p.name,p.productId),d(categoryName(p.categoryId)),d(componentText(p)),e(adminPrice(p)),d(p.version),d(p.grade),d(p.status),actions(kind,p.productId)]:[picture(p),identity(p.name,p.productId),d(categoryName(p.categoryId)),d(p.kind),d(p.skus.length),e(adminPrice(p)),d(p.grade),d(p.status),actions(kind,p.productId)]}));
 return table(title,PC_COMMERCE_ADMIN_COLUMNS['commerce/'+(type==='package'?'packages':'products')],records,'shop-'+kind,filters,button('外部入口配置','externals')+button('新增','new',kind,'','btn primary'));
}
function categoryList(){const rs=categories();return table('商品分类',PC_COMMERCE_ADMIN_COLUMNS['commerce/categories'],rs.map(r=>({id:r.id,filters:{state:r.enabled},cells:[number(r.categoryId),d(r.name),d(r.singleCount),d(r.packageCount),d(r.enabled),actions('category',r.id)]})),'shop-category',[filter('state','启用状态',rs.map(r=>r.enabled))],button('新增','new','category','','btn primary'));}
function columnList(){const rs=columns();return table('商城展示配置',PC_COMMERCE_ADMIN_COLUMNS['commerce/display'],rs.map(r=>({id:r.id,filters:{state:r.enabled},cells:[d(r.name),d(r.order),d(a(r.productIds).length),d(r.enabled),actions('column',r.id)]})),'shop-column',[filter('state','显示状态',['显示','隐藏'])],button('新增','new','column','','btn primary'));}
function stockList(){const ps=products(),rs=refs('stock').map(r=>{const p=ps.find(p=>p.productId===r.productId),sku=p?.skus.find(s=>s.skuId===r.skuId);return {...r,productName:p?.name||r.productName,skuName:sku?.skuName||r.skuName,unit:r.unit||sku?.skuUnit||p?.unit||'',locationName:r.locationId==='central'?'总仓':a(shop().stores).find(s=>s.id===r.locationId)?.name||r.locationName||r.locationId};});return table('库存',PC_COMMERCE_ADMIN_COLUMNS['commerce/inventory'],rs.map(r=>({id:r.id,filters:{location:r.locationId,state:r.status},cells:[d(r.locationName),identity(r.productName,r.productId),identity(r.skuName,r.skuId),d(r.quantity),d(r.unit),d(r.status),actions('stock',r.id)]})),'shop-stock',[{key:'location',label:'库存位置',options:[['','全部'],...[...new Map(rs.map(r=>[r.locationId,r.locationName])).entries()]]},filter('state','库存状态',rs.map(r=>r.status))],button('新增','new','stock','','btn primary'));}
const rightsTypes=[['coupon','券配置'],['claim','客户领用'],['usage','逐次使用']];
export const PC_COMMERCE_ADMIN_RIGHTS_COLUMNS={
 all:['记录类型','记录编号','券／服务名称','客户','关联订单','配置次数','总次数','已用次数','剩余次数','使用数量','领用时间','使用时间','有效期开始','有效期结束','服务人员','门店','状态','操作'],
 coupon:['记录类型','记录编号','券／服务名称','客户','关联订单','配置次数','有效期开始','有效期结束','提供方','状态','操作'],
 claim:['记录类型','记录编号','券／服务名称','客户','关联订单','总次数','已用次数','剩余次数','领用时间','有效期开始','有效期结束','状态','操作'],
 usage:['记录类型','记录编号','券／服务名称','客户','关联订单','使用数量','使用时间','服务人员','门店','状态','操作']
};
PC_COMMERCE_ADMIN_COLUMNS['commerce/coupons']=PC_COMMERCE_ADMIN_RIGHTS_COLUMNS.all;
function rightsList(){
 const params=new URLSearchParams(routeNow.split('?')[1]||''),type=params.get('type')||'',rs=rightsTypes.filter(([kind])=>!type||kind===type).flatMap(([kind,label])=>(kind==='coupon'?refs(kind).filter(r=>!r.customerId||scoped(kind).some(q=>q.id===r.id)):scoped(kind)).map(r=>({...r,recordKind:kind,recordLabel:label})));
 const shared=['记录类型','记录编号','券／服务名称','客户','关联订单'],all=['配置次数','总次数','已用次数','剩余次数','使用数量','领用时间','使用时间','有效期开始','有效期结束','服务人员','门店'];
 const extras=type==='coupon'?['配置次数','有效期开始','有效期结束','提供方']:type==='claim'?['总次数','已用次数','剩余次数','领用时间','有效期开始','有效期结束']:type==='usage'?['使用数量','使用时间','服务人员','门店']:all;
 const headings=[...shared,...extras,'状态','操作'];
 const cells=r=>{const values={'配置次数':r.recordKind==='coupon'?r.times:'','总次数':r.recordKind==='claim'?r.total:'','已用次数':r.recordKind==='claim'?r.used:'','剩余次数':r.recordKind==='claim'?r.remaining:'','使用数量':r.recordKind==='usage'?r.quantity:'','领用时间':r.recordKind==='claim'?r.claimedAt:'','使用时间':r.recordKind==='usage'?r.usedAt:'','有效期开始':r.validFrom,'有效期结束':r.validUntil,'服务人员':r.owner,'门店':a(shop().stores).find(s=>s.id===r.storeId)?.name||r.storeId,'提供方':r.provider};return [d(r.recordLabel),number(r.couponId||r.voucherId||r.usageId||r.id),d(r.name||r.productName||r.serviceName),d(r.customerId?name(r.customerId):''),d(r.orderId),...extras.map(k=>d(values[k])),d(r.status),actions(r.recordKind,r.id)];};
 const filters=[{key:'recordType',label:'记录类型',options:[['','全部'],...rightsTypes],selected:type},filter('state','状态',rs.map(r=>r.status)),{key:'customer',label:'客户',options:[['','全部'],...a(ctx.patients).map(p=>[p.id,(p.name||'姓名待补充')+' · '+pcDisplayNumber(p.id)])]}];
 return table('权益券管理',headings,rs.map(r=>({id:r.id,customerId:r.customerId,filters:{recordType:r.recordKind,state:r.status,customer:r.customerId||''},cells:cells(r)})),'shop-rights-'+(type||'all'),filters,button('新增','new-right','','','btn primary'),true);
}
function normalizedRoute(route){return route.startsWith('commerce/categories')?'commerce/categories':route.split('?')[0];}
export function renderCommerceAdmin(route,context,api){
 const path=normalizedRoute(route);if(!path.startsWith('commerce/'))return null;
 ctx=context;bridge=api;routeNow=route;
 const scenes={'commerce/orders':['订单列表',()=>transactionList('order','订单列表')],'commerce/products':['单品管理',()=>catalogList('single')],'commerce/packages':['套餐管理',()=>catalogList('package')],'commerce/categories':['商品分类',categoryList],'commerce/display':['商城展示配置',columnList],'commerce/inventory':['库存',stockList],'commerce/aftersales':['售后列表',()=>transactionList('aftersale','售后列表')],'commerce/coupons':['权益券管理',rightsList]};
 const scene=scenes[path];if(!scene)return null;
 return '<div class="pc-commerce" data-pc-commerce-admin><div class="pc-title"><h1>'+scene[0]+'</h1></div>'+scene[1]()+'</div>';
}

const productLabels={productId:'商品编号',name:'商品名称',mallName:'商城套餐名',categoryId:'商品分类',kind:'商品属性',grade:'服务性质',image:'商品原图地址',source:'原始资料来源',description:'商品说明',unit:'默认销售单位',status:'上架状态',provider:'服务提供方',version:'内容版本',externalEntryId:'关联外部入口',externalUrl:'院方外部入口',standardRefs:'适用标准方案与版本引用',purchaseSnapshot:'购买时组成及权益快照引用',personalServiceRefs:'确认个人方案与逐次服务引用',recommendationType:'适用推荐类别',purchasedExclusion:'已有购买排除引用',kairuisiContent:'凯瑞斯图文介绍引用',kairuisiProductId:'凯瑞斯试剂盒商品引用'};
const sourceLabels={sourceProductName:'产品名',sourceClassification:'分类',coreDescription:'核心功效描述',indications:'使用指征',conditions:'适用病症',contraindications:'使用禁忌',productClassification:'产品分类',usageScenario:'使用场景',purchaseUrl:'购买链接',recommendationPriority:'推荐优先级',notes:'备注'};
const skuLabels={skuId:'规格编号',skuName:'规格名称',skuUnit:'销售单位',price:'销售单价（元）',stock:'库存数量',serviceTimes:'服务次数',validDays:'有效天数',oldPoints:'旧兑换积分配置'};
function input(entity,key,label,value,readonly=false,type='text',choices){
 let html;if(choices&&!readonly)html=select(label,key,choices,value);else html=field(label,key,value??'',type,{readonly});
 return markBusinessFields(html,'commerce.'+entity,[{key,label,type}],()=>({actualStore:'localStorage:'+PC_COMMERCE_ADMIN_KEY+'['+entity+']',sourceKind:'pc-commerce-admin-draft',valuePath:entity+'.'+key}));
}
const wrap=(title,body)=>'<fieldset class="card mb shop-editor-section"><legend>'+e(title)+'</legend>'+body+'</fieldset>';
function skuControls(s,index,readonly=false){return '<tr data-shop-sku="'+index+'">'+Object.entries(skuLabels).map(([key,label])=>'<td>'+(key==='skuId'?'<input type="hidden" name="sku_'+index+'_skuId" value="'+e(s.skuId||'')+'"'+attr('sku','skuId','规格编号')+'>'+number(s.skuId):input('sku',key,label,s[key],readonly,['skuName','skuUnit'].includes(key)?'text':'number').replace('name="'+key+'"','name="sku_'+index+'_'+key+'"'))+'</td>').join('')+'</tr>';}
function specTable(p,readonly){return '<div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr>'+Object.values(skuLabels).map(label=>'<th>'+e(label)+'</th>').join('')+'</tr></thead><tbody data-shop-skus>'+a(p.skus).map((s,i)=>skuControls(s,i,readonly)).join('')+'</tbody></table></div>'+(readonly?'':button('添加规格','add-sku'))+input(p.saleType==='package'?'package':'product','defaultSkuId','默认规格',readonly?p.skus.find(s=>s.skuId===p.defaultSkuId)?.skuName||'':p.defaultSkuId||'',readonly,'text',[['','请选择默认规格'],...a(p.skus).map(s=>[s.skuId,s.skuName])] );}
function componentRow(row={},readonly=false){const p=products().find(p=>p.productId===row.productId),s=p?.skus.find(s=>s.skuId===row.skuId);if(readonly)return '<div class="grid2 mb">'+input('packageComposition','componentProduct','单品规格',(p?.name||'')+' / '+(s?.skuName||''),true)+input('packageComposition','componentQuantity','每套数量',row.quantity,true,'number')+'</div>';return '<div class="grid3 mb" data-shop-component>'+input('packageComposition','componentProduct','单品规格',(row.productId||'')+'|'+(row.skuId||''),false,'text',[['','请选择已有单品规格'],...products().filter(p=>p.saleType==='single').flatMap(p=>p.skus.map(s=>[p.productId+'|'+s.skuId,p.name+' / '+s.skuName]))])+input('packageComposition','componentQuantity','每套数量',row.quantity??'',false,'number')+button('移除','remove-component')+'</div>';}
function productEditor(kind,id,readonly){
 const p=products().find(p=>p.productId===id)||{id:'',productId:'',name:'',saleType:kind==='package'?'package':'single',kind:'虚拟服务',grade:'非医疗级',status:'下架',skus:[],composition:[]},type=p.saleType==='package'?'package':'product';
 const primary=['name',...(type==='package'?['mallName']:[]),'categoryId','kind','grade','status','unit','provider','version','image','description'];
 const choices={categoryId:[['','请选择商品分类'],...categories().map(c=>[c.categoryId,c.name])],kind:[['实物商品','实物商品'],['虚拟服务','虚拟服务']],grade:[['非医疗级','非医疗级'],['医疗级（仅外部院方）','医疗级（仅外部院方）']],status:[['上架','上架'],['下架','下架']],externalEntryId:[['','请选择外部入口'],...refs('external').map(r=>[r.entryId,r.name])],recommendationType:[['','未填写'],['无健康资料通用','无健康资料通用'],['有资料未购相关','有资料未购相关'],['已有购买排除','已有购买排除']]};
 const controls=keys=>'<div class="grid2">'+keys.map(key=>input(type,key,productLabels[key],readonly&&key==='categoryId'?categoryName(p[key]):readonly&&key==='externalEntryId'?refs('external').find(r=>r.entryId===p[key])?.name||p[key]:p[key],readonly||key==='grade'&&isMedicalCommerce(p),key==='description'?'textarea':'text',choices[key])).join('')+'</div>';
 const body=wrap('商品资料',controls(primary))+wrap('商品规格',specTable(p,readonly))+(type==='package'?wrap('包内单品与规格','<div data-shop-components>'+a(p.composition).map(r=>componentRow(r,readonly)).join('')+'</div>'+(readonly?'':button('添加单品','add-component'))):'')+wrap('外部入口',controls(['externalEntryId','externalUrl']))+wrap('其他资料',controls(type==='package'?['standardRefs','purchaseSnapshot','personalServiceRefs']:['source','recommendationType','purchasedExclusion','kairuisiContent','kairuisiProductId']))+(p.sourceFields?wrap('原始商品资料','<div class="grid2">'+Object.entries(p.sourceFields).map(([key,value])=>input(type,key,sourceLabels[key]||key,value,true)).join('')+'</div>'):'');
 editor((readonly?'查看':'编辑')+' · '+(type==='package'?'套餐':'单品'),type,p.productId,body,readonly);
}
function picker(row,readonly,ordered=false){
 const selected=new Set(a(row.productIds)),ps=(ordered?columnProducts(shop(),read()):products()).slice().sort((p,q)=>ordered?Number(!selected.has(p.productId))-Number(!selected.has(q.productId))||Number(row.productOrders?.[p.productId]||0)-Number(row.productOrders?.[q.productId]||0):0);
 return (readonly?'':'<div class="grid3 mb">'+field('搜索商品','pickerSearch','','search')+select('商品分类','pickerCategory',[['','全部'],...categories().map(c=>[c.categoryId,c.name])],'')+select('销售形态','pickerSaleType',[['','全部'],['single','单品'],['package','套餐']],'')+'</div>')+'<div class="table-wrap"><table class="pc-detail-table" data-ui-detail><thead><tr>'+(readonly?'':'<th>选择</th>')+'<th>商品图片</th><th>商品名称</th><th>后台分类</th><th>单品／套餐</th><th>服务性质</th><th>上架状态</th>'+(ordered?'<th>栏目内排序</th>':'')+'</tr></thead><tbody>'+ps.filter(p=>!readonly||selected.has(p.productId)).map(p=>'<tr data-shop-pick data-category="'+e(p.categoryId)+'" data-sale-type="'+p.saleType+'" data-search="'+e(p.name)+'">'+(readonly?'':'<td><input type="checkbox" name="productIds" value="'+e(p.productId)+'" '+(selected.has(p.productId)?'checked':'')+attr(ordered?'column':'category','productIds',ordered?'栏目商品':'类型内商品选择','array<reference>')+' aria-label="选择'+e(p.name)+'"></td>')+'<td>'+thumbnail(p)+'</td><td>'+identity(p.name,p.productId)+'</td><td>'+d(categoryName(p.categoryId))+'</td><td>'+(p.saleType==='package'?'套餐':'单品')+'</td><td>'+d(p.grade)+'</td><td>'+d(p.status)+'</td>'+(ordered?'<td>'+input('column','productOrder_'+p.productId,'栏目内商品顺序',row.productOrders?.[p.productId]??'',readonly,'number')+'</td>':'')+'</tr>').join('')+'</tbody></table></div>'+(readonly?'':button('全选当前结果','pick-all')+' '+button('取消选择当前结果','pick-none'));
}
function categoryEditor(id,readonly){const row=categories().find(c=>c.id===id)||{name:'',enabled:'启用',productIds:[]};editor((readonly?'查看':'编辑')+' · 商品分类','category',id,wrap('商品分类','<div class="grid2">'+input('category','name','分类名称',row.name,readonly)+input('category','enabled','启用状态',row.enabled,readonly,'text',[['启用','启用'],['停用','停用']])+'</div>')+wrap('关联商品',picker(row,readonly)),readonly);}
function columnEditor(id,readonly){const row=columns().find(c=>c.id===id)||{name:'',order:'',enabled:'显示',productIds:[],productOrders:{}};editor((readonly?'查看':'编辑')+' · 商城展示配置','column',id,wrap('栏目资料','<div class="grid3">'+input('column','name','栏目名称',row.name,readonly)+input('column','order','展示顺序',row.order,readonly,'number')+input('column','enabled','显示状态',row.enabled,readonly,'text',[['显示','显示'],['隐藏','隐藏']])+'</div>')+wrap('栏目商品',picker(row,readonly,true)),readonly);}
function editor(title,kind,id,body,readonly){modal(title,'<div class="pc-commerce shop-editor"><form data-shop-form="'+kind+'" data-id="'+e(id||'')+'">'+body+'<div class="form-actions">'+(readonly?'':'<button type="submit" class="btn primary">保存</button>')+button(readonly?'关闭':'取消','close','','','btn secondary')+'</div></form></div>');bind(document.querySelector('#modal-root'));enhancePcUi(document.querySelector('#modal-root'));}
function externalList(){const rs=refs('external');modal('外部入口配置',table('外部入口',['入口名称','提供方','关联商品','外部入口地址','启停状态','操作'],rs.map(r=>({id:r.id,filters:{state:r.enabled},cells:[d(r.name),d(r.provider),d((Array.isArray(r.productIds)?r.productIds:str(r.productIds).split(/[,，、\s]+/)).map(id=>products().find(p=>p.productId===id)?.name||pcDisplayNumber(id)).join('、')),d(r.url),d(r.enabled),actions('external',r.id)]})),'shop-external',[filter('state','启停状态',rs.map(r=>r.enabled))],button('新增','new','external','','btn primary')));bind(document.querySelector('#modal-root'));enhancePcUi(document.querySelector('#modal-root'));}
function open(kind,id,readonly=false){if(['product','package'].includes(kind))productEditor(kind,id,readonly);else if(kind==='category')categoryEditor(id,readonly);else if(kind==='column')columnEditor(id,readonly);else bridge.open(kind,id,'',readonly);}
function bind(root){if(!root)return;
 root.querySelectorAll('[data-shop-action]').forEach(b=>{if(b.dataset.shopBound)return;b.dataset.shopBound='1';b.addEventListener('click',()=>{try{
  const {shopAction:act,kind,id}=b.dataset;
  if(act==='close'){closeModal();return;}
  if(act==='new-right'){modal('新增记录',select('记录类型','rightKind',rightsTypes,'coupon')+button('继续','new-selected-right'));bind(document.querySelector('#modal-root'));return;}
  if(act==='new-selected-right'){open(document.querySelector('[name="rightKind"]').value,'');return;}
  if(act==='externals'){externalList();return;}
  if(act==='image'){const p=products().find(p=>p.productId===id);if(p&&allowedImage(p.image))modal(p.name,'<img class="report-original" src="'+e(p.image)+'" alt="'+e(p.name)+'">');return;}
  if(act==='pick-all'||act==='pick-none'){root.querySelectorAll('[data-shop-pick]').forEach(r=>{if(!r.hidden)r.querySelector('input[type="checkbox"]').checked=act==='pick-all';});return;}
  if(act==='add-sku'){const form=root.querySelector('form[data-shop-form]'),tbody=root.querySelector('[data-shop-skus]'),index=tbody.children.length,skuId='sku-'+Date.now().toString(36)+'-'+index;tbody.insertAdjacentHTML('beforeend',skuControls({skuId},index));const choice=form.querySelector('[name="defaultSkuId"]');choice?.insertAdjacentHTML('beforeend','<option value="'+skuId+'">新规格</option>');enhancePcUi(root);return;}
  if(act==='add-component'){root.querySelector('[data-shop-components]').insertAdjacentHTML('beforeend',componentRow());bind(root);enhancePcUi(root);return;}
  if(act==='remove-component'){b.closest('[data-shop-component]').remove();return;}
  if(act==='more'){if(['order','claim','usage','coupon','stock','aftersale','external'].includes(kind)){bridge.more(kind,id);return;}modal('更多操作','<div class="inline-actions">'+button('详情','view',kind,id)+' '+button('编辑','edit',kind,id)+' '+button('删除','delete',kind,id)+'</div>');bind(document.querySelector('#modal-root'));return;}
  if(act==='delete'){modal('删除记录','<p>确认删除？</p><div class="form-actions">'+button('删除','delete-confirm',kind,id)+button('取消','close')+'</div>');bind(document.querySelector('#modal-root'));return;}
  if(act==='delete-confirm'){const record=kind==='category'?categories().find(r=>r.id===id):kind==='column'?columns().find(r=>r.id===id):products().find(r=>r.productId===id);if(!record)throw Error('未找到记录');write(saveAdminRecord(read(),kind,{...record,deleted:true,...(['product','package'].includes(kind)?{adminProduct:true}:{})}));closeModal();refresh();toast('已删除');return;}
  open(kind,act==='new'?'':id,act==='view');
 }catch(error){toast(error.message);}});});
 const search=root.querySelector('[name="pickerSearch"]'),category=root.querySelector('[name="pickerCategory"]'),sale=root.querySelector('[name="pickerSaleType"]');
 const applyPicker=()=>root.querySelectorAll('[data-shop-pick]').forEach(r=>{r.hidden=!!(search?.value&&!r.dataset.search.toLowerCase().includes(search.value.toLowerCase())||category?.value&&r.dataset.category!==category.value||sale?.value&&r.dataset.saleType!==sale.value);});
 for(const control of [search,category,sale])control?.addEventListener(control===search?'input':'change',applyPicker);
 root.querySelectorAll('form[data-shop-form]').forEach(form=>{if(form.dataset.shopBound)return;form.dataset.shopBound='1';form.addEventListener('submit',event=>{event.preventDefault();try{
  const kind=form.dataset.shopForm,id=form.dataset.id,values=new FormData(form),drafts=read(),token=Date.now().toString(36),get=key=>str(values.get(key));let next;
  if(kind==='product'||kind==='package'){
   const old=products().find(p=>p.productId===id),productId=old?.productId||'catalog-'+token,patch={productId,saleType:kind==='package'?'package':'single'};
   for(const key of Object.keys(productLabels))if(values.has(key))patch[key]=get(key);
   patch.defaultSkuId=get('defaultSkuId');patch.skus=[...form.querySelectorAll('[data-shop-sku]')].map((row,i)=>{const skuId=get('sku_'+i+'_skuId'),previous=old?.skus.find(s=>s.skuId===skuId)||{};return {...previous,...Object.fromEntries(Object.keys(skuLabels).map(key=>[key,get('sku_'+i+'_'+key)]))};});
   if(kind==='package')patch.composition=[...form.querySelectorAll('[data-shop-component]')].map(row=>{const [productId,skuId]=row.querySelector('[name="componentProduct"]').value.split('|');return {...a(old?.composition).find(part=>part.productId===productId&&part.skuId===skuId),productId,skuId,quantity:row.querySelector('[name="componentQuantity"]').value};});
   if(old?.sourceFields)patch.sourceFields={...old.sourceFields,...Object.fromEntries(Object.keys(old.sourceFields).map(key=>[key,values.has(key)?get(key):old.sourceFields[key]]))};
   next=saveAdminProduct(drafts,old,patch,products());
  }else if(kind==='category'){
   const old=categories().find(c=>c.id===id),categoryId=old?.categoryId||'category-'+token;
   next=saveAdminCategory(drafts,{...old,id:old?.id||categoryId,categoryId,name:get('name'),enabled:get('enabled'),productIds:values.getAll('productIds')},products());
  }else{
   const old=columns().find(c=>c.id===id),columnId=old?.columnId||'column-'+token,renderedIds=new Set([...form.querySelectorAll('[name="productIds"]')].map(node=>node.value)),productIds=[...values.getAll('productIds'),...a(old?.productIds).filter(id=>!renderedIds.has(id))],productOrders={...old?.productOrders};
   for(const productId of productIds)productOrders[productId]=get('productOrder_'+productId);
   next=saveAdminColumn(drafts,{...old,id:old?.id||'column:'+columnId,columnId,name:get('name'),order:get('order'),enabled:get('enabled'),productIds,productOrders});
  }
  write(next);closeModal();refresh();toast('已保存');
 }catch(error){toast(error.message);}});});
}
export function mountCommerceAdmin(root,route,context,api,onRefresh){
 if(!root.querySelector('[data-pc-commerce-admin]'))return false;
 ctx=context;bridge=api;routeNow=route;refresh=onRefresh;bind(root);
 const type=root.querySelector('select[data-ui-filter-key="recordType"]');
 if(type&&route.split('?')[0]==='commerce/coupons'){const selected=new URLSearchParams(route.split('?')[1]||'').get('type')||'';if(type.value!==selected){type.value=selected;type.dispatchEvent(new Event('change',{bubbles:true}));}}
 if(type&&route.split('?')[0]==='commerce/coupons'&&!type.dataset.shopTypeBound){type.dataset.shopTypeBound='1';type.addEventListener('change',()=>{const params=new URLSearchParams(location.hash.split('?')[1]||'');type.value?params.set('type',type.value):params.delete('type');location.hash='commerce/coupons'+(params.size?'?'+params:'');});}
 if(type)root.querySelector('[data-ui-control="reset"]')?.addEventListener('click',()=>{if(location.hash.includes('?'))location.hash='commerce/coupons';});
 return true;
}
