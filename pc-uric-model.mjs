import {observations,baselineObservation,validateCareFollowup,validCareDate} from './care-model.mjs?v=20261028c';
export const URIC_METRICS=[['血尿酸','μmol/L'],['血肌酐','μmol/L'],['血尿素氮','mmol/L'],['体重','kg'],['BMI','kg/m²'],['腰围','cm'],['步数','步']];
export const URIC_CHOICES={joint:['未了解','无新不适','有新不适'],frequency:['未了解','没有','偶尔','经常'],execution:['未了解','完成','部分完成','未完成','无既有安排']};
const text=v=>String(v??'').trim();
export function requireUric(p){if(!p.managementDirections?.includes('高尿酸'))throw Error('客户未选择高尿酸管理方向');}
export function uricObservations(p,key){
 const rows=key==='血尿酸'?observations(p,'高尿酸',key):['体重','BMI','腰围','步数'].includes(key)?observations(p,'体重管理',key):[];
 if(['血肌酐','血尿素氮'].includes(key)){
  p.reports.forEach(r=>(r.values||[]).filter(v=>v.key===key).forEach(v=>rows.push({...v,id:r.id,date:r.date,source:r.source,status:r.status,kind:'报告',record:r})));
  p.metrics.filter(m=>m.key===key).forEach(m=>rows.push({...m,status:m.verified?'已核对':'待核对',kind:'指标',record:m}));
 }
 (p.pcUric?.measurements||[]).forEach(r=>r.values.filter(v=>v.key===key).forEach(v=>rows.push({...v,id:r.id,date:r.date,source:r.source,status:r.status,kind:'PC补充',record:r})));
 return rows.sort((a,b)=>b.date.localeCompare(a.date));
}
export function uricBaseline(p,key){const original=baselineObservation(p,key==='血尿酸'?'高尿酸':'体重管理',key),common=p.cycle.baseline?.find(r=>r.key===key);return common&&(!original||common.date>=original.date)?{...common,status:common.verified?'已核对':'待核对',record:common}:original;}
export function uricFollowups(p){return [...p.directionFollowups.filter(r=>r.direction==='高尿酸'),...(p.pcUric?.examples||[])].sort((a,b)=>b.date.localeCompare(a.date));}
export function uricProfileValues(p,v,today){
 requireUric(p);
 const allowed={goutHistory:['未了解','本人报告有既往情况','已有院方结论','本人报告无既往情况'],kidneyHistory:['未了解','已有肾脏相关情况','本人报告无相关情况'],waterLimit:['未了解','有院方限制','已核对无院方限制']};
 for(const [key,options] of Object.entries(allowed))if(!options.includes(v[key]))throw Error('请核对基本情况选项');
 if(!text(v.source))throw Error('请填写基本情况来源');
 if(v.waterLimit==='有院方限制'&&!text(v.limitNotes))throw Error('请记录院方限制内容和出处');
 if(text(v.waterPlan)&&!text(v.waterPlanSource))throw Error('请填写个人饮水安排出处');
 if(v.reviewDate&&(!validCareDate(v.reviewDate)||v.reviewDate<today||!text(v.reviewSource)))throw Error('请核对院方复查日期及出处');
 return {...Object.fromEntries(['goutHistory','goutNotes','kidneyHistory','waterLimit','limitNotes','waterPlan','waterPlanSource','reviewDate','reviewSource','source'].map(k=>[k,text(v[k])])),date:today};
}
export function uricMeasurementValues(p,v,today){
 requireUric(p);
 if(!validCareDate(v.date)||v.date>today||!text(v.source)||!v.reviewed)throw Error('请核对指标日期、来源和记录内容');
 if(v.reportId&&!p.reports.some(r=>r.id===v.reportId))throw Error('关联报告不属于当前客户');
 const values=URIC_METRICS.flatMap(([key,unit],i)=>{
  const raw=v['metric'+i];if(raw===undefined||raw==='')return [];
  const value=Number(raw);if(!Number.isFinite(value)||value<0)throw Error('请核对'+key);
  return [{key,unit,value}];
 });
 if(!values.length)throw Error('至少补充一个已有指标');
 return {date:v.date,source:text(v.source),reportId:v.reportId||'',values,status:'已核对'};
}
export function uricFollowupValues(p,v,today){
 requireUric(p);
 const detail={};
 for(const [key,kind] of Object.entries({joint:'joint',alcohol:'frequency',sweetDrinks:'frequency',purineFood:'frequency',water:'execution',activity:'execution',medication:'execution',recheck:'execution'})){
  if(!URIC_CHOICES[kind].includes(v[key]))throw Error('请核对随访选项');detail[key]=v[key];
 }
 for(const k of ['jointPart','jointStart','jointDuration','jointImpact','dietDifficulty','waterDifficulty','activityDifficulty','reminderDifficulty'])detail[k]=text(v[k]);
 if(detail.joint==='有新不适'&&!detail.jointPart)throw Error('有新不适时请记录部位');
 if(detail.joint==='有新不适'&&detail.jointStart&&(!validCareDate(detail.jointStart)||detail.jointStart>v.date))throw Error('请核对不适开始日期');
 if(detail.joint!=='有新不适')for(const k of ['jointPart','jointStart','jointDuration','jointImpact'])detail[k]='';
 if(v.reportId&&!p.reports.some(r=>r.id===v.reportId&&r.date<=v.date))throw Error('关联报告不属于当前客户或晚于随访日期');
 const report=p.reports.find(r=>r.id===v.reportId);detail.report=report?{id:report.id,name:report.name,date:report.date,source:report.source,status:report.status,values:structuredClone(report.values)}:null;
 detail.profile=structuredClone(p.pcUric?.profile||{});
 detail.shared=URIC_METRICS.slice(3).map(([key])=>({key,record:uricObservations(p,key).find(r=>r.date<=v.date)})).filter(r=>r.record).map(({key,record:r})=>({key,value:r.value,unit:r.unit,date:r.date,source:r.source,status:r.status}));
 const execution=`饮酒：${detail.alcohol}；含糖饮料：${detail.sweetDrinks}；高嘌呤食物：${detail.purineFood}；饮水：${detail.water}；活动：${detail.activity}；既有用药：${detail.medication}；复查：${detail.recheck}`;
 const concerns=[detail.joint,detail.jointPart,detail.jointDuration,detail.jointImpact,detail.dietDifficulty,detail.waterDifficulty,detail.activityDifficulty,detail.reminderDifficulty].filter(Boolean).join('；');
 const core=validateCareFollowup(p,{...v,direction:'高尿酸',monitoring:text(v.monitoring)||(report?`关联已有报告：${report.name} · ${report.date} · ${report.status}`:'本次未提供新报告，保留已有记录'),execution,concerns},today);
 if(!v.reviewed)throw Error('请确认已核对本次记录');
 return {core,detail};
}
export function ensurePcUricExamples(db){
 if(!db.isPcMock)return db;
 const p=db.patients.find(p=>p.mockCase&&p.managementDirections?.includes('高尿酸'));if(!p||p.pcUric)return db;
 p.pcUric={profile:{goutHistory:'本人报告有既往情况',goutNotes:'Mock：曾反馈左足关节不适，院方结论待提供',kidneyHistory:'未了解',waterLimit:'未了解',waterPlan:'尚待核对个人安排',waterPlanSource:'Mock随访访谈',reviewDate:'2026-10-26',reviewSource:'Mock院方复查安排示例，非真实医嘱',source:'预置Mock资料，非真实访谈',date:'2026-10-05'},measurements:[{id:'uric-demo-metrics',date:'2026-10-05',source:'预置Mock指标示例，非真实检测',status:'已核对',cycleId:p.cycle.id,values:[{key:'血肌酐',value:88,unit:'μmol/L'},{key:'血尿素氮',value:5.8,unit:'mmol/L'},{key:'体重',value:75,unit:'kg'},{key:'BMI',value:26.6,unit:'kg/m²'},{key:'腰围',value:98,unit:'cm'},{key:'步数',value:4200,unit:'步'}]}],examples:[{id:'uric-demo-followup',direction:'高尿酸',cycleId:p.cycle.id,date:'2026-10-05',author:'预置Mock样例',source:'预置Mock电话访谈，非真实服务',status:'Demo示例',minutes:8,next:'2026-10-12',nextMethod:'电话',agreed:false,disposition:'继续健康管理',monitoring:'Mock：已有血尿酸资料480μmol/L，等待后续报告',conclusion:'Mock：下次核对关节反馈与个人安排，不预设饮水量',pcUric:{joint:'无新不适',alcohol:'偶尔',sweetDrinks:'偶尔',purineFood:'未了解',water:'未了解',activity:'部分完成',medication:'无既有安排',recheck:'未完成',activityDifficulty:'Mock：散步后感到疲劳，个人活动安排待核对'}}]};
 return db;
}
