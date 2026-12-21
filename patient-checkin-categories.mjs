// The five existing patient check-in content entrances. Shared by mobile and PC.
export const PATIENT_CHECKIN_CONTENT_CATEGORIES=Object.freeze([
 Object.freeze({id:'watch',name:'看一看',description:'视频、图文',route:'learning-list',image:'watch'}),
 Object.freeze({id:'play',name:'玩一玩',description:'健康知识小游戏',route:'game-list',image:'play'}),
 Object.freeze({id:'read',name:'读一读',description:'生活健康小知识',route:'learn',image:'read'}),
 Object.freeze({id:'answer',name:'答一答',description:'日常问卷',route:'checkin-questionnaire',image:'answer'}),
 Object.freeze({id:'measure',name:'测一测',description:'记录关键指标',route:'checkin-detail/glucose',image:'measure'})
]);
export function patientCheckinContentName(value){return PATIENT_CHECKIN_CONTENT_CATEGORIES.find(item=>item.id===value||item.name===value)?.name||null;}

export function patientCheckinContentCategory(row={}){
 for(const value of [row.contentCategory,row.contentCategoryId,row.welfareId,row.welfareType,row.behaviorCategory,row.behaviorType]){
  const name=patientCheckinContentName(value);if(name)return name;
 }
 const route=String(row.entryRoute||row.sourceRoute||row.route||'').replace(/^#\/?/,'').split('?')[0],root=route.split('/')[0];
 const entrance={ 'learning-list':'watch','learning-content':'watch','game-list':'play',game:'play',learn:'read',lesson:'read','checkin-questionnaire':'answer' }[root];
 if(entrance)return patientCheckinContentName(entrance);
 // Only known task/entry IDs establish a category. Media type and title are insufficient.
 return patientCheckinContentName({glucose:'measure',feeling:'answer',education:'read',food:'answer',activity:'measure',psychological:'answer',daily:'answer',orientation:'answer',sleep:'measure',medication:row.status==='已查看'?'watch':'answer'}[route.startsWith('checkin-detail/')?route.split('/')[1]:row.taskId]||row.taskId);
}
