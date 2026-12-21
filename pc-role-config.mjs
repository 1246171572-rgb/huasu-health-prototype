import {businessFieldAttrs} from './pc-business-field-contract.mjs';
import {PC_ROLE_MENU_TREE,PC_ROLE_FIELDS,ensurePcRoles,roleDefinitionFor,savePcRoleAccess} from './pc-role-config-model.mjs?v=20261028c';
import {load,save,TODAY} from './store.mjs';
import {e,btn,badge,form,closeModal,toast,professionalIdentity} from './ui.mjs?v=20261028c';
export {PC_ROLE_FIELDS};
function adminAccess(role,db){
 const accountId=globalThis.sessionStorage?.getItem('demo-account-pc');
 const account=db.accounts?.find(row=>row.id===accountId&&row.role==='管理员'&&row.enabled);
 if(role!=='admin'||professionalIdentity('pc')!=='admin'||!account)throw Error('请登录管理员账号');
 return account;
}
const treeLeaves=nodes=>nodes.flatMap(node=>node.children?.length?treeLeaves(node.children):[node]);
const MENU_OPTIONS=treeLeaves(PC_ROLE_MENU_TREE);
const menuCheck=(label,name,selected,disabled,route)=>'<label class="checkbox"><input'+businessFieldAttrs('system.systemRole','menuRoutes',label,'checkbox',{actualStore:'db.pcSystemRoles[].menuRoutes',sourceKind:'system-role-array-membership',valuePath:'role.menuRoutes.includes('+route+')'})+' data-field-option-value="'+e(route)+'" type="checkbox" name="'+e(name)+'" '+(selected?'checked ':'')+(disabled?'disabled ':'')+'><span>'+e(label)+'</span></label>';
function permissionTree(definition){
 const fixed=definition.id==='admin';
 const renderNode=node=>node.children?.length?'<fieldset class="pca-template-picker" role="treeitem"><legend>'+e(node.label)+'</legend><div role="group">'+node.children.map(renderNode).join('')+'</div></fieldset>':'<div role="treeitem">'+menuCheck(node.label,'menu_'+MENU_OPTIONS.findIndex(item=>item.route===node.route),definition.menuRoutes.includes(node.route),fixed||node.adminOnly,node.route)+'</div>';
 return '<div class="pca-options pc-role-menu-tree" role="tree" aria-label="菜单权限">'+PC_ROLE_MENU_TREE.map(renderNode).join('')+'</div>';
}
function roleEditor(id,db){
 const definition=roleDefinitionFor(db,id);if(!definition)return '<section class="card"><h2>未找到角色</h2><a class="btn secondary" href="#system/roles">返回角色配置</a></section>';
 const head='<div class="pc-title"><h1>'+e(definition.name)+' · 菜单权限</h1><a class="btn secondary" href="#system/roles">返回角色列表</a></div>';
 const identity='<div class="kvs"><div class="kv"><small>角色名称</small><strong>'+e(definition.name)+'</strong></div><div class="kv"><small>角色标识</small><strong>'+e(definition.id)+'</strong></div></div>';
 if(id==='admin')return head+'<section class="card">'+identity+'<p class="small mt">全部界面</p>'+permissionTree(definition)+'</section>';
 return head+'<section class="card">'+identity+form('a-role-access','<input type="hidden" name="roleId" value="'+e(id)+'">'+permissionTree(definition),'保存菜单权限')+'</section>';
}
export function renderPcRoles(route,role,db){
 const path=String(route).split('?')[0];if(path!=='system/roles'&&!path.startsWith('system/roles/'))return null;
 adminAccess(role,db);ensurePcRoles(db);
 const id=path.split('/')[2];if(id)return roleEditor(id,db);
 const rows=['manager','admin'].map(id=>roleDefinitionFor(db,id));
 return '<div class="pc-title"><h1>角色配置</h1></div><section class="card pc-list-section"><div class="pc-list-toolbar"><h3>角色列表</h3></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="system-roles"><thead><tr><th>角色名称</th><th>角色标识</th><th>菜单权限</th><th>状态</th><th data-ui-operation>操作</th></tr></thead><tbody>'+rows.map(row=>'<tr data-row-key="'+e(row.id)+'"><td><strong>'+e(row.name)+'</strong></td><td>'+e(row.id)+'</td><td>'+e(row.id==='admin'?'全部界面':row.menuRoutes.length+'项菜单')+'</td><td>'+badge('内置角色')+'</td><td data-ui-operation><a class="text-button" href="#system/roles/'+e(row.id)+'">'+(row.id==='admin'?'查看权限':'配置菜单')+'</a></td></tr>').join('')+'</tbody></table></div></section>';
}
export function pcRoleAction(act,button,role){
 if(!act.startsWith('pc-role-'))return false;const db=load();adminAccess(role,db);
 if(act==='pc-role-open'){const id=button.dataset.id;if(!roleDefinitionFor(db,id))throw Error('未找到角色');location.hash='system/roles/'+id;return true;}
 throw Error('未找到角色操作');
}
export function pcRoleForm(name,values,role){
 if(!name.startsWith('a-role-'))return false;const db=load(),account=adminAccess(role,db);
 if(name!=='a-role-access')throw Error('未找到角色配置表单');
 const menuRoutes=MENU_OPTIONS.filter((_,index)=>values['menu_'+index]).map(option=>option.route);
 savePcRoleAccess(db,{roleId:values.roleId,menuRoutes,updatedBy:account.name,updatedAt:TODAY});save(db);closeModal();toast('角色菜单权限已保存');return true;
}
