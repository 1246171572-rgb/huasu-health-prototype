// PC display fixtures. These records do not call APIs or change patient data.
const sampleIds=new Set(['mobile-diabetes-preview','p1','p2','p3','p4']);
const pointTotals={'mobile-diabetes-preview':[1280,1580,300],p1:[860,960,100],p2:[540,640,100],p3:[320,420,100],p4:[1050,1250,200]};
export const PC_DISPLAY_DAY='2026-11-07';
function completePointExamples(id,earned,consumed){
 const rows=[];let balance=0;
 const lotteryPrize=id==='mobile-diabetes-preview'?20:0;
 const add=(suffix,date,kind,quantity,activity,behavior,reference='')=>{balance+=kind==='获得'?quantity:-quantity;rows.push({id:'points-'+suffix+'-'+id,date,kind,quantity,balance,activity,behaviorCategory:behavior,pointType:'健康积分',attributes:'运营积分，非现金',source:kind==='获得'?'患者端打卡':'患者端积分商城',reference,ruleName:behavior+'积分规则',ruleVersion:'V1',status:'已完成',displayMock:true});};
 add('open','2026-11-01 09:10','获得',earned-80-lotteryPrize,'历史积分结转','积分结转');
 if(consumed>100){add('redeem','2026-11-05 10:00','消耗',consumed-100,'积分换购家用抽纸','积分换购');Object.assign(rows.at(-1),{redemptionConfigurationId:'mock-redemption',itemNameSnapshot:'家用抽纸'});}
 if(!lotteryPrize)add('draw','2026-11-05 14:30','消耗',Math.min(consumed,100),'参与健康好礼抽奖','积分抽奖');
 add('watch','2026-11-06 09:20','获得',20,'观看视频：规律作息，从今晚开始','看一看','reading-'+id+'-2');
 add('read','2026-11-06 10:10','获得',20,'阅读图文：三餐怎么记更方便','读一读','reading-'+id+'-1');
 add('game','2026-11-07 08:10','获得',20,'完成健康知识小游戏','玩一玩','activity-'+id+'-game');
 add('answer','2026-11-07 08:20','获得',10,'提交日常健康问卷','答一答','activity-'+id+'-answer');
 add('signin','2026-11-07 08:40','获得',10,'完成每日签到','每日签到','signin-'+id+'-3');
 if(lotteryPrize){
  add('draw','2026-11-07 08:50','消耗',100,'参与健康好礼抽奖','积分抽奖','mock-draw-1');
  add('prize','2026-11-07 08:50:01','获得',lotteryPrize,'抽中20积分','积分抽奖','mock-draw-1');
 }
 return rows;
}
export function clientDisplayRows(p,kind){
 if(!sampleIds.has(p?.id))return [];
 const id=p.id,owner=p.manager||'陈晓敏',date=PC_DISPLAY_DAY;
 const [balance,earned,consumed]=pointTotals[id];
 const rows={
  pointAccounts:[{id:'points-'+id,balance,earned,consumed,lastChange:date+' 08:40'}],
  pointEntries:completePointExamples(id,earned,consumed),
  family:[{id:'family-'+id+'-1',name:id==='mobile-diabetes-preview'?'陈燕':'王敏',relation:'女儿',source:'本人提供',date:'2026-11-01',author:owner,note:'协助日常提醒与沟通'},{id:'family-'+id+'-2',name:id==='mobile-diabetes-preview'?'李志远':'周建国',relation:'配偶',source:'本人提供',date:'2026-11-01',author:owner,note:'日常生活陪伴'}],
  signins:[{id:'signin-'+id+'-1',date:'2026-11-05',time:'08:05',status:'已签到',source:'每日签到',reward:10},{id:'signin-'+id+'-2',date:'2026-11-06',time:'08:10',status:'已签到',source:'每日签到',reward:10},{id:'signin-'+id+'-3',date,time:'08:00',status:'已签到',source:'每日签到',reward:10}],
  reading:[{id:'reading-'+id+'-1',content:'三餐怎么记更方便',kind:'图文阅读',contentCategoryId:'read',sourceRoute:'lesson/meal-recording',date:'2026-11-06 09:10',status:'已阅读',favorite:'已收藏',feedback:'想在下次沟通时了解外出用餐的记录方法',source:'健康教育'},{id:'reading-'+id+'-2',content:'规律作息，从今晚开始',kind:'视频观看',contentCategoryId:'watch',sourceRoute:'learning-content/sleep-routine',date:date+' 09:20',status:'已观看',favorite:'未收藏',feedback:'已查看',source:'健康教育'},{id:'activity-'+id+'-game',content:'健康知识小游戏',kind:'游戏答题',contentCategoryId:'play',sourceRoute:'game/food',date:date+' 08:10',status:'已完成',favorite:'未收藏',feedback:'完成本次知识互动',source:'患者端打卡'},{id:'activity-'+id+'-answer',content:'日常健康问卷',kind:'问卷填写',contentCategoryId:'answer',sourceRoute:'checkin-questionnaire',date:date+' 08:20',status:'已提交',favorite:'未收藏',feedback:'已提交本次近况',source:'患者端打卡'}],
  conversation:[{id:'conversation-'+id+'-1',date:date+' 09:00',kind:'文字问答',speaker:'客户',text:'今天外出吃饭，饮食记录应该怎么记？',source:'AI健康管家'},{id:'conversation-'+id+'-2',date:date+' 09:01',kind:'文字问答',speaker:'AI健康管家',text:'您可以记录吃饭时间和食物，也可以拍一张餐照；不清楚的部分留给健康管理师一起回顾。',source:'AI健康管家'}],
  appointments:[{id:'appointment-'+id+'-next',service:'日常营养沟通',provider:'A门店',date:'2026-11-09T10:00',plannedStart:'2026-11-09T10:00',plannedEnd:'2026-11-09T10:30',location:'A门店 · 健康咨询室',staff:'林悦',status:'待到店',note:'携带近期饮食记录'},{id:'appointment-'+id+'-done',service:'日常生活方式沟通',provider:'A门店',date:'2026-11-01T09:30',plannedStart:'2026-11-01T09:30',plannedEnd:'2026-11-01T10:00',actualStart:'2026-11-01T09:35',actualEnd:'2026-11-01T10:05',location:'A门店 · 健康咨询室',staff:owner,status:'已完成',arrivedAt:'2026-11-01T09:25',leftAt:'2026-11-01T10:05',note:'回顾近期饮食与作息记录'}],
  usages:[{id:'usage-'+id+'-1',service:'日常生活方式沟通',date:'2026-11-01T09:35',plannedStart:'2026-11-01T09:30',plannedEnd:'2026-11-01T10:00',actualStart:'2026-11-01T09:35',actualEnd:'2026-11-01T10:05',quantity:1,staff:owner,location:'A门店 · 健康咨询室',source:'到店服务记录',note:'回顾日常记录，整理下次沟通问题'}]
 };
 return (rows[kind]||[]).map(row=>({...row,displayMock:true}));
}
export function orderDisplayContact(row){
 const snapshot=row.delivery_snapshot||row.deliverySnapshot||row.shippingSnapshot||row.delivery||{};
 const contact=row.contact||{};
 const recipient=row.recipient||row.receiver||snapshot.recipient||row.shippingAddress||{};
 const name=typeof recipient==='string'?recipient:recipient.name;
 const address=row.contactAddress||row.receiverAddress||row.recipientAddress||snapshot.recipientAddress||snapshot.address||contact.address||recipient.address||row.shippingAddress;
 const snapshotAddress=[row.receiver_province_name??row.receiverProvinceName,row.receiver_city_name??row.receiverCityName,row.receiver_district_name??row.receiverDistrictName,row.receiver_detail??row.receiverDetail].filter(Boolean).join('');
 const shownAddress=typeof address==='string'?address:address&&typeof address==='object'?[address.provinceName||address.province,address.cityName||address.city,address.districtName||address.district,address.detail||address.street].filter(Boolean).join(''):'';
 return {
  contactName:row.receiver_name??row.receiverName??row.recipientName??row.contactName??snapshot.recipientName??name??contact.name??'',
  contactPhone:row.receiver_mobile??row.receiverMobile??row.receiverPhone??row.recipientPhone??row.contactPhone??snapshot.recipientPhone??snapshot.phone??recipient.phone??contact.phone??'',
  contactAddress:snapshotAddress||shownAddress,
 };
}

export function readClientPointRows(patient,storage=globalThis.localStorage){
 let saved={};try{saved=JSON.parse(storage?.getItem('pc-prototype-clients-20261107')||'{}');}catch{}
 const key=patient.id+'::pointEntries';let source=Object.hasOwn(saved,key)?saved[key]:Array.isArray(patient.pointEntries)&&patient.pointEntries.length?patient.pointEntries:clientDisplayRows(patient,'pointEntries');
 const totals=pointTotals[patient.id],legacyIds=['points-open-','points-use-','points-new-'].map(prefix=>prefix+patient.id);
 if(totals&&Array.isArray(source)&&source.length===3&&source.every(row=>row.displayMock===true&&!row.activity&&legacyIds.includes(row.id))&&source.find(row=>row.id===legacyIds[0])?.quantity===totals[1]-80&&source.find(row=>row.id===legacyIds[1])?.quantity===totals[2]&&source.find(row=>row.id===legacyIds[2])?.quantity===80)source=completePointExamples(patient.id,totals[1],totals[2]);
 return (Array.isArray(source)?source:[]).filter(row=>!(row.customerId??row.patientId??row.patient_id)||String(row.customerId??row.patientId??row.patient_id)===String(patient.id)).map(row=>({...row,customerId:patient.id}));
}
export function readClientPointDisplay(patient,storage=globalThis.localStorage){
 let saved={};try{saved=JSON.parse(storage?.getItem('pc-prototype-clients-20261107')||'{}');}catch{}
 const pick=kind=>Object.hasOwn(saved,patient.id+'::'+kind)?saved[patient.id+'::'+kind]:Array.isArray(patient[kind])&&patient[kind].length?patient[kind]:clientDisplayRows(patient,kind);
 const account=(pick('pointAccounts')||[])[0]||{balance:null,earned:null,consumed:null,lastChange:''};
 const source=Object.hasOwn(saved,patient.id+'::pointAccounts')?'localStorage:pc-prototype-clients-20261107':Array.isArray(patient.pointAccounts)&&patient.pointAccounts.length?'context.patient.pointAccounts':'module:pc-core-display-fixtures';
 const entrySource=Object.hasOwn(saved,patient.id+'::pointEntries')?'localStorage:pc-prototype-clients-20261107':Array.isArray(patient.pointEntries)&&patient.pointEntries.length?'context.patient.pointEntries':'module:pc-core-display-fixtures';
 return {total:account.balance,earned:account.earned,consumed:account.consumed,entrySource,redeemed:({'mobile-diabetes-preview':20,p1:10,p2:5,p3:0,p4:15})[patient.id]||0,source,entries:readClientPointRows(patient,storage).map(row=>({...row,date:row.date,increase:row.kind==='消耗'?0:row.quantity,decrease:row.kind==='消耗'?row.quantity:0,balance:row.balance,movement:row.activity||'',sourceId:row.id}))};
}
