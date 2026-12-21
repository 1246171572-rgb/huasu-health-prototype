import definition from './baseline-form-definition.mjs';
import {e} from './ui.mjs?v=20261028c';

const formName=direction=>direction.name+'基线表单';
const href=direction=>'#archive-config/forms/excel-baseline-'+direction.id;
const typeName=field=>({number:'数值',text:'文本',textarea:'长文本',select:'单选',multiselect:'多选',date:'日期',datetime:'日期时间',time:'时间',file:'附件'}[field.type]||'文本');

export function baselineLibraryResults(query=''){
 const rows=definition.directions.filter(direction=>[direction.name,formName(direction)].some(value=>value.includes(query.trim())));
 return '<div class="arc-table-toolbar"><strong>病种基线表单</strong><span class="arc-muted">共 '+rows.length+' 张表单</span></div><div class="arc-table-scroll"><table class="arc-table arc-library-table"><colgroup><col style="width:65px"><col style="width:190px"><col><col style="width:100px"><col style="width:100px"><col style="width:120px"></colgroup><thead><tr><th>序号</th><th>病种／管理方向</th><th>表单名称</th><th class="arc-number">指标数量</th><th class="arc-number">分型选项</th><th class="arc-fixed-right">操作</th></tr></thead><tbody>'+rows.map((direction,index)=>'<tr data-row-key="'+direction.id+'"><td>'+Number(index+1)+'</td><td>'+e(direction.name)+'</td><td><a class="arc-text-button" href="'+href(direction)+'">'+e(formName(direction))+'</a></td><td class="arc-number">'+direction.fields.length+' 项</td><td class="arc-number">'+(direction.classification?.options?.length?direction.classification.options.length+' 项':'—')+'</td><td class="arc-fixed-right"><a class="arc-text-button" href="'+href(direction)+'">查看表单</a></td></tr>').join('')+(rows.length?'':'<tr><td colspan="6" class="arc-no-form">没有符合条件的表单</td></tr>')+'</tbody></table></div>';
}

export function renderBaselineLibrary(query=''){
 return '<section class="arc-panel"><div class="arc-filters"><label for="baseline-library-search">病种／表单名称</label><label class="arc-search"><input id="baseline-library-search" type="search" data-archive-control="baseline-search" aria-label="病种／表单名称" placeholder="搜索病种或表单名称" value="'+e(query)+'"></label><button type="button" class="btn secondary" data-act="pc-archive-baseline-reset">重置</button></div><div id="baseline-library-results">'+baselineLibraryResults(query)+'</div></section>';
}

export function renderBaselineDefinition(id){
 const direction=definition.directions.find(direction=>id==='excel-baseline-'+direction.id);if(!direction)return null;
 const fields=[...(direction.classification?[direction.classification]:[]),...direction.fields];
 return '<div class="pc-title"><h1>'+e(formName(direction))+'</h1><a class="btn secondary" href="#archive-config/forms">返回表单库</a></div><section class="arc-panel"><div class="arc-table-scroll"><table class="arc-table arc-bordered arc-field-table"><colgroup><col style="width:65px"><col style="width:220px"><col style="width:120px"><col style="width:120px"><col></colgroup><thead><tr><th>序号</th><th>字段名称</th><th>填写类型</th><th>单位</th><th>选项</th></tr></thead><tbody>'+fields.map((field,index)=>'<tr data-row-key="'+field.id+'"><td>'+Number(index+1)+'</td><td>'+e(field.label)+'</td><td>'+typeName(field)+'</td><td>'+e(field.unit||'—')+'</td><td>'+e(field.options?.join('、')||'—')+'</td></tr>').join('')+'</tbody></table></div></section>';
}
