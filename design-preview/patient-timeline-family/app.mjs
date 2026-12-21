import {waitFor} from '../mine-prototype-map/open-screen.mjs';

const {createApp,ref,computed,onBeforeUnmount}=window.Vue;
const relations=['本人','女儿','配偶'];
const keys=['self','daughter','spouse'];
const imageURL=name=>new URL('./assets/'+name,import.meta.url).href;
createApp({template:document.querySelector('#page-template').textContent,setup(){
 const patientFrame=ref(null),reportsOpen=ref(false),member=ref('本人'),selectedReport=ref(null);
 const section=new URLSearchParams(location.search).get('page')==='mine'?'mine':'management';
 const patientSource='../../patient.html?previewState=enrolled#'+section;
 const reports=computed(()=>{
  const key=keys[relations.indexOf(member.value)];
  return [{id:key+'-stage',title:'阶段健康报告',date:'2026-11-30',image:imageURL(key+'-stage.svg')},
   {id:key+'-records',title:'健康记录报告',date:'2026-11-23',image:imageURL(key+'-records.svg')}];
 });
 const showMember=relation=>{member.value=relation;selectedReport.value=null;reportsOpen.value=true;};
 const back=()=>{if(selectedReport.value)selectedReport.value=null;else reportsOpen.value=false;};
 let observer;
 const patch=()=>{
  const doc=patientFrame.value?.contentDocument;if(!doc)return;
  const trend=doc.querySelector('.care-trend-card:not([data-timeline-preview])');
  if(trend){
   trend.dataset.timelinePreview='true';
   const title=doc.createElement('h2');title.textContent='身体指征时间轴';
   const image=doc.createElement('img');image.src=imageURL('period-timeline.svg');image.alt='管理周期共30天，当前第30天，剩余0天；糖化血红蛋白、空腹血糖、餐后2小时血糖的已有记录变化';image.className='timeline-static-image';
   trend.replaceChildren(title,image);
  }
  const family=doc.querySelector('.mi-family:not([data-family-preview])');
  if(family){
   family.dataset.familyPreview='true';
   const title=doc.createElement('h2');title.textContent='我的家庭';
   const members=doc.createElement('div');members.className='family-report-members';
   relations.forEach((relation,index)=>{
    const button=doc.createElement('button');button.type='button';button.setAttribute('aria-label',relation+'的报告');
    const avatar=doc.createElement('span');avatar.className='family-report-avatar';avatar.textContent=['李','李','家'][index];
    const label=doc.createElement('strong');label.textContent=relation;button.append(avatar,label);button.addEventListener('click',()=>showMember(relation));members.append(button);
   });
   family.replaceChildren(title,members);
  }
 };
 const prepare=async()=>{
  observer?.disconnect();const doc=patientFrame.value?.contentDocument;if(!doc)return;
  try{await waitFor(doc,()=>doc.querySelector('#app[data-v-app]'),8000);}catch{return;}
  const style=doc.createElement('style');style.textContent=`
   .timeline-static-image{display:block;width:100%;height:auto;margin-top:14px}
   .family-report-members{display:flex;gap:24px;padding-top:16px}
   .family-report-members button{display:flex;flex-direction:column;align-items:center;gap:9px;min-width:56px;min-height:80px;border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer}
   .family-report-avatar{display:grid;place-items:center;width:48px;height:48px;border:1px solid #bbb;border-radius:50%;background:#eee;font-size:21px;font-weight:500}
   .family-report-members strong{font-size:16px;font-weight:500}
   .family-report-members button:focus-visible{outline:2px solid #333;outline-offset:4px;border-radius:10px}
  `;doc.head.append(style);patch();observer=new MutationObserver(patch);observer.observe(doc.body,{childList:true,subtree:true});
 };
 onBeforeUnmount(()=>observer?.disconnect());
 return{patientFrame,patientSource,reportsOpen,member,reports,selectedReport,prepare,back};
}}).use(window.vant).mount('#app');
