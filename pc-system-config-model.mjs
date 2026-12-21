// Local configuration Mock only; no device, model or medical-system connection.
const clean=value=>typeof value==='string'?value.trim():'';
const copy=value=>structuredClone(value);
const forbidden=/医生|医师|护士|专家团|医疗级|医疗服务|诊疗|诊断|鉴别诊断|处方|开药|调药|辨证|针灸|治疗方案|医疗康复/;
export const PC_SYSTEM_CONFIG_FIELDS=[
 {entity:'wearableDevice',key:'id',label:'设备配置编号',type:'text',browserPath:'db.pcSystemConfig.devices[].id',technical:true},
 {entity:'wearableDevice',key:'name',label:'设备名称',type:'text',browserPath:'db.pcSystemConfig.devices[].name',required:true},
 {entity:'wearableDevice',key:'type',label:'设备类型',type:'select',options:['可穿戴手环','可穿戴手表','其他可穿戴设备'],browserPath:'db.pcSystemConfig.devices[].type',required:true},
 {entity:'wearableDevice',key:'manufacturer',label:'厂商',type:'text',browserPath:'db.pcSystemConfig.devices[].manufacturer',required:true},
 {entity:'wearableDevice',key:'status',label:'状态',type:'select',options:['未接入','已停用'],browserPath:'db.pcSystemConfig.devices[].status',required:true},
 {entity:'wearableDevice',key:'description',label:'说明',type:'textarea',browserPath:'db.pcSystemConfig.devices[].description'},
 {entity:'serviceAgent',key:'id',label:'智能体配置编号',type:'text',browserPath:'db.pcSystemConfig.agents[].id',technical:true},
 {entity:'serviceAgent',key:'name',label:'名称',type:'text',browserPath:'db.pcSystemConfig.agents[].name',required:true},
 {entity:'serviceAgent',key:'audience',label:'服务对象',type:'select',options:['客户','工作人员','内部岗位能力'],browserPath:'db.pcSystemConfig.agents[].audience',required:true},
 {entity:'serviceAgent',key:'scope',label:'职责范围',type:'textarea',browserPath:'db.pcSystemConfig.agents[].scope',required:true},
 {entity:'serviceAgent',key:'status',label:'状态',type:'select',options:['配置可用','已停用'],browserPath:'db.pcSystemConfig.agents[].status',required:true},
 {entity:'serviceAgent',key:'description',label:'说明',type:'textarea',browserPath:'db.pcSystemConfig.agents[].description'},
 {entity:'systemAccount',key:'id',label:'账号编号',type:'text',browserPath:'db.accounts[].id',technical:true},
 {entity:'systemAccount',key:'name',label:'工作人员姓名',type:'text',browserPath:'db.accounts[].name',required:true},
 {entity:'systemAccount',key:'role',label:'角色',type:'select',options:['健康管理师','管理员'],browserPath:'db.accounts[].role',required:true},
 {entity:'systemAccount',key:'scope',label:'健管师服务客户',type:'text',browserPath:'db.accounts[].scope',rule:'沿用已有客户ID逗号分隔记录；管理员范围为全部客户；菜单权限由独立角色配置决定'},
 {entity:'systemAccount',key:'enabled',label:'启用此账号',type:'boolean',browserPath:'db.accounts[].enabled'}
];
export function systemConfigFields(entity){return PC_SYSTEM_CONFIG_FIELDS.filter(field=>field.entity===entity);}
const agentSeeds=[
 {id:'agent-health-butler',name:'AI健康管家',audience:'客户',scope:'需求了解、资料记录、健康教育、生活方式支持、提醒与服务协调',status:'配置可用',description:'客户统一对话入口'},
 {id:'agent-care-assistant',name:'AI健管师',audience:'工作人员',scope:'整理资料、汇总已有评估与健康管理方案，提交真人健康管理师确认',status:'配置可用',description:'面向工作人员的非医疗服务助手'},
 {id:'agent-nutrition-support',name:'营养支持',audience:'内部岗位能力',scope:'日常饮食记录整理与非医疗营养支持，协助真人营养师',status:'配置可用',description:'由统一入口调用，不增加客户侧智能体选择'},
 {id:'agent-emotional-support',name:'心理支持',audience:'内部岗位能力',scope:'日常情绪、压力与社会支持记录整理，协助真人心理咨询师',status:'配置可用',description:'由统一入口调用，不增加客户侧智能体选择'},
 {id:'agent-customer-tags',name:'客户标签生成智能体',audience:'内部岗位能力',scope:'客户标签生成和标签库整理建议',status:'配置可用',description:''},
 {id:'agent-health-education',name:'健康教育推送智能体',audience:'内部岗位能力',scope:'个性化健康教育内容推荐与送审',status:'配置可用',description:''}
];
export function ensureSystemConfig(db){
 if(!db||typeof db!=='object')throw Error('未找到系统配置');
 db.pcSystemConfig??={};const config=db.pcSystemConfig;
 if(!Array.isArray(config.devices))config.devices=[{id:'wearable-config-1',name:'日常活动手环',type:'可穿戴手环',manufacturer:'待配置',status:'未接入',description:'日常活动资料采集设备'}];
 if(!Array.isArray(config.agents))config.agents=copy(agentSeeds);
 for(const id of ['agent-customer-tags','agent-health-education'])if(!config.agents.some(row=>row.id===id))config.agents.push(copy(agentSeeds.find(row=>row.id===id)));
 if(!Number.isSafeInteger(config.sequence)||config.sequence<2)config.sequence=2;
 return config;
}
function cleanedValues(entity,draft){
 if(!draft||typeof draft!=='object')throw Error('请核对配置内容');
 const values={};
 for(const field of systemConfigFields(entity).filter(field=>!field.technical)){
  const value=clean(draft[field.key]);
  if(field.required&&!value)throw Error('请填写'+field.label);
  if(field.options&&!field.options.includes(value))throw Error('请核对'+field.label);
  if(value.length>1000)throw Error(field.label+'内容过长');
  values[field.key]=value;
 }
 if(forbidden.test([values.name,values.scope,values.description].filter(Boolean).join(' ')))throw Error('仅支持非医疗健康管理配置，请核对名称和职责内容');
 return values;
}
export function saveWearableDeviceConfig(db,draft){
 const values=cleanedValues('wearableDevice',draft),config=ensureSystemConfig(db),id=clean(draft.id),existing=id?config.devices.find(row=>row.id===id):null;
 if(id&&!existing)throw Error('未找到设备配置');
 if(config.devices.some(row=>row.id!==id&&row.name===values.name))throw Error('设备名称已存在');
 const row={id:id||'wearable-config-'+config.sequence++,...values};
 if(existing)config.devices[config.devices.indexOf(existing)]=row;else config.devices.push(row);
 return copy(row);
}
export function saveServiceAgentConfig(db,draft){
 const values=cleanedValues('serviceAgent',draft),config=ensureSystemConfig(db),id=clean(draft.id),existing=config.agents.find(row=>row.id===id),seed=agentSeeds.find(row=>row.id===id);
 if(!existing||!seed)throw Error('仅可编辑已有的非医疗服务角色');
 if(values.audience!==seed.audience)throw Error('服务对象须与已有岗位定位一致');
 if(config.agents.some(row=>row.id!==id&&row.name===values.name))throw Error('智能体名称已存在');
 const row={id,...values};config.agents[config.agents.indexOf(existing)]=row;return copy(row);
}
