import {isClientArchiveReadonly} from './pc-client-edit-policy.mjs';
import {markBusinessFields} from './pc-business-field-contract.mjs';
import {e,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {getServicePrototypeSettings} from './pc-prototype-archive.mjs';

const STORAGE_PREFIX='huasuo-pc-client-service-tags-ui-20261107';
const MOCK_CLIENT_TAGS={
 'mobile-diabetes-preview':{tierId:'nv1-tier-A',stageId:'m1'},
 p1:{tierId:'nv1-tier-A',stageId:'m2'},
 p2:{tierId:'nv1-tier-B',stageId:'m1'},
 p3:{tierId:'nv1-tier-C',stageId:'m3'},
 p4:{tierId:'nv1-tier-B',stageId:'m2'},
 'pc-demo-bp':{tierId:'nv1-tier-A',stageId:'m2'},
 'pc-demo-dyslipidemia':{tierId:'nv1-tier-B',stageId:'m1'},
 'pc-demo-hyperuricemia':{tierId:'nv1-tier-C',stageId:'m3'},
 'pc-demo-hcy':{tierId:'nv1-tier-B',stageId:'m2'},
 'pc-demo-pain':{tierId:'nv1-tier-B',stageId:'m1'},
 'pc-demo-weight':{tierId:'nv1-tier-A',stageId:'m3'},
 'pc-demo-sleep':{tierId:'nv1-tier-C',stageId:'m1'},
 'pc-demo-constitution':{tierId:'nv1-tier-C',stageId:'m2'}
};
const mountedRoots=new WeakMap();
const idOf=value=>String(value??'');
const storageKey=pid=>`${STORAGE_PREFIX}:${encodeURIComponent(pid)}`;
const enabled=item=>item.status!=='停用';

function readTags(pid){
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey(pid))||'null');
  return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:null;
 }catch{return null;}
}

function resolveTags(pid,settings){
 const mock=Object.hasOwn(MOCK_CLIENT_TAGS,pid)?MOCK_CLIENT_TAGS[pid]:{};
 const saved=(pid?readTags(pid):null)??{
  tierId:settings.tiers.some(item=>idOf(item.id)===mock.tierId)?mock.tierId:'',
  stageId:settings.stages.some(item=>idOf(item.id)===mock.stageId)?mock.stageId:''
 };
 const tierId=idOf(saved.tierId),stageId=idOf(saved.stageId);
 const tier=settings.tiers.find(item=>idOf(item.id)===tierId);
 const stage=settings.stages.find(item=>idOf(item.id)===stageId);
 return {
  tierId,stageId,
  tierName:tierId?(tier?.name||saved.tierName||'未标记'):'未标记',
  stageName:stageId?(stage?.name||saved.stageName||'未标记'):'未标记'
 };
}

export function getClientServiceTags(patient){
 return resolveTags(idOf(patient?.id),getServicePrototypeSettings());
}

function selectField(label,name,items,currentId,currentName){
 const choices=items.filter(item=>enabled(item)||idOf(item.id)===currentId);
 const missing=currentId&&!items.some(item=>idOf(item.id)===currentId);
 return markBusinessFields(`<label class="field"><span>${e(label)}</span><select name="${name}"><option value=""${currentId?'':' selected'}>未标记</option>${choices.map(item=>`<option value="${e(item.id)}"${idOf(item.id)===currentId?' selected':''}${enabled(item)?'':' disabled'}>${e(item.name)}${enabled(item)?'':'（停用）'}</option>`).join('')}${missing?`<option value="${e(currentId)}" selected disabled>${e(currentName)}（不可选）</option>`:''}</select></label>`, 'customerManagement', [[name,label,['',...choices.map(item=>idOf(item.id)),...(missing?[currentId]:[])]]], {actualStore:'localStorage:'+STORAGE_PREFIX+' / module:MOCK_CLIENT_TAGS',sourceKind:'ui-override-or-display-mock',valuePath:'resolveTags(customer).'+name});
}

function openEditor(patient){
 const pid=idOf(patient.id);
 const settings=getServicePrototypeSettings();
 const current=resolveTags(pid,settings);
 modal('编辑服务标记',`<form class="pc-client-service-tags-form"><div class="grid2">${selectField('服务档位','tierId',settings.tiers,current.tierId,current.tierName)}${selectField('管理阶段','stageId',settings.stages,current.stageId,current.stageName)}</div><div class="form-actions"><button type="button" class="btn secondary" data-client-service-tags-cancel>取消</button><button type="submit" class="btn primary">保存</button></div></form>`);
 const form=document.querySelector('#modal-root .pc-client-service-tags-form');
 form.closest('.modal')?.classList.add('pc-client-service-tags-modal');
 form.querySelector('[data-client-service-tags-cancel]').addEventListener('click',closeModal);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(isClientArchiveReadonly(location.hash))return;
  const tierId=form.elements.namedItem('tierId').value;
  const stageId=form.elements.namedItem('stageId').value;
  const latest=getServicePrototypeSettings();
  const tier=latest.tiers.find(item=>idOf(item.id)===tierId);
  const stage=latest.stages.find(item=>idOf(item.id)===stageId);
  if((tierId&&tierId!==current.tierId&&(!tier||!enabled(tier)))||(stageId&&stageId!==current.stageId&&(!stage||!enabled(stage)))){
   toast('选项已更新，请重新打开编辑');
   return;
  }
  const saved={tierId,stageId,tierName:tierId?(tier?.name||current.tierName):'',stageName:stageId?(stage?.name||current.stageName):''};
  try{localStorage.setItem(storageKey(pid),JSON.stringify(saved));}
  catch{toast('服务标记未保存，请重试');return;}
  closeModal();
  window.dispatchEvent(new Event('demo-change'));
  toast('已保存服务标记');
 });
}

export function mountClientServiceTags(root,route,context){
 if(!root)return;
 const mounted=mountedRoots.get(root);
 if(mounted){mounted.context=context;return;}
 const state={context};
 mountedRoots.set(root,state);
 root.addEventListener('click',event=>{
  if(isClientArchiveReadonly(location.hash))return;
  const button=event.target.closest?.('[data-client-service-tags="edit"][data-pid]');
  if(!button||!root.contains(button))return;
  const patient=state.context?.patients?.find(item=>idOf(item.id)===button.dataset.pid);
  if(!patient)return;
  event.preventDefault();
  if(isClientArchiveReadonly(location.hash))return;
  openEditor(patient);
 });
}
