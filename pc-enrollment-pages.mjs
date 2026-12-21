// Enrollment owns its detail routes while reusing the existing page renderers.
export const PC_ENROLLMENT_PAGE_ENTRIES=[
 {id:'intake',route:'care/intake/baseline',menu:'care/intake',label:'基线录入'},
 {id:'analysis',route:'assessments?nav=intake&reportCategory=stage',label:'阶段评估'},
 {id:'plan',route:'care/plan',label:'方案列表'},
 {id:'execution',route:'execution/patients',label:'干预执行'},
 {id:'followup',route:'followups/today',label:'随访执行'},
 {id:'evaluation',route:'execution/evaluation',label:'总结复盘'},
 {id:'exit-assessment',route:'assessments/stage?nav=enrollment',label:'评估办理'},
 {id:'exit',route:'care/exit/handling',label:'出组办理'}
];
const clean=route=>String(route||'').replace(/^#/,'');
export function pcEnrollmentEntryFor(route){
 const value=clean(route),[path,query='']=value.split('?'),params=new URLSearchParams(query);
 if(path==='assessments')return params.get('nav')==='intake'&&(!params.get('reportCategory')||params.get('reportCategory')==='stage')?PC_ENROLLMENT_PAGE_ENTRIES[1]:null;
 if(path==='assessments/stage'&&params.get('nav')!=='enrollment')return null;
 if(path==='care/intake/baseline'&&params.has('view'))return null;
 return PC_ENROLLMENT_PAGE_ENTRIES.find(entry=>entry.route.split('?')[0]===path)||null;
}
export function pcEnrollmentPageInfo(route){
 const value=clean(route),[path,query='']=value.split('?'),match=path.match(/^care\/pages\/([^/]+)\/([^/]+)$/);
 if(!match)return null;
 const entry=PC_ENROLLMENT_PAGE_ENTRIES.find(entry=>entry.id===match[1]);if(!entry)return null;
 let source;try{source=decodeURIComponent(match[2]);}catch{return null;}
 if(!/^[a-z][a-z0-9-]*(?:[/?]|$)/.test(source)||source.startsWith('care/pages/'))return null;
 const from=new URLSearchParams(query).get('from'),origin=from&&pcEnrollmentEntryFor(from)?.id===entry.id?from:entry.route;
 return {entry,source,origin,route:value,detail:true};
}
export function pcEnrollmentSourceRoute(route){return pcEnrollmentPageInfo(route)?.source||clean(route);}
export function pcEnrollmentScope(route){
 const page=pcEnrollmentPageInfo(route);if(page)return page;
 const entry=pcEnrollmentEntryFor(route);
 return entry?{entry,source:clean(route),origin:clean(route),route:clean(route),detail:false}:null;
}
export function pcEnrollmentPageRoute(target,scope){
 const value=clean(target);if(!scope||!value||pcEnrollmentPageInfo(value))return value;
 if(value===scope.origin)return scope.origin;
 return 'care/pages/'+scope.entry.id+'/'+encodeURIComponent(value)+'?from='+encodeURIComponent(scope.origin);
}
// Keep the originating menu when a full record opens in the workbench.
const detailRoute=route=>/^(?:client\/|care\/record\/|assessments\/(?:record\/|scores\b|cycles\b)|followups\/(?:history|task)\/)/.test(route);
let activeScope=null,pendingNavigation=null,bound=false;
export function resolvePcEnrollmentNavigation(route){
 const value=clean(route),pending=pendingNavigation;
 pendingNavigation=null;
 if(pending&&Date.now()-pending.at<2000&&detailRoute(value))return pcEnrollmentPageRoute(value,pending.scope);
 return value;
}

function scopeLink(anchor,scope){
 const href=anchor.getAttribute('href');
 if(!href?.startsWith('#'))return;
 const target=clean(href);
 if(target.startsWith('care/pages/'))return;
 if(anchor.classList.contains('pc-client-workspace-back')||/^返回/.test(anchor.textContent.trim())&&!detailRoute(target)){
  anchor.setAttribute('href','#'+scope.origin);
  anchor.textContent='返回'+scope.entry.label;
 }else if(detailRoute(target)){
  anchor.setAttribute('href','#'+pcEnrollmentPageRoute(target,scope));
  anchor.removeAttribute('target');
  anchor.removeAttribute('rel');
 }
}

export function mountPcEnrollmentNavigation(root,route){
 activeScope=pcEnrollmentScope(route);
 if(!bound&&typeof document!=='undefined'){
  const capture=event=>{
   pendingNavigation=null;
   if(!activeScope||!event.target.closest?.('.pc-content,#modal-root'))return;
   const anchor=event.target.closest?.('a[href]');
   if(anchor){scopeLink(anchor,activeScope);return;}
   // Some record actions set location.hash in a button or form handler.
   if(event.target.closest?.('button,form,[data-act]'))pendingNavigation={scope:activeScope,at:Date.now()};
  };
  for(const type of ['click','change','submit'])document.addEventListener(type,capture,true);
  bound=true;
 }
 if(activeScope)root.querySelector('.pc-content')?.querySelectorAll('a[href^="#"]').forEach(anchor=>scopeLink(anchor,activeScope));
}
