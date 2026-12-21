import {NV1_CASES,NV1_DISEASES,NV1_TIERS,NV1_STAGES,nv1Disease,nv1Family,readNv1} from './nv1-prototype.mjs';
import {DIABETES_INDICATORS} from './patient-preview-indicators.mjs';

export const COMPLETION_KEY='huasuo-service-completion-20261103';
export const COMPLETION_DATE='2026-11-03';
export const MATERIAL_KINDS=['食谱卡','活动视频','放松音频','记录指南'];
const assets='assets/service-completion/';
export const VOICE_DURATIONS={"nv1-bp-welcome": "00:11", "nv1-bp-weekly": "00:36", "nv1-lipid-welcome": "00:11", "nv1-lipid-weekly": "00:34", "nv1-glucose-welcome": "00:11", "nv1-glucose-weekly": "00:35", "nv1-uric-welcome": "00:11", "nv1-uric-weekly": "00:36", "nv1-weight-welcome": "00:11", "nv1-weight-weekly": "00:34", "nv1-menopause-welcome": "00:11", "nv1-menopause-weekly": "00:35", "nv1-sleep-welcome": "00:11", "nv1-sleep-weekly": "00:33", "nv1-migraine-welcome": "00:11", "nv1-migraine-weekly": "00:35", "nv1-pain-welcome": "00:11", "nv1-pain-weekly": "00:36", "nv1-bone-welcome": "00:11", "nv1-bone-weekly": "00:35", "nv1-digestive-welcome": "00:11", "nv1-digestive-weekly": "00:35", "nv1-immune-welcome": "00:11", "nv1-immune-weekly": "00:35", "relax": "00:38"};
const food={
 bp:['少盐也有滋味','香菇炒青菜',['青菜、鲜香菇、葱、食用油','洗净切好食材，先炒香葱与香菇。','放入青菜炒熟，调味料另放小碟，便于记录实际用量。'],'留意现成酱料的配料与用量，不以含钾盐替代个人医嘱。'],
 lipid:['把烹调方式记清楚','番茄炖豆腐',['番茄、豆腐、葱、食用油','番茄切块，豆腐切成适口大小。','煮开后放入豆腐，熟透盛出，记录用了哪些食材。'],'沿用本人已有饮食安排，记录煎、炸、蒸、煮等烹调方式。'],
 glucose:['把一餐记录完整','彩蔬鸡肉配主食',['鸡肉、彩椒、胡萝卜、本人已有安排中的主食','食材洗净切好，鸡肉充分做熟。','主食、菜肴与饮品分别摆放，餐前拍照，餐后记录实际吃下的内容。'],'主食量沿用本人已有安排，不根据这张食谱调整用药或饮食处方。'],
 uric:['留下一天的饮食记录','西葫芦炒鸡蛋',['西葫芦、鸡蛋、葱、食用油','西葫芦切片，鸡蛋打散。','鸡蛋与西葫芦分别炒熟后混合，记录同餐饮品。'],'沿用个人已有安排，饮水按既有要求记录，不统一指定饮水量。'],
 weight:['把加餐也记下来','时蔬鸡肉便当',['鸡肉、青菜、胡萝卜、本人原有主食','按本人已有安排准备食材。','分别做熟装盒，把正餐、加餐和饮品一起记在当天记录中。'],'关注生活习惯与记录，不制定减重热量或承诺体重变化。'],
 menopause:['为忙碌的一天留出饭点','南瓜鸡蛋家常餐',['南瓜、鸡蛋、青菜、原有主食','南瓜切块蒸熟，鸡蛋煮熟。','搭配做熟的青菜，坐下来用餐，记录用餐时间和感受。'],'记录饮食与作息，不用食物替代药物或激素治疗。'],
 sleep:['把晚餐与作息一起记','清蒸鱼配时蔬',['本人能食用的鱼、青菜、原有主食','鱼处理干净后充分蒸熟。','蔬菜做熟，记录晚餐时间及当晚饮品。'],'不将食物或音频作为失眠治疗，睡眠问题可向外部真人医生咨询。'],
 migraine:['用记录认识自己的日常','西兰花炒鸡肉',['西兰花、鸡肉、原有主食','食材洗净切好，鸡肉充分做熟。','记录用餐时间、饮品与当天日常感受。'],'只记录本人体验，不凭食物记录判断发作原因。'],
 pain:['把备餐变得省力','电饭煲蒸菜配餐',['便于处理的蔬菜、本人可食用的蛋白食材、原有主食','请家人协助处理较重的厨具。','使用本人熟悉的电饭煲，食物充分做熟后分装。'],'按本人能力安排备餐与协助，不提供关节治疗或康复动作。'],
 bone:['一起准备一顿家常饭','鸡蛋豆腐蒸碗',['鸡蛋、豆腐、温水、原有主食和蔬菜','鸡蛋打散，豆腐切小块。','用稳固容器蒸熟，请家人协助端取热食。'],'食物按本人适宜情况选择，不替代补充剂或治疗安排。'],
 digestive:['规律用餐，记录感受','胡萝卜蒸蛋',['鸡蛋、胡萝卜、温水、原有主食','胡萝卜切细，鸡蛋打散。','食材充分蒸熟，记录吃饭时间和餐后本人感受。'],'个人不能耐受或医生已要求避开的食物不选用，不用食谱判断疾病。'],
 immune:['先看清食材，再准备','本人适宜食材搭配卡',['本人已确认可以食用的蔬菜、主食与蛋白食材','逐项核对配料表、已知过敏原和交叉接触信息。','用分开的清洁工具处理食材，记录实际用料。'],'不新增食物尝试，不根据平台内容自行脱敏或停药。']
};
const activityFocus={bp:'活动前确认已有安排',lipid:'把日常活动放进日历',glucose:'记录活动时间与本人感受',uric:'保留已有活动限制与休息安排',weight:'让活动更容易坚持',menopause:'按当天精力安排活动',sleep:'记录白天活动与作息',migraine:'留意光线和工作间歇',pain:'准备生活协助与方便的环境',bone:'保持走道通畅与照明',digestive:'记录用餐与活动的先后',immune:'检查本人已知环境过敏因素'};
export const MATERIALS=NV1_DISEASES.flatMap(d=>{
 const f=food[d.id],base={diseaseId:d.id,familyId:d.familyId,week:'2026-11-09 至 2026-11-15',tiers:['A','B','C'],stages:['m1','m2','m3'],reviewer:'陈晓敏',status:'已确认'};
 return [
  {...base,id:d.id+'-recipe',kind:'食谱卡',title:f[0],subtitle:f[1],cover:'assets/lifestyle-scenes/scene-food.png',media:'',duration:'3分钟阅读',body:f[2],note:'按本人已有饮食安排选择适宜食材。'+f[3],talk:'这张卡片用来帮助记录一餐，您方便时看一看。'},
  {...base,id:d.id+'-activity',kind:'活动视频',title:activityFocus[d.id],subtitle:'活动前，做三项准备',cover:'assets/lifestyle-scenes/scene-health.png',media:assets+'activity.webm',duration:'00:18',body:['先看本人已有适宜活动安排。','整理地面与照明，准备需要的生活协助。','按当天实际情况选择是否参加，记录实际活动与感受。'],note:'不包含治疗、康复动作或运动强度处方。',talk:'先做好活动前的准备，活动内容沿用您的个人安排。'},
  {...base,id:d.id+'-audio',kind:'放松音频',title:'给自己一点安静时间',subtitle:activityFocus[d.id],cover:'assets/lifestyle-scenes/scene-read.png',media:assets+'relax.wav',duration:'00:38',body:['找一个舒适、安全的位置。','保持自然呼吸，听听周围的声音。','愿意时，说说今天需要怎样的陪伴。'],note:'按本人意愿收听，也可以随时停止。',talk:'忙完以后留一点时间给自己，不必完成任何任务。'},
  {...base,id:d.id+'-guide',kind:'记录指南',title:d.name+' · 本周记录小贴士',subtitle:'把日常情况说清楚',cover:'assets/lifestyle-scenes/scene-watch.png',media:'',duration:'2分钟阅读',body:[NV1_CASES.find(c=>c.diseaseId===d.id).focus,'记录事情发生的时间和本人实际感受。','下次沟通时，把希望调整的日常安排告诉健管师。'],note:'已有就医与用药安排照常保留，医学问题由外部真人医生处理。',talk:'不用一次记很多，先把今天最想说的一件事记下来。'}
 ];
});
const addDays=(start,days)=>new Date(Date.parse(start+'T00:00:00Z')+days*86400000).toISOString().slice(0,10);
function stageReport(c,day,start=c.start,historical=false){
 const end=addDays(start,day-1),ready=end<=COMPLETION_DATE,id=c.id+'-'+(historical?'history-':'')+day;
 return {id,caseId:c.id,day,start,end,title:day+'天健康管理报告',historical,status:ready?'已确认':'已安排',confirmedBy:ready?c.owner:'',confirmedAt:ready?end+' 16:00':'',version:'1',pdf:ready?assets+'reports/'+id+'.pdf':'',summary:c.focus,comparison:[{name:'日常记录',before:'需要提醒记录',after:'逐步形成记录习惯'},{name:'沟通与支持',before:'了解本人需要',after:'按约定回顾执行困难'},{name:'下一阶段',before:'建立个人安排',after:'继续本人已确认安排'}],indicators:c.diseaseId==='glucose'&&ready?DIABETES_INDICATORS.map(x=>({...x,records:x.records.filter(([date])=>date>=start&&date<=end)})).filter(x=>x.records.length):[],delivery:ready?'已交付':'未到交付日期',deliveredAt:ready?end+' 16:30':'',recipient:'本人',channel:'本人报告页',owner:c.owner};
}
export function serviceChecklist(c){
 const stage=NV1_STAGES.find(s=>s.id===c.stageId),tier=NV1_TIERS.find(s=>s.id===c.tierId),d=nv1Disease(c.diseaseId);
 const core=[['沟通回访',c.frequency,c.method],['饮食记录与回顾',c.tierId==='A'?'每周个别点评':c.tierId==='B'?'每周共同回顾':'按本人需要查看',food[d.id][0]],['阶段报告','第30／60／90天','本人单独查看']];
 if(c.stageId==='m1')core.unshift(['欢迎与服务说明','入组第1天','真人欢迎语音与30天安排']);
 if(c.stageId==='m2')core.push(['健康周报','每周一',c.tierId==='A'?'个人长图与语音点评':c.tierId==='B'?'周报回顾':'简明记录卡']);
 if(c.stageId==='m3')core.push(['持续陪伴',c.tierId==='A'?'每月一次':'重要日期','生活关怀与日常鼓励']);
 if(c.tierId!=='C')core.push(['活动与放松','每周五',activityFocus[d.id]]);
 return {caseId:c.id,disease:d.name,family:nv1Family(d.familyId).name,tier:tier?.publicName||c.tierId,stage:stage?.name||c.stageId,start:c.phaseStart,end:c.phaseEnd,frequency:c.frequency,items:core.map(([title,frequency,content],i)=>({id:c.id+'-task-'+i,title,frequency,content,status:i===0?'已记录':'按约定执行'}))};
}
export function initialCompletion(){return {version:1,
 selectedMaterials:NV1_CASES.flatMap(c=>MATERIALS.filter(m=>c.diseaseIds.includes(m.diseaseId)&&m.diseaseId===c.diseaseId).map(m=>({id:c.id+'-'+m.id,caseId:c.id,materialId:m.id,selected:true,note:m.talk,selectedBy:c.owner,date:'2026-11-03'}))),
 meals:NV1_CASES.map(c=>({id:c.id+'-meal',caseId:c.id,date:'2026-11-02 12:20',name:'午餐记录',photo:'assets/lifestyle-scenes/scene-food.png',text:'今天在家吃午饭，食材和饮品已一并记录。',comment:food[c.diseaseId][3]+'下次也可以把加餐一起记下来。',owner:c.owner,status:'已点评',updatedAt:'2026-11-02 15:00'})),
 voices:NV1_CASES.flatMap(c=>['welcome','weekly'].map((kind,i)=>({id:c.id+'-'+kind,caseId:c.id,kind,title:i?'本周语音点评':'欢迎您加入健康陪伴',transcript:i?c.name+'，这周辛苦了。'+c.focus+'。这周您认真留下生活记录，也说出了执行中的困难。请继续保留已有安排，不用急着改变所有习惯。外出用餐时可以先记下时间和食物，回来再补充说明。家人的陪伴和您自己的坚持都很重要。下次我们一起回顾这些记录，按您方便的时间联系。有需要随时告诉我。':c.name+'，您好。我是您的健康管理师陈晓敏。接下来一起安排适合您的日常记录，有需要随时告诉我。',audio:assets+'voices/'+c.id+'-'+kind+'.wav',duration:VOICE_DURATIONS[c.id+'-'+kind],owner:c.owner,status:'已交付',date:'2026-11-02',recipient:'本人',channel:'本人服务页',deliveredAt:'2026-11-02 09:00'}))),
 families:NV1_CASES.map(c=>({id:c.id+'-family',caseId:c.id,name:c.name.slice(0,1)+'家 · 温暖陪伴',scene:c.scene==='family-b'?'家庭B型':'家庭A型',members:[{id:'self',name:c.name,relation:'本人',role:'健康管理成员',scope:'个人资料仅本人',consent:'已确认'},{id:'daughter',name:c.name.slice(0,1)+'女士',relation:'女儿',role:'家庭陪伴成员',scope:'共同活动与提醒',consent:'已同意参与'},{id:'partner',name:'家人',relation:'配偶',role:c.scene==='family-b'?'健康管理成员':'家庭陪伴成员',scope:'共同活动与提醒',consent:'已同意参与'}],brief:{period:'10月26日—11月1日',title:'这一周，家人一起坚持',text:'大家一起交流三餐记录与生活趣事，相互提醒，把需要说清楚。',participations:8,activities:3},arrangements:[{id:'meal',title:'规律三餐交流',time:'每周三晚餐后',content:'交流备餐经验，不评价家人的个人指标。'},{id:'move',title:'共同活动约定',time:'每周五17:00',content:'各自按已有适宜安排活动，家人互相照应。'},{id:'talk',title:'周末聊聊近况',time:'每周日19:00',content:'分享生活近况，尊重不想讨论的话题。'}],relay:[{id:'relay1',name:'女儿',text:'谢谢妈妈这周认真照顾自己，我们一起坚持。',date:'2026-11-02',mine:false},{id:'relay2',name:c.name,text:'有人一起聊聊，心情也轻松了。',date:'2026-11-02',mine:true}],photos:[{id:'photo1',title:'一起准备家常饭',url:'assets/lifestyle-scenes/scene-food.png',date:'2026-11-01',consent:true,visibility:'家庭成员'},{id:'photo2',title:'安静的午后时光',url:'assets/lifestyle-scenes/scene-read.png',date:'2026-11-02',consent:true,visibility:'家庭成员'}]})),
 care:NV1_CASES.map(c=>({id:c.id+'-care',caseId:c.id,likes:'喜欢听老歌、散步时聊天和家常菜',avoid:'午休时不联系，不谈不愿回忆的家庭话题',preferredTime:'15:00—17:00',birthday:'11-18',anniversary:'12-08',anniversaryName:'家庭团聚纪念日',contactMode:'电话',pauseMarketing:false,nextCare:'2026-11-18 15:00',wish:'生日快乐！愿您每天都有喜欢做的事，有家人陪伴，日子从容又温暖。',records:[{id:'care1',date:'2026-11-02 15:00',type:'生活关怀',content:'聊了周末与家人准备午饭的趣事，约好下次分享喜欢的歌曲。',status:'已记录',owner:c.owner},{id:'care2',date:'2026-11-18 15:00',type:'生日祝福',content:'准备生日祝福卡，按本人方便的时间联系。',status:'已安排',owner:c.owner}]})),
 referrals:NV1_CASES.map(c=>({id:c.id+'-referral',caseId:c.id,code:'HX'+c.diseaseId.toUpperCase()+'26',coupon:'家属生活方式沟通体验券',benefit:'1次 · 20分钟',validUntil:'2026-12-31',status:'可使用',invites:[{id:'invite1',name:'家人',date:'2026-11-01',status:'已领取体验券',note:'本人主动领取，不提供家人的健康资料'}],owner:c.owner,followup:'按本人意愿介绍体验内容',next:'2026-11-12'})),
 stageReports:NV1_CASES.flatMap(c=>[30,60,90].map(day=>stageReport(c,day))).concat([60,90].map(day=>stageReport(NV1_CASES.find(c=>c.id==='nv1-glucose'),day,'2026-07-01',true))),
 deliveryTasks:NV1_CASES.map(c=>({id:c.id+'-delivery',caseId:c.id,title:'本周健康周报',due:'2026-11-09 08:00',status:'待核对',requiresVoice:c.tierId==='A',recipient:'本人',channel:'本人报告页',owner:c.owner,deliveredAt:'',note:'核对本周记录与个人约定后交付。'}))
};}
export function readCompletion(storage=globalThis.localStorage){
 const base=initialCompletion();
 try{
  const saved=JSON.parse(storage?.getItem(COMPLETION_KEY)||'null');
  if(saved?.version!==1)return base;
  const reports=Array.isArray(saved.stageReports)?saved.stageReports:base.stageReports;
  const savedIds=new Set(reports.map(row=>row.id));
  const defaults=base.stageReports.filter(row=>row.caseId==='nv1-glucose'&&row.status==='已确认'&&!savedIds.has(row.id));
  return {...base,...saved,stageReports:[...reports,...defaults]};
 }catch{return base;}
}
export function saveCompletion(s,storage=globalThis.localStorage){storage?.setItem(COMPLETION_KEY,JSON.stringify(s));return s;}
export const completionCase=id=>readNv1().cases.find(c=>c.id===id);
export function ownCompletion(s,id){return {family:s.families.find(x=>x.caseId===id),care:s.care.find(x=>x.caseId===id),referral:s.referrals.find(x=>x.caseId===id),materials:s.selectedMaterials.filter(x=>x.caseId===id&&x.selected).map(x=>({...MATERIALS.find(m=>m.id===x.materialId),selection:x})),meals:s.meals.filter(x=>x.caseId===id),voices:s.voices.filter(x=>x.caseId===id),reports:s.stageReports.filter(x=>x.caseId===id),delivery:s.deliveryTasks.filter(x=>x.caseId===id)};}
export function recordDelivery(s,caseId,kind,id,channel='本人报告页'){
 const rows=kind==='voice'?s.voices:kind==='report'?s.stageReports:s.deliveryTasks,r=rows.find(x=>x.id===id&&x.caseId===caseId);
 if(!r)throw Error('未找到本人的交付内容');
 if(kind==='report'&&r.status!=='已确认')throw Error('报告确认后才能登记交付');
 if(kind==='voice'&&!r.audio)throw Error('请先录音或选择音频文件');
 if(kind==='task'&&r.requiresVoice&&!s.voices.some(v=>v.caseId===caseId&&v.kind==='weekly'&&v.audio))throw Error('请先补充语音点评');
 if(kind==='report')r.delivery='已交付';else r.status='已交付';
 Object.assign(r,{channel,recipient:'本人',deliveredAt:'2026-11-03 16:00'});return r;
}
export const COMPLETION_FIELDS={
 materials:{id:'素材编号',diseaseId:'病种',familyId:'族群',week:'素材周次',tiers:'适用档位',stages:'适用阶段',kind:'形式',title:'标题',subtitle:'副标题',cover:'封面',media:'音视频文件',duration:'时长',body:'正文',note:'适用说明',talk:'沟通文案',reviewer:'确认人员',status:'状态'},
 selectedMaterials:{id:'选用编号',caseId:'客户编号',materialId:'素材编号',selected:'选用状态',note:'个性化说明',selectedBy:'选用人',date:'选用日期'},
 meals:{id:'餐照编号',caseId:'客户编号',date:'记录时间',name:'餐次',photo:'餐照',text:'本人描述',comment:'健管师点评',owner:'点评人',status:'点评状态',updatedAt:'点评时间'},
 voices:{id:'语音编号',caseId:'客户编号',kind:'语音类型',title:'标题',transcript:'语音文稿',audio:'音频文件',duration:'时长',owner:'录制人员',status:'交付状态',date:'日期',recipient:'接收对象',channel:'交付渠道',deliveredAt:'交付时间'},
 families:{id:'家庭编号',caseId:'客户编号',name:'家庭名称',scene:'家庭类型',members:'家庭成员',brief:'联合简报',arrangements:'共同安排',relay:'鼓励接龙',photos:'家庭相册'},
 familyMembers:{id:'成员编号',name:'成员称呼',relation:'家庭关系',role:'家庭角色',scope:'可见范围',consent:'参与授权',invitationCode:'家庭邀请编号'},
 familyBrief:{period:'简报周期',title:'简报标题',text:'公共摘要',participations:'共同参与次数',activities:'共同活动数量'},
 familyArrangements:{id:'安排编号',title:'共同事项',time:'安排时间',content:'安排内容'},
 familyRelay:{id:'接龙编号',name:'成员称呼',text:'接龙内容',date:'日期',mine:'本人发表'},
 familyPhotos:{id:'照片编号',title:'照片标题',url:'照片文件',date:'日期',consent:'分享授权',visibility:'可见范围'},
 care:{id:'关怀档案编号',caseId:'客户编号',likes:'非健康偏好',avoid:'不愿讨论事项',preferredTime:'联系时段',birthday:'生日月日',anniversary:'纪念日月日',anniversaryName:'纪念日名称',contactMode:'联系偏好',pauseMarketing:'暂停营销',nextCare:'下次关怀',wish:'祝福内容',records:'关怀记录'},
 careRecords:{id:'关怀记录编号',date:'关怀时间',type:'关怀类型',content:'关怀内容',status:'关怀状态',owner:'负责人'},
 referrals:{id:'邀请编号',caseId:'客户编号',code:'邀请编号',coupon:'体验券名称',benefit:'体验内容',validUntil:'有效期',status:'权益状态',invites:'邀请记录',owner:'负责人',followup:'跟进记录',next:'下次跟进'},
 referralInvites:{id:'邀请记录编号',name:'显示称呼',date:'邀请日期',status:'邀请状态',note:'邀请说明'},
 stageReports:{id:'阶段报告编号',caseId:'客户编号',day:'阶段天数',start:'起始日期',end:'结束日期',title:'报告名称',historical:'历史周期',status:'确认状态',confirmedBy:'确认人员',confirmedAt:'确认时间',version:'版本',pdf:'PDF文件',summary:'报告摘要',comparison:'前后对比',indicators:'已有指标引用',delivery:'交付状态',deliveredAt:'交付时间',recipient:'接收对象',channel:'交付渠道',owner:'负责人'},
 reportComparison:{name:'对比事项',before:'期初记录',after:'本期回顾'},
 deliveryTasks:{id:'交付任务编号',caseId:'客户编号',title:'交付事项',due:'交付时间',status:'交付状态',requiresVoice:'语音要求',recipient:'接收对象',channel:'交付渠道',owner:'负责人',deliveredAt:'交付时间记录',note:'核对记录'},
 checklist:{caseId:'客户编号',disease:'管理病种',family:'所属族群',tier:'服务名称',stage:'当前阶段',start:'阶段开始',end:'阶段结束',frequency:'联系间隔',items:'具体执行清单'},
 checklistItems:{id:'事项编号',title:'服务事项',frequency:'服务频次',content:'服务内容',status:'执行状态'}
};
