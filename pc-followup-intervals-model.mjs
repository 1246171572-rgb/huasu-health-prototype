import {NV1_KEY,NV1_UI_FIELDS,NV1_DISEASES,NV1_SCENES,initialNv1} from './nv1-prototype.mjs';

export {NV1_KEY};
export const FOLLOWUP_INTERVAL_FIELDS=NV1_UI_FIELDS.intervals;
const copy=value=>JSON.parse(JSON.stringify(value));
function originalState(storage){
 let raw;try{raw=storage?.getItem(NV1_KEY);}catch{throw Error('暂时无法读取原有随访配置');}
 if(raw===null||raw===undefined)return {version:1};
 let state;try{state=JSON.parse(raw);}catch{throw Error('原有随访配置格式无效，请保留原数据');}
 if(!state||typeof state!=='object'||Array.isArray(state)||state.version!==1||state.intervals!==undefined&&!Array.isArray(state.intervals))throw Error('原有随访配置格式无效，请保留原数据');
 return state;
}
const intervals=state=>copy(state.intervals??initialNv1().intervals);
export function readFollowupIntervals(storage=globalThis.localStorage){return intervals(originalState(storage));}
export function followupIntervalOptions(storage=globalThis.localStorage){
 const state=originalState(storage),base=initialNv1();
 return {diseaseId:[['all','全部病种'],...NV1_DISEASES.map(row=>[row.id,row.name])],
  tierId:(state.tiers||base.tiers).map(row=>[row.id,row.name]),stageId:(state.stages||base.stages).map(row=>[row.id,row.name]),
  scene:copy(NV1_SCENES),unit:['天','周','月'].map(value=>[value,value])};
}
function writable(role){if(!['manager','admin'].includes(role))throw Error('请登录工作人员账号');}
function persist(state,rows,storage){
 const next={...state,intervals:rows};
 try{if(typeof storage?.setItem!=='function')throw Error();storage.setItem(NV1_KEY,JSON.stringify(next));}
 catch{throw Error('随访配置未保存，请保留输入并重试');}
}
function expectedRecord(row,expected){
 if(expected!==undefined&&JSON.stringify(row)!==(typeof expected==='string'?expected:JSON.stringify(expected)))throw Error('配置已变化，请重新打开');
}
const newId=()=> 'intervals-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
export function saveFollowupInterval(value,{storage=globalThis.localStorage,role,expected}={}){
 writable(role);const state=originalState(storage),rows=intervals(state),index=value.id?rows.findIndex(row=>row.id===value.id):-1;
 if(value.id&&index<0)throw Error('配置已变化，请重新打开');
 const before=index<0?undefined:rows[index];expectedRecord(before,expected);
 const patch=Object.fromEntries(Object.keys(FOLLOWUP_INTERVAL_FIELDS).filter(key=>Object.hasOwn(value,key)).map(key=>[key,value[key]]));
 const next={...before,...patch,id:before?.id||newId()};
 if(index<0)rows.push(next);else rows[index]=next;
 persist(state,rows,storage);return copy(next);
}
export function copyFollowupInterval(id,{storage=globalThis.localStorage,role,expected}={}){
 writable(role);const state=originalState(storage),rows=intervals(state),row=rows.find(item=>item.id===id);
 if(!row)throw Error('配置已变化，请重新打开');expectedRecord(row,expected);
 const next={...row,id:newId(),status:'草稿'};rows.push(next);persist(state,rows,storage);return copy(next);
}
export function disableFollowupInterval(id,{storage=globalThis.localStorage,role,expected}={}){
 writable(role);const state=originalState(storage),rows=intervals(state),row=rows.find(item=>item.id===id);
 if(!row)throw Error('配置已变化，请重新打开');expectedRecord(row,expected);
 row.status='停用';persist(state,rows,storage);return copy(row);
}
