import {makeSlides} from './slides.mjs?v=6';

const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,v,cls='',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="label ${cls}">${esc(v)}</text>`;
const rect=(x,y,w,h,cls='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h>60?12:7}" class="node ${cls}"/>`;
const circle=(x,y,r,cls='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="node ${cls}"/>`;
const line=(x1,y1,x2,y2,cls='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="wire ${cls}"/>`;
const path=(d,cls='')=>`<path d="${d}" class="wire ${cls}"/>`;
const arrow=(x1,y1,x2,y2,cls='')=>{const a=Math.atan2(y2-y1,x2-x1),k=8;return line(x1,y1,x2,y2,cls)+path(`M${x2-k*Math.cos(a-.45)} ${y2-k*Math.sin(a-.45)} L${x2} ${y2} L${x2-k*Math.cos(a+.45)} ${y2-k*Math.sin(a+.45)}`);};
const box=(x,y,w,h,v,cls='')=>{const accent=/AI 健康管家|动态业务编排|同一客户健康档案|个人管理方案|长期随访|业务适配层/.test(v);return rect(x,y,w,h,`${cls} ${accent?'accent-node':''}`)+text(x+w/2,y+h/2+8,v,accent?'accent-label':'');};
const person=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${circle(0,-25,18)}${path('M-33 37 V23 Q-33 0 0 0 Q33 0 33 23 V37')}${line(-33,37,33,37)}</g>`;
const personNode=(x,y,v)=>circle(x,y,66,'accent-node')+person(x,y-7,.7)+text(x,y+108,v);
const phone=(x,y,w=190,h=295)=>rect(x,y,w,h)+line(x+50,y+20,x+w-50,y+20)+line(x+w/2-16,y+h-17,x+w/2+16,y+h-17);
const storefront=(x,y,w=190,v='健管门店')=>rect(x,y+38,w,120)+path(`M${x-10} ${y+38} L${x+15} ${y} H${x+w-15} L${x+w+10} ${y+38} Z`)+rect(x+20,y+70,w-85,54)+rect(x+w-50,y+70,30,88)+text(x+w/2,y+203,v);
const documentShape=(x,y,w=126,h=145)=>rect(x,y,w,h)+line(x+22,y+38,x+w-22,y+38)+line(x+22,y+67,x+w-22,y+67)+line(x+22,y+96,x+w-38,y+96);
const shots={
  '客户移动端/AI健康管家对话':'patient-chat',
  'PC客户基线档案':'pc-baseline',
  '综合分析报告':null,
  '客户移动端/个人方案':'patient-plan',
  'PC分类表单库':'pc-form-library',
  'PC标准模板详情':'pc-standard-template',
  '客户移动端':'patient-care',
  '健管师H5':'professional-work',
  'PC客户档案列表':'pc-clients',
  'PC客户详情/随访 / 服务记录':'pc-followup'
};
let renderId=0,activeId='',thumbnailMode=false;
const capture=(x,y,w,h,labels)=>{
  const rows=Array.isArray(labels)?labels:[labels],file=shots[rows.join('/')];
  if(!file)return `<g data-capture-missing="${esc(rows.join('/'))}">`+rect(x,y,w,h,'dashed')+text(x+w/2,y+h/2-10,rows.join(' '))+text(x+w/2,y+h/2+30,'截图待补','small muted')+'</g>';
  const id=`${activeId}-shot-${x}-${y}`,mobile=w/h<.8,radius=mobile?16:9;
  const open=thumbnailMode?'<g>':`<a href="./assets/${file}.png?v=2" target="_blank" aria-label="放大${esc(rows.join(' '))}" class="image-action">`;
  return `<g data-capture="${esc(file)}"><defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}"/></clipPath></defs>`+
    `<rect x="${x-5}" y="${y-5}" width="${w+10}" height="${h+10}" rx="${radius+5}" class="${mobile?'image-device':'image-frame'}" style="filter:drop-shadow(0 8px 12px #244d3d20)"/>`+
    open+`<image href="./assets/${file}.png?v=2" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" clip-path="url(#${id})"/>`+(thumbnailMode?'</g>':'</a>')+'</g>';
};
const slides=makeSlides({text,rect,circle,line,path,arrow,box,person,personNode,phone,storefront,documentShape,capture});
function hero(){
  const node=(x,y,w,h,v)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="hero-node"/>`+text(x+w/2,y+h/2+8,v,'hero-label');
  return `<rect width="1280" height="720" fill="#143c30"/><circle cx="1105" cy="90" r="310" fill="#1c4939"/><circle cx="1230" cy="715" r="300" fill="#1b4536"/>`+
    text(76,84,'AI 智能体 × 健康管理 × O2O 服务','hero-small','start')+text(76,254,'AI 健康管家系统','hero-title','start')+
    text(76,328,'专业健康管理','hero-label','start')+text(76,373,'客户持续运营与门店服务','hero-label','start')+text(76,426,'非医疗健康管理','hero-small','start')+
    [['客户体验',76,527],['运营成本',326,527],['商业增长',76,615],['规模复制',326,615]].map(([v,x,y])=>line(x,y-38,x+150,y-38,'hero-line')+text(x,y,v,'hero-value','start')).join('')+
    circle(925,365,105,'hero-hub')+text(925,355,'AI 健康管家','large')+text(925,395,'持续服务与协调','small')+
    line(925,260,925,226,'hero-line')+line(820,365,775,365,'hero-line')+line(1030,365,1075,365,'hero-line')+line(925,470,925,519,'hero-line')+
    node(805,162,240,64,'AI 智能体')+node(625,326,150,78,'专业管理')+node(1075,326,150,78,'门店服务')+node(805,519,240,78,'客户运营')+
    text(1204,682,'01','hero-small','end');
}
function svg(slide,index,thumbnail=false){
  thumbnailMode=thumbnail;
  activeId=`color-${++renderId}`;
  const content=index===0?hero():`<rect width="1280" height="720" fill="#fff"/><rect x="0" y="0" width="1280" height="9" fill="#277862"/>`+
    `<circle cx="1252" cy="50" r="140" fill="#f3f8f3"/>`+
    text(76,61,slide.section,'kicker','start')+text(1204,61,slide.kind,'type','end')+text(76,120,slide.title,'display','start')+
    `<rect x="76" y="144" width="54" height="4" rx="2" fill="#b9d7a6"/>`+
    slide.draw()+`<line x1="76" y1="654" x2="1204" y2="654" class="divider"/>`+
    text(76,690,slide.subtitle,'small muted','start')+text(1204,690,String(index+1).padStart(2,'0'),'small muted','end');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" class="slide-${index+1}" ${thumbnail?'aria-hidden="true"':`role="group" aria-label="第${index+1}页 ${esc(slide.title)}"`}>${thumbnail?'':`<title>${esc(slide.title)}</title>`}${content}</svg>`;
}
const nav=document.getElementById('slides-nav');
nav.innerHTML=slides.map((s,i)=>`<button class="slide-nav" type="button" data-page="${i+1}" aria-label="第 ${i+1} 页：${esc(s.title)}"><span class="miniature">${svg(s,i,true)}</span><span class="nav-label"><span class="number">${String(i+1).padStart(2,'0')}</span><span>${esc(s.title)}</span></span><span class="nav-kind">${esc(s.kind)}</span></button>`).join('');
document.getElementById('total').textContent=`${slides.length} 页`;
let current=0;
const prev=document.getElementById('prev'),next=document.getElementById('next');
function fromHash(){const m=location.hash.match(/^#page-(\d+)$/);return m?Math.min(slides.length-1,Math.max(0,Number(m[1])-1)):0;}
function show(index,{scroll=false}={}){
  current=Math.min(slides.length-1,Math.max(0,index));const s=slides[current];
  document.getElementById('slide').innerHTML=svg(s,current);
  document.getElementById('section-name').textContent=s.section;
  document.getElementById('page-title').textContent=s.title;
  document.getElementById('layout-note').textContent=document.querySelector('#slide [data-capture-missing]')?'综合分析报告截图待补，其余原型画面可点击放大。':s.shots?'原型画面可点击放大查看。':'';
  document.getElementById('page-number').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  document.title=`${String(current+1).padStart(2,'0')} ${s.title}｜彩色设计版`;
  prev.disabled=current===0;next.disabled=current===slides.length-1;
  nav.querySelectorAll('button').forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  if(scroll&&matchMedia('(min-width:651px)').matches)nav.children[current].scrollIntoView({block:'nearest'});
}
function go(index){const t=Math.min(slides.length-1,Math.max(0,index));if(t!==current)location.hash=`page-${String(t+1).padStart(2,'0')}`;}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(b)go(Number(b.dataset.page)-1);});
prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go(current+1));
window.addEventListener('hashchange',()=>show(fromHash(),{scroll:true}));
window.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?slides.length-1:current+(['ArrowRight','PageDown'].includes(e.key)?1:-1));}});
const fullscreen=document.getElementById('fullscreen');
fullscreen.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.getElementById('viewer').requestFullscreen();}catch{fullscreen.hidden=true;}});
if(!document.fullscreenEnabled)fullscreen.hidden=true;
const imageViewer=document.getElementById('image-viewer');
document.getElementById('slide').addEventListener('click',e=>{
  const link=e.target.closest('.image-action');if(!link)return;
  e.preventDefault();const label=link.getAttribute('aria-label').replace(/^放大/,'');
  document.getElementById('image-title').textContent=label;
  const full=document.getElementById('image-full');full.alt=label;full.src=link.getAttribute('href');
  imageViewer.showModal();
});
document.getElementById('image-close').addEventListener('click',()=>imageViewer.close());
show(fromHash());
