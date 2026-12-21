import {makeSlides} from './slides.mjs?v=5';

const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = (x,y,value,cls='',anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="label ${cls}">${esc(value)}</text>`;
const rect = (x,y,w,h,cls='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="node ${cls}"/>`;
const circle = (x,y,r,cls='') => `<circle cx="${x}" cy="${y}" r="${r}" class="node ${cls}"/>`;
const line = (x1,y1,x2,y2,cls='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="wire ${cls}"/>`;
const path = (d,cls='') => `<path d="${d}" class="wire ${cls}"/>`;
const arrow = (x1,y1,x2,y2,cls='') => {
  const a = Math.atan2(y2-y1,x2-x1), k=9;
  return line(x1,y1,x2,y2,cls)+path(`M${x2-k*Math.cos(a-.45)} ${y2-k*Math.sin(a-.45)} L${x2} ${y2} L${x2-k*Math.cos(a+.45)} ${y2-k*Math.sin(a+.45)}`);
};
const box = (x,y,w,h,label,cls='') => rect(x,y,w,h,cls)+text(x+w/2,y+h/2+8,label);
const person = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${circle(0,-25,18)}${path('M-33 37 V23 Q-33 0 0 0 Q33 0 33 23 V37')}${line(-33,37,33,37)}</g>`;
const personNode = (x,y,label) => circle(x,y,66)+person(x,y-7,.7)+text(x,y+108,label);
const phone = (x,y,w=190,h=295) => rect(x,y,w,h)+line(x+50,y+20,x+w-50,y+20)+line(x+w/2-16,y+h-17,x+w/2+16,y+h-17);
const storefront = (x,y,w=190,label='健管门店') => rect(x,y+38,w,120)+path(`M${x-10} ${y+38} L${x+15} ${y} H${x+w-15} L${x+w+10} ${y+38} Z`)+rect(x+20,y+70,w-85,54)+rect(x+w-50,y+70,30,88)+text(x+w/2,y+203,label);
const documentShape = (x,y,w=126,h=145) => rect(x,y,w,h)+line(x+22,y+38,x+w-22,y+38)+line(x+22,y+67,x+w-22,y+67)+line(x+22,y+96,x+w-38,y+96);

const slides = makeSlides({text,rect,circle,line,path,arrow,box,person,personNode,phone,storefront,documentShape});

function svg(slide,index,thumbnail=false){
  const label=`第 ${index+1} 页：${slide.title}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" ${thumbnail?'aria-hidden="true"':`role="img" aria-label="${esc(label)}"`}>
  ${thumbnail?'':`<title>${esc(label)}</title><desc>${esc(slide.subtitle)}</desc>`}
  <rect width="1280" height="720" fill="#fff"/>
  ${text(76,65,slide.section,'small muted','start')}${text(1204,65,slide.kind,'small','end')}${text(76,120,slide.title,'display','start')}
  <line x1="76" y1="148" x2="1204" y2="148" class="divider"/>
  ${slide.draw()}
  <line x1="76" y1="654" x2="1204" y2="654" class="divider"/>
  ${text(76,690,slide.subtitle,'small muted','start')}${text(1204,690,String(index+1).padStart(2,'0'),'small','end')}
  </svg>`;
}

const nav=document.getElementById('slides-nav');
nav.innerHTML=slides.map((s,i)=>`<button class="slide-nav" type="button" data-page="${i+1}" aria-label="第 ${i+1} 页：${esc(s.title)}"><span class="miniature">${svg(s,i,true)}</span><span class="nav-label"><span class="number">${String(i+1).padStart(2,'0')}</span><span>${esc(s.title)}</span></span><span class="nav-kind">${esc(s.kind)}${s.shots?` · ${s.shots}处截图`:''}</span></button>`).join('');
document.getElementById('total').textContent=`${slides.length} 页`;
const controls={prev:document.getElementById('prev'),next:document.getElementById('next')};
let current=0;
function fromHash(){const match=location.hash.match(/^#page-(\d+)$/);return match?Math.min(slides.length-1,Math.max(0,Number(match[1])-1)):0;}
function show(index,{scroll=false}={}){
  current=Math.min(slides.length-1,Math.max(0,index));
  const s=slides[current];
  document.getElementById('slide').innerHTML=svg(s,current);
  document.getElementById('section-name').textContent=s.section;
  document.getElementById('page-title').textContent=s.title;
  document.getElementById('layout-note').textContent=s.note;
  document.getElementById('page-number').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  document.title=`${String(current+1).padStart(2,'0')} ${s.title}｜AI健康管家系统`;
  controls.prev.disabled=current===0;controls.next.disabled=current===slides.length-1;
  nav.querySelectorAll('button').forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  if(scroll&&matchMedia('(min-width:651px)').matches)nav.children[current].scrollIntoView({block:'nearest'});
}
function go(index){const target=Math.min(slides.length-1,Math.max(0,index));if(target===current)return;location.hash=`page-${String(target+1).padStart(2,'0')}`;}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(b)go(Number(b.dataset.page)-1);});
controls.prev.addEventListener('click',()=>go(current-1));controls.next.addEventListener('click',()=>go(current+1));
window.addEventListener('hashchange',()=>show(fromHash(),{scroll:true}));
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
  if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(e.key)){
    e.preventDefault();go(e.key==='Home'?0:e.key==='End'?slides.length-1:current+(['ArrowRight','PageDown'].includes(e.key)?1:-1));
  }
});
const fullscreen=document.getElementById('fullscreen');
fullscreen.addEventListener('click',async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.getElementById('viewer').requestFullscreen();}
  catch{fullscreen.hidden=true;}
});
if(!document.fullscreenEnabled)fullscreen.hidden=true;
show(fromHash());
