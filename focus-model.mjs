import {ensureDemoTemplates} from './demo-care-templates.mjs?v=20261028c';
import {customConditions,configuredFields} from './configuration-model.mjs?v=20261028c';
// Shared product scope; management labels are not diagnostic conclusions.
export const FIVE_HIGH_NAMES=['高血压','高血脂','高血糖','高尿酸','高同型半胱氨酸血症'];
export const FUTURE_DIRECTIONS=[{id:'constitution',name:'体质调理',enabled:false,phase:'未来扩展'}];
export const MANAGEMENT_DIRECTIONS = [
 {id:'uric',name:'高尿酸',group:'五高管理',metrics:['血尿酸']},
 {id:'lipid',name:'高血脂',group:'五高管理',metrics:['总胆固醇','甘油三酯','低密度脂蛋白胆固醇','高密度脂蛋白胆固醇']},
 {id:'pressure',name:'高血压',group:'五高管理',metrics:['收缩压','舒张压']},
 {id:'glucose',name:'高血糖',group:'五高管理',metrics:['空腹血糖','餐后血糖','糖化血红蛋白']},
 {id:'hcy',name:'高同型半胱氨酸血症',group:'五高管理',metrics:['同型半胱氨酸']},
 {id:'pain',name:'疼痛管理',group:'专项管理',metrics:['疼痛强度NRS']},
 {id:'sleep',name:'睡眠管理',group:'专项管理',metrics:['睡眠时长']},
 {id:'weight',name:'体重管理',group:'专项管理',metrics:['体重','身高','BMI','腰围','步数']}
];
export const LEGACY_DIRECTIONS=[
 {id:'liver',name:'脂肪肝',enabled:false,legacy:true,metrics:['体重','腰围','丙氨酸氨基转移酶ALT','天门冬氨酸氨基转移酶AST']},
 {id:'plaque',name:'颈动脉斑块',enabled:false,legacy:true,metrics:[]}
];
const aliases={'血压记录':'高血压','血糖记录':'高血糖','高血糖':'高血糖','血脂记录':'高血脂','尿酸记录':'高尿酸'};
export const normalizeDirection=name=>aliases[name]||name;
export const directionCatalog=ctx=>[...MANAGEMENT_DIRECTIONS,...customConditions(ctx),...LEGACY_DIRECTIONS];
export const schemaFor=(name,ctx)=>DIRECTION_FIELDS[name]||customConditions(ctx).find(d=>d.name===name)?.fields||[];
export const numericKeys=(name,ctx)=>NUMERIC_FIELD_KEYS[name]||Object.fromEntries(schemaFor(name,ctx).filter(f=>f.type==='number').map(f=>[f.label,f.key]));
export const metricUnit=(name,ctx)=>METRIC_UNITS[name]||configuredFields(ctx).find(f=>f.name===name)?.unit||'';
export function patientDirections(p){
 const values=p.managementDirections?.length?p.managementDirections:p.survey?.focus?.length?p.survey.focus:[p.focus];
 return [...new Set(values.map(normalizeDirection).filter(n=>directionCatalog(p).some(d=>d.name===n)))];
}
export function relevantMetricNames(p){return [...new Set(patientDirections(p).flatMap(n=>directionCatalog(p).find(d=>d.name===n)?.metrics||[]))];}
export const DIRECTION_FIELDS = {
 '高尿酸':[{key:'context',label:'本人既往情况或发作记录'}],
 '高血脂':[{key:'context',label:'已有报告结论及补充情况'}],
 '高血压':[{key:'context',label:'测量条件及补充情况'}],
 '高同型半胱氨酸血症':[{key:'context',label:'已有报告说明与个人安排',type:'textarea'}],
 '高血糖':[{key:'context',label:'已有报告结论及测量背景'}],
 '脂肪肝':[{key:'method',label:'检查方法'},{key:'conclusion',label:'报告原文结论',type:'textarea',required:true}],
 '颈动脉斑块':[
  {key:'side',label:'侧别',type:'select',options:['未记载','左侧','右侧'],required:true},
  {key:'vessel',label:'血管部位（按报告原文）',required:true},
  {key:'lesion',label:'病灶编号或位置描述',required:true},
  {key:'method',label:'检查及测量方法'},
  {key:'length',label:'报告所载长度',type:'number',unit:'mm'},
  {key:'thickness',label:'报告所载厚度',type:'number',unit:'mm'},
  {key:'echo',label:'回声／形态原文'},
  {key:'stenosis',label:'狭窄情况原文'},
  {key:'conclusion',label:'医院报告原文结论',type:'textarea',required:true},
  {key:'review',label:'院方已有复查安排日期',type:'date'},
  {key:'reviewSource',label:'复查安排出处（填写日期时必填）'}
 ],
 '体重管理':[{key:'context',label:'已有安排及活动限制',type:'textarea'}],
 '睡眠管理':[
  {key:'hours',label:'昨晚大约睡了多久',type:'number',unit:'小时'},
  {key:'feeling',label:'睡醒后的感受',type:'select',options:['未填写','比较精神','一般','疲惫／想找人聊聊'],required:true},
  {key:'bedtime',label:'上床时间',type:'time'},{key:'waketime',label:'起床时间',type:'time'},
  {key:'latency',label:'大约入睡用时',type:'number',unit:'分钟'},
  {key:'awakenings',label:'夜醒次数',type:'number',unit:'次'},{key:'impact',label:'日间感受或补充',type:'textarea'}
 ],
 '疼痛管理':[
  {key:'part',label:'哪里不舒服',required:true},
  {key:'intensity',label:'本人疼痛强度NRS（0无痛，10最痛）',type:'number',unit:'分',max:10},
  {key:'feeling',label:'本人的感受',type:'select',options:['未填写','与平时差不多','比平时轻一些','比平时重一些'],required:true},
  {key:'duration',label:'持续情况'},{key:'impact',label:'活动或睡眠受到什么影响',type:'textarea'}
 ]
};
export const NUMERIC_FIELD_KEYS={
 '高尿酸':{'血尿酸':'uric'},
 '高同型半胱氨酸血症':{'同型半胱氨酸':'hcy'},
 '高血脂':{'总胆固醇':'tc','甘油三酯':'tg','低密度脂蛋白胆固醇':'ldl','高密度脂蛋白胆固醇':'hdl'},
 '高血压':{'收缩压':'sbp','舒张压':'dbp'},
 '高血糖':{'空腹血糖':'fasting','餐后血糖':'postmeal','糖化血红蛋白':'hba1c'},
 '脂肪肝':{'体重':'weight','腰围':'waist','丙氨酸氨基转移酶ALT':'alt','天门冬氨酸氨基转移酶AST':'ast'},
 '体重管理':{'体重':'weight','身高':'height','BMI':'bmi','腰围':'waist','步数':'steps'},
 '睡眠管理':{'睡眠时长':'hours'},'疼痛管理':{'疼痛强度NRS':'intensity'}
};
export const METRIC_UNITS={'同型半胱氨酸':'μmol/L','血尿酸':'μmol/L','总胆固醇':'mmol/L','甘油三酯':'mmol/L','低密度脂蛋白胆固醇':'mmol/L','高密度脂蛋白胆固醇':'mmol/L','收缩压':'mmHg','舒张压':'mmHg','空腹血糖':'mmol/L','餐后血糖':'mmol/L','糖化血红蛋白':'%','体重':'kg','身高':'cm','BMI':'kg/m²','腰围':'cm','步数':'步','睡眠时长':'小时','疼痛强度NRS':'分','丙氨酸氨基转移酶ALT':'U/L','天门冬氨酸氨基转移酶AST':'U/L'};
for(const [direction,keys] of Object.entries(NUMERIC_FIELD_KEYS))for(const [label,key] of Object.entries(keys)){
 if(!DIRECTION_FIELDS[direction].some(f=>f.key===key))DIRECTION_FIELDS[direction].unshift({key,label,type:'number',unit:METRIC_UNITS[label]});
}
export function upgradeFocus(db){
 migrateScope(db);
 db.conditions??=[];
 for(const t of db.templates){t.direction??=normalizeDirection(t.name);t.monitorItems??=[];t.questions??='';t.interventions??='';t.assessmentCriteria??='';t.source??='既有原型模板，需核对出处';t.knowledgeIds??=[];t.version??=1;}

 for(const [name,unit] of Object.entries(METRIC_UNITS))if(!db.fields.some(f=>f.name===name))db.fields.push({name,unit});
 for(const d of MANAGEMENT_DIRECTIONS){
  if(!db.templates.some(t=>normalizeDirection(t.name)===d.name))db.templates.push({id:'focus-'+d.id,name:d.name,goal:'按个人已确认安排记录和反馈，观察本轮变化',frequency:'由管理师按个人情况填写',period:28,metrics:d.metrics.join(','),status:'待审核'});
 }
 for(const p of db.patients){
  Object.defineProperty(p,'_conditions',{value:db.conditions,configurable:true,enumerable:false});Object.defineProperty(p,'_fields',{value:db.fields,configurable:true,enumerable:false});

  p.managementDirections??=patientDirections(p);p.directionRecords??=[];p.directionBaseline??={};p.referrals??=[];
  p.cycle.directions??=[...p.managementDirections];p.cycle.directionGoals??={};p.cycle.directionBaseline??={};
  p.cycle.directionPlans??={};p.directionFollowups??=[];p.directionAssessments??=[];
  p.family.readOnlyMvp=true;
 }
 ensureDemoTemplates(db);return db;
}
export function validateDirectionRecord(p,v){
 const schema=schemaFor(v.direction,p);if(!schema.length)throw Error('请选择本期管理方向');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(v.date||'')||!v.source?.trim())throw Error('请填写日期和资料来源');
 if(v.reportId&&!p.reports.some(r=>r.id===v.reportId))throw Error('关联报告不属于当前客户');
 const fields={};
 for(const f of schema){
  const value=v.fields?.[f.key]??'';
  if(f.required&&(!String(value).trim()||value==='未填写'))throw Error('请填写'+f.label);
  if(f.type==='number'&&value!==''){
   const n=Number(value);if(!Number.isFinite(n)||n<0||(f.key==='hours'&&n>24)||(f.max!==undefined&&n>f.max))throw Error('请核对'+f.label);
   fields[f.key]=n;
  }else{
   if(f.type==='select'&&!f.options.includes(value))throw Error('请核对'+f.label);
   if(f.type==='date'&&value&&!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('请核对'+f.label);
   if(f.type==='time'&&value&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))throw Error('请核对'+f.label);
   fields[f.key]=String(value).trim();
  }
 }
 if(v.direction==='颈动脉斑块'&&fields.review&&!fields.reviewSource)throw Error('请记录复查日期的出处');
 return fields;
}
export function plaqueComparison(a,b){
 if(!a||!b)return '等待同部位复查资料';
 if(a.direction!=='颈动脉斑块'||b.direction!=='颈动脉斑块')return '记录类型不同';
 if([a,b].some(r=>r.status!=='已核对'))return '资料待人工核对';
 const keys=['side','vessel','lesion','method'];
 if([a.fields.side,b.fields.side].includes('未记载')||keys.some(k=>!a.fields[k]||!b.fields[k]||a.fields[k]!==b.fields[k]))return '部位或测量口径不同／缺失，暂不可直接比较';
 return '同部位同口径资料，可由真人对照；不自动判断疗效';
}

// Migrate management labels and keyed plans, never rewrite original report text or knowledge references.
export function migrateScope(db){
 if(db.managementScopeVersion===2)return db;
 const visit=node=>{
  if(!node||typeof node!=='object')return;
  if(Array.isArray(node)){node.forEach((v,i)=>{if(v==='糖尿病')node[i]='高血糖';else visit(v);});return;}
  for(const key of Object.keys(node)){
   if(['sourceRefs','source','mockText','original','text','conclusion','sourceText','importedFile'].includes(key))continue;
   if(key==='糖尿病'){node['高血糖']??=node[key];delete node[key];}
   const k=key==='糖尿病'?'高血糖':key,v=node[k];
   if(typeof v==='string'&&['name','direction','focus','template','title'].includes(k))node[k]=v.replaceAll('糖尿病','高血糖');
   else visit(v);
  }
 };
 visit(db);db.managementScopeVersion=2;return db;
}
