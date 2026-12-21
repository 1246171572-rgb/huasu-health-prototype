import {e} from './ui.mjs?v=20261028c';

const rows=items=>Array.isArray(items)?items:[];
const controlName=(kind,id)=>'followup-'+kind+':'+String(id);
const own=(value,key)=>value&&Object.hasOwn(value,key);
const printable=value=>{
 if(value===null||value===undefined||value==='')return '';
 if(Array.isArray(value))return value.map(printable).filter(Boolean).join('、');
 if(typeof value==='object')return own(value,'value')?printable(value.value):Object.values(value).map(printable).filter(Boolean).join('、');
 return String(value);
};
const readValue=(form,name)=>{
 const control=form?.elements?.namedItem?.(name);
 return control&&'value' in control?String(control.value??''):undefined;
};
const itemLabel=item=>String(item.label||'')+(item.unit&&item.unit!=='原记录单位'?'（'+item.unit+'）':'');
const itemAttributes=item=>'data-followup-item-id="'+e(item.id)+'" data-followup-source-field="'+e(item.sourceFieldId||'')+'"';
const textarea=(item,kind,value,label)=>'<textarea name="'+e(controlName(kind,item.id))+'" data-followup-item-control="'+e(kind)+'" aria-label="'+e(itemLabel(item)+' · '+label)+'" rows="2" style="width:100%;min-width:0">'+e(value)+'</textarea>';
const sheet=(headers,widths,body,kind)=>'<div class="pc-form-sheet" data-followup-sheet="'+kind+'"><table class="pc-form-detail" data-ui-detail style="width:100%;table-layout:fixed"><colgroup>'+widths.map(width=>'<col style="width:'+width+'">').join('')+'</colgroup><thead><tr>'+headers.map(label=>'<th scope="col">'+e(label)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>';

export function renderContactFollowupItems(items,{values={},requirements={},readonly=false}={}){
 const list=rows(items);if(!list.length)return '';
 const standard=item=>own(requirements,item.sourceFieldId)?printable(requirements[item.sourceFieldId]):printable(item.standard);
 return sheet(['随访项目','随访标准','随访内容','本次记录'],['18%','27%','28%','27%'],list.map(item=>{
  const value=own(values,item.id)?printable(values[item.id]):'';
  return '<tr '+itemAttributes(item)+'><th scope="row">'+e(itemLabel(item))+'</th><td class="pc-form-content"><div class="pca-value">'+e(standard(item)||'—')+'</div></td><td class="pc-form-content"><div class="pca-value">'+e(item.question||'—')+'</div></td><td class="pc-form-content">'+(readonly?'<div class="pca-value">'+e(value||'—')+'</div>':textarea(item,'record',value,'本次记录'))+'</td></tr>';
 }).join(''),'contact');
}

export function collectContactFollowupItems(form,items){
 return Object.fromEntries(rows(items).map(item=>[item.id,(readValue(form,controlName('record',item.id))??'').trim()]));
}
