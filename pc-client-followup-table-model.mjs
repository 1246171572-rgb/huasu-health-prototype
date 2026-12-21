import {catalogue,getForm} from './archive-indicator-config-model.mjs';

const sortTime=row=>row.date?String(row.date)+'T'+String(row.time??''):String(row.dueAt??'');
const formCategory=row=>{
 const categoryId=getForm(row.formId)?.categoryId||'',category=catalogue.categories.find(item=>item.id===categoryId);
 return {categoryId:category?.id||'',categoryName:category?.name.replace('（通用基本档案）','')||''};
};

export function buildClientFollowupTableRows(periodicRows=[],formRows=[]){
 const rows=[
  ...periodicRows.map(row=>({...row,...formCategory(row),sourceType:row.kind==='contact'?'contact':'periodic',sourceLabel:row.kind==='contact'?'补充记录':'周期安排'})),
  ...formRows.map(row=>({...row,...formCategory(row),content:Object.hasOwn(row,'content')?row.content:row.issues??'',sourceType:'form',sourceLabel:'表单随访'}))
 ];
 return rows.map((row,order)=>({row,order,time:sortTime(row)}))
  .sort((left,right)=>left.time&&right.time?left.time.localeCompare(right.time)||left.order-right.order:left.time?-1:right.time?1:left.order-right.order)
  .map(({row},index)=>({...row,index:index+1}));
}
