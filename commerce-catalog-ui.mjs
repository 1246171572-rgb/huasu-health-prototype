import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {e,field,select,form,modal,btn,closeModal,toast} from './ui.mjs?v=20261028c';
import {load} from './store.mjs';
import {ensureCommerce} from './pc-commerce-model.mjs?v=20261028c';
import {visibleCatalogProducts,isExternalSourceProduct} from './commerce-excel-prototype.mjs?v=20261028c';
import {SOURCE_FIELDS,componentRows as originalComponentRows,commerceTemplates,saveCatalogProduct,savePlanCommerce,saveCombinationRule} from './commerce-catalog-model.mjs?v=20261028c';
import {catalogProductView,catalogSkuUnit,categoryApplies,catalogCategoryProducts} from './commerce-product-view.mjs';
import {SHOP_REFERENCE_VERSION} from './commerce-shop-snapshot.mjs';
const componentRows=(shop,product)=>originalComponentRows(shop,product).map(row=>({...row,product:row.product?catalogProductView(row.product):row.product}));
let typeFilter='all',lastCatalogType='';
const rels=[['package','绑定套餐'],['optional','可选单品'],['discourage','不推荐'],['block','不可购买']];
const action=(label,act,id='')=>btn(label,'pc-commerce-catalog-'+act,'secondary',`data-id="${e(id)}"`);
const h=(k,v)=>`<input type="hidden" name="${k}" value="${e(v||'')}">`;
const priceLabel=p=>{const values=(p.skus||[]).map(s=>s.price).filter(v=>v!==''&&v!==null&&v!==undefined&&Number.isFinite(Number(v))).map(Number);return values.length?'¥'+Math.min(...values).toFixed(2):'待配置';};
const pointsLabel=p=>{const values=(p.skus||[]).map(s=>s.pointsPrice).filter(v=>v!==''&&v!==null&&v!==undefined&&Number.isFinite(Number(v))).map(Number);return values.length?Math.min(...values)+'积分':'—';};
const componentCounts=c=>({quantity:c.quantityPending||c.quantity===null||c.quantity===undefined||c.quantity===''?null:Number(c.quantity)});
const componentAmount=c=>{const q=componentCounts(c).quantity;return q===null?'数量待配置':'× '+q;};
const productOptions=s=>visibleCatalogProducts(s).map(p=>[p.id,p.name+(p.saleType==='package'?'（套餐）':'')+(p.medicalGrade?'（外部医疗）':'')]);
export function catalogNavigation(){return '';}

export function catalogCategoryPanel(shop,saleType='single'){
 const rows=shop.categories.filter(category=>categoryApplies(category,saleType));
 return catalogNavigation('categories')+`<section class="card"><nav class="commerce-type-tabs" aria-label="类型适用对象"><a href="#commerce/categories/single" class="${saleType==='single'?'active':''}">单品类型（${shop.categories.filter(c=>c.saleType==='single').length}）</a><a href="#commerce/categories/package" class="${saleType==='package'?'active':''}">套餐类型（${shop.categories.filter(c=>c.saleType==='package').length}）</a></nav><div class="commerce-manage-toolbar"><h3>${saleType==='single'?'单品':'套餐'}类型 <span class="pc-commerce-count">${rows.length}项</span></h3>${action('新增类型','category-new',saleType)}</div><div class="table-wrap"><table class="pc-standard-list" data-ui-list><thead><tr><th>类型名称</th><th>适用对象</th><th>商品数（SPU）</th><th>规格数（SKU）</th><th>状态</th><th>操作</th></tr></thead><tbody>${rows.map(category=>{const products=catalogCategoryProducts(shop,category.id,saleType);return `<tr data-row-key="${e(category.id)}"><td>${e(category.name)}</td><td>${saleType==='single'?'单品':'套餐'}</td><td>${products.length}</td><td>${products.reduce((count,product)=>count+(product.skus||[]).length,0)}</td><td>${category.enabled?'启用':'停用'}</td><td><div class="inline-actions">${action('配置商品','category-members',category.id+'|'+saleType)}${action('编辑','category-edit',category.id+'|'+saleType)}</div></td></tr>`;}).join('')||'<tr><td colspan="6">暂无商品类型</td></tr>'}</tbody></table></div></section>`;
}
function categoryEditor(shop,id='',saleType='single'){
 const category=shop.categories.find(row=>row.id===id)||{};
 modal(id?'编辑类型':'新增类型','<div class="pc-commerce">'+form('a-commerce-catalog-category',h('id',id)+field('类型名称','name',category.name||'','text',{required:true})+select('适用对象','saleType',[['single','单品'],['package','套餐']],category.saleType||saleType)+select('状态','enabled',[['true','启用'],['false','停用']],String(category.enabled!==false)),'保存类型')+'</div>');
}
function categoryMembers(shop,id,saleType){
 const category=shop.categories.find(row=>row.id===id);if(!category)throw Error('未找到商品类型');
 const products=visibleCatalogProducts(shop,saleType).map(catalogProductView);
 const rows=products.map(product=>`<details class="commerce-type-member"><summary><label><input type="checkbox" name="member-${e(product.id)}" ${product.categoryId===id?'checked':''}><strong>${e(product.name)}</strong></label><span>SPU ${e(product.id)}</span><span>${(product.skus||[]).length}个规格</span></summary><div class="table-wrap"><table class="pc-detail-table"><thead><tr><th>SKU编码</th><th>规格名称</th><th>单位</th><th>售价（元）</th><th>兑换积分</th></tr></thead><tbody>${(product.skus||[]).map(sku=>`<tr><td>${e(sku.id)}</td><td>${e(sku.name)}</td><td>${e(catalogSkuUnit(product,sku))}</td><td>¥${Number(sku.price).toFixed(2)}</td><td>${e(sku.pointsPrice??'—')}</td></tr>`).join('')||'<tr><td colspan="5">尚未配置规格</td></tr>'}</tbody></table></div></details>`).join('');
 modal(category.name+' · 配置'+(saleType==='single'?'单品':'套餐'),'<div class="pc-commerce">'+form('a-commerce-catalog-category-members',h('id',id)+h('saleType',saleType)+rows,'保存配置')+'</div>');
}
function skuEditorRow(sku,index,product,packaged=false){
 return `<tr>${'<td>'+h('skuId'+index,sku.id)+field('规格名称','skuName'+index,sku.name||'','text')+'</td>'}<td>${field('销售单位','skuUnit'+index,sku.unit||product.unit||'','text',{placeholder:'如：台、盒、桶、次、套'})}</td><td>${field('售价（元）','skuPrice'+index,sku.price??'','number')}${h('skuCount'+index,sku.serviceCount||1)}${h('skuDays'+index,sku.validDays||'')}</td><td>${field('兑换积分','skuPoints'+index,sku.pointsPrice??'','number',{placeholder:'不填则不参与积分兑换'})}</td></tr>`;
}
export function catalogPanel(shop,saleType='single'){
 const packaged=saleType==='package';
 return catalogNavigation(saleType)+`<section class="card"><div class="commerce-manage-toolbar"><h3>${packaged?'套餐管理':'单品管理'}</h3>${action(packaged?'新增套餐':'新增单品',packaged?'edit-package':'edit')}</div><details class="commerce-source-details"><summary>更多资料与设置</summary><div class="inline-actions mt">${action('原始商品库（22项）','sources')}${action('标准方案关联与既有规则','rules')}</div></details></section>`;
}
export function catalogProductRows(shop,saleType='single'){
 if(lastCatalogType!==saleType){typeFilter='all';lastCatalogType=saleType;}
 const packaged=saleType==='package',all=visibleCatalogProducts(shop,saleType).map(catalogProductView),visible=all.filter(p=>typeFilter==='all'||p.categoryId===typeFilter);
 return `<section class="card"><div class="commerce-manage-toolbar"><h3>${packaged?'套餐列表':'单品列表'} <span class="pc-commerce-count">${all.length}项</span></h3><div class="inline-actions">${action('全部类型','type-filter','all')}${shop.categories.filter(c=>all.some(p=>p.categoryId===c.id)).map(c=>action(c.name+' · '+all.filter(p=>p.categoryId===c.id).length+'项','type-filter',c.id)).join('')}</div></div><div class="table-wrap"><table class="pc-standard-list commerce-product-list" data-ui-list><thead><tr><th>商品图片</th><th>${packaged?'套餐名称':'单品名称'}（SPU）</th>${packaged?'<th>商城套餐名</th>':''}<th>商品类型</th><th>${packaged?'包含单品':'规格（SKU）'}</th><th>单位</th><th>售价（元）</th><th>兑换积分</th><th>状态</th><th>操作</th></tr></thead><tbody>${visible.map(p=>`<tr data-row-key="${e(p.id)}"><td>${p.coverImage?`<img class="commerce-product-thumbnail" src="${e(p.coverImage)}" alt="${e(p.name)}" loading="lazy">`:'—'}</td><td><strong>${e(p.name)}</strong><small class="commerce-product-code">${e(p.id)}</small>${p.catalogReference?.mock?'<small class="commerce-product-code">示例商品</small>':''}${p.medicalGrade?'<small class="commerce-product-code">外部院方项目</small>':''}</td>${packaged?`<td>${e(p.mallPackageName||'待配置')}</td>`:''}<td>${e(shop.categories.find(c=>c.id===p.categoryId)?.name||'待分类')}</td><td>${packaged?componentRows(shop,p).map(c=>e(c.product?.name||'已失效')+' · '+e(c.sku?.name||c.product?.pendingSkuName||'规格待配置')+' '+componentAmount(c)).join('<br>')||'尚未添加单品':(p.skus||[]).map(s=>`<span class="commerce-sku-line">${e(s.name)}<small>${e(s.id)}</small></span>`).join('')||'待配置'}</td><td>${e(p.unit||(p.skus||[])[0]?.unit||'—')}</td><td>${priceLabel(p)}</td><td>${pointsLabel(p)}</td><td>${e(p.status)}</td><td>${action('查看／编辑',packaged?'edit-package':'edit',p.id)}</td></tr>`).join('')||'<tr><td colspan="${packaged?10:9}" class="pc-commerce-empty">暂无商品</td></tr>'}</tbody></table></div></section>`;
}
function componentChoiceRow(shop,index,item={}){
 const choices=visibleCatalogProducts(shop,'single').flatMap(p=>p.skus?.length?p.skus.map(s=>[s.id,p.name+' / '+s.name]):[['product:'+p.id,p.name+'（规格待配置）']]);
 const counts=componentCounts(item);
 return `<div class="commerce-component-row">${select('选择单品','component'+index,[['','请选择单品'],...choices],item.skuId||(item.productId?'product:'+item.productId:''))}${field('每套数量','componentQty'+index,counts.quantity??'','number')}${action('移除','remove-component')}</div>`;
}
function editor(shop,p={},source,kind='single'){
 p=catalogProductView(p);
 const packaged=p.saleType==='package'||kind==='package',sf=source||p.sourceFields||{},skus=p.skus?.length?p.skus:[{name:(p.sourceProductId||p.sourcePackageGroup)?(p.pendingSkuName||''):packaged?'标准套餐':'标准规格',price:'',serviceCount:1}],parts=componentRows(shop,p);
 const main=h('id',p.id)+h('catalogReferenceVersion',p.catalogReference?SHOP_REFERENCE_VERSION:'')+h('saleType',packaged?'package':'single')+`<div class="pc-commerce-form-grid commerce-product-main-grid">`+field(packaged?'套餐名称':'单品名称','name',p.name||source?.name||'','text',{required:true})+(packaged?field('商城套餐名','mallPackageName',p.mallPackageName||'','text',{placeholder:'填写商城中对应的套餐名称'}):'')+select('商品类型','categoryId',shop.categories.filter(c=>c.enabled&&categoryApplies(c,packaged?'package':'single')).map(c=>[c.id,c.name]),p.categoryId||(packaged?'cat-service':'cat-source'))+(packaged?h('kind',p.kind||'virtual')+select('服务级别','medicalGrade',[['false','非医疗级'],['true','医疗级（仅院方入口）']],String(!!p.medicalGrade)):select('单品性质','kind',[['physical','实物'],['virtual','非医疗服务']],p.kind||'physical')+select('服务级别','medicalGrade',p.catalogReference?.externalMedical?[['true','医疗级（仅院方入口）']]:[['false','非医疗级'],['true','医疗级（仅院方入口）']],String(p.catalogReference?!!p.medicalGrade:!!(p.medicalGrade||(source&&isExternalSourceProduct(source))))))+field('默认单位','unit',p.unit||'','text',{placeholder:'如：台、盒、桶、次、套'})+select('状态','status',['下架','上架'],p.status||'下架')+`</div>`;
 const pricing=`<h3>${packaged?'套餐规格（SKU）':'规格与售价（SKU）'}</h3><div class="table-wrap"><table class="pc-detail-table commerce-sku-editor"><thead><tr><th>规格名称</th><th>销售单位</th><th>售价（元）</th><th>兑换积分</th></tr></thead><tbody id="catalog-skus">${(packaged?skus.slice(0,1):skus).map((s,i)=>skuEditorRow(s,i,p,packaged)).join('')}</tbody></table></div>`+(packaged?'':action('添加规格','add-sku'));
 const composition=packaged?`<div class="pc-commerce-section"><h3>套餐包含的单品</h3>${action('添加单品','add-component')}</div><div id="catalog-components" data-next-index="${Math.max(parts.length,1)}">${(parts.length?parts:[{}]).map((c,i)=>componentChoiceRow(shop,i,c)).join('')}</div>`:'';
 const cover=`<div class="commerce-product-cover">${p.coverImage?`<img src="${e(p.coverImage)}" alt="${e(p.name)}">`:''}${field('商品图片地址','coverImage',p.coverImage||'','text')}</div>`;
 const extra='<details class="commerce-source-details" data-preserve-source><summary>更多商品资料</summary>'+field('展示说明','description',p.description||'','textarea')+(!packaged?field('院方购买入口','externalUrl',p.externalUrl||'','text'):'')+SOURCE_FIELDS.map(([key,label])=>field(label,key,sf[key]||'',key==='purchaseUrl'?'text':'textarea')).join('')+'</details>';
 modal((p.id?'编辑':'新增')+(packaged?'套餐':'单品'),'<div class="pc-commerce">'+form('a-commerce-catalog-product',main+cover+composition+pricing+extra,packaged?'保存套餐':'保存单品')+'</div>');
}
export function templateCommercePanel(templateId){
 const shop=ensureCommerce(load()),available=new Set(visibleCatalogProducts(shop).map(p=>p.id)),rows=shop.planCommerce.filter(r=>r.templateId===templateId&&['package','optional'].includes(r.relation)).map(r=>({row:r,product:shop.products.find(p=>p.id===r.productId)})).filter(({product:p})=>p&&available.has(p.id));
 const filters=[{key:'type',label:'商品类型',options:[['','全部'],['package','套餐'],['single','单品']]}];
 return `<section class="card pc-list-panel"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>方案关联商品与服务</h2><span class="pc-list-count">共${rows.length}条</span></div><div class="inline-actions">${action('关联套餐','select-packages',templateId)}${action('关联单品','select-singles',templateId)}</div></div><div class="table-wrap"><table class="pc-standard-list" style="min-width:640px" data-ui-list="template-commerce-associations" data-ui-filters="${e(JSON.stringify(filters))}"><thead><tr><th>商品类型</th><th>名称</th><th>价格</th><th data-ui-operation>操作</th></tr></thead><tbody>${rows.map(({row:r,product:p})=>`<tr data-row-key="${e(templateId+':'+r.id)}" data-ui-filter-values="${e(JSON.stringify({type:p.saleType==='package'?'package':'single'}))}"><td>${p.saleType==='package'?'套餐':'单品'}</td><td>${e(p.name)}</td><td>${priceLabel(p)}</td><td data-ui-operation><div class="inline-actions">${action('查看内容','view-linked',p.id)}${action('移除关联','remove-binding',r.id)}</div></td></tr>`).join('')}</tbody></table></div></section>`;
}
function linkedProductContent(shop,p){
 const packaged=p.saleType==='package',parts=componentRows(shop,p);
 return packaged?'<h3>套餐包含的单品</h3><div class="table-wrap"><table><thead><tr><th>单品名称</th><th>规格</th><th>每套数量</th></tr></thead><tbody>'+parts.map(c=>'<tr><td>'+e(c.product?.name||'已失效单品')+'</td><td>'+e(c.sku?.name||c.product?.pendingSkuName||'待配置')+'</td><td>'+(componentCounts(c).quantity??'待配置')+'</td></tr>').join('')+'</tbody></table></div>':'<h3>单品规格</h3><p>'+e((p.skus||[]).map(s=>s.name).filter(Boolean).join(' / ')||'待配置')+'</p>';
}
function viewLinkedProduct(shop,id){
 const p=shop.products.find(p=>p.id===id);if(!p)throw Error('未找到商品');
 const packaged=p.saleType==='package';
 modal(packaged?'查看套餐包':'查看单品','<div class="pc-commerce commerce-linked-view"><h3>'+e(p.name)+'</h3><p class="commerce-picker-context">'+(packaged?'套餐包内容仅供查看，包内单品及数量统一在套餐管理中维护。':'商品资料仅供查看，统一在单品管理中维护。')+'</p><p>售价：'+priceLabel(p)+'　状态：'+e(p.status)+'</p>'+linkedProductContent(shop,p)+'</div>');
}
export function templateServicePackages(templateId){
 const shop=ensureCommerce(load()),selected=new Set(shop.planCommerce.filter(row=>row.templateId===templateId&&row.relation==='package').map(row=>row.productId));
 return visibleCatalogProducts(shop,'package').filter(product=>selected.has(product.id)).map(product=>({id:product.id,name:catalogProductView(product).name}));
}
export function editTemplateServicePackages(templateId){associationPicker(ensureCommerce(load()),templateId,'package','修改关联服务包');}
function associationPicker(shop,templateId,type,title=''){
 const template=commerceTemplates().find(t=>t.id===templateId);if(!template)throw Error('请先保存标准模板');
 const products=visibleCatalogProducts(shop,type),selected=new Set(shop.planCommerce.filter(r=>r.templateId===templateId&&r.relation===(type==='package'?'package':'optional')).map(r=>r.productId));
 const footer=title?'<div class="form-actions">'+btn('取消','close-modal','secondary')+(products.length?'<button class="btn primary" type="submit">保存关联</button>':'')+'</div>':'';
 modal(title||'选择关联'+(type==='package'?'套餐':'单品'),'<div class="pc-commerce"><p class="commerce-picker-context">当前标准方案：<strong>'+e(template.name)+' · '+e(template.variant||'不分型')+'</strong></p>'+(type==='package'?'<p class="small mb">仅选择已配置的套餐包，包内单品与数量在此只读。</p>':'')+form('a-commerce-catalog-associations',h('templateId',templateId)+h('saleType',type)+'<div class="commerce-picker-list">'+products.map(p=>`<div class="commerce-picker-item"><input type="checkbox" id="template-assoc-${e(p.id)}" name="product-${e(p.id)}" ${selected.has(p.id)?'checked':''}><span><label for="template-assoc-${e(p.id)}"><strong>${e(p.name)}</strong></label><details><summary>查看内容</summary>${linkedProductContent(shop,p)}</details></span><span>${e(p.status)}</span></div>`).join('')+'</div>'+footer,title?'':products.length?'保存关联':'')+(products.length?'':`<p>暂无${type==='package'?'套餐':'单品'}，请先在商城管理中添加。</p><a class="btn secondary" href="#commerce/${type==='package'?'packages':'products'}" data-act="close-modal">前往管理</a>`)+'</div>');
}
export function catalogAction(act,b,shop){
 const id=b.dataset.id;
 if(act==='filter'||act==='type-filter'){if(act==='filter'){location.hash='commerce/'+(id==='package'?'packages':'products');return;}typeFilter=id;window.dispatchEvent(new Event('demo-change'));return;}
 if(act==='add-sku'){const el=document.querySelector('#catalog-skus');if(!el)return;const i=el.querySelectorAll('[name^=skuName]').length;el.insertAdjacentHTML('beforeend',skuEditorRow({},i,{unit:document.querySelector('[name=unit]')?.value||''}));return;}
 if(act==='edit'||act==='edit-package'){editor(shop,shop.products.find(p=>p.id===id),undefined,act==='edit-package'?'package':'single');return;}
 if(act==='add-component'){const el=document.querySelector('#catalog-components');if(el){const i=Number(el.dataset.nextIndex||0);el.insertAdjacentHTML('beforeend',componentChoiceRow(shop,i));el.dataset.nextIndex=String(i+1);}return;}
 if(act==='remove-component'){b.closest('.commerce-component-row')?.remove();return;}
 if(act==='view-linked'){viewLinkedProduct(shop,id);return;}
 if(act==='select-packages'||act==='select-singles'){associationPicker(shop,id,act==='select-packages'?'package':'single');return;}
 if(act==='template'){modal('标准方案关联','<div class="pc-commerce">'+templateCommercePanel(id)+'</div>');enhancePcUi(document.querySelector('#modal-root'));return;}
 if(act==='sources'){modal('原始商品资料',`<p>22项商品已载入单品管理，原表资料保留供核对。</p>${shop.sourceProducts.map(s=>`<p>${e(s.name)} ${action('查看原文／编辑商品','source',s.id)}</p>`).join('')}`);return;}
 if(act==='source'){const row=shop.sourceProducts.find(s=>s.id===id);if(!row)throw Error('未找到来源');editor(shop,shop.products.find(p=>p.sourceProductId===row.id)||{},row);return;}
 if(act==='category'){location.hash='commerce/categories/single';return;}
 if(act==='category-new'){categoryEditor(shop,'',id||'single');return;}
 if(act==='category-edit'){const [categoryId,type]=id.split('|');categoryEditor(shop,categoryId,type);return;}
 if(act==='category-members'){const [categoryId,type]=id.split('|');categoryMembers(shop,categoryId,type);return;}
 if(act==='rules'){
  const templates=commerceTemplates(),ts=templates.map(t=>[t.id,t.name+' / '+(t.variant||'单套')+' · '+t.version]);
  const list=shop.planCommerce.map(r=>{const t=templates.find(t=>t.id===r.templateId);return `<p>${e(t?.name)} · ${e(shop.products.find(p=>p.id===r.productId)?.name)} · ${e(rels.find(x=>x[0]===r.relation)?.[1])} · ${r.confirmed?'已确认':'草稿'} · ${e(r.reason)} ${action('删除','remove-binding',r.id)}</p>`;}).join('');
  modal('31份标准方案：商品绑定与同购限制',`<p>关联具体模板ID及版本；仅工作人员确认的规则作用于患者已确认方案。同购检查包含套餐内部单品。</p><h3>方案绑定</h3>${form('a-commerce-catalog-binding',select('标准方案','templateId',ts,act==='template'?id:templates[0]?.id)+select('商品／套餐','productId',productOptions(shop),'')+select('关系','relation',rels,'optional')+field('原因／说明','reason','','textarea')+select('规则确认','confirmed',[['false','草稿不生效'],['true','人工确认生效']],'false'),'保存绑定')}${list||'<p>尚无绑定，不自动指定方案或套餐。</p>'}<h3>同购规则</h3>${form('a-commerce-catalog-combination',select('适用方案','templateId',[['','全部客户（通用商品规则）'],...ts],'')+select('商品A','productId',productOptions(shop),'')+select('商品B','otherProductId',productOptions(shop),'')+select('限制','relation',rels.slice(2),'discourage')+field('限制原因（人工确认，不新增医学判断）','reason','','textarea')+select('规则确认','confirmed',[['false','草稿不生效'],['true','人工确认生效']],'false'),'保存同购规则')}${shop.combinationRules.map(r=>`<p>${e(shop.products.find(p=>p.id===r.productId)?.name)} + ${e(shop.products.find(p=>p.id===r.otherProductId)?.name)} · ${r.relation==='block'?'不可同购':'不推荐同购'} · ${r.confirmed?'已确认':'草稿'} · ${e(r.reason)} ${action('删除','remove-rule',r.id)}</p>`).join('')}<details><summary>标准模板入口（${templates.length}份）</summary>${templates.map(t=>`<p><a href="#archive-config/templates/${encodeURIComponent(t.id)}">${e(t.name)} · ${e(t.variant||'不分型')}</a></p>`).join('')}</details>`);return;
 }
 if(act==='remove-binding'){shop.planCommerce=shop.planCommerce.filter(r=>r.id!==id);return 'saved';}
 if(act==='remove-rule'){shop.combinationRules=shop.combinationRules.filter(r=>r.id!==id);return 'saved';}
 throw Error('未知商品配置操作');
}
export function catalogForm(name,v,shop){
 if(name==='associations'){
  const type=v.saleType==='package'?'package':'single',relation=type==='package'?'package':'optional',products=shop.products.filter(p=>type==='package'?p.saleType==='package':p.saleType!=='package');
  const previous=shop.planCommerce.filter(r=>r.templateId===v.templateId&&r.relation===relation);
  shop.planCommerce=shop.planCommerce.filter(r=>!(r.templateId===v.templateId&&r.relation===relation));
  for(const p of products)if(v['product-'+p.id]===true||v['product-'+p.id]==='on'){const old=previous.find(r=>r.productId===p.id);savePlanCommerce(shop,{templateId:v.templateId,productId:p.id,relation,confirmed:old?.confirmed||false,reason:old?.reason||''});}
 }else if(name==='product'){
 const old=shop.products.find(p=>p.id===v.id),idx=Object.keys(v).filter(k=>/^skuName\d+$/.test(k)).map(k=>Number(k.slice(7)));
 const skus=idx.map(i=>({id:v['skuId'+i],name:v['skuName'+i],unit:v['skuUnit'+i]||v.unit||'',pointsPrice:v['skuPoints'+i]===''||v['skuPoints'+i]===undefined?null:Number(v['skuPoints'+i]),price:v['skuPrice'+i],stock:old?.skus.find(s=>s.id===v['skuId'+i])?.stock||0,serviceCount:v['skuCount'+i],validDays:v['skuDays'+i]}));
 const components=Object.keys(v).filter(k=>/^component\d+$/.test(k)&&v[k]).map(k=>{const value=v['componentQty'+k.slice(9)],quantityPending=value===''||value===null||value===undefined;return {...(String(v[k]).startsWith('product:')?{productId:String(v[k]).slice(8)}:{skuId:v[k]}),quantity:quantityPending?null:Number(value),quantityPending};});const saved=saveCatalogProduct(shop,{...v,skus,components});saved.unit=String(v.unit||'').trim();if(v.catalogReferenceVersion===SHOP_REFERENCE_VERSION)saved.catalogPresentation={version:SHOP_REFERENCE_VERSION,name:saved.name,unit:saved.unit,coverImage:saved.coverImage,skus:saved.skus.length?saved.skus.map(s=>({...s})):skus.map((s,i)=>({...s,id:s.id||saved.id+'-reference-sku-'+i,price:s.price===''?'':Number(s.price)}))};
 }else if(name==='category-members'){
 const category=shop.categories.find(c=>c.id===v.id);if(!category)throw Error('未找到商品类型');
 const type=v.saleType==='package'?'package':'single';if(category.saleType!==type)throw Error('单品类型与套餐类型不能混用');
 for(const product of shop.products.filter(p=>(p.saleType||'single')===type)){if(v['member-'+product.id])product.categoryId=category.id;else if(product.categoryId===category.id)product.categoryId=type==='package'?'cat-source-package':'cat-source';}
 }else if(name==='category'){
 if(!v.name?.trim())throw Error('请填写类型名称');const type=v.saleType;if(!['single','package'].includes(type))throw Error('类型只能选择单品或套餐');
 if(shop.categories.some(c=>c.id!==v.id&&c.name===v.name.trim()&&c.saleType===type))throw Error('同一适用对象的类型名称重复');
 const old=shop.categories.find(c=>c.id===v.id);if(old&&shop.products.some(p=>p.categoryId===old.id&&!categoryApplies({saleType:type},p.saleType||'single')))throw Error('该类型已有其他销售形态的商品，请先调整归属');
 const row={id:old?.id||'cat-'+Date.now(),name:v.name.trim(),enabled:v.enabled!=='false',saleType:type};if(old)Object.assign(old,row);else shop.categories.push(row);
 }else if(name==='binding')savePlanCommerce(shop,v);else if(name==='combination')saveCombinationRule(shop,v);else throw Error('未知配置表单');
}
