// Patient-facing state is derived from the management record, never from a purchase or a page visit.
export const PATIENT_TABS=[['home','咨询','chat'],['management','健管','heart'],['education','教育','leaf'],['services','商城','bag'],['mine','我的','user']];
export function careState(p){
 const state=p.cycle.state,paused=!!p.experience?.paused;
 if(paused)return {title:'管理任务已暂停',text:'您的暂停意愿已记录，健康管理师将与您沟通后续安排。',active:false,route:'help',label:'查看沟通进展'};
 if(state==='管理中')return {title:'本轮健康管理中',text:p.cycle.goal,active:true,route:'today',label:'查看今日安排'};
 if(state==='待确认出组')return {title:'等待管理师确认后续安排',text:'阶段意见已保存，结束本轮由真人健康管理师确认。',active:true,route:'assessment',label:'查看阶段变化'};
 if(state==='已出组')return {title:'本轮管理已结束',text:p.cycle.review?'下次复评：'+p.cycle.review:'有新的需要，随时和管家说。',active:false,route:'assessment',label:'查看本轮记录'};
 if(state==='待用户确认')return {title:'个人方案待沟通确认',text:'与真人健康管理师确认意愿和个人安排后，由管理师办理入组。',active:false,route:'plan',label:'查看个人方案'};
 return {title:'尚未进入持续管理',text:'可以先咨询、上传资料，了解适合自己的生活方式。',active:false,route:'evaluation',label:'查看资料与评估'};
}
export function currentTasks(p){return careState(p).active?(p.tasks||[]):[];}
export function latestMetrics(p){
 const seen=new Set();return [...(p.metrics||[])].sort((a,b)=>b.date.localeCompare(a.date)).filter(m=>{if(seen.has(m.key))return false;seen.add(m.key);return true;}).slice(0,2);
}
export function usableExternalUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!['localhost','127.0.0.1'].includes(u.hostname)?u.href:'';}catch{return '';}}
export function conversationReply(p,text){
 const q=text.trim();if(!q)throw Error('请先告诉管家您的需要');
 if(/急救|胸痛|喘不过|晕倒/.test(q))return {answer:'如有紧急不适，请及时寻求线下医疗帮助，无需等待管家回复。',route:'emergency',label:'紧急求助'};
 if(/医疗级|医疗服务|医疗套餐|医疗项目/.test(q)&&/买|购买|下单|付款/.test(q))return {answer:'医疗服务需要前往互联网医院自己的系统下单、购买。请先查看外部入口提示，健康资料不会随跳转自动发送。',route:'hospital-services',label:'前往互联网医院购买'};
 if(/药|处方|诊断|治疗|医生|医师|看病|问诊|针灸|辨证/.test(q))return {answer:'请跳转到互联网医院自己的系统，由院方真人医生与您继续沟通；本平台不作医学判断，也不会自动发送您的健康资料。',route:'hospital',label:'联系互联网医院真人医生'};
 if(/暂停|先停|不想继续|结束管理|退出管理/.test(q))return {answer:'已记录您的暂停意愿，相关管理任务先暂停。真人健康管理师将与您沟通后续安排，本轮结束仍由管理师确认。',route:'help',label:'查看沟通进展',request:'pause'};
 if(/参加管理|持续管理|想入组|开始管理/.test(q))return {answer:'已记录您希望持续管理的意愿。真人健康管理师会和您沟通个人方案、核对相应套餐，再在后台确认入组。',route:'help',label:'查看沟通进展',request:'enroll'};
 if(/报告|资料|上传/.test(q))return {answer:p.reports.length?`档案里已有 ${p.reports.length} 份资料，不用重复提交。您可以查看原件，也可以补充新的报告。`:'可以上传手边已有的报告，保存后由管理师核对。已有的基本资料会继续沿用。',route:p.reports.length?'reports':'capture',label:p.reports.length?'查看我的报告':'上传报告'};
 if(/设备|手环|指环/.test(q))return {answer:'先看看已关联的设备和记录；已有读数也可以手动记下，并保留测量来源。',route:'devices',label:'查看设备与记录'};
 if(/订单|物流|购买记录/.test(q))return {answer:'订单和已购服务分开查看，购买或使用服务不会自动开始持续管理。',route:'orders',label:'查看我的订单'};
 if(/套餐|权益|买|商城/.test(q))return {answer:'您可以自主了解商品和服务，也可以查看已有权益。需要持续健康管理时，再和真人管理师确认个人安排。',route:'services',label:'查看商城与权益'};
 if(/做不到|困难|营养师|心理咨询师|找真人|人工|联系/.test(q))return {answer:'请把具体困难或希望获得的帮助告诉真人健康管理师，由同一位管家协调营养、心理等非医疗支持，已有资料会沿用。',route:'help',label:'联系真人管理师'};
 if(/睡|饮食|吃|运动|情绪|知识|讲简单/.test(q))return {answer:'可以从一个简单的生活习惯开始。这里有简短的生活知识，也可以和真人管理师讨论您能做到的办法。',route:'education',label:'看看生活知识'};
 if(/记|数值|指标/.test(q))return {answer:'可以记下已有的测量数值、日期和来源，和以前的记录放在一起。',route:'records',label:'查看与补充记录'};
 const state=careState(p);return {answer:`${p.name}，${state.title}。${state.text}`,route:state.route,label:state.label};
}
export const LESSONS=[
 {id:'record',topic:'健康记录',title:'记下读数，也记下时间',icon:'file',intro:'一份清楚的记录，方便下次沟通。',body:['按原始结果记录数值和单位，不确定的内容先留空。','留下测量日期、设备或报告来源，避免把不同来源混在一起。','已有记录不必再填一次；有疑问时带上原件请工作人员核对。']},
 {id:'sleep',topic:'睡眠习惯',title:'从规律作息开始',icon:'sun',intro:'先观察自己的作息，不急着改变很多。',body:['记下大致入睡、起床时间，以及醒来后的感受。','给睡前留一点安静时间，选择自己舒服的放松方式。','如果睡眠困扰持续影响日常生活，请向正规医疗机构的真人医生寻求帮助。']},
 {id:'food',topic:'饮食记录',title:'先看看自己的一日三餐',icon:'leaf',intro:'用简单记录，和营养师聊得更清楚。',body:['可以拍下或简记今天吃了什么，不必追求精确复杂。','同时记下自己的喜好、过敏情况和已有饮食限制。','需要个人饮食安排时，与真人营养师沟通；不要自行替换已有医疗安排。']},
 {id:'mood',topic:'情绪支持',title:'给今天的感受留一句话',icon:'heart',intro:'不必整理好所有情绪才开口。',body:['可以只说一句今天的感受，愿意说多少就说多少。','和信任的人聊聊，或者做一件让自己放松的小事。','需要进一步支持时，可以联系真人心理咨询师；涉及医疗的需要请向正规医疗机构求助。']}
];
