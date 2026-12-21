import {validCareDate} from './care-model.mjs';
import {bloodPressureGroups} from './measurement-records.mjs';
import {load,save,action,TODAY} from './store.mjs';
import {MOBILE_DATE} from './patient-showcase-data.mjs';
const metricKeys={sbp:'收缩压',dbp:'舒张压',glucose:'空腹血糖',hba1c:'糖化血红蛋白',ldl:'低密度脂蛋白胆固醇',tg:'甘油三酯',tc:'总胆固醇',hdl:'高密度脂蛋白胆固醇',urate:'血尿酸',hcy:'同型半胱氨酸',weight:'体重',alt:'丙氨酸氨基转移酶ALT',ast:'天门冬氨酸氨基转移酶AST'};
const units={sbp:'mmHg',dbp:'mmHg',glucose:'mmol/L',hba1c:'%',ldl:'mmol/L',tg:'mmol/L',tc:'mmol/L',hdl:'mmol/L',urate:'μmol/L',hcy:'μmol/L',weight:'kg',alt:'U/L',ast:'U/L'};
const directions={bp:'高血压',glucose:'高血糖',lipid:'高血脂',urate:'高尿酸',hcy:'高同型半胱氨酸血症',weight:'体重管理'};
const ids={收缩压:['bp','sbp'],舒张压:['bp','dbp'],空腹血糖:['glucose','glucose','空腹'],餐后血糖:['glucose','glucose','餐后2小时'],随机血糖:['glucose','glucose','随机'],糖化血红蛋白:['glucose','hba1c'],总胆固醇:['lipid','tc'],甘油三酯:['lipid','tg'],低密度脂蛋白胆固醇:['lipid','ldl'],高密度脂蛋白胆固醇:['lipid','hdl'],血尿酸:['urate','urate'],同型半胱氨酸:['hcy','hcy'],体重:['weight','weight']};
export function indicatorRecords(p){
 const rows=[];
 for(const group of bloodPressureGroups(p.metrics))rows.push({...group,condition:'bp',kind:'record',demo:group.readings.some(r=>r.demo)});
 for(const m of p.metrics){const mapping=ids[m.key];if(!mapping||mapping[0]==='bp'||m.unit!==units[mapping[1]])continue;const [condition,k,type]=mapping;rows.push({id:m.id,condition,kind:'record',date:m.measuredAt||m.date,source:m.source,values:{[k]:m.value},type,status:m.verified?'已核对':'待核对',demo:!!m.demo});}
 for(const report of p.reports){
  const grouped=new Map();for(const v of report.values){const mapping=ids[v.key];if(!mapping||v.unit!==units[mapping[1]])continue;const [condition,k,type]=mapping,key=condition+':'+(type||'');if(!grouped.has(key))grouped.set(key,{id:report.id+'-'+key,condition,kind:'report',date:report.date,source:report.source,values:{},type,status:report.status,conclusion:report.mockText||report.name});grouped.get(key).values[k]=v.value;if(k==='hba1c')grouped.get(key).hba1cDate=report.date;}rows.push(...grouped.values());
 }
 return rows;
}
export function appendIndicatorRecord(db,pid,r,{consent=false,family=false}={}){
 const p=db.patients.find(p=>p.id===pid);if(!p)throw Error('未找到客户档案');if(family)throw Error('家属当前仅查看资料');if(!p.logged)throw Error('请先在“我的”登录后保存资料');
 if(!p.consent&&!consent)throw Error('请确认将本次资料用于健康记录与管理师核对');
 if(!directions[r.condition]||!r.source?.trim()||!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(r.date)||(!validCareDate(r.date.slice(0,10))||!Number.isFinite(Date.parse(r.date)))||r.date.slice(0,10)>(p.showcase?MOBILE_DATE:TODAY))throw Error('请核对管理方向、日期与来源');
 if(Object.entries(r.values).some(([k,v])=>!units[k]||!Number.isFinite(v)||v<=0))throw Error('请核对指标及单位');
 if(r.condition==='bp'&&r.kind!=='report'&&(!Number.isFinite(r.values.sbp)||!Number.isFinite(r.values.dbp)||r.values.sbp<=r.values.dbp))throw Error('请完整记录收缩压和舒张压，并核对数值');
 if(!p.consent)action(db,'consent',{pid,value:true},p.name);
 const keyFor=k=>k==='glucose'?r.type==='餐后2小时'?'餐后血糖':r.type==='随机'?'随机血糖':'空腹血糖':metricKeys[k];
 if(r.kind==='report'){
  const values=Object.entries(r.values).map(([k,value])=>({key:keyFor(k),value,unit:units[k]}));
  action(db,'save-report',{pid,report:{name:directions[r.condition]+'报告',type:'检验报告',date:r.date.slice(0,10),source:r.source,values,direction:directions[r.condition],mockText:r.conclusion||values.map(v=>`${v.key}：${v.value} ${v.unit}`).join('\n'),fileName:r.file||'',userEntered:true,status:'待核对'}},p.name);
 }else {const groupId='measurement-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);for(const [k,value] of Object.entries(r.values)){
  action(db,'record-metric',{pid,key:keyFor(k),value,unit:units[k],date:r.date.slice(0,10),source:r.source},p.name);
  const m=p.metrics.at(-1);m.verified=false;m.measuredAt=r.date;m.measurementType=r.type||'';m.cycleId=p.cycle.id;m.measurementGroupId=groupId;m.scene=r.scene||'';if(r.period)m.period=r.period;if(r.validForTrend===false)m.validForTrend=false;if(r.qualityReason)m.qualityReason=r.qualityReason;if(r.deviceId)m.deviceId=r.deviceId;
 }}
 return db;
}
export function readIndicatorRecords(pid){const db=load(),p=db.patients.find(p=>p.id===pid);return p?indicatorRecords(p):[];}
export function saveIndicatorRecord(pid,r,options){const draft=load();appendIndicatorRecord(draft,pid,r,options);save(draft);return indicatorRecords(draft.patients.find(p=>p.id===pid));}
