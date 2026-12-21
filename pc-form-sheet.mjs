// Layout adapter only. Existing controls, values, bindings and event listeners are retained.
const direct=(node,selector)=>[...node.children].find(child=>child.matches(selector));
function fieldLayout(field,labelSelector,contentSelector){
 if(field.classList.contains('pc-form-field'))return;
 const label=direct(field,labelSelector);if(!label)return;
 let content=contentSelector&&direct(field,contentSelector);
 if(!content){content=document.createElement('div');content.className='pc-form-content';for(const node of [...field.childNodes])if(node!==label)content.append(node);field.append(content);}
 field.classList.add('pc-form-field');label.classList.add('pc-form-label');content.classList.add('pc-form-content');
 if(field.matches('.pca-sheet-wide,.rs-wide')||content.querySelector('textarea,input[type=datetime-local],input[type=file],.rs-occurrences,.rs-supplements,.rs-value-slots>div:nth-child(2)'))field.classList.add('pc-form-wide');
}
export function enhancePcFormSheets(root){
 if(!root?.querySelectorAll||document.body?.dataset.app!=='pc')return;
 for(const sheet of root.querySelectorAll('.pca-record-sheet,.record-sheet')){
  sheet.classList.add('pc-form-sheet');
  for(const section of sheet.querySelectorAll('.pca-sheet-section,.rs-section')){
   section.classList.add('pc-form-section');
   direct(section,'.pca-sheet-section-heading,header')?.classList.add('pc-form-section-heading');
  }
  for(const grid of sheet.querySelectorAll('.pca-sheet-grid,.rs-grid'))grid.classList.add('pc-form-grid');
  for(const field of sheet.querySelectorAll('.pca-sheet-field,.rs-field'))fieldLayout(field,'.pca-field-heading,.rs-field-heading','.pca-field-content');
 }
 for(const field of root.querySelectorAll('.field,label.arc-modal-label,.arc-full-meta-grid>label,.arc-supplement-editor-row>label,form label')){
  if(field.closest('.pc-form-field,.pc-filter-field,.pc-ui-filters,.pc-list-filters,.arc-filters,.pca-record-sheet,.record-sheet,table'))continue;
  if(!direct(field,'span')||!field.querySelector('input:not([type=checkbox]):not([type=radio]):not([type=hidden]),select,textarea,.pca-value,.rs-select'))continue;
  fieldLayout(field,'span');
  const group=field.parentElement;
  if(group?.matches('.grid2,.grid3,.pc-commerce-form-grid,.arc-full-meta-grid,.arc-supplement-editor-row')){group.classList.add('pc-form-grid');(group.closest('form,.modal-content,fieldset')||group).classList.add('pc-form-sheet');}
  else field.classList.add('pc-form-standalone');
 }
 for(const table of root.querySelectorAll('table.pc-detail-table:not([data-ui-list])'))table.classList.add('pc-form-detail');
}
