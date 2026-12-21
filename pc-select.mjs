// PC presentation adapter. The original select remains the source of values and form data.
const controllers=new Set(),bySelect=new WeakMap();
let installed=false,sequence=0;
const labelFor=select=>select.getAttribute('aria-label')||select.closest('label')?.querySelector(':scope > span')?.textContent||select.name||'请选择';
function close(controller,focus=false){controller.wrapper.open=false;controller.menu.hidden=true;controller.menu.setAttribute('aria-hidden','true');controller.trigger.setAttribute('aria-expanded','false');if(focus)controller.trigger.focus();}
function cleanup(){for(const controller of controllers)if(!controller.wrapper.isConnected){close(controller);controller.menu.remove();controller.observer.disconnect();controllers.delete(controller);}}
function position(controller){
 const {wrapper,trigger,menu,portal}=controller,rect=trigger.getBoundingClientRect(),below=innerHeight-rect.bottom-15,above=rect.top-15;
 const up=below<Math.min(260,menu.scrollHeight)&&above>below,space=Math.max(36,up?above:below);
 menu.style.maxHeight=Math.min(260,space)+'px';
 if(portal){menu.style.position='fixed';menu.style.width=Math.min(rect.width,innerWidth-16)+'px';menu.style.left=Math.max(8,Math.min(rect.left,innerWidth-rect.width-8))+'px';menu.style.right='auto';menu.style.top=(up?Math.max(8,rect.top-menu.getBoundingClientRect().height-7):rect.bottom+7)+'px';}
 else{menu.style.top=up?'auto':'calc(100% + 7px)';menu.style.bottom=up?'calc(100% + 7px)':'auto';menu.style.width='100%';}
 wrapper.dataset.pcSelectPlacement=up?'top':'bottom';
}
function sync(controller){
 const {select,wrapper,trigger,label,menu}=controller,disabled=select.matches(':disabled');
 trigger.setAttribute('aria-disabled',String(disabled));wrapper.classList.toggle('pc-select-disabled',disabled);
 if(select.validity.valid)trigger.removeAttribute('aria-invalid');
 const selected=select.selectedOptions[0],text=selected?.textContent||'请选择';if(label.textContent!==text)label.textContent=text;
 label.classList.toggle('rs-select-placeholder',!selected||selected.value===''&&!text.trim());
 const signature=JSON.stringify([...select.options].map(option=>[option.value,option.textContent,option.disabled||option.parentElement?.disabled]));
 if(signature!==controller.signature){
  controller.signature=signature;menu.replaceChildren();
  [...select.options].forEach((option,index)=>{
   const button=document.createElement('button');button.type='button';button.role='option';button.tabIndex=-1;button.textContent=option.textContent;button.dataset.pcOptionIndex=String(index);button.disabled=option.disabled||option.parentElement?.disabled||false;
   button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(select.matches(':disabled')||button.disabled)return;select.selectedIndex=index;sync(controller);close(controller,true);select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));});
   menu.append(button);
  });
 }
 for(const option of menu.children)option.setAttribute('aria-selected',String(Number(option.dataset.pcOptionIndex)===select.selectedIndex));
 if(disabled)close(controller);
}
function open(controller){
 if(controller.select.matches(':disabled'))return;
 for(const other of controllers)if(other!==controller)close(other);
 sync(controller);controller.wrapper.open=true;controller.menu.hidden=false;controller.menu.setAttribute('aria-hidden','false');controller.trigger.setAttribute('aria-expanded','true');position(controller);
}
function keyboard(controller,event){
 if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close(controller,true);return;}
 if(event.key==='Tab'){if(controller.wrapper.open)close(controller,event.target!==controller.trigger);return;}
 if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key)||controller.select.matches(':disabled'))return;
 event.preventDefault();event.stopPropagation();open(controller);
 const options=[...controller.menu.children].filter(button=>!button.disabled),index=options.indexOf(document.activeElement);
 const next=event.key==='Home'?0:event.key==='End'?options.length-1:index<0?(event.key==='ArrowUp'?options.length-1:0):(index+(event.key==='ArrowDown'?1:-1)+options.length)%options.length;
 options[next]?.focus();
}
function prepare(select){
 if(bySelect.has(select)){sync(bySelect.get(select));return;}
 if(select.multiple||select.size>1||select.hidden||select.closest('.rs-select,[data-native-select]'))return;
 const width=select.getBoundingClientRect().width,wrapper=document.createElement('details');wrapper.className='rs-select pc-select';wrapper.dataset.pcSelect='';
 if(select.closest('.pc-filter-field,.pc-ui-pagination'))wrapper.style.width=Math.round(width||180)+'px';
 const trigger=document.createElement('summary');trigger.role='combobox';trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-label',labelFor(select));
 const label=document.createElement('span');label.dataset.rsSelectValue='';trigger.append(label);
 const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');arrow.setAttribute('width','14');arrow.setAttribute('height','14');arrow.setAttribute('viewBox','0 0 24 24');arrow.setAttribute('fill','none');arrow.setAttribute('stroke','currentColor');arrow.setAttribute('stroke-width','1.7');arrow.setAttribute('aria-hidden','true');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','m6 9 6 6 6-6');arrow.append(path);trigger.append(arrow);
 const menu=document.createElement('div');menu.className='rs-select-menu pc-select-menu';menu.id='pc-select-options-'+(++sequence);menu.role='listbox';menu.hidden=true;menu.setAttribute('aria-hidden','true');menu.setAttribute('aria-label',labelFor(select));trigger.setAttribute('aria-controls',menu.id);
 select.before(wrapper);wrapper.append(trigger,select);select.hidden=true;select.setAttribute('aria-hidden','true');select.tabIndex=-1;
 const portal=!select.closest('.pc-ui-pagination');if(portal)(select.closest('[role=dialog]')||document.body).append(menu);else wrapper.append(menu);
 const controller={select,wrapper,trigger,label,menu,portal,signature:''};controllers.add(controller);bySelect.set(select,controller);
 controller.observer=new MutationObserver(()=>{if(wrapper.isConnected)sync(controller);});controller.observer.observe(select,{subtree:true,childList:true,attributes:true,characterData:true});
 trigger.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(wrapper.open)close(controller);else open(controller);});
 trigger.addEventListener('keydown',event=>keyboard(controller,event));menu.addEventListener('keydown',event=>keyboard(controller,event));
 select.addEventListener('change',()=>sync(controller));select.addEventListener('invalid',event=>{event.preventDefault();trigger.setAttribute('aria-invalid','true');trigger.focus();});
 wrapper.addEventListener('toggle',()=>{if(wrapper.open)open(controller);else close(controller);});
 sync(controller);
}
export function syncPcSelects(){cleanup();for(const controller of controllers)sync(controller);}
export function enhancePcSelects(root){
 if(!root||document.body?.dataset.app!=='pc')return;
 cleanup();root.querySelectorAll('select').forEach(prepare);
 if(installed)return;installed=true;
 document.addEventListener('click',event=>{for(const controller of controllers)if(controller.wrapper.open&&!controller.wrapper.contains(event.target)&&!controller.menu.contains(event.target))close(controller);});
 document.addEventListener('reset',()=>requestAnimationFrame(syncPcSelects),true);
 const dismiss=event=>{for(const controller of controllers)if(controller.wrapper.open&&!controller.menu.contains(event.target))close(controller);};
 window.addEventListener('scroll',dismiss,true);window.addEventListener('resize',dismiss);
}
