import {readDemoProfile,saveDemoProfile} from './demo-data-client.mjs';
export const PC_PROFILE_FIELDS=[{key:'name',label:'姓名'},{key:'sex',label:'性别'},{key:'phone',label:'联系方式',type:'tel'}];
export async function mountPcProfileData(root,route,{accountCode,role}){
 const match=route.split('?')[0].match(/^client\/([^/]+)\/(?:details|overview)$/);if(!match||!accountCode)return;
 const code=decodeURIComponent(match[1]),heading=root.querySelector('.pca-client-heading');if(!heading)return;
 const panel=document.createElement('section');panel.className='card';panel.dataset.demoProfile=code;
 const title=document.createElement('h2');title.textContent='基本资料';panel.append(title);
 const note=document.createElement('p');note.className='muted';note.textContent='账号基本资料与健康管理专业档案分开维护。';panel.append(note);
 const content=document.createElement('div');panel.append(content);heading.insertAdjacentElement('afterend',panel);
 const identity={terminal:'pc',accountCode};let busy=false;
 async function load(){content.textContent='正在读取资料…';try{const data=await readDemoProfile(code,identity);if(panel.isConnected)render(data);}catch(error){if(!panel.isConnected)return;content.textContent=error.message;const retry=document.createElement('button');retry.className='btn secondary';retry.type='button';retry.textContent='重新读取';retry.addEventListener('click',load);content.append(retry);}}
 function render(data){
  const headingName=heading.querySelector('h1'),avatar=heading.querySelector('.avatar'),description=heading.querySelector('p');
  if(headingName)headingName.textContent=data.name??'';if(avatar)avatar.textContent=(data.name||'').slice(0,1);
  if(description){const suffix=description.textContent.split(' · ').slice(1).join(' · ');description.textContent=(data.phone||'—')+(suffix?' · '+suffix:'');}
  content.replaceChildren();const form=document.createElement('form');form.dataset.demoProfileForm=code;
  const fields=new Map();for(const field of PC_PROFILE_FIELDS){const label=document.createElement('label');label.className='field';const text=document.createElement('span');text.textContent=field.label;const input=document.createElement('input');input.type=field.type||'text';input.value=data[field.key]??'';input.name=field.key;input.dataset.demoProfileField=field.key;input.setAttribute('aria-label',field.label);input.readOnly=role!=='manager';label.append(text,input);form.append(label);fields.set(field.key,input);}
  const status=document.createElement('p');status.setAttribute('role','status');status.dataset.demoProfileStatus='';
  if(role==='manager'){
   const actions=document.createElement('div');actions.className='inline-actions';const save=document.createElement('button');save.className='btn primary';save.type='submit';save.textContent='保存基本资料';const cancel=document.createElement('button');cancel.className='btn secondary';cancel.type='button';cancel.textContent='取消修改';cancel.addEventListener('click',()=>{if(busy)return;for(const [key,input] of fields)input.value=data[key]??'';status.textContent='已取消修改';});actions.append(save,cancel);form.append(actions);
   form.addEventListener('submit',async event=>{event.preventDefault();event.stopImmediatePropagation();if(busy)return;busy=true;save.disabled=true;cancel.disabled=true;status.textContent='正在保存…';try{const values=Object.fromEntries([...fields].map(([key,input])=>[key,input.value===''?null:input.value]));const saved=await saveDemoProfile(code,values,identity);if(panel.isConnected){data=saved;if(headingName)headingName.textContent=saved.name??'';if(avatar)avatar.textContent=(saved.name||'').slice(0,1);if(description){const suffix=description.textContent.split(' · ').slice(1).join(' · ');description.textContent=(saved.phone||'—')+(suffix?' · '+suffix:'');}for(const [key,input] of fields)input.value=saved[key]??'';status.textContent='基本资料已保存';}}catch(error){status.textContent=error.message+'，输入已保留';}finally{busy=false;save.disabled=false;cancel.disabled=false;}});
  }
  form.append(status);content.append(form);
 }
 await load();
}
