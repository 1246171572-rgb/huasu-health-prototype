import {isClientArchiveReadonly} from './pc-client-edit-policy.mjs';
import {e,modal,closeModal,toast} from './ui.mjs?v=20261028c';

const STORAGE_PREFIX='huasuo-pc-client-manager-ui-20261107';
const mountedRoots=new WeakMap();
// PC display fixtures; explicit saved assignments take precedence.
export const CLIENT_MANAGER_MOCKS=Object.freeze({p1:Object.freeze({accountId:'',name:''}),p2:Object.freeze({accountId:'pc-mock-manager-zhangsan',name:'张三'}),'pc-demo-general':Object.freeze({accountId:'',name:''})});
const text=value=>String(value??'').trim();
const storageKey=pid=>`${STORAGE_PREFIX}:${encodeURIComponent(pid)}`;

function assignment(patient){
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey(patient.id))||'null');
  if(saved&&typeof saved==='object'&&!Array.isArray(saved))return {accountId:text(saved.accountId),name:text(saved.name)};
 }catch{}
 return CLIENT_MANAGER_MOCKS[patient.id]||{accountId:'',name:text(patient.manager)};
}

export function getClientManager(patient={},context){
 const saved=assignment(patient);
 const account=context?.db?.accounts?.find(item=>text(item.id)===saved.accountId);
 return text(account?.name||saved.name)||'待指定';
}

export function validateClientPlanApprovalManager(patient,context={}){
 const saved=assignment(patient),accounts=context.db?.accounts;
 const available=accounts?choices(context):undefined;
 const assigned=available?.find(account=>saved.accountId?text(account.id)===saved.accountId:text(account.name)===saved.name);
 if(!saved.name||['待指定','未指定','暂不指定','待分配'].includes(saved.name)||(available&&!assigned))throw Error('必须指定健康管家后才能通过审核');
 return assigned?.name||saved.name;
}

export function canAssignClientManager(context={}){
 if(!['manager','admin'].includes(context.role))return false;
 let accountId='';
 try{accountId=sessionStorage.getItem('demo-account-pc')||'';}catch{return false;}
 const account=context.db?.accounts?.find(item=>text(item.id)===accountId&&item.enabled);
 if(!account)return false;
 return (context.role==='admin'&&account.role==='管理员')||account.managementLevel==='主管'||account.level==='主管'||account.isSupervisor===true;
}

function choices(context){
 const accounts=(context.db?.accounts||[]).filter(account=>account.enabled&&['健康管理师','健康管家'].includes(account.role));
 const hasMock=(context.patients||context.db?.patients||[]).some(patient=>patient.id==='p2');
 if(hasMock&&!accounts.some(account=>account.name==='张三'))accounts.push({id:'pc-mock-manager-zhangsan',name:'张三',role:'健康管理师',enabled:true,mock:true});
 return accounts;
}

function openEditor(patient,state){
 const current=assignment(patient);
 const accounts=choices(state.context);
 const selected=accounts.find(account=>text(account.id)===current.accountId)||accounts.find(account=>account.name===current.name);
 const keepCurrent=!!current.name&&!selected;
 modal('指定健康管家',`<form class="pc-client-manager-form"><label class="field"><span>健康管家</span><select name="managerAccountId" aria-label="健康管家"><option value=""${!selected&&!keepCurrent?' selected':''}>待指定</option>${accounts.map(account=>`<option value="${e(account.id)}"${account===selected?' selected':''}>${e(account.name)}</option>`).join('')}${keepCurrent?`<option value="__current" selected disabled>${e(current.name)}（当前）</option>`:''}</select></label><div class="form-actions"><button type="button" class="btn secondary" data-client-manager-cancel>取消</button><button type="submit" class="btn primary">保存</button></div></form>`);
 const form=document.querySelector('#modal-root .pc-client-manager-form');
 form.querySelector('[data-client-manager-cancel]').addEventListener('click',closeModal);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(isClientArchiveReadonly(location.hash))return;
  if(!canAssignClientManager(state.context)){closeModal();return;}
  const selectedId=form.elements.namedItem('managerAccountId').value;
  const account=choices(state.context).find(item=>text(item.id)===selectedId);
  if(selectedId&&selectedId!=='__current'&&!account){toast('请选择健康管家');return;}
  const saved=selectedId==='__current'?current:{accountId:text(account?.id),name:text(account?.name)};
  try{localStorage.setItem(storageKey(patient.id),JSON.stringify(saved));}
  catch{toast('健康管家未保存，请重试');return;}
  closeModal();
  window.dispatchEvent(new Event('demo-change'));
  toast('已保存健康管家');
 });
}

export function mountClientManager(root,route,context){
 if(!root)return;
 const mounted=mountedRoots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};
 mountedRoots.set(root,state);
 root.addEventListener('click',event=>{
  if(isClientArchiveReadonly(location.hash))return;
  const button=event.target.closest?.('[data-client-manager="assign"][data-pid]');
  if(!button||!root.contains(button)||!canAssignClientManager(state.context))return;
  const patient=state.context?.patients?.find(item=>text(item.id)===button.dataset.pid);
  if(!patient)return;
  event.preventDefault();
  if(isClientArchiveReadonly(location.hash))return;
  openEditor(patient,state);
 });
}
