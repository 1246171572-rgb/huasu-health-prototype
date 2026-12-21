export const CONDITION_INDICATORS=Object.freeze({
 '高尿酸':'urate','高血脂':'lipid','高血压':'bp','高血糖':'glucose','糖尿病':'glucose','高同型半胱氨酸血症':'hcy','体重管理':'weight','睡眠管理':'sleep','疼痛管理':'pain','脂肪肝':'liver','颈动脉斑块':'plaque'
});
export function conditionIndicatorId(name,route=''){
 const id=route.split('/')[1];
 return Object.values(CONDITION_INDICATORS).includes(id)?id:CONDITION_INDICATORS[name]||'urate';
}
export function conditionIndicatorHref(name,{route='',patient='p1',mock='',embedded=false}={}){
 const q=new URLSearchParams({condition:conditionIndicatorId(name,route),patient});
 if(mock)q.set('mock',mock);
 if(embedded)q.set('embedded','1');
 return 'condition-indicators.html?'+q;
}
