const diagrams = [
  {id:'global',title:'AI 健康管理NV1业务全景图',group:'全局视图',src:'architecture-diagrams/four-quadrants.html',icon:'quadrants',archify:true},
  {id:'system',title:'系统架构图',group:'全局视图',src:'architecture-diagrams/system-architecture.html',icon:'system',archify:true},
  {id:'service-chain',title:'线上线下服务链',group:'全局视图',src:'architecture-diagrams/service-overview.html',icon:'chain',archify:true},
  {id:'overview',title:'五步主流程',group:'健康管理流程',src:'architecture-diagrams/dual-perspective.html',icon:'flow',archify:true},
  {id:'intake',title:'检测建档',group:'健康管理流程',src:'architecture-diagrams/stage-1.html',step:'01',archify:true},
  {id:'analysis',title:'综合分析',group:'健康管理流程',src:'architecture-diagrams/stage-2.html',step:'02',archify:true},
  {id:'score',title:'健康评分：采纳与计算',group:'健康管理流程',src:'architecture-diagrams/score.html',icon:'flow',archify:true},
  {id:'plan',title:'制定方案',group:'健康管理流程',src:'architecture-diagrams/stage-3.html',step:'03',archify:true},
  {id:'intervention',title:'干预执行',group:'健康管理流程',src:'architecture-diagrams/stage-4.html',step:'04',archify:true},
  {id:'followup',title:'随访评估',group:'健康管理流程',src:'architecture-diagrams/stage-5.html',step:'05',archify:true},
  {id:'patient-pc-map',title:'患者端与PC端对应图',group:'全局视图',src:'patient-pc-mapping.html',icon:'chain'}
];
const serviceFlows=[
  ['overview','总览'],['collect','问康采集'],['care','养护'],['checkin','打卡'],['commerce','商城'],['member','我的'],
  ['assistant','AI交互'],['store','门店检测'],['escort','陪诊'],['hospital','互联网医院'],['wecom','企微协作']
];

const icons={
  system:'<rect x="8" y="2" width="8" height="6" rx="1"/><path d="M12 8v4M4 16v-4h16v4"/><rect x="1" y="16" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><rect x="17" y="16" width="6" height="5" rx="1"/>',
  quadrants:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/>',
  chain:'<path d="m10 14 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16 8l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
  flow:'<rect x="2" y="3" width="7" height="6" rx="1"/><rect x="15" y="15" width="7" height="6" rx="1"/><path d="M9 6h9v9M2 18h8m-3-3 3 3-3 3"/>'
};
const shell=document.querySelector('.diagram-shell');
const nav=document.querySelector('#diagram-nav');
const frameWrap=document.querySelector('#diagram-frame-wrap');
const title=document.querySelector('#diagram-title');
const openLink=document.querySelector('#open-diagram');
const toggle=document.querySelector('#menu-toggle');
const serviceNav=document.querySelector('#service-flow-nav');
const hospitalPlanLink=document.createElement('a');
hospitalPlanLink.textContent='三端对接方案';
hospitalPlanLink.target='_blank';
hospitalPlanLink.rel='noopener';
hospitalPlanLink.hidden=true;
const hospitalMapLink=document.createElement('a');
hospitalMapLink.textContent='患者端与PC端对应图';
hospitalMapLink.href='#patient-pc-map/service_external';
hospitalMapLink.hidden=true;
for(const [id,label] of serviceFlows){
  const a=document.createElement('a');a.href=id==='overview'?'#service-chain':`#service-chain/${id}`;
  a.textContent=label;a.dataset.flow=id;serviceNav.append(a);
  if(id==='hospital')serviceNav.append(hospitalPlanLink,hospitalMapLink);
}
const narrow=matchMedia('(max-width:760px)');
const requestedTheme=new URLSearchParams(location.search).get('theme');
const theme=['light','dark'].includes(requestedTheme)?requestedTheme:'light';
const hospitalPlanUrl=new URL('architecture-diagrams/hospital-integration.html',location.href);
hospitalPlanUrl.searchParams.set('theme',theme);
hospitalPlanLink.href=hospitalPlanUrl.href;

for(const groupName of new Set(diagrams.map(item=>item.group))){
  const group=document.createElement('section');
  group.className='nav-group';
  const heading=document.createElement('h2');
  heading.textContent=groupName;
  group.append(heading);
  for(const item of diagrams.filter(item=>item.group===groupName)){
    const link=document.createElement('a');
    link.className='nav-link';link.href=`#${item.id}`;link.dataset.diagram=item.id;
    const icon=document.createElement('span');icon.className='nav-icon';icon.setAttribute('aria-hidden','true');
    if(item.step) icon.textContent=item.step;
    else icon.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[item.icon]}</svg>`;
    const text=document.createElement('span');text.textContent=item.title;
    link.append(icon,text);group.append(link);
    link.addEventListener('click',()=>{shell.classList.remove('is-menu-open');syncToggle()});
  }
  nav.append(group);
}

function syncToggle(){
  const expanded=narrow.matches?shell.classList.contains('is-menu-open'):!shell.classList.contains('is-collapsed');
  toggle.setAttribute('aria-expanded',String(expanded));
  toggle.setAttribute('aria-label',expanded?'收起菜单':'展开菜单');
  toggle.title=expanded?'收起菜单':'展开菜单';
}
toggle.addEventListener('click',()=>{
  shell.classList.toggle(narrow.matches?'is-menu-open':'is-collapsed');syncToggle();
});
document.querySelector('.sidebar-shade').addEventListener('click',()=>{shell.classList.remove('is-menu-open');syncToggle()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){shell.classList.remove('is-menu-open');syncToggle()}});
narrow.addEventListener('change',()=>{shell.classList.remove('is-menu-open','is-collapsed');syncToggle()});

function render(){
  const fragment=location.hash.slice(1);
  const [section,detail]=fragment.split('/');
  const item=diagrams.find(item=>item.id===section)||diagrams.find(item=>item.id==='system');
  const selectedFlow=serviceFlows.find(([id])=>id===detail)||serviceFlows[0];
  const source=item.id==='service-chain'?`architecture-diagrams/service-${selectedFlow[0]}.html`:item.src;
  const url=new URL(source,location.href);
  if(item.archify){url.searchParams.set('theme',theme);url.searchParams.set('v','20261102-service-layout-v2');}
  if(item.id==='patient-pc-map'){
    url.searchParams.set('theme',theme);
    if(detail)url.searchParams.set('focus',detail);
  }
  // Keep previously shared Archify node/path links working in the original diagram.
  if(fragment&&!diagrams.some(item=>item.id===section))url.hash=location.hash;
  title.textContent=item.title;
  document.querySelector('#five-stage-headings').hidden=item.id!=='overview';
  serviceNav.hidden=item.id!=='service-chain';
  const onHospitalFlow=item.id==='service-chain'&&selectedFlow[0]==='hospital';
  hospitalPlanLink.hidden=hospitalMapLink.hidden=!onHospitalFlow;
  document.querySelector('#score-design-note').hidden=item.id!=='score';
  for(const link of serviceNav.querySelectorAll('a[data-flow]')){
    if(link.dataset.flow===selectedFlow[0])link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title=`${item.title} · 华溯健康`;
  openLink.href=url.href;
  for(const link of nav.querySelectorAll('a')){
    if(link.dataset.diagram===item.id)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  const frame=document.createElement('iframe');
  frame.id='diagram-frame';frame.className='diagram-frame';frame.title=item.title;
  frame.allow='fullscreen; clipboard-write';frame.allowFullscreen=true;
  frame.referrerPolicy='no-referrer';frame.src=url.href;
  frame.addEventListener('load',()=>{
    // Use the native playback control once, then preserve the reader's pause choice.
    if(!item.archify||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    try{
      const button=frame.contentDocument?.querySelector('#btn-motion');
      const initialized=sessionStorage.getItem('huasu-architecture-motion-initialized');
      const choice=localStorage.getItem('huasu-architecture-motion-choice');
      if(!initialized&&choice!=='still'&&!localStorage.getItem('archify-motion')&&button?.getAttribute('aria-pressed')==='false')button.click();
      sessionStorage.setItem('huasu-architecture-motion-initialized','1');
      button?.addEventListener('click',()=>{
        localStorage.setItem('huasu-architecture-motion-choice',button.getAttribute('aria-pressed')==='true'?'live':'still');
      });
    }catch{/* A future external viewer keeps its own playback preference. */}
  });
  frameWrap.replaceChildren(frame);
}
window.addEventListener('hashchange',render);
syncToggle();render();
