import source from './pc-nv1-data.mjs';

// Shared static prototypes and form drafts only. No scheduler, clinical rules or network calls.
export const NV1_KEY='huasuo-nv1-ui-20261103';
export const NV1_FAMILIES=source.families;
export const NV1_DISEASES=source.diseases;
export const NV1_DIMENSIONS=['饮食','运动','睡眠','情绪与情感'];
export const NV1_SCENES=[['personal','个人健康守护'],['family-a','家庭A型 · 一位成员与家人'],['family-b','家庭B型 · 多位成员']];
export const NV1_STAGES=[{id:'m1',name:'蜜月期',days:'30',focus:'了解诉求，建立个人安排'},{id:'m2',name:'巩固期',days:'30',focus:'回顾执行，支持日常习惯'},{id:'m3',name:'稳定期',days:'30',focus:'阶段回顾，持续陪伴'}];
export const NV1_TIERS=[{id:'A',name:'A档',publicName:'个性关怀服务',description:'个别沟通及生活方式支持',status:'启用'},{id:'B',name:'B档',publicName:'日常支持服务',description:'按个人安排联系与回顾',status:'启用'},{id:'C',name:'C档',publicName:'轻量陪伴服务',description:'适度提醒与主动求助入口',status:'启用'}];
const clone=v=>JSON.parse(JSON.stringify(v));
export const nv1Disease=id=>NV1_DISEASES.find(x=>x.id===id);
export const nv1Family=id=>NV1_FAMILIES.find(x=>x.id===id);
const names=['王建国','赵丽华','李淑芬','陈志强','刘晓梅','周慧敏','张静','孙海燕','吴国华','郑秀兰','何文清','马晓琳'];
const tiers=['A','B','A','C','B','A','B','C','A','B','C','A'];
const stages=['m1','m2','m2','m3','m1','m2','m3','m1','m2','m3','m1','m3'];
const focuses={bp:'记录已有血压资料，保持日常低盐饮食习惯',lipid:'回顾日常饮食和已约定活动',glucose:'记好已有血糖资料和日常饮食',uric:'记录饮水与生活感受，保留已有就医安排',weight:'记录个人生活习惯和执行困难',menopause:'记录作息和本人感受，获得情绪支持',sleep:'记录睡眠和睡前习惯',migraine:'记录生活环境、作息和本人感受',pain:'回顾日常姿势、已有适宜活动和生活协助',bone:'记录已有活动，关注居家生活便利',digestive:'记录三餐、作息与本人感受',immune:'记录生活环境、作息与已知过敏资料'};
export const NV1_CASES=NV1_DISEASES.map((d,i)=>({id:'nv1-'+d.id,patientId:d.id==='glucose'?'mobile-diabetes-preview':'nv1-'+d.id,diseaseId:d.id,diseaseIds:d.id==='glucose'?['glucose','weight','sleep']:[d.id],name:names[i],sex:[0,3,8,10].includes(i)?'男':'女',age:[62,58,67,49,45,52,56,43,60,68,55,37][i],phone:d.id==='glucose'?'13800000008':'138000001'+String(i).padStart(2,'0'),tierId:tiers[i],stageId:stages[i],scene:i===1?'family-a':i===9?'family-b':'personal',owner:'陈晓敏',start:stages[i]==='m1'?'2026-11-01':stages[i]==='m2'?'2026-10-01':'2026-08-05',end:stages[i]==='m1'?'2027-01-29':stages[i]==='m2'?'2026-12-29':'2026-11-03',phaseStart:({m1:'2026-11-01',m2:'2026-10-31',m3:'2026-10-04'})[stages[i]],phaseEnd:({m1:'2026-11-30',m2:'2026-11-29',m3:'2026-11-03'})[stages[i]],nextDate:d.id==='glucose'?'2026-11-04':'2026-11-06',nextTime:d.id==='glucose'?'15:00':'10:00',frequency:['每3天','每7天','每7天','每14天','每7天','每3天','每7天','每14天','每3天','每7天','每14天','每3天'][i],method:tiers[i]==='A'?'电话／企业微信':'企业微信',focus:focuses[d.id],version:'2',confirmedAt:'2026-11-03',status:'健管师已确认'}));
const nodeCopy={
 '综合周报':'查看本周执行记录、生活感受、健康管理师点评与下一步约定。',
 '极简周报':'回看本周主要记录与下一周的日常安排。',
 '专属周报':'个人周报单独发给本人，查看记录和健管师点评，不公开家庭成员的个人指标。',
 '破冰建档':'了解已有资料与本人诉求，说明本月安排，提供真人欢迎语音。',
 '体感回访':'询问这几天的实际感受和生活困难，记录本人喜欢的联络方式。',
 '半周期复盘':'共同回看执行记录与个人感受，整理需要调整的日常约定。',
 '结业闭环':'查看已确认的30天养护小结，与健康管理师回顾下一阶段安排。',
 '饮食干预':'分享适用本人的非医疗饮食科普，回顾日常饮食记录。',
 '运动情绪':'查看已有适宜活动说明或关怀音频，记录执行困难。',
 '异常干预':'人工联系了解本人提出的帮助需求；需要医学帮助时指引外部真人医生。',
 '深度陪伴':'预约一次生活与家庭近况交流，尊重本人希望聊或不聊的内容。',
 '季度复盘':'查看已确认的90天管理小结和已有记录对照。',
};
const nodeContent=n=>nodeCopy[n.name]||(/续|复购|转介|转化|裂变/.test(n.name)?'按本人意愿说明非医疗服务权益与后续服务选择。':n.scene==='personal'?'了解当前生活执行与本人感受，展示适用的非医疗科普和沟通安排。':'分享不含成员私人健康资料的家庭日常生活内容，参与情况仅按本人意愿记录。');
const archiveLinks={bp:'bp_low',lipid:'ast_a0ac5db1a6d2',glucose:'ast_0f3c96fd5804',uric:'ast_ba825ff1b88e',weight:'ast_0cd06a801400',sleep:'sleep_standard',pain:'pain_standard'};
const templateCategories={bp:'已有高血压资料',lipid:'已有血脂异常或动脉硬化资料',glucose:'已有糖尿病或血糖升高资料',uric:'已有高尿酸或痛风资料',weight:'体重与日常饮食管理',menopause:'更年期生活方式支持',sleep:'睡眠习惯管理',migraine:'作息与日常感受记录',pain:'日常姿势与生活协助',bone:'居家生活与已有活动支持',digestive:'日常饮食与作息管理',immune:'生活环境与已知过敏资料记录'};
const executionNotes={
 bp:['今天三餐少放盐，记录了早餐和晚餐。','按已有安排散步，活动后感觉舒适。','昨晚按约定时间休息，今天精神较好。','家人陪我整理了本周记录。'],
 lipid:['午餐搭配蔬菜，记录了零食和油脂摄入。','完成已有的日常步行安排。','晚上减少刷手机，按平时作息休息。','希望家人一起坚持规律吃饭。'],
 glucose:['三餐按已有安排记录，午餐食物和份量已记好。','晚饭后按已有安排活动，已记录完成情况。','昨晚作息规律，起床后记录睡眠感受。','本周记录比较顺利，希望继续上午联系。'],
 uric:['记录了全天饮水和三餐内容。','按本人已有安排活动，没有增加活动量。','昨晚按原有时间休息。','已和家人商量好协助记录的时间。'],
 weight:['三餐和加餐都已记录，晚餐在家吃。','完成原有步行安排，记录实际活动时间。','睡前减少使用手机，记录入睡时间。','工作忙时容易漏记，希望晚饭后提醒。'],
 menopause:['按时吃三餐，记录了当天饮食。','完成本人已有的适宜活动。','记录了夜间醒来和起床后的感受。','和家人聊了近期感受，希望安排一次心理支持沟通。'],
 sleep:['记录了晚餐及下午饮茶情况。','保持白天已有活动安排。','已记录入睡、夜间醒来及起床时间。','睡前做了自己熟悉的放松活动。'],
 migraine:['按时吃饭，记录当天饮水情况。','记录了工作间隙的休息与日常活动。','记录了作息、工作环境和当天感受。','本周工作较忙，希望调整联系时段。'],
 pain:['按时吃饭，家人协助准备晚餐。','保留原有适宜活动，记录了久坐和休息情况。','记录了昨晚休息情况和起床后的感受。','家人协助取放物品，日常出行更方便。'],
 bone:['记录了三餐和已有饮食安排的执行情况。','按原有安排活动，家人陪同外出。','昨晚休息规律，早晨按时起床。','家人整理了走道物品，出入更方便。'],
 digestive:['记录了三餐时间、食物和餐后感受。','完成本人已有的日常活动。','按平时作息休息，记录当天感受。','今天吃饭比较规律，希望继续保持。'],
 immune:['记录了三餐，避开本人已知的过敏食物。','按已有安排活动，记录了当天环境。','记录了休息时间和起床后的感受。','已向家人说明本人已知的生活环境限制。']
};
// One-time display fixtures. Preserve user edits, source records and patient images.
function completeNv1(s){
 if(!s.patientScheduleAligned){const c=s.cases.find(c=>c.id==='nv1-glucose');if(c&&c.frequency==='每3天')c.frequency='每7天';if(c&&c.nextDate==='2026-11-06'&&c.nextTime==='10:00'){c.nextDate='2026-11-04';c.nextTime='15:00';}s.patientScheduleAligned=true;}

 for(const node of s.nodes||[])if(/周报|一周小结/.test(node.name)){if(node.status==='暂缓专题')node.status='启用';if(/^了解当前生活执行|^分享不含成员私人健康资料/.test(node.content))node.content=nodeContent(node);}
 if(s.presentationVersion===2)return s;
 for(const c of s.cases){
  const original=NV1_CASES.find(x=>x.id===c.id);if(!original)continue;
  const arrangements=personalNv1Content(s,c);
  for(const [i,x] of arrangements.entries()){
   const id='display-record-'+c.id+'-'+i;
   if(!s.records.some(r=>r.id===id))s.records.push({id,caseId:c.id,taskId:x.dimension+'记录',date:'2026-11-02 '+['18:30','17:00','08:00','19:00'][i],text:executionNotes[c.diseaseId][i],status:'已完成',fields:[],planSnapshot:{version:c.version,dimension:x.dimension,arrangement:x.text,frequency:x.frequency,time:x.time}});
  }
  for(const [i,date,status] of [[0,'2026-11-02','已完成'],[1,'2026-11-06','待到店']]){
   const id='display-appointment-'+c.id+'-'+i;
   if(!s.appointments.some(r=>r.id===id))s.appointments.push({id,caseId:c.id,service:'日常营养沟通',date,time:i?'10:00—10:30':'09:30—10:00',place:'A门店 · 健康咨询室',note:'携带近期饮食记录，与营养师交流日常饮食安排',status});
  }
  if(c.scene!=='personal'&&!s.familyActivities.some(r=>r.caseId===c.id))s.familyActivities.push({caseId:c.id,activity:'11月2日 · 家庭日常生活交流',feedback:'家人一起讨论了规律三餐和日常互相提醒的安排。'});
  if(!s.versions[c.id]?.length)s.versions[c.id]=[{case:{...c,version:'1',confirmedAt:c.start},content:Object.fromEntries(arrangements.map(x=>[x.dimension,x.text])),date:c.start}];
 }
 // Replace only the previously shipped template placeholders.
 for(const t of s.templates){if(!t.archiveIds)t.archiveIds=archiveLinks[t.diseaseId]||'general_standard';if(t.category==='沿用已有资料类别')t.category=templateCategories[t.diseaseId];if(/原业务表53|非医疗范围整理/.test(t.note))t.note=focuses[t.diseaseId];}
 for(const row of s.content.filter(x=>x.diseaseId==='weight'))row.text=focuses.weight+'；'+['记录每日三餐与加餐。','记录已有适宜活动的完成情况。','记录作息与睡眠感受。','交流执行困难及需要的支持。'][NV1_DIMENSIONS.indexOf(row.dimension)];
 // Open work items demonstrate the existing feedback and review screens.
 for(const id of ['nv1-weight','nv1-migraine']){
  const c=s.cases.find(c=>c.id===id);if(!c)continue;
  if(!s.feedback.some(f=>f.id==='display-feedback-'+id))s.feedback.unshift({id:'display-feedback-'+id,caseId:id,type:'联系时间调整',text:'本周上午工作较忙，希望改为下午联系。',status:'待跟进',reply:'',date:'2026-11-03'});
  if(!s.drafts[id])s.drafts[id]={nextTime:'15:00',focus:c.focus};
 }
 s.presentationVersion=2;return s;
}
export function initialNv1(){return completeNv1({version:1,tiers:NV1_TIERS.map((x,i)=>({...x,order:i+1})),stages:NV1_STAGES.map((x,i)=>({...x,order:i+1})),
 templates:NV1_DISEASES.map(d=>({id:'standard-'+d.id,diseaseId:d.id,familyId:d.familyId,name:d.name+'健康管理标准方案',category:templateCategories[d.id],status:'启用',version:'1',archiveIds:archiveLinks[d.id]||'general_standard',note:focuses[d.id]})),
 content:clone(source.content).map(row=>({...row,status:'启用',note:'日常生活方式支持'})),
 nodes:source.calendar.map(n=>({...n,content:nodeContent(n),clock:'09:00',frequency:n.time,channel:n.mode.includes('语音')?'语音':n.recipient==='本人'?'私信':'群内图文',mode:n.mode.includes('[人]')?'人工':n.mode.includes('[半]')?'半自动':'系统',status:'启用'})),
 // Intervals are explicitly labelled editable mock examples; Excel defines event rhythms, not these numeric defaults.
 intervals:NV1_TIERS.flatMap(t=>NV1_STAGES.map((s,j)=>({id:t.id+'-'+s.id,tierId:t.id,stageId:s.id,scene:'personal',diseaseId:'all',every:String(({A:[3,7,14],B:[7,14,30],C:[14,30,30]})[t.id][j]),unit:'天',clock:'10:00',method:t.id==='A'?'电话／企业微信':'企业微信',owner:'真人健康管理师',execution:'按个人约定记录',note:'本人执行情况在每次随访时回顾'}))),
 contacts:NV1_CASES.map(c=>({id:'contact-'+c.id,caseId:c.id,date:'2026-11-02',owner:c.owner,method:c.method,summary:'共同回顾日常执行与本人感受。',feedback:'希望上午联系。',next:c.nextDate+' '+c.nextTime+'继续按个人安排联系。',status:'已记录'})),cases:clone(NV1_CASES),personalContent:{},drafts:{},versions:{},feedback:NV1_CASES.map(c=>({id:'feedback-'+c.id,caseId:c.id,type:'安排调整',text:'希望把联系时间安排在上午。',status:'已回复',reply:'已记录您的偏好，本周仍按约定时间联系。',date:'2026-11-02'})),records:[],appointments:[],familyConsent:{},familyActivities:[],
 team:[{id:'manager',name:'陈晓敏',role:'真人健康管理师',hours:'09:00—18:00',division:'资料核对、日常随访、方案与报告确认'},{id:'nutrition',name:'林悦',role:'真人营养师',hours:'周一至周五 09:00—17:00',division:'日常饮食记录与非医疗营养支持'},{id:'psychology',name:'许宁',role:'真人心理咨询师',hours:'预约沟通',division:'非医疗心理与社会支持'}]});}
export function readNv1(storage=globalThis.localStorage){try{const raw=JSON.parse(storage?.getItem(NV1_KEY)||'null');if(raw?.version===1){const base=initialNv1();return completeNv1({...base,...raw,presentationVersion:raw.presentationVersion||0,cases:base.cases.map(c=>({...c,...raw.cases?.find(x=>x.id===c.id)}))});}}catch{}return initialNv1();}
export function saveNv1(state,storage=globalThis.localStorage){storage?.setItem(NV1_KEY,JSON.stringify(state));return state;}
export function nv1Case(state,id='nv1-glucose'){return state.cases.find(c=>c.id===id||c.diseaseId===id||c.patientId===id)||state.cases.find(c=>c.diseaseId==='glucose');}
export function personalNv1Content(state,c){const replacements=state.personalContent[c.id]||{};return NV1_DIMENSIONS.map((dimension,i)=>{const src=source.content.find(x=>x.diseaseId===c.diseaseId&&x.tier===(NV1_CASES.find(original=>original.id===c.id)?.tierId||c.tierId)&&x.dimension===dimension)||source.content.find(x=>x.diseaseId===c.diseaseId&&x.dimension===dimension);return {...src,id:'personal-'+c.id+'-'+i,sourceContentId:src.id,text:replacements[dimension]|| (c.diseaseId==='weight'?['按本人已有约定记录饮食，和管理师讨论日常困难。','保留本人已有适宜活动安排，记录实际完成情况。','记录作息与睡眠感受。','记录本人困难及希望获得的支持。'][i]:src.text),frequency:c.executionFrequency?.[dimension]||['每天','每周','每天','每3天'][i],time:c.executionTime?.[dimension]||['餐后','周五','起床后','19:00'][i]};});}
export function nv1Reports(c){const days=c.stageId==='m1'?[]:c.stageId==='m2'?[30]:[30,60,90];return days.map(day=>({id:'report-'+day,day,title:day+'天健康管理小结',date:day===90?'2026-11-03':day===60?'2026-10-03':c.stageId==='m3'?'2026-09-03':'2026-10-30',summary:c.focus+'；本阶段已记录日常执行，后续按个人确认安排继续。',source:'健管师确认版本 · 原型示例',version:'1'}));}
export const NV1_UI_FIELDS={
 templates:{diseaseId:'具体病种',familyId:'族群',name:'方案名称',category:'适用类别',archiveIds:'关联原档案模板',note:'说明',status:'状态',version:'版本'},
 tiers:{order:'顺序',name:'档位名称',publicName:'对客服务名称',description:'说明',status:'状态'},stages:{order:'顺序',name:'阶段名称',days:'阶段天数',focus:'阶段重点'},
 content:{diseaseId:'病种',tier:'档位',dimension:'内容维度',text:'非医疗服务内容',mode:'执行方式',material:'素材形式',source:'来源',status:'审核状态'},
 nodes:{scene:'服务场景',stage:'阶段',tiers:'适用档位',timeType:'时间类型',time:'时间节点',clock:'时刻',frequency:'频次',channel:'沟通方式',recipient:'接收对象',privacy:'可见范围',mode:'执行方式',owner:'责任岗位',name:'节点名称',content:'内容',status:'状态'},
 intervals:{diseaseId:'病种范围',tierId:'档位',stageId:'阶段',scene:'服务场景',every:'间隔数',unit:'间隔单位',clock:'联系时间',method:'服务方式',owner:'责任岗位',execution:'执行安排'},
 cases:{name:'姓名',diseaseId:'主病种',diseaseIds:'管理病种',tierId:'服务档位',stageId:'管理阶段',scene:'服务场景',owner:'负责人',frequency:'个人间隔',nextDate:'下次联系日期',nextTime:'下次联系时间',method:'联系方法',focus:'个人目标',start:'周期起始',end:'周期结束',phaseStart:'本阶段开始',phaseEnd:'本阶段结束',version:'确认版本',confirmedAt:'确认时间'},
 personalContent:{dimension:'内容维度',text:'个人安排',frequency:'个人执行频次',time:'个人执行时间'},feedback:{taskId:'关联任务',planVersion:'当次方案版本',caseId:'案例ID',type:'反馈类型',text:'反馈',status:'状态',reply:'回复',date:'日期'},records:{planSnapshot:'当次个人安排快照',caseId:'案例ID',taskId:'任务ID',fields:'当次已有字段定义与填写值',text:'执行反馈',date:'记录时间',status:'执行状态'},appointments:{caseId:'案例ID',service:'非医疗服务',date:'预约日期',time:'时段',place:'地点',note:'说明',status:'预约状态'},familyConsent:{caseId:'案例ID',scope:'分享范围',recipient:'接收对象',enabled:'授权状态'},familyActivities:{caseId:'案例ID',activity:'共同活动',feedback:'本人反馈'},contacts:{caseId:'案例ID',date:'联系日期',owner:'负责人',method:'联系方式',summary:'随访小结',feedback:'本人反馈',next:'后续约定',status:'状态'},team:{name:'姓名',role:'非医疗岗位',hours:'服务时段',division:'职责'}
};
