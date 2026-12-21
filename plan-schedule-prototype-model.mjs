// Shared UI fields and Mock configuration. This module renders no UI and runs no task engine.
import {getTemplate,getForm} from './archive-indicator-config-model.mjs';
import {NV1_SERVICE_SOURCE as NV1} from './pc-nv1-service-source.mjs';

export const PROTOTYPE_ARCHIVE_KEY='huasuo-pc-archive-prototype-nv1-v2',LEGACY_PROTOTYPE_ARCHIVE_KEY='huasuo-pc-archive-prototype-v1';
export const ACCOMPANY_ROLE='陪诊';
export const ACCOMPANY_HOSPITALS=['中心医院','人民医院'];
export const ACCOMPANY_TEAM_REVISION_KEY='global/accompany-personnel-version';
export const ACCOMPANY_PEOPLE=[
 {id:'accompany-wang',name:'王晓梅',role:ACCOMPANY_ROLE,provider:'华溯健康陪诊服务团队',hospital:ACCOMPANY_HOSPITALS[0],skills:'熟悉门诊流程 · 老年人陪同',years:3,rating:'4.9',order:3,status:'启用'},
 {id:'accompany-liu',name:'刘文静',role:ACCOMPANY_ROLE,provider:'华溯健康陪诊服务团队',hospital:'',skills:'检查陪同 · 就诊沟通协助',years:2,rating:'4.8',order:4,status:'启用'}
];
const KEY=PROTOTYPE_ARCHIVE_KEY,LEGACY=LEGACY_PROTOTYPE_ARCHIVE_KEY;
const f=(key,label,type='text',options)=>({key,label,type,options});
export const ACCOMPANY_TEAM_FIELDS=[f('hospital','挂靠医院','select',[['','自由人员'],...ACCOMPANY_HOSPITALS.map(name=>[name,name])]),f('provider','服务提供方'),f('skills','擅长'),f('years','服务经验（年）','number'),f('rating','评价')];
const status=f('status','状态','select',['启用','停用']);
const common=[f('order','顺序','number'),f('source','Excel来源'),f('boundaryNote','内容调整说明','textarea'),status];
const nodeFields=[f('scene','群组','scenes'),f('tiers','适用客群分层','tiers'),f('stageId','管理阶段','stages'),f('week','周次'),f('relativeTime','时间节点'),f('dimension','动作维度'),f('tool','执行工具','tools'),f('role','责任岗位','roles'),f('target','服务对象'),f('privacy','可见范围与隐私要求','textarea')];
const defs={
 tiers:{title:'客群分层',fields:[f('name','分层名称'),f('customerName','对客名称'),f('description','客户状态','textarea'),f('content','动作标准','textarea'),...common]},
 stages:{title:'管理阶段',fields:[f('name','阶段名称'),f('duration','阶段时段'),f('range','适用月／周／日范围'),f('focus','服务重点','textarea'),f('condition','已有适用条件','textarea'),...common]},
 scenes:{title:'个人群与家庭群',fields:[f('name','群组名称'),f('composition','群组组成','textarea'),f('target','服务对象'),f('privacy','可见范围与隐私要求','textarea'),...common]},
 tools:{title:'执行工具',fields:[f('name','工具名称'),f('description','使用说明','textarea'),...common]},
 roles:{title:'责任岗位',fields:[f('name','岗位名称'),f('responsibility','职责','textarea'),...common]},
 content:{title:'服务内容字典',fields:[f('disease','适用管理方向'),f('tier','客群分层','tiers'),f('dimension','内容维度'),f('action','服务内容','textarea'),f('tool','执行工具','tools'),f('material','素材形式'),...common]},
 execution:{title:'完整执行计划',bound:true,fields:[f('itemId','计划事项ID'),f('name','节点名称'),...nodeFields,f('action','执行内容','textarea'),f('relationship','情感经营与服务说明','textarea'),f('formId','适用记录表','forms'),f('fieldRefs','应提交记录及字段引用','textarea'),f('requirements','填写要求','textarea'),f('date','计划日期','date'),f('time','安排时间','time'),f('frequency','原有频次'),f('responsible','实际负责人'),f('limits','已有适用限制','textarea'),f('flow','服务流程节点引用'),f('version','版本'),...common]},
 followup:{title:'主动随访计划',bound:true,fields:[f('nodeId','计划节点ID'),f('name','节点名称'),...nodeFields,f('understand','了解事项与联系内容','textarea'),f('support','支持内容','textarea'),f('records','原有记录要求','textarea'),f('nextAgreement','原有后续约定要求','textarea'),f('requirements','本人准备事项','textarea'),f('date','计划联系日期','date'),f('time','联系时间','time'),f('frequency','原有联系频次'),f('responsible','实际真人负责人'),f('method','联系方式'),f('flow','服务流程节点引用'),f('version','版本'),...common]},
 flows:{title:'服务节点与流程',bound:true,fields:[f('name','节点名称'),...nodeFields,f('content','具体执行动作与内容','textarea'),f('relationship','情感经营与服务说明','textarea'),f('responsible','实际负责人'),f('executionRef','执行计划事项引用'),f('followupRef','随访计划节点引用'),f('version','版本'),...common]},
 team:{title:'真人服务团队',fields:[f('name','真人成员姓名'),f('role','岗位','roles'),...ACCOMPANY_TEAM_FIELDS,f('responsibility','职责','textarea'),f('serviceTime','服务时间'),f('channel','联系渠道'),f('visibility','对客展示范围'),f('customers','当前负责客户','textarea'),...common]},
 reports:{title:'报告交付规则',bound:true,fields:[f('name','规则名称'),f('kind','报告类型'),f('range','内容范围','textarea'),f('node','交付节点'),f('relativeTime','交付时间节点'),f('scene','适用群组','scenes'),f('tiers','客群分层','tiers'),f('stageId','管理阶段','stages'),f('tool','执行工具','tools'),f('role','责任岗位','roles'),f('responsible','实际负责人'),f('channel','交付渠道'),f('explanation','原有文字或语音讲解安排','textarea'),f('confirmation','真人确认要求','textarea'),f('version','版本'),...common]},
 external:{title:'外部健康服务入口',fields:[f('provider','外部提供方'),f('name','入口名称'),f('url','真实入口地址','url'),f('description','服务说明','textarea'),f('scope','适用范围','textarea'),f('grade','服务性质','select',['非医疗级','医疗级（院方系统承接）']),f('availability','可用性记录'),f('checkedAt','检查日期','date'),...common]},
 packages:{title:'适用服务包与版本',bound:true,fields:[f('packageId','服务包ID'),f('name','服务包名称'),f('version','服务包版本'),f('projects','包含服务项目','textarea'),f('quantity','已有数量'),f('validity','有效期'),f('provider','提供方'),f('grade','服务性质','select',['非医疗级','医疗级（院方系统承接）']),f('entry','购买承接入口','url'),f('snapshot','服务组成快照','textarea'),...common]},
 cycle:{title:'标准服务周期与配置引用',bound:true,fields:[f('duration','原标准服务周期'),f('stages','阶段名称与顺序','textarea'),f('range','适用月／周／日范围'),f('scene','适用群组','scenes'),f('tiers','客群分层','tiers'),f('condition','已有适用条件','textarea'),f('configurationVersion','共用配置版本'),f('formsVersion','适用表单版本'),f('packageVersion','服务包版本'),f('executionVersion','执行计划版本'),f('followupVersion','主动随访计划版本'),f('updatedBy','更新人'),f('updatedAt','更新时间','datetime-local'),...common]}
};
const read=(key,storage=globalThis.localStorage)=>{try{return JSON.parse(storage?.getItem(key)||'{}');}catch{return {};}};
const state=storage=>read(KEY,storage);
const write=value=>globalThis.localStorage.setItem(KEY,JSON.stringify(value));
const clean=v=>Array.isArray(v)?v.join('／'):String(v??'');
const settings=type=>rowsOf(type,globalCtx());
const slot=(type,ctx)=>defs[type].bound?(ctx.id||'_shared')+'@'+ctx.version+'/'+type:'global/'+type;

const nodeDetails={
 'nv1-sheet1-row5':{requirements:'核对本人基本资料与已有报告，告诉健康管理师本期希望改善的日常事项。',records:'本人基本资料、已提供报告和本期关注事项',support:'解释本期安排、记录入口和联系方法，协助准备已有资料。'},
 'nv1-sheet1-row6':{understand:'这三天的饮食、活动、睡眠与本人感受，以及执行时遇到的困难。',requirements:'准备这三天的饮食、活动、睡眠与本人感受记录，以及希望沟通的问题。',records:'本次联系时间、本人感受、日常记录和需要协助的事项',support:'一起回顾日常记录，了解执行困难，解释已有生活安排。'},
 'nv1-sheet1-row18':{understand:'本周日常记录、执行情况、本人反馈和希望进一步了解的问题。',requirements:'查看本人本周的日常记录，准备希望健管师解释的问题。',records:'本人周报、语音说明、执行困难和本人反馈',support:'提供本人周报及语音说明，回顾记录与日常执行情况。'},
 'nv1-sheet1-row27':{understand:'本人愿意分享的生活近况、家庭陪伴和日常支持需要。',requirements:'按本人意愿准备希望交流的生活、家庭或日常陪伴话题。',records:'本人愿意分享的生活近况、支持需要及后续联系约定',support:'倾听本人生活近况，讨论日常陪伴与家庭支持需要。'},
 'nv1-sheet2-row3':{requirements:'家庭成员了解公共生活安排；个人健康资料继续单独查看。',records:'已沟通的公共服务安排和家庭成员提出的生活问题',support:'说明家庭公共内容与个人资料的查看范围，分享一般生活科普。'},
 'nv1-sheet2-row4':{understand:'本人周报中的记录、语音说明和需要健康管理师解释的内容。',requirements:'本人单独查看自己的周报和语音，记下希望解释的问题。',records:'本人周报、说明内容、本人反馈和后续约定',support:'单独解释本人周报和已有记录，不在群内公开个人资料。'},
 'nv1-sheet3-row3':{requirements:'查看家庭共同活动摘要，个人记录和完整报告仍分别查看。',records:'家庭公共活动摘要，不记录其他成员个人健康明细',support:'回顾家庭共同生活安排和参与情况，不公开个人指标。'},
 'nv1-sheet3-row4':{understand:'本人报告、语音说明，以及希望继续沟通的问题。',requirements:'本人准备自己的报告与问题，不向其他成员分享个人资料。',records:'本人报告、语音说明、本人问题和下次联系约定',support:'逐一私信解释各自的报告和已有安排，尊重个人资料范围。'},
 'nv1-sheet3-row9':{understand:'本人提出的日常协助需求、事情发生的时间、实际感受和已有资料。',requirements:'说明事情发生时间、本人实际感受、已有记录和希望获得的日常协助。',records:'本人提出的问题、已有资料、服务协调及外部就医指引记录',support:'私信了解本人需要，协助整理已有资料；需要医学判断时指引外部真人医生。'}
};
function nodeDetail(n){const value=nodeDetails[n.id]||{};return {understand:value.understand||n.action||'本人近期记录与日常支持需要',responsible:'陈晓敏',frequency:n.time||'按当前安排',time:'15:00',method:String(n.tool||'').includes('语音')?'企业微信语音':'电话／企业微信',requirements:value.requirements||'准备本人已有日常记录，以及希望沟通的问题。',records:value.records||'本次联系内容、本人反馈和需要继续记录的事项',support:value.support||n.action||'回顾本人已有记录，解释日常服务安排。',nextAgreement:'本次沟通后与本人约定下次联系时间和需要继续记录的事项。',limits:n.privacy||'仅限非医疗健康管理，个人资料单独查看。'};}

const sampleNodes=()=>NV1.nodes||[];
const baseNode=n=>({...nodeDetail(n),...n,sourceNodeId:n.id,stage:settings('stages').find(x=>x.id===n.stageId)?.name||n.stage,stageId:n.stageId,scene:n.scene,sceneName:settings('scenes').find(x=>x.id===n.scene)?.name||n.sceneName,tiers:clean(n.tiers).split(/[\/、，,]/).map(label=>{const original=(NV1.tiers||[]).find(t=>t.name===label||t.name.replace(/[类档]$/,'')===label);return original?settings('tiers').find(t=>t.id===original.id)?.name||label:label;}).join('／'),relativeTime:n.time,time:nodeDetail(n).time,tool:n.tool,role:n.role,order:n.order||0,status:'启用',version:'V1.0'});
function defaults(type,ctx){
 const nodes=sampleNodes();
 if(['tiers','stages','scenes','tools','roles'].includes(type))return (NV1[type]||[]).map((r,i)=>({...r,order:i+1,status:r.status||'启用'}));
 if(type==='team')return [
  {id:'mock-service-member-1',name:'陈晓敏',role:'管家',responsibility:'日常联系、记录提醒与服务协调',serviceTime:'周一至周六 09:00—18:00',channel:'企业微信、电话',visibility:'向本人及本人授权的家属展示',customers:'李淑芬',order:1,status:'启用'},
  {id:'mock-service-member-2',name:'周安宁',role:'健管师',responsibility:'回顾已有记录、讲解生活安排与阶段随访',serviceTime:'周一至周五 09:00—17:30',channel:'企业微信、预约电话',visibility:'向本人展示',customers:'王秀英',order:2,status:'启用'},
  ...ACCOMPANY_PEOPLE
 ];
 if(type==='packages')return [{id:'mock-service-package-1',packageId:'1001',name:'日常健康管理服务包',version:ctx.version,projects:'日常记录指导、每周生活回顾、健康教育讲解',quantity:'3项服务',validity:'30天',provider:'华溯健康管理服务团队',grade:'非医疗级',entry:'',snapshot:'日常记录指导1次；每周生活回顾4次；健康教育讲解2次',order:1,status:'启用'}];
 if(type==='content')return (NV1.content||[]).map((r,i)=>({...r,order:i+1,status:'启用'}));
 if(type==='flows')return nodes.map((n,i)=>({...baseNode(n),order:i+1,content:n.action,executionRef:n.id,followupRef:n.followup?n.id:'',version:ctx.version}));
 if(type==='execution')return nodes.map((n,i)=>({...baseNode(n),order:i+1,itemId:n.id,action:n.action,flow:n.id,version:ctx.version}));
 if(type==='followup'){let chosen=nodes.filter(n=>n.followup);if(!chosen.length)chosen=(NV1.nodes||[]).filter(n=>n.followup).slice(0,4);return chosen.map((n,i)=>({...baseNode(n),order:i+1,nodeId:n.id,understand:nodeDetail(n).understand,support:nodeDetail(n).support,records:nodeDetail(n).records,nextAgreement:nodeDetail(n).nextAgreement,method:nodeDetail(n).method,flow:n.id,version:ctx.version}));}
 if(type==='reports')return (NV1.nodes||[]).filter(n=>n.report).slice(0,3).map((n,i)=>({...baseNode(n),order:i+1,name:n.name,kind:n.name,range:n.action,node:n.id,version:ctx.version}));
 if(type==='cycle')return [{id:'nv1-cycle',duration:'按当前所选阶段安排',stages:settings('stages').map(r=>r.name).join(' → '),range:settings('stages').map(r=>r.range||r.duration).join('；'),configurationVersion:'NV1 Excel',source:NV1.file,status:'启用',order:1}];
 return [];
}
function materializeRows(type,rows){return rows.map(row=>{if(!['execution','followup'].includes(type))return row;const source=sampleNodes().find(node=>node.id===(row.sourceNodeId||row.id));if(!source)return row;const fallback=nodeDetail(source),value={...fallback,...row};if(row.time===source.time)value.time=fallback.time;if(type==='followup'&&clean(row.support)===clean(source.relationship))value.support=fallback.support;if(type==='followup'&&row.understand===source.action)value.understand=fallback.understand;return value;});}
function rowsOf(type,ctx,storage){
 const key=slot(type,ctx),saved=state(storage);
 if(Object.hasOwn(saved,key)){
  const rows=saved[key];
  if(type==='team'&&rows.length&&!saved[ACCOMPANY_TEAM_REVISION_KEY]&&!rows.some(row=>row.role===ACCOMPANY_ROLE))return [...rows,...ACCOMPANY_PEOPLE.filter(person=>!rows.some(row=>row.id===person.id))];
  return materializeRows(type,rows);
 }
 const legacy=read(LEGACY,storage)[key]||[],rows=defaults(type,ctx);
 return materializeRows(type,[...rows.filter(r=>!legacy.some(x=>x.id===r.id)),...legacy]);
}
const globalCtx=()=>({id:'',version:'V1.0'});

export const PROTOTYPE_ARCHIVE_DEFINITIONS=defs;
export const PLAN_SCHEDULE_FIELDS={execution:defs.execution.fields,followup:defs.followup.fields};
export const readPrototypeArchiveState=state;
export const writePrototypeArchiveState=write;
export const prototypeArchiveSlot=slot;
export const readPrototypeArchiveRows=rowsOf;
export const prototypeArchiveGlobalContext=globalCtx;
export const prototypeArchiveSettings=settings;
export const cleanPrototypeArchiveValue=clean;
const clone=value=>JSON.parse(JSON.stringify(value));
const list=value=>Array.isArray(value)?value:[];
export function displayPlanScheduleValue(row,key,values={}){
 const raw=row?.[key],resolve=(kind,value)=>list(values[kind]).find(item=>item.id===value||item.name===value)?.name||value;
 if(key==='stageId')return clean(resolve('stages',raw)||row?.stage)||'—';
 if(key==='scene')return clean(resolve('scenes',raw)||row?.sceneName)||'—';
 if(key==='formId')return getForm(raw)?.name||clean(raw)||'—';
 const kind={tiers:'tiers',tier:'tiers',tool:'tools',role:'roles'}[key];
 if(kind)return clean(clean(raw).split(/[／/、，,]/).filter(Boolean).map(value=>resolve(kind,value)))||'—';
 return clean(raw)||'—';
}
export function readSharedServicePlanDetails(){
 return {
  fields:PLAN_SCHEDULE_FIELDS,
  execution:rowsOf('execution',globalCtx()),
  followup:rowsOf('followup',globalCtx()),
  ...Object.fromEntries(['stages','tiers','scenes','tools','roles'].map(kind=>[kind,settings(kind)]))
 };
}
export function readPlanSchedules(templateId,options={}){
 const record=options.customerId?read('huasuo-pc-client-plan-ui-20261107')[options.customerId]:null;
 const sourceTemplateId=record?.sourceTemplateId||templateId||'';
 const template=getTemplate(sourceTemplateId)||getTemplate(templateId);
 const version=options.version||record?.draft?.version||template?.version||'V1.0';
 const customerPlanId=options.customerPlanId||record?.draft?.id||(options.customerId?'client-plan-'+options.customerId:'');
 const sourceCtx={id:sourceTemplateId,version},customerCtx={id:customerPlanId,version},saved=state();
 const planRows=type=>{const key=slot(type,customerCtx);return clone(customerPlanId&&Object.hasOwn(saved,key)?materializeRows(type,saved[key]):rowsOf(type,sourceCtx));};
 const result={templateId:sourceTemplateId,sourceTemplateId,customerPlanId,templateName:record?.draft?.name||template?.name||'个人健康管理方案',version,fields:PLAN_SCHEDULE_FIELDS,execution:planRows('execution'),followup:planRows('followup'),cycle:clone(rowsOf('cycle',sourceCtx)),packages:clone(rowsOf('packages',sourceCtx))};
 for(const kind of ['stages','tiers','scenes','tools','roles'])result[kind]=clone(settings(kind));
 return result;
}
export function readPatientPlanSchedules(customerId,fallbackTemplateIds=[]){
 const candidates=Array.isArray(fallbackTemplateIds)?fallbackTemplateIds:[fallbackTemplateIds];
 const record=read('huasuo-pc-client-plan-ui-20261107')[customerId];
 const source=record?.sourceTemplateId||candidates.find(id=>getTemplate(id))||candidates[0]||'';
 return readPlanSchedules(source,{customerId});
}

export function planScheduleFieldAttributes(type,field,source=''){
 const definition=typeof field==='string'?defs[type]?.fields.find(item=>item.key===field):field;if(!definition)return {};
 return {'data-field-key':'schedule.'+type+'.'+definition.key,'data-plan-field':definition.key,'data-field-label':definition.label,'data-field-type':definition.type,'data-field-unit':'','data-field-options':JSON.stringify(definition.options||[]),'data-field-reference-kind':['tiers','stages','scenes','tools','roles','forms'].includes(definition.type)?definition.type:undefined,'data-field-value-source':source||('readPlanSchedules.'+type+'[rowId].'+definition.key)};
}
export function planScheduleFieldHtmlAttributes(type,field,source=''){
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 return Object.entries(planScheduleFieldAttributes(type,field,source)).filter(([,value])=>value!==undefined).map(([key,value])=>key+'="'+escape(value)+'"').join(' ');
}
