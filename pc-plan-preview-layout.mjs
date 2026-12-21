import {e} from './ui.mjs?v=20261028c';

export const PC_PLAN_PREVIEW_SECTIONS=[
 ['plan','基线调研表'],
 ['execution','方案执行预览'],
 ['followup','随访预览']
];

export function renderPcPlanPreviewPaper({name,title,meta=[],risk='',baselineHref='',body}){
 const details=meta.filter(Boolean).map(value=>'<span>'+e(value)+'</span>').join('')+
  (risk===null?'':'<span data-pc-plan-risk>风险等级：'+e(risk||'未记录')+'</span>')+
  (baselineHref?'<span><a class="text-button" href="'+e(baselineHref)+'">查看基线调研表</a></span>':'');
 return '<div class="arc-plan-preview"><article class="arc-plan-paper pc-plan-preview-paper" aria-label="'+e(title)+'">'+
  '<header class="arc-plan-cover"><p class="pc-plan-preview-name">'+e(name)+'</p><h1>'+e(title)+'</h1>'+
  (details?'<div class="arc-plan-subtitle">'+details+'</div>':'')+'</header>'+
  '<div class="arc-plan-sections">'+body+'</div></article></div>';
}
